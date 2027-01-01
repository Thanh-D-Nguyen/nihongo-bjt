package newsfeed

import (
	"bytes"
	"context"
	"encoding/json"
	"encoding/xml"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"
	"time"
	"unicode/utf8"

	"golang.org/x/net/html"
	"golang.org/x/text/encoding/japanese"
	"golang.org/x/text/width"
)

const (
	ministry    = "厚生労働省"
	tax         = "国税庁"
	immigration = "出入国在留管理庁"
	weather     = "気象庁"
	nhk         = "NHK"
)

var tokyo = time.FixedZone("JST", 9*3600)

type feed struct{ name, endpoint string }

func feeds(now time.Time) []feed {
	year := now.In(tokyo).Year()
	f := []feed{
		{ministry, "https://www.mhlw.go.jp/stf/news.rdf"},
		{tax, "https://www.nta.go.jp/information/news/index.htm"},
		{weather, "https://www.jma.go.jp/bosai/forecast/data/forecast/130000.json"},
		{weather, "https://www.jma.go.jp/bosai/warning/data/warning/130000.json"},
		{nhk, "https://www3.nhk.or.jp/rss/news/cat0.xml"},
	}
	for y := year; y >= now.Add(-window).In(tokyo).Year(); y-- {
		f = append(f, feed{immigration, fmt.Sprintf("https://www.moj.go.jp/isa/publications/press/press%d.html", y)})
	}
	return f
}

type Source struct {
	Name        string    `json:"name"`
	URL         string    `json:"url"`
	PublishedAt time.Time `json:"publishedAt"`
	Official    bool      `json:"official"`
}
type entry struct {
	Source
	headline   string
	forecastAt time.Time
}

func (f feed) fetch(ctx context.Context) ([]entry, error) {
	req, err := http.NewRequestWithContext(ctx, "GET", f.endpoint, nil)
	if err != nil {
		return nil, err
	}
	req.Header.Set("User-Agent", "Kiokoto-NewsToday/1.0 (Japanese learning; feed metadata)")
	client := http.Client{Timeout: 10 * time.Second, CheckRedirect: func(r *http.Request, via []*http.Request) error {
		if len(via) > 3 || r.URL.Host != req.URL.Host || r.URL.Scheme != "https" {
			return http.ErrUseLastResponse
		}
		return nil
	}}
	res, err := client.Do(req)
	if err != nil {
		return nil, err
	}
	defer res.Body.Close()
	if res.StatusCode != 200 {
		return nil, fmt.Errorf("HTTP %d", res.StatusCode)
	}
	const maxSize = 2 << 20
	data, err := io.ReadAll(io.LimitReader(res.Body, maxSize+1))
	if err != nil {
		return nil, err
	}
	if len(data) > maxSize {
		return nil, fmt.Errorf("oversize response")
	}
	return f.parse(data)
}

type xmlItem struct {
	Title string `xml:"title"`
	Link  string `xml:"link"`
	Date  string `xml:"date"`
	Pub   string `xml:"pubDate"`
}

func (f feed) parse(data []byte) ([]entry, error) {
	base, err := url.Parse(f.endpoint)
	if err != nil {
		return nil, err
	}
	var out []entry
	add := func(title, link string, date time.Time) {
		link = strings.TrimSpace(link)
		u, e := base.Parse(link)
		if e != nil || link == "" || date.IsZero() || strings.TrimSpace(title) == "" || u.User != nil {
			return
		}
		if u.Host != base.Host && !(f.name == nhk && (u.Host == "news.web.nhk" || u.Host == "www.nhk.or.jp")) {
			return
		}
		if u.Scheme == "http" {
			u.Scheme = "https"
		}
		if u.Scheme != "https" {
			return
		}
		out = append(out, entry{Source: Source{f.name, u.String(), date, f.name != nhk}, headline: strings.TrimSpace(title)})
	}
	switch f.name {
	case ministry, nhk:
		var doc struct {
			RDF []xmlItem `xml:"item"`
			RSS []xmlItem `xml:"channel>item"`
		}
		if err := xml.Unmarshal(data, &doc); err != nil {
			return nil, err
		}
		for _, v := range append(doc.RDF, doc.RSS...) {
			d, _ := time.Parse(time.RFC3339, v.Date)
			if f.name == nhk {
				d, _ = time.Parse(time.RFC1123Z, v.Pub)
			}
			add(v.Title, v.Link, d)
		}
	case weather:
		if strings.Contains(f.endpoint, "/warning/") {
			var w struct {
				ReportDatetime time.Time
				HeadlineText   *string
			}
			if err := json.Unmarshal(data, &w); err != nil {
				return nil, err
			}
			if w.HeadlineText != nil && !w.ReportDatetime.IsZero() {
				if strings.TrimSpace(*w.HeadlineText) == "" {
					// An explicitly empty, dated bulletin clears this rolling warning.
					return []entry{{Source: Source{weather, f.endpoint, w.ReportDatetime, true}}}, nil
				}
				add("東京の警報・注意報 "+*w.HeadlineText, f.endpoint, w.ReportDatetime)
			}
		} else {
			var reports []struct {
				ReportDatetime time.Time
				TimeSeries     []struct {
					TimeDefines []time.Time
					Areas       []struct {
						Area     struct{ Name string }
						Weathers []string
					}
				}
			}
			if err := json.Unmarshal(data, &reports); err != nil {
				return nil, err
			}
			if len(reports) > 0 && len(reports[0].TimeSeries) > 0 {
				series := reports[0].TimeSeries[0]
				if len(series.TimeDefines) == 0 || series.TimeDefines[0].IsZero() || reports[0].ReportDatetime.IsZero() {
					return nil, fmt.Errorf("missing JMA forecast or report date")
				}
				for _, a := range series.Areas {
					if a.Area.Name == "東京地方" && len(a.Weathers) > 0 {
						return []entry{{
							Source:     Source{weather, f.endpoint, reports[0].ReportDatetime, true},
							headline:   "東京地方の天気 " + strings.TrimSpace(a.Weathers[0]),
							forecastAt: series.TimeDefines[0],
						}}, nil
					}
				}
			}
		}
	case tax, immigration:
		if !utf8.Valid(data) {
			data, err = japanese.ShiftJIS.NewDecoder().Bytes(data)
			if err != nil {
				return nil, err
			}
		}
		root, e := html.Parse(bytes.NewReader(data))
		if e != nil {
			return nil, e
		}
		// Pair only adjacent cells from the same listing, never a page-wide date.
		var walk func(*html.Node)
		walk = func(n *html.Node) {
			if n.Type == html.ElementNode && (n.Data == "script" || n.Data == "style") {
				return
			}
			if n.Type == html.ElementNode && n.Data == "a" {
				date := listingDate(f.name, n)
				for _, attr := range n.Attr {
					if attr.Key == "href" {
						add(nodeText(n), attr.Val, date)
					}
				}
				return
			}
			for c := n.FirstChild; c != nil; c = c.NextSibling {
				walk(c)
			}
		}
		walk(root)
	}
	if len(out) == 0 {
		return nil, fmt.Errorf("no dated entries")
	}
	return out, nil
}

var jpDate = regexp.MustCompile(`(令和)?([0-9]+)年\s*([0-9]+)月\s*([0-9]+)日`)

func nodeText(n *html.Node) string {
	if n.Type == html.TextNode {
		return n.Data
	}
	var b strings.Builder
	for c := n.FirstChild; c != nil; c = c.NextSibling {
		b.WriteString(nodeText(c))
	}
	return b.String()
}

func listingDate(agency string, link *html.Node) time.Time {
	cell := link.Parent
	for cell != nil && cell.Data != "td" && cell.Data != "div" {
		cell = cell.Parent
	}
	if cell == nil {
		return time.Time{}
	}
	prev := cell.PrevSibling
	for prev != nil && (prev.Type == html.CommentNode || prev.Type == html.TextNode && strings.TrimSpace(prev.Data) == "") {
		prev = prev.PrevSibling
	}
	if prev == nil || prev.Type != html.ElementNode {
		return time.Time{}
	}
	if agency == tax {
		if cell.Data != "td" || cell.Parent.Data != "tr" || prev.Data != "th" {
			return time.Time{}
		}
	} else if !divClass(cell, "txt") || !divClass(prev, "date") {
		return time.Time{}
	}
	parts := jpDate.FindStringSubmatch(width.Fold.String(nodeText(prev)))
	if parts == nil {
		return time.Time{}
	}
	y, _ := strconv.Atoi(parts[2])
	if parts[1] != "" {
		y += 2018
	}
	day, _ := time.ParseInLocation("2006-1-2", fmt.Sprintf("%d-%s-%s", y, parts[3], parts[4]), tokyo)
	return day
}

func divClass(n *html.Node, want string) bool {
	for _, attr := range n.Attr {
		if n.Data == "div" && attr.Key == "class" && attr.Val == want {
			return true
		}
	}
	return false
}
