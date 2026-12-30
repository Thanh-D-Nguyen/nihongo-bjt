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
const activityAudio: { src: string; pause: ReturnType<typeof vi.fn> }[] = [];

class FakeAudio {
  src: string;
  currentTime = 0;
  onplay: (() => void) | null = null;
  onended: (() => void) | null = null;
  onerror: (() => void) | null = null;
  pause = vi.fn();
  constructor(src: string) {
    this.src = src;
    activityAudio.push(this);
  }
  play() {
    this.onplay?.();
    return Promise.resolve();
  }
}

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
    knowledgePoints: [],
    vocabulary: [],
    grammar: [],
    businessUsageVi: "",
    workplaceScenario: {
      contextJa: "",
      contextVi: "",
      problemVi: "",
      desiredOutcomeVi: "",
      relationship: ""
    },
    examples: [
      { japanese: "おはようございます。", vietnamese: "Chào buổi sáng.", audioUrl: "/sentence.mp3" }
    ],
    nuanceNotesVi: [],
    politenessHierarchyVi: "",
    vietnameseLearnerPitfalls: [],
    summaryVi: [],
    activities: [
      {
        id: "listen",
        questionType: "best_expression",
        stimulusType: "telephone",
        scenarioJa: "",
        scenarioVi: "",
        stimulusText: "",
        audioScript: "はい。",
        audioAssetStatus: "generated",
        audioProvider: "kokoro",
        audioUrl: "https://cdn.example/activity.mp3",
        prompt: "選んで",
        promptVi: "Chọn",
        answer: "A",
        explanationJa: "",
        explanationVi: "",
        options: [
          { key: "A", text: "はい", isCorrect: true, rationaleVi: "" },
          { key: "B", text: "いいえ", isCorrect: false, rationaleVi: "" }
        ]
      }
    ]
  }
};

let root: Root;
let host: HTMLDivElement;
let elementPause: { mock: { contexts: unknown[] } };

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal("Audio", FakeAudio);
  activityAudio.length = 0;
  vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
  elementPause = vi
    .spyOn(HTMLMediaElement.prototype, "pause")
    .mockImplementation(function (this: HTMLMediaElement) {});
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
  apiFetch.mockReset().mockResolvedValueOnce(new Response(JSON.stringify(lesson)));
});

afterEach(async () => {
  await act(async () => root.unmount());
  host.remove();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

async function render() {
  await act(async () => {
    root.render(
      <LessonDetailClient slug={lesson.slug} levelCode="J5" labels={labels} locale="vi" />
    );
  });
  await act(async () => {
    await Promise.resolve();
  });
}

const sentenceButton = () =>
  [...host.querySelectorAll<HTMLButtonElement>("button[aria-label^='Nghe']")].find((b) =>
    b.parentElement?.querySelector('audio[src="/sentence.mp3"]')
  )!;
const activityButton = () =>
  [...host.querySelectorAll<HTMLButtonElement>("button")].find(
    (b) => b.getAttribute("aria-label") === labels.playAudio
  )!;
const sentencePauses = () =>
  elementPause.mock.contexts.filter(
    (el) => (el as HTMLMediaElement).getAttribute("src") === "/sentence.mp3"
  ).length;

describe("lesson audio uses one playback at a time", () => {
  it("stops a playing sentence clip when the activity recording starts", async () => {
    await render();
    expect(sentenceButton(), "sentence listen button").toBeTruthy();
    expect(activityButton(), "activity play button").toBeTruthy();
    await act(async () => sentenceButton().click());
    expect(sentencePauses()).toBe(0);

    await act(async () => activityButton().click());
    expect(activityAudio.map((a) => a.src)).toEqual(["https://cdn.example/activity.mp3"]);
    expect(sentencePauses()).toBe(1);
  });

  it("stops the activity recording when a sentence clip starts", async () => {
    await render();
    await act(async () => activityButton().click());
    expect(activityAudio).toHaveLength(1);
    expect(activityAudio[0].pause).not.toHaveBeenCalled();

    await act(async () => sentenceButton().click());
    expect(activityAudio[0].pause).toHaveBeenCalledTimes(1);
    expect(activityButton(), "activity returns to its play state").toBeTruthy();
  });
});
