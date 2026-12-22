package ttsaudio

import (
	"encoding/json"
	"os"
	"path/filepath"
	"testing"
)

// dialogueTurnFile is the voice-bound clip name of a dialogue turn, spelled out
// with the locked identity ("lesson-dialogue", voice, cleaned text) so the
// test pins it independently of the helpers under test.
func dialogueTurnFile(voice, text string) string {
	return KokoroFilename("lesson-dialogue", voice, CleanLessonText(text))
}

// WEB-648: pilot lessons carry dialogue[] turns. Each turn resolves its hosted
// voice-bound clip (lesson-dialogue, voice, cleaned text), and the producer's
// plan walks the same rows.
func TestLessonDialogueTurnsResolveHostedClips(t *testing.T) {
	r := Resolver{Dir: t.TempDir(), BaseURL: "/api/media/tts-audio"}
	hosted := dialogueTurnFile("female", "おはようございます。")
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
	if len(dialogue) != 2 || dialogue[0].Filename != hosted || dialogue[1].Index != 1 || dialogue[1].Text != "おはよう。" ||
		dialogue[1].Filename != dialogueTurnFile("male", "おはよう。") {
		t.Errorf("dialogue clips = %+v, want turns 0 and 1", dialogue)
	}
}

// Review WEB-648 P1: a dialogue turn's clip is bound to its character voice.
// An example recording of the same sentence (Misaki, hosted under the
// lesson-sentence name) is never served for a male turn, and the female and
// male turns of one sentence are different files.
func TestDialogueTurnNeverReusesAnExampleRecordingInAnotherVoice(t *testing.T) {
	r := Resolver{Dir: t.TempDir(), BaseURL: "/api/media/tts-audio"}
	const text = "こちらこそ、よろしくお願いします。"
	example := LessonSentenceFilename(text)
	if err := os.WriteFile(filepath.Join(r.Dir, example), lessonTestMP3(), 0o600); err != nil {
		t.Fatal(err)
	}
	raw := json.RawMessage(`{"examples":[{"japanese":"こちらこそ、よろしくお願いします。"}],
		"dialogue":[{"speakerJa":"先輩","voice":"male","japanese":"こちらこそ、よろしくお願いします。"}]}`)
	resolve := func() map[string][]map[string]any {
		t.Helper()
		data, err := RewriteLessonAudio(raw, r)
		if err != nil {
			t.Fatal(err)
		}
		var got map[string][]map[string]any
		if err := json.Unmarshal(data, &got); err != nil {
			t.Fatal(err)
		}
		return got
	}
	got := resolve()
	if want := r.BaseURL + "/" + example; got["examples"][0]["audioUrl"] != want {
		t.Errorf("example audioUrl = %v, want %v", got["examples"][0]["audioUrl"], want)
	}
	if v, ok := got["dialogue"][0]["audioUrl"]; !ok || v != nil {
		t.Errorf("male turn audioUrl = %v (present %v), want null: it must not borrow the female example clip", v, ok)
	}

	male := dialogueTurnFile("male", text)
	if male == example || male == dialogueTurnFile("female", text) {
		t.Fatalf("dialogue identity is not voice-bound: male %s, female %s, example %s", male, dialogueTurnFile("female", text), example)
	}
	if err := os.WriteFile(filepath.Join(r.Dir, male), lessonTestMP3(), 0o600); err != nil {
		t.Fatal(err)
	}
	got = resolve()
	if want := r.BaseURL + "/" + male; got["dialogue"][0]["audioUrl"] != want {
		t.Errorf("male turn audioUrl = %v, want its own clip %v", got["dialogue"][0]["audioUrl"], want)
	}
	if want := r.BaseURL + "/" + example; got["examples"][0]["audioUrl"] != want {
		t.Errorf("example audioUrl = %v, want it unchanged %v", got["examples"][0]["audioUrl"], want)
	}

	clips, err := LessonClips(raw)
	if err != nil {
		t.Fatal(err)
	}
	names := map[string]string{}
	for _, clip := range clips {
		names[clip.Field] = clip.Filename
	}
	if names["examples"] != example || names["dialogue"] != male {
		t.Errorf("LessonClips names = %v, want examples %s and dialogue %s", names, example, male)
	}
}

// A dialogue turn without a female/male voice keeps the example identity, so
// it is planned and resolved like an example sentence.
func TestDialogueTurnWithoutCharacterVoiceUsesTheExampleIdentity(t *testing.T) {
	clips, err := LessonClips(json.RawMessage(`{"dialogue":[{"voice":"robot","japanese":"はい。"},{"japanese":"いいえ。"}]}`))
	if err != nil {
		t.Fatal(err)
	}
	if len(clips) != 2 || clips[0].Filename != LessonSentenceFilename("はい。") || clips[1].Filename != LessonSentenceFilename("いいえ。") {
		t.Errorf("clips = %+v, want lesson-sentence names", clips)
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
