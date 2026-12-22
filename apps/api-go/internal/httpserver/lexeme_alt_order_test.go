package httpserver

import (
	"context"
	"encoding/hex"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/vocabart"
)

// Review J5 R1 P2: the picture stays keyed by the stored reading, but its alt
// text must describe the reading order the response actually shows.
func TestLexemeImageAltFollowsDisplayedReadingOrder(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	id := newUUID(t)
	headword := "お母さん" + id[:6]
	stored := "おかーさん おかあさん"
	if _, err := db.Exec(ctx, `INSERT INTO content.lexeme
		(id,headword,reading,short_meaning_vi,pronunciation,status,created_at,updated_at)
		VALUES ($1,$2,$3,'mẹ','[{"kana":"おかあさん"}]'::jsonb,'active',NOW(),NOW())`, id, headword, stored); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _, _ = db.Exec(ctx, `DELETE FROM content.lexeme WHERE id=$1`, id) })

	cfg := &config.Config{MediaBasePath: t.TempDir(), WebPublicURL: "https://kiokoto.com"}
	dir := filepath.Join(cfg.MediaBasePath, vocabart.DirName)
	if err := os.MkdirAll(dir, 0o700); err != nil {
		t.Fatal(err)
	}
	webp, err := hex.DecodeString("524946463c000000574542505650382030000000d001009d012a0200020002003425a00274ba01f80003b000fef0e8f7ff20b96175c8d7ff203fe32a7c654ff8f2000000")
	if err != nil {
		t.Fatal(err)
	}
	name := vocabart.Filename(headword, &stored)
	if err := os.WriteFile(filepath.Join(dir, name), webp, 0o600); err != nil {
		t.Fatal(err)
	}

	limiter := levelTestRateLimiter(t)
	router := NewRouter(withLevelReadLimiter(Dependencies{Config: cfg, Logger: testLogger(), DBPool: db, RateLimiter: limiter}, limiter))
	type card struct {
		ID       string  `json:"id"`
		Reading  string  `json:"reading"`
		ImageURL *string `json:"imageUrl"`
		ImageAlt *string `json:"imageAlt"`
	}
	get := func(path string, out any) {
		t.Helper()
		w := httptest.NewRecorder()
		router.ServeHTTP(w, httptest.NewRequest(http.MethodGet, path, nil))
		if w.Code != http.StatusOK || json.Unmarshal(w.Body.Bytes(), out) != nil {
			t.Fatalf("GET %s = %d %s", path, w.Code, w.Body.String())
		}
	}
	var list []card
	get("/api/content/lexemes?limit=5&q="+url.QueryEscape(headword), &list)
	var detail card
	get("/api/content/lexemes/"+id, &detail)
	seen := 0
	for _, got := range append(list, detail) {
		if got.ID != id {
			continue
		}
		seen++
		wantAlt := "Ảnh minh họa cho từ " + headword + " (おかあさん おかーさん) — mẹ"
		if got.Reading != "おかあさん おかーさん" || got.ImageURL == nil || !strings.HasSuffix(*got.ImageURL, "/"+name) ||
			got.ImageAlt == nil || *got.ImageAlt != wantAlt {
			t.Errorf("lexeme card = reading %q url %v alt %v, want displayed order in alt %q and stored-reading file %s", got.Reading, got.ImageURL, got.ImageAlt, wantAlt, name)
		}
	}
	if seen != 2 {
		t.Fatalf("fixture lexeme seen %d times in list %+v / detail %+v, want 2", seen, list, detail)
	}
}
