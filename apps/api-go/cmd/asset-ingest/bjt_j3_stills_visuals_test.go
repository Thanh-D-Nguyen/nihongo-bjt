package main

import (
	"bytes"
	"context"
	"encoding/json"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/media"
)

func TestJ3VisualStillsOperator(t *testing.T) {
	dsn := os.Getenv("TEST_DATABASE_URL")
	if dsn == "" {
		t.Fatal("TEST_DATABASE_URL is required for the J3 media operator integration test")
	}
	// This fixture starts multiple bounded CLI subprocesses against all nineteen images.
	ctx, cancel := context.WithTimeout(context.Background(), 120*time.Second)
	defer cancel()
	db, e := pgxpool.New(ctx, dsn)
	if e != nil {
		t.Fatal(e)
	}
	defer db.Close()
	dir := t.TempDir()
	bin := filepath.Join(dir, "asset-ingest")
	if out, e := exec.Command("go", "build", "-o", bin, ".").CombinedOutput(); e != nil {
		t.Fatalf("build: %v %s", e, out)
	}
	const template = "a74b0e38-f73e-49fe-87e2-b38140165fbf"
	dbRun := func(q string, args ...any) {
		t.Helper()
		if _, e := db.Exec(ctx, q, args...); e != nil {
			t.Fatal(e)
		}
	}
	dbRun(`INSERT INTO assessment.bjt_mock_test(id,slug,title_vi,type,status,level,updated_at) VALUES($1,'bjt-j3-practice-v3','J3 operator fixture','practice','published','J3',now())`, template)
	defer db.Exec(context.Background(), `DELETE FROM assessment.bjt_mock_test WHERE id=$1`, template)
	items := []struct {
		id, section, prompt, scenario, alt, correct string
		choices                                     []string
	}{
		{"af955950-5d04-46e2-b8f4-af0a6254f1d2", "LC_SCENE", "社員がプロジェクターにパソコンをつなぎながら「すみません、画面が映るまで少々お待ちください」と言っています。会議室に数人が座っています。", "会議室。プレゼンの準備中。", "ビジネスシーンの写真：会議室。プレゼンの準備中。", "B", []string{"会議が終わったところです。", "プレゼンの準備をしています。", "故障したパソコンを自分で修理しています。", "動画を見ています。"}},
		{"0154d6d5-2ebc-4d81-adb3-4df8a2cd1149", "LC_SCENE", "部長と課長がグラフを見ながら「前年比で売上が15%伸びていますね」「はい、新製品の効果が大きいです」と話しています。", "部長室。売上報告のグラフがモニターに映っている。", "ビジネスシーンの写真：部長室。売上報告のグラフがモニターに映っている。", "B", []string{"人事評価の面談をしている。", "売上実績について報告している。", "これから出す新製品の企画を相談している。", "予算を削減する話をしている。"}},
		{"d296405d-9369-4c00-9fba-1d787f7938b1", "LC_SCENE", "空港のロビーで社員がスーツケースを引きながら携帯電話で「はい、今空港に着きました。これからホテルに向かいます」と話しています。", "空港の到着ロビー。出張中の社員。", "ビジネスシーンの写真：空港の到着ロビー。出張中の社員。", "A", []string{"出張先から上司に報告している。", "旅行の予約をしている。", "タクシーを呼んでいる。", "ホテルのフロントでチェックインしている。"}},
		{"39eae79c-0201-4ea9-b08a-c898e447c78b", "LC_SCENE", "社員2人がホワイトボードの前で「納期は来月20日で、作業工程はこの3つに分けましょう」「人員は各工程2人ずつでどうですか」と議論しています。", "会議室。プロジェクトの計画会議。", "ビジネスシーンの写真：会議室。プロジェクトの計画会議。", "A", []string{"プロジェクトの計画を立てている。", "人事異動について話している。", "残業時間を計算している。", "新入社員研修のスケジュールを決めている。"}},
		{"3bcf0bd7-a888-402c-a78e-8b5cc895304d", "LC_SCENE", "社員がパソコンの画面で「出張申請書」というフォームに日程や行き先を入力しています。隣の社員が「行き先は大阪支社？」と聞いています。", "オフィスのデスク。", "ビジネスシーンの写真：オフィスのデスク。", "B", []string{"有給休暇を申請している。", "出張の申請書を作成している。", "大阪支社への転勤の手続きをしている。", "交通費の精算をしている。"}},
		{"50d843b8-cba8-40d5-bd94-5d00679bab02", "LC_SCENE", "課長がチームメンバーに「今回のクレーム、原因を調べて明日までに報告書を出して」と言っています。メンバーがノートに書き留めています。", "オフィス。緊急のミーティング。", "ビジネスシーンの写真：オフィス。緊急のミーティング。", "B", []string{"新製品の開発スケジュールについて相談している。", "クレームの原因調査を指示している。", "報告書の書き方を教えている。", "明日の会議の準備をしている。"}},
		{"3883da7e-85ee-40b4-91d6-2fa9e9d2f900", "LC_SCENE", "社員が電話で「在庫を確認いたしますので、折り返しお電話してもよろしいでしょうか」と話しています。メモを取りながら電話をしています。", "オフィスの自席。取引先からの問い合わせ。", "ビジネスシーンの写真：オフィスの自席。取引先からの問い合わせ。", "B", []string{"注文をキャンセルしている。", "在庫確認のため折り返し電話を提案している。", "在庫がないため、取引先からの注文を断っている。", "新しい商品を注文している。"}},
		{"c4d4abfe-3b50-470e-b502-85cd300771ce", "LC_SCENE", "3人の社員がランチを食べながら「来週の歓送迎会、幹事は誰がやる？」「私がやりますよ。店は前回のところでいいですか」と話しています。", "社員食堂。昼休み。", "ビジネスシーンの写真：社員食堂。昼休み。", "B", []string{"仕事の相談をしている。", "歓送迎会の幹事を決めている。", "ランチの注文をしている。", "前回行ったレストランの味を評価している。"}},
		{"2354bdba-8416-4dcb-b078-9b83d29249dc", "LR_SITUATION", "会議室のドアに「〇〇プロジェクト キックオフミーティング　13:30～15:00　参加者：企画部・技術部・営業部」と書いてあります。この会議は何の会議ですか。", "会議室前。張り紙を見ている。", "ビジネスシーンの写真：会議室前。張り紙を見ている。", "B", []string{"プロジェクトの進捗を報告する定例会議。", "プロジェクトの開始会議。", "送別会。", "採用面接。"}},
		{"1b5b03b8-be14-4d9d-82fe-7545fcd8107f", "LR_SITUATION", "メールに「cc: 山田部長、佐藤課長　件名：A社提案書レビューのお願い　添付の提案書についてご確認・ご意見をいただけますでしょうか。金曜日までにお願いいたします」と書いてあります。レビュー期限はいつですか。", "メールを読んでいる。", "ビジネスシーンの写真：メールを読んでいる。", "C", []string{"今日中。", "明日まで。", "金曜日まで。", "来週まで。"}},
		{"50af86a0-dedb-454c-9528-dde2e3197de5", "LR_SITUATION", "名刺に「株式会社テクノソリューションズ　取締役　営業本部長　高橋誠」と書いてあります。この方の立場は？", "名刺交換後。名刺を見ている。", "ビジネスシーンの写真：名刺交換後。名刺を見ている。", "C", []string{"一般社員。", "現場で働く課長クラスの中間管理職。", "経営に関わる上級管理職。", "新入社員。"}},
		{"e9883f4c-3c00-45ce-8b40-f4b1576ea1b2", "LR_SITUATION", "社内ポータルに「10月1日付 人事異動のお知らせ：営業部 佐藤太郎 → 海外事業部 主任」と掲載されています。佐藤さんはどうなりますか。", "社内ポータルサイトを見ている。", "ビジネスシーンの写真：社内ポータルサイトを見ている。", "B", []string{"退職する。", "海外事業部に異動して主任になる。", "営業部に残ったまま、海外事業も担当する。", "出向する。"}},
		{"a030ffea-73f3-4101-9142-7530641ae59c", "LR_SITUATION", "取引先からのFAXに「ご注文書　品名：プリンタートナー型番CT-200　数量：50個　納品希望日：11月15日　送付先：東京本社」と書いてあります。何を50個納品しますか。", "FAXを確認している。", "ビジネスシーンの写真：FAXを確認している。", "B", []string{"プリンター本体。", "プリンタートナー。", "コピー用紙。", "インクカートリッジ。"}},
		{"20aeb267-c9bf-43d7-b3a8-36cc0be04ce4", "LR_DOCUMENT", "プロジェクトのガントチャートを見ながら説明しています。「設計フェーズは4月～5月、開発は5月～8月、テストは8月～9月、リリースは10月1日です。現在7月ですので、開発フェーズの真ん中です」。テスト開始はいつですか。", "プロジェクト管理ツールの画面を見ている。", "資料・グラフ：プロジェクト管理ツールの画面を見ている。", "C", []string{"5月。", "7月。", "8月。", "9月。"}},
		{"bfd4b139-73d4-4ee6-8dd9-da7165439953", "LR_DOCUMENT", "顧客満足度アンケートの結果を見ています。「品質：4.5/5点、価格：3.2/5点、サービス：4.0/5点、納期：3.8/5点」。評価が最も低い項目は？", "アンケート結果の一覧表。", "資料・グラフ：アンケート結果の一覧表。", "B", []string{"品質。", "価格。", "サービス。", "納期。"}},
		{"61ca22c9-b2b4-4094-8199-c6067fde7dd6", "LR_INTEGRATED", "予算表を見ながら経理部長が説明しています。「今年度の広告予算は500万円です。前年は400万円でした。ただし、来期は10%削減の方針です」。来期の広告予算はいくらですか。", "予算会議。予算表のスライドが映っている。", "資料・グラフ：予算会議。予算表のスライドが映っている。", "B", []string{"400万円。", "450万円。", "500万円。", "550万円。"}},
		{"0a3651df-ce9e-44ba-8d85-cbe8acd74af5", "LR_INTEGRATED", "工場の生産計画表を見ながら工場長が説明しています。「A製品は月産1000個、B製品は月産500個です。来月からB製品の需要が増えるので、B製品を800個に増やして、その分A製品を700個に減らします」。来月のA製品の生産数は？", "生産計画会議。計画表を見ている。", "資料・グラフ：生産計画会議。計画表を見ている。", "C", []string{"1000個。", "800個。", "700個。", "500個。"}},
		{"45164f1f-7ef8-4458-bc4f-f718f39b3d3f", "LR_INTEGRATED", "取引先との商談で、価格比較表を見ながら話しています。「弊社のA案は初期費用100万円・月額5万円、B案は初期費用50万円・月額8万円です。2年間でのトータルコストをご覧ください」。2年間でA案のトータルコストは？", "商談。価格比較表を見ている。", "資料・グラフ：商談。価格比較表を見ている。", "B", []string{"160万円。", "220万円。", "242万円。", "200万円。"}},
		{"8a907dd5-0c8c-4e6a-8901-2285e1ca622d", "LR_INTEGRATED", "旅行会社が団体旅行の行程表を説明しています。「1日目：新幹線で京都（10:00着）→清水寺→ホテル。2日目：嵐山→金閣寺→新幹線で東京（18:00着）。昼食はどちらの日も自由行動中に各自でお願いします」。2日目の最後の観光地は？", "社員旅行の説明会。行程表を配布されている。", "資料・グラフ：社員旅行の説明会。行程表を配布されている。", "C", []string{"清水寺。", "嵐山。", "金閣寺。", "東京タワー。"}},
	}
	sections := make(map[string]string)
	for i, code := range []string{"LC_SCENE", "LR_SITUATION", "LR_DOCUMENT", "LR_INTEGRATED"} {
		var id string
		if e := db.QueryRow(ctx, `INSERT INTO assessment.bjt_test_section(test_id,code,title_vi,display_order) VALUES($1,$2,'Section',$3) RETURNING id`, template, code, i+1).Scan(&id); e != nil {
			t.Fatal(e)
		}
		sections[code] = id
	}
	var ids []string
	for _, x := range items {
		ids = append(ids, x.id)
		dbRun(`INSERT INTO assessment.bjt_question(id,section_id,prompt,scenario,image_alt,explanation_vi,skill_tag,status,updated_at) VALUES($1,$2,$3,$4,$5,'keep explanation','fixture','published',now())`, x.id, sections[x.section], x.prompt, x.scenario, x.alt)
		for k, choice := range x.choices {
			key := string(rune('A' + k))
			dbRun(`INSERT INTO assessment.bjt_question_option(question_id,option_key,text,is_correct) VALUES($1,$2,$3,$4)`, x.id, key, choice, key == x.correct)
		}
	}
	defer db.Exec(context.Background(), `DELETE FROM media.asset WHERE provenance->>'releaseBatch'='j3-original-visuals-bjt844-v1'`)
	type report struct {
		Mode      string
		Changed   int
		Questions []struct{ ID, ImageURL string }
	}
	command := func(mode string) (report, string, error) {
		t.Helper()
		cmd := exec.Command(bin, "-bjt-j3-visual-stills", mode)
		cmd.Env = append(os.Environ(), "DATABASE_URL="+dsn, "MEDIA_BASE_PATH="+filepath.Join(dir, "media"))
		out, e := cmd.CombinedOutput()
		var r report
		if e == nil {
			e = json.Unmarshal(out, &r)
		}
		return r, string(out), e
	}
	assertMode := func(mode string, want int) report {
		t.Helper()
		r, out, e := command(mode)
		if e != nil || r.Mode != mode || r.Changed != want || len(r.Questions) != 19 {
			t.Fatalf("exact nineteen J3 original visuals operator must return %s (%d changes): %v %s", mode, want, e, out)
		}
		return r
	}
	assertMode("check", 0)
	// Even the expected IDs, source text, and old media state are not sufficient on a non-practice form.
	dbRun(`UPDATE assessment.bjt_mock_test SET type='official' WHERE id=$1`, template)
	if _, out, e := command("apply"); e == nil || !strings.Contains(out, "expected published free J3 practice target") {
		t.Fatalf("non-practice target not refused: %v %s", e, out)
	}
	dbRun(`UPDATE assessment.bjt_mock_test SET type='practice' WHERE id=$1`, template)
	dbRun(`UPDATE assessment.bjt_mock_test SET level='J5' WHERE id=$1`, template)
	if _, out, e := command("apply"); e == nil || !strings.Contains(out, "expected published free J3 practice target") {
		t.Fatalf("wrong practice level not refused: %v %s", e, out)
	}
	dbRun(`UPDATE assessment.bjt_mock_test SET level='J3' WHERE id=$1`, template)
	if _, e := os.Stat(filepath.Join(dir, "media")); !os.IsNotExist(e) {
		t.Fatal("check created filesystem state")
	}
	dbRun(`UPDATE assessment.bjt_question_option SET text='changed' WHERE question_id=$1 AND option_key='D'`, items[18].id)
	if _, out, e := command("apply"); e == nil || !strings.Contains(out, "source content changed") {
		t.Fatalf("drift not refused: %v %s", e, out)
	}
	var n int
	if e := db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id::text = ANY($1) AND image_url IS NOT NULL`, ids).Scan(&n); e != nil || n != 0 {
		t.Fatalf("failed batch changed images: %d %v", n, e)
	}
	dbRun(`UPDATE assessment.bjt_question_option SET text=$2 WHERE question_id=$1 AND option_key='D'`, items[18].id, items[18].choices[3])
	last := items[18].id
	dbRun(`UPDATE assessment.bjt_question SET image_url='' WHERE id=$1`, last)
	if _, out, e := command("apply"); e == nil || !strings.Contains(out, "existing illustration or alt differs") {
		t.Fatalf("empty URL is not the required pending NULL: %v %s", e, out)
	}
	if e := db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id::text = ANY($1) AND image_url IS NOT NULL`, ids).Scan(&n); e != nil || n != 1 {
		t.Fatalf("empty-URL conflict changed other questions: %d %v", n, e)
	}
	if e := db.QueryRow(ctx, `SELECT count(*) FROM media.asset WHERE provenance->>'releaseBatch'=$1`, "j3-original-visuals-bjt844-v1").Scan(&n); e != nil || n != 0 {
		t.Fatalf("conflicting batch registered any assets: %d %v", n, e)
	}
	if _, e := os.Stat(filepath.Join(dir, "media")); !os.IsNotExist(e) {
		t.Fatal("conflicting batch created filesystem state")
	}
	dbRun(`UPDATE assessment.bjt_question SET image_url=NULL WHERE id=$1`, last)
	r := assertMode("apply", 19)
	assertMode("apply", 0)
	bucket, err := media.OpenBucket(filepath.Join(dir, "media"))
	if err != nil {
		t.Fatal(err)
	}
	defer media.CloseBucket(bucket)
	for _, x := range r.Questions {
		id := strings.TrimSuffix(strings.TrimPrefix(x.ImageURL, "/api/media/"), "/stream")
		data, e := os.ReadFile(filepath.Join(dir, "media", "bjt-practice", id))
		if e != nil || len(data) == 0 {
			t.Fatalf("missing immutable asset: %v", e)
		}
		registered, err := media.NewStore(db).GetAsset(ctx, id)
		if err != nil || registered == nil || !registered.IsPublicBJTPractice() || registered.ContentType != "image/webp" {
			t.Fatalf("asset unavailable to normal media serving: %+v %v", registered, err)
		}
		served, err := bucket.ReadAll(ctx, registered.StorageKey)
		if err != nil || !bytes.Equal(served, data) {
			t.Fatalf("file bucket did not serve the immutable bytes: %v", err)
		}
	}
	if e := db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id::text = ANY($1) AND explanation_vi='keep explanation' AND audio_url IS NULL AND audio_script IS NULL AND image_url IS NOT NULL`, ids).Scan(&n); e != nil || n != 19 {
		t.Fatalf("non-image data changed: %d %v", n, e)
	}
	if e := db.QueryRow(ctx, `SELECT count(*) FROM media.asset WHERE provenance->>'releaseBatch'=$1 AND provenance->>'typeface' LIKE 'Noto Sans CJK JP%' AND owner_user_id IS NULL`, "j3-original-visuals-bjt844-v1").Scan(&n); e != nil || n != 11 {
		t.Fatalf("sign attribution or ownerless audience changed: %d %v", n, e)
	}
	assertMode("undo", 19)
	assertMode("undo", 0)
	if e := db.QueryRow(ctx, `SELECT count(*) FROM media.asset WHERE provenance->>'releaseBatch'=$1 AND status='blocked' AND rights_status='blocked'`, "j3-original-visuals-bjt844-v1").Scan(&n); e != nil || n != 19 {
		t.Fatalf("undo did not block all nineteen media records: %d %v", n, e)
	}
	for _, x := range items {
		if e := db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id=$1 AND image_alt=$2 AND image_url IS NULL`, x.id, x.alt).Scan(&n); e != nil || n != 1 {
			t.Fatalf("undo failed to restore exact data: %d %v", n, e)
		}
	}
}
