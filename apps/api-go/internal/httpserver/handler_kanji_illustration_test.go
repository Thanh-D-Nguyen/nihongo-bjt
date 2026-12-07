package httpserver

import (
	"context"
	"encoding/binary"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
)

func makeValidSyntheticWebP(width, height uint16) []byte {
	buf := make([]byte, 4096)
	copy(buf[0:4], "RIFF")
	binary.LittleEndian.PutUint32(buf[4:8], uint32(len(buf)-8))
	copy(buf[8:12], "WEBP")
	copy(buf[12:16], "VP8 ")
	binary.LittleEndian.PutUint32(buf[16:20], uint32(len(buf)-20))
	buf[23], buf[24], buf[25] = 0x9d, 0x01, 0x2a
	binary.LittleEndian.PutUint16(buf[26:28], width)
	binary.LittleEndian.PutUint16(buf[28:30], height)
	return buf
}

func TestGetKanjiIllustrationServesValidWebPAndCaches(t *testing.T) {
	dir := t.TempDir()
	webpBytes := makeValidSyntheticWebP(768, 768)
	// Prefer a real pilot sample when available on this workstation.
	if home, err := os.UserHomeDir(); err == nil {
		if sample, err := os.ReadFile(filepath.Join(home, "kanji-art-samples", "u7c73.webp")); err == nil && len(sample) > 0 {
			webpBytes = sample
		}
	}
	if err := os.WriteFile(filepath.Join(dir, "u7c73.webp"), webpBytes, 0o644); err != nil {
		t.Fatal(err)
	}

	router := NewRouter(Dependencies{
		Config: &config.Config{KanjiIllustrationDir: dir},
		Logger: testLogger(),
	})

	// GET returns 200 with security & caching headers.
	res := httptest.NewRecorder()
	router.ServeHTTP(res, httptest.NewRequest(http.MethodGet, "/api/media/kanji-illustrations/u7c73.webp", nil))
	if res.Code != http.StatusOK {
		t.Fatalf("status=%d body=%s", res.Code, res.Body.String())
	}
	if got := res.Header().Get("Content-Type"); got != "image/webp" {
		t.Fatalf("Content-Type=%q want image/webp", got)
	}
	if got := res.Header().Get("X-Content-Type-Options"); got != "nosniff" {
		t.Fatalf("X-Content-Type-Options=%q want nosniff", got)
	}
	if !strings.Contains(res.Header().Get("Content-Security-Policy"), "sandbox") {
		t.Fatalf("CSP missing sandbox: %q", res.Header().Get("Content-Security-Policy"))
	}
	if got := res.Header().Get("Cross-Origin-Resource-Policy"); got != "cross-origin" {
		t.Fatalf("CORP=%q want cross-origin", got)
	}
	if got := res.Header().Get("Cache-Control"); got != kanjiIllustrationCacheDefault {
		t.Fatalf("Cache-Control=%q want %q", got, kanjiIllustrationCacheDefault)
	}
	etag := res.Header().Get("ETag")
	if etag == "" {
		t.Fatal("expected non-empty ETag")
	}
	if len(res.Body.Bytes()) != len(webpBytes) {
		t.Fatalf("body bytes=%d want %d", len(res.Body.Bytes()), len(webpBytes))
	}

	// Conditional GET with matching ETag returns 304 Not Modified.
	condReq := httptest.NewRequest(http.MethodGet, "/api/media/kanji-illustrations/u7c73.webp", nil)
	condReq.Header.Set("If-None-Match", etag)
	condRes := httptest.NewRecorder()
	router.ServeHTTP(condRes, condReq)
	if condRes.Code != http.StatusNotModified {
		t.Fatalf("conditional GET status=%d want 304", condRes.Code)
	}

	// Versioned query param upgrades Cache-Control to immutable.
	verRes := httptest.NewRecorder()
	router.ServeHTTP(verRes, httptest.NewRequest(http.MethodGet, "/api/media/kanji-illustrations/u7c73.webp?v=abc12345", nil))
	if verRes.Code != http.StatusOK {
		t.Fatalf("versioned GET status=%d want 200", verRes.Code)
	}
	if got := verRes.Header().Get("Cache-Control"); got != kanjiIllustrationCacheImmutable {
		t.Fatalf("versioned Cache-Control=%q want %q", got, kanjiIllustrationCacheImmutable)
	}
}

func TestGetKanjiIllustrationRejectsUnsafePathsAndCorruptFiles(t *testing.T) {
	root := t.TempDir()
	dir := filepath.Join(root, "kanji-illustrations")
	if err := os.MkdirAll(dir, 0o755); err != nil {
		t.Fatal(err)
	}
	outside := filepath.Join(root, "secret.webp")
	if err := os.WriteFile(outside, makeValidSyntheticWebP(512, 512), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := os.Symlink(outside, filepath.Join(dir, "symlink.webp")); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(dir, "corrupt.webp"), []byte("<html>not a webp</html>"), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(dir, "oversized.webp"), make([]byte, (2<<20)+1), 0o644); err != nil {
		t.Fatal(err)
	}

	handler := getKanjiIllustrationHandler(&config.Config{KanjiIllustrationDir: dir}, testLogger())
	cases := []struct {
		name   string
		path   string
		status int
	}{
		{"traversal", "/api/media/kanji-illustrations/../secret.webp", http.StatusForbidden},
		{"nested slash", "/api/media/kanji-illustrations/sub/u7c73.webp", http.StatusForbidden},
		{"uppercase", "/api/media/kanji-illustrations/U7C73.webp", http.StatusForbidden},
		{"wrong extension", "/api/media/kanji-illustrations/u7c73.png", http.StatusForbidden},
		{"symlink escape", "/api/media/kanji-illustrations/symlink.webp", http.StatusForbidden},
		{"missing file", "/api/media/kanji-illustrations/u9999.webp", http.StatusNotFound},
		{"corrupt webp", "/api/media/kanji-illustrations/corrupt.webp", http.StatusUnprocessableEntity},
		{"oversized webp", "/api/media/kanji-illustrations/oversized.webp", http.StatusUnprocessableEntity},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			res := httptest.NewRecorder()
			handler.ServeHTTP(res, httptest.NewRequest(http.MethodGet, tc.path, nil))
			if res.Code != tc.status {
				t.Fatalf("status=%d want %d body=%s", res.Code, tc.status, res.Body.String())
			}
		})
	}
}

func TestContentKanjiListAndDetailReturnIllustrationURL(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()

	withArtID := newUUID(t)
	noArtID := newUUID(t)
	withArtChar := "米" + withArtID[:3]
	noArtChar := "山" + noArtID[:3]

	if _, err := db.Exec(ctx, `INSERT INTO content.kanji (id, character, meaning_vi, onyomi, kunyomi, level, image_path, status, created_at, updated_at)
		VALUES ($1, $2, 'MỄ', 'ベイ', 'こめ', 5, 'kanji-illustrations/u7c73.webp', 'active', NOW(), NOW())`,
		withArtID, withArtChar); err != nil {
		t.Fatalf("insert kanji with art: %v", err)
	}
	t.Cleanup(func() { _, _ = db.Exec(context.Background(), `DELETE FROM content.kanji WHERE id=$1`, withArtID) })

	if _, err := db.Exec(ctx, `INSERT INTO content.kanji (id, character, meaning_vi, onyomi, kunyomi, level, status, created_at, updated_at)
		VALUES ($1, $2, 'SƠN', 'サン', 'やま', 5, 'active', NOW(), NOW())`,
		noArtID, noArtChar); err != nil {
		t.Fatalf("insert kanji without art: %v", err)
	}
	t.Cleanup(func() { _, _ = db.Exec(context.Background(), `DELETE FROM content.kanji WHERE id=$1`, noArtID) })

	cfg := &config.Config{WebPublicURL: "https://kiokoto.com"}

	// List endpoint returns illustrationUrl for illustrated kanji.
	listW := httptest.NewRecorder()
	listContentKanjiHandlerWithConfig(db, cfg, testLogger())(listW, httptest.NewRequest(http.MethodGet, "/api/content/kanji?q="+withArtChar, nil))
	if listW.Code != http.StatusOK {
		t.Fatalf("list status=%d body=%s", listW.Code, listW.Body.String())
	}
	var listItems []map[string]any
	if err := json.Unmarshal(listW.Body.Bytes(), &listItems); err != nil {
		t.Fatalf("decode list: %v", err)
	}
	if len(listItems) != 1 {
		t.Fatalf("expected 1 list item, got %d (%v)", len(listItems), listItems)
	}
	wantURL := "https://kiokoto.com/api/media/kanji-illustrations/u7c73.webp"
	if got, _ := listItems[0]["illustrationUrl"].(string); got != wantURL {
		t.Fatalf("list illustrationUrl=%q want %q", got, wantURL)
	}

	// List endpoint omits illustrationUrl when image_path is NULL.
	listNoArtW := httptest.NewRecorder()
	listContentKanjiHandlerWithConfig(db, cfg, testLogger())(listNoArtW, httptest.NewRequest(http.MethodGet, "/api/content/kanji?q="+noArtChar, nil))
	if listNoArtW.Code != http.StatusOK {
		t.Fatalf("list no-art status=%d body=%s", listNoArtW.Code, listNoArtW.Body.String())
	}
	var noArtItems []map[string]any
	if err := json.Unmarshal(listNoArtW.Body.Bytes(), &noArtItems); err != nil {
		t.Fatalf("decode no-art list: %v", err)
	}
	if len(noArtItems) != 1 {
		t.Fatalf("expected 1 no-art list item, got %d", len(noArtItems))
	}
	if _, exists := noArtItems[0]["illustrationUrl"]; exists {
		t.Fatalf("unillustrated kanji list item must omit illustrationUrl, got %v", noArtItems[0]["illustrationUrl"])
	}

	// Detail endpoint returns both imagePath and illustrationUrl when present.
	detailW := httptest.NewRecorder()
	getContentKanjiDetailHandlerWithConfig(db, cfg, testLogger())(detailW, httptest.NewRequest(http.MethodGet, "/api/content/kanji/"+withArtID, nil))
	if detailW.Code != http.StatusOK {
		t.Fatalf("detail status=%d body=%s", detailW.Code, detailW.Body.String())
	}
	var detail map[string]any
	if err := json.Unmarshal(detailW.Body.Bytes(), &detail); err != nil {
		t.Fatalf("decode detail: %v", err)
	}
	if got, _ := detail["imagePath"].(string); got != "kanji-illustrations/u7c73.webp" {
		t.Fatalf("detail imagePath=%q want kanji-illustrations/u7c73.webp", got)
	}
	if got, _ := detail["illustrationUrl"].(string); got != wantURL {
		t.Fatalf("detail illustrationUrl=%q want %q", got, wantURL)
	}

	// Detail endpoint omits illustrationUrl when absent.
	detailNoArtW := httptest.NewRecorder()
	getContentKanjiDetailHandlerWithConfig(db, cfg, testLogger())(detailNoArtW, httptest.NewRequest(http.MethodGet, "/api/content/kanji/"+noArtID, nil))
	if detailNoArtW.Code != http.StatusOK {
		t.Fatalf("detail no-art status=%d body=%s", detailNoArtW.Code, detailNoArtW.Body.String())
	}
	var detailNoArt map[string]any
	if err := json.Unmarshal(detailNoArtW.Body.Bytes(), &detailNoArt); err != nil {
		t.Fatalf("decode detail no-art: %v", err)
	}
	if _, exists := detailNoArt["illustrationUrl"]; exists {
		t.Fatalf("detail without art must omit illustrationUrl, got %v", detailNoArt["illustrationUrl"])
	}
}

func TestKanjiGroupsPrioritizesOriginalArtOverFluentEmoji(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()

	groupID := newUUID(t)
	slug := "test-priority-" + groupID[:8]
	if _, err := db.Exec(ctx, `INSERT INTO content.kanji_theme_group (id, slug, title_vi, title_ja, day_index, sort_order, status, created_at, updated_at)
		VALUES ($1, $2, 'Nhóm ưu tiên ảnh gốc', 'テスト', 96, 96, 'active', NOW(), NOW())`, groupID, slug); err != nil {
		t.Fatalf("insert group: %v", err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM content.kanji_theme_group WHERE id=$1`, groupID)
	})

	kOriginalID := newUUID(t)
	kEmojiID := newUUID(t)
	kNoneID := newUUID(t)
	for _, row := range []struct {
		id, ch    string
		imagePath *string
	}{
		{kOriginalID, "原" + groupID[:2], strPtr("kanji-illustrations/u7c73.webp")},
		{kEmojiID, "絵" + groupID[2:4], nil},
		{kNoneID, "空" + groupID[4:6], nil},
	} {
		if _, err := db.Exec(ctx, `INSERT INTO content.kanji (id, character, meaning_vi, level, image_path, status, created_at, updated_at)
			VALUES ($1, $2, 'TEST', 5, $3, 'active', NOW(), NOW())`, row.id, row.ch, row.imagePath); err != nil {
			t.Fatalf("insert kanji %s: %v", row.ch, err)
		}
		id := row.id
		t.Cleanup(func() { _, _ = db.Exec(context.Background(), `DELETE FROM content.kanji WHERE id=$1`, id) })
	}

	for _, m := range []struct {
		kanjiID string
		pos     int
		assetID *string
	}{
		// Has BOTH temporary Fluent Emoji AND original image_path -> original MUST win.
		{kOriginalID, 1, strPtr("fluent-emoji-3d/cooked-rice")},
		// Only has temporary Fluent Emoji -> Fluent Emoji fallback.
		{kEmojiID, 2, strPtr("fluent-emoji-3d/droplet")},
		// Neither -> placeholder contract (omit illustrationUrl).
		{kNoneID, 3, nil},
	} {
		if _, err := db.Exec(ctx, `INSERT INTO content.kanji_group_member (group_id, kanji_id, position, card_reading, gloss_vi, illustration_asset_id, created_at, updated_at)
			VALUES ($1, $2, $3, 'てすと', 'kiểm thử', $4, NOW(), NOW())`, groupID, m.kanjiID, m.pos, m.assetID); err != nil {
			t.Fatalf("insert member pos %d: %v", m.pos, err)
		}
	}

	cfg := &config.Config{WebPublicURL: "https://kiokoto.com"}
	w := httptest.NewRecorder()
	listKanjiGroupsHandlerWithConfig(db, cfg, testLogger())(w, httptest.NewRequest(http.MethodGet, "/api/content/kanji/groups", nil))
	if w.Code != http.StatusOK {
		t.Fatalf("groups status=%d body=%s", w.Code, w.Body.String())
	}

	var groups []struct {
		Slug    string                   `json:"slug"`
		Members []map[string]interface{} `json:"members"`
	}
	if err := json.Unmarshal(w.Body.Bytes(), &groups); err != nil {
		t.Fatalf("decode groups: %v", err)
	}
	var members []map[string]interface{}
	for _, g := range groups {
		if g.Slug == slug {
			members = g.Members
			break
		}
	}
	if len(members) != 3 {
		t.Fatalf("members=%d want 3", len(members))
	}

	// Card 1: original watercolor overrides temporary Fluent Emoji 3D.
	wantOriginal := "https://kiokoto.com/api/media/kanji-illustrations/u7c73.webp"
	if got, _ := members[0]["illustrationUrl"].(string); got != wantOriginal {
		t.Fatalf("card 1 must prioritize original art:\n got %q\nwant %q", got, wantOriginal)
	}
	// Card 2: falls back to Fluent Emoji 3D when original art is absent.
	wantEmoji := "https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Droplet/3D/droplet_3d.png"
	if got, _ := members[1]["illustrationUrl"].(string); got != wantEmoji {
		t.Fatalf("card 2 should fall back to Fluent Emoji:\n got %q\nwant %q", got, wantEmoji)
	}
	// Card 3: omits illustrationUrl.
	if _, exists := members[2]["illustrationUrl"]; exists {
		t.Fatalf("card 3 must omit illustrationUrl, got %v", members[2]["illustrationUrl"])
	}
}
