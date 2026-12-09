package ttsaudio

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func strPtr(s string) *string { return &s }

func TestSpokenReadingNormalizesDictionaryNotation(t *testing.T) {
	cases := map[string]string{
		"い.きる": "いきる",
		"なま-":  "なま",
		"-う":   "う",
		"なま~":  "なま",
		"セイ":   "セイ",
		" こめ ": "こめ",
		"生":    "",
		"abc":  "",
		"":     "",
		"い きる": "",
		"ショウ・": "ショウ",
	}
	for in, want := range cases {
		if got := SpokenReading(in); got != want {
			t.Errorf("SpokenReading(%q)=%q want %q", in, got, want)
		}
	}
}

func TestReadingTokensSplitsDisplayedReadings(t *testing.T) {
	got := ReadingTokens("い.きる い.かす、なま-")
	want := []string{"い.きる", "い.かす", "なま-"}
	if strings.Join(got, "|") != strings.Join(want, "|") {
		t.Fatalf("ReadingTokens=%v want %v", got, want)
	}
}

func TestSpokenWordPrefersKanaReadingThenKanaHeadword(t *testing.T) {
	if got := SpokenWord("食べる", strPtr("たべる")); got != "たべる" {
		t.Fatalf("got %q", got)
	}
	if got := SpokenWord("食べる", strPtr("たべる、くう")); got != "たべる" {
		t.Fatalf("first token: got %q", got)
	}
	if got := SpokenWord("ありがとう", nil); got != "ありがとう" {
		t.Fatalf("kana headword: got %q", got)
	}
	if got := SpokenWord("食べる", nil); got != "" {
		t.Fatalf("kanji headword without reading must not be synthesized, got %q", got)
	}
	if got := SpokenWord("食べる", strPtr("食べる")); got != "" {
		t.Fatalf("kanji reading must not be synthesized, got %q", got)
	}
}

func TestSpokenSentenceRequiresPureKanaReading(t *testing.T) {
	if got := SpokenSentence(strPtr("たべるものには  きをつけてください。")); got != "たべるものには きをつけてください。" {
		t.Fatalf("got %q", got)
	}
	if got := SpokenSentence(strPtr("食べるな。")); got != "" {
		t.Fatalf("kanji sentence must not be synthesized, got %q", got)
	}
	if got := SpokenSentence(nil); got != "" {
		t.Fatalf("nil reading: got %q", got)
	}
	if got := SpokenSentence(strPtr("。。。")); got != "" {
		t.Fatalf("punctuation only: got %q", got)
	}
}

func TestKeyIsStableVersionedAndKanaOnly(t *testing.T) {
	a := Key("たべる")
	if len(a) != 64 || a != Key("たべる") {
		t.Fatalf("unstable key %q", a)
	}
	if a == Key("たべた") {
		t.Fatal("different text must give a different key")
	}
	// Pinned: changing the scheme silently would orphan every hosted clip.
	if a != "d78d23a65dae913e5b145ef9ea3d6c75a3fa161df60541a7c4ae98d6828ea5a6" || !IsValidFilename(a+".mp3") {
		t.Fatalf("key scheme changed: %q", a)
	}
	if Key("食べる") != "" || Key("") != "" {
		t.Fatal("non-kana text must have no key")
	}
	if Filename("たべる") != a+".mp3" {
		t.Fatal("filename must be key + .mp3")
	}
}

func TestIsValidFilenameRejectsUnsafeNames(t *testing.T) {
	good := strings.Repeat("a", 64) + ".mp3"
	if !IsValidFilename(good) {
		t.Fatal("valid name rejected")
	}
	for _, bad := range []string{
		strings.Repeat("A", 64) + ".mp3",
		strings.Repeat("a", 63) + ".mp3",
		strings.Repeat("a", 64) + ".wav",
		"../" + strings.Repeat("a", 61) + ".mp3",
		strings.Repeat("a", 60) + "/aaa.mp3",
		"",
	} {
		if IsValidFilename(bad) {
			t.Errorf("unsafe name accepted: %q", bad)
		}
	}
}

func TestLooksLikeMP3(t *testing.T) {
	frame := make([]byte, 417)
	copy(frame, []byte{0xFF, 0xFB, 0x90, 0x64})
	tag := []byte("ID3\x04\x00\x00\x00\x00\x00\x02xx")
	if !LooksLikeMP3(append(tag, frame...)) {
		t.Fatal("MPEG-1 Layer III frame after ID3v2.4 was rejected")
	}
	mpeg2 := make([]byte, 156)
	copy(mpeg2, []byte{0xFF, 0xF3, 0x64, 0xC4})
	if !LooksLikeMP3(mpeg2) {
		t.Fatal("MPEG-2 layer III frame rejected")
	}
	for _, bad := range [][]byte{nil, []byte("RIFF"), []byte("<svg"), {0xFF, 0x00, 0, 0}, {'I', 'D', '3', 9}, tag, frame[:256]} {
		if LooksLikeMP3(bad) {
			t.Errorf("accepted %d bytes without a complete Layer III frame", len(bad))
		}
	}
}

func TestResolverAdvertisesOnlyHostedClips(t *testing.T) {
	dir := t.TempDir()
	r := Resolver{Dir: dir, BaseURL: "https://kiokoto.com/api/media/tts-audio"}
	if r.URL("たべる") != nil {
		t.Fatal("missing clip must resolve to nil")
	}
	clip := make([]byte, 417)
	copy(clip, []byte{0xFF, 0xFB, 0x90, 0x64})
	if err := os.WriteFile(filepath.Join(dir, Filename("たべる")), clip, 0o644); err != nil {
		t.Fatal(err)
	}
	got := r.URL("たべる")
	if got == nil || *got != "https://kiokoto.com/api/media/tts-audio/"+Filename("たべる") {
		t.Fatalf("hosted clip URL=%v", got)
	}
	if r.URL("食べる") != nil {
		t.Fatal("non-kana text must never resolve")
	}
	if err := os.WriteFile(filepath.Join(dir, Filename("たべた")), clip[:MinBytes], 0o644); err != nil {
		t.Fatal(err)
	}
	if r.URL("たべた") != nil {
		t.Fatal("truncated clip must not be advertised")
	}
	if (Resolver{BaseURL: "x"}).URL("たべる") != nil || (Resolver{Dir: dir}).URL("たべる") != nil {
		t.Fatal("unconfigured resolver must resolve nil")
	}
}

func TestWordURLUsesEntireCanonicalReadingForKokoroClips(t *testing.T) {
	dir := t.TempDir()
	const prefix = "https://kiokoto.com/api/media/tts-audio"
	resolver := Resolver{Dir: dir, BaseURL: prefix}
	const word = "毎月"
	frame := make([]byte, 417)
	copy(frame, []byte{0xFF, 0xFB, 0x90, 0x64})
	for _, reading := range []string{"まいげつ", "まいげつ; まいつき"} {
		name := KokoroFilename("word", word, reading)
		if err := os.WriteFile(filepath.Join(dir, name), frame, 0o644); err != nil {
			t.Fatal(err)
		}
		if got, want := resolver.WordURL(word, &reading), prefix+"/"+name; got == nil || *got != want {
			t.Errorf("WordURL(%q, %q) = %v, want %q", word, reading, got, want)
		}
	}
	missing := "まいげつ; まいごと"
	if got := resolver.WordURL(word, &missing); got != nil {
		t.Errorf("WordURL(%q, %q) = %q, want nil", word, missing, *got)
	}
}
