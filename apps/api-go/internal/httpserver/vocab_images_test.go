package httpserver

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
)

func TestVocabImageURLRequiresTheExactHeadwordAndReading(t *testing.T) {
	cfg := &config.Config{MediaBasePath: t.TempDir(), WebPublicURL: "https://kiokoto.com"}
	kana := "あう"
	if vocabImageURL(cfg, "会う", &kana) != nil {
		t.Fatal("a missing image must not be advertised")
	}
	// Filename independently computed from the published batch, exact headword and reading.
	const name = "ffc16e3cce6045aebf555f149938aed882089e15412e56888b5600fccb439468.webp"
	dir := vocabImageDirectory(cfg)
	if err := os.Mkdir(dir, 0700); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(dir, name), []byte{1}, 0600); err != nil {
		t.Fatal(err)
	}
	if url := vocabImageURL(cfg, "会う", &kana); url == nil || *url != "https://kiokoto.com"+vocabImageRoute+"/"+name {
		t.Fatalf("hosted image URL = %v", url)
	}
	other := "おう"
	if vocabImageURL(cfg, "会う", &other) != nil || vocabImageURL(cfg, "合う", &kana) != nil {
		t.Fatal("image was attached to a different headword or reading")
	}
}

func TestAudioCreditsArePublicJSON(t *testing.T) {
	cfg := &config.Config{TTSAudioDir: t.TempDir()}
	const credits = `{"clip.mp3":{"author":"contributor","license":"CC BY 2.0 FR"}}`
	if err := os.WriteFile(filepath.Join(cfg.TTSAudioDir, "credits.json"), []byte(credits), 0600); err != nil {
		t.Fatal(err)
	}
	w := httptest.NewRecorder()
	getTTSAudioHandler(cfg, testLogger())(w, httptest.NewRequest(http.MethodGet, "/api/media/tts-audio/credits.json", nil))
	if w.Code != http.StatusOK || w.Header().Get("Content-Type") != "application/json" || !json.Valid(w.Body.Bytes()) {
		t.Fatalf("credits: status=%d type=%q body=%s", w.Code, w.Header().Get("Content-Type"), w.Body.String())
	}
}
