package main

import (
	"bufio"
	"cmp"
	"context"
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"io"
	"os"
	"strings"

	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/ttsaudio"
)

// Default ElevenLabs voices (approved by the coordinator).
const (
	VoiceMisaki = "WA0wu3TfzoIurycrEuhD" // female: vocabulary, example sentences, female dialogue turns
	VoiceShinya = "g9Qq79KlHjY1vKHB58DR" // male: activity scripts (listening), male dialogue turns
)

const kindWord = "word"

// jlptForLevel mirrors the level vocabulary filter (J5 lists JLPT N5 lexemes).
// J1+ has lessons but no own vocabulary: master data tops out at N1 and the
// API does not reuse N1 rows for J1+ (httpserver.levelFilters).
var jlptForLevel = map[string]string{"J5": "N5", "J4": "N4", "J3": "N3", "J2": "N2", "J1": "N1", "J1+": ""}

// Entry is one clip to synthesize. Filename is the API's lookup key; Text is
// exactly what is sent to the TTS engine.
type Entry struct {
	Kind     string   `json:"kind"` // "lesson-sentence" | "lesson-dialogue" | "word"
	Filename string   `json:"filename"`
	Text     string   `json:"text"`
	Voice    string   `json:"voice"`
	Sources  []string `json:"sources"` // where the clip is used (deduplicated by Filename)
	// Dialogue turns only: the character voice ("female"/"male") their file
	// name is bound to, next to Text.
	Character string `json:"character,omitempty"`
	// Word clips only: the dictionary identity their file name is bound to.
	Headword string  `json:"headword,omitempty"`
	Reading  *string `json:"reading,omitempty"`
}

// LessonRow is one lesson as stored (curriculum.bjt_lesson).
type LessonRow struct {
	Level         string          `json:"level"`
	Slug          string          `json:"slug"`
	LessonContent json.RawMessage `json:"lessonContent"`
}

// VocabRow is one level vocabulary lexeme (content.lexeme).
type VocabRow struct {
	Level    string  `json:"level"`
	Headword string  `json:"headword"`
	Reading  *string `json:"reading"`
}

// Rows is the --from-json input (an export of the two queries below).
type Rows struct {
	Lessons    []LessonRow `json:"lessons"`
	Vocabulary []VocabRow  `json:"vocabulary"`
}

// Voices picks the ElevenLabs voice per clip kind. Female and Male voice the
// characters of a pilot dialogue (dialogue[].voice); empty means Misaki and
// Shinya.
type Voices struct{ Word, Example, Activity, Female, Male string }

func (v *Voices) dialogueFlags(fs *flag.FlagSet) {
	fs.StringVar(&v.Female, "voice-female", VoiceMisaki, "ElevenLabs voice for female dialogue turns")
	fs.StringVar(&v.Male, "voice-male", VoiceShinya, "ElevenLabs voice for male dialogue turns")
}

// dialogueVoice is the voice of a dialogue turn by its character: female turns
// Misaki, male turns Shinya (or the configured override). A turn without a
// known voice falls back to the example voice.
func (v Voices) dialogueVoice(turn string) string {
	switch turn {
	case "female":
		return cmp.Or(v.Female, VoiceMisaki)
	case "male":
		return cmp.Or(v.Male, VoiceShinya)
	}
	return v.Example
}

// BuildPlan lists every clip, deduplicated by file name (first use keeps its
// voice; later uses are appended to Sources), in input order. Dialogue turns
// with a character voice have their own voice-bound file names, so they never
// merge with an example or activity of the same sentence.
func BuildPlan(rows Rows, voices Voices) ([]Entry, error) {
	var plan []Entry
	index := map[string]int{}
	add := func(e Entry, source string) {
		if i, ok := index[e.Filename]; ok {
			plan[i].Sources = append(plan[i].Sources, source)
			return
		}
		index[e.Filename] = len(plan)
		e.Sources = []string{source}
		plan = append(plan, e)
	}
	for _, lesson := range rows.Lessons {
		clips, err := ttsaudio.LessonClips(lesson.LessonContent)
		if err != nil {
			return nil, fmt.Errorf("lesson %s: %w", lesson.Slug, err)
		}
		for _, clip := range clips {
			voice := voices.Example
			switch clip.Field {
			case "activities":
				voice = voices.Activity
			case "dialogue":
				voice = voices.dialogueVoice(clip.Voice)
			}
			add(Entry{Kind: clip.Kind(), Filename: clip.Filename, Text: clip.Text, Voice: voice, Character: clip.Voice},
				fmt.Sprintf("%s/%s/%s[%d]", lesson.Level, lesson.Slug, clip.Field, clip.Index))
		}
	}
	for _, word := range rows.Vocabulary {
		name := ttsaudio.KokoroWordFilename(word.Headword, word.Reading)
		spoken := ttsaudio.SpokenWord(word.Headword, word.Reading)
		if name == "" || spoken == "" {
			continue // no kana to speak: clients use on-device speech
		}
		add(Entry{Kind: kindWord, Filename: name, Text: spoken, Voice: voices.Word, Headword: word.Headword, Reading: word.Reading},
			fmt.Sprintf("%s/vocabulary/%s", word.Level, word.Headword))
	}
	return plan, nil
}

func runPlan(ctx context.Context, args []string, env func(string) string) error {
	fs := flag.NewFlagSet("plan", flag.ContinueOnError)
	levels := fs.String("level", "", "comma-separated BJT levels (J5,J4,J3,J2,J1,J1+)")
	fromJSON := fs.String("from-json", "", "read rows from this export instead of DATABASE_URL")
	out := fs.String("out", "-", "plan JSONL output (- for stdout)")
	withVocab := fs.Bool("vocabulary", true, "include level vocabulary word clips")
	withLessons := fs.Bool("lessons", true, "include lesson example and activity clips")
	voices := Voices{}
	fs.StringVar(&voices.Word, "voice-word", VoiceMisaki, "ElevenLabs voice for vocabulary")
	fs.StringVar(&voices.Example, "voice-example", VoiceMisaki, "ElevenLabs voice for lesson examples")
	fs.StringVar(&voices.Activity, "voice-activity", VoiceShinya, "ElevenLabs voice for activity scripts")
	voices.dialogueFlags(fs)
	if err := fs.Parse(args); err != nil {
		return err
	}
	var codes []string
	for _, code := range strings.Split(*levels, ",") {
		code = strings.ToUpper(strings.TrimSpace(code))
		if code == "" {
			continue
		}
		if _, ok := jlptForLevel[code]; !ok {
			return fmt.Errorf("unsupported level %q (J5,J4,J3,J2,J1,J1+)", code)
		}
		codes = append(codes, code)
	}
	if len(codes) == 0 {
		return errors.New("--level is required")
	}
	var rows Rows
	var err error
	if *fromJSON != "" {
		rows, err = readRows(*fromJSON, codes)
	} else {
		rows, err = queryRows(ctx, env("DATABASE_URL"), codes)
	}
	if err != nil {
		return err
	}
	if !*withVocab {
		rows.Vocabulary = nil
	}
	if !*withLessons {
		rows.Lessons = nil
	}
	plan, err := BuildPlan(rows, voices)
	if err != nil {
		return err
	}
	var w io.Writer = os.Stdout
	if *out != "-" {
		file, err := os.Create(*out)
		if err != nil {
			return err
		}
		defer file.Close()
		w = file
	}
	if err := writePlan(w, plan); err != nil {
		return err
	}
	fmt.Fprintf(os.Stderr, "planned %d clips for %s\n", len(plan), strings.Join(codes, ","))
	return nil
}

func readRows(path string, codes []string) (Rows, error) {
	data, err := os.ReadFile(path)
	if err != nil {
		return Rows{}, err
	}
	var all Rows
	if err := json.Unmarshal(data, &all); err != nil {
		return Rows{}, fmt.Errorf("%s: %w", path, err)
	}
	wanted := map[string]bool{}
	for _, code := range codes {
		wanted[code] = true
	}
	var rows Rows
	for _, l := range all.Lessons {
		if wanted[strings.ToUpper(l.Level)] {
			rows.Lessons = append(rows.Lessons, l)
		}
	}
	for _, v := range all.Vocabulary {
		if wanted[strings.ToUpper(v.Level)] {
			rows.Vocabulary = append(rows.Vocabulary, v)
		}
	}
	return rows, nil
}

// queryRows reads the same rows the lesson detail and level vocabulary
// handlers serve (published lessons; active lexemes of the level's JLPT).
func queryRows(ctx context.Context, databaseURL string, codes []string) (Rows, error) {
	if strings.TrimSpace(databaseURL) == "" {
		return Rows{}, errors.New("DATABASE_URL is not set (or use --from-json)")
	}
	pool, err := pgxpool.New(ctx, databaseURL)
	if err != nil {
		return Rows{}, err
	}
	defer pool.Close()
	var rows Rows
	lessons, err := pool.Query(ctx, `SELECT level_code, slug, lesson_content FROM curriculum.bjt_lesson
		WHERE level_code = ANY($1) AND status IN ('active','published') AND (published_at IS NULL OR published_at <= now())
		ORDER BY level_code, sort_order, slug`, codes)
	if err != nil {
		return Rows{}, err
	}
	for lessons.Next() {
		var l LessonRow
		if err := lessons.Scan(&l.Level, &l.Slug, &l.LessonContent); err != nil {
			lessons.Close()
			return Rows{}, err
		}
		rows.Lessons = append(rows.Lessons, l)
	}
	lessons.Close()
	if err := lessons.Err(); err != nil {
		return Rows{}, err
	}
	for _, code := range codes {
		if jlptForLevel[code] == "" {
			continue
		}
		vocab, err := pool.Query(ctx, `SELECT headword, reading FROM content.lexeme
			WHERE status='active' AND string_to_array(jlpt_level, ',') && $1::text[] ORDER BY headword, id`, []string{jlptForLevel[code]})
		if err != nil {
			return Rows{}, err
		}
		for vocab.Next() {
			v := VocabRow{Level: code}
			if err := vocab.Scan(&v.Headword, &v.Reading); err != nil {
				vocab.Close()
				return Rows{}, err
			}
			rows.Vocabulary = append(rows.Vocabulary, v)
		}
		vocab.Close()
		if err := vocab.Err(); err != nil {
			return Rows{}, err
		}
	}
	return rows, nil
}

func writePlan(w io.Writer, plan []Entry) error {
	enc := json.NewEncoder(w)
	enc.SetEscapeHTML(false)
	for _, e := range plan {
		if err := enc.Encode(e); err != nil {
			return err
		}
	}
	return nil
}

func readPlan(path string) ([]Entry, error) {
	file, err := os.Open(path)
	if err != nil {
		return nil, err
	}
	defer file.Close()
	var plan []Entry
	scanner := bufio.NewScanner(file)
	scanner.Buffer(make([]byte, 0, 64<<10), 1<<20)
	for line := 1; scanner.Scan(); line++ {
		if strings.TrimSpace(scanner.Text()) == "" {
			continue
		}
		var e Entry
		if err := json.Unmarshal(scanner.Bytes(), &e); err != nil {
			return nil, fmt.Errorf("%s:%d: %w", path, line, err)
		}
		if !ttsaudio.IsValidFilename(e.Filename) || strings.TrimSpace(e.Text) == "" || strings.TrimSpace(e.Voice) == "" {
			return nil, fmt.Errorf("%s:%d: entry needs a valid filename, text and voice", path, line)
		}
		plan = append(plan, e)
	}
	return plan, scanner.Err()
}
