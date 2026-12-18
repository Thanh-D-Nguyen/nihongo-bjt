package scenario

import (
	"context"
	"os"
	"regexp"
	"testing"
)

const emailScenarioMigration = "../../../../packages/database/prisma/migrations/20261218120000_email_scenario_translations/migration.sql"

const (
	oldStep2Vi = "Tốt lắm! Bây giờ hãy viết phần mở đầu email. Tanaka-san là trưởng phòng kinh doanh (営業部長). Chọn cách xưng hô phù hợp."
	oldStep2Ja = "次はメールの書き出しです。田中さんは営業部長です。"
)

// TestEmailScenarioMigration covers report #103 and #104 for the scenario
// "Email xin lỗi đến muộn họp": step 2 asks for the recipient line, and every
// choice carries a Vietnamese translation, shown the same way on every step.
// It puts back the original seed text, applies the migration twice and checks
// the second run changes nothing.
func TestEmailScenarioMigration(t *testing.T) {
	db := scenarioTestPool(t)
	ctx := context.Background()
	tx, err := db.Begin(ctx)
	if err != nil {
		t.Fatal(err)
	}
	defer tx.Rollback(ctx)

	// Restore the text seeded by 20260515153000_business_scenario, in case the
	// test database already ran the new migration.
	tag, err := tx.Exec(ctx, `UPDATE content.scenario_step st
		SET situation_vi = $1, situation_ja = $2
		FROM content.business_scenario s
		WHERE st.scenario_id = s.id AND s.slug = 'email-late-meeting' AND st.step_order = 2`, oldStep2Vi, oldStep2Ja)
	if err != nil || tag.RowsAffected() != 1 {
		t.Fatalf("seeded email scenario step 2 not found: %v (%d rows)", err, tag.RowsAffected())
	}
	old := map[string]string{
		"1A": "件名: 遅刻のお詫び (Xin lỗi về việc đến muộn)",
		"1B": "件名: すみません (Xin lỗi)",
		"1C": "件名: 会議について (Về cuộc họp)",
		"2A": "ABC株式会社 営業部長 田中様 (Công ty ABC, Trưởng phòng KD, Tanaka-sama)",
		"2B": "田中さんへ (Gửi Tanaka-san)",
		"2C": "田中部長殿 (Trưởng phòng Tanaka)",
		"3A": "今後このようなことがないよう十分注意いたします。何卒よろしくお願い申し上げます。",
		"3B": "すみませんでした。よろしくお願いします。",
		"3C": "以上、よろしくお願いいたします。",
	}
	for key, text := range old {
		tag, err := tx.Exec(ctx, `UPDATE content.scenario_choice c SET text_vi = $3
			FROM content.scenario_step st JOIN content.business_scenario s ON s.id = st.scenario_id
			WHERE c.step_id = st.id AND s.slug = 'email-late-meeting' AND st.step_order = $1 AND c.choice_key = $2`,
			int(key[0]-'0'), key[1:], text)
		if err != nil || tag.RowsAffected() != 1 {
			t.Fatalf("seeded choice %s not found: %v", key, err)
		}
	}

	// A row an editor already changed must be left alone: only the old seed
	// text is replaced.
	const edited = "Tiêu đề: bản dịch đã được biên tập"
	if _, err := tx.Exec(ctx, `UPDATE content.scenario_choice c SET text_vi = $1
		FROM content.scenario_step st JOIN content.business_scenario s ON s.id = st.scenario_id
		WHERE c.step_id = st.id AND s.slug = 'email-late-meeting' AND st.step_order = 1 AND c.choice_key = 'B'`, edited); err != nil {
		t.Fatal(err)
	}
	// Other scenarios must not change, even where their keys and step numbers
	// are the same or their text matches an old value.
	var other string
	if err := tx.QueryRow(ctx, `WITH s AS (
			INSERT INTO content.business_scenario (slug, title_vi, title_ja, description_vi, difficulty, category, icon_emoji, estimated_min, sort_order)
			VALUES ('email-late-meeting-copy-test', 'Bản sao', 'コピー', 'Bản sao', 'beginner', 'email', '📧', 3, 99) RETURNING id)
		INSERT INTO content.scenario_step (scenario_id, step_order, situation_vi, situation_ja, speaker_name, speaker_role)
		SELECT id, 3, 'Bước 3', '最後', 'Hệ thống', 'Narrator' FROM s RETURNING id::text`).Scan(&other); err != nil {
		t.Fatalf("insert another scenario: %v", err)
	}
	if _, err := tx.Exec(ctx, `INSERT INTO content.scenario_choice (step_id, choice_key, text_vi, text_ja, is_optimal, points_awarded)
		VALUES ($1, 'C', $2, $2, false, 0)`, other, old["3C"]); err != nil {
		t.Fatal(err)
	}
	// The copy also has a step 2 holding the old seed text.
	if _, err := tx.Exec(ctx, `INSERT INTO content.scenario_step (scenario_id, step_order, situation_vi, situation_ja, speaker_name, speaker_role)
		SELECT scenario_id, 2, $2, $3, 'Hệ thống', 'Narrator' FROM content.scenario_step WHERE id = $1`, other, oldStep2Vi, oldStep2Ja); err != nil {
		t.Fatal(err)
	}
	otherScenarios := func() string {
		t.Helper()
		var s string
		if err := tx.QueryRow(ctx, `SELECT md5(COALESCE((SELECT string_agg(c.id::text || c.text_vi, '|' ORDER BY c.id) FROM content.scenario_choice c
			JOIN content.scenario_step st ON st.id = c.step_id JOIN content.business_scenario s ON s.id = st.scenario_id
			WHERE s.slug <> 'email-late-meeting'), '') || COALESCE((SELECT string_agg(st.id::text || st.situation_vi || COALESCE(st.situation_ja, ''), '|' ORDER BY st.id)
			FROM content.scenario_step st JOIN content.business_scenario s ON s.id = st.scenario_id WHERE s.slug <> 'email-late-meeting'), ''))`).Scan(&s); err != nil {
			t.Fatal(err)
		}
		return s
	}
	othersBefore := otherScenarios()

	sql, err := os.ReadFile(emailScenarioMigration)
	if err != nil {
		t.Fatal(err)
	}

	// An editor's change to step 2, in either language, must be kept. This
	// runs in a savepoint that is rolled back before the real run.
	for _, column := range []string{"situation_vi", "situation_ja"} {
		sp, err := tx.Begin(ctx)
		if err != nil {
			t.Fatal(err)
		}
		if _, err := sp.Exec(ctx, `UPDATE content.scenario_step st SET `+column+` = 'edited'
			FROM content.business_scenario s WHERE st.scenario_id = s.id AND s.slug = 'email-late-meeting' AND st.step_order = 2`); err != nil {
			t.Fatal(err)
		}
		if _, err := sp.Exec(ctx, string(sql)); err != nil {
			t.Fatalf("apply email scenario migration: %v", err)
		}
		var vi, ja string
		if err := sp.QueryRow(ctx, `SELECT st.situation_vi, st.situation_ja FROM content.scenario_step st
			JOIN content.business_scenario s ON s.id = st.scenario_id WHERE s.slug = 'email-late-meeting' AND st.step_order = 2`).Scan(&vi, &ja); err != nil {
			t.Fatal(err)
		}
		if (column == "situation_vi" && (vi != "edited" || ja != oldStep2Ja)) || (column == "situation_ja" && (ja != "edited" || vi != oldStep2Vi)) {
			t.Errorf("step 2 edited in %s was overwritten: %q / %q", column, vi, ja)
		}
		if err := sp.Rollback(ctx); err != nil {
			t.Fatal(err)
		}
	}

	if _, err := tx.Exec(ctx, string(sql)); err != nil {
		t.Fatalf("apply email scenario migration: %v", err)
	}
	if otherScenarios() != othersBefore {
		t.Error("the migration changed choices of other scenarios")
	}
	var keptEdit string
	if err := tx.QueryRow(ctx, `SELECT c.text_vi FROM content.scenario_choice c
		JOIN content.scenario_step st ON st.id = c.step_id JOIN content.business_scenario s ON s.id = st.scenario_id
		WHERE s.slug = 'email-late-meeting' AND st.step_order = 1 AND c.choice_key = 'B'`).Scan(&keptEdit); err != nil {
		t.Fatal(err)
	}
	if keptEdit != edited {
		t.Errorf("an edited choice was overwritten: %q", keptEdit)
	}

	var stepVi, stepJa string
	if err := tx.QueryRow(ctx, `SELECT st.situation_vi, st.situation_ja FROM content.scenario_step st
		JOIN content.business_scenario s ON s.id = st.scenario_id
		WHERE s.slug = 'email-late-meeting' AND st.step_order = 2`).Scan(&stepVi, &stepJa); err != nil {
		t.Fatal(err)
	}
	if regexp.MustCompile(`mở đầu|Tốt lắm`).MatchString(stepVi) || !regexp.MustCompile(`tên người nhận \(宛名\)`).MatchString(stepVi) {
		t.Errorf("step 2 must ask for the recipient line, not the opening: %q", stepVi)
	}
	if !regexp.MustCompile(`宛名`).MatchString(stepJa) {
		t.Errorf("step 2 Japanese must ask for the recipient line (宛名): %q", stepJa)
	}

	japanese := regexp.MustCompile(`[\p{Hiragana}\p{Katakana}\p{Han}]`)
	rows, err := tx.Query(ctx, `SELECT st.step_order, c.choice_key, c.text_vi, COALESCE(c.text_ja, '') FROM content.scenario_choice c
		JOIN content.scenario_step st ON st.id = c.step_id
		JOIN content.business_scenario s ON s.id = st.scenario_id
		WHERE s.slug = 'email-late-meeting' ORDER BY st.step_order, c.choice_key`)
	if err != nil {
		t.Fatal(err)
	}
	count := 0
	for rows.Next() {
		var step int
		var key, vi, ja string
		if err := rows.Scan(&step, &key, &vi, &ja); err != nil {
			t.Fatal(err)
		}
		count++
		if vi == ja || vi == "" {
			t.Errorf("step %d choice %s has no Vietnamese translation: %q", step, key, vi)
		}
		// 様, さん and 殿 are the honorifics the step teaches, so they may stay.
		if japanese.MatchString(regexp.MustCompile(`様|さん|殿`).ReplaceAllString(vi, "")) {
			t.Errorf("step %d choice %s translation repeats Japanese: %q", step, key, vi)
		}
	}
	rows.Close()
	if count != 9 {
		t.Fatalf("expected 9 choices, got %d", count)
	}

	snapshot := func() string {
		t.Helper()
		var s string
		if err := tx.QueryRow(ctx, `SELECT string_agg(x, '|' ORDER BY x) FROM (
			SELECT st.situation_vi || COALESCE(st.situation_ja, '') AS x FROM content.scenario_step st JOIN content.business_scenario s ON s.id = st.scenario_id WHERE s.slug = 'email-late-meeting'
			UNION ALL SELECT c.text_vi FROM content.scenario_choice c JOIN content.scenario_step st ON st.id = c.step_id JOIN content.business_scenario s ON s.id = st.scenario_id WHERE s.slug = 'email-late-meeting') q`).Scan(&s); err != nil {
			t.Fatal(err)
		}
		return s
	}
	before := snapshot()
	if _, err := tx.Exec(ctx, string(sql)); err != nil {
		t.Fatalf("repeat email scenario migration: %v", err)
	}
	if snapshot() != before {
		t.Error("a second run of the email scenario migration changed data")
	}
}
