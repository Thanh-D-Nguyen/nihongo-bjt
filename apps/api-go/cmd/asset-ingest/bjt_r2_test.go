package main

import (
	"context"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgconn"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/kiokoto/nihongo-bjt/api-go/cmd/asset-ingest/internal/bjtbundle"
)

type r2Batch struct {
	db                        *pgxpool.Pool
	root, stage, pub, outside string
	p                         bjtbundle.Plan
}

func newR2Batch(t *testing.T) *r2Batch {
	t.Helper()
	return newBatchWithPrior(t, 5)
}

func newBatchWithPrior(t *testing.T, kept int) *r2Batch {
	t.Helper()
	ctx := context.Background()
	dsn := os.Getenv("TEST_DATABASE_URL")
	if dsn == "" {
		t.Fatal("require disposable TEST_DATABASE_URL")
	}
	db, err := pgxpool.New(ctx, dsn)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(db.Close)
	root, path, p, _ := stagedWithPrior(t, "/api/media/"+uuid.NewString()+"/stream", kept)
	t.Setenv("DATABASE_URL", dsn)
	t.Setenv("MEDIA_BASE_PATH", root)
	b := &r2Batch{db, root, path + ".stage", path, uuid.NewString(), p}
	slug, section := uuid.NewString(), uuid.NewString()
	b.p.ManifestSHA = digest([]byte(slug))
	t.Cleanup(func() {
		for q, arg := range map[string]string{"DELETE FROM assessment.bjt_mock_test WHERE slug=$1": slug, "DELETE FROM media.asset WHERE provenance->>'manifest'=$1": b.p.ManifestSHA} {
			if _, err := db.Exec(ctx, q, arg); err != nil {
				t.Error(err)
			}
		}
	})
	batch := new(pgx.Batch)
	batch.Queue("INSERT INTO assessment.bjt_mock_test(slug,title_vi,updated_at) VALUES($1,'R2',now())", slug)
	batch.Queue("INSERT INTO assessment.bjt_test_section(id,test_id,code,title_vi,display_order) SELECT $1,id,'LC_SCENE','R2',1 FROM assessment.bjt_mock_test WHERE slug=$2", section, slug)
	const insert = `INSERT INTO assessment.bjt_question(id,section_id,prompt,explanation_vi,skill_tag,audio_url,image_url,status,updated_at) VALUES($1,$2,'','','R2',$3,$4,$5,now())`
	batch.Queue(insert, b.outside, section, nil, nil, "archived")
	ids := map[string]string{}
	for i := range p.Questions {
		q := &p.Questions[i]
		old := q.ID
		q.ID, q.Test, q.Section = uuid.NewString(), slug, "LC_SCENE"
		ids[old] = q.ID
		p.QuestionIDs[i] = q.ID
		batch.Queue(insert, q.ID, section, q.AudioURL, q.ImageURL, "published")
		batch.Queue("INSERT INTO assessment.bjt_question_option(question_id,option_key,text,is_correct) VALUES($1,'A','',true)", q.ID)
	}
	if err := db.SendBatch(ctx, batch).Close(); err != nil {
		t.Fatal(err)
	}
	for i := range p.Items {
		x := &p.Items[i]
		x.Path, x.ID, x.QuestionID = x.ID, uuid.NewString(), ids[x.QuestionID]
		if x.MIME == "image/webp" {
			x.Provider = "kiokoto-editorial"
		}
		x.Provenance = []byte(fmt.Sprintf(`{"manifest":%q,"questionId":%q}`, b.p.ManifestSHA, x.QuestionID))
	}
	b.run(t, "apply", b.stage, 1104-kept, "")
	return b
}

func (b *r2Batch) run(t *testing.T, mode, path string, want int, reason string) {
	t.Helper()
	p := b.p
	var err error
	if mode == "publish-rollback" || mode == "undo" {
		p, err = restorePlan(path, mode)
		if err != nil {
			t.Fatal(err)
		}
	}
	n, err := withBJTTransaction(p, mode, func(ctx context.Context, tx pgx.Tx, dir string) (int, error) {
		if mode == "apply" || mode == "undo" {
			return stageFiles(ctx, tx, b.root, dir, path, mode, p)
		}
		return bindBundle(ctx, tx, dir, path, mode, p, &publishCounts{})
	})
	if n != want || (err != nil) != (reason != "") || err != nil && !strings.Contains(err.Error(), reason) {
		t.Fatalf("%s(%s) = %d, %v, want %d, reason %q", mode, filepath.Base(path), n, err, want, reason)
	}
}

func TestBJTR2_P1_2Restage(t *testing.T) {
	b := newR2Batch(t)
	b.run(t, "publish", b.pub, 2348, "")
	b.run(t, "publish", b.pub, 0, "")
	b.run(t, "publish-rollback", b.pub, 2348, "")
	b.run(t, "publish-rollback", b.pub, 0, "")
	b.run(t, "undo", b.stage, 1099, "")
	b.run(t, "undo", b.stage, 0, "")
	b.run(t, "apply", b.stage+"2", 1099, "")
	b.run(t, "publish", b.pub, 0, "new receipt")
	ctx := context.Background()
	id := b.p.Items[0].ID
	stage, err := loadReceipt(b.stage + "2")
	if err != nil {
		t.Fatal(err)
	}
	setStage := func(batch string) {
		t.Helper()
		if _, err := b.db.Exec(ctx, `UPDATE media.asset SET provenance=jsonb_set(provenance,'{stage,Batch}',to_jsonb($2::text)) WHERE id=$1`, id, batch); err != nil {
			t.Fatal(err)
		}
	}
	setStage("wrong")
	b.run(t, "publish", b.pub+"2", 0, "mixed stage")
	setStage(stage.Anchor.Batch)
	b.run(t, "publish", b.pub+"2", 2348, "")
	first, err := loadReceipt(b.pub)
	if err != nil {
		t.Fatal(err)
	}
	second, err := loadReceipt(b.pub + "2")
	if err != nil || second.Anchor.Batch == first.Anchor.Batch || second.Anchor.StageBatch != stage.Anchor.Batch {
		t.Fatalf("second publication reused batch or failed: %v", err)
	}
	b.run(t, "publish-rollback", b.pub, 0, "anchor")
	b.run(t, "publish-rollback", b.pub+"2", 2348, "")
	b.run(t, "undo", b.stage+"2", 1099, "")
}

func TestBJTR2_P1_7Accessibility(t *testing.T) {
	b := newR2Batch(t)
	b.run(t, "publish", b.pub, 2348, "")
	ctx := context.Background()
	id := b.p.Items[504].ID
	if _, err := b.db.Exec(ctx, `UPDATE media.asset SET accessibility='{"alt":"図"}' WHERE id=$1`, id); err != nil {
		t.Fatal(err)
	}
	t.Setenv("MEDIA_BASE_PATH", "")
	b.run(t, "publish-rollback", b.pub, 2348, "")
	b.run(t, "publish-rollback", b.pub, 0, "")
	b.run(t, "undo", b.stage, 0, "accessibility")
	var alt string
	if err := b.db.QueryRow(ctx, "SELECT accessibility->>'alt' FROM media.asset WHERE id=$1 AND status='blocked'", id).Scan(&alt); err != nil || alt != "図" {
		t.Fatalf("after rollback and refused undo alt = %q, %v, want 図", alt, err)
	}
}

// Interleave an actual READ COMMITTED writer after the first asset UPDATE.
type r2Interleave struct {
	pgx.Tx
	write func() error
}

func (tx *r2Interleave) Exec(ctx context.Context, sql string, args ...any) (pgconn.CommandTag, error) {
	tag, err := tx.Tx.Exec(ctx, sql, args...)
	if err == nil && tx.write != nil && strings.HasPrefix(sql, "UPDATE media.asset") {
		err = tx.write()
		tx.write = nil
	}
	return tag, err
}

func TestBJTR2_P1_6ConcurrentLink(t *testing.T) {
	b := newR2Batch(t)
	url := "/api/media/" + b.p.Items[0].ID + "/stream"
	n, err := withBJTTransaction(b.p, "publish", func(ctx context.Context, tx pgx.Tx, dir string) (int, error) {
		interleave := &r2Interleave{tx, func() error {
			_, e := b.db.Exec(ctx, "UPDATE assessment.bjt_question SET audio_url=$2 WHERE id=$1", b.outside, url)
			return e
		}}
		return bindBundle(ctx, interleave, dir, b.pub, "publish", b.p, &publishCounts{})
	})
	var links, active int
	if e := b.db.QueryRow(context.Background(), `SELECT count(*),(SELECT count(*) FROM media.asset WHERE provenance->>'manifest'=$2 AND status='active') FROM assessment.bjt_question WHERE audio_url=$1`, url, b.p.ManifestSHA).Scan(&links, &active); e != nil {
		t.Fatal(e)
	}
	if err == nil || !strings.Contains(err.Error(), b.outside) || links != 1 || active != 0 || n != 0 {
		t.Fatalf("publish concurrent link = %d, %v, links=%d active=%d, want conflict, 1 outside link, 0 active", n, err, links, active)
	}
	if _, e := b.db.Exec(context.Background(), "UPDATE assessment.bjt_question SET audio_url=NULL WHERE id=$1", b.outside); e != nil {
		t.Fatal(e)
	}
	b.run(t, "publish", b.pub, 0, "new receipt")
	b.run(t, "publish", b.pub+".retry", 2348, "")
}

func TestBJTR2_P1_4Receipt(t *testing.T) {
	path := filepath.Join(t.TempDir(), "receipt")
	if err := saveReceipt(path, []byte(`{"Snapshot":{"Items":[{"Provenance":{"key":1,"\u004bey":2}}]}}`)); err != nil {
		t.Fatal(err)
	}
	if _, err := loadReceipt(path); err == nil || !strings.Contains(err.Error(), "duplicate") || !strings.Contains(err.Error(), "Key") {
		t.Errorf("loadReceipt duplicate = %v, want duplicate Key", err)
	}
}

// Coordinator R2 decision on PostgreSQL: the five legacy image links are never
// replaced, 150 empty alts are filled from the manifest, and rollback restores both.
func TestBJTR2_N1F3LegacyLinksAndAlt(t *testing.T) {
	b := newR2Batch(t)
	ctx := context.Background()
	state := func() (legacy, bound, alts int) {
		t.Helper()
		if err := b.db.QueryRow(ctx, `SELECT count(*) FILTER (WHERE image_url NOT LIKE '/api/media/%' OR image_url NOT IN (SELECT '/api/media/'||id||'/stream' FROM media.asset WHERE provenance->>'manifest'=$2)),
			count(*) FILTER (WHERE image_url IN (SELECT '/api/media/'||id||'/stream' FROM media.asset WHERE provenance->>'manifest'=$2)),
			count(*) FILTER (WHERE image_alt LIKE 'alt %')
			FROM assessment.bjt_question WHERE id::text = ANY($1) AND image_url IS NOT NULL`, b.p.QuestionIDs, b.p.ManifestSHA).Scan(&legacy, &bound, &alts); err != nil {
			t.Fatal(err)
		}
		return
	}
	var prior string
	if err := b.db.QueryRow(ctx, `SELECT image_url FROM assessment.bjt_question WHERE id=$1`, b.p.QuestionIDs[504]).Scan(&prior); err != nil {
		t.Fatal(err)
	}
	b.run(t, "publish-dry-run", b.pub, 0, "")
	b.run(t, "publish", b.pub, 2348, "")
	if legacy, bound, alts := state(); legacy != 5 || bound != 595 || alts != 150 {
		t.Fatalf("after publish legacy=%d bound=%d alts=%d, want 5/595/150", legacy, bound, alts)
	}
	var kept int
	if err := b.db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id::text = ANY($1) AND image_url=$2`, b.p.QuestionIDs[504:509], prior).Scan(&kept); err != nil || kept != 5 {
		t.Fatalf("legacy URLs kept = %d (%v), want 5", kept, err)
	}
	b.run(t, "publish", b.pub, 0, "")
	b.run(t, "publish-rollback", b.pub, 2348, "")
	b.run(t, "publish-rollback", b.pub, 0, "")
	if legacy, bound, alts := state(); legacy != 5 || bound != 0 || alts != 0 {
		t.Fatalf("after rollback legacy=%d bound=%d alts=%d, want 5/0/0", legacy, bound, alts)
	}
	var nulls int
	if err := b.db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id::text = ANY($1) AND image_alt IS NULL`, b.p.QuestionIDs).Scan(&nulls); err != nil || nulls != 846 {
		t.Fatalf("rollback must restore NULL alt exactly: %d (%v)", nulls, err)
	}
	b.run(t, "undo", b.stage, 1099, "")
}

func TestBJTR3_PermutationDrift(t *testing.T) {
	b := newR2Batch(t)
	if _, err := b.db.Exec(context.Background(), `UPDATE assessment.bjt_question SET quality_flags='{"bjtDisplayPermutation":["D","C","B","A"]}' WHERE id=$1`, b.p.QuestionIDs[0]); err != nil {
		t.Fatal(err)
	}
	b.run(t, "publish-dry-run", "", 0, "bjtDisplayPermutation")
}

func TestBJTR4_PreservePriorImages(t *testing.T) {
	b := newBatchWithPrior(t, 34)
	ctx := context.Background()
	check := func(want int) {
		t.Helper()
		var kept, total int
		if err := b.db.QueryRow(ctx, `SELECT count(*) FILTER (WHERE image_url=$2),count(image_url)
			FROM assessment.bjt_question WHERE id::text=ANY($1)`, b.p.QuestionIDs, b.p.Questions[504].ImageURL).Scan(&kept, &total); err != nil || kept != 34 || total != want {
			t.Fatalf("kept %d of %d, want 34 of %d: %v", kept, total, want, err)
		}
	}
	check(34)
	b.run(t, "publish-dry-run", b.pub, 0, "")
	b.run(t, "publish", b.pub, 2290, "")
	check(600)
	b.run(t, "publish", b.pub, 0, "")
	b.run(t, "publish-rollback", b.pub, 2290, "")
	b.run(t, "publish-rollback", b.pub, 0, "")
	b.run(t, "undo", b.stage, 1070, "")
	check(34)
}
