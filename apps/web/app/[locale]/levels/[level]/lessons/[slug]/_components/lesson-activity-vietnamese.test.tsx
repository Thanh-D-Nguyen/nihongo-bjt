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

const labels = vietnamese.lessonDetail;
const activity = {
  id: "activity",
  questionType: "best_expression",
  stimulusType: "text",
  scenarioJa: "朝の挨拶",
  scenarioVi: "Bối cảnh: chào buổi sáng ở văn phòng.",
  stimulusText: "先輩：おはよう。",
  audioScript: null,
  audioAssetStatus: "not_required",
  audioUrl: null,
  audioProvider: null,
  audioVoice: null,
  audioVersion: null,
  prompt: "適切な返事を選んでください。",
  promptVi: "Hãy chọn câu đáp phù hợp.",
  answer: "A",
  explanationJa: "目上には丁寧語を使います。",
  explanationVi: "Với người trên dùng thể lịch sự.",
  options: [
    { key: "A", text: "おはようございます", isCorrect: true, rationaleVi: "Lịch sự đúng mực." },
    { key: "B", text: "おはよう", isCorrect: false, rationaleVi: "Quá thân mật." }
  ]
};
const lesson = {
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
    examples: [],
    nuanceNotesVi: [],
    politenessHierarchyVi: "",
    vietnameseLearnerPitfalls: [],
    summaryVi: [],
    activities: [activity]
  }
};

let root: Root;
let host: HTMLDivElement;

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(async () => {
  await act(async () => root.unmount());
  host.remove();
  vi.unstubAllGlobals();
});

async function render(levelCode: string) {
  // The payload carries the lesson's own level, as the API does.
  apiFetch
    .mockReset()
    .mockResolvedValueOnce(new Response(JSON.stringify({ ...lesson, levelCode })));
  await act(async () => {
    root.render(
      <LessonDetailClient slug="lesson-test" levelCode={levelCode} labels={labels} locale="vi" />
    );
  });
  await act(async () => {
    await Promise.resolve();
  });
}

const card = () => host.querySelector("article")!;
const text = () => card().textContent ?? "";
const findButton = (name: string) =>
  [...card().querySelectorAll<HTMLButtonElement>("button")].find(
    (b) => b.textContent?.trim() === name
  );
async function press(name: string) {
  const found = findButton(name);
  expect(found, `button ${name}`).toBeTruthy();
  await act(async () => found!.click());
}
async function answerAndCheck() {
  await press("A.おはようございます");
  await press(labels.checkAnswer);
  expect(text()).toContain(activity.explanationJa);
  expect(text()).toContain("Lịch sự đúng mực.");
}

describe("ActivityCard Vietnamese by level", () => {
  // Literal test names: the quality harness locates RED targets by name.
  async function full(level: string) {
    await render(level);
    expect(text()).toContain(activity.scenarioVi);
    expect(text()).toContain(activity.promptVi);
    expect(findButton("Hiện tiếng Việt")).toBeUndefined();
    await answerAndCheck();
    expect(text()).toContain(activity.explanationVi);
    expect(findButton("Hiện giải thích tiếng Việt")).toBeUndefined();
  }
  async function explanationHidden(level: string) {
    await render(level);
    expect(text()).toContain(activity.scenarioVi);
    expect(text()).toContain(activity.promptVi);
    await answerAndCheck();
    expect(text()).not.toContain(activity.explanationVi);
    expect(findButton("Hiện giải thích tiếng Việt")?.getAttribute("aria-expanded")).toBe("false");
    await press("Hiện giải thích tiếng Việt");
    expect(text()).toContain(activity.explanationVi);
    expect(findButton("Ẩn giải thích tiếng Việt")?.getAttribute("aria-expanded")).toBe("true");
  }
  async function allHidden(level: string) {
    await render(level);
    expect(text()).not.toContain(activity.scenarioVi);
    expect(text()).not.toContain(activity.promptVi);
    expect(text()).toContain(activity.prompt);
    expect(findButton("Hiện tiếng Việt")?.getAttribute("aria-expanded")).toBe("false");
    await press("Hiện tiếng Việt");
    expect(text()).toContain(activity.scenarioVi);
    expect(text()).toContain(activity.promptVi);
    await answerAndCheck();
    expect(text()).not.toContain(activity.explanationVi);
    await press("Hiện giải thích tiếng Việt");
    expect(text()).toContain(activity.explanationVi);
  }
  it("J5 shows scenario, prompt and explanation Vietnamese", () => full("J5"));
  it("an unknown level shows scenario, prompt and explanation Vietnamese", () => full("N9"));
  it("J4 keeps the explanation Vietnamese behind a toggle", () => explanationHidden("J4"));
  it("J3 keeps the explanation Vietnamese behind a toggle", () => explanationHidden("J3"));
  it("J2 hides scenario, prompt and explanation Vietnamese", () => allHidden("J2"));
  it("J1 hides scenario, prompt and explanation Vietnamese", () => allHidden("J1"));
  it("J1+ hides scenario, prompt and explanation Vietnamese like J1", () => allHidden("J1+"));
});
