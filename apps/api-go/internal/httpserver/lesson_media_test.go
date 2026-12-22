package httpserver

import (
	"encoding/json"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/ttsaudio"
	"os"
	"path/filepath"
	"testing"
)

func TestLessonMedia(t *testing.T) {
	for input, want := range map[string]string{
		"新入社員：おはようございます。":           "おはようございます。",
		"10:24 新入社員：金曜日までに出します。":    "金曜日までに出します。",
		"A：はい\n\n B: どうぞ！\nA：ありがとう": "はい。どうぞ！ありがとう",
		"お疲れ様です。":                   "お疲れ様です。",
	} {
		if got := cleanLessonAudioText(input); got != want {
			t.Errorf("%q: %q", input, got)
		}
	}
	r := ttsaudio.Resolver{Dir: t.TempDir(), BaseURL: "/api/media/tts-audio"}
	name := ttsaudio.KokoroFilename("lesson-sentence", "はい。")
	if err := os.WriteFile(filepath.Join(r.Dir, name), testMP3(), 0600); err != nil {
		t.Fatal(err)
	}
	data, err := lessonAudio(json.RawMessage(`{"examples":[{"japanese":"はい。"}],"activities":[{"audioScript":"10:24 A：はい。","id":"keep"},{"audioScript":""},{"audioScript":"いいえ"}]}`), r)
	if err != nil {
		t.Fatal(err)
	}
	var got map[string][]map[string]any
	if err := json.Unmarshal(data, &got); err != nil {
		t.Fatal(err)
	}
	want := r.BaseURL + "/" + name
	a := got["activities"]
	if got["examples"][0]["audioUrl"] != want || a[0]["audioUrl"] != want || a[0]["id"] != "keep" || a[1]["audioUrl"] != nil || a[2]["audioUrl"] != nil {
		t.Fatal(string(data))
	}
}
func TestWordAlt(t *testing.T) {
	url, reading, meaning := "/image", "あう", "gặp"
	if alt := wordAlt(&url, "会う", &reading, &meaning); alt == nil || *alt != "Ảnh minh họa cho từ 会う (あう) — gặp" || wordAlt(nil, "会う", nil, nil) != nil {
		t.Fatal(alt)
	}
}
