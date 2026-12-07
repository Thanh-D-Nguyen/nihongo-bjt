package httpserver

import (
	"encoding/json"
	"log/slog"
	"net/http"

	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
)

// listKanjiGroupsHandler implements GET /api/content/kanji/groups.
// Public route — kanji theme groups with card-ready members for the
// illustrated thematic card grid (Phase 1). One call builds the whole page:
// groups ordered by sort_order/day_index, members by position.
//
// CardReading is the editorial per-card reading from kanji_group_member
// (SPEC 3.2); onyomi/kunyomi are included so clients can fall back to the
// first listed reading when cardReading is null. Radical is the first
// KanjiComponent character (lowest position) and powers the Phase 1
// typographic illustration placeholder (SPEC 6.1); it is null when the
// kanji has no component rows. IllustrationURL prioritizes original self-hosted
// artwork (content.kanji.image_path) over temporary Fluent Emoji 3D placeholders
// stored on kanji_group_member, and is omitted when neither resolves so older
// clients are unaffected and newer ones fall back to the placeholder.
func listKanjiGroupsHandler(db *pgxpool.Pool, logger *slog.Logger) http.HandlerFunc {
	return listKanjiGroupsHandlerWithConfig(db, nil, logger)
}

func listKanjiGroupsHandlerWithConfig(db *pgxpool.Pool, cfg *config.Config, logger *slog.Logger) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		type Card struct {
			ID                  string  `json:"id"`
			Character           string  `json:"character"`
			Position            int     `json:"position"`
			CardReading         *string `json:"cardReading,omitempty"`
			GlossVi             *string `json:"glossVi,omitempty"`
			MeaningVi           *string `json:"meaningVi,omitempty"`
			Onyomi              *string `json:"onyomi,omitempty"`
			Kunyomi             *string `json:"kunyomi,omitempty"`
			IllustrationAssetID *string `json:"illustrationAssetId,omitempty"`
			IllustrationURL     *string `json:"illustrationUrl,omitempty"`
			Level               *int    `json:"level,omitempty"`
			Radical             *string `json:"radical,omitempty"`
		}
		type Group struct {
			ID       string  `json:"id"`
			Slug     string  `json:"slug"`
			TitleVi  string  `json:"titleVi"`
			TitleJa  *string `json:"titleJa,omitempty"`
			DayIndex int     `json:"dayIndex"`
			Members  []Card  `json:"members"`
		}

		const groupQuery = `SELECT id::text, slug, title_vi, title_ja, day_index
			FROM content.kanji_theme_group
			WHERE status = 'active'
			ORDER BY sort_order ASC, day_index ASC`
		groupRows, err := db.Query(r.Context(), groupQuery)
		if err != nil {
			logger.Error("list kanji groups", "error", err)
			writeJSONError(w, "internal error", http.StatusInternalServerError)
			return
		}
		defer groupRows.Close()

		groups := []Group{}
		groupIndex := map[string]int{}
		for groupRows.Next() {
			var g Group
			if err := groupRows.Scan(&g.ID, &g.Slug, &g.TitleVi, &g.TitleJa, &g.DayIndex); err != nil {
				logger.Error("scan kanji group", "error", err)
				writeJSONError(w, "internal error", http.StatusInternalServerError)
				return
			}
			g.Members = []Card{}
			groupIndex[g.ID] = len(groups)
			groups = append(groups, g)
		}
		if err := groupRows.Err(); err != nil {
			logger.Error("iterate kanji groups", "error", err)
			writeJSONError(w, "internal error", http.StatusInternalServerError)
			return
		}
		groupRows.Close()

		if len(groups) > 0 {
			const memberQuery = `SELECT m.group_id::text, k.id::text, k.character, m.position,
					m.card_reading, m.gloss_vi, k.meaning_vi, k.onyomi, k.kunyomi,
					m.illustration_asset_id, k.image_path, k.level,
					(SELECT c.character FROM content.kanji_component c
					 WHERE c.kanji_id = k.id ORDER BY c.position ASC LIMIT 1) AS radical
				FROM content.kanji_group_member m
				JOIN content.kanji_theme_group g ON g.id = m.group_id AND g.status = 'active'
				JOIN content.kanji k ON k.id = m.kanji_id AND k.status = 'active'
				ORDER BY m.position ASC`
			memberRows, err := db.Query(r.Context(), memberQuery)
			if err != nil {
				logger.Error("list kanji group members", "error", err)
				writeJSONError(w, "internal error", http.StatusInternalServerError)
				return
			}
			defer memberRows.Close()
			baseURL := kanjiIllustrationBaseURL(cfg)
			for memberRows.Next() {
				var groupID string
				var card Card
				var imagePath *string
				if err := memberRows.Scan(&groupID, &card.ID, &card.Character, &card.Position,
					&card.CardReading, &card.GlossVi, &card.MeaningVi, &card.Onyomi, &card.Kunyomi,
					&card.IllustrationAssetID, &imagePath, &card.Level, &card.Radical); err != nil {
					logger.Error("scan kanji group member", "error", err)
					writeJSONError(w, "internal error", http.StatusInternalServerError)
					return
				}
				card.IllustrationURL = resolveKanjiIllustrationURL(card.Character, imagePath, card.IllustrationAssetID, baseURL)
				if idx, ok := groupIndex[groupID]; ok {
					groups[idx].Members = append(groups[idx].Members, card)
				}
			}
			if err := memberRows.Err(); err != nil {
				logger.Error("iterate kanji group members", "error", err)
				writeJSONError(w, "internal error", http.StatusInternalServerError)
				return
			}
		}

		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_ = json.NewEncoder(w).Encode(groups)
	}
}
