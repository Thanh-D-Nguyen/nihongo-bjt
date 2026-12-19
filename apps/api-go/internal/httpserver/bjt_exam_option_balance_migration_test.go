package httpserver

import (
	"context"
	"os"
	"strings"
	"testing"
)

const bjtExamOptionBalanceMigration = "../../../../packages/database/prisma/migrations/20261219130000_bjt_exam_option_balance/migration.sql"

type fixtureOption struct {
	key     string
	text    string
	correct bool
}

type fixtureQuestion struct {
	slug, section, prompt, explanation string
	options                            []fixtureOption
}

type fixtureEdit struct{ key, old, new string }

// TestBJTExamOptionBalanceMigration covers reports #85 and #86 with copies of
// production questions: rewritten wrong options (guarded by the old text, the
// shared short-exam set in every exam that uses it), corrected explanations, the
// J4 train question, and the J5/J4 short exams that swap the shared business-keigo
// set for level-appropriate questions. The full production data was dry-run as well.
func TestBJTExamOptionBalanceMigration(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	sqlBytes, err := os.ReadFile(bjtExamOptionBalanceMigration)
	if err != nil {
		t.Fatal(err)
	}
	migration := string(sqlBytes)
	tx, err := db.Begin(ctx)
	if err != nil {
		t.Fatal(err)
	}
	defer tx.Rollback(ctx)
	exec := func(q string, args ...any) {
		t.Helper()
		if _, err := tx.Exec(ctx, q, args...); err != nil {
			t.Fatalf("%v", err)
		}
	}
	one := func(q string, dest any, args ...any) {
		t.Helper()
		if err := tx.QueryRow(ctx, q, args...).Scan(dest); err != nil {
			t.Fatalf("%v\n%s", err, q)
		}
	}

	sectionCodes := []string{"LC_SCENE", "LC_STATEMENT", "LC_INTEGRATED", "LR_SITUATION", "LR_DOCUMENT", "LR_INTEGRATED", "RC_VOCAB_GRAMMAR", "RC_EXPRESSION", "RC_INTEGRATED"}
	exec(`DELETE FROM assessment.bjt_mock_test WHERE slug LIKE 'bjt-%'`)
	sections := map[string]string{}
	for _, slug := range []string{"bjt-j5-practice-v3", "bjt-j3-practice-v3", "bjt-j4-practice-v3", "bjt-production-bjt-j3", "bjt-production-bjt-j1", "bjt-production-bjt-j5", "bjt-production-bjt-j4", "bjt-copy-not-in-migration"} {
		var testID string
		one(`INSERT INTO assessment.bjt_mock_test (slug, title_vi, status, updated_at) VALUES ($1, $2, 'published', now()) RETURNING id::text`, &testID, slug, slug)
		for i, code := range sectionCodes {
			var sectionID string
			one(`INSERT INTO assessment.bjt_test_section (test_id, code, title_vi, display_order) VALUES ($1, $2, $3, $4) RETURNING id::text`, &sectionID, testID, code, code, i+1)
			sections[slug+"/"+code] = sectionID
		}
	}
	questions := map[string]string{}
	for _, q := range examFixtures {
		var id string
		one(`INSERT INTO assessment.bjt_question (section_id, prompt, explanation_vi, skill_tag, difficulty, status, updated_at)
			VALUES ($1, $2, $3, 'fixture', 'easy', 'published', now()) RETURNING id::text`, &id, sections[q.slug+"/"+q.section], q.prompt, q.explanation)
		questions[q.slug] = id
		for _, o := range q.options {
			exec(`INSERT INTO assessment.bjt_question_option (question_id, option_key, text, is_correct) VALUES ($1, $2, $3, $4)`, id, o.key, o.text, o.correct)
		}
	}
	// An editor already changed the second edited option of the J5 question: kept.
	exec(`UPDATE assessment.bjt_question_option SET text = 'editor wording' WHERE question_id = $1 AND option_key = $2`, questions["bjt-j5-practice-v3"], j5Edits[1].key)

	optionText := func(slug, key string) string {
		t.Helper()
		var s string
		one(`SELECT text FROM assessment.bjt_question_option WHERE question_id = $1 AND option_key = $2`, &s, questions[slug], key)
		return s
	}
	correctBefore := map[string]string{}
	for slug, id := range questions {
		var s string
		one(`SELECT text FROM assessment.bjt_question_option WHERE question_id = $1 AND is_correct`, &s, id)
		correctBefore[slug] = s
	}

	run := func() {
		t.Helper()
		exec(migration)
	}
	run()

	if got := optionText("bjt-j5-practice-v3", j5Edits[0].key); got != j5Edits[0].new {
		t.Errorf("J5 option %s = %q, want %q", j5Edits[0].key, got, j5Edits[0].new)
	}
	if got := optionText("bjt-j5-practice-v3", j5Edits[1].key); got != "editor wording" {
		t.Errorf("edited option overwritten: %q", got)
	}
	for _, slug := range []string{"bjt-production-bjt-j3", "bjt-production-bjt-j1"} {
		for _, e := range sharedEdits {
			if got := optionText(slug, e.key); got != e.new {
				t.Errorf("%s option %s = %q, want the rebalanced text", slug, e.key, got)
			}
		}
	}
	for _, e := range j5Edits[:1] {
		if got := optionText("bjt-copy-not-in-migration", e.key); got != e.old {
			t.Errorf("an exam outside the migration changed: %q", got)
		}
	}
	for slug, id := range questions {
		var s string
		one(`SELECT text FROM assessment.bjt_question_option WHERE question_id = $1 AND is_correct`, &s, id)
		if s != correctBefore[slug] {
			t.Errorf("%s: correct option changed to %q", slug, s)
		}
	}
	var explanation string
	one(`SELECT explanation_vi FROM assessment.bjt_question WHERE id = $1`, &explanation, questions["bjt-j3-practice-v3"])
	if explanation != explanationNew {
		t.Errorf("J3 explanation not updated: %q", explanation)
	}
	var trainPrompt, trainExplanation string
	if err := tx.QueryRow(ctx, `SELECT prompt, explanation_vi FROM assessment.bjt_question WHERE id = $1`, questions["bjt-j4-practice-v3"]).Scan(&trainPrompt, &trainExplanation); err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(trainPrompt, "各駅だと45分") || !strings.Contains(trainExplanation, "45 phút") {
		t.Errorf("J4 train question still gives both trains the same time: %q / %q", trainPrompt, trainExplanation)
	}

	// Short exams: the shared set is archived, not deleted; 21 new questions per level.
	var oldStatus string
	one(`SELECT status FROM assessment.bjt_question WHERE id = $1`, &oldStatus, questions["bjt-production-bjt-j5"])
	if oldStatus != "archived" {
		t.Errorf("shared question in the J5 short exam is %s, want archived", oldStatus)
	}
	// Only the J5 and J4 short exams change their questions; the shared set stays in J3-J1+.
	for _, slug := range []string{"bjt-production-bjt-j3", "bjt-production-bjt-j1", "bjt-j5-practice-v3", "bjt-copy-not-in-migration"} {
		var status string
		one(`SELECT status FROM assessment.bjt_question WHERE id = $1`, &status, questions[slug])
		if status != "published" {
			t.Errorf("%s question became %s", slug, status)
		}
	}
	var inserted int
	one(`SELECT count(*) FROM assessment.bjt_question qn JOIN assessment.bjt_test_section s ON s.id = qn.section_id
		JOIN assessment.bjt_mock_test t ON t.id = s.test_id WHERE 'short-exam-v2' = ANY (qn.tags) AND t.slug NOT IN ('bjt-production-bjt-j5', 'bjt-production-bjt-j4')`, &inserted)
	if inserted != 0 {
		t.Errorf("%d new short-exam questions landed outside J5/J4", inserted)
	}
	for slug, first := range map[string]string{"bjt-production-bjt-j5": j5ShortFirst, "bjt-production-bjt-j4": j4ShortFirst} {
		rows, err := tx.Query(ctx, `SELECT qn.prompt, s.code,
				(SELECT count(*) FROM assessment.bjt_question_option o WHERE o.question_id = qn.id),
				(SELECT count(*) FROM assessment.bjt_question_option o WHERE o.question_id = qn.id AND o.is_correct)
			FROM assessment.bjt_question qn JOIN assessment.bjt_test_section s ON s.id = qn.section_id
			JOIN assessment.bjt_mock_test t ON t.id = s.test_id
			WHERE t.slug = $1 AND qn.status = 'published' ORDER BY s.display_order, qn.created_at, qn.id`, slug)
		if err != nil {
			t.Fatal(err)
		}
		prompts, perSection, bad := []string{}, map[string]int{}, 0
		for rows.Next() {
			var p, code string
			var opts, correct int
			if err := rows.Scan(&p, &code, &opts, &correct); err != nil {
				t.Fatal(err)
			}
			prompts = append(prompts, p)
			perSection[code]++
			if opts != 4 || correct != 1 {
				bad++
			}
		}
		rows.Close()
		if len(prompts) != 21 || bad != 0 {
			t.Errorf("%s: %d published questions, %d without 4 options and one answer", slug, len(prompts), bad)
			continue
		}
		if prompts[0] != first {
			t.Errorf("%s: first question = %q", slug, prompts[0])
		}
		want := map[string]int{"LC_SCENE": 3, "LC_STATEMENT": 3, "LC_INTEGRATED": 2, "LR_SITUATION": 2, "LR_DOCUMENT": 2, "LR_INTEGRATED": 2, "RC_VOCAB_GRAMMAR": 3, "RC_EXPRESSION": 2, "RC_INTEGRATED": 2}
		for code, n := range want {
			if perSection[code] != n {
				t.Errorf("%s %s: %d questions, want %d", slug, code, perSection[code], n)
			}
		}
		if slug == "bjt-production-bjt-j5" && prompts[20] != j5ShortLast {
			t.Errorf("J5 short exam is out of order; last = %q", prompts[20])
		}
	}

	// A second run is a no-op.
	snapshot := `SELECT md5(string_agg(qn.id::text || qn.status || qn.prompt || qn.explanation_vi || o.option_key || o.text || o.is_correct::text, '|' ORDER BY qn.id, o.option_key))
		FROM assessment.bjt_question qn JOIN assessment.bjt_question_option o ON o.question_id = qn.id`
	var first, second string
	one(snapshot, &first)
	run()
	one(snapshot, &second)
	if first != second {
		t.Errorf("second run changed data")
	}
}

var examFixtures = []fixtureQuestion{
	{slug: "bjt-j5-practice-v3", section: "RC_VOCAB_GRAMMAR", prompt: "毎朝、出勤＿＿メールをチェックします。", explanation: "'したら' = sau khi. Mỗi sáng sau khi đến công ty thì kiểm tra email.", options: []fixtureOption{{"A", "して", false}, {"B", "したら", true}, {"C", "すると", false}, {"D", "しても", false}}},
	{slug: "bjt-production-bjt-j3", section: "LC_SCENE", prompt: "会議室で上司が「この案件の進捗はどうなっていますか」と聞いています。適切な応答を選んでください。", explanation: "Trong cuộc họp nội bộ, khi cấp trên hỏi về tiến độ dự án, câu trả lời phù hợp nhất là báo cáo tình trạng hiện tại một cách ngắn gọn và rõ ràng.", options: []fixtureOption{{"A", "はい、現在80%まで完了しております。来週中に最終報告をまとめる予定です。", true}, {"B", "すみません、ちょっと分かりません。", false}, {"C", "その件については、また今度お話しします。", false}, {"D", "お疲れさまです。会議は何時に始まりますか。", false}}},
	{slug: "bjt-j3-practice-v3", section: "RC_EXPRESSION", prompt: "見積書を送付するメールで「＿＿」", explanation: "B phù hợp với email công việc vì dùng 「ご依頼いただきました」để nhắc yêu cầu của đối tác, 「添付いたします」để thông báo đính kèm và 「ご査収のほど」để đề nghị kiểm tra trang trọng. A và C quá cụt, D thân mật nên không phù hợp với email đối tác.", options: []fixtureOption{{"A", "見積もりです。確認してください。", false}, {"B", "ご依頼いただきましたお見積書を添付いたします。ご査収のほどよろしくお願いいたします。", true}, {"C", "見積書を作りました。", false}, {"D", "添付の見積書を見てね。", false}}},
	{slug: "bjt-j4-practice-v3", section: "LR_DOCUMENT", prompt: "電車の時刻表を見ながら説明を聞いています。「この電車は各駅停車で、次の急行は15分後です。急行なら○○駅まで20分、各駅だと35分かかります」。急いでいる場合、どうしますか。", explanation: "Tàu chậm: 35 phút. Tàu nhanh: 20 phút nhưng 15 phút nữa mới có. Nếu gấp → đợi tàu nhanh.", options: []fixtureOption{{"A", "各駅停車に乗る。", false}, {"B", "15分待って急行に乗る。", true}, {"C", "タクシーに乗る。", false}, {"D", "バスに乗る。", false}}},
	{slug: "bjt-production-bjt-j1", section: "LC_SCENE", prompt: "会議室で上司が「この案件の進捗はどうなっていますか」と聞いています。適切な応答を選んでください。", explanation: "Trong cuộc họp nội bộ, khi cấp trên hỏi về tiến độ dự án, câu trả lời phù hợp nhất là báo cáo tình trạng hiện tại một cách ngắn gọn và rõ ràng.", options: []fixtureOption{{"A", "はい、現在80%まで完了しております。来週中に最終報告をまとめる予定です。", true}, {"B", "すみません、ちょっと分かりません。", false}, {"C", "その件については、また今度お話しします。", false}, {"D", "お疲れさまです。会議は何時に始まりますか。", false}}},
	{slug: "bjt-production-bjt-j5", section: "LC_SCENE", prompt: "会議室で上司が「この案件の進捗はどうなっていますか」と聞いています。適切な応答を選んでください。", explanation: "Trong cuộc họp nội bộ, khi cấp trên hỏi về tiến độ dự án, câu trả lời phù hợp nhất là báo cáo tình trạng hiện tại một cách ngắn gọn và rõ ràng.", options: []fixtureOption{{"A", "はい、現在80%まで完了しております。来週中に最終報告をまとめる予定です。", true}, {"B", "すみません、ちょっと分かりません。", false}, {"C", "その件については、また今度お話しします。", false}, {"D", "お疲れさまです。会議は何時に始まりますか。", false}}},
	{slug: "bjt-copy-not-in-migration", section: "RC_VOCAB_GRAMMAR", prompt: "毎朝、出勤＿＿メールをチェックします。", explanation: "'したら' = sau khi. Mỗi sáng sau khi đến công ty thì kiểm tra email.", options: []fixtureOption{{"A", "して", false}, {"B", "したら", true}, {"C", "すると", false}, {"D", "しても", false}}},
}
var j5Edits = []fixtureEdit{{"A", "して", "したのに"}, {"C", "すると", "したけど"}}
var sharedEdits = []fixtureEdit{{"C", "その件については、また今度お話しします。", "申し訳ございません、その件につきましては担当外でございますので、他の者にお尋ねください。"}}

const explanationNew = "B phù hợp với email công việc vì dùng 「ご依頼いただきました」để nhắc yêu cầu của đối tác, 「添付いたします」để thông báo đính kèm và 「ご査収のほど」để đề nghị kiểm tra trang trọng. A quá cụt, D thân mật nên không phù hợp với email đối tác. C tuy lịch sự nhưng là câu của người nhận báo giá (cảm ơn đã gửi), không phải của người gửi."

var j5ShortFirst = "朝、事務所で田中さんが「おはようございます」と言って、入ってきました。時計は8時50分です。どんな場面ですか。"
var j5ShortLast = "次のお知らせを読んでください。\n\n「お知らせ\n来週の月曜日は、工場は休みです。\n火曜日は、いつもより1時間早く、朝7時に来てください。\n工場長」\n\nいつもは、朝何時に工場に来ますか。"
var j4ShortFirst = "事務所で、山本さんが同僚に「すみません、このペン、ちょっと借りてもいいですか」と聞いています。山本さんは何をしたいですか。"
