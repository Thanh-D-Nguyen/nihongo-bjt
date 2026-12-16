package httpserver

import (
	"context"
	"encoding/json"
	"testing"
	"time"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/flashcardreview"
)

// Report #56: the rating buttons should say when the card comes back, so each due card
// previews the interval that every rating would schedule.
func TestDueFlashcardsPreviewNextIntervalPerRating(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	userID := newUUID(t)
	seedActiveUser(t, db, userID, "Interval preview fixture", "interval-preview-"+userID+"@example.test", "")
	sourceID, _ := insertCardgenLexeme(t, db)
	var cardID string
	if err := db.QueryRow(ctx, `INSERT INTO learning.flashcard_variant
		(source_type,source_id,front_text,back_text,reading,status,updated_at)
		VALUES ('lexeme',$1,'商店','cửa hàng','しょうてん','active',NOW()) RETURNING id::text`, sourceID).Scan(&cardID); err != nil {
		t.Fatalf("insert card: %v", err)
	}
	defer db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE id=$1`, cardID)
	var deckID string
	if err := db.QueryRow(ctx, `INSERT INTO learning.deck (owner_user_id,title_vi,status,visibility,updated_at)
		VALUES ($1,'Interval preview','active','private',NOW()) RETURNING id::text`, userID).Scan(&deckID); err != nil {
		t.Fatalf("insert deck: %v", err)
	}
	defer db.Exec(ctx, `DELETE FROM learning.deck WHERE id=$1`, deckID)
	if _, err := db.Exec(ctx, `INSERT INTO learning.deck_card (deck_id,card_id,position) VALUES ($1,$2,0)`, deckID, cardID); err != nil {
		t.Fatalf("link card: %v", err)
	}
	defer db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE user_id=$1`, userID)
	// A card reviewed 10 days ago with FSRS state, due now.
	if _, err := db.Exec(ctx, `INSERT INTO learning.user_flashcard
		(user_id,card_id,state,due_at,interval_days,repetitions,scheduler_algorithm,stability,difficulty,last_reviewed_at,updated_at)
		VALUES ($1,$2,'review',NOW()-interval '1 hour',10,3,'fsrs6-default',10,5,NOW()-interval '10 days',NOW()-interval '10 days')`, userID, cardID); err != nil {
		t.Fatalf("insert user card: %v", err)
	}

	store := flashcardreview.NewStore(db)
	cards, err := store.GetDueFlashcards(ctx, userID, 10)
	if err != nil || len(cards) != 1 {
		t.Fatalf("get due cards: %v %+v", err, cards)
	}
	raw, err := json.Marshal(cards[0])
	if err != nil {
		t.Fatalf("marshal due card: %v", err)
	}
	var body struct {
		NextIntervalDays map[string]int `json:"nextIntervalDays"`
	}
	if err := json.Unmarshal(raw, &body); err != nil {
		t.Fatalf("decode due card: %v", err)
	}
	preview := body.NextIntervalDays
	for _, rating := range []string{"again", "hard", "good", "easy"} {
		if preview[rating] < 1 {
			t.Fatalf("due card has no interval preview for %q: %s", rating, raw)
		}
	}
	if !(preview["again"] <= preview["hard"] && preview["hard"] <= preview["good"] && preview["good"] <= preview["easy"]) || preview["again"] >= preview["easy"] {
		t.Fatalf("interval preview is not ordered from again to easy: %v", preview)
	}

	if err := store.SubmitReview(ctx, userID, flashcardreview.ReviewInput{UserFlashcardID: cards[0].ID, Rating: "good", ReviewedAt: time.Now()}); err != nil {
		t.Fatalf("submit review: %v", err)
	}
	var scheduled int
	if err := db.QueryRow(ctx, `SELECT interval_days FROM learning.user_flashcard WHERE id=$1`, cards[0].ID).Scan(&scheduled); err != nil {
		t.Fatalf("read scheduled interval: %v", err)
	}
	if scheduled != preview["good"] {
		t.Fatalf("submitting good scheduled %d days, preview said %d", scheduled, preview["good"])
	}
}
