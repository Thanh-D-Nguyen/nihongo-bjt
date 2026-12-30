package search

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

func TestReindexReplacesProjectionAndRemovesStaleDocuments(t *testing.T) {
	var methods, paths, bodies []string
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		methods = append(methods, r.Method)
		paths = append(paths, r.URL.RequestURI())
		if r.Header.Get("Authorization") != "Bearer master" {
			t.Errorf("authorization=%q", r.Header.Get("Authorization"))
		}
		switch r.Method + " " + r.URL.Path {
		case "GET /indexes/content_search/documents":
			if r.URL.Query().Get("fields") != "id,kind" || r.URL.Query().Get("limit") != "1000" {
				t.Errorf("document list query=%v", r.URL.Query())
			}
			_, _ = w.Write([]byte(`{"results":[{"id":"old","kind":"lexeme"},{"id":"keep","kind":"kanji"}],"total":2}`))
		case "POST /indexes/content_search/documents":
			var docs []Document
			if err := json.NewDecoder(r.Body).Decode(&docs); err != nil {
				t.Errorf("decode documents: %v", err)
			}
			if r.URL.Query().Get("primaryKey") != "id" || len(docs) != 1 || docs[0].ID != "new" {
				t.Errorf("primaryKey=%q docs=%+v", r.URL.Query().Get("primaryKey"), docs)
			}
			bodies = append(bodies, r.URL.Path)
			w.WriteHeader(http.StatusAccepted)
			_, _ = w.Write([]byte(`{"taskUid":11,"status":"enqueued"}`))
		case "POST /indexes/content_search/documents/delete-batch":
			var ids []string
			if err := json.NewDecoder(r.Body).Decode(&ids); err != nil {
				t.Errorf("decode stale ids: %v", err)
			}
			if len(ids) != 2 || ids[0] != "keep" || ids[1] != "old" {
				t.Errorf("deleted ids=%v", ids)
			}
			w.WriteHeader(http.StatusAccepted)
			_, _ = w.Write([]byte(`{"taskUid":12,"status":"enqueued"}`))
		default:
			t.Errorf("unexpected Meilisearch request: %s %s", r.Method, r.URL.RequestURI())
			http.NotFound(w, r)
		}
	}))
	defer server.Close()

	got, err := NewClient(server.URL, "master").ReindexDocuments(context.Background(), []Document{{ID: "new", Kind: "lexeme", Title: "会議"}}, "")
	if err != nil {
		t.Fatalf("Reindex() error = %v", err)
	}
	if got.DocumentCount != 1 || len(got.TaskUIDs) != 2 || got.TaskUIDs[0] != 11 || got.TaskUIDs[1] != 12 {
		t.Fatalf("Reindex() = %+v", got)
	}
	if len(methods) != 3 || methods[0] != http.MethodGet || methods[1] != http.MethodPost || methods[2] != http.MethodPost {
		t.Fatalf("Meilisearch sequence = %v %v", methods, paths)
	}
}

func TestReindexPartialOnlyReplacesRequestedKind(t *testing.T) {
	var deleted []string
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch r.Method + " " + r.URL.Path {
		case "GET /indexes/content_search/documents":
			_, _ = w.Write([]byte(`{"results":[{"id":"old-lex","kind":"lexeme"},{"id":"keep-kanji","kind":"kanji"}],"total":2}`))
		case "POST /indexes/content_search/documents":
			var docs []Document
			if err := json.NewDecoder(r.Body).Decode(&docs); err != nil {
				t.Errorf("decode docs: %v", err)
			}
			if len(docs) != 1 || docs[0].Kind != "lexeme" {
				t.Errorf("docs=%+v", docs)
			}
			w.WriteHeader(http.StatusAccepted)
			_, _ = w.Write([]byte(`{"taskUid":21}`))
		case "POST /indexes/content_search/documents/delete-batch":
			if err := json.NewDecoder(r.Body).Decode(&deleted); err != nil {
				t.Errorf("decode deleted IDs: %v", err)
			}
			w.WriteHeader(http.StatusAccepted)
			_, _ = w.Write([]byte(`{"taskUid":22}`))
		default:
			t.Errorf("unexpected request: %s %s", r.Method, r.URL.Path)
			http.NotFound(w, r)
		}
	}))
	defer server.Close()
	got, err := NewClient(server.URL, "").ReindexDocuments(context.Background(), []Document{{ID: "new-lex", Kind: "lexeme", Title: "会議"}}, "lexeme")
	if err != nil {
		t.Fatalf("Reindex partial: %v", err)
	}
	if len(deleted) != 1 || deleted[0] != "old-lex" || got.DocumentCount != 1 {
		t.Fatalf("deleted=%v result=%+v", deleted, got)
	}
}

func TestReindexPropagatesMeilisearchTaskErrors(t *testing.T) {
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method == http.MethodGet {
			_, _ = w.Write([]byte(`{"results":[],"total":0}`))
			return
		}
		http.Error(w, `{"message":"denied"}`, http.StatusForbidden)
	}))
	defer server.Close()
	if _, err := NewClient(server.URL, "").ReindexDocuments(context.Background(), []Document{{ID: "x", Kind: "lexeme"}}, ""); err == nil {
		t.Fatal("Reindex() swallowed a Meilisearch error")
	}
}

func TestReindexBatchesLargeProjectionAndReportsEmptyNoop(t *testing.T) {
	posts := 0
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method == http.MethodGet {
			_, _ = w.Write([]byte(`{"results":[],"total":0}`))
			return
		}
		posts++
		var documents []Document
		if err := json.NewDecoder(r.Body).Decode(&documents); err != nil {
			t.Errorf("decode documents: %v", err)
		}
		if len(documents) == 0 || len(documents) > 1000 {
			t.Errorf("batch size=%d", len(documents))
		}
		w.WriteHeader(http.StatusAccepted)
		_, _ = w.Write([]byte(`{"taskUid":31}`))
	}))
	defer server.Close()
	client := NewClient(server.URL, "")
	documents := make([]Document, 1001)
	for i := range documents {
		documents[i] = Document{ID: fmt.Sprintf("id-%d", i), Kind: "lexeme", Title: "fixture"}
	}
	got, err := client.ReindexDocuments(context.Background(), documents, "")
	if err != nil || posts != 2 || got.Status != "rebuild_enqueued" || got.DocumentCount != len(documents) || len(got.TaskUIDs) != 2 {
		t.Fatalf("large ReindexDocuments() = %+v, posts=%d, err=%v", got, posts, err)
	}
	noop, err := client.ReindexDocuments(context.Background(), nil, "")
	if err != nil || noop.Status != "no_changes" || len(noop.TaskUIDs) != 0 || posts != 2 {
		t.Fatalf("empty ReindexDocuments() = %+v, posts=%d, err=%v", noop, posts, err)
	}
}

func TestReindexCreatesMissingIndexAndClearsStaleDocsForEmptyProjection(t *testing.T) {
	t.Run("first index creation", func(t *testing.T) {
		var methods []string
		server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			methods = append(methods, r.Method+" "+r.URL.RequestURI())
			if r.Method == http.MethodGet && r.URL.Path == "/indexes/content_search/documents" {
				w.WriteHeader(http.StatusNotFound)
				_, _ = w.Write([]byte(`{"code":"index_not_found"}`))
				return
			}
			if r.Method == http.MethodPost && r.URL.Path == "/indexes" {
				var index struct {
					UID        string `json:"uid"`
					PrimaryKey string `json:"primaryKey"`
				}
				if err := json.NewDecoder(r.Body).Decode(&index); err != nil || index.UID != IndexContent || index.PrimaryKey != "id" {
					t.Errorf("index create payload=%+v err=%v", index, err)
				}
				w.WriteHeader(http.StatusAccepted)
				_, _ = w.Write([]byte(`{"taskUid":40}`))
				return
			}
			if r.Method == http.MethodGet && r.URL.Path == "/tasks/40" {
				_, _ = w.Write([]byte(`{"uid":40,"status":"succeeded"}`))
				return
			}
			if r.Method == http.MethodPatch && r.URL.Path == "/indexes/content_search/settings" {
				var settings struct {
					Searchable []string `json:"searchableAttributes"`
					Filterable []string `json:"filterableAttributes"`
				}
				if err := json.NewDecoder(r.Body).Decode(&settings); err != nil || len(settings.Searchable) != 3 || settings.Searchable[0] != "title" || len(settings.Filterable) != 1 || settings.Filterable[0] != "kind" {
					t.Errorf("invalid searchable/filterable attributes: %+v error=%v", settings, err)
				}
				w.WriteHeader(http.StatusAccepted)
				_, _ = w.Write([]byte(`{"taskUid":42}`))
				return
			}
			if r.Method == http.MethodGet && r.URL.Path == "/tasks/42" {
				_, _ = w.Write([]byte(`{"status":"succeeded"}`))
				return
			}
			if r.Method != http.MethodPost || r.URL.Path != "/indexes/content_search/documents" || r.URL.Query().Get("primaryKey") != "id" {
				t.Errorf("request=%s %s", r.Method, r.URL.RequestURI())
			}
			w.WriteHeader(http.StatusAccepted)
			_, _ = w.Write([]byte(`{"taskUid":41}`))
		}))
		defer server.Close()
		got, err := NewClient(server.URL, "").ReindexDocuments(context.Background(), []Document{{ID: "new", Kind: "lexeme"}}, "")
		if err != nil || got.Status != "rebuild_enqueued" || len(got.TaskUIDs) != 3 || got.TaskUIDs[0] != 40 || got.TaskUIDs[1] != 42 || got.TaskUIDs[2] != 41 {
			t.Fatalf("first ReindexDocuments() = %+v, err=%v", got, err)
		}
		if len(methods) != 6 || methods[0] != "GET /indexes/content_search/documents?fields=id,kind&limit=1000&offset=0" || methods[1] != "POST /indexes" || methods[2] != "GET /tasks/40" || methods[3] != "PATCH /indexes/content_search/settings" || methods[4] != "GET /tasks/42" || methods[5] != "POST /indexes/content_search/documents?primaryKey=id" {
			t.Fatalf("first-index request sequence=%v", methods)
		}
	})

	t.Run("empty projection deletes prior documents", func(t *testing.T) {
		deleted := false
		server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			switch r.Method + " " + r.URL.Path {
			case "GET /indexes/content_search/documents":
				_, _ = w.Write([]byte(`{"results":[{"id":"stale","kind":"lexeme"}],"total":1}`))
			case "POST /indexes/content_search/documents/delete-batch":
				var ids []string
				if err := json.NewDecoder(r.Body).Decode(&ids); err != nil {
					t.Errorf("decode deleted IDs: %v", err)
				}
				if len(ids) != 1 || ids[0] != "stale" {
					t.Errorf("deleted IDs=%v", ids)
				}
				deleted = true
				w.WriteHeader(http.StatusAccepted)
				_, _ = w.Write([]byte(`{"taskUid":42}`))
			default:
				t.Errorf("unexpected empty-projection request: %s %s", r.Method, r.URL.RequestURI())
				http.NotFound(w, r)
			}
		}))
		defer server.Close()
		got, err := NewClient(server.URL, "").ReindexDocuments(context.Background(), nil, "")
		if err != nil || !deleted || got.Status != "rebuild_enqueued" || got.DocumentCount != 0 || len(got.TaskUIDs) != 1 || got.TaskUIDs[0] != 42 {
			t.Fatalf("empty ReindexDocuments() = %+v, deleted=%t, err=%v", got, deleted, err)
		}
	})
}

func TestSearchReadsCanonicalContentSearchIndex(t *testing.T) {
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path != "/indexes/content_search/search" {
			t.Errorf("path=%q, want canonical content_search index", r.URL.Path)
		}
		var body struct {
			Q                string   `json:"q"`
			Limit            int      `json:"limit"`
			Offset           int      `json:"offset"`
			Filter           []string `json:"filter"`
			MatchingStrategy string   `json:"matchingStrategy"`
		}
		if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
			t.Errorf("decode request body: %v", err)
		}
		if body.Q != "会議" || body.Limit != 100 || body.Offset != 0 || body.MatchingStrategy != "last" || len(body.Filter) != 1 || body.Filter[0] != `kind = "lexeme"` {
			t.Errorf("unexpected Meilisearch query: %+v", body)
		}
		w.Header().Set("Content-Type", "application/json")
		_, _ = w.Write([]byte(`{"estimatedTotalHits":1,"hits":[{"id":"lex-1","kind":"lexeme","title":"会議","description":"cuộc họp","reading":"かいぎ"}]}`))
	}))
	defer server.Close()

	resp, err := NewClient(server.URL, "").Search(context.Background(), "会議", "lexeme", 10, 0)
	if err != nil {
		t.Fatalf("Search() error = %v", err)
	}
	if resp.Total != 1 || len(resp.Results) != 1 || resp.Results[0].ID != "lex-1" || resp.Results[0].Title != "会議" {
		t.Fatalf("Search() response = %+v", resp)
	}
}

func TestSearchUsesOneStableMatchingStrategy(t *testing.T) {
	var strategies []string
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		var body struct {
			MatchingStrategy string `json:"matchingStrategy"`
		}
		if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
			t.Errorf("decode request body: %v", err)
		}
		strategies = append(strategies, body.MatchingStrategy)
		_, _ = w.Write([]byte(`{"estimatedTotalHits":1,"hits":[{"id":"lex-1","kind":"lexeme","title":"会議室"}]}`))
	}))
	defer server.Close()

	resp, err := NewClient(server.URL, "").Search(context.Background(), "会議", "", 10, 0)
	if err != nil || len(resp.Results) != 1 || resp.Results[0].Title != "会議室" {
		t.Fatalf("Search() = %+v, error = %v", resp, err)
	}
	if len(strategies) != 1 || strategies[0] != "last" {
		t.Fatalf("matching strategies = %v, want one stable last strategy", strategies)
	}
}

func TestEnqueueTaskAcceptsZeroAndRejectsMissingUID(t *testing.T) {
	for _, tc := range []struct {
		name, body string
		wantErr    bool
	}{
		{"first task", `{"taskUid":0}`, false},
		{"later task", `{"taskUid":7}`, false},
		{"missing task", `{}`, true},
		{"null task", `{"taskUid":null}`, true},
		{"negative task", `{"taskUid":-1}`, true},
	} {
		t.Run(tc.name, func(t *testing.T) {
			server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				w.WriteHeader(http.StatusAccepted)
				_, _ = w.Write([]byte(tc.body))
			}))
			defer server.Close()
			uid, err := NewClient(server.URL, "").enqueueTask(context.Background(), http.MethodPost, "/indexes", []byte(`{}`))
			if (err != nil) != tc.wantErr {
				t.Fatalf("enqueue task %s: uid=%d error=%v, wantErr=%t", tc.body, uid, err, tc.wantErr)
			}
		})
	}
}

type queryTransport func(*http.Request) (*http.Response, error)

func (f queryTransport) RoundTrip(r *http.Request) (*http.Response, error) { return f(r) }

type dictionaryHits []SearchResult

func (hits dictionaryHits) RoundTrip(r *http.Request) (*http.Response, error) {
	var page struct{ Limit, Offset int }
	if err := json.NewDecoder(r.Body).Decode(&page); err != nil {
		return nil, err
	}
	body, err := json.Marshal(map[string]any{
		"hits":               hits[min(page.Offset, len(hits)):min(page.Offset+page.Limit, len(hits))],
		"estimatedTotalHits": len(hits),
	})
	if err != nil {
		return nil, err
	}
	return &http.Response{StatusCode: http.StatusOK, Body: io.NopCloser(strings.NewReader(string(body)))}, nil
}

func TestDictionaryExactMatches(t *testing.T) {
	// 食べる from handler_tts_audio_test, 会議 from livecheck. Put loose hits first as in the audit.
	eat, eating, meeting, meaning := "たべる", "ăn", "かいぎ", "cuộc họp"
	client := NewClient("https://search.invalid", "")
	client.httpClient.Transport = dictionaryHits{
		{ID: "0", Kind: "lexeme", Title: "いただきます"},
		{ID: "1", Kind: "lexeme", Title: "会議室"},
		{ID: "2", Kind: "lexeme", Title: "食べる", Reading: &eat, Description: &eating},
		{ID: "3", Kind: "lexeme", Title: "会議", Reading: &meeting, Description: &meaning},
	}
	for _, tc := range []struct{ q, first string }{
		{"食べる", "食べる"}, {"たべる", "食べる"}, {"会議", "会議"}, {"かいぎ", "会議"}, {"cuộc họp", "会議"}, {"ăn", "食べる"},
	} {
		resp, err := client.Search(context.Background(), tc.q, "lexeme", 30, 0)
		if err != nil {
			t.Fatal(err)
		}
		if len(resp.Results) != 4 || resp.Results[0].Title != tc.first || resp.Results[1].Title != "いただきます" || resp.Results[2].Title != "会議室" {
			t.Errorf("exact match must lead for %q, preserving loose order: %+v", tc.q, resp.Results)
		}
	}
}

func TestDictionaryExactKanji(t *testing.T) {
	// Characters from the iOS DictionaryEntryMapperTests and LevelAPITests fixtures.
	client := NewClient("https://search.invalid", "")
	client.httpClient.Transport = dictionaryHits{{ID: "4", Kind: "kanji", Title: "食"}, {ID: "5", Kind: "kanji", Title: "日"}}
	page, err := client.Search(context.Background(), "日", "kanji", 1, 0)
	if err != nil || len(page.Results) != 1 || page.Results[0].Title != "日" {
		t.Fatalf("expected 日 first, got %+v, err=%v", page, err)
	}
}

func TestDictionaryExactPaging(t *testing.T) {
	client := NewClient("https://search.invalid", "")
	hits := make(dictionaryHits, 105)
	for i := range hits {
		hits[i] = SearchResult{Kind: "lexeme", Title: "会議室", ID: fmt.Sprint(i)}
	}
	hits[42].Title = "会議"
	client.httpClient.Transport = hits
	for _, size := range []int{1, 30, 100} {
		for offset := 0; offset < 120; offset += size {
			page, err := client.Search(context.Background(), "会議", "lexeme", size, offset)
			if err != nil {
				t.Fatal(err)
			}
			if page.Offset != offset || page.Limit != size || len(page.Results) != min(size, max(0, len(hits)-offset)) {
				t.Fatalf("unexpected page %+v", page)
			}
			for i, hit := range page.Results {
				want := offset + i
				if want == 0 {
					want = 42
				} else if want <= 42 {
					want--
				}
				if hit.ID != fmt.Sprint(want) {
					t.Fatalf("offset %d index %d got %s want %d", offset, i, hit.ID, want)
				}
			}
		}
	}
}

func TestDictionaryExactCancellation(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	client := NewClient("https://search.invalid", "")
	calls := 0
	client.httpClient.Transport = queryTransport(func(r *http.Request) (*http.Response, error) {
		calls++
		if calls == 2 {
			cancel()
			return nil, r.Context().Err()
		}
		return dictionaryHits{{Kind: "kanji", ID: "1", Title: "食"}}.RoundTrip(r)
	})
	if _, err := client.Search(ctx, "日", "kanji", 1, 0); !errors.Is(err, context.Canceled) {
		t.Fatalf("canceled supplement: %v", err)
	}
	// A caller cancellation must not cache an empty decision for the next caller.
	if _, err := client.Search(context.Background(), "日", "kanji", 1, 0); err != nil || calls != 4 {
		t.Fatalf("fresh caller after cancellation: calls=%d err=%v", calls, err)
	}
}

func TestDictionaryExactSupplement(t *testing.T) {
	loose := SearchResult{ID: "a", Kind: "lexeme", Title: "いただきます"}
	exact := SearchResult{ID: "b", Kind: "lexeme", Title: "食べる"}
	q := exact.Title
	reading := SearchResult{ID: "c", Kind: "lexeme", Reading: &q}
	gloss := SearchResult{ID: "d", Kind: "lexeme", Description: &q}
	for _, tc := range []struct {
		query, scope         string
		limit, offset, calls int
		raw                  dictionaryHits
		want                 string
	}{
		{q, "lexeme", 1, 0, 2, dictionaryHits{loose}, "b"},
		{q, "lexeme", 30, 0, 2, dictionaryHits{loose}, "ba"},
		{q, "lexeme", 30, 0, 1, dictionaryHits{loose, exact}, "ba"},
		{" 食べる ", "lexeme", 30, 0, 2, dictionaryHits{loose, gloss, reading}, "bcda"},
		{"\"食べる\"", "lexeme", 30, 0, 1, dictionaryHits{loose}, "a"},
		{"食\\べる", "lexeme", 30, 0, 1, dictionaryHits{loose}, "a"},
		{"timeout", "lexeme", 30, 0, 2, dictionaryHits{loose}, "a"},
		{"canceled", "lexeme", 30, 0, 2, dictionaryHits{loose}, "a"},
		{"test", "", 5, 10, 1, nil, ""},
	} {
		client := NewClient("https://search.invalid", "")
		calls := 0
		client.httpClient.Transport = queryTransport(func(r *http.Request) (*http.Response, error) {
			calls++
			var req struct {
				Q             string
				Limit, Offset int
				Filter        []string
			}
			if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
				return nil, err
			}
			wantQ, hits := strings.TrimSpace(tc.query), tc.raw
			if calls == 2 {
				wantQ = "\"" + wantQ + "\""
				if tc.query == "canceled" {
					return nil, context.Canceled
				}
				if tc.query == "timeout" {
					return nil, context.DeadlineExceeded
				}
				hits = dictionaryHits{exact, {ID: "e", Kind: "lexeme", Title: "食べる必要がある"}, {ID: "f", Kind: "lexeme", Title: "一口食べる"}, {ID: "g", Kind: "kanji", Title: q}}
				if len(tc.raw) > 1 {
					hits = append(hits, reading, gloss)
				}
			}
			if tc.scope == "" {
				if req.Limit != 5 || req.Offset != 10 || len(req.Filter) != 0 {
					t.Errorf("mixed pagination: %+v", req)
				}
			} else if req.Offset != 0 || (calls == 1 && req.Limit != 100) || (calls == 2 && req.Limit != 20) || len(req.Filter) != 1 || req.Filter[0] != "kind = \"lexeme\"" {
				t.Errorf("window: %+v", req)
			}
			if req.Q != wantQ {
				t.Errorf("q=%q want %q", req.Q, wantQ)
			}
			body, _ := json.Marshal(map[string]any{"hits": hits})
			return &http.Response{StatusCode: 200, Body: io.NopCloser(strings.NewReader(string(body)))}, nil
		})
		page, err := client.Search(context.Background(), tc.query, tc.scope, tc.limit, tc.offset)
		if err != nil {
			t.Fatal(err)
		}
		var ids string
		for _, hit := range page.Results {
			ids += hit.ID
		}
		if ids != tc.want || calls != tc.calls {
			t.Errorf("missing exact supplement or wrong calls: %q got %q/%d want %q/%d", tc.query, ids, calls, tc.want, tc.calls)
		}
	}
}

func TestDictionarySupplementBudget(t *testing.T) {
	// Inject the remaining budget after a slow base query (10s - 9.25s).
	ctx, cancel := context.WithTimeout(context.Background(), 750*time.Millisecond)
	defer cancel()
	client := NewClient("https://search.invalid", "")
	calls := 0
	client.httpClient.Transport = queryTransport(func(r *http.Request) (*http.Response, error) {
		calls++
		if calls > 1 {
			<-r.Context().Done()
			return nil, r.Context().Err()
		}
		return dictionaryHits{{Kind: "kanji", ID: "base", Title: "食"}}.RoundTrip(r)
	})
	page, err := client.Search(ctx, "日", "kanji", 1, 0)
	if err != nil || calls != 1 || len(page.Results) != 1 || page.Results[0].ID != "base" {
		t.Fatalf("late supplement displaced base: page=%+v err=%v calls=%d", page, err, calls)
	}
}

func TestDictionarySupplementPages(t *testing.T) {
	base := make(dictionaryHits, 100)
	for i := range base {
		base[i] = SearchResult{Kind: "lexeme", ID: fmt.Sprint(i), Title: "会議室"}
	}
	for _, success := range []bool{true, false} {
		t.Run(fmt.Sprintf("firstSuccess=%t", success), func(t *testing.T) {
			client := NewClient("https://search.invalid", "")
			phrases := 0
			client.httpClient.Transport = queryTransport(func(r *http.Request) (*http.Response, error) {
				body, err := r.GetBody()
				if err != nil {
					return nil, err
				}
				defer body.Close()
				var req struct{ Q string }
				if err := json.NewDecoder(body).Decode(&req); err != nil {
					return nil, err
				}
				if req.Q != "\"会議\"" {
					return base.RoundTrip(r)
				}
				phrases++
				if (phrases == 1) != success {
					<-r.Context().Done()
					return nil, r.Context().Err()
				}
				return dictionaryHits{{Kind: "lexeme", ID: "X", Title: "会議"}}.RoundTrip(r)
			})
			for n, q := range []string{" 会議 ", "会議"} {
				page, err := client.Search(context.Background(), q, "lexeme", 30, n*30)
				if err != nil || len(page.Results) != 30 {
					t.Fatalf("page %d: %+v err=%v", n, page, err)
				}
				for i, hit := range page.Results {
					pos := n*30 + i
					want := fmt.Sprint(pos)
					if success && pos == 0 {
						want = "X"
					} else if success {
						want = fmt.Sprint(pos - 1)
					}
					if hit.ID != want {
						t.Fatalf("unstable supplement at %d: got %s want %s", pos, hit.ID, want)
					}
				}
			}
			if phrases != 1 {
				t.Errorf("unstable supplement: %d phrase requests", phrases)
			}
		})
	}
}

func TestDictionaryUnreachableOffset(t *testing.T) {
	client := NewClient("https://search.invalid", "")
	calls := 0
	client.httpClient.Transport = queryTransport(func(r *http.Request) (*http.Response, error) {
		calls++
		var req struct {
			Q             string
			Limit, Offset int
		}
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			return nil, err
		}
		if req.Q != "会議" || req.Limit != 1 || req.Offset != 0 {
			t.Errorf("unreachable offset fetched %+v", req)
		}
		body := `{"estimatedTotalHits":1234,"hits":[{"kind":"lexeme","id":"a"}]}`
		return &http.Response{StatusCode: 200, Body: io.NopCloser(strings.NewReader(body))}, nil
	})
	for i, offset := range []int{1020, 1000000} {
		page, err := client.Search(context.Background(), "会議", "lexeme", 30, offset)
		if err != nil || calls != i+1 || page.Total != 1234 || page.Limit != 30 || page.Offset != offset || page.Results == nil || len(page.Results) != 0 {
			t.Fatalf("unreachable offset %d: %+v err=%v calls=%d", offset, page, err, calls)
		}
	}
}
