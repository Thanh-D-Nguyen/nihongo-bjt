package newsfeed

import (
	"context"
	"crypto/sha256"
	"errors"
	"fmt"
	"log/slog"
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
func sources(e entry, t topic, signals []entry) []Source {
	list := []Source{e.Source}
	for _, s := range signals {
		if s.Name != nhk || s.PublishedAt.Sub(e.PublishedAt).Abs() > 24*time.Hour {
			continue
		}
		for _, k := range strings.Split(t.match, "|") {
			if k != "税" && strings.Contains(e.headline, k) && strings.Contains(s.headline, k) {
				return append(list, s.Source)
			}
		}
	}
	return list
}

func Sync(ctx context.Context, db *pgxpool.Pool, log *slog.Logger, cfg shiballm.Config) (int, error) {
	now := time.Now()
	var entries, signals []entry
	var errs []error
	for _, f := range feeds(now) {
		rows, err := f.fetch(ctx)
		if err != nil {
			errs = append(errs, fmt.Errorf("%s: %w", f.endpoint, err))
			continue
		}
		for _, e := range rows {
			if e.PublishedAt.Before(now.Add(-window)) || e.PublishedAt.After(now) {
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
		t := classify(e.headline)
		if t == nil {
			continue
		}
		id := fmt.Sprintf("%x", sha256.Sum256([]byte(e.Name+"\n"+e.URL)))
		if seen[id] {
			continue
		}
		seen[id] = true
		refs := sources(e, *t, signals)
		q, ok := quality(refs)
		if !ok {
			continue
		}
		var item Item
		err := db.QueryRow(ctx, "SELECT payload FROM content.news_item WHERE id=$1 AND published_at=$2", id, e.PublishedAt).Scan(&item)
		if err != nil && !errors.Is(err, pgx.ErrNoRows) {
			return count, err
		}
		if item.ID == "" || (client != nil && item.Synthesis != "ai") {
			item.Copy, item.Synthesis, err = t.synthesize(ctx, client, e)
			if err != nil {
				log.Warn("news template fallback", "id", id, "error", err)
			}
		}
		item.ID = id
		item.Category = t.category
		item.PublishedAt = e.PublishedAt
		item.Sources = refs
		item.QC = q
		_, err = db.Exec(ctx, `INSERT INTO content.news_item (id,published_at,payload) VALUES ($1,$2,$3)
 ON CONFLICT (id) DO UPDATE SET published_at=excluded.published_at,payload=excluded.payload
 WHERE news_item.published_at<=excluded.published_at AND news_item.payload IS DISTINCT FROM excluded.payload`, id, e.PublishedAt, item)
		if err != nil {
			return count, err
		}
		count++
	}
	return count, errors.Join(errs...)
}

func Read(ctx context.Context, db *pgxpool.Pool, now time.Time, id string, limit int) ([]Item, error) {
	if db == nil {
		return nil, errors.New("news database unavailable")
	}
	rows, err := db.Query(ctx, `SELECT payload FROM content.news_item WHERE published_at BETWEEN $1 AND $2 AND ($3::text='' OR id=$3) ORDER BY published_at DESC,id LIMIT $4`, now.Add(-window), now, id, limit)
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
