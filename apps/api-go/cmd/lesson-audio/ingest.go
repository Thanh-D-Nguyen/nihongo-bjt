package main

import (
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"os"
	"path/filepath"
	"time"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/ttsaudio"
)

// Rollback lists exactly the files one ingest added to the target, so
// undoing it never touches clips that were already hosted.
type Rollback struct {
	Target    string         `json:"target"`
	CreatedAt string         `json:"createdAt"`
	Installed []RollbackFile `json:"installed"`
	Skipped   []string       `json:"alreadyHosted"`
	Conflicts []string       `json:"conflicts"` // hosted with different bytes: left untouched
}

type RollbackFile struct {
	Filename string `json:"filename"`
	SHA256   string `json:"sha256"`
}

func fileSHA(path string) (string, error) {
	data, err := os.ReadFile(path)
	if err != nil {
		return "", err
	}
	sum := sha256.Sum256(data)
	return hex.EncodeToString(sum[:]), nil
}

// Ingest copies the stage's manifest clips into target without overwriting.
// Every staged clip is validated before anything is installed, and the
// rollback record (in the stage) is rewritten after each installed file, so
// an interrupted ingest can still be rolled back completely.
func Ingest(stage, target string, now time.Time) (Rollback, string, error) {
	rb := Rollback{Target: target, CreatedAt: now.UTC().Format(time.RFC3339)}
	data, err := os.ReadFile(filepath.Join(stage, "manifest.json"))
	if err != nil {
		return rb, "", err
	}
	var manifest Manifest
	if err := json.Unmarshal(data, &manifest); err != nil {
		return rb, "", err
	}
	if info, err := os.Stat(target); err != nil || !info.IsDir() {
		return rb, "", fmt.Errorf("target %s is not a directory", target)
	}
	// Phase 1: validate everything and classify; nothing is written.
	var install []ManifestFile
	for _, f := range manifest.Files {
		if !ttsaudio.IsValidFilename(f.Filename) {
			return rb, "", fmt.Errorf("manifest lists invalid filename %q", f.Filename)
		}
		src := filepath.Join(stage, f.Filename)
		if !validClip(src) {
			return rb, "", fmt.Errorf("staged clip %s is missing or invalid", f.Filename)
		}
		sum, err := fileSHA(src)
		if err != nil {
			return rb, "", err
		}
		if sum != f.SHA256 {
			return rb, "", fmt.Errorf("staged clip %s changed after generation", f.Filename)
		}
		existing, err := fileSHA(filepath.Join(target, f.Filename))
		switch {
		case err == nil && existing == sum:
			rb.Skipped = append(rb.Skipped, f.Filename)
		case err == nil:
			rb.Conflicts = append(rb.Conflicts, f.Filename)
		case errors.Is(err, os.ErrNotExist):
			install = append(install, f)
		default:
			return rb, "", err
		}
	}
	// Phase 2: install, recording each file before it is written.
	path := filepath.Join(stage, "rollback-"+now.UTC().Format("20060102T150405Z")+".json")
	save := func() error {
		out, err := json.MarshalIndent(rb, "", "  ")
		if err != nil {
			return err
		}
		return writeAtomic(path, append(out, '\n'))
	}
	if err := save(); err != nil {
		return rb, "", err
	}
	for _, f := range install {
		clip, err := os.ReadFile(filepath.Join(stage, f.Filename))
		if err != nil {
			return rb, path, err
		}
		// Record first: rollback skips a recorded file that never arrived.
		rb.Installed = append(rb.Installed, RollbackFile{Filename: f.Filename, SHA256: f.SHA256})
		if err := save(); err != nil {
			return rb, path, err
		}
		if err := writeAtomic(filepath.Join(target, f.Filename), clip); err != nil {
			return rb, path, err
		}
	}
	return rb, path, nil
}

// Undo removes the files a rollback record installed, only while they still
// hold the ingested bytes. It returns the removed and the kept file names.
func Undo(manifestPath, target string) (removed, kept []string, err error) {
	data, err := os.ReadFile(manifestPath)
	if err != nil {
		return nil, nil, err
	}
	var rb Rollback
	if err := json.Unmarshal(data, &rb); err != nil {
		return nil, nil, err
	}
	if target == "" {
		target = rb.Target
	}
	for _, f := range rb.Installed {
		if !ttsaudio.IsValidFilename(f.Filename) {
			return removed, kept, fmt.Errorf("rollback lists invalid filename %q", f.Filename)
		}
		path := filepath.Join(target, f.Filename)
		sum, err := fileSHA(path)
		if errors.Is(err, os.ErrNotExist) {
			continue
		}
		if err != nil {
			return removed, kept, err
		}
		if sum != f.SHA256 {
			kept = append(kept, f.Filename) // replaced since ingest: not ours to delete
			continue
		}
		if err := os.Remove(path); err != nil {
			return removed, kept, err
		}
		removed = append(removed, f.Filename)
	}
	return removed, kept, nil
}

func runIngest(args []string) error {
	fs := flag.NewFlagSet("ingest", flag.ContinueOnError)
	stage := fs.String("stage", "", "staging directory written by generate")
	target := fs.String("target", "", "hosting directory ($MEDIA_BASE_PATH/tts-audio)")
	if err := fs.Parse(args); err != nil {
		return err
	}
	if *stage == "" || *target == "" {
		return errors.New("--stage and --target are required")
	}
	rb, path, err := Ingest(*stage, *target, time.Now())
	fmt.Fprintf(os.Stderr, "installed=%d already_hosted=%d conflicts=%d rollback=%s\n", len(rb.Installed), len(rb.Skipped), len(rb.Conflicts), path)
	if err == nil && len(rb.Conflicts) > 0 {
		err = fmt.Errorf("%d staged clips differ from hosted files and were not installed: %v", len(rb.Conflicts), rb.Conflicts)
	}
	return err
}

func runRollback(args []string) error {
	fs := flag.NewFlagSet("rollback", flag.ContinueOnError)
	manifest := fs.String("manifest", "", "rollback-*.json written by ingest")
	target := fs.String("target", "", "hosting directory (default: the one recorded at ingest)")
	if err := fs.Parse(args); err != nil {
		return err
	}
	if *manifest == "" {
		return errors.New("--manifest is required")
	}
	removed, kept, err := Undo(*manifest, *target)
	fmt.Fprintf(os.Stderr, "removed=%d kept_changed=%d\n", len(removed), len(kept))
	return err
}
