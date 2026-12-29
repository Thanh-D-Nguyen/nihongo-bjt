package postgres

import (
	"context"
	"os"
	"testing"

	"github.com/jackc/pgx/v5/pgxpool"
)

// Migration 006 must correct the 会議録 gloss in lexeme + lexeme_sense, leave
// unrelated and already-correct rows untouched, retire (not delete) cached
// exercises embedding the wrong gloss, and be idempotent.
func TestKaigirokuGlossMigration006(t *testing.T) {
	url := os.Getenv("TEST_DATABASE_URL")
	if url == "" {
		t.Fatal("TEST_DATABASE_URL required; run with scripts/quality/with-test-db.sh")
	}
	ctx := context.Background()
	db, err := pgxpool.New(ctx, url)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(db.Close)

	sql, err := os.ReadFile("migrations/006_fix_kaigiroku_gloss.sql")
	if err != nil {
		t.Fatal(err)
	}

	var kaigiroku, gijiroku, kaigirokuValid, unrelatedWrong, exerciseID string
	insertLexeme := func(headword, reading, gloss string) string {
		var id string
		if err := db.QueryRow(ctx, `INSERT INTO content.lexeme (headword, reading, short_meaning_vi, updated_at)
			VALUES ($1, $2, $3, NOW()) RETURNING id::text`, headword, reading, gloss).Scan(&id); err != nil {
			t.Fatalf("insert lexeme %s: %v", headword, err)
		}
		return id
	}
	kaigiroku = insertLexeme("会議録", "かいぎろく", "vụ kiện; nghi thức")
	gijiroku = insertLexeme("議事録", "ぎじろく", "biên bản cuộc họp")
	// Guard fixtures: a 会議録 row with a distinct valid meaning and an
	// unrelated headword carrying the erroneous gloss must both stay untouched,
	// so removing either SQL guard fails this test.
	kaigirokuValid = insertLexeme("会議録", "かいぎろく", "biên bản họp")
	unrelatedWrong = insertLexeme("訴訟", "そしょう", "vụ kiện; nghi thức")
	t.Cleanup(func() {
		_, _ = db.Exec(ctx, `DELETE FROM exercise.exercise WHERE source_id IN ($1, $2, $3, $4)`, kaigiroku, gijiroku, kaigirokuValid, unrelatedWrong)
		_, _ = db.Exec(ctx, `DELETE FROM content.lexeme WHERE id IN ($1, $2, $3, $4)`, kaigiroku, gijiroku, kaigirokuValid, unrelatedWrong)
	})

	if _, err := db.Exec(ctx, `INSERT INTO content.lexeme_sense (lexeme_id, position, part_of_speech, meaning_vi)
		VALUES ($1, 0, 'n', 'vụ kiện, nghi thức'), ($2, 0, 'n', 'biên bản cuộc họp'),
			($3, 0, 'n', 'biên bản họp'), ($4, 0, 'n', 'vụ kiện, nghi thức')`, kaigiroku, gijiroku, kaigirokuValid, unrelatedWrong); err != nil {
		t.Fatalf("insert senses: %v", err)
	}

	generationKey := "meaning_match:lexeme:" + kaigiroku + ":primary-senses-v3"
	if err := db.QueryRow(ctx, `INSERT INTO exercise.exercise
		(generation_key, exercise_type, source_type, source_id, prompt, choices, correct_answer)
		VALUES ($1, 'meaning_match', 'lexeme', $2, '{"question":"会議録"}',
			'[{"key":"A","text":"vụ kiện, nghi thức"}]', '{"key":"A"}')
		RETURNING id::text`, generationKey, kaigiroku).Scan(&exerciseID); err != nil {
		t.Fatalf("insert exercise: %v", err)
	}

	var reviewUser string
	if err := db.QueryRow(ctx, `INSERT INTO exercise.exercise_review_state
		(user_id, exercise_id, state, ease_factor, interval_days, repetitions, lapses, due_at, updated_at)
		VALUES (gen_random_uuid(), $1, 'review', 2.1, 14, 5, 2, NOW(), NOW()) RETURNING user_id::text`, exerciseID).Scan(&reviewUser); err != nil {
		t.Fatalf("insert review state: %v", err)
	}

	// Run twice: the second run must be a no-op (idempotent).
	for run := 1; run <= 2; run++ {
		if _, err := db.Exec(ctx, string(sql)); err != nil {
			t.Fatalf("migration run %d: %v", run, err)
		}
	}

	var gloss, sense, otherGloss, otherSense, retiredKey string
	if err := db.QueryRow(ctx, `SELECT short_meaning_vi FROM content.lexeme WHERE id=$1`, kaigiroku).Scan(&gloss); err != nil {
		t.Fatal(err)
	}
	if gloss != "biên bản cuộc họp" {
		t.Fatalf("会議録 gloss=%q, want biên bản cuộc họp", gloss)
	}
	if err := db.QueryRow(ctx, `SELECT meaning_vi FROM content.lexeme_sense WHERE lexeme_id=$1 AND position=0`, kaigiroku).Scan(&sense); err != nil {
		t.Fatal(err)
	}
	if sense != "biên bản cuộc họp" {
		t.Fatalf("会議録 sense=%q, want biên bản cuộc họp", sense)
	}
	if err := db.QueryRow(ctx, `SELECT short_meaning_vi FROM content.lexeme WHERE id=$1`, gijiroku).Scan(&otherGloss); err != nil {
		t.Fatal(err)
	}
	if err := db.QueryRow(ctx, `SELECT meaning_vi FROM content.lexeme_sense WHERE lexeme_id=$1 AND position=0`, gijiroku).Scan(&otherSense); err != nil {
		t.Fatal(err)
	}
	if otherGloss != "biên bản cuộc họp" || otherSense != "biên bản cuộc họp" {
		t.Fatalf("unrelated 議事録 changed: gloss=%q sense=%q", otherGloss, otherSense)
	}

	// The cached exercise row survives with a retired generation_key, exactly
	// one retirement suffix after two migration runs.
	if err := db.QueryRow(ctx, `SELECT generation_key FROM exercise.exercise WHERE id=$1`, exerciseID).Scan(&retiredKey); err != nil {
		t.Fatalf("exercise row must be preserved: %v", err)
	}
	if want := generationKey + ":retired-kaigiroku-20261229"; retiredKey != want {
		t.Fatalf("generation_key=%q, want %q", retiredKey, want)
	}

	// Guard fixtures unchanged after both runs.
	for id, want := range map[string][2]string{
		kaigirokuValid: {"biên bản họp", "biên bản họp"},
		unrelatedWrong: {"vụ kiện; nghi thức", "vụ kiện, nghi thức"},
	} {
		var g, sn string
		if err := db.QueryRow(ctx, `SELECT short_meaning_vi FROM content.lexeme WHERE id=$1`, id).Scan(&g); err != nil {
			t.Fatal(err)
		}
		if err := db.QueryRow(ctx, `SELECT meaning_vi FROM content.lexeme_sense WHERE lexeme_id=$1 AND position=0`, id).Scan(&sn); err != nil {
			t.Fatal(err)
		}
		if g != want[0] || sn != want[1] {
			t.Fatalf("guard fixture %s gloss=%q sense=%q, want unchanged %q/%q", id, g, sn, want[0], want[1])
		}
	}
	var unrelatedSense string
	if err := db.QueryRow(ctx, `SELECT meaning_vi FROM content.lexeme_sense WHERE lexeme_id=$1 AND position=0`, unrelatedWrong).Scan(&unrelatedSense); err != nil {
		t.Fatal(err)
	}
	if unrelatedSense != "vụ kiện, nghi thức" {
		t.Fatalf("unrelated sense changed to %q", unrelatedSense)
	}

	// Scheduling progress is preserved exactly (runtime exclusion, not
	// deletion, keeps the retired exercise out of due reviews).
	var state string
	var ease float64
	var interval, repetitions, lapses int
	if err := db.QueryRow(ctx, `SELECT state, ease_factor, interval_days, repetitions, lapses
		FROM exercise.exercise_review_state WHERE user_id=$1 AND exercise_id=$2`, reviewUser, exerciseID).
		Scan(&state, &ease, &interval, &repetitions, &lapses); err != nil {
		t.Fatalf("review_state must be preserved: %v", err)
	}
	if state != "review" || ease != 2.1 || interval != 14 || repetitions != 5 || lapses != 2 {
		t.Fatalf("review_state changed: %s %.2f %d %d %d", state, ease, interval, repetitions, lapses)
	}
}
