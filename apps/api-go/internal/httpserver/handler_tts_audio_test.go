package httpserver

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/search"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/ttsaudio"
)

// clipFilename restates the published key scheme on purpose (instead of
// calling ttsaudio) so the API contract is pinned independently: the file name
// is sha256("v1|ja-JP|kana|" + kana text) in lowercase hex + ".mp3".
func clipFilename(text string) string {
	sum := sha256.Sum256([]byte("v1|ja-JP|kana|" + text))
	return hex.EncodeToString(sum[:]) + ".mp3"
}

// testMP3 is a minimal MPEG-1 Layer III frame stream large enough for the
// resolver and the media handler: frame headers repeated with zero payload.
func testMP3() []byte {
	frame := make([]byte, 417)
	frame[0], frame[1], frame[2], frame[3] = 0xFF, 0xFB, 0x90, 0x64
	data := make([]byte, 0, len(frame)*3)
	for i := 0; i < 3; i++ {
		data = append(data, frame...)
	}
	return data
}

func hostClip(t *testing.T, dir, text string) string {
	t.Helper()
	name := clipFilename(text)
	if err := os.WriteFile(filepath.Join(dir, name), testMP3(), 0o644); err != nil {
		t.Fatalf("write clip: %v", err)
	}
	return "https://kiokoto.com/api/media/tts-audio/" + name
}

func TestKanjiDetailEmitsHostedReadingAndExampleAudio(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	audioDir := t.TempDir()

	kanjiID := newUUID(t)
	character := "米" + kanjiID[:3]
	if _, err := db.Exec(ctx, `INSERT INTO content.kanji (id, character, meaning_vi, onyomi, kunyomi, level, status, created_at, updated_at)
		VALUES ($1, $2, 'MỄ', 'ベイ マイ', 'こめ よね-', 5, 'active', NOW(), NOW())`, kanjiID, character); err != nil {
		t.Fatalf("insert kanji: %v", err)
	}
	t.Cleanup(func() { _, _ = db.Exec(context.Background(), `DELETE FROM content.kanji WHERE id=$1`, kanjiID) })
	if _, err := db.Exec(ctx, `INSERT INTO content.kanji_example (kanji_id, position, word, reading, meaning_vi)
		VALUES ($1, 1, '米', 'こめ', 'gạo'), ($1, 2, '新米', NULL, 'gạo mới'), ($1, 3, '米国', 'べいこく', 'nước Mỹ')`, kanjiID); err != nil {
		t.Fatalf("insert kanji examples: %v", err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM content.kanji_example WHERE kanji_id=$1`, kanjiID)
	})

	beiURL := hostClip(t, audioDir, "ベイ")
	komeURL := hostClip(t, audioDir, "こめ")
	yoneURL := hostClip(t, audioDir, "よね")
	kanjiKey := sha256.Sum256([]byte("kokoro-jf_alpha-v1\x00kanji\x00" + character))
	kanjiFile := hex.EncodeToString(kanjiKey[:]) + ".mp3"
	if err := os.WriteFile(filepath.Join(audioDir, kanjiFile), testMP3(), 0o644); err != nil {
		t.Fatal(err)
	}

	// Env, not config fields: handlers fall back to TTS_AUDIO_DIR like KANJI_ILLUSTRATION_DIR.
	t.Setenv("TTS_AUDIO_DIR", audioDir)
	t.Setenv("TTS_AUDIO_BASE_URL", "")
	cfg := &config.Config{WebPublicURL: "https://kiokoto.com"}
	for _, path := range []string{"/api/kanji/" + kanjiID, "/api/content/kanji/" + kanjiID} {
		w := httptest.NewRecorder()
		getKanjiDetailHandlerWithConfig(db, cfg, testLogger())(w, httptest.NewRequest(http.MethodGet, path, nil))
		if w.Code != http.StatusOK {
			t.Fatalf("%s status=%d body=%s", path, w.Code, w.Body.String())
		}
		var detail struct {
			AudioURL     string `json:"audioUrl"`
			ReadingAudio []struct {
				Reading  string `json:"reading"`
				AudioURL string `json:"audioUrl"`
			} `json:"readingAudio"`
			Examples []map[string]any `json:"examples"`
		}
		if err := json.Unmarshal(w.Body.Bytes(), &detail); err != nil {
			t.Fatalf("decode: %v", err)
		}
		if want := "https://kiokoto.com/api/media/tts-audio/" + kanjiFile; detail.AudioURL != want {
			t.Errorf("%s kanji audioUrl=%q want %q", path, detail.AudioURL, want)
		}
		// Only hosted readings are listed, keyed by the raw token clients display.
		want := map[string]string{"ベイ": beiURL, "こめ": komeURL, "よね-": yoneURL}
		if len(detail.ReadingAudio) != len(want) {
			t.Fatalf("%s readingAudio=%+v want hosted clips for %v", path, detail.ReadingAudio, want)
		}
		for _, item := range detail.ReadingAudio {
			if want[item.Reading] != item.AudioURL {
				t.Fatalf("%s reading %q audioUrl=%q want %q", path, item.Reading, item.AudioURL, want[item.Reading])
			}
		}
		if len(detail.Examples) != 3 {
			t.Fatalf("examples=%v", detail.Examples)
		}
		if got, _ := detail.Examples[0]["audioUrl"].(string); got != komeURL {
			t.Fatalf("hosted example audioUrl=%q want %q", got, komeURL)
		}
		for _, i := range []int{1, 2} {
			if _, exists := detail.Examples[i]["audioUrl"]; exists {
				t.Fatalf("example %d without hosted kana clip must omit audioUrl: %v", i, detail.Examples[i])
			}
		}
	}

	// No audio hosted at all: the field set stays absent, never an empty promise.
	t.Setenv("TTS_AUDIO_DIR", t.TempDir())
	w := httptest.NewRecorder()
	getKanjiDetailHandlerWithConfig(db, cfg, testLogger())(w, httptest.NewRequest(http.MethodGet, "/api/kanji/"+kanjiID, nil))
	var bare map[string]any
	if err := json.Unmarshal(w.Body.Bytes(), &bare); err != nil {
		t.Fatalf("decode bare: %v", err)
	}
	if _, exists := bare["readingAudio"]; exists {
		t.Fatalf("readingAudio must be omitted when nothing is hosted: %v", bare["readingAudio"])
	}
}

func TestLexemeDetailEmitsHostedWordAndSentenceMedia(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	audioDir := t.TempDir()
	t.Setenv("TTS_AUDIO_DIR", audioDir)
	t.Setenv("TTS_AUDIO_BASE_URL", "")
	t.Setenv("WEB_PUBLIC_URL", "https://kiokoto.com")

	lexemeID := newUUID(t)
	senseID := newUUID(t)
	kanaSentenceID := newUUID(t)
	kanjiSentenceID := newUUID(t)
	if _, err := db.Exec(ctx, `INSERT INTO content.lexeme (id, headword, reading, short_meaning_vi, jlpt_level, status, created_at, updated_at)
		VALUES ($1, '食べる', 'たべる', 'ăn', 'N5', 'active', NOW(), NOW())`, lexemeID); err != nil {
		t.Fatalf("insert lexeme: %v", err)
	}
	t.Cleanup(func() { _, _ = db.Exec(context.Background(), `DELETE FROM content.lexeme WHERE id=$1`, lexemeID) })
	if _, err := db.Exec(ctx, `INSERT INTO content.lexeme_sense (id, lexeme_id, position, meaning_vi) VALUES ($1, $2, 1, 'ăn')`, senseID, lexemeID); err != nil {
		t.Fatalf("insert sense: %v", err)
	}
	t.Cleanup(func() { _, _ = db.Exec(context.Background(), `DELETE FROM content.lexeme_sense WHERE id=$1`, senseID) })
	if _, err := db.Exec(ctx, `INSERT INTO content.example_sentence (id, japanese_text, reading, translation_vi, status, updated_at)
		VALUES ($1, '食べるな。', 'たべるな。', 'Cấm ăn.', 'active', NOW()), ($2, '寿司を食べる。', NULL, 'Ăn sushi.', 'active', NOW())`,
		kanaSentenceID, kanjiSentenceID); err != nil {
		t.Fatalf("insert sentences: %v", err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM content.example_sentence WHERE id = ANY($1::uuid[])`, []string{kanaSentenceID, kanjiSentenceID})
	})
	if _, err := db.Exec(ctx, `INSERT INTO content.lexeme_sense_example (sense_id, example_sentence_id, source_example_key, created_at)
		VALUES ($1, $2, $4, NOW()), ($1, $3, $5, NOW() + interval '1 second')`,
		senseID, kanaSentenceID, kanjiSentenceID, "k-"+kanaSentenceID, "k-"+kanjiSentenceID); err != nil {
		t.Fatalf("insert sense examples: %v", err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM content.lexeme_sense_example WHERE sense_id=$1`, senseID)
	})

	wordURL := hostClip(t, audioDir, "たべる")
	sentenceURL := hostClip(t, audioDir, "たべるな。")
	cfg := &config.Config{MediaBasePath: t.TempDir(), WebPublicURL: "https://kiokoto.com"}
	publishTestExampleSentenceImage(t, cfg, kanaSentenceID)
	imageURL := cfg.WebPublicURL + exampleSentenceImageTestRoute + kanaSentenceID + ".webp"

	w := httptest.NewRecorder()
	getLexemeDetailHandlerWithConfig(db, cfg, testLogger())(w, httptest.NewRequest(http.MethodGet, "/api/content/lexemes/"+lexemeID, nil))
	if w.Code != http.StatusOK {
		t.Fatalf("status=%d body=%s", w.Code, w.Body.String())
	}
	var detail struct {
		AudioURL string `json:"audioUrl"`
		Senses   []struct {
			ExampleLinks []struct {
				ExampleSentence map[string]any `json:"exampleSentence"`
			} `json:"exampleLinks"`
		} `json:"senses"`
	}
	if err := json.Unmarshal(w.Body.Bytes(), &detail); err != nil {
		t.Fatalf("decode: %v", err)
	}
	if detail.AudioURL != wordURL {
		t.Fatalf("lexeme audioUrl=%q want %q", detail.AudioURL, wordURL)
	}
	if len(detail.Senses) != 1 || len(detail.Senses[0].ExampleLinks) != 2 {
		t.Fatalf("senses=%+v", detail.Senses)
	}
	links := detail.Senses[0].ExampleLinks
	if got, _ := links[0].ExampleSentence["audioUrl"].(string); got != sentenceURL {
		t.Fatalf("kana sentence audioUrl=%q want %q", got, sentenceURL)
	}
	if _, exists := links[1].ExampleSentence["audioUrl"]; exists {
		t.Fatalf("sentence without kana reading must omit audioUrl: %v", links[1].ExampleSentence)
	}
	if got := links[0].ExampleSentence["imageUrl"]; got != imageURL {
		t.Errorf("linked sentence imageUrl = %v, want %q", got, imageURL)
	}
	if _, exists := links[1].ExampleSentence["imageUrl"]; exists {
		t.Errorf("sentence without published art must omit imageUrl: %v", links[1].ExampleSentence)
	}
}

func serveClip(t *testing.T, dir, name string, header http.Header) *httptest.ResponseRecorder {
	t.Helper()
	t.Setenv("TTS_AUDIO_DIR", dir)
	req := httptest.NewRequest(http.MethodGet, "/api/media/tts-audio/"+name, nil)
	for k, v := range header {
		req.Header[k] = v
	}
	w := httptest.NewRecorder()
	getTTSAudioHandler(nil, testLogger())(w, req)
	return w
}

func TestGetTTSAudioServesHostedClipWithRangeAndCaching(t *testing.T) {
	dir := t.TempDir()
	name := clipFilename("たべる")
	clip := testMP3()
	if err := os.WriteFile(filepath.Join(dir, name), clip, 0o644); err != nil {
		t.Fatal(err)
	}
	w := serveClip(t, dir, name, nil)
	if w.Code != http.StatusOK {
		t.Fatalf("status=%d body=%s", w.Code, w.Body.String())
	}
	for header, want := range map[string]string{
		"Content-Type":                 "audio/mpeg",
		"X-Content-Type-Options":       "nosniff",
		"Content-Security-Policy":      "default-src 'none'; sandbox",
		"Cross-Origin-Resource-Policy": "cross-origin",
		"Accept-Ranges":                "bytes",
	} {
		if got := w.Header().Get(header); got != want {
			t.Fatalf("%s=%q want %q", header, got, want)
		}
	}
	if w.Body.Len() != len(clip) {
		t.Fatalf("body bytes=%d want %d", w.Body.Len(), len(clip))
	}
	etag := w.Header().Get("ETag")
	if etag == "" {
		t.Fatal("missing ETag")
	}

	ranged := serveClip(t, dir, name, http.Header{"Range": {"bytes=0-1"}})
	if ranged.Code != http.StatusPartialContent || ranged.Body.Len() != 2 {
		t.Fatalf("range status=%d bytes=%d", ranged.Code, ranged.Body.Len())
	}
	cached := serveClip(t, dir, name, http.Header{"If-None-Match": {etag}})
	if cached.Code != http.StatusNotModified {
		t.Fatalf("conditional status=%d want 304", cached.Code)
	}
}

func TestGetTTSAudioRejectsUnsafeOrInvalidFiles(t *testing.T) {
	dir := t.TempDir()
	outside := t.TempDir()
	good := clipFilename("たべる")

	if w := serveClip(t, dir, "../"+good, nil); w.Code != http.StatusForbidden {
		t.Fatalf("traversal status=%d", w.Code)
	}
	if w := serveClip(t, dir, "ABC.mp3", nil); w.Code != http.StatusForbidden {
		t.Fatalf("bad name status=%d", w.Code)
	}
	if w := serveClip(t, dir, good, nil); w.Code != http.StatusNotFound {
		t.Fatalf("missing status=%d", w.Code)
	}

	notAudio := clipFilename("のむ")
	if err := os.WriteFile(filepath.Join(dir, notAudio), make([]byte, 2048), 0o644); err != nil {
		t.Fatal(err)
	}
	if w := serveClip(t, dir, notAudio, nil); w.Code != http.StatusUnprocessableEntity {
		t.Fatalf("non-mp3 status=%d", w.Code)
	}

	escaped := clipFilename("みる")
	target := filepath.Join(outside, "secret.mp3")
	if err := os.WriteFile(target, testMP3(), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := os.Symlink(target, filepath.Join(dir, escaped)); err != nil {
		t.Fatal(err)
	}
	if w := serveClip(t, dir, escaped, nil); w.Code != http.StatusForbidden {
		t.Fatalf("symlink escape status=%d", w.Code)
	}

	huge := clipFilename("ねる")
	big := append(testMP3(), make([]byte, 1<<20)...)
	if err := os.WriteFile(filepath.Join(dir, huge), big, 0o644); err != nil {
		t.Fatal(err)
	}
	if w := serveClip(t, dir, huge, nil); w.Code != http.StatusUnprocessableEntity {
		t.Fatalf("oversize status=%d", w.Code)
	}
}

func TestAttachExampleSearchAudioOnlyForHostedKanaSentences(t *testing.T) {
	dir := t.TempDir()
	hosted := hostClip(t, dir, "たべるな。")
	reading := "たべるな。"
	other := "のむな。"
	results := []search.SearchResult{
		{ID: "1", Kind: "example", Title: "食べるな。", Reading: &reading},
		{ID: "2", Kind: "example", Title: "飲むな。", Reading: &other},
		{ID: "3", Kind: "example", Title: "寿司", Reading: nil},
		{ID: "4", Kind: "lexeme", Title: "食べるな", Reading: &reading},
	}
	attachExampleSearchAudio(ttsaudio.Resolver{Dir: dir, BaseURL: "https://kiokoto.com/api/media/tts-audio"}, results)
	if results[0].AudioURL == nil || *results[0].AudioURL != hosted {
		t.Fatalf("hosted example audioUrl=%v want %q", results[0].AudioURL, hosted)
	}
	for _, i := range []int{1, 2, 3} {
		if results[i].AudioURL != nil {
			t.Fatalf("result %d must have no audioUrl, got %q", i, *results[i].AudioURL)
		}
	}
	encoded, _ := json.Marshal(results[1])
	if strings.Contains(string(encoded), "audioUrl") {
		t.Fatalf("absent audio must be omitted from JSON: %s", encoded)
	}
}

func TestSearchClientDiscardsProjectedAudioURL(t *testing.T) {
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) {
		if _, err := io.WriteString(w, `{"hits":[{"id":"1","kind":"lexeme","title":"会う","audioUrl":"https://example.invalid/clip.mp3"}]}`); err != nil {
			t.Error(err)
		}
	}))
	t.Cleanup(server.Close)
	response, err := search.NewClient(server.URL, "").Search(context.Background(), "会う", "", 1, 0)
	if err != nil || len(response.Results) != 1 {
		t.Fatalf("search returned %+v, err=%v, want one result", response, err)
	}
	if url := response.Results[0].AudioURL; url != nil {
		t.Errorf("search projection supplied audioUrl %q, want no projected URL", *url)
	}
}

func TestTTSAudioBaseURLPrecedence(t *testing.T) {
	t.Setenv("TTS_AUDIO_BASE_URL", "")
	t.Setenv("WEB_PUBLIC_URL", "")
	if got := ttsAudioBaseURL(nil); got != "/api/media/tts-audio" {
		t.Fatalf("relative default=%q", got)
	}
	if got := ttsAudioBaseURL(&config.Config{WebPublicURL: "https://kiokoto.com/"}); got != "https://kiokoto.com/api/media/tts-audio" {
		t.Fatalf("web public=%q", got)
	}
	if got := ttsAudioBaseURL(&config.Config{WebPublicURL: "https://kiokoto.com", TTSAudioBaseURL: "https://cdn.example/a/"}); got != "https://cdn.example/a" {
		t.Fatalf("explicit=%q", got)
	}
	t.Setenv("TTS_AUDIO_DIR", "")
	t.Setenv("MEDIA_BASE_PATH", "")
	if got := ttsAudioDirectory(&config.Config{MediaBasePath: "/m"}); got != "/m/tts-audio" {
		t.Fatalf("dir=%q", got)
	}
}
