package main

import (
	"archive/zip"
	"bytes"
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"io"
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
	"strings"
	"time"

	"github.com/kiokoto/nihongo-bjt/api-go/cmd/asset-ingest/internal/bjtbundle"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/ttsaudio"
)

var safePart = regexp.MustCompile(`^[A-Za-z0-9][A-Za-z0-9_-]*$`)

type audioItem struct {
	ID        string `json:"item_id"`
	Folder    string `json:"subdir"`
	Character string `json:"character"`
	Word      string `json:"word_ja"`
	Reading   string `json:"reading_ja"`
	Example   struct {
		Sentence string          `json:"sentence_ja"`
		Source   json.RawMessage `json:"source"`
	} `json:"example"`
}

type asset struct {
	member, name string
	validate     func([]byte) bool
	max          uint64
	generated    []byte
	format       string
}

func main() {
	archive := flag.String("zip", "", "factory ZIP")
	target := flag.String("target", "", "hosting directory")
	vocab := flag.String("vocab-zip", "", "approved audio-vocab ZIP supplying exact image item identities")
	grammarIndex := flag.String("grammar-index", "", "active grammar source key and UUID TSV (use - for stdin)")
	grammarMissing := flag.String("grammar-missing", "", "comma-separated reviewed grammar IDs absent from the active index")
	exampleIndex := flag.String("example-index", "", "active grammar source key and UUID TSV for example scenes (use - for stdin)")
	exampleMissing := flag.String("example-missing", "", "comma-separated reviewed example source keys absent from the active index")
	includeFlagged := flag.Bool("include-flagged", false, "include FLAGGED_REVIEW grammar and example scenes")
	bjtStills := flag.String("bjt-stills", "", "explicit original J5 stills operation: check, apply, or undo")
	bjtDocuments := flag.String("bjt-document-stills", "", "explicit original J5 document art for questions 37, 39 and 40: check, apply, or undo")
	bjtScenes := flag.String("bjt-scene-stills", "", "explicit original J5 scene art for questions 2, 3 and 7: check, apply, or undo")
	bjtVisuals := flag.String("bjt-visual-stills", "", "explicit original J5 visual art for questions 5, 9–12 and 31–35: check, apply, or undo")
	bjtJ4Visuals := flag.String("bjt-j4-visual-stills", "", "explicit original J4 visual art: check, apply, or undo")
	bjtJ3Visuals := flag.String("bjt-j3-visual-stills", "", "explicit original J3 visual art: check, apply, or undo")
	bjtJ2Visuals := flag.String("bjt-j2-visual-stills", "", "explicit original J2 visual art: check, apply, or undo")
	bjtPlan := flag.String("bjt-plan", "", "read-only J5 pilot preflight using a freshly captured printable JSON snapshot")
	apply := flag.Bool("apply", false, "write validated files (default: dry-run)")
	bundle := flag.String("bjt-bundle", "", "offline 2026-12-21 BJT package directory (read only)")
	source := flag.String("bjt-source", "", "published BJT source export for -bjt-bundle")
	pin := flag.String("bjt-source-sha", bjtbundle.PublishedSHA, "SHA-256 of the approved published export")
	stage := flag.String("bjt-ingest", "", "dry-run, apply, undo, publish-dry-run, publish or publish-rollback")
	backup := flag.String("bjt-backup", "", "absolute private receipt path (separate stage and publish receipts)")
	flag.Parse()
	bjtFlags, other := false, false
	flag.Visit(func(f *flag.Flag) {
		switch f.Name {
		case "bjt-source-sha", "bjt-source", "bjt-bundle", "bjt-backup", "bjt-ingest":
			bjtFlags = true
		default:
			other = true
		}
	})
	if bjtFlags {
		dry := *stage == "dry-run" || *stage == "publish-dry-run"
		write := *stage != "" && !dry
		restore := *stage == "undo" || *stage == "publish-rollback"
		if other || !restore && (*bundle == "" || *stage != "" && *source == "") || flag.NArg() != 0 || (write && !filepath.IsAbs(*backup)) || (!write && *backup != "") {
			fmt.Fprintln(os.Stderr, "expected isolated BJT bundle, source and absolute receipt for writes")
			os.Exit(2)
		}
		if _, err := hex.DecodeString(*pin); len(*pin) != 64 || err != nil {
			fmt.Fprintln(os.Stderr, "expected 64 hex digits for -bjt-source-sha")
			os.Exit(2)
		}
		var err error
		if *stage == "" {
			err = bjtbundle.Validate(*bundle, *source, os.Stdout, *pin)
		} else {
			err = runBJTIngest(*bundle, *source, *stage, *backup, os.Stdout, *pin)
		}
		if err != nil {
			fmt.Fprintln(os.Stderr, err)
			os.Exit(1)
		}
		return
	}
	if *bjtStills != "" || *bjtDocuments != "" || *bjtScenes != "" || *bjtVisuals != "" || *bjtJ4Visuals != "" || *bjtJ3Visuals != "" || *bjtJ2Visuals != "" {
		// Standalone mode ensures none of the older bulk publishers can run.
		if flag.NFlag() != 1 || flag.NArg() != 0 {
			fmt.Fprintln(os.Stderr, "J5 stills operation cannot be combined with other arguments")
			os.Exit(2)
		}
		mode, batch, items := *bjtStills, j5StillBatch, j5OriginalStills
		target := j5StillTarget
		if *bjtDocuments != "" {
			mode, batch, items = *bjtDocuments, j5DocumentBatch, j5DocumentStills
		}
		if *bjtScenes != "" {
			mode, batch, items = *bjtScenes, j5SceneBatch, j5SceneStills
		}
		if *bjtVisuals != "" {
			mode, batch, items = *bjtVisuals, j5VisualBatch, j5VisualStills
		}
		if *bjtJ4Visuals != "" {
			mode, batch, items, target = *bjtJ4Visuals, j4VisualBatch, j4VisualStills, j4VisualTarget
		}
		if *bjtJ3Visuals != "" {
			mode, batch, items, target = *bjtJ3Visuals, j3VisualBatch, j3VisualStills, j3VisualTarget
		}
		if *bjtJ2Visuals != "" {
			mode, batch, items, target = *bjtJ2Visuals, j2VisualBatch, j2VisualStills, j2VisualTarget
		}
		if err := runBJTStills(mode, batch, target, items, os.Stdout); err != nil {
			fmt.Fprintln(os.Stderr, err)
			os.Exit(1)
		}
		return
	}
	if *bjtPlan != "" {
		if *archive == "" || *target != "" || *vocab != "" || *grammarIndex != "" || *grammarMissing != "" ||
			*exampleIndex != "" || *exampleMissing != "" || *includeFlagged || *apply || flag.NArg() != 0 {
			fmt.Fprintln(os.Stderr, "J5 preflight only accepts -zip and -bjt-plan; writes are disabled")
			os.Exit(2)
		}
		if err := planBJTPilot(*archive, *bjtPlan, os.Stdout); err != nil {
			fmt.Fprintln(os.Stderr, err)
			os.Exit(1)
		}
		return
	}
	if *archive == "" || *target == "" ||
		(*grammarIndex != "" && (*exampleIndex != "" || *vocab != "")) ||
		(*exampleIndex != "" && *vocab != "") ||
		(*grammarIndex == "" && *grammarMissing != "") ||
		(*exampleIndex == "" && *exampleMissing != "") {
		flag.Usage()
		os.Exit(2)
	}
	kind, index, missing := grammarScenes, *grammarIndex, *grammarMissing
	if *exampleIndex != "" {
		kind, index, missing = exampleScenes, *exampleIndex, *exampleMissing
	}
	if err := ingest(*archive, *vocab, *target, kind, index, missing, *includeFlagged, *apply); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}

func ingest(archive, vocab, target string, kind sceneKind, index, missing string, includeFlagged, apply bool) error {
	z, err := zip.OpenReader(archive)
	if err != nil {
		return err
	}
	defer z.Close()
	members := make(map[string]*zip.File, len(z.File))
	for _, file := range z.File {
		if _, exists := members[file.Name]; exists {
			return fmt.Errorf("duplicate ZIP entry %q", file.Name)
		}
		members[file.Name] = file
	}
	var assets []asset
	switch {
	case index != "":
		assets, err = sceneAssets(kind, members, index, missing, includeFlagged)
	case vocab != "":
		assets, err = imageAssets(members, vocab)
	default:
		assets, err = audioAssets(members)
	}
	if err != nil {
		return err
	}
	pending := make([]asset, 0, len(assets))
	seen := make(map[string]bool, len(assets))
	decoded := make(map[[sha256.Size]byte]bool)
	unmatched := 0
	for _, a := range assets {
		data, err := a.read(members)
		if err != nil {
			return fmt.Errorf("%s: %w", a.member, err)
		}
		if !a.validate(data) {
			return fmt.Errorf("invalid media: %q", a.member)
		}
		if a.name == "" {
			unmatched++
			continue
		}
		// Multiple source rows can refer to the same dictionary content.
		// Manifest order determines the winner for every replay of the batch.
		if seen[a.name] {
			continue
		}
		seen[a.name] = true
		dst := filepath.Join(target, a.name)
		info, err := os.Lstat(dst)
		if err == nil {
			if !info.Mode().IsRegular() || info.Size() > int64(a.max) {
				return fmt.Errorf("invalid destination: %s", dst)
			}
			existing, err := os.ReadFile(dst)
			if err != nil {
				return err
			}
			if bytes.Equal(data, existing) {
				continue
			}
			return fmt.Errorf("different media already exists: %s", dst)
		}
		if !errors.Is(err, os.ErrNotExist) {
			return err
		}
		if a.format != "" {
			digest := sha256.Sum256(data)
			if !decoded[digest] {
				if err := decodeMedia(a.format, data); err != nil {
					return fmt.Errorf("cannot decode %q: %w", a.member, err)
				}
				decoded[digest] = true
			}
		}
		pending = append(pending, a)
	}
	fmt.Printf("entries=%d unique=%d unmatched=%d pending=%d apply=%t\n", len(assets), len(seen), unmatched, len(pending), apply)
	if !apply || len(pending) == 0 {
		return nil
	}
	if err := os.MkdirAll(target, 0755); err != nil {
		return err
	}
	for _, a := range pending {
		data, err := a.read(members)
		if err != nil {
			return err
		}
		if err := publish(target, a.name, data); err != nil {
			return err
		}
	}
	return nil
}

// Decode candidate files during preflight, before any writes to the media volume.
func decodeMedia(format string, data []byte) error {
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	stream := "0:a:0"
	if format == "webp_pipe" {
		stream = "0:v:0"
	}
	cmd := exec.CommandContext(ctx, "ffmpeg", "-nostdin", "-hide_banner", "-loglevel", "error", "-xerror",
		"-max_alloc", "67108864", "-protocol_whitelist", "pipe", "-threads", "1", "-err_detect", "explode",
		"-f", format, "-i", "pipe:0", "-map", stream, "-f", "null", "-")
	cmd.Stdin = bytes.NewReader(data)
	if output, err := cmd.CombinedOutput(); err != nil {
		if ctx.Err() != nil {
			return ctx.Err()
		}
		return fmt.Errorf("ffmpeg: %w: %s", err, strings.TrimSpace(string(output)))
	}
	return nil
}

func publish(target, name string, data []byte) error {
	return linkBlob(target, name, data, false)
}

// Durable batches must flush file contents and directory entries before DB commit.
func linkBlob(target, name string, data []byte, durable bool) error {
	f, err := os.CreateTemp(target, ".ingest-")
	if err != nil {
		return err
	}
	defer os.Remove(f.Name())
	if err = f.Chmod(0644); err == nil {
		_, err = f.Write(data)
	}
	if durable && err == nil {
		err = f.Sync()
	}
	closeErr := f.Close()
	if err != nil {
		return err
	}
	if closeErr != nil {
		return closeErr
	}
	dst := filepath.Join(target, name)
	err = os.Link(f.Name(), dst)
	if durable && err == nil {
		return syncPath(target)
	}
	if errors.Is(err, os.ErrExist) {
		if info, statErr := os.Lstat(dst); statErr == nil && info.Mode().IsRegular() && info.Size() == int64(len(data)) {
			if existing, readErr := os.ReadFile(dst); readErr == nil && bytes.Equal(existing, data) {
				if durable {
					return errors.Join(syncPath(dst), syncPath(target))
				}
				return nil
			}
		}
	}
	return err
}

func (a asset) read(members map[string]*zip.File) ([]byte, error) {
	if a.generated != nil {
		return a.generated, nil
	}
	return readMember(members[a.member], a.max)
}

func readMember(file *zip.File, max uint64) ([]byte, error) {
	if file == nil || !file.Mode().IsRegular() || file.UncompressedSize64 > max {
		return nil, errors.New("ZIP entry missing, oversized or not a regular file")
	}
	r, err := file.Open()
	if err != nil {
		return nil, err
	}
	defer r.Close()
	data, err := io.ReadAll(io.LimitReader(r, int64(max)+1))
	if err == nil && uint64(len(data)) > max {
		err = errors.New("oversized ZIP entry")
	}
	return data, err
}

func audioAssets(members map[string]*zip.File) ([]asset, error) {
	batch, items, err := readAudioManifest(members)
	if err != nil {
		return nil, err
	}
	return audioClips(batch, items)
}

func readAudioManifest(members map[string]*zip.File) (string, []audioItem, error) {
	raw, err := readMember(members["manifest.json"], 16<<20)
	if err != nil {
		return "", nil, err
	}
	settings, err := readMember(members["generation.json"], 64<<10)
	if err != nil {
		return "", nil, err
	}
	var generation struct {
		Voice       string `json:"voice"`
		Mode        string `json:"mode"`
		Model       string `json:"model"`
		ManifestSHA string `json:"manifest_sha256"`
	}
	sum := sha256.Sum256(raw)
	if err := json.Unmarshal(settings, &generation); err != nil {
		return "", nil, err
	}
	if generation.Voice != "jf_alpha" || generation.Mode != "full" ||
		generation.Model != "hexgrad/Kokoro-82M" || generation.ManifestSHA != hex.EncodeToString(sum[:]) {
		return "", nil, errors.New("expected approved Kokoro jf_alpha full batch and matching manifest checksum")
	}
	var manifest struct {
		Batch string      `json:"batch_id"`
		Items []audioItem `json:"items"`
	}
	if err := json.Unmarshal(raw, &manifest); err != nil {
		return "", nil, err
	}
	count := map[string]int{"audio-kanji": 2207, "audio-vocab": 4800}[manifest.Batch]
	if count == 0 || len(manifest.Items) != count {
		return "", nil, errors.New("unexpected audio batch or item count")
	}

	return manifest.Batch, manifest.Items, nil
}

func audioClips(batch string, items []audioItem) ([]asset, error) {
	var assets []asset
	seen := make(map[string]bool, len(items))
	credits := make(map[string]json.RawMessage)
	seenSentences := make(map[string]bool)
	add := func(member, name string) {
		assets = append(assets, asset{member: member, name: name, validate: func(data []byte) bool {
			return len(data) >= ttsaudio.MinBytes && ttsaudio.LooksLikeMP3(data)
		}, max: ttsaudio.MaxServeBytes, format: "mp3"})
	}
	for _, item := range items {
		if !safePart.MatchString(item.ID) || !safePart.MatchString(item.Folder) || seen[item.ID] {
			return nil, fmt.Errorf("unsafe or duplicate audio item %q", item.ID)
		}
		seen[item.ID] = true
		if strings.TrimSpace(item.Character) == "" && batch == "audio-kanji" {
			return nil, fmt.Errorf("missing kanji identity: %s", item.ID)
		}
		path := "audio/" + item.Folder + "/" + item.ID
		if batch == "audio-kanji" {
			add(path+".mp3", ttsaudio.KokoroFilename("kanji", item.Character))
		} else {
			add(path+"-word.mp3", ttsaudio.KokoroWordFilename(item.Word, &item.Reading))
			sentenceName := ttsaudio.KokoroFilename("sentence", item.Example.Sentence)
			add(path+"-sentence.mp3", sentenceName)
			if sentenceName != "" && !seenSentences[sentenceName] {
				seenSentences[sentenceName] = true
				if len(item.Example.Source) > 0 {
					credits[sentenceName] = item.Example.Source
				}
			}
		}
	}
	if batch == "audio-vocab" {
		data, err := json.MarshalIndent(credits, "", "  ")
		if err != nil {
			return nil, err
		}
		assets = append([]asset{{member: "generated sentence credits", name: ttsaudio.CreditsFilename,
			generated: data, max: ttsaudio.MaxCreditsBytes, validate: json.Valid}}, assets...)
	}
	return assets, nil
}
