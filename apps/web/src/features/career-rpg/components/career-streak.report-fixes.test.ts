import { describe, expect, it } from "vitest";
import en from "../../../../messages/en.json";
import ja from "../../../../messages/ja.json";
import vi from "../../../../messages/vi.json";

function streakLine(daily: { streakLabel: string; streakSuffix: string }, n: number) {
  return daily.streakLabel.replace("{n}", String(n)).replace("{suffix}", daily.streakSuffix);
}

describe("career daily streak wording (report #140)", () => {
  it("says the streak in Vietnamese on the Vietnamese page", () => {
    expect(streakLine(vi.careerRpg.daily, 3)).toBe("Chuỗi 3 ngày liên tục");
  });

  it("reads naturally in English and Japanese", () => {
    expect(streakLine(en.careerRpg.daily, 3)).toBe("3-day streak");
    expect(streakLine(ja.careerRpg.daily, 3)).toBe("連続 3 日");
  });
});
