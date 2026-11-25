package flashcardreview

import (
	"context"
	"os"
	"sort"
	"strings"
	"testing"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/flashcarddeck"
)

func TestGetDistractorsExcludesCurrentBackTextAndDeduplicates(t *testing.T) {
	dbURL := os.Getenv("TEST_DATABASE_URL")
	if dbURL == "" {
		t.Fatal("TEST_DATABASE_URL required")
	}
	ctx := context.Background()
	db, err := pgxpool.New(ctx, dbURL)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(db.Close)

	var owner string
	if err := db.QueryRow(ctx, `SELECT gen_random_uuid()::text`).Scan(&owner); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		for _, q := range []string{
			`DELETE FROM learning.user_flashcard WHERE user_id=$1`,
			`DELETE FROM learning.deck_card WHERE deck_id IN (SELECT id FROM learning.deck WHERE owner_user_id=$1)`,
			`DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id IN (SELECT id FROM learning.deck WHERE owner_user_id=$1)`,
			`DELETE FROM learning.deck WHERE owner_user_id=$1`,
		} {
			if _, err := db.Exec(ctx, q, owner); err != nil {
				t.Errorf("cleanup: %v", err)
			}
		}
	})

	decks := flashcarddeck.NewStore(db)
	deck, err := decks.CreateDeck(ctx, flashcarddeck.CreateDeckInput{
		UserID: owner,
		Name:   "distractor-dedupe-deck",
		Cards: []flashcarddeck.DeckCardInput{
			{FrontText: "仕事", BackText: "work"},
			{FrontText: "業務", BackText: "work"},
			{FrontText: "勤務", BackText: "  WORK  "},
			{FrontText: "会議", BackText: "meeting"},
			{FrontText: "打ち合わせ", BackText: "Meeting "},
			{FrontText: "資料", BackText: "document"},
		},
	})
	if err != nil {
		t.Fatalf("CreateDeck: %v", err)
	}

	due, err := NewStore(db).GetDueFlashcards(ctx, owner, 50)
	if err != nil {
		t.Fatalf("GetDueFlashcards: %v", err)
	}
	var targetUFID string
	for _, c := range due {
		if c.Card.FrontText == "仕事" {
			targetUFID = c.ID
			break
		}
	}
	if targetUFID == "" {
		t.Fatalf("target card not found in deck %s due list", deck.ID)
	}

	distractors, err := NewStore(db).GetDistractors(ctx, owner, targetUFID, 10)
	if err != nil {
		t.Fatalf("GetDistractors: %v", err)
	}

	seen := map[string]bool{}
	var normalized []string
	for _, d := range distractors {
		norm := strings.ToLower(strings.TrimSpace(d.Content))
		if norm == "work" {
			t.Fatalf("GetDistractors returned candidate matching current card back_text: %q", d.Content)
		}
		if seen[norm] {
			t.Fatalf("GetDistractors returned duplicate distractor back_text: %q (all=%+v)", d.Content, distractors)
		}
		seen[norm] = true
		normalized = append(normalized, norm)
	}
	sort.Strings(normalized)
	want := []string{"document", "meeting"}
	if len(normalized) != len(want) || normalized[0] != want[0] || normalized[1] != want[1] {
		t.Fatalf("GetDistractors normalized = %v, want %v (raw=%+v)", normalized, want, distractors)
	}
}
