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

// Locked cleaning spec (v1). Hosted clips are named by the hash of the cleaned
// text, so any change here renames every lesson clip already ingested: bump it
// only together with a regeneration, and update the golden test.
var (
	lessonTimestamp = regexp.MustCompile(`^\d{1,2}:\d{2}\s*`)
	lessonSpeaker   = regexp.MustCompile(`^[^\s：:。、！？]{1,12}[：:]\s*`)
)

// CleanLessonText turns a lesson example or activity audio script into the
// text that is spoken: per line it drops a leading "10:24" timestamp and a
// "話者：" speaker label, skips blank lines, and joins lines with "。" unless the
// previous line already ends in 。！？….
func CleanLessonText(text string) string {
	var out strings.Builder
	needStop := false
	for _, line := range strings.Split(text, "\n") {
		line = lessonTimestamp.ReplaceAllString(strings.TrimSpace(line), "")
		line = lessonSpeaker.ReplaceAllString(line, "")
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
	Field    string // "examples" or "activities"
	Index    int
	Source   string // raw japanese / audioScript
	Text     string // CleanLessonText(Source): what is synthesized
	Filename string // KokoroFilename(LessonSentenceKind, Text)
}

// lessonAudioFields maps a lesson content array to the field holding its text.
var lessonAudioFields = []struct{ field, key string }{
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
	visitLessonRows(content, func(field string, index int, _ map[string]any, source string) {
		text := CleanLessonText(source)
		if text == "" {
			return
		}
		clips = append(clips, LessonClip{Field: field, Index: index, Source: source, Text: text, Filename: KokoroFilename(LessonSentenceKind, text)})
	})
	return clips, nil
}

// RewriteLessonAudio sets audioUrl on every example and activity: a hosted
// cleaned clip first, else a stored recording the seed contract accepts as
// generated, else null (clients fall back to on-device speech).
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
	return json.Marshal(content)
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
