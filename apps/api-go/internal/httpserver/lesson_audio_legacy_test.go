package httpserver

import (
	"encoding/json"
	"os"
	"path/filepath"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/ttsaudio"
)

// Review J5 R1 P1-2: a missing local clip must not erase a valid generated URL.
func TestLessonAudioKeepsValidGeneratedURLWhenClipIsMissing(t *testing.T) {
	r := ttsaudio.Resolver{Dir: t.TempDir(), BaseURL: "/api/media/tts-audio"}
	clip := ttsaudio.KokoroFilename("lesson-sentence", "はい。")
	if err := os.WriteFile(filepath.Join(r.Dir, clip), testMP3(), 0600); err != nil {
		t.Fatal(err)
	}
	const legacy = "https://cdn.example/legacy.mp3"
	data, err := lessonAudio(json.RawMessage(`{
		"activities":[
			{"id":"keep","audioScript":"いいえ。","audioAssetStatus":"generated","audioProvider":"provider","audioUrl":"`+legacy+`"},
			{"id":"empty","audioScript":"  ","audioAssetStatus":"generated","audioProvider":"provider","audioUrl":"`+legacy+`"},
			{"id":"ready","audioScript":"どうぞ。","audioAssetStatus":"tts_ready","audioProvider":"browser_tts","audioUrl":null},
			{"id":"fresh","audioScript":"A：はい。","audioAssetStatus":"generated","audioProvider":"provider","audioUrl":"`+legacy+`"},
			{"id":"insecure","audioScript":"いいえ。","audioAssetStatus":"generated","audioProvider":"provider","audioUrl":"http://cdn.example/a.mp3"},
			{"id":"not-generated","audioScript":"いいえ。","audioAssetStatus":"tts_ready","audioUrl":"`+legacy+`"}
		],
		"examples":[
			{"japanese":"いいえ。","audioUrl":"`+legacy+`"},
			{"japanese":"はい。"},
			{"japanese":"どうぞ。"}
		]}`), r)
	if err != nil {
		t.Fatal(err)
	}
	var got map[string][]map[string]any
	if err := json.Unmarshal(data, &got); err != nil {
		t.Fatal(err)
	}
	fresh := r.BaseURL + "/" + clip
	want := map[string]any{"keep": legacy, "empty": nil, "ready": nil, "fresh": fresh, "insecure": nil, "not-generated": nil}
	for _, row := range got["activities"] {
		id := row["id"].(string)
		if row["audioUrl"] != want[id] {
			t.Errorf("activity %s audioUrl = %v, want %v", id, row["audioUrl"], want[id])
		}
		if row["audioAssetStatus"] == nil {
			t.Errorf("activity %s lost its audioAssetStatus", id)
		}
	}
	for i, wantURL := range []any{legacy, fresh, nil} {
		if got["examples"][i]["audioUrl"] != wantURL {
			t.Errorf("example %d audioUrl = %v, want %v", i, got["examples"][i]["audioUrl"], wantURL)
		}
	}
}

// Review J5 R1 P1-3: Hán Việt is a reading, not a meaning; cards and alt use the real gloss only.
func TestKanjiCardGlossSeparatesMeaningFromHanViet(t *testing.T) {
	str := func(s string) *string { return &s }
	for _, tc := range []struct {
		name            string
		hanViet, gloss  *string
		display, source any
		alt             string
	}{
		{"gloss present", str("TRIỀU"), str(" buổi sáng "), "buổi sáng", "gloss", "Ảnh minh họa kanji 朝 — buổi sáng"},
		{"gloss null", str("TRIỀU"), nil, "TRIỀU", "han_viet", "Ảnh minh họa kanji 朝"},
		{"gloss whitespace", str("TRIỀU"), str(" \t　"), "TRIỀU", "han_viet", "Ảnh minh họa kanji 朝"},
		{"nothing", nil, str(" "), nil, nil, "Ảnh minh họa kanji 朝"},
	} {
		t.Run(tc.name, func(t *testing.T) {
			card := levelKanjiCard{Character: "朝", MeaningVi: tc.hanViet}
			url := "/k.webp"
			card.IllustrationURL = &url
			setKanjiCardGloss(&card, tc.gloss)
			raw, err := json.Marshal(card)
			if err != nil {
				t.Fatal(err)
			}
			var got map[string]any
			if err := json.Unmarshal(raw, &got); err != nil {
				t.Fatal(err)
			}
			if got["glossVi"] != tc.display || got["glossSource"] != tc.source || got["illustrationAlt"] != tc.alt {
				t.Errorf("card = %s, want glossVi=%v glossSource=%v alt=%q", raw, tc.display, tc.source, tc.alt)
			}
		})
	}
	if got := realKanjiGloss(func() *string { s := "　 "; return &s }()); got != nil {
		t.Errorf("whitespace gloss = %q, want nil", *got)
	}
}
