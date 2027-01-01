package httpserver

import (
	"context"
	"encoding/json"
	"fmt"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/authn"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/shiballm"
	"io"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"os"
	"reflect"
	"strings"
	"sync/atomic"
	"testing"
	"time"

	"github.com/go-chi/chi/v5"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/newsfeed"
)

func TestNewsRoutes(t *testing.T) {
	var got int
	h := newsHandler(nil, slog.Default(), func(_ context.Context, _ *pgxpool.Pool, _ time.Time, id string, n int) ([]newsfeed.Item, error) {
		got = n
		if id == "missing" {
			return nil, nil
		}
		return []newsfeed.Item{{ID: "sample"}}, nil
	})
	r := chi.NewRouter()
	r.Get("/api/news/today", h)
	r.Get("/api/news/{id}", h)
	for _, v := range []struct {
		path          string
		limit, status int
		key           string
	}{
		{"today", 10, 200, "generatedAt"}, {"today?limit=0", 1, 200, "items"}, {"today?limit=21", 20, 200, "items"}, {"sample", 1, 200, `"id":"sample"`}, {"missing", 1, 404, "news_not_found"},
	} {
		w := httptest.NewRecorder()
		r.ServeHTTP(w, httptest.NewRequest("GET", "/api/news/"+v.path, nil))
		if got != v.limit || w.Code != v.status || !strings.Contains(w.Body.String(), v.key) {
			t.Fatal(v, w.Body.String(), got)
		}
	}
}

type newsTransport func(*http.Request) (*http.Response, error)

func (f newsTransport) RoundTrip(r *http.Request) (*http.Response, error) { return f(r) }

func TestNewsSyncRoutes(t *testing.T) {
	ctx := context.Background()
	// The JMA bulletin uses a fixed URL and therefore a fixed ID. Give the
	// production router a private database, including the real news migration.
	admin := testPool(t)
	name := "news_" + strings.ReplaceAll(newUUID(t), "-", "")
	if _, err := admin.Exec(ctx, "CREATE DATABASE "+name); err != nil {
		t.Fatal(err)
	}
	defer func() {
		if _, err := admin.Exec(ctx, "DROP DATABASE "+name); err != nil {
			t.Error(err)
		}
	}()
	cfg := admin.Config()
	cfg.ConnConfig.Database = name
	db, err := pgxpool.NewWithConfig(ctx, cfg)
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	migration, err := os.ReadFile("../postgres/migrations/008_news_item.sql")
	if err != nil {
		t.Fatal(err)
	}
	if _, err := db.Exec(ctx, "CREATE SCHEMA content;"+string(migration)); err != nil {
		t.Fatal(err)
	}
	now := time.Now().UTC().Add(-time.Minute)
	stamp := now.Format(time.RFC3339)
	old := now.Add(-15 * 24 * time.Hour)
	warning := `{"reportDatetime":"` + stamp + `","headlineText":"強風に注意してください"}`
	headline := "東京都の最低賃金を引き上げ"
	active := warning
	transport := http.DefaultTransport
	defer func() { http.DefaultTransport = transport }()
	var calls atomic.Int32
	var answer atomic.Value
	provider := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		calls.Add(1)
		if err := json.NewEncoder(w).Encode(map[string]any{"choices": []any{map[string]any{"message": shiballm.Message{Role: "assistant", Content: answer.Load().(string)}}}}); err != nil {
			t.Error(err)
		}
	}))
	defer provider.Close()
	http.DefaultTransport = newsTransport(func(r *http.Request) (*http.Response, error) {
		if r.URL.Scheme == "http" && "http://"+r.URL.Host == provider.URL {
			return transport.RoundTrip(r)
		}
		var body string
		switch r.URL.Host {
		case "www.mhlw.go.jp":
			item := `<item><title>` + headline + `</title><link>/fixture-news</link><date>` + now.Add(-time.Minute).Format(time.RFC3339) + `</date></item>`
			body = "<rdf>" + item + item + "</rdf>"
		case "www3.nhk.or.jp":
			body = `<rss><channel><item><title>東京都の最低賃金を改定</title><link>/signal</link><pubDate>` + now.Format(time.RFC1123Z) + `</pubDate></item></channel></rss>`
			return &http.Response{StatusCode: 200, Body: io.NopCloser(strings.NewReader(body))}, nil
		case "www.jma.go.jp":
			body = warning
			if strings.Contains(r.URL.Path, "/forecast/") {
				body = `[{"reportDatetime":"` + old.Format(time.RFC3339) + `","timeSeries":[{"timeDefines":["` + old.Format(time.RFC3339) + `"],"areas":[{"area":{"name":"東京地方"},"weathers":["晴れ"]}]}]}]`
			}
		default:
			date := old.Format("2006年1月2日")
			body = `<table><tr><th>` + date + `</th><td><a href="/expired">消費税</a></td></tr></table>`
			if r.URL.Host == "www.moj.go.jp" {
				body = `<div class="date">` + date + `</div><div class="txt"><a href="/expired">在留</a></div>`
			}
		}
		return &http.Response{StatusCode: 200, Body: io.NopCloser(strings.NewReader(body))}, nil
	})

	limit := authn.DefaultPublicReadRateLimiterConfig()
	limit.Limit = 25
	limiter, err := authn.NewRateLimiter(limit)
	if err != nil {
		t.Fatal(err)
	}
	defer limiter.Stop()
	router := NewRouter(Dependencies{PublicReadRateLimiter: limiter, Config: &config.Config{}, DBPool: db, Logger: testLogger()})
	get := func(path string, want int) string {
		t.Helper()
		w := httptest.NewRecorder()
		router.ServeHTTP(w, httptest.NewRequest("GET", "/api/news/"+path, nil))
		if w.Code != want {
			t.Fatal(path, w.Code, w.Body.String())
		}
		return w.Body.String()
	}
	var warningID, workID string
	for i := 0; i < 2; i++ {
		var providerConfig shiballm.Config
		if i == 1 {
			if _, err := db.Exec(ctx, "DELETE FROM content.news_item WHERE id=$1", workID); err != nil {
				t.Fatal(err)
			}
			providerConfig = shiballm.Config{BaseURL: provider.URL, Model: "test"}
		}
		n, err := newsfeed.Sync(ctx, db, testLogger(), providerConfig)
		if i == 1 && calls.Load() == 0 {
			t.Fatal("Sync did not call enabled provider")
		}
		if err != nil || n != 2 {
			t.Fatal(n, err)
		}
		var feed struct{ Items []newsfeed.Item }
		if err := json.Unmarshal([]byte(get("today", 200)), &feed); err != nil || len(feed.Items) != 2 {
			t.Fatal(err, feed)
		}
		if !feed.Items[0].PublishedAt.After(feed.Items[1].PublishedAt) {
			t.Fatal("expected newest first")
		}
		for _, item := range feed.Items {
			// JMA forecasts and warnings stay template-only even with a healthy provider.
			wantMode := "template"
			if item.Category == "work" {
				if i == 0 {
					v := item.Copy
					subject, _, _ := strings.Cut(v.TitleJa, "（")
					prefix := subject + "がおしらせのテーマです。まず「"
					middle := "」のよみかたをれんしゅうしましょう。つぎに「"
					end := "」のいみをしらべましょう。"
					a, b := v.Keywords[0], v.Keywords[1]
					v.SummaryJa = prefix + a.Word + middle + b.Word + end
					v.SummaryVi = "Chủ đề của thông báo là " + strings.ToLower(v.TitleVi) + ". Hãy tập đọc hai từ " + a.Word + " và " + b.Word + "."
					v.Segments = []newsfeed.Segment{{Text: prefix}, {Text: a.Word, Reading: a.Reading}, {Text: middle}, {Text: b.Word, Reading: b.Reading}, {Text: end}}
					raw, err := json.Marshal(v)
					if err != nil {
						t.Fatal(err)
					}
					answer.Store(string(raw))
				} else {
					wantMode = "ai"
				}
			}
			if item.Synthesis != wantMode || item.QC.Count != 1 || !item.QC.Official {
				t.Fatal(item)
			}
			name, url := "厚生労働省", "https://www.mhlw.go.jp/fixture-news"
			if item.Category == "disaster" {
				name, url = "気象庁", "https://www.jma.go.jp/bosai/warning/data/warning/130000.json"
			}
			if len(item.Sources) != item.QC.Count || item.Sources[0].Name != name || item.Sources[0].URL != url || !item.Sources[0].Official || !item.Sources[0].PublishedAt.Equal(item.PublishedAt) {
				t.Fatal(item.Sources)
			}
			if item.Category == "disaster" {
				warningID = item.ID
			} else {
				workID = item.ID
			}
			var detail newsfeed.Item
			var joined, reading string
			for _, s := range item.Segments {
				joined += s.Text
				reading += s.Reading
			}
			if item.TitleJa == "" || item.TitleVi == "" || item.SummaryVi == "" || item.SummaryJa == "" || item.SummaryJa != joined || reading == "" || len(item.Keywords) != 3 {
				t.Fatal(item)
			}
			if err := json.Unmarshal([]byte(get(item.ID, 200)), &detail); err != nil || !reflect.DeepEqual(detail, item) {
				t.Fatal(item.ID)
			}
		}
	}
	if warningID == "" {
		t.Fatal("missing warning")
	}
	warning = "{}"
	if _, err := newsfeed.Sync(ctx, db, testLogger(), shiballm.Config{}); err == nil {
		t.Fatal("missing warning data accepted")
	}
	get(warningID, 200)
	warning = fmt.Sprintf(`{"reportDatetime":%q,"headlineText":""}`, now.Add(time.Second).Format(time.RFC3339))
	if _, err := newsfeed.Sync(ctx, db, testLogger(), shiballm.Config{}); err != nil {
		t.Fatal(err)
	}
	get(warningID, 404)
	clearedAt := func() string {
		t.Helper()
		var stamp string
		if err := db.QueryRow(ctx, "SELECT payload->>'retrievedAt' FROM content.news_item WHERE id=$1", warningID).Scan(&stamp); err != nil {
			t.Fatal(err)
		}
		return stamp
	}
	firstClear := clearedAt()
	if _, err := newsfeed.Sync(ctx, db, testLogger(), shiballm.Config{}); err != nil {
		t.Fatal(err)
	}
	if clearedAt() != firstClear {
		t.Fatal("duplicate clearance changed retrieval time")
	}
	warning = active
	if _, err := newsfeed.Sync(ctx, db, testLogger(), shiballm.Config{}); err != nil {
		t.Fatal(err)
	}
	get(warningID, 404)
	headline = ""
	if _, err := newsfeed.Sync(ctx, db, testLogger(), shiballm.Config{}); err == nil {
		t.Fatal("wanted fetch error")
	}
	get(workID, 200)
	if !strings.Contains(get("today", 200), workID) {
		t.Fatal("fetch failure removed item")
	}
	headline = "東京都の最低賃金の検討会"
	if _, err := newsfeed.Sync(ctx, db, testLogger(), shiballm.Config{}); err != nil {
		t.Fatal(err)
	}
	get(workID, 404)
	if strings.Contains(get("today", 200), workID) {
		t.Fatal("obsolete work item")
	}
	for _, tc := range []struct {
		h      string
		status int
	}{{"東京都の最低賃金を引き上げ", 404}, {"東京都の最低賃金を引き下げ", 200}, {"東京都の最低賃金の検討会", 200}} {
		headline = tc.h
		if _, err := newsfeed.Sync(ctx, db, testLogger(), shiballm.Config{}); err != nil {
			t.Fatal(err)
		}
		get(workID, tc.status)
		if strings.Contains(get("today", 200), workID) != (tc.status == 200) {
			t.Fatal(tc)
		}
	}
	if _, err := db.Exec(ctx, "DELETE FROM content.news_item WHERE id=$1", workID); err != nil {
		t.Fatal(err)
	}
	for _, tc := range []struct {
		h      string
		status int
	}{{"大阪府の最低賃金の検討会", 404}, {"大阪府の最低賃金を引き下げ", 200}, {"大阪府の最低賃金の検討会", 200}} {
		headline = tc.h
		if _, err := newsfeed.Sync(ctx, db, testLogger(), shiballm.Config{}); err != nil {
			t.Fatal(err)
		}
		get(workID, tc.status)
		if strings.Contains(get("today", 200), workID) != (tc.status == 200) {
			t.Fatal(tc)
		}
	}
	get("today", 429)
}
