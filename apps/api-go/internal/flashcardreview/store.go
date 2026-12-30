// Package flashcardreview provides access to user flashcard SRS state and review events.
package flashcardreview

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"time"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/flashcarddeck"
)

// ErrNotFound is returned when a user flashcard does not exist.
var ErrNotFound = errors.New("flashcardreview: not found")

// DueFlashcard represents a flashcard due for review with its SRS metadata.
type DueFlashcard struct {
	ID                 string     `json:"id"`
	CardID             string     `json:"cardId"`
	State              string     `json:"state"`
	DueAt              time.Time  `json:"dueAt"`
	IntervalDays       int        `json:"intervalDays"`
	EaseFactor         float64    `json:"easeFactor"`
	Repetitions        int        `json:"repetitions"`
	Lapses             int        `json:"lapses"`
	Leeched            bool       `json:"leeched"`
	ComebackMode       bool       `json:"comebackMode"`
	SchedulerAlgorithm string     `json:"schedulerAlgorithm,omitempty"`
	Stability          *float64   `json:"stability,omitempty"`
	Difficulty         *float64   `json:"difficulty,omitempty"`
	LastReviewedAt     *time.Time `json:"lastReviewedAt,omitempty"`
	// NextIntervalDays previews the days until the next review for each rating, so the
	// review buttons can say when the card comes back.
	NextIntervalDays map[string]int               `json:"nextIntervalDays,omitempty"`
	Card             DueCardContent               `json:"card"`
	PrimaryImage     *flashcarddeck.DeckCardImage `json:"primaryImage"`
}

type DueCardContent struct {
	ID        string `json:"id"`
	FrontText string `json:"frontText"`
	BackText  string `json:"backText"`
	Reading   string `json:"reading"`
}

// ReviewInput contains validated fields for submitting a single flashcard review.
type ReviewInput struct {
	UserFlashcardID string
	Rating          string // again | hard | good | easy
	ElapsedMs       *int
	ReviewedAt      time.Time
}

// BatchReviewItem is one item in a batch review submission (supports iOS deckCardId and Web userFlashcardId).
type BatchReviewItem struct {
	ClientMutationID string     `json:"clientMutationId"`
	DeckCardID       string     `json:"deckCardId,omitempty"`
	UserFlashcardID  string     `json:"userFlashcardId,omitempty"`
	Rating           string     `json:"rating"`
	ElapsedMs        *int       `json:"elapsedMs,omitempty"`
	ReviewedAt       *time.Time `json:"reviewedAt,omitempty"`
}

// BatchReviewResult is the outcome of one batch item.
type BatchReviewResult struct {
	ClientMutationID string `json:"clientMutationId"`
	OK               bool   `json:"ok"`
	Status           string `json:"status,omitempty"`
	Error            string `json:"error,omitempty"`
}

// Distractor represents a wrong answer option for a flashcard review.
type Distractor struct {
	ID      string `json:"id"`
	Content string `json:"content"`
	Type    string `json:"type"`
}

// ComebackSummary contains aggregated comeback mode statistics.
type ComebackSummary struct {
	TotalComebackCards int `json:"totalComebackCards"`
	DueNow             int `json:"dueNow"`
	CompletedToday     int `json:"completedToday"`
}

// Store provides read/write access to learning.user_flashcard and learning.review_event.
type Store struct {
	db *pgxpool.Pool
}

// NewStore creates a flashcard review store backed by the given pool.
func NewStore(db *pgxpool.Pool) *Store {
	return &Store{db: db}
}

// GetDueFlashcards returns flashcards due for SRS review, ordered by due date ascending.
func (s *Store) GetDueFlashcards(ctx context.Context, userID string, limit int) ([]DueFlashcard, error) {
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()
	if limit <= 0 || limit > 200 {
		limit = 50
	}
	const q = `SELECT uf.id, uf.card_id, uf.state, uf.due_at, uf.interval_days, uf.ease_factor, uf.repetitions, uf.lapses, uf.leeched, uf.comeback_mode,
	uf.scheduler_algorithm, uf.stability, uf.difficulty, uf.last_reviewed_at, uf.updated_at,
	(SELECT MAX(re.reviewed_at) FROM learning.review_event re WHERE re.user_flashcard_id = uf.id),
	fv.front_text, fv.back_text, COALESCE(fv.reading, ''), img.id::text, img.mime_type, img.status, img.provider, img.provenance, img.rights_status
FROM learning.user_flashcard uf
JOIN learning.flashcard_variant fv ON fv.id = uf.card_id
LEFT JOIN LATERAL (SELECT a.id,a.mime_type,a.status,a.provider,a.provenance,a.rights_status FROM learning.card_media_link ml JOIN media.asset a ON a.id=ml.asset_id WHERE ml.card_id=fv.id AND ml.role='primary_image' AND ((a.status='active' AND a.rights_status='cleared') OR (a.status IN ('active','pending_review') AND a.rights_status='pending_review' AND a.owner_user_id=$1)) ORDER BY ml.created_at,ml.id LIMIT 1) img ON true
WHERE uf.user_id = $1 AND uf.due_at <= NOW() AND fv.status='active'
	AND EXISTS (
		SELECT 1 FROM learning.deck_card dc JOIN learning.deck d ON d.id=dc.deck_id
		WHERE dc.card_id=uf.card_id AND dc.deleted_at IS NULL AND d.status='active'
		AND (d.owner_user_id=$1 OR d.visibility='public')
	)
ORDER BY uf.due_at ASC
LIMIT $2`
	rows, err := s.db.Query(ctx, q, userID, limit)
	if err != nil {
		return nil, fmt.Errorf("flashcardreview: get due flashcards: %w", err)
	}
	defer rows.Close()
	var cards []DueFlashcard
	now := time.Now().UTC()
	for rows.Next() {
		var c DueFlashcard
		var updatedAt time.Time
		var latestEventAt *time.Time
		var imageID, mimeType, status, provider, rightsStatus *string
		var provenance []byte
		if err := rows.Scan(&c.ID, &c.CardID, &c.State, &c.DueAt, &c.IntervalDays, &c.EaseFactor, &c.Repetitions, &c.Lapses, &c.Leeched, &c.ComebackMode, &c.SchedulerAlgorithm, &c.Stability, &c.Difficulty, &c.LastReviewedAt, &updatedAt, &latestEventAt, &c.Card.FrontText, &c.Card.BackText, &c.Card.Reading, &imageID, &mimeType, &status, &provider, &provenance, &rightsStatus); err != nil {
			return nil, fmt.Errorf("flashcardreview: scan due flashcard: %w", err)
		}
		if imageID != nil {
			c.PrimaryImage = &flashcarddeck.DeckCardImage{AssetID: *imageID, MimeType: *mimeType}
			if *status == "active" && *rightsStatus == "cleared" {
				url := "/api/media/" + *imageID + "/stream"
				c.PrimaryImage.ReadURL = &url
			}
			flashcarddeck.PopulateSelectedImage(c.PrimaryImage, *provider, provenance)
			if *rightsStatus == "pending_review" && *provider != "unsplash" && (*provider == "local" || c.PrimaryImage.Provider != "") {
				url := "/api/media/" + *imageID + "/private-preview"
				c.PrimaryImage.ReadURL = &url
			}
		}
		c.Card.ID = c.CardID
		c.NextIntervalDays = previewNextIntervals(c, updatedAt, latestEventAt, now)
		cards = append(cards, c)
	}
	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("flashcardreview: iterate due flashcards: %w", err)
	}
	if cards == nil {
		cards = []DueFlashcard{}
	}
	return cards, nil
}

// SubmitReview applies FSRS-6 scheduling for a single flashcard review within a transaction.
func (s *Store) SubmitReview(ctx context.Context, userID string, input ReviewInput) error {
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()

	grade, ok := ParseFSRSGrade(input.Rating)
	if !ok {
		return fmt.Errorf("flashcardreview: invalid rating %q", input.Rating)
	}

	now := time.Now().UTC()
	reviewedAt := input.ReviewedAt
	if reviewedAt.IsZero() {
		reviewedAt = now
	} else {
		maxAllowed := now.Add(maxFutureReviewSkew)
		if reviewedAt.After(maxAllowed) {
			reviewedAt = maxAllowed
		} else {
			reviewedAt = reviewedAt.UTC()
		}
	}
	input.ReviewedAt = reviewedAt

	tx, err := s.db.Begin(ctx)
	if err != nil {
		return fmt.Errorf("flashcardreview: begin tx: %w", err)
	}
	defer tx.Rollback(ctx)

	if err := lockReviewOwner(ctx, tx, userID); err != nil {
		return err
	}
	// Load current state with row lock (including latest review_event timestamp to detect
	// any legacy SM-2 write that occurred between the FSRS backfill and binary reload).
	const loadQ = `SELECT uf.state, uf.ease_factor, uf.interval_days, uf.repetitions, uf.lapses, uf.due_at,
	uf.scheduler_algorithm, uf.stability, uf.difficulty, uf.last_reviewed_at, uf.updated_at,
	(SELECT MAX(re.reviewed_at) FROM learning.review_event re WHERE re.user_flashcard_id = uf.id)
FROM learning.user_flashcard uf JOIN learning.flashcard_variant fv ON fv.id=uf.card_id AND fv.status='active'
WHERE uf.id = $1 AND uf.user_id = $2 AND EXISTS (
	SELECT 1 FROM learning.deck_card dc JOIN learning.deck d ON d.id=dc.deck_id
	WHERE dc.card_id=uf.card_id AND dc.deleted_at IS NULL AND d.status='active' AND (d.owner_user_id=$2 OR d.visibility='public')
) FOR UPDATE OF uf`
	var currentState, algorithm string
	var easeFactor float64
	var intervalDays, repetitions, lapses int
	var previousDue, updatedAt time.Time
	var stability, difficulty *float64
	var lastReviewedAt, latestEventAt *time.Time
	err = tx.QueryRow(ctx, loadQ, input.UserFlashcardID, userID).Scan(
		&currentState, &easeFactor, &intervalDays, &repetitions, &lapses, &previousDue,
		&algorithm, &stability, &difficulty, &lastReviewedAt, &updatedAt, &latestEventAt,
	)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return ErrNotFound
		}
		return fmt.Errorf("flashcardreview: load user flashcard: %w", err)
	}

	nextState, nextFSRS := stepUserFlashcardFSRS(
		currentState, algorithm, easeFactor, intervalDays, repetitions, lapses,
		previousDue, updatedAt, stability, difficulty, lastReviewedAt, latestEventAt, grade, input.ReviewedAt,
	)

	// Update user flashcard state with FSRS-6 DSR fields (keeping legacy columns updated for backward compat).
	const updateQ = `UPDATE learning.user_flashcard SET
		state = $3, interval_days = $4, repetitions = $5, lapses = $6, due_at = $7,
		scheduler_algorithm = $8, stability = $9, difficulty = $10, last_reviewed_at = $11, updated_at = NOW()
		WHERE id = $1 AND user_id = $2`
	if _, err := tx.Exec(ctx, updateQ,
		input.UserFlashcardID, userID, nextState, nextFSRS.IntervalDays, nextFSRS.Reviews, nextFSRS.Lapses,
		nextFSRS.Due, nextFSRS.Algorithm, nextFSRS.Stability, nextFSRS.Difficulty, nextFSRS.LastReview,
	); err != nil {
		return fmt.Errorf("flashcardreview: update user flashcard: %w", err)
	}

	// Record review event
	const insertEvent = `INSERT INTO learning.review_event (user_id, user_flashcard_id, rating, elapsed_ms, previous_due_at, next_due_at, reviewed_at)
		VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id::text`
	var reviewEventID string
	if err := tx.QueryRow(ctx, insertEvent, userID, input.UserFlashcardID, input.Rating, input.ElapsedMs, previousDue, nextFSRS.Due, input.ReviewedAt).Scan(&reviewEventID); err != nil {
		return fmt.Errorf("flashcardreview: insert review event: %w", err)
	}

	// Mirror into client_review_attempt so iOS devices pulling attempts also receive Web reviews.
	var deckID, deckCardID, frontText, reading, backText string
	mirrorErr := tx.QueryRow(ctx, `SELECT dc.deck_id::text, dc.id::text, fv.front_text, COALESCE(fv.reading, ''), fv.back_text
		FROM learning.user_flashcard uf
		JOIN learning.flashcard_variant fv ON fv.id = uf.card_id
		JOIN learning.deck_card dc ON dc.card_id = uf.card_id AND dc.deleted_at IS NULL
		JOIN learning.deck d ON d.id = dc.deck_id AND d.status = 'active' AND (d.owner_user_id = $2 OR d.visibility = 'public')
		WHERE uf.id = $1 AND uf.user_id = $2
		ORDER BY (d.owner_user_id = $2) DESC, dc.updated_at DESC LIMIT 1`, input.UserFlashcardID, userID).Scan(&deckID, &deckCardID, &frontText, &reading, &backText)
	if mirrorErr == nil {
		attemptResult := "remembered"
		hints := []string{}
		if grade == GradeAgain {
			attemptResult = "needsReview"
		} else if grade == GradeHard {
			hints = []string{"reading"}
		}
		contentVer := ComputeCardContentVersion(frontText, reading, backText)
		if err := lockAttemptSeqTx(ctx, tx, userID); err != nil {
			return fmt.Errorf("flashcardreview: lock web attempt seq: %w", err)
		}
		if _, err := tx.Exec(ctx, `INSERT INTO learning.client_review_attempt
			(user_id, client_mutation_id, deck_id, deck_card_id, skill, result, hints, rating, content_version, elapsed_ms, answered_at)
			VALUES ($1, $2, $3, $4, 'selfRecall', $5, $6, $7, $8, $9, $10)
			ON CONFLICT (user_id, client_mutation_id) DO NOTHING`,
			userID, "web/"+reviewEventID, deckID, deckCardID, attemptResult, hints, RatingFromGrade(grade), contentVer, input.ElapsedMs, input.ReviewedAt,
		); err != nil {
			return fmt.Errorf("flashcardreview: mirror web attempt: %w", err)
		}
	} else if !errors.Is(mirrorErr, pgx.ErrNoRows) {
		return fmt.Errorf("flashcardreview: lookup deck card for attempt mirror: %w", mirrorErr)
	}

	if err := tx.Commit(ctx); err != nil {
		return fmt.Errorf("flashcardreview: commit: %w", err)
	}
	return nil
}

// previewNextIntervals runs the same FSRS step SubmitReview would for every rating.
func previewNextIntervals(c DueFlashcard, updatedAt time.Time, latestEventAt *time.Time, now time.Time) map[string]int {
	preview := make(map[string]int, 4)
	for _, grade := range []FSRSGrade{GradeAgain, GradeHard, GradeGood, GradeEasy} {
		_, next := stepUserFlashcardFSRS(
			c.State, c.SchedulerAlgorithm, c.EaseFactor, c.IntervalDays, c.Repetitions, c.Lapses,
			c.DueAt, updatedAt, c.Stability, c.Difficulty, c.LastReviewedAt, latestEventAt, grade, now,
		)
		preview[RatingFromGrade(grade)] = next.IntervalDays
	}
	return preview
}

// Lock the account before review state so review writes and erasure take locks in the same order.
func lockReviewOwner(ctx context.Context, tx pgx.Tx, userID string) error {
	if _, err := tx.Exec(ctx, "SELECT id FROM profile.user_profile WHERE id=$1 FOR KEY SHARE", userID); err != nil {
		return fmt.Errorf("flashcardreview: lock account: %w", err)
	}
	return nil
}

// resolveEffectiveFSRSBaseline returns the authoritative prior FSRS-6 state and effective
// last-reviewed timestamp, detecting stale backfilled FSRS columns left behind if a legacy
// SM-2 binary updated the row during the migrate-before-reload deployment window.
func resolveEffectiveFSRSBaseline(
	currentState, algorithm string,
	easeFactor float64,
	intervalDays, repetitions, lapses int,
	previousDue, updatedAt time.Time,
	stability, difficulty *float64,
	lastReviewedAt, latestEventAt *time.Time,
) (*FSRSState, *time.Time) {
	var effectiveLastRev *time.Time
	if lastReviewedAt != nil {
		t := lastReviewedAt.UTC()
		effectiveLastRev = &t
	}
	if latestEventAt != nil && (effectiveLastRev == nil || latestEventAt.After(*effectiveLastRev)) {
		t := latestEventAt.UTC()
		effectiveLastRev = &t
	}

	stale := stability == nil || difficulty == nil || *stability <= 0 || algorithm != FSRS6Algorithm || lastReviewedAt == nil
	if !stale && latestEventAt != nil && latestEventAt.After(*lastReviewedAt) {
		stale = true
	}
	// Only treat an interval mismatch as a legacy SM-2 cutover write when intervalDays > 0,
	// so admin force_reintroduce (which sets state='relearning', interval_days=0 without
	// inserting a review_event) preserves stored FSRS stability/difficulty.
	if !stale && intervalDays > 0 && updatedAt.After(*lastReviewedAt) && NewDefaultFSRSScheduler().IntervalDays(*stability) != intervalDays {
		stale = true
	}

	if !stale {
		return &FSRSState{
			Algorithm:    FSRS6Algorithm,
			Stability:    *stability,
			Difficulty:   *difficulty,
			Due:          previousDue,
			LastReview:   lastReviewedAt.UTC(),
			Reviews:      repetitions,
			Lapses:       lapses,
			IntervalDays: intervalDays,
		}, effectiveLastRev
	}

	var lastRev time.Time
	if effectiveLastRev != nil {
		lastRev = *effectiveLastRev
	}
	prev := ConvertSM2ToFSRS6(currentState, easeFactor, intervalDays, repetitions, lapses, previousDue, lastRev, updatedAt)
	return prev, effectiveLastRev
}

func stepUserFlashcardFSRS(
	currentState, algorithm string,
	easeFactor float64,
	intervalDays, repetitions, lapses int,
	previousDue, updatedAt time.Time,
	stability, difficulty *float64,
	lastReviewedAt, latestEventAt *time.Time,
	grade FSRSGrade,
	reviewedAt time.Time,
) (string, FSRSState) {
	prev, _ := resolveEffectiveFSRSBaseline(
		currentState, algorithm, easeFactor, intervalDays, repetitions, lapses,
		previousDue, updatedAt, stability, difficulty, lastReviewedAt, latestEventAt,
	)
	next := NewDefaultFSRSScheduler().Next(prev, grade, reviewedAt)
	nextCardState := "review"
	if grade == GradeAgain {
		nextCardState = "learning"
	}
	return nextCardState, next
}

// GetDistractors returns wrong answer options for a specific flashcard review.
func (s *Store) GetDistractors(ctx context.Context, userID, userFlashcardID string, limit int) ([]Distractor, error) {
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()
	if limit <= 0 || limit > 20 {
		limit = 5
	}
	// Verify ownership
	const ownerQ = `SELECT card_id FROM learning.user_flashcard WHERE id = $1 AND user_id = $2`
	var cardID string
	if err := s.db.QueryRow(ctx, ownerQ, userFlashcardID, userID).Scan(&cardID); err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, ErrNotFound
		}
		return nil, fmt.Errorf("flashcardreview: verify ownership: %w", err)
	}
	// Use canonical flashcard variants; custom cards are limited to their visible deck.
	// Exclude blank or identical back_text to the current card, and deduplicate candidates
	// by normalized back_text before sampling.
	const q = `SELECT id, back_text, source_type
		FROM (
			SELECT DISTINCT ON (lower(btrim(candidate.back_text)))
				candidate.id, candidate.back_text, candidate.source_type
			FROM learning.flashcard_variant current
			JOIN learning.flashcard_variant candidate
			  ON candidate.status = 'active'
			 AND candidate.source_type = current.source_type
			 AND candidate.id <> current.id
			 AND btrim(candidate.back_text) <> ''
			 AND lower(btrim(candidate.back_text)) <> lower(btrim(current.back_text))
			 AND (
				(current.source_type = 'custom' AND candidate.source_id = current.source_id
				 AND EXISTS (SELECT 1 FROM learning.deck d JOIN learning.deck_card dc ON dc.deck_id = d.id
					WHERE d.id = current.source_id AND dc.card_id = candidate.id AND dc.deleted_at IS NULL AND d.status = 'active'
					AND (d.owner_user_id = $3 OR d.visibility = 'public')))
				OR (current.source_type <> 'custom' AND candidate.source_id <> current.source_id)
			 )
			WHERE current.id = $1
			ORDER BY lower(btrim(candidate.back_text)), RANDOM()
		) deduped
		ORDER BY RANDOM() LIMIT $2`
	rows, err := s.db.Query(ctx, q, cardID, limit, userID)
	if err != nil {
		return nil, fmt.Errorf("flashcardreview: get distractors: %w", err)
	}
	defer rows.Close()
	var distractors []Distractor
	for rows.Next() {
		var d Distractor
		if err := rows.Scan(&d.ID, &d.Content, &d.Type); err != nil {
			return nil, fmt.Errorf("flashcardreview: scan distractor: %w", err)
		}
		distractors = append(distractors, d)
	}
	if distractors == nil {
		distractors = []Distractor{}
	}
	return distractors, nil
}

// GetComebackSummary returns aggregated comeback mode statistics for the user.
func (s *Store) GetComebackSummary(ctx context.Context, userID string) (*ComebackSummary, error) {
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()
	const q = `SELECT
		COUNT(*) FILTER (WHERE comeback_mode = true) as total,
		COUNT(*) FILTER (WHERE comeback_mode = true AND due_at <= NOW()) as due_now,
		COUNT(*) FILTER (WHERE comeback_mode = true AND updated_at >= CURRENT_DATE) as completed_today
	FROM learning.user_flashcard WHERE user_id = $1`
	var summary ComebackSummary
	if err := s.db.QueryRow(ctx, q, userID).Scan(&summary.TotalComebackCards, &summary.DueNow, &summary.CompletedToday); err != nil {
		return nil, fmt.Errorf("flashcardreview: comeback summary: %w", err)
	}
	return &summary, nil
}

const (
	minEaseFactor = 1.3
	maxEaseFactor = 2.8
)

// computeSRSNext is the legacy SM-2 spaced repetition algorithm retained for
// historical characterization tests in srs_test.go; active scheduling uses FSRS-6 (fsrs.go).
func computeSRSNext(state string, ease float64, interval, reps, lapses int, rating string) (string, float64, int, int, int) {
	effectiveEase := clampEase(ease)
	switch rating {
	case "again":
		return "learning", clampEase(effectiveEase - 0.2), 0, 0, lapses + 1
	case "hard":
		newInterval := maxInt(1, int(float64(interval)*1.2))
		newReps := reps + 1
		newState := state
		if newReps >= 3 {
			newState = "review"
		}
		return newState, clampEase(effectiveEase - 0.15), newInterval, newReps, lapses
	case "good":
		newInterval := interval
		if interval == 0 {
			newInterval = 1
		} else {
			newInterval = int(float64(interval) * effectiveEase)
		}
		newReps := reps + 1
		newState := state
		if newReps >= 3 {
			newState = "review"
		}
		return newState, effectiveEase, newInterval, newReps, lapses
	case "easy":
		newInterval := interval
		if interval == 0 {
			newInterval = 4
		} else {
			newInterval = int(float64(interval) * effectiveEase * 1.3)
		}
		return "review", clampEase(effectiveEase + 0.15), newInterval, reps + 1, lapses
	default:
		return state, ease, interval, reps, lapses
	}
}

func clampEase(ease float64) float64 {
	if ease < minEaseFactor {
		return minEaseFactor
	}
	if ease > maxEaseFactor {
		return maxEaseFactor
	}
	return ease
}

func maxInt(a, b int) int {
	if a > b {
		return a
	}
	return b
}

// Ensure json import is used (for potential future config fields).
var _ = json.RawMessage{}
