package httpserver

import (
	"bytes"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"io"
	"log/slog"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/go-chi/chi/v5"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/search"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/ttsaudio"
)

// Clips are content-addressed, but a regenerated clip (new voice) keeps its
// name, so caches revalidate daily via ETag instead of being immutable.
const ttsAudioCacheControl = "public, max-age=86400, stale-while-revalidate=604800"

// ttsAudioDirectory mirrors kanjiIllustrationDirectory: config, then env, then
// the OCI persistent media volume default.
func ttsAudioDirectory(cfg *config.Config) string {
	if cfg != nil && strings.TrimSpace(cfg.TTSAudioDir) != "" {
		return strings.TrimSpace(cfg.TTSAudioDir)
	}
	if env := strings.TrimSpace(os.Getenv("TTS_AUDIO_DIR")); env != "" {
		return env
	}
	if cfg != nil && strings.TrimSpace(cfg.MediaBasePath) != "" {
		return filepath.Join(strings.TrimSpace(cfg.MediaBasePath), ttsaudio.DirName)
	}
	if mediaBase := strings.TrimSpace(os.Getenv("MEDIA_BASE_PATH")); mediaBase != "" {
		return filepath.Join(mediaBase, ttsaudio.DirName)
	}
	return "/srv/kotobawork/data/media/" + ttsaudio.DirName
}

// ttsAudioBaseURL returns TTS_AUDIO_BASE_URL, else WEB_PUBLIC_URL + route,
// else the relative route (clients resolve it against their API origin).
func ttsAudioBaseURL(cfg *config.Config) string {
	var explicit, webPublic string
	if cfg != nil {
		explicit = strings.TrimSpace(cfg.TTSAudioBaseURL)
		webPublic = strings.TrimSpace(cfg.WebPublicURL)
	}
	if explicit == "" {
		explicit = strings.TrimSpace(os.Getenv("TTS_AUDIO_BASE_URL"))
	}
	if explicit != "" {
		return strings.TrimRight(explicit, "/")
	}
	if webPublic == "" {
		webPublic = strings.TrimSpace(os.Getenv("WEB_PUBLIC_URL"))
	}
	if webPublic != "" {
		return strings.TrimRight(webPublic, "/") + ttsaudio.RoutePrefix
	}
	return ttsaudio.RoutePrefix
}

func ttsAudioResolver(cfg *config.Config) ttsaudio.Resolver {
	return ttsaudio.Resolver{Dir: ttsAudioDirectory(cfg), BaseURL: ttsAudioBaseURL(cfg)}
}

// kanjiReadingAudio is one hosted clip for a raw reading token exactly as it
// appears in onyomi/kunyomi ("い.きる"), so clients match what they display.
type kanjiReadingAudio struct {
	Reading  string `json:"reading"`
	AudioURL string `json:"audioUrl"`
}

// kanjiReadingAudioList lists hosted clips for the on and kun readings in
// display order; nil when none is hosted (the field is then omitted).
func kanjiReadingAudioList(resolver ttsaudio.Resolver, fields ...*string) []kanjiReadingAudio {
	var out []kanjiReadingAudio
	seen := map[string]bool{}
	for _, field := range fields {
		if field == nil {
			continue
		}
		for _, token := range ttsaudio.ReadingTokens(*field) {
			if seen[token] {
				continue
			}
			seen[token] = true
			if url := resolver.URL(ttsaudio.SpokenReading(token)); url != nil {
				out = append(out, kanjiReadingAudio{Reading: token, AudioURL: *url})
			}
		}
	}
	return out
}

// attachExampleSearchAudio sets audioUrl on example-sentence search results
// whose kana reading has a hosted clip.
func attachExampleSearchAudio(resolver ttsaudio.Resolver, results []search.SearchResult) {
	for i := range results {
		if results[i].Kind != "example" {
			continue
		}
		results[i].AudioURL = resolver.SentenceURL(results[i].Title, results[i].Reading)
	}
}

// getTTSAudioHandler implements GET /api/media/tts-audio/{filename}.
// Public route — streams a pre-generated clip with name allowlisting, symlink
// confinement, size cap, MP3 header validation, ETag and Range support (iOS
// AVPlayer requires byte ranges).
func getTTSAudioHandler(cfg *config.Config, logger *slog.Logger) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet && r.Method != http.MethodHead {
			writeJSONError(w, "method not allowed", http.StatusMethodNotAllowed)
			return
		}
		filename := chi.URLParam(r, "filename")
		if filename == "" {
			filename = strings.TrimPrefix(r.URL.Path, ttsaudio.RoutePrefix+"/")
		}
		credits := filename == ttsaudio.CreditsFilename
		if !credits && !ttsaudio.IsValidFilename(filename) {
			writeJSONError(w, "audio path forbidden", http.StatusForbidden)
			return
		}
		base, err := filepath.EvalSymlinks(ttsAudioDirectory(cfg))
		if err != nil {
			writeJSONError(w, "audio not found", http.StatusNotFound)
			return
		}
		asset, err := filepath.EvalSymlinks(filepath.Join(base, filename))
		if err != nil {
			writeJSONError(w, "audio not found", http.StatusNotFound)
			return
		}
		if filepath.Dir(asset) != filepath.Clean(base) {
			writeJSONError(w, "audio path forbidden", http.StatusForbidden)
			return
		}
		info, err := os.Stat(asset)
		if err != nil || !info.Mode().IsRegular() {
			writeJSONError(w, "audio not found", http.StatusNotFound)
			return
		}
		maxBytes := int64(ttsaudio.MaxServeBytes)
		if credits {
			maxBytes = ttsaudio.MaxCreditsBytes
		}
		if info.Size() < 1 || info.Size() > maxBytes {
			writeJSONError(w, "invalid audio", http.StatusUnprocessableEntity)
			return
		}
		file, err := os.Open(asset)
		if err != nil {
			if logger != nil {
				logger.Error("open tts audio", "filename", filename, "error", err)
			}
			writeJSONError(w, "audio unavailable", http.StatusInternalServerError)
			return
		}
		defer file.Close()
		data, err := io.ReadAll(io.LimitReader(file, maxBytes+1))
		if err != nil {
			if logger != nil {
				logger.Error("read tts audio", "filename", filename, "error", err)
			}
			writeJSONError(w, "audio unavailable", http.StatusInternalServerError)
			return
		}
		if int64(len(data)) > maxBytes || (credits && !json.Valid(data)) ||
			(!credits && (len(data) < ttsaudio.MinBytes || !ttsaudio.LooksLikeMP3(data))) {
			writeJSONError(w, "invalid audio", http.StatusUnprocessableEntity)
			return
		}

		sum := sha256.Sum256(data)
		if credits {
			w.Header().Set("Content-Type", "application/json")
		} else {
			w.Header().Set("Content-Type", "audio/mpeg")
			w.Header().Set("Link", "<"+ttsaudio.RoutePrefix+"/"+ttsaudio.CreditsFilename+">; rel=describedby")
		}
		w.Header().Set("X-Content-Type-Options", "nosniff")
		w.Header().Set("Content-Security-Policy", "default-src 'none'; sandbox")
		w.Header().Set("Cross-Origin-Resource-Policy", "cross-origin")
		w.Header().Set("Cache-Control", ttsAudioCacheControl)
		w.Header().Set("ETag", `"`+hex.EncodeToString(sum[:8])+`"`)
		http.ServeContent(w, r, filename, info.ModTime(), bytes.NewReader(data))
	}
}
