// Command lesson-audio is the official producer of hosted lesson and
// vocabulary TTS clips (ElevenLabs), named exactly as the API resolves them.
//
//	lesson-audio plan     --level J5 [--from-json rows.json] [--out plan.jsonl]
//	lesson-audio generate --plan plan.jsonl --out STAGE [--cache DIR]... [--dry-run]
//	lesson-audio ingest   --stage STAGE --target $MEDIA_BASE_PATH/tts-audio
//	lesson-audio rollback --manifest STAGE/rollback-*.json --target ...
//
// File names come from ttsaudio (LessonClips / KokoroWordFilename), the same
// functions the lesson and level handlers use, so a produced clip is always
// the one the API looks up. See README.md.
package main

import (
	"context"
	"errors"
	"fmt"
	"os"
)

func main() {
	if err := run(context.Background(), os.Args[1:], os.Getenv); err != nil {
		fmt.Fprintln(os.Stderr, "lesson-audio:", err)
		os.Exit(1)
	}
}

func run(ctx context.Context, args []string, env func(string) string) error {
	if len(args) == 0 {
		return errors.New("usage: lesson-audio plan|generate|ingest|rollback [flags] (see README.md)")
	}
	switch args[0] {
	case "plan":
		return runPlan(ctx, args[1:], env)
	case "generate":
		return runGenerate(ctx, args[1:], env)
	case "ingest":
		return runIngest(args[1:])
	case "rollback":
		return runRollback(args[1:])
	default:
		return fmt.Errorf("unknown command %q (plan|generate|ingest|rollback)", args[0])
	}
}
