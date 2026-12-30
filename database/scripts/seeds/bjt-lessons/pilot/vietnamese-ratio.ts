import { pathToFileURL } from "node:url";

import { ALL_BJT_LESSON_UNITS } from "../levels/index.js";
import type { LessonDocument } from "../types.js";
import { PILOT_LESSONS } from "./index.js";

// WEB-648: how much of a lesson is Vietnamese. Counted per character, by
// script: Latin letters (with Vietnamese diacritics) are Vietnamese; hiragana,
// katakana and kanji are Japanese. Digits, punctuation and spaces count for
// neither, so a Vietnamese sentence quoting 「…」 Japanese is split correctly.
//
//   ratio = vietnamese / (vietnamese + japanese)
//
// Machine fields (ids, enums, audio provenance, analytics) are skipped: their
// ASCII would otherwise count as Vietnamese.
//
// Prints one line per lesson, then one per level (lessons with enrichment, mean
// pilot-sections ratio, dialogue characters).
//
// Run: pnpm exec tsx database/scripts/seeds/bjt-lessons/pilot/vietnamese-ratio.ts

const MACHINE_KEYS = new Set([
  "id",
  "schemaVersion",
  "questionType",
  "stimulusType",
  "skillTag",
  "difficulty",
  "businessTopic",
  "relationship",
  "analytics",
  "audioAssetStatus",
  "audioUrl",
  "audioProvider",
  "audioVoice",
  "audioVersion",
  "key",
  "answer",
  "voice"
]);
const JAPANESE = /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}ー々]/u;
const LATIN = /\p{Script=Latin}/u;

export interface CharacterCount {
  vietnamese: number;
  japanese: number;
}

function add(total: CharacterCount, text: string) {
  for (const character of text) {
    if (JAPANESE.test(character)) total.japanese += 1;
    else if (LATIN.test(character)) total.vietnamese += 1;
  }
}

/** Counts every string under value, skipping machine keys and the given keys. */
export function countCharacters(
  value: unknown,
  skip: ReadonlySet<string> = new Set(),
  total: CharacterCount = { vietnamese: 0, japanese: 0 }
): CharacterCount {
  if (typeof value === "string") add(total, value);
  else if (Array.isArray(value)) value.forEach((item) => countCharacters(item, skip, total));
  else if (value && typeof value === "object")
    for (const [key, item] of Object.entries(value))
      if (!MACHINE_KEYS.has(key) && !skip.has(key)) countCharacters(item, skip, total);
  return total;
}

export const ratio = ({ vietnamese, japanese }: CharacterCount) =>
  vietnamese + japanese === 0 ? 0 : vietnamese / (vietnamese + japanese);

/**
 * Only the WEB-648 sections: dialogue, vocabulary/grammar enrichment, production
 * tasks. A dialogue turn counts its script and its translation only. The kana
 * reading repeats the script, and the speaker labels (speakerJa, speakerVi) are
 * repeated on every turn, and the player does not show speakerVi. Counting them
 * would distort the instructional ratio (review WEB-648: half of J1's dialogue
 * Vietnamese was speakerVi).
 */
export function pilotSectionValues(
  content: Pick<LessonDocument, "dialogue" | "vocabulary" | "grammar" | "productionTasks">
): unknown[] {
  return [
    (content.dialogue ?? []).map(({ japanese, vietnamese }) => ({ japanese, vietnamese })),
    content.vocabulary.map(({ collocationJa, collocationVi, exampleJa, exampleVi }) => ({
      collocationJa,
      collocationVi,
      exampleJa,
      exampleVi
    })),
    content.grammar.map(({ structureJa, contrastJa, contrastVi, pitfallVi }) => ({
      structureJa,
      contrastJa,
      contrastVi,
      pitfallVi
    })),
    content.productionTasks ?? []
  ];
}

export interface PilotRatio {
  slug: string;
  level: string;
  /** The whole lessonContent, kana readings included (as served). */
  payload: number;
  /** The whole lessonContent without the kana reading fields. */
  payloadWithoutReadings: number;
  /** Instructional sections without dialogue readings or speaker labels. */
  pilotSections: number;
  /** Generated base without enrichment, retaining any scoped counterpart correction. */
  before: number;
  /** Characters of dialogue[].japanese: what the audio producer synthesizes. */
  dialogueJapaneseCharacters: number;
}

const READINGS = new Set(["reading"]);

export function pilotRatios(): PilotRatio[] {
  return Object.keys(PILOT_LESSONS).map((slug) => {
    const unit = ALL_BJT_LESSON_UNITS.find((candidate) => candidate.slug === slug);
    if (!unit) throw new Error(`pilot lesson ${slug} is not in the curriculum`);
    const content = unit.lessonContent;
    const { dialogue: _dialogue, productionTasks: _tasks, ...generated } = content;
    const plain = {
      ...generated,
      vocabulary: content.vocabulary.map(({ japanese, reading, meaningVi }) => ({
        japanese,
        reading,
        meaningVi
      })),
      grammar: content.grammar.map(({ pattern, explanationVi }) => ({ pattern, explanationVi }))
    };
    return {
      slug,
      level: unit.levelCode,
      payload: ratio(countCharacters(content)),
      payloadWithoutReadings: ratio(countCharacters(content, READINGS)),
      pilotSections: ratio(countCharacters(pilotSectionValues(content))),
      before: ratio(countCharacters(plain)),
      dialogueJapaneseCharacters: (content.dialogue ?? []).reduce(
        (sum, turn) => sum + [...turn.japanese].length,
        0
      )
    };
  });
}

export interface LevelSummary {
  level: string;
  lessons: number;
  /** Mean of the lessons' pilotSections, each lesson counting the same. */
  pilotSections: number;
  dialogueJapaneseCharacters: number;
}

export function levelSummaries(rows: PilotRatio[]): LevelSummary[] {
  return [...new Set(rows.map((row) => row.level))].map((level) => {
    const own = rows.filter((row) => row.level === level);
    const sum = (field: "pilotSections" | "dialogueJapaneseCharacters") =>
      own.reduce((total, row) => total + row[field], 0);
    return {
      level,
      lessons: own.length,
      pilotSections: sum("pilotSections") / own.length,
      dialogueJapaneseCharacters: sum("dialogueJapaneseCharacters")
    };
  });
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const percent = (value: number) => `${(value * 100).toFixed(1)}%`;
  console.log(
    "slug           base   payload  payload-no-reading  pilot-sections  dialogue-ja-chars"
  );
  const rows = pilotRatios();
  let characters = 0;
  for (const row of rows) {
    characters += row.dialogueJapaneseCharacters;
    console.log(
      [
        row.slug.padEnd(12),
        percent(row.before).padStart(7),
        percent(row.payload).padStart(8),
        percent(row.payloadWithoutReadings).padStart(19),
        percent(row.pilotSections).padStart(15),
        String(row.dialogueJapaneseCharacters).padStart(18)
      ].join(" ")
    );
  }
  console.log(`total dialogue japanese characters: ${characters}`);
  console.log("\nlevel  lessons  pilot-sections  dialogue-ja-chars");
  for (const row of levelSummaries(rows))
    console.log(
      [
        row.level.padEnd(5),
        String(row.lessons).padStart(8),
        percent(row.pilotSections).padStart(15),
        String(row.dialogueJapaneseCharacters).padStart(18)
      ].join(" ")
    );
}
