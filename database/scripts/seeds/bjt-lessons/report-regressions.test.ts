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
const GAP_TYPES = new Set(["best_expression", "fill_phrase", "context_match", "politeness_check"]);
// Questions that ask for a line or give its meaning; the line they are about.
const LINE_TYPES = new Set([
  ...GAP_TYPES,
  "error_correction",
  "reading_comprehension",
  "speaker_intent",
  "mini_case_inference",
  "role_response"
]);
const lineOf = (a: LessonActivity) =>
  ["reading_comprehension", "speaker_intent", "mini_case_inference", "role_response"].includes(
    a.questionType
  )
    ? (a.explanationVi.match(/“([^”]+)”/u)?.[1] ?? "")
    : correctText(a);
const strip = (value: string) => value.replace(/[。、！？「」\s]/gu, "");
// Share of the answer's character bigrams that also occur in the text (punctuation ignored).
const bigramOverlap = (answer: string, text: string) => {
  const line = strip(answer);
  const haystack = strip(text);
  // Content bigrams only: a pair of hiragana (ます, して) says nothing about meaning.
  const bigrams = Array.from({ length: Math.max(0, line.length - 1) }, (_, i) =>
    line.slice(i, i + 2)
  ).filter((bigram) => /[^\p{Script=Hiragana}ー]/u.test(bigram));
  // Too few content bigrams (今、確認しています) give no reliable ratio; exact copies of such
  // short lines are caught by the substring check instead.
  if (bigrams.length < 4) return 0;
  return bigrams.filter((bigram) => haystack.includes(bigram)).length / bigrams.length;
};
// Two-character pieces of kanji or katakana runs (公開価格 → 公開, 開価, 価格).
const contentWords = (value: string) =>
  (strip(value).match(/[\p{Script=Han}\p{Script=Katakana}ー]{2,}/gu) ?? []).flatMap((run) =>
    Array.from({ length: run.length - 1 }, (_, i) => run.slice(i, i + 2))
  );
// A shown text gives the answer away when it repeats a long chunk of it word for word, or
// most of its content words, or most of its content bigrams.
const givesAway = (answer: string, text: string) => {
  const line = strip(answer);
  const haystack = strip(text);
  for (let start = 0; start + 5 <= line.length; start += 1) {
    const chunk = line.slice(start, start + 5);
    if ((chunk.match(/[^\p{Script=Hiragana}ー]/gu) ?? []).length >= 2 && haystack.includes(chunk))
      return true;
  }
  // A long stock phrase (よろしくお願いします) printed next to the blank gives it away too.
  for (let start = 0; start + 10 <= line.length; start += 1) {
    const chunk = line.slice(start, start + 10);
    if (/[^\p{Script=Hiragana}ー]/u.test(chunk) && haystack.includes(chunk)) return true;
  }
  const words = contentWords(answer);
  const reused = words.filter((word) => haystack.includes(word)).length;
  if (reused >= 3 && reused / words.length >= 0.6) return true;
  return bigramOverlap(answer, text) >= 0.6;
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
          givesAway(correctText(a), `${a.stimulusText}\n${a.scenarioJa}`)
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
    // Cases from the fourth review: a long verbatim chunk or reused content words.
    cases.push(
      ["流出の有無は未確定であり、予断なく調査中です。", "情報流出の有無は未確定です。"],
      ["お客様の安全を最優先に、自主回収を決定いたしました。", "自主回収を決定し、説明します。"],
      ["十時までに受付へ届けます。", "資料を準備し、受付へ届けます。"],
      ["公開価格に差異を確認しました。", "価格の設定差異が公開前に見つかりました。"],
      ["原稿が承認されない限り、公開できません。", "原稿承認が遅れ、公開日が迫っています。"],
      ["どうぞよろしくお願いします。", "件名：ご挨拶\n＿＿＿＿\nよろしくお願いします。"]
    );
    for (const [answer, text] of cases) expect(givesAway(answer, text), answer).toBe(true);
    // Shared words alone are not a leak.
    expect(givesAway("おはようございます。", "初めまして、田中です。")).toBe(false);
    expect(givesAway("今、確認しています。", "先輩が入力作業の進み方を確認します。")).toBe(false);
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

  it("#32 sentence_order shows three shuffled lines whose answer is never the shown order", () => {
    const orders = byType("sentence_order");
    const bad = orders
      .filter(
        (a) =>
          !["ア", "イ", "ウ"].every((mark) => a.stimulusText.includes(mark)) ||
          correctText(a) === "ア → イ → ウ" ||
          !a.explanationVi.includes(correctText(a))
      )
      .map((a) => a.id);
    expect(orders.length).toBeGreaterThan(0);
    expect(bad).toEqual([]);
    // No answer order dominates, so guessing one order does not pay.
    const counts = new Map<string, number>();
    for (const a of orders) counts.set(correctText(a), (counts.get(correctText(a)) ?? 0) + 1);
    expect(Math.max(...counts.values()) / orders.length).toBeLessThan(0.35);
  });

  it("#32 the lines of a sentence_order question follow the answer in the explanation", () => {
    // The explanation lists the lines in the right order; mapping each label of the answer to
    // its shown line must give the same sequence.
    const bad = byType("sentence_order")
      .filter((a) => {
        const shown = new Map(
          a.stimulusText.split("\n").map((line) => [line.slice(0, 1), line.slice(2)])
        );
        const sequence = correctText(a)
          .split(" → ")
          .map((label) => `「${shown.get(label)}」`)
          .join("→");
        return !a.explanationJa.includes(sequence);
      })
      .map((a) => a.id);
    expect(bad).toEqual([]);
  });

  it("#33 register questions in memos, tables and reports show the line said aloud", () => {
    // Plain form is the normal style of a memo, table or report, so it is not marked wrong there.
    const plainWritten = new Set(["memo", "table", "report", "policy", "proposal"]);
    const bad = activities
      .filter(
        (a) =>
          (a.questionType === "error_correction" || a.questionType === "politeness_check") &&
          plainWritten.has(a.stimulusType)
      )
      .map((a) => a.id);
    expect(bad).toEqual([]);
  });

  it("politeness_check always offers a plain-form version of the answer", () => {
    const bad = byType("politeness_check")
      .filter((a) => !a.options.some((o) => !o.isCorrect && /thông thường/u.test(o.rationaleVi)))
      .map((a) => a.id);
    expect(bad).toEqual([]);
  });

  it("role_response always asks for the reply to a line that is shown", () => {
    const bad = byType("role_response")
      .filter((a) => !a.prompt.includes("返事") || a.stimulusText.includes("どう対応しますか"))
      .map((a) => a.id);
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

  it("#37 a lesson never repeats a question type on the same focus phrase", () => {
    // Report #37: questions were reused across lessons; each lesson needs its own questions.
    const repeats: string[] = [];
    for (const unit of ALL_BJT_LESSON_UNITS) {
      const seen = new Map<string, string>();
      for (const a of unit.lessonContent.activities) {
        if (a.questionType === "sentence_order") continue;
        const key = `${a.questionType}|${correctText(a)}`;
        if (seen.has(key)) repeats.push(`${seen.get(key)} = ${a.id}`);
        else seen.set(key, a.id);
      }
    }
    expect(repeats).toEqual([]);
  });

  it("#37 no two questions in a week ask for the same answer with the same text and choices", () => {
    // A review or checkpoint may come back to a lesson's line, but not as the same question
    // under another prompt or with the choices merely reshuffled. (The same blank with another
    // answer is a different question: the prompt names the meaning or purpose to find.)
    const seen = new Map<string, string>();
    const clones: string[] = [];
    for (const unit of ALL_BJT_LESSON_UNITS)
      for (const a of unit.lessonContent.activities) {
        const choices = a.options
          .map((o) => o.text)
          .sort()
          .join("|");
        const key = `${unit.levelCode}-${unit.weekNumber}|${a.stimulusText}|${choices}|${correctText(a)}`;
        if (seen.has(key)) clones.push(`${seen.get(key)} = ${a.id}`);
        else seen.set(key, a.id);
      }
    expect(clones).toEqual([]);
  });

  it("#32 an order question never starts its answer with a line that opens with a connective", () => {
    // ただし or 一方 refer back to an earlier line, so they cannot open a sequence of three.
    const connective =
      /^(ただし|一方|また|なお|しかし|そのため|そこで|それで|さらに|つまり|したがって|加えて)/u;
    const bad = byType("sentence_order").filter((a) => {
      const first = correctText(a).match(/[アイウ]/u)?.[0] ?? "";
      const line = a.stimulusText.split("\n").find((row) => row.startsWith(first)) ?? "";
      return connective.test(line.replace(/^[アイウ][：:．.\s]*/u, ""));
    });
    expect(bad.map((a) => a.id)).toEqual([]);
  });

  it("#32 order questions stay a small share of each week", () => {
    const perWeek = new Map<string, number>();
    for (const unit of ALL_BJT_LESSON_UNITS) {
      const key = `${unit.levelCode}-${unit.weekNumber}`;
      const count = unit.lessonContent.activities.filter(
        (a) => a.questionType === "sentence_order"
      ).length;
      perWeek.set(key, (perWeek.get(key) ?? 0) + count);
    }
    // Five a week; a week with few eligible lines (J2 week 3) runs out of other questions in
    // its review and checkpoint and needs up to four more.
    expect(Math.max(...perWeek.values())).toBeLessThanOrEqual(9);
    expect([...perWeek.values()].filter((count) => count > 5).length).toBeLessThanOrEqual(6);
    const total = [...perWeek.values()].reduce((sum, count) => sum + count, 0);
    expect(total / activities.length).toBeLessThan(0.13);
  });

  it("reading questions never mark as wrong a line the text itself states", () => {
    const bad = byType("reading_comprehension").filter((a) =>
      a.options
        .filter((o) => !o.isCorrect)
        .some((o) => {
          const line = o.rationaleVi.match(/“([^”]+)”\.?$/u)?.[1] ?? "";
          return (
            line.length > 0 && (a.stimulusText.includes(line) || givesAway(line, a.stimulusText))
          );
        })
    );
    expect(bad.map((a) => a.id)).toEqual([]);
  });

  it("usage-note questions cannot be answered by spotting a Japanese word in the line", () => {
    const bad = byType("mini_case_inference").filter((a) =>
      a.options.some((o) =>
        /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]|\b[A-Z]{2,}\b/u.test(o.text)
      )
    );
    expect(bad.map((a) => a.id)).toEqual([]);
  });

  it("#37 a lesson never asks a question already asked earlier in the week", () => {
    // Reviews and checkpoints go back over the week's lines (with a new set of choices) once
    // the week has no new question left; the five lessons each ask their own.
    const seen = new Set<string>();
    const repeats: string[] = [];
    for (const unit of ALL_BJT_LESSON_UNITS)
      for (const a of unit.lessonContent.activities) {
        const key = `${unit.levelCode}-${unit.weekNumber}|${a.questionType}|${a.stimulusText}|${a.prompt}|${correctText(a)}`;
        if (seen.has(key) && unit.unitOrder <= 5) repeats.push(a.id);
        seen.add(key);
      }
    expect(repeats).toEqual([]);
  });

  it("#37 a lesson never uses one line in two questions where one answers the other", () => {
    const bad: string[] = [];
    for (const unit of ALL_BJT_LESSON_UNITS) {
      if (unit.unitOrder > 5) continue;
      const lines = unit.lessonContent.activities
        .filter((a) => LINE_TYPES.has(a.questionType))
        .map(lineOf);
      if (new Set(lines).size !== lines.length) bad.push(unit.slug);
    }
    expect(bad).toEqual([]);
  });

  it("#37 an order question's explanation never answers a later question in a lesson", () => {
    const bad: string[] = [];
    for (const unit of ALL_BJT_LESSON_UNITS) {
      if (unit.unitOrder > 5) continue;
      const ordered = new Set<string>();
      for (const a of unit.lessonContent.activities) {
        if (a.questionType === "sentence_order")
          for (const row of a.stimulusText.split("\n"))
            ordered.add(row.replace(/^[アイウ][：:．.\s　]*/u, ""));
        if (
          (a.questionType === "speaker_intent" && ordered.has(lineOf(a))) ||
          (["best_expression", "fill_phrase", "politeness_check"].includes(a.questionType) &&
            ordered.has(correctText(a)))
        )
          bad.push(a.id);
      }
    }
    expect(bad).toEqual([]);
  });

  it("no scene line above a question names the purpose it asks for", () => {
    const bad = byType("speaker_intent").filter((a) =>
      a.scenarioVi.toLowerCase().includes(correctText(a).replace(/\.$/u, "").toLowerCase())
    );
    expect(bad.map((a) => a.id)).toEqual([]);
  });

  it("#37 a review never asks for the same line in two phrase or correction questions", () => {
    const bad: string[] = [];
    for (const unit of ALL_BJT_LESSON_UNITS) {
      if (unit.unitOrder !== 6) continue;
      const answers = unit.lessonContent.activities
        .filter((a) => GAP_TYPES.has(a.questionType) || a.questionType === "error_correction")
        .map(correctText);
      if (new Set(answers).size !== answers.length) bad.push(unit.slug);
    }
    expect(bad).toEqual([]);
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
