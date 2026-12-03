package flashcardreview

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"fmt"
	"strings"
	"time"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5"
)

// ComputeCardContentVersion computes the deterministic 64-character lowercase SHA-256 hex digest
// of front + "\x1f" + reading + "\x1f" + back, matching iOS StudyCard.contentVersion identically.
func ComputeCardContentVersion(frontText, reading, backText string) string {
	joined := frontText + "\x1f" + reading + "\x1f" + backText
	sum := sha256.Sum256([]byte(joined))
	return hex.EncodeToString(sum[:])
}

const (
	// SyncVersion is the current multi-device flashcard sync protocol version.
	SyncVersion = 2
	// MaxBatchItems is the maximum number of items accepted per batch review or attempt push.
	MaxBatchItems = 100
	// MaxSyncAgeDays is the oldest review timestamp accepted during historical backfill sync.
	MaxSyncAgeDays = 3650
	// maxFutureReviewSkew caps client clock skew into the future.
	maxFutureReviewSkew = 60 * time.Second
)

// SyncCapabilities is returned by GET /api/flashcards/reviews/sync-capabilities.
// Field names match FlashcardApp's BJTReviewSyncCapabilitiesDTO (IOSK-18) plus P1 extensions.
type SyncCapabilities struct {
	SyncVersion        int    `json:"syncVersion"`
	IdempotentBatch    bool   `json:"idempotentBatch"`
	DeckCardIdentity   bool   `json:"deckCardIdentity"`
	AttemptLogPull     bool   `json:"attemptLogPull"`
	DeckDeltaSync      bool   `json:"deckDeltaSync"`
	SchedulerAlgorithm string `json:"schedulerAlgorithm"`
	MaxItems           int    `json:"maxItems"`
	MaxAgeDays         int    `json:"maxAgeDays"`
}

// DefaultSyncCapabilities returns the server's advertised flashcard sync capabilities.
func DefaultSyncCapabilities() SyncCapabilities {
	return SyncCapabilities{
		SyncVersion:        SyncVersion,
		IdempotentBatch:    true,
		DeckCardIdentity:   true,
		AttemptLogPull:     true,
		DeckDeltaSync:      true,
		SchedulerAlgorithm: FSRS6Algorithm,
		MaxItems:           MaxBatchItems,
		MaxAgeDays:         MaxSyncAgeDays,
	}
}

// ReviewAttemptInput is one item in POST /api/flashcards/reviews/attempts:batch.
type ReviewAttemptInput struct {
	ClientMutationID string     `json:"clientMutationId"`
	DeckCardID       string     `json:"deckCardId"`
	Skill            string     `json:"skill,omitempty"`
	Result           string     `json:"result"`
	Hints            []string   `json:"hints,omitempty"`
	ContentVersion   string     `json:"contentVersion,omitempty"`
	ElapsedMs        *int       `json:"elapsedMs,omitempty"`
	AnsweredAt       *time.Time `json:"answeredAt,omitempty"`
}

// ReviewAttemptBatchResult is the per-item outcome for POST /api/flashcards/reviews/attempts:batch.
type ReviewAttemptBatchResult struct {
	ClientMutationID string `json:"clientMutationId"`
	OK               bool   `json:"ok"`
	Status           string `json:"status,omitempty"`
	ServerSeq        int64  `json:"serverSeq,omitempty"`
	Error            string `json:"error,omitempty"`
}

// ReviewAttemptRecord is one item returned by GET /api/flashcards/reviews/attempts.
type ReviewAttemptRecord struct {
	ServerSeq        int64     `json:"serverSeq"`
	ClientMutationID string    `json:"clientMutationId"`
	DeckID           string    `json:"deckId"`
	DeckCardID       string    `json:"deckCardId"`
	ClientDeckKey    *string   `json:"clientDeckKey,omitempty"`
	ClientCardKey    *string   `json:"clientCardKey,omitempty"`
	Skill            string    `json:"skill"`
	Result           string    `json:"result"`
	Hints            []string  `json:"hints"`
	ContentVersion   string    `json:"contentVersion"`
	ElapsedMs        *int      `json:"elapsedMs,omitempty"`
	AnsweredAt       time.Time `json:"answeredAt"`
}

// PullAttemptsResponse is returned by GET /api/flashcards/reviews/attempts.
type PullAttemptsResponse struct {
	Items   []ReviewAttemptRecord `json:"items"`
	LastSeq int64                 `json:"lastSeq"`
	HasMore bool                  `json:"hasMore"`
}

func skillForAttemptResult(result string) (string, bool) {
	switch result {
	case "correct", "incorrect":
		return "recognition", true
	case "remembered", "needsReview":
		return "selfRecall", true
	case "typedCorrect", "typedIncorrect":
		return "typedRecall", true
	default:
		return "", false
	}
}

func validateReviewTimestamp(ts *time.Time, now time.Time) (time.Time, error) {
	if ts == nil || ts.IsZero() {
		return now, nil
	}
	oldest := now.Add(-time.Duration(MaxSyncAgeDays) * 24 * time.Hour)
	if ts.Before(oldest) {
		return time.Time{}, fmt.Errorf("review timestamp older than %d days", MaxSyncAgeDays)
	}
	maxAllowed := now.Add(maxFutureReviewSkew)
	if ts.After(maxAllowed) {
		return maxAllowed, nil
	}
	return ts.UTC(), nil
}

// ApplyBatchReviewItem idempotently applies one item from POST /api/flashcards/reviews/batch
// (supporting both iOS deckCardId and Web userFlashcardId) using FSRS-6.
// Permanent validation/ownership refusals return a non-empty Status ("invalid" | "not_found")
// so iOS ReviewSyncInteractor marks them final in FileReviewSyncLedger; transient server errors
// keep Status empty so clients retry safely.
func (s *Store) ApplyBatchReviewItem(ctx context.Context, userID string, item BatchReviewItem, now time.Time) BatchReviewResult {
	mutID := strings.TrimSpace(item.ClientMutationID)
	if mutID == "" || len(mutID) > 128 {
		return BatchReviewResult{ClientMutationID: item.ClientMutationID, OK: false, Status: "invalid", Error: "clientMutationId is required (1..128 chars)"}
	}
	grade, ok := ParseFSRSGrade(item.Rating)
	if !ok {
		return BatchReviewResult{ClientMutationID: mutID, OK: false, Status: "invalid", Error: "invalid rating"}
	}
	if strings.TrimSpace(item.UserFlashcardID) == "" && strings.TrimSpace(item.DeckCardID) == "" {
		return BatchReviewResult{ClientMutationID: mutID, OK: false, Status: "invalid", Error: "deckCardId or userFlashcardId is required"}
	}
	if item.DeckCardID != "" {
		parsedDC, err := uuid.Parse(item.DeckCardID)
		if err != nil {
			return BatchReviewResult{ClientMutationID: mutID, OK: false, Status: "invalid", Error: "invalid deckCardId"}
		}
		item.DeckCardID = parsedDC.String()
	}
	if item.UserFlashcardID != "" {
		parsedUF, err := uuid.Parse(item.UserFlashcardID)
		if err != nil {
			return BatchReviewResult{ClientMutationID: mutID, OK: false, Status: "invalid", Error: "invalid userFlashcardId"}
		}
		item.UserFlashcardID = parsedUF.String()
	}
	reviewedAt, err := validateReviewTimestamp(item.ReviewedAt, now)
	if err != nil {
		return BatchReviewResult{ClientMutationID: mutID, OK: false, Status: "invalid", Error: err.Error()}
	}

	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()

	tx, err := s.db.Begin(ctx)
	if err != nil {
		return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
	}
	defer tx.Rollback(ctx)

	// Fast idempotency check before touching user_flashcard.
	var already bool
	if err := tx.QueryRow(ctx, `SELECT EXISTS (SELECT 1 FROM learning.review_event WHERE user_id=$1 AND client_mutation_id=$2)`, userID, mutID).Scan(&already); err != nil {
		return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
	}
	if already {
		return BatchReviewResult{ClientMutationID: mutID, OK: true, Status: "duplicate"}
	}

	var ufID, cardID, deckID, deckCardID, frontText, reading, backText string
	if item.UserFlashcardID != "" {
		const byUF = `SELECT uf.id::text, uf.card_id::text, COALESCE(dc.deck_id::text, ''), COALESCE(dc.id::text, ''),
			fv.front_text, COALESCE(fv.reading, ''), fv.back_text
			FROM learning.user_flashcard uf
			JOIN learning.flashcard_variant fv ON fv.id = uf.card_id AND fv.status = 'active'
			LEFT JOIN LATERAL (
				SELECT dc.id, dc.deck_id FROM learning.deck_card dc JOIN learning.deck d ON d.id = dc.deck_id
				WHERE dc.card_id = uf.card_id AND dc.deleted_at IS NULL AND d.status = 'active'
				  AND (d.owner_user_id = $2 OR d.visibility = 'public')
				ORDER BY (d.owner_user_id = $2) DESC, dc.updated_at DESC LIMIT 1
			) dc ON true
			WHERE uf.id = $1 AND uf.user_id = $2 AND dc.id IS NOT NULL`
		if err := tx.QueryRow(ctx, byUF, item.UserFlashcardID, userID).Scan(&ufID, &cardID, &deckID, &deckCardID, &frontText, &reading, &backText); err != nil {
			if errors.Is(err, pgx.ErrNoRows) {
				return BatchReviewResult{ClientMutationID: mutID, OK: false, Status: "not_found", Error: "user flashcard not found"}
			}
			return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
		}
	} else {
		const byDC = `SELECT dc.deck_id::text, dc.id::text, dc.card_id::text,
			fv.front_text, COALESCE(fv.reading, ''), fv.back_text
			FROM learning.deck_card dc
			JOIN learning.deck d ON d.id = dc.deck_id
			JOIN learning.flashcard_variant fv ON fv.id = dc.card_id
			WHERE dc.id = $1 AND dc.deleted_at IS NULL AND d.status = 'active' AND fv.status = 'active'
			  AND (d.owner_user_id = $2 OR d.visibility = 'public')`
		if err := tx.QueryRow(ctx, byDC, item.DeckCardID, userID).Scan(&deckID, &deckCardID, &cardID, &frontText, &reading, &backText); err != nil {
			if errors.Is(err, pgx.ErrNoRows) {
				return BatchReviewResult{ClientMutationID: mutID, OK: false, Status: "not_found", Error: "card not found"}
			}
			return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
		}
		if _, err := tx.Exec(ctx, `INSERT INTO learning.user_flashcard (user_id, card_id, state, due_at, updated_at)
			VALUES ($1, $2, 'new', NOW(), NOW()) ON CONFLICT (user_id, card_id) DO NOTHING`, userID, cardID); err != nil {
			return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
		}
		if err := tx.QueryRow(ctx, `SELECT id::text FROM learning.user_flashcard WHERE user_id=$1 AND card_id=$2`, userID, cardID).Scan(&ufID); err != nil {
			return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
		}
	}
	contentVer := ComputeCardContentVersion(frontText, reading, backText)

	// Lock user_flashcard row for serialized FSRS update.
	var currentState, algorithm string
	var easeFactor float64
	var intervalDays, repetitions, lapses int
	var previousDue, updatedAt time.Time
	var stability, difficulty *float64
	var lastReviewedAt *time.Time
	const lockQ = `SELECT state, ease_factor, interval_days, repetitions, lapses, due_at,
		scheduler_algorithm, stability, difficulty, last_reviewed_at, updated_at
		FROM learning.user_flashcard WHERE id=$1 AND user_id=$2 FOR UPDATE`
	if err := tx.QueryRow(ctx, lockQ, ufID, userID).Scan(
		&currentState, &easeFactor, &intervalDays, &repetitions, &lapses, &previousDue,
		&algorithm, &stability, &difficulty, &lastReviewedAt, &updatedAt,
	); err != nil {
		return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
	}

	// Supersession: if the account already has a newer review for this card, keep the newer schedule
	// while still preserving the historical attempt in client_review_attempt for multi-device FSRS replay.
	if lastReviewedAt != nil && reviewedAt.Before(*lastReviewedAt) {
		tag, err := tx.Exec(ctx, `INSERT INTO learning.review_event
			(user_id, user_flashcard_id, client_mutation_id, rating, elapsed_ms, previous_due_at, next_due_at, reviewed_at)
			VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
			ON CONFLICT (user_id, client_mutation_id) WHERE client_mutation_id IS NOT NULL DO NOTHING`,
			userID, ufID, mutID, item.Rating, item.ElapsedMs, previousDue, previousDue, reviewedAt,
		)
		if err != nil {
			return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
		}
		if tag.RowsAffected() == 0 {
			return BatchReviewResult{ClientMutationID: mutID, OK: true, Status: "duplicate"}
		}
		if err := insertMirroredSelfRecallAttempt(ctx, tx, userID, mutID, deckID, deckCardID, contentVer, grade, item.ElapsedMs, reviewedAt); err != nil {
			return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
		}
		if err := tx.Commit(ctx); err != nil {
			return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
		}
		return BatchReviewResult{ClientMutationID: mutID, OK: true, Status: "superseded"}
	}

	nextState, nextFSRS := stepUserFlashcardFSRS(
		currentState, algorithm, easeFactor, intervalDays, repetitions, lapses,
		previousDue, updatedAt, stability, difficulty, lastReviewedAt, grade, reviewedAt,
	)

	tag, err := tx.Exec(ctx, `INSERT INTO learning.review_event
		(user_id, user_flashcard_id, client_mutation_id, rating, elapsed_ms, previous_due_at, next_due_at, reviewed_at)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
		ON CONFLICT (user_id, client_mutation_id) WHERE client_mutation_id IS NOT NULL DO NOTHING`,
		userID, ufID, mutID, item.Rating, item.ElapsedMs, previousDue, nextFSRS.Due, reviewedAt,
	)
	if err != nil {
		return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
	}
	if tag.RowsAffected() == 0 {
		return BatchReviewResult{ClientMutationID: mutID, OK: true, Status: "duplicate"}
	}

	const updateQ = `UPDATE learning.user_flashcard SET
		state = $3, interval_days = $4, repetitions = $5, lapses = $6, due_at = $7,
		scheduler_algorithm = $8, stability = $9, difficulty = $10, last_reviewed_at = $11, updated_at = NOW()
		WHERE id = $1 AND user_id = $2`
	if _, err := tx.Exec(ctx, updateQ,
		ufID, userID, nextState, nextFSRS.IntervalDays, nextFSRS.Reviews, nextFSRS.Lapses,
		nextFSRS.Due, nextFSRS.Algorithm, nextFSRS.Stability, nextFSRS.Difficulty, nextFSRS.LastReview,
	); err != nil {
		return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
	}

	if err := insertMirroredSelfRecallAttempt(ctx, tx, userID, mutID, deckID, deckCardID, contentVer, grade, item.ElapsedMs, reviewedAt); err != nil {
		return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
	}

	if err := tx.Commit(ctx); err != nil {
		return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
	}
	return BatchReviewResult{ClientMutationID: mutID, OK: true, Status: "applied"}
}

func insertMirroredSelfRecallAttempt(ctx context.Context, tx pgx.Tx, userID, mutID, deckID, deckCardID, contentVersion string, grade FSRSGrade, elapsedMs *int, reviewedAt time.Time) error {
	if deckID == "" || deckCardID == "" {
		return nil
	}
	attemptResult := "remembered"
	hints := []string{}
	if grade == GradeAgain {
		attemptResult = "needsReview"
	} else if grade == GradeHard {
		hints = []string{"reading"}
	}
	_, err := tx.Exec(ctx, `INSERT INTO learning.client_review_attempt
		(user_id, client_mutation_id, deck_id, deck_card_id, skill, result, hints, content_version, elapsed_ms, answered_at)
		VALUES ($1, $2, $3, $4, 'selfRecall', $5, $6, $7, $8, $9)
		ON CONFLICT (user_id, client_mutation_id) DO NOTHING`,
		userID, mutID, deckID, deckCardID, attemptResult, hints, contentVersion, elapsedMs, reviewedAt,
	)
	return err
}

// PushReviewAttemptsBatch idempotently ingests multi-skill FSRS review attempts and advances
// learning.user_flashcard with FSRS-6 for selfRecall attempts.
func (s *Store) PushReviewAttemptsBatch(ctx context.Context, userID string, items []ReviewAttemptInput, now time.Time) []ReviewAttemptBatchResult {
	results := make([]ReviewAttemptBatchResult, 0, len(items))
	for _, item := range items {
		results = append(results, s.pushSingleReviewAttempt(ctx, userID, item, now))
	}
	return results
}

func (s *Store) pushSingleReviewAttempt(ctx context.Context, userID string, item ReviewAttemptInput, now time.Time) ReviewAttemptBatchResult {
	mutID := strings.TrimSpace(item.ClientMutationID)
	if mutID == "" || len(mutID) > 128 {
		return ReviewAttemptBatchResult{ClientMutationID: item.ClientMutationID, OK: false, Status: "invalid", Error: "clientMutationId is required (1..128 chars)"}
	}
	parsedDC, err := uuid.Parse(item.DeckCardID)
	if err != nil {
		return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Status: "invalid", Error: "invalid deckCardId"}
	}
	item.DeckCardID = parsedDC.String()
	derivedSkill, ok := skillForAttemptResult(item.Result)
	if !ok {
		return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Status: "invalid", Error: "invalid attempt result"}
	}
	if item.Skill != "" && item.Skill != derivedSkill {
		return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Status: "invalid", Error: "skill does not match result"}
	}
	if len(item.ContentVersion) > 64 {
		return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Status: "invalid", Error: "contentVersion too long (max 64 chars)"}
	}
	answeredAt, err := validateReviewTimestamp(item.AnsweredAt, now)
	if err != nil {
		return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Status: "invalid", Error: err.Error()}
	}
	hints := item.Hints
	if hints == nil {
		hints = []string{}
	}

	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()

	tx, err := s.db.Begin(ctx)
	if err != nil {
		return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
	}
	defer tx.Rollback(ctx)

	// Verify ownership (owner's archived/deleted cards still accept historical attempt logs; foreign private decks rejected).
	var deckID, cardID string
	const cardOwnerQ = `SELECT dc.deck_id::text, dc.card_id::text
		FROM learning.deck_card dc
		JOIN learning.deck d ON d.id = dc.deck_id
		WHERE dc.id = $1 AND (d.owner_user_id = $2 OR (d.visibility = 'public' AND d.status = 'active'))`
	if err := tx.QueryRow(ctx, cardOwnerQ, item.DeckCardID, userID).Scan(&deckID, &cardID); err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Status: "not_found", Error: "deck card not found"}
		}
		return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
	}

	var seq int64
	err = tx.QueryRow(ctx, `INSERT INTO learning.client_review_attempt
		(user_id, client_mutation_id, deck_id, deck_card_id, skill, result, hints, content_version, elapsed_ms, answered_at)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
		ON CONFLICT (user_id, client_mutation_id) DO NOTHING
		RETURNING server_seq`,
		userID, mutID, deckID, item.DeckCardID, derivedSkill, item.Result, hints, item.ContentVersion, item.ElapsedMs, answeredAt,
	).Scan(&seq)
	if errors.Is(err, pgx.ErrNoRows) {
		var existingSeq int64
		if qerr := tx.QueryRow(ctx, `SELECT server_seq FROM learning.client_review_attempt WHERE user_id=$1 AND client_mutation_id=$2`, userID, mutID).Scan(&existingSeq); qerr != nil {
			return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
		}
		return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: true, Status: "duplicate", ServerSeq: existingSeq}
	}
	if err != nil {
		return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
	}

	status := "applied"
	if derivedSkill == "selfRecall" {
		if grade, ok := GradeFromAttempt(item.Result, hints); ok {
			if _, err := tx.Exec(ctx, `INSERT INTO learning.user_flashcard (user_id, card_id, state, due_at, updated_at)
				VALUES ($1, $2, 'new', NOW(), NOW()) ON CONFLICT (user_id, card_id) DO NOTHING`, userID, cardID); err != nil {
				return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
			}
			var ufID, currentState, algorithm string
			var easeFactor float64
			var intervalDays, repetitions, lapses int
			var previousDue, updatedAt time.Time
			var stability, difficulty *float64
			var lastReviewedAt *time.Time
			const lockUF = `SELECT id::text, state, ease_factor, interval_days, repetitions, lapses, due_at,
				scheduler_algorithm, stability, difficulty, last_reviewed_at, updated_at
				FROM learning.user_flashcard WHERE user_id=$1 AND card_id=$2 FOR UPDATE`
			if err := tx.QueryRow(ctx, lockUF, userID, cardID).Scan(
				&ufID, &currentState, &easeFactor, &intervalDays, &repetitions, &lapses, &previousDue,
				&algorithm, &stability, &difficulty, &lastReviewedAt, &updatedAt,
			); err != nil {
				return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
			}
			if lastReviewedAt != nil && answeredAt.Before(*lastReviewedAt) {
				status = "superseded"
			} else {
				nextState, nextFSRS := stepUserFlashcardFSRS(
					currentState, algorithm, easeFactor, intervalDays, repetitions, lapses,
					previousDue, updatedAt, stability, difficulty, lastReviewedAt, grade, answeredAt,
				)
				if _, err := tx.Exec(ctx, `UPDATE learning.user_flashcard SET
					state=$3, interval_days=$4, repetitions=$5, lapses=$6, due_at=$7,
					scheduler_algorithm=$8, stability=$9, difficulty=$10, last_reviewed_at=$11, updated_at=NOW()
					WHERE id=$1 AND user_id=$2`,
					ufID, userID, nextState, nextFSRS.IntervalDays, nextFSRS.Reviews, nextFSRS.Lapses,
					nextFSRS.Due, nextFSRS.Algorithm, nextFSRS.Stability, nextFSRS.Difficulty, nextFSRS.LastReview,
				); err != nil {
					return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
				}
				if _, err := tx.Exec(ctx, `INSERT INTO learning.review_event
					(user_id, user_flashcard_id, client_mutation_id, rating, elapsed_ms, previous_due_at, next_due_at, reviewed_at)
					VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
					ON CONFLICT (user_id, client_mutation_id) WHERE client_mutation_id IS NOT NULL DO NOTHING`,
					userID, ufID, mutID, RatingFromGrade(grade), item.ElapsedMs, previousDue, nextFSRS.Due, answeredAt,
				); err != nil {
					return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
				}
			}
		}
	}

	if err := tx.Commit(ctx); err != nil {
		return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
	}
	return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: true, Status: status, ServerSeq: seq}
}

// PullReviewAttempts returns learner-owned review attempts ordered monotonically by server_seq ASC.
func (s *Store) PullReviewAttempts(ctx context.Context, userID string, afterSeq int64, limit int) (*PullAttemptsResponse, error) {
	if afterSeq < 0 {
		afterSeq = 0
	}
	if limit <= 0 || limit > 500 {
		limit = 500
	}
	ctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()

	const q = `SELECT a.server_seq, a.client_mutation_id, a.deck_id::text, a.deck_card_id::text,
		d.client_deck_key, dc.client_card_key, a.skill, a.result, a.hints, a.content_version, a.elapsed_ms, a.answered_at
		FROM learning.client_review_attempt a
		LEFT JOIN learning.deck d ON d.id = a.deck_id AND d.owner_user_id = $1
		LEFT JOIN learning.deck_card dc ON dc.id = a.deck_card_id AND dc.deck_id = d.id
		WHERE a.user_id = $1 AND a.server_seq > $2
		ORDER BY a.server_seq ASC
		LIMIT $3`
	rows, err := s.db.Query(ctx, q, userID, afterSeq, limit+1)
	if err != nil {
		return nil, fmt.Errorf("flashcardreview: pull attempts: %w", err)
	}
	defer rows.Close()

	items := make([]ReviewAttemptRecord, 0)
	for rows.Next() {
		var rec ReviewAttemptRecord
		if err := rows.Scan(
			&rec.ServerSeq, &rec.ClientMutationID, &rec.DeckID, &rec.DeckCardID,
			&rec.ClientDeckKey, &rec.ClientCardKey, &rec.Skill, &rec.Result, &rec.Hints,
			&rec.ContentVersion, &rec.ElapsedMs, &rec.AnsweredAt,
		); err != nil {
			return nil, fmt.Errorf("flashcardreview: scan attempt: %w", err)
		}
		if rec.Hints == nil {
			rec.Hints = []string{}
		}
		rec.AnsweredAt = rec.AnsweredAt.UTC()
		items = append(items, rec)
	}
	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("flashcardreview: iterate attempts: %w", err)
	}

	hasMore := false
	if len(items) > limit {
		hasMore = true
		items = items[:limit]
	}
	lastSeq := afterSeq
	if len(items) > 0 {
		lastSeq = items[len(items)-1].ServerSeq
	}
	return &PullAttemptsResponse{
		Items:   items,
		LastSeq: lastSeq,
		HasMore: hasMore,
	}, nil
}
