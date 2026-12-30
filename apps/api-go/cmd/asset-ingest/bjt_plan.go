package main

import (
	"archive/zip"
	"bytes"
	"context"
	"crypto/sha256"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"os"
	"os/exec"
	"regexp"
	"slices"
	"strconv"
	"strings"
	"time"
	"unicode/utf8"

	"github.com/kiokoto/nihongo-bjt/api-go/cmd/asset-ingest/internal/bjtbundle"
)

const (
	j5PilotID        = "3ca718ee-10db-42c6-b455-f1a10e78babf"
	j5PilotSlug      = "bjt-j5-practice-v3"
	j5PilotSource    = "https://kiokoto.com/api/quiz/templates/" + j5PilotID + "/printable"
	maxPilotSnapshot = 2 << 20
	maxPilotZIP      = 24 << 20
)

var (
	bjtItemID   = regexp.MustCompile(`^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$`)
	bjtFileName = regexp.MustCompile(`^(audio/[a-zA-Z0-9][a-zA-Z0-9_-]{0,95}\.mp3|visuals/[a-zA-Z0-9][a-zA-Z0-9_-]{0,95}\.(webp|mp4|ja\.vtt))$`)
	bjtCue      = regexp.MustCompile(`^([0-9]{2}:[0-5][0-9]:[0-5][0-9]\.[0-9]{3}) --> ([0-9]{2}:[0-5][0-9]:[0-5][0-9]\.[0-9]{3})$`)
)

type bjtDraft struct {
	Status           string
	SourceTemplate   string
	Source           string
	AudioAttribution string
	AudioLicense     string
	VisualProvenance string
	Questions        []struct {
		QuestionID         string
		Section            string
		OriginalPromptJa   string
		DraftPromptJa      string
		AudioScriptJa      string
		ExplanationVi      string
		AnswerKeyUnchanged string
		AltJa              string
		Files              []struct {
			Path   string
			Bytes  int
			SHA256 string
		}
	}
}

type bjtSourceQuestion struct {
	ID         string
	Section    string
	Prompt     string
	Scenario   string
	CorrectKey string
	Options    []struct{ Key, Text string }
}

type bjtPlanRow struct {
	QuestionID   string   `json:"questionId"`
	Section      string   `json:"section"`
	SourceSHA256 string   `json:"sourceSha256"`
	Media        []string `json:"media"`
}

// planBJTPilot only reads a local batch and source snapshot. It cannot write
// content or grant rights; a passing report is never a publishing approval.
func planBJTPilot(archivePath, snapshotPath string, out io.Writer) error {
	f, size, err := bjtOpenInput(archivePath, maxPilotZIP)
	if err != nil {
		return fmt.Errorf("J5 pilot ZIP exceeds 24 MiB or is not a readable regular file: %w", err)
	}
	defer f.Close()
	z, err := zip.NewReader(f, size)
	if err != nil {
		return err
	}
	if len(z.File) > 100 {
		return errors.New("J5 pilot ZIP has too many entries")
	}
	members := make(map[string]*zip.File, len(z.File))
	for _, f := range z.File {
		if _, exists := members[f.Name]; exists {
			return errors.New("duplicate J5 ZIP entries")
		}
		members[f.Name] = f
	}
	raw, err := readMember(members["manifest.json"], 128<<10)
	if err != nil {
		return err
	}
	var draft bjtDraft
	if err := bjtbundle.DecodeJSON(raw, &draft); err != nil {
		return fmt.Errorf("invalid J5 draft: %w", err)
	}
	if draft.Status != "offline-pilot-not-published" ||
		draft.SourceTemplate != j5PilotSlug || draft.Source != j5PilotSource || len(draft.Questions) == 0 || len(draft.Questions) > 3 {
		return errors.New("expected unapproved draft for the exact J5 practice pilot")
	}
	if !bjtBoundText(draft.AudioAttribution, 500) || draft.AudioLicense != "https://creativecommons.org/licenses/by/3.0/" || !bjtBoundText(draft.VisualProvenance, 500) {
		return errors.New("J5 pilot lacks expected caption/audio credit or visual provenance")
	}
	anchorJSON, err := readMember(members["source-questions.json"], 128<<10)
	if err != nil {
		return err
	}
	var anchor struct {
		Template  string
		Source    string
		Questions []bjtSourceQuestion
	}
	if err := bjtbundle.DecodeJSON(anchorJSON, &anchor); err != nil {
		return fmt.Errorf("invalid J5 anchor: %w", err)
	}
	if anchor.Template != j5PilotSlug ||
		anchor.Source != j5PilotSource || len(anchor.Questions) != len(draft.Questions) {
		return errors.New("invalid J5 pilot source anchors")
	}
	snapshot, _, err := bjtOpenInput(snapshotPath, maxPilotSnapshot)
	if err != nil {
		return fmt.Errorf("expected a bounded regular J5 snapshot: %w", err)
	}
	defer snapshot.Close()
	liveJSON, err := io.ReadAll(io.LimitReader(snapshot, maxPilotSnapshot+1))
	if err != nil {
		return err
	}
	var live struct {
		ID, Slug, Type, Level string
		Sections              []struct {
			Code      string
			Questions []bjtSourceQuestion
		}
	}
	if len(liveJSON) > maxPilotSnapshot {
		return errors.New("oversized J5 snapshot")
	}
	if err := bjtbundle.DecodeJSON(liveJSON, &live); err != nil {
		return fmt.Errorf("invalid J5 live: %w", err)
	}
	if live.ID != j5PilotID ||
		live.Slug != j5PilotSlug || live.Type != "practice" || live.Level != "J5" {
		return errors.New("snapshot is not the exact free J5 practice template")
	}
	current := map[string]bjtSourceQuestion{}
	fixed := map[string]bjtSourceQuestion{}
	for _, section := range live.Sections {
		for _, q := range section.Questions {
			if _, exists := current[q.ID]; exists {
				return errors.New("duplicate question in source snapshot")
			}
			q.Section = section.Code
			current[q.ID] = q
		}
	}
	for _, q := range anchor.Questions {
		if _, exists := fixed[q.ID]; exists {
			return errors.New("duplicate question in package anchors")
		}
		fixed[q.ID] = q
	}
	plan := make([]bjtPlanRow, 0, len(draft.Questions))
	usedQuestions := map[string]bool{}
	usedFiles := map[string]bool{}
	for _, q := range draft.Questions {
		if !bjtItemID.MatchString(q.QuestionID) || usedQuestions[q.QuestionID] ||
			(q.Section != "LC_SCENE" && q.Section != "LR_DOCUMENT") ||
			!bjtBoundText(q.DraftPromptJa, 600) || !bjtBoundText(q.AudioScriptJa, 600) || !bjtBoundText(q.ExplanationVi, 800) || !bjtBoundText(q.AltJa, 600) {
			return errors.New("invalid pilot question identity or required editorial text")
		}
		usedQuestions[q.QuestionID] = true
		base, found := fixed[q.QuestionID]
		actual, matches := current[q.QuestionID]
		expected, e1 := bjtSourceDigest(base)
		got, e2 := bjtSourceDigest(actual)
		if !found || !matches || e1 != nil || e2 != nil || expected != got || q.Section != base.Section || q.OriginalPromptJa != base.Prompt || q.AnswerKeyUnchanged != base.CorrectKey {
			return fmt.Errorf("J5 question %s differs from its source anchor", q.QuestionID)
		}
		if len(q.Files) != 2 && len(q.Files) != 4 {
			return errors.New("J5 question must include image and audio, with optional video/captions pair")
		}
		row := bjtPlanRow{QuestionID: q.QuestionID, Section: q.Section, SourceSHA256: expected}
		seenFormats := map[string]bool{}
		var vtt []byte
		var videoDuration time.Duration
		for _, f := range q.Files {
			if !bjtFileName.MatchString(f.Path) || usedFiles[f.Path] || f.Bytes <= 0 || f.Bytes > 12<<20 {
				return errors.New("unsafe or repeated J5 media path or size")
			}
			usedFiles[f.Path] = true
			data, err := readMember(members[f.Path], uint64(f.Bytes))
			if err != nil || len(data) != f.Bytes || fmt.Sprintf("%x", sha256.Sum256(data)) != f.SHA256 {
				return fmt.Errorf("J5 media digest or size differs for %s", f.Path)
			}
			ext := f.Path[strings.LastIndexByte(f.Path, '.')+1:]
			if seenFormats[ext] {
				return errors.New("multiple J5 media files of the same format for one question")
			}
			seenFormats[ext] = true
			switch ext {
			case "mp3":
				err = decodeMedia("mp3", data)
			case "webp":
				err = decodeMedia("webp_pipe", data)
			case "mp4":
				videoDuration, err = bjtCheckVideo(data)
			case "vtt":
				vtt = data
			}
			if err != nil {
				return fmt.Errorf("invalid %s bitstream for %s", ext, q.QuestionID)
			}
			row.Media = append(row.Media, ext)
		}
		if !seenFormats["mp3"] || !seenFormats["webp"] || seenFormats["mp4"] != seenFormats["vtt"] {
			return errors.New("J5 media companion requirements not met")
		}
		if videoDuration > 0 && !bjtValidVTT(vtt, videoDuration, q.AudioScriptJa) {
			return errors.New("J5 Japanese captions must match narration text and the video duration")
		}
		slices.Sort(row.Media)
		plan = append(plan, row)
	}
	return json.NewEncoder(out).Encode(struct {
		Mode           string       `json:"mode"`
		Publishable    bool         `json:"publishable"`
		SnapshotSHA256 string       `json:"snapshotSha256"`
		DraftSHA256    string       `json:"draftSha256"`
		FileCount      int          `json:"fileCount"`
		Questions      []bjtPlanRow `json:"questions"`
	}{"dry-run", false, fmt.Sprintf("%x", sha256.Sum256(liveJSON)), fmt.Sprintf("%x", sha256.Sum256(raw)), len(usedFiles), plan})
}

// Check the local input before opening the ZIP directory or reading JSON.
func bjtOpenInput(path string, limit int64) (*os.File, int64, error) {
	before, err := os.Stat(path)
	if err != nil {
		return nil, 0, err
	}
	if !before.Mode().IsRegular() || before.Size() > limit {
		return nil, 0, errors.New("invalid input type or size")
	}
	f, err := os.Open(path)
	if err != nil {
		return nil, 0, err
	}
	after, err := f.Stat()
	if err != nil || !os.SameFile(before, after) || !after.Mode().IsRegular() || after.Size() != before.Size() {
		_ = f.Close()
		return nil, 0, errors.New("input changed while opening")
	}
	return f, after.Size(), nil
}

func bjtBoundText(s string, max int) bool {
	return utf8.ValidString(s) && strings.TrimSpace(s) != "" && !strings.ContainsRune(s, 0) && utf8.RuneCountInString(s) <= max
}

func bjtSourceDigest(q bjtSourceQuestion) (string, error) {
	if !bjtItemID.MatchString(q.ID) || !bjtBoundText(q.Prompt, 2000) || len(q.Options) < 2 || len(q.Options) > 4 {
		return "", errors.New("invalid canonical question")
	}
	q.Options = slices.Clone(q.Options)
	slices.SortFunc(q.Options, func(a, b struct{ Key, Text string }) int { return strings.Compare(a.Key, b.Key) })
	keys := map[string]bool{}
	for _, opt := range q.Options {
		if len(opt.Key) != 1 || !strings.Contains("ABCD", opt.Key) || keys[opt.Key] || !bjtBoundText(opt.Text, 2000) {
			return "", errors.New("invalid canonical choices")
		}
		keys[opt.Key] = true
	}
	if !keys[q.CorrectKey] {
		return "", errors.New("invalid canonical answer")
	}
	b, err := json.Marshal(q)
	if err != nil {
		return "", err
	}
	return fmt.Sprintf("%x", sha256.Sum256(b)), nil
}

func bjtCheckVideo(data []byte) (time.Duration, error) {
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	probe := exec.CommandContext(ctx, "ffprobe", "-v", "error", "-max_alloc", "67108864", "-protocol_whitelist", "pipe", "-f", "mov", "-i", "pipe:0",
		"-show_entries", "format=duration:stream=codec_type,codec_name,width,height,pix_fmt", "-of", "json")
	probe.Stdin = bytes.NewReader(data)
	raw, err := probe.Output()
	if err != nil {
		return 0, err
	}
	var info struct {
		Streams []struct {
			CodecType     string `json:"codec_type"`
			CodecName     string `json:"codec_name"`
			Width, Height int
			PixFmt        string `json:"pix_fmt"`
		}
		Format struct{ Duration string }
	}
	if json.Unmarshal(raw, &info) != nil || len(info.Streams) != 2 {
		return 0, errors.New("expected exactly two media streams")
	}
	video, audio := false, false
	for _, s := range info.Streams {
		video = video || s.CodecType == "video" && s.CodecName == "h264" && s.PixFmt == "yuv420p" && s.Width > 0 && s.Width <= 1920 && s.Height > 0 && s.Height <= 1080
		audio = audio || s.CodecType == "audio" && s.CodecName == "aac"
	}
	sec, err := strconv.ParseFloat(info.Format.Duration, 64)
	if !video || !audio || err != nil || !(sec > 0 && sec <= 30) {
		return 0, errors.New("expected short H.264/AAC clip")
	}
	cmd := exec.CommandContext(ctx, "ffmpeg", "-nostdin", "-v", "error", "-xerror", "-max_alloc", "67108864", "-threads", "1",
		"-protocol_whitelist", "pipe", "-f", "mov", "-i", "pipe:0", "-map", "0:v:0", "-map", "0:a:0", "-f", "null", "-")
	cmd.Stdin = bytes.NewReader(data)
	if err := cmd.Run(); err != nil {
		return 0, err
	}
	return time.Duration(sec * float64(time.Second)), nil
}

func bjtValidVTT(data []byte, max time.Duration, script string) bool {
	if !utf8.Valid(data) || len(data) > 16<<10 {
		return false
	}
	text := strings.TrimSpace(strings.ReplaceAll(string(data), "\r\n", "\n"))
	blocks := strings.Split(text, "\n\n")
	if len(blocks) < 2 || len(blocks) > 30 || blocks[0] != "WEBVTT" {
		return false
	}
	parse := func(s string) time.Duration {
		h, _ := strconv.Atoi(s[:2])
		m, _ := strconv.Atoi(s[3:5])
		sec, _ := strconv.ParseFloat(s[6:], 64)
		return time.Duration(h)*time.Hour + time.Duration(m)*time.Minute + time.Duration(sec*float64(time.Second))
	}
	var last time.Duration
	var spoken strings.Builder
	for _, block := range blocks[1:] {
		line, body, found := strings.Cut(block, "\n")
		m := bjtCue.FindStringSubmatch(line)
		if !found || len(m) != 3 || strings.TrimSpace(body) == "" || strings.ContainsAny(body, "<>\x00") {
			return false
		}
		start, end := parse(m[1]), parse(m[2])
		if start < last || end <= start || end > max {
			return false
		}
		last = end
		spoken.WriteString(body)
	}
	compact := func(s string) string { return strings.Join(strings.Fields(s), "") }
	return compact(spoken.String()) == compact(script)
}
