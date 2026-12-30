// @vitest-environment jsdom

import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";

import {
  grammarTextPreview,
  sanitizeGrammarHtml
} from "../../../../../grammar/_components/grammar-rich-text";
import { hideSentencesInHtml } from "./lesson-content";
import { LessonDetailClient } from "./lesson-detail-client";
import vietnamese from "../../../../../../../messages/vi.json";
import english from "../../../../../../../messages/en.json";
import japanese from "../../../../../../../messages/ja.json";

// WEB-651 layout C: a lesson with a dialogue is studied in five stages.
// The fixture is a shortened copy of the live j5-w01-l01 payload.

const { apiFetch, auth } = vi.hoisted(() => ({
  apiFetch: vi.fn(),
  auth: { userId: null as string | null, isLoading: false }
}));
vi.mock("../../../../../../../lib/go-auth-provider", () => ({ useGoAuth: () => auth }));
vi.mock("../../../../../../../lib/learner-api", () => ({ learnerApiFetchOptional: apiFetch }));
vi.mock("../../../../../../../lib/japanese-speech", () => ({
  speakJapanese: vi.fn(),
  cancelJapaneseSpeech: vi.fn()
}));
vi.mock("@/app/[locale]/quiz/_components/bjt-audio-player", () => ({
  cancelJapaneseSpeechSynthesis: vi.fn(),
  speakJapaneseWithBrowserTts: vi.fn()
}));
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: ReactNode; href: string }) =>
    createElement("a", { href, ...props }, children)
}));

const TARGET = "おはようございます";
const SLUG = "j5-w01-l01";
const storageKey = (learner: string) => `kiokoto:lesson-stage:v1:${learner}:${SLUG}`;
const KEY = storageKey("guest");

const activity = (id: string) => ({
  id,
  questionType: "best_expression",
  stimulusType: "dialogue",
  scenarioJa: "",
  scenarioVi: `Bối cảnh ${id}`,
  stimulusText: `場面 ${id}`,
  audioScript: null,
  audioAssetStatus: "not_required",
  audioUrl: null,
  prompt: `どれですか ${id}`,
  promptVi: `Chọn câu ${id}`,
  answer: "A",
  explanationJa: "正解です",
  explanationVi: "Giải thích",
  options: [
    { key: "A", text: `甲 ${id}`, isCorrect: true, rationaleVi: "Đúng" },
    { key: "B", text: `乙 ${id}`, isCorrect: false, rationaleVi: "Sai" }
  ]
});

const content = {
  schemaVersion: "bjt-lesson-document-v1",
  learningObjectives: [
    "Chào và tự giới thiệu đúng thời điểm.",
    `Nhận biết và sử dụng “${TARGET}。” đúng vai trò.`
  ],
  workplaceScenario: {
    contextJa: `新入社員が初日に挨拶します。 この課では「${TARGET}。」を練習します。`,
    contextVi: "Nhân viên mới chào mọi người trong ngày đầu. Trọng tâm của bài: “chào buổi sáng”.",
    problemVi: "người học cần tạo thiện cảm nhưng chưa biết vai trò của từng người.",
    desiredOutcomeVi: "đối phương hiểu tên của người nói.",
    relationship: "senior-junior"
  },
  knowledgePoints: [
    `Trọng tâm: ${TARGET}。 (chào buổi sáng).`,
    "Kênh giao tiếp: hội thoại; quan hệ: tiền bối – hậu bối.",
    "Văn phong mục tiêu của J5: câu ngắn."
  ],
  vocabulary: [
    { japanese: "新入社員", reading: "しんにゅうしゃいん", meaningVi: "nhân viên mới" },
    { japanese: "部署", reading: "ぶしょ", meaningVi: "phòng ban" }
  ],
  grammar: [{ pattern: "～から来ました", explanationVi: "Nói nơi mình đến từ." }],
  businessUsageVi: "Dùng khi người học cần tạo thiện cảm.",
  examples: [
    {
      japanese: `新入社員：${TARGET}。`,
      vietnamese: "Nhân viên mới: Chào buổi sáng.",
      noteVi: "Dùng vào buổi sáng."
    },
    {
      japanese: `先輩：${TARGET}。今日もよろしく。`,
      vietnamese: "Tiền bối: Chào buổi sáng.",
      noteVi: "Câu đáp."
    },
    { japanese: "初めまして、グエンです。", vietnamese: "Rất hân hạnh.", noteVi: "So sánh." }
  ],
  nuanceNotesVi: ["Dùng vào buổi sáng.", "Nói rõ ràng."],
  politenessHierarchyVi: "",
  vietnameseLearnerPitfalls: ["Dịch từng chữ."],
  activities: [activity("q1"), activity("q2")],
  summaryVi: ["Nắm được sắc thái của câu chào."],
  dialogue: [
    {
      speakerJa: "新入社員",
      speakerVi: "Nhân viên mới",
      japanese: `${TARGET}。`,
      reading: `${TARGET}。`,
      vietnamese: "Chào buổi sáng ạ.",
      audioUrl: "/turn1.mp3"
    },
    {
      speakerJa: "先輩",
      speakerVi: "Tiền bối",
      japanese: "新入社員の方ですか。",
      reading: "しんにゅうしゃいんのかたですか。",
      vietnamese: "Bạn là nhân viên mới à?",
      audioUrl: "/turn2.mp3"
    }
  ],
  productionTasks: [
    {
      promptJa: "挨拶してください。",
      promptVi: "Hãy chào.",
      modelJa: "初めまして。",
      modelVi: "Rất hân hạnh."
    }
  ]
};

const lesson = {
  id: "lesson-id",
  slug: SLUG,
  levelCode: "J5",
  sortOrder: 1,
  titleVi: "Chào hỏi tại nơi làm việc",
  titleJa: `職場の挨拶：${TARGET}。`,
  titleJaFurigana: [
    { text: "職場", reading: "しょくば" },
    { text: "の" },
    { text: "挨拶", reading: "あいさつ" },
    { text: `：${TARGET}。` }
  ],
  descriptionVi: "Mô tả",
  descriptionJa: `挨拶します。 ${TARGET}。`,
  weekNumber: 1,
  unitType: "lesson",
  unitOrder: 1,
  estimatedDurationMin: 26,
  difficulty: "foundation",
  skillTags: [],
  businessTopics: [],
  contentVersion: "t",
  prevLesson: null,
  nextLesson: { slug: "j5-w01-l02", titleVi: "Bài hai", sortOrder: 2 },
  contents: [
    {
      sortOrder: 1,
      contentType: "vocabulary",
      content: {
        id: "v1",
        headword: "補足語",
        reading: "ほそくご",
        shortMeaningVi: "từ bổ sung",
        senses: []
      }
    }
  ],
  isCompleted: false,
  canSaveProgress: false,
  lessonContent: content
};

let root: Root;
let host: HTMLDivElement;
let played: string[];
let paused: string[];
let renders = 0;

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal("scrollTo", vi.fn());
  Element.prototype.scrollIntoView = vi.fn();
  window.localStorage.clear();
  Object.assign(auth, { userId: null, isLoading: false });
  window.history.replaceState(null, "", `/vi/levels/J5/lessons/${SLUG}`);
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
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(async () => {
  await act(async () => root.unmount());
  host.remove();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

/** Opens the lesson page like a fresh visit (a new key remounts it); the URL is kept. */
async function open(overrides: Record<string, unknown> = {}, levelCode = "J5") {
  apiFetch
    .mockReset()
    .mockImplementation(
      async () => new Response(JSON.stringify({ ...lesson, levelCode, ...overrides }))
    );
  renders += 1;
  await act(async () => {
    root.render(
      <LessonDetailClient
        key={renders}
        slug={SLUG}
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

const all = (testId: string) => [
  ...host.querySelectorAll<HTMLElement>(`[data-testid="${testId}"]`)
];
function one(testId: string): HTMLElement {
  const found = all(testId);
  expect(found.length, `elements ${testId}`).toBe(1);
  return found[0]!;
}
const visible = (element: Element) => element.closest("[hidden]") === null;
const stage = (name: string) => host.querySelector<HTMLElement>(`[data-stage="${name}"]`);
const visibleStages = () =>
  [...host.querySelectorAll<HTMLElement>("[data-stage]")]
    .filter(visible)
    .map((element) => element.dataset.stage);
function button(name: string, scope: ParentNode = host): HTMLButtonElement {
  const found = [...scope.querySelectorAll<HTMLButtonElement>("button")].find(
    (b) => visible(b) && (b.getAttribute("aria-label") === name || b.textContent?.trim() === name)
  );
  expect(found, `button ${name}`).toBeTruthy();
  return found!;
}
const click = (name: string, scope?: ParentNode) => act(async () => button(name, scope).click());
const bar = () => one("lesson-stage-bar");
const next = () => click("Tiếp tục", bar());
const advance = async (steps: number) => {
  for (let i = 0; i < steps; i += 1) await next();
};
const plainUrl = () => window.history.replaceState(null, "", `/vi/levels/J5/lessons/${SLUG}`);
/** Opens as a signed-in learner; `userId` null is a guest. */
async function openAs(userId: string | null, overrides: Record<string, unknown> = {}) {
  auth.userId = userId;
  await open({ canSaveProgress: userId !== null, ...overrides });
}
const answer = async (id: string) => {
  await click(`A.甲 ${id}`);
  await click("Kiểm tra đáp án");
};
/** Types like a learner: React listens to the native value setter. */
async function type(field: HTMLInputElement | HTMLTextAreaElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(field), "value")!.set!;
  await act(async () => {
    setter.call(field, value);
    field.dispatchEvent(new Event("input", { bubbles: true }));
  });
}
const saved = (learner = "guest") =>
  JSON.parse(window.localStorage.getItem(storageKey(learner)) ?? "null");
/** Names of the stages the contents mark as done, or as only opened. */
const marked = (state: "done" | "seen") =>
  [...host.querySelectorAll<HTMLElement>(`aside [data-${state}="true"]`)].map(
    (element) => element.querySelector("[data-stage-name]")?.textContent
  );
const puts = () =>
  apiFetch.mock.calls.filter(([, init]) => (init as RequestInit | undefined)?.method === "PUT");
const answerPut = (isCompleted: boolean) =>
  apiFetch.mockResolvedValueOnce(new Response(JSON.stringify({ isCompleted })));
const nextLessonLinks = () =>
  [...host.querySelectorAll('a[href="/vi/levels/J5/lessons/j5-w01-l02"]')].filter(visible);
function textSwitch(name: string): HTMLButtonElement {
  const found = [
    ...one("lesson-pilot-dialogue").querySelectorAll<HTMLButtonElement>('[role="switch"]')
  ].find((element) => element.textContent?.includes(name));
  expect(found, `switch ${name}`).toBeTruthy();
  return found!;
}
const checked = (name: string) => textSwitch(name).getAttribute("aria-checked");

describe("Pilot lesson stages", () => {
  it("opens at Listen with one progress bar, one bottom bar and one player", async () => {
    await open();
    expect(one("lesson-stage-progress").textContent).toContain("Chặng 1/5");
    expect(one("lesson-stage-progress").textContent).toContain("Nghe");
    expect(host.querySelectorAll('[role="progressbar"]')).toHaveLength(1);
    expect(all("lesson-stage-bar")).toHaveLength(1);
    expect(all("lesson-bottom-bar")).toHaveLength(0);
    expect(visibleStages()).toEqual(["listen"]);
    expect(all("lesson-pilot-dialogue")).toHaveLength(1);
    expect(all("lesson-dialogue")).toHaveLength(0);
  });

  it("the initial Listen DOM never contains the target sentence", async () => {
    await open();
    expect(checked("Chữ Nhật")).toBe("false");
    expect(host.innerHTML).not.toContain(TARGET);
    await act(async () => textSwitch("Chữ Nhật").click());
    expect(host.innerHTML).toContain(TARGET);
  });

  it("walks through the five stages and keeps a single player", async () => {
    await open();
    for (const [index, name] of ["understand", "speak", "check", "wrap"].entries()) {
      await next();
      expect(visibleStages()).toEqual([name]);
      expect(one("lesson-stage-progress").textContent).toContain(`Chặng ${index + 2}/5`);
      expect(all("lesson-pilot-dialogue")).toHaveLength(1);
    }
    await click("Quay lại", bar());
    expect(visibleStages()).toEqual(["check"]);
  });

  it("shows Next lesson only in the wrap-up stage", async () => {
    await open();
    for (let i = 0; i < 4; i += 1) {
      expect(nextLessonLinks(), `stage ${i + 1}`).toHaveLength(0);
      await next();
    }
    expect(nextLessonLinks()).toHaveLength(1);
  });

  it("puts each block in its stage and the extra contents before the wrap-up", async () => {
    await open();
    await next();
    expect(stage("understand")!.textContent).toContain("ぶしょ");
    expect(stage("understand")!.textContent).toContain("補足語");
    // The key sentence drops the speaker of the example it comes from.
    expect(stage("understand")!.textContent).toContain("Chào buổi sáng.");
    expect(stage("understand")!.textContent).not.toContain("Nhân viên mới:");
    expect(stage("understand")!.textContent).toContain("新入社員が初日に挨拶します。");
    await next();
    expect(stage("speak")!.textContent).toContain("Nhớ lại từ vựng");
    expect(stage("speak")!.textContent).toContain("挨拶してください。");
    expect(visible(one("lesson-pilot-dialogue"))).toBe(true);
    expect(button("Chế độ nói theo")).toBeTruthy();
    await next();
    expect(stage("check")!.textContent).toContain("どれですか q1");
    await next();
    expect(stage("wrap")!.textContent).toContain(TARGET);
    expect(stage("wrap")!.textContent).not.toContain("補足語");
  });

  it("keeps authoring metadata out of the study flow", async () => {
    await open();
    for (let i = 0; i < 4; i += 1) await next();
    const flow = [...host.querySelectorAll("[data-stage]")].map((s) => s.textContent).join("\n");
    expect(flow).toContain(TARGET);
    for (const text of [
      "người học cần",
      "Kênh giao tiếp",
      "Văn phong mục tiêu",
      "この課では",
      "Trọng tâm của bài"
    ])
      expect(flow, text).not.toContain(text);
  });

  it("does not repeat a paragraph inside the Understand stage", async () => {
    await open();
    await next();
    const texts = [...stage("understand")!.querySelectorAll("p, li")]
      .filter((element) => element.querySelector("p, li, button") === null)
      .map((element) => element.textContent!.trim())
      .filter((text) => text.length > 6);
    expect(texts.length).toBeGreaterThan(3);
    expect(texts).toEqual([...new Set(texts)]);
  });

  it("text switches have noun labels and expose their state", async () => {
    await open();
    expect(checked("Chữ Nhật")).toBe("false");
    expect(checked("Cách đọc")).toBe("true");
    expect(checked("Tiếng Việt")).toBe("false");
    await act(async () => textSwitch("Chữ Nhật").click());
    expect(checked("Chữ Nhật")).toBe("true");
    for (let i = 0; i < 4; i += 1) await next();
    const names = [...host.querySelectorAll("button")].map((b) => b.textContent?.trim() ?? "");
    expect(names.length).toBeGreaterThan(5);
    expect(names.filter((name) => /^(Ẩn|Hiện) /u.test(name))).toEqual([]);
  });

  it("keeps the reading switch off by default at J3", async () => {
    await open({}, "J3");
    expect(checked("Cách đọc")).toBe("false");
  });

  it("names the speaker in Vietnamese with furigana the lesson provides", async () => {
    await open();
    const lines = [...one("lesson-pilot-dialogue").querySelectorAll("li")];
    expect(lines[0]!.textContent).toContain("Nhân viên mới");
    expect(lines[0]!.querySelector("ruby rt")?.textContent).toBe("しんにゅうしゃいん");
    // The payload has no reading for 先輩: plain kanji, nothing invented.
    expect(lines[1]!.textContent).toContain("先輩");
    expect(lines[1]!.querySelector("rt")).toBeNull();
  });

  it("changing the stage stops the playing dialogue", async () => {
    await open();
    await click("Phát cả hội thoại");
    expect(played).toEqual(["/turn1.mp3"]);
    await next();
    expect(paused).toContain("/turn1.mp3");
    expect(one("lesson-pilot-dialogue").querySelector('[aria-current="true"]')).toBeNull();
  });

  it("a role chosen in Speak does not mute the Listen stage", async () => {
    await open();
    await next();
    await next();
    await click("Nhập vai 新入社員 · Nhân viên mới");
    await click("Quay lại", bar());
    await click("Quay lại", bar());
    await click("Phát cả hội thoại");
    expect(played).toEqual(["/turn1.mp3"]);
  });

  it("keeps quiz answers when moving between stages", async () => {
    await open();
    for (let i = 0; i < 3; i += 1) await next();
    await click("A.甲 q1");
    await click("Kiểm tra đáp án");
    expect(stage("check")!.textContent).toContain("Chính xác");
    await next();
    expect(stage("wrap")!.textContent).toContain("1/2");
    await click("Quay lại", bar());
    expect(stage("check")!.textContent).toContain("Chính xác");
  });

  it("skips a stage without data and counts only the real ones", async () => {
    await open({ lessonContent: { ...content, activities: [] } });
    expect(one("lesson-stage-progress").textContent).toContain("Chặng 1/4");
    for (let i = 0; i < 3; i += 1) await next();
    expect(visibleStages()).toEqual(["wrap"]);
  });
});

describe("Pilot lesson resume and review", () => {
  const everyStage = ["listen", "understand", "speak", "check", "wrap"];

  it("resumes the saved stage with its finished stages", async () => {
    await open();
    await next();
    await next();
    expect(window.location.search).toBe("?stage=speak");
    window.history.replaceState(null, "", `/vi/levels/J5/lessons/${SLUG}`);
    await open();
    expect(visibleStages()).toEqual(["speak"]);
    expect(host.querySelectorAll('aside [data-done="true"]')).toHaveLength(2);
    expect(JSON.parse(window.localStorage.getItem(KEY)!).stage).toBe("speak");
  });

  it("a stage in the URL wins over the saved one", async () => {
    window.localStorage.setItem(KEY, JSON.stringify({ stage: "speak", done: ["listen"] }));
    window.history.replaceState(null, "", "?stage=check");
    await open();
    expect(visibleStages()).toEqual(["check"]);
  });

  it("ignores broken storage and unknown stages", async () => {
    window.localStorage.setItem(KEY, '{"stage":"nope","done":"x"');
    window.history.replaceState(null, "", "?stage=nope");
    await open();
    expect(visibleStages()).toEqual(["listen"]);
    window.localStorage.setItem(KEY, '{"stage":"nope","done":["nope"]}');
    await open();
    expect(visibleStages()).toEqual(["listen"]);
  });

  it("a guest who finished reopens in review and can study by stage again", async () => {
    await open();
    for (let i = 0; i < 4; i += 1) await next();
    await click("Đánh dấu hoàn thành");
    // A guest finish stays on this device.
    expect(apiFetch).toHaveBeenCalledTimes(1);
    await open();
    expect(visibleStages()).toEqual(everyStage);
    expect(all("lesson-pilot-dialogue")).toHaveLength(1);
    expect(checked("Chữ Nhật")).toBe("true");
    await click("Học lại theo chặng");
    expect(visibleStages()).toEqual(["listen"]);
    expect(checked("Chữ Nhật")).toBe("false");
  });

  it("a lesson completed on the server opens in review", async () => {
    await open({ isCompleted: true, canSaveProgress: true });
    expect(visibleStages()).toEqual(everyStage);
  });

  it("the server status wins over a local finish for a signed-in learner", async () => {
    window.localStorage.setItem(KEY, JSON.stringify({ stage: "wrap", done: [], completed: true }));
    await openAs("user-a", { isCompleted: false });
    // The guest record on this device is not the account's.
    expect(visibleStages()).toEqual(["listen"]);
  });

  it("the wrap-up saves completion through the progress API and opens the review", async () => {
    await open({ canSaveProgress: true });
    for (let i = 0; i < 4; i += 1) await next();
    apiFetch.mockResolvedValueOnce(new Response(JSON.stringify({ isCompleted: true })));
    await click("Đánh dấu hoàn thành");
    expect(apiFetch).toHaveBeenLastCalledWith(
      `/api/levels/lessons/${SLUG}/progress`,
      expect.objectContaining({ method: "PUT", body: JSON.stringify({ completed: true }) })
    );
    await click("Ôn lại toàn bài");
    expect(visibleStages()).toEqual(everyStage);
  });
});

// Review round 1 of 96e26cff.
describe("Listen keeps the target sentence out of the DOM", () => {
  const page = () => document.documentElement.innerHTML;

  it("going back to Listen after Understand and Speak leaves no target text", async () => {
    await open();
    await next();
    expect(page()).toContain(TARGET);
    await click("Quay lại", bar());
    expect(page()).not.toContain(TARGET);
    await advance(2);
    await click("Quay lại", bar());
    await click("Quay lại", bar());
    expect(visibleStages()).toEqual(["listen"]);
    expect(page()).not.toContain(TARGET);
  });

  it("jumping back to Listen from the contents leaves no target text", async () => {
    await open();
    await advance(4);
    await click("Mục lục", bar());
    await act(async () =>
      host.querySelector<HTMLButtonElement>('[role="dialog"] ol button')!.click()
    );
    expect(visibleStages()).toEqual(["listen"]);
    expect(page()).not.toContain(TARGET);
  });

  it("names the replay buttons by line number while the text is hidden", async () => {
    await open();
    const names = [...one("lesson-pilot-dialogue").querySelectorAll("li button")].map((b) =>
      b.getAttribute("aria-label")
    );
    expect(names).toEqual(["Nghe lại dòng 1", "Nghe lại dòng 2"]);
  });

  it("keeps drafts, self-checks and the open card of a stage that was left", async () => {
    await open();
    await advance(2);
    const field = () => stage("speak")!.querySelector<HTMLInputElement>("form input")!;
    const task = () => one("lesson-production-tasks");
    const draft = () => task().querySelector<HTMLTextAreaElement>("textarea")!;
    const tick = () => task().querySelector<HTMLInputElement>('[type="checkbox"]')!;
    await type(field(), "しん");
    await type(draft(), "初めまして");
    await act(async () => tick().click());
    await click("Mục sau");
    await next();
    await click("Quay lại", bar());
    expect(field().value).toBe("しん");
    expect(draft().value).toBe("初めまして");
    expect(tick().checked).toBe(true);
    expect(stage("speak")!.textContent).toContain("2/2");
  });
});

describe("Pilot lesson completion and score", () => {
  it("a failed save records no finish for the account or for a guest", async () => {
    window.history.replaceState(null, "", "?stage=wrap");
    await openAs("user-a");
    apiFetch.mockResolvedValueOnce(new Response("{}", { status: 500 }));
    await click("Đánh dấu hoàn thành");
    expect(host.querySelector('[role="alert"]')?.textContent).toContain("Không thể lưu tiến độ");
    expect(button("Đánh dấu hoàn thành").getAttribute("aria-pressed")).toBe("false");
    expect(marked("done")).toEqual([]);
    expect(saved()).toBeNull();
    expect(saved("user-a")).toMatchObject({ completed: false, done: [] });
    plainUrl();
    await openAs(null);
    expect(visibleStages()).toEqual(["listen"]);
  });

  it("a saved finish stays with the account and is not copied to the guest", async () => {
    window.history.replaceState(null, "", "?stage=wrap");
    await openAs("user-a");
    answerPut(true);
    await click("Đánh dấu hoàn thành");
    expect(button("Đã hoàn thành").getAttribute("aria-pressed")).toBe("true");
    plainUrl();
    await openAs(null);
    expect(visibleStages()).toEqual(["listen"]);
  });

  it("taking the finish back in the review returns to the wrap-up", async () => {
    await openAs("user-a", { isCompleted: true });
    expect(visibleStages()).toHaveLength(5);
    answerPut(false);
    await click("Đã hoàn thành");
    expect(visibleStages()).toEqual(["wrap"]);
    expect(button("Đánh dấu hoàn thành")).toBeTruthy();
  });

  it("studying again does not add the old answers to the new score", async () => {
    await openAs("user-a");
    await advance(3);
    await answer("q1");
    await next();
    expect(stage("wrap")!.textContent).toContain("Đúng 1/2 câu");
    answerPut(true);
    await click("Đánh dấu hoàn thành");
    await click("Ôn lại toàn bài", bar());
    await click("Học lại theo chặng");
    // Undo the finish, so an automatic save of the new attempt would be sent.
    await advance(4);
    answerPut(false);
    await click("Đã hoàn thành");
    const before = puts().length;
    await click("Quay lại", bar());
    expect(stage("check")!.textContent).not.toContain("Chính xác");
    await click("Mục sau");
    await answer("q2");
    await next();
    expect(stage("wrap")!.textContent).toContain("Đúng 1/2 câu");
    expect(puts()).toHaveLength(before);
    expect(marked("done")).not.toContain("Kiểm tra");
  });

  it("studying again straight to the wrap-up shows no old score or draft", async () => {
    const draft = () =>
      one("lesson-production-tasks").querySelector<HTMLTextAreaElement>("textarea")!;
    await open();
    await advance(2);
    await type(draft(), "下書き");
    await next();
    await answer("q1");
    await next();
    await click("Đánh dấu hoàn thành");
    await click("Ôn lại toàn bài", bar());
    await click("Học lại theo chặng");
    await advance(2);
    expect(draft().value).toBe("");
    await advance(2);
    expect(stage("wrap")!.textContent).not.toMatch(/Đúng \d/u);
  });

  it("trying a question again takes its result out of the score", async () => {
    await open();
    await advance(3);
    await answer("q1");
    await click(vietnamese.lessonDetail.retryAnswer);
    await next();
    expect(stage("wrap")!.textContent).not.toMatch(/Đúng \d/u);
  });

  it("a reopened finished lesson shows no made-up score", async () => {
    await openAs("user-a", { isCompleted: true });
    expect(stage("wrap")!.textContent).toContain("Nắm được sắc thái");
    expect(stage("wrap")!.textContent).not.toMatch(/Đúng \d/u);
  });

  it("the review opens only after the lesson is finished", async () => {
    window.history.replaceState(null, "", "?stage=wrap");
    await open();
    expect(bar().textContent).not.toContain("Ôn lại toàn bài");
    await click("Đánh dấu hoàn thành");
    await click("Ôn lại toàn bài", bar());
    expect(visibleStages()).toHaveLength(5);
  });
});

describe("Pilot lesson links and stage marks", () => {
  it("a stage opened from a link is the one resumed later", async () => {
    window.localStorage.setItem(KEY, JSON.stringify({ stage: "speak", done: ["listen"] }));
    window.history.replaceState(null, "", "?stage=check");
    await open();
    plainUrl();
    await open();
    expect(visibleStages()).toEqual(["check"]);
    expect(saved().done).toEqual(["listen"]);
  });

  it("reloading after the quiz finished the lesson opens the review", async () => {
    await openAs("user-a");
    await advance(3);
    await answer("q1");
    await click("Mục sau");
    answerPut(true);
    await answer("q2");
    expect(puts()).toHaveLength(1);
    await next();
    expect(visibleStages()).toEqual(["wrap"]);
    await openAs("user-a", { isCompleted: true });
    expect(visibleStages()).toHaveLength(5);
  });

  it("a deliberate link still opens its stage in a finished lesson", async () => {
    window.history.replaceState(null, "", "?stage=speak");
    await openAs("user-a", { isCompleted: true });
    expect(visibleStages()).toEqual(["speak"]);
  });

  it("two accounts on one device keep separate stages and restarts", async () => {
    await openAs("user-a", { isCompleted: true });
    await click("Học lại theo chặng");
    await next();
    plainUrl();
    await openAs("user-b", { isCompleted: true });
    expect(visibleStages()).toHaveLength(5);
    plainUrl();
    await openAs("user-a", { isCompleted: true });
    expect(visibleStages()).toEqual(["understand"]);
    expect(marked("done")).toEqual(["Nghe"]);
  });

  it("waits for the account before reading its saved stage", async () => {
    window.localStorage.setItem(storageKey("user-a"), JSON.stringify({ stage: "speak" }));
    auth.isLoading = true;
    await openAs(null, { canSaveProgress: true });
    expect(visibleStages()).toEqual([]);
    auth.isLoading = false;
    await openAs("user-a");
    expect(visibleStages()).toEqual(["speak"]);
  });

  it("marks the quiz done only when every question was checked", async () => {
    await open();
    await advance(4);
    expect(marked("done")).toEqual(["Nghe", "Hiểu", "Nói/Luyện"]);
    expect(marked("seen")).toContain("Kiểm tra");
    await click("Quay lại", bar());
    await answer("q1");
    await click("Mục sau");
    await answer("q2");
    expect(marked("done")).toContain("Kiểm tra");
  });

  it("finishing from a wrap-up link does not mark the skipped stages", async () => {
    window.history.replaceState(null, "", "?stage=wrap");
    await open();
    await click("Đánh dấu hoàn thành");
    expect(marked("done")).toEqual(["Tổng kết"]);
    expect(saved().done).toEqual(["wrap"]);
  });
});

describe("Pilot lesson focus and announcements", () => {
  const dialog = () => host.querySelector<HTMLElement>('[role="dialog"]');
  const press = (key: string, shiftKey = false) =>
    act(async () => {
      document.activeElement!.dispatchEvent(
        new KeyboardEvent("keydown", { key, shiftKey, bubbles: true, cancelable: true })
      );
    });

  it("moving to Speak focuses a region that includes the player", async () => {
    await open();
    await advance(2);
    expect(document.activeElement!.getAttribute("aria-label")).toBe(
      vietnamese.lessonDetail.stages.speak
    );
    expect(document.activeElement!.contains(one("lesson-pilot-dialogue"))).toBe(true);
  });

  it("announces the stage name and number", async () => {
    await open();
    const live = one("lesson-stage-progress");
    expect(live.getAttribute("aria-live")).toBe("polite");
    await next();
    expect(one("lesson-stage-progress")).toBe(live);
    expect(live.textContent).toBe("Chặng 2/5 · Hiểu");
  });

  it("the contents sheet traps Tab and gives the focus back", async () => {
    await open();
    await click("Mục lục", bar());
    const inside = [...dialog()!.querySelectorAll<HTMLElement>("button, summary")];
    expect(document.activeElement).toBe(inside[0]);
    await press("Tab", true);
    expect(document.activeElement).toBe(inside.at(-1));
    await press("Tab");
    expect(document.activeElement).toBe(inside[0]);
    await press("Escape");
    expect(dialog()).toBeNull();
    expect(document.activeElement).toBe(button("Mục lục", bar()));
    await click("Mục lục", bar());
    await click(vietnamese.lessonDetail.close, dialog()!);
    expect(document.activeElement).toBe(button("Mục lục", bar()));
  });

  it("choosing the current stage in the sheet does not lose the focus", async () => {
    await open();
    await click("Mục lục", bar());
    await act(async () => dialog()!.querySelector<HTMLButtonElement>("ol button")!.click());
    expect(document.activeElement!.getAttribute("aria-label")).toBe("Nghe");
  });

  it("jumping inside the review stops the audio and focuses the section", async () => {
    await openAs("user-a", { isCompleted: true });
    await click("Phát cả hội thoại");
    await click("Mục lục", bar());
    await act(async () => dialog()!.querySelectorAll<HTMLButtonElement>("ol button")[3]!.click());
    expect(paused).toContain("/turn1.mp3");
    expect(dialog()).toBeNull();
    expect(document.activeElement).toBe(stage("check"));
  });
});

describe("Pilot lesson example practice", () => {
  it("offers speed and hidden text for the examples on request", async () => {
    const examples = content.examples.map((example, index) => ({
      ...example,
      audioUrl: `/example${index}.mp3`
    }));
    await open({ lessonContent: { ...content, examples } });
    await next();
    const section = one("lesson-examples");
    expect(section.textContent).toContain("初めまして、グエンです。");
    expect(section.querySelector('[role="switch"]')).toBeNull();
    await click("Luyện nghe ví dụ", section);
    await click("0.75×", section);
    await click("Nghe câu 2", section);
    const clip = section.querySelector<HTMLAudioElement>('[src="/example2.mp3"]')!;
    expect(played).toEqual(["/example2.mp3"]);
    expect(clip.playbackRate).toBe(0.75);
    await act(async () => section.querySelector<HTMLButtonElement>('[role="switch"]')!.click());
    expect(section.innerHTML).not.toContain("初めまして、グエンです。");
    expect(all("lesson-pilot-dialogue")).toHaveLength(1);
  });

  const withClips = {
    ...content,
    examples: content.examples.map((example, index) => ({
      ...example,
      audioUrl: `/example${index}.mp3`
    }))
  };

  it("the speed and the text switch also apply to the key sentence", async () => {
    await open({ lessonContent: withClips });
    await next();
    const section = one("lesson-examples");
    await click("Luyện nghe ví dụ", section);
    await click("0.75×", section);
    const understand = stage("understand")!;
    const clip = understand.querySelector<HTMLAudioElement>('[src="/example0.mp3"]')!;
    await act(async () => clip.parentElement!.querySelector("button")!.click());
    expect(played).toEqual(["/example0.mp3"]);
    expect(clip.playbackRate).toBe(0.75);
    expect(understand.innerHTML).toContain(TARGET);
    await act(async () => section.querySelector<HTMLButtonElement>('[role="switch"]')!.click());
    // Neither as text nor as the name of its button.
    expect(understand.innerHTML).not.toContain(TARGET);
  });

  it("the review shows the examples that were hidden while studying", async () => {
    await open({ lessonContent: withClips });
    await next();
    const section = one("lesson-examples");
    await click("Luyện nghe ví dụ", section);
    await act(async () => section.querySelector<HTMLButtonElement>('[role="switch"]')!.click());
    expect(stage("understand")!.textContent).not.toContain("初めまして、グエンです。");
    await advance(3);
    await click("Đánh dấu hoàn thành");
    await click("Ôn lại toàn bài", bar());
    expect(stage("understand")!.textContent).toContain("初めまして、グエンです。");
    expect(stage("understand")!.textContent).toContain(TARGET);
  });

  // The live J5 texts that quote a practised sentence.
  const quoting = {
    ...withClips,
    knowledgePoints: ["Người mới nên nói “初めまして、グエンです。” sau lời chào."],
    vocabulary: [
      {
        ...content.vocabulary[0]!,
        collocationJa: "初めまして、グエンです",
        collocationVi: "rất hân hạnh, tôi là Nguyễn"
      }
    ],
    examples: withClips.examples.map((example, index) => ({
      ...example,
      noteVi: [
        `Nói “${TARGET}。” rõ và vừa đủ trang trọng.`,
        `Câu đáp tự nhiên khi nghe “${TARGET}。”.`,
        `So sánh: câu này dùng để tự giới thiệu, còn “${TARGET}。” dùng để chào.`
      ][index]
    })),
    nuanceNotesVi: ["“今日もよろしく。” thân mật hơn."],
    vietnameseLearnerPitfalls: [
      "Chỉ nói 「はい」 nhưng không xác nhận.",
      `Dùng “${TARGET}。” ở sai quan hệ quyền lực.`
    ]
  };

  it("hidden text also hides the practised sentences quoted in notes", async () => {
    await open({ lessonContent: quoting });
    await next();
    const understand = stage("understand")!;
    const section = one("lesson-examples");
    await click(vietnamese.lessonDetail.stages.usage, understand);
    const sentences = [TARGET, "初めまして、グエンです", "今日もよろしく"];
    for (const sentence of sentences) expect(understand.textContent).toContain(sentence);
    await click("Luyện nghe ví dụ", section);
    await act(async () => section.querySelector<HTMLButtonElement>('[role="switch"]')!.click());
    // The markup covers the visible text, closed details, aria-label and title.
    for (const sentence of sentences) expect(understand.innerHTML).not.toContain(sentence);
    // The translation, the rest of each note and the buttons stay.
    for (const text of [
      "Tiền bối: Chào buổi sáng.",
      "Nói “…” rõ và vừa đủ trang trọng.",
      "Câu đáp tự nhiên khi nghe “…”.",
      "còn “…” dùng để chào.",
      "Người mới nên nói “…” sau lời chào.",
      "rất hân hạnh, tôi là Nguyễn",
      "“…” thân mật hơn.",
      "Chỉ nói 「はい」 nhưng không xác nhận.",
      "Dùng “…” ở sai quan hệ quyền lực."
    ])
      expect(understand.textContent).toContain(text);
    expect(button("Nghe câu 1", section)).toBeTruthy();
    await act(async () => section.querySelector<HTMLButtonElement>('[role="switch"]')!.click());
    expect(section.textContent).toContain(`Câu đáp tự nhiên khi nghe “${TARGET}。”.`);
    await act(async () => section.querySelector<HTMLButtonElement>('[role="switch"]')!.click());
    await advance(3);
    await click("Đánh dấu hoàn thành");
    await click("Ôn lại toàn bài", bar());
    for (const sentence of sentences) expect(stage("understand")!.textContent).toContain(sentence);
    expect(stage("understand")!.textContent).not.toContain("“…”");
  });

  it("hidden text also hides the practised sentences quoted in word translations", async () => {
    const meaningVi = `nhân viên mới, người nói “${TARGET}。” trước`;
    const collocationVi = "lời giới thiệu “初めまして、グエンです。” của nhân viên mới";
    const exampleVi = "Nhân viên mới nghe “今日もよろしく。” mỗi sáng.";
    const word = {
      ...content.vocabulary[0]!,
      meaningVi,
      collocationJa: "新入社員の挨拶",
      collocationVi,
      exampleJa: "新入社員が挨拶します。",
      exampleVi
    };
    await open({ lessonContent: { ...withClips, vocabulary: [word] } });
    await next();
    const words = one("lesson-vocabulary");
    const section = one("lesson-examples");
    const japaneseText = () => section.querySelector<HTMLButtonElement>('[role="switch"]')!;
    await click(vietnamese.lessonDetail.stages.usage, words);
    await click("Luyện nghe ví dụ", section);
    for (const text of [meaningVi, collocationVi, exampleVi])
      expect(words.textContent).toContain(text);
    await act(async () => japaneseText().click());
    for (const sentence of [TARGET, "初めまして、グエンです", "今日もよろしく"])
      expect(words.innerHTML).not.toContain(sentence);
    for (const text of [
      "nhân viên mới, người nói “…” trước",
      "lời giới thiệu “…” của nhân viên mới",
      "Nhân viên mới nghe “…” mỗi sáng.",
      word.collocationJa,
      word.exampleJa
    ])
      expect(words.textContent).toContain(text);
    await act(async () => japaneseText().click());
    for (const text of [meaningVi, collocationVi, exampleVi])
      expect(words.textContent).toContain(text);
  });

  // Words, kanji and grammar linked to the lesson in the database quote sentences too.
  const linked = [
    {
      contentType: "vocabulary",
      content: {
        id: "v1",
        headword: "挨拶語",
        reading: "あいさつご",
        shortMeaningVi: null,
        senses: [{ meaningVi: `lời chào, như “${TARGET}。” buổi sáng`, pos: null }]
      }
    },
    {
      contentType: "kanji",
      content: {
        id: "k1",
        character: "早",
        meaningVi: `sớm, gốc của “${TARGET}。”`,
        onyomi: "ソウ",
        kunyomi: "はや",
        components: [],
        examples: [{ word: "早朝", reading: "そうちょう", meaningVi: `lúc nói “${TARGET}。”` }]
      }
    },
    {
      contentType: "grammar",
      content: {
        id: "g1",
        pattern: "～と申します",
        meaningVi: "tự giới thiệu: “初めまして、グエンです。”",
        // The tags split the sentence.
        details: [
          { explanationVi: "<p>Khi gặp lần đầu nói “<b>初めまして</b>、グエンです。” trước.</p>" }
        ]
      }
    },
    {
      contentType: "grammar",
      content: {
        id: "g2",
        pattern: "～ございます",
        meaningVi: "thể lịch sự",
        // The preview ends inside the sentence.
        details: [{ explanationVi: `${"Giải thích. ".repeat(14)}Ví dụ: ${TARGET}。` }]
      }
    }
  ].map((item, index) => ({ ...item, sortOrder: index + 1 }));
  const quoted = ["おはよう", "初めまして", "グエンです"];
  const japaneseText = () =>
    one("lesson-examples").querySelector<HTMLButtonElement>('[role="switch"]')!;
  const openLinked = async () => {
    await open({ contents: linked, lessonContent: withClips });
    await next();
    await click("Luyện nghe ví dụ", one("lesson-examples"));
    return stage("understand")!;
  };

  it("hidden text also hides the practised sentences quoted in the linked contents", async () => {
    const understand = await openLinked();
    const shown = understand.textContent!;
    for (const text of [
      `lời chào, như “${TARGET}。” buổi sáng`,
      `sớm, gốc của “${TARGET}。”`,
      "tự giới thiệu: “初めまして、グエンです。”"
    ])
      expect(shown).toContain(text);
    await act(async () => japaneseText().click());
    for (const sentence of quoted) expect(understand.innerHTML).not.toContain(sentence);
    for (const text of [
      "lời chào, như “…” buổi sáng",
      "sớm, gốc của “…”",
      "tự giới thiệu: “…”",
      // The preview puts a space where a tag was.
      "nói “ … ” trước.",
      "挨拶語",
      "あいさつご",
      "早",
      "ソウ",
      "～と申します",
      "～ございます"
    ])
      expect(understand.textContent).toContain(text);
    await act(async () => japaneseText().click());
    expect(understand.textContent).toBe(shown);
  });

  it("hidden text also hides them in the detail dialog of a linked item", async () => {
    const understand = await openLinked();
    const details = async (name: string) => {
      const item = [...understand.querySelectorAll("button")].find((b) =>
        b.textContent?.startsWith(name)
      )!;
      await act(async () => item.click());
      const dialog = [...host.querySelectorAll('[role="dialog"]')].find((d) =>
        d.querySelector('a[href^="/vi/"]')
      )!;
      const { innerHTML, textContent } = dialog;
      await click("Đóng", dialog);
      return { innerHTML, textContent };
    };
    const names = ["挨拶語", "早", "～と申します", "～ございます"];
    const before = [];
    for (const name of names) before.push((await details(name)).textContent);
    expect(before[0]).toContain(`lời chào, như “${TARGET}。” buổi sáng`);
    expect(before[1]).toContain(`lúc nói “${TARGET}。”`);
    expect(before[2]).toContain("nói “初めまして、グエンです。” trước.");
    expect(before[3]).toContain(`Ví dụ: ${TARGET}。`);

    await act(async () => japaneseText().click());
    const hidden = [];
    for (const name of names) {
      const dialog = await details(name);
      for (const sentence of quoted) expect(dialog.innerHTML, name).not.toContain(sentence);
      expect(dialog.textContent, name).toContain(name);
      hidden.push(dialog.textContent);
    }
    expect(hidden[1]).toContain("早朝");
    expect(hidden[1]).toContain("lúc nói “…”");
    expect(hidden[2]).toContain("nói “…” trước.");

    await act(async () => japaneseText().click());
    const after = [];
    for (const name of names) after.push((await details(name)).textContent);
    expect(after).toEqual(before);
  });

  // The same sentence as the browser shows it, written in other ways.
  const written = [
    ["a decimal reference", "初めまして&#12289;グエンです。"],
    ["hexadecimal references", "&#x521D;めまして、グエン&#x3067;す&#x3002;"],
    ["an invisible reference", "初めまして、&#8203;グエン&shy;です。"],
    ["ruby", "<ruby>初<rt>はじ</rt></ruby>めまして、グエンです。"],
    [
      "ruby with parentheses",
      "<ruby><b>初</b><rp>（</rp><rt>はじ</rt><rp>）</rp></ruby>めまして、グエンです。"
    ],
    [
      "ruby and references",
      "<ruby>&#21021;<rt>&#12399;&#12376;</rt></ruby>めまして&#x3001;グエンです。"
    ]
  ] as const;
  const grammarSaying = (html: string) => [
    {
      contentType: "grammar",
      sortOrder: 1,
      content: {
        id: "g1",
        pattern: "～と申します",
        meaningVi: "tự giới thiệu",
        details: [
          {
            explanationVi: `<p><ruby>前<rt>まえ</rt></ruby> nói “${html}” <ruby>後<rt>あと</rt></ruby> &lt;b&gt; trước.</p>`
          }
        ]
      }
    }
  ];
  const grammarItem = () =>
    [...stage("understand")!.querySelectorAll("button")].find((b) =>
      b.textContent?.startsWith("～と申します")
    )!;
  const detailDialog = () =>
    [...host.querySelectorAll('[role="dialog"]')].find((d) => d.querySelector('a[href^="/vi/"]'));

  it("hidden text hides a sentence written with character references or ruby", async () => {
    for (const [name, html] of written) {
      // Each lesson starts at its first stage.
      await act(async () => root.render(null));
      window.localStorage.clear();
      plainUrl();
      await open({ contents: grammarSaying(html), lessonContent: withClips });
      await next();
      await click("Luyện nghe ví dụ", one("lesson-examples"));
      const read = async () => {
        const preview = grammarItem().textContent!;
        await act(async () => grammarItem().click());
        const dialog = detailDialog()!;
        const texts = [preview, dialog.textContent!];
        await click("Đóng", dialog);
        return texts;
      };
      const before = await read();
      expect(before[1], name).toContain("グエン");

      await act(async () => japaneseText().click());
      const hidden = await read();
      for (const text of hidden) {
        for (const part of ["初", "はじ", "めまして", "グエン", "&#", "（"])
          expect(text, name).not.toContain(part);
        // The text around it stays, with its own furigana and markup characters.
        for (const part of ["…", "前", "まえ", "後", "あと", "<b> trước."])
          expect(text, name).toContain(part);
      }

      await act(async () => japaneseText().click());
      expect(await read(), name).toEqual(before);
    }
  });

  // Characters without a shape of their own, wherever they stand in the sentence.
  const unseen = [
    ["a variation selector", "初&#xFE00;めまして、グエンです。"],
    ["a joiner", "初めま\u034Fして、グエンです。"],
    ["a joiner reference", "初めま&#x034F;して、グエンです。"],
    ["a variation selector in ruby", "<ruby>初&#xE0100;<rt>はじ</rt></ruby>めまして、グエンです。"],
    ["a voicing mark in the next tag", "初めまして、ク<span>&#x3099;</span>エンです。"],
    ["a spacing voicing mark", "初めまして、ク゛エンです。"],
    ["half-width kana", "初めまして、ｸﾞｴﾝです。"],
    ["a filler that is a letter", "初めまして、&#x3164;グエンです。"],
    ["a control character", "初めまして、&#x7F;グエンです。"],
    ["the end of the sentence", "初めまして、グエンです&#xFE00;。&#x034F;"],
    ["a removed element", "初めまして、<style>i{}</style>グエンです。"],
    ["words between angle brackets", "&lt; 初めまして、グエンです。 &gt;"]
  ] as const;

  /** One lesson with a grammar item for each text, their previews and dialogs. */
  const grammarList = async (texts: readonly string[]) => {
    await act(async () => root.render(null));
    window.localStorage.clear();
    plainUrl();
    const contents = texts.map((html, i) => ({
      ...grammarSaying(html)[0]!,
      content: { ...grammarSaying(html)[0]!.content, id: `g${i}`, pattern: `～型${i}` }
    }));
    await open({ contents, lessonContent: withClips });
    await next();
    await click("Luyện nghe ví dụ", one("lesson-examples"));
    return async () => {
      const read = [];
      for (const i of texts.keys()) {
        const item = [...stage("understand")!.querySelectorAll("button")].find(
          (b) => b.querySelector("span")?.textContent === `～型${i}`
        )!;
        await act(async () => item.click());
        const dialog = detailDialog()!;
        read.push({
          preview: item.innerHTML,
          previewText: item.textContent!,
          dialog: dialog.innerHTML,
          dialogText: dialog.textContent!
        });
        await click("Đóng", dialog);
      }
      return read;
    };
  };
  const expectHidden = (text: string, name: string) => {
    for (const part of ["初", "はじ", "めま", "して", "ク", "グ", "ｸ", "エン", "ｴﾝ", "です"])
      expect(text, name).not.toContain(part);
    for (const part of ["…", "前", "まえ", "後", "あと", "<b> trước."])
      expect(text, name).toContain(part);
  };

  it("hidden text hides a sentence that has unseen characters in it", async () => {
    const read = await grammarList(unseen.map(([, html]) => html));
    const before = await read();
    await act(async () => japaneseText().click());
    for (const [i, { previewText, dialogText }] of (await read()).entries()) {
      expectHidden(previewText, `${unseen[i]![0]} (preview)`);
      expectHidden(dialogText, `${unseen[i]![0]} (dialog)`);
    }
    await act(async () => japaneseText().click());
    expect(await read()).toEqual(before);
  });

  it("hidden text hides a sentence that is only in the furigana", async () => {
    const read = await grammarList([
      `<ruby>お早う御座います<rt>${TARGET}</rt></ruby>`,
      "<ruby>早<rt>おは</rt></ruby>ようございます。"
    ]);
    const before = await read();
    await act(async () => japaneseText().click());
    const shown = await read();
    for (const { previewText, dialogText } of shown)
      for (const text of [previewText, dialogText]) {
        expect(text).not.toContain("ございます");
        expect(text).toContain("…");
      }
    await act(async () => japaneseText().click());
    expect(await read()).toEqual(before);
  });

  // Random ways to write a sentence, with a fixed seed: every run has the same cases.
  const UNSEEN_CHARACTER = /[\p{Mn}\p{Cf}\p{Variation_Selector}\p{Default_Ignorable_Code_Point}]/u;
  const unseenCharacters: string[] = [];
  for (let code = 0; code <= 0x10ffff; code++) {
    const char = String.fromCodePoint(code);
    if (UNSEEN_CHARACTER.test(char)) unseenCharacters.push(char);
  }
  const variants = (seed: number, count: number, sentences: string[]) => {
    let state = seed;
    // mulberry32
    const below = (n: number) => {
      state = (state + 0x6d2b79f5) | 0;
      let t = Math.imul(state ^ (state >>> 15), 1 | state);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return Math.floor((((t ^ (t >>> 14)) >>> 0) / 4294967296) * n);
    };
    const pick = <T,>(items: readonly T[]): T => items[below(items.length)]!;
    const written = (char: string) => {
      const code = char.codePointAt(0)!;
      return pick([char, char, `&#${code};`, `&#x${code.toString(16)};`]);
    };
    const gap = () =>
      pick([
        () => written(pick(unseenCharacters)),
        () => written(pick(unseenCharacters)),
        () => written(pick(["\uFE00", "\uFE0F", "\u{E0100}", "\u034F", "\u200B", "\u00AD"])),
        () => pick([" ", "&nbsp;", "<br>", "<!-- ghi chú -->", "<span></span>"])
      ])();
    const letter = (char: string) => {
      // The voicing mark on its own, in the same text or behind a tag.
      const [plain, ...marks] = [...char.normalize("NFD")];
      const text = below(3)
        ? written(char)
        : written(plain!) + marks.map((mark) => pick(["", "<i></i>"]) + written(mark)).join("");
      return pick([
        () => text,
        () => text,
        () => text,
        () => `<b>${text}</b>`,
        () => `<ruby>${text}<rt>${written("ふ")}</rt></ruby>`,
        () => `<ruby>${text}${gap()}<rp>（</rp><rt>ふ${gap()}り</rt><rp>）</rp></ruby>`
      ])();
    };
    return Array.from({ length: count }, () => {
      const busy = 1 + below(4);
      const maybeGap = () => (below(6) < busy ? gap() : "");
      const sentence = pick(sentences);
      const html = [...sentence].map(
        (char) => (below(6) < busy ? letter(char) : char) + maybeGap()
      );
      return { sentence, html: maybeGap() + html.join("") };
    });
  };
  const SENTENCES = [`${TARGET}。`, "初めまして、グエンです。"];
  /** What is left for the eye: without spaces and unseen characters. */
  const visible = (text: string) => text.replace(/[\s\p{Mn}\p{Cf}\p{DI}]/gu, "");

  it("decodes the target too and preserves the other sentence and its ruby", () => {
    const html = "<p>初めまして、グエンです。<ruby>次<rt>つぎ</rt></ruby>の会議です。</p>";
    const target = "<ruby>初&#xFE00;<rt>はじ</rt></ruby>めま\u034Fして、ク<i>&#x3099;</i>エンです。";
    expect(hideSentencesInHtml(html, [target])).toBe(
      "<p>…<ruby>次<rt>つぎ</rt></ruby>の会議です。</p>"
    );
  });

  it("fuzz: hides every way to write a sentence and nothing around it", () => {
    const cases = variants(20261223, 1000, SENTENCES);
    expect(new Set(cases.map(({ html }) => html)).size).toBeGreaterThan(980);
    const failed = [];
    for (const { sentence, html } of cases) {
      const page = `<p><ruby>前<rt>まえ</rt></ruby> nói “${html}” <ruby>後<rt>あと</rt></ruby> 次の会議です。</p>`;
      // The control: a browser shows the sentence, apart from its furigana.
      const { body } = new DOMParser().parseFromString(page, "text/html");
      for (const note of body.querySelectorAll("rt, rp")) note.remove();
      const folded = (text: string) => visible(text.normalize("NFD"));
      expect(folded(body.textContent!)).toContain(folded(sentence));

      const hidden = hideSentencesInHtml(page, SENTENCES);
      const dialog = document.createElement("div");
      dialog.innerHTML = sanitizeGrammarHtml(hidden);
      for (const text of [grammarTextPreview(hidden), dialog.textContent!])
        if (visible(text) !== "前まえnói“…”後あと次の会議です。") failed.push({ html, text });
    }
    expect(failed).toEqual([]);
    // Reverse the inputs to exercise the same variants on the target side.
    for (const { sentence, html } of cases)
      expect(hideSentencesInHtml(`<p>${sentence}</p>`, [html]), html).toBe("<p>…</p>");
  }, 60_000);

  it("fuzz: the preview and the dialog hide the sentence and give the same HTML back", async () => {
    const cases = variants(660, 24, ["初めまして、グエンです。"]);
    const read = await grammarList(cases.map(({ html }) => html));
    const before = await read();
    await act(async () => japaneseText().click());
    for (const [i, { previewText, dialogText }] of (await read()).entries())
      for (const text of [previewText, dialogText]) {
        expect(visible(text), cases[i]!.html).toContain("前まえnói“…”後あと<b>trước.");
        expectHidden(text, cases[i]!.html);
      }
    await act(async () => japaneseText().click());
    expect(await read()).toEqual(before);
  }, 60_000);

  it("switching the text closes a detail dialog that shows the old state", async () => {
    await openLinked();
    for (const shown of ["false", "true"]) {
      await act(async () => grammarItem().click());
      expect(detailDialog()).toBeDefined();
      await act(async () => japaneseText().click());
      expect(japaneseText().getAttribute("aria-checked")).toBe(shown);
      expect(detailDialog()).toBeUndefined();
    }
    // Opened again, the dialog has the current state.
    await act(async () => grammarItem().click());
    expect(detailDialog()!.textContent).toContain("初めまして、グエンです。");
  });

  it("shows the lesson examples while writing a sentence", async () => {
    await open();
    await advance(2);
    expect(stage("speak")!.textContent).not.toContain("初めまして、グエンです。");
    await click("Xem ví dụ của bài");
    expect(stage("speak")!.textContent).toContain("初めまして、グエンです。");
  });
});

// Review round 2 of a9a94edb.
describe("Pilot lesson saves", () => {
  /** A progress API that answers when the test says so. */
  const pendingPuts = () => {
    const waiting: Array<(response: Response) => void> = [];
    apiFetch.mockImplementation(() => new Promise<Response>((resolve) => waiting.push(resolve)));
    return (isCompleted: boolean | null) =>
      act(async () =>
        waiting.shift()!(
          new Response(JSON.stringify({ isCompleted }), {
            status: isCompleted === null ? 500 : 200
          })
        )
      );
  };
  const sent = () => puts().map(([, init]) => JSON.parse((init as RequestInit).body as string));
  const finish = () => stage("wrap")!.querySelector<HTMLButtonElement>("button[aria-pressed]")!;
  const answerAll = async () => {
    await answer("q1");
    await click("Mục sau");
    await answer("q2");
  };

  it("a slow automatic save cannot bring back a finish that was taken back", async () => {
    await openAs("user-a");
    await advance(3);
    const reply = pendingPuts();
    await answerAll();
    await next();
    // Nothing overlaps the automatic save, so no older answer can arrive later.
    expect(finish().disabled).toBe(true);
    await act(async () => finish().click());
    expect(sent()).toEqual([{ completed: true }]);
    await reply(true);
    expect(finish().getAttribute("aria-pressed")).toBe("true");
    await act(async () => finish().click());
    await reply(false);
    expect(sent()).toEqual([{ completed: true }, { completed: false }]);
    expect(finish().getAttribute("aria-pressed")).toBe("false");
    expect(bar().textContent).not.toContain("Ôn lại toàn bài");
  });

  it("finishing the quiz while the undo is being saved is sent after it and wins", async () => {
    window.history.replaceState(null, "", "?stage=wrap");
    await openAs("user-a", { isCompleted: true });
    const reply = pendingPuts();
    await act(async () => finish().click());
    await click("Quay lại", bar());
    await answerAll();
    expect(sent()).toEqual([{ completed: false }]);
    await reply(false);
    // The late answer does not pull the learner out of the quiz either.
    expect(visibleStages()).toEqual(["check"]);
    expect(sent()).toEqual([{ completed: false }, { completed: true }]);
    await reply(true);
    await next();
    expect(finish().getAttribute("aria-pressed")).toBe("true");
  });

  // The server stores the undo every time; only its answer differs.
  const undoThenFinishQuiz = async (answerUndo: () => Response) => {
    let stored = true;
    let release = () => {};
    window.history.replaceState(null, "", "?stage=wrap");
    await openAs("user-a", { isCompleted: true });
    apiFetch.mockImplementation(async (_url: string, init: RequestInit) => {
      stored = (JSON.parse(init.body as string) as { completed: boolean }).completed;
      if (stored) return new Response(JSON.stringify({ isCompleted: true }));
      await new Promise<void>((resolve) => (release = resolve));
      return answerUndo();
    });
    await act(async () => finish().click());
    await click("Quay lại", bar());
    await answerAll();
    expect(stored).toBe(false);
    await act(async () => release());
    await next();
    expect(sent()).toEqual([{ completed: false }, { completed: true }]);
    expect(stored).toBe(true);
    expect(finish().getAttribute("aria-pressed")).toBe("true");
    expect(stage("wrap")!.querySelector('[role="alert"]')).toBeNull();
  };

  it("the quiz is saved after an undo that was answered", async () => {
    await undoThenFinishQuiz(() => new Response(JSON.stringify({ isCompleted: false })));
  });

  it("the quiz is saved after an undo whose answer was lost", async () => {
    await undoThenFinishQuiz(() => {
      throw new TypeError("Failed to fetch");
    });
  });

  it("the quiz is saved after an undo whose answer was cut off", async () => {
    await undoThenFinishQuiz(() => new Response('{"isCompl'));
  });

  it("an answer without the saved state confirms nothing", async () => {
    await openAs("user-a");
    await advance(4);
    apiFetch.mockImplementation(async () => new Response("{}"));
    await act(async () => finish().click());
    expect(finish().getAttribute("aria-pressed")).toBe("false");
    expect(stage("wrap")!.querySelector('[role="alert"]')).not.toBeNull();
    answerPut(true);
    await act(async () => finish().click());
    expect(sent()).toEqual([{ completed: true }, { completed: true }]);
    expect(finish().getAttribute("aria-pressed")).toBe("true");
  });

  it("a failed automatic save is reported and tried again with the last question", async () => {
    await openAs("user-a");
    await advance(3);
    const reply = pendingPuts();
    await answerAll();
    await reply(null);
    await next();
    expect(stage("wrap")!.querySelector('[role="alert"]')?.textContent).toContain(
      "Không thể lưu tiến độ"
    );
    await click("Quay lại", bar());
    expect(sent()).toHaveLength(1);
    await click(vietnamese.lessonDetail.retryAnswer);
    await answer("q2");
    expect(sent()).toHaveLength(2);
    await reply(true);
    await next();
    expect(finish().getAttribute("aria-pressed")).toBe("true");
    expect(stage("wrap")!.querySelector('[role="alert"]')).toBeNull();
  });
});

describe("Pilot lesson of an account whose id is unknown", () => {
  it("keeps the stage for the visit only, so accounts never share it", async () => {
    // /api/auth/me failed, but the lesson API knows the session.
    const account = { isCompleted: true, canSaveProgress: true };
    await openAs(null, account);
    await click("Học lại theo chặng");
    await advance(3);
    expect(visibleStages()).toEqual(["check"]);
    expect(window.localStorage).toHaveLength(0);
    plainUrl();
    await openAs(null, account);
    expect(visibleStages()).toHaveLength(5);
  });
});

describe("Japanese quoted in Vietnamese", () => {
  const QUOTE = "「はい」";
  /** Adds a Japanese quote to every Vietnamese text of the lesson. */
  function quoting(value: unknown, key = ""): unknown {
    if (Array.isArray(value)) return value.map((item) => quoting(item, key));
    if (value && typeof value === "object")
      return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, quoting(v, k)]));
    const vietnameseText =
      /(?:Vi|vietnamese|Objectives|Points|Pitfalls)$/u.test(key) && key !== "speakerVi";
    return vietnameseText && typeof value === "string" ? `${value} Xem ${QUOTE} nhé` : value;
  }
  const rich = quoting({
    ...content,
    vocabulary: content.vocabulary.map((word) => ({
      ...word,
      collocationJa: "部署の人",
      collocationVi: "người của phòng",
      exampleJa: "部署はどこですか。",
      exampleVi: "Phòng ở đâu?"
    })),
    grammar: content.grammar.map((item) => ({
      ...item,
      structureJa: "場所＋から来ました",
      contrastJa: "ベトナム人です",
      contrastVi: "Nói quốc tịch.",
      pitfallVi: "Hay nhầm trợ từ."
    }))
  });
  /** Japanese text that the 18 px rule for lang="ja" does not reach. */
  function unmarked() {
    const found: string[] = [];
    const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const { parentElement, textContent } = walker.currentNode;
      if (
        /[\u3041-\u30fa\u4e00-\u9fff]/u.test(textContent!) &&
        !parentElement!.closest("[lang=ja]")
      )
        found.push(textContent!);
    }
    return found;
  }
  const openAll = async () => {
    for (const element of host.querySelectorAll<HTMLButtonElement>(
      '[role="switch"][aria-checked="false"], [data-stage] button[aria-expanded="false"]'
    ))
      await act(async () => element.click());
  };

  it("is marked as Japanese in every stage, answers and notes included", async () => {
    await open({ lessonContent: rich });
    for (const name of ["listen", "understand", "speak", "check", "wrap"]) {
      expect(visibleStages()).toEqual([name]);
      if (name === "check") await answer("q1");
      await openAll();
      expect(host.textContent, name).toContain(QUOTE);
      expect(unmarked(), name).toEqual([]);
      if (name !== "wrap") await next();
    }
  });

  it("stays plain text in regular lessons", async () => {
    const { dialogue: _, productionTasks: __, ...regular } = rich as typeof content;
    await open({
      lessonContent: { ...regular, vocabulary: content.vocabulary, grammar: content.grammar }
    });
    await answer("q1");
    expect(unmarked().length).toBeGreaterThan(5);
    expect([...host.querySelectorAll("[lang=ja]")].map((e) => e.textContent)).not.toContain(QUOTE);
  });
});

describe("Pilot lesson authoring metadata", () => {
  it("is nowhere in the page, the contents panel included", async () => {
    await open();
    await click("Mục lục", bar());
    expect(host.textContent).toContain("Về bài này");
    expect(host.textContent).not.toMatch(/Kênh giao tiếp|Văn phong mục tiêu/u);
  });
});

describe("Weekly review and checkpoint with a dialogue", () => {
  // The texts the curriculum generates for j5-w01-review and j5-w01-checkpoint:
  // the title ends in the kind of unit, where a lesson has its target sentence.
  const weekly = (unitType: "review" | "checkpoint", unitName: string, titleVi: string) => ({
    unitType,
    titleJa: `職場の挨拶：${unitName}`,
    titleJaFurigana: [
      { text: "職場", reading: "しょくば" },
      { text: "の" },
      { text: "挨拶", reading: "あいさつ" },
      { text: `：${unitName}` }
    ],
    titleVi: `Chào hỏi tại nơi làm việc: ${titleVi}`,
    lessonContent: {
      ...content,
      workplaceScenario: {
        ...content.workplaceScenario,
        contextJa:
          "ベトナム人の新入社員が初日に同じ部署の人へ挨拶します。 この週の表現をまとめて確認します。"
      },
      examples: [
        {
          japanese: "新入社員：お先に失礼します。",
          vietnamese: "Nhân viên mới: Tôi xin phép về trước.",
          noteVi: "Nói với người còn ở lại, không dùng như lời chào khi đến."
        },
        {
          japanese: "先輩：お疲れ様でした。",
          vietnamese: "Tiền bối: Hôm nay bạn vất vả rồi.",
          noteVi: "Câu đáp."
        }
      ]
    }
  });

  /** Walks through all stages; none may present the kind of unit as a sentence. */
  async function expectNoKeySentence(unit: ReturnType<typeof weekly>, unitName: string) {
    await open(unit);
    for (const name of ["listen", "understand", "speak", "check", "wrap"]) {
      if (name !== "listen") await next();
      expect(visibleStages()).toEqual([name]);
      expect(host.innerHTML, name).not.toContain(unitName);
      expect(host.querySelector('[aria-label="Nghe câu trọng tâm"]'), name).toBeNull();
      if (name !== "understand") continue;
      // The stage keeps its scenario and every example, speaker included.
      expect(stage(name)!.textContent).toContain("この週の表現をまとめて確認します。");
      expect(one("lesson-examples").textContent).toContain("お先に失礼します。");
      expect(one("lesson-examples").textContent).toContain("お疲れ様でした。");
    }
    expect(stage("wrap")!.textContent).toContain(vietnamese.lessonDetail.stages.remember);
    expect(stage("wrap")!.textContent).toContain("職場の挨拶");
  }

  it("a review shows no key sentence in any stage", async () => {
    await expectNoKeySentence(weekly("review", "週間復習", "Ôn tập tuần"), "週間復習");
  });

  it("a checkpoint shows no key sentence in any stage", async () => {
    const unit = weekly("checkpoint", "実務チェック", "Checkpoint thực hành");
    await expectNoKeySentence(unit, "実務チェック");
  });

  it("a regular lesson keeps its key sentence and the button to hear it", async () => {
    await open();
    expect(host.innerHTML).not.toContain(TARGET);
    await next();
    expect(button("Nghe câu trọng tâm", stage("understand")!)).toBeTruthy();
    await advance(3);
    expect(stage("wrap")!.textContent).toContain(TARGET);
  });
});

describe("Regular lessons", () => {
  it("keep the old layout without stages", async () => {
    await open({ lessonContent: { ...content, dialogue: undefined, productionTasks: undefined } });
    expect(host.querySelectorAll("[data-stage]")).toHaveLength(0);
    expect(all("lesson-bottom-bar")).toHaveLength(1);
    expect(all("lesson-dialogue")).toHaveLength(1);
    expect(button("Ẩn chữ")).toBeTruthy();
  });

  it("vi, en and ja define the same non-empty stage labels", () => {
    const group = (catalog: unknown) =>
      (catalog as { lessonDetail: { stages?: Record<string, string> } }).lessonDetail.stages ?? {};
    const keys = Object.keys(group(vietnamese)).sort();
    expect(keys.length).toBeGreaterThan(10);
    for (const catalog of [vietnamese, english, japanese]) {
      expect(Object.keys(group(catalog)).sort()).toEqual(keys);
      for (const value of Object.values(group(catalog))) expect(value.trim()).not.toBe("");
    }
  });

  it("vi, en and ja use the same keys and placeholders in every pilot label", () => {
    type Groups = Record<"stages" | "pilot" | "dialoguePlayer", Record<string, string>>;
    const slots = (text: string | undefined) => (text?.match(/\{\w+\}/gu) ?? []).sort();
    const base = vietnamese.lessonDetail as unknown as Groups;
    for (const catalog of [english, japanese]) {
      const other = catalog.lessonDetail as unknown as Groups;
      for (const name of ["stages", "pilot", "dialoguePlayer"] as const) {
        expect(Object.keys(other[name]).sort()).toEqual(Object.keys(base[name]).sort());
        for (const key of Object.keys(base[name]))
          expect(slots(other[name][key]), `${name}.${key}`).toEqual(slots(base[name][key]));
      }
    }
    expect([vietnamese, english, japanese].map((c) => c.lessonDetail.stages.speak)).toEqual([
      "Nói/Luyện",
      "Speak/Practise",
      "話す・練習"
    ]);
  });
});
