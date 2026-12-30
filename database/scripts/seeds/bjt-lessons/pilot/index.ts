import type {
  DialogueTurn,
  GrammarSeed,
  LessonDocument,
  ProductionTask,
  VocabularySeed,
  WeekSeed
} from "../types.js";
import { J1_PILOT } from "./j1.js";
import { J1_EXPANSION } from "./j1/index.js";
import { J1_READINGS } from "./j1/readings.js";
import { J2_PILOT } from "./j2.js";
import { J2_EXPANSION } from "./j2/index.js";
import { J2_READINGS } from "./j2/readings.js";
import { J3_PILOT } from "./j3.js";
import { J3_EXPANSION } from "./j3/index.js";
import { J3_READINGS } from "./j3/readings.js";
import { J4_PILOT } from "./j4.js";
import { J4_EXPANSION } from "./j4/index.js";
import { J4_READINGS } from "./j4/readings.js";
import { J5_PILOT } from "./j5.js";
import { J5_EXPANSION } from "./j5/index.js";
import { J5_READINGS } from "./j5/readings.js";

// WEB-648 pilot: five w01-l01 lessons get the new lesson standard (a real
// two-person dialogue, enriched vocabulary and grammar, production tasks).
// The enrichment is keyed by slug and merged into the generated document, so
// every other lesson stays byte-identical. Content lives in one file per level
// so it can be reviewed apart from this logic. The other lessons of a level are
// in <level>/wNN.ts, one file per week, so several people can write at once.

export type VocabularyEnrichment = Required<
  Pick<VocabularySeed, "collocationJa" | "collocationVi" | "exampleJa" | "exampleVi">
>;
export type GrammarEnrichment = Required<
  Pick<GrammarSeed, "structureJa" | "contrastJa" | "contrastVi" | "pitfallVi">
>;

export interface PilotLesson {
  dialogue: DialogueTurn[];
  /** By the generated vocabulary item's japanese. */
  vocabulary: Record<string, VocabularyEnrichment>;
  /** By the generated grammar item's pattern. */
  grammar: Record<string, GrammarEnrichment>;
  productionTasks: ProductionTask[];
  /**
   * The person the generated part of this lesson (examples, activities,
   * assessment prompts) addresses, when the pilot dialogue's counterpart
   * differs from the level default. Applied to this lesson only.
   */
  counterpart?: { ja: string; vi: string };
}

export const PILOT_LESSONS: Readonly<Record<string, PilotLesson>> = {
  "j5-w01-l01": J5_PILOT,
  "j4-w01-l01": J4_PILOT,
  "j3-w01-l01": J3_PILOT,
  "j2-w01-l01": J2_PILOT,
  "j1-w01-l01": J1_PILOT,
  ...J5_EXPANSION,
  ...J4_EXPANSION,
  ...J3_EXPANSION,
  ...J2_EXPANSION,
  ...J1_EXPANSION
};

/** By level code: kana the dialogue validator needs besides the shared readings. */
export const EXPANSION_READINGS: Readonly<Record<string, Readonly<Record<string, string>>>> = {
  J5: J5_READINGS,
  J4: J4_READINGS,
  J3: J3_READINGS,
  J2: J2_READINGS,
  J1: J1_READINGS
};

/**
 * The week a pilot lesson is generated from: the level week, with the pilot's
 * counterpart when it has one. Every other lesson (also the rest of the week)
 * gets the same week object back, so its content and hash do not change.
 */
export function pilotWeek(slug: string, week: WeekSeed): WeekSeed {
  const counterpart = PILOT_LESSONS[slug]?.counterpart;
  if (!counterpart) return week;
  return { ...week, counterpartRoleJa: counterpart.ja, counterpartRoleVi: counterpart.vi };
}

/** Extra study minutes: listening + shadowing the dialogue, and the two tasks. */
function pilotMinutes(pilot: PilotLesson): number {
  return Math.round(pilot.dialogue.length * 0.5 + pilot.productionTasks.length * 1.5);
}

/**
 * Returns the document unchanged (same object) for a regular lesson, and the
 * enriched pilot document otherwise. A pilot entry that names a word or a
 * grammar point the lesson does not have is a build error, so the content
 * cannot silently drift from the curriculum.
 */
export function applyPilotEnrichment(slug: string, document: LessonDocument): LessonDocument {
  const pilot = PILOT_LESSONS[slug];
  if (!pilot) return document;
  const words = new Set(document.vocabulary.map((word) => word.japanese));
  const patterns = new Set(document.grammar.map((item) => item.pattern));
  const unknown = [
    ...Object.keys(pilot.vocabulary).filter((key) => !words.has(key)),
    ...Object.keys(pilot.grammar).filter((key) => !patterns.has(key))
  ];
  if (unknown.length)
    throw new Error(`Pilot ${slug} enriches unknown items: ${unknown.join(", ")}`);
  const { analytics, ...rest } = document;
  return {
    ...rest,
    vocabulary: document.vocabulary.map((word) => ({
      ...word,
      ...pilot.vocabulary[word.japanese]
    })),
    grammar: document.grammar.map((item) => ({ ...item, ...pilot.grammar[item.pattern] })),
    dialogue: pilot.dialogue,
    productionTasks: pilot.productionTasks,
    analytics: { ...analytics, expectedMinutes: analytics.expectedMinutes + pilotMinutes(pilot) }
  };
}
