package main

import (
	"bytes"
	"context"
	"crypto/rand"
	"crypto/sha256"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"reflect"
	"slices"
	"strings"

	"github.com/jackc/pgx/v5"
	"github.com/kiokoto/nihongo-bjt/api-go/cmd/asset-ingest/internal/bjtbundle"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/media"
)

// Counts describe transitions, including projected changes in a read-only run.
type publishCounts struct {
	Assets, AudioURLs, ImageURLs int
	Alts                         int      `json:",omitempty"`
	Archived                     []string `json:",omitempty"`
}
type binding struct {
	Asset, Question, MIME, Status, Rights string
	License, URL                          *string
}
type anchor struct {
	Batch, Environment, BeforeSHA, ItemsSHA, Manifest, Source, Sidecar string
	StageBatch                                                         string `json:",omitempty"`
}
type publicationReceipt struct {
	Anchor anchor
	Items  []bjtbundle.Item
	Before []binding // nil means an empty registry before staging
	// Alts pins each question's image_alt before publication filled it.
	Alts map[string]*string `json:",omitempty"`
}

func digest(raw []byte) string { return fmt.Sprintf("%x", sha256.Sum256(raw)) }

func (r *publicationReceipt) encode() ([]byte, error) {
	before, err := json.Marshal(r.Before)
	if err != nil {
		return nil, err
	}
	items, err := json.Marshal(r.Items)
	if err != nil {
		return nil, err
	}
	r.Anchor.BeforeSHA, r.Anchor.ItemsSHA = digest(before), digest(items)
	data, err := json.Marshal(r)
	if err != nil {
		return nil, err
	}
	return json.Marshal(struct {
		Snapshot json.RawMessage
		SHA256   string
	}{data, digest(data)})
}

func loadReceipt(path string) (*publicationReceipt, error) {
	if !filepath.IsAbs(path) {
		return nil, errors.New("require absolute receipt path")
	}
	info, err := os.Lstat(path)
	if errors.Is(err, os.ErrNotExist) {
		return nil, nil
	}
	if err != nil || !info.Mode().IsRegular() || info.Mode().Perm()&0077 != 0 || info.Size() > 16<<20 {
		return nil, errors.New("unsafe receipt")
	}
	raw, err := os.ReadFile(path)
	var saved struct{ Snapshot publicationReceipt }
	if err == nil {
		err = bjtbundle.DecodeJSON(raw, &saved)
	}
	if err != nil {
		return nil, fmt.Errorf("invalid receipt: %w", err)
	}
	r := saved.Snapshot
	canonical, err := r.encode()
	if err != nil || !bytes.Equal(raw, canonical) || len(r.Items) == 0 || r.Anchor.Batch == "" {
		return nil, errors.New("damaged receipt")
	}
	return &r, nil
}

func batchReceipt(ctx context.Context, tx pgx.Tx, path string, p bjtbundle.Plan, before []binding, restore bool) (*publicationReceipt, bool, error) {
	r, err := loadReceipt(path)
	if err != nil {
		return nil, false, err
	}
	if r == nil && restore {
		return nil, false, errors.New("restore requires original receipt")
	}
	var identity string
	var canReadSystemID bool
	err = tx.QueryRow(ctx, `SELECT json_build_array(current_database(),oid,'media.asset'::regclass::oid)::text,
 has_function_privilege('pg_catalog.pg_control_system()', 'EXECUTE')
 FROM pg_database WHERE datname=current_database()`).Scan(&identity, &canReadSystemID)
	if err != nil {
		return nil, false, err
	}
	if canReadSystemID {
		var systemID string
		if err = tx.QueryRow(ctx, `SELECT system_identifier::text FROM pg_catalog.pg_control_system()`).Scan(&systemID); err != nil {
			return nil, false, err
		}
		identity += ":" + systemID
	}
	env := digest([]byte(identity))
	if r != nil {
		items, err := json.Marshal(p.Items)
		if err != nil {
			return nil, false, err
		}
		a := r.Anchor
		if a.Environment != env || a.Manifest != p.ManifestSHA || a.Source != p.SourceSHA || a.Sidecar != p.SidecarSHA || a.ItemsSHA != digest(items) || len(r.Before) != len(before) {
			return nil, false, errors.New("receipt environment or batch mismatch")
		}
		for i, b := range r.Before {
			x := p.Items[i]
			if b.Asset != x.ID || b.Question != x.QuestionID || b.MIME != x.MIME || !b.staged() {
				return nil, false, fmt.Errorf("invalid receipt entry %s", x.ID)
			}
		}
		if !restore {
			// A previous attempt may have left a receipt before a sync failure.
			if err := errors.Join(syncPath(path), syncPath(filepath.Dir(path))); err != nil {
				return nil, false, err
			}
		}
		return r, false, nil
	}
	var random [32]byte
	if _, err := rand.Read(random[:]); err != nil {
		return nil, false, err
	}
	r = &publicationReceipt{Anchor: anchor{Batch: fmt.Sprintf("%x", random), Environment: env, Manifest: p.ManifestSHA, Source: p.SourceSHA, Sidecar: p.SidecarSHA}, Items: p.Items, Before: before}
	return r, true, nil
}

func (r *publicationReceipt) save(path string) error {
	raw, err := r.encode()
	if err != nil {
		return err
	}
	if len(raw) > 16<<20 {
		return errors.New("receipt too large")
	}
	return saveReceipt(path, raw)
}

func (b binding) staged() bool {
	return b.Status == "blocked" && b.Rights == "pending_review" && b.License == nil
}

func (b binding) active() binding {
	license := "original-generated"
	if b.MIME == "audio/mpeg" {
		license = "ElevenLabs commercial"
	}
	url := "/api/media/" + b.Asset + "/stream"
	b.Status, b.Rights, b.License, b.URL = "active", "cleared", &license, &url
	return b
}

// Rollback still requires every receipt field (including exact nested rights
// evidence), but preserves extra editorial keys and source/accessibility edits.
func currentBinding(ctx context.Context, tx pgx.Tx, x bjtbundle.Item, dry, rollback bool, saved **anchor, questionStatus, stageBatch *string) (binding, error) {
	b := binding{Asset: x.ID, Question: x.QuestionID, MIME: x.MIME}
	const query = `SELECT a.status,a.rights_status,a.license,CASE WHEN a.mime_type='audio/mpeg' THEN q.audio_url ELSE q.image_url END,a.provenance->'publication',q.status,a.provenance->'stage'->>'Batch'
 FROM media.asset a JOIN assessment.bjt_question q ON q.id=$1
 WHERE a.id=$2 AND a.object_key=$3 AND a.mime_type=$4 AND a.byte_size=$5 AND a.checksum_sha256=$6
 AND a.provider=$7 AND jsonb_typeof(a.provenance->'stage')='object' AND a.owner_user_id IS NULL
 AND CASE WHEN $9::boolean THEN NOT EXISTS (
  SELECT 1 FROM jsonb_each($8::jsonb) p WHERE a.provenance->p.key IS DISTINCT FROM p.value)
 ELSE (a.provenance-'stage'-'publication')=$8::jsonb AND a.source_url IS NULL AND a.accessibility IS NULL END`
	sql := query
	if !dry {
		sql += " FOR UPDATE OF a,q"
	}
	err := tx.QueryRow(ctx, sql, x.QuestionID, x.ID, stageFolder+"/"+x.ID, x.MIME, x.Bytes, x.SHA256, x.Provider, x.Provenance, rollback).Scan(&b.Status, &b.Rights, &b.License, &b.URL, saved, questionStatus, stageBatch)
	if err != nil {
		return b, fmt.Errorf("missing or inconsistent staged mapping %s: %w", x.ID, err)
	}
	return b, nil
}

func bindBundle(ctx context.Context, tx pgx.Tx, dir, path, mode string, p bjtbundle.Plan, n *publishCounts) (int, error) {
	dry, undo := mode == "publish-dry-run", mode == "publish-rollback"
	if !dry && !undo && (mode != "publish" || len(p.Blockers()) != 0) {
		return 0, errors.New("invalid or unverified publication")
	}
	// Rollback has only the original receipt. The registry count, item digest
	// and database publication anchor below must still match that exact batch.
	items := len(p.Items)
	seen := map[string]bool{}
	if !p.Complete || items < 504 || items > 504+600 {
		return 0, errors.New("invalid BJT asset inventory")
	}
	if !undo {
		expected := 504 + 600
		for _, section := range p.Sections {
			expected -= section.PriorImages
		}
		if len(p.QuestionIDs) != 846 || items != expected {
			return 0, fmt.Errorf("expected 846 questions and %d assets", expected)
		}
		for _, q := range p.Questions {
			if q.ImageURL != nil && *q.ImageURL != "" {
				// Reserve this mapping just as if it had already been bound.
				seen[q.ID+":image/webp"] = true
			}
		}
	}
	var count, active int
	registry := `SELECT status FROM media.asset WHERE provenance->>'manifest'=$1 ORDER BY id`
	if !dry {
		registry += " FOR UPDATE"
	}
	if err := tx.QueryRow(ctx, `SELECT count(*),count(*) FILTER(WHERE status='active') FROM (`+registry+`) batch`, p.ManifestSHA).Scan(&count, &active); err != nil || count != items {
		return 0, fmt.Errorf("expected exactly %d assets for manifest, got %d (%v)", items, count, err)
	}
	if !undo {
		if err := verifyQuestions(ctx, tx, p, dry, active == items); err != nil {
			return 0, err
		}
	}
	var receipt *publicationReceipt
	var fresh bool
	var stored *anchor
	var stageBatch string
	if !undo {
		if info, err := os.Lstat(dir); err != nil || !info.IsDir() {
			return 0, errors.New("unsafe staging directory")
		}
	}
	current := make([]binding, len(p.Items))
	audio, images, staged := 0, 0, 0
	for i, x := range p.Items {
		key := x.QuestionID + ":" + x.MIME
		if seen[key] || seen[x.ID] {
			return 0, fmt.Errorf("duplicate mapping %s", key)
		}
		seen[key], seen[x.ID] = true, true
		if x.MIME == "audio/mpeg" && x.Provider == "ElevenLabs" {
			audio++
		} else if x.MIME == "image/webp" {
			images++
		} else {
			return 0, fmt.Errorf("unsupported asset %s", x.ID)
		}
		if !undo {
			blob := x
			blob.Path = x.ID
			if _, err := blob.Read(dir); err != nil {
				return 0, err
			}
		}
		var a *anchor
		var status, stage string
		b, err := currentBinding(ctx, tx, x, dry, undo, &a, &status, &stage)
		if err != nil {
			return 0, err
		}
		if status != "published" && undo && !seen["archived:"+x.QuestionID] {
			seen["archived:"+x.QuestionID] = true
			n.Archived = append(n.Archived, x.QuestionID)
		}
		if stage == "" || i > 0 && stage != stageBatch {
			return 0, errors.New("missing or mixed stage batches")
		}
		stageBatch = stage
		if i > 0 && !reflect.DeepEqual(a, stored) {
			return 0, errors.New("mixed publication anchors")
		}
		stored = a
		current[i] = b
		if undo {
			continue
		}
		if b.staged() {
			staged++
		} else if !reflect.DeepEqual(b, b.active()) {
			return 0, fmt.Errorf("conflicting publication question %s asset %s", x.QuestionID, x.ID)
		}
	}
	if audio != 504 || images != items-504 || staged != 0 && staged != items {
		return 0, fmt.Errorf("inconsistent batch: audio=%d, images=%d, staged=%d", audio, images, staged)
	}
	alts := map[string]string{}
	var altIDs []string
	for _, x := range p.Items {
		if x.Alt != "" && x.MIME == "image/webp" {
			alts[x.QuestionID] = x.Alt
			altIDs = append(altIDs, x.QuestionID)
		}
	}
	currentAlts := map[string]*string{}
	if len(altIDs) > 0 {
		if err := tx.QueryRow(ctx, `SELECT COALESCE(jsonb_object_agg(id::text,image_alt),'{}'::jsonb) FROM assessment.bjt_question WHERE id::text=ANY($1::text[])`, altIDs).Scan(&currentAlts); err != nil {
			return 0, err
		}
	}
	if !dry {
		var err error
		receipt, fresh, err = batchReceipt(ctx, tx, path, p, current, undo)
		if err != nil {
			return 0, err
		}
		// Undo deletes the registry. Even a re-applied stage receipt cannot
		// prove an old publication file was never committed. Never promote it.
		if !undo && staged != 0 && !fresh {
			return 0, errors.New("publishing staged assets requires a new receipt path")
		}
		if fresh {
			receipt.Anchor.StageBatch = stageBatch
			receipt.Alts = currentAlts
		}
		// Legacy receipts without StageBatch still require the exact DB anchor.
		if receipt.Anchor.StageBatch != "" && receipt.Anchor.StageBatch != stageBatch {
			return 0, errors.New("receipt differs from DB stage anchor")
		}
		if (undo || staged == 0) && (fresh || stored == nil || *stored != receipt.Anchor) {
			return 0, errors.New("receipt differs from DB publication anchor")
		}
		if undo {
			for i, b := range current {
				prior := receipt.Before[i].URL
				if reflect.DeepEqual(b.URL, prior) {
					continue
				}
				if !reflect.DeepEqual(b.URL, b.active().URL) {
					return 0, fmt.Errorf("foreign URL on question %s", b.Question)
				}
				// Restore the pinned original URL even when its old media row
				// is absent. Any existing BJT row must match under lock.
				if err := media.LockQuestionLink(ctx, tx, b.Question, b.MIME, prior); err != nil && !errors.Is(err, pgx.ErrNoRows) {
					return 0, err
				}
			}
		}
		if staged != 0 && !reflect.DeepEqual(current, receipt.Before) {
			return 0, errors.New("binding changed since receipt")
		}
		if fresh {
			if err = receipt.save(path); err != nil {
				return 0, err
			}
		}
	}
	for i, b := range current {
		target := b.active()
		if undo {
			target = receipt.Before[i]
		}
		if b.Status != target.Status || b.Rights != target.Rights || !reflect.DeepEqual(b.License, target.License) {
			n.Assets++
			if !dry {
				if err := updateOne(ctx, tx, `UPDATE media.asset SET status=$2,rights_status=$3,license=$4,provenance=jsonb_set(provenance,'{publication}',$5::jsonb),updated_at=now() WHERE id=$1`, b.Asset, target.Status, target.Rights, target.License, receipt.Anchor); err != nil {
					return 0, err
				}
			}
		}
		if !reflect.DeepEqual(b.URL, target.URL) {
			sql := `UPDATE assessment.bjt_question SET image_url=$2,updated_at=now() WHERE id=$1 AND (status='published' OR $3::boolean) AND image_url IS NOT DISTINCT FROM $4::text`
			if b.MIME == "audio/mpeg" {
				n.AudioURLs++
				sql = `UPDATE assessment.bjt_question SET audio_url=$2,updated_at=now() WHERE id=$1 AND (status='published' OR $3::boolean) AND audio_url IS NOT DISTINCT FROM $4::text`
			} else {
				n.ImageURLs++
			}
			if !dry {
				if err := updateOne(ctx, tx, sql, b.Question, target.URL, undo, b.URL); err != nil {
					return 0, err
				}
			}
		}
		if !dry {
			var status, stage string
			actual, err := currentBinding(ctx, tx, p.Items[i], false, undo, &stored, &status, &stage)
			if err != nil || stage != stageBatch || !undo && status != "published" || stored == nil || *stored != receipt.Anchor || !reflect.DeepEqual(actual, target) {
				return 0, fmt.Errorf("publication verification failed for %s (%v)", b.Asset, err)
			}
		}
	}
	if err := bindAlts(ctx, tx, dry, undo, alts, altIDs, currentAlts, receipt, n); err != nil {
		return 0, err
	}
	if dry {
		return 0, nil
	}
	if !undo {
		if err := lockQuestionWrites(ctx, tx); err != nil {
			return 0, err
		}
		if err := verifyQuestions(ctx, tx, p, false, true); err != nil {
			return 0, err
		}
	}
	return n.Assets + n.AudioURLs + n.ImageURLs + n.Alts, nil
}

// bindAlts fills empty learner alt text from the manifest on publish and
// restores the pinned value on rollback unless an editor changed it since.
func bindAlts(ctx context.Context, tx pgx.Tx, dry, undo bool, alts map[string]string, ids []string, current map[string]*string, receipt *publicationReceipt, n *publishCounts) error {
	for _, id := range ids {
		alt, cur := alts[id], current[id]
		from, to := cur, &alt
		if undo {
			prior, pinned := receipt.Alts[id]
			if !pinned || cur == nil || *cur != alt {
				continue
			}
			to = prior
		} else if cur != nil && *cur != "" {
			continue
		}
		n.Alts++
		if !dry {
			sql := `UPDATE assessment.bjt_question SET image_alt=$2,updated_at=now() WHERE id=$1 AND (status='published' OR $4::boolean) AND image_alt IS NOT DISTINCT FROM $3::text`
			if err := updateOne(ctx, tx, sql, id, to, from, undo); err != nil {
				return err
			}
		}
	}
	return nil
}

func updateOne(ctx context.Context, tx pgx.Tx, sql string, args ...any) error {
	tag, err := tx.Exec(ctx, sql, args...)
	if err != nil {
		return err
	}
	if tag.RowsAffected() != 1 {
		return fmt.Errorf("expected one changed row for %v, got %d", args[0], tag.RowsAffected())
	}
	return nil
}

// Recheck the complete inventory, including text-only questions and additions
// to the same tests. The foreign link query is the last SQL before commit.
func verifyQuestions(ctx context.Context, tx pgx.Tx, p bjtbundle.Plan, dry, replay bool) error {
	want := map[string]bjtbundle.Question{}
	var slugs []string
	for _, q := range p.Questions {
		want[q.ID] = q
		slugs = append(slugs, q.Test)
	}
	if len(want) != 846 {
		return errors.New("invalid question inventory")
	}
	if replay {
		for _, x := range p.Items {
			q := want[x.QuestionID]
			url := "/api/media/" + x.ID + "/stream"
			if x.MIME == "audio/mpeg" {
				q.AudioURL = &url
			} else {
				q.ImageURL = &url
				if q.Alt == "" {
					q.Alt = x.Alt
				}
			}
			want[q.ID] = q
		}
	}
	query := `SELECT jsonb_agg(snapshot) FROM (
 SELECT q.id,q.quality_flags,q.prompt,q.scenario,q.explanation_vi,q.audio_script,q.audio_url,q.image_url,q.image_alt,q.image_prompt,
 s.code AS section_code,t.slug AS test_slug,
 (SELECT jsonb_agg(o) FROM (SELECT option_key AS key,text,is_correct FROM assessment.bjt_question_option
 WHERE question_id=q.id ORDER BY option_key FOR UPDATE) o) AS options
 FROM assessment.bjt_question q JOIN assessment.bjt_test_section s ON s.id=q.section_id
 JOIN assessment.bjt_mock_test t ON t.id=s.test_id
 WHERE q.status='published' AND (q.id::text=ANY($1::text[]) OR t.slug=ANY($2::text[])) ORDER BY q.id FOR UPDATE) snapshot`
	if dry {
		query = strings.ReplaceAll(query, " FOR UPDATE", "")
	}
	var rows []bjtbundle.Question
	if err := tx.QueryRow(ctx, query, p.QuestionIDs, slugs).Scan(&rows); err != nil {
		return err
	}
	var conflicts []string
	// Catch orphaned active batches even if someone cleared their question URLs,
	// and stream references from other tests (including archived clones).
	var bindings map[string]media.QuestionBinding
	if err := tx.QueryRow(ctx, `WITH conflicting_links AS (
 SELECT id,status,mime_type,provenance->>'questionId' AS question_id,provenance->>'manifest' AS manifest
 FROM media.asset WHERE object_key LIKE 'bjt-staging/%' AND provenance->>'questionId'=ANY($1::text[]))
 SELECT array_agg(question_id) FILTER (WHERE status='active' AND manifest IS DISTINCT FROM $2),
 jsonb_object_agg(id,jsonb_build_object('question',question_id,'mime',mime_type))
 FROM conflicting_links`, p.QuestionIDs, p.ManifestSHA).Scan(&conflicts, &bindings); err != nil {
		return err
	}
	if err := media.CheckQuestionLinks(ctx, tx, bindings); err != nil {
		return err
	}

	for _, got := range rows {
		q, ok := want[got.ID]
		if !ok {
			conflicts = append(conflicts, got.ID+" extra")
			continue
		}
		delete(want, got.ID)
		got.Sort()
		// Both are typed, sorted snapshots with nullable URLs. No maps or raw JSON.
		a, err := json.Marshal(q)
		if err != nil {
			return err
		}
		b, err := json.Marshal(got)
		if err != nil {
			return err
		}
		if sha256.Sum256(a) != sha256.Sum256(b) {
			var fields []string
			if len(q.Options) != len(got.Options) {
				fields = append(fields, "options.count")
			} else {
				for i, o := range q.Options {
					actual := got.Options[i]
					if o.Key != actual.Key {
						fields = append(fields, "options.key")
					}
					if o.Text != actual.Text {
						fields = append(fields, o.Key+".text")
					}
					if o.Correct != actual.Correct {
						fields = append(fields, o.Key+".is_correct")
					}
				}
			}
			for name, pair := range map[string][2]any{
				"test_slug": {q.Test, got.Test}, "section_code": {q.Section, got.Section}, "prompt": {q.Prompt, got.Prompt},
				"audio_script":                        {q.Script, got.Script},
				"quality_flags.bjtDisplayPermutation": {q.Flags.Order, got.Flags.Order},
				"audio_url":                           {q.AudioURL, got.AudioURL}, "image_url": {q.ImageURL, got.ImageURL}, "scenario": {q.Scenario, got.Scenario},
				"image_alt": {q.Alt, got.Alt}, "image_prompt": {q.Brief, got.Brief}, "explanation_vi": {q.Explanation, got.Explanation},
			} {
				if !reflect.DeepEqual(pair[0], pair[1]) {
					fields = append(fields, name)
				}
			}
			slices.Sort(fields)
			conflicts = append(conflicts, got.ID+" "+strings.Join(fields, ","))
		}
	}
	for id := range want {
		conflicts = append(conflicts, id+" missing/unpublished")
	}
	if len(conflicts) > 0 {
		slices.Sort(conflicts)
		return fmt.Errorf("question drift: %s", strings.Join(conflicts, "; "))
	}
	return nil
}
