// @vitest-environment jsdom

import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";

import { LessonDetailClient } from "./lesson-detail-client";
import vietnamese from "../../../../../../../messages/vi.json";

const { apiFetch } = vi.hoisted(() => ({ apiFetch: vi.fn() }));

vi.mock("../../../../../../../lib/learner-api", () => ({
  learnerApiFetchOptional: apiFetch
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

type Props = Parameters<typeof LessonDetailClient>[0];

const flatLabels = Object.fromEntries(
  [
    "pageTitle",
    "backToLevel",
    "vocabSection",
    "kanjiSection",
    "grammarSection",
    "notFound",
    "loading",
    "error",
    "meaningLabel",
    "readingLabel",
    "examplesLabel",
    "nextLesson",
    "prevLesson",
    "practiceQuiz",
    "itemsInLesson",
    "breadcrumbLevels",
    "collapseSection",
    "expandSection",
    "completed",
    "markComplete",
    "close",
    "posLabel",
    "onyomiLabel",
    "kunyomiLabel",
    "weekLabel",
    "durationLabel",
    "minutesLabel",
    "lessonType",
    "reviewType",
    "checkpointType",
    "objectivesSection",
    "scenarioSection",
    "knowledgeSection",
    "vocabularyFocusSection",
    "grammarFocusSection",
    "examplesSection",
    "practiceSection",
    "summarySection",
    "nuanceSection",
    "commonMistakesSection",
    "checkAnswer",
    "correctAnswer",
    "incorrectAnswer",
    "chooseAnswer",
    "explanationLabel",
    "audioUnavailable",
    "audioTtsReady",
    "audioGeneratedReady",
    "playAudio",
    "stopAudio",
    "audioPlaybackError",
    "loginToSave",
    "savingProgress",
    "progressError",
    "activitiesLabel",
    "retryAnswer"
  ].map((key) => [key, key])
);
// WEB-648: the dialogue player and pilot sections read nested catalog groups.
const labels = {
  ...flatLabels,
  dialoguePlayer: vietnamese.lessonDetail.dialoguePlayer,
  pilot: vietnamese.lessonDetail.pilot
} as unknown as Props["labels"];

const lesson = {
  id: "lesson-id",
  slug: "lesson-test",
  levelCode: "J1",
  sortOrder: 1,
  titleVi: "Bài học thử",
  titleJa: "テストレッスン",
  descriptionVi: null,
  descriptionJa: null,
  weekNumber: 1,
  unitType: "lesson" as const,
  unitOrder: 1,
  estimatedDurationMin: 20,
  difficulty: "foundation",
  skillTags: [],
  businessTopics: [],
  contentVersion: "test",
  lessonContent: { schemaVersion: "" },
  prevLesson: null,
  nextLesson: null,
  contents: [],
  isCompleted: false,
  canSaveProgress: true
};

const richContent = {
  schemaVersion: "1",
  learningObjectives: [],
  workplaceScenario: {
    contextJa: "",
    contextVi: "",
    problemVi: "",
    desiredOutcomeVi: "",
    relationship: ""
  },
  knowledgePoints: ["Focus"],
  vocabulary: [{ japanese: "こんにちは", reading: "konnichiwa", meaningVi: "Xin chào" }],
  grammar: [{ pattern: "です", explanationVi: "Lịch sự" }],
  businessUsageVi: "",
  examples: [],
  nuanceNotesVi: [],
  politenessHierarchyVi: "",
  vietnameseLearnerPitfalls: [],
  summaryVi: [],
  activities: [
    {
      id: "activity",
      questionType: "best_expression",
      stimulusType: "text",
      scenarioJa: "",
      scenarioVi: "",
      stimulusText: "挨拶",
      audioAssetStatus: "not_required",
      prompt: "選んで",
      promptVi: "Chọn",
      answer: "A",
      explanationJa: "正解",
      explanationVi: "Giải thích",
      options: [
        { key: "A", text: "こんにちは", isCorrect: true, rationaleVi: "Đúng" },
        { key: "B", text: "さようなら", isCorrect: false, rationaleVi: "Sai" }
      ]
    }
  ]
};

function response(data: unknown, ok = true): Response {
  return new Response(JSON.stringify(data), { status: ok ? 200 : 500 });
}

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

async function renderLesson(canSaveProgress = true) {
  await act(async () => {
    root.render(
      <LessonDetailClient slug={lesson.slug} levelCode="J1" labels={labels} locale="vi" />
    );
  });
  await act(async () => {
    await Promise.resolve();
  });
  if (!canSaveProgress) expect(host.querySelector("a[href^='/vi/login']")).toBeTruthy();
}

describe("LessonDetailClient", () => {
  beforeEach(() => {
    apiFetch.mockReset();
  });

  it("localizes activity labels and hides audio implementation details", async () => {
    const activity = {
      ...richContent.activities[0],
      stimulusType: "telephone",
      audioScript: "こんにちは",
      audioAssetStatus: "tts_ready",
      audioProvider: "browser_tts",
      audioVoice: "ja-JP-default",
      audioVersion: "tts-v1"
    };
    apiFetch.mockResolvedValueOnce(
      response({ ...lesson, lessonContent: { ...richContent, activities: [activity] } })
    );
    await act(async () => {
      root.render(
        <LessonDetailClient
          slug={lesson.slug}
          levelCode="J1"
          labels={vietnamese.lessonDetail}
          locale="vi"
        />
      );
    });
    await act(async () => {
      await Promise.resolve();
    });
    expect(host.textContent).toContain("Chọn cách diễn đạt phù hợp");
    expect(host.textContent).toContain("Điện thoại");
    expect(host.textContent).not.toContain("browser_tts");
    expect(host.textContent).not.toContain("ja-JP-default");
    expect(host.textContent).not.toContain("tts-v1");
  });

  it("counts embedded lesson content in the header", async () => {
    apiFetch.mockResolvedValueOnce(response({ ...lesson, lessonContent: richContent }));
    await renderLesson();
    const metrics = [...host.querySelectorAll("p")].filter((p) =>
      ["vocabSection", "grammarSection"].includes(p.textContent ?? "")
    );
    expect(metrics.map((p) => p.previousElementSibling?.textContent)).toEqual(["1", "1"]);
  });

  it("uses theme colors for every quiz answer state", async () => {
    apiFetch.mockResolvedValueOnce(response({ ...lesson, lessonContent: richContent }));
    await renderLesson();
    const answer = [...host.querySelectorAll("button")].find((b) =>
      b.textContent?.includes("B.さようなら")
    )!;
    expect(answer.className).toContain("text-ink");
    await act(async () => answer.click());
    expect(answer.className).toContain("bg-accent-soft");
    const check = [...host.querySelectorAll("button")].find(
      (b) => b.textContent === "checkAnswer"
    )!;
    await act(async () => check.click());
    expect(answer.disabled).toBe(true);
    expect(answer.className).toContain("bg-warning-soft");
    expect(
      [...host.querySelectorAll("button")].find((b) => b.textContent?.includes("A.こんにちは"))
        ?.className
    ).toContain("bg-success-soft");
    expect(host.textContent).toContain("incorrectAnswer");
  });

  it("lets the learner try an activity again after checking it", async () => {
    apiFetch.mockResolvedValueOnce(response({ ...lesson, lessonContent: richContent }));
    await act(async () => {
      root.render(
        <LessonDetailClient
          slug={lesson.slug}
          levelCode="J1"
          labels={vietnamese.lessonDetail}
          locale="vi"
        />
      );
    });
    await act(async () => {
      await Promise.resolve();
    });
    const buttons = () => [...host.querySelectorAll("button")];
    const wrong = buttons().find((b) => b.textContent?.includes("B.さようなら"))!;
    await act(async () => wrong.click());
    await act(async () =>
      buttons()
        .find((b) => b.textContent === "Kiểm tra đáp án")!
        .click()
    );
    expect(wrong.disabled).toBe(true);
    const retry = buttons().find((b) => b.textContent === "Làm lại");
    expect(retry).toBeTruthy();
    await act(async () => retry!.click());
    const again = buttons().find((b) => b.textContent?.includes("B.さようなら"))!;
    expect(again.disabled).toBe(false);
    expect(again.className).not.toContain("bg-warning-soft");
    expect(host.textContent).not.toContain(vietnamese.lessonDetail.incorrectAnswer);
    expect(buttons().find((b) => b.textContent === "Làm lại")).toBeUndefined();
  });

  it("persists completion through the authenticated API and restores server state", async () => {
    apiFetch
      .mockResolvedValueOnce(response(lesson))
      .mockResolvedValueOnce(response({ isCompleted: true }));
    await renderLesson();

    await act(async () => {
      host.querySelector("button")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await Promise.resolve();
    });

    expect(apiFetch).toHaveBeenCalledWith(
      "/api/levels/lessons/lesson-test/progress",
      expect.objectContaining({ method: "PUT", body: JSON.stringify({ completed: true }) })
    );
    expect(host.querySelector("button")?.textContent).toContain("completed");
  });

  it("sends anonymous learners to login before saving progress", async () => {
    apiFetch.mockResolvedValueOnce(response({ ...lesson, canSaveProgress: false }));
    await renderLesson(false);

    const link = host.querySelector("a[href^='/vi/login']");
    expect(link?.getAttribute("href")).toBe(
      "/vi/login?returnTo=%2Fvi%2Flevels%2FJ1%2Flessons%2Flesson-test"
    );
  });
});

it("scores independent recall once and keeps shadowing and self-check local", async () => {
  apiFetch.mockReset().mockResolvedValueOnce(
    response({
      ...lesson,
      lessonContent: {
        ...richContent,
        vocabulary: [
          { japanese: "学校", reading: "がっこう", meaningVi: "Trường" },
          { japanese: "朝", reading: "あさ", meaningVi: "Sáng" }
        ],
        examples: [{ japanese: "朝です。", vietnamese: "Buổi sáng.", audioUrl: "/sentence.mp3" }]
      }
    })
  );
  await renderLesson();
  const form = host.querySelector("form")!;
  expect(form, "recall before quiz").toBeTruthy();
  expect(form.textContent).not.toContain("学校");
  const input = form.querySelector("input")!;
  await act(async () => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(
      input,
      " か\u3099っ こう "
    );
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await act(async () => form.requestSubmit());
  expect(host.textContent).toContain("1/2 tự nhớ");
  const click = async (label: string) => {
    const button = [...host.querySelectorAll("button")].find((b) => b.textContent === label)!;
    await act(async () => button.click());
  };
  await click("Chưa nhớ — xem đáp án");
  expect(host.textContent).toContain("1/2 tự nhớ");
  const verdicts = [...host.querySelectorAll('form [role="status"] strong')];
  expect(verdicts.map((v) => v.textContent)).toEqual(["Đúng", "Chưa đúng"]);
  expect(verdicts.map((v) => v.className)).toEqual(["text-success", "text-warning"]);
  expect(host.querySelectorAll("form")[1]!.textContent).toContain("朝（あさ）");
  await click("Ẩn chữ");
  expect(host.textContent).not.toContain("Buổi sáng.");
  expect(host.textContent).toContain("Nghe rồi nói theo, không nhìn chữ");
  expect([...host.querySelectorAll("button")].some((b) => b.textContent === "Hiện chữ")).toBe(true);
  expect(host.querySelector('audio[src="/sentence.mp3"]')).toBeTruthy();
  await click("Xem ví dụ của bài");
  expect(host.textContent).toContain("朝です。");
  expect(host.querySelectorAll('input[type="checkbox"]')).toHaveLength(3);
  expect(apiFetch).toHaveBeenCalledTimes(1);
});
