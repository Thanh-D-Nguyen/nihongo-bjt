package main

import (
	"context"
	"encoding/binary"
	"encoding/json"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5/pgxpool"
)

func makeSyntheticWebP(size int, width, height uint16) []byte {
	if size < 30 {
		size = 30
	}
	buf := make([]byte, size)
	copy(buf[0:4], "RIFF")
	binary.LittleEndian.PutUint32(buf[4:8], uint32(size-8))
	copy(buf[8:12], "WEBP")
	copy(buf[12:16], "VP8 ")
	binary.LittleEndian.PutUint32(buf[16:20], uint32(size-20))
	buf[23], buf[24], buf[25] = 0x9d, 0x01, 0x2a
	binary.LittleEndian.PutUint16(buf[26:28], width)
	binary.LittleEndian.PutUint16(buf[28:30], height)
	return buf
}

func defaultTestOpts(sourceDir, manifestPath, targetDir string) options {
	return options{
		sourceDir:     sourceDir,
		manifestPath:  manifestPath,
		targetDir:     targetDir,
		noDB:          true,
		minBytes:      4096,
		maxBytes:      524288,
		minDim:        256,
		maxDim:        2048,
		requireSquare: true,
		license:       "Kiokoto Original (All Rights Reserved)",
	}
}

func TestIngestDryRunAndIdempotentApplyWithPilotFixtures(t *testing.T) {
	ctx := context.Background()
	targetDir := t.TempDir()

	var sourceDir, manifestPath string
	if home, err := os.UserHomeDir(); err == nil {
		pilotDir := filepath.Join(home, "kanji-art-samples")
		pilotManifest := filepath.Join(pilotDir, "pilot_manifest.json")
		if _, err := os.Stat(pilotManifest); err == nil {
			sourceDir = pilotDir
			manifestPath = pilotManifest
		}
	}
	if manifestPath == "" {
		sourceDir = t.TempDir()
		fixtures := map[string]string{
			"米": "u7c73.webp",
			"水": "u6c34.webp",
			"山": "u5c71.webp",
			"猫": "u732b.webp",
		}
		for _, file := range fixtures {
			if err := os.WriteFile(filepath.Join(sourceDir, file), makeSyntheticWebP(8192, 768, 768), 0o644); err != nil {
				t.Fatal(err)
			}
		}
		raw, _ := json.Marshal(fixtures)
		manifestPath = filepath.Join(sourceDir, "manifest.json")
		if err := os.WriteFile(manifestPath, raw, 0o644); err != nil {
			t.Fatal(err)
		}
	}

	// 1. Dry-run must validate all 4 items and write ZERO files to targetDir.
	dryOpts := defaultTestOpts(sourceDir, manifestPath, targetDir)
	dryOpts.dryRun = true
	drySummary, err := run(ctx, dryOpts)
	if err != nil {
		t.Fatalf("dry-run failed: %v", err)
	}
	if drySummary.Validated != 4 || drySummary.FilesCopied != 4 || !drySummary.RegistryChanged {
		t.Fatalf("unexpected dry-run summary: %+v", drySummary)
	}
	entries, err := os.ReadDir(targetDir)
	if err != nil {
		t.Fatal(err)
	}
	if len(entries) != 0 {
		t.Fatalf("dry-run must not create files in targetDir, found %d", len(entries))
	}

	// 2. Apply run copies all 4 files and creates registry.json.
	applyOpts := defaultTestOpts(sourceDir, manifestPath, targetDir)
	applySummary, err := run(ctx, applyOpts)
	if err != nil {
		t.Fatalf("apply run 1 failed: %v", err)
	}
	if applySummary.Validated != 4 || applySummary.FilesCopied != 4 || applySummary.FilesUnchanged != 0 || !applySummary.RegistryChanged {
		t.Fatalf("unexpected apply run 1 summary: %+v", applySummary)
	}
	for _, wantFile := range []string{"u5c71.webp", "u6c34.webp", "u732b.webp", "u7c73.webp", "registry.json"} {
		if _, err := os.Stat(filepath.Join(targetDir, wantFile)); err != nil {
			t.Fatalf("expected target file %s: %v", wantFile, err)
		}
	}

	// 3. Re-running apply is 100% idempotent (0 copies, 4 unchanged, registry unchanged).
	reRunSummary, err := run(ctx, applyOpts)
	if err != nil {
		t.Fatalf("apply run 2 failed: %v", err)
	}
	if reRunSummary.FilesCopied != 0 || reRunSummary.FilesUnchanged != 4 || reRunSummary.RegistryChanged {
		t.Fatalf("second run must be idempotent, got %+v", reRunSummary)
	}
}

func TestIngestManifestFormatsAndQCGate(t *testing.T) {
	ctx := context.Background()
	src := t.TempDir()
	dst := t.TempDir()
	if err := os.WriteFile(filepath.Join(src, "u7c73.webp"), makeSyntheticWebP(8192, 768, 768), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(src, "u6c34.webp"), makeSyntheticWebP(8192, 768, 768), 0o644); err != nil {
		t.Fatal(err)
	}

	// Array format with one PASS and one FAIL item.
	arrManifest := filepath.Join(src, "arr.json")
	if err := os.WriteFile(arrManifest, []byte(`[
		{"character":"米","file":"u7c73.webp","qcStatus":"PASS"},
		{"character":"水","file":"u6c34.webp","qcStatus":"FAIL"}
	]`), 0o644); err != nil {
		t.Fatal(err)
	}

	opts := defaultTestOpts(src, arrManifest, dst)
	summary, err := run(ctx, opts)
	if err != nil {
		t.Fatalf("array manifest failed: %v", err)
	}
	if summary.Validated != 1 || summary.SkippedQC != 1 {
		t.Fatalf("expected 1 validated + 1 skipped QC, got %+v", summary)
	}

	// Strict QC rejects the FAIL item.
	opts.strictQC = true
	if _, err := run(ctx, opts); err == nil || !strings.Contains(err.Error(), "strict QC") {
		t.Fatalf("expected strict QC failure, got %v", err)
	}

	// Flat character->file map format.
	mapManifest := filepath.Join(src, "map.json")
	if err := os.WriteFile(mapManifest, []byte(`{"米":"u7c73.webp","水":"u6c34.webp"}`), 0o644); err != nil {
		t.Fatal(err)
	}
	mapOpts := defaultTestOpts(src, mapManifest, t.TempDir())
	mapSummary, err := run(ctx, mapOpts)
	if err != nil {
		t.Fatalf("map manifest failed: %v", err)
	}
	if mapSummary.Validated != 2 {
		t.Fatalf("expected 2 validated from map manifest, got %d", mapSummary.Validated)
	}
}

func TestIngestGenerationResultsUseStagedQCApprovedFiles(t *testing.T) {
	src, outside, dst := t.TempDir(), t.TempDir(), t.TempDir()
	local := filepath.Join(src, "u7c73.webp")
	stale := filepath.Join(outside, "u7c73.webp")
	if err := os.WriteFile(local, makeSyntheticWebP(8192, 768, 768), 0o644); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(stale, makeSyntheticWebP(4096, 768, 768), 0o644); err != nil {
		t.Fatal(err)
	}
	raw, err := json.Marshal(map[string]any{
		"pipeline": "kanji-art", "checkpoint": "test-model", "items": []manifestItem{
			{Character: "米", File: stale, QCStatus: "PASS"},
			{Character: "水"},
			{Character: "山", QCStatus: "PENDING_VISUAL_QC"},
		},
	})
	if err != nil {
		t.Fatal(err)
	}
	manifest := filepath.Join(src, "results_manifest.json")
	if err := os.WriteFile(manifest, raw, 0o644); err != nil {
		t.Fatal(err)
	}
	opts := defaultTestOpts(src, manifest, dst)
	opts.dryRun = true
	summary, err := run(context.Background(), opts)
	if err != nil {
		t.Fatalf("ingest generation results: %v, want successful preview using staged QC-approved files", err)
	}
	if summary.Validated != 1 || summary.SkippedQC != 2 || summary.Items[0].SourceFile != local || summary.Items[0].Source != "kiokoto-watercolor/test-model" {
		t.Fatalf("ingest generation results = %+v, want one staged, provenance-labeled file and two QC skips", summary)
	}
}

func TestIngestGenerationResultsRejectMismatchedStagedWebP(t *testing.T) {
	for _, tc := range []struct {
		name     string
		metadata string
	}{
		{name: "bytes", metadata: `"bytes":4096,"width":768,"height":768`},
		{name: "dimensions", metadata: `"bytes":8192,"width":512,"height":512`},
	} {
		t.Run(tc.name, func(t *testing.T) {
			src, dst := t.TempDir(), t.TempDir()
			if err := os.WriteFile(filepath.Join(src, "u7c73.webp"), makeSyntheticWebP(8192, 768, 768), 0o644); err != nil {
				t.Fatal(err)
			}
			manifest := filepath.Join(src, "results_manifest.json")
			raw := `{"pipeline":"kanji-art","items":[{"character":"米","qcStatus":"PASS",` + tc.metadata + `}]}`
			if err := os.WriteFile(manifest, []byte(raw), 0o644); err != nil {
				t.Fatal(err)
			}
			opts := defaultTestOpts(src, manifest, dst)
			opts.dryRun = true
			if _, err := run(context.Background(), opts); err == nil || !strings.Contains(err.Error(), "generation manifest") {
				t.Errorf("ingest generation results with mismatched %s = %v, want an error identifying the generation manifest mismatch", tc.name, err)
			}
		})
	}
}

func TestIngestValidationRejectsInvalidAssets(t *testing.T) {
	ctx := context.Background()
	cases := []struct {
		name      string
		fileBytes []byte
		wantErr   string
	}{
		{"too small", makeSyntheticWebP(1024, 768, 768), "< min"},
		{"too large", makeSyntheticWebP(600000, 768, 768), "> max"},
		{"non-square", makeSyntheticWebP(8192, 768, 512), "must be square"},
		{"too small dim", makeSyntheticWebP(8192, 128, 128), "< min"},
		{"corrupt non-webp", append([]byte("\x89PNG\r\n\x1a\n"), make([]byte, 5000)...), "invalid WebP"},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			src := t.TempDir()
			if err := os.WriteFile(filepath.Join(src, "u7c73.webp"), tc.fileBytes, 0o644); err != nil {
				t.Fatal(err)
			}
			manifest := filepath.Join(src, "manifest.json")
			if err := os.WriteFile(manifest, []byte(`{"米":"u7c73.webp"}`), 0o644); err != nil {
				t.Fatal(err)
			}
			opts := defaultTestOpts(src, manifest, t.TempDir())
			opts.dryRun = true
			_, err := run(ctx, opts)
			if err == nil || !strings.Contains(err.Error(), tc.wantErr) {
				t.Fatalf("expected error containing %q, got %v", tc.wantErr, err)
			}
		})
	}
}

func TestIngestDatabaseIdempotentAgainstTestDB(t *testing.T) {
	dbURL := strings.TrimSpace(os.Getenv("TEST_DATABASE_URL"))
	if dbURL == "" {
		t.Skip("TEST_DATABASE_URL not set; skipping DB ingestion integration test")
	}
	ctx := context.Background()
	pool, err := pgxpool.New(ctx, dbURL)
	if err != nil {
		t.Fatalf("connect test db: %v", err)
	}
	// Register pool.Close via t.Cleanup BEFORE row-delete cleanups so LIFO order
	// deletes fixture rows while the pool is still open.
	t.Cleanup(pool.Close)

	// Insert isolated test kanji rows with unique characters and clean up afterwards.
	suffix := uuid.NewString()[:2]
	chars := []string{"米" + suffix, "水" + suffix}
	ids := make([]string, len(chars))
	for i, ch := range chars {
		ids[i] = uuid.NewString()
		if _, err := pool.Exec(ctx, `INSERT INTO content.kanji (id, character, meaning_vi, status, created_at, updated_at)
			VALUES ($1, $2, 'INGEST_TEST', 'active', NOW(), NOW())`, ids[i], ch); err != nil {
			t.Fatalf("insert kanji fixture %s: %v", ch, err)
		}
		id := ids[i]
		t.Cleanup(func() {
			if _, err := pool.Exec(context.Background(), `DELETE FROM content.kanji WHERE id=$1`, id); err != nil {
				t.Errorf("cleanup kanji fixture %s: %v", id, err)
			}
		})
	}

	src := t.TempDir()
	dst := t.TempDir()
	manifestMap := map[string]string{}
	for i, ch := range chars {
		fname := "fixture_" + string(rune('a'+i)) + ".webp"
		if err := os.WriteFile(filepath.Join(src, fname), makeSyntheticWebP(8192, 768, 768), 0o644); err != nil {
			t.Fatal(err)
		}
		manifestMap[ch] = fname
	}
	raw, _ := json.Marshal(manifestMap)
	manifestPath := filepath.Join(src, "manifest.json")
	if err := os.WriteFile(manifestPath, raw, 0o644); err != nil {
		t.Fatal(err)
	}

	opts := defaultTestOpts(src, manifestPath, dst)
	opts.noDB = false
	opts.databaseURL = dbURL

	// 1. Dry-run previews 2 DB updates without mutating content.kanji.
	opts.dryRun = true
	dryRes, err := run(ctx, opts)
	if err != nil {
		t.Fatalf("db dry-run failed: %v", err)
	}
	if dryRes.DBUpdated != 2 || dryRes.DBUnchanged != 0 {
		t.Fatalf("dry-run DB counts mismatch: %+v", dryRes)
	}
	var imgPath *string
	if err := pool.QueryRow(ctx, `SELECT image_path FROM content.kanji WHERE id=$1`, ids[0]).Scan(&imgPath); err != nil {
		t.Fatal(err)
	}
	if imgPath != nil {
		t.Fatalf("dry-run must not mutate DB image_path, got %q", *imgPath)
	}

	// 2. Apply updates both rows and writes files.
	opts.dryRun = false
	applyRes, err := run(ctx, opts)
	if err != nil {
		t.Fatalf("db apply run 1 failed: %v", err)
	}
	if applyRes.DBUpdated != 2 || applyRes.DBUnchanged != 0 || applyRes.FilesCopied != 2 {
		t.Fatalf("apply run 1 counts mismatch: %+v", applyRes)
	}
	if err := pool.QueryRow(ctx, `SELECT image_path FROM content.kanji WHERE id=$1`, ids[0]).Scan(&imgPath); err != nil {
		t.Fatal(err)
	}
	if imgPath == nil || !strings.HasPrefix(*imgPath, "kanji-illustrations/") || !strings.HasSuffix(*imgPath, ".webp") {
		t.Fatalf("unexpected DB image_path after apply: %v", imgPath)
	}

	// 3. Re-run is 100% idempotent (0 files copied, 0 DB rows updated).
	reRunRes, err := run(ctx, opts)
	if err != nil {
		t.Fatalf("db apply run 2 failed: %v", err)
	}
	if reRunRes.DBUpdated != 0 || reRunRes.DBUnchanged != 2 || reRunRes.FilesCopied != 0 || reRunRes.FilesUnchanged != 2 {
		t.Fatalf("apply run 2 must be idempotent, got %+v", reRunRes)
	}
}
