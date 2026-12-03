package postgres

import (
	"context"
	"os"
	"testing"

	"github.com/jackc/pgx/v5/pgxpool"
)

func TestFlashcardSyncAdditiveMigrationConstraints(t *testing.T) {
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

	var user, deckA, deckB, card1, card2 string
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

	// 1. Default direction & unique active client_deck_key per owner.
	var direction string
	if err := db.QueryRow(ctx, `INSERT INTO learning.deck (owner_user_id, title_vi, client_deck_key, updated_at)
		VALUES ($1, 'Saved', 'dictionary-saved', NOW()) RETURNING id::text, direction`, user).Scan(&deckA, &direction); err != nil {
		t.Fatalf("insert deck with client_deck_key: %v", err)
	}
	if direction != "jp_to_vn" {
		t.Fatalf("default direction=%q, want jp_to_vn", direction)
	}
	if _, err := db.Exec(ctx, `INSERT INTO learning.deck (owner_user_id, title_vi, client_deck_key, updated_at)
		VALUES ($1, 'Saved dup', 'dictionary-saved', NOW())`, user); err == nil {
		t.Fatal("expected duplicate active client_deck_key to fail unique index")
	}
	// Archived deck does not block a fresh active deck with the same client_deck_key.
	if _, err := db.Exec(ctx, `UPDATE learning.deck SET status='archived' WHERE id=$1`, deckA); err != nil {
		t.Fatal(err)
	}
	if err := db.QueryRow(ctx, `INSERT INTO learning.deck (owner_user_id, title_vi, client_deck_key, updated_at)
		VALUES ($1, 'Saved active', 'dictionary-saved', NOW()) RETURNING id::text`, user).Scan(&deckB); err != nil {
		t.Fatalf("insert active deck after archive failed: %v", err)
	}

	// 2. Partial unique index uq_deck_card_position lets tombstone share position 0 with an active card.
	for _, pair := range []struct {
		id    *string
		front string
	}{{&card1, "確認"}, {&card2, "報告"}} {
		if err := db.QueryRow(ctx, `INSERT INTO learning.flashcard_variant (source_type, source_id, front_text, back_text, note, status, updated_at)
			VALUES ('custom', $1, $2, 'meaning', 'learner note', 'active', NOW()) RETURNING id::text`, deckB, pair.front).Scan(pair.id); err != nil {
			t.Fatalf("insert flashcard_variant: %v", err)
		}
	}
	var dc1, dc2 string
	if err := db.QueryRow(ctx, `INSERT INTO learning.deck_card (deck_id, card_id, client_card_key, position, deleted_at, updated_at)
		VALUES ($1, $2, 'dict:1', 0, NOW(), NOW()) RETURNING id::text`, deckB, card1).Scan(&dc1); err != nil {
		t.Fatalf("insert tombstoned deck_card: %v", err)
	}
	if err := db.QueryRow(ctx, `INSERT INTO learning.deck_card (deck_id, card_id, client_card_key, position, updated_at)
		VALUES ($1, $2, 'dict:2', 0, NOW()) RETURNING id::text`, deckB, card2).Scan(&dc2); err != nil {
		t.Fatalf("active deck_card at same position as tombstone failed: %v", err)
	}

	// 3. FSRS columns on user_flashcard + nullable client_mutation_id uniqueness on review_event.
	var ufID, algo string
	if err := db.QueryRow(ctx, `INSERT INTO learning.user_flashcard (user_id, card_id, updated_at)
		VALUES ($1, $2, NOW()) RETURNING id::text, scheduler_algorithm`, user, card2).Scan(&ufID, &algo); err != nil {
		t.Fatalf("insert user_flashcard: %v", err)
	}
	if algo != "fsrs6-default" {
		t.Fatalf("default scheduler_algorithm=%q, want fsrs6-default", algo)
	}
	// Multiple NULL client_mutation_id rows remain allowed (Web single reviews).
	for i := 0; i < 2; i++ {
		if _, err := db.Exec(ctx, `INSERT INTO learning.review_event (user_id, user_flashcard_id, rating, previous_due_at, next_due_at)
			VALUES ($1, $2, 'good', NOW(), NOW())`, user, ufID); err != nil {
			t.Fatalf("insert review_event with NULL mutation id (%d): %v", i, err)
		}
	}
	// Duplicate non-null client_mutation_id must fail.
	if _, err := db.Exec(ctx, `INSERT INTO learning.review_event (user_id, user_flashcard_id, client_mutation_id, rating, previous_due_at, next_due_at)
		VALUES ($1, $2, 'mut-1', 'good', NOW(), NOW())`, user, ufID); err != nil {
		t.Fatalf("insert review_event with mutation id: %v", err)
	}
	if _, err := db.Exec(ctx, `INSERT INTO learning.review_event (user_id, user_flashcard_id, client_mutation_id, rating, previous_due_at, next_due_at)
		VALUES ($1, $2, 'mut-1', 'good', NOW(), NOW())`, user, ufID); err == nil {
		t.Fatal("expected duplicate review_event client_mutation_id to fail unique index")
	}

	// 4. client_review_attempt monotonic server_seq and unique (user_id, client_mutation_id).
	var seq1, seq2 int64
	if err := db.QueryRow(ctx, `INSERT INTO learning.client_review_attempt
		(user_id, client_mutation_id, deck_id, deck_card_id, skill, result, hints, content_version, answered_at)
		VALUES ($1, 'run/0', $2, $3, 'selfRecall', 'remembered', ARRAY['reading'], 'v1', NOW())
		RETURNING server_seq`, user, deckB, dc2).Scan(&seq1); err != nil {
		t.Fatalf("insert first attempt: %v", err)
	}
	if err := db.QueryRow(ctx, `INSERT INTO learning.client_review_attempt
		(user_id, client_mutation_id, deck_id, deck_card_id, skill, result, hints, content_version, answered_at)
		VALUES ($1, 'run/1', $2, $3, 'recognition', 'correct', ARRAY[]::text[], 'v1', NOW())
		RETURNING server_seq`, user, deckB, dc2).Scan(&seq2); err != nil {
		t.Fatalf("insert second attempt: %v", err)
	}
	if seq2 <= seq1 {
		t.Fatalf("expected monotonic server_seq: seq1=%d seq2=%d", seq1, seq2)
	}
	if _, err := db.Exec(ctx, `INSERT INTO learning.client_review_attempt
		(user_id, client_mutation_id, deck_id, deck_card_id, skill, result, hints, content_version, answered_at)
		VALUES ($1, 'run/0', $2, $3, 'selfRecall', 'remembered', ARRAY[]::text[], 'v1', NOW())`, user, deckB, dc2); err == nil {
		t.Fatal("expected duplicate client_review_attempt client_mutation_id to fail unique constraint")
	}
}
