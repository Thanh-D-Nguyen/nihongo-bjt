// Package ttsaudio maps Japanese text to self-hosted, pre-generated TTS clips.
//
// Clips are content-addressed: the file name is the SHA-256 of the exact kana
// text that was synthesized (plus a scheme version). The API therefore never
// stores a URL in the database — it derives the spoken text from canonical
// content, hashes it and advertises a URL only when that file is hosted. A
// changed reading produces a different key, so stale audio is never served for
// edited content, and ingesting is a plain idempotent file copy.
//
// Only kana is synthesized ("kana-forced"): readings and sentence readings in
// hiragana/katakana. Text that still contains kanji or Latin letters gets no
// key, because a TTS engine may misread kanji; clients then fall back to their
// on-device voice.
package ttsaudio

import (
	"bytes"
	"crypto/sha256"
	"encoding/hex"
	"io"
	"os"
	"path/filepath"
	"strings"
	"unicode"
	"unicode/utf8"

	"golang.org/x/text/unicode/norm"
)

const (
	// RoutePrefix is the public API route serving hosted clips.
	RoutePrefix = "/api/media/tts-audio"

	// DirName is the default directory name under MEDIA_BASE_PATH.
	DirName = "tts-audio"

	CreditsFilename = "credits.json"
	MaxCreditsBytes = 8 << 20

	// KeyScheme versions the hashing input. Bump it (and regenerate) if the
	// normalization or the voice family changes in a way clients must notice.
	KeyScheme = "v1|ja-JP|kana|"

	// MaxServeBytes caps a single clip. A word or sentence at 32–64 kbps is
	// 5–60 KB; anything near 1 MiB is not one of ours.
	MaxServeBytes = 1 << 20

	// MinBytes rejects truncated/empty files.
	MinBytes = 256

	// MaxTextRunes bounds the text accepted for synthesis.
	MaxTextRunes = 200
)

// Key returns the lowercase hex SHA-256 identifying the clip of text, or ""
// when text is not speakable kana.
func Key(text string) string {
	if !IsSpeakableKana(text) {
		return ""
	}
	sum := sha256.Sum256([]byte(KeyScheme + text))
	return hex.EncodeToString(sum[:])
}

// Filename returns "<key>.mp3" for text, or "".
func Filename(text string) string {
	key := Key(text)
	if key == "" {
		return ""
	}
	return key + ".mp3"
}

// IsValidFilename reports whether name is exactly 64 lowercase hex digits
// followed by ".mp3" — no separators, no traversal, no other extensions.
func IsValidFilename(name string) bool {
	if len(name) != 64+len(".mp3") || !strings.HasSuffix(name, ".mp3") {
		return false
	}
	for i := 0; i < 64; i++ {
		c := name[i]
		if !((c >= '0' && c <= '9') || (c >= 'a' && c <= 'f')) {
			return false
		}
	}
	return true
}

// IsSpeakableKana reports whether text is non-empty, NFC, bounded and made only
// of hiragana, katakana, the prolonged sound mark and Japanese punctuation or
// spaces, with at least one kana.
func IsSpeakableKana(text string) bool {
	if text == "" || !utf8.ValidString(text) || !norm.NFC.IsNormalString(text) {
		return false
	}
	if strings.TrimSpace(text) != text || utf8.RuneCountInString(text) > MaxTextRunes {
		return false
	}
	hasKana := false
	for _, r := range text {
		switch {
		case isKana(r):
			hasKana = true
		case isSentencePunctuation(r), r == ' ', r == '　':
		default:
			return false
		}
	}
	return hasKana
}

func isKana(r rune) bool {
	return unicode.In(r, unicode.Hiragana, unicode.Katakana) || r == 'ー' || r == 'ゝ' || r == 'ゞ' || r == 'ヽ' || r == 'ヾ'
}

func isSentencePunctuation(r rune) bool {
	return strings.ContainsRune("、。！？「」『』…・〜～（）!?,.", r)
}

// SpokenReading turns one dictionary reading token into the kana to speak:
// okurigana dots, affix dashes and tildes are dropped ("い.きる" → "いきる",
// "なま-" → "なま", "-う" → "う", "なま~" → "なま"). It returns "" when the
// result is not speakable kana.
func SpokenReading(token string) string {
	text := norm.NFC.String(strings.TrimSpace(token))
	text = strings.Map(func(r rune) rune {
		switch r {
		case '.', '-', '‐', '－', '~', '～', '〜', '・':
			return -1
		}
		return r
	}, text)
	text = strings.TrimSpace(text)
	if strings.ContainsAny(text, " 　、。！？") || !IsSpeakableKana(text) {
		return ""
	}
	return text
}

// ReadingTokens splits a kanji's onyomi/kunyomi field ("い.きる い.かす") into
// its raw tokens, as clients display them.
func ReadingTokens(field string) []string {
	return strings.FieldsFunc(field, func(r rune) bool {
		return unicode.IsSpace(r) || r == '、' || r == ',' || r == ';' || r == '；' || r == '，'
	})
}

// SpokenWord picks the kana for a vocabulary item: the first reading token when
// the reading is kana, otherwise the headword when it is itself kana.
func SpokenWord(headword string, reading *string) string {
	if reading != nil {
		if tokens := ReadingTokens(*reading); len(tokens) > 0 {
			if spoken := SpokenReading(tokens[0]); spoken != "" {
				return spoken
			}
		}
	}
	return SpokenReading(headword)
}

// SpokenSentence returns the normalized kana reading of an example sentence,
// or "" when the sentence has no pure-kana reading.
func SpokenSentence(reading *string) string {
	if reading == nil {
		return ""
	}
	text := norm.NFC.String(strings.Join(strings.Fields(*reading), " "))
	if !IsSpeakableKana(text) {
		return ""
	}
	return text
}

// LooksLikeMP3 requires a complete Layer III frame after any leading ID3v2 tag.
func LooksLikeMP3(data []byte) bool {
	return hasMP3Frame(bytes.NewReader(data), int64(len(data)))
}

func hasMP3Frame(file io.ReaderAt, size int64) bool {
	var header [10]byte
	if _, err := file.ReadAt(header[:], 0); err != nil {
		return false
	}
	var offset int64
	if string(header[:3]) == "ID3" {
		if header[3] < 2 || header[3] > 4 {
			return false
		}
		for _, digit := range header[6:] {
			if digit > 0x7f {
				return false
			}
			offset = offset<<7 | int64(digit)
		}
		offset += int64(len(header))
		if header[3] == 4 && header[5]&0x10 != 0 {
			offset += 10 // optional ID3v2.4 footer
		}
		if _, err := file.ReadAt(header[:4], offset); err != nil {
			return false
		}
	}
	return validLayerIIIFrame(header[:4], size-offset)
}

func validLayerIIIFrame(header []byte, remaining int64) bool {
	version := header[1] >> 3 & 3
	bitrate := header[2] >> 4
	frequency := header[2] >> 2 & 3
	if header[0] != 0xff || header[1]&0xe6 != 0xe2 || version == 1 || bitrate == 0 || bitrate == 15 || frequency == 3 {
		return false
	}
	// Layer III frame length uses bitrate, version-specific sample rate and padding.
	sampleRate := [3]int64{44100, 48000, 32000}[frequency]
	var frameLength int64
	if version == 3 {
		kbps := [15]int64{0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320}[bitrate]
		frameLength = 144000 * kbps / sampleRate
	} else {
		kbps := [15]int64{0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160}[bitrate]
		if version == 0 {
			sampleRate /= 4
		} else {
			sampleRate /= 2
		}
		frameLength = 72000 * kbps / sampleRate
	}
	return frameLength+int64(header[2]>>1&1) <= remaining
}

// Resolver advertises URLs only for clips present in Dir.
type Resolver struct {
	// Dir is the directory holding "<key>.mp3" files.
	Dir string
	// BaseURL is the public prefix (no trailing slash) the file name is appended to.
	BaseURL string
}

// URL returns the public URL of text's clip, or nil when text is not
// speakable or the clip is not hosted.
func (r Resolver) URL(text string) *string {
	return r.fileURL(Filename(text))
}

// KokoroFilename binds a full clip to the exact dictionary content it represents.
func KokoroFilename(kind string, fields ...string) string {
	normalized := make([]string, len(fields))
	for i, field := range fields {
		normalized[i] = norm.NFC.String(strings.TrimSpace(field))
		if normalized[i] == "" || strings.ContainsRune(normalized[i], 0) {
			return ""
		}
	}
	sum := sha256.Sum256([]byte("kokoro-jf_alpha-v1\x00" + kind + "\x00" + strings.Join(normalized, "\x00")))
	return hex.EncodeToString(sum[:]) + ".mp3"
}

func (r Resolver) KokoroURL(kind string, fields ...string) *string {
	return r.fileURL(KokoroFilename(kind, fields...))
}

// KokoroWordFilename binds a factory clip to its entire dictionary reading.
// The individual fallback engine can still read a single spoken token.
func KokoroWordFilename(headword string, reading *string) string {
	canonical := SpokenWord(headword, reading)
	if canonical == "" {
		return ""
	}
	if reading != nil && strings.TrimSpace(*reading) != "" {
		canonical = *reading
	}
	return KokoroFilename("word", headword, canonical)
}

func (r Resolver) WordURL(headword string, reading *string) *string {
	if url := r.fileURL(KokoroWordFilename(headword, reading)); url != nil {
		return url
	}
	return r.URL(SpokenWord(headword, reading))
}

func (r Resolver) SentenceURL(text string, reading *string) *string {
	if url := r.KokoroURL("sentence", text); url != nil {
		return url
	}
	return r.URL(SpokenSentence(reading))
}

func (r Resolver) fileURL(name string) *string {
	if r.Dir == "" || r.BaseURL == "" {
		return nil
	}
	if name == "" {
		return nil
	}
	path := filepath.Join(r.Dir, name)
	info, err := os.Lstat(path)
	if err != nil || !info.Mode().IsRegular() || info.Size() < MinBytes || info.Size() > MaxServeBytes {
		return nil
	}
	file, err := os.Open(path)
	if err != nil {
		return nil
	}
	defer file.Close()
	if !hasMP3Frame(file, info.Size()) {
		return nil
	}
	url := r.BaseURL + "/" + name
	return &url
}
