package httpserver

import (
	"bytes"
	"crypto/sha256"
	"encoding/hex"
	"io"
	"log/slog"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/go-chi/chi/v5"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/kanjiart"
)

const (
	kanjiIllustrationCacheDefault   = "public, max-age=86400, stale-while-revalidate=604800"
	kanjiIllustrationCacheImmutable = "public, max-age=31536000, immutable"
)

// getKanjiIllustrationHandler implements GET /api/media/kanji-illustrations/{filename}.
// Public route — streams self-hosted original Kanji WebP illustrations from the
// persistent media directory with path confinement, symlink escape checks,
// WebP container validation, ETag/Cache-Control, and safe response headers.
func getKanjiIllustrationHandler(cfg *config.Config, logger *slog.Logger) http.HandlerFunc {
	return getHostedWebPHandler(kanjiIllustrationDirectory(cfg), kanjiart.RoutePrefix, kanjiart.IsValidFilename, func(data []byte) bool {
		_, err := kanjiart.ParseWebP(data)
		return err == nil
	}, logger)
}

func getHostedWebPHandler(dir, route string, validFilename func(string) bool, validPayload func([]byte) bool, logger *slog.Logger) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet && r.Method != http.MethodHead {
			writeJSONError(w, "method not allowed", http.StatusMethodNotAllowed)
			return
		}

		filename := chi.URLParam(r, "filename")
		if filename == "" {
			// Fallback for direct handler invocation in unit tests without chi routing.
			prefix := route + "/"
			if strings.HasPrefix(r.URL.Path, prefix) {
				filename = strings.TrimPrefix(r.URL.Path, prefix)
			}
		}
		if !validFilename(filename) {
			writeJSONError(w, "illustration path forbidden", http.StatusForbidden)
			return
		}

		if dir == "" {
			writeJSONError(w, "illustration not found", http.StatusNotFound)
			return
		}
		base, err := filepath.EvalSymlinks(dir)
		if err != nil {
			writeJSONError(w, "illustration not found", http.StatusNotFound)
			return
		}
		asset, err := filepath.EvalSymlinks(filepath.Join(base, filename))
		if err != nil {
			writeJSONError(w, "illustration not found", http.StatusNotFound)
			return
		}
		if filepath.Dir(asset) != filepath.Clean(base) {
			writeJSONError(w, "illustration path forbidden", http.StatusForbidden)
			return
		}

		info, err := os.Stat(asset)
		if err != nil || !info.Mode().IsRegular() {
			writeJSONError(w, "illustration not found", http.StatusNotFound)
			return
		}
		if info.Size() <= 0 || info.Size() > kanjiart.MaxServeBytes {
			writeJSONError(w, "invalid illustration", http.StatusUnprocessableEntity)
			return
		}

		file, err := os.Open(asset)
		if err != nil {
			if logger != nil {
				logger.Error("open illustration", "filename", filename, "error", err)
			}
			writeJSONError(w, "illustration unavailable", http.StatusInternalServerError)
			return
		}
		defer file.Close()

		data, err := io.ReadAll(io.LimitReader(file, kanjiart.MaxServeBytes+1))
		if err != nil {
			if logger != nil {
				logger.Error("read illustration", "filename", filename, "error", err)
			}
			writeJSONError(w, "illustration unavailable", http.StatusInternalServerError)
			return
		}
		if len(data) > kanjiart.MaxServeBytes {
			writeJSONError(w, "invalid illustration", http.StatusUnprocessableEntity)
			return
		}
		if !validPayload(data) {
			writeJSONError(w, "invalid illustration", http.StatusUnprocessableEntity)
			return
		}

		sum := sha256.Sum256(data)
		etag := `"` + hex.EncodeToString(sum[:8]) + `"`
		cacheControl := kanjiIllustrationCacheDefault
		if strings.TrimSpace(r.URL.Query().Get("v")) != "" {
			cacheControl = kanjiIllustrationCacheImmutable
		}

		w.Header().Set("Content-Type", "image/webp")
		w.Header().Set("X-Content-Type-Options", "nosniff")
		w.Header().Set("Content-Security-Policy", "default-src 'none'; sandbox")
		w.Header().Set("Cross-Origin-Resource-Policy", "cross-origin")
		w.Header().Set("Cache-Control", cacheControl)
		w.Header().Set("ETag", etag)

		http.ServeContent(w, r, filename, info.ModTime(), bytes.NewReader(data))
	}
}
