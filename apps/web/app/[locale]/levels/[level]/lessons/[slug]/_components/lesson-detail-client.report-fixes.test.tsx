// @vitest-environment jsdom

import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";

import { LessonDetailClient } from "./lesson-detail-client";
import vietnamese from "../../../../../../../messages/vi.json";

const { apiFetch } = vi.hoisted(() => ({ apiFetch: vi.fn() }));
vi.mock("../../../../../../../lib/learner-api", () => ({ learnerApiFetchOptional: apiFetch }));
vi.mock("@/app/[locale]/quiz/_components/bjt-audio-player", () => ({
  cancelJapaneseSpeechSynthesis: vi.fn(),
  speakJapaneseWithBrowserTts: vi.fn()
}));
vi.mock("../../../../../grammar/_components/grammar-rich-text", () => ({
  GrammarRichText: ({ text }: { text: string }) => text,
  grammarTextPreview: (text: string) => text
}));
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: ReactNode; href: string }) =>
    createElement("a", { href, ...props }, children)
}));

const activity = (id: string) => ({
  id, questionType: "best_expression", stimulusType: "text", scenarioJa: "", scenarioVi: "", stimulusText: "挨拶",
  audioAssetStatus: "not_required", prompt: "選んで", promptVi: "Chọn", answer: "A", explanationJa: "正解", explanationVi: "Giải thích",
  options: [
    { key: "A", text: "こんにちは", isCorrect: true, rationaleVi: "Đúng" },
    { key: "B", text: "さようなら", isCorrect: false, rationaleVi: "Sai" }
  ]
});

const lesson = {
  id: "lesson-id", slug: "j5-1", levelCode: "J5", sortOrder: 1, titleVi: "Chào buổi sáng", titleJa: "職場の挨拶",
  titleJaFurigana: [{ text: "職場", reading: "しょくば" }, { text: "の" }, { text: "挨拶", reading: "あいさつ" }],
  descriptionVi: null, descriptionJa: null, weekNumber: 1, unitType: "lesson", unitOrder: 1, estimatedDurationMin: 20,
  difficulty: "foundation", skillTags: [], businessTopics: [], contentVersion: "test",
  lessonContent: {
    schemaVersion: "1", learningObjectives: [], workplaceScenario: { contextJa: "", contextVi: "", problemVi: "", desiredOutcomeVi: "", relationship: "" },
    knowledgePoints: [], vocabulary: [], grammar: [], businessUsageVi: "", examples: [], nuanceNotesVi: [], politenessHierarchyVi: "",
    vietnameseLearnerPitfalls: [], summaryVi: [], activities: [activity("first"), activity("second")]
  },
  prevLesson: null, nextLesson: null, contents: [], isCompleted: false, canSaveProgress: true
};

let root: Root;
let host: HTMLDivElement;

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
  apiFetch.mockReset();
});

afterEach(async () => {
  await act(async () => root.unmount());
  host.remove();
  vi.unstubAllGlobals();
});

describe("lesson detail report fixes", () => {
  it("#143 saves the lesson as learned once every practice question is checked", async () => {
    apiFetch
      .mockResolvedValueOnce(new Response(JSON.stringify(lesson)))
      .mockResolvedValueOnce(new Response(JSON.stringify({ isCompleted: true })));
    await act(async () => {
      root.render(<LessonDetailClient slug="j5-1" levelCode="J5" labels={vietnamese.lessonDetail} locale="vi" />);
    });
    await act(async () => { await Promise.resolve(); });
    const buttons = () => [...host.querySelectorAll("button")];
    for (let index = 0; index < 2; index++) {
      const option = buttons().filter((button) => button.textContent?.includes("A.こんにちは") && !button.disabled)[0];
      await act(async () => option.click());
      const check = buttons().find((button) => button.textContent === vietnamese.lessonDetail.checkAnswer && !button.disabled);
      await act(async () => check!.click());
    }
    await act(async () => { await Promise.resolve(); });
    expect(apiFetch).toHaveBeenCalledWith(
      "/api/levels/lessons/j5-1/progress",
      expect.objectContaining({ method: "PUT", body: JSON.stringify({ completed: true }) })
    );
  });

  it("#10 shows furigana on the Japanese lesson title and #19 names the levels page the same everywhere", async () => {
    apiFetch.mockResolvedValueOnce(new Response(JSON.stringify(lesson)));
    await act(async () => {
      root.render(<LessonDetailClient slug="j5-1" levelCode="J5" labels={vietnamese.lessonDetail} locale="vi" />);
    });
    await act(async () => { await Promise.resolve(); });
    expect([...host.querySelectorAll("rt")].map((node) => node.textContent)).toEqual(["しょくば", "あいさつ"]);
    expect(host.querySelector("nav")?.textContent).toContain(vietnamese.levelDetail.back);
  });

  it("#17 keeps the lesson bottom bar above the mobile bottom navigation", async () => {
    apiFetch.mockResolvedValueOnce(new Response(JSON.stringify(lesson)));
    await act(async () => {
      root.render(<LessonDetailClient slug="j5-1" levelCode="J5" labels={vietnamese.lessonDetail} locale="vi" />);
    });
    await act(async () => { await Promise.resolve(); });
    const bar = host.querySelector<HTMLElement>(".fixed.inset-x-0");
    expect(bar, "lesson bottom bar must render").not.toBeNull();
    expect(bar!.className, "below lg the bar must sit above the 57px bottom navigation").toContain(
      "bottom-[calc(57px_+_env(safe-area-inset-bottom))]"
    );
    expect(bar!.className, "on lg the bar returns to the bottom edge").toContain("lg:bottom-0");
  });
});
