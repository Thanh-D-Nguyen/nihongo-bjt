package flashcarddeck

import (
	"bytes"
	"context"
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"sort"
	"strings"
	"time"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5"
)

const maxFutureClockSkew = 60 * time.Second

// OptionalString distinguishes an omitted JSON field (Set == false, preserving existing server value)
// from an explicit JSON null or blank string (Set == true, Value == nil, clearing to SQL NULL).
type OptionalString struct {
	Set   bool
	Value *string
}

// UnmarshalJSON records whether the field was explicitly present in JSON.
func (o *OptionalString) UnmarshalJSON(data []byte) error {
	o.Set = true
	trimmed := bytes.TrimSpace(data)
	if bytes.Equal(trimmed, []byte("null")) {
		o.Value = nil
		return nil
	}
	var s string
	if err := json.Unmarshal(trimmed, &s); err != nil {
		return err
	}
	if strings.TrimSpace(s) == "" {
		o.Value = nil
		return nil
	}
	o.Value = &s
	return nil
}

func (o OptionalString) resolve(existing *string) *string {
	if !o.Set {
		return existing
	}
	return o.Value
}

// SyncDeckInput is the payload for PUT /api/flashcards/sync/decks/{deckId}.
type SyncDeckInput struct {
	ClientMutationID    string          `json:"clientMutationId,omitempty"`
	ClientDeckKey       *string         `json:"clientDeckKey,omitempty"`
	TitleVi             string          `json:"titleVi"`
	TitleJa             OptionalString  `json:"titleJa,omitempty"`
	DescriptionVi       OptionalString  `json:"descriptionVi,omitempty"`
	DescriptionJa       OptionalString  `json:"descriptionJa,omitempty"`
	Direction           string          `json:"direction,omitempty"`
	Visibility          string          `json:"visibility,omitempty"`
	UpdatedAt           *time.Time      `json:"updatedAt,omitempty"`
	DeletedAt           *time.Time      `json:"deletedAt,omitempty"`
	BaseServerUpdatedAt *time.Time      `json:"baseServerUpdatedAt,omitempty"`
	Cards               []SyncCardInput `json:"cards,omitempty"`
}

// SyncCardInput is one card entry in PUT /api/flashcards/sync/decks/{deckId}.
type SyncCardInput struct {
	DeckCardID          string         `json:"deckCardId"`
	ClientCardKey       *string        `json:"clientCardKey,omitempty"`
	FrontText           string         `json:"frontText"`
	BackText            string         `json:"backText"`
	Reading             OptionalString `json:"reading,omitempty"`
	Note                OptionalString `json:"note,omitempty"`
	Position            int            `json:"position"`
	PrimaryImageAssetID *string        `json:"primaryImageAssetId,omitempty"`
	RemovePrimaryImage  bool           `json:"removePrimaryImage,omitempty"`
	UpdatedAt           *time.Time     `json:"updatedAt,omitempty"`
	DeletedAt           *time.Time     `json:"deletedAt,omitempty"`
}

// DeckSyncSnapshot is the canonical post-merge representation of a deck and its cards (including tombstones).
type DeckSyncSnapshot struct {
	ID              string             `json:"id"`
	ClientDeckKey   *string            `json:"clientDeckKey,omitempty"`
	TitleVi         string             `json:"titleVi"`
	TitleJa         *string            `json:"titleJa,omitempty"`
	DescriptionVi   *string            `json:"descriptionVi,omitempty"`
	DescriptionJa   *string            `json:"descriptionJa,omitempty"`
	Direction       string             `json:"direction"`
	Visibility      string             `json:"visibility"`
	Status          string             `json:"status"`
	UpdatedAt       time.Time          `json:"updatedAt"`
	ClientUpdatedAt *time.Time         `json:"clientUpdatedAt,omitempty"`
	Cards           []SyncCardSnapshot `json:"cards"`
}

// SyncCardSnapshot is one card (active or soft-deleted tombstone) in DeckSyncSnapshot.
type SyncCardSnapshot struct {
	DeckCardID    string         `json:"deckCardId"`
	CardID        string         `json:"cardId"`
	ClientCardKey *string        `json:"clientCardKey,omitempty"`
	Position      int            `json:"position"`
	FrontText     string         `json:"frontText"`
	BackText      string         `json:"backText"`
	Reading       *string        `json:"reading,omitempty"`
	Note          *string        `json:"note,omitempty"`
	PrimaryImage  *DeckCardImage `json:"primaryImage,omitempty"`
	UpdatedAt     time.Time      `json:"updatedAt"`
	DeletedAt     *time.Time     `json:"deletedAt,omitempty"`
}

// SyncChangesResponse is returned by GET /api/flashcards/sync/changes.
type SyncChangesResponse struct {
	Decks      []DeckSyncSnapshot `json:"decks"`
	NextCursor string             `json:"nextCursor"`
	HasMore    bool               `json:"hasMore"`
}

func clampClientTimestamp(ts *time.Time, serverNow time.Time) time.Time {
	if ts == nil || ts.IsZero() {
		return serverNow
	}
	maxAllowed := serverNow.Add(maxFutureClockSkew)
	if ts.After(maxAllowed) {
		return maxAllowed
	}
	return ts.UTC()
}

func normalizeDeckDirection(raw string) string {
	switch strings.TrimSpace(raw) {
	case "vn_to_jp":
		return "vn_to_jp"
	case "both":
		return "both"
	default:
		return "jp_to_vn"
	}
}

func normalizeSyncVisibility(raw string) string {
	if strings.TrimSpace(raw) == "public" {
		return "public"
	}
	return "private"
}

func trimmedNullableString(p *string) *string {
	if p == nil {
		return nil
	}
	v := strings.TrimSpace(*p)
	if v == "" {
		return nil
	}
	return &v
}

// UpsertSyncDeck performs an idempotent, card-level LWW upsert of a learner-owned deck and its cards.
//
// Clock separation:
//   - updated_at is the server watermark clock (NOW()), used strictly by GET /api/flashcards/sync/changes.
//   - client_updated_at is the clamped client LWW clock (<= serverNow + 60s), used for LWW and edit-wins checks
//     so sequential offline mutations (t0 < t1 < serverNow) never get dropped by server wall-clock time.
//
// Cards already present on the server that are omitted from input.Cards are preserved untouched;
// clients must send deletedAt != nil explicitly to tombstone a card.
func (s *Store) UpsertSyncDeck(ctx context.Context, userID, deckID string, input SyncDeckInput) (*DeckSyncSnapshot, error) {
	parsedDeckID, err := uuid.Parse(deckID)
	if err != nil {
		return nil, fmt.Errorf("%w: deckId must be a valid UUID", ErrInvalidInput)
	}
	deckID = parsedDeckID.String()
	clientDeckKey := trimmedNullableString(input.ClientDeckKey)
	if clientDeckKey != nil && len(*clientDeckKey) > 128 {
		return nil, fmt.Errorf("%w: clientDeckKey exceeds 128 characters", ErrInvalidInput)
	}
	cards := append([]SyncCardInput(nil), input.Cards...)
	seenReqCardIDs := make(map[string]struct{}, len(cards))
	seenReqCardKeys := make(map[string]struct{}, len(cards))
	for i := range cards {
		parsedCardID, err := uuid.Parse(cards[i].DeckCardID)
		if err != nil {
			return nil, fmt.Errorf("%w: card deckCardId must be a valid UUID", ErrInvalidInput)
		}
		cards[i].DeckCardID = parsedCardID.String()
		cards[i].PrimaryImageAssetID = canonicalizeUUIDPtr(cards[i].PrimaryImageAssetID)
		if _, dup := seenReqCardIDs[cards[i].DeckCardID]; dup {
			return nil, fmt.Errorf("%w: duplicate deckCardId in request", ErrInvalidInput)
		}
		seenReqCardIDs[cards[i].DeckCardID] = struct{}{}
		if ck := trimmedNullableString(cards[i].ClientCardKey); ck != nil {
			if len(*ck) > 255 {
				return nil, fmt.Errorf("%w: clientCardKey exceeds 255 characters", ErrInvalidInput)
			}
			if _, dup := seenReqCardKeys[*ck]; dup {
				return nil, fmt.Errorf("%w: duplicate clientCardKey in request", ErrInvalidInput)
			}
			seenReqCardKeys[*ck] = struct{}{}
		}
	}

	ctx, cancel := context.WithTimeout(ctx, 15*time.Second)
	defer cancel()

	tx, err := s.db.Begin(ctx)
	if err != nil {
		return nil, fmt.Errorf("flashcarddeck: begin sync tx: %w", err)
	}
	defer tx.Rollback(ctx)

	// Serialize concurrent initial pushes for the same deckID and simultaneous multi-device
	// merges for the same user in strict two-tier lock order (deckID -> userID, deadlock-free).
	if _, err := tx.Exec(ctx, `SELECT pg_advisory_xact_lock(hashtext('flashcard_sync_deck_id'), hashtext($1))`, deckID); err != nil {
		return nil, fmt.Errorf("flashcarddeck: lock sync deck id: %w", err)
	}
	if _, err := tx.Exec(ctx, `SELECT pg_advisory_xact_lock(hashtext('flashcard_sync_user'), hashtext($1))`, userID); err != nil {
		return nil, fmt.Errorf("flashcarddeck: lock sync user: %w", err)
	}

	serverNow := time.Now().UTC()
	deckClientUpdatedAt := clampClientTimestamp(input.UpdatedAt, serverNow)
	if input.DeletedAt != nil {
		clampedDel := clampClientTimestamp(input.DeletedAt, serverNow)
		if clampedDel.After(deckClientUpdatedAt) {
			deckClientUpdatedAt = clampedDel
		}
	}

	type existingDeckRow struct {
		id              string
		ownerID         *string
		titleVi         string
		titleJa         *string
		descriptionVi   *string
		descriptionJa   *string
		clientDeckKey   *string
		direction       string
		visibility      string
		status          string
		updatedAt       time.Time
		clientUpdatedAt *time.Time
	}

	var existing *existingDeckRow
	var row existingDeckRow
	err = tx.QueryRow(ctx, `SELECT id::text, owner_user_id::text, title_vi, title_ja, description_vi, description_ja,
		client_deck_key, direction, visibility, status, updated_at, client_updated_at
		FROM learning.deck WHERE id = $1 FOR UPDATE`, deckID).Scan(
		&row.id, &row.ownerID, &row.titleVi, &row.titleJa, &row.descriptionVi, &row.descriptionJa,
		&row.clientDeckKey, &row.direction, &row.visibility, &row.status, &row.updatedAt, &row.clientUpdatedAt,
	)
	if err == nil {
		if row.ownerID == nil || *row.ownerID != userID {
			return nil, ErrNotOwner
		}
		existing = &row
	} else if !errors.Is(err, pgx.ErrNoRows) {
		return nil, fmt.Errorf("flashcarddeck: load sync deck: %w", err)
	}

	// If not found by deckId, check by (owner_user_id, client_deck_key) so system decks like
	// "dictionary-saved" merge into one canonical deck across devices.
	if existing == nil && clientDeckKey != nil {
		var keyed existingDeckRow
		kerr := tx.QueryRow(ctx, `SELECT id::text, owner_user_id::text, title_vi, title_ja, description_vi, description_ja,
			client_deck_key, direction, visibility, status, updated_at, client_updated_at
			FROM learning.deck WHERE owner_user_id = $1 AND client_deck_key = $2 AND status <> 'archived' FOR UPDATE`,
			userID, *clientDeckKey).Scan(
			&keyed.id, &keyed.ownerID, &keyed.titleVi, &keyed.titleJa, &keyed.descriptionVi, &keyed.descriptionJa,
			&keyed.clientDeckKey, &keyed.direction, &keyed.visibility, &keyed.status, &keyed.updatedAt, &keyed.clientUpdatedAt,
		)
		if kerr == nil {
			existing = &keyed
		} else if !errors.Is(kerr, pgx.ErrNoRows) {
			return nil, fmt.Errorf("flashcarddeck: lookup deck by client key: %w", kerr)
		}
	}

	targetDeckID := deckID
	hasActiveCardNewerThanArchive := false
	hasActiveCardNewerThanDelete := false
	var maxActiveCardTs time.Time
	existingDeckLWW := time.Time{}
	if existing != nil {
		targetDeckID = existing.id
		existingDeckLWW = existing.updatedAt
		if existing.clientUpdatedAt != nil {
			existingDeckLWW = *existing.clientUpdatedAt
		}
	}
	for _, c := range cards {
		if c.DeletedAt == nil {
			cardTs := clampClientTimestamp(c.UpdatedAt, serverNow)
			if existing != nil && cardTs.After(existingDeckLWW) {
				hasActiveCardNewerThanArchive = true
			}
			if cardTs.After(deckClientUpdatedAt) {
				hasActiveCardNewerThanDelete = true
			}
			if cardTs.After(maxActiveCardTs) {
				maxActiveCardTs = cardTs
			}
		}
	}

	mutated := false
	if existing == nil {
		titleVi := strings.TrimSpace(input.TitleVi)
		if titleVi == "" {
			if input.DeletedAt == nil {
				return nil, fmt.Errorf("%w: titleVi is required", ErrInvalidInput)
			}
			titleVi = "Archived deck"
		}
		direction := normalizeDeckDirection(input.Direction)
		visibility := normalizeSyncVisibility(input.Visibility)
		status := "active"
		insertClientUpdatedAt := deckClientUpdatedAt
		if input.DeletedAt != nil && !hasActiveCardNewerThanDelete {
			status = "archived"
		} else if input.DeletedAt != nil && hasActiveCardNewerThanDelete && maxActiveCardTs.After(insertClientUpdatedAt) {
			insertClientUpdatedAt = maxActiveCardTs
		}
		const insertDeckQ = `INSERT INTO learning.deck
			(id, owner_user_id, title_vi, title_ja, description_vi, description_ja, direction, client_deck_key, visibility, status, updated_at, client_updated_at)
			VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, NOW(), $11)`
		if _, err := tx.Exec(ctx, insertDeckQ,
			targetDeckID, userID, titleVi, input.TitleJa.Value, input.DescriptionVi.Value, input.DescriptionJa.Value,
			direction, clientDeckKey, visibility, status, insertClientUpdatedAt,
		); err != nil {
			return nil, fmt.Errorf("flashcarddeck: insert sync deck: %w", err)
		}
		mutated = true
	} else {
		// Apply deck metadata LWW when incoming client LWW >= existing client LWW, OR edit-wins
		// resurrection when an active card edit is strictly newer than an archived deck.
		// Resurrecting an archived deck strictly requires a newer clock (deckClientUpdatedAt > existingDeckLWW
		// OR hasActiveCardNewerThanArchive) so equal-timestamp retries never resurrect an archive.
		resurrectByCard := existing.status == "archived" && input.DeletedAt == nil && hasActiveCardNewerThanArchive
		resurrectByDeck := existing.status == "archived" && input.DeletedAt == nil && deckClientUpdatedAt.After(existingDeckLWW)
		resurrect := resurrectByCard || resurrectByDeck
		if !deckClientUpdatedAt.Before(existingDeckLWW) || resurrect {
			direction := existing.direction
			if strings.TrimSpace(input.Direction) != "" {
				direction = normalizeDeckDirection(input.Direction)
			}
			visibility := existing.visibility
			if strings.TrimSpace(input.Visibility) != "" {
				visibility = normalizeSyncVisibility(input.Visibility)
			}
			newStatus := existing.status
			if existing.status == "archived" {
				if resurrect {
					newStatus = "active"
				}
			} else {
				// Only block an incoming deck deletion when an active card edit is strictly newer
				// than the deletion timestamp itself (not merely newer than the server's older deck clock).
				if input.DeletedAt != nil && !hasActiveCardNewerThanDelete {
					newStatus = "archived"
				} else if input.DeletedAt == nil {
					newStatus = "active"
				}
			}
			newClientUpdatedAt := existingDeckLWW
			if deckClientUpdatedAt.After(newClientUpdatedAt) {
				newClientUpdatedAt = deckClientUpdatedAt
			}
			if (resurrectByCard || (input.DeletedAt != nil && hasActiveCardNewerThanDelete)) && maxActiveCardTs.After(newClientUpdatedAt) {
				newClientUpdatedAt = maxActiveCardTs
			}

			effectiveTitleVi := existing.titleVi
			if t := strings.TrimSpace(input.TitleVi); t != "" {
				effectiveTitleVi = t
			}
			effectiveTitleJa := input.TitleJa.resolve(existing.titleJa)
			effectiveDescVi := input.DescriptionVi.resolve(existing.descriptionVi)
			effectiveDescJa := input.DescriptionJa.resolve(existing.descriptionJa)
			effectiveClientDeckKey := existing.clientDeckKey
			incomingKeyAssigned := false
			if effectiveClientDeckKey == nil && clientDeckKey != nil {
				effectiveClientDeckKey = clientDeckKey
				incomingKeyAssigned = true
			}

			// Guard against uq_deck_owner_client_key conflict when an active deck would hold a key
			// already claimed by another active deck of the same user.
			if newStatus != "archived" && effectiveClientDeckKey != nil {
				var conflict bool
				if err := tx.QueryRow(ctx, `SELECT EXISTS (
					SELECT 1 FROM learning.deck
					WHERE owner_user_id = $1 AND client_deck_key = $2 AND status <> 'archived' AND id <> $3
				)`, userID, *effectiveClientDeckKey, targetDeckID).Scan(&conflict); err != nil {
					return nil, fmt.Errorf("flashcarddeck: check client_deck_key conflict: %w", err)
				}
				if conflict {
					if incomingKeyAssigned {
						return nil, fmt.Errorf("%w: clientDeckKey already assigned to another active deck", ErrInvalidInput)
					}
					// Stale key on an archived deck being resurrected after another active deck took the key:
					// drop the stale key on the resurrected deck rather than failing with 500.
					effectiveClientDeckKey = nil
				}
			}

			deckChanged := effectiveTitleVi != existing.titleVi ||
				!equalReading(effectiveTitleJa, existing.titleJa) ||
				!equalReading(effectiveDescVi, existing.descriptionVi) ||
				!equalReading(effectiveDescJa, existing.descriptionJa) ||
				direction != existing.direction ||
				visibility != existing.visibility ||
				newStatus != existing.status ||
				!equalReading(effectiveClientDeckKey, existing.clientDeckKey) ||
				newClientUpdatedAt.After(existingDeckLWW)

			if deckChanged {
				if _, err := tx.Exec(ctx, `UPDATE learning.deck
					SET title_vi=$3, title_ja=$4, description_vi=$5, description_ja=$6,
						direction=$7, visibility=$8, status=$9,
						client_deck_key=$10, client_updated_at=$11, updated_at=NOW()
					WHERE id=$1 AND owner_user_id=$2`,
					targetDeckID, userID, effectiveTitleVi, effectiveTitleJa, effectiveDescVi, effectiveDescJa,
					direction, visibility, newStatus, effectiveClientDeckKey, newClientUpdatedAt,
				); err != nil {
					return nil, fmt.Errorf("flashcarddeck: update sync deck: %w", err)
				}
				mutated = true
			}
		}
	}

	// Load all existing deck_card rows (active + tombstoned) for targetDeckID.
	type existingCard struct {
		dcID            string
		cardID          string
		clientCardKey   *string
		position        int
		updatedAt       time.Time
		clientUpdatedAt *time.Time
		deletedAt       *time.Time
		sourceType      string
		sourceID        string
		frontText       string
		backText        string
		reading         *string
		note            *string
		primaryImageID  *string
	}
	existingByID := make(map[string]*existingCard)
	existingByKey := make(map[string]*existingCard)
	desiredPos := make(map[string]int)

	cRows, err := tx.Query(ctx, `SELECT dc.id::text, dc.card_id::text, dc.client_card_key, dc.position, dc.updated_at, dc.client_updated_at, dc.deleted_at,
		fv.source_type, fv.source_id::text, fv.front_text, fv.back_text, fv.reading, fv.note, img.asset_id::text
		FROM learning.deck_card dc
		JOIN learning.flashcard_variant fv ON fv.id = dc.card_id
		LEFT JOIN LATERAL (
			SELECT ml.asset_id FROM learning.card_media_link ml
			WHERE ml.card_id = fv.id AND ml.role = 'primary_image'
			ORDER BY ml.created_at, ml.id LIMIT 1
		) img ON true
		WHERE dc.deck_id = $1 FOR UPDATE OF dc`, targetDeckID)
	if err != nil {
		return nil, fmt.Errorf("flashcarddeck: load sync deck cards: %w", err)
	}
	for cRows.Next() {
		ec := &existingCard{}
		if err := cRows.Scan(&ec.dcID, &ec.cardID, &ec.clientCardKey, &ec.position, &ec.updatedAt, &ec.clientUpdatedAt, &ec.deletedAt,
			&ec.sourceType, &ec.sourceID, &ec.frontText, &ec.backText, &ec.reading, &ec.note, &ec.primaryImageID); err != nil {
			cRows.Close()
			return nil, fmt.Errorf("flashcarddeck: scan sync deck card: %w", err)
		}
		existingByID[ec.dcID] = ec
		if ec.clientCardKey != nil && *ec.clientCardKey != "" {
			existingByKey[*ec.clientCardKey] = ec
		}
		desiredPos[ec.dcID] = ec.position
	}
	if err := cRows.Err(); err != nil {
		cRows.Close()
		return nil, fmt.Errorf("flashcarddeck: iterate sync deck cards: %w", err)
	}
	cRows.Close()

	// Process incoming cards first; only shift/normalize positions when any card actually mutates.
	cardMutated := false
	shifted := false
	ensureShifted := func() error {
		if shifted {
			return nil
		}
		if _, err := tx.Exec(ctx, `UPDATE learning.deck_card SET position = -(position + 1000000) WHERE deck_id = $1 AND deleted_at IS NULL`, targetDeckID); err != nil {
			return fmt.Errorf("flashcarddeck: shift sync card positions: %w", err)
		}
		shifted = true
		return nil
	}

	nextTempPos := -2000000
	for _, item := range cards {
		cardUpdatedAt := clampClientTimestamp(item.UpdatedAt, serverNow)
		var clampedDeletedAt *time.Time
		if item.DeletedAt != nil {
			t := clampClientTimestamp(item.DeletedAt, serverNow)
			clampedDeletedAt = &t
			if t.After(cardUpdatedAt) {
				cardUpdatedAt = t
			}
		}
		clientCardKey := trimmedNullableString(item.ClientCardKey)

		var ex *existingCard
		if found, ok := existingByID[item.DeckCardID]; ok {
			ex = found
		} else if clientCardKey != nil {
			if found, ok := existingByKey[*clientCardKey]; ok {
				ex = found
			}
		}

		if ex == nil {
			// Verify client-supplied deckCardId is not already owned by another deck.
			var foreign bool
			if err := tx.QueryRow(ctx, `SELECT EXISTS (SELECT 1 FROM learning.deck_card WHERE id=$1 AND deck_id<>$2)`, item.DeckCardID, targetDeckID).Scan(&foreign); err != nil {
				return nil, fmt.Errorf("flashcarddeck: verify sync card id: %w", err)
			}
			if foreign {
				return nil, ErrNotOwner
			}
			if clampedDeletedAt != nil {
				// Nothing to tombstone when the card never existed on server.
				continue
			}
			if strings.TrimSpace(item.FrontText) == "" || strings.TrimSpace(item.BackText) == "" {
				return nil, fmt.Errorf("%w: card frontText and backText are required", ErrInvalidInput)
			}
			if err := ensureShifted(); err != nil {
				return nil, err
			}
			var variantID string
			if err := tx.QueryRow(ctx, `INSERT INTO learning.flashcard_variant (source_type, source_id, front_text, back_text, reading, note, status, updated_at)
				VALUES ('custom', $1, $2, $3, $4, $5, 'active', NOW()) RETURNING id::text`,
				targetDeckID, item.FrontText, item.BackText, item.Reading.Value, item.Note.Value,
			).Scan(&variantID); err != nil {
				return nil, fmt.Errorf("flashcarddeck: create sync card variant: %w", err)
			}
			if item.PrimaryImageAssetID != nil && *item.PrimaryImageAssetID != "" {
				if err := setCardImage(ctx, tx, userID, variantID, *item.PrimaryImageAssetID, false); err != nil {
					return nil, err
				}
			}
			tempPos := nextTempPos
			nextTempPos--
			if _, err := tx.Exec(ctx, `INSERT INTO learning.deck_card (id, deck_id, card_id, client_card_key, position, updated_at, client_updated_at, deleted_at)
				VALUES ($1, $2, $3, $4, $5, NOW(), $6, NULL)`,
				item.DeckCardID, targetDeckID, variantID, clientCardKey, tempPos, cardUpdatedAt,
			); err != nil {
				return nil, fmt.Errorf("flashcarddeck: insert sync deck card: %w", err)
			}
			if _, err := tx.Exec(ctx, `INSERT INTO learning.user_flashcard (user_id, card_id, state, due_at, updated_at)
				VALUES ($1, $2, 'new', NOW(), NOW()) ON CONFLICT (user_id, card_id) DO NOTHING`,
				userID, variantID,
			); err != nil {
				return nil, fmt.Errorf("flashcarddeck: create sync user flashcard: %w", err)
			}
			tsCopy := cardUpdatedAt
			newEC := &existingCard{
				dcID:            item.DeckCardID,
				cardID:          variantID,
				clientCardKey:   clientCardKey,
				position:        item.Position,
				updatedAt:       serverNow,
				clientUpdatedAt: &tsCopy,
				sourceType:      "custom",
				sourceID:        targetDeckID,
				frontText:       item.FrontText,
				backText:        item.BackText,
				reading:         item.Reading.Value,
				note:            item.Note.Value,
				primaryImageID:  item.PrimaryImageAssetID,
			}
			existingByID[item.DeckCardID] = newEC
			if clientCardKey != nil {
				existingByKey[*clientCardKey] = newEC
			}
			desiredPos[item.DeckCardID] = item.Position
			cardMutated = true
			continue
		}

		// Existing card matched: compare incoming client LWW clock against stored client LWW clock.
		existingCardLWW := ex.updatedAt
		if ex.clientUpdatedAt != nil {
			existingCardLWW = *ex.clientUpdatedAt
		}
		if ex.deletedAt != nil && clampedDeletedAt == nil {
			// Resurrecting a tombstoned card strictly requires a newer clock than both the tombstone
			// and the stored LWW clock (equal timestamp does not resurrect).
			if !cardUpdatedAt.After(*ex.deletedAt) || !cardUpdatedAt.After(existingCardLWW) {
				continue
			}
		} else if cardUpdatedAt.Before(existingCardLWW) {
			continue
		}

		if clampedDeletedAt != nil {
			if ex.deletedAt != nil && !cardUpdatedAt.After(existingCardLWW) {
				// Already tombstoned at same or newer client timestamp: idempotent no-op.
				continue
			}
			if err := ensureShifted(); err != nil {
				return nil, err
			}
			tempPos := nextTempPos
			nextTempPos--
			if _, err := tx.Exec(ctx, `UPDATE learning.deck_card SET deleted_at = $3, position = $4, client_updated_at = $5, updated_at = NOW() WHERE id = $1 AND deck_id = $2`,
				ex.dcID, targetDeckID, *clampedDeletedAt, tempPos, cardUpdatedAt); err != nil {
				return nil, fmt.Errorf("flashcarddeck: tombstone sync card: %w", err)
			}
			ex.deletedAt = clampedDeletedAt
			tsCopy := cardUpdatedAt
			ex.clientUpdatedAt = &tsCopy
			cardMutated = true
			continue
		}

		// Active update / resurrection.
		if clientCardKey != nil && ex.clientCardKey == nil {
			if other, taken := existingByKey[*clientCardKey]; taken && other.dcID != ex.dcID {
				return nil, fmt.Errorf("%w: clientCardKey already assigned to another card in deck", ErrInvalidInput)
			}
		}
		front := item.FrontText
		if strings.TrimSpace(front) == "" {
			front = ex.frontText
		}
		back := item.BackText
		if strings.TrimSpace(back) == "" {
			back = ex.backText
		}
		reading := item.Reading.resolve(ex.reading)
		note := item.Note.resolve(ex.note)

		newImgID := ex.primaryImageID
		imageChanged := false
		if item.RemovePrimaryImage {
			if ex.primaryImageID != nil {
				imageChanged = true
			}
			newImgID = nil
		} else if item.PrimaryImageAssetID != nil && *item.PrimaryImageAssetID != "" {
			if ex.primaryImageID == nil || *ex.primaryImageID != *item.PrimaryImageAssetID {
				imageChanged = true
			}
			newImgID = item.PrimaryImageAssetID
		}

		contentChanged := front != ex.frontText || back != ex.backText || !equalReading(reading, ex.reading) || !equalReading(note, ex.note) || imageChanged
		stateChanged := ex.deletedAt != nil || desiredPos[ex.dcID] != item.Position || (clientCardKey != nil && ex.clientCardKey == nil)
		if !contentChanged && !stateChanged && !cardUpdatedAt.After(existingCardLWW) {
			// Exact idempotent retry of unchanged card: skip mutation.
			continue
		}

		if err := ensureShifted(); err != nil {
			return nil, err
		}

		targetCardID := ex.cardID
		var shared bool
		if err := tx.QueryRow(ctx, `SELECT EXISTS (SELECT 1 FROM learning.deck_card WHERE card_id=$1 AND deck_id<>$2 AND deleted_at IS NULL)`,
			ex.cardID, targetDeckID).Scan(&shared); err != nil {
			return nil, fmt.Errorf("flashcarddeck: check sync shared card: %w", err)
		}
		if ex.sourceType == "custom" && ex.sourceID == targetDeckID && !shared {
			if contentChanged || ex.deletedAt != nil {
				if _, err := tx.Exec(ctx, `UPDATE learning.flashcard_variant
					SET front_text=$2, back_text=$3, reading=$4, note=$5, status='active', updated_at=NOW()
					WHERE id=$1`,
					targetCardID, front, back, reading, note,
				); err != nil {
					return nil, fmt.Errorf("flashcarddeck: update sync card variant: %w", err)
				}
			}
			if imageChanged {
				if newImgID == nil {
					if _, err := tx.Exec(ctx, `DELETE FROM learning.card_media_link WHERE card_id=$1 AND role='primary_image'`, targetCardID); err != nil {
						return nil, fmt.Errorf("flashcarddeck: remove sync card image: %w", err)
					}
				} else if err := setCardImage(ctx, tx, userID, targetCardID, *newImgID, false); err != nil {
					return nil, err
				}
			}
		} else if contentChanged {
			// Fork canonical/shared variant while preserving deck_card.id, primaryImage (if retained), and SRS progress.
			if err := tx.QueryRow(ctx, `INSERT INTO learning.flashcard_variant (source_type, source_id, front_text, back_text, reading, note, status, updated_at)
				VALUES ('custom', $1, $2, $3, $4, $5, 'active', NOW()) RETURNING id::text`,
				targetDeckID, front, back, reading, note,
			).Scan(&targetCardID); err != nil {
				return nil, fmt.Errorf("flashcarddeck: fork sync card variant: %w", err)
			}
			if newImgID != nil {
				retained := !imageChanged && ex.primaryImageID != nil && *newImgID == *ex.primaryImageID
				if err := setCardImage(ctx, tx, userID, targetCardID, *newImgID, retained); err != nil {
					return nil, err
				}
			}
			if err := copyReviewProgress(ctx, tx, userID, ex.cardID, targetCardID); err != nil {
				return nil, err
			}
			if _, err := tx.Exec(ctx, `INSERT INTO learning.user_flashcard (user_id, card_id, state, due_at, updated_at)
				VALUES ($1, $2, 'new', NOW(), NOW()) ON CONFLICT (user_id, card_id) DO NOTHING`,
				userID, targetCardID,
			); err != nil {
				return nil, fmt.Errorf("flashcarddeck: ensure forked user flashcard: %w", err)
			}
		}

		tempPos := nextTempPos
		nextTempPos--
		if _, err := tx.Exec(ctx, `UPDATE learning.deck_card
			SET card_id=$2, client_card_key=COALESCE(client_card_key, $3), position=$4, deleted_at=NULL, client_updated_at=$5, updated_at=NOW()
			WHERE id=$1 AND deck_id=$6`,
			ex.dcID, targetCardID, clientCardKey, tempPos, cardUpdatedAt, targetDeckID,
		); err != nil {
			return nil, fmt.Errorf("flashcarddeck: update sync deck card: %w", err)
		}
		ex.cardID = targetCardID
		ex.deletedAt = nil
		if ex.clientCardKey == nil && clientCardKey != nil {
			ex.clientCardKey = clientCardKey
			existingByKey[*clientCardKey] = ex
		}
		tsCopy := cardUpdatedAt
		ex.clientUpdatedAt = &tsCopy
		ex.frontText = front
		ex.backText = back
		ex.reading = reading
		ex.note = note
		ex.primaryImageID = newImgID
		desiredPos[ex.dcID] = item.Position
		cardMutated = true
	}

	if shifted {
		// Normalize positions of all active cards deterministically (0, 1, 2, ...).
		type sortableCard struct {
			id        string
			pos       int
			updatedAt time.Time
		}
		var activeCards []sortableCard
		for _, ec := range existingByID {
			if ec.deletedAt != nil {
				continue
			}
			activeCards = append(activeCards, sortableCard{
				id:        ec.dcID,
				pos:       desiredPos[ec.dcID],
				updatedAt: ec.updatedAt,
			})
		}
		sort.Slice(activeCards, func(i, j int) bool {
			if activeCards[i].pos != activeCards[j].pos {
				return activeCards[i].pos < activeCards[j].pos
			}
			if !activeCards[i].updatedAt.Equal(activeCards[j].updatedAt) {
				return activeCards[i].updatedAt.Before(activeCards[j].updatedAt)
			}
			return activeCards[i].id < activeCards[j].id
		})
		for i, ac := range activeCards {
			if _, err := tx.Exec(ctx, `UPDATE learning.deck_card SET position=$2 WHERE id=$1 AND deck_id=$3`, ac.id, i, targetDeckID); err != nil {
				return nil, fmt.Errorf("flashcarddeck: normalize sync card position: %w", err)
			}
		}
	}

	if mutated || cardMutated {
		if _, err := tx.Exec(ctx, `UPDATE learning.deck SET updated_at = NOW() WHERE id = $1 AND owner_user_id = $2`, targetDeckID, userID); err != nil {
			return nil, fmt.Errorf("flashcarddeck: touch sync deck updated_at: %w", err)
		}
		if err := archiveOrphanedCustomCards(ctx, tx, targetDeckID); err != nil {
			return nil, err
		}
	}

	snapshot, err := loadDeckSyncSnapshotTx(ctx, tx, userID, targetDeckID)
	if err != nil {
		return nil, err
	}
	if err := tx.Commit(ctx); err != nil {
		return nil, fmt.Errorf("flashcarddeck: commit sync deck: %w", err)
	}
	return snapshot, nil
}

func loadDeckSyncSnapshotTx(ctx context.Context, tx pgx.Tx, userID, deckID string) (*DeckSyncSnapshot, error) {
	var snap DeckSyncSnapshot
	const deckQ = `SELECT d.id::text, d.client_deck_key, d.title_vi, d.title_ja, d.description_vi, d.description_ja,
		d.direction, d.visibility, d.status, d.updated_at, d.client_updated_at
		FROM learning.deck d WHERE d.id = $1 AND d.owner_user_id = $2`
	if err := tx.QueryRow(ctx, deckQ, deckID, userID).Scan(
		&snap.ID, &snap.ClientDeckKey, &snap.TitleVi, &snap.TitleJa, &snap.DescriptionVi, &snap.DescriptionJa,
		&snap.Direction, &snap.Visibility, &snap.Status, &snap.UpdatedAt, &snap.ClientUpdatedAt,
	); err != nil {
		return nil, fmt.Errorf("flashcarddeck: reload sync snapshot: %w", err)
	}
	snap.UpdatedAt = snap.UpdatedAt.UTC()
	if snap.ClientUpdatedAt != nil {
		u := snap.ClientUpdatedAt.UTC()
		snap.ClientUpdatedAt = &u
	}
	snap.Cards = []SyncCardSnapshot{}
	const cardsQ = `SELECT dc.id::text, dc.card_id::text, dc.client_card_key, dc.position, COALESCE(dc.client_updated_at, dc.updated_at), dc.deleted_at,
		fv.front_text, fv.back_text, fv.reading, fv.note,
		img.id::text, img.mime_type, img.status, img.provider, img.provenance, img.rights_status
		FROM learning.deck_card dc
		JOIN learning.flashcard_variant fv ON fv.id = dc.card_id
		LEFT JOIN LATERAL (
			SELECT a.id, a.mime_type, a.status, a.provider, a.provenance, a.rights_status
			FROM learning.card_media_link ml JOIN media.asset a ON a.id = ml.asset_id
			WHERE ml.card_id = fv.id AND ml.role = 'primary_image'
			  AND ((a.status = 'active' AND a.rights_status = 'cleared') OR (a.status IN ('active', 'pending_review') AND a.rights_status = 'pending_review' AND a.owner_user_id = $2))
			ORDER BY ml.created_at, ml.id LIMIT 1
		) img ON true
		WHERE dc.deck_id = $1
		ORDER BY (dc.deleted_at IS NOT NULL) ASC, dc.position ASC, dc.id ASC`
	rows, err := tx.Query(ctx, cardsQ, deckID, userID)
	if err != nil {
		return nil, fmt.Errorf("flashcarddeck: load sync snapshot cards: %w", err)
	}
	defer rows.Close()
	for rows.Next() {
		c, err := scanSyncCardRow(rows)
		if err != nil {
			return nil, err
		}
		snap.Cards = append(snap.Cards, c)
	}
	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("flashcarddeck: iterate sync snapshot cards: %w", err)
	}
	return &snap, nil
}

func scanSyncCardRow(rows pgx.Rows) (SyncCardSnapshot, error) {
	var c SyncCardSnapshot
	var imageID, mimeType, status, provider, rightsStatus *string
	var provenance []byte
	if err := rows.Scan(
		&c.DeckCardID, &c.CardID, &c.ClientCardKey, &c.Position, &c.UpdatedAt, &c.DeletedAt,
		&c.FrontText, &c.BackText, &c.Reading, &c.Note,
		&imageID, &mimeType, &status, &provider, &provenance, &rightsStatus,
	); err != nil {
		return SyncCardSnapshot{}, fmt.Errorf("flashcarddeck: scan sync card: %w", err)
	}
	c.UpdatedAt = c.UpdatedAt.UTC()
	if c.DeletedAt != nil {
		d := c.DeletedAt.UTC()
		c.DeletedAt = &d
	}
	if imageID != nil {
		c.PrimaryImage = &DeckCardImage{AssetID: *imageID, MimeType: *mimeType}
		if *status == "active" && *rightsStatus == "cleared" {
			u := "/api/media/" + *imageID + "/stream"
			c.PrimaryImage.ReadURL = &u
		}
		PopulateSelectedImage(c.PrimaryImage, *provider, provenance)
		if *rightsStatus == "pending_review" && *provider != "unsplash" && (*provider == "local" || c.PrimaryImage.Provider != "") {
			u := "/api/media/" + *imageID + "/private-preview"
			c.PrimaryImage.ReadURL = &u
		}
	}
	return c, nil
}

func encodeDeckSyncCursor(updatedAt time.Time, id string) string {
	raw := updatedAt.UTC().Format(time.RFC3339Nano) + "|" + id
	return base64.RawURLEncoding.EncodeToString([]byte(raw))
}

func decodeDeckSyncCursor(cursor string) (*time.Time, *string, error) {
	if strings.TrimSpace(cursor) == "" {
		return nil, nil, nil
	}
	decoded, err := base64.RawURLEncoding.DecodeString(cursor)
	if err != nil {
		return nil, nil, fmt.Errorf("%w: invalid cursor encoding", ErrInvalidInput)
	}
	parts := strings.SplitN(string(decoded), "|", 2)
	if len(parts) != 2 {
		return nil, nil, fmt.Errorf("%w: invalid cursor format", ErrInvalidInput)
	}
	ts, err := time.Parse(time.RFC3339Nano, parts[0])
	if err != nil {
		return nil, nil, fmt.Errorf("%w: invalid cursor timestamp", ErrInvalidInput)
	}
	if _, err := uuid.Parse(parts[1]); err != nil {
		return nil, nil, fmt.Errorf("%w: invalid cursor deck id", ErrInvalidInput)
	}
	id := parts[1]
	return &ts, &id, nil
}

// PullSyncChanges returns learner-owned decks (including archived tombstones and soft-deleted cards)
// updated after the opaque (updated_at, id) watermark cursor.
func (s *Store) PullSyncChanges(ctx context.Context, userID, cursor string, limit int) (*SyncChangesResponse, error) {
	cursorTime, cursorID, err := decodeDeckSyncCursor(cursor)
	if err != nil {
		return nil, err
	}
	if limit <= 0 {
		limit = 50
	} else if limit > 100 {
		limit = 100
	}

	ctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()

	const decksQ = `SELECT d.id::text, d.client_deck_key, d.title_vi, d.title_ja, d.description_vi, d.description_ja,
		d.direction, d.visibility, d.status, d.updated_at, d.client_updated_at
		FROM learning.deck d
		WHERE d.owner_user_id = $1
		  AND ($2::timestamptz IS NULL OR (d.updated_at, d.id) > ($2::timestamptz, $3::uuid))
		ORDER BY d.updated_at ASC, d.id ASC
		LIMIT $4`
	rows, err := s.db.Query(ctx, decksQ, userID, cursorTime, cursorID, limit+1)
	if err != nil {
		return nil, fmt.Errorf("flashcarddeck: pull sync decks: %w", err)
	}
	defer rows.Close()

	decks := make([]DeckSyncSnapshot, 0)
	for rows.Next() {
		var d DeckSyncSnapshot
		if err := rows.Scan(
			&d.ID, &d.ClientDeckKey, &d.TitleVi, &d.TitleJa, &d.DescriptionVi, &d.DescriptionJa,
			&d.Direction, &d.Visibility, &d.Status, &d.UpdatedAt, &d.ClientUpdatedAt,
		); err != nil {
			return nil, fmt.Errorf("flashcarddeck: scan pull sync deck: %w", err)
		}
		d.UpdatedAt = d.UpdatedAt.UTC()
		if d.ClientUpdatedAt != nil {
			u := d.ClientUpdatedAt.UTC()
			d.ClientUpdatedAt = &u
		}
		d.Cards = []SyncCardSnapshot{}
		decks = append(decks, d)
	}
	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("flashcarddeck: iterate pull sync decks: %w", err)
	}

	hasMore := false
	if len(decks) > limit {
		hasMore = true
		decks = decks[:limit]
	}

	if len(decks) > 0 {
		deckIDs := make([]string, len(decks))
		idxByDeck := make(map[string]int, len(decks))
		for i, d := range decks {
			deckIDs[i] = d.ID
			idxByDeck[d.ID] = i
		}
		const batchCardsQ = `SELECT dc.deck_id::text, dc.id::text, dc.card_id::text, dc.client_card_key, dc.position, COALESCE(dc.client_updated_at, dc.updated_at), dc.deleted_at,
			fv.front_text, fv.back_text, fv.reading, fv.note,
			img.id::text, img.mime_type, img.status, img.provider, img.provenance, img.rights_status
			FROM learning.deck_card dc
			JOIN learning.flashcard_variant fv ON fv.id = dc.card_id
			LEFT JOIN LATERAL (
				SELECT a.id, a.mime_type, a.status, a.provider, a.provenance, a.rights_status
				FROM learning.card_media_link ml JOIN media.asset a ON a.id = ml.asset_id
				WHERE ml.card_id = fv.id AND ml.role = 'primary_image'
				  AND ((a.status = 'active' AND a.rights_status = 'cleared') OR (a.status IN ('active', 'pending_review') AND a.rights_status = 'pending_review' AND a.owner_user_id = $2))
				ORDER BY ml.created_at, ml.id LIMIT 1
			) img ON true
			WHERE dc.deck_id = ANY($1::uuid[])
			ORDER BY dc.deck_id ASC, (dc.deleted_at IS NOT NULL) ASC, dc.position ASC, dc.id ASC`
		cRows, err := s.db.Query(ctx, batchCardsQ, deckIDs, userID)
		if err != nil {
			return nil, fmt.Errorf("flashcarddeck: load pull sync cards: %w", err)
		}
		defer cRows.Close()
		for cRows.Next() {
			var dID string
			var c SyncCardSnapshot
			var imageID, mimeType, status, provider, rightsStatus *string
			var provenance []byte
			if err := cRows.Scan(
				&dID, &c.DeckCardID, &c.CardID, &c.ClientCardKey, &c.Position, &c.UpdatedAt, &c.DeletedAt,
				&c.FrontText, &c.BackText, &c.Reading, &c.Note,
				&imageID, &mimeType, &status, &provider, &provenance, &rightsStatus,
			); err != nil {
				return nil, fmt.Errorf("flashcarddeck: scan pull sync card: %w", err)
			}
			c.UpdatedAt = c.UpdatedAt.UTC()
			if c.DeletedAt != nil {
				d := c.DeletedAt.UTC()
				c.DeletedAt = &d
			}
			if imageID != nil {
				c.PrimaryImage = &DeckCardImage{AssetID: *imageID, MimeType: *mimeType}
				if *status == "active" && *rightsStatus == "cleared" {
					u := "/api/media/" + *imageID + "/stream"
					c.PrimaryImage.ReadURL = &u
				}
				PopulateSelectedImage(c.PrimaryImage, *provider, provenance)
				if *rightsStatus == "pending_review" && *provider != "unsplash" && (*provider == "local" || c.PrimaryImage.Provider != "") {
					u := "/api/media/" + *imageID + "/private-preview"
					c.PrimaryImage.ReadURL = &u
				}
			}
			if idx, ok := idxByDeck[dID]; ok {
				decks[idx].Cards = append(decks[idx].Cards, c)
			}
		}
		if err := cRows.Err(); err != nil {
			return nil, fmt.Errorf("flashcarddeck: iterate pull sync cards: %w", err)
		}
	}

	nextCursor := cursor
	if len(decks) > 0 {
		last := decks[len(decks)-1]
		nextCursor = encodeDeckSyncCursor(last.UpdatedAt, last.ID)
	}
	return &SyncChangesResponse{
		Decks:      decks,
		NextCursor: nextCursor,
		HasMore:    hasMore,
	}, nil
}
