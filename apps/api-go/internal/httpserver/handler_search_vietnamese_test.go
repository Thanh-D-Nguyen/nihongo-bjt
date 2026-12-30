package httpserver

import (
	"context"
	"encoding/json"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"net/url"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/search"
)

// Report #4: Meilisearch folds Vietnamese tone marks, so "họp" (meeting)
// returned "hộp" (box) and "hợp" (fit) and never the meeting words.
func TestSearchVietnameseQueryPrefersExactToneMarks(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	meetingID, boxID := newUUID(t), newUUID(t)
	for _, row := range []struct{ id, headword, meaning string }{
		{meetingID, "会議 vi-exact fixture", "cuộc họp; hội nghị"},
		{boxID, "匣 vi-exact fixture", "hộp"},
	} {
		if _, err := db.Exec(ctx, `INSERT INTO content.lexeme
			(id, headword, reading, short_meaning_vi, status, created_at, updated_at)
			VALUES ($1, $2, 'かいぎ', $3, 'active', NOW(), NOW())`, row.id, row.headword, row.meaning); err != nil {
			t.Fatalf("create lexeme fixture: %v", err)
		}
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM content.lexeme WHERE id = ANY($1)`, []string{meetingID, boxID})
	})
	// Meilisearch ignores tone marks: for "họp" it only knows the box.
	meili := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		_, _ = w.Write([]byte(`{"estimatedTotalHits":1,"hits":[{"id":"` + boxID + `","kind":"lexeme","title":"匣 vi-exact fixture","description":"hộp","reading":"かいぎ"}]}`))
	}))
	defer meili.Close()
	handler := searchHandler(db, search.NewClient(meili.URL, ""), slog.Default())

	get := func(q string) []search.SearchResult {
		t.Helper()
		w := httptest.NewRecorder()
		handler.ServeHTTP(w, httptest.NewRequest(http.MethodGet, "/api/search?scope=lexeme&q="+url.QueryEscape(q), nil))
		if w.Code != http.StatusOK {
			t.Fatalf("q=%q status=%d body=%s", q, w.Code, w.Body.String())
		}
		var results []search.SearchResult
		if err := json.Unmarshal(w.Body.Bytes(), &results); err != nil {
			t.Fatalf("decode: %v", err)
		}
		return results
	}

	results := get("Họp")
	if len(results) == 0 || results[0].ID != meetingID {
		t.Fatalf("q=Họp: first result must be the meeting word, got %+v", results)
	}
	for _, r := range results {
		if r.ID == boxID {
			t.Fatalf("q=Họp must not return hộp (box) when words with the exact tone marks exist: %+v", results)
		}
	}

	// Without tone marks the learner gets the usual folded search.
	if results := get("hop"); len(results) != 1 || results[0].ID != boxID {
		t.Fatalf("q=hop must keep the folded Meilisearch results, got %+v", results)
	}
}
