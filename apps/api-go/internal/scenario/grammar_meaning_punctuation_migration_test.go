package scenario

import (
	"context"
	"os"
	"testing"
)

// TestGrammarMeaningPunctuationMigration seeds grammar meanings with the
// typing errors found on kiokoto.com, applies the migration twice and checks
// the tidy text, that clean text is untouched and that the second run changes
// nothing.
func TestGrammarMeaningPunctuationMigration(t *testing.T) {
	db := scenarioTestPool(t)
	ctx := context.Background()
	tx, err := db.Begin(ctx)
	if err != nil {
		t.Fatal(err)
	}
	defer tx.Rollback(ctx)

	cases := []struct{ before, after string }{
		{"Dường như sắp …,tưởng chừng như…", "Dường như sắp …, tưởng chừng như…"},
		{"Gía mà", "Giá mà"},
		{"Nếu  như , thì", "Nếu như, thì"},
		{"a;b", "a; b"},
		{"Gía, gía Gía", "Giá, giá Giá"},
		{"vì,ước muốn;đã", "vì, ước muốn; đã"},
		{"  Chỉ vì  ", "Chỉ vì"},
		// Already clean, a number and Japanese punctuation stay as they are.
		{"Toàn, chỉ, lúc nào cũng…", "Toàn, chỉ, lúc nào cũng…"},
		{"Khoảng 1,000 yên", "Khoảng 1,000 yên"},
		{"～ば、～ほど", "～ば、～ほど"},
		{"giá cả", "giá cả"},
		{"Gíang", "Gíang"},
	}
	ids := make([]string, len(cases))
	for i, c := range cases {
		if err := tx.QueryRow(ctx, `INSERT INTO content.grammar_point (pattern, meaning_vi, updated_at)
			VALUES ($1, $2, '2020-01-01') RETURNING id::text`, "句読点テスト"+string(rune('a'+i)), c.before).Scan(&ids[i]); err != nil {
			t.Fatal(err)
		}
		if _, err := tx.Exec(ctx, `INSERT INTO content.grammar_point_detail (grammar_point_id, position, meaning_vi) VALUES ($1, 1, $2)`, ids[i], c.before); err != nil {
			t.Fatal(err)
		}
	}

	sql, err := os.ReadFile("../../../../packages/database/prisma/migrations/20261217120000_grammar_meaning_punctuation/migration.sql")
	if err != nil {
		t.Fatal(err)
	}
	apply := func() {
		t.Helper()
		if _, err := tx.Exec(ctx, string(sql)); err != nil {
			t.Fatalf("apply grammar meaning migration: %v", err)
		}
	}
	apply()

	for i, c := range cases {
		var point, detail string
		var touched bool
		if err := tx.QueryRow(ctx, `SELECT g.meaning_vi, d.meaning_vi, g.updated_at > '2020-01-01'
			FROM content.grammar_point g JOIN content.grammar_point_detail d ON d.grammar_point_id = g.id
			WHERE g.id = $1`, ids[i]).Scan(&point, &detail, &touched); err != nil {
			t.Fatal(err)
		}
		if point != c.after || detail != c.after {
			t.Errorf("%q became %q / %q, want %q", c.before, point, detail, c.after)
		}
		if touched != (c.before != c.after) {
			t.Errorf("%q updated_at touched = %v, want %v", c.before, touched, c.before != c.after)
		}
	}

	if _, err := tx.Exec(ctx, `UPDATE content.grammar_point SET updated_at = '2020-01-01' WHERE id::text = ANY($1)`, ids); err != nil {
		t.Fatal(err)
	}
	apply()
	var changed int
	if err := tx.QueryRow(ctx, `SELECT count(*) FROM content.grammar_point WHERE id::text = ANY($1) AND updated_at > '2020-01-01'`, ids).Scan(&changed); err != nil {
		t.Fatal(err)
	}
	if changed != 0 {
		t.Fatalf("second run changed %d grammar points", changed)
	}
}
