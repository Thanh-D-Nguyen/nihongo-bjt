package main

import (
	"bytes"
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"time"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/ttsaudio"
)

const (
	defaultAPIBase = "https://api.elevenlabs.io"
	defaultModel   = "eleven_multilingual_v2"
	// Loudness target for every hosted clip: -16 LUFS integrated, -1.5 dBTP.
	loudnorm = "loudnorm=I=-16:TP=-1.5:LRA=11"
)

// Synthesizer returns raw MP3 bytes for text spoken by voice.
type Synthesizer interface {
	Synthesize(ctx context.Context, voice, text string) ([]byte, error)
}

// Normalizer loudness-normalizes an MP3 and re-encodes it for hosting.
type Normalizer func(ctx context.Context, in []byte) ([]byte, error)

// ElevenLabs calls the text-to-speech REST API. The key is sent only in the
// xi-api-key header and never logged or written anywhere.
type ElevenLabs struct {
	BaseURL, Key, Model string
	Client              *http.Client
	Retries             int
}

func (e ElevenLabs) Synthesize(ctx context.Context, voice, text string) ([]byte, error) {
	body, err := json.Marshal(map[string]any{"text": text, "model_id": e.Model})
	if err != nil {
		return nil, err
	}
	endpoint := strings.TrimRight(e.BaseURL, "/") + "/v1/text-to-speech/" + url.PathEscape(voice) + "?output_format=mp3_44100_128"
	var last error
	for attempt := 0; attempt <= e.Retries; attempt++ {
		if attempt > 0 {
			select {
			case <-ctx.Done():
				return nil, ctx.Err()
			case <-time.After(time.Duration(attempt*attempt) * time.Second):
			}
		}
		req, err := http.NewRequestWithContext(ctx, http.MethodPost, endpoint, bytes.NewReader(body))
		if err != nil {
			return nil, err
		}
		req.Header.Set("xi-api-key", e.Key)
		req.Header.Set("Content-Type", "application/json")
		req.Header.Set("Accept", "audio/mpeg")
		resp, err := e.Client.Do(req)
		if err != nil {
			last = err
			continue
		}
		data, readErr := io.ReadAll(io.LimitReader(resp.Body, 8<<20))
		resp.Body.Close()
		switch {
		case readErr != nil:
			last = readErr
		case resp.StatusCode == http.StatusOK:
			return data, nil
		case resp.StatusCode == http.StatusTooManyRequests || resp.StatusCode >= 500:
			last = fmt.Errorf("elevenlabs HTTP %d", resp.StatusCode)
		default:
			// Client errors (bad voice, quota, auth) do not improve on retry.
			return nil, fmt.Errorf("elevenlabs HTTP %d: %s", resp.StatusCode, strings.TrimSpace(string(data[:min(len(data), 300)])))
		}
	}
	return nil, last
}

// FFmpegLoudnorm returns a Normalizer running ffmpeg with the locked filter:
// loudnorm -16 LUFS, mono 44.1 kHz, 64 kbps MP3, metadata stripped.
func FFmpegLoudnorm(binary string) Normalizer {
	return func(ctx context.Context, in []byte) ([]byte, error) {
		cmd := exec.CommandContext(ctx, binary, ffmpegArgs()...)
		cmd.Stdin = bytes.NewReader(in)
		var out, stderr bytes.Buffer
		cmd.Stdout, cmd.Stderr = &out, &stderr
		if err := cmd.Run(); err != nil {
			return nil, fmt.Errorf("ffmpeg: %w: %s", err, strings.TrimSpace(stderr.String()))
		}
		return out.Bytes(), nil
	}
}

func ffmpegArgs() []string {
	return []string{"-hide_banner", "-loglevel", "error", "-f", "mp3", "-i", "pipe:0",
		"-af", loudnorm, "-ar", "44100", "-ac", "1", "-c:a", "libmp3lame", "-b:a", "64k",
		"-map_metadata", "-1", "-id3v2_version", "0", "-f", "mp3", "pipe:1"}
}

// ManifestFile records one clip written to the stage.
type ManifestFile struct {
	Filename string `json:"filename"`
	Kind     string `json:"kind"`
	Voice    string `json:"voice"`
	Text     string `json:"text"`
	SHA256   string `json:"sha256"`
	Bytes    int    `json:"bytes"`
}

// Manifest describes one generate run (STAGE/manifest.json, merged across runs).
type Manifest struct {
	Scheme   string         `json:"scheme"`
	Cleaning string         `json:"cleaning"`
	Model    string         `json:"model"`
	Loudnorm string         `json:"loudnorm"`
	Files    []ManifestFile `json:"files"`
}

// GenerateResult counts what a run did.
type GenerateResult struct {
	Generated, Cached, Hosted int
}

// Generator synthesizes missing plan entries into Stage.
type Generator struct {
	Stage     string
	Voices    Voices
	CacheDirs []string // already hosted clips (e.g. a mirror of tts-audio): never regenerated
	Synth     Synthesizer
	Normalize Normalizer
	Model     string
	DryRun    bool
	Log       io.Writer
}

func validClip(path string) bool {
	data, err := os.ReadFile(path)
	return err == nil && len(data) >= ttsaudio.MinBytes && len(data) <= ttsaudio.MaxServeBytes && ttsaudio.LooksLikeMP3(data)
}

// verifyEntry checks a plan line against the default character voices.
func verifyEntry(e Entry) error {
	return verifyEntryWithVoices(e, Voices{})
}

// A dialogue filename identifies the character. Only the generator's own
// configuration can establish which provider voice should speak that part.
func verifyEntryWithVoices(e Entry, voices Voices) error {
	if !ttsaudio.IsValidFilename(e.Filename) {
		return fmt.Errorf("invalid filename %q", e.Filename)
	}
	switch e.Kind {
	case ttsaudio.LessonSentenceKind:
		if want := ttsaudio.KokoroFilename(ttsaudio.LessonSentenceKind, e.Text); want != e.Filename {
			return fmt.Errorf("%s does not match its text (want %s)", e.Filename, want)
		}
	case ttsaudio.LessonDialogueKind:
		if ttsaudio.LessonDialogueVoice(e.Character) == "" {
			return fmt.Errorf("%s: dialogue character %q is not female or male", e.Filename, e.Character)
		}
		if want := ttsaudio.KokoroFilename(ttsaudio.LessonDialogueKind, e.Character, e.Text); want != e.Filename {
			return fmt.Errorf("%s does not match its character and text (want %s)", e.Filename, want)
		}
		if want := voices.dialogueVoice(e.Character); e.Voice != want {
			return fmt.Errorf("%s: voice %q does not match --voice-%s %q", e.Filename, e.Voice, e.Character, want)
		}
	case kindWord:
		if want := ttsaudio.KokoroWordFilename(e.Headword, e.Reading); want != e.Filename {
			return fmt.Errorf("%s does not match headword %q and reading (want %s)", e.Filename, e.Headword, want)
		}
		if spoken := ttsaudio.SpokenWord(e.Headword, e.Reading); spoken != e.Text {
			return fmt.Errorf("%s: word text %q is not its spoken reading %q", e.Filename, e.Text, spoken)
		}
	default:
		return fmt.Errorf("%s: unknown kind %q", e.Filename, e.Kind)
	}
	return nil
}

// cleaningSpec names the ttsaudio.CleanLessonText version the plan texts and
// file names were produced with; bump it with the locked spec.
const cleaningSpec = "lesson-sentence v2 (ttsaudio.CleanLessonText)"

func (g Generator) Run(ctx context.Context, plan []Entry) (GenerateResult, error) {
	var result GenerateResult
	if err := os.MkdirAll(g.Stage, 0o755); err != nil {
		return result, err
	}
	manifestPath := filepath.Join(g.Stage, "manifest.json")
	manifest := Manifest{Scheme: "kokoro-jf_alpha-v1", Cleaning: cleaningSpec, Model: g.Model, Loudnorm: loudnorm}
	if data, err := os.ReadFile(manifestPath); err == nil {
		if err := json.Unmarshal(data, &manifest); err != nil {
			return result, fmt.Errorf("%s: %w", manifestPath, err)
		}
		if manifest.Cleaning != cleaningSpec {
			return result, fmt.Errorf("%s was produced with cleaning %q, not %q: use a fresh --out", manifestPath, manifest.Cleaning, cleaningSpec)
		}
	}
	recorded := map[string]bool{}
	for _, f := range manifest.Files {
		recorded[f.Filename] = true
	}
	// record adds or replaces the manifest entry so it always describes the
	// bytes currently staged (a regenerated clip gets its new sha256).
	record := func(e Entry, clip []byte) {
		sum := sha256.Sum256(clip)
		file := ManifestFile{Filename: e.Filename, Kind: e.Kind, Voice: e.Voice, Text: e.Text, SHA256: hex.EncodeToString(sum[:]), Bytes: len(clip)}
		if recorded[e.Filename] {
			for i := range manifest.Files {
				if manifest.Files[i].Filename == e.Filename {
					manifest.Files[i] = file
				}
			}
			return
		}
		recorded[e.Filename] = true
		manifest.Files = append(manifest.Files, file)
	}
	save := func() error {
		data, err := json.MarshalIndent(manifest, "", "  ")
		if err != nil {
			return err
		}
		return writeAtomic(manifestPath, append(data, '\n'))
	}
	for _, e := range plan {
		if err := verifyEntryWithVoices(e, g.Voices); err != nil {
			return result, err
		}
		if hosted := g.hosted(e.Filename); hosted {
			result.Hosted++
			continue
		}
		target := filepath.Join(g.Stage, e.Filename)
		if validClip(target) {
			// A clip staged by a run that stopped before saving the manifest
			// is recorded now, so ingest never silently leaves it behind.
			if !recorded[e.Filename] {
				data, err := os.ReadFile(target)
				if err != nil {
					return result, err
				}
				record(e, data)
				if err := save(); err != nil {
					return result, err
				}
			}
			result.Cached++
			continue
		}
		if g.DryRun {
			fmt.Fprintf(g.Log, "would generate %s %s voice=%s %q\n", e.Filename, e.Kind, e.Voice, e.Text)
			result.Generated++
			continue
		}
		raw, err := g.Synth.Synthesize(ctx, e.Voice, e.Text)
		if err != nil {
			return result, fmt.Errorf("%s: %w", e.Filename, err)
		}
		clip, err := g.Normalize(ctx, raw)
		if err != nil {
			return result, fmt.Errorf("%s: %w", e.Filename, err)
		}
		if len(clip) < ttsaudio.MinBytes || len(clip) > ttsaudio.MaxServeBytes || !ttsaudio.LooksLikeMP3(clip) {
			return result, fmt.Errorf("%s: normalized clip is not a servable MP3 (%d bytes)", e.Filename, len(clip))
		}
		if err := writeAtomic(target, clip); err != nil {
			return result, err
		}
		record(e, clip)
		if err := save(); err != nil { // after every clip: an interrupted run resumes from the cache
			return result, err
		}
		result.Generated++
		fmt.Fprintf(g.Log, "generated %s %s %q\n", e.Filename, e.Kind, e.Text)
	}
	if g.DryRun {
		return result, nil
	}
	return result, save()
}

func (g Generator) hosted(name string) bool {
	for _, dir := range g.CacheDirs {
		if validClip(filepath.Join(dir, name)) {
			return true
		}
	}
	return false
}

func writeAtomic(path string, data []byte) error {
	tmp, err := os.CreateTemp(filepath.Dir(path), ".tmp-*")
	if err != nil {
		return err
	}
	defer os.Remove(tmp.Name())
	if _, err := tmp.Write(data); err != nil {
		tmp.Close()
		return err
	}
	if err := tmp.Chmod(0o644); err != nil {
		tmp.Close()
		return err
	}
	if err := tmp.Close(); err != nil {
		return err
	}
	return os.Rename(tmp.Name(), path)
}

type multiFlag []string

func (m *multiFlag) String() string     { return strings.Join(*m, ",") }
func (m *multiFlag) Set(v string) error { *m = append(*m, v); return nil }

func runGenerate(ctx context.Context, args []string, env func(string) string) error {
	fs := flag.NewFlagSet("generate", flag.ContinueOnError)
	planPath := fs.String("plan", "", "plan JSONL from `lesson-audio plan`")
	stage := fs.String("out", "", "staging directory for new clips and manifest.json")
	model := fs.String("model", defaultModel, "ElevenLabs model_id")
	apiBase := fs.String("api-base", defaultAPIBase, "ElevenLabs API origin")
	ffmpeg := fs.String("ffmpeg", "ffmpeg", "ffmpeg binary (needs libmp3lame)")
	dryRun := fs.Bool("dry-run", false, "list clips that would be generated; no API calls")
	var voices Voices
	voices.dialogueFlags(fs)
	var caches multiFlag
	fs.Var(&caches, "cache", "directory of already hosted clips to skip (repeatable)")
	if err := fs.Parse(args); err != nil {
		return err
	}
	if *planPath == "" || *stage == "" {
		return errors.New("--plan and --out are required")
	}
	plan, err := readPlan(*planPath)
	if err != nil {
		return err
	}
	key := strings.TrimSpace(env("ELEVENLABS_API_KEY"))
	if key == "" && !*dryRun {
		return errors.New("ELEVENLABS_API_KEY is not set")
	}
	g := Generator{
		Stage: *stage, Voices: voices, CacheDirs: caches, Model: *model, DryRun: *dryRun, Log: os.Stdout,
		Synth:     ElevenLabs{BaseURL: *apiBase, Key: key, Model: *model, Client: &http.Client{Timeout: 90 * time.Second}, Retries: 3},
		Normalize: FFmpegLoudnorm(*ffmpeg),
	}
	result, err := g.Run(ctx, plan)
	fmt.Fprintf(os.Stderr, "generated=%d cached=%d already_hosted=%d (plan %d)\n", result.Generated, result.Cached, result.Hosted, len(plan))
	return err
}
