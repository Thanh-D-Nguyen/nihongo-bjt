# lesson-audio — hosted lesson and vocabulary TTS clips

This is the official producer of the ElevenLabs clips that the API serves from
`$MEDIA_BASE_PATH/tts-audio` (`GET /api/media/tts-audio/{sha256}.mp3`):

| kind | used by | file name (API lookup) | text sent to TTS | default voice |
|---|---|---|---|---|
| `lesson-sentence` | lesson `examples[].japanese`, `activities[].audioScript` (`GET /api/levels/lessons/{slug}`), and dialogue turns without a `female`/`male` voice | `ttsaudio.LessonSentenceFilename(source)` = `sha256("kokoro-jf_alpha-v1\0lesson-sentence\0" + CleanLessonText(source))` | `CleanLessonText(source)` | examples: Misaki `WA0wu3TfzoIurycrEuhD`; activities: Shinya `g9Qq79KlHjY1vKHB58DR`; a dialogue turn without a character voice: the example voice |
| `lesson-dialogue` | pilot lesson `dialogue[].japanese` with `voice: "female"`/`"male"` (WEB-648) | `ttsaudio.LessonDialogueFilename(voice, source)` = `sha256("kokoro-jf_alpha-v1\0lesson-dialogue\0" + voice + "\0" + CleanLessonText(source))`; the plan line carries `"character": voice` and `generate` checks the name against it | `CleanLessonText(source)` | by character: `female` Misaki, `male` Shinya (`--voice-female`/`--voice-male`) |
| `word` | level vocabulary, lexeme cards and lesson `vocabulary[]` (`WordURL(japanese, reading)`) | `ttsaudio.KokoroWordFilename(headword, reading)` | `ttsaudio.SpokenWord` (the kana reading) | Misaki |

A dialogue turn's clip is bound to its character voice. It never reuses an
example or activity recording of the same sentence (those may be in another
voice), and the female and male turns of one sentence are two files. Existing
`lesson-sentence` clips keep their names. A lesson sentence used more than once
as an example or activity is planned once: the first use keeps its voice. The
name binds the character (`female`/`male`) independently of the ElevenLabs voice ID.
Supply the same `--voice-female` and `--voice-male` overrides to both `plan` and
`generate`. Generation checks each dialogue entry against the configured voice
before cache lookup or synthesis, including during `--dry-run`. After changing
voices, regenerate those clips in a fresh `--out` directory without `--cache`.
Lesson vocabulary is
not planned from lessons; it resolves the level vocabulary word clips, so a
lesson word outside the level's JLPT list stays on browser speech until its
word clip is produced.

The command calls the same Go functions as the handlers, so a produced file is
always the one the API looks up. The voice does not affect the file name of a
`lesson-sentence` or `word` clip; a `lesson-dialogue` name includes the
character voice.

## Locked cleaning spec (lesson-sentence v2)

`ttsaudio.CleanLessonText` first removes the stage directions `【…】` and `（…）`
(also across lines), as the browser voice does (`stripDirections`). Then, per
line, it trims the line and drops:

- a chat stamp: an `H:MM`/`HH:MM` time at the line start, but only when a
  speaker label follows it (`10:24 新入社員：…`). A clock time that starts a
  sentence (`10:30から会議です。`) is kept.
- a speaker label: at most 12 characters ending in `：`/`:`. `件名：` is not a
  speaker and is kept, and neither is the hour of a clock time (`10:`).

It skips blank lines and joins the lines with `。`, except after a line that
already ends in `。！？…`.

`TestLessonCleaningSpecAndFilenamesAreLocked` and
`TestLessonCleaningV2StripsDirectionsAndKeepsSubjectAndClockTime` pin this
behaviour and its file names. A changed spec renames every clip whose cleaned
text changes; those clips stop resolving until they are regenerated. Plan and
generate again with `--cache` pointing at the hosted clips, so only the renamed
ones are synthesized, and update the golden test in the same change.

Other labels such as `宛先：`, `議題：` or `状況：` are still read as speakers and
dropped (decision D1 narrowed the rule to `件名` only), so an email script is
spoken as 「先輩。件名：…」.

### v1 → v2 migration (decision D1, 2026-12-22)

Only clips whose cleaned text changed get a new file name; every other hosted
clip keeps its name. Measured on the repository seed (`plan --from-json`, v1 vs
v2 binary), new file names per level:

| level | new clips | characters |
|---|---|---|
| J5 | 25 | 1137 |
| J4 / J3 / J2 / J1 | 10 each | 445 / 651 / 642 / 663 |
| J1+ | 10 | 785 |

The production database may differ from the seed: run `plan --level <L>`
against it, then `generate --cache <hosted mirror>` to get the real list.

- **J5:** the coordinator regenerates and ingests the renamed J5 clips.
- **J4–J1 (and J1+):** the renamed clips wait for the ElevenLabs credit reset
  on 2026-12-26. Until they are hosted, the API returns `audioUrl: null` for
  those rows (or a stored generated recording, if one is valid), and clients
  fall back to on-device browser speech. This is the intended behaviour, not
  an outage.
- The v1 files those rows used to resolve are no longer looked up. They are
  harmless; remove them only with the `rollback` manifest of the run that
  installed them.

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
  The manifest records the cleaning spec (`lesson-sentence v2`); `generate`
  refuses a stage whose manifest names another spec, so use a fresh `--out`
  after a spec change.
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
