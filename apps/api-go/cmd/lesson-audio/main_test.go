package main

import (
	"bytes"
	"context"
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/ttsaudio"
)

func testMP3(seed byte) []byte {
	frame := make([]byte, 417)
	frame[0], frame[1], frame[2], frame[3] = 0xFF, 0xFB, 0x90, 0x64
	frame[10] = seed
	data := make([]byte, 0, len(frame)*3)
	for i := 0; i < 3; i++ {
		data = append(data, frame...)
	}
	return data
}

func strp(s string) *string { return &s }

var fixtureRows = Rows{
	Lessons: []LessonRow{
		{Level: "J5", Slug: "j5-greeting", LessonContent: json.RawMessage(`{
			"examples":[{"japanese":"新入社員：おはようございます。"},{"japanese":"お疲れ様です。"}],
			"activities":[{"audioScript":"10:24 A：おはようございます。\nB：おはよう"},{"audioScript":null}]}`)},
		{Level: "J5", Slug: "j5-phone", LessonContent: json.RawMessage(`{"examples":[{"japanese":"お疲れ様です。"}]}`)},
	},
	Vocabulary: []VocabRow{
		{Level: "J5", Headword: "会う", Reading: strp("あう")},
		{Level: "J5", Headword: "会社", Reading: strp("かいしゃ")},
		{Level: "J5", Headword: "ABC", Reading: nil}, // nothing speakable: skipped
	},
}

func defaultVoices() Voices {
	return Voices{Word: VoiceMisaki, Example: VoiceMisaki, Activity: VoiceShinya}
}

// The plan is the API's own naming: hosting every planned file makes every
// lesson row and vocabulary card resolve, and nothing else is needed.
func TestPlanNamesExactlyTheClipsTheAPIResolves(t *testing.T) {
	plan, err := BuildPlan(fixtureRows, defaultVoices())
	if err != nil {
		t.Fatal(err)
	}
	type row struct{ kind, name, text, voice string }
	var got []row
	for _, e := range plan {
		got = append(got, row{e.Kind, e.Filename, e.Text, e.Voice})
	}
	want := []row{
		{"lesson-sentence", ttsaudio.LessonSentenceFilename("おはようございます。"), "おはようございます。", VoiceMisaki},
		{"lesson-sentence", ttsaudio.LessonSentenceFilename("お疲れ様です。"), "お疲れ様です。", VoiceMisaki},
		{"lesson-sentence", ttsaudio.LessonSentenceFilename("おはようございます。\nおはよう"), "おはようございます。おはよう", VoiceShinya},
		{"word", ttsaudio.KokoroWordFilename("会う", strp("あう")), "あう", VoiceMisaki},
		{"word", ttsaudio.KokoroWordFilename("会社", strp("かいしゃ")), "かいしゃ", VoiceMisaki},
	}
	if !slices.Equal(got, want) {
		t.Fatalf("plan = %+v\nwant %+v", got, want)
	}
	if !slices.Equal(plan[1].Sources, []string{"J5/j5-greeting/examples[1]", "J5/j5-phone/examples[0]"}) {
		t.Errorf("duplicate sentence sources = %v", plan[1].Sources)
	}

	r := ttsaudio.Resolver{Dir: t.TempDir(), BaseURL: "/api/media/tts-audio"}
	for _, e := range plan {
		if err := os.WriteFile(filepath.Join(r.Dir, e.Filename), testMP3(1), 0o644); err != nil {
			t.Fatal(err)
		}
	}
	for _, lesson := range fixtureRows.Lessons {
		data, err := ttsaudio.RewriteLessonAudio(lesson.LessonContent, r)
		if err != nil {
			t.Fatal(err)
		}
		var content map[string][]map[string]any
		if err := json.Unmarshal(data, &content); err != nil {
			t.Fatal(err)
		}
		for field, rows := range content {
			for i, item := range rows {
				hasText := item["japanese"] != nil || item["audioScript"] != nil
				if hasText && item["audioUrl"] == nil {
					t.Errorf("%s %s[%d] does not resolve after hosting the plan", lesson.Slug, field, i)
				}
			}
		}
	}
	for _, v := range fixtureRows.Vocabulary[:2] {
		if r.WordURL(v.Headword, v.Reading) == nil {
			t.Errorf("vocabulary %s does not resolve after hosting the plan", v.Headword)
		}
	}
}

type fakeElevenLabs struct {
	mu       sync.Mutex
	requests []map[string]any
	voices   []string
	keys     []string
	fail     int // respond 503 this many times first
}

func (f *fakeElevenLabs) handler(t *testing.T) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		f.mu.Lock()
		defer f.mu.Unlock()
		if f.fail > 0 {
			f.fail--
			w.WriteHeader(http.StatusServiceUnavailable)
			return
		}
		if r.Method != http.MethodPost || !strings.HasPrefix(r.URL.Path, "/v1/text-to-speech/") || r.URL.Query().Get("output_format") != "mp3_44100_128" {
			t.Errorf("unexpected request %s %s", r.Method, r.URL)
		}
		var body map[string]any
		if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
			t.Error(err)
		}
		f.requests = append(f.requests, body)
		f.voices = append(f.voices, strings.TrimPrefix(r.URL.Path, "/v1/text-to-speech/"))
		f.keys = append(f.keys, r.Header.Get("xi-api-key"))
		w.Header().Set("Content-Type", "audio/mpeg")
		_, _ = w.Write(testMP3(byte(len(f.requests))))
	})
}

func TestGenerateSynthesizesOnceNormalizesAndKeepsTheKeySecret(t *testing.T) {
	const key = "sk_test_secret_value"
	fake := &fakeElevenLabs{fail: 1}
	server := httptest.NewServer(fake.handler(t))
	defer server.Close()
	plan, err := BuildPlan(fixtureRows, defaultVoices())
	if err != nil {
		t.Fatal(err)
	}
	stage, hosted := t.TempDir(), t.TempDir()
	// One clip is already hosted: it is never regenerated.
	if err := os.WriteFile(filepath.Join(hosted, plan[4].Filename), testMP3(9), 0o644); err != nil {
		t.Fatal(err)
	}
	var normalized int
	var log bytes.Buffer
	g := Generator{
		Stage: stage, CacheDirs: []string{hosted}, Model: defaultModel, Log: &log,
		Synth: ElevenLabs{BaseURL: server.URL, Key: key, Model: defaultModel, Client: server.Client(), Retries: 1},
		Normalize: func(_ context.Context, in []byte) ([]byte, error) {
			normalized++
			return in, nil
		},
	}
	result, err := g.Run(context.Background(), plan)
	if err != nil {
		t.Fatal(err)
	}
	if result != (GenerateResult{Generated: 4, Hosted: 1}) || normalized != 4 {
		t.Fatalf("result = %+v normalized = %d", result, normalized)
	}
	wantTexts := []any{"おはようございます。", "お疲れ様です。", "おはようございます。おはよう", "あう"}
	for i, req := range fake.requests {
		if req["text"] != wantTexts[i] || req["model_id"] != defaultModel {
			t.Errorf("request %d = %v", i, req)
		}
		if fake.keys[i] != key {
			t.Errorf("request %d sent key %q", i, fake.keys[i])
		}
	}
	if !slices.Equal(fake.voices, []string{VoiceMisaki, VoiceMisaki, VoiceShinya, VoiceMisaki}) {
		t.Errorf("voices = %v", fake.voices)
	}
	manifest, err := os.ReadFile(filepath.Join(stage, "manifest.json"))
	if err != nil {
		t.Fatal(err)
	}
	var m Manifest
	if err := json.Unmarshal(manifest, &m); err != nil {
		t.Fatal(err)
	}
	if len(m.Files) != 4 || m.Loudnorm != "loudnorm=I=-16:TP=-1.5:LRA=11" || m.Scheme != "kokoro-jf_alpha-v1" || m.Cleaning != "lesson-sentence v2 (ttsaudio.CleanLessonText)" {
		t.Errorf("manifest = %+v", m)
	}
	for _, f := range m.Files {
		if !validClip(filepath.Join(stage, f.Filename)) {
			t.Errorf("%s not staged", f.Filename)
		}
	}
	if strings.Contains(string(manifest), key) || strings.Contains(log.String(), key) {
		t.Error("API key leaked into the manifest or log")
	}

	// Second run: everything is cached, no API call.
	before := len(fake.requests)
	result, err = g.Run(context.Background(), plan)
	if err != nil || result != (GenerateResult{Cached: 4, Hosted: 1}) || len(fake.requests) != before {
		t.Fatalf("rerun = %+v, %v, %d new requests", result, err, len(fake.requests)-before)
	}
}

func TestGenerateRejectsMismatchedPlanAndBadAudio(t *testing.T) {
	good := Entry{Kind: "lesson-sentence", Filename: ttsaudio.LessonSentenceFilename("はい。"), Text: "はい。", Voice: VoiceMisaki}
	tampered := good
	tampered.Text = "いいえ。"
	g := Generator{Stage: t.TempDir(), Log: io.Discard, Normalize: func(_ context.Context, in []byte) ([]byte, error) { return in, nil }}
	if _, err := g.Run(context.Background(), []Entry{tampered}); err == nil || !strings.Contains(err.Error(), "does not match its text") {
		t.Fatalf("tampered plan error = %v", err)
	}
	g.Synth = synthFunc(func(context.Context, string, string) ([]byte, error) { return []byte("<html>quota</html>"), nil })
	if _, err := g.Run(context.Background(), []Entry{good}); err == nil || !strings.Contains(err.Error(), "not a servable MP3") {
		t.Fatalf("bad audio error = %v", err)
	}
	if validClip(filepath.Join(g.Stage, good.Filename)) {
		t.Fatal("invalid audio was staged")
	}
	if err := run(context.Background(), []string{"generate", "--plan", "x", "--out", t.TempDir()}, func(string) string { return "" }); err == nil {
		t.Fatal("generate without a plan file succeeded")
	}
}

type synthFunc func(context.Context, string, string) ([]byte, error)

func (f synthFunc) Synthesize(ctx context.Context, voice, text string) ([]byte, error) {
	return f(ctx, voice, text)
}

func TestGenerateRequiresKeyFromEnvironment(t *testing.T) {
	dir := t.TempDir()
	planPath := filepath.Join(dir, "plan.jsonl")
	var buf bytes.Buffer
	plan, _ := BuildPlan(fixtureRows, defaultVoices())
	if err := writePlan(&buf, plan); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(planPath, buf.Bytes(), 0o644); err != nil {
		t.Fatal(err)
	}
	err := run(context.Background(), []string{"generate", "--plan", planPath, "--out", filepath.Join(dir, "stage")}, func(string) string { return "" })
	if err == nil || !strings.Contains(err.Error(), "ELEVENLABS_API_KEY") {
		t.Fatalf("missing key error = %v", err)
	}
	if err := run(context.Background(), []string{"generate", "--plan", planPath, "--out", filepath.Join(dir, "stage"), "--dry-run"}, func(string) string { return "" }); err != nil {
		t.Fatalf("dry run: %v", err)
	}
	if entries, _ := os.ReadDir(filepath.Join(dir, "stage")); len(entries) != 0 {
		t.Fatalf("dry run wrote %d files", len(entries))
	}
	read, err := readPlan(planPath)
	if err != nil || len(read) != len(plan) {
		t.Fatalf("plan round trip = %d, %v", len(read), err)
	}
}

func TestFFmpegArgsLockLoudnessAndFormat(t *testing.T) {
	args := strings.Join(ffmpegArgs(), " ")
	for _, want := range []string{"-af loudnorm=I=-16:TP=-1.5:LRA=11", "-ar 44100", "-ac 1", "-c:a libmp3lame", "-b:a 64k", "-map_metadata -1", "-i pipe:0", "pipe:1"} {
		if !strings.Contains(args, want) {
			t.Errorf("ffmpeg args %q lack %q", args, want)
		}
	}
}

func TestIngestNeverOverwritesAndRollbackRemovesOnlyItsFiles(t *testing.T) {
	stage, target := t.TempDir(), t.TempDir()
	entries := []Entry{
		{Kind: "lesson-sentence", Filename: ttsaudio.LessonSentenceFilename("はい。"), Text: "はい。", Voice: VoiceMisaki},
		{Kind: "lesson-sentence", Filename: ttsaudio.LessonSentenceFilename("いいえ。"), Text: "いいえ。", Voice: VoiceMisaki},
		{Kind: "lesson-sentence", Filename: ttsaudio.LessonSentenceFilename("どうぞ。"), Text: "どうぞ。", Voice: VoiceMisaki},
	}
	seed := byte(0)
	g := Generator{Stage: stage, Log: io.Discard, Model: defaultModel,
		Synth:     synthFunc(func(context.Context, string, string) ([]byte, error) { seed++; return testMP3(seed), nil }),
		Normalize: func(_ context.Context, in []byte) ([]byte, error) { return in, nil }}
	if _, err := g.Run(context.Background(), entries); err != nil {
		t.Fatal(err)
	}
	same, _ := os.ReadFile(filepath.Join(stage, entries[1].Filename))
	if err := os.WriteFile(filepath.Join(target, entries[1].Filename), same, 0o644); err != nil { // identical, already hosted
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(target, entries[2].Filename), testMP3(99), 0o644); err != nil { // different hosted bytes
		t.Fatal(err)
	}
	rb, path, err := Ingest(stage, target, time.Date(2026, 12, 22, 1, 2, 3, 0, time.UTC))
	if err != nil {
		t.Fatal(err)
	}
	if len(rb.Installed) != 1 || rb.Installed[0].Filename != entries[0].Filename ||
		!slices.Equal(rb.Skipped, []string{entries[1].Filename}) || !slices.Equal(rb.Conflicts, []string{entries[2].Filename}) {
		t.Fatalf("rollback = %+v", rb)
	}
	if hosted, _ := os.ReadFile(filepath.Join(target, entries[2].Filename)); !bytes.Equal(hosted, testMP3(99)) {
		t.Fatal("ingest overwrote a hosted clip")
	}
	if filepath.Base(path) != "rollback-20261222T010203Z.json" {
		t.Errorf("rollback path = %s", path)
	}
	r := ttsaudio.Resolver{Dir: target, BaseURL: "/a"}
	if r.KokoroURL("lesson-sentence", "はい。") == nil {
		t.Fatal("ingested clip does not resolve")
	}

	removed, kept, err := Undo(path, "")
	if err != nil || !slices.Equal(removed, []string{entries[0].Filename}) || len(kept) != 0 {
		t.Fatalf("undo = %v %v %v", removed, kept, err)
	}
	for _, e := range entries[1:] {
		if _, err := os.Stat(filepath.Join(target, e.Filename)); err != nil {
			t.Errorf("rollback removed a clip it did not install: %s", e.Filename)
		}
	}
}

// Review JFIVE-522 R3: the manifest always describes the staged bytes, and a
// staged clip missing from the manifest is recorded instead of left behind.
func TestManifestTracksRegeneratedAndUnrecordedClips(t *testing.T) {
	stage, target := t.TempDir(), t.TempDir()
	entries := []Entry{
		{Kind: "lesson-sentence", Filename: ttsaudio.LessonSentenceFilename("はい。"), Text: "はい。", Voice: VoiceMisaki},
		{Kind: "lesson-sentence", Filename: ttsaudio.LessonSentenceFilename("いいえ。"), Text: "いいえ。", Voice: VoiceMisaki},
	}
	seed := byte(0)
	g := Generator{Stage: stage, Log: io.Discard, Model: defaultModel,
		Synth:     synthFunc(func(context.Context, string, string) ([]byte, error) { seed++; return testMP3(seed), nil }),
		Normalize: func(_ context.Context, in []byte) ([]byte, error) { return in, nil }}
	// A clip staged by an interrupted run, before its manifest entry was saved.
	if err := os.WriteFile(filepath.Join(stage, entries[1].Filename), testMP3(50), 0o644); err != nil {
		t.Fatal(err)
	}
	if result, err := g.Run(context.Background(), entries); err != nil || result != (GenerateResult{Generated: 1, Cached: 1}) {
		t.Fatalf("first run = %+v, %v", result, err)
	}
	// A bad staged clip is deleted and regenerated with different bytes.
	if err := os.Remove(filepath.Join(stage, entries[0].Filename)); err != nil {
		t.Fatal(err)
	}
	if result, err := g.Run(context.Background(), entries); err != nil || result != (GenerateResult{Generated: 1, Cached: 1}) {
		t.Fatalf("regeneration = %+v, %v", result, err)
	}
	var m Manifest
	data, _ := os.ReadFile(filepath.Join(stage, "manifest.json"))
	if err := json.Unmarshal(data, &m); err != nil || len(m.Files) != 2 {
		t.Fatalf("manifest = %s, %v", data, err)
	}
	rb, _, err := Ingest(stage, target, time.Now())
	if err != nil || len(rb.Installed) != 2 {
		t.Fatalf("ingest after regeneration = %+v, %v", rb, err)
	}
}

func TestIngestValidatesEveryClipBeforeInstallingAny(t *testing.T) {
	stage, target := t.TempDir(), t.TempDir()
	entries := []Entry{
		{Kind: "lesson-sentence", Filename: ttsaudio.LessonSentenceFilename("はい。"), Text: "はい。", Voice: VoiceMisaki},
		{Kind: "lesson-sentence", Filename: ttsaudio.LessonSentenceFilename("いいえ。"), Text: "いいえ。", Voice: VoiceMisaki},
	}
	seed := byte(0)
	g := Generator{Stage: stage, Log: io.Discard, Model: defaultModel,
		Synth:     synthFunc(func(context.Context, string, string) ([]byte, error) { seed++; return testMP3(seed), nil }),
		Normalize: func(_ context.Context, in []byte) ([]byte, error) { return in, nil }}
	if _, err := g.Run(context.Background(), entries); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(filepath.Join(stage, entries[1].Filename), testMP3(77), 0o644); err != nil { // edited after generation
		t.Fatal(err)
	}
	if _, _, err := Ingest(stage, target, time.Now()); err == nil || !strings.Contains(err.Error(), "changed after generation") {
		t.Fatalf("ingest error = %v", err)
	}
	if files, _ := os.ReadDir(target); len(files) != 0 {
		t.Fatalf("ingest installed %d files before failing validation", len(files))
	}
}

func TestWordEntriesAreBoundToTheirDictionaryIdentity(t *testing.T) {
	plan, err := BuildPlan(fixtureRows, defaultVoices())
	if err != nil {
		t.Fatal(err)
	}
	word := plan[3]
	if word.Kind != kindWord || word.Headword != "会う" || word.Reading == nil || *word.Reading != "あう" {
		t.Fatalf("word entry = %+v", word)
	}
	if err := verifyEntry(word); err != nil {
		t.Fatal(err)
	}
	other := word
	other.Headword = "合う" // same kana, different word: must not reuse 会う's key
	if err := verifyEntry(other); err == nil || !strings.Contains(err.Error(), "does not match headword") {
		t.Fatalf("rebound word error = %v", err)
	}
	wrongText := word
	wrongText.Text = "かいしゃ"
	if err := verifyEntry(wrongText); err == nil {
		t.Fatal("word entry with another reading's text accepted")
	}
}

func TestPlanAcceptsJ1PlusLessons(t *testing.T) {
	dir := t.TempDir()
	rows := Rows{Lessons: []LessonRow{{Level: "J1+", Slug: "j1plus-1", LessonContent: json.RawMessage(`{"examples":[{"japanese":"承知いたしました。"}]}`)}}}
	data, _ := json.Marshal(rows)
	in, out := filepath.Join(dir, "rows.json"), filepath.Join(dir, "plan.jsonl")
	if err := os.WriteFile(in, data, 0o644); err != nil {
		t.Fatal(err)
	}
	if err := run(context.Background(), []string{"plan", "--level", "J1+", "--from-json", in, "--out", out}, func(string) string { return "" }); err != nil {
		t.Fatal(err)
	}
	plan, err := readPlan(out)
	if err != nil || len(plan) != 1 || plan[0].Filename != ttsaudio.LessonSentenceFilename("承知いたしました。") {
		t.Fatalf("J1+ plan = %+v, %v", plan, err)
	}
}

// Review J5 cleaning v2 minor: a stage produced under another cleaning spec is
// never resumed into a v2 manifest (its clips were named by the old texts).
func TestGenerateRefusesAStageFromAnotherCleaningSpec(t *testing.T) {
	stage := t.TempDir()
	old := `{"scheme":"kokoro-jf_alpha-v1","cleaning":"lesson-sentence v1 (ttsaudio.CleanLessonText)","files":[]}`
	if err := os.WriteFile(filepath.Join(stage, "manifest.json"), []byte(old), 0o644); err != nil {
		t.Fatal(err)
	}
	g := Generator{Stage: stage, Log: io.Discard, Normalize: func(_ context.Context, in []byte) ([]byte, error) { return in, nil }}
	_, err := g.Run(context.Background(), nil)
	if err == nil || !strings.Contains(err.Error(), "lesson-sentence v1") {
		t.Fatalf("Run on a v1 stage: err = %v, want a cleaning spec mismatch", err)
	}
}
