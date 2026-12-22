package httpserver

import (
	"context"
	"encoding/hex"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"reflect"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
)

func TestPublicGrammarImageContract(t *testing.T) {
	db := testPool(t)
	withImage, withoutImage := newUUID(t), newUUID(t)
	pattern := "grammar-image-test-" + withImage
	ctx := context.Background()
	if _, err := db.Exec(ctx, `INSERT INTO content.grammar_point
		(id,pattern,meaning_vi,jlpt_level,category,status,created_at,updated_at) VALUES
		($1,$3,'ngữ pháp','N4','fixture','active',now(),now()),
		($2,$3,'ngữ pháp','N4','fixture','active',now(),now())`, withImage, withoutImage, pattern); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		if _, err := db.Exec(ctx, `DELETE FROM content.grammar_point WHERE id IN ($1,$2)`, withImage, withoutImage); err != nil {
			t.Errorf("remove grammar fixtures: %v", err)
		}
	})
	if _, err := db.Exec(ctx, `INSERT INTO content.grammar_point_detail (grammar_point_id,position,explanation)
		VALUES ($1,1,'giải thích')`, withImage); err != nil {
		t.Fatal(err)
	}
	cfg := &config.Config{MediaBasePath: t.TempDir(), WebPublicURL: "https://kiokoto.com"}
	image, err := hex.DecodeString("524946463c000000574542505650382030000000d001009d012a0200020002003425a00274ba01f80003b000fef0e8f7ff20b96175c8d7ff203fe32a7c654ff8f2000000")
	if err != nil {
		t.Fatal(err)
	}
	for name, id := range map[string]string{"grammar-illustrations": withImage, "example-illustrations": withoutImage} {
		dir := filepath.Join(cfg.MediaBasePath, name)
		if err := os.Mkdir(dir, 0700); err != nil {
			t.Fatal(err)
		}
		if err := os.WriteFile(filepath.Join(dir, id+".webp"), image, 0600); err != nil {
			t.Fatal(err)
		}
	}
	limiter := levelTestRateLimiter(t)
	router := NewRouter(withLevelReadLimiter(Dependencies{Config: cfg, Logger: testLogger(), DBPool: db, RateLimiter: limiter}, limiter))
	get := func(path string, target any) {
		t.Helper()
		w := httptest.NewRecorder()
		router.ServeHTTP(w, httptest.NewRequest(http.MethodGet, path, nil))
		if w.Code != http.StatusOK {
			t.Fatalf("GET %s = HTTP %d: %s", path, w.Code, w.Body.String())
		}
		if err := json.Unmarshal(w.Body.Bytes(), target); err != nil {
			t.Fatalf("GET %s returned invalid JSON: %v", path, err)
		}
	}

	imageURL := cfg.WebPublicURL + "/api/media/grammar-illustrations/" + withImage + ".webp"
	exampleImageURL := cfg.WebPublicURL + "/api/media/example-illustrations/" + withoutImage + ".webp"
	for _, path := range []string{"/api/content/grammar?q=" + pattern, "/api/levels/J4/grammar?q=" + pattern, "/api/content/grammar/" + withImage, "/api/content/grammar/" + withoutImage} {
		t.Run(path, func(t *testing.T) {
			var items []map[string]any
			detail := path == "/api/content/grammar/"+withImage || path == "/api/content/grammar/"+withoutImage
			if detail {
				var item map[string]any
				get(path, &item)
				items = []map[string]any{item}
			} else {
				get(path, &items)
				if len(items) != 2 {
					t.Fatalf("GET %s = %d rows, want 2", path, len(items))
				}
			}
			for _, item := range items {
				id := item["id"]
				if id != withImage && id != withoutImage {
					t.Fatalf("GET %s returned unexpected row ID %v", path, id)
				}
				want := map[string]any{"id": id, "pattern": pattern, "meaningVi": "ngữ pháp", "jlptLevel": "N4"}
				switch {
				case detail:
					want["category"] = "fixture"
					want["details"] = []any{}
					if id == withImage {
						want["details"] = []any{map[string]any{"position": float64(1), "explanation": "giải thích"}}
					}
				case path == "/api/levels/J4/grammar?q="+pattern:
					want["details"] = []any{}
					if id == withImage {
						want["details"] = []any{map[string]any{"explanationVi": "giải thích"}}
					}
				default:
					want["category"] = "fixture"
				}
				if id == withImage {
					if got := item["imageUrl"]; got != imageURL {
						t.Errorf("imageUrl for installed grammar = %v, want %q", got, imageURL)
					}
					want["imageUrl"] = imageURL
					want["imageAlt"] = "Ảnh minh họa ngữ pháp " + pattern + " — ngữ pháp"
					want["exampleImageAlt"] = nil
				} else {
					if got := item["exampleImageUrl"]; got != exampleImageURL {
						t.Errorf("exampleImageUrl for installed example = %v, want %q", got, exampleImageURL)
					}
					want["exampleImageUrl"] = exampleImageURL
					want["imageAlt"] = nil
					want["exampleImageAlt"] = "Ảnh ví dụ ngữ pháp " + pattern
				}
				if !reflect.DeepEqual(item, want) {
					t.Errorf("GET %s row = %#v, want %#v", path, item, want)
				}
			}
		})
	}
	for _, url := range []string{imageURL, exampleImageURL} {
		for _, method := range []string{http.MethodGet, http.MethodHead} {
			w := httptest.NewRecorder()
			router.ServeHTTP(w, httptest.NewRequest(method, url, nil))
			if w.Code != http.StatusOK || w.Header().Get("Content-Type") != "image/webp" {
				t.Errorf("%s %s = HTTP %d %q, want HTTP 200 image/webp", method, url, w.Code, w.Header().Get("Content-Type"))
			}
			if (method == http.MethodGet && !reflect.DeepEqual(w.Body.Bytes(), image)) || (method == http.MethodHead && w.Body.Len() != 0) {
				t.Errorf("%s image body has %d bytes", method, w.Body.Len())
			}
		}
	}
}
