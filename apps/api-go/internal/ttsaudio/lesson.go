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
	Filename string // KokoroFilename(LessonSentenceKind, Text)
	// Voice is the character voice of a dialogue turn ("female" or "male"),
	// "" for examples and activities. It does not affect the file name.
	Voice string
}

// lessonAudioFields maps a lesson content array to the field holding its text.
// dialogue[] (pilot lessons, WEB-648) is resolved exactly like examples.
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
		if text == "" {
			return
		}
		clip := LessonClip{Field: field, Index: index, Source: source, Text: text, Filename: KokoroFilename(LessonSentenceKind, text)}
		if field == "dialogue" {
			clip.Voice, _ = item["voice"].(string)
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
		cleaned := CleanLessonText(source)
		if cleaned == "" {
			return
		}
		// Prefer a resolved local clip; otherwise keep a valid generated
		// recording instead of silently downgrading it to browser TTS.
		if url := audio.KokoroURL(LessonSentenceKind, cleaned); url != nil {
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
