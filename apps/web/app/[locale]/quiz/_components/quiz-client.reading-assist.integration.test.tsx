// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import enMessages from "../../../../messages/en.json";

let capturedProps: Record<string, unknown> | null = null;

vi.mock("../../../../components/reading-assist/annotated-japanese-text", () => ({
  AnnotatedJapaneseText: (props: Record<string, unknown>) => {
    capturedProps = props;
    return <div data-testid="annotated" />;
  }
}));

import { formatEstimatedScore, isQuizAnswerExpired, QuizQuestionPanel, type QuizLabels } from "./quiz-client";

const videoLabels = enMessages.quiz.video;

const labels = {
  practiceAudioRecovery: enMessages.quiz.practiceAudioRecovery,
  video: videoLabels,
  anotherRound: "another",
  bandLabel: "band",
  coachJ1: "j1",
  coachJ2: "j2",
  coachJ3: "j3",
  coachJ4: "j4",
  coachJ5: "j5",
  completedTitle: "completed",
  correctSummary: "summary",
  emptyCtaHelp: "help",
  emptyCtaHome: "home",
  emptyPublicDescription: "empty desc",
  emptyPublicTitle: "empty title",
  error: "error",
  estimatedScoreCaveat: "estimated caveat",
  eyebrow: "eyebrow",
  modeDescription: "Choose one path",
  modeHeading: "Choose mode",
  officialAvailabilityErrorDescription: "Try target practice while we reconnect",
  officialAvailabilityErrorTitle: "Could not check availability",
  officialAvailabilityLoading: "Checking availability",
  officialAvailabilityRetry: "Try again",
  officialModeCardDescription: "Full simulation",
  officialModeCardTitle: "Exam simulation",
  officialModeClosedDescription: "Try practice for now",
  officialModeClosedTitle: "Temporarily unavailable",
  officialModeLockedDescription: "Upgrade to use simulations",
  officialModeLockedTitle: "Unlock simulation",
  officialModeNoTemplatesDescription: "Check back later",
  officialModeNoTemplatesTitle: "New simulation in preparation",
  officialModeUpgradeCta: "View plans",
  officialReferenceLink: "BJT format reference",
  officialTemplatesDescription: "Three-part simulation",
  officialTemplatesHeading: "Choose a simulation",
  practiceTargetHeading: "Choose a target",
  formatGuideBullet1: "b1",
  formatGuideBullet2: "b2",
  formatGuideBullet3: "b3",
  formatGuideBullet4: "b4",
  formatGuideBullet5: "b5",
  formatGuideDisclaimer: "disc",
  formatGuideHelpLink: "help link",
  formatGuideIntro: "intro",
  formatGuideSummary: "summary fg",
  hubMetaLevel: "level {level}",
  hubMetaSections: "{n} sec",
  hubMetaTimed: "{n} min",
  hubMetaUntimed: "untimed",
  hubTemplatesDescription: "hub desc",
  hubTemplatesHeading: "hub title",
  hubTemplatesLoading: "loading hub",
  load: "load",
  noQuestion: "no question",
  placeholder: "placeholder",
  practiceModeBadge: "practice mode",
  scoreLabel: "score",
  sessionBadgeActive: "active",
  sessionProgress: "{current}/{total}",
  printExam: "print exam",
  start: "start",
  subtitle: "subtitle",
  title: "title",
  breakdown: {
    resultsTitle: "Results",
    estimatedScoreLabel: "Score:",
    estimatedBandLabel: "Band:",
    breakdownTitle: "Breakdown",
    correctLabel: "Correct",
    wrongLabel: "Wrong",
    explanationLabel: "Explanation:",
    selectedOptionLabel: "Your answer",
    addToFlashcardAction: "Add",
    addToFlashcardSuccess: "Added",
    addToFlashcardError: "Error",
    loadingText: "Loading",
    errorText: "Error"
  },
  readingAssist: {
    annotated: {
      addCardAction: "add",
      addCardError: "add error",
      addCardNoDeck: "no deck",
      addCardSuccess: "added",
      bottomSheetClose: "close",
      errorHttp: "http",
      errorNetwork: "network",
      errorTimeout: "timeout",
      furiganaLabel: "furi",
      lexemeLine: "lex",
      loadingText: "loading",
      meaningLabel: "meaning",
      posLabel: "pos",
      retryAction: "retry",
      serviceUnavailable: "service unavailable"
    },
    sectionTitle: "assist"
  },
  audio: {
    audioSection: "Listening",
    hideScript: "Hide script",
    listenAudio: "Listen",
    playCount: "{current}/{max}",
    showScript: "Show script",
    transcriptAfterExam: "Transcript after exam",
    ttsNotice: "TTS"
  },
  image: {
    descriptionLabel: "Image description",
    pendingLabel: "Image pending",
    promptLabel: "Image prompt"
  }
} satisfies QuizLabels;

const questionPayload = {
  question: {
    id: "question-1",
    options: [
      { optionKey: "A", text: "A option" },
      { optionKey: "B", text: "B option" }
    ],
    prompt: "念のため確認させてください。",
    skillTag: "reading"
  },
  session: {
    correctCount: 0,
    currentQuestionNo: 0,
    estimatedBjtBand: null,
    estimatedScore: null,
    id: "session-123",
    status: "in_progress",
    totalQuestions: 3
  }
};

describe("QuizQuestionPanel reading assist wiring", () => {
  it("binds quiz reading assist analyze to authoritative quiz session id", () => {
    capturedProps = null;

    renderToStaticMarkup(
      <QuizQuestionPanel
        flagged={false}
        labels={labels}
        onAnswer={() => undefined}
        onToggleFlag={() => undefined}
        question={questionPayload}
        readingAssistMode="hover"
        userId="11111111-1111-4111-8111-111111111111"
      />
    );

    expect(capturedProps).toMatchObject({
      analyzePath: "/api/reading-assist/analyze",
      analyticsPath: "/api/reading-assist/analytics",
      quizSessionId: "session-123",
      text: "念のため確認させてください。"
    });
  });

  it("renders plain question text when reading assist is disabled", () => {
    capturedProps = null;

    const html = renderToStaticMarkup(
      <QuizQuestionPanel
        flagged={false}
        labels={labels}
        onAnswer={() => undefined}
        onToggleFlag={() => undefined}
        question={questionPayload}
        readingAssistMode="off"
        userId="11111111-1111-4111-8111-111111111111"
      />
    );

    expect(capturedProps).toBeNull();
    expect(html).toContain("念のため確認させてください。");
  });

  it("falls back to plain question text when learner id is unavailable", () => {
    capturedProps = null;

    const html = renderToStaticMarkup(
      <QuizQuestionPanel
        flagged={false}
        labels={labels}
        onAnswer={() => undefined}
        onToggleFlag={() => undefined}
        question={questionPayload}
        userId={null}
      />
    );

    expect(capturedProps).toBeNull();
    expect(html).toContain("念のため確認させてください。");
  });

  it("keeps reading assist disabled during an official simulation", () => {
    capturedProps = null;
    const officialQuestion = {
      ...questionPayload,
      session: { ...questionPayload.session, testType: "official" }
    };

    const html = renderToStaticMarkup(
      <QuizQuestionPanel
        flagged={false}
        labels={labels}
        onAnswer={() => undefined}
        onToggleFlag={() => undefined}
        question={officialQuestion}
        readingAssistMode="hover"
        userId="11111111-1111-4111-8111-111111111111"
      />
    );

    expect(capturedProps).toBeNull();
    expect(html).toContain("念のため確認させてください。");
  });

  it("shows the generation prompt when a required question image is pending", () => {
    const imageQuestion = {
      ...questionPayload,
      question: {
        ...questionPayload.question,
        imagePrompt: "A quiet Japanese meeting room with a wall schedule"
      }
    };

    const html = renderToStaticMarkup(
      <QuizQuestionPanel
        flagged={false}
        labels={labels}
        onAnswer={() => undefined}
        onToggleFlag={() => undefined}
        question={imageQuestion}
        userId={null}
      />
    );

    expect(html).toContain("Image pending");
    expect(html).toContain("A quiet Japanese meeting room with a wall schedule");
  });
});

describe("estimated quiz score display", () => {
  it("does not turn an unavailable estimate into a zero score", () => {
    expect(formatEstimatedScore(null, 0)).toBe("—");
  });

  it("shows the animated score when an estimate exists", () => {
    expect(formatEstimatedScore(615, 420)).toBe(420);
  });
});

describe("quiz answer expiry recovery", () => {
  it("recognizes expired-session conflicts without treating other conflicts as expiry", () => {
    expect(isQuizAnswerExpired(409, "session expired")).toBe(true);
    expect(isQuizAnswerExpired(409, "question is not current")).toBe(false);
    expect(isQuizAnswerExpired(403, "forbidden")).toBe(true);
  });
});

describe("text-only listening practice (WEB-644)", () => {
  it("discloses unavailable audio rather than implying the learner heard audio", () => {
    const notice = "Audio is unavailable for this practice question. Read the text to answer.";
    const render = (testType: string, sectionCode: string, audioScript?: string) =>
      renderToStaticMarkup(
        <QuizQuestionPanel flagged={false} labels={{ ...labels, practiceAudioUnavailable: notice }}
          onAnswer={() => undefined} onToggleFlag={() => undefined}
          question={{ question: { ...questionPayload.question, sectionCode, audioScript },
            session: { ...questionPayload.session, testType } }}
          userId="11111111-1111-4111-8111-111111111111" />
      );
    expect(render("practice", "LC_SCENE"), "missing practice audio must be disclosed").toContain(notice);
    expect(render("mock", "LR_DOCUMENT")).toContain(notice);
    expect(render("practice", "RC_EXPRESSION")).not.toContain(notice);
    expect(render("practice", "LC_SCENE", "音声の内容です。")).not.toContain(notice);
    expect(render("official", "LC_SCENE")).not.toContain(notice);
  });
});


const mediaUrl = "/api/media/11111111-1111-4111-8111-111111111111/stream";
const captionUrl = "/api/media/22222222-2222-4222-8222-222222222222/stream";
const videoStimulus = {
  url: mediaUrl,
  captionUrl,
  descriptionJa: "夕方、荷物を持った人がカウンターに近づきます。",
  credit: "<img src=invalid> Kiokoto"
};
const textOnlyNotice = "Read the text to answer";
function practiceVideoProps(
  stimulus: unknown = videoStimulus,
  testType = "practice",
  sectionCode = "LC_SCENE",
  id = "question-1",
  withAudio = true
) {
  const videoQuestion = {
    ...questionPayload.question,
    id,
    sectionCode,
    audioUrl: withAudio ? "/api/audio/legacy.mp3" : undefined,
    audioScript: withAudio ? "Existing Japanese script sent in practice" : undefined,
    videoStimulus: stimulus
  };
  return {
    flagged: false,
    labels: { ...labels, practiceAudioUnavailable: textOnlyNotice },
    onAnswer: () => undefined,
    onToggleFlag: () => undefined,
    question: {
      // The transport is untrusted; include malformed packet variants in tests.
      question: videoQuestion as unknown as typeof questionPayload.question,
      session: { ...questionPayload.session, testType }
    },
    userId: null
  };
}

describe("BJT-831 practice video", () => {
  let host: HTMLDivElement;
  let root: ReturnType<typeof createRoot>;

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

  const render = (props: ReturnType<typeof practiceVideoProps>) =>
    act(async () => root.render(<QuizQuestionPanel {...props} />));

  it("renders safe captioned media only in listening practice", async () => {
    await render(practiceVideoProps());
    const video = host.querySelector("video");
    expect(video, "BJT831 video stimulus must render for eligible listening practice").not.toBeNull();
    expect(video?.getAttribute("src")).toBe(mediaUrl);
    expect(video?.getAttribute("preload")).toBe("none");
    expect(video?.hasAttribute("autoplay")).toBe(false);
    expect(video?.hasAttribute("controls")).toBe(true);
    expect(video?.hasAttribute("playsinline")).toBe(true);
    expect(video?.getAttribute("aria-label")).toBe(videoLabels.playbackLabel);
    const description = document.getElementById(video?.getAttribute("aria-describedby") ?? "");
    expect(description?.lang).toBe("ja");
    expect(description?.textContent).toBe(videoStimulus.descriptionJa);
    const track = video?.querySelector("track");
    expect(track?.getAttribute("src")).toBe(captionUrl);
    expect(track?.getAttribute("kind")).toBe("captions");
    expect(track?.getAttribute("srclang")).toBe("ja");
    expect(track?.hasAttribute("default")).toBe(false);
    expect(host.textContent).toContain(videoStimulus.credit);
    expect(host.querySelector("img")).toBeNull();
    expect(host.textContent).not.toContain("Existing Japanese script sent in practice");
    expect(host.textContent).not.toContain(labels.audio.listenAudio);
    // On the LR path there is neither legacy audio nor the misleading text-only notice.
    await render(practiceVideoProps(videoStimulus, "practice", "LR_DOCUMENT", "question-2", false));
    expect(host.querySelector("video")).not.toBeNull();
    expect(host.textContent).not.toContain(textOnlyNotice);
  });

  it("keeps legacy rendering for mock, official, reading and unreviewed or malformed stimuli", async () => {
    for (const [testType, sectionCode] of [
      ["mock", "LC_SCENE"], ["official", "LC_SCENE"], ["practice", "RC_EXPRESSION"]
    ]) {
      await render(practiceVideoProps(videoStimulus, testType, sectionCode));
      expect(host.querySelector("video, track")).toBeNull();
      expect(host.innerHTML).not.toContain(mediaUrl);
      expect(host.innerHTML).not.toContain(captionUrl);
      expect(host.textContent).not.toContain(videoStimulus.descriptionJa);
      if (testType === "official") {
        expect(host.textContent).not.toContain("Existing Japanese script sent in practice");
      }
    }

    for (const invalid of [
      null,
      { ...videoStimulus, url: "https://third-party.invalid" + mediaUrl },
      { ...videoStimulus, url: "//third-party.invalid" + mediaUrl },
      { ...videoStimulus, url: mediaUrl + "?token=not-allowed" },
      { ...videoStimulus, url: mediaUrl + "\n" },
      { ...videoStimulus, captionUrl: "/api/media/not-a-uuid/stream" },
      { ...videoStimulus, captionUrl: "//third-party.invalid" + captionUrl },
      { ...videoStimulus, captionUrl: undefined },
      { ...videoStimulus, descriptionJa: " " },
      { ...videoStimulus, credit: 5 }
    ]) {
      await render(practiceVideoProps(invalid));
      expect(host.querySelector("video, track")).toBeNull();
      expect(host.textContent).toContain(labels.audio.listenAudio);
    }
  });

  it("falls back on native media or captions errors, retries and resets on a new question", async () => {
    await render(practiceVideoProps());
    const original = host.querySelector("video");
    expect(original).not.toBeNull();
    await act(async () => original?.dispatchEvent(new Event("error")));
    expect(host.querySelector('[role="alert"]')?.textContent).toBe(videoLabels.playbackError);
    expect(host.querySelector("video")).toBeNull();
    expect(host.textContent).toContain(labels.audio.listenAudio);

    const retry = [...host.querySelectorAll("button")].find(
      (button) => button.textContent === videoLabels.retryPlayback
    );
    expect(retry).toBeDefined();
    await act(async () => retry?.click());
    const restored = host.querySelector("video");
    expect(restored).not.toBeNull();
    expect(restored).not.toBe(original);
    expect(host.querySelector('[role="alert"]')).toBeNull();
    expect(host.textContent).not.toContain(labels.audio.listenAudio);

    await render(practiceVideoProps(videoStimulus, "practice", "LC_SCENE", "question-2", false));
    const newVideo = host.querySelector("video");
    expect(newVideo).not.toBeNull();
    expect(newVideo).not.toBe(restored);
    await act(async () => newVideo?.querySelector("track")?.dispatchEvent(new Event("error")));
    expect(host.querySelector('[role="alert"]')?.textContent).toBe(videoLabels.playbackError);
    expect(host.querySelector("video")).toBeNull();
    expect(host.textContent).toContain(textOnlyNotice);

    await render(practiceVideoProps(videoStimulus, "practice", "LC_SCENE", "question-3"));
    expect(host.querySelector("video")).not.toBeNull();
    expect(host.querySelector('[role="alert"]')).toBeNull();
  });
});

describe("BJT-833 practice audio recovery", () => {
  it("keeps the menu text hidden until explicitly requested and recovers from a rejected play", async () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    const host = document.createElement("div");
    document.body.append(host);
    const root = createRoot(host);
    const script = "すみません。午後三時に行きますが、ランチセットは注文できますか。";
    const play = vi.fn<() => Promise<void>>()
      .mockRejectedValueOnce(new Error("media unavailable"))
      .mockResolvedValue(undefined);
    const pause = vi.fn();
    class FauxAudio {
      onplay: (() => void) | null = null;
      onended: (() => void) | null = null;
      onerror: (() => void) | null = null;
      currentTime = 0;
      play = play;
      pause = pause;
    }
    vi.stubGlobal("Audio", FauxAudio);
    const renderQuestion = async (stimulus: unknown = null, id = "menu-question", mode = "practice") => {
      const props = practiceVideoProps(stimulus, mode, "LR_DOCUMENT", id);
      await act(async () => root.render(<QuizQuestionPanel {...props} question={{
        session: props.question.session,
        question: { ...props.question.question, audioUrl: "/api/audio/test.mp3", audioScript: script }
      }} />));
    };
    const click = async (name: string) => {
      const button = [...host.querySelectorAll("button")].find(b =>
        (b.getAttribute("aria-label") || b.textContent?.trim()) === name
      );
      expect(button).toBeDefined();
      await act(async () => button?.click());
    };
    try {
      await renderQuestion();
      expect(host.textContent, "BJT833 practice transcript is collapsed on first load").not.toContain("午後三時");
      expect(play).not.toHaveBeenCalled();
      await click(labels.audio.listenAudio);
      expect(host.querySelector('[role="alert"]')?.textContent).toBe("The audio could not play. Try again or use the text if available.");
      expect(play).toHaveBeenCalledTimes(1);
      expect(host.textContent).not.toContain("午後三時");
      await click("Switch to text practice");
      expect(host.textContent).toContain("午後三時");
      expect(host.textContent).toContain("Text-assisted practice does not measure listening alone.");
      expect(host.textContent).toContain("A option");
      await click("Retry audio");
      expect(play).toHaveBeenCalledTimes(2);
      expect(host.querySelector('[role="alert"]')).toBeNull();
      await renderQuestion(null, "another-question");
      expect(host.textContent).not.toContain("午後三時");
      expect(pause).toHaveBeenCalled();
      await click(labels.audio.listenAudio);
      const pauseBeforeText = pause.mock.calls.length;
      await click("Switch to text practice");
      expect(pause).toHaveBeenCalledTimes(pauseBeforeText + 1);
      expect(host.querySelector('[aria-label="Stop audio"]')).toBeNull();

      let rejectOld: (reason: Error) => void = () => { throw new Error("old play did not start"); };
      play.mockImplementationOnce(() => new Promise((_resolve, reject) => { rejectOld = reject; }));
      await renderQuestion(null, "pending-audio");
      await click(labels.audio.listenAudio);
      await renderQuestion(null, "after-navigation");
      await act(async () => rejectOld(new Error("stale playback error")));
      expect(host.querySelector('[role="alert"]')).toBeNull();
      expect(host.textContent).not.toContain("午後三時");

      await renderQuestion(videoStimulus, "video-menu");
      await act(async () => host.querySelector("track")?.dispatchEvent(new Event("error")));
      expect(host.textContent).not.toContain("午後三時");
      await click("Switch to text practice");
      expect(host.textContent).toContain("午後三時");
      expect(host.textContent).toContain("Text-assisted practice does not measure listening alone.");
      await renderQuestion(null, "official-menu", "official");
      expect(host.textContent).not.toContain("Switch to text practice");
      expect(host.textContent).not.toContain("午後三時");
    } finally {
      await act(async () => root.unmount());
      host.remove();
      vi.unstubAllGlobals();
    }
  });
});

describe("BJT-834 editorial credit", () => {
  it("shows approved practice credit as text and never renders an untrusted license link", () => {
    const credit = "Voice attribution <img src=invalid>";
    const licenseUrl = "https://creativecommons.org/licenses/by/3.0/";
    const render = (mode: string, provenanceURL: string) => {
      const base = practiceVideoProps(null, mode, "LR_DOCUMENT");
      const question = { ...base.question.question, audioAttribution: { credit, licenseUrl: provenanceURL } };
      return renderToStaticMarkup(<QuizQuestionPanel {...base} question={{ session: base.question.session, question }} />);
    };
    const draft = render("practice", licenseUrl);
    expect(draft, "BJT834 validated voice credit must be visible").toContain("Voice attribution &lt;img src=invalid&gt;");
    expect(draft).toContain('href="' + licenseUrl + '"');
    expect(draft).not.toContain("<img src=invalid>");
    expect(render("official", licenseUrl)).not.toContain("Voice attribution");
    expect(render("practice", "javascript:alert(1)")).not.toContain("Voice attribution");
  });
});

describe("restored public short listening media", () => {
  it("enables short-form credit and closed transcript only with the server flag and mock type", () => {
    function render(mode: string, publicShortAudioRecovery?: boolean) {
      const base = practiceVideoProps(null, mode, "LR_DOCUMENT");
      return renderToStaticMarkup(<QuizQuestionPanel {...base} question={{
        session: base.question.session,
        question: {
          ...base.question.question,
          publicShortAudioRecovery,
          audioAttribution: { credit: "Editorial voice", licenseUrl: "https://creativecommons.org/licenses/by/3.0/" }
        }
      }} />);
    }
    const eligible = render("mock", true);
    expect(eligible).toContain("Editorial voice");
    expect(eligible).toContain("Switch to text practice");
    expect(eligible).not.toContain("Existing Japanese script sent in practice");
    expect(render("mock")).not.toContain("Editorial voice");
    expect(render("official", true)).not.toContain("Editorial voice");
    expect(render("official", true)).not.toContain("Switch to text practice");
  });
});
