package main

import (
	"bytes"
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
	"github.com/kiokoto/nihongo-bjt/api-go/internal/media"
)

type testRegistry struct {
	pgx.Tx
	exists, conflict bool
}

func (db *testRegistry) Query(_ context.Context, sql string, _ ...any) (pgx.Rows, error) {
	if !strings.Contains(sql, "link.mime,link.url") {
		return nil, fmt.Errorf("unexpected query: %s", sql)
	}
	return emptyQuestionLinks{}, nil
}

func (db *testRegistry) QueryRow(context.Context, string, ...any) pgx.Row { return db }
func (db *testRegistry) Scan(dst ...any) error {
	if id, ok := dst[0].(*string); ok {
		*id = "test"
		return nil
	}
	if !db.exists {
		return pgx.ErrNoRows
	}
	*dst[0].(*bool) = !db.conflict
	return nil
}
func (db *testRegistry) Exec(_ context.Context, sql string, args ...any) (pgconn.CommandTag, error) {
	if sql == "LOCK TABLE assessment.bjt_question IN SHARE MODE NOWAIT" {
		return pgconn.NewCommandTag("LOCK TABLE"), nil
	}
	db.exists = bytes.Contains([]byte(sql), []byte("INSERT INTO"))
	return pgconn.NewCommandTag("UPDATE 1"), nil
}

func TestBJTStageReplay(t *testing.T) {
	ctx := context.Background()
	db := new(testRegistry)
	root := t.TempDir()
	dir := filepath.Join(root, "private")
	backup := filepath.Join(root, "before.json")
	if err := os.WriteFile(filepath.Join(root, "clip"), []byte("abc"), 0600); err != nil {
		t.Fatal(err)
	}
	x := bjtbundle.Item{ID: "fixture", Path: "clip", SHA256: "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad", Bytes: 3}
	plan := bjtbundle.Plan{Items: []bjtbundle.Item{x}, ManifestSHA: "batch"}
	invoke := func(mode string, want int, fail bool) {
		t.Helper()
		n, err := stageFiles(ctx, db, root, dir, backup, mode, plan)
		if (err != nil) != fail || (!fail && n != want) {
			t.Fatalf("stageFiles(%q) = %d, %v, want %d, fail %v", mode, n, err, want, fail)
		}
	}
	invoke("undo", 0, true)
	invoke("apply", 1, false)
	invoke("apply", 0, false)
	if _, err := stageFiles(ctx, db, root, dir, backup+".other", "apply", plan); err == nil {
		t.Error("stageFiles(existing rows, fresh backup) succeeded, want error")
	}
	db.conflict = true
	invoke("undo", 0, true)
	db.conflict = false
	invoke("undo", 1, false)
	invoke("undo", 0, false)
	invoke("apply", 1, false)
	if err := os.WriteFile(filepath.Join(dir, x.ID), []byte("bad"), 0600); err != nil {
		t.Fatal(err)
	}
	invoke("apply", 0, true)
	if err := os.WriteFile(backup, []byte("wrong"), 0600); err != nil {
		t.Fatal(err)
	}
	invoke("undo", 0, true)
}

func TestBJTStagePostgres(t *testing.T) {
	ctx := context.Background()
	dsn := os.Getenv("TEST_DATABASE_URL")
	if dsn == "" {
		t.Fatal("TEST_DATABASE_URL required for private BJT ingest test")
	}
	db, err := pgxpool.New(ctx, dsn)
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	root := t.TempDir()
	t.Setenv("DATABASE_URL", dsn)
	t.Setenv("MEDIA_BASE_PATH", root)
	if err = os.WriteFile(filepath.Join(root, "test"), []byte("abc"), 0600); err != nil {
		t.Fatal(err)
	}
	x := bjtbundle.Item{ID: uuid.NewString(), Path: "test", SHA256: "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad", Bytes: 3, MIME: "audio/mpeg", Provider: "fixture", Provenance: []byte(`{"source":"test"}`)}
	defer db.Exec(ctx, "DELETE FROM media.asset WHERE id=$1", x.ID)
	p := bjtbundle.Plan{Complete: true, ManifestSHA: "test", Items: []bjtbundle.Item{x}}
	receipt := filepath.Join(root, "receipt")
	invoke := func(mode string, want int, fail bool) {
		t.Helper()
		n, e := stageTransaction(root, mode, receipt, p)
		if (e != nil) != fail || n != want {
			t.Fatalf("stageTransaction(%q) = %d,%v, want %d, fail=%v", mode, n, e, want, fail)
		}
	}
	invoke("apply", 1, false)
	invoke("apply", 0, false)
	if asset, e := media.NewStore(db).GetAsset(ctx, x.ID); e != nil || asset != nil {
		t.Fatalf("GetAsset(staged) = %v,%v, want nil,nil", asset, e)
	}
	if _, err = db.Exec(ctx, "UPDATE media.asset SET license='conflict' WHERE id=$1", x.ID); err != nil {
		t.Fatal(err)
	}
	invoke("undo", 0, true)
	if _, err = db.Exec(ctx, "UPDATE media.asset SET license=NULL WHERE id=$1", x.ID); err != nil {
		t.Fatal(err)
	}
	invoke("undo", 1, false)
	invoke("undo", 0, false)
}

func TestBJTStageGuards(t *testing.T) {
	root := t.TempDir()
	t.Setenv("DATABASE_URL", "")
	if err := runBJTIngest(root, "", "publish", "", new(bytes.Buffer)); err == nil {
		t.Error("runBJTIngest(publish) succeeded, want invalid mode")
	}
	if _, err := stageTransaction(root, "apply", "", bjtbundle.Plan{}); err == nil {
		t.Error("stageTransaction(incomplete) succeeded, want error")
	}
	t.Setenv("DATABASE_URL", "invalid dsn")
	t.Setenv("MEDIA_BASE_PATH", root)
	if _, err := stageTransaction(root, "apply", "", bjtbundle.Plan{Complete: true}); err == nil {
		t.Error("stageTransaction(invalid DSN) succeeded, want error")
	}
	if err := saveReceipt(root, nil); err == nil {
		t.Error("saveReceipt(directory) succeeded, want error")
	}
	dir := filepath.Join(root, "assets")
	if err := os.Symlink(root, dir); err != nil {
		t.Fatal(err)
	}
	if err := stageBlobs(root, dir, nil); err == nil {
		t.Error("stageBlobs(symlink) succeeded, want error")
	}
	if err := stageBlobs(root, root, []bjtbundle.Item{{Path: "absent"}}); err == nil {
		t.Error("stageBlobs(missing file) succeeded, want error")
	}
}
