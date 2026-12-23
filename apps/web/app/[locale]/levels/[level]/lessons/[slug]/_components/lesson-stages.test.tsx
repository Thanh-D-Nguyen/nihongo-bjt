// @vitest-environment jsdom

import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";

import { LessonDetailClient } from "./lesson-detail-client";
import vietnamese from "../../../../../../../messages/vi.json";
import english from "../../../../../../../messages/en.json";
import japanese from "../../../../../../../messages/ja.json";

// WEB-651 layout C: a lesson with a dialogue is studied in five stages.
// The fixture is a shortened copy of the live j5-w01-l01 payload.

const { apiFetch } = vi.hoisted(() => ({ apiFetch: vi.fn() }));
vi.mock("../../../../../../../lib/learner-api", () => ({ learnerApiFetchOptional: apiFetch }));
vi.mock("../../../../../../../lib/japanese-speech", () => ({
  speakJapanese: vi.fn(),
  cancelJapaneseSpeech: vi.fn()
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

const TARGET = "おはようございます";
const SLUG = "j5-w01-l01";
const KEY = `kiokoto:lesson-stage:v1:${SLUG}`;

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

/** Opens the lesson page like a fresh visit (a new key remounts it). */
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
    await open({ isCompleted: false, canSaveProgress: true });
    expect(visibleStages()).toEqual(["wrap"]);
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
});
