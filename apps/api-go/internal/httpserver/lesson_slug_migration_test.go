package httpserver

import (
	"context"
	"fmt"
	"os"
	"testing"
)

const lessonSlugMigration = "../../../../packages/database/prisma/migrations/20261218130000_bjt_lesson_week1_slugs/migration.sql"

// TestLessonSlugMigration covers report #6: the first five lessons of each
// level are renamed from old topic slugs to {level}-w01-lNN in place, so
// their ids (and the learner progress keyed on them) stay the same.
func TestLessonSlugMigration(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	tx, err := db.Begin(ctx)
	if err != nil {
		t.Fatal(err)
	}
	defer tx.Rollback(ctx)

	order := 9000
	insert := func(level, slug string) string {
		t.Helper()
		order++
		var id string
		if err := tx.QueryRow(ctx, `INSERT INTO curriculum.bjt_lesson (level_code, sort_order, slug, title_vi, title_ja, updated_at)
			VALUES ($1, $2, $3, 'Bài', '課', CURRENT_TIMESTAMP) RETURNING id::text`, level, order, slug).Scan(&id); err != nil {
			t.Fatalf("insert %s: %v", slug, err)
		}
		return id
	}
	// Clear any rows a seeded test database already holds for these slugs.
	if _, err := tx.Exec(ctx, `DELETE FROM curriculum.bjt_lesson WHERE slug ~ '^(j[1-5]|j1plus)-(0[1-5]-|w01-l0[1-5]$)'`); err != nil {
		t.Fatal(err)
	}
	// All 30 old addresses: six levels, five topics each. j2 lesson 2 is left
	// out here because it is the blocked case below.
	topics := []string{"greetings-intro", "office-daily", "email-writing", "meeting-discussion", "numbers-data"}
	renamed := map[string]string{}
	for _, level := range []struct{ code, prefix string }{{"J5", "j5"}, {"J4", "j4"}, {"J3", "j3"}, {"J2", "j2"}, {"J1", "j1"}, {"J1+", "j1plus"}} {
		for i, topic := range topics {
			if level.prefix == "j2" && i == 1 {
				continue
			}
			old := fmt.Sprintf("%s-0%d-%s", level.prefix, i+1, topic)
			renamed[insert(level.code, old)] = fmt.Sprintf("%s-w01-l0%d", level.prefix, i+1)
		}
	}
	if len(renamed) != 29 {
		t.Fatalf("expected 29 renamable lessons, got %d", len(renamed))
	}
	// A slug whose number and topic do not belong together is not an old
	// address, and a rename whose target is taken must wait rather than fail.
	mismatched := insert("J3", "j3-01-numbers-data")
	blocked := insert("J2", "j2-02-office-daily")
	taken := insert("J2", "j2-w01-l02")

	sql, err := os.ReadFile(lessonSlugMigration)
	if err != nil {
		t.Fatal(err)
	}
	if _, err := tx.Exec(ctx, string(sql)); err != nil {
		t.Fatalf("apply lesson slug migration: %v", err)
	}
	slugOf := func(id string) string {
		t.Helper()
		var slug string
		if err := tx.QueryRow(ctx, `SELECT slug FROM curriculum.bjt_lesson WHERE id = $1`, id).Scan(&slug); err != nil {
			t.Fatal(err)
		}
		return slug
	}
	for id, want := range renamed {
		if got := slugOf(id); got != want {
			t.Errorf("lesson %s: slug %q, want %q", id, got, want)
		}
	}
	for id, want := range map[string]string{mismatched: "j3-01-numbers-data", blocked: "j2-02-office-daily", taken: "j2-w01-l02"} {
		if got := slugOf(id); got != want {
			t.Errorf("lesson %s should keep %q, got %q", id, want, got)
		}
	}
	snapshot := func() string {
		t.Helper()
		var s string
		if err := tx.QueryRow(ctx, `SELECT string_agg(id::text || slug, '|' ORDER BY id) FROM curriculum.bjt_lesson`).Scan(&s); err != nil {
			t.Fatal(err)
		}
		return s
	}
	before := snapshot()
	if _, err := tx.Exec(ctx, string(sql)); err != nil {
		t.Fatalf("repeat lesson slug migration: %v", err)
	}
	if snapshot() != before {
		t.Error("a second run of the lesson slug migration changed data")
	}
}
