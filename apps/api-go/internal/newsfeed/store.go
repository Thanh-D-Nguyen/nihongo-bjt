package newsfeed

import (
	"context"
	"crypto/sha256"
	"errors"
	"fmt"
	"log/slog"
	"slices"
	"sort"
	"strings"
	"time"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/shiballm"
)

const window = 14 * 24 * time.Hour

type QC struct {
	Count    int  `json:"sourceCount"`
	Official bool `json:"officialSource"`
}
type Item struct {
	Copy
	ID          string    `json:"id"`
	Category    string    `json:"category"`
	PublishedAt time.Time `json:"publishedAt"`
	Synthesis   string    `json:"synthesis"`
	Sources     []Source  `json:"sources"`
	QC          QC        `json:"qc"`
}

func quality(s []Source) (QC, bool) {
	seen := map[string]bool{}
	q := QC{}
	for _, v := range s {
		if v.Name == "" || v.URL == "" {
			continue
		}
		seen[v.Name] = true
		q.Official = q.Official || (v.Official && v.Name != nhk)
	}
	q.Count = len(seen)
	return q, q.Official || q.Count >= 2
}

// Compare only recognized events. Keep scope, amount, tense and reporting
// date distinct even when two notices share all their topic keywords.
type newsEvent struct{ subject, action, detail string }

var plainAction = strings.NewReplacer(
	"引き", "引", "据え置きました", "据え置いた", "据え置きます", "据え置く",
	"しました", "した", "します", "する", "ました", "た", "ます", "る",
)

func eventFor(h string) newsEvent {
	h = strings.TrimSuffix(h, "。")
	if m := rateAction.FindStringSubmatch(h); m != nil {
		return newsEvent{m[1], plainAction.Replace(m[3]), m[2]}
	}
	if d, ok := reportDate(h); ok {
		return newsEvent{"本邦における不法残留者数", "現在", d.Format(time.DateOnly)}
	}
	if h == "「消費税率引下げ特設サイト」の更新" {
		return newsEvent{"消費税率引下げ特設サイト", "ページ更新", ""}
	}
	label := noticeSuffix.ReplaceAllString(h, "")
	if _, ok := noticeSubjects[label]; !ok {
		return newsEvent{}
	}
	action := "お知らせ"
	switch {
	case strings.HasPrefix(h[len(label):], "のページ"):
		action = "ページ更新"
	case strings.HasPrefix(h[len(label):], "のQ&A"):
		action = "Q&A更新"
	}
	return newsEvent{label, action, ""}
}

func sources(e entry, signals []entry) []Source {
	list := []Source{e.Source}
	if event := eventFor(e.headline); event != (newsEvent{}) && e.Name != weather {
		for _, s := range signals {
			if s.Name == nhk && s.PublishedAt.Sub(e.PublishedAt).Abs() <= 24*time.Hour && eventFor(s.headline) == event {
				return append(list, s.Source)
			}
		}
	}
	return list
}

func Sync(ctx context.Context, db *pgxpool.Pool, log *slog.Logger, cfg shiballm.Config) (int, error) {
	return syncFeeds(ctx, db, log, cfg, time.Now(), feed.fetch)
}

func syncFeeds(ctx context.Context, db *pgxpool.Pool, log *slog.Logger, cfg shiballm.Config, now time.Time, fetch func(feed, context.Context) ([]entry, error)) (int, error) {
	var entries, signals []entry
	var errs []error
	for _, f := range feeds(now) {
		rows, err := fetch(f, ctx)
		if err != nil {
			errs = append(errs, fmt.Errorf("%s: %w", f.endpoint, err))
			continue
		}
		for _, e := range rows {
			if e.PublishedAt.Before(now.Add(-window)) || e.PublishedAt.After(now) {
				continue
			}
			if _, supported := translateWeather(e.headline); e.Name == weather && !supported {
				// Only an explicitly empty warning clears the entire report version.
				// Unsupported text may be corrected at the same report time.
				if e.headline != "" {
					if err := retract(ctx, db, e); err != nil {
						return 0, err
					}
					continue
				}
				_, err := db.Exec(ctx, `INSERT INTO content.news_item(id,published_at,payload)
VALUES($1,$2,jsonb_build_object('cleared',true,'retrievedAt',now()))
ON CONFLICT(id) DO UPDATE SET published_at=excluded.published_at,payload=excluded.payload
WHERE news_item.published_at < excluded.published_at OR
 (news_item.published_at = excluded.published_at AND NOT (news_item.payload ? 'cleared'))`, entryID(e), e.PublishedAt)
				if err != nil {
					return 0, err
				}
				continue
			}
			if e.Name == nhk {
				signals = append(signals, e)
			} else {
				entries = append(entries, e)
			}
		}
	}
	sort.SliceStable(entries, func(i, j int) bool { return entries[i].PublishedAt.After(entries[j].PublishedAt) })
	var client *shiballm.Client
	if cfg.Enabled() {
		client = shiballm.NewClient(cfg)
	}
	seen := map[string]bool{}
	count := 0
	for _, e := range entries {
		id := entryID(e)
		if seen[id] {
			continue
		}
		seen[id] = true
		t := classify(e.headline)
		if t == nil {
			if err := retract(ctx, db, e); err != nil {
				return count, err
			}
			continue
		}
		refs := sources(e, signals)
		q, ok := quality(refs)
		if !ok {
			continue
		}
		if err := save(ctx, db, log, client, e, *t, refs, q); err != nil {
			if errors.Is(err, errRejected) {
				if err := retract(ctx, db, e); err != nil {
					return count, err
				}
				log.Warn("news item rejected", "id", id, "error", err)
				continue
			}
			return count, err
		}
		count++
	}
	return count, errors.Join(errs...)
}

// Only an observed correction may retract a listing. Missing feeds never
// reach this path. Retain its timestamp to reject out-of-order older copies.
func retract(ctx context.Context, db *pgxpool.Pool, e entry) error {
	rejected := metadataID(e)
	_, err := db.Exec(ctx, `INSERT INTO content.news_item(id,published_at,payload)
VALUES($1,$2,jsonb_build_object('withdrawn',true,'retrievedAt',now(),'superseded',jsonb_build_array($3::text)))
ON CONFLICT(id) DO UPDATE SET published_at=excluded.published_at,
payload=CASE WHEN news_item.published_at < excluded.published_at THEN excluded.payload
ELSE excluded.payload || jsonb_build_object('superseded',
 coalesce(news_item.payload->'superseded','[]'::jsonb) ||
 jsonb_build_array($3::text) ||
 CASE WHEN news_item.payload ? 'inputFingerprint'
 THEN jsonb_build_array(news_item.payload->>'inputFingerprint') ELSE '[]'::jsonb END)
END
WHERE news_item.published_at < excluded.published_at OR
(news_item.published_at = excluded.published_at AND NOT (news_item.payload ? 'cleared')
 AND NOT (coalesce(news_item.payload->'superseded','[]'::jsonb) ? $3::text))`, entryID(e), e.PublishedAt, rejected)
	return err
}

func metadataID(e entry) string {
	metadata := e.headline
	if !e.forecastAt.IsZero() {
		metadata += "\n" + e.forecastAt.In(tokyo).Format(time.DateOnly)
	}
	return fmt.Sprintf("%x", sha256.Sum256([]byte(metadata)))
}

func entryID(e entry) string {
	return fmt.Sprintf("%x", sha256.Sum256([]byte(e.Name+"\n"+e.URL)))
}

var errRejected = errors.New("news copy rejected")

type storedItem struct {
	Item
	RetrievedAt time.Time `json:"retrievedAt"`
	Superseded  []string  `json:"superseded,omitempty"`
	Fingerprint string    `json:"inputFingerprint"`
}

func save(ctx context.Context, db *pgxpool.Pool, log *slog.Logger, client *shiballm.Client, e entry, t topic, refs []Source, q QC) error {
	id := entryID(e)
	// Agency and URL identify the row, publication time and metadata identify its version.
	fingerprint := metadataID(e)
	var item storedItem
	err := db.QueryRow(ctx, "SELECT payload FROM content.news_item WHERE id=$1 AND published_at=$2", id, e.PublishedAt).Scan(&item)
	if err != nil && !errors.Is(err, pgx.ErrNoRows) {
		return err
	}
	// A date-only listing can change several times in one day. Remember
	// replaced versions until a newer publication timestamp resets the history.
	if slices.Contains(item.Superseded, fingerprint) {
		return nil
	}
	if item.Fingerprint != "" && item.Fingerprint != fingerprint {
		item.Superseded = append(item.Superseded, item.Fingerprint)
	}
	// Apply current headline rules even to cached provider output.
	if item.ID != "" && item.Fingerprint == fingerprint && t.template(e).TitleJa == "" {
		return errRejected
	}
	if item.ID == "" || item.Category != t.category || item.Fingerprint != fingerprint || (client != nil && item.Synthesis != "ai") {
		item.Copy, item.Synthesis, err = t.synthesize(ctx, client, e)
		if item.Synthesis == "" {
			return errors.Join(errRejected, err)
		}
		if err != nil {
			log.Warn("news template fallback", "id", id, "error", err)
		}
	}
	if item.Fingerprint != fingerprint || item.RetrievedAt.IsZero() {
		item.RetrievedAt = time.Now().UTC()
	}
	item.Fingerprint = fingerprint
	item.ID = id
	item.Category = t.category
	item.PublishedAt = e.PublishedAt
	item.Sources = refs
	item.QC = q
	_, err = db.Exec(ctx, `INSERT INTO content.news_item (id,published_at,payload) VALUES ($1,$2,$3)
 ON CONFLICT (id) DO UPDATE SET published_at=excluded.published_at,payload=excluded.payload
 WHERE news_item.payload IS DISTINCT FROM excluded.payload AND (
 news_item.published_at < excluded.published_at OR
 (news_item.published_at = excluded.published_at AND NOT (news_item.payload ? 'cleared')
 AND NOT (coalesce(news_item.payload->'superseded','[]'::jsonb) ? (excluded.payload->>'inputFingerprint')) AND (
 news_item.payload->>'inputFingerprint' IS DISTINCT FROM excluded.payload->>'inputFingerprint'
 OR news_item.payload->>'synthesis' IS DISTINCT FROM 'ai'
 OR excluded.payload->>'synthesis' = 'ai')))`, id, e.PublishedAt, item)
	if err != nil {
		return err
	}
	return nil
}
func Read(ctx context.Context, db *pgxpool.Pool, now time.Time, id string, limit int) ([]Item, error) {
	if db == nil {
		return nil, errors.New("news database unavailable")
	}
	rows, err := db.Query(ctx, `SELECT payload FROM content.news_item WHERE NOT (payload ? 'cleared' OR payload ? 'withdrawn') AND published_at BETWEEN $1 AND $2 AND ($3::text='' OR id=$3) ORDER BY published_at DESC,id LIMIT $4`, now.Add(-window), now, id, limit)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	items := []Item{}
	for rows.Next() {
		var v Item
		if err := rows.Scan(&v); err != nil {
			return nil, err
		}
		items = append(items, v)
	}
	return items, rows.Err()
}
