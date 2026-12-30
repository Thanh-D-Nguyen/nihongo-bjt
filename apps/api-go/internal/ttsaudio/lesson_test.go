package ttsaudio

import (
	"encoding/json"
	"os"
	"path/filepath"
	"testing"
)

func lessonTestMP3() []byte {
	frame := make([]byte, 417)
	frame[0], frame[1], frame[2], frame[3] = 0xFF, 0xFB, 0x90, 0x64
	data := make([]byte, 0, len(frame)*3)
	for i := 0; i < 3; i++ {
		data = append(data, frame...)
	}
	return data
}

// The cleaning spec (v2) and the file name scheme are locked: hosted clips are
// found only while both stay byte-identical. v2 changed only scripts with stage
// directions, a 件名 line or a clock time that is not a chat stamp; every v1
// clip whose cleaned text is unchanged keeps its name (golden names below were
// computed independently with Python sha256).
func TestLessonCleaningSpecAndFilenamesAreLocked(t *testing.T) {
	for input, want := range map[string]string{
		"新入社員：おはようございます。":           "おはようございます。",
		"10:24 新入社員：金曜日までに出します。":    "金曜日までに出します。",
		"A：はい\n\n B: どうぞ！\nA：ありがとう": "はい。どうぞ！ありがとう",
		"お疲れ様です。":                   "お疲れ様です。",
		"  \n ":                     "",
	} {
		if got := CleanLessonText(input); got != want {
			t.Errorf("CleanLessonText(%q) = %q, want %q", input, got, want)
		}
	}
	for source, want := range map[string]string{
		"A：はい。": "51d5903f21f9db8ed53cbb337867ec7ebe539dc0e0609cfa6ee0ed6173419657.mp3",
		"A：はい\n\n B: どうぞ！\nA：ありがとう": "8d74846db895cdb2f0b702379da7c9eb84e611055387acaa9c65612f66f5e319.mp3",
		"10:24 新入社員：金曜日までに出します。":    "b82b10b121a8cc294545f151faae40a6920d669a337cf440e72c96dccb87c98b.mp3",
		"": "",
		// v2 names (D1): directions stripped, 件名 and a leading clock time kept.
		"（電話）\n担当者：もしもし、営業部の田中です。": "e5197004c209d3f34abe7bfc5b2d841bc419e22e6c2927d417867f83113b3ff0.mp3",
		"【業務メモ】\n件名：会議の日程について":     "64611a3a81420bed8e5748b75a68a7c2be99437be6c1c20b7c6d1652772f478a.mp3",
		"10:30から会議です。":             "b6ac6df035f492aab1f9351fac301ffb34391153398569a3f8b55b6fdc53bf84.mp3",
	} {
		if got := LessonSentenceFilename(source); got != want {
			t.Errorf("LessonSentenceFilename(%q) = %q, want %q", source, got, want)
		}
	}
}

// Cleaning v2 (coordinator decision D1): speak what the browser voice speaks
// for stage directions, and only drop labels that name a speaker.
func TestLessonCleaningV2StripsDirectionsAndKeepsSubjectAndClockTime(t *testing.T) {
	for _, tc := range []struct{ name, input, want string }{
		{"telephone direction line", "（電話）\n担当者：もしもし、営業部の田中です。", "もしもし、営業部の田中です。"},
		{"memo header line", "【業務メモ】\n件名：会議の日程について\n対応：明日までに連絡します。", "件名：会議の日程について。明日までに連絡します。"},
		{"inline notice header", "【社内通知】会議室の変更\n来週から三階を使います。", "会議室の変更。来週から三階を使います。"},
		{"direction inside a reply label", "返信（先輩）：わかりました。", "わかりました。"},
		{"direction spanning lines", "（効果音：\n電話の音）\nA：はい。", "はい。"},
		{"subject label is content", "件名：見積もりについて", "件名：見積もりについて"},
		{"half-width subject colon", "件名:見積もりについて", "件名:見積もりについて"},
		{"clock time is content", "10:30から会議です。", "10:30から会議です。"},
		{"clock time then space is content", "9:00 開始です。", "9:00 開始です。"},
		{"chat stamp before a speaker", "15:12 新入社員：午後三時までに終わります。", "午後三時までに終わります。"},
		{"clock time with full-width colon", "10：30から会議です。", "10：30から会議です。"},
		{"chat stamp without space", "9:24新入社員：まだです。", "まだです。"},
		{"only directions", "（電話）\n【業務メモ】", ""},
	} {
		if got := CleanLessonText(tc.input); got != tc.want {
			t.Errorf("%s: CleanLessonText(%q) = %q, want %q", tc.name, tc.input, got, tc.want)
		}
	}
}

// LessonClips (the producer's plan) and RewriteLessonAudio (the API) must
// agree: every planned file, once hosted, is exactly what the API serves.
func TestLessonClipsMatchWhatTheAPIResolves(t *testing.T) {
	raw := json.RawMessage(`{"examples":[{"japanese":"はい。"},{"japanese":"  "},"bad",{"japanese":"A：いいえ"}],
		"activities":[{"audioScript":"10:24 A：どうぞ。\nB：ありがとう"},{"audioScript":null},{"id":"x"}]}`)
	clips, err := LessonClips(raw)
	if err != nil {
		t.Fatal(err)
	}
	want := []LessonClip{
		{Field: "examples", Index: 0, Source: "はい。", Text: "はい。", Filename: LessonSentenceFilename("はい。")},
		{Field: "examples", Index: 3, Source: "A：いいえ", Text: "いいえ", Filename: LessonSentenceFilename("いいえ")},
		{Field: "activities", Index: 0, Source: "10:24 A：どうぞ。\nB：ありがとう", Text: "どうぞ。ありがとう", Filename: LessonSentenceFilename("どうぞ。ありがとう")},
	}
	if len(clips) != len(want) {
		t.Fatalf("clips = %+v, want %+v", clips, want)
	}
	r := Resolver{Dir: t.TempDir(), BaseURL: "/api/media/tts-audio"}
	for i := range want {
		if clips[i] != want[i] {
			t.Errorf("clip %d = %+v, want %+v", i, clips[i], want[i])
		}
		if err := os.WriteFile(filepath.Join(r.Dir, clips[i].Filename), lessonTestMP3(), 0o600); err != nil {
			t.Fatal(err)
		}
	}
	data, err := RewriteLessonAudio(raw, r)
	if err != nil {
		t.Fatal(err)
	}
	var got struct {
		Examples   []any            `json:"examples"`
		Activities []map[string]any `json:"activities"`
	}
	if err := json.Unmarshal(data, &got); err != nil {
		t.Fatal(err)
	}
	url := func(name string) string { return r.BaseURL + "/" + name }
	if row := got.Examples[0].(map[string]any); row["audioUrl"] != url(want[0].Filename) {
		t.Errorf("example 0 audioUrl = %v", row["audioUrl"])
	}
	if row := got.Examples[3].(map[string]any); row["audioUrl"] != url(want[1].Filename) {
		t.Errorf("example 3 audioUrl = %v", row["audioUrl"])
	}
	if got.Activities[0]["audioUrl"] != url(want[2].Filename) || got.Activities[1]["audioUrl"] != nil {
		t.Errorf("activities = %v", got.Activities)
	}
	if empty, err := LessonClips(nil); err != nil || empty != nil {
		t.Errorf("LessonClips(nil) = %v, %v", empty, err)
	}
}

// Moved from httpserver.TestLessonMedia (unchanged assertions).
func TestLessonMedia(t *testing.T) {
	r := Resolver{Dir: t.TempDir(), BaseURL: "/api/media/tts-audio"}
	name := KokoroFilename("lesson-sentence", "はい。")
	if err := os.WriteFile(filepath.Join(r.Dir, name), lessonTestMP3(), 0600); err != nil {
		t.Fatal(err)
	}
	data, err := RewriteLessonAudio(json.RawMessage(`{"examples":[{"japanese":"はい。"}],"activities":[{"audioScript":"10:24 A：はい。","id":"keep"},{"audioScript":""},{"audioScript":"いいえ"}]}`), r)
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

// Review J5 R1 P1-2: a missing local clip must not erase a valid generated URL.
// Moved from httpserver (unchanged assertions).
func TestLessonAudioKeepsValidGeneratedURLWhenClipIsMissing(t *testing.T) {
	r := Resolver{Dir: t.TempDir(), BaseURL: "/api/media/tts-audio"}
	clip := KokoroFilename("lesson-sentence", "はい。")
	if err := os.WriteFile(filepath.Join(r.Dir, clip), lessonTestMP3(), 0600); err != nil {
		t.Fatal(err)
	}
	const legacy = "https://cdn.example/legacy.mp3"
	data, err := RewriteLessonAudio(json.RawMessage(`{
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

// Review J5 R2 P2.3: without a local clip, an activity keeps its stored URL
// only with generated status, provider provenance and an HTTPS URL that has a
// host; examples keep any HTTPS URL with a host. Moved from httpserver.
func TestLessonAudioFallbackRequiresProvenanceAndHost(t *testing.T) {
	r := Resolver{Dir: t.TempDir(), BaseURL: "/api/media/tts-audio"}
	const legacy = "https://cdn.example/legacy.mp3"
	data, err := RewriteLessonAudio(json.RawMessage(`{
		"dialogue":[
			{"voice":"male","japanese":"はい。","audioUrl":"`+legacy+`"}
		],
		"activities":[
			{"id":"valid","audioScript":"はい。","audioAssetStatus":"generated","audioProvider":"provider","audioUrl":"`+legacy+`"},
			{"id":"no-status","audioScript":"はい。","audioProvider":"provider","audioUrl":"`+legacy+`"},
			{"id":"null-status","audioScript":"はい。","audioAssetStatus":null,"audioProvider":"provider","audioUrl":"`+legacy+`"},
			{"id":"no-provider","audioScript":"はい。","audioAssetStatus":"generated","audioUrl":"`+legacy+`"},
			{"id":"blank-provider","audioScript":"はい。","audioAssetStatus":"generated","audioProvider":"  ","audioUrl":"`+legacy+`"},
			{"id":"no-host","audioScript":"はい。","audioAssetStatus":"generated","audioProvider":"provider","audioUrl":"https://"},
			{"id":"path-only","audioScript":"はい。","audioAssetStatus":"generated","audioProvider":"provider","audioUrl":"https:///a.mp3"},
			{"id":"unparsable","audioScript":"はい。","audioAssetStatus":"generated","audioProvider":"provider","audioUrl":"https://cdn.example/%zz"}
		],
		"examples":[
			{"japanese":"はい。","audioUrl":"`+legacy+`"},
			{"japanese":"はい。","audioUrl":"https://"},
			{"japanese":"はい。","audioUrl":"https:///a.mp3"},
			{"japanese":"はい。","audioUrl":"http://cdn.example/a.mp3"}
		]}`), r)
	if err != nil {
		t.Fatal(err)
	}
	var got map[string][]map[string]any
	if err := json.Unmarshal(data, &got); err != nil {
		t.Fatal(err)
	}
	if v, ok := got["dialogue"][0]["audioUrl"]; !ok || v != nil {
		t.Errorf("RewriteLessonAudio(missing male clip, stored %q) audioUrl = %v (present %v), want null", legacy, v, ok)
	}
	for _, row := range got["activities"] {
		id := row["id"].(string)
		var want any
		if id == "valid" {
			want = legacy
		}
		if row["audioUrl"] != want {
			t.Errorf("activity %s audioUrl = %v, want %v", id, row["audioUrl"], want)
		}
	}
	for i, want := range []any{legacy, nil, nil, nil} {
		if got["examples"][i]["audioUrl"] != want {
			t.Errorf("example %d audioUrl = %v, want %v", i, got["examples"][i]["audioUrl"], want)
		}
	}
}
