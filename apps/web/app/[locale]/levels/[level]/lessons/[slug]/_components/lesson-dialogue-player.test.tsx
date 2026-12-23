// @vitest-environment jsdom

import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";

import { LessonDetailClient } from "./lesson-detail-client";
import { LessonDialoguePlayer } from "./lesson-dialogue-player";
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

// levelCode is the lesson's own level from the payload (the API's value).
const activityWithDialogue = {
  id: "activity-dialogue",
  questionType: "speaker_intent",
  stimulusType: "dialogue",
  scenarioJa: "会議の連絡",
  scenarioVi: "Bối cảnh: thông báo họp.",
  stimulusText: "課長：明日の会議は十時からです。\n新入社員：承知しました。",
  audioScript: null,
  audioAssetStatus: "not_required",
  audioUrl: null,
  audioProvider: null,
  audioVoice: null,
  audioVersion: null,
  prompt: "課長は何を伝えましたか。",
  promptVi: "Trưởng phòng đã truyền đạt điều gì?",
  answer: "A",
  explanationJa: "会議の開始時刻を伝えています。",
  explanationVi: "Trưởng phòng báo giờ bắt đầu cuộc họp.",
  options: [
    { key: "A", text: "会議の時間", isCorrect: true, rationaleVi: "Đúng nội dung." },
    { key: "B", text: "会議の場所", isCorrect: false, rationaleVi: "Không được nhắc." }
  ]
};

function lessonWith(examples: Example[], levelCode = "J5", activities: unknown[] = []) {
  return {
    id: "lesson-id",
    slug: "lesson-test",
    levelCode,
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
      activities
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

async function render(
  examples: Example[] = [line1, line2, compare],
  levelCode = "J5",
  { routeLevel = levelCode, activities = [] as unknown[] } = {}
) {
  apiFetch
    .mockReset()
    .mockResolvedValueOnce(
      new Response(JSON.stringify(lessonWith(examples, levelCode, activities)))
    );
  await act(async () => {
    root.render(
      <LessonDetailClient
        slug="lesson-test"
        levelCode={routeLevel}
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
  // ── WEB-648: independent review fixes of WEB-647 and the upgraded player ──

  it("a late ended or error of a retired audio node never changes a restarted session", async () => {
    await render();
    await click("Nghe lại dòng 1");
    const retired = audio("/line1.mp3");
    await click("Dừng phát");
    expect(paused).toContain("/line1.mp3");
    await click("Phát cả hội thoại");
    expect(played).toEqual(["/line1.mp3", "/line1.mp3"]);
    expect(current()).toEqual([0]);
    await act(async () => {
      retired.dispatchEvent(new Event("ended"));
    });
    expect(current()).toEqual([0]);
    expect(played).toHaveLength(2);
    await act(async () => {
      retired.dispatchEvent(new Event("error"));
    });
    expect(current()).toEqual([0]);
    expect(host.querySelector('[role="alert"]')).toBeNull();
    // The new session still advances on its own clip.
    await fire("/line1.mp3", "ended");
    expect(current()).toEqual([1]);
    expect(played).toEqual(["/line1.mp3", "/line1.mp3", "/line2.mp3"]);
  });

  it("repeating the line that is playing uses a fresh clip and ignores the old one", async () => {
    await render();
    const elements: HTMLMediaElement[] = [];
    vi.mocked(HTMLMediaElement.prototype.play).mockImplementation(function (
      this: HTMLMediaElement
    ) {
      played.push(this.getAttribute("src") ?? "");
      elements.push(this);
      return Promise.resolve();
    });
    await click("Nghe lại dòng 1");
    await click("Nghe lại dòng 1");
    expect(played).toEqual(["/line1.mp3", "/line1.mp3"]);
    expect(elements[1]).not.toBe(elements[0]);
    expect(paused).toContain("/line1.mp3");
    await act(async () => {
      elements[0]!.dispatchEvent(new Event("ended"));
    });
    expect(current()).toEqual([0]);
    await act(async () => {
      elements[1]!.dispatchEvent(new Event("ended"));
    });
    expect(current()).toEqual([]);
  });

  it("a finished clip is paused and its late ended does not advance a new Play all", async () => {
    await render();
    await click("Nghe lại dòng 1");
    const finished = audio("/line1.mp3");
    await fire("/line1.mp3", "ended");
    expect(paused).toContain("/line1.mp3");
    await click("Phát cả hội thoại");
    expect(current()).toEqual([0]);
    await act(async () => {
      finished.dispatchEvent(new Event("ended"));
    });
    expect(current()).toEqual([0]);
    expect(played).toEqual(["/line1.mp3", "/line1.mp3"]);
  });

  it("levelCode from the lesson payload wins over the route segment", async () => {
    await render(undefined, "J1", { routeLevel: "J5" });
    expect(button("Hiện tiếng Việt").getAttribute("aria-expanded")).toBe("false");
    expect(dialogue().textContent).not.toContain(line1.vietnamese);
    expect(comparisons().textContent).not.toContain(compare.vietnamese);
  });

  it("the route level is the fallback when the payload has no levelCode", async () => {
    await render(undefined, "", { routeLevel: "J1" });
    expect(dialogue().textContent).not.toContain(line1.vietnamese);
  });

  it("Vietnamese default at J1+ is shown=false and the toggle reveals it", () =>
    checkVietnamese("J1+", false));

  it("the shadowing gap floor is 1.5 s for a 0.2 s clip", async () => {
    await render();
    vi.useFakeTimers();
    await click("Chế độ nói theo");
    Object.defineProperty(audio("/line1.mp3"), "duration", { value: 0.2, configurable: true });
    await click("Phát cả hội thoại");
    await fire("/line1.mp3", "ended");
    await act(async () => vi.advanceTimersByTime(1499));
    expect(played).toEqual(["/line1.mp3"]);
    expect(dialogue().textContent).toContain("Nói theo…");
    await act(async () => vi.advanceTimersByTime(1));
    expect(played).toEqual(["/line1.mp3", "/line2.mp3"]);
    expect(current()).toEqual([1]);
  });

  it("a new gap started after Stop survives the old gap's deadline", async () => {
    await render();
    vi.useFakeTimers();
    await click("Chế độ nói theo");
    Object.defineProperty(audio("/line1.mp3"), "duration", { value: 3, configurable: true });
    Object.defineProperty(audio("/line2.mp3"), "duration", { value: 4, configurable: true });
    await click("Phát cả hội thoại");
    await fire("/line1.mp3", "ended"); // old gap: deadline at 3000 ms
    await act(async () => vi.advanceTimersByTime(1000));
    await click("Dừng phát");
    expect(dialogue().textContent).not.toContain("Nói theo…");
    await click("Nghe lại dòng 2");
    await fire("/line2.mp3", "ended"); // new gap: deadline at 5000 ms
    await act(async () => vi.advanceTimersByTime(2500));
    expect(dialogue().textContent).toContain("Nói theo…");
    expect(current()).toEqual([1]);
    await act(async () => vi.advanceTimersByTime(1500));
    expect(dialogue().textContent).not.toContain("Nói theo…");
    expect(current()).toEqual([]);
    expect(played).toEqual(["/line1.mp3", "/line2.mp3"]);
  });

  it("an AbortError during Play all stops playback and allows a retry", async () => {
    await render();
    vi.mocked(HTMLMediaElement.prototype.play).mockRejectedValueOnce(
      new DOMException("interrupted", "AbortError")
    );
    await click("Phát cả hội thoại");
    expect(current()).toEqual([]);
    expect(host.querySelector('[role="alert"]')?.textContent).toContain(
      "Không phát được âm thanh hội thoại"
    );
    await click("Phát cả hội thoại");
    expect(host.querySelector('[role="alert"]')).toBeNull();
    await fire("/line1.mp3", "ended");
    expect(current()).toEqual([1]);
  });

  it("a late AbortError after Stop leaves the restarted session playing", async () => {
    await render();
    let interrupt!: () => void;
    const pending = new Promise<void>((_, reject) => {
      interrupt = () => reject(new DOMException("interrupted", "AbortError"));
    });
    vi.mocked(HTMLMediaElement.prototype.play).mockReturnValueOnce(pending);
    await click("Phát cả hội thoại");
    await click("Dừng phát");
    await click("Phát cả hội thoại");
    await act(async () => interrupt());
    expect(host.querySelector('[role="alert"]')).toBeNull();
    expect(current()).toEqual([0]);
    await fire("/line1.mp3", "ended");
    expect(current()).toEqual([1]);
  });

  it("a rejected play() shows the error and stops the chain", async () => {
    await render();
    vi.mocked(HTMLMediaElement.prototype.play).mockImplementationOnce(function (
      this: HTMLMediaElement
    ) {
      played.push(this.getAttribute("src") ?? "");
      return Promise.reject(new DOMException("blocked", "NotAllowedError"));
    });
    await click("Phát cả hội thoại");
    await act(async () => {
      await Promise.resolve();
    });
    expect(host.querySelector('[role="alert"]')?.textContent).toContain(
      "Không phát được âm thanh hội thoại"
    );
    expect(current()).toEqual([]);
    await fire("/line1.mp3", "ended");
    expect(played).toEqual(["/line1.mp3"]);
  });

  it("dialogue lines come from examples only, never from activity stimulusText", async () => {
    await render(undefined, "J5", { activities: [activityWithDialogue] });
    expect(lines()).toHaveLength(2);
    expect(dialogue().textContent).not.toContain("明日の会議は十時からです。");
    expect(host.textContent).toContain("明日の会議は十時からです。");
    await click("Phát cả hội thoại");
    await fire("/line1.mp3", "ended");
    await fire("/line2.mp3", "ended");
    expect(played).toEqual(["/line1.mp3", "/line2.mp3"]);
    expect(speech.speak).not.toHaveBeenCalled();
  });

  it("offers 1.25x for the regular dialogue clip and browser speech", async () => {
    await render([line1, { ...line2, audioUrl: null }]);
    await click("1.25×");
    expect(button("1.25×").getAttribute("aria-pressed")).toBe("true");
    await click("Phát cả hội thoại");
    expect(audio("/line1.mp3").playbackRate).toBe(1.25);
    await fire("/line1.mp3", "ended");
    expect(speech.speak).toHaveBeenCalledWith(
      "おはよう。今日もよろしく。",
      expect.objectContaining({ rate: 1.25 })
    );
  });

  it.each([
    ["新入社員", "新入社員 "],
    ["スタッフ A", " スタッフ　 Ａ "]
  ])("keeps one muted pilot role when %s returns as %j", async (first, returning) => {
    const turns = [
      {
        speakerJa: first,
        japanese: "おはようございます。",
        vietnamese: "Chào buổi sáng.",
        audioUrl: "/line1.mp3"
      },
      { speakerJa: "先輩", japanese: "おはよう。", vietnamese: "Chào em.", audioUrl: "/line2.mp3" },
      {
        speakerJa: returning,
        japanese: "よろしくお願いします。",
        vietnamese: "Mong anh giúp đỡ.",
        audioUrl: "/line3.mp3"
      }
    ];
    await act(async () => {
      root.render(
        <LessonDialoguePlayer
          dialogue={turns}
          levelCode="J5"
          labels={vietnamese.lessonDetail.dialoguePlayer}
        />
      );
    });
    vi.useFakeTimers();
    expect.soft(dialogue().querySelectorAll('[role="group"] button')).toHaveLength(2);
    await click(`Nhập vai ${first}`);
    await click("Phát cả hội thoại");
    await act(async () => vi.advanceTimersByTime(4000));
    await fire("/line2.mp3", "ended");
    expect(current()).toEqual([2]);
    expect(played).toEqual(["/line2.mp3"]);
    expect(dialogue().textContent).toContain("Lượt của bạn");
    expect(speech.speak).not.toHaveBeenCalled();
  });

  it("role-play on the regular dialogue mutes the chosen speaker's line", async () => {
    await render();
    vi.useFakeTimers();
    await click("Nhập vai 先輩");
    expect(button("Nhập vai 先輩").getAttribute("aria-pressed")).toBe("true");
    await click("Phát cả hội thoại");
    await fire("/line1.mp3", "ended");
    expect(played).toEqual(["/line1.mp3"]);
    expect(current()).toEqual([1]);
    expect(dialogue().textContent).toContain("Lượt của bạn");
    await act(async () => vi.advanceTimersByTime(4000));
    expect(current()).toEqual([]);
    expect(played).toEqual(["/line1.mp3"]);
  });
});
