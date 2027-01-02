package newsfeed

import (
	"context"
	"encoding/json"
	"fmt"
	"log/slog"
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
const taxPageFixture = `<table><tr><th scope="row">令和8年12月25日</th><td><a href="/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/zeiritsuhikisage.htm">「消費税率引下げ特設サイト」の更新</a></td></tr></table>`

func TestNewsParsers(t *testing.T) {
	fs := feeds(time.Date(2027, 1, 1, 0, 0, 0, 0, tokyo))
	for i, s := range []string{
		laborFixture,
		taxPageFixture,
		`[{"reportDatetime":"2027-01-01T22:00:00+09:00","timeSeries":[{"timeDefines":["2027-01-01T15:00:00Z"],"areas":[{"area":{"name":"東京地方"},"weathers":["晴れ"]}]}]}]`,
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
		if i == 2 {
			e := v[0]
			copy, _, err := classify(e.headline).synthesize(context.Background(), nil, e)
			if err != nil || !e.PublishedAt.Equal(time.Date(2027, 1, 1, 22, 0, 0, 0, tokyo)) ||
				!strings.Contains(copy.TitleJa, "1がつ2にち") || !strings.Contains(copy.SummaryJa, "1がつ2にち") ||
				!strings.Contains(copy.TitleVi, "02/01") || !strings.Contains(copy.SummaryVi, "02/01") {
				t.Fatalf("wrong Tokyo forecast date: %v %+v %v", e.PublishedAt, copy, err)
			}
		}
		if i == 1 && v[0].PublishedAt.Format("2006-01-02") != "2026-12-25" {
			t.Fatal(v)
		}
	}
	// ISA 2026 press archive retrieved with the feed User-Agent.
	v, err := fs[5].parse([]byte(isaFixture))
	if err != nil || len(v) != 1 || v[0].PublishedAt.Month() != 10 {
		t.Fatal(v, err)
	}
}
func TestNewsQC(t *testing.T) {
	signal := Source{Name: nhk, URL: "https://www3.nhk.or.jp/"}
	if _, ok := quality([]Source{signal, signal}); ok {
		t.Fatal("NHK alone accepted")
	}
	gov := entry{Source: Source{Name: ministry, Official: true, URL: "https://www.mhlw.go.jp/"}, headline: "東京都の最低賃金を改定"}
	refs := sources(gov, []entry{{Source: signal, headline: gov.headline}})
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
		labels := strings.Split(topic.match, "|")
		v := topic.template(entry{Source: Source{PublishedAt: time.Now()}, headline: labels[len(labels)-1]})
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
	t.Run("JMA corrections and clearance", func(t *testing.T) {
		stamp := now.Format(time.RFC3339)
		forecast := func(condition string) string {
			return fmt.Sprintf(`[{"reportDatetime":%q,"timeSeries":[{"timeDefines":[%q],"areas":[{"area":{"name":"東京地方"},"weathers":[%q]}]}]}]`, stamp, stamp, condition)
		}
		warning := func(text string) string {
			return fmt.Sprintf(`{"reportDatetime":%q,"headlineText":%q}`, stamp, text)
		}
		check := func(path, body string, want int) {
			t.Helper()
			var key string
			_, err := syncFeeds(ctx, db, slog.Default(), shiballm.Config{}, now, func(f feed, _ context.Context) ([]entry, error) {
				if f.name != weather || !strings.Contains(f.endpoint, path) {
					return nil, nil
				}
				f.endpoint += "?test=" + fmt.Sprint(now.UnixNano())
				rows, err := f.parse([]byte(body))
				if err != nil || len(rows) != 1 {
					t.Fatalf("parse %s: %v %v", body, rows, err)
				}
				key = entryID(rows[0])
				t.Cleanup(func() {
					if _, err := db.Exec(ctx, "DELETE FROM content.news_item WHERE id=$1", key); err != nil {
						t.Error(err)
					}
				})
				return rows, nil
			})
			if err != nil || key == "" {
				t.Fatalf("sync %s: %v", body, err)
			}
			items, err := Read(ctx, db, now, key, 1)
			if err != nil || len(items) != want {
				t.Errorf("after %s got %d items, want %d: %v", body, len(items), want, err)
			}
		}
		check("/forecast/", forecast("晴れのち雨"), 0)
		check("/forecast/", forecast("晴れ"), 1)
		active := warning("東京地方では、強風に注意してください。")
		check("/warning/", active, 1)
		check("/warning/", warning(""), 0)
		check("/warning/", active, 0)
	})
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
	taxNotice := func(headline string) string {
		return strings.Replace(taxPageFixture, "「消費税率引下げ特設サイト」の更新", headline, 1)
	}
	for caseID, tc := range []struct {
		idx          int
		body, ja, vi string
	}{
		{1, taxNotice("消費税"), "しょうひぜい", "thuế tiêu dùng"},
		{1, taxNotice("消費税のQ&amp;Aを更新"), "しょうひぜいのしつもんとこたえのこうしん", "cập nhật mục hỏi đáp về thuế tiêu dùng"},
		{1, taxNotice("消費税のページを更新"), "しょうひぜいにかんするページのこうしん", "cập nhật trang về thuế tiêu dùng"},
		{0, laborFixture, "こうひょう", "công bố"},
		{5, isaFixture, "2026ねん7がつ1にち", "01/07/2026"},
	} {
		for _, mode := range []string{"template", "ai"} {
			t.Run(fmt.Sprint(caseID, mode), func(t *testing.T) {
				f := feeds(time.Date(2026, 12, 29, 0, 0, 0, 0, tokyo))[tc.idx]
				rows, err := f.parse([]byte(tc.body))
				if err != nil || len(rows) != 1 {
					t.Fatal(rows, err)
				}
				e := rows[0]
				e.URL += "?test=" + fmt.Sprint(now.UnixNano(), mode, caseID)
				key := entryID(e)
				defer db.Exec(ctx, "DELETE FROM content.news_item WHERE id=$1", key)
				cfg := shiballm.Config{}
				if mode == "ai" {
					srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
						raw, err := json.Marshal(studyParaphrase(e))
						if err != nil {
							t.Error(err)
							return
						}
						if err = json.NewEncoder(w).Encode(map[string]any{"choices": []any{map[string]any{"message": shiballm.Message{Role: "assistant", Content: string(raw)}}}}); err != nil {
							t.Error(err)
						}
					}))
					defer srv.Close()
					cfg = shiballm.Config{BaseURL: srv.URL, Model: "test"}
				}
				n, err := syncFeeds(ctx, db, slog.Default(), cfg, e.PublishedAt, func(feed feed, _ context.Context) ([]entry, error) {
					if feed.name == f.name {
						return []entry{e}, nil
					}
					return nil, nil
				})
				if n != 1 || err != nil {
					t.Fatalf("syncFeeds(%s) got %d %v want 1", e.headline, n, err)
				}
				items, err := Read(ctx, db, e.PublishedAt, key, 1)
				if err != nil || len(items) != 1 || items[0].Synthesis != mode || !strings.Contains(items[0].SummaryJa, tc.ja) || !strings.Contains(items[0].SummaryVi, tc.vi) {
					t.Fatalf("Read want %s %s %s got %+v %v", mode, tc.ja, tc.vi, items, err)
				}
				if tc.idx == 1 && (!strings.EqualFold(items[0].TitleVi, tc.vi) || !strings.HasPrefix(items[0].TitleJa, tc.ja+"（")) {
					t.Errorf("Read(%s) titles = %s / %s, want %s / %s", e.headline, items[0].TitleJa, items[0].TitleVi, tc.ja, tc.vi)
				}
			})
		}
	}
	// Exercise the agency's actual page-update format through publication.
	today := time.Date(2027, 1, 1, 0, 0, 0, 0, tokyo)
	rows, err := feeds(today)[1].parse([]byte(taxPageFixture))
	if err != nil || len(rows) != 1 {
		t.Fatal(rows, err)
	}
	page := rows[0]
	page.URL = "https://example.org/page-" + id
	pageID := entryID(page)
	defer db.Exec(ctx, "DELETE FROM content.news_item WHERE id=$1", pageID)
	provider := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		raw, err := json.Marshal(studyParaphrase(page))
		if err != nil {
			t.Error(err)
			return
		}
		if err = json.NewEncoder(w).Encode(map[string]any{"choices": []any{map[string]any{"message": shiballm.Message{Role: "assistant", Content: string(raw)}}}}); err != nil {
			t.Error(err)
		}
	}))
	defer provider.Close()
	client := shiballm.NewClient(shiballm.Config{BaseURL: provider.URL, Model: "test"})
	if err = save(ctx, db, slog.Default(), client, page, *classify(page.headline), []Source{page.Source}, QC{1, true}); err != nil {
		t.Fatal(err)
	}
	published, err := Read(ctx, db, today, pageID, 1)
	if err != nil || len(published) != 1 || published[0].Synthesis != "ai" || !strings.Contains(published[0].TitleJa, "さげる") || !strings.Contains(published[0].SummaryJa, "こうしん") || !strings.Contains(published[0].TitleVi, "giảm thuế suất") || !strings.Contains(published[0].SummaryVi, "cập nhật") {
		t.Fatal(published, err)
	}
	e := entry{Source: Source{Name: tax, URL: "https://example.org/" + id, PublishedAt: now, Official: true}, headline: "消費税"}
	key := entryID(e)
	defer db.Exec(ctx, "DELETE FROM content.news_item WHERE id=$1", key)
	write := func() Item {
		t.Helper()
		if err := save(ctx, db, slog.Default(), nil, e, *classify(e.headline), []Source{e.Source}, QC{1, true}); err != nil {
			t.Fatal(err)
		}
		rows, err := Read(ctx, db, now, key, 1)
		if err != nil || len(rows) != 1 {
			t.Fatal(rows, err)
		}
		return rows[0]
	}
	// Both writers see a miss. The successful writer commits while the other awaits its provider.
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		writeAI := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			raw, _ := json.Marshal(studyParaphrase(e))
			json.NewEncoder(w).Encode(map[string]any{"choices": []any{map[string]any{"message": shiballm.Message{Role: "assistant", Content: string(raw)}}}})
		}))
		defer writeAI.Close()
		if err := save(ctx, db, slog.Default(), shiballm.NewClient(shiballm.Config{BaseURL: writeAI.URL, Model: "test"}), e, *classify(e.headline), []Source{e.Source}, QC{1, true}); err != nil {
			t.Error(err)
		}
		w.Write([]byte("{}"))
	}))
	defer srv.Close()
	if err := save(ctx, db, slog.Default(), shiballm.NewClient(shiballm.Config{BaseURL: srv.URL, Model: "test"}), e, *classify(e.headline), []Source{e.Source}, QC{1, true}); err != nil {
		t.Fatal(err)
	}
	old := write()
	if old.Synthesis != "ai" {
		t.Error("AI overwritten")
	}
	e.headline = "雇用"
	next := write()
	if next.ID != old.ID || next.Category != "work" || next.Keywords[0].Word != "雇用" {
		t.Error("stale copy", next.TitleJa)
	}

	e = entry{Source: Source{Name: weather, URL: "https://example.org/forecast/" + id, PublishedAt: now, Official: true}, headline: "東京地方の天気 晴れ"}
	key = entryID(e)
	defer db.Exec(ctx, "DELETE FROM content.news_item WHERE id=$1", key)
	for _, tc := range []struct {
		hour   int
		ja, vi string
	}{
		{14, "1がつ1にち", "01/01"},
		{15, "1がつ2にち", "02/01"},
	} {
		e.forecastAt = time.Date(2027, 1, 1, tc.hour, 0, 0, 0, time.UTC)
		got := write()
		if !strings.Contains(got.TitleJa, tc.ja) || !strings.Contains(got.SummaryJa, tc.ja) ||
			!strings.Contains(got.TitleVi, tc.vi) || !strings.Contains(got.SummaryVi, tc.vi) {
			t.Fatalf("Read forecast at %v = %+v, want %s and %s in titles and summaries", e.forecastAt, got.Copy, tc.ja, tc.vi)
		}
	}
}

func studyParaphrase(e entry) Copy {
	v := classify(e.headline).template(e)
	ja, vi := subjects(v)
	v.SummaryJa = ja + "がおしらせのテーマです。まず「" + v.Keywords[0].Word + "」のよみかたをれんしゅうしましょう。つぎに「" + v.Keywords[1].Word + "」のいみをしらべましょう。"
	v.SummaryVi = "Chủ đề của thông báo là " + vi + ". Hãy tập đọc hai từ " + v.Keywords[0].Word + " và " + v.Keywords[1].Word + "."
	v.Segments = readingSegments(v.SummaryJa, v.Keywords)
	return v
}

func TestNewsAI(t *testing.T) {
	for _, test := range []string{"ai", "wage", "echo", "masked", "ja", "vi", "nul", "keywords", "opposite", "freeze", "wrongcards", "claim", "reading", "conjunction", "unchanged"} {
		e := entry{Source: Source{Name: tax, PublishedAt: time.Now()}, headline: "消費税"}
		if test == "claim" || test == "freeze" || test == "unchanged" {
			e.headline = "消費税率を据え置く"
		}
		if test == "opposite" || test == "wage" {
			e.headline = "東京都の最低賃金を引き上げ"
		}
		topic := classify(e.headline)
		v := studyParaphrase(e)
		expected := "template"
		switch test {
		case "wage":
			expected = "ai"
		case "ai", "unchanged":
			v.Keywords = append([]Keyword(nil), v.Keywords...)
			v.Keywords[0].Example = "「消費税」の意味を調べます。"
			expected = "ai"
		case "echo":
			v = topic.template(e)
		case "conjunction":
			v.SummaryVi = "Chủ đề của thông báo là thuế khi mua hàng. Và."
		case "reading":
			v.Segments = []Segment{{Text: v.SummaryJa, Reading: "あ"}}
		case "wrongcards":
			v.Keywords = classify("天気").words
		case "claim":
			v.Keywords = append([]Keyword(nil), v.Keywords...)
			v.Keywords[0].Example = "消費税が下がります。"
		case "freeze", "opposite", "masked":
			other := e
			other.headline = map[string]string{"freeze": "消費税率を引き下げる", "opposite": "東京都の最低賃金を引き下げ", "masked": "天気"}[test]
			wrong := classify(other.headline).template(other)
			ja, vi := subjects(v)
			wrongJA, wrongVI := subjects(wrong)
			v.SummaryJa = strings.Replace(v.SummaryJa, ja, wrongJA, 1)
			v.SummaryVi = strings.Replace(v.SummaryVi, vi, wrongVI, 1)
			v.Segments = readingSegments(v.SummaryJa, v.Keywords)
		case "ja":
			v.SummaryJa = "あ。。。"
			v.Segments = []Segment{{Text: v.SummaryJa}}
		case "vi":
			v.SummaryVi = "A. ."
		case "nul":
			v.TitleVi += "\x00"
		}
		if test == "keywords" {
			v.Keywords = v.Keywords[:2]
		}
		raw, err := json.Marshal(v)
		if err != nil {
			t.Fatal(err)
		}
		if test == "ja" || test == "vi" {
			if _, err := validate(string(raw), e.headline); err == nil {
				t.Fatal(test, "punctuation accepted")
			}
		}
		srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			if err := json.NewEncoder(w).Encode(map[string]any{"choices": []any{map[string]any{"message": shiballm.Message{Role: "assistant", Content: string(raw)}}}}); err != nil {
				t.Error(err)
			}
		}))
		client := shiballm.NewClient(shiballm.Config{BaseURL: srv.URL, Model: "test"})
		got, mode, err := topic.synthesize(context.Background(), client, e)
		srv.Close()
		if mode == "ai" && (got.SummaryJa != v.SummaryJa || got.SummaryVi != v.SummaryVi) {
			t.Error("lost paraphrase")
		}
		if mode == "ai" && got.Keywords[0].Example != v.Keywords[0].Example {
			t.Error("lost generated example")
		}
		if mode != expected || len(got.Keywords) != 3 || (err != nil) != (expected == "template") {
			t.Error(test, mode, err)
		}
	}
}

func TestNewsNeutral(t *testing.T) {
	const update = "労災保険率のページを更新しました"
	v, _, err := classify(update).synthesize(context.Background(), nil, entry{headline: update})
	if err != nil || !strings.Contains(v.SummaryJa, "労災保険率にかんするページのこうしん") || !strings.Contains(v.SummaryVi, "cập nhật trang về tỷ lệ bảo hiểm tai nạn lao động") {
		t.Errorf("synthesize(%s) lost page update: %+v %v", update, v, err)
	}
	var first Copy
	for _, h := range []string{"労災保険率", "労災保険率について"} {
		v, mode, err := classify(h).synthesize(context.Background(), nil, entry{headline: h})
		if err != nil || mode != "template" {
			t.Fatal(h, mode, err)
		}
		if first.TitleJa == "" {
			first = v
		}
		if v.SummaryJa != first.SummaryJa || v.SummaryVi != first.SummaryVi || !strings.HasPrefix(v.SummaryJa, "1がつ1にちに、「労災保険率のはなし」についてのおしらせがでました。") || !strings.Contains(v.SummaryVi, "về chủ đề tỷ lệ bảo hiểm tai nạn lao động. Hãy xem nguồn") {
			t.Error(v)
		}
		if !strings.HasPrefix(v.TitleJa, "労災保険率のはなし（") || v.TitleVi != "Tỷ lệ bảo hiểm tai nạn lao động" || !strings.Contains(v.SummaryVi, "tỷ lệ") || strings.Contains(v.SummaryJa, "かわります") {
			t.Error(h, v.TitleJa, v.TitleVi)
		}
	}
}
func TestNewsOverlap(t *testing.T) {
	collision := entry{headline: "労働基準関係法令違反"}
	copied := *classify(collision.headline)
	copied.words = append([]Keyword(nil), copied.words...)
	copied.words[0].Example = "労働基準関係法令の違反を防ぎます。"
	raw, _ := json.Marshal(copied.template(collision))
	if _, err := validate(string(raw), "別の見出し"); err != nil {
		t.Fatal(err)
	}
	if _, mode, err := copied.synthesize(context.Background(), nil, collision); mode != "" || err == nil {
		t.Fatal("template overlap not rejected")
	}

	e := entry{headline: "税金についてのお知らせ"}
	v, mode, err := classify(e.headline).synthesize(context.Background(), nil, e)
	if err != nil || mode != "template" {
		t.Fatal(mode, err)
	}
	if strings.Contains(v.TitleJa, "税金についてのお") {
		t.Error(v.TitleJa)
	}
}
func TestNewsUnrelated(t *testing.T) {
	e := entry{headline: "東京都の最低賃金を改定"}
	if len(sources(e, []entry{{Source: Source{Name: nhk}, headline: "大阪府で賃金未払い"}})) != 1 {
		t.Error("unrelated NHK")
	}
}

func TestNewsEarthquake(t *testing.T) {
	e := entry{headline: "熊本地震について"}
	v, _, err := classify(e.headline).synthesize(context.Background(), nil, e)
	if err != nil || strings.Contains(v.TitleJa, "税") || strings.Contains(strings.ToLower(v.TitleVi), "thuế") || !strings.Contains(v.SummaryJa, "くまもと") {
		t.Error(v.TitleJa, v.TitleVi, err)
	}
}

func TestNewsDetails(t *testing.T) {
	for _, tc := range []struct{ h, ja, vi string }{
		{"東京都の最低賃金を50円引き上げました", "50えんあげた", "đã tăng mức lương tối thiểu tại 東京都 thêm 50 yên"}, {"東京都の最低賃金を50円引き下げました", "50えんさげた", "đã giảm mức lương tối thiểu tại 東京都 đi 50 yên"}, {"消費税率を引き上げました", "あげた", "đã tăng"}, {"消費税率を引き下げました", "さげた", "đã giảm"}, {"消費税率を据え置いた", "かえなかった", "đã giữ nguyên"}, {"東京都の最低賃金を引き上げた", "あげた", "đã tăng"}, {"消費税率を据え置く", "かえない", "giữ nguyên"}, {"消費税率を引き上げる", "あげる", "tăng"}, {"消費税率を引き下げる", "さげる", "giảm"}, {"雇用動向調査", "どうこうちょうさ", "xu hướng việc làm"}, {"労働組合", "くみあい", "công đoàn"}, {"労働経済動向調査", "けいざいどうこうちょうさ", "xu hướng kinh tế lao động"}, {"障害者雇用", "しょうがい", "khuyết tật"}, {"高年齢者雇用", "こうねんれい", "cao tuổi"}, {"税制改正", "ぜいきんのきまりのかいせい", "sửa đổi quy định thuế"}, {"税制改正のお知らせ", "かいせい", "sửa đổi"}, {"消費税率引下げ特設サイト", "さげる", "giảm thuế suất"}, {"労働と石綿", "アスベスト", "amiăng"}, {"労災保険率について", "労災保険率", "tỷ lệ bảo hiểm tai nạn lao động"},
		{"本邦における不法残留者数について", "きかん", "quá hạn"}, {"東京都の最低賃金を引き上げ", "あげる", "tăng"}, {"東京都の最低賃金を引き下げ", "さげる", "giảm"},
	} {
		v, mode, err := classify(tc.h).synthesize(context.Background(), nil, entry{headline: tc.h})
		if mode != "template" || err != nil || !strings.Contains(v.SummaryJa, tc.ja) || !strings.Contains(strings.ToLower(v.SummaryVi), tc.vi) {
			t.Error(tc.h, err, v.SummaryJa, v.SummaryVi)
		}
	}
}
func TestNewsEscapedCopy(t *testing.T) {
	h := "消費税のQ&Aを更新"
	v := classify(h).template(entry{headline: h})
	v.TitleJa = h + "しました"
	raw, _ := json.Marshal(v)
	if _, err := validate(string(raw), h); err == nil {
		t.Fatal("escaped overlap accepted")
	}
}

func TestNewsConditions(t *testing.T) {
	for _, tc := range []struct{ h, ja, vi string }{
		{"東京地方の天気 雨", "あめ", "mưa"}, {"東京地方の天気 雪", "ゆき", "tuyết"},
		{"東京の警報・注意報 伊豆諸島南部では、強風や高波に注意してください。", "いずしょとうのなんぶ", "phía nam quần đảo Izu"},
	} {
		e := entry{Source: Source{Name: weather}, forecastAt: time.Now(), headline: tc.h}
		v, _, err := classify(tc.h).synthesize(context.Background(), nil, e)
		if err != nil || !strings.Contains(v.SummaryJa, tc.ja) || !strings.Contains(v.SummaryVi, tc.vi) {
			t.Error(tc.h, err)
		}
		if strings.Contains(tc.h, "高波") && (!strings.Contains(v.SummaryJa, "たかいなみ") || !strings.Contains(v.SummaryVi, "gió mạnh và sóng cao")) {
			t.Error(v)
		}
	}
}

func TestNewsUndatedTax(t *testing.T) {
	f := feeds(time.Now())[1]
	data := `<div>2027年1月1日更新</div><div><a href="/archive">税制改正</a></div>`
	if rows, err := f.parse([]byte(data)); err == nil || len(rows) != 0 {
		t.Fatal(rows, err)
	}
}

func TestNewsTaxDecision(t *testing.T) {
	for _, h := range []string{"消費税率の引き上げを決定", "消費税率の引き下げを決定"} {
		if _, mode, err := classify(h).synthesize(context.Background(), nil, entry{headline: h}); mode != "" || err == nil {
			t.Error("unsupported decision published", h)
		}
	}
}

func TestNewsUnsupportedActions(t *testing.T) {
	for _, h := range []string{"雇用保険料率を引き上げました", "雇用保険料率を引き下げました"} {
		if _, mode, err := classify(h).synthesize(context.Background(), nil, entry{headline: h}); mode != "" || err == nil {
			t.Error(h)
		}
	}
	for _, h := range []string{"労働基準関係法令違反について", "労働基準関係法令違反"} {
		v, _, err := classify(h).synthesize(context.Background(), nil, entry{headline: h})
		if err != nil || !strings.HasPrefix(v.TitleJa, "ろうどうきじゅんにかんするほうれいいはん") || v.TitleVi != "Vi phạm quy định về tiêu chuẩn lao động" || !strings.Contains(v.SummaryJa, "ほうれいいはん") || !strings.Contains(v.SummaryVi, "vi phạm quy định về tiêu chuẩn lao động") {
			t.Error(h, v.TitleJa, v.TitleVi, err)
		}
	}
}

func TestNewsRejectUnparsedEvents(t *testing.T) {
	headlines := []string{"労災保険料について", "雇用の許可", "雇用の許可について", "雇用の許可のページを更新しました", "扶養について", "労働基準関係法令違反の防止", "労働災害の防止について", "雇用対策", "雇用の推進", "労働基準関係法令違反の防止の強化", "雇用の許可を更新しました", "消費税とくわしいことは、もとのページ", "労災保険率は変更しません", "労災保険率の変更を予定", "労災保険率の改定を公布しました", "雇用の許可を取り消す", "労働基準関係法令違反は確認されませんでした", "消費税率引下げ特設サイトを廃止", "年金の支給を停止するページを更新しました"}
	for _, subject := range []string{"雇用保険料率", "年金", "健康保険"} {
		for _, predicate := range []string{"を引き上げました", "を引き下げました", "を増額", "を減額", "の対象を拡大", "の対象を縮小", "を開始", "を終了", "を廃止しない", "の見直しを決定", "を実施する予定", "の変更について"} {
			headlines = append(headlines, subject+predicate)
		}
	}
	for _, h := range headlines {
		v, mode, err := classify(h).synthesize(context.Background(), nil, entry{headline: h})
		if err == nil || mode != "" || v.TitleJa != "" || v.TitleVi != "" || v.SummaryJa != "" || v.SummaryVi != "" {
			t.Errorf("published unsupported event %s: %+v", h, v)
		}
	}
}

const laborFixture = `<rdf:RDF><item><title><![CDATA[労働基準関係法令違反に係る公表事案]]></title><link>https://www.mhlw.go.jp/kinkyu/151106.html</link><dc:date>2026-12-28T15:00:00+09:00</dc:date></item></rdf:RDF>`

const isaFixture = `<div class="date">2026年10月16日</div><div class="txt"><a href="/isa/publications/press/13_00071.html">本邦における不法残留者数について（令和８年７月１日現在）</a></div><div><a href="/archive">在留手続き</a></div>`

func TestNewsSignals(t *testing.T) {
	for _, tc := range []struct {
		official, signal string
		want             int
	}{
		{"消費税率を引き下げました", "消費税率を引下げた", 2},
		{"消費税率を引き下げました", "消費税率を引き上げた", 1},
		{"消費税率を据え置きました", "消費税率を据え置いた", 2},
		{"消費税率を据え置きました", "消費税率を引下げた", 1},
		{"本邦における不法残留者数について（令和８年７月１日現在）", "本邦における不法残留者数について（令和8年7月1日現在）", 2},
		{"税制改正について", "税制改正のお知らせ", 2},
		{"在留手続きについて", "在留手続きのお知らせ", 2},
		{"在留手続きについて", "技能実習のお知らせ", 1},
		{"東京都の最低賃金を50円引き上げました", "東京都の最低賃金を50円引上げた", 2},
		{"東京都の最低賃金を50円引き上げました", "東京都の最低賃金を60円引上げた", 1},
		{"労働基準関係法令違反に係る公表事案", "労働基準関係法令違反に係る公表事案", 2},
		{"本邦における不法残留者数について（令和８年７月１日現在）", "本邦における不法残留者数について（令和8年7月2日現在）", 1},
	} {
		if got := len(sources(entry{headline: tc.official}, []entry{{Source: Source{Name: nhk}, headline: tc.signal}})); got != tc.want {
			t.Errorf("sources(%s,%s) got %d want %d", tc.official, tc.signal, got, tc.want)
		}
	}
}
