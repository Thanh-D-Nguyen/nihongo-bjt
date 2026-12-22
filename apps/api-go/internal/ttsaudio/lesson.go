package ttsaudio

import (
	"bytes"
	"encoding/json"
	"net/url"
	"regexp"
	"strings"
)

// LessonSentenceKind is the KokoroFilename kind of a cleaned lesson example
// or activity script clip.
const LessonSentenceKind = "lesson-sentence"

// LessonDialogueKind is the KokoroFilename kind of a pilot dialogue turn
// (WEB-648). Its identity is (voice, cleaned text), so a turn never reuses an
// example or activity clip of the same sentence recorded in another voice,
// and a female and a male turn with the same words are different files.
const LessonDialogueKind = "lesson-dialogue"

// dialogueVoices are the character voices a dialogue turn can name. A turn
// with any other voice is treated as an example sentence (lesson-sentence
// identity, example voice).
var dialogueVoices = map[string]bool{"female": true, "male": true}

// LessonDialogueVoice is the character voice that names a dialogue turn's clip
// ("female" or "male"), or "" when the turn's voice is not one of them.
func LessonDialogueVoice(voice string) string {
	if dialogueVoices[voice] {
		return voice
	}
	return ""
}

// LessonDialogueFilename is the hosted clip name of a dialogue turn spoken in
// voice: KokoroFilename(LessonDialogueKind, voice, CleanLessonText(source))
// for a female or male turn, the lesson-sentence name otherwise, "" when
// nothing speakable remains.
func LessonDialogueFilename(voice, source string) string {
	kind, fields := lessonClipIdentity("dialogue", voice, CleanLessonText(source))
	if kind == "" {
		return ""
	}
	return KokoroFilename(kind, fields...)
}

// lessonClipIdentity is the KokoroFilename kind and fields of a cleaned row:
// dialogue turns with a character voice are bound to it; everything else is a
// lesson sentence. kind is "" when cleaned is empty.
func lessonClipIdentity(field, voice, cleaned string) (string, []string) {
	if cleaned == "" {
		return "", nil
	}
	if field == "dialogue" {
		if v := LessonDialogueVoice(voice); v != "" {
			return LessonDialogueKind, []string{v, cleaned}
		}
	}
	return LessonSentenceKind, []string{cleaned}
}

// Locked cleaning spec (v2, coordinator decision D1). Hosted clips are named by
// the hash of the cleaned text, so any change here renames every lesson clip
// whose cleaned text changes: bump it only together with a regeneration, and
// update the golden test.
var (
	// lessonDirection matches the stage directions the browser voice drops
	// (stripDirections in the web BJT audio player): 【…】 and （…）, which may
	// span lines.
	lessonDirection = regexp.MustCompile(`【[^】]*】|（[^）]*）`)
	lessonTimestamp = regexp.MustCompile(`^\d{1,2}:\d{2}\s*`)
	lessonSpeaker   = regexp.MustCompile(`^([^\s：:。、！？]{1,12})[：:]\s*`)
)

// lessonContentLabels are "label：" prefixes that are part of what is read,
// not a speaker name.
var lessonContentLabels = map[string]bool{"件名": true}

// lessonClockHour matches the hour of a clock time ("10" of "10:30"), which
// is never a speaker.
var lessonClockHour = regexp.MustCompile(`^\d+$`)

// lessonSpeakerPrefix returns the length of a leading speaker label in line
// ("新入社員：" but not "件名：" or the "10:" of "10:30"), or 0.
func lessonSpeakerPrefix(line string) int {
	m := lessonSpeaker.FindStringSubmatchIndex(line)
	if m == nil {
		return 0
	}
	if label := line[m[2]:m[3]]; lessonContentLabels[label] || lessonClockHour.MatchString(label) {
		return 0
	}
	return m[1]
}

// CleanLessonText turns a lesson example or activity audio script into the
// text that is spoken. It first drops the stage directions 【…】 and （…）.
// Then, per line, it drops a chat stamp ("10:24 " directly before a speaker
// label; a clock time that starts a sentence is kept) and a "話者：" speaker
// label ("件名：" is kept), skips blank lines, and joins lines with "。" unless
// the previous line already ends in 。！？….
func CleanLessonText(text string) string {
	text = lessonDirection.ReplaceAllString(text, "")
	var out strings.Builder
	needStop := false
	for _, line := range strings.Split(text, "\n") {
		line = strings.TrimSpace(line)
		if stamp := lessonTimestamp.FindString(line); stamp != "" && lessonSpeakerPrefix(line[len(stamp):]) > 0 {
			line = line[len(stamp):]
		}
		line = line[lessonSpeakerPrefix(line):]
		if line == "" {
			continue
		}
		if needStop {
			out.WriteString("。")
		}
		out.WriteString(line)
		needStop = !strings.HasSuffix(line, "。") && !strings.HasSuffix(line, "！") && !strings.HasSuffix(line, "？") && !strings.HasSuffix(line, "…")
	}
	return strings.TrimSpace(out.String())
}

// LessonSentenceFilename is the hosted clip name for a raw lesson script, or
// "" when nothing speakable remains after cleaning.
func LessonSentenceFilename(source string) string {
	cleaned := CleanLessonText(source)
	if cleaned == "" {
		return ""
	}
	return KokoroFilename(LessonSentenceKind, cleaned)
}

// LessonClip is one audio-bearing row of a lesson's content.
type LessonClip struct {
	Field    string // "dialogue", "examples" or "activities"
	Index    int
	Source   string // raw japanese / audioScript
	Text     string // CleanLessonText(Source): what is synthesized
	Filename string // KokoroFilename(c.Kind(), [Voice,] Text)
	// Voice is the character voice of a dialogue turn ("female" or "male"),
	// "" for examples, activities and turns without a known voice. A
	// non-empty Voice is part of the file name (LessonDialogueKind).
	Voice string
}

// Kind is the KokoroFilename kind of the clip: LessonDialogueKind for a
// voice-bound dialogue turn, LessonSentenceKind otherwise.
func (c LessonClip) Kind() string {
	if c.Voice != "" {
		return LessonDialogueKind
	}
	return LessonSentenceKind
}

// lessonAudioFields maps a lesson content array to the field holding its text.
// dialogue[] (pilot lessons, WEB-648) is resolved like examples, but under
// the voice-bound LessonDialogueKind identity.
var lessonAudioFields = []struct{ field, key string }{
	{"dialogue", "japanese"},
	{"examples", "japanese"},
	{"activities", "audioScript"},
}

func decodeLessonContent(raw json.RawMessage) (map[string]any, error) {
	decoder := json.NewDecoder(bytes.NewReader(raw))
	decoder.UseNumber()
	var value any
	if err := decoder.Decode(&value); err != nil {
		return nil, err
	}
	content, _ := value.(map[string]any)
	return content, nil
}

// rowVoice is the character voice of a dialogue turn, "" for other rows.
func rowVoice(field string, item map[string]any) string {
	if field != "dialogue" {
		return ""
	}
	voice, _ := item["voice"].(string)
	return voice
}

// visitLessonRows calls fn for every example/activity object in content.
func visitLessonRows(content map[string]any, fn func(field string, index int, item map[string]any, source string)) {
	for _, f := range lessonAudioFields {
		rows, _ := content[f.field].([]any)
		for i, row := range rows {
			item, ok := row.(map[string]any)
			if !ok {
				continue
			}
			source, _ := item[f.key].(string)
			fn(f.field, i, item, source)
		}
	}
}

// LessonClips lists the clips a lesson's content needs, in content order. It
// walks exactly the rows RewriteLessonAudio resolves, so a producer and the
// API always agree on file names.
func LessonClips(raw json.RawMessage) ([]LessonClip, error) {
	if len(raw) == 0 {
		return nil, nil
	}
	content, err := decodeLessonContent(raw)
	if err != nil || content == nil {
		return nil, err
	}
	var clips []LessonClip
	visitLessonRows(content, func(field string, index int, item map[string]any, source string) {
		text := CleanLessonText(source)
		kind, fields := lessonClipIdentity(field, rowVoice(field, item), text)
		if kind == "" {
			return
		}
		clip := LessonClip{Field: field, Index: index, Source: source, Text: text, Filename: KokoroFilename(kind, fields...)}
		if kind == LessonDialogueKind {
			clip.Voice = fields[0]
		}
		clips = append(clips, clip)
	})
	return clips, nil
}

// RewriteLessonAudio sets audioUrl on every dialogue turn, example and
// activity: a hosted cleaned clip first, else a stored recording the seed
// contract accepts as generated, else null (clients fall back to on-device
// speech). Lesson vocabulary gets the hosted word clip (Resolver.WordURL), else
// null.
func RewriteLessonAudio(raw json.RawMessage, audio Resolver) (json.RawMessage, error) {
	if len(raw) == 0 {
		return raw, nil
	}
	content, err := decodeLessonContent(raw)
	if err != nil {
		return nil, err
	}
	if content == nil {
		return raw, nil
	}
	visitLessonRows(content, func(field string, _ int, item map[string]any, source string) {
		legacy := legacyLessonAudioURL(item, field == "activities")
		item["audioUrl"] = nil
		kind, fields := lessonClipIdentity(field, rowVoice(field, item), CleanLessonText(source))
		if kind == "" {
			return
		}
		// Prefer a resolved local clip; otherwise keep a valid generated
		// recording instead of silently downgrading it to browser TTS. A
		// dialogue turn only resolves its own voice-bound clip, never an
		// example recording of the same sentence.
		if url := audio.KokoroURL(kind, fields...); url != nil {
			item["audioUrl"] = *url
		} else if legacy != "" {
			item["audioUrl"] = legacy
		}
	})
	rewriteLessonVocabularyAudio(content, audio)
	return json.Marshal(content)
}

// rewriteLessonVocabularyAudio sets vocabulary[].audioUrl to the hosted word
// clip of (japanese, reading), the same file the level vocabulary serves.
func rewriteLessonVocabularyAudio(content map[string]any, audio Resolver) {
	rows, _ := content["vocabulary"].([]any)
	for _, row := range rows {
		item, ok := row.(map[string]any)
		if !ok {
			continue
		}
		item["audioUrl"] = nil
		headword, _ := item["japanese"].(string)
		if strings.TrimSpace(headword) == "" {
			continue
		}
		var reading *string
		if value, ok := item["reading"].(string); ok {
			reading = &value
		}
		if url := audio.WordURL(headword, reading); url != nil {
			item["audioUrl"] = *url
		}
	}
}

// legacyLessonAudioURL returns a stored recording URL that the seed contract
// accepts as generated audio. Activities need audioAssetStatus "generated"
// with provider provenance; examples carry neither and only need the URL.
// Either way the URL must parse as HTTPS with a hostname.
func legacyLessonAudioURL(item map[string]any, activity bool) string {
	raw, _ := item["audioUrl"].(string)
	raw = strings.TrimSpace(raw)
	if parsed, err := url.Parse(raw); err != nil || parsed.Scheme != "https" || parsed.Hostname() == "" {
		return ""
	}
	if activity {
		status, _ := item["audioAssetStatus"].(string)
		provider, _ := item["audioProvider"].(string)
		if status != "generated" || strings.TrimSpace(provider) == "" {
			return ""
		}
	}
	return raw
}
