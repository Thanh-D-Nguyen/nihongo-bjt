import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { ALL_BJT_LESSON_UNITS } from "./levels/index.js";
import type { ProductionLessonUnit } from "./types.js";
import { validateBjtLessons } from "./validators/index.js";

// WEB-648 pilot: five w01-l01 lessons get the new lesson standard. Every other
// lesson must stay byte-identical (same contentHash as at start_head 7ef88b42),
// so the seed rewrites exactly five rows.
const startHashes: Record<string, string> = JSON.parse(
  readFileSync(new URL("./testdata/content-hashes-7ef88b42.json", import.meta.url), "utf8")
);
const PILOT_SLUGS = ["j5-w01-l01", "j4-w01-l01", "j3-w01-l01", "j2-w01-l01", "j1-w01-l01"];

type PilotContent = {
  dialogue?: Array<{
    speakerJa: string;
    speakerVi: string;
    voice: string;
    japanese: string;
    vietnamese: string;
    reading: string;
  }>;
  vocabulary: Array<{
    japanese: string;
    collocationJa?: string;
    collocationVi?: string;
    exampleJa?: string;
    exampleVi?: string;
  }>;
  grammar: Array<{
    pattern: string;
    structureJa?: string;
    contrastJa?: string;
    contrastVi?: string;
    pitfallVi?: string;
  }>;
  productionTasks?: Array<{ promptJa: string; promptVi: string; modelJa: string; modelVi: string }>;
};

const content = (unit: ProductionLessonUnit) => unit.lessonContent as unknown as PilotContent;
const bySlug = (slug: string) => {
  const unit = ALL_BJT_LESSON_UNITS.find((candidate) => candidate.slug === slug);
  expect(unit, slug).toBeTruthy();
  return unit!;
};
// The conjugated form of each lesson grammar point the dialogue must contain.
const GRAMMAR_IN_DIALOGUE: Record<string, string[]> = {
  "j5-w01-l01": ["です", "から来ました"],
  "j4-w01-l01": ["たことがあります", "ことになりました"],
  "j3-w01-l01": ["を担当しております", "ことになっております"],
  "j2-w01-l01": ["を担", "において"],
  "j1-w01-l01": ["を厭わ", "に越したことはない"]
};
const KANA = /^[぀-ヿ　-〿！-～ ー・、。！？「」（）…]+$/u;

describe("WEB-648 pilot lessons", () => {
  it("only the five pilot lessons change their contentHash", () => {
    const changed = ALL_BJT_LESSON_UNITS.filter(
      (unit) => startHashes[unit.slug] !== unit.contentHash
    ).map((unit) => unit.slug);
    expect(ALL_BJT_LESSON_UNITS).toHaveLength(Object.keys(startHashes).length);
    expect(changed.sort()).toEqual([...PILOT_SLUGS].sort());
  });

  it("each pilot lesson has an 8-12 turn two-voice dialogue with a kana reading per turn", () => {
    for (const slug of PILOT_SLUGS) {
      const dialogue = content(bySlug(slug)).dialogue ?? [];
      expect(dialogue.length, `${slug} dialogue turns`).toBeGreaterThanOrEqual(8);
      expect(dialogue.length, `${slug} dialogue turns`).toBeLessThanOrEqual(12);
      expect(new Set(dialogue.map((turn) => turn.speakerJa)).size, slug).toBe(2);
      expect(new Set(dialogue.map((turn) => turn.voice)), slug).toEqual(
        new Set(["female", "male"])
      );
      for (const [index, turn] of dialogue.entries()) {
        expect(turn.japanese.trim(), `${slug}[${index}]`).not.toBe("");
        expect(turn.vietnamese.trim(), `${slug}[${index}]`).not.toBe("");
        expect(turn.reading, `${slug}[${index}] reading`).toMatch(KANA);
        if (index > 0)
          expect(turn.speakerJa, `${slug}[${index}] alternates`).not.toBe(
            dialogue[index - 1]!.speakerJa
          );
      }
      // One speaker keeps one voice for the whole dialogue.
      const voices = new Map<string, string>();
      for (const turn of dialogue) {
        expect(voices.get(turn.speakerJa) ?? turn.voice, slug).toBe(turn.voice);
        voices.set(turn.speakerJa, turn.voice);
      }
    }
  });

  it("each pilot dialogue uses the lesson's vocabulary and grammar", () => {
    for (const slug of PILOT_SLUGS) {
      const lesson = content(bySlug(slug));
      const script = (lesson.dialogue ?? []).map((turn) => turn.japanese).join("");
      const usedWords = lesson.vocabulary.filter((word) => script.includes(word.japanese));
      expect(usedWords.length, `${slug} vocabulary in dialogue`).toBeGreaterThanOrEqual(4);
      for (const form of GRAMMAR_IN_DIALOGUE[slug] ?? [])
        expect(script, `${slug} uses ${form}`).toContain(form);
    }
  });

  it("each pilot lesson enriches all six words, both grammar points and has two production tasks", () => {
    for (const slug of PILOT_SLUGS) {
      const lesson = content(bySlug(slug));
      expect(lesson.vocabulary, slug).toHaveLength(6);
      for (const word of lesson.vocabulary) {
        for (const field of ["collocationJa", "collocationVi", "exampleJa", "exampleVi"] as const)
          expect(word[field]?.trim(), `${slug} ${word.japanese}.${field}`).toBeTruthy();
        // The collocation and the example both use the word (a verb by its stem).
        const stem = word.japanese.replace(/る$/u, "");
        expect(word.collocationJa, `${slug} ${word.japanese} collocation`).toContain(stem);
        expect(word.exampleJa, `${slug} ${word.japanese} example`).toContain(stem);
      }
      expect(lesson.grammar, slug).toHaveLength(2);
      for (const item of lesson.grammar)
        for (const field of ["structureJa", "contrastJa", "contrastVi", "pitfallVi"] as const)
          expect(item[field]?.trim(), `${slug} ${item.pattern}.${field}`).toBeTruthy();
      const tasks = lesson.productionTasks ?? [];
      expect(tasks, `${slug} production tasks`).toHaveLength(2);
      for (const task of tasks)
        for (const field of ["promptJa", "promptVi", "modelJa", "modelVi"] as const)
          expect(task[field].trim(), `${slug} ${field}`).not.toBe("");
    }
  });

  it("the validator rejects a pilot dialogue that is too short or has a single voice", () => {
    const pilot = bySlug("j5-w01-l01");
    const lesson = content(pilot);
    const broken = {
      ...pilot,
      lessonContent: {
        ...pilot.lessonContent,
        dialogue: (lesson.dialogue ?? []).slice(0, 7).map((turn) => ({ ...turn, voice: "female" }))
      }
    } as ProductionLessonUnit;
    const codes = validateBjtLessons([broken]).errors.map((issue) => issue.code);
    expect(codes).toContain("PILOT_DIALOGUE_TURNS");
    expect(codes).toContain("PILOT_DIALOGUE_VOICES");
  });

  it("the validator rejects a pilot turn without a kana reading and an incomplete enrichment", () => {
    const pilot = bySlug("j3-w01-l01");
    const lesson = content(pilot);
    const broken = {
      ...pilot,
      lessonContent: {
        ...pilot.lessonContent,
        dialogue: (lesson.dialogue ?? []).map((turn, index) =>
          index === 0 ? { ...turn, reading: turn.japanese } : turn
        ),
        vocabulary: lesson.vocabulary.map((word, index) =>
          index === 0 ? { ...word, exampleJa: undefined } : word
        ),
        productionTasks: (lesson.productionTasks ?? []).slice(0, 1)
      }
    } as ProductionLessonUnit;
    const codes = validateBjtLessons([broken]).errors.map((issue) => issue.code);
    expect(codes).toContain("PILOT_DIALOGUE_READING");
    expect(codes).toContain("PILOT_VOCABULARY_ENRICHMENT");
    expect(codes).toContain("PILOT_PRODUCTION_TASKS");
  });
});
