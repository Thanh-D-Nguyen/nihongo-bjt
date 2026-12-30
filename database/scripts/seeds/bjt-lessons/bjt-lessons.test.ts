import { describe, expect, it } from "vitest";

import { ALL_BJT_LESSON_UNITS } from "./levels/index.js";
import { seedUnits, selectUnits } from "./seed-service.js";
import type { ExistingLessonRecord, LessonSeedStore, SeedOptions } from "./seed-service.js";
import { BJT_LEVELS } from "./types.js";
import type { ProductionLessonUnit } from "./types.js";
import { validateBjtLessons } from "./validators/index.js";

class FakeLessonSeedStore implements LessonSeedStore {
  readonly lessons = new Map<string, ExistingLessonRecord>();
  readonly learnerProgress = new Map([["learner-1", { completed: 17, lastUnit: "legacy-unit" }]]);
  findCalls = 0;
  writeCalls = 0;

  async findBySlugs(slugs: string[]) {
    this.findCalls += 1;
    return slugs.flatMap((slug) => this.lessons.get(slug) ?? []);
  }

  async writeBatch(units: ProductionLessonUnit[]) {
    this.writeCalls += 1;
    for (const unit of units)
      this.lessons.set(unit.slug, { id: unit.id, slug: unit.slug, contentHash: unit.contentHash });
  }
}

const allOptions: SeedOptions = { dryRun: false };

const weeklyUnits = () => {
  const units = ALL_BJT_LESSON_UNITS.filter((unit) => unit.unitType !== "lesson");
  expect(units).toHaveLength(144);
  return units;
};

/** The five lessons of the week that a review or checkpoint closes, in order. */
const lessonsOfWeek = (unit: ProductionLessonUnit) => {
  const lessons = ALL_BJT_LESSON_UNITS.filter(
    (other) =>
      other.unitType === "lesson" &&
      other.levelCode === unit.levelCode &&
      other.weekNumber === unit.weekNumber
  );
  expect(lessons, unit.slug).toHaveLength(5);
  return lessons;
};

describe("production BJT lesson curriculum", () => {
  it("contains a complete, validated 12-week curriculum for every canonical level", () => {
    const report = validateBjtLessons(ALL_BJT_LESSON_UNITS);
    expect(report.errors).toEqual([]);
    expect(report.warnings).toEqual([]);
    expect(ALL_BJT_LESSON_UNITS).toHaveLength(504);
    for (const level of BJT_LEVELS) {
      expect(report.levels[level]).toMatchObject({
        weeks: 12,
        coreLessons: 60,
        reviews: 12,
        checkpoints: 12,
        totalLearningUnits: 84,
        exerciseCount: 516
      });
      expect(report.levels[level]?.answerDistribution).toEqual({
        A: 129,
        B: 129,
        C: 129,
        D: 129
      });
    }
  }, 20_000);

  it("uses stable unique identifiers, slugs, valid prerequisites, explanations, and no placeholders", () => {
    expect(new Set(ALL_BJT_LESSON_UNITS.map((unit) => unit.id)).size).toBe(504);
    expect(new Set(ALL_BJT_LESSON_UNITS.map((unit) => unit.slug)).size).toBe(504);
    const keys = new Set(ALL_BJT_LESSON_UNITS.map((unit) => unit.seedKey));
    for (const unit of ALL_BJT_LESSON_UNITS) {
      expect(unit.lessonContent.learningObjectives.length).toBeGreaterThanOrEqual(2);
      expect(unit.prerequisiteKeys.every((key) => keys.has(key))).toBe(true);
      expect(JSON.stringify(unit).toLowerCase()).not.toMatch(/todo|tbd|placeholder|sample content/);
      for (const activity of unit.lessonContent.activities) {
        expect(activity.explanationVi.length).toBeGreaterThan(90);
        expect(activity.options.filter((option) => option.isCorrect)).toHaveLength(1);
        if (activity.audioAssetStatus === "tts_ready") {
          expect(activity.audioScript).toBeTruthy();
          expect(activity.audioProvider).toBe("browser_tts");
          expect(activity.audioUrl).toBeNull();
          expect(activity.audioVersion).toBe("tts-v1");
        }
      }
    }
    for (const level of BJT_LEVELS)
      expect(
        ALL_BJT_LESSON_UNITS.filter((unit) => unit.levelCode === level)
          .flatMap((unit) => unit.lessonContent.activities)
          .filter((activity) => activity.audioAssetStatus === "tts_ready").length
      ).toBeGreaterThan(0);
  });

  it("a review and a checkpoint list the week's five expressions as their focus", () => {
    for (const slug of ["j5-w01-review", "j5-w01-checkpoint"]) {
      const unit = ALL_BJT_LESSON_UNITS.find((candidate) => candidate.slug === slug);
      expect(unit?.lessonContent.knowledgePoints, slug).toEqual([
        "Ôn tập tuần 1: “chào buổi sáng”, “rất hân hạnh, tôi là Nguyễn”, “tôi đến từ Việt Nam”, “từ hôm nay mong anh/chị giúp đỡ”, “tôi xin phép về trước”.",
        "Kênh giao tiếp: hội thoại; quan hệ: tiền bối – hậu bối.",
        "Văn phong mục tiêu của J5: câu ngắn, です／ます rõ ràng; xác nhận trực tiếp nhưng mềm."
      ]);
    }
  });

  it("no review or checkpoint repeats the focus of one lesson", () => {
    const focusOf = (unit: ProductionLessonUnit) => unit.lessonContent.knowledgePoints[0] ?? "";
    const meaningOf = (unit: ProductionLessonUnit) =>
      /^Trọng tâm: \S.*? \((.+)\)\.$/u.exec(focusOf(unit))?.[1] ?? "";
    for (const unit of weeklyUnits()) {
      const meanings = lessonsOfWeek(unit).map(meaningOf);
      expect(meanings.filter(Boolean), unit.slug).toHaveLength(5);
      // The whole line, so no label or sentence of one lesson can stand beside the list.
      expect(focusOf(unit), unit.slug).toBe(
        `Ôn tập tuần ${unit.weekNumber}: ${meanings.map((meaning) => `“${meaning}”`).join(", ")}.`
      );
      // Also in words, should the expected line above ever be rewritten.
      expect(focusOf(unit), unit.slug).not.toContain("Trọng tâm");
      for (const { titleJa } of lessonsOfWeek(unit))
        expect(focusOf(unit), unit.slug).not.toContain(titleJa.slice(titleJa.indexOf("：") + 1));
    }
  });

  it("a review and a checkpoint state the goals of the whole week", () => {
    for (const slug of ["j5-w01-review", "j5-w01-checkpoint"]) {
      const unit = ALL_BJT_LESSON_UNITS.find((candidate) => candidate.slug === slug)!;
      const { learningObjectives, workplaceScenario, summaryVi } = unit.lessonContent;
      expect(learningObjectives, slug).toEqual([
        "Chào, tự giới thiệu và kết thúc trao đổi ngắn đúng thời điểm.",
        "Nhận biết và sử dụng 5 câu của tuần 1 đúng vai trò, kênh giao tiếp và mức độ lịch sự.",
        "Tổng hợp kiến thức tuần 1 dưới áp lực ngữ cảnh gần với BJT."
      ]);
      expect(workplaceScenario.goalVi, slug).toBe(
        "chào, tự giới thiệu và kết thúc trao đổi ngắn đúng thời điểm"
      );
      expect(workplaceScenario.contextVi, slug).toBe(
        "Nhân viên mới người Việt chào mọi người trong phòng ban vào ngày đầu. Trọng tâm của bài: tổng hợp chủ đề “Chào hỏi tại nơi làm việc”."
      );
      expect(summaryVi, slug).toEqual([
        "Nắm được mục đích và sắc thái của 5 câu trong tuần 1.",
        "Phân biệt lựa chọn phù hợp trong chủ đề “Chào hỏi tại nơi làm việc”.",
        "Có thể xác nhận trách nhiệm và bước tiếp theo mà không làm mất thể diện của đối phương."
      ]);
    }
  });

  it("no review or checkpoint takes a goal or summary from one lesson", () => {
    for (const unit of weeklyUnits()) {
      const { learningObjectives, workplaceScenario, summaryVi } = unit.lessonContent;
      const texts = [
        ...learningObjectives,
        workplaceScenario.goalVi,
        workplaceScenario.contextVi,
        ...summaryVi
      ];
      for (const lesson of lessonsOfWeek(unit)) {
        const from = lesson.lessonContent;
        const sentence = lesson.titleJa.slice(lesson.titleJa.indexOf("：") + 1);
        expect(texts.join("\n"), unit.slug).not.toContain(sentence);
        for (const own of [
          from.learningObjectives[1],
          from.workplaceScenario.goalVi,
          from.workplaceScenario.contextVi,
          from.summaryVi[0]
        ])
          expect(texts, unit.slug).not.toContain(own);
      }
      // What stands there instead is the week's own objective, theme and number.
      const theme = unit.titleVi.slice(0, unit.titleVi.lastIndexOf(": "));
      const scene = unit.lessonContent.activities[0]!.scenarioVi;
      expect(learningObjectives[1], unit.slug).toBe(
        `Nhận biết và sử dụng 5 câu của tuần ${unit.weekNumber} đúng vai trò, kênh giao tiếp và mức độ lịch sự.`
      );
      expect(`${workplaceScenario.goalVi}.`.toLowerCase(), unit.slug).toBe(
        learningObjectives[0]!.toLowerCase()
      );
      expect(workplaceScenario.contextVi, unit.slug).toBe(
        `${scene} Trọng tâm của bài: tổng hợp chủ đề “${theme}”.`
      );
      expect(summaryVi[0], unit.slug).toBe(
        `Nắm được mục đích và sắc thái của 5 câu trong tuần ${unit.weekNumber}.`
      );
    }
  });

  it("a review or checkpoint shows a usage note only beside its sentence", () => {
    for (const unit of weeklyUnits()) {
      const { examples, nuanceNotesVi } = unit.lessonContent;
      const lessonNotes = lessonsOfWeek(unit).map((lesson) => lesson.lessonContent.nuanceNotesVi);
      for (const [note] of lessonNotes) expect(nuanceNotesVi, unit.slug).not.toContain(note);
      // The two notes on business Japanese in general stay, and so does the note of the example.
      expect(nuanceNotesVi, unit.slug).toHaveLength(2);
      expect(nuanceNotesVi, unit.slug).toEqual(lessonNotes[4]!.slice(1));
      expect(examples[0]?.noteVi, unit.slug).toBe(lessonNotes[4]![0]);
    }
  });

  it("filters by level and week without disturbing curriculum order", () => {
    const selected = selectUnits(ALL_BJT_LESSON_UNITS, { dryRun: true, level: "J3", week: 4 });
    expect(selected).toHaveLength(7);
    expect(selected.map((unit) => unit.unitOrder)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(selected.map((unit) => unit.sortOrder)).toEqual([22, 23, 24, 25, 26, 27, 28]);
    expect(selected.map((unit) => unit.unitType)).toEqual([
      "lesson",
      "lesson",
      "lesson",
      "lesson",
      "lesson",
      "review",
      "checkpoint"
    ]);
  });

  it("is idempotent and never creates duplicate rows on rerun", async () => {
    const store = new FakeLessonSeedStore();
    const j5 = selectUnits(ALL_BJT_LESSON_UNITS, { dryRun: false, level: "J5" });
    const first = await seedUnits(store, j5, allOptions);
    const second = await seedUnits(store, j5, allOptions);
    expect(first).toMatchObject({ created: 84, updated: 0, skipped: 0, failed: 0 });
    expect(second).toMatchObject({ created: 0, updated: 0, skipped: 84, failed: 0 });
    expect(store.lessons.size).toBe(84);
  });

  it("performs no database read/write in dry-run mode", async () => {
    const store = new FakeLessonSeedStore();
    const stats = await seedUnits(store, ALL_BJT_LESSON_UNITS, {
      dryRun: true,
      level: "J2",
      week: 8
    });
    expect(stats).toMatchObject({
      selected: 7,
      created: 0,
      updated: 0,
      skipped: 0,
      failed: 0,
      dryRun: true
    });
    expect(store.findCalls).toBe(0);
    expect(store.writeCalls).toBe(0);
  });

  it("preserves learner progress while content is seeded", async () => {
    const store = new FakeLessonSeedStore();
    const before = structuredClone(store.learnerProgress.get("learner-1"));
    await seedUnits(
      store,
      selectUnits(ALL_BJT_LESSON_UNITS, { dryRun: false, level: "J4", week: 2 }),
      allOptions
    );
    expect(store.learnerProgress.get("learner-1")).toEqual(before);
  });
});
