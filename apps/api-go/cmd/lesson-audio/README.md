# lesson-audio — hosted lesson and vocabulary TTS clips

This is the official producer of the ElevenLabs clips that the API serves from
`$MEDIA_BASE_PATH/tts-audio` (`GET /api/media/tts-audio/{sha256}.mp3`):

| kind | used by | file name (API lookup) | text sent to TTS | default voice |
|---|---|---|---|---|
| `lesson-sentence` | lesson `examples[].japanese`, `activities[].audioScript` (`GET /api/levels/lessons/{slug}`) | `ttsaudio.LessonSentenceFilename(source)` = `sha256("kokoro-jf_alpha-v1\0lesson-sentence\0" + CleanLessonText(source))` | `CleanLessonText(source)` | examples: Misaki `WA0wu3TfzoIurycrEuhD`; activities: Shinya `g9Qq79KlHjY1vKHB58DR` |
| `word` | level vocabulary and lexeme cards (`WordURL`) | `ttsaudio.KokoroWordFilename(headword, reading)` | `ttsaudio.SpokenWord` (the kana reading) | Misaki |

The command calls the same Go functions as the handlers, so a produced file is
always the one the API looks up. The voice does not affect the file name.

## Locked cleaning spec (lesson-sentence v1)

`ttsaudio.CleanLessonText` runs per line. It trims the line, drops a leading
`H:MM`/`HH:MM` timestamp and a leading speaker label of at most 12 characters
ending in `：`/`:`, and skips blank lines. It then joins the lines with `。`,
except after a line that already ends in `。！？…`.

`TestLessonCleaningSpecAndFilenamesAreLocked` pins this behaviour and its file
names. Changing the spec renames every clip whose cleaned text changes; those
clips stop resolving until they are regenerated. Plan and generate again with
`--cache` pointing at the hosted clips, so only the renamed ones are
synthesized, and update the golden test in the same change.

Known v1 limits (pending a decision): it keeps the stage directions `（…）` and
`【…】` that the browser voice strips, so J5 telephone and memo scripts speak
「電話」 and 「業務メモ」. It also treats any short `label：` as a speaker, so
「件名：…」 loses 件名, and an `H:MM` time at the start of a line is dropped.

## Usage

```sh
cd apps/api-go
go build -o /tmp/lesson-audio ./cmd/lesson-audio

# 1. Plan from the database the API reads (published lessons, active lexemes).
DATABASE_URL=postgres://… /tmp/lesson-audio plan --level J4 --out /tmp/j4.plan.jsonl
#    …or from an export: {"lessons":[{level,slug,lessonContent}],"vocabulary":[{level,headword,reading}]}
/tmp/lesson-audio plan --level J4 --from-json rows.json --out /tmp/j4.plan.jsonl

# 2. Generate into a staging directory. The key comes only from the environment.
#    --cache: already hosted clips (for example a mirror of tts-audio) are skipped.
export ELEVENLABS_API_KEY=…        # never put it in a file, a flag or the repo
PATH=/opt/homebrew/opt/ffmpeg-full/bin:$PATH \
  /tmp/lesson-audio generate --plan /tmp/j4.plan.jsonl --out /tmp/j4-stage --cache /path/to/tts-audio-mirror
/tmp/lesson-audio generate --plan /tmp/j4.plan.jsonl --out /tmp/j4-stage --dry-run   # no API calls
```

How `generate` works:

- **Dedupe:** the plan holds each file name once, and `sources` lists every place
  it is used. A word entry carries its `headword` and `reading`, and is
  rejected if they do not produce its file name. `J1+` plans lessons only,
  because the API serves no J1+ vocabulary.
- **Cache:** a valid clip already in `--out` or in a `--cache` directory is never
  synthesized again. `manifest.json` is saved after every clip, so an
  interrupted run resumes where it stopped.
- **Synthesis:** it calls `POST /v1/text-to-speech/{voice}?output_format=mp3_44100_128`
  with `model_id` `eleven_multilingual_v2` (`--model` overrides it). It retries
  on 429 and 5xx, but not on 4xx, so quota and auth errors stop the run.
- **Loudness:** ffmpeg applies `loudnorm=I=-16:TP=-1.5:LRA=11` (−16 LUFS) and writes
  mono 44.1 kHz 64 kbps MP3 with no metadata. `--ffmpeg` picks the binary.
- **Validation:** before staging, it checks the size (`MinBytes`..`MaxServeBytes`)
  and that the file contains an MP3 Layer III frame (`ttsaudio.LooksLikeMP3`),
  which the API also requires. A plan line whose `lesson-sentence` name does not
  match its text is rejected.

## Ingest into `MEDIA_BASE_PATH/tts-audio`

Copy the stage directory and the binary (`GOOS=linux GOARCH=<arm64|amd64 per uname -m> go build`) to the
host, then:

```sh
sudo /tmp/lesson-audio ingest --stage ~/j4-stage --target "$MEDIA_BASE_PATH/tts-audio"
# installed=N already_hosted=M conflicts=0 rollback=~/j4-stage/rollback-<UTC>.json
```

`ingest` installs only the clips listed in `manifest.json`. It first re-checks
the sha256 and MP3 validity of every clip, and installs nothing if one fails.
Each file is added to the rollback record before it is written, so an
interrupted ingest can still be rolled back. It never overwrites anything:

- A hosted file with the same bytes counts as `alreadyHosted`.
- A hosted file with different bytes counts as a `conflict`. It is left
  untouched and the command exits non-zero.

The rollback manifest lists only the files that this run added. Files are
`0644` and owned by the user running the command (root under sudo, like the
existing clips). No API restart is needed, because the resolver checks for the
file on every request.

Check one clip with `curl -sI https://<host>/api/media/tts-audio/<name>.mp3`
(expect `200` and `audio/mpeg`), or open a lesson and confirm that `audioUrl`
is set.

## Rollback

```sh
sudo /tmp/lesson-audio rollback --manifest ~/j4-stage/rollback-<UTC>.json
# removed=N kept_changed=0
```

Rollback deletes only the files that ingest installed, and only while they still
hold the ingested bytes. A file replaced since then is kept and counted. Once
its clip is gone, a lesson falls back to its stored generated recording or to
the browser voice. Nothing is stored in the database.
