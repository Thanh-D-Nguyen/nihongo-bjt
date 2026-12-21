import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { J1_DATA } from "./bjt-questions/j1.js";
import { J1PLUS_DATA } from "./bjt-questions/j1plus.js";
import { J2_DATA } from "./bjt-questions/j2.js";
import { J3_DATA } from "./bjt-questions/j3.js";
import { J4_DATA } from "./bjt-questions/j4.js";
import { J5_DATA } from "./bjt-questions/j5.js";

const here = dirname(fileURLToPath(import.meta.url));
const seedsDir = resolve(here, "..");
const readSeed = (path: string) => readFileSync(resolve(seedsDir, path), "utf8");

type Option = { isCorrect: boolean; text: string };

/** The correct option is longer than every wrong option. */
function correctIsStrictlyLongest(options: Option[]): boolean {
  const correct = options.find((o) => o.isCorrect);
  if (!correct) return false;
  return options.every((o) => o.isCorrect || [...o.text].length < [...correct.text].length);
}

/** Rows of the VALUES list that a migration names `AS v(<columns>)`, as strings (SQL literals unquoted). */
function sqlValues(sql: string, columns: string, alias = "v"): string[][] {
  const end = sql.indexOf(`) AS ${alias}(${columns})`);
  if (end < 0) throw new Error(`no VALUES list for ${columns}`);
  const start = sql.lastIndexOf("(VALUES", end) + "(VALUES".length;
  const body = sql.slice(start, end);
  const rows: string[][] = [];
  let row: string[] | null = null;
  let i = 0;
  while (i < body.length) {
    const ch = body[i];
    if (ch === "'") {
      let value = "";
      i++;
      while (i < body.length) {
        if (body[i] === "'" && body[i + 1] === "'") {
          value += "'";
          i += 2;
        } else if (body[i] === "'") {
          i++;
          break;
        } else {
          value += body[i++];
        }
      }
      row!.push(value);
    } else if (ch === "(" && row === null) {
      row = [];
      i++;
    } else if (ch === ")" && row !== null) {
      rows.push(row);
      row = null;
      i++;
    } else if (row !== null && /[A-Za-z0-9-]/.test(ch)) {
      let token = "";
      while (i < body.length && /[A-Za-z0-9_.-]/.test(body[i])) token += body[i++];
      row.push(token.toLowerCase() === "null" ? "" : token);
    } else {
      i++;
    }
  }
  return rows;
}

const SECTIONS = [
  "LC_SCENE",
  "LC_STATEMENT",
  "LC_INTEGRATED",
  "LR_SITUATION",
  "LR_DOCUMENT",
  "LR_INTEGRATED",
  "RC_VOCAB_GRAMMAR",
  "RC_EXPRESSION",
  "RC_INTEGRATED"
];

describe("BJT seed content quality (reports #85, #86)", () => {
  it("does not let the longest option give away the answer in the practice exams", () => {
    for (const data of [J5_DATA, J4_DATA, J3_DATA, J2_DATA, J1_DATA, J1PLUS_DATA]) {
      const questions = data.sections.flatMap((s) => s.questions);
      const giveaways = questions.filter((q) => correctIsStrictlyLongest(q.options)).length;
      expect(giveaways / questions.length, `${data.level}: ${giveaways}/${questions.length}`).toBeLessThanOrEqual(0.25);
    }
  });

  it("gives the J4 train question one fastest option", () => {
    const train = J4_DATA.sections
      .flatMap((s) => s.questions)
      .find((q) => q.prompt.includes("各駅") || (q.scenario ?? "").includes("各駅"));
    expect(train).toBeDefined();
    const text = `${train!.prompt}\n${train!.scenario ?? ""}`;
    expect(text).toContain("各駅だと45分");
    expect(text).not.toContain("各駅だと35分");
    expect(train!.explanationVi).toContain("45 phút");
  });

  it("uses level-fit short exams for J5 and J4 only", async () => {
    expect(readSeed("bjt/seed-bjt-assessment.ts")).toContain('from "./bjt-assessment-question-bank.js"');
    const { getQuestionsForSection } = await import("./bjt-assessment-question-bank.js");
    for (const level of ["BJT-J5", "BJT-J4"]) {
      const questions = SECTIONS.flatMap((code) => getQuestionsForSection(code, level));
      expect(questions, level).toHaveLength(21);
      for (const q of questions) {
        expect(q.tags).toContain("short-exam-v2");
        expect(q.sourceType).toBe("nihongo-bjt-short-exam-v2");
        expect(q.options.map((o) => o.key)).toEqual(["A", "B", "C", "D"]);
        expect(q.options.filter((o) => o.isCorrect)).toHaveLength(1);
      }
      const giveaways = questions.filter((q) => correctIsStrictlyLongest(q.options)).length;
      expect(giveaways, level).toBeLessThanOrEqual(2);
    }
    for (const level of ["BJT-J3", "BJT-J2", "BJT-J1", "BJT-J1+"]) {
      const questions = SECTIONS.flatMap((code) => getQuestionsForSection(code, level));
      expect(questions.length, level).toBeGreaterThan(0);
      expect(questions.some((q) => q.tags.includes("short-exam-v2")), level).toBe(false);
    }
  });

  it("holds the same exam text as migration 20261219130000", async () => {
    const { getQuestionsForSection } = await import("./bjt-assessment-question-bank.js");
    const sql = readFileSync(
      resolve(seedsDir, "../../../packages/database/prisma/migrations/20261219130000_bjt_exam_option_balance/migration.sql"),
      "utf8"
    );
    const practice = new Map([J5_DATA, J4_DATA, J3_DATA, J2_DATA, J1_DATA, J1PLUS_DATA].map((d) => [d.slug, d]));
    const productionLevel = (slug: string) =>
      slug.replace("bjt-production-bjt-", "BJT-").toUpperCase().replace("PLUS", "+");
    const findQuestion = (slug: string, code: string, prompt: string) => {
      const pool = practice.has(slug)
        ? practice.get(slug)!.sections.find((s) => s.code === code)?.questions ?? []
        : getQuestionsForSection(code, productionLevel(slug));
      // The migration renames the J4 train prompt after it rewrites that question's options.
      const renamed = prompt.replace("各駅だと35分", "各駅だと45分");
      return pool.find((q) => q.prompt === prompt || q.prompt === renamed);
    };

    const optionEdits = sqlValues(sql, "test_slug, section_code, prompt, option_key, old_text, new_text");
    expect(optionEdits.length).toBe(417);
    for (const [slug, code, prompt, key, , text] of optionEdits) {
      const option = findQuestion(slug, code, prompt)?.options.find((o) => o.key === key);
      expect(option?.text, `${slug} ${code} ${key}: ${prompt}`).toBe(text);
    }

    const explanationEdits = sqlValues(sql, "test_slug, section_code, prompt, old_text, new_text");
    expect(explanationEdits.length).toBeGreaterThan(0);
    for (const [slug, code, prompt, , text] of explanationEdits) {
      expect(findQuestion(slug, code, prompt)?.explanationVi, `${slug} ${code}: ${prompt}`).toBe(text);
    }

    const inserted = sqlValues(sql, "test_slug, section_code, ord, prompt, scenario, explanation_vi, skill_tag, difficulty");
    const insertedOptions = sqlValues(sql, "test_slug, section_code, prompt, option_key, option_text, is_correct");
    const feedbackSql = readFileSync(
      resolve(seedsDir, "../../../packages/database/prisma/migrations/20261221143000_bjt_short_explanation_order_independent/migration.sql"),
      "utf8"
    );
    const feedbackEdits = sqlValues(feedbackSql, "test_slug, section_code, prompt, old_vi, new_vi", "changes");
    expect(inserted.length).toBe(42);
    expect(feedbackEdits).toHaveLength(42);
    for (const [slug, code, , prompt, scenario, explanation, skillTag, difficulty] of inserted) {
      const question = findQuestion(slug, code, prompt);
      expect(question, `${slug} ${code}: ${prompt}`).toBeDefined();
      const feedback = feedbackEdits.filter(([testSlug, sectionCode, text, oldFeedback]) =>
        testSlug === slug && sectionCode === code && text === prompt && oldFeedback === explanation
      );
      expect(feedback, `exact feedback guard: ${slug} ${code} ${prompt}`).toHaveLength(1);
      const [, , , , newFeedback] = feedback[0]!;
      expect(newFeedback).not.toMatch(/\([A-D]\)/);
      expect([question!.scenario, question!.explanationVi, question!.skillTag, question!.difficulty]).toEqual([
        scenario,
        newFeedback,
        skillTag,
        difficulty
      ]);
      const options = insertedOptions
        .filter((o) => o[0] === slug && o[1] === code && o[2] === prompt)
        .map(([, , , key, text, correct]) => ({ isCorrect: correct === "true", key, text }));
      expect(question!.options).toEqual(options);
    }
    for (const level of ["BJT-J5", "BJT-J4"]) {
      const slug = `bjt-production-${level.toLowerCase()}`;
      const seeded = SECTIONS.flatMap((code) => getQuestionsForSection(code, level).map((q) => q.prompt));
      const migrated = SECTIONS.flatMap((code) =>
        inserted
          .filter((r) => r[0] === slug && r[1] === code)
          .sort((a, b) => Number(a[2]) - Number(b[2]))
          .map((r) => r[3])
      );
      expect(seeded, level).toEqual(migrated);
    }
  });
});

describe("Public deck seeds (kiokoto.com public decks)", () => {
  it("seeds the BJT vocabulary and keigo cards as active, without made-up image links", () => {
    const source = readSeed("learning/seed-learning-practice.ts");
    expect(source).not.toContain("Mỗi thẻ có hình");
    expect(source).not.toContain("各カードにイメージ付き");
    const cardSeeding = source.slice(source.indexOf("async function seedDeckCards"));
    expect(cardSeeding.length).toBeLessThan(source.length);
    expect(cardSeeding).not.toContain('status: "published"');
    expect(cardSeeding.match(/status: "active"/g) ?? []).toHaveLength(2);
    expect(cardSeeding).not.toContain("images.unsplash.com/photo-1${");
    expect(cardSeeding).not.toContain("primary_image");
  });

  it("writes the placeholder in workplace cards with 〇, which the publication filter accepts", () => {
    for (const file of ["content/seed-flashcard-decks-workplace.ts", "content/seed-flashcard-decks-workplace-2.ts"]) {
      expect(readSeed(file), file).not.toContain("○");
    }
  });
});
