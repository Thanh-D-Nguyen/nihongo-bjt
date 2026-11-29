import { describe, expect, it } from "vitest";

import { kanaToRomaji } from "./kana-romaji";

describe("kanaToRomaji (Hepburn)", () => {
  it("converts basic card readings", () => {
    expect(kanaToRomaji("ねこ")).toBe("neko");
    expect(kanaToRomaji("さかな")).toBe("sakana");
    expect(kanaToRomaji("にわとり")).toBe("niwatori");
    expect(kanaToRomaji("ひつじ")).toBe("hitsuji");
    expect(kanaToRomaji("うさぎ")).toBe("usagi");
    expect(kanaToRomaji("たまご")).toBe("tamago");
  });

  it("normalizes katakana input", () => {
    expect(kanaToRomaji("ネコ")).toBe("neko");
    expect(kanaToRomaji("チャ")).toBe("cha");
  });

  it("handles digraphs, sokuon and long vowels", () => {
    expect(kanaToRomaji("ちゃ")).toBe("cha");
    expect(kanaToRomaji("がっこう")).toBe("gakkō");
    expect(kanaToRomaji("まっちゃ")).toBe("matcha");
    expect(kanaToRomaji("とうきょう")).toBe("tōkyō");
    expect(kanaToRomaji("こーひー")).toBe("kōhī");
  });

  it("disambiguates ん per Hepburn rules", () => {
    expect(kanaToRomaji("しんぶん")).toBe("shimbun");
    expect(kanaToRomaji("かんい")).toBe("kan'i");
    expect(kanaToRomaji("ほん")).toBe("hon");
  });
});
