package flashcarddeck

import (
	"context"
	"errors"
	"fmt"
	"time"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgconn"
)

// ErrAuthorBlocked is returned when a viewer has blocked a shared deck's author.
var ErrAuthorBlocked = errors.New("flashcarddeck: author blocked")

// IsPublicationRejected identifies transactional failures from the publication policy.
func IsPublicationRejected(err error) bool {
	var pgErr *pgconn.PgError
	return errors.As(err, &pgErr) && pgErr.Code == "23514" && pgErr.ConstraintName == "ugc_publication_screening"
}

// ReportDeck queues a currently public deck for moderation.
func (s *Store) ReportDeck(ctx context.Context, reporterID, deckID, reason string) error {
	return s.report(ctx, reporterID, reason, "deck", &deckID, nil, nil)
}

// ReportSharedDeck queues the active deck identified by the link without retaining its token.
func (s *Store) ReportSharedDeck(ctx context.Context, reporterID, token, reason string) error {
	return s.report(ctx, reporterID, reason, "shared_deck", nil, &token, nil)
}

// ReportCard queues a visible variant, scoped to the supplied link or a public deck.
func (s *Store) ReportCard(ctx context.Context, reporterID, cardID string, deckID, token *string, reason string) error {
	return s.report(ctx, reporterID, reason, "card", deckID, token, &cardID)
}

func (s *Store) report(ctx context.Context, reporterID, reason, kind string, deckID, token, cardID *string) error {
	switch reason {
	case "spam", "abuse", "sexual", "other":
	default:
		return ErrInvalidInput
	}
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()
	// When a link is supplied it is the only access path, even if the same card
	// also appears in a public deck. The queue records the exact containing deck.
	// Blocking an author does not prevent reporting the content afterwards.
	tx, err := s.db.Begin(ctx)
	if err != nil {
		return fmt.Errorf("flashcarddeck: begin report: %w", err)
	}
	defer tx.Rollback(ctx)
	const q = `WITH target AS (
		SELECT d.id FROM learning.deck d
		WHERE d.status='active' AND d.owner_user_id<>$1
		AND (($4::text IS NOT NULL AND d.share_token=$4) OR ($4 IS NULL AND d.visibility='public'))
		AND ($3::uuid IS NULL OR d.id=$3)
		AND ($5::uuid IS NULL OR EXISTS (SELECT 1 FROM learning.deck_card dc
			JOIN learning.flashcard_variant fv ON fv.id=dc.card_id
			WHERE dc.deck_id=d.id AND dc.card_id=$5 AND dc.deleted_at IS NULL AND fv.status='active'))
		ORDER BY d.id LIMIT 1 FOR SHARE OF d
	)
	INSERT INTO ops.deck_report (reporter_user_id, deck_id, reason)
	SELECT $1,id,$2 FROM target
	ON CONFLICT (reporter_user_id, deck_id, reason) DO UPDATE SET reason=EXCLUDED.reason
	RETURNING id, COALESCE($5, deck_id)`
	var reportID, targetID string
	err = tx.QueryRow(ctx, q, reporterID, reason, deckID, token, cardID).Scan(&reportID, &targetID)
	if errors.Is(err, pgx.ErrNoRows) {
		return ErrNotFound
	}
	if err != nil {
		return fmt.Errorf("flashcarddeck: queue report: %w", err)
	}
	tag, err := tx.Exec(ctx, `INSERT INTO ops.deck_report_target (report_id,target_type,target_id)
		VALUES ($1,$2,$3) ON CONFLICT DO NOTHING`, reportID, kind, targetID)
	if err != nil {
		return fmt.Errorf("flashcarddeck: record report target: %w", err)
	}
	if tag.RowsAffected() != 0 {
		// New target evidence can reopen a dismissed report. Repeating an
		// already-recorded report keeps its current review disposition.
		if _, err := tx.Exec(ctx, `UPDATE ops.deck_report
			SET status='pending', reviewed_by=NULL, reviewed_at=NULL, review_note=NULL
			WHERE id=$1 AND status='dismissed'`, reportID); err != nil {
			return fmt.Errorf("flashcarddeck: reopen report: %w", err)
		}
	}
	return tx.Commit(ctx)
}

// BlockDeckAuthor hides a public deck's author from this learner.
func (s *Store) BlockDeckAuthor(ctx context.Context, blockerID, deckID string) error {
	return s.blockAuthor(ctx, blockerID, &deckID, nil)
}

// BlockSharedDeckAuthor hides the author of the deck identified by an active link.
func (s *Store) BlockSharedDeckAuthor(ctx context.Context, blockerID, token string) error {
	return s.blockAuthor(ctx, blockerID, nil, &token)
}

func (s *Store) blockAuthor(ctx context.Context, blockerID string, deckID, token *string) error {
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()
	const q = `WITH target AS (
		SELECT d.owner_user_id FROM learning.deck d
		WHERE d.status='active' AND d.owner_user_id<>$1
			AND ((d.id=$2 AND d.visibility='public') OR d.share_token=$3)
		FOR SHARE OF d
	), blocked AS (
		INSERT INTO ops.deck_author_block (blocker_user_id, blocked_user_id)
		SELECT $1, owner_user_id FROM target ON CONFLICT DO NOTHING
	)
	SELECT EXISTS(SELECT 1 FROM target)`
	var found bool
	if err := s.db.QueryRow(ctx, q, blockerID, deckID, token).Scan(&found); err != nil {
		return fmt.Errorf("flashcarddeck: block deck author: %w", err)
	}
	if !found {
		return ErrNotFound
	}
	return nil
}

// AuthorBlock is an author hidden by the learner.
type AuthorBlock struct {
	AuthorID    string    `json:"authorId"`
	DisplayName string    `json:"displayName"`
	CreatedAt   time.Time `json:"createdAt"`
}

// ListAuthorBlocks returns only the learner's own blocks.
func (s *Store) ListAuthorBlocks(ctx context.Context, blockerID string) ([]AuthorBlock, error) {
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()
	rows, err := s.db.Query(ctx, `SELECT p.moderation_id::text, p.display_name, b.created_at
		FROM ops.deck_author_block b JOIN profile.user_profile p ON p.id=b.blocked_user_id
		WHERE b.blocker_user_id=$1 ORDER BY b.created_at DESC, b.blocked_user_id`, blockerID)
	if err != nil {
		return nil, fmt.Errorf("flashcarddeck: list blocked authors: %w", err)
	}
	return pgx.CollectRows(rows, pgx.RowToStructByPos[AuthorBlock])
}

// UnblockAuthor idempotently removes a block owned by this learner.
func (s *Store) UnblockAuthor(ctx context.Context, blockerID, blockedID string) error {
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()
	_, err := s.db.Exec(ctx, `DELETE FROM ops.deck_author_block b USING profile.user_profile p
		WHERE b.blocker_user_id=$1 AND b.blocked_user_id=p.id AND p.moderation_id=$2`, blockerID, blockedID)
	if err != nil {
		return fmt.Errorf("flashcarddeck: unblock author: %w", err)
	}
	return nil
}
