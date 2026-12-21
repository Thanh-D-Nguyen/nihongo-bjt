package media

import (
	"context"
	"errors"
	"fmt"
	"net/url"
	"path"
	"strings"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5"
)

var ErrQuestionLink = errors.New("media stream conflicts with question mapping")

// Treat a matching route on any origin as a possible reference. A stored
// absolute URL may point back to this deployment through a proxy or alias.
func questionStreamID(raw string) (string, error) {
	raw, _, _ = strings.Cut(raw, "#")
	raw, _, _ = strings.Cut(raw, "?")
	raw = strings.ReplaceAll(strings.TrimSpace(raw), "\\", "/")
	u, err := url.Parse(raw)
	if err != nil {
		return "", ErrQuestionLink
	}
	p := path.Clean("/" + u.Path)
	// net/url treats "api" as the host in //api//media/... . A proxy
	// collapsing repeated slashes can still route it to our stream.
	if u.Scheme == "" && u.Host == "api" && strings.HasPrefix(p, "/media/") {
		p = "/api" + p
	}
	if !strings.HasPrefix(p, "/api/media/") || !strings.HasSuffix(p, "/stream") {
		return "", nil
	}
	id, err := uuid.Parse(strings.TrimSuffix(strings.TrimPrefix(p, "/api/media/"), "/stream"))
	if err != nil || id == uuid.Nil {
		return "", ErrQuestionLink
	}
	return id.String(), nil
}

// QuestionBinding is the only allowed owner and column for a stream.
// Its zero value forbids every reference during removal.
type QuestionBinding struct{ Question, MIME string }

// CheckQuestionLinks scans both columns once per batch, including archived rows.
func CheckQuestionLinks(ctx context.Context, tx pgx.Tx, allowed map[string]QuestionBinding) error {
	rows, err := tx.Query(ctx, `SELECT q.id::text,link.mime,link.url FROM assessment.bjt_question q
 CROSS JOIN LATERAL (VALUES (q.audio_url,'audio/mpeg'),(q.image_url,'image/webp')) AS link(url,mime)
 WHERE link.url IS NOT NULL AND link.url<>''`)
	if err != nil {
		return err
	}
	defer rows.Close()
	for rows.Next() {
		var actual QuestionBinding
		var raw string
		if err := rows.Scan(&actual.Question, &actual.MIME, &raw); err != nil {
			return err
		}
		id, err := questionStreamID(raw)
		if err != nil {
			return fmt.Errorf("question %s: %w", actual.Question, err)
		}
		if expected, ok := allowed[id]; ok && actual != expected {
			return fmt.Errorf("%w: question %s references linked asset %s", ErrQuestionLink, actual.Question, id)
		}
	}
	return rows.Err()
}

// LockQuestionLink serializes stream assignments with BJT staging, publication
// and removal. Missing stream IDs return pgx.ErrNoRows. Read provenance from the locked row, never from a preflight read.
func LockQuestionLink(ctx context.Context, tx pgx.Tx, question, mime string, link *string) error {
	if link == nil || *link == "" {
		return nil
	}
	id, err := questionStreamID(*link)
	if err != nil || id == "" {
		return err
	}
	if LearnerBJTURL(link) == nil {
		return ErrQuestionLink
	}
	if _, err = tx.Exec(ctx, `SELECT pg_advisory_xact_lock(hashtext('bjt-staging'))`); err != nil {
		return err
	}
	var key, kind, owner, status, rights string
	err = tx.QueryRow(ctx, `SELECT object_key,mime_type,coalesce(provenance->>'questionId',''),status,rights_status
 FROM media.asset WHERE id=$1 FOR UPDATE`, id).Scan(&key, &kind, &owner, &status, &rights)
	if err != nil {
		return err
	}
	if strings.HasPrefix(key, "bjt-staging/") || strings.HasPrefix(key, bjtPracticePrefix) {
		if question == "" || !strings.EqualFold(owner, question) || kind != mime || status != "active" || rights != "cleared" {
			return ErrQuestionLink
		}
		return CheckQuestionLinks(ctx, tx, map[string]QuestionBinding{id: {Question: strings.ToLower(question), MIME: mime}})
	}
	return nil
}
