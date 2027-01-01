package httpserver

import (
	"context"
	"log/slog"
	"net/http"
	"strconv"
	"time"

	"github.com/go-chi/chi/v5"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/newsfeed"
)

func newsHandler(db *pgxpool.Pool, log *slog.Logger, read func(context.Context, *pgxpool.Pool, time.Time, string, int) ([]newsfeed.Item, error)) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		id := chi.URLParam(r, "id")
		limit := 10
		if n, err := strconv.Atoi(r.URL.Query().Get("limit")); err == nil {
			limit = min(20, max(1, n))
		}
		if id != "" {
			limit = 1
		}
		now := time.Now().UTC()
		items, err := read(r.Context(), db, now, id, limit)
		if err != nil {
			log.Error("read news", "error", err)
			writeJSONError(w, "news_unavailable", 503)
			return
		}
		if id != "" {
			if len(items) == 0 {
				writeJSONError(w, "news_not_found", 404)
				return
			}
			writeJSON(w, 200, items[0])
			return
		}
		writeJSON(w, 200, map[string]any{"generatedAt": now, "items": items})
	}
}
