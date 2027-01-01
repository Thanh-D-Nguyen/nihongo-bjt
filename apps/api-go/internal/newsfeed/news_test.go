package newsfeed

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"testing"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/shiballm"
	"golang.org/x/text/encoding/japanese"
)

// Reduced from public feed responses retrieved 2027-01-01 JST. NHK metadata only.
func TestNewsParsers(t *testing.T) {
	fs := feeds(time.Date(2027, 1, 1, 0, 0, 0, 0, tokyo))
	for i, s := range []string{
		`<rdf:RDF><item><title><![CDATA[労働基準関係法令違反に係る公表事案]]></title><link>https://www.mhlw.go.jp/kinkyu/151106.html</link><dc:date>2026-12-28T15:00:00+09:00</dc:date></item></rdf:RDF>`,
		`<table><tr><th scope="row">令和8年12月25日</th><td><a href="/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/zeiritsuhikisage.htm">「消費税率引下げ特設サイト」の更新</a></td></tr></table>`,
		`[{"reportDatetime":"2027-01-01T22:00:00+09:00","timeSeries":[{"areas":[{"area":{"name":"東京地方"},"weathers":["晴れ"]}]}]}]`,
		`{"reportDatetime":"2026-05-28T10:16:00+09:00","headlineText":"伊豆諸島南部では、強風や高波に注意してください。"}`,
		`<rss><channel><item><title>台風13号</title><link>http://www3.nhk.or.jp/news/html/20260808/k10015199841000.html</link><pubDate>Sat, 08 Aug 2026 21:54:30 +0900</pubDate></item></channel></rss>`,
	} {
		data := []byte(s)
		if i == 1 {
			var err error
			data, err = japanese.ShiftJIS.NewEncoder().Bytes(data)
			if err != nil {
				t.Fatal(err)
			}
		}
		v, err := fs[i].parse(data)
		if err != nil || len(v) != 1 || v[0].Official == (i == 4) || !strings.HasPrefix(v[0].URL, "https://") || classify(v[0].headline) == nil {
			t.Fatal(i, v, err)
		}
		if i == 1 && v[0].PublishedAt.Format("2006-01-02") != "2026-12-25" {
			t.Fatal(v)
		}
	}
	// ISA 2026 press archive retrieved with the feed User-Agent.
	v, err := fs[5].parse([]byte(`<div class="date">2026年10月16日</div><div class="txt"><a href="/isa/publications/press/13_00071.html">本邦における不法残留者数について（令和８年７月１日現在）</a></div>`))
	if err != nil || len(v) != 1 || v[0].PublishedAt.Month() != 10 {
		t.Fatal(v, err)
	}
}
func TestNewsQC(t *testing.T) {
	signal := Source{Name: nhk, URL: "https://www3.nhk.or.jp/"}
	if _, ok := quality([]Source{signal, signal}); ok {
		t.Fatal("NHK alone accepted")
	}
	gov := entry{Source{Name: tax, Official: true, URL: "https://www.nta.go.jp/"}, "消費税"}
	refs := sources(gov, *classify(gov.headline), []entry{{signal, "消費税"}})
	if q, ok := quality(refs); !ok || !q.Official || q.Count != 2 || refs[1].Official {
		t.Fatal(q)
	}
	if _, ok := quality(refs[:1]); !ok {
		t.Fatal("official rejected")
	}
	if _, ok := quality([]Source{signal, {Name: "other", URL: "https://example.org"}}); !ok {
		t.Fatal("independent sources rejected")
	}
	if classify("労働会議") != nil {
		t.Fatal("meeting accepted")
	}
}
func TestNewsTemplate(t *testing.T) {
	words := map[string]bool{}
	for _, topic := range topics {
		v := topic.template(entry{Source: Source{PublishedAt: time.Now()}})
		for _, w := range v.Keywords {
			words[w.Word] = true
		}
		raw, _ := json.Marshal(v)
		if _, err := validate(string(raw), "別の見出し"); err != nil {
			t.Fatal(topic.ja, err, string(raw))
		}
		if _, err := validate(string(raw), v.TitleJa); err == nil {
			t.Fatal("copy accepted")
		}
		v.Segments = nil
		raw, _ = json.Marshal(v)
		if _, err := validate(string(raw), ""); err == nil {
			t.Fatal("missing segments accepted")
		}
	}
	if len(words) < 30 {
		t.Fatal(len(words))
	}
}

func TestNewsPostgres(t *testing.T) {
	dsn := os.Getenv("TEST_DATABASE_URL")
	if dsn == "" {
		t.Skip("requires TEST_DATABASE_URL")
	}
	ctx := context.Background()
	db, err := pgxpool.New(ctx, dsn)
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	sql, err := os.ReadFile("../postgres/migrations/008_news_item.sql")
	if err != nil {
		t.Fatal(err)
	}
	if _, err = db.Exec(ctx, string(sql)); err != nil {
		t.Fatal(err)
	}
	now := time.Now().Truncate(time.Second)
	id := "test-news-" + now.String()
	for _, offset := range []time.Duration{-window - time.Second, -window, time.Hour} {
		if _, err = db.Exec(ctx, "INSERT INTO content.news_item(id,published_at,payload) VALUES($1,$2,$3)", id, now.Add(offset), Item{ID: id}); err != nil {
			t.Fatal(err)
		}
		results, err := Read(ctx, db, now, id, 1)
		if _, e := db.Exec(ctx, "DELETE FROM content.news_item WHERE id=$1", id); e != nil {
			t.Fatal(e)
		}
		if err != nil || (len(results) == 1) != (offset == -window) {
			t.Fatal(offset, results, err)
		}
	}
}

func TestNewsAI(t *testing.T) {
	e := entry{Source: Source{Name: tax, PublishedAt: time.Now()}, headline: "消費税"}
	topic := classify(e.headline)
	v := topic.template(e)
	for _, expected := range []string{"ai", "template"} {
		if expected == "template" {
			v.Keywords = v.Keywords[:2]
		}
		raw, err := json.Marshal(v)
		if err != nil {
			t.Fatal(err)
		}
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			if err := json.NewEncoder(w).Encode(map[string]any{"choices": []any{map[string]any{"message": shiballm.Message{Role: "assistant", Content: string(raw)}}}}); err != nil {
				t.Error(err)
			}
		}))
		client := shiballm.NewClient(shiballm.Config{BaseURL: srv.URL, Model: "test"})
		got, mode, err := topic.synthesize(context.Background(), client, e)
		srv.Close()
		if mode != expected || len(got.Keywords) != 3 || (err != nil) != (expected == "template") {
			t.Fatal(mode, err)
		}
	}
}
