import { describe, expect, it } from "vitest";

import {
  hideSentences,
  lessonTarget,
  mentions,
  scenarioJa,
  scenarioVi,
  splitTitle,
  studyPoints
} from "./lesson-content";

// The sentences are those of database/scripts/seeds/bjt-lessons/shared/build-curriculum.ts
// (contextJa, contextVi, knowledgePoints), then the small wording changes that
// got past the first version of these filters.
const TARGET = "おはようございます。";

describe("pilot lesson text filters", () => {
  it("splits the title at a full-width or ASCII colon", () => {
    for (const title of [
      `職場の挨拶：${TARGET}`,
      `職場の挨拶:${TARGET}`,
      `職場の挨拶 ： ${TARGET}`
    ])
      expect(splitTitle(title), title).toEqual({ topic: "職場の挨拶", target: TARGET });
  });

  it("does not split a clock time or a plain title", () => {
    expect(splitTitle("10:30の会議")).toEqual({ topic: "10:30の会議", target: "" });
    expect(splitTitle("職場の挨拶")).toEqual({ topic: "職場の挨拶", target: "" });
  });

  it("takes the target from the scenario when the title has none", () => {
    const quoted = `挨拶します。 この課では「${TARGET}」を練習します。`;
    expect(lessonTarget("職場の挨拶", quoted)).toBe(TARGET);
    expect(lessonTarget(`職場の挨拶：${TARGET}`, "")).toBe(TARGET);
    expect(lessonTarget("職場の挨拶", "挨拶します。")).toBe("");
  });

  it("drops the metadata points in every spacing and colon variant", () => {
    const metadata = [
      "Kênh giao tiếp: hội thoại; quan hệ: tiền bối – hậu bối.",
      " Kênh giao tiếp: hội thoại.",
      "Kênh  giao tiếp：hội thoại.",
      "kênh giao tiếp : hội thoại",
      "- Kênh giao tiếp: hội thoại",
      "Văn phong mục tiêu của J5: câu ngắn.",
      "\u00a0Văn phong mục tiêu của J1：ẩn ý.",
      "Văn phong mục tiêu".normalize("NFD"),
      "Register mục tiêu của J2: lịch sự.",
      `Trọng tâm: ${TARGET} (chào buổi sáng).`
    ];
    for (const point of metadata) expect(studyPoints([point], TARGET), point).toEqual([]);
    const study = "Chào trước khi đối phương chào.";
    expect(studyPoints([...metadata, study], TARGET)).toEqual([study]);
  });

  it("drops the practice sentence of the Japanese scenario in every ending", () => {
    for (const tail of [
      `この課では「${TARGET}」を練習します。`,
      `この課では 「${TARGET}」を練習しましょう。`,
      `この 課では『${TARGET}』を練習する`,
      `このレッスンでは「${TARGET}」を学びます。`
    ])
      expect(scenarioJa(`新入社員が挨拶します。 ${tail}`), tail).toBe("新入社員が挨拶します。");
  });

  it("drops the focus sentence of the Vietnamese scenario in every colon variant", () => {
    for (const tail of [
      "Trọng tâm của bài: “chào buổi sáng”.",
      "Trọng tâm của bài：“chào buổi sáng”.",
      "Trọng tâm  của bài : “chào buổi sáng”",
      "trọng tâm của bài học: “chào buổi sáng”."
    ])
      expect(scenarioVi(`Nhân viên mới chào mọi người. ${tail}`), tail).toBe(
        "Nhân viên mới chào mọi người."
      );
  });

  it("finds the target despite spacing and a different final mark", () => {
    expect(mentions("「おはよう ございます！」と言う", TARGET)).toBe(true);
    expect(mentions("こんにちは。", TARGET)).toBe(false);
    expect(mentions("こんにちは。", "")).toBe(false);
  });

  it("hides practised sentences in a note, whole or one of several", () => {
    const practised = [
      "おはようございます。今日もよろしく。",
      "はい。確認します。",
      "10時です（仮）。"
    ];
    const hide = (text: string) => hideSentences(text, practised);
    expect(hide("Đáp “おはようございます。今日もよろしく。”.")).toBe("Đáp “…”.");
    expect(hide("Đáp 「おはよう ございます！」 nhé.")).toBe("Đáp 「…」 nhé.");
    expect(hide("Nói 確認します sau đó.")).toBe("Nói … sau đó.");
    expect(hide("Hẹn 「10時です（仮）」.")).toBe("Hẹn 「…」.");
    // A short word of an example is no giveaway and may be part of another word.
    expect(hide("Chỉ nói 「はい」.")).toBe("Chỉ nói 「はい」.");
    expect(hide("～ます là thể lịch sự.")).toBe("～ます là thể lịch sự.");
    expect(hideSentences("Giữ nguyên.", ["", "。"])).toBe("Giữ nguyên.");
    // Unseen characters and separate voicing marks do not show the sentence.
    expect(hide("Nói 確\uFE00認し\u034Fます\uFE0F。 sau đó.")).toBe("Nói … sau đó.");
    expect(hide("Nói おはようこ\u3099ざいます。今日もよろしく。 nhé.")).toBe("Nói … nhé.");
    expect(hide("Nói 確認します ! a < b, 確認します > c.")).toBe("Nói … a < b, … > c.");
    // The text around a sentence keeps its own characters.
    expect(hide("Chào".normalize("NFD") + " か\u3099 確認します")).toBe(
      "Chào".normalize("NFD") + " か\u3099 …"
    );
    // In HTML the tags stay, so the rest keeps its markup.
    expect(hide("<p>Nói “<b>おはよう</b>&nbsp;ございます。”</p>")).toBe("<p>Nói “<b>…</b>”</p>");
  });
});
