import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { ALL_BJT_LESSON_UNITS } from "./levels/index.js";
import { PILOT_LESSONS } from "./pilot/index.js";
import { stableContentHash } from "./shared/id-factory.js";
import type { ProductionLessonUnit } from "./types.js";
import { validateBjtLessons } from "./validators/index.js";

// WEB-648 pilot: five w01-l01 lessons get the new lesson standard. Every other
// lesson must stay byte-identical (same contentHash as at start_head 7ef88b42)
// until its enrichment is written, so the seed rewrites exactly the enriched rows.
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
// Match a complete form in each context. In particular, 担当する is not 担う.
const TARGETS: Record<string, { dialogue: string; example: string; model: string; task: number }> =
  {
    "～です": { task: 1, dialogue: "グエンです", example: "です。", model: "ランです" },
    "～から来ました": {
      task: 0,
      dialogue: "から来ました",
      example: "から来ました",
      model: "から来ました"
    },
    "～たことがあります": {
      task: 0,
      dialogue: "たことがあります",
      example: "たことがあります",
      model: "たことがあります"
    },
    "～ことになりました": {
      task: 1,
      dialogue: "ことになりました",
      example: "ことになりました",
      model: "ことになりました"
    },
    "～を担当しております": {
      task: 0,
      dialogue: "を担当しております",
      example: "を担当しております",
      model: "を担当しております"
    },
    "～ことになっております": {
      task: 1,
      dialogue: "ことになっております",
      example: "ことになっております",
      model: "ことになっております"
    },
    "～を担う": { task: 0, dialogue: "を担います", example: "を担う", model: "を担います" },
    "～において": { task: 1, dialogue: "において", example: "における", model: "において" },
    "～を厭わない": {
      task: 1,
      dialogue: "を厭いません",
      example: "を厭わない",
      model: "を厭いません"
    },
    "～に越したことはない": {
      task: 0,
      dialogue: "に越したことはありません",
      example: "に越したことはない",
      model: "に越したことはありません"
    }
  };
const KANA = /^[぀-ヿ　-〿！-～ ー・、。！？「」（）…]+$/u;

/**
 * WEB-655 and WEB-656 took six texts of the fifth lesson out of reviews and
 * checkpoints. With exactly those put back they must still hash to the baseline,
 * so nothing else in them changed. Lessons are compared as they are. What the
 * weekly texts say is tested for all 144 documents in bjt-lessons.test.ts.
 */
const hashBeforeWeeklyTexts = (unit: ProductionLessonUnit) => {
  if (unit.unitType === "lesson") return unit.contentHash;
  const fifth = bySlug(unit.slug.replace(/(?:review|checkpoint)$/u, "l05")).lessonContent;
  const { contentHash: _contentHash, ...base } = unit;
  const now = unit.lessonContent;
  const lessonContent = {
    ...now,
    learningObjectives: now.learningObjectives.with(1, fifth.learningObjectives[1]!),
    workplaceScenario: {
      ...now.workplaceScenario,
      goalVi: fifth.workplaceScenario.goalVi,
      contextVi: fifth.workplaceScenario.contextVi
    },
    knowledgePoints: now.knowledgePoints.with(0, fifth.knowledgePoints[0]!),
    // The usage note was dropped, the other five were reworded.
    nuanceNotesVi: [fifth.nuanceNotesVi[0]!, ...now.nuanceNotesVi],
    summaryVi: now.summaryVi.with(0, fifth.summaryVi[0]!)
  };
  return stableContentHash({ ...base, lessonContent });
};

describe("WEB-648 pilot lessons", () => {
  it("every contentHash is the hash of its own document", () => {
    // The seed skips a row whose hash is unchanged, so a wrong one would lose updates.
    const wrong = ALL_BJT_LESSON_UNITS.filter(
      ({ contentHash, ...document }) => contentHash !== stableContentHash(document)
    );
    expect(ALL_BJT_LESSON_UNITS).toHaveLength(504);
    expect(wrong.map((unit) => unit.slug)).toEqual([]);
  });

  it("only the enriched lessons change their contentHash", () => {
    const changed = ALL_BJT_LESSON_UNITS.filter(
      (unit) => startHashes[unit.slug] !== hashBeforeWeeklyTexts(unit)
    ).map((unit) => unit.slug);
    expect(ALL_BJT_LESSON_UNITS).toHaveLength(Object.keys(startHashes).length);
    expect(changed.sort()).toEqual(Object.keys(PILOT_LESSONS).sort());
    expect(changed).toEqual(expect.arrayContaining(PILOT_SLUGS));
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
      const lines = (lesson.dialogue ?? []).map((turn) => turn.japanese);
      const usedWords = lesson.vocabulary.filter((word) =>
        lines.some((line) => line.includes(word.japanese))
      );
      expect(usedWords.length, `${slug} vocabulary in dialogue`).toBe(6);
      for (const { pattern, structureJa } of lesson.grammar) {
        const forms = TARGETS[pattern]!;
        expect(
          lines.some((line) => line.includes(forms.dialogue)),
          `${slug} dialogue ${pattern}`
        ).toBe(true);
        expect(structureJa?.split("例：")[1] ?? "", `${slug} example ${pattern}`).toContain(
          forms.example
        );
        expect(lesson.productionTasks?.[forms.task]?.modelJa, `${slug} model ${pattern}`).toContain(
          forms.model
        );
      }
    }
  });

  it("does not count 担当する or a bare stem as 担う", () => {
    const forms = TARGETS["～を担う"]!;
    for (const text of ["営業を担当する", "営業を担当します", "営業を担"]) {
      for (const form of [forms.dialogue, forms.example, forms.model])
        expect(text).not.toContain(form);
    }
  });

  it("addresses the J1 pilot assessments and explanations to the section chief", () => {
    const lesson = bySlug("j1-w01-l01").lessonContent;
    expect(JSON.stringify(lesson)).not.toMatch(/執行役員|giám đốc điều hành/iu);
    const prompts = lesson.activities.filter(
      (activity) => activity.questionType === "politeness_check"
    );
    expect(prompts).toHaveLength(2);
    for (const activity of prompts) {
      expect(activity.prompt).toContain("課長に対して");
      expect(activity.promptVi).toContain("trưởng ban");
      expect(activity.explanationVi).toContain("trưởng ban");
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
