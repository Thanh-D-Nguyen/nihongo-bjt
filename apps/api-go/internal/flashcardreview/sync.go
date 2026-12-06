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
	Rating           string     `json:"rating,omitempty"`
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
	Rating           *string   `json:"rating,omitempty"`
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

	if err := lockReviewOwner(ctx, tx, userID); err != nil {
		return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
	}
	// Fast cross-endpoint idempotency check across both review_event and client_review_attempt
	// before locking user_flashcard, rejecting cross-card clientMutationId reuse.
	exMut, err := lookupExistingReviewMutationTx(ctx, tx, userID, mutID)
	if err != nil {
		return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
	}
	if exMut.inEvent || exMut.attemptSeq != nil {
		if mismatch, merr := batchMutationTargetsDifferentCardTx(ctx, tx, userID, item, exMut); merr != nil {
			return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
		} else if mismatch {
			return BatchReviewResult{ClientMutationID: mutID, OK: false, Status: "invalid", Error: "clientMutationId already used for another card"}
		}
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
	var lastReviewedAt, latestEventAt *time.Time
	const lockQ = `SELECT uf.state, uf.ease_factor, uf.interval_days, uf.repetitions, uf.lapses, uf.due_at,
		uf.scheduler_algorithm, uf.stability, uf.difficulty, uf.last_reviewed_at, uf.updated_at,
		(SELECT MAX(re.reviewed_at) FROM learning.review_event re WHERE re.user_flashcard_id = uf.id)
		FROM learning.user_flashcard uf WHERE uf.id=$1 AND uf.user_id=$2 FOR UPDATE OF uf`
	if err := tx.QueryRow(ctx, lockQ, ufID, userID).Scan(
		&currentState, &easeFactor, &intervalDays, &repetitions, &lapses, &previousDue,
		&algorithm, &stability, &difficulty, &lastReviewedAt, &updatedAt, &latestEventAt,
	); err != nil {
		return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
	}

	exMut, err = lookupExistingReviewMutationTx(ctx, tx, userID, mutID)
	if err != nil {
		return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
	}
	if exMut.inEvent || exMut.attemptSeq != nil {
		if mismatch, merr := batchMutationTargetsDifferentCardTx(ctx, tx, userID, item, exMut); merr != nil {
			return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
		} else if mismatch {
			return BatchReviewResult{ClientMutationID: mutID, OK: false, Status: "invalid", Error: "clientMutationId already used for another card"}
		}
		return BatchReviewResult{ClientMutationID: mutID, OK: true, Status: "duplicate"}
	}

	_, effectiveLastRev := resolveEffectiveFSRSBaseline(
		currentState, algorithm, easeFactor, intervalDays, repetitions, lapses,
		previousDue, updatedAt, stability, difficulty, lastReviewedAt, latestEventAt,
	)

	// Supersession: if the account already has a newer review for this card, keep the newer schedule
	// while still preserving the historical attempt in client_review_attempt for multi-device FSRS replay.
	if effectiveLastRev != nil && reviewedAt.Before(*effectiveLastRev) {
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
		inserted, err := insertMirroredSelfRecallAttempt(ctx, tx, userID, mutID, deckID, deckCardID, contentVer, grade, item.ElapsedMs, reviewedAt)
		if err != nil {
			return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
		}
		if !inserted {
			return BatchReviewResult{ClientMutationID: mutID, OK: true, Status: "duplicate"}
		}
		if err := tx.Commit(ctx); err != nil {
			return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
		}
		return BatchReviewResult{ClientMutationID: mutID, OK: true, Status: "superseded"}
	}

	nextState, nextFSRS := stepUserFlashcardFSRS(
		currentState, algorithm, easeFactor, intervalDays, repetitions, lapses,
		previousDue, updatedAt, stability, difficulty, lastReviewedAt, latestEventAt, grade, reviewedAt,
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

	inserted, err := insertMirroredSelfRecallAttempt(ctx, tx, userID, mutID, deckID, deckCardID, contentVer, grade, item.ElapsedMs, reviewedAt)
	if err != nil {
		return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
	}
	if !inserted {
		return BatchReviewResult{ClientMutationID: mutID, OK: true, Status: "duplicate"}
	}

	if err := tx.Commit(ctx); err != nil {
		return BatchReviewResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
	}
	return BatchReviewResult{ClientMutationID: mutID, OK: true, Status: "applied"}
}

func lockAttemptSeqTx(ctx context.Context, tx pgx.Tx, userID string) error {
	_, err := tx.Exec(ctx, `SELECT pg_advisory_xact_lock(hashtext('flashcard_attempt_seq'), hashtext($1::text))`, userID)
	return err
}

type existingMutationInfo struct {
	inEvent        bool
	eventCardID    string
	eventRating    string
	eventElapsedMs *int
	eventReviewed  time.Time
	attemptSeq     *int64
	attemptDCID    string
	attemptCardID  string
}

func lookupExistingReviewMutationTx(ctx context.Context, tx pgx.Tx, userID, mutID string) (existingMutationInfo, error) {
	var info existingMutationInfo
	const q = `SELECT re.id IS NOT NULL, COALESCE(uf.card_id::text, ''), COALESCE(re.rating, ''), re.elapsed_ms,
		COALESCE(re.reviewed_at, TIMESTAMPTZ 'epoch'), ca.server_seq, COALESCE(ca.deck_card_id::text, ''), COALESCE(dc.card_id::text, '')
	FROM (SELECT 1) one
	LEFT JOIN LATERAL (SELECT r.id, r.user_flashcard_id, r.rating, r.elapsed_ms, r.reviewed_at FROM learning.review_event r WHERE r.user_id = $1::uuid AND r.client_mutation_id = $2 LIMIT 1) re ON true
	LEFT JOIN learning.user_flashcard uf ON uf.id = re.user_flashcard_id
	LEFT JOIN LATERAL (SELECT a.server_seq, a.deck_card_id FROM learning.client_review_attempt a WHERE a.user_id = $1::uuid AND a.client_mutation_id = $2 LIMIT 1) ca ON true
	LEFT JOIN learning.deck_card dc ON dc.id = ca.deck_card_id`
	err := tx.QueryRow(ctx, q, userID, mutID).Scan(
		&info.inEvent, &info.eventCardID, &info.eventRating, &info.eventElapsedMs,
		&info.eventReviewed, &info.attemptSeq, &info.attemptDCID, &info.attemptCardID,
	)
	return info, err
}

func batchMutationTargetsDifferentCardTx(ctx context.Context, tx pgx.Tx, userID string, item BatchReviewItem, ex existingMutationInfo) (bool, error) {
	if item.DeckCardID != "" && ex.attemptDCID != "" && (item.DeckCardID != ex.attemptDCID || item.UserFlashcardID == "") {
		// An exact link retry retains its identity even if a Web edit forked the variant.
		return item.DeckCardID != ex.attemptDCID, nil
	}
	knownCardID := ex.eventCardID
	if knownCardID == "" {
		knownCardID = ex.attemptCardID
	}
	if knownCardID == "" {
		return false, nil
	}
	var reqCardID string
	if item.UserFlashcardID != "" {
		err := tx.QueryRow(ctx, `SELECT card_id::text FROM learning.user_flashcard WHERE id = $1::uuid AND user_id = $2::uuid`, item.UserFlashcardID, userID).Scan(&reqCardID)
		if errors.Is(err, pgx.ErrNoRows) {
			return false, nil
		}
		if err != nil {
			return false, err
		}
	} else if item.DeckCardID != "" {
		err := tx.QueryRow(ctx, `SELECT card_id::text FROM learning.deck_card WHERE id = $1::uuid`, item.DeckCardID).Scan(&reqCardID)
		if errors.Is(err, pgx.ErrNoRows) {
			return false, nil
		}
		if err != nil {
			return false, err
		}
	}
	return reqCardID != "" && reqCardID != knownCardID, nil
}

func insertMirroredSelfRecallAttempt(ctx context.Context, tx pgx.Tx, userID, mutID, deckID, deckCardID, contentVersion string, grade FSRSGrade, elapsedMs *int, reviewedAt time.Time) (bool, error) {
	if deckID == "" || deckCardID == "" {
		return true, nil
	}
	attemptResult := "remembered"
	hints := []string{}
	if grade == GradeAgain {
		attemptResult = "needsReview"
	} else if grade == GradeHard {
		hints = []string{"reading"}
	}
	if err := lockAttemptSeqTx(ctx, tx, userID); err != nil {
		return false, err
	}
	tag, err := tx.Exec(ctx, `INSERT INTO learning.client_review_attempt
		(user_id, client_mutation_id, deck_id, deck_card_id, skill, result, hints, rating, content_version, elapsed_ms, answered_at)
		VALUES ($1, $2, $3, $4, 'selfRecall', $5, $6, $7, $8, $9, $10)
		ON CONFLICT (user_id, client_mutation_id) DO NOTHING`,
		userID, mutID, deckID, deckCardID, attemptResult, hints, RatingFromGrade(grade), contentVersion, elapsedMs, reviewedAt,
	)
	if err != nil {
		return false, err
	}
	return tag.RowsAffected() > 0, nil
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
	trimmedRating := strings.TrimSpace(item.Rating)
	attemptGrade, gok := GradeFromAttemptWithRating(item.Result, hints, trimmedRating)
	if !gok {
		return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Status: "invalid", Error: "invalid rating for attempt result and hints"}
	}
	var persistedRating *string
	if trimmedRating != "" {
		persistedRating = &trimmedRating
	}

	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()

	tx, err := s.db.Begin(ctx)
	if err != nil {
		return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
	}
	defer tx.Rollback(ctx)

	if err := lockReviewOwner(ctx, tx, userID); err != nil {
		return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
	}

	// Verify ownership (owner's archived/deleted cards still accept historical attempt logs; foreign private decks rejected).
	var deckID, cardID string
	const cardOwnerQ = `SELECT dc.deck_id::text, dc.card_id::text
		FROM learning.deck_card dc
		JOIN learning.deck d ON d.id = dc.deck_id
		JOIN learning.flashcard_variant fv ON fv.id = dc.card_id
		WHERE dc.id = $1 AND (d.owner_user_id = $2 OR (d.visibility = 'public' AND d.status = 'active'))`
	if err := tx.QueryRow(ctx, cardOwnerQ, item.DeckCardID, userID).Scan(&deckID, &cardID); err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Status: "not_found", Error: "deck card not found"}
		}
		return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
	}

	insertAttemptFieldsCommitLocked := func(retStatus, rowSkill, rowResult string, rowHints []string, rowRating *string, rowContentVer string, rowElapsed *int, rowAnsweredAt time.Time) ReviewAttemptBatchResult {
		if lerr := lockAttemptSeqTx(ctx, tx, userID); lerr != nil {
			return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
		}
		var seq int64
		ierr := tx.QueryRow(ctx, `INSERT INTO learning.client_review_attempt
			(user_id, client_mutation_id, deck_id, deck_card_id, skill, result, hints, rating, content_version, elapsed_ms, answered_at)
			VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
			ON CONFLICT (user_id, client_mutation_id) DO NOTHING
			RETURNING server_seq`,
			userID, mutID, deckID, item.DeckCardID, rowSkill, rowResult, rowHints, rowRating, rowContentVer, rowElapsed, rowAnsweredAt,
		).Scan(&seq)
		if errors.Is(ierr, pgx.ErrNoRows) {
			_ = tx.Rollback(ctx)
			var existingSeq int64
			var existingDCID string
			if qerr := s.db.QueryRow(ctx, `SELECT server_seq, deck_card_id::text FROM learning.client_review_attempt WHERE user_id=$1 AND client_mutation_id=$2`, userID, mutID).Scan(&existingSeq, &existingDCID); qerr != nil {
				return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
			}
			if existingDCID != item.DeckCardID {
				return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Status: "invalid", Error: "clientMutationId already used for another card"}
			}
			return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: true, Status: "duplicate", ServerSeq: existingSeq}
		}
		if ierr != nil {
			return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
		}
		if cerr := tx.Commit(ctx); cerr != nil {
			return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
		}
		return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: true, Status: retStatus, ServerSeq: seq}
	}

	handleExistingMutation := func(ex existingMutationInfo) (ReviewAttemptBatchResult, bool) {
		if ex.attemptSeq != nil {
			if (ex.attemptDCID != "" && ex.attemptDCID != item.DeckCardID) || (ex.attemptCardID != "" && ex.attemptCardID != cardID) {
				return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Status: "invalid", Error: "clientMutationId already used for another card"}, true
			}
			return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: true, Status: "duplicate", ServerSeq: *ex.attemptSeq}, true
		}
		if ex.inEvent {
			// Backfill strictly from the authoritative review_event row (never from unverified retry fields
			// or post-edit card text; historical review_event rows carry no original content hash -> "").
			if ex.eventCardID != cardID || derivedSkill != "selfRecall" {
				return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Status: "invalid", Error: "clientMutationId already used for another review"}, true
			}
			origGrade, ok := ParseFSRSGrade(ex.eventRating)
			if !ok {
				origGrade = GradeGood
			}
			origResult := "remembered"
			origHints := []string{}
			if origGrade == GradeAgain {
				origResult = "needsReview"
			} else if origGrade == GradeHard {
				origHints = []string{"reading"}
			}
			origRatingStr := RatingFromGrade(origGrade)
			return insertAttemptFieldsCommitLocked(
				"duplicate", "selfRecall", origResult, origHints, &origRatingStr,
				"", ex.eventElapsedMs, ex.eventReviewed.UTC(),
			), true
		}
		return ReviewAttemptBatchResult{}, false
	}

	exMut, err := lookupExistingReviewMutationTx(ctx, tx, userID, mutID)
	if err != nil {
		return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
	}
	if dupRes, handled := handleExistingMutation(exMut); handled {
		return dupRes
	}

	status := "applied"
	if derivedSkill == "selfRecall" {
		if _, err := tx.Exec(ctx, `INSERT INTO learning.user_flashcard (user_id, card_id, state, due_at, updated_at)
			VALUES ($1, $2, 'new', NOW(), NOW()) ON CONFLICT (user_id, card_id) DO NOTHING`, userID, cardID); err != nil {
			return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
		}
		var ufID, currentState, algorithm string
		var easeFactor float64
		var intervalDays, repetitions, lapses int
		var previousDue, updatedAt time.Time
		var stability, difficulty *float64
		var lastReviewedAt, latestEventAt *time.Time
		const lockUF = `SELECT uf.id::text, uf.state, uf.ease_factor, uf.interval_days, uf.repetitions, uf.lapses, uf.due_at,
			uf.scheduler_algorithm, uf.stability, uf.difficulty, uf.last_reviewed_at, uf.updated_at,
			(SELECT MAX(re.reviewed_at) FROM learning.review_event re WHERE re.user_flashcard_id = uf.id)
			FROM learning.user_flashcard uf WHERE uf.user_id=$1 AND uf.card_id=$2 FOR UPDATE OF uf`
		if err := tx.QueryRow(ctx, lockUF, userID, cardID).Scan(
			&ufID, &currentState, &easeFactor, &intervalDays, &repetitions, &lapses, &previousDue,
			&algorithm, &stability, &difficulty, &lastReviewedAt, &updatedAt, &latestEventAt,
		); err != nil {
			return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
		}

		exMut, err = lookupExistingReviewMutationTx(ctx, tx, userID, mutID)
		if err != nil {
			return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
		}
		if dupRes, handled := handleExistingMutation(exMut); handled {
			return dupRes
		}

		_, effectiveLastRev := resolveEffectiveFSRSBaseline(
			currentState, algorithm, easeFactor, intervalDays, repetitions, lapses,
			previousDue, updatedAt, stability, difficulty, lastReviewedAt, latestEventAt,
		)

		if effectiveLastRev != nil && answeredAt.Before(*effectiveLastRev) {
			status = "superseded"
			evTag, err := tx.Exec(ctx, `INSERT INTO learning.review_event
				(user_id, user_flashcard_id, client_mutation_id, rating, elapsed_ms, previous_due_at, next_due_at, reviewed_at)
				VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
				ON CONFLICT (user_id, client_mutation_id) WHERE client_mutation_id IS NOT NULL DO NOTHING`,
				userID, ufID, mutID, RatingFromGrade(attemptGrade), item.ElapsedMs, previousDue, previousDue, answeredAt,
			)
			if err != nil {
				return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
			}
			if evTag.RowsAffected() == 0 {
				exAfter, qerr := lookupExistingReviewMutationTx(ctx, tx, userID, mutID)
				if qerr != nil {
					return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
				}
				if dupRes, handled := handleExistingMutation(exAfter); handled {
					return dupRes
				}
			}
		} else {
			nextState, nextFSRS := stepUserFlashcardFSRS(
				currentState, algorithm, easeFactor, intervalDays, repetitions, lapses,
				previousDue, updatedAt, stability, difficulty, lastReviewedAt, latestEventAt, attemptGrade, answeredAt,
			)
			evTag, err := tx.Exec(ctx, `INSERT INTO learning.review_event
				(user_id, user_flashcard_id, client_mutation_id, rating, elapsed_ms, previous_due_at, next_due_at, reviewed_at)
				VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
				ON CONFLICT (user_id, client_mutation_id) WHERE client_mutation_id IS NOT NULL DO NOTHING`,
				userID, ufID, mutID, RatingFromGrade(attemptGrade), item.ElapsedMs, previousDue, nextFSRS.Due, answeredAt,
			)
			if err != nil {
				return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
			}
			if evTag.RowsAffected() == 0 {
				exAfter, qerr := lookupExistingReviewMutationTx(ctx, tx, userID, mutID)
				if qerr != nil {
					return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
				}
				if dupRes, handled := handleExistingMutation(exAfter); handled {
					return dupRes
				}
			}
			if _, err := tx.Exec(ctx, `UPDATE learning.user_flashcard SET
				state=$3, interval_days=$4, repetitions=$5, lapses=$6, due_at=$7,
				scheduler_algorithm=$8, stability=$9, difficulty=$10, last_reviewed_at=$11, updated_at=NOW()
				WHERE id=$1 AND user_id=$2`,
				ufID, userID, nextState, nextFSRS.IntervalDays, nextFSRS.Reviews, nextFSRS.Lapses,
				nextFSRS.Due, nextFSRS.Algorithm, nextFSRS.Stability, nextFSRS.Difficulty, nextFSRS.LastReview,
			); err != nil {
				return ReviewAttemptBatchResult{ClientMutationID: mutID, OK: false, Error: "internal error"}
			}
		}
	}

	return insertAttemptFieldsCommitLocked(status, derivedSkill, item.Result, hints, persistedRating, item.ContentVersion, item.ElapsedMs, answeredAt)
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
		d.client_deck_key, dc.client_card_key, a.skill, a.result, a.hints, a.rating, a.content_version, a.elapsed_ms, a.answered_at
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
			&rec.Rating, &rec.ContentVersion, &rec.ElapsedMs, &rec.AnsweredAt,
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
