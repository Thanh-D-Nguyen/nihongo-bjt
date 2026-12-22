package main

import (
	"encoding/json"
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
		if entry.Kind != ttsaudio.LessonSentenceKind {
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
