import { describe, expect, it } from "vitest";

import enMessages from "../../../../messages/en.json";
import jaMessages from "../../../../messages/ja.json";
import viMessages from "../../../../messages/vi.json";

function collectLeaves(obj: unknown, prefix = "", out: Array<[string, string]> = []): Array<[string, string]> {
  if (typeof obj === "string") {
    out.push([prefix, obj]);
    return out;
  }
  if (obj && typeof obj === "object") {
    for (const [key, value] of Object.entries(obj)) {
      collectLeaves(value, prefix ? `${prefix}.${key}` : key, out);
    }
  }
  return out;
}

describe("quiz and locale placeholder spacing (WEB-452 item 1)", () => {
  it("separates label text from placeholders in en and vi messages without adding spaces in ja", () => {
    expect(enMessages.quiz.questionTitle).toBe("Question {n}");
    expect(enMessages.quiz.questionTitle.replace("{n}", "1")).toBe("Question 1");
    expect(jaMessages.quiz.questionTitle).toBe("問{n}");

    const missingSpaceRe = /[A-Za-zÀ-ỹ]\{[^}]+\}|\{[^}]+\}[A-Za-zÀ-ỹ]/u;
    const enOffenders = collectLeaves(enMessages).filter(([, value]) => missingSpaceRe.test(value));
    const viOffenders = collectLeaves(viMessages).filter(([, value]) => missingSpaceRe.test(value));

    expect(enOffenders, "en.json must not have missing spaces around placeholders").toEqual([]);
    expect(viOffenders, "vi.json must not have missing spaces around placeholders").toEqual([]);
  });
});
