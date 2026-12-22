package ttsaudio

import (
	"encoding/json"
	"os"
	"path/filepath"
	"testing"
)

// WEB-648: pilot lessons carry dialogue[] turns. Each turn resolves its hosted
// lesson-sentence clip exactly like an example, and the producer's plan walks
// the same rows.
func TestLessonDialogueTurnsResolveHostedClips(t *testing.T) {
	r := Resolver{Dir: t.TempDir(), BaseURL: "/api/media/tts-audio"}
	hosted := LessonSentenceFilename("おはようございます。")
	if err := os.WriteFile(filepath.Join(r.Dir, hosted), lessonTestMP3(), 0o600); err != nil {
		t.Fatal(err)
	}
	raw := json.RawMessage(`{"dialogue":[
		{"speakerJa":"新入社員","voice":"female","japanese":"おはようございます。","reading":"おはようございます。"},
		{"speakerJa":"先輩","voice":"male","japanese":"おはよう。","reading":"おはよう。","audioUrl":"/stale.mp3"},
		{"speakerJa":"新入社員","voice":"female","japanese":"  "}
	],"examples":[{"japanese":"はい。"}]}`)
	data, err := RewriteLessonAudio(raw, r)
	if err != nil {
		t.Fatal(err)
	}
	var got map[string][]map[string]any
	if err := json.Unmarshal(data, &got); err != nil {
		t.Fatal(err)
	}
	turns := got["dialogue"]
	if len(turns) != 3 {
		t.Fatalf("dialogue = %s", data)
	}
	if want := r.BaseURL + "/" + hosted; turns[0]["audioUrl"] != want {
		t.Errorf("dialogue turn 0 audioUrl = %v, want %v", turns[0]["audioUrl"], want)
	}
	// Not hosted (and a stored non-HTTPS URL is not kept): the browser voice.
	if v, ok := turns[1]["audioUrl"]; !ok || v != nil {
		t.Errorf("dialogue turn 1 audioUrl = %v (present %v), want null", v, ok)
	}
	if v, ok := turns[2]["audioUrl"]; !ok || v != nil {
		t.Errorf("blank dialogue turn audioUrl = %v (present %v), want null", v, ok)
	}
	if turns[0]["voice"] != "female" || turns[1]["speakerJa"] != "先輩" {
		t.Errorf("dialogue turn fields changed: %s", data)
	}

	clips, err := LessonClips(raw)
	if err != nil {
		t.Fatal(err)
	}
	var dialogue []LessonClip
	for _, clip := range clips {
		if clip.Field == "dialogue" {
			dialogue = append(dialogue, clip)
		}
	}
	if len(dialogue) != 2 || dialogue[0].Filename != hosted || dialogue[1].Index != 1 || dialogue[1].Text != "おはよう。" {
		t.Errorf("dialogue clips = %+v, want turns 0 and 1", dialogue)
	}
}

// WEB-648: lesson vocabulary gets the hosted word clip (the same file the
// level vocabulary serves) instead of always falling back to browser speech.
func TestLessonVocabularyResolvesHostedWordClips(t *testing.T) {
	r := Resolver{Dir: t.TempDir(), BaseURL: "/api/media/tts-audio"}
	reading := "ぶしょ"
	hosted := KokoroWordFilename("部署", &reading)
	if err := os.WriteFile(filepath.Join(r.Dir, hosted), lessonTestMP3(), 0o600); err != nil {
		t.Fatal(err)
	}
	data, err := RewriteLessonAudio(json.RawMessage(`{"vocabulary":[
		{"japanese":"部署","reading":"ぶしょ","meaningVi":"phòng ban"},
		{"japanese":"名前","reading":"なまえ","meaningVi":"tên"},
		{"japanese":"","reading":"","meaningVi":"x"}
	]}`), r)
	if err != nil {
		t.Fatal(err)
	}
	var got map[string][]map[string]any
	if err := json.Unmarshal(data, &got); err != nil {
		t.Fatal(err)
	}
	words := got["vocabulary"]
	if want := r.BaseURL + "/" + hosted; len(words) != 3 || words[0]["audioUrl"] != want {
		t.Fatalf("vocabulary[0].audioUrl = %v, want %v (%s)", words[0]["audioUrl"], want, data)
	}
	for i := 1; i < 3; i++ {
		if v, ok := words[i]["audioUrl"]; !ok || v != nil {
			t.Errorf("vocabulary[%d].audioUrl = %v (present %v), want null", i, v, ok)
		}
	}
	if words[0]["meaningVi"] != "phòng ban" {
		t.Errorf("vocabulary fields changed: %s", data)
	}
	// Words are not lesson-sentence clips: the plan does not list them.
	clips, err := LessonClips(json.RawMessage(`{"vocabulary":[{"japanese":"部署","reading":"ぶしょ"}]}`))
	if err != nil || len(clips) != 0 {
		t.Errorf("LessonClips(vocabulary) = %+v, %v", clips, err)
	}
}
