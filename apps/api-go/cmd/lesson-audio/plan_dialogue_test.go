package main

import (
	"context"
	"encoding/json"
	"io"
	"os"
	"path/filepath"
	"strings"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/ttsaudio"
)

// WEB-648: a pilot dialogue turn is voiced by its character, Misaki for a
// female turn and Shinya for a male one, whatever the example/activity voices.
func TestPlanVoicesDialogueTurnsByCharacter(t *testing.T) {
	rows := Rows{Lessons: []LessonRow{{Level: "J5", Slug: "j5-w01-l01", LessonContent: json.RawMessage(`{
		"dialogue":[
			{"speakerJa":"新入社員","voice":"female","japanese":"初めまして。グエンです。"},
			{"speakerJa":"先輩","voice":"male","japanese":"よろしくお願いします。"},
			{"speakerJa":"新入社員","voice":"female","japanese":"ベトナムから来ました。"}
		],
		"examples":[{"japanese":"お疲れ様です。"}]}`)}}}
	plan, err := BuildPlan(rows, Voices{Word: "word-voice", Example: "example-voice", Activity: "activity-voice"})
	if err != nil {
		t.Fatal(err)
	}
	want := map[string]string{
		"J5/j5-w01-l01/dialogue[0]": VoiceMisaki,
		"J5/j5-w01-l01/dialogue[1]": VoiceShinya,
		"J5/j5-w01-l01/dialogue[2]": VoiceMisaki,
		"J5/j5-w01-l01/examples[0]": "example-voice",
	}
	got := map[string]string{}
	for _, entry := range plan {
		if wantKind := "lesson-sentence"; entry.Sources[0] != "J5/j5-w01-l01/examples[0]" {
			wantKind = "lesson-dialogue"
			if c := entryCharacter(t, entry); c != "female" && c != "male" {
				t.Errorf("dialogue entry %+v has no character", entry)
			}
			if err := verifyEntry(entry); err != nil {
				t.Errorf("verifyEntry(%+v) = %v", entry, err)
			}
		} else if entry.Kind != wantKind {
			t.Errorf("entry %+v is not a lesson sentence", entry)
		}
		for _, source := range entry.Sources {
			got[source] = entry.Voice
		}
	}
	for source, voice := range want {
		if got[source] != voice {
			t.Errorf("%s voice = %q, want %q (plan %+v)", source, got[source], voice, plan)
		}
	}
	if len(got) != len(want) {
		t.Errorf("planned sources = %v, want %v", got, want)
	}
}

// Review WEB-648 P1: an example of the same sentence that is planned first
// (an earlier lesson, Misaki) no longer absorbs a male dialogue turn. The turn
// is its own voice-bound clip and is planned with Shinya.
func TestPlanDialogueTurnDoesNotBorrowAnExampleVoice(t *testing.T) {
	const text = "こちらこそ、よろしくお願いします。"
	rows := Rows{Lessons: []LessonRow{
		{Level: "J5", Slug: "j5-w01-l04", LessonContent: json.RawMessage(`{"examples":[{"japanese":"こちらこそ、よろしくお願いします。"}]}`)},
		{Level: "J5", Slug: "j5-w01-l01", LessonContent: json.RawMessage(`{"dialogue":[{"speakerJa":"先輩","voice":"male","japanese":"こちらこそ、よろしくお願いします。"}]}`)},
	}}
	plan, err := BuildPlan(rows, Voices{Word: VoiceMisaki, Example: VoiceMisaki, Activity: VoiceShinya})
	if err != nil {
		t.Fatal(err)
	}
	if len(plan) != 2 {
		t.Fatalf("plan = %+v, want the example and the dialogue turn as two clips", plan)
	}
	example, turn := plan[0], plan[1]
	if example.Filename != ttsaudio.LessonSentenceFilename(text) || example.Voice != VoiceMisaki {
		t.Errorf("example entry = %+v", example)
	}
	if want := ttsaudio.KokoroFilename("lesson-dialogue", "male", text); turn.Filename != want || turn.Filename == example.Filename {
		t.Errorf("dialogue filename = %s, want %s (example %s)", turn.Filename, want, example.Filename)
	}
	if turn.Kind != "lesson-dialogue" || entryCharacter(t, turn) != "male" || turn.Voice != VoiceShinya || turn.Text != text {
		t.Errorf("dialogue entry = %+v, want lesson-dialogue/male voiced by Shinya", turn)
	}
	if len(turn.Sources) != 1 || turn.Sources[0] != "J5/j5-w01-l01/dialogue[0]" {
		t.Errorf("dialogue sources = %v", turn.Sources)
	}
	if err := verifyEntry(turn); err != nil {
		t.Errorf("verifyEntry(dialogue) = %v", err)
	}
	// A hand-edited plan cannot store the male clip under the female name.
	if err := verifyEntry(withCharacter(t, turn, "female")); err == nil {
		t.Errorf("verifyEntry accepted a dialogue entry whose character does not match its file name")
	}
	if err := verifyEntry(withCharacter(t, turn, "")); err == nil {
		t.Errorf("verifyEntry accepted a dialogue entry without a character")
	}
}

func TestGenerateRejectsMismatchedDialogueVoice(t *testing.T) {
	rows := Rows{Lessons: []LessonRow{{LessonContent: json.RawMessage(
		`{"dialogue":[{"voice":"male","japanese":"こちらこそ、よろしくお願いします。"}]}`,
	)}}}
	plan, err := BuildPlan(rows, defaultVoices())
	if err != nil || len(plan) != 1 {
		t.Fatalf("BuildPlan(male) = %+v, %v, want one entry", plan, err)
	}
	turn := plan[0]
	turn.Voice = VoiceMisaki
	g := Generator{Stage: t.TempDir(), Log: io.Discard, Synth: synthFunc(func(_ context.Context, voice, text string) ([]byte, error) {
		t.Fatalf("Synthesize(%q, %q) called for mismatched male voice", voice, text)
		return nil, nil
	})}
	if _, err := g.Run(context.Background(), []Entry{turn}); err == nil || !strings.Contains(err.Error(), "voice") {
		t.Errorf("Generator.Run(%+v) error = %v, want voice mismatch", turn, err)
	}
}

func TestGenerateUsesConfiguredDialogueVoices(t *testing.T) {
	rows := Rows{Lessons: []LessonRow{{Level: "J5", LessonContent: json.RawMessage(
		`{"dialogue":[{"voice":"male","japanese":"はい。"},{"voice":"female","japanese":"どうぞ。"}]}`,
	)}}}
	dir := t.TempDir()
	source := filepath.Join(dir, "rows.json")
	path := filepath.Join(dir, "plan.jsonl")
	data, err := json.Marshal(rows)
	if err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(source, data, 0o600); err != nil {
		t.Fatal(err)
	}
	voices := []string{"--voice-male", "custom-m", "--voice-female", "custom-f"}
	env := func(string) string { return "" }
	planArgs := []string{"--level", "J5", "--from-json", source, "--out", path}
	if err := runPlan(context.Background(), append(planArgs, voices...), env); err != nil {
		t.Fatalf("runPlan(%v) = %v, want success", voices, err)
	}
	plan, err := readPlan(path)
	if err != nil || len(plan) != 2 || plan[0].Voice != "custom-m" || plan[1].Voice != "custom-f" {
		t.Fatalf("readPlan(%q) = %+v, %v, want custom-m and custom-f", path, plan, err)
	}
	args := []string{"--plan", path, "--out", dir, "--dry-run"}
	if err := runGenerate(context.Background(), args, env); err == nil {
		t.Error("runGenerate(custom plan, defaults) succeeded, want voice mismatch")
	}
	configured := append(args, voices...)
	if err := runGenerate(context.Background(), configured, env); err != nil {
		t.Errorf("runGenerate(%v) = %v, want success", configured, err)
	}
}

// entryCharacter and withCharacter go through the plan JSON ("character"), the
// format generate reads back, rather than the Go field.
func entryCharacter(t *testing.T, e Entry) string {
	t.Helper()
	fields := entryFields(t, e)
	character, _ := fields["character"].(string)
	return character
}

func withCharacter(t *testing.T, e Entry, character string) Entry {
	t.Helper()
	fields := entryFields(t, e)
	fields["character"] = character
	data, err := json.Marshal(fields)
	if err != nil {
		t.Fatal(err)
	}
	var out Entry
	if err := json.Unmarshal(data, &out); err != nil {
		t.Fatal(err)
	}
	return out
}

func entryFields(t *testing.T, e Entry) map[string]any {
	t.Helper()
	data, err := json.Marshal(e)
	if err != nil {
		t.Fatal(err)
	}
	var fields map[string]any
	if err := json.Unmarshal(data, &fields); err != nil {
		t.Fatal(err)
	}
	return fields
}
