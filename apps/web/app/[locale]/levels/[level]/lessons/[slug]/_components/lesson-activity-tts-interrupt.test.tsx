// @vitest-environment jsdom

import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";

import { LessonDetailClient } from "./lesson-detail-client";
import vietnamese from "../../../../../../../messages/vi.json";

type Handlers = { onStart?: () => void; onEnd?: () => void; onError?: () => void };

// Browser speech engine double. Like Chromium, cancel() reports every pending
// utterance through onerror ("interrupted"), and an old utterance's callbacks
// may still arrive after a newer one started.
const { apiFetch, speech } = vi.hoisted(() => {
  const utterances: Handlers[] = [];
  return {
    apiFetch: vi.fn(),
    speech: {
      utterances,
      speak: vi.fn((_text: string, handlers: Handlers) => {
        utterances.push(handlers);
      }),
      cancel: vi.fn(() => {
        for (const pending of utterances.splice(0)) pending.onError?.();
      })
    }
  };
});
vi.mock("../../../../../../../lib/learner-api", () => ({ learnerApiFetchOptional: apiFetch }));
vi.mock("@/app/[locale]/quiz/_components/bjt-audio-player", () => ({
  cancelJapaneseSpeechSynthesis: speech.cancel,
  speakJapaneseWithBrowserTts: speech.speak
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

function activity(id: string, audioScript: string, audioUrl: string | null = null) {
  return {
    id,
    questionType: "best_expression",
    stimulusType: "telephone",
    scenarioJa: "",
    scenarioVi: "",
    stimulusText: "",
    audioScript,
    audioAssetStatus: audioUrl ? "generated" : "tts_ready",
    audioProvider: audioUrl ? "elevenlabs" : "browser_tts",
    audioUrl,
    prompt: "選んで",
    promptVi: "Chọn",
    answer: "A",
    explanationJa: "",
    explanationVi: "",
    options: [
      { key: "A", text: "はい", isCorrect: true, rationaleVi: "" },
      { key: "B", text: "いいえ", isCorrect: false, rationaleVi: "" }
    ]
  };
}

function lesson(activities: ReturnType<typeof activity>[]) {
  return {
    id: "lesson-id",
    slug: "lesson-tts",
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
      examples: [],
      nuanceNotesVi: [],
      politenessHierarchyVi: "",
      vietnameseLearnerPitfalls: [],
      summaryVi: [],
      activities
    }
  };
}

class FakeAudio {
  static all: FakeAudio[] = [];
  src: string;
  currentTime = 0;
  onplay: (() => void) | null = null;
  onended: (() => void) | null = null;
  onerror: (() => void) | null = null;
  pause = vi.fn();
  rejectPlay: ((error: unknown) => void) | undefined;
  constructor(src: string) {
    this.src = src;
    FakeAudio.all.push(this);
  }
  play() {
    // Resolution is left to the test so "pause before play resolves" (AbortError) is reachable.
    return new Promise<void>((_resolve, reject) => {
      this.rejectPlay = reject;
    });
  }
}

let root: Root;
let host: HTMLDivElement;

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal("Audio", FakeAudio);
  FakeAudio.all = [];
  speech.utterances.length = 0;
  speech.speak.mockClear();
  speech.cancel.mockClear();
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(async () => {
  await act(async () => root.unmount());
  host.remove();
  vi.unstubAllGlobals();
});

async function render(activities: ReturnType<typeof activity>[]) {
  apiFetch.mockReset().mockResolvedValueOnce(new Response(JSON.stringify(lesson(activities))));
  await act(async () => {
    root.render(
      <LessonDetailClient slug="lesson-tts" levelCode="J5" labels={labels} locale="vi" />
    );
  });
  await act(async () => {
    await Promise.resolve();
  });
}

const buttons = (label: string) =>
  [...host.querySelectorAll<HTMLButtonElement>("button")].filter(
    (b) => b.getAttribute("aria-label") === label
  );
const errorShown = () => (host.textContent ?? "").includes(labels.audioPlaybackError);

describe("activity speech that is stopped on purpose is not a playback error", () => {
  it("shows no playback error after pressing Stop on browser speech", async () => {
    await render([activity("one", "はい、田中です。")]);
    await act(async () => buttons(labels.playAudio)[0].click());
    expect(speech.speak).toHaveBeenCalledTimes(1);
    await act(async () => speech.utterances[0].onStart?.());
    await act(async () => buttons(labels.stopAudio)[0].click());

    expect(speech.cancel).toHaveBeenCalled();
    expect(errorShown(), "interrupted speech shows a false playback error").toBe(false);
    expect(buttons(labels.playAudio)).toHaveLength(1);
  });

  it("shows no error and no stale playing state when another activity takes over", async () => {
    await render([activity("one", "はい。"), activity("two", "いいえ。")]);
    await act(async () => buttons(labels.playAudio)[0].click());
    const first = speech.utterances[0];
    await act(async () => buttons(labels.playAudio)[1].click());
    // The first utterance's onstart arrives late, after the second took over.
    await act(async () => first.onStart?.());
    await act(async () => first.onEnd?.());

    expect(errorShown(), "interrupted speech shows a false playback error").toBe(false);
    expect(speech.speak).toHaveBeenCalledTimes(2);
    expect(buttons(labels.stopAudio), "only the current activity shows as playing").toHaveLength(0);
    await act(async () => speech.utterances[0]?.onStart?.());
    expect(buttons(labels.stopAudio)).toHaveLength(1);
  });

  it("ignores the AbortError of a recording stopped before it started", async () => {
    await render([activity("rec", "はい。", "https://cdn.example/rec.mp3")]);
    await act(async () => buttons(labels.playAudio)[0].click());
    const audio = FakeAudio.all[0];
    await act(async () => audio.onplay?.());
    const stopButton = buttons(labels.stopAudio)[0];
    expect(stopButton, "the recording shows as playing").toBeTruthy();
    await act(async () => stopButton.click());
    expect(audio.pause).toHaveBeenCalled();
    await act(async () => {
      audio.rejectPlay?.(new DOMException("The play() request was interrupted", "AbortError"));
      await Promise.resolve();
    });
    expect(errorShown(), "interrupted speech shows a false playback error").toBe(false);
  });

  it("a second Play press before the recording starts does not overlap two clips", async () => {
    await render([activity("rec", "はい。", "https://cdn.example/rec.mp3")]);
    await act(async () => buttons(labels.playAudio)[0].click());
    await act(async () => buttons(labels.playAudio)[0].click());
    expect(FakeAudio.all).toHaveLength(2);
    expect(FakeAudio.all[0].pause, "the first clip is stopped before the second starts").toHaveBeenCalled();
    await act(async () => FakeAudio.all[1].onplay?.());
    await act(async () => buttons(labels.stopAudio)[0].click());
    expect(FakeAudio.all[1].pause).toHaveBeenCalled();
  });

  it("still reports a real failure of the current playback", async () => {
    await render([activity("one", "はい。")]);
    await act(async () => buttons(labels.playAudio)[0].click());
    await act(async () => speech.utterances.splice(0)[0].onError?.());
    expect(errorShown(), "a genuine speech failure is reported").toBe(true);
  });
});
