package httpserver

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"net/url"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/flashcarddeck"
)

// Report #59: kanji showed only their Hán Việt reading (殿 "ĐIỆN, ĐIẾN"). The API
// returns the Vietnamese meaning (content.kanji.gloss_vi) beside it, kanji search
// finds a kanji by that meaning, and new kanji flashcards carry it on the back
// with both readings.
func insertGlossKanji(t *testing.T, gloss string) (id, character string) {
	t.Helper()
	db := testPool(t)
	id = newUUID(t)
	character = "殿" + id[:3]
	if _, err := db.Exec(context.Background(), `INSERT INTO content.kanji (id, character, meaning_vi, gloss_vi, onyomi, kunyomi, level, frequency, status, created_at, updated_at)
		VALUES ($1, $2, 'ĐIỆN, ĐIẾN', $3, 'デン テン', 'との -どの', 1, 1, 'active', now(), now())`, id, character, gloss); err != nil {
		t.Fatalf("insert kanji: %v", err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.flashcard_variant WHERE source_id = $1`, id)
		_, _ = db.Exec(context.Background(), `DELETE FROM content.kanji WHERE id = $1`, id)
	})
	return id, character
}

func TestKanjiListAndDetailReturnVietnameseMeaning(t *testing.T) {
	db := testPool(t)
	gloss := "cung điện kiểm thử " + newUUID(t)[:8]
	id, character := insertGlossKanji(t, gloss)
	cfg := &config.Config{WebPublicURL: "https://kiokoto.com"}

	for _, q := range []string{character, gloss} {
		w := httptest.NewRecorder()
		listContentKanjiHandlerWithConfig(db, cfg, testLogger())(w, httptest.NewRequest(http.MethodGet, "/api/kanji?q="+url.QueryEscape(q), nil))
		var items []map[string]any
		if err := json.Unmarshal(w.Body.Bytes(), &items); err != nil || w.Code != http.StatusOK {
			t.Fatalf("list q=%q: %d %s", q, w.Code, w.Body.String())
		}
		if len(items) != 1 || items[0]["id"] != id || items[0]["glossVi"] != gloss || items[0]["meaningVi"] != "ĐIỆN, ĐIẾN" {
			t.Errorf("list q=%q = %v, want the kanji with meaningVi and glossVi", q, items)
		}
	}

	w := httptest.NewRecorder()
	getContentKanjiDetailHandlerWithConfig(db, cfg, testLogger())(w, httptest.NewRequest(http.MethodGet, "/api/kanji/"+id, nil))
	var detail map[string]any
	if err := json.Unmarshal(w.Body.Bytes(), &detail); err != nil || w.Code != http.StatusOK {
		t.Fatalf("detail: %d %s", w.Code, w.Body.String())
	}
	if detail["glossVi"] != gloss || detail["meaningVi"] != "ĐIỆN, ĐIẾN" {
		t.Errorf("detail glossVi=%v meaningVi=%v", detail["glossVi"], detail["meaningVi"])
	}
}

func TestLevelKanjiCardShowsVietnameseMeaning(t *testing.T) {
	db := testPool(t)
	gloss := "cung điện cấp độ " + newUUID(t)[:8]
	_, character := insertGlossKanji(t, gloss)
	router := NewRouter(withLevelReadLimiter(Dependencies{Config: &config.Config{WebPublicURL: "https://study.example"}, Logger: testLogger(), DBPool: db}, levelTestRateLimiter(t)))
	for _, q := range []string{character, gloss} {
		rr := httptest.NewRecorder()
		router.ServeHTTP(rr, httptest.NewRequest(http.MethodGet, "/api/levels/J1/kanji?q="+url.QueryEscape(q)+"&limit=5&offset=0", nil))
		var cards []struct {
			Character string `json:"character"`
			GlossVi   string `json:"glossVi"`
			MeaningVi string `json:"meaningVi"`
		}
		if err := json.Unmarshal(rr.Body.Bytes(), &cards); err != nil || rr.Code != http.StatusOK {
			t.Fatalf("level kanji q=%q: %d %s", q, rr.Code, rr.Body.String())
		}
		if len(cards) != 1 || cards[0].Character != character || cards[0].GlossVi != gloss || cards[0].MeaningVi != "ĐIỆN, ĐIẾN" {
			t.Errorf("level kanji q=%q = %+v, want glossVi %q beside the Hán Việt reading", q, cards, gloss)
		}
	}
}

func TestGeneratedKanjiCardCarriesMeaningAndBothReadings(t *testing.T) {
	db := testPool(t)
	userID := newUUID(t)
	seedActiveUser(t, db, userID, "Kanji gloss deck fixture", fmt.Sprintf("kanji-gloss-%s@example.test", userID), "")
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.user_flashcard WHERE user_id=$1`, userID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck WHERE owner_user_id=$1`, userID)
	})
	gloss := "cung điện; ngài"
	id, character := insertGlossKanji(t, gloss)
	if _, err := db.Exec(context.Background(), `UPDATE content.kanji SET level = 4 WHERE id = $1`, id); err != nil {
		t.Fatal(err)
	}
	store := flashcarddeck.NewStore(db)
	deck, err := store.GenerateDeck(context.Background(), flashcarddeck.GenerateDeckInput{
		UserID: userID, Name: "Kanji gloss", SourceTypes: []string{"kanji"}, Levels: []string{"J4"}, Limit: 500, Direction: "jp_to_vn",
	})
	if err != nil {
		t.Fatalf("generate: %v", err)
	}
	detail, err := store.GetDeck(context.Background(), userID, deck.ID)
	if err != nil {
		t.Fatalf("deck detail: %v", err)
	}
	for _, row := range detail.Cards {
		if row.Card.SourceID != id {
			continue
		}
		reading := ""
		if row.Card.Reading != nil {
			reading = *row.Card.Reading
		}
		if row.Card.FrontText != character || row.Card.BackText != "ĐIỆN, ĐIẾN; "+gloss || reading != "デン テン / との -どの" {
			t.Errorf("kanji card = %q / %q / %q", row.Card.FrontText, row.Card.BackText, reading)
		}
		return
	}
	t.Fatalf("generated deck has no card for the fixture kanji")
}
