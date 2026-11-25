import { describe, expect, it } from "vitest";

import { buildOptions } from "./review-session";

describe("buildOptions (WEB-452 item 7)", () => {
  it("never pads missing options with em-dash and returns at most 4 unique options", () => {
    const opts = buildOptions("Work", ["Meeting", "Schedule", "Report", "Invoice"]);
    expect(opts).toHaveLength(4);
    expect(opts).toContain("Work");
    expect(opts).not.toContain("—");

    const single = buildOptions("Work", []);
    expect(single).toEqual(["Work"]);
    expect(single).not.toContain("—");
  });

  it("deduplicates distractors against correct answer and each other using normalized text", () => {
    const opts = buildOptions("  シゴト ", [
      "しごと",
      "シゴト",
      "かいぎ",
      "カイギ ",
      "  会議　予定 ",
      "会議 予定",
      ""
    ]);
    expect(opts).not.toContain("—");
    expect(opts).toHaveLength(3);
    expect(opts).toContain("シゴト");
    expect(opts).toContain("かいぎ");
    expect(opts).toContain("会議　予定");
  });
});
