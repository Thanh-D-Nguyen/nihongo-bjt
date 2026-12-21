package media

import (
	"context"
	"errors"
	"net/url"
	"path"
	"strings"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5"
)

var ErrQuestionLink = errors.New("media stream conflicts with question mapping")

// LockQuestionLink serializes stream assignments with BJT staging, publication
// and removal. Missing stream IDs return pgx.ErrNoRows. Read provenance from the locked row, never from a preflight read.
func LockQuestionLink(ctx context.Context, tx pgx.Tx, question, mime string, link *string) error {
	if link == nil || *link == "" {
		return nil
	}
	u, err := url.Parse(strings.ReplaceAll(strings.TrimSpace(*link), "\\", "/"))
	if err != nil {
		return ErrQuestionLink
	}
	p := path.Clean("/" + u.Path)
	if !strings.HasPrefix(p, "/api/media/") || !strings.HasSuffix(p, "/stream") {
		return nil
	}
	id, err := uuid.Parse(strings.TrimSuffix(strings.TrimPrefix(p, "/api/media/"), "/stream"))
	if err != nil {
		return ErrQuestionLink
	}
	if _, err = tx.Exec(ctx, `SELECT pg_advisory_xact_lock(hashtext('bjt-staging'))`); err != nil {
		return err
	}
	var key, kind, owner, status, rights string
	err = tx.QueryRow(ctx, `SELECT object_key,mime_type,coalesce(provenance->>'questionId',''),status,rights_status
 FROM media.asset WHERE id=$1 FOR UPDATE`, id.String()).Scan(&key, &kind, &owner, &status, &rights)
	if err != nil {
		return err
	}
	if strings.HasPrefix(key, "bjt-staging/") || strings.HasPrefix(key, bjtPracticePrefix) {
		if question == "" || !strings.EqualFold(owner, question) || kind != mime || status != "active" || rights != "cleared" {
			return ErrQuestionLink
		}
		// Metadata can be edited independently of question links.
		var conflict bool
		err = tx.QueryRow(ctx, `SELECT EXISTS(SELECT 1 FROM assessment.bjt_question
 WHERE (audio_url=$1 AND (id<>$2 OR $3::text<>'audio/mpeg'))
 OR (image_url=$1 AND (id<>$2 OR $3::text<>'image/webp')))`, "/api/media/"+id.String()+"/stream", question, mime).Scan(&conflict)
		if err != nil {
			return err
		}
		if conflict {
			return ErrQuestionLink
		}
	}
	return nil
}
