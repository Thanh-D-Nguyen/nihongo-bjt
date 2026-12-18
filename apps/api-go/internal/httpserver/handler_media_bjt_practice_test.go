package httpserver

import (
	"context"
	"fmt"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/go-chi/chi/v5"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/media"
)

func TestBJT830PracticeMediaServing(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	bucket, err := media.OpenBucket(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { media.CloseBucket(bucket) })
	router := chi.NewRouter()
	router.Get("/api/media/{id}/stream", streamMediaHandler(media.NewStore(db), bucket, testLogger()))
	router.Get("/api/media/{id}", getMediaMetadataHandler(media.NewStore(db), testLogger()))

	for _, tc := range []struct {
		name, mimeType, rights, license, provenance string
		owned, allowed                              bool
	}{
		{"video", "video/mp4", "cleared", "CC-BY-3.0", `{"source":"editorial fixture","audience":"bjt_free_practice"}`, false, true},
		{"captions", "text/vtt", "cleared", "CC-BY-3.0", `{"source":"editorial fixture","audience":"bjt_free_practice"}`, false, true},
		{"pending", "video/mp4", "pending_review", "CC-BY-3.0", `{"source":"editorial fixture","audience":"bjt_free_practice"}`, false, false},
		{"blocked", "video/mp4", "blocked", "CC-BY-3.0", `{"source":"editorial fixture","audience":"bjt_free_practice"}`, false, false},
		{"missing license", "video/mp4", "cleared", "", `{"source":"editorial fixture","audience":"bjt_free_practice"}`, false, false},
		{"missing provenance", "video/mp4", "cleared", "CC-BY-3.0", `{}`, false, false},
		{"paid audience", "video/mp4", "cleared", "CC-BY-3.0", `{"source":"editorial fixture","audience":"bjt_official"}`, false, false},
		{"missing audience", "video/mp4", "cleared", "CC-BY-3.0", `{"source":"editorial fixture"}`, false, false},
		{"wrong format", "text/html", "cleared", "CC-BY-3.0", `{"source":"editorial fixture","audience":"bjt_free_practice"}`, false, false},
		{"owned", "video/mp4", "cleared", "CC-BY-3.0", `{"source":"editorial fixture","audience":"bjt_free_practice"}`, true, false},
	} {
		t.Run(tc.name, func(t *testing.T) {
			id := newUUID(t)
			key := "bjt-practice/" + id
			content := []byte("WEBVTT\n\n")
			if tc.mimeType == "video/mp4" {
				content = []byte("\x00\x00\x00\x18ftypmp42")
			}
			var owner *string
			if tc.owned {
				user := newUUID(t)
				owner = &user
			}
			_, err := db.Exec(ctx, `INSERT INTO media.asset(id,object_key,mime_type,byte_size,status,owner_user_id,rights_status,license,provenance,updated_at)
				VALUES ($1,$2,$3,$4,'active',$5,$6,$7,$8,now())`, id, key, tc.mimeType, len(content), owner, tc.rights, tc.license, tc.provenance)
			if err != nil {
				t.Fatal(err)
			}
			t.Cleanup(func() { _, _ = db.Exec(ctx, `DELETE FROM media.asset WHERE id=$1`, id) })
			if tc.allowed {
				if err := bucket.WriteAll(ctx, key, content, nil); err != nil {
					t.Fatal(err)
				}
			}
			path := "/api/media/" + id
			for _, suffix := range []string{"", "/stream"} {
				req := httptest.NewRequest(http.MethodGet, path+suffix, nil)
				want := http.StatusOK
				if !tc.allowed {
					want = http.StatusNotFound
				} else if suffix == "/stream" && tc.mimeType == "video/mp4" {
					req.Header.Set("Range", "bytes=0-3")
					want = http.StatusPartialContent
				}
				w := httptest.NewRecorder()
				router.ServeHTTP(w, req)
				if w.Code != want {
					t.Errorf("BJT practice media eligibility: path %q status %d, want %d", suffix, w.Code, want)
				}
				if got := w.Header().Get("Cache-Control"); got != "no-store" {
					t.Errorf("BJT practice media should never be cached: got %q", got)
				}
				if want == http.StatusNotFound || suffix == "" {
					continue
				}
				if got := w.Header().Get("Content-Disposition"); got != "inline" {
					t.Errorf("BJT practice playback must be inline: got %q", got)
				}
				if got := w.Header().Get("X-Content-Type-Options"); got != "nosniff" {
					t.Errorf("BJT practice media must not sniff content types: got %q", got)
				}
				if got := w.Header().Get("Content-Type"); got != tc.mimeType {
					t.Errorf("BJT practice media MIME: got %q want %q", got, tc.mimeType)
				}
				expected := content
				if want == http.StatusPartialContent {
					expected = content[:4]
					wantRange := fmt.Sprintf("bytes 0-3/%d", len(content))
					if got := w.Header().Get("Content-Range"); got != wantRange {
						t.Errorf("BJT practice video range: got %q want %q", got, wantRange)
					}
				}
				if w.Body.String() != string(expected) {
					t.Errorf("BJT practice media bytes: got %q want %q", w.Body.String(), expected)
				}
			}
			if tc.allowed {
				if _, err := db.Exec(ctx, `UPDATE media.asset SET rights_status='blocked' WHERE id=$1`, id); err != nil {
					t.Fatal(err)
				}
				for _, suffix := range []string{"", "/stream"} {
					w := httptest.NewRecorder()
					router.ServeHTTP(w, httptest.NewRequest(http.MethodGet, path+suffix, nil))
					if w.Code != http.StatusNotFound || w.Header().Get("Cache-Control") != "no-store" {
						t.Errorf("revoked asset still visible/cacheable on %q: status %d cache %q", suffix, w.Code, w.Header().Get("Cache-Control"))
					}
				}
			}
		})
	}
}
