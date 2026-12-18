import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

let capturedProps: Record<string, unknown> | null = null;

vi.mock("../../../../components/reading-assist/annotated-japanese-text", () => ({
  AnnotatedJapaneseText: (props: Record<string, unknown>) => {
    capturedProps = props;
    return <div data-testid="annotated" />;
  }
}));

import { formatEstimatedScore, isQuizAnswerExpired, QuizQuestionPanel, type QuizLabels } from "./quiz-client";

const labels = {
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
