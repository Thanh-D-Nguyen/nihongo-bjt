package httpserver

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"net/url"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/search"
)

func TestLexemeReadingsLeadWithCommonReading(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	headword := "読み順テスト" + newUUID(t)[:8]
	type fixture struct {
		id, reading, pronunciation, want string
	}
	fixtures := []fixture{
		// Jumbled import order: the common reading is the first pronunciation entry.
		{newUUID(t), "つぶり つむ かぶり あたま どたま あたま", `[{"kana":"あたま"},{"kana":"かしら"}]`, "あたま つぶり つむ かぶり どたま"},
		// Already in order: unchanged.
		{newUUID(t), "わたし わたくし", `[{"kana":"わたし"}]`, "わたし わたくし"},
		// Common reading absent from the readings: unchanged.
		{newUUID(t), "すさぶ あそぶ", `[{"kana":"べつ"}]`, "すさぶ あそぶ"},
		// No usable pronunciation: unchanged.
		{newUUID(t), "いちにち ついたち", `{"kana":"ついたち"}`, "いちにち ついたち"},
	}
	for i, f := range fixtures {
		if _, err := db.Exec(ctx, `INSERT INTO content.lexeme
			(id,headword,reading,short_meaning_vi,pronunciation,status,created_at,updated_at)
			VALUES ($1,$2,$3,'nghĩa thử',$4::jsonb,'active',NOW(),NOW())`,
			f.id, headword+string(rune('a'+i)), f.reading, f.pronunciation); err != nil {
			t.Fatal(err)
		}
		id := f.id
		t.Cleanup(func() { _, _ = db.Exec(ctx, `DELETE FROM content.lexeme WHERE id=$1`, id) })
	}

	limiter := levelTestRateLimiter(t)
	router := NewRouter(withLevelReadLimiter(Dependencies{Config: &config.Config{}, Logger: testLogger(), DBPool: db, RateLimiter: limiter}, limiter))
	get := func(path string, out any) {
		t.Helper()
		w := httptest.NewRecorder()
		router.ServeHTTP(w, httptest.NewRequest(http.MethodGet, path, nil))
		if w.Code != http.StatusOK {
			t.Fatalf("GET %s = HTTP %d: %s", path, w.Code, w.Body.String())
		}
		if err := json.Unmarshal(w.Body.Bytes(), out); err != nil {
			t.Fatal(err)
		}
	}

	var list []struct {
		ID      string `json:"id"`
		Reading string `json:"reading"`
	}
	get("/api/content/lexemes?limit=10&q="+url.QueryEscape(headword), &list)
	gotList := map[string]string{}
	for _, item := range list {
		gotList[item.ID] = item.Reading
	}
	for _, f := range fixtures {
		if gotList[f.id] != f.want {
			t.Errorf("list reading = %q, want %q", gotList[f.id], f.want)
		}
		var detail struct {
			Reading string `json:"reading"`
		}
		get("/api/content/lexemes/"+f.id, &detail)
		if detail.Reading != f.want {
			t.Errorf("detail reading = %q, want %q", detail.Reading, f.want)
		}
	}

	results := make([]search.SearchResult, len(fixtures))
	for i, f := range fixtures {
		reading := f.reading
		results[i] = search.SearchResult{ID: f.id, Kind: "lexeme", Title: headword + string(rune('a'+i)), Reading: &reading}
	}
	if err := enrichSearchResultLevels(ctx, db, &results); err != nil {
		t.Fatal(err)
	}
	if len(results) != len(fixtures) {
		t.Fatalf("search results = %d, want %d", len(results), len(fixtures))
	}
	for i, f := range fixtures {
		if results[i].Reading == nil || *results[i].Reading != f.want {
			t.Errorf("search reading = %v, want %q", results[i].Reading, f.want)
		}
	}
}
