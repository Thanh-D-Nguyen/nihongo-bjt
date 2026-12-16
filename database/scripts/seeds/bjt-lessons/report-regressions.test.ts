import { describe, expect, it } from "vitest";

import { ALL_BJT_LESSON_UNITS } from "./levels/index.js";
import type { LessonActivity } from "./types.js";

// Regression checks for the kiokoto.com learner test report (issues #2, #3,
// #31-#33, #37, #41, #42). Each test pins one defect class across every
// generated lesson, not a single sample.

const activities: LessonActivity[] = ALL_BJT_LESSON_UNITS.flatMap(
  (unit) => unit.lessonContent.activities
);
const byType = (type: LessonActivity["questionType"]) =>
  activities.filter((a) => a.questionType === type);
const correctText = (a: LessonActivity) => a.options.find((o) => o.isCorrect)?.text ?? "";
const BLANK = "＿＿＿＿";
const GAP_TYPES = new Set(["best_expression", "fill_phrase", "context_match"]);
// Share of the answer's character bigrams that also occur in the text (punctuation ignored).
// Deliberately a different method from the generator's revealsLine().
const bigramOverlap = (answer: string, text: string) => {
  const strip = (value: string) => value.replace(/[。、！？「」\s]/gu, "");
  const line = strip(answer);
  // The stock closing よろしくお願いします sits in every email and says nothing about the answer.
  const haystack = strip(text).replaceAll("よろしくお願いします", "");
  // Content bigrams only: a pair of hiragana (ます, して) says nothing about meaning.
  const bigrams = Array.from({ length: Math.max(0, line.length - 1) }, (_, i) =>
    line.slice(i, i + 2)
  ).filter((bigram) => /[^\p{Script=Hiragana}ー]/u.test(bigram));
  // Too few content bigrams (今、確認しています) give no reliable ratio; exact copies of such
  // short lines are caught by the substring check instead.
  if (bigrams.length < 4) return 0;
  return bigrams.filter((bigram) => haystack.includes(bigram)).length / bigrams.length;
};
// Options of meaning/intent/nuance types are Vietnamese statements; their explanations
// quote the Japanese line instead, which the correct option's rationale also quotes.
const answerAnchor = (a: LessonActivity) => {
  if (!["reading_comprehension", "speaker_intent", "mini_case_inference"].includes(a.questionType))
    return correctText(a);
  const rationale = a.options.find((o) => o.isCorrect)?.rationaleVi ?? "";
  return /“([^”]+)”/u.exec(rationale)?.[1] ?? correctText(a);
};

describe("kiokoto report regressions in generated lesson activities", () => {
  it("#3 phrase questions show a blank and never reveal the correct answer in the stimulus", () => {
    // A reply question blanks the other person's answer to a line that is shown; that answer
    // naturally echoes the line (今日から… → こちらこそ…), so it is not a leak.
    const gapQuestions = activities.filter(
      (a) =>
        (GAP_TYPES.has(a.questionType) || a.stimulusText.includes(BLANK)) &&
        !(a.questionType === "role_response" && a.prompt.includes("返事"))
    );
    const leaks = gapQuestions
      .filter(
        (a) =>
          !a.stimulusText.includes(BLANK) ||
          a.stimulusText.includes(correctText(a).replace(/[。！？]$/u, "")) ||
          bigramOverlap(correctText(a), a.stimulusText) >= 0.6 ||
          bigramOverlap(correctText(a), a.scenarioJa) >= 0.6
      )
      .map((a) => a.id);
    expect(gapQuestions.length).toBeGreaterThan(800);
    expect(leaks).toEqual([]);
  });

  it("#3 the overlap check catches answers reworded in the scene or reply", () => {
    // Cases found by review, where the scene or reply restates the answer in other words.
    const cases: Array<[string, string]> = [
      ["確認に時間がかかっています。", "データ確認に時間がかかり、報告が遅れています。"],
      ["田中は席を外しています。", "担当者は席を外しています。"],
      ["三案件の納期が競合しています。", "三つの納期が競合しています。"],
      ["来客用の資料を準備します。", "来客用資料を準備し、十時までに受付へ届けます。"],
      ["火曜日は空いていますか。", "火曜日は午後なら空いています。"]
    ];
    for (const [answer, text] of cases)
      expect(bigramOverlap(answer, text)).toBeGreaterThanOrEqual(0.6);
    expect(bigramOverlap("おはようございます。", "初めまして、田中です。")).toBeLessThan(0.6);
  });

  it("#3 explanations name the correct option and have no '..' or mid-sentence capitals after 'vì'", () => {
    const bad = activities
      .filter(
        (a) => !a.explanationVi.includes(answerAnchor(a)) || /\.\.|vì \p{Lu}/u.test(a.explanationVi)
      )
      .map((a) => a.id);
    expect(bad).toEqual([]);
  });

  it("#31 every wrong option has its own rationale that names that option", () => {
    const bad: string[] = [];
    for (const a of activities) {
      const wrong = a.options.filter((o) => !o.isCorrect);
      if (new Set(wrong.map((o) => o.rationaleVi)).size !== wrong.length)
        bad.push(`${a.id}: shared rationale`);
      // A rationale names the option itself, or the Japanese line that option stands for.
      for (const o of wrong)
        if (
          !o.rationaleVi.includes(o.text) &&
          !/“[^”]*[ぁ-んァ-ン一-龯][^”]*”/u.test(o.rationaleVi)
        )
          bad.push(`${a.id}:${o.key}`);
    }
    expect(bad).toEqual([]);
  });

  it("#32 sentence_order shows three shuffled lines to order", () => {
    const bad = byType("sentence_order")
      .filter((a) => !["ア", "イ", "ウ"].every((mark) => a.stimulusText.includes(mark)))
      .map((a) => a.id);
    expect(byType("sentence_order").length).toBeGreaterThan(0);
    expect(bad).toEqual([]);
  });

  it("#33 error_correction shows a plain-form sentence that differs from the corrected answer", () => {
    const bad = byType("error_correction")
      .filter((a) => {
        const shown = /「([^」]+)」/u.exec(a.prompt)?.[1] ?? "";
        return (
          shown === "" ||
          a.stimulusText.includes(correctText(a)) ||
          /です|ます|でしょう|ございます|いただ|いかが/u.test(shown) ||
          // A two-kanji godan verb in す has no する form (見直す, not 見直する).
          /(見直|取消|引越|繰返|引出|取出)する/u.test(shown)
        );
      })
      .map((a) => a.id);
    expect(byType("error_correction").length).toBeGreaterThan(0);
    expect(bad).toEqual([]);
  });

  it("#2 J5 dialogues do not end every line with the same generic reply", () => {
    const j5 = ALL_BJT_LESSON_UNITS.filter((u) => u.levelCode === "J5");
    const generic = j5
      .flatMap((u) => u.lessonContent.activities)
      .filter((a) => a.stimulusText.includes("はい、わかりました。")).length;
    expect(generic).toBeLessThan(j5.length / 4);
  });

  it("#37 a week never repeats a question type on the same focus phrase", () => {
    const seen = new Map<string, string>();
    const repeats: string[] = [];
    for (const unit of ALL_BJT_LESSON_UNITS) {
      const week = `${unit.levelCode}-${unit.weekNumber}`;
      for (const a of unit.lessonContent.activities) {
        if (a.questionType === "sentence_order") continue;
        const key = `${week}|${a.questionType}|${correctText(a)}`;
        if (seen.has(key)) repeats.push(`${seen.get(key)} = ${a.id}`);
        else seen.set(key, a.id);
      }
    }
    expect(repeats).toEqual([]);
  });

  it("#41 explanations do not all end with one shared closing sentence", () => {
    const endings = new Map<string, number>();
    for (const a of activities) {
      const last =
        a.explanationVi
          .trim()
          .split(/(?<=\.)\s+/)
          .at(-1) ?? "";
      endings.set(last, (endings.get(last) ?? 0) + 1);
    }
    expect(Math.max(...endings.values())).toBeLessThan(activities.length / 10);
  });

  it("#42 lesson durations vary with content instead of three fixed values", () => {
    const durations = new Set(ALL_BJT_LESSON_UNITS.map((u) => u.estimatedDurationMin));
    expect(durations.size).toBeGreaterThan(5);
  });
});
