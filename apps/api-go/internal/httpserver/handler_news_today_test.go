package httpserver

import (
	"context"
	"log/slog"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"github.com/go-chi/chi/v5"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/newsfeed"
)

func TestNewsRoutes(t *testing.T) {
	var got int
	h := newsHandler(nil, slog.Default(), func(_ context.Context, _ *pgxpool.Pool, _ time.Time, id string, n int) ([]newsfeed.Item, error) {
		got = n
		if id == "missing" {
			return nil, nil
		}
		return []newsfeed.Item{{ID: "sample"}}, nil
	})
	r := chi.NewRouter()
	r.Get("/api/news/today", h)
	r.Get("/api/news/{id}", h)
	for _, v := range []struct {
		path          string
		limit, status int
		key           string
	}{
		{"today", 10, 200, "generatedAt"}, {"today?limit=0", 1, 200, "items"}, {"today?limit=21", 20, 200, "items"}, {"sample", 1, 200, `"id":"sample"`}, {"missing", 1, 404, "news_not_found"},
	} {
		w := httptest.NewRecorder()
		r.ServeHTTP(w, httptest.NewRequest("GET", "/api/news/"+v.path, nil))
		if got != v.limit || w.Code != v.status || !strings.Contains(w.Body.String(), v.key) {
			t.Fatal(v, w.Body.String(), got)
		}
	}
}
