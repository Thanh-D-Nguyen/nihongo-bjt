// kanji-illustrations-ingest validates original Kanji WebP artwork against a
// character->file manifest, copies validated files atomically and idempotently
// into the self-hosted media directory, updates registry.json, and idempotently
// sets content.kanji.image_path in PostgreSQL.
//
// Usage:
//
//	kanji-illustrations-ingest \
//	  --source-dir ~/kanji-art-samples \
//	  --manifest ~/kanji-art-samples/pilot_manifest.json \
//	  --target-dir /srv/kotobawork/data/media/kanji-illustrations \
//	  --dry-run
package main

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"time"
	"unicode/utf8"

	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/kanjiart"
)

type options struct {
	sourceDir          string
	manifestPath       string
	targetDir          string
	registryFile       string
	databaseURL        string
	noDB               bool
	dryRun             bool
	minBytes           int64
	maxBytes           int64
	minDim             int
	maxDim             int
	requireSquare      bool
	strictQC           bool
	failOnMissingKanji bool
	license            string
	sourceLabel        string
	jsonOutput         bool
}

type manifestItem struct {
	Character        string `json:"character"`
	Codepoint        string `json:"codepoint,omitempty"`
	File             string `json:"file,omitempty"`
	FileStem         string `json:"fileStem,omitempty"`
	QCStatus         string `json:"qcStatus,omitempty"`
	Prompt           string `json:"prompt,omitempty"`
	Checkpoint       string `json:"checkpoint,omitempty"`
	Bytes            *int   `json:"bytes,omitempty"`
	Width            *int   `json:"width,omitempty"`
	Height           *int   `json:"height,omitempty"`
	generationResult bool
}

type validatedAsset struct {
	Character     string `json:"character"`
	Codepoint     string `json:"codepoint"`
	SourceFile    string `json:"sourceFile"`
	Filename      string `json:"filename"`
	ImagePath     string `json:"imagePath"`
	SHA256        string `json:"sha256"`
	Bytes         int64  `json:"bytes"`
	Width         int    `json:"width"`
	Height        int    `json:"height"`
	Format        string `json:"format"`
	License       string `json:"license"`
	Source        string `json:"source"`
	FileAction    string `json:"fileAction"` // "copy", "unchanged", "would-copy"
	DBAction      string `json:"dbAction"`   // "update", "unchanged", "missing-kanji", "would-update", "skipped"
	PreviousPath  string `json:"previousPath,omitempty"`
	ExistingBytes int64  `json:"-"`
	rawBytes      []byte
}

type registryEntry struct {
	Character string `json:"character"`
	Codepoint string `json:"codepoint"`
	Filename  string `json:"filename"`
	ImagePath string `json:"imagePath"`
	SHA256    string `json:"sha256"`
	Bytes     int64  `json:"bytes"`
	Width     int    `json:"width"`
	Height    int    `json:"height"`
	Format    string `json:"format"`
	License   string `json:"license"`
	Source    string `json:"source"`
	UpdatedAt string `json:"updatedAt"`
}

type registryDocument struct {
	SchemaVersion int             `json:"schemaVersion"`
	GeneratedBy   string          `json:"generatedBy"`
	Entries       []registryEntry `json:"entries"`
}

type ingestSummary struct {
	DryRun             bool             `json:"dryRun"`
	SourceDir          string           `json:"sourceDir"`
	ManifestPath       string           `json:"manifestPath"`
	TargetDir          string           `json:"targetDir"`
	RegistryFile       string           `json:"registryFile"`
	DBEnabled          bool             `json:"dbEnabled"`
	TotalManifestItems int              `json:"totalManifestItems"`
	SkippedQC          int              `json:"skippedQc"`
	Validated          int              `json:"validated"`
	FilesCopied        int              `json:"filesCopied"`
	FilesUnchanged     int              `json:"filesUnchanged"`
	DBUpdated          int              `json:"dbUpdated"`
	DBUnchanged        int              `json:"dbUnchanged"`
	DBMissingKanji     int              `json:"dbMissingKanji"`
	RegistryChanged    bool             `json:"registryChanged"`
	Items              []validatedAsset `json:"items"`
}

func main() {
	opts := parseFlags(os.Args[1:])
	summary, err := run(context.Background(), opts)
	if err != nil {
		fmt.Fprintf(os.Stderr, "kanji-illustrations-ingest: %v\n", err)
		os.Exit(1)
	}
	if opts.jsonOutput {
		enc := json.NewEncoder(os.Stdout)
		enc.SetIndent("", "  ")
		_ = enc.Encode(summary)
		return
	}
	printSummary(os.Stdout, summary)
}

func parseFlags(args []string) options {
	fs := flag.NewFlagSet("kanji-illustrations-ingest", flag.ExitOnError)
	defaultTarget := strings.TrimSpace(os.Getenv("KANJI_ILLUSTRATION_DIR"))
	if defaultTarget == "" {
		mediaBase := strings.TrimSpace(os.Getenv("MEDIA_BASE_PATH"))
		if mediaBase == "" {
			mediaBase = "/srv/kotobawork/data/media"
		}
		defaultTarget = filepath.Join(mediaBase, "kanji-illustrations")
	}

	var opts options
	fs.StringVar(&opts.sourceDir, "source-dir", "", "Directory containing input .webp illustration files (defaults to manifest directory)")
	fs.StringVar(&opts.manifestPath, "manifest", "", "Path to manifest JSON file (supports pilot_manifest items, character->file map, or array)")
	fs.StringVar(&opts.targetDir, "target-dir", defaultTarget, "Destination host directory for self-hosted WebP assets")
	fs.StringVar(&opts.registryFile, "registry-file", "", "Path to idempotent provenance registry JSON (defaults to <target-dir>/registry.json)")
	fs.StringVar(&opts.databaseURL, "database-url", os.Getenv("DATABASE_URL"), "PostgreSQL connection URL (defaults to DATABASE_URL env)")
	fs.BoolVar(&opts.noDB, "no-db", false, "Skip PostgreSQL content.kanji.image_path updates")
	fs.BoolVar(&opts.dryRun, "dry-run", false, "Validate and preview planned changes without writing files, registry, or DB")
	fs.Int64Var(&opts.minBytes, "min-bytes", 4096, "Minimum allowed WebP file size in bytes")
	fs.Int64Var(&opts.maxBytes, "max-bytes", 524288, "Maximum allowed WebP file size in bytes")
	fs.IntVar(&opts.minDim, "min-dim", 256, "Minimum allowed WebP width/height in pixels")
	fs.IntVar(&opts.maxDim, "max-dim", 2048, "Maximum allowed WebP width/height in pixels")
	fs.BoolVar(&opts.requireSquare, "require-square", true, "Require WebP width == height")
	fs.BoolVar(&opts.strictQC, "strict-qc", false, "Fail instead of skipping manifest entries whose qcStatus != PASS")
	fs.BoolVar(&opts.failOnMissingKanji, "fail-on-missing-kanji", false, "Fail if any character in manifest is not present in content.kanji")
	fs.StringVar(&opts.license, "license", "Kiokoto Original (All Rights Reserved)", "License string stored in registry.json")
	fs.StringVar(&opts.sourceLabel, "source", "", "Provenance source label stored in registry.json")
	fs.BoolVar(&opts.jsonOutput, "json", false, "Emit machine-readable JSON summary to stdout")
	_ = fs.Parse(args)
	return opts
}

func run(ctx context.Context, opts options) (*ingestSummary, error) {
	if strings.TrimSpace(opts.manifestPath) == "" {
		return nil, errors.New("--manifest is required")
	}
	if opts.minBytes < 0 || opts.maxBytes <= 0 || opts.minBytes > opts.maxBytes {
		return nil, fmt.Errorf("invalid byte bounds: min=%d max=%d", opts.minBytes, opts.maxBytes)
	}
	if opts.minDim <= 0 || opts.maxDim <= 0 || opts.minDim > opts.maxDim {
		return nil, fmt.Errorf("invalid dimension bounds: min=%d max=%d", opts.minDim, opts.maxDim)
	}
	if opts.maxBytes > kanjiart.MaxServeBytes {
		return nil, fmt.Errorf("--max-bytes (%d) exceeds server streaming limit (%d)", opts.maxBytes, kanjiart.MaxServeBytes)
	}

	absManifest, err := filepath.Abs(opts.manifestPath)
	if err != nil {
		return nil, fmt.Errorf("resolve manifest path: %w", err)
	}
	sourceDir := strings.TrimSpace(opts.sourceDir)
	if sourceDir == "" {
		sourceDir = filepath.Dir(absManifest)
	}
	sourceDir, err = filepath.Abs(sourceDir)
	if err != nil {
		return nil, fmt.Errorf("resolve source-dir: %w", err)
	}
	targetDir, err := filepath.Abs(strings.TrimSpace(opts.targetDir))
	if err != nil {
		return nil, fmt.Errorf("resolve target-dir: %w", err)
	}
	registryFile := strings.TrimSpace(opts.registryFile)
	if registryFile == "" {
		registryFile = filepath.Join(targetDir, "registry.json")
	} else {
		registryFile, err = filepath.Abs(registryFile)
		if err != nil {
			return nil, fmt.Errorf("resolve registry-file: %w", err)
		}
	}

	rawManifest, err := os.ReadFile(absManifest)
	if err != nil {
		return nil, fmt.Errorf("read manifest %s: %w", absManifest, err)
	}
	items, defaultSource, err := parseManifest(rawManifest)
	if err != nil {
		return nil, fmt.Errorf("parse manifest %s: %w", absManifest, err)
	}
	if len(items) == 0 {
		return nil, errors.New("manifest contains zero items")
	}

	sourceLabel := strings.TrimSpace(opts.sourceLabel)
	if sourceLabel == "" {
		if defaultSource != "" {
			sourceLabel = defaultSource
		} else {
			sourceLabel = "kiokoto-watercolor-original"
		}
	}

	summary := &ingestSummary{
		DryRun:             opts.dryRun,
		SourceDir:          sourceDir,
		ManifestPath:       absManifest,
		TargetDir:          targetDir,
		RegistryFile:       registryFile,
		DBEnabled:          !opts.noDB && strings.TrimSpace(opts.databaseURL) != "",
		TotalManifestItems: len(items),
	}

	seenChars := make(map[string]string, len(items))
	validated := make([]validatedAsset, 0, len(items))

	for idx, item := range items {
		ch := strings.TrimSpace(item.Character)
		if ch == "" || !utf8.ValidString(ch) {
			return nil, fmt.Errorf("item[%d]: empty or invalid UTF-8 character", idx)
		}
		if prev, dup := seenChars[ch]; dup {
			return nil, fmt.Errorf("item[%d]: duplicate character %q (previously mapped to %s)", idx, ch, prev)
		}

		if status := strings.TrimSpace(item.QCStatus); (item.generationResult || status != "") && !strings.EqualFold(status, "PASS") {
			if opts.strictQC {
				return nil, fmt.Errorf("item[%d] (%s): qcStatus=%q failed strict QC gate", idx, ch, status)
			}
			summary.SkippedQC++
			continue
		}

		srcPath, err := resolveSourceFile(sourceDir, item)
		if err != nil {
			return nil, fmt.Errorf("item[%d] (%s): %w", idx, ch, err)
		}
		seenChars[ch] = srcPath

		asset, err := validateSourceAsset(ch, srcPath, item, opts, sourceLabel)
		if err != nil {
			return nil, fmt.Errorf("item[%d] (%s): %w", idx, ch, err)
		}
		validated = append(validated, asset)
	}

	if len(validated) == 0 {
		return nil, errors.New("no manifest items passed QC/validation")
	}
	summary.Validated = len(validated)

	// Step 1: Copy validated WebP files to targetDir (copy-before-DB-update).
	if !opts.dryRun {
		if err := os.MkdirAll(targetDir, 0o755); err != nil {
			return nil, fmt.Errorf("create target directory %s: %w", targetDir, err)
		}
	}
	for i := range validated {
		dstPath := filepath.Join(targetDir, validated[i].Filename)
		same, err := fileMatchesSHA256(dstPath, validated[i].SHA256)
		if err != nil {
			return nil, fmt.Errorf("inspect target %s: %w", dstPath, err)
		}
		if same {
			validated[i].FileAction = "unchanged"
			summary.FilesUnchanged++
			continue
		}
		if opts.dryRun {
			validated[i].FileAction = "would-copy"
			summary.FilesCopied++
			continue
		}
		if err := writeFileAtomic(dstPath, validated[i].rawBytes, 0o644); err != nil {
			return nil, fmt.Errorf("copy %s -> %s: %w", validated[i].SourceFile, dstPath, err)
		}
		validated[i].FileAction = "copy"
		summary.FilesCopied++
	}

	// Step 2: Update registry.json idempotently.
	regChanged, err := syncRegistryFile(registryFile, validated, opts.dryRun)
	if err != nil {
		return nil, fmt.Errorf("sync registry %s: %w", registryFile, err)
	}
	summary.RegistryChanged = regChanged

	// Step 3: Update content.kanji.image_path in PostgreSQL idempotently.
	if summary.DBEnabled {
		if err := syncDatabase(ctx, opts.databaseURL, validated, opts.dryRun, opts.failOnMissingKanji, summary); err != nil {
			return nil, err
		}
	} else {
		for i := range validated {
			validated[i].DBAction = "skipped"
		}
	}

	summary.Items = validated
	return summary, nil
}

func parseManifest(raw []byte) ([]manifestItem, string, error) {
	trimmed := strings.TrimSpace(string(raw))
	if trimmed == "" {
		return nil, "", errors.New("empty manifest")
	}

	// Format 1: Array of objects: [{"character": "米", "file": "u7c73.webp"}]
	if strings.HasPrefix(trimmed, "[") {
		var list []manifestItem
		if err := json.Unmarshal(raw, &list); err != nil {
			return nil, "", fmt.Errorf("decode array manifest: %w", err)
		}
		return list, "", nil
	}

	// Format 2: Object with "items" array (pilot_manifest.json / kanji-art pipeline format)
	var envelope struct {
		Mode       string          `json:"mode"`
		Pipeline   string          `json:"pipeline"`
		Checkpoint string          `json:"checkpoint"`
		Items      json.RawMessage `json:"items"`
	}
	if err := json.Unmarshal(raw, &envelope); err == nil && len(envelope.Items) > 0 {
		var list []manifestItem
		if err := json.Unmarshal(envelope.Items, &list); err != nil {
			return nil, "", fmt.Errorf("decode manifest.items: %w", err)
		}
		if strings.TrimSpace(envelope.Pipeline) != "" {
			for i := range list {
				list[i].generationResult = true
			}
		}
		defaultSource := ""
		if envelope.Checkpoint != "" {
			defaultSource = "kiokoto-watercolor/" + envelope.Checkpoint
		} else if envelope.Mode != "" {
			defaultSource = "kiokoto-watercolor/" + envelope.Mode
		}
		return list, defaultSource, nil
	}

	// Format 3: Flat character->filename map: {"米": "u7c73.webp", "水": "u6c34.webp"}
	var mapping map[string]string
	if err := json.Unmarshal(raw, &mapping); err == nil && len(mapping) > 0 {
		chars := make([]string, 0, len(mapping))
		for ch := range mapping {
			chars = append(chars, ch)
		}
		sort.Strings(chars)
		list := make([]manifestItem, 0, len(chars))
		for _, ch := range chars {
			list = append(list, manifestItem{
				Character: ch,
				File:      mapping[ch],
			})
		}
		return list, "", nil
	}

	return nil, "", errors.New("unsupported manifest JSON shape (expected {items:[...]}, [{character,file}], or {character:file})")
}

func resolveSourceFile(sourceDir string, item manifestItem) (string, error) {
	if item.generationResult {
		// Generator paths describe the machine that created the artwork. Read
		// the canonical file from the staged batch on this machine instead.
		filename, err := kanjiart.CanonicalFilename(strings.TrimSpace(item.Character))
		if err != nil {
			return "", err
		}
		path := filepath.Join(sourceDir, filename)
		info, err := os.Lstat(path)
		if err != nil {
			return "", fmt.Errorf("inspect staged WebP: %w", err)
		}
		if !info.Mode().IsRegular() {
			return "", fmt.Errorf("staged WebP %s must be a regular file", path)
		}
		return path, nil
	}
	candidates := make([]string, 0, 3)
	fileRef := strings.TrimSpace(item.File)
	if fileRef != "" {
		if filepath.IsAbs(fileRef) {
			candidates = append(candidates, fileRef)
			// Portable fallback when manifest was generated on another machine.
			candidates = append(candidates, filepath.Join(sourceDir, filepath.Base(fileRef)))
		} else {
			candidates = append(candidates, filepath.Join(sourceDir, fileRef))
		}
	}
	if stem := strings.TrimSpace(item.FileStem); stem != "" {
		if !strings.HasSuffix(stem, ".webp") {
			stem += ".webp"
		}
		candidates = append(candidates, filepath.Join(sourceDir, stem))
	}
	if canonical, err := kanjiart.CanonicalFilename(item.Character); err == nil {
		candidates = append(candidates, filepath.Join(sourceDir, canonical))
	}

	for _, candidate := range candidates {
		info, err := os.Stat(candidate)
		if err == nil && info.Mode().IsRegular() {
			return candidate, nil
		}
	}
	return "", fmt.Errorf("source webp not found (tried %v)", candidates)
}

func validateSourceAsset(ch, srcPath string, item manifestItem, opts options, defaultSource string) (validatedAsset, error) {
	if strings.ToLower(filepath.Ext(srcPath)) != ".webp" {
		return validatedAsset{}, fmt.Errorf("file %s must have .webp extension", srcPath)
	}
	info, err := os.Stat(srcPath)
	if err != nil {
		return validatedAsset{}, fmt.Errorf("stat %s: %w", srcPath, err)
	}
	if !info.Mode().IsRegular() {
		return validatedAsset{}, fmt.Errorf("%s is not a regular file", srcPath)
	}
	size := info.Size()
	if size < opts.minBytes {
		return validatedAsset{}, fmt.Errorf("%s size %d bytes < min %d bytes", srcPath, size, opts.minBytes)
	}
	if size > opts.maxBytes {
		return validatedAsset{}, fmt.Errorf("%s size %d bytes > max %d bytes", srcPath, size, opts.maxBytes)
	}

	data, err := os.ReadFile(srcPath)
	if err != nil {
		return validatedAsset{}, fmt.Errorf("read %s: %w", srcPath, err)
	}
	webpInfo, err := kanjiart.ParseWebP(data)
	if err != nil {
		return validatedAsset{}, fmt.Errorf("invalid WebP %s: %w", srcPath, err)
	}
	if item.generationResult {
		for _, field := range []struct {
			name   string
			actual int
			want   *int
		}{
			{name: "bytes", actual: len(data), want: item.Bytes},
			{name: "width", actual: webpInfo.Width, want: item.Width},
			{name: "height", actual: webpInfo.Height, want: item.Height},
		} {
			if field.want != nil && field.actual != *field.want {
				return validatedAsset{}, fmt.Errorf("%s: staged WebP %s is %d, generation manifest records %d", srcPath, field.name, field.actual, *field.want)
			}
		}
	}
	if webpInfo.Width < opts.minDim || webpInfo.Height < opts.minDim {
		return validatedAsset{}, fmt.Errorf("%s dimensions %dx%d < min %d", srcPath, webpInfo.Width, webpInfo.Height, opts.minDim)
	}
	if webpInfo.Width > opts.maxDim || webpInfo.Height > opts.maxDim {
		return validatedAsset{}, fmt.Errorf("%s dimensions %dx%d > max %d", srcPath, webpInfo.Width, webpInfo.Height, opts.maxDim)
	}
	if opts.requireSquare && webpInfo.Width != webpInfo.Height {
		return validatedAsset{}, fmt.Errorf("%s dimensions %dx%d must be square", srcPath, webpInfo.Width, webpInfo.Height)
	}

	filename, err := kanjiart.CanonicalFilename(ch)
	if err != nil {
		return validatedAsset{}, err
	}
	imagePath, err := kanjiart.CanonicalImagePath(ch)
	if err != nil {
		return validatedAsset{}, err
	}
	sum := sha256.Sum256(data)
	runes := []rune(ch)
	codepoint := item.Codepoint
	if strings.TrimSpace(codepoint) == "" && len(runes) > 0 {
		cpParts := make([]string, len(runes))
		for i, r := range runes {
			cpParts[i] = fmt.Sprintf("U+%04X", r)
		}
		codepoint = strings.Join(cpParts, "_")
	}
	source := defaultSource
	if strings.TrimSpace(item.Checkpoint) != "" {
		source = "kiokoto-watercolor/" + strings.TrimSpace(item.Checkpoint)
	}

	return validatedAsset{
		Character:  ch,
		Codepoint:  codepoint,
		SourceFile: srcPath,
		Filename:   filename,
		ImagePath:  imagePath,
		SHA256:     hex.EncodeToString(sum[:]),
		Bytes:      int64(len(data)),
		Width:      webpInfo.Width,
		Height:     webpInfo.Height,
		Format:     webpInfo.Format,
		License:    opts.license,
		Source:     source,
		rawBytes:   data,
	}, nil
}

func fileMatchesSHA256(path, wantHex string) (bool, error) {
	f, err := os.Open(path)
	if err != nil {
		if errors.Is(err, os.ErrNotExist) {
			return false, nil
		}
		return false, err
	}
	defer f.Close()
	h := sha256.New()
	if _, err := io.Copy(h, f); err != nil {
		return false, err
	}
	return hex.EncodeToString(h.Sum(nil)) == wantHex, nil
}

func writeFileAtomic(dst string, data []byte, perm os.FileMode) error {
	dir := filepath.Dir(dst)
	tmp, err := os.CreateTemp(dir, ".kanji-ingest-*.tmp")
	if err != nil {
		return err
	}
	tmpName := tmp.Name()
	cleanup := true
	defer func() {
		if cleanup {
			_ = os.Remove(tmpName)
		}
	}()
	if _, err := tmp.Write(data); err != nil {
		_ = tmp.Close()
		return err
	}
	if err := tmp.Chmod(perm); err != nil {
		_ = tmp.Close()
		return err
	}
	if err := tmp.Close(); err != nil {
		return err
	}
	if err := os.Rename(tmpName, dst); err != nil {
		return err
	}
	cleanup = false
	return nil
}

func syncRegistryFile(path string, assets []validatedAsset, dryRun bool) (bool, error) {
	existing := make(map[string]registryEntry)
	if raw, err := os.ReadFile(path); err == nil {
		var doc registryDocument
		if err := json.Unmarshal(raw, &doc); err != nil {
			return false, fmt.Errorf("parse existing registry %s: %w", path, err)
		}
		for _, e := range doc.Entries {
			existing[e.Character] = e
		}
	} else if !errors.Is(err, os.ErrNotExist) {
		return false, err
	}

	now := time.Now().UTC().Format(time.RFC3339)
	changed := false
	for _, a := range assets {
		next := registryEntry{
			Character: a.Character,
			Codepoint: a.Codepoint,
			Filename:  a.Filename,
			ImagePath: a.ImagePath,
			SHA256:    a.SHA256,
			Bytes:     a.Bytes,
			Width:     a.Width,
			Height:    a.Height,
			Format:    a.Format,
			License:   a.License,
			Source:    a.Source,
			UpdatedAt: now,
		}
		if prev, ok := existing[a.Character]; ok {
			nextWithPrevTime := next
			nextWithPrevTime.UpdatedAt = prev.UpdatedAt
			if prev == nextWithPrevTime {
				continue
			}
		}
		existing[a.Character] = next
		changed = true
	}

	if !changed {
		return false, nil
	}
	if dryRun {
		return true, nil
	}

	entries := make([]registryEntry, 0, len(existing))
	for _, e := range existing {
		entries = append(entries, e)
	}
	sort.Slice(entries, func(i, j int) bool {
		if entries[i].Filename == entries[j].Filename {
			return entries[i].Character < entries[j].Character
		}
		return entries[i].Filename < entries[j].Filename
	})

	doc := registryDocument{
		SchemaVersion: 1,
		GeneratedBy:   "kanji-illustrations-ingest",
		Entries:       entries,
	}
	encoded, err := json.MarshalIndent(doc, "", "  ")
	if err != nil {
		return false, err
	}
	encoded = append(encoded, '\n')
	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		return false, err
	}
	if err := writeFileAtomic(path, encoded, 0o644); err != nil {
		return false, err
	}
	return true, nil
}

func syncDatabase(
	ctx context.Context,
	databaseURL string,
	assets []validatedAsset,
	dryRun bool,
	failOnMissing bool,
	summary *ingestSummary,
) error {
	pool, err := pgxpool.New(ctx, databaseURL)
	if err != nil {
		return fmt.Errorf("connect database: %w", err)
	}
	defer pool.Close()

	if err := pool.Ping(ctx); err != nil {
		return fmt.Errorf("ping database: %w", err)
	}

	chars := make([]string, len(assets))
	for i, a := range assets {
		chars[i] = a.Character
	}

	rows, err := pool.Query(ctx,
		`SELECT character, image_path FROM content.kanji WHERE status = 'active' AND character = ANY($1)`,
		chars,
	)
	if err != nil {
		return fmt.Errorf("query existing content.kanji rows: %w", err)
	}
	existing := make(map[string]*string, len(chars))
	for rows.Next() {
		var ch string
		var img *string
		if err := rows.Scan(&ch, &img); err != nil {
			rows.Close()
			return fmt.Errorf("scan content.kanji row: %w", err)
		}
		existing[ch] = img
	}
	if err := rows.Err(); err != nil {
		rows.Close()
		return fmt.Errorf("iterate content.kanji rows: %w", err)
	}
	rows.Close()

	var missing []string
	toUpdate := make([]int, 0, len(assets))
	for i := range assets {
		prev, found := existing[assets[i].Character]
		if !found {
			assets[i].DBAction = "missing-kanji"
			summary.DBMissingKanji++
			missing = append(missing, assets[i].Character)
			continue
		}
		if prev != nil {
			assets[i].PreviousPath = *prev
		}
		if prev != nil && *prev == assets[i].ImagePath {
			assets[i].DBAction = "unchanged"
			summary.DBUnchanged++
			continue
		}
		if dryRun {
			assets[i].DBAction = "would-update"
			summary.DBUpdated++
			continue
		}
		toUpdate = append(toUpdate, i)
	}

	if failOnMissing && len(missing) > 0 {
		return fmt.Errorf("kanji missing from content.kanji: %s", strings.Join(missing, ", "))
	}
	if dryRun || len(toUpdate) == 0 {
		return nil
	}

	tx, err := pool.Begin(ctx)
	if err != nil {
		return fmt.Errorf("begin db transaction: %w", err)
	}
	defer func() { _ = tx.Rollback(ctx) }()

	for _, idx := range toUpdate {
		tag, err := tx.Exec(ctx,
			`UPDATE content.kanji
			 SET image_path = $1, updated_at = CURRENT_TIMESTAMP
			 WHERE character = $2 AND status = 'active' AND image_path IS DISTINCT FROM $1`,
			assets[idx].ImagePath, assets[idx].Character,
		)
		if err != nil {
			return fmt.Errorf("update content.kanji (%s): %w", assets[idx].Character, err)
		}
		if tag.RowsAffected() > 0 {
			assets[idx].DBAction = "update"
			summary.DBUpdated++
		} else {
			assets[idx].DBAction = "unchanged"
			summary.DBUnchanged++
		}
	}

	if err := tx.Commit(ctx); err != nil {
		return fmt.Errorf("commit db transaction: %w", err)
	}
	return nil
}

func printSummary(w io.Writer, s *ingestSummary) {
	mode := "APPLY"
	if s.DryRun {
		mode = "DRY-RUN"
	}
	fmt.Fprintf(w, "=== Kanji Illustrations Ingest (%s) ===\n", mode)
	fmt.Fprintf(w, "Manifest:  %s (%d items, %d validated, %d skipped-qc)\n",
		s.ManifestPath, s.TotalManifestItems, s.Validated, s.SkippedQC)
	fmt.Fprintf(w, "TargetDir: %s\n", s.TargetDir)
	fmt.Fprintf(w, "Registry:  %s (changed=%v)\n", s.RegistryFile, s.RegistryChanged)
	fmt.Fprintf(w, "Files:     copied=%d unchanged=%d\n", s.FilesCopied, s.FilesUnchanged)
	fmt.Fprintf(w, "Database:  enabled=%v updated=%d unchanged=%d missing=%d\n",
		s.DBEnabled, s.DBUpdated, s.DBUnchanged, s.DBMissingKanji)
	fmt.Fprintln(w, "")
	for _, item := range s.Items {
		fmt.Fprintf(w, "  %s (%s) -> %s | %dx%d %s %dB | file=%s db=%s\n",
			item.Character, item.Codepoint, item.ImagePath,
			item.Width, item.Height, item.Format, item.Bytes,
			item.FileAction, item.DBAction)
	}
}
