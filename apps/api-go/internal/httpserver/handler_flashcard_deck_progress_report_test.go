package httpserver

import (
	"context"
	"encoding/json"
	"fmt"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/flashcarddeck"
)

// Report #70: each deck in the library shows how many of its cards are due
// for this learner and how many they already know well.
func TestListDecks_ReportsDueAndMasteredCardsForTheLearner(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	ownerID, otherID := newUUID(t), newUUID(t)
	seedActiveUser(t, db, ownerID, "Deck learner", fmt.Sprintf("deck-progress-%s@example.test", ownerID), "")
	seedActiveUser(t, db, otherID, "Other learner", fmt.Sprintf("deck-progress-other-%s@example.test", otherID), "")

	var deckID string
	if err := db.QueryRow(ctx, `INSERT INTO learning.deck (owner_user_id,title_vi,visibility,status,updated_at)
		VALUES ($1,'Progress deck','private','active',NOW()) RETURNING id::text`, ownerID).Scan(&deckID); err != nil {
		t.Fatalf("insert deck: %v", err)
	}
	t.Cleanup(func() { _, _ = db.Exec(context.Background(), `DELETE FROM learning.deck WHERE id=$1`, deckID) })

	cards := make([]string, 4)
	for i := range cards {
		if err := db.QueryRow(ctx, `INSERT INTO learning.flashcard_variant (source_type,source_id,front_text,back_text,status,updated_at)
			VALUES ('deck_progress_report',gen_random_uuid(),$1,'meaning','active',NOW()) RETURNING id::text`, fmt.Sprintf("会議%d", i)).Scan(&cards[i]); err != nil {
			t.Fatalf("insert card %d: %v", i, err)
		}
		cardID := cards[i]
		t.Cleanup(func() {
			_, _ = db.Exec(context.Background(), `DELETE FROM learning.flashcard_variant WHERE id=$1`, cardID)
		})
		if _, err := db.Exec(ctx, `INSERT INTO learning.deck_card (deck_id,card_id,position) VALUES ($1,$2,$3)`, deckID, cardID, i); err != nil {
			t.Fatalf("link card %d: %v", i, err)
		}
	}
	// card 0: due now; card 1: due now and known well; card 2: known well, not due; card 3: never studied.
	seed := []struct {
		card     string
		user     string
		state    string
		dueShift string
		interval int
	}{
		{cards[0], ownerID, "learning", "-1 hour", 0},
		{cards[1], ownerID, "review", "-1 hour", 30},
		{cards[2], ownerID, "review", "10 days", 25},
		{cards[3], otherID, "review", "-1 hour", 40},
	}
	for _, row := range seed {
		if _, err := db.Exec(ctx, `INSERT INTO learning.user_flashcard (user_id,card_id,state,due_at,interval_days,updated_at)
			VALUES ($1,$2,$3,NOW()+$4::interval,$5,NOW())`, row.user, row.card, row.state, row.dueShift, row.interval); err != nil {
			t.Fatalf("seed review state: %v", err)
		}
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.user_flashcard WHERE card_id = ANY($1::uuid[])`, cards)
	})

	decks, err := flashcarddeck.NewStore(db).ListDecks(ctx, ownerID, 200)
	if err != nil {
		t.Fatalf("list decks: %v", err)
	}
	for _, deck := range decks {
		if deck.ID != deckID {
			continue
		}
		// Read the fields as the library page receives them.
		raw, err := json.Marshal(deck)
		if err != nil {
			t.Fatalf("encode deck: %v", err)
		}
		var body map[string]any
		if err := json.Unmarshal(raw, &body); err != nil {
			t.Fatalf("decode deck: %v", err)
		}
		if body["cardCount"] != float64(4) {
			t.Fatalf("cardCount = %v; want 4", body["cardCount"])
		}
		if body["dueCount"] != float64(2) {
			t.Fatalf("dueCount = %v; want 2 cards due for this learner", body["dueCount"])
		}
		if body["masteredCount"] != float64(2) {
			t.Fatalf("masteredCount = %v; want 2 cards reviewed at an interval of 21 days or more", body["masteredCount"])
		}
		return
	}
	t.Fatal("deck must be listed for its owner")
}
