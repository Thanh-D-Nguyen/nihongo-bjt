// Package bjtbundle validates a pinned offline BJT delivery without DB access.
package bjtbundle

import (
	"bytes"
	"context"
	"crypto/sha256"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"math"
	"os"
	"os/exec"
	"path/filepath"
	"reflect"
	"regexp"
	"strconv"
	"strings"
	"time"
	"unicode/utf8"

	"github.com/google/uuid"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/media"
)

// This one-off batch is anchored to the coordinator's exact export, including
// prompt, answer texts/keys, prior media, and the short exams absent from the audit.
const PublishedSHA = "b28b34533fe65b5eb1f356ada6514867dc0302c9e922785f50ff7a2ab45d3b67"

type Option struct {
	Key, Text string
	Correct   bool `json:"is_correct"`
}
type bundleSource = Question
type Question struct {
	Flags struct {
		Order []string `json:"bjtDisplayPermutation"`
	} `json:"quality_flags"`
	Options     []Option
	Scenario    *string
	Explanation string  `json:"explanation_vi"`
	Script      *string `json:"audio_script"`
	AudioURL    *string `json:"audio_url"`
	ID, Prompt  string
	ImageURL    *string `json:"image_url"`
	Section     string  `json:"section_code"`
	Test        string  `json:"test_slug"`
	Alt         string  `json:"image_alt"`
	Brief       string  `json:"image_prompt"`
}

func (q bundleSource) required() (bool, bool) {
	audio := strings.HasPrefix(q.Section, "LC_") || strings.HasPrefix(q.Section, "LR_")
	document := q.Section == "RC_INTEGRATED" || q.Section == "RC_EXPRESSION" && (strings.Contains(q.Prompt, "\n") || strings.Contains(q.Prompt, "社内報に"))
	return audio, document || audio && q.Section != "LC_STATEMENT" || q.Alt != "" || q.Brief != ""
}

// A target image can carry its own alt even outside the bundle. For linked
// rows, use the independently pinned set of 600 visuals, not that alt.
func (q Question) bundleRequirements(row bundleRow) (bool, bool) {
	audio, image := q.required()
	if q.ImageURL != nil && *q.ImageURL != "" {
		image = row.ImageRequired
	}
	return audio, image
}

type bundleRow struct {
	Turns                             []struct{ Text string }
	ID, Section, Test, Script, Status string
	Index                             int
	AudioRequired, ImageRequired      bool
	Audio, Image                      *bundleFile
}
type bundleFile struct {
	Path, SHA256, License, Provider, Model, Alt, Prompt string
	Voices                                              map[string]string
	VoiceNames                                          []string
	Voice, Signature                                    string
	RightsStatus                                        json.RawMessage `json:"rightsStatus,omitempty"`
	Bytes, Width, Height                                int
	Duration, LUFS                                      float64
}
type bundleCount struct{ Questions, AudioRequired, AudioValid, ImageRequired, ImageValid int }

func bundleSHA(data []byte) string { return fmt.Sprintf("%x", sha256.Sum256(data)) }

func readBundleFile(path string, limit int64) ([]byte, error) {
	info, err := os.Lstat(path)
	if err != nil || !info.Mode().IsRegular() {
		return nil, fmt.Errorf("missing or unsafe file %s", path)
	}
	n := info.Size()
	if n > limit {
		return nil, errors.New("oversized BJT file")
	}
	f, err := os.Open(path)
	if err != nil {
		return nil, err
	}
	defer f.Close()
	actual, err := f.Stat()
	if err != nil || !os.SameFile(info, actual) {
		return nil, errors.New("file changed during open")
	}
	b, err := io.ReadAll(io.LimitReader(f, n+1))
	if err != nil || int64(len(b)) != n {
		return nil, errors.New("file changed during read")
	}
	return b, nil
}

func bjtBoundText(s string, max int) bool {
	return utf8.ValidString(s) && strings.TrimSpace(s) != "" && !strings.ContainsRune(s, 0) && utf8.RuneCountInString(s) <= max
}

// Validate reports decoded counts per section and rejects any shortfall.
func Validate(root, source string, out io.Writer, pin ...string) error {
	_, err := inspect(root, source, out, false, pin...)
	return err
}

var errIncomplete = errors.New("incomplete BJT package; see section counts")

func inspect(root, source string, out io.Writer, partial bool, pin ...string) (Plan, error) {
	manifest, err := readBundleFile(filepath.Join(root, "manifest.json"), 16<<20)
	if err != nil {
		return Plan{}, err
	}
	var rows []bundleRow
	if err := DecodeJSON(manifest, &rows); err != nil {
		return Plan{}, fmt.Errorf("manifest.json: %w", err)
	}
	if len(rows) != 846 {
		return Plan{}, errors.New("expected 846 questions in manifest.json")
	}
	raw, err := readBundleFile(source, 2<<20)
	if err != nil {
		return Plan{}, err
	}
	var original []bundleSource
	expected := PublishedSHA
	if len(pin) > 0 {
		expected = strings.ToLower(pin[0])
	}
	if err := DecodeJSON(raw, &original); err != nil {
		return Plan{}, fmt.Errorf("wrong published BJT snapshot: %w", err)
	}
	if bundleSHA(raw) != expected || len(original) != len(rows) {
		return Plan{}, errors.New("wrong published BJT snapshot")
	}
	if err = checkAnchors(original, rows); err != nil {
		return Plan{}, err
	}
	verified, err := audioRights(root, rows)
	if err != nil {
		return Plan{}, err
	}
	err = checkBundleRows(root, original, rows, out)
	if err != nil && !(partial && errors.Is(err, errIncomplete)) {
		return Plan{}, err
	}
	p, e := stagePlan(original, rows, bundleSHA(manifest), expected, verified.SidecarSHA)
	p.Evidence = verified
	p.Complete = err == nil
	return p, e
}

func checkBundleRows(root string, original []bundleSource, rows []bundleRow, out io.Writer) error {
	counts := map[string]*bundleCount{}
	seen := map[string]bool{}
	hashes := map[string]string{}
	var problems []string
	for i, q := range original {
		m := rows[i]
		switch m.Status {
		case "", "awaiting-narration", "text-only", "rendered", "recorded", "ready", "narrated":
		default:
			return fmt.Errorf("unknown status at row %d", i)
		}
		if _, err := rights(m.Audio); err != nil {
			return err
		}
		if _, err := rights(m.Image); err != nil {
			return err
		}
		a, b := q.bundleRequirements(m)
		if !filepath.IsLocal(q.ID) || filepath.Base(q.ID) != q.ID || seen[q.ID] || m.ID != q.ID || m.Test != q.Test || m.Section != q.Section || m.AudioRequired != a || m.ImageRequired != b {
			return fmt.Errorf("identity or requirement drift at row %d", i)
		}
		seen[q.ID] = true
		if counts[q.Section] == nil {
			counts[q.Section] = &bundleCount{}
		}
		c := counts[q.Section]
		c.Questions++
		if a {
			c.AudioRequired++
		}
		if b {
			c.ImageRequired++
		}
		for _, audio := range []bool{true, false} {
			item, required := m.Image, b
			if audio {
				item, required = m.Audio, a
			}
			if item == nil {
				continue
			}
			if !required {
				return fmt.Errorf("unexpected media %s", m.ID)
			}
			if err := item.verify(root, m.ID, audio, m.Script); err != nil {
				problems = append(problems, m.ID+": "+err.Error())
				continue
			}
			// Identical short exams share a prompt. Never allow unrelated content
			// to reuse an audio or image hash merely to make the counts match.
			identity := q.Prompt
			if audio {
				identity += "\n" + m.Script
			}
			if prior, ok := hashes[item.SHA256]; ok && prior != identity {
				problems = append(problems, m.ID+": unexpected duplicate hash")
				continue
			}
			hashes[item.SHA256] = identity
			if audio {
				c.AudioValid++
			} else {
				c.ImageValid++
			}
		}
	}
	if err := json.NewEncoder(out).Encode(counts); err != nil {
		return err
	}
	if len(problems) > 0 {
		return errors.New(strings.Join(problems, "\n"))
	}
	for _, c := range counts {
		if c.AudioValid != c.AudioRequired || c.ImageValid != c.ImageRequired {
			return errIncomplete
		}
	}
	return nil
}

func (f bundleFile) verify(root, id string, audio bool, script string) error {
	folder, ext := "visuals", ".webp"
	if audio {
		folder, ext = "audio", ".mp3"
	}
	if f.Path != folder+"/"+id+ext || (f.License != "original-generated" && !(audio && f.Provider == "ElevenLabs" && f.License == "ElevenLabs commercial")) || !bjtBoundText(f.Model, 180) || !bjtBoundText(f.Provider, 100) {
		return errors.New("unsafe path or missing provenance")
	}
	dir := filepath.Join(root, folder)
	if info, err := os.Lstat(dir); err != nil || !info.IsDir() {
		return errors.New("missing or unsafe media directory")
	}
	data, err := readBundleFile(filepath.Join(dir, id+ext), 12<<20)
	if err != nil {
		return err
	}
	if len(data) != f.Bytes || bundleSHA(data) != f.SHA256 {
		return errors.New("media checksum or size mismatch")
	}
	if audio {
		return checkSpoken(data, script, f.Duration, f.LUFS)
	}
	if !bjtBoundText(f.Alt, 2000) || !bjtBoundText(f.Prompt, 4000) || max(f.Width, f.Height) < 1024 || max(f.Width, f.Height) > 4096 || min(f.Width, f.Height) < 1 {
		return errors.New("invalid visual metadata")
	}
	// Probe decoded frames so a header alone or an animated WebP cannot qualify.
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	cmd := exec.CommandContext(ctx, "ffprobe", "-v", "error", "-max_alloc", "67108864", "-protocol_whitelist", "pipe", "-f", "webp_pipe", "-i", "pipe:0", "-show_frames", "-show_entries", "frame=width,height", "-of", "csv=p=0")
	cmd.Stdin = bytes.NewReader(data)
	got, err := cmd.CombinedOutput()
	if err != nil || strings.TrimSpace(string(got)) != fmt.Sprintf("%d,%d", f.Width, f.Height) {
		return errors.New("WebP dimensions differ")
	}
	return nil
}

var integrated = regexp.MustCompile(`I:\s+(-?[0-9.]+) LUFS`)
var japaneseSpeech = regexp.MustCompile(`[ぁ-んァ-ヶ一-龯]`)

// Decode to 16 kHz mono. Use PCM length rather than trusting a container's
// duration. Check the final integrated loudness from FFmpeg's EBU R128 meter.
func checkSpoken(data []byte, script string, duration, lufs float64) error {
	if !bjtBoundText(script, 2400) || !japaneseSpeech.MatchString(script) {
		return errors.New("missing Japanese transcript")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 20*time.Second)
	defer cancel()
	cmd := exec.CommandContext(ctx, "ffmpeg", "-nostdin", "-hide_banner", "-nostats", "-xerror", "-max_alloc", "67108864", "-threads", "1", "-protocol_whitelist", "pipe", "-f", "mp3", "-i", "pipe:0", "-af", "ebur128=framelog=verbose", "-ar", "16000", "-ac", "1", "-t", "181", "-f", "s16le", "-")
	cmd.Stdin = bytes.NewReader(data)
	var log bytes.Buffer
	cmd.Stderr = &log
	pcm, err := cmd.Output()
	matches := integrated.FindAllStringSubmatch(log.String(), -1)
	if err != nil || len(matches) == 0 {
		return errors.New("cannot decode or measure MP3")
	}
	measured, err := strconv.ParseFloat(matches[len(matches)-1][1], 64)
	if err != nil || measured < -21 || measured > -15 || math.Abs(measured-lufs) > 0.5 {
		return errors.New("silent or inconsistent loudness")
	}
	sec := float64(len(pcm)) / 32000
	n := float64(utf8.RuneCountInString(script))
	if sec < max(1, n/14) || sec > min(180, n/1.6+5) || math.Abs(sec-duration) > .2 {
		return errors.New("implausible speech duration")
	}
	return nil
}

// This independent digest pins the ordered UUIDs and section/test membership
// even when the coordinator supplies a new digest for edited source text.
func checkAnchors(src []bundleSource, rows []bundleRow) error {
	if len(src) != len(rows) {
		return errors.New("source/manifest length mismatch")
	}
	var anchors, visuals strings.Builder
	var audio, images int
	for i, q := range src {
		id, err := uuid.Parse(q.ID)
		if err != nil || id.String() != q.ID || strings.ContainsAny(q.Section+q.Test, ":\n") {
			return fmt.Errorf("invalid UUID order or anchor at %d", i)
		}
		if rows[i].Index != i || rows[i].ID != q.ID || rows[i].Section != q.Section || rows[i].Test != q.Test {
			return fmt.Errorf("manifest index drift at %d", i)
		}
		if q.AudioURL != nil && *q.AudioURL != "" {
			return fmt.Errorf("unexpected prior audio URL %s", q.ID)
		}
		if q.ImageURL != nil && *q.ImageURL != "" && media.LearnerBJTURL(q.ImageURL) == nil {
			return fmt.Errorf("invalid prior BJT image URL %s", q.ID)
		}
		fmt.Fprintf(&anchors, "%s:%s:%s\n", q.ID, q.Section, q.Test)
		a, b := q.bundleRequirements(rows[i])
		if a {
			audio++
		}
		if b {
			images++
			fmt.Fprintln(&visuals, q.ID)
		}
	}
	if len(src) != 846 || bundleSHA([]byte(anchors.String())) != "ef6dcc9ce1aebf158387e4326f936dd19a5321003ec7c062e37df0191189351e" || audio != 504 || images != 600 {
		return fmt.Errorf("BJT UUID order, section or media count drift (%d audio, %d images)", audio, images)
	}
	// The approved export SHA pins each prior link. Changing a link cannot
	// change the bundle's image membership, even with a fresh export SHA.
	if bundleSHA([]byte(visuals.String())) != "5ae7359e4c0056a71633dbe4c2e9bafdb4f5a25da3fdc7170855f2de93b43a89" {
		return errors.New("BJT visual inventory drift")
	}
	return nil
}

func rights(f *bundleFile) (string, error) {
	if f == nil || f.RightsStatus == nil {
		return "", nil
	}
	var value string
	if json.Unmarshal(f.RightsStatus, &value) == nil {
		value = strings.TrimSpace(value)
		switch strings.ToUpper(value) {
		case "VERIFIED", "NOT_VERIFIED":
			return strings.ToUpper(value), nil
		}
	}
	return "", errors.New("unknown media rightsStatus")
}

type Evidence struct {
	SidecarSHA                                 string
	SidecarRows, VerifiedAudio, VerifiedImages int
}

// A missing attestation permits private staging only. Contradictory
// metadata invalidates the inventory even for staging.
func audioRights(root string, rows []bundleRow) (Evidence, error) {
	var e Evidence
	path := filepath.Join(root, "audio-manifest.json")
	side := map[string]*bundleFile{}
	if _, err := os.Lstat(path); !errors.Is(err, os.ErrNotExist) {
		raw, err := readBundleFile(path, 16<<20)
		if err != nil {
			return Evidence{}, err
		}
		var list []bundleRow
		if err := DecodeJSON(raw, &list); err != nil {
			return Evidence{}, fmt.Errorf("invalid audio-manifest.json: %w", err)
		}
		e.SidecarSHA, e.SidecarRows = bundleSHA(raw), len(list)
		for _, m := range list {
			i := m.Index
			if i < 0 || i >= len(rows) || rows[i].ID != m.ID || rows[i].Section != m.Section || side[m.ID] != nil || m.Audio == nil {
				return Evidence{}, errors.New("audio manifest identity drift")
			}
			f := rows[i].Audio
			if f == nil || m.Audio.SHA256 != f.SHA256 || m.Audio.Path != f.Path || m.Audio.Provider != f.Provider || m.Audio.Bytes != f.Bytes ||
				m.Audio.License != f.License || m.Audio.Model != f.Model || m.Audio.Signature != f.Signature ||
				m.Audio.Voice != f.Voice || !reflect.DeepEqual(m.Audio.Voices, f.Voices) || !reflect.DeepEqual(m.Audio.VoiceNames, f.VoiceNames) ||
				m.Audio.Duration != f.Duration || m.Audio.LUFS != f.LUFS {
				return Evidence{}, fmt.Errorf("audio manifest mismatch %s", m.ID)
			}
			side[m.ID] = m.Audio
		}
	}

	for _, m := range rows {
		image, err := rights(m.Image)
		if err != nil {
			return Evidence{}, err
		}
		if image == "VERIFIED" && m.Image.Provider == "kiokoto-editorial" && m.Image.License == "original-generated" {
			e.VerifiedImages++
		}
		if m.Audio == nil {
			continue
		}
		a, err := rights(m.Audio)
		if err != nil {
			return Evidence{}, err
		}
		b, err := rights(side[m.ID])
		if err != nil {
			return Evidence{}, err
		}
		if a != "" && b != "" && a != b {
			return Evidence{}, fmt.Errorf("conflicting audio rights for %s", m.ID)
		}
		f := m.Audio
		if f.Provider == "ElevenLabs" && f.License == "ElevenLabs commercial" && a == "VERIFIED" && b == "VERIFIED" && len(f.Voices) > 0 && bjtBoundText(f.Model, 180) {
			for _, v := range f.Voices {
				if !bjtBoundText(v, 180) {
					return Evidence{}, fmt.Errorf("invalid voice %s", m.ID)
				}
			}
			e.VerifiedAudio++
		}
	}
	return e, nil
}
