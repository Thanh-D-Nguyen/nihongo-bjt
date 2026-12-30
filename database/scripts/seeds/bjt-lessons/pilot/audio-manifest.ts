import { pathToFileURL } from "node:url";

import type { DialogueTurn } from "../types.js";
import { PILOT_LESSONS, type PilotLesson } from "./index.js";

// Every dialogue turn that needs a clip, with character totals and an estimate
// of the ElevenLabs credits per level. Reads the seed data only: no database,
// no network, no audio is generated.
//
// The credits are an ESTIMATE from the pilot measurement (Flash v2.5: 105,000
// characters ≈ 21,000 credits, 0.2 per character). The final number of clips
// and characters comes from `lesson-audio plan` (apps/api-go) after the seed.
//
// Run: pnpm exec tsx database/scripts/seeds/bjt-lessons/pilot/audio-manifest.ts

const CHARACTERS_PER_CREDIT = 5;

export interface ManifestTurn {
  slug: string;
  level: string;
  /** Position in the lesson's dialogue, from 0. */
  turnIndex: number;
  voice: DialogueTurn["voice"];
  japanese: string;
  chars: number;
  /** An earlier turn has the same voice and text, so one clip serves both. */
  duplicate: boolean;
}

export interface ManifestTotals {
  lessons: number;
  turns: number;
  characters: number;
  uniqueTurns: number;
  uniqueCharacters: number;
  /** From the unique characters. */
  estimatedCredits: number;
}

function totals(turns: ManifestTurn[]): ManifestTotals {
  const characters = (rows: ManifestTurn[]) => rows.reduce((sum, turn) => sum + turn.chars, 0);
  const unique = turns.filter((turn) => !turn.duplicate);
  return {
    lessons: new Set(turns.map((turn) => turn.slug)).size,
    turns: turns.length,
    characters: characters(turns),
    uniqueTurns: unique.length,
    uniqueCharacters: characters(unique),
    estimatedCredits: characters(unique) / CHARACTERS_PER_CREDIT
  };
}

/** A line shared by two levels counts as unique in the first one, so the levels add up. */
export function audioManifest(lessons: Readonly<Record<string, PilotLesson>>) {
  const seen = new Set<string>();
  const turns = Object.entries(lessons).flatMap(([slug, { dialogue }]) =>
    dialogue.map(({ voice, japanese }, turnIndex): ManifestTurn => {
      const clip = `${voice}:${japanese}`;
      const duplicate = seen.has(clip);
      seen.add(clip);
      const level = slug.split("-")[0]!.toUpperCase();
      // Count Unicode code points so a surrogate pair costs one character.
      return { slug, level, turnIndex, voice, japanese, chars: [...japanese].length, duplicate };
    })
  );
  const levels = [...new Set(turns.map((turn) => turn.level))];
  return {
    creditsNote:
      "estimate: 0.2 credits per character (pilot, Flash v2.5); final numbers from lesson-audio plan after the seed",
    levels: Object.fromEntries(
      levels.map((level) => [level, totals(turns.filter((turn) => turn.level === level))])
    ),
    total: totals(turns),
    turns
  };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href)
  console.log(JSON.stringify(audioManifest(PILOT_LESSONS), null, 2));
