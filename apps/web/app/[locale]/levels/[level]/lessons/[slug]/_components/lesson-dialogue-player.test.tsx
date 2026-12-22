// @vitest-environment jsdom

import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";

import { LessonDetailClient } from "./lesson-detail-client";
import vietnamese from "../../../../../../../messages/vi.json";

// Rendered through LessonDetailClient (mocked lesson API) so the tests pin the
// page contract: which examples form the dialogue and which stay comparisons.

type Speech = { onEnd?: () => void; onError?: () => void; rate?: number };
const { apiFetch, speech } = vi.hoisted(() => ({
  apiFetch: vi.fn(),
  speech: { speak: vi.fn((_text: string, _options: Speech) => null), cancel: vi.fn() }
}));
vi.mock("../../../../../../../lib/learner-api", () => ({ learnerApiFetchOptional: apiFetch }));
vi.mock("../../../../../../../lib/japanese-speech", () => ({
  speakJapanese: speech.speak,
  cancelJapaneseSpeech: speech.cancel
}));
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

type Example = { japanese: string; vietnamese: string; noteVi: string; audioUrl?: string | null };

const line1: Example = {
  japanese: "新入社員：おはようございます。",
  vietnamese: "Nhân viên mới: Chào buổi sáng.",
  noteVi: "Chào hỏi đầu ngày.",
  audioUrl: "/line1.mp3"
};
const line2: Example = {
  japanese: "先輩：おはよう。今日もよろしく。",
  vietnamese: "Tiền bối: Chào em, hôm nay cũng nhờ em nhé.",
  noteVi: "Thể thân mật với hậu bối.",
  audioUrl: "/line2.mp3"
};
const compare: Example = {
  japanese: "おはようございます／おはよう",
  vietnamese: "Lịch sự / thân mật",
  noteVi: "So sánh: mức lịch sự.",
  audioUrl: "/compare.mp3"
};

function lessonWith(examples: Example[]) {
  return {
    id: "lesson-id",
    slug: "lesson-test",
    levelCode: "J5",
    sortOrder: 1,
    titleVi: "Bài",
    titleJa: "課",
    descriptionVi: null,
    descriptionJa: null,
    weekNumber: 1,
    unitType: "lesson",
    unitOrder: 1,
    estimatedDurationMin: 20,
    difficulty: "foundation",
    skillTags: [],
    businessTopics: [],
    contentVersion: "t",
    prevLesson: null,
    nextLesson: null,
    contents: [],
    isCompleted: false,
    canSaveProgress: true,
    lessonContent: {
      schemaVersion: "1",
      learningObjectives: [],
      workplaceScenario: {
        contextJa: "",
        contextVi: "",
        problemVi: "",
        desiredOutcomeVi: "",
        relationship: ""
      },
      knowledgePoints: [],
      vocabulary: [],
      grammar: [],
      businessUsageVi: "",
      examples,
      nuanceNotesVi: [],
      politenessHierarchyVi: "",
      vietnameseLearnerPitfalls: [],
      summaryVi: [],
      activities: []
    }
  };
}

let root: Root;
let host: HTMLDivElement;
let played: string[];
let paused: string[];

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  played = [];
  paused = [];
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(function (
    this: HTMLMediaElement
  ) {
    played.push(this.getAttribute("src") ?? "");
    return Promise.resolve();
  });
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(function (
    this: HTMLMediaElement
  ) {
    paused.push(this.getAttribute("src") ?? "");
  });
  speech.speak.mockClear();
  speech.cancel.mockClear();
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(async () => {
  vi.useRealTimers();
  await act(async () => root.unmount());
  host.remove();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

async function render(examples: Example[] = [line1, line2, compare], levelCode = "J5") {
  apiFetch.mockReset().mockResolvedValueOnce(new Response(JSON.stringify(lessonWith(examples))));
  await act(async () => {
    root.render(
      <LessonDetailClient
        slug="lesson-test"
        levelCode={levelCode}
        labels={vietnamese.lessonDetail}
        locale="vi"
      />
    );
  });
  await act(async () => {
    await Promise.resolve();
  });
}

function dialogue(): HTMLElement {
  const element = host.querySelector<HTMLElement>('[data-testid="lesson-dialogue"]');
  expect(element, "dialogue player").toBeTruthy();
  return element!;
}
const lines = () => [...dialogue().querySelectorAll<HTMLElement>("li")];
const current = () =>
  lines()
    .map((line, index) => (line.getAttribute("aria-current") === "true" ? index : -1))
    .filter((index) => index >= 0);
function button(name: string, scope: ParentNode = dialogue()): HTMLButtonElement {
  const found = [...scope.querySelectorAll<HTMLButtonElement>("button")].find(
    (b) => b.getAttribute("aria-label") === name || b.textContent?.trim() === name
  );
  expect(found, `button ${name}`).toBeTruthy();
  return found!;
}
const click = (name: string, scope?: ParentNode) => act(async () => button(name, scope).click());
function audio(src: string): HTMLAudioElement {
  const element = host.querySelector<HTMLAudioElement>(`audio[src="${src}"]`);
  expect(element, `audio ${src}`).toBeTruthy();
  return element!;
}
const fire = (src: string, type: "ended" | "error") =>
  act(async () => {
    audio(src).dispatchEvent(new Event(type));
  });
const comparisons = () =>
  host.querySelector<HTMLElement>('[data-testid="lesson-comparisons"]') ?? document.body;

describe("Lesson dialogue player", () => {
  it("shows examples[0..1] as speaker lines and keeps examples[2] as a comparison", async () => {
    await render();
    expect(lines()).toHaveLength(2);
    const chips = lines().map((line) => line.querySelector("[data-speaker]")?.textContent);
    expect(chips).toEqual(["新入社員", "先輩"]);
    expect(lines()[0].textContent).toContain("おはようございます。");
    expect(lines()[0].textContent).not.toContain("新入社員：");
    expect(lines()[0].textContent).toContain("Nhân viên mới: Chào buổi sáng.");
    expect(lines()[0].textContent).toContain("Chào hỏi đầu ngày.");
    expect(dialogue().textContent).not.toContain("おはようございます／おはよう");
    expect(comparisons().textContent).toContain("Câu so sánh");
    expect(comparisons().textContent).toContain("おはようございます／おはよう");
  });

  it("falls back to Người A / Người B when the line has no speaker label", async () => {
    await render([
      { ...line1, japanese: "件名：会議の件" },
      { ...line2, japanese: "10:30に集まります。" }
    ]);
    const chips = lines().map((line) => line.querySelector("[data-speaker]")?.textContent);
    expect(chips).toEqual(["Người A", "Người B"]);
    expect(lines()[0].textContent).toContain("件名：会議の件");
    expect(lines()[1].textContent).toContain("10:30に集まります。");
  });

  // Literal test names: the quality harness locates RED targets by name.
  async function checkVietnamese(level: string, shown: boolean) {
    await render(undefined, level);
    const toggle = button(shown ? "Ẩn tiếng Việt" : "Hiện tiếng Việt");
    expect(toggle.getAttribute("aria-expanded")).toBe(String(shown));
    expect(dialogue().textContent?.includes(line1.vietnamese)).toBe(shown);
    expect(dialogue().textContent?.includes(line2.noteVi)).toBe(shown);
    expect(comparisons().textContent?.includes(compare.vietnamese)).toBe(shown);
    if (!shown) {
      await click("Hiện tiếng Việt");
      expect(dialogue().textContent).toContain(line1.vietnamese);
      expect(dialogue().textContent).toContain(line2.noteVi);
      await click("Hiện tiếng Việt", comparisons());
      expect(comparisons().textContent).toContain(compare.vietnamese);
    }
  }
  it("Vietnamese default at J5 is shown=true and the toggle reveals it", () =>
    checkVietnamese("J5", true));
  it("Vietnamese default at J4 is shown=true and the toggle reveals it", () =>
    checkVietnamese("J4", true));
  it("Vietnamese default at J3 is shown=false and the toggle reveals it", () =>
    checkVietnamese("J3", false));
  it("Vietnamese default at J2 is shown=false and the toggle reveals it", () =>
    checkVietnamese("J2", false));
  it("Vietnamese default at J1 is shown=false and the toggle reveals it", () =>
    checkVietnamese("J1", false));
  it("Vietnamese default at an unknown level is shown=true", () => checkVietnamese("N9", true));

  it("Play all plays line 1 then line 2 with a moving highlight and never the comparison", async () => {
    await render();
    await click("Phát cả hội thoại");
    expect(played).toEqual(["/line1.mp3"]);
    expect(current()).toEqual([0]);
    await fire("/line1.mp3", "ended");
    expect(played).toEqual(["/line1.mp3", "/line2.mp3"]);
    expect(current()).toEqual([1]);
    await fire("/line2.mp3", "ended");
    expect(played).toEqual(["/line1.mp3", "/line2.mp3"]);
    expect(current()).toEqual([]);
    expect(button("Phát cả hội thoại")).toBeTruthy();
  });

  it("Stop ends playback and a late ended event of the stopped session does not advance", async () => {
    await render();
    await click("Phát cả hội thoại");
    await click("Dừng phát");
    expect(paused).toContain("/line1.mp3");
    expect(current()).toEqual([]);
    await fire("/line1.mp3", "ended");
    expect(played).toEqual(["/line1.mp3"]);
    expect(host.querySelector('[role="alert"]')).toBeNull();
  });

  it("repeat plays only that line and highlights it while playing", async () => {
    await render();
    await click("Nghe lại dòng 2");
    expect(played).toEqual(["/line2.mp3"]);
    expect(current()).toEqual([1]);
    await fire("/line2.mp3", "ended");
    expect(played).toEqual(["/line2.mp3"]);
    expect(current()).toEqual([]);
  });

  it("applies 0.75x / 1x to the playing clip and to browser speech", async () => {
    await render([line1, { ...line2, audioUrl: null }]);
    await click("0.75×");
    expect(button("0.75×").getAttribute("aria-pressed")).toBe("true");
    expect(button("1×").getAttribute("aria-pressed")).toBe("false");
    await click("Phát cả hội thoại");
    expect(audio("/line1.mp3").playbackRate).toBe(0.75);
    await click("1×");
    expect(audio("/line1.mp3").playbackRate).toBe(1);
    await click("0.75×");
    await fire("/line1.mp3", "ended");
    expect(speech.speak).toHaveBeenCalledWith(
      "おはよう。今日もよろしく。",
      expect.objectContaining({ rate: 0.75 })
    );
  });

  it("lines without audioUrl use browser speech of the label-free text and advance on end", async () => {
    await render([
      { ...line1, audioUrl: null },
      { ...line2, audioUrl: null }
    ]);
    await click("Phát cả hội thoại");
    expect(speech.speak).toHaveBeenCalledTimes(1);
    expect(speech.speak.mock.calls[0][0]).toBe("おはようございます。");
    expect(current()).toEqual([0]);
    await act(async () => speech.speak.mock.calls[0][1].onEnd?.());
    expect(speech.speak.mock.calls[1][0]).toBe("おはよう。今日もよろしく。");
    expect(current()).toEqual([1]);
    await click("Dừng phát");
    expect(speech.cancel).toHaveBeenCalled();
    // The engine reports the cancelled utterance as an error: not a real failure.
    await act(async () => speech.speak.mock.calls[1][1].onError?.());
    expect(host.querySelector('[role="alert"]')).toBeNull();
    expect(played).toEqual([]);
  });

  it("hides and shows the script and the Vietnamese of both lines", async () => {
    await render();
    await click("Ẩn chữ");
    expect(button("Hiện chữ").getAttribute("aria-expanded")).toBe("false");
    expect(dialogue().textContent).not.toContain("おはようございます。");
    expect(dialogue().textContent).not.toContain("今日もよろしく");
    await click("Hiện chữ");
    expect(dialogue().textContent).toContain("今日もよろしく");
    await click("Ẩn tiếng Việt");
    expect(button("Hiện tiếng Việt").getAttribute("aria-expanded")).toBe("false");
    expect(dialogue().textContent).not.toContain(line1.vietnamese);
    expect(dialogue().textContent).not.toContain(line1.noteVi);
    expect(dialogue().textContent).toContain("おはようございます。");
  });

  it("shadowing mode waits a speak-back gap after each line and Stop cancels it", async () => {
    await render();
    vi.useFakeTimers();
    await click("Chế độ nói theo");
    expect(button("Chế độ nói theo").getAttribute("aria-pressed")).toBe("true");
    Object.defineProperty(audio("/line1.mp3"), "duration", { value: 2.5, configurable: true });
    await click("Phát cả hội thoại");
    await fire("/line1.mp3", "ended");
    expect(dialogue().textContent).toContain("Nói theo…");
    expect(current()).toEqual([0]);
    await act(async () => vi.advanceTimersByTime(2400));
    expect(played).toEqual(["/line1.mp3"]);
    await act(async () => vi.advanceTimersByTime(100));
    expect(played).toEqual(["/line1.mp3", "/line2.mp3"]);
    expect(current()).toEqual([1]);
    expect(dialogue().textContent).not.toContain("Nói theo…");
    await fire("/line2.mp3", "ended");
    expect(dialogue().textContent).toContain("Nói theo…");
    await click("Dừng phát");
    expect(dialogue().textContent).not.toContain("Nói theo…");
    expect(current()).toEqual([]);
    await act(async () => vi.advanceTimersByTime(10_000));
    expect(played).toEqual(["/line1.mp3", "/line2.mp3"]);
  });

  it("clamps the shadowing gap to 1.5–4 s and applies it to a repeated line", async () => {
    await render();
    vi.useFakeTimers();
    await click("Chế độ nói theo");
    Object.defineProperty(audio("/line2.mp3"), "duration", { value: 30, configurable: true });
    await click("Nghe lại dòng 2");
    await fire("/line2.mp3", "ended");
    await act(async () => vi.advanceTimersByTime(3900));
    expect(current()).toEqual([1]);
    await act(async () => vi.advanceTimersByTime(100));
    expect(current()).toEqual([]);
    // Unknown duration: estimated from the text, never under 1.5 s.
    await click("Nghe lại dòng 1");
    await fire("/line1.mp3", "ended");
    await act(async () => vi.advanceTimersByTime(1400));
    expect(dialogue().textContent).toContain("Nói theo…");
    await act(async () => vi.advanceTimersByTime(2600));
    expect(dialogue().textContent).not.toContain("Nói theo…");
    expect(played).toEqual(["/line2.mp3", "/line1.mp3"]);
  });

  it("a real audio error shows a localized message, clears the highlight and stops the chain", async () => {
    await render();
    await click("Phát cả hội thoại");
    await fire("/line1.mp3", "error");
    expect(host.querySelector('[role="alert"]')?.textContent).toContain(
      "Không phát được âm thanh hội thoại"
    );
    expect(current()).toEqual([]);
    expect(played).toEqual(["/line1.mp3"]);
  });

  it("another clip taking over stops the dialogue without a late advance", async () => {
    await render();
    await click("Phát cả hội thoại");
    await click("Nghe câu 3", comparisons());
    expect(paused).toContain("/line1.mp3");
    expect(current()).toEqual([]);
    await fire("/line1.mp3", "ended");
    expect(played).toEqual(["/line1.mp3", "/compare.mp3"]);
  });

  it("unmounting stops the playing line", async () => {
    await render();
    await click("Phát cả hội thoại");
    await act(async () => root.render(<div />));
    expect(paused).toContain("/line1.mp3");
  });

  it("plays a single-line dialogue and renders no player without examples", async () => {
    await render([line1]);
    expect(lines()).toHaveLength(1);
    await click("Phát cả hội thoại");
    await fire("/line1.mp3", "ended");
    expect(played).toEqual(["/line1.mp3"]);
    expect(current()).toEqual([]);
    expect(host.textContent).not.toContain("Câu so sánh");

    await act(async () => root.unmount());
    root = createRoot(host);
    await render([]);
    expect(host.querySelector('[data-testid="lesson-dialogue"]')).toBeNull();
    expect(host.textContent).toContain(vietnamese.lessonDetail.examplesSection);
  });
});
