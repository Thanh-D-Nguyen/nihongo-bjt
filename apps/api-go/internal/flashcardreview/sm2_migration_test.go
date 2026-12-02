package flashcardreview

import (
	"context"
	"math"
	"os"
	"path/filepath"
	"testing"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/flashcarddeck"
)

func TestConvertSM2ToFSRS6RepresentativeCases(t *testing.T) {
	now := time.Date(2026, 12, 2, 10, 0, 0, 0, time.UTC)
	sched := NewDefaultFSRSScheduler()

	t.Run("new card remains unreviewed", func(t *testing.T) {
		got := ConvertSM2ToFSRS6("new", 2.5, 0, 0, 0, now, time.Time{}, now)
		if got != nil {
			t.Fatalf("new card should return nil FSRS state, got %+v", got)
		}
	})

	t.Run("in-progress learning card after lapse keeps progress and recovers sensibly", func(t *testing.T) {
		due := now.Add(10 * time.Minute)
		got := ConvertSM2ToFSRS6("learning", 2.3, 0, 0, 1, due, time.Time{}, now)
		if got == nil {
			t.Fatal("expected non-nil FSRS state for lapsed learning card")
		}
		if math.Abs(got.Stability-0.212) > 1e-9 {
			t.Fatalf("stability = %v, want 0.212", got.Stability)
		}
		// D = 5.0 - 3.5*(2.3-2.5) + 0.35*1 = 5.0 + 0.7 + 0.35 = 6.05
		if math.Abs(got.Difficulty-6.05) > 1e-9 {
			t.Fatalf("difficulty = %v, want 6.05", got.Difficulty)
		}
		if !got.Due.Equal(due) {
			t.Fatalf("due altered: got %s, want %s", got.Due, due)
		}
		next := sched.Next(got, GradeGood, now.Add(24*time.Hour))
		if next.IntervalDays < 1 || next.IntervalDays > 5 {
			t.Fatalf("unexpected recovery interval after lapse: %d days", next.IntervalDays)
		}
	})

	t.Run("in-progress mid-learning card does not reset to zero", func(t *testing.T) {
		due := now.Add(4 * 24 * time.Hour)
		got := ConvertSM2ToFSRS6("learning", 2.5, 4, 2, 0, due, time.Time{}, now)
		if got == nil {
			t.Fatal("expected non-nil FSRS state")
		}
		if math.Abs(got.Stability-4.0) > 1e-9 || math.Abs(got.Difficulty-5.0) > 1e-9 {
			t.Fatalf("got S=%v D=%v, want S=4.0 D=5.0", got.Stability, got.Difficulty)
		}
		if !got.LastReview.Equal(now) {
			t.Fatalf("inferred lastReview = %s, want %s", got.LastReview, now)
		}
		next := sched.Next(got, GradeGood, due)
		// SM-2 next interval would be int(4*2.5) = 10d; FSRS-6 should be comparable, not wildly delayed.
		if next.IntervalDays < 4 || next.IntervalDays > 20 {
			t.Fatalf("mid-learning next interval = %d days (expected 4..20)", next.IntervalDays)
		}
	})

	t.Run("lowest ease factor card maps to high difficulty and conservative growth", func(t *testing.T) {
		due := now.Add(10 * 24 * time.Hour)
		got := ConvertSM2ToFSRS6("review", 1.3, 10, 5, 4, due, time.Time{}, now)
		if got == nil {
			t.Fatal("expected non-nil FSRS state")
		}
		if math.Abs(got.Stability-10.0) > 1e-9 || math.Abs(got.Difficulty-10.0) > 1e-9 {
			t.Fatalf("lowest EF card got S=%v D=%v, want S=10.0 D=10.0", got.Stability, got.Difficulty)
		}
		next := sched.Next(got, GradeGood, due)
		// SM-2 next interval for EF=1.3 is int(10*1.3)=13d; FSRS-6 gives ~14d.
		if next.IntervalDays < 10 || next.IntervalDays > 18 {
			t.Fatalf("lowest EF card next interval = %d days (expected 10..18)", next.IntervalDays)
		}
	})

	t.Run("long interval card preserves maturity and is not pushed unreasonably later than SM-2", func(t *testing.T) {
		due := now.Add(180 * 24 * time.Hour)
		got := ConvertSM2ToFSRS6("review", 2.5, 180, 8, 0, due, time.Time{}, now)
		if got == nil {
			t.Fatal("expected non-nil FSRS state")
		}
		if math.Abs(got.Stability-180.0) > 1e-9 || math.Abs(got.Difficulty-5.0) > 1e-9 {
			t.Fatalf("long interval card got S=%v D=%v, want S=180.0 D=5.0", got.Stability, got.Difficulty)
		}
		next := sched.Next(got, GradeGood, due)
		sm2Next := int(180 * 2.5) // 450 days
		if next.IntervalDays <= 180 {
			t.Fatalf("long interval card regressed: %d <= 180", next.IntervalDays)
		}
		if next.IntervalDays > sm2Next {
			t.Fatalf("long interval card pushed later than SM-2: got %d > SM-2 %d", next.IntervalDays, sm2Next)
		}
	})

	t.Run("adversarial EF=1.3 and interval=90d preserve due dates without schedule reset", func(t *testing.T) {
		// Case 1: EF = 1.3 (SM-2 floor) with 14-day interval and 3 lapses, due in 5 days.
		dueEF13 := now.Add(5 * 24 * time.Hour)
		ef13 := ConvertSM2ToFSRS6("review", 1.3, 14, 6, 3, dueEF13, time.Time{}, now)
		if ef13 == nil {
			t.Fatal("EF=1.3 card returned nil FSRS state")
		}
		if !ef13.Due.Equal(dueEF13) {
			t.Fatalf("EF=1.3 due date reset/shifted: got %s, want %s", ef13.Due, dueEF13)
		}
		if math.Abs(ef13.Stability-14.0) > 1e-9 || math.Abs(ef13.Difficulty-10.0) > 1e-9 {
			t.Fatalf("EF=1.3 got S=%v D=%v, want S=14.0 D=10.0", ef13.Stability, ef13.Difficulty)
		}
		nextEF13 := sched.Next(ef13, GradeGood, dueEF13)
		// SM-2 next interval: int(14 * 1.3) = 18d; FSRS-6 at D=10.0 gives 19d (no reset to 1-2d, no runaway).
		if nextEF13.IntervalDays < 15 || nextEF13.IntervalDays > 22 {
			t.Fatalf("EF=1.3 next good interval = %d days, want 15..22", nextEF13.IntervalDays)
		}

		// Case 2: Mature 90-day interval card (EF = 2.5, reps = 6, lapses = 0), due in 20 days.
		due90 := now.Add(20 * 24 * time.Hour)
		card90 := ConvertSM2ToFSRS6("review", 2.5, 90, 6, 0, due90, time.Time{}, now)
		if card90 == nil {
			t.Fatal("90-day card returned nil FSRS state")
		}
		if !card90.Due.Equal(due90) {
			t.Fatalf("90-day card due date reset/shifted: got %s, want %s", card90.Due, due90)
		}
		if math.Abs(card90.Stability-90.0) > 1e-9 || math.Abs(card90.Difficulty-5.0) > 1e-9 {
			t.Fatalf("90-day card got S=%v D=%v, want S=90.0 D=5.0", card90.Stability, card90.Difficulty)
		}
		next90 := sched.Next(card90, GradeGood, due90)
		// SM-2 next interval: int(90 * 2.5) = 225d; FSRS-6 gives 227d (~0.9% difference, zero reset).
		if next90.IntervalDays < 200 || next90.IntervalDays > 250 {
			t.Fatalf("90-day card next good interval = %d days, want 200..250", next90.IntervalDays)
		}
	})
}

func TestSM2ToFSRS6SQLBackfillMatchesGoAndPreservesDueDates(t *testing.T) {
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

	migrationPath := filepath.Join("..", "..", "..", "..", "packages", "database", "prisma", "migrations", "20261202110000_backfill_user_flashcard_fsrs6", "migration.sql")
	sqlBytes, err := os.ReadFile(migrationPath)
	if err != nil {
		t.Fatalf("read backfill migration: %v", err)
	}

	var user string
	if err := db.QueryRow(ctx, `SELECT gen_random_uuid()::text`).Scan(&user); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(ctx, `DELETE FROM learning.client_review_attempt WHERE user_id=$1`, user)
		_, _ = db.Exec(ctx, `DELETE FROM learning.review_event WHERE user_id=$1`, user)
		_, _ = db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE user_id=$1`, user)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_card WHERE deck_id IN (SELECT id FROM learning.deck WHERE owner_user_id=$1)`, user)
		_, _ = db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id IN (SELECT id FROM learning.deck WHERE owner_user_id=$1)`, user)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck WHERE owner_user_id=$1`, user)
	})

	deckStore := flashcarddeck.NewStore(db)
	deck, err := deckStore.CreateDeck(ctx, flashcarddeck.CreateDeckInput{
		UserID: user,
		Name:   "SM-2 backfill test",
		Cards: []flashcarddeck.DeckCardInput{
			{FrontText: "新", BackText: "new"},
			{FrontText: "学", BackText: "learning"},
			{FrontText: "難", BackText: "low ef"},
			{FrontText: "長", BackText: "long interval"},
		},
	})
	if err != nil {
		t.Fatal(err)
	}
	detail, err := deckStore.GetDeck(ctx, user, deck.ID)
	if err != nil || len(detail.Cards) != 4 {
		t.Fatalf("get deck: %+v %v", detail, err)
	}

	now := time.Now().UTC().Truncate(time.Second)
	type seed struct {
		name     string
		cardID   string
		state    string
		ease     float64
		interval int
		reps     int
		lapses   int
		dueAt    time.Time
		updated  time.Time
	}
	seeds := []seed{
		{"new", detail.Cards[0].Card.ID, "new", 2.5, 0, 0, 0, now, now},
		{"learning-lapsed", detail.Cards[1].Card.ID, "learning", 2.3, 0, 0, 1, now.Add(-time.Hour), now.Add(-2 * time.Hour)},
		{"lowest-ef", detail.Cards[2].Card.ID, "review", 1.3, 10, 5, 4, now.Add(-time.Hour), now.Add(-10 * 24 * time.Hour)},
		{"long-interval", detail.Cards[3].Card.ID, "review", 2.5, 180, 8, 0, now.Add(30 * 24 * time.Hour), now.Add(-150 * 24 * time.Hour)},
	}

	for _, sc := range seeds {
		if _, err := db.Exec(ctx, `UPDATE learning.user_flashcard
			SET state=$3, ease_factor=$4, interval_days=$5, repetitions=$6, lapses=$7, due_at=$8, updated_at=$9,
			    stability=NULL, difficulty=NULL, last_reviewed_at=NULL
			WHERE user_id=$1 AND card_id=$2`,
			user, sc.cardID, sc.state, sc.ease, sc.interval, sc.reps, sc.lapses, sc.dueAt, sc.updated); err != nil {
			t.Fatalf("seed %s: %v", sc.name, err)
		}
	}

	// Execute backfill migration twice to verify idempotency.
	for run := 1; run <= 2; run++ {
		if _, err := db.Exec(ctx, string(sqlBytes)); err != nil {
			t.Fatalf("execute backfill SQL run %d: %v", run, err)
		}
	}

	for _, sc := range seeds {
		var stab, diff *float64
		var dueAt time.Time
		var lastRev *time.Time
		var algo string
		if err := db.QueryRow(ctx, `SELECT scheduler_algorithm, stability, difficulty, due_at, last_reviewed_at
			FROM learning.user_flashcard WHERE user_id=$1 AND card_id=$2`, user, sc.cardID).Scan(&algo, &stab, &diff, &dueAt, &lastRev); err != nil {
			t.Fatalf("read migrated %s: %v", sc.name, err)
		}
		if !dueAt.Equal(sc.dueAt) {
			t.Fatalf("%s: due_at changed from %s to %s", sc.name, sc.dueAt, dueAt)
		}
		want := ConvertSM2ToFSRS6(sc.state, sc.ease, sc.interval, sc.reps, sc.lapses, sc.dueAt, time.Time{}, sc.updated)
		if want == nil {
			if stab != nil || diff != nil || lastRev != nil {
				t.Fatalf("%s: expected NULL FSRS fields for new card, got S=%v D=%v lastRev=%v", sc.name, stab, diff, lastRev)
			}
			continue
		}
		if algo != FSRS6Algorithm || stab == nil || diff == nil || lastRev == nil {
			t.Fatalf("%s: missing migrated FSRS fields: algo=%s S=%v D=%v lastRev=%v", sc.name, algo, stab, diff, lastRev)
		}
		if math.Abs(*stab-want.Stability) > 1e-9 || math.Abs(*diff-want.Difficulty) > 1e-9 {
			t.Fatalf("%s: SQL backfill (S=%.9f D=%.9f) != Go ConvertSM2ToFSRS6 (S=%.9f D=%.9f)",
				sc.name, *stab, *diff, want.Stability, want.Difficulty)
		}
	}

	// Submitting a review on the migrated lowest-EF card advances smoothly under FSRS-6 without resetting.
	var lowEFUFID string
	if err := db.QueryRow(ctx, `SELECT id::text FROM learning.user_flashcard WHERE user_id=$1 AND card_id=$2`, user, detail.Cards[2].Card.ID).Scan(&lowEFUFID); err != nil {
		t.Fatal(err)
	}
	if err := NewStore(db).SubmitReview(ctx, user, ReviewInput{UserFlashcardID: lowEFUFID, Rating: "good", ReviewedAt: now}); err != nil {
		t.Fatalf("submit review on migrated card: %v", err)
	}
	var nextInterval int
	var nextStab float64
	if err := db.QueryRow(ctx, `SELECT interval_days, stability FROM learning.user_flashcard WHERE id=$1`, lowEFUFID).Scan(&nextInterval, &nextStab); err != nil {
		t.Fatal(err)
	}
	if nextInterval < 10 || nextStab < 10.0 {
		t.Fatalf("migrated lowest-EF card regressed on good review: interval=%d stab=%.4f", nextInterval, nextStab)
	}
}
