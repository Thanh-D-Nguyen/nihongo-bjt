package httpserver

import (
	"context"
	"strings"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"golang.org/x/text/unicode/norm"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/search"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/vietnamese"
)

// Meilisearch folds Vietnamese tone marks, so "họp" (meeting), "hộp" (box)
// and "hợp" (fit) are one word to it and the meeting words drown in the
// others (report #4). When the learner types tone marks, the words that
// carry exactly those marks are looked up in the canonical projection first;
// the folded search is the fallback when none match.

const (
	// Stream one ordered snapshot in batches. Allow ten times the old
	// substring window for noisy queries, while bounding transfer and
	// tokenization to 20k rows even for a single common accented letter.
	vietnameseBatchSize  = 500
	vietnameseScanBudget = 40 * vietnameseBatchSize
	// vietnameseExactTimeout keeps a slow scan from delaying the folded search.
	vietnameseExactTimeout = 2 * time.Second
)

func escapeLikePattern(s string) string {
	return strings.NewReplacer(`\`, `\\`, `%`, `\%`, `_`, `\_`).Replace(s)
}

// searchExactVietnamese reads the canonical documents whose meaning contains
// the query with its tone marks and ranks them. It returns nil when none match.
func searchExactVietnamese(ctx context.Context, db *pgxpool.Pool, query, scope string) ([]search.SearchResult, error) {
	ctx, cancel := context.WithTimeout(ctx, vietnameseExactTimeout)
	defer cancel()
	needle := strings.ToLower(norm.NFC.String(query))
	rows, err := db.Query(ctx, `
		SELECT id::text, kind, title, reading, description
		FROM reporting.v_content_search_documents
		WHERE ($2 = '' OR kind = $2)
		  AND description ILIKE '%' || $1 || '%'
		ORDER BY (lower(description) = $1) DESC, length(description), kind, title, id
		LIMIT $3`, escapeLikePattern(needle), scope, vietnameseScanBudget)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	batch := make([]search.SearchResult, 0, vietnameseBatchSize)
	var matches []search.SearchResult
	flush := func() {
		matches = append(matches, vietnamese.RankExactMatches(query, batch)...)
		batch = batch[:0]
	}
	for rows.Next() {
		var doc search.SearchResult
		if err := rows.Scan(&doc.ID, &doc.Kind, &doc.Title, &doc.Reading, &doc.Description); err != nil {
			return nil, err
		}
		batch = append(batch, doc)
		if len(batch) == vietnameseBatchSize {
			flush()
			if err := ctx.Err(); err != nil {
				return nil, err
			}
		}
	}
	if err := rows.Err(); err != nil {
		return nil, err
	}
	flush()
	// Stable ranking preserves SQL tie order within and across batches.
	ranked := vietnamese.RankExactMatches(query, matches)
	// The scan completed successfully. A deadline during CPU-only ranking
	// must not turn complete results into a folded-search fallback.
	return ranked, nil
}

func pageSearchResults(results []search.SearchResult, limit, offset int) []search.SearchResult {
	if offset >= len(results) {
		return []search.SearchResult{}
	}
	end := offset + limit
	if end > len(results) {
		end = len(results)
	}
	return results[offset:end]
}
