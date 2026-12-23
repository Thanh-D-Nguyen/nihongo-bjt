// @vitest-environment jsdom

import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";

import { LessonDetailClient } from "./lesson-detail-client";
import vietnamese from "../../../../../../../messages/vi.json";
import english from "../../../../../../../messages/en.json";
import japanese from "../../../../../../../messages/ja.json";

// WEB-648 pilot lessons (lessonContent.dialogue, enriched vocabulary/grammar,
// productionTasks), rendered through LessonDetailClient with a mocked lesson API.

type Speech = { onEnd?: () => void; onError?: () => void; rate?: number };
const { apiFetch, speech } = vi.hoisted(() => ({
  apiFetch: vi.fn(),
  speech: { speak: vi.fn((_text: string, _options: Speech) => null), cancel: vi.fn() }
}));
vi.mock("../../../../../../../lib/learner-api", () => ({ learnerApiFetchOptional: apiFetch }));
vi.mock("../../../../../../../lib/go-auth-provider", () => ({
  useGoAuth: () => ({ userId: null, isLoading: false })
}));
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

const turns = [
  {
    speakerJa: "新入社員",
    speakerVi: "Nhân viên mới",
    voice: "female",
    japanese: "初めまして。グエンです。",
    vietnamese: "Rất hân hạnh. Tôi là Nguyễn.",
    reading: "はじめまして。ぐえんです。",
    audioUrl: "/turn1.mp3"
  },
  {
    speakerJa: "先輩",
    speakerVi: "Tiền bối",
    voice: "male",
    japanese: "営業部の田中です。どこから来ましたか。",
    vietnamese: "Tôi là Tanaka phòng kinh doanh. Em từ đâu đến?",
    reading: "えいぎょうぶのたなかです。どこからきましたか。",
    audioUrl: "/turn2.mp3"
  },
  {
    speakerJa: "新入社員",
    speakerVi: "Nhân viên mới",
    voice: "female",
    japanese: "ベトナムから来ました。",
    vietnamese: "Tôi đến từ Việt Nam.",
    reading: "べとなむからきました。",
    audioUrl: null
  },
  {
    speakerJa: "先輩",
    speakerVi: "Tiền bối",
    voice: "male",
    japanese: "今日からよろしく。",
    vietnamese: "Từ hôm nay nhờ em nhé.",
    reading: "きょうからよろしく。",
    audioUrl: "/turn4.mp3"
  }
];
const example = {
  japanese: "新入社員：おはようございます。",
  vietnamese: "Nhân viên mới: Chào buổi sáng.",
  noteVi: "Chào đầu ngày.",
  audioUrl: "/example1.mp3"
};
const word = {
  japanese: "部署",
  reading: "ぶしょ",
  meaningVi: "phòng ban",
  collocationJa: "部署に配属される",
  collocationVi: "được phân về phòng ban",
  exampleJa: "同じ部署の田中です。",
  exampleVi: "Tôi là Tanaka cùng phòng.",
  audioUrl: "/word.mp3"
};
const grammarPoint = {
  pattern: "～から来ました",
  explanationVi: "Nói nơi mình đến từ.",
  structureJa: "［国・町］＋から来ました",
  contrastJa: "ベトナムから来ました／ベトナム人です",
  contrastVi: "から来ました nói nơi xuất phát; 人です nói quốc tịch.",
  pitfallVi: "Người Việt hay nói 「ベトナムに来ました」."
};
const task = {
  promptJa: "初日に部署の人へ自己紹介してください。",
  promptVi: "Tự giới thiệu với người cùng phòng ngày đầu.",
  modelJa: "初めまして。グエンです。ベトナムから来ました。よろしくお願いします。",
  modelVi: "Rất hân hạnh. Tôi là Nguyễn, đến từ Việt Nam. Mong được giúp đỡ."
};

function pilotLesson(levelCode: string, overrides: Record<string, unknown> = {}) {
  return {
    id: "lesson-id",
    slug: "j5-w01-l01",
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
      vocabulary: [word],
      grammar: [grammarPoint],
      businessUsageVi: "",
      examples: [example],
      nuanceNotesVi: [],
      politenessHierarchyVi: "",
      vietnameseLearnerPitfalls: [],
      summaryVi: [],
      activities: [],
      dialogue: turns,
      productionTasks: [task],
      ...overrides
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
  levelCode = "J5",
  overrides: Record<string, unknown> = {},
  { labels = vietnamese.lessonDetail, locale = "vi", stage = "" } = {}
) {
  // WEB-651: the pilot blocks live in stages; ?stage= opens the one under test.
  window.localStorage.clear();
  window.history.replaceState(null, "", stage ? `?stage=${stage}` : "?");
  apiFetch
    .mockReset()
    .mockResolvedValueOnce(new Response(JSON.stringify(pilotLesson(levelCode, overrides))));
  await act(async () => {
    root.render(
      <LessonDetailClient slug="j5-w01-l01" levelCode={levelCode} labels={labels} locale={locale} />
    );
  });
  await act(async () => {
    await Promise.resolve();
  });
}

function section(testId: string): HTMLElement {
  const element = host.querySelector<HTMLElement>(`[data-testid="${testId}"]`);
  expect(element, testId).toBeTruthy();
  return element!;
}
const pilot = () => section("lesson-pilot-dialogue");
const turnItems = () => [...pilot().querySelectorAll<HTMLElement>("li")];
const current = () =>
  turnItems()
    .map((item, index) => (item.getAttribute("aria-current") === "true" ? index : -1))
    .filter((index) => index >= 0);
function button(name: string, scope: ParentNode = pilot()): HTMLButtonElement {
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
const pilotText = () => pilot().textContent ?? "";

describe("Pilot lesson dialogue", () => {
  it("renders every pilot turn, blind by default, without a second player", async () => {
    await render();
    expect(turnItems()).toHaveLength(4);
    expect(host.querySelector('[data-testid="lesson-dialogue"]')).toBeNull();
    const chips = turnItems().map((item) => item.querySelector("[data-speaker]")?.textContent);
    expect(chips).toEqual(["新入社員", "先輩", "新入社員", "先輩"]);
    for (const turn of turns) {
      expect(pilotText()).not.toContain(turn.japanese);
      expect(pilotText()).not.toContain(turn.vietnamese);
    }
    expect(button("Chữ Nhật").getAttribute("aria-checked")).toBe("false");
    await click("Chữ Nhật");
    expect(pilotText()).toContain(turns[1]!.japanese);
    expect(pilotText()).not.toContain(turns[1]!.vietnamese);
    await click("Tiếng Việt");
    expect(pilotText()).toContain(turns[3]!.vietnamese);
  });

  it("the Understand stage shows the examples with Vietnamese at J5 and without it at J3", async () => {
    await render("J5", {}, { stage: "understand" });
    expect(host.textContent).toContain(example.japanese);
    expect(host.textContent).toContain(example.vietnamese);
    await act(async () => root.unmount());
    root = createRoot(host);
    await render("J3", {}, { stage: "understand" });
    expect(host.textContent).toContain(example.japanese);
    expect(host.textContent).not.toContain(example.vietnamese);
  });

  it("starts blind at J1 too and keeps the toggles", async () => {
    await render("J1");
    expect(pilotText()).not.toContain(turns[0]!.japanese);
    expect(pilotText()).not.toContain(turns[0]!.vietnamese);
    await click("Tiếng Việt");
    expect(pilotText()).toContain(turns[0]!.vietnamese);
  });

  it("Play all plays every pilot turn in order with a moving highlight", async () => {
    await render();
    await click("Phát cả hội thoại");
    expect(played).toEqual(["/turn1.mp3"]);
    expect(current()).toEqual([0]);
    await fire("/turn1.mp3", "ended");
    expect(current()).toEqual([1]);
    await fire("/turn2.mp3", "ended");
    // Turn 3 has no clip: browser speech of its script.
    expect(current()).toEqual([2]);
    expect(speech.speak).toHaveBeenCalledWith(turns[2]!.japanese, expect.anything());
    await act(async () => speech.speak.mock.calls[0]![1].onEnd?.());
    expect(current()).toEqual([3]);
    await fire("/turn4.mp3", "ended");
    expect(current()).toEqual([]);
    expect(played).toEqual(["/turn1.mp3", "/turn2.mp3", "/turn4.mp3"]);
  });

  it("repeat plays only that pilot turn", async () => {
    await render();
    await click("Nghe lại dòng 4");
    expect(played).toEqual(["/turn4.mp3"]);
    expect(current()).toEqual([3]);
    await fire("/turn4.mp3", "ended");
    expect(current()).toEqual([]);
    expect(played).toEqual(["/turn4.mp3"]);
  });

  it("the pilot player applies 1.25x to the playing clip", async () => {
    await render();
    await click("1.25×");
    await click("Phát cả hội thoại");
    expect(audio("/turn1.mp3").playbackRate).toBe(1.25);
    await click("0.75×");
    expect(audio("/turn1.mp3").playbackRate).toBe(0.75);
  });

  it("shows the kana reading under the script by default at J5 and toggles it", async () => {
    await render("J5");
    await click("Chữ Nhật");
    expect(pilotText()).toContain(turns[1]!.reading);
    expect(button("Cách đọc").getAttribute("aria-checked")).toBe("true");
    await click("Cách đọc");
    expect(pilotText()).not.toContain(turns[1]!.reading);
    expect(pilotText()).toContain(turns[1]!.japanese);
  });

  it("hides the kana reading by default at J3 and shows it on request", async () => {
    await render("J3");
    await click("Chữ Nhật");
    expect(pilotText()).not.toContain(turns[1]!.reading);
    await click("Cách đọc");
    expect(pilotText()).toContain(turns[1]!.reading);
  });

  it("role-play mutes the chosen speaker, shows their script during the gap, then continues", async () => {
    await render("J5", {}, { stage: "speak" });
    vi.useFakeTimers();
    await click("Nhập vai 先輩 · Tiền bối");
    expect(button("Nhập vai 先輩 · Tiền bối").getAttribute("aria-pressed")).toBe("true");
    await click("Phát cả hội thoại");
    await fire("/turn1.mp3", "ended");
    // Turn 2 is the learner's: no clip, no speech, its script is shown.
    expect(played).toEqual(["/turn1.mp3"]);
    expect(speech.speak).not.toHaveBeenCalled();
    expect(current()).toEqual([1]);
    expect(pilotText()).toContain("Lượt của bạn");
    expect(turnItems()[1]!.textContent).toContain(turns[1]!.japanese);
    expect(turnItems()[0]!.textContent).not.toContain(turns[0]!.japanese);
    // 19 characters ≈ 3.4 s gap, clamped to 1.5–4 s.
    await act(async () => vi.advanceTimersByTime(3000));
    expect(current()).toEqual([1]);
    await act(async () => vi.advanceTimersByTime(1000));
    expect(current()).toEqual([2]);
    expect(pilotText()).not.toContain("Lượt của bạn");
    expect(turnItems()[1]!.textContent).not.toContain(turns[1]!.japanese);
  });

  it("Stop during a role-play gap ends it and no later turn plays", async () => {
    await render("J5", {}, { stage: "speak" });
    vi.useFakeTimers();
    await click("Nhập vai 先輩 · Tiền bối");
    await click("Phát cả hội thoại");
    await fire("/turn1.mp3", "ended");
    expect(pilotText()).toContain("Lượt của bạn");
    await click("Dừng phát");
    expect(pilotText()).not.toContain("Lượt của bạn");
    expect(current()).toEqual([]);
    await act(async () => vi.advanceTimersByTime(10_000));
    expect(played).toEqual(["/turn1.mp3"]);
    expect(speech.speak).not.toHaveBeenCalled();
  });

  it("turning role-play off plays every turn normally", async () => {
    await render("J5", {}, { stage: "speak" });
    await click("Nhập vai 新入社員 · Nhân viên mới");
    await click("Nhập vai 新入社員 · Nhân viên mới");
    expect(button("Nhập vai 新入社員 · Nhân viên mới").getAttribute("aria-pressed")).toBe("false");
    await click("Phát cả hội thoại");
    expect(played).toEqual(["/turn1.mp3"]);
    expect(pilotText()).not.toContain("Lượt của bạn");
  });

  it("changing the role while a turn is audible stops the session", async () => {
    await render("J5", {}, { stage: "speak" });
    vi.useFakeTimers();
    await click("Phát cả hội thoại");
    expect(played).toEqual(["/turn1.mp3"]);
    expect(current()).toEqual([0]);
    // The learner takes the role of the speaker whose clip is playing.
    await click("Nhập vai 新入社員 · Nhân viên mới");
    expect(button("Nhập vai 新入社員 · Nhân viên mới").getAttribute("aria-pressed")).toBe("true");
    expect(current()).toEqual([]);
    expect(paused).toContain("/turn1.mp3");
    expect(button("Phát cả hội thoại")).toBeTruthy();
    expect(pilotText()).not.toContain("Lượt của bạn");
    // The retired clip's late ended does not continue the old session.
    await fire("/turn1.mp3", "ended");
    await act(async () => vi.advanceTimersByTime(10_000));
    expect(played).toEqual(["/turn1.mp3"]);
    expect(current()).toEqual([]);
    expect(speech.speak).not.toHaveBeenCalled();
    // A new Play all uses the new role: the first turn is now muted.
    await click("Phát cả hội thoại");
    expect(played).toEqual(["/turn1.mp3"]);
    expect(pilotText()).toContain("Lượt của bạn");
  });

  it("changing the role during a muted gap stops the session and hides the script", async () => {
    await render("J5", {}, { stage: "speak" });
    vi.useFakeTimers();
    await click("Nhập vai 新入社員 · Nhân viên mới");
    await click("Phát cả hội thoại");
    expect(current()).toEqual([0]);
    expect(pilotText()).toContain("Lượt của bạn");
    expect(turnItems()[0]!.textContent).toContain(turns[0]!.japanese);
    await click("Nhập vai 新入社員 · Nhân viên mới");
    expect(button("Nhập vai 新入社員 · Nhân viên mới").getAttribute("aria-pressed")).toBe("false");
    expect(current()).toEqual([]);
    expect(pilotText()).not.toContain("Lượt của bạn");
    // Blind again: the revealed script of the muted turn is hidden.
    expect(pilotText()).not.toContain(turns[0]!.japanese);
    await act(async () => vi.advanceTimersByTime(10_000));
    expect(played).toEqual([]);
    expect(speech.speak).not.toHaveBeenCalled();
  });

  it("changing the role during a shadowing gap of role-play stops the session", async () => {
    await render("J5", {}, { stage: "speak" });
    vi.useFakeTimers();
    await click("Chế độ nói theo");
    await click("Nhập vai 先輩 · Tiền bối");
    await click("Phát cả hội thoại");
    await fire("/turn1.mp3", "ended");
    // Turn 1 is audible: shadowing waits after it before the muted turn 2.
    expect(current()).toEqual([0]);
    expect(pilotText()).toContain("Nói theo…");
    await click("Nhập vai 新入社員 · Nhân viên mới");
    expect(button("Nhập vai 新入社員 · Nhân viên mới").getAttribute("aria-pressed")).toBe("true");
    expect(button("Nhập vai 先輩 · Tiền bối").getAttribute("aria-pressed")).toBe("false");
    expect(current()).toEqual([]);
    expect(pilotText()).not.toContain("Nói theo…");
    expect(pilotText()).not.toContain("Lượt của bạn");
    await act(async () => vi.advanceTimersByTime(10_000));
    expect(played).toEqual(["/turn1.mp3"]);
    expect(speech.speak).not.toHaveBeenCalled();
    expect(current()).toEqual([]);
  });

  it("a muted first turn waits before the partner's clip plays", async () => {
    await render("J5", {}, { stage: "speak" });
    vi.useFakeTimers();
    await click("Nhập vai 新入社員 · Nhân viên mới");
    await click("Phát cả hội thoại");
    expect(played).toEqual([]);
    expect(current()).toEqual([0]);
    await act(async () => vi.advanceTimersByTime(1999));
    expect(played).toEqual([]);
    await act(async () => vi.advanceTimersByTime(2000));
    expect(played).toEqual(["/turn2.mp3"]);
    expect(current()).toEqual([1]);
  });
});

describe("Pilot vocabulary, grammar and production", () => {
  it("shows the collocation and the example under the word, with the hosted clip", async () => {
    await render("J5", {}, { stage: "understand" });
    expect(host.textContent).not.toContain(word.collocationJa);
    await click("Cụm từ và ví dụ", section("lesson-vocabulary"));
    const vocabulary = section("lesson-vocabulary");
    expect(vocabulary.textContent).toContain(word.collocationJa);
    expect(vocabulary.textContent).toContain(word.collocationVi);
    expect(vocabulary.textContent).toContain(word.exampleJa);
    expect(vocabulary.textContent).toContain(word.exampleVi);
    expect(vocabulary.querySelector('audio[src="/word.mp3"]')).toBeTruthy();
  });

  it("shows grammar structure, contrast and pitfall with Vietnamese at J3", async () => {
    await render("J3", {}, { stage: "understand" });
    expect(host.textContent).toContain(grammarPoint.structureJa);
    const grammar = section("lesson-grammar");
    expect(grammar.textContent).toContain(grammarPoint.structureJa);
    expect(grammar.textContent).toContain(grammarPoint.contrastJa);
    expect(grammar.textContent).toContain(grammarPoint.contrastVi);
    expect(grammar.textContent).toContain(grammarPoint.pitfallVi);
  });

  it("keeps grammar contrast and pitfall Vietnamese behind a toggle at J2", async () => {
    await render("J2", {}, { stage: "understand" });
    expect(host.textContent).toContain(grammarPoint.contrastJa);
    const grammar = section("lesson-grammar");
    expect(grammar.textContent).toContain(grammarPoint.structureJa);
    expect(grammar.textContent).toContain(grammarPoint.contrastJa);
    expect(grammar.textContent).not.toContain(grammarPoint.contrastVi);
    expect(grammar.textContent).not.toContain(grammarPoint.pitfallVi);
    await click("Giải thích tiếng Việt", grammar);
    expect(grammar.textContent).toContain(grammarPoint.contrastVi);
    expect(grammar.textContent).toContain(grammarPoint.pitfallVi);
  });

  it("keeps grammar contrast and pitfall Vietnamese behind a toggle at J1+", async () => {
    await render("J1+", {}, { stage: "understand" });
    expect(host.textContent).toContain(grammarPoint.structureJa);
    const grammar = section("lesson-grammar");
    expect(grammar.textContent).not.toContain(grammarPoint.pitfallVi);
    await click("Giải thích tiếng Việt", grammar);
    expect(grammar.textContent).toContain(grammarPoint.pitfallVi);
  });

  it("production task reveals the model answer after the toggle", async () => {
    await render("J5", {}, { stage: "speak" });
    expect(host.textContent).toContain(task.promptJa);
    const tasks = section("lesson-production-tasks");
    expect(tasks.textContent).toContain(task.promptJa);
    expect(tasks.textContent).toContain(task.promptVi);
    expect(tasks.querySelector("textarea")).toBeTruthy();
    expect(tasks.textContent).not.toContain(task.modelJa);
    await click("Đáp án mẫu", tasks);
    expect(tasks.textContent).toContain(task.modelJa);
    expect(tasks.textContent).toContain(task.modelVi);
    await click("Đáp án mẫu", tasks);
    expect(tasks.textContent).not.toContain(task.modelJa);
  });

  it("at J1 the production model answer keeps its Vietnamese behind a toggle", async () => {
    await render("J1", {}, { stage: "speak" });
    expect(host.textContent).toContain(task.promptJa);
    const tasks = section("lesson-production-tasks");
    await click("Đáp án mẫu", tasks);
    expect(tasks.textContent).toContain(task.modelJa);
    expect(tasks.textContent).not.toContain(task.modelVi);
    await click("Tiếng Việt", tasks);
    expect(tasks.textContent).toContain(task.modelVi);
  });

  it("a regular lesson without pilot fields renders no pilot sections", async () => {
    await render("J5", { dialogue: undefined, productionTasks: undefined });
    expect(host.querySelector('[data-testid="lesson-pilot-dialogue"]')).toBeNull();
    expect(host.querySelector('[data-testid="lesson-production-tasks"]')).toBeNull();
    expect(section("lesson-dialogue")).toBeTruthy();
  });
});

describe("Pilot UI copy from the message catalog", () => {
  it("the dialogue player and pilot sections read their labels from lessonDetail", async () => {
    const labels = structuredClone(vietnamese.lessonDetail);
    labels.dialoguePlayer.playAll = "CATALOG play all";
    labels.dialoguePlayer.playRole = "CATALOG role {speaker}";
    labels.dialoguePlayer.repeatLine = "CATALOG repeat {line}";
    labels.stages.speakAlong = "CATALOG speak along";
    labels.pilot.model = "CATALOG model";
    labels.pilot.productionSection = "CATALOG production";
    await render("J5", {}, { labels, stage: "speak" });
    expect(button("CATALOG play all")).toBeTruthy();
    expect(button("CATALOG role 先輩 · Tiền bối")).toBeTruthy();
    expect(button("CATALOG repeat 2")).toBeTruthy();
    expect(host.textContent).toContain("CATALOG speak along");
    const tasks = section("lesson-production-tasks");
    expect(tasks.textContent).toContain("CATALOG production");
    expect(button("CATALOG model", tasks)).toBeTruthy();
  });

  it("renders the pilot player in English from en.json", async () => {
    await render("J5", {}, { labels: english.lessonDetail, locale: "en", stage: "speak" });
    expect(button(english.lessonDetail.dialoguePlayer.playAll)).toBeTruthy();
    expect(button("Play 先輩 · Tiền bối")).toBeTruthy();
    expect(host.textContent).toContain(english.lessonDetail.pilot.productionSection);
  });

  it("vi, en and ja define the same non-empty dialogue player and pilot keys", () => {
    for (const group of ["dialoguePlayer", "pilot"] as const) {
      const keys = Object.keys(vietnamese.lessonDetail[group]).sort();
      expect(keys.length, group).toBeGreaterThan(10);
      for (const catalog of [english, japanese]) {
        expect(Object.keys(catalog.lessonDetail[group]).sort(), group).toEqual(keys);
      }
      for (const catalog of [vietnamese, english, japanese])
        for (const value of Object.values(catalog.lessonDetail[group]))
          expect(String(value).trim(), group).not.toBe("");
    }
  });
});
