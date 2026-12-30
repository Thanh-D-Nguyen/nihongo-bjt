package scenario

import (
	"context"
	"os"
	"testing"
)

// TestContentQualityMigration covers the data fixes for the kiokoto.com test
// report (#55, #84, #102, #107, #114, #115, #132). It seeds the old text,
// applies the migration twice and checks the new text and that the second run
// changes nothing.
func TestContentQualityMigration(t *testing.T) {
	db := scenarioTestPool(t)
	ctx := context.Background()
	tx, err := db.Begin(ctx)
	if err != nil {
		t.Fatal(err)
	}
	defer tx.Rollback(ctx)

	exec := func(q string, args ...any) {
		t.Helper()
		if _, err := tx.Exec(ctx, q, args...); err != nil {
			t.Fatalf("%s: %v", q, err)
		}
	}
	lexeme := func(headword, meaning string) string {
		t.Helper()
		var id string
		if err := tx.QueryRow(ctx, `INSERT INTO content.lexeme (headword, short_meaning_vi, updated_at) VALUES ($1, $2, CURRENT_TIMESTAMP) RETURNING id::text`, headword, meaning).Scan(&id); err != nil {
			t.Fatal(err)
		}
		exec(`INSERT INTO content.lexeme_sense (lexeme_id, position, meaning_vi) VALUES ($1, 1, $2)`, id, meaning)
		return id
	}
	exec(`INSERT INTO content.lexeme (headword, kanji_meaning_vi, updated_at) VALUES ('警察署テスト', 'trạm cánh sát', CURRENT_TIMESTAMP)`)
	maiban := lexeme("毎晩", "đêm đêm; hàng tối; tối tối")
	keisatsu := lexeme("警察", "cánh sát; cảnh sát; thám tử; công an; tuần cảnh; cảnh sát")
	dou := lexeme("同", "đồng; này")
	repeated := lexeme("重複テスト", "một; hai; một")
	typo := lexeme("交番テスト", "đồn Cánh sát")
	// A ';' inside brackets is not a list separator, so this list must survive.
	bracketed := lexeme("括弧テスト", "đi (bằng xe; bằng tàu); đến (bằng xe; bằng tàu)")
	var sentence string
	if err := tx.QueryRow(ctx, `INSERT INTO content.example_sentence (japanese_text, translation_vi, updated_at) VALUES ('警察が来た。', 'Cánh sát đã đến.', CURRENT_TIMESTAMP) RETURNING id::text`).Scan(&sentence); err != nil {
		t.Fatal(err)
	}
	var bakari, hoshii, tai string
	grammar := func(pattern, meaning string, id *string) {
		t.Helper()
		if err := tx.QueryRow(ctx, `INSERT INTO content.grammar_point (pattern, meaning_vi, updated_at) VALUES ($1, $2, CURRENT_TIMESTAMP) RETURNING id::text`, pattern, meaning).Scan(id); err != nil {
			t.Fatal(err)
		}
	}
	grammar("ばかりに", "Chỉ vì", &bakari)
	exec(`INSERT INTO content.grammar_point_detail (grammar_point_id, position, meaning_vi) VALUES ($1, 1, 'Chỉ vì')`, bakari)
	grammar("～てほしいばかりに", "Chỉ vì muốn", &hoshii)
	grammar("～たいばかりに", "Chỉ vì muốn ....", &tai)
	exec(`INSERT INTO gamification.achievement_definition (slug, name_key, description_key, category, metric_key, updated_at)
		VALUES ('daily-explorer', 'a', 'b', 'social', 'sessions', CURRENT_TIMESTAMP)
		ON CONFLICT (slug) DO UPDATE SET category = 'social'`)

	sql, err := os.ReadFile("../../../../packages/database/prisma/migrations/20261216150000_content_quality_fixes/migration.sql")
	if err != nil {
		t.Fatal(err)
	}
	if _, err := tx.Exec(ctx, string(sql)); err != nil {
		t.Fatalf("apply content quality migration: %v", err)
	}

	meaning := func(id string) (short, sense string) {
		t.Helper()
		if err := tx.QueryRow(ctx, `SELECT l.short_meaning_vi, s.meaning_vi FROM content.lexeme l JOIN content.lexeme_sense s ON s.lexeme_id = l.id WHERE l.id = $1`, id).Scan(&short, &sense); err != nil {
			t.Fatal(err)
		}
		return
	}
	for _, c := range []struct{ id, want string }{
		{maiban, "mỗi tối; hằng đêm"},
		{keisatsu, "cảnh sát; công an"},
		{dou, "cùng, giống nhau; (đứng trước danh từ) … nói trên, … đó"},
		{repeated, "một; hai"},
		{typo, "đồn Cảnh sát"},
		{bracketed, "đi (bằng xe; bằng tàu); đến (bằng xe; bằng tàu)"},
	} {
		if short, sense := meaning(c.id); short != c.want || sense != c.want {
			t.Errorf("lexeme meaning = %q / sense %q, want %q", short, sense, c.want)
		}
	}
	var kanjiTypos int
	if err := tx.QueryRow(ctx, `SELECT count(*) FROM content.lexeme WHERE kanji_meaning_vi LIKE '%cánh sát%'`).Scan(&kanjiTypos); err != nil {
		t.Fatal(err)
	}
	if kanjiTypos != 0 {
		t.Errorf("%d kanji meanings still spell cánh sát", kanjiTypos)
	}
	var translation string
	if err := tx.QueryRow(ctx, `SELECT translation_vi FROM content.example_sentence WHERE id = $1`, sentence).Scan(&translation); err != nil {
		t.Fatal(err)
	}
	if translation != "Cảnh sát đã đến." {
		t.Errorf("example translation = %q, want the cảnh sát spelling", translation)
	}
	for id, want := range map[string]string{
		bakari: "Chỉ vì … (nên dẫn tới kết quả xấu, đáng tiếc)",
		hoshii: "Chỉ vì muốn (người khác) … (mà phải làm điều vất vả hoặc không hay)",
		tai:    "Chỉ vì quá muốn … (mà phải làm điều vất vả hoặc không hay)",
	} {
		var got string
		if err := tx.QueryRow(ctx, `SELECT meaning_vi FROM content.grammar_point WHERE id = $1`, id).Scan(&got); err != nil {
			t.Fatal(err)
		}
		if got != want {
			t.Errorf("grammar meaning = %q, want %q", got, want)
		}
	}
	var detail string
	if err := tx.QueryRow(ctx, `SELECT meaning_vi FROM content.grammar_point_detail WHERE grammar_point_id = $1`, bakari).Scan(&detail); err != nil {
		t.Fatal(err)
	}
	if detail != "Chỉ vì … (nên dẫn tới kết quả xấu, đáng tiếc)" {
		t.Errorf("grammar detail meaning = %q, want the same nuance as the card", detail)
	}
	var category string
	if err := tx.QueryRow(ctx, `SELECT category FROM gamification.achievement_definition WHERE slug = 'daily-explorer'`).Scan(&category); err != nil {
		t.Fatal(err)
	}
	if category != "learning" {
		t.Errorf("daily-explorer category = %q, want learning", category)
	}

	var title, icon, description string
	if err := tx.QueryRow(ctx, `SELECT title_vi, icon_emoji, description_vi FROM content.business_scenario WHERE slug = 'life101-request-english-menu'`).Scan(&title, &icon, &description); err != nil {
		t.Fatal(err)
	}
	if title != "Hỏi cách ăn một món lạ" || icon != "🍽️" || description != "Khi đi ăn hoặc đặt bàn ở nhà hàng, quán ăn." {
		t.Errorf("english-menu scenario = %q %q %q, want the how-to-eat scenario with a dining icon and scene", title, icon, description)
	}
	for slug, want := range map[string]string{
		"life101-community-lost-item":   "Tại quầy đồ thất lạc ở nhà ga.",
		"life101-community-city-office": "Tại tòa thị chính.",
		"life101-work-running-late":     "Khi trao đổi công việc với cấp trên hoặc đồng nghiệp.",
		"life101-family-visit":          "Khi trao đổi với người thân trong gia đình.",
	} {
		var got string
		if err := tx.QueryRow(ctx, `SELECT description_vi FROM content.business_scenario WHERE slug = $1`, slug).Scan(&got); err != nil {
			t.Fatal(err)
		}
		if got != want {
			t.Errorf("%s description = %q, want %q", slug, got, want)
		}
	}
	var englishMenu, mapIcons, titleDescriptions, genericFeedback, namedFeedback int
	err = tx.QueryRow(ctx, `SELECT
		(SELECT count(*) FROM content.scenario_choice WHERE text_ja = '英語のメニューはありますか。'),
		(SELECT count(*) FROM content.business_scenario WHERE slug LIKE 'life101-%' AND icon_emoji = '🗾'),
		(SELECT count(*) FROM content.business_scenario WHERE slug LIKE 'life101-%' AND description_vi = title_vi),
		(SELECT count(*) FROM content.scenario_choice WHERE feedback_vi IN ('Câu này truyền đạt yêu cầu hoặc thông tin phù hợp với tình huống.', 'Câu này diễn đạt một nhu cầu khác. Hãy chọn câu phù hợp với tình huống.')),
		(SELECT count(*) FROM content.scenario_choice c JOIN content.scenario_step st ON st.id = c.step_id JOIN content.business_scenario s ON s.id = st.scenario_id WHERE s.slug LIKE 'life101-%' AND c.feedback_vi LIKE '%"' || rtrim(c.text_vi, '.') || '"%')`).Scan(&englishMenu, &mapIcons, &titleDescriptions, &genericFeedback, &namedFeedback)
	if err != nil {
		t.Fatal(err)
	}
	if englishMenu != 0 || mapIcons != 0 || titleDescriptions != 0 || genericFeedback != 0 || namedFeedback < 200 {
		t.Errorf("life scenarios still templated: %d English-menu choices, %d map icons, %d descriptions equal to titles, %d generic feedback lines, %d feedback lines naming their sentence", englishMenu, mapIcons, titleDescriptions, genericFeedback, namedFeedback)
	}

	snapshot := `SELECT md5(string_agg(x, '|' ORDER BY x)) FROM (
		SELECT l.id::text || l.short_meaning_vi || s.meaning_vi AS x FROM content.lexeme l JOIN content.lexeme_sense s ON s.lexeme_id = l.id
		UNION ALL SELECT id::text || COALESCE(translation_vi, '') FROM content.example_sentence
		UNION ALL SELECT id::text || COALESCE(meaning_vi, '') FROM content.grammar_point_detail
		UNION ALL SELECT id::text || meaning_vi FROM content.grammar_point
		UNION ALL SELECT slug || category FROM gamification.achievement_definition
		UNION ALL SELECT s.slug || s.title_vi || COALESCE(s.icon_emoji, '') || COALESCE(s.description_vi, '') FROM content.business_scenario s WHERE s.slug LIKE 'life101-%'
		UNION ALL SELECT c.id::text || c.text_vi || COALESCE(c.text_ja, '') || COALESCE(c.feedback_vi, '') FROM content.scenario_choice c
	) t`
	var first, second string
	if err := tx.QueryRow(ctx, snapshot).Scan(&first); err != nil {
		t.Fatal(err)
	}
	if _, err := tx.Exec(ctx, string(sql)); err != nil {
		t.Fatalf("repeat content quality migration: %v", err)
	}
	if err := tx.QueryRow(ctx, snapshot).Scan(&second); err != nil {
		t.Fatal(err)
	}
	if first != second {
		t.Error("a second run of the content quality migration changed data")
	}
}
