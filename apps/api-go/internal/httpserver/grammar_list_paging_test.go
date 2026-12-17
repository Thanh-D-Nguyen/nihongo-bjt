package httpserver

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
)

// GET /api/content/grammar must honour limit and offset the same way the
// lexeme list does; it used to return the first 50 points for every request,
// so a client paging through the 2,000+ grammar points never got past them.
func TestGrammarListHonoursLimitAndOffset(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	prefix := "grammar-paging-test-" + newUUID(t)
	ids := []string{newUUID(t), newUUID(t), newUUID(t)}
	for i, id := range ids {
		if _, err := db.Exec(ctx, `INSERT INTO content.grammar_point
			(id,pattern,meaning_vi,jlpt_level,category,status,created_at,updated_at)
			VALUES ($1,$2,'ngữ pháp','N4','fixture','active',now(),now())`, id, prefix+"-"+string(rune('a'+i))); err != nil {
			t.Fatal(err)
		}
	}
	t.Cleanup(func() {
		if _, err := db.Exec(ctx, `DELETE FROM content.grammar_point WHERE id = ANY($1)`, ids); err != nil {
			t.Errorf("remove grammar fixtures: %v", err)
		}
	})
	limiter := levelTestRateLimiter(t)
	router := NewRouter(withLevelReadLimiter(Dependencies{Config: &config.Config{}, Logger: testLogger(), DBPool: db, RateLimiter: limiter}, limiter))
	page := func(query string) []string {
		t.Helper()
		w := httptest.NewRecorder()
		router.ServeHTTP(w, httptest.NewRequest(http.MethodGet, "/api/content/grammar?q="+prefix+query, nil))
		if w.Code != http.StatusOK {
			t.Fatalf("GET %s = HTTP %d: %s", query, w.Code, w.Body.String())
		}
		var items []struct {
			ID string `json:"id"`
		}
		if err := json.Unmarshal(w.Body.Bytes(), &items); err != nil {
			t.Fatal(err)
		}
		got := make([]string, len(items))
		for i, it := range items {
			got[i] = it.ID
		}
		return got
	}
	if got := page("&limit=2&offset=0"); len(got) != 2 || got[0] != ids[0] || got[1] != ids[1] {
		t.Fatalf("first page = %v, want the first 2 of %v", got, ids)
	}
	if got := page("&limit=2&offset=2"); len(got) != 1 || got[0] != ids[2] {
		t.Fatalf("second page = %v, want [%s]", got, ids[2])
	}
	for _, bad := range []string{"&limit=0", "&limit=101", "&limit=x", "&offset=-1"} {
		w := httptest.NewRecorder()
		router.ServeHTTP(w, httptest.NewRequest(http.MethodGet, "/api/content/grammar?q="+prefix+bad, nil))
		if w.Code != http.StatusBadRequest {
			t.Errorf("GET %s = HTTP %d, want 400", bad, w.Code)
		}
	}
}
