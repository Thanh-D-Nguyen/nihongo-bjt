package main

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"time"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/kiokoto/nihongo-bjt/api-go/cmd/asset-ingest/internal/bjtbundle"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/media"
)

// Private staging only. GetAsset requires active status. No audience or
// redistribution license can be inferred from generated media provenance.
const stageFolder = "bjt-staging"

func runBJTIngest(root, source, mode, backup string, out io.Writer, pin ...string) error {
	publication := mode == "publish" || mode == "publish-dry-run" || mode == "publish-rollback"
	if !publication && mode != "dry-run" && mode != "apply" && mode != "undo" {
		return errors.New("unknown BJT ingest mode")
	}
	restore := mode == "undo" || mode == "publish-rollback"
	var p bjtbundle.Plan
	var err error
	if restore {
		p, err = restorePlan(backup, mode)
	} else {
		p, err = bjtbundle.Inspect(root, source, mode == "dry-run", pin...)
	}
	if err != nil {
		return err
	}
	blockers := p.Blockers()
	report := struct {
		bjtbundle.Plan
		Mode                string
		Candidates, Changed int
		Publishable         bool
		Blockers            []string
		Publication         *publishCounts `json:",omitempty"`
	}{Plan: p, Mode: mode, Candidates: len(p.Items), Blockers: blockers, Publishable: len(blockers) == 0 && !restore}
	if restore {
		report.Blockers = nil
	}
	if publication {
		if mode == "publish" && !report.Publishable {
			return fmt.Errorf("publication blocked: %v", report.Blockers)
		}
		report.Publication = &publishCounts{}
		report.Changed, err = withBJTTransaction(p, mode, func(ctx context.Context, tx pgx.Tx, dir string) (int, error) {
			return bindBundle(ctx, tx, dir, backup, mode, p, report.Publication)
		})
	} else if mode != "dry-run" {
		report.Changed, err = stageTransaction(root, mode, backup, p)
	}
	if err != nil {
		return err
	}
	return json.NewEncoder(out).Encode(report)
}

func stageTransaction(root, mode, backup string, p bjtbundle.Plan) (int, error) {
	return withBJTTransaction(p, mode, func(ctx context.Context, tx pgx.Tx, dir string) (int, error) {
		return stageFiles(ctx, tx, root, dir, backup, mode, p)
	})
}

func withBJTTransaction(p bjtbundle.Plan, mode string, run func(context.Context, pgx.Tx, string) (int, error)) (int, error) {
	base, dsn := os.Getenv("MEDIA_BASE_PATH"), os.Getenv("DATABASE_URL")
	if mode != "undo" && mode != "publish-rollback" && !filepath.IsAbs(base) || dsn == "" || !p.Complete {
		return 0, errors.New("require complete bundle and configured runtime")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Minute)
	defer cancel()
	db, err := pgxpool.New(ctx, dsn)
	if err != nil {
		return 0, errors.New("invalid database configuration")
	}
	defer db.Close()
	opts := pgx.TxOptions{IsoLevel: pgx.Serializable}
	// The final inventory check must see outside links committed since
	// preflight. The advisory lock serializes lifecycle operations and the
	// publisher holds ordered asset and inventory row locks through commit.
	if mode == "publish" || mode == "undo" {
		opts.IsoLevel = pgx.ReadCommitted
	}
	if mode == "publish-dry-run" {
		opts.AccessMode = pgx.ReadOnly
	}
	tx, err := db.BeginTx(ctx, opts)
	if err != nil {
		return 0, errors.New("cannot start BJT staging transaction")
	}
	defer tx.Rollback(ctx)
	if _, err = tx.Exec(ctx, `SELECT pg_advisory_xact_lock(hashtext('bjt-staging'))`); err != nil {
		return 0, err
	}
	n, err := run(ctx, tx, filepath.Join(base, stageFolder))
	if err != nil {
		return 0, err
	}
	return n, tx.Commit(ctx)
}

// Fence even direct SQL writers from the final link scan through commit.
// Fail on contention instead of waiting while holding asset and question locks.
func lockQuestionWrites(ctx context.Context, tx pgx.Tx) error {
	_, err := tx.Exec(ctx, "LOCK TABLE assessment.bjt_question IN SHARE MODE NOWAIT")
	return err
}

// No existing row is edited. The backup records the empty registry baseline,
// the exact batch and every claimed ID. Replays must match the same receipt.
func stageFiles(ctx context.Context, tx pgx.Tx, root, dir, backup, mode string, p bjtbundle.Plan) (int, error) {
	receipt, fresh, err := batchReceipt(ctx, tx, backup, p, nil, mode == "undo")
	if err != nil {
		return 0, err
	}
	var pending []bjtbundle.Item
	for _, x := range p.Items {
		present, err := stageExists(ctx, tx, x, receipt.Anchor)
		if err != nil {
			return 0, err
		}
		if fresh && present {
			return 0, errors.New("existing registry requires original backup")
		}
		if present == (mode == "undo") {
			pending = append(pending, x)
		}
	}
	if len(pending) != 0 && len(pending) != len(p.Items) {
		return 0, errors.New("partial staging state")
	}
	if fresh {
		if err = receipt.save(backup); err != nil {
			return 0, err
		}
	}
	if mode == "apply" {
		if err = stageBlobs(root, dir, p.Items); err != nil {
			return 0, err
		}
	}
	if mode == "undo" && len(pending) > 0 {
		if err := lockQuestionWrites(ctx, tx); err != nil {
			return 0, err
		}
		forbidden := make(map[string]media.QuestionBinding, len(pending))
		for _, x := range pending {
			forbidden[x.ID] = media.QuestionBinding{}
		}
		if err := media.CheckQuestionLinks(ctx, tx, forbidden); err != nil {
			return 0, fmt.Errorf("refusing undo: %w", err)
		}
	}
	for _, x := range pending {
		if err = changeStage(ctx, tx, x, mode, receipt.Anchor); err != nil {
			return 0, err
		}
	}
	return len(pending), nil
}

func saveReceipt(path string, raw []byte) error {
	f, err := os.OpenFile(path, os.O_WRONLY|os.O_CREATE|os.O_EXCL, 0600)
	if err != nil {
		return err
	}
	if _, err = f.Write(raw); err == nil {
		err = f.Sync()
	}
	return errors.Join(err, f.Close(), syncPath(filepath.Dir(path)))
}

func syncPath(path string) error {
	f, err := os.Open(path)
	if err != nil {
		return err
	}
	return errors.Join(f.Sync(), f.Close())
}

func restorePlan(path, mode string) (bjtbundle.Plan, error) {
	r, err := loadReceipt(path)
	if err != nil {
		return bjtbundle.Plan{}, err
	}
	if r == nil || (mode == "undo") != (r.Before == nil) {
		return bjtbundle.Plan{}, errors.New("restore requires matching receipt")
	}
	return bjtbundle.Plan{Complete: true, ManifestSHA: r.Anchor.Manifest, SourceSHA: r.Anchor.Source, Evidence: bjtbundle.Evidence{SidecarSHA: r.Anchor.Sidecar}, Items: r.Items}, nil
}

func stageBlobs(root, dir string, items []bjtbundle.Item) error {
	if err := os.Mkdir(dir, 0700); err != nil && !errors.Is(err, os.ErrExist) {
		return err
	}
	if info, err := os.Lstat(dir); err != nil || !info.IsDir() {
		return errors.New("unsafe BJT destination")
	}
	if err := syncPath(filepath.Dir(dir)); err != nil {
		return err
	}
	for _, x := range items {
		data, err := x.Read(root)
		if err != nil {
			return err
		}
		if err = linkBlob(dir, x.ID, data, true); err != nil {
			return fmt.Errorf("private blob %s: %w", x.ID, err)
		}
	}
	return nil
}

func stageExists(ctx context.Context, tx pgx.Tx, x bjtbundle.Item, a anchor) (bool, error) {
	var same, edited bool
	err := tx.QueryRow(ctx, `SELECT COALESCE(id=$1 AND object_key=$2 AND mime_type=$3 AND byte_size=$4
 AND checksum_sha256=$5 AND provider=$6 AND (provenance-'publication')=($7::jsonb || jsonb_build_object('stage',$8::jsonb)) AND status='blocked'
 AND rights_status='pending_review' AND owner_user_id IS NULL AND license IS NULL
 AND accessibility IS NULL AND source_url IS NULL,false), accessibility IS NOT NULL
 FROM media.asset WHERE id=$1 OR object_key=$2 FOR UPDATE`, x.ID, stageFolder+"/"+x.ID, x.MIME, x.Bytes, x.SHA256, x.Provider, x.Provenance, a).Scan(&same, &edited)
	if errors.Is(err, pgx.ErrNoRows) {
		return false, nil
	}
	if err != nil {
		return false, err
	}
	if edited {
		return false, fmt.Errorf("refusing stage change: preserve edited accessibility for asset %s", x.ID)
	}
	if !same {
		return false, fmt.Errorf("registry conflict: %s", x.ID)
	}
	return true, nil
}

func changeStage(ctx context.Context, tx pgx.Tx, x bjtbundle.Item, mode string, a anchor) error {
	if mode == "apply" {
		return updateOne(ctx, tx, `INSERT INTO media.asset(id,object_key,mime_type,byte_size,checksum_sha256,provider,provenance,status,rights_status,updated_at)
 VALUES($1,$2,$3,$4,$5,$6,$7::jsonb || jsonb_build_object('stage',$8::jsonb),'blocked','pending_review',now())`, x.ID, stageFolder+"/"+x.ID, x.MIME, x.Bytes, x.SHA256, x.Provider, x.Provenance, a)
	}
	// Rows were locked and compared in stageExists. Keep immutable blobs for recovery.
	tag, err := tx.Exec(ctx, `DELETE FROM media.asset WHERE id=$1 AND status='blocked' AND rights_status='pending_review'`, x.ID)
	if err != nil {
		return err
	}
	if tag.RowsAffected() != 1 {
		return fmt.Errorf("refusing undo of linked asset %s", x.ID)
	}
	return nil
}
