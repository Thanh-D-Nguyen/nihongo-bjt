import { describe, expect, it } from "vitest";

import { ALL_BJT_LESSON_UNITS } from "../levels/index.js";
import type { ProductionLessonUnit } from "../types.js";
import { validateBjtLessons } from "./index.js";
import { validatePilotContent } from "./pilot-content-validator.js";

const unit = (slug: string) => ALL_BJT_LESSON_UNITS.find((item) => item.slug === slug)!;
const pilot = unit("j5-w01-l01");
const lesson = pilot.lessonContent;
const dialogue = lesson.dialogue!;
const tasks = lesson.productionTasks!;

// Exercise malformed JSON through the same validation chain as the seed.
function codes(changes: Record<string, unknown>) {
  const broken = { ...pilot, lessonContent: { ...lesson, ...changes } } as ProductionLessonUnit;
  return validateBjtLessons([broken]).errors.map(({ code }) => code);
}

function changeTurn(changes: Record<string, unknown>, index = 0) {
  return { dialogue: dialogue.map((turn, i) => (i === index ? { ...turn, ...changes } : turn)) };
}

describe("pilot content validation", () => {
  it.each(["j5", "j4", "j3", "j2", "j1"])(
    "requires enrichment on the designated %s slug",
    (level) => {
      const designated = unit(level + "-w01-l01");
      const plain = unit(level + "-w01-l02");
      const stripped = { ...designated, lessonContent: plain.lessonContent };
      expect(validatePilotContent([plain])).toEqual([]);
      expect(validatePilotContent([stripped]).map(({ code }) => code)).toEqual(
        expect.arrayContaining([
          "PILOT_DIALOGUE_TURNS",
          "PILOT_PRODUCTION_TASKS",
          "PILOT_VOCABULARY_ENRICHMENT",
          "PILOT_GRAMMAR_ENRICHMENT"
        ])
      );
    }
  );

  it("reports a missing lesson document before the curriculum checks traverse it", () => {
    const broken = { ...pilot, lessonContent: null } as unknown as ProductionLessonUnit;
    expect(validateBjtLessons([broken]).errors.map(({ code }) => code)).toContain("PILOT_CONTENT");
  });

  it("rejects a token reading for a long kanji phrase", () => {
    expect(codes(changeTurn({ japanese: "技術開発部長", reading: "あ" }))).toContain(
      "PILOT_DIALOGUE_READING"
    );
  });

  it.each([
    ["3です。", "さんです。", "です。"],
    ["3つあります。", "みっつあります。", "つあります。"],
    ["２人です。", "ふたりです。", "にんです。"],
    ["資料は3枚です。", "しりょうはさんまいです。", "しりょうはまいです。"],
    ["会議は15時です。", "かいぎはじゅうごじです。", "かいぎはじです。"],
    ["会議は15時です。", "かいぎはじゅうごじです。", "かいぎはごじです。"],
    ["09時05分です。", "くじごふんです。", "くじふんです。"],
    ["4時30分です。", "よじさんじゅっぷんです。", "よじぷんです。"],
    ["合計は800円です。", "ごうけいははっぴゃくえんです。", "ごうけいはえんです。"]
  ])("requires the complete numeric reading of %s (case %#)", (japanese, complete, partial) => {
    expect(codes(changeTurn({ japanese, reading: complete }))).not.toContain(
      "PILOT_DIALOGUE_READING"
    );
    expect(codes(changeTurn({ japanese, reading: partial }))).toContain("PILOT_DIALOGUE_READING");
  });

  it.each([null, false, 42, "invalid", [], {}, { options: [null] }])(
    "reports a malformed activity without losing valid rows (case %#)",
    (value) => {
      const activities = lesson.activities.map((row, i) => (i === 1 ? value : row));
      const broken = { ...pilot, lessonContent: { ...lesson, activities } } as ProductionLessonUnit;
      const validate = () => validateBjtLessons([broken]);
      expect(validate).not.toThrow();
      const report = validate();
      expect(report.errors).toContainEqual({
        severity: "error",
        code: "INVALID_ACTIVITY",
        message: expect.stringContaining("activities[1]"),
        level: pilot.levelCode,
        seedKey: pilot.seedKey
      });
      expect(report.levels[pilot.levelCode]?.exerciseCount).toBe(activities.length - 1);
    }
  );

  it("still checks partial enrichment on a regular lesson", () => {
    const plain = unit("j5-w01-l02");
    const vocabulary = plain.lessonContent.vocabulary.map((word) => ({
      ...word,
      exampleJa: "例です。"
    }));
    const partial = { ...plain, lessonContent: { ...plain.lessonContent, vocabulary } };
    expect(validatePilotContent([partial]).map(({ code }) => code)).toContain(
      "PILOT_DIALOGUE_TURNS"
    );
  });

  it.each([
    ["dialogue", "invalid", "PILOT_DIALOGUE_TURNS"],
    ["dialogue", [null, ...dialogue.slice(1)], "PILOT_DIALOGUE_TEXT"],
    ["productionTasks", {}, "PILOT_PRODUCTION_TASKS"],
    ["productionTasks", [tasks[0], null], "PILOT_PRODUCTION_TASKS"],
    ["grammar", null, "PILOT_GRAMMAR_ENRICHMENT"],
    ["grammar", [[], lesson.grammar[1]], "PILOT_GRAMMAR_ENRICHMENT"],
    ["vocabulary", "invalid", "PILOT_VOCABULARY_ENRICHMENT"],
    ["vocabulary", [null, ...lesson.vocabulary.slice(1)], "PILOT_VOCABULARY_ENRICHMENT"]
  ] as const)("reports malformed %s without throwing (%#)", (field, value, expected) => {
    expect(codes({ [field]: value })).toContain(expected);
  });

  it.each(["あ", "・", "ー", "おはよう", "おはようございません。", "おはようございますabc", null])(
    "rejects a non-kana, incomplete or mismatched reading %s",
    (reading) => {
      expect(codes(changeTurn({ reading }))).toContain("PILOT_DIALOGUE_READING");
    }
  );

  it.each([
    "おはようございます。のかたですか。",
    "おはようございます。しんにゅうしゃいんのかたです。"
  ])("requires the kanji reading and unchanged kana ending %s", (reading) => {
    expect(codes(changeTurn({ reading }, 1))).toContain("PILOT_DIALOGUE_READING");
  });

  it.each([
    { japanese: "hello" },
    { vietnamese: "こんにちは" },
    { vietnamese: "はい a" },
    { speakerJa: "staff" },
    { speakerVi: "社員" },
    { japanese: "日本語 chào" }
  ])("checks the script of each turn field %j", (change) => {
    expect(codes(changeTurn(change))).toContain("PILOT_DIALOGUE_TEXT");
  });

  it("rejects a changed Vietnamese role for a returning speaker", () => {
    expect(codes(changeTurn({ speakerVi: "Trưởng phòng" }, 2))).toContain(
      "PILOT_DIALOGUE_SPEAKERS"
    );
  });

  it("rejects a Vietnamese label shared by both speakers", () => {
    expect(
      codes({ dialogue: dialogue.map((turn) => ({ ...turn, speakerVi: "Nhân viên" })) })
    ).toContain("PILOT_DIALOGUE_SPEAKERS");
  });

  it("rejects a returning speaker changing voice", () => {
    expect(codes(changeTurn({ voice: "male" }, 2))).toContain("PILOT_DIALOGUE_VOICES");
  });

  it.each([{ modelJa: "abc" }, { modelVi: "はい" }, { promptJa: "123" }, { promptVi: "…" }])(
    "checks the script of each production field %j",
    (change) => {
      expect(codes({ productionTasks: [{ ...tasks[0], ...change }, tasks[1]] })).toContain(
        "PILOT_PRODUCTION_TASKS"
      );
    }
  );

  it.each([{ exampleJa: "ABC" }, { collocationVi: "仕事" }])("checks vocabulary %j", (change) => {
    expect(
      codes({ vocabulary: [{ ...lesson.vocabulary[0], ...change }, ...lesson.vocabulary.slice(1)] })
    ).toContain("PILOT_VOCABULARY_ENRICHMENT");
  });

  it.each([{ structureJa: "abc" }, { pitfallVi: "です" }])("checks grammar %j", (change) => {
    expect(codes({ grammar: [{ ...lesson.grammar[0], ...change }, lesson.grammar[1]] })).toContain(
      "PILOT_GRAMMAR_ENRICHMENT"
    );
  });
});
