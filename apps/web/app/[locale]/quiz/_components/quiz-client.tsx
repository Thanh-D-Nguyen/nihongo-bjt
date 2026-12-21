"use client";

import {
  EmptyState,
  ErrorState,
  LoadingSkeleton,
  PageHeader
} from "@nihongo-bjt/ui";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";

import {
  AnnotatedJapaneseText,
  type ReadingAssistDisplayMode
} from "../../../../components/reading-assist/annotated-japanese-text";
import { useGoAuth } from "../../../../lib/go-auth-provider";
import { learnerApiFetch } from "../../../../lib/learner-api";
import { useStudyFocusMode } from "../../../../lib/use-study-focus-mode";
import { ShareDrawer } from "../../_components/share-drawer";
import { StudyFocusToggle } from "../../_components/study-focus-toggle";
import { BjtAudioPlayer, isAudioSection, validatePracticeAudioAttribution, type PracticeAudioAttribution, type PracticeAudioRecoveryLabels } from "./bjt-audio-player";
import { BjtFormatGuidePanel } from "./bjt-format-guide";
import { PracticeModeTabs, type PracticeModeTabsLabels } from "./practice-mode-tabs";
import { QuizResultsBreakdown } from "./quiz-results-breakdown";
import { resolveQuizTestTitle } from "./quiz-title";
import { toIntlLocale } from "@/lib/locale-utils";

/** Animated number hook for count-up effects */
function useAnimatedNumber(target: number, duration = 1200) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (target === 0) {
      setValue(0);
      return;
    }
    const start = performance.now();
    let raf: number;
    const step = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3); // easeOutCubic
      setValue(Math.round(ease * target));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

export function formatEstimatedScore(score: number | null, animatedScore: number): number | "—" {
  return score === null ? "—" : animatedScore;
}

export function isQuizAnswerExpired(status: number, error?: string): boolean {
  return status === 403 || (status === 409 && error === "session expired");
}

export interface Template {
  createdAt: string;
  blueprintMeta?: {
    reference?: {
      purpose?: string;
      sourceName?: string;
      sourceUrl?: string;
    };
  } | null;
  description?: string | null;
  id: string;
  level: string | null;
  sectionCount: number;
  sessionCount: number;
  slug?: string;
  timeLimitSeconds: number | null;
  titleJa: string | null;
  title?: string;
  titleVi?: string;
  type: string;
}

interface SessionPayload {
  correctCount: number;
  currentQuestionNo?: number;
  estimatedBjtBand: string | null;
  estimatedScore: number | null;
  id: string;
  remainingSeconds?: number | null;
  startedAt?: string;
  status: string;
  testType?: string;
  timeLimitSeconds?: number | null;
  totalQuestions: number;
}

interface BreakdownResponse {
  sessionId: string;
  testId: string;
  testTitleVi: string;
  testTitleJa?: string | null;
  estimatedScore: number | null;
  estimatedBjtBand: string | null;
  breakdown: Array<{
    questionId: string;
    prompt: string;
    selectedOption: string;
    selectedDisplayOption?: string;
    isCorrect: boolean;
    explanationVi: string;
    skillTag?: string;
    sectionCode?: string;
    remediationCardId?: string | null;
  }>;
}

interface PracticeVideoStimulus {
  url: string;
  captionUrl: string;
  descriptionJa: string;
  credit: string;
}

// Match the raw same-origin path only; unlike $, the final assertion rejects a trailing newline.
const practiceMediaPath = /^\/api\/media\/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}\/stream(?![\s\S])/;

function validatePracticeVideo(stimulus: unknown): PracticeVideoStimulus | null {
  if (!stimulus || typeof stimulus !== "object") return null;
  const { url, captionUrl, descriptionJa, credit } = stimulus as Partial<PracticeVideoStimulus>;
  if (typeof url !== "string" || !practiceMediaPath.test(url) ||
      typeof captionUrl !== "string" || !practiceMediaPath.test(captionUrl) ||
      typeof descriptionJa !== "string" || !descriptionJa.trim() ||
      typeof credit !== "string" || !credit.trim()) return null;
  return { url, captionUrl, descriptionJa, credit };
}

interface PracticeVideoLabels {
  playbackLabel: string;
  japaneseCaptions: string;
  creditLabel: string;
  playbackError: string;
  retryPlayback: string;
}

interface QuestionPayload {
  question?: {
    audioAttribution?: PracticeAudioAttribution | null;
    publicShortAudioRecovery?: boolean;
    audioScript?: string | null;
    audioUrl?: string | null;
    id: string;
    imageUrl?: string | null;
    imageAlt?: string | null;
    imagePrompt?: string | null;
    options: Array<{ optionKey: string; text: string }>;
    prompt: string;
    sectionCode?: string | null;
    skillTag: string;
    videoStimulus?: PracticeVideoStimulus;
  };
  session: SessionPayload;
}

interface OfficialSimulationStatus {
  availableTemplates: number;
  enabled: boolean;
  entitlementKey: string;
  entitled: boolean;
  featureFlag: string;
  planSlug: string;
}

type OfficialAvailability =
  | { phase: "loading" }
  | { phase: "error" }
  | { phase: "ready"; status: OfficialSimulationStatus };

type QuizMode = "official" | "practice";

export interface QuizLabels {
  anotherRound: string;
  bandLabel: string;
  coachJ1: string;
  coachJ2: string;
  coachJ3: string;
  coachJ4: string;
  coachJ5: string;
  completedTitle: string;
  correctSummary: string;
  emptyCtaHelp: string;
  emptyCtaHome: string;
  emptyPublicDescription: string;
  emptyPublicTitle: string;
  error: string;
  estimatedScoreCaveat: string;
  eyebrow: string;
  filterAll?: string;
  filterLevel?: string;
  filterLevelAll?: string;
  filterType?: string;
  filterTypeMock?: string;
  filterTypeOfficial?: string;
  modeDescription: string;
  modeHeading: string;
  officialAvailabilityErrorDescription: string;
  officialAvailabilityErrorTitle: string;
  officialAvailabilityLoading: string;
  officialAvailabilityRetry: string;
  officialModeCardDescription: string;
  officialModeCardTitle: string;
  officialModeClosedDescription: string;
  officialModeClosedTitle: string;
  officialModeLockedDescription: string;
  officialModeLockedTitle: string;
  officialModeNoTemplatesDescription: string;
  officialModeNoTemplatesTitle: string;
  officialModeUpgradeCta: string;
  officialReferenceLink: string;
  officialTemplatesDescription: string;
  officialTemplatesHeading: string;
  practiceAudioUnavailable?: string;
  sharedPracticeTitle?: string;
  sharedPracticeDescription?: string;
  practiceModeCardDescription?: string;
  practiceModeCardTitle?: string;
  practiceTargetHeading: string;
  formatGuideBullet1: string;
  formatGuideBullet2: string;
  formatGuideBullet3: string;
  formatGuideBullet4: string;
  formatGuideBullet5: string;
  formatGuideDisclaimer: string;
  formatGuideHelpLink: string;
  formatGuideIntro: string;
  formatGuideSummary: string;
  heroPrimaryMetric?: string;
  heroSecondaryMetric?: string;
  hubExamCount?: string;
  hubMetaLevel: string;
  hubMetaQuestions?: string;
  hubMetaSections: string;
  hubMetaTimed: string;
  hubMetaUntimed: string;
  hubTemplatesDescription: string;
  hubTemplatesHeading: string;
  hubTemplatesLoading: string;
  load: string;
  noQuestion: string;
  placeholder: string;
  practiceModeBadge: string;
  printExam: string;
  questionTitle?: string;
  genericPracticeTitle?: string;
  genericPracticeTitleNoLevel?: string;
  genericOfficialTitle?: string;
  genericOfficialTitleNoLevel?: string;
  officialPartListening?: string;
  officialPartListeningReading?: string;
  officialPartReading?: string;
  officialSection1?: string;
  officialSection2?: string;
  officialSection3?: string;
  officialStatQuestions?: string;
  officialStatRanks?: string;
  officialStatScore?: string;
  officialStatTime?: string;
  officialStrategy1?: string;
  officialStrategy2?: string;
  officialStrategy3?: string;
  officialStrategyTitle?: string;
  resumeSession?: string;
  resumingSession?: string;
  retryQuiz?: string;
  scoreLabel: string;
  sessionBadgeActive: string;
  sessionExpired?: string;
  sessionProgress: string;
  start: string;
  subtitle: string;
  templateTypeMock?: string;
  templateLengthShort?: string;
  templateLengthFull?: string;
  officialModePaidBadge?: string;
  templateTypeOfficial?: string;
  timerWarning?: string;
  title: string;
  totalScore?: string;
  viewBreakdown?: string;
  flagQuestion?: string;
  unflagQuestion?: string;
  flaggedCount?: string;
  focusMode?: string;
  keyboardHint?: string;
  confidenceSure?: string;
  confidenceGuessing?: string;
  retryWrongOnly?: string;
  retryWrongAndGuessed?: string;
  sectionScoreLabel?: string;
  shareResult?: string;
  skillBreakdownTitle?: string;
  achievementScore600?: string;
  achievementScore700?: string;
  sectionNameLabels?: Record<string, string>;
  skillTagLabels?: Record<string, string>;
  recommendedNextTitle?: string;
  recommendedNextDesc?: string;
  historyTitle?: string;
  historyEmpty?: string;
  historyDate?: string;
  historyScore?: string;
  historyBand?: string;
  achievementFirst?: string;
  achievementStreak?: string;
  achievementPerfect?: string;
  practiceAudioRecovery?: PracticeAudioRecoveryLabels;
  audio: {
    audioSection: string;
    hideScript: string;
    listenAudio: string;
    playCount: string;
    showScript: string;
    transcriptAfterExam: string;
    ttsNotice: string;
  };
  video: PracticeVideoLabels;
  image: {
    descriptionLabel: string;
    pendingLabel: string;
    promptLabel: string;
  };
  breakdown: {
    addToFlashcardAction: string;
    addToFlashcardError: string;
    addToFlashcardSuccess: string;
    breakdownTitle: string;
    correctLabel: string;
    errorText: string;
    estimatedBandLabel: string;
    estimatedScoreLabel: string;
    explanationLabel: string;
    loadingText: string;
    resultsTitle: string;
    selectedOptionLabel: string;
    wrongLabel: string;
  };
  readingAssist: {
    annotated: {
      addCardAction: string;
      addCardError: string;
      addCardNoDeck: string;
      addCardSuccess: string;
      bottomSheetClose: string;
      captureDeckTitle?: string;
      errorHttp: string;
      errorNetwork: string;
      errorTimeout: string;
      furiganaLabel: string;
      lexemeLine: string;
      loadingText: string;
      meaningLabel: string;
      posLabel: string;
      retryAction: string;
      serviceUnavailable: string;
    };
    sectionTitle: string;
  };
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function coachForBand(
  band: string | null,
  labels: Pick<QuizLabels, "coachJ1" | "coachJ2" | "coachJ3" | "coachJ4" | "coachJ5">
): string {
  switch (band) {
    case "J1":
    case "J1+":
      return labels.coachJ1;
    case "J2":
      return labels.coachJ2;
    case "J3":
      return labels.coachJ3;
    case "J4":
      return labels.coachJ4;
    default:
      return labels.coachJ5;
  }
}

const BAND_COLORS: Record<string, string> = {
  "J1+": "text-amber-600",
  J1: "text-amber-600",
  J2: "text-emerald-600",
  J3: "text-sky-600",
  J4: "text-violet-600",
  J5: "text-slate-500"
};

// J3 through J1+ still share the baseline short question bank. J4 and J5
// now have their own short forms and retain their original IDs and slugs.
function isLegacySharedPractice(template: Template): boolean {
  return template.type === "mock" &&
    /^bjt-production-bjt-j(?:[1-3]|1plus)$/.test(template.slug ?? "");
}

const LEVEL_ORDER = ["J5", "J4", "J3", "J2", "J1", "J1+"];

/** Tests at or under this length are the short version of a level's test. */
const SHORT_TEST_MAX_SECONDS = 60 * 60;

/** Easiest level first; within a level the short test before the full one. */
function compareTemplates(
  a: { level?: string | null; timeLimitSeconds?: number | null; titleVi?: string | null; title?: string | null },
  b: { level?: string | null; timeLimitSeconds?: number | null; titleVi?: string | null; title?: string | null }
) {
  const rank = (t: { level?: string | null }) => {
    const index = LEVEL_ORDER.indexOf(normalizeLevel(t.level) ?? "");
    return index === -1 ? LEVEL_ORDER.length : index;
  };
  return (
    rank(a) - rank(b) ||
    (a.timeLimitSeconds ?? Number.MAX_SAFE_INTEGER) - (b.timeLimitSeconds ?? Number.MAX_SAFE_INTEGER) ||
    (a.titleVi ?? a.title ?? "").localeCompare(b.titleVi ?? b.title ?? "")
  );
}

const SHARE_LABELS = {
  title: "Share",
  selectTemplate: "Choose a style",
  preview: "Preview",
  share: "Share",
  copyLink: "Copy Link",
  download: "Download",
  cancel: "Cancel",
  consentTitle: "Share your progress?",
  consentMessage:
    "This creates a public page with your learning result. No private data is exposed.",
  consentAccept: "Accept & Share",
  consentDecline: "Not now",
  loading: "Loading...",
  noTemplates: "No templates available",
  shareSuccess: "Shared!",
  copied: "Link copied!",
  error: "Something went wrong",
  retry: "Retry"
};

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizeLevel(value: string | null | undefined): string | null {
  return value?.replace(/^BJT-/u, "") ?? null;
}

interface SessionHistoryItem {
  id: string;
  completedAt: string | null;
  totalQuestions: number;
  correctCount: number;
  estimatedScore: number | null;
  estimatedBjtBand: string | null;
  testTitleVi: string;
  testTitleJa: string | null;
  testType: string;
  testLevel: string | null;
}

/* ------------------------------------------------------------------ */
/*  Main Component                                                     */
/* ------------------------------------------------------------------ */

export function QuizClient({
  focusMode = false,
  labels,
  locale = "vi",
  practiceModeLabels
}: {
  focusMode?: boolean;
  labels: QuizLabels;
  locale?: string;
  practiceModeLabels?: PracticeModeTabsLabels;
}) {
  const router = useRouter();
  const [error, setError] = useState(false);
  const [question, setQuestion] = useState<QuestionPayload | null>(null);
  const [results, setResults] = useState<SessionPayload | null>(null);
  const [breakdown, setBreakdown] = useState<BreakdownResponse | null>(null);
  const [breakdownLoading, setBreakdownLoading] = useState(false);
  const [breakdownError, setBreakdownError] = useState(false);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [templatesLoading, setTemplatesLoading] = useState(true);
  const [templatesError, setTemplatesError] = useState(false);
  const [levelFilter, setLevelFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<QuizMode>("practice");
  const [officialAvailability, setOfficialAvailability] = useState<OfficialAvailability>({
    phase: "loading"
  });
  const [submitting, setSubmitting] = useState(false);
  const [resuming, setResuming] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState<number | null>(null);
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<string>>(new Set());
  const [confidenceMap, setConfidenceMap] = useState<Record<string, "sure" | "guessing">>({});
  const [sessionHistory, setSessionHistory] = useState<SessionHistoryItem[]>([]);
  const [readingAssistMode, setReadingAssistMode] = useState<ReadingAssistDisplayMode | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const answeringRef = useRef(false);
  const { userId } = useGoAuth();
  const { focused: studyFocus, toggle: toggleStudyFocus } = useStudyFocusMode();

  const inQuestion = Boolean(question?.question);
  const showHub = !inQuestion && !results && !resuming;

  /* ---- Timer management ---- */

  const startTimer = useCallback((seconds: number) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setTimerSeconds(Math.max(0, seconds));
    timerRef.current = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev === null || prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setTimerSeconds(null);
  }, []);

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Auto-expire on timer reaching 0
  useEffect(() => {
    if (timerSeconds === 0 && question?.session) {
      // Timer expired — fetch results
      const sid = question.session.id;
      const uid = userId;
      if (!uid) return;
      stopTimer();
      void (async () => {
        try {
          // Try to get next question — server will return 403 if expired
          const res = await learnerApiFetch(
            `/api/quiz/session/${sid}/question?userId=${encodeURIComponent(uid)}`
          );
          if (res.ok) {
            const data = (await res.json()) as QuestionPayload;
            if (data.session.status === "completed") {
              setResults(data.session);
              setQuestion(null);
            }
          } else {
            // Session expired on server — try to get results
            const resultRes = await learnerApiFetch(
              `/api/quiz/session/${sid}/results?userId=${encodeURIComponent(uid)}`
            );
            if (resultRes.ok) {
              const resultData = (await resultRes.json()) as SessionPayload;
              setResults(resultData);
              setQuestion(null);
            }
          }
        } catch {
          setError(true);
        }
      })();
    }
  }, [timerSeconds, question?.session, userId, stopTimer]);

  /* ---- Session resume on page load ---- */

  const checkActiveSession = useCallback(async (uid: string) => {
    try {
      const response = await learnerApiFetch(
        `/api/quiz/session/active?userId=${encodeURIComponent(uid)}`
      );
      if (!response.ok) return null;
      const data = (await response.json()) as {
        session: {
          id: string;
          remainingSeconds: number | null;
          timeLimitSeconds: number | null;
          totalQuestions: number;
          currentQuestionNo: number;
          correctCount: number;
          status: string;
          startedAt: string;
        } | null;
      };
      return data.session;
    } catch {
      return null;
    }
  }, []);

  const resumeSession = useCallback(
    async (sessionId: string, uid: string, remainingSeconds: number | null) => {
      setResuming(true);
      setError(false);
      try {
        const res = await learnerApiFetch(
          `/api/quiz/session/${sessionId}/question?userId=${encodeURIComponent(uid)}`
        );
        if (!res.ok) {
          // Session may have expired or completed
          setResuming(false);
          return false;
        }
        const data = (await res.json()) as QuestionPayload;
        if (data.session.status === "completed") {
          setResults(data.session);
          setResuming(false);
          return true;
        }
        setQuestion(data);
        // Start timer if timed
        if (data.session.remainingSeconds != null && data.session.remainingSeconds > 0) {
          startTimer(data.session.remainingSeconds);
        } else if (remainingSeconds != null && remainingSeconds > 0) {
          startTimer(remainingSeconds);
        }
        setResuming(false);
        return true;
      } catch {
        setResuming(false);
        return false;
      }
    },
    [startTimer]
  );

  /* ---- Data loading ---- */

  const loadTemplates = useCallback(async () => {
    setTemplatesError(false);
    setTemplatesLoading(true);
    try {
      const response = await learnerApiFetch("/api/quiz/templates");
      if (!response.ok) throw new Error("Template request failed");
      const all = (await response.json()) as Template[];
      setTemplates(all);
    } catch {
      setTemplatesError(true);
      setTemplates([]);
    } finally {
      setTemplatesLoading(false);
    }
  }, []);

  const loadOfficialStatus = useCallback(async (uid: string) => {
    setOfficialAvailability({ phase: "loading" });
    try {
      const response = await learnerApiFetch(
        `/api/quiz/official-simulation/status?userId=${encodeURIComponent(uid)}`
      );
      if (!response.ok) throw new Error("Official simulation status request failed");
      setOfficialAvailability({
        phase: "ready",
        status: (await response.json()) as OfficialSimulationStatus
      });
    } catch {
      setOfficialAvailability({ phase: "error" });
    }
  }, []);

  const loadSessionHistory = useCallback(async (uid: string) => {
    try {
      const response = await learnerApiFetch(
        `/api/quiz/session/history?userId=${encodeURIComponent(uid)}&limit=10`
      );
      if (!response.ok) return;
      setSessionHistory((await response.json()) as SessionHistoryItem[]);
    } catch {
      /* ignore */
    }
  }, []);

  // On mount: load templates + check for active session to resume
  useEffect(() => {
    void loadTemplates();
  }, [loadTemplates]);

  useEffect(() => {
    if (!userId) return;
    void (async () => {
      await loadOfficialStatus(userId);
      void loadSessionHistory(userId);
      const active = await checkActiveSession(userId);
      if (active) {
        if (focusMode) {
          await resumeSession(active.id, userId, active.remainingSeconds);
        } else {
          router.replace(`/${locale}/quiz/session`);
        }
      } else if (focusMode) {
        router.replace(`/${locale}/quiz`);
      }
    })();
  }, [userId, checkActiveSession, loadOfficialStatus, loadSessionHistory, resumeSession, focusMode, locale, router]);

  useEffect(() => {
    if (!userId) {
      setReadingAssistMode(null);
      return;
    }
    let cancelled = false;
    void learnerApiFetch(`/api/reading-assist/preferences?userId=${encodeURIComponent(userId)}`)
      .then(async (response) => {
        if (!response.ok || cancelled) return;
        const prefs = (await response.json()) as { displayMode?: ReadingAssistDisplayMode };
        if (!cancelled) setReadingAssistMode(prefs.displayMode ?? "hover");
      })
      .catch(() => {
        if (!cancelled) setReadingAssistMode("hover");
      });
    return () => {
      cancelled = true;
    };
  }, [userId]);

  useEffect(() => {
    if (results && userId && !breakdown) {
      void loadBreakdown(results.id, userId);
      void loadSessionHistory(userId);
    }
  }, [results, userId, breakdown, loadSessionHistory]);

  async function loadBreakdown(sessionId: string, uid: string) {
    setBreakdownLoading(true);
    setBreakdownError(false);
    try {
      const response = await learnerApiFetch(
        `/api/quiz/session/${sessionId}/results/breakdown?userId=${encodeURIComponent(uid)}`
      );
      if (!response.ok) throw new Error("Breakdown request failed");
      setBreakdown((await response.json()) as BreakdownResponse);
    } catch {
      setBreakdownError(true);
    } finally {
      setBreakdownLoading(false);
    }
  }

  async function start(event: FormEvent<HTMLFormElement>, testId: string) {
    event.preventDefault();
    const uid = userId;
    if (!uid || submitting) return;
    setError(false);
    setResults(null);
    setBreakdown(null);
    setBreakdownError(false);
    setShowBreakdown(false);
    stopTimer();
    setSubmitting(true);
    try {
      const started = await learnerApiFetch("/api/quiz/start", {
        body: JSON.stringify({ templateId: testId }),
        headers: { "Content-Type": "application/json" },
        method: "POST"
      });
      if (!started.ok) throw new Error("Start quiz failed");
      router.replace(`/${locale}/quiz/session`);
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  }

  async function answer(optionKey: string, confidence?: "sure" | "guessing") {
    const uid = userId;
    if (!question?.question || !uid) return;
    // Double-submit guard
    if (answeringRef.current) return;
    answeringRef.current = true;
    setError(false);
    // Store confidence for this question
    if (confidence && question.question) {
      setConfidenceMap((prev) => ({ ...prev, [question.question!.id]: confidence }));
    }
    try {
      const response = await learnerApiFetch(`/api/quiz/session/${question.session.id}/answer`, {
        body: JSON.stringify({ selectedOption: optionKey, questionId: question.question.id }),
        headers: { "Content-Type": "application/json" },
        method: "POST"
      });
      if (!response.ok) {
        const failure = (await response.clone().json().catch(() => null)) as { error?: string } | null;
        if (isQuizAnswerExpired(response.status, failure?.error)) {
          stopTimer();
          const resultRes = await learnerApiFetch(
            `/api/quiz/session/${question.session.id}/results?userId=${encodeURIComponent(uid)}`
          );
          if (resultRes.ok) {
            const resultData = (await resultRes.json()) as SessionPayload;
            setResults(resultData);
            setQuestion(null);
            return;
          }
        }
        throw new Error("Answer request failed");
      }
      const data = (await response.json()) as { session: SessionPayload };
      if (data.session.status === "completed") {
        stopTimer();
        setResults(data.session);
        setQuestion(null);
        return;
      }
      const next = await learnerApiFetch(
        `/api/quiz/session/${data.session.id}/question?userId=${encodeURIComponent(uid)}`
      );
      setQuestion((await next.json()) as QuestionPayload);
    } catch {
      setError(true);
    } finally {
      answeringRef.current = false;
    }
  }

  function resetToHub() {
    stopTimer();
    setResults(null);
    setBreakdown(null);
    setBreakdownError(false);
    setQuestion(null);
    setShowBreakdown(false);
    setFlaggedQuestions(new Set());
    setConfidenceMap({});
    if (focusMode) router.replace(`/${locale}/quiz`);
  }

  function toggleFlag(questionId: string) {
    setFlaggedQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) next.delete(questionId);
      else next.add(questionId);
      return next;
    });
  }

  /* ---- Filtered templates ---- */

  const filteredTemplates = useMemo(() => {
    if (typeFilter === "official") {
      return templates.filter((template) => template.type === "official").sort(compareTemplates);
    }
    const levelSpecific = templates.filter((template) =>
      (template.type === "practice" || template.type === "mock") &&
      !isLegacySharedPractice(template) &&
      (levelFilter === "all" || normalizeLevel(template.level) === levelFilter)
    ).sort(compareTemplates);
    if (levelFilter !== "all") return levelSpecific;

    const shared = templates.filter(isLegacySharedPractice).sort(compareTemplates)[0];
    return shared ? [...levelSpecific, shared] : levelSpecific;
  }, [templates, levelFilter, typeFilter]);

  const uniqueLevels = useMemo(() => {
    const levels = new Set(
      templates
        .filter((template) =>
          (template.type === "practice" || template.type === "mock") &&
          !isLegacySharedPractice(template)
        )
        .map((template) => normalizeLevel(template.level))
        .filter(Boolean) as string[]
    );
    return LEVEL_ORDER.filter((level) => levels.has(level));
  }, [templates]);

  /* ---- Format guide labels ---- */

  const formatGuideLabels = useMemo(
    () => ({
      bullet1: labels.formatGuideBullet1,
      bullet2: labels.formatGuideBullet2,
      bullet3: labels.formatGuideBullet3,
      bullet4: labels.formatGuideBullet4,
      bullet5: labels.formatGuideBullet5,
      disclaimer: labels.formatGuideDisclaimer,
      helpLink: labels.formatGuideHelpLink,
      intro: labels.formatGuideIntro,
      officialPartListening: labels.officialPartListening ?? "Part 1: Listening",
      officialPartListeningReading:
        labels.officialPartListeningReading ?? "Part 2: Listening + Reading",
      officialPartReading: labels.officialPartReading ?? "Part 3: Reading",
      officialSection1: labels.officialSection1 ?? labels.formatGuideBullet3,
      officialSection2: labels.officialSection2 ?? labels.formatGuideBullet2,
      officialSection3: labels.officialSection3 ?? labels.formatGuideBullet1,
      officialStatQuestions: labels.officialStatQuestions ?? "80|questions",
      officialStatRanks: labels.officialStatRanks ?? "J5-J1+|ranks",
      officialStatScore: labels.officialStatScore ?? "0-800|score",
      officialStatTime: labels.officialStatTime ?? "~2h|duration",
      officialStrategy1: labels.officialStrategy1 ?? labels.formatGuideBullet1,
      officialStrategy2: labels.officialStrategy2 ?? labels.formatGuideBullet4,
      officialStrategy3: labels.officialStrategy3 ?? labels.formatGuideBullet5,
      officialStrategyTitle: labels.officialStrategyTitle ?? labels.formatGuideHelpLink,
      summary: labels.formatGuideSummary
    }),
    [labels]
  );

  /* ---- Progress ---- */

  const progressCurrent = question?.session
    ? Math.min(question.session.currentQuestionNo ?? 0, question.session.totalQuestions - 1) + 1
    : 0;
  const progressTotal = question?.session?.totalQuestions ?? 0;
  const progressPercent = progressTotal > 0 ? (progressCurrent / progressTotal) * 100 : 0;
  const officialReady =
    officialAvailability.phase === "ready" &&
    officialAvailability.status.enabled &&
    officialAvailability.status.entitled &&
    officialAvailability.status.availableTemplates > 0;
  const canRenderTemplates = typeFilter === "practice" || officialReady;

  /* ---- Render ---- */

  return (
    <main
      className={
        focusMode
          ? "fixed inset-0 z-50 w-full overflow-x-hidden overflow-y-auto bg-paper px-4 pb-[calc(env(safe-area-inset-bottom)+1.5rem)] pt-4 sm:px-6 sm:pt-6"
          : "w-full space-y-6 pb-12 sm:pb-16"
      }
    >
      {/* Shared Luyện thi mode switcher */}
      {showHub && !focusMode && (
        <PracticeModeTabs activeMode="quiz" labels={practiceModeLabels} locale={locale} />
      )}

      {/* Header */}
      {showHub && (
        <PageHeader
          eyebrow={labels.eyebrow}
          title={labels.title}
          description={labels.subtitle}
        />
      )}

      {/* Error banner */}
      {error && <ErrorState className="py-5" title={labels.error} />}

      {/* Resuming session indicator */}
      {resuming && (
        <div className="flex items-center justify-center gap-3 py-16">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-accent border-t-transparent" />
          <p className="text-sm font-medium text-muted">
            {labels.resumingSession ?? "Resuming exam…"}
          </p>
        </div>
      )}

      {/* ========== HUB STATE ========== */}
      {showHub && (
        <>
          {/* Format guide */}
          <BjtFormatGuidePanel labels={formatGuideLabels} locale={locale} />

          {/* Session history timeline */}
          {sessionHistory.length > 0 && (
            <SessionHistoryTimeline history={sessionHistory} labels={labels} locale={locale} />
          )}

          <QuizModeSelector
            labels={labels}
            mode={typeFilter}
            officialLocked={
              officialAvailability.phase === "ready" &&
              officialAvailability.status.enabled &&
              !officialAvailability.status.entitled
            }
            onChange={(mode) => {
              setTypeFilter(mode);
              if (mode === "official") setLevelFilter("all");
            }}
          />

          {typeFilter === "practice" && !templatesLoading && templates.length > 0 ? (
            <section aria-labelledby="practice-target-heading">
              <h2 className="mb-3 text-sm font-bold text-ink" id="practice-target-heading">
                {labels.practiceTargetHeading}
              </h2>
              <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                <FilterPill
                  active={levelFilter === "all"}
                  label={labels.filterLevelAll ?? labels.filterAll ?? ""}
                  onClick={() => setLevelFilter("all")}
                />
                {uniqueLevels.map((level) => (
                  <FilterPill
                    active={levelFilter === level}
                    key={level}
                    label={level}
                    onClick={() => setLevelFilter(level)}
                  />
                ))}
              </div>
            </section>
          ) : null}

          {typeFilter === "official" ? (
            <OfficialAvailabilityPanel
              availability={officialAvailability}
              labels={labels}
              onRetry={() => userId && void loadOfficialStatus(userId)}
              locale={locale}
            />
          ) : null}

          {canRenderTemplates && templatesLoading ? (
            <TemplateGridSkeleton label={labels.hubTemplatesLoading} />
          ) : null}

          {canRenderTemplates && templatesError && !templatesLoading ? (
            <ErrorState
              action={
                <button
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-5 text-sm font-bold text-surface outline-none ring-offset-2 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-ink/90 focus-visible:ring-2 focus-visible:ring-accent active:scale-[0.98]"
                  onClick={() => void loadTemplates()}
                  type="button"
                >
                  {labels.officialAvailabilityRetry}
                </button>
              }
              description={labels.officialAvailabilityErrorDescription}
              title={labels.error}
            />
          ) : null}

          {canRenderTemplates &&
          !templatesLoading &&
          !templatesError &&
          filteredTemplates.length === 0 ? (
            <EmptyState
              action={
                typeFilter === "practice" ? (
                  <div className="flex flex-wrap justify-center gap-2">
                    <Link
                      className="inline-flex min-h-12 items-center justify-center rounded-full bg-action px-5 text-sm font-bold text-white outline-none ring-offset-2 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-action-hover focus-visible:ring-2 focus-visible:ring-accent active:scale-[0.98]"
                      href={`/${locale}`}
                    >
                      {labels.emptyCtaHome}
                    </Link>
                    <Link
                      className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink/15 bg-surface px-5 text-sm font-bold text-ink outline-none ring-offset-2 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-paper focus-visible:ring-2 focus-visible:ring-accent active:scale-[0.98]"
                      href={`/${locale}/help`}
                    >
                      {labels.emptyCtaHelp}
                    </Link>
                  </div>
                ) : undefined
              }
              description={
                typeFilter === "official"
                  ? labels.officialModeNoTemplatesDescription
                  : labels.emptyPublicDescription
              }
              title={
                typeFilter === "official"
                  ? labels.officialModeNoTemplatesTitle
                  : labels.emptyPublicTitle
              }
            />
          ) : null}

          {canRenderTemplates &&
          !templatesLoading &&
          !templatesError &&
          filteredTemplates.length > 0 ? (
            <section aria-labelledby="quiz-templates-heading">
              <div className="mb-4 grid gap-1 sm:grid-cols-[1fr_auto] sm:items-end">
                <div>
                  <h2 className="text-lg font-bold text-ink" id="quiz-templates-heading">
                    {typeFilter === "official"
                      ? labels.officialTemplatesHeading
                      : labels.hubTemplatesHeading}
                  </h2>
                  <p className="mt-1 max-w-2xl text-sm leading-6 text-muted">
                    {typeFilter === "official"
                      ? labels.officialTemplatesDescription
                      : labels.hubTemplatesDescription}
                  </p>
                </div>
                <span className="text-xs font-semibold tabular-nums text-muted">
                  {(labels.hubExamCount ?? "{n}").replace("{n}", String(filteredTemplates.length))}
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {filteredTemplates.map((template) => (
                  <ExamCard
                    key={template.id}
                    labels={labels}
                    locale={locale}
                    onStart={(event) => void start(event, template.id)}
                    submitting={submitting}
                    template={template}
                    userId={userId}
                  />
                ))}
              </div>
            </section>
          ) : null}
        </>
      )}

      {/* ========== QUESTION STATE ========== */}
      {inQuestion && question && (
        <div className="space-y-4">
          {/* Top bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              {!studyFocus && (
                <span
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1.5 text-xs font-bold text-accent"
                  data-study-ambient="status-badge"
                >
                  <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-accent" />
                  {labels.sessionBadgeActive}
                </span>
              )}
              {flaggedQuestions.size > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-soft px-2.5 py-1 text-[10px] font-bold text-amber-strong">
                  <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M4 2v20l1-1 5 3 4-3 4 3 1-3V2H4zm12 13-4-2.5L8 15V4h8v11z" />
                  </svg>
                  {(labels.flaggedCount ?? "{n} flagged").replace(
                    "{n}",
                    String(flaggedQuestions.size)
                  )}
                </span>
              )}
            </div>
            <div className="flex items-center gap-3">
              {/* Timer display */}
              {timerSeconds != null && (
                <ExamTimer seconds={timerSeconds} warningLabel={labels.timerWarning} />
              )}
              <span className="text-sm font-bold tabular-nums text-ink">
                {progressCurrent}
                <span className="text-muted"> / {progressTotal}</span>
              </span>
              <StudyFocusToggle
                focused={studyFocus}
                label={labels.focusMode ?? "Tập trung"}
                onToggle={toggleStudyFocus}
              />
            </div>
          </div>

          {/* Progress bar */}
          {!studyFocus && (
            <div
              className="h-1.5 w-full overflow-hidden rounded-full bg-ink/5"
              data-study-ambient="progress"
            >
              <div
                className="h-full rounded-full bg-accent transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          )}

          {/* Question card */}
          <QuizQuestionPanel
            flagged={flaggedQuestions.has(question.question?.id ?? "")}
            labels={labels}
            onAnswer={answer}
            onToggleFlag={() => question.question && toggleFlag(question.question.id)}
            question={question}
            readingAssistMode={readingAssistMode}
            studyFocus={studyFocus}
            userId={userId}
          />
        </div>
      )}

      {/* ========== RESULTS STATE ========== */}
      {results && (
        <div className="space-y-6">
          <ResultsSummary
            confidenceMap={confidenceMap}
            flaggedCount={flaggedQuestions.size}
            historyCount={sessionHistory.length}
            labels={labels}
            onRetry={resetToHub}
            onViewBreakdown={() => setShowBreakdown(true)}
            results={results}
            showBreakdownBtn={!showBreakdown && !breakdownLoading}
            userId={userId ?? ""}
          />

          {/* Skill breakdown + section scores (show when breakdown loaded) */}
          {breakdown && <SkillSectionBreakdown breakdown={breakdown} labels={labels} />}

          {showBreakdown && breakdownLoading && (
            <div className="flex items-center justify-center py-8">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-accent border-t-transparent" />
              <span className="ml-3 text-sm text-muted">{labels.breakdown.loadingText}</span>
            </div>
          )}

          {showBreakdown && breakdownError && !breakdownLoading && (
            <div className="rounded-2xl border border-sakura/20 bg-sakura/5 p-4" role="status">
              <p className="text-sm text-ink">{labels.breakdown.errorText}</p>
              <button
                className="mt-3 inline-flex min-h-11 items-center justify-center rounded-full border border-ink/15 bg-surface px-4 text-sm font-bold text-ink outline-none hover:bg-paper focus-visible:ring-2 focus-visible:ring-accent"
                onClick={() => userId && void loadBreakdown(results.id, userId)}
                type="button"
              >
                {labels.readingAssist.annotated.retryAction}
              </button>
            </div>
          )}

          {showBreakdown && breakdown && (
            <QuizResultsBreakdown breakdown={breakdown} labels={labels.breakdown} userId={userId} />
          )}

          {/* Recommended next */}
          {breakdown && (
            <RecommendedNext breakdown={breakdown} labels={labels} onRetry={resetToHub} />
          )}
        </div>
      )}

      {/* Edge: no question available */}
      {question && !question.question && !results && (
        <div className="rounded-2xl border border-ink/10 bg-paper/50 p-6 text-center">
          <p className="text-sm text-muted">{labels.noQuestion}</p>
        </div>
      )}
    </main>
  );
}

/* ------------------------------------------------------------------ */
/*  Hub mode and availability                                          */
/* ------------------------------------------------------------------ */

export function QuizModeSelector({
  labels,
  mode,
  officialLocked = false,
  onChange
}: {
  labels: QuizLabels;
  mode: QuizMode;
  /** The learner's plan does not include the official simulation. */
  officialLocked?: boolean;
  onChange: (mode: QuizMode) => void;
}) {
  const options: Array<{
    description: string;
    eyebrow: string;
    mode: QuizMode;
    title: string;
  }> = [
    {
      description: labels.practiceModeCardDescription ?? labels.formatGuideBullet5,
      eyebrow: labels.filterTypeMock ?? labels.templateTypeMock ?? "",
      mode: "practice",
      title: labels.practiceModeCardTitle ?? labels.templateTypeMock ?? ""
    },
    {
      description: labels.officialModeCardDescription ?? labels.formatGuideBullet1,
      eyebrow: labels.filterTypeOfficial ?? labels.templateTypeOfficial ?? "",
      mode: "official",
      title: labels.officialModeCardTitle ?? labels.templateTypeOfficial ?? ""
    }
  ];

  return (
    <section aria-labelledby="quiz-mode-heading">
      <div className="mb-4 max-w-2xl">
        <h2 className="text-lg font-bold text-ink" id="quiz-mode-heading">
          {labels.modeHeading}
        </h2>
        <p className="mt-1 text-sm leading-6 text-muted">{labels.modeDescription}</p>
      </div>
      <div className="grid gap-3 md:grid-cols-2" role="group" aria-label={labels.modeHeading}>
        {options.map((option, index) => {
          const active = option.mode === mode;
          return (
            <div
              className={`rounded-[1.4rem] p-1 transition-colors duration-200 ${
                active ? "bg-accent/12 ring-1 ring-accent/20" : "bg-ink/[0.035]"
              }`}
              key={option.mode}
            >
              <button
                aria-pressed={active}
                className={`group flex min-h-40 w-full flex-col rounded-[1.15rem] px-5 py-5 text-left outline-none transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 active:scale-[0.99] ${
                  active ? "bg-surface text-ink shadow-sm" : "bg-paper/70 text-ink hover:bg-surface"
                }`}
                onClick={() => onChange(option.mode)}
                type="button"
              >
                <span className="flex w-full items-center justify-between gap-3">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-[0.16em] ${
                      active ? "text-accent" : "text-muted"
                    }`}
                  >
                    {option.eyebrow}
                  </span>
                  <span
                    aria-hidden
                    className={`grid size-8 place-items-center rounded-full text-xs font-bold tabular-nums transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 ${
                      active ? "bg-action text-white" : "bg-ink/5 text-muted"
                    }`}
                  >
                    0{index + 1}
                  </span>
                </span>
                <span className="mt-5 text-lg font-bold leading-snug">{option.title}</span>
                {option.mode === "official" && officialLocked ? (
                  <span className="mt-2 inline-flex w-fit items-center gap-1 rounded-full bg-amber-soft px-2.5 py-0.5 text-xs font-bold text-amber-strong">
                    <span aria-hidden>🔒</span>
                    {labels.officialModePaidBadge ?? "Gói trả phí"}
                  </span>
                ) : null}
                <span className="mt-2 text-sm font-medium leading-6 text-muted">
                  {option.description}
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function FilterPill({
  active,
  label,
  onClick
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      className={`
        inline-flex min-h-12 shrink-0 items-center rounded-full px-4 text-sm font-semibold outline-none
        ring-offset-2 transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)]
        focus-visible:ring-2 focus-visible:ring-accent active:scale-[0.98]
        ${
          active
            ? "bg-ink text-surface shadow-sm"
            : "border border-ink/12 bg-surface text-muted hover:border-ink/25 hover:text-ink"
        }
      `}
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  );
}

function TemplateGridSkeleton({ label }: { label: string }) {
  return (
    <section aria-busy="true" aria-label={label} className="space-y-4">
      <div className="space-y-2">
        <LoadingSkeleton className="h-5 w-48" />
        <LoadingSkeleton className="h-4 max-w-xl" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {[1, 2, 3, 4].map((item) => (
          <LoadingSkeleton className="h-40 rounded-2xl" key={item} />
        ))}
      </div>
      <p className="sr-only">{label}</p>
    </section>
  );
}

export function OfficialAvailabilityPanel({
  availability,
  labels,
  locale,
  onRetry
}: {
  availability: OfficialAvailability;
  labels: QuizLabels;
  onRetry: () => void;
  locale: string;
}) {
  if (availability.phase === "loading") {
    return (
      <section
        aria-busy="true"
        aria-label={labels.officialAvailabilityLoading}
        className="rounded-[1.4rem] bg-ink/[0.035] p-1"
      >
        <div className="space-y-3 rounded-[1.15rem] bg-surface p-5 sm:p-6">
          <LoadingSkeleton className="h-4 w-36" />
          <LoadingSkeleton className="h-6 w-64 max-w-full" />
          <LoadingSkeleton className="h-4 max-w-xl" />
          <p className="sr-only">{labels.officialAvailabilityLoading}</p>
        </div>
      </section>
    );
  }

  if (availability.phase === "error") {
    return (
      <ErrorState
        action={
          <button
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-5 text-sm font-bold text-surface outline-none ring-offset-2 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-ink/90 focus-visible:ring-2 focus-visible:ring-accent active:scale-[0.98]"
            onClick={onRetry}
            type="button"
          >
            {labels.officialAvailabilityRetry}
          </button>
        }
        description={labels.officialAvailabilityErrorDescription}
        title={labels.officialAvailabilityErrorTitle}
      />
    );
  }

  const { status } = availability;
  if (status.enabled && status.entitled && status.availableTemplates > 0) return null;

  return <OfficialSimulationGate labels={labels} locale={locale} status={status} />;
}

function OfficialSimulationGate({
  labels,
  locale,
  status
}: {
  labels: QuizLabels;
  locale: string;
  status: OfficialSimulationStatus;
}) {
  const mode = !status.enabled ? "closed" : !status.entitled ? "locked" : "noTemplates";
  const title =
    mode === "closed"
      ? (labels.officialModeClosedTitle ?? "Mô phỏng chính thức đang đóng")
      : mode === "locked"
        ? (labels.officialModeLockedTitle ?? "Mô phỏng chính thức là tính năng trả phí")
        : (labels.officialModeNoTemplatesTitle ?? "Chưa có đề mô phỏng chính thức");
  const description =
    mode === "closed"
      ? (labels.officialModeClosedDescription ?? labels.officialModeCardDescription ?? "")
      : mode === "locked"
        ? (labels.officialModeLockedDescription ?? labels.officialModeCardDescription ?? "")
        : (labels.officialModeNoTemplatesDescription ?? labels.officialModeCardDescription ?? "");

  return (
    <section className="rounded-[1.4rem] bg-ink/[0.035] p-1" role="status">
      <div className="grid gap-5 rounded-[1.15rem] bg-surface p-5 sm:p-6 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
            {labels.filterTypeOfficial ?? labels.templateTypeOfficial}
          </p>
          <h2 className="mt-2 text-xl font-bold text-ink">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm font-medium leading-6 text-muted">{description}</p>
        </div>
        {mode === "locked" ? (
          <Link
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-5 text-sm font-bold text-surface outline-none ring-offset-2 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-ink/90 focus-visible:ring-2 focus-visible:ring-accent active:scale-[0.98]"
            href={`/${locale}/pricing`}
          >
            {labels.officialModeUpgradeCta}
          </Link>
        ) : null}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Exam Card                                                          */
/* ------------------------------------------------------------------ */

export function ExamCard({
  labels,
  locale,
  onStart,
  submitting,
  template,
  userId
}: {
  labels: QuizLabels;
  locale: string;
  onStart: (e: FormEvent<HTMLFormElement>) => void;
  submitting: boolean;
  template: Template;
  userId: string | null;
}) {
  const title = resolveQuizTestTitle({
    labels,
    level: template.level,
    locale,
    title: template.title,
    titleJa: template.titleJa,
    titleVi: template.titleVi,
    type: template.type
  });
  const level = template.level?.replace("BJT-", "") ?? "";
  const levelColor = BAND_COLORS[level] ?? "text-muted";
  const sections = template.sectionCount;
  const timeMin = template.timeLimitSeconds
    ? Math.max(1, Math.round(template.timeLimitSeconds / 60))
    : null;
  const isShortTest =
    template.timeLimitSeconds != null && template.timeLimitSeconds <= SHORT_TEST_MAX_SECONDS;
  const typeBadge =
    template.type === "official"
      ? (labels.templateTypeOfficial ?? "Chính thức")
      : isShortTest
        ? (labels.templateLengthShort ?? "Đề ngắn")
        : (labels.templateLengthFull ?? "Đề đầy đủ");
  const isOfficial = template.type === "official";
  const isShared = isLegacySharedPractice(template);
  const officialReferenceUrl = (() => {
    if (!isOfficial) return null;
    const rawUrl = template.blueprintMeta?.reference?.sourceUrl;
    if (!rawUrl) return null;
    try {
      const parsed = new URL(rawUrl);
      return parsed.protocol === "https:" && parsed.hostname === "www.kanken.or.jp"
        ? parsed.toString()
        : null;
    } catch {
      return null;
    }
  })();
  const cardTitle =
    isShared && labels.sharedPracticeTitle ? labels.sharedPracticeTitle :
    isOfficial && level
      ? title
          .replace(new RegExp(`\\s*[—-]?\\s*${escapeRegExp(level)}\\s*[—-]?\\s*`, "iu"), " ")
          .replace(/\s{2,}/gu, " ")
          .replace(/^[—\s-]+|[—\s-]+$/gu, "")
          .trim()
      : title;
  const targetLabel =
    !isOfficial && !isShared && level ? (labels.hubMetaLevel ?? "Mức {level}").replace("{level}", level) : null;

  return (
    <form
      className={`
        group relative flex flex-col overflow-hidden rounded-2xl border bg-surface shadow-sm
        transition hover:shadow-md
        ${isOfficial ? "border-amber/30" : "border-ink/8"}
      `}
      onSubmit={onStart}
    >
      {/* Top accent bar */}
      <div
        className={`h-1 w-full ${isOfficial ? "bg-gradient-to-r from-amber-400 to-amber-500" : "bg-gradient-to-r from-accent/60 to-accent/30"}`}
      />

      <div className="flex flex-1 flex-col p-4">
        {/* Level + type badges */}
        <div className="mb-2.5 flex items-center gap-2">
          {targetLabel && (
            <span className={`text-xs font-extrabold tracking-wide ${levelColor}`}>{level}</span>
          )}
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
              isOfficial ? "bg-amber-soft text-amber-strong" : "bg-accent/8 text-accent/70"
            }`}
          >
            {typeBadge}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-sm font-bold leading-snug text-ink group-hover:text-accent">
          {cardTitle}
        </h3>
        {targetLabel ? (
          <p className="mt-1 text-xs font-semibold text-muted">{targetLabel}</p>
        ) : null}

        {/* Meta row */}
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
          <span className="inline-flex items-center gap-1">
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {(labels.hubMetaSections ?? "{n} phần").replace("{n}", String(sections))}
          </span>
          {timeMin && (
            <span className="inline-flex items-center gap-1">
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <circle cx={12} cy={12} r={10} />
                <path d="M12 6v6l4 2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {(labels.hubMetaTimed ?? "{n} phút").replace("{n}", String(timeMin))}
            </span>
          )}
          {!timeMin && (
            <span className="inline-flex items-center gap-1 text-leaf">
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {labels.hubMetaUntimed}
            </span>
          )}
        </div>

        {isShared && labels.sharedPracticeDescription ? (
          <p className="mt-2 text-xs leading-relaxed text-muted">
            {labels.sharedPracticeDescription}
          </p>
        ) : null}
        {/* Description */}
        {!isShared && template.description?.trim() && (
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted/80">
            {template.description}
          </p>
        )}
        {officialReferenceUrl ? (
          <a
            className="mt-2 inline-flex w-fit items-center gap-1 text-xs font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            href={officialReferenceUrl}
            rel="noreferrer"
            target="_blank"
          >
            {labels.officialReferenceLink}
            <span aria-hidden>↗</span>
          </a>
        ) : null}

        {/* Action buttons */}
        <div className="mt-auto flex items-center gap-2 pt-4">
          <button
            className="inline-flex min-h-10 flex-1 items-center justify-center rounded-xl bg-ink px-4 text-sm font-bold text-surface outline-none ring-offset-2 transition hover:bg-ink/85 focus-visible:ring-2 focus-visible:ring-accent active:scale-[0.98] disabled:opacity-40 sm:flex-none sm:min-w-[8rem]"
            disabled={!userId || submitting}
            type="submit"
          >
            {submitting ? (
              <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-surface border-t-transparent" />
            ) : (
              labels.start
            )}
          </button>
          {template.type !== "official" && <Link
            className="inline-flex min-h-10 items-center justify-center rounded-xl border border-ink/10 bg-surface px-3 text-xs font-semibold text-muted outline-none ring-offset-2 transition hover:bg-paper hover:text-ink focus-visible:ring-2 focus-visible:ring-accent"
            href={`/${locale}/quiz/print/${template.id}`}
            target="_blank"
          >
            <svg
              className="mr-1 h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect height={8} rx={1} width={12} x={6} y={14} />
            </svg>
            {labels.printExam}
          </Link>}
        </div>
      </div>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/*  Question Panel                                                     */
/* ------------------------------------------------------------------ */

function PracticeVideoPanel({
  stimulus,
  labels,
  fallback
}: {
  stimulus: PracticeVideoStimulus;
  labels: PracticeVideoLabels;
  fallback: ReactNode;
}) {
  const [failed, setFailed] = useState(false);
  const shouldFocus = useRef(false);
  const descriptionId = useId();
  const restoreFocus = useCallback((video: HTMLVideoElement | null) => {
    if (!video || !shouldFocus.current) return;
    shouldFocus.current = false;
    video.focus();
  }, []);

  if (failed) {
    return (
      <>
        <div className="mb-4 rounded-xl border border-ink/10 bg-paper/40 p-3">
          <p className="text-sm leading-6 text-ink" role="alert">{labels.playbackError}</p>
          <button
            className="mt-2 min-h-12 rounded-lg px-3 text-sm font-medium text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            type="button"
            onClick={() => {
              shouldFocus.current = true;
              setFailed(false);
            }}
          >
            {labels.retryPlayback}
          </button>
        </div>
        {fallback}
      </>
    );
  }

  return (
    <figure className="mb-4 overflow-hidden rounded-xl border border-ink/10 bg-paper/30" data-practice-video>
      <video
        aria-describedby={descriptionId}
        aria-label={labels.playbackLabel}
        className="aspect-video max-h-[28rem] w-full bg-black object-contain"
        controls
        onErrorCapture={() => setFailed(true)}
        playsInline
        preload="none"
        ref={restoreFocus}
        src={stimulus.url}
        tabIndex={0}
      >
        <track
          kind="captions"
          label={labels.japaneseCaptions}
          src={stimulus.captionUrl}
          srcLang="ja"
        />
      </video>
      <figcaption className="space-y-1 px-3 py-2.5">
        <p className="text-sm leading-relaxed text-ink" id={descriptionId} lang="ja">
          {stimulus.descriptionJa}
        </p>
        <p className="text-xs leading-5 text-muted">
          {labels.creditLabel}: {stimulus.credit}
        </p>
      </figcaption>
    </figure>
  );
}

export function QuizQuestionPanel({
  flagged,
  labels,
  onAnswer,
  onToggleFlag,
  question,
  readingAssistMode,
  studyFocus = false,
  userId
}: {
  flagged: boolean;
  labels: QuizLabels;
  onAnswer: (optionKey: string, confidence?: "sure" | "guessing") => void | Promise<void>;
  onToggleFlag: () => void;
  question: QuestionPayload;
  readingAssistMode?: ReadingAssistDisplayMode | null;
  studyFocus?: boolean;
  userId: string | null;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<"sure" | "guessing" | null>(null);

  // Options are deterministically shuffled by the backend per (sessionId, questionId)
  // while keeping canonical optionKey bound to its text; UI displays positional A/B/C/D badges.
  const options = useMemo(() => question.question?.options ?? [], [question.question?.options]);
  const handleAnswer = useCallback(
    (key: string) => {
      if (selected) return;
      setSelected(key);
      setTimeout(() => {
        void onAnswer(key, confidence ?? undefined);
      }, 250);
    },
    [confidence, onAnswer, selected]
  );

  // Reset selected + confidence when question changes
  useEffect(() => {
    setSelected(null);
    setConfidence(null);
  }, [question.question?.id]);

  // Keyboard shortcuts: A/B/C/D to select, 1/2/3/4 alternative
  useEffect(() => {
    if (!question.question || selected) return;
    const handler = (e: KeyboardEvent) => {
      // Leave native video controls' keystrokes to the browser.
      const target = e.target;
      if (target instanceof HTMLElement &&
          target.closest("input, textarea, select, [data-practice-video]")) return;

      const keyMap: Record<string, number> = {
        a: 0,
        b: 1,
        c: 2,
        d: 3,
        "1": 0,
        "2": 1,
        "3": 2,
        "4": 3
      };
      const posIndex = keyMap[e.key.toLowerCase()];
      if (posIndex !== undefined && options[posIndex]) {
        e.preventDefault();
        handleAnswer(options[posIndex].optionKey);
      }
      // F key to toggle flag
      if (e.key.toLowerCase() === "f" && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        onToggleFlag();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [handleAnswer, onToggleFlag, options, question.question, selected]);

  if (!question.question) return null;

  const isListening = isAudioSection(question.question.sectionCode);
  const videoStimulus = isListening && question.session.testType === "practice"
    ? validatePracticeVideo(question.question.videoStimulus)
    : null;
  const practiceAudioRecovery = question.session.testType === "practice" ||
    (question.session.testType === "mock" && question.question.publicShortAudioRecovery === true);
  const listeningFallback = (
    <>
      {(question.session.testType === "practice" || question.session.testType === "mock") &&
        !question.question.audioUrl?.trim() &&
        !question.question.audioScript?.trim() &&
        labels.practiceAudioUnavailable && (
          <p className="mb-4 rounded-lg border border-ink/10 bg-paper/40 px-3 py-2 text-sm text-muted">
            {labels.practiceAudioUnavailable}
          </p>
        )}
      <BjtAudioPlayer
        key={JSON.stringify([question.session.id, question.question.id])}
        practiceRecovery={practiceAudioRecovery ? labels.practiceAudioRecovery : undefined}
        attribution={practiceAudioRecovery ? validatePracticeAudioAttribution(question.question.audioAttribution) : null}
        audioUrl={question.question.audioUrl}
        audioScript={question.question.audioScript}
        sectionCode={question.question.sectionCode}
        maxPlays={2}
        labels={labels.audio}
        transcriptAvailable={question.session.testType !== "official"}
      />
    </>
  );

  return (
    <article className="overflow-hidden rounded-2xl border border-ink/8 bg-surface shadow-sm">
      {/* Question header */}
      <div className="border-b border-ink/6 bg-paper/40 px-4 py-3 sm:px-5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-ink">
            {(labels.questionTitle ?? "Câu {n}").replace(
              "{n}",
              String(
                Math.min(
                  question.session.currentQuestionNo ?? 0,
                  question.session.totalQuestions - 1
                ) + 1
              )
            )}
          </h2>
          <div className="flex items-center gap-2">
            {/* Flag button */}
            <button
              className={`rounded-full p-1.5 transition ${flagged ? "bg-amber-soft text-amber-strong" : "text-muted hover:bg-paper hover:text-ink"}`}
              onClick={onToggleFlag}
              title={
                flagged
                  ? (labels.unflagQuestion ?? "Unflag")
                  : (labels.flagQuestion ?? "Đánh dấu xem lại")
              }
              type="button"
            >
              <svg
                className="h-4 w-4"
                fill={flagged ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line x1="4" x2="4" y1="22" y2="15" />
              </svg>
            </button>
            {!studyFocus && (
              <span
                className="rounded-full bg-accent/8 px-2.5 py-1 text-[10px] font-bold tracking-wider text-accent"
                data-study-ambient="skill-tag"
              >
                {formatSkillTag(question.question.skillTag, labels)}
              </span>
            )}
          </div>
        </div>
        {/* Keyboard hint */}
        {!studyFocus && (
          <p className="mt-1 text-[10px] text-muted/60" data-study-ambient="keyboard-hint">
            {labels.keyboardHint ?? "A/B/C/D to select · F to flag"}
          </p>
        )}
      </div>

      {/* Question body */}
      <div className="p-4 sm:p-5">
        {isListening && (videoStimulus ? (
          <PracticeVideoPanel
            key={JSON.stringify([question.session.id, question.question.id, videoStimulus.url, videoStimulus.captionUrl])}
            stimulus={videoStimulus}
            labels={labels.video}
            fallback={listeningFallback}
          />
        ) : listeningFallback)}

        {/* Question image */}
        {question.question.imageUrl && (
          <div className="mb-4 rounded-xl border border-ink/10 bg-paper/30 p-3">
            <div className="flex justify-center">
              <img
                src={question.question.imageUrl}
                alt={question.question.imageAlt ?? ""}
                className="max-h-64 max-w-full rounded-lg object-contain"
                loading="eager"
              />
            </div>
            {question.question.imageAlt && (
              <p className="mt-2 text-xs leading-5 text-muted">
                <span className="font-bold text-ink">{labels.image.descriptionLabel}: </span>
                {question.question.imageAlt}
              </p>
            )}
          </div>
        )}

        {!question.question.imageUrl && question.question.imagePrompt && (
          <aside className="mb-4 rounded-xl border border-dashed border-accent/25 bg-accent/[0.03] p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-accent">
              {labels.image.pendingLabel}
            </p>
            <p className="mt-2 text-sm leading-6 text-ink">
              <span className="font-bold">{labels.image.promptLabel}: </span>
              {question.question.imagePrompt}
            </p>
          </aside>
        )}

        {/* Prompt with reading assist */}
        <div className="mb-5">
          {question.session.testType !== "official" &&
          userId &&
          readingAssistMode &&
          readingAssistMode !== "off" ? (
            <AnnotatedJapaneseText
              key={question.question.id}
              analyzePath="/api/reading-assist/analyze"
              analyticsPath="/api/reading-assist/analytics"
              displayMode={readingAssistMode}
              labels={labels.readingAssist.annotated}
              quizSessionId={question.session.id}
              text={question.question.prompt}
              userId={userId}
            />
          ) : (
            <p className="text-sm leading-relaxed text-ink whitespace-pre-wrap">
              {question.question.prompt}
            </p>
          )}
        </div>

        {/* Options */}
        <div className="flex flex-col gap-2.5">
          {options.map((option, index) => {
            const isSelected = selected === option.optionKey;
            const displayLabel = index < 26 ? String.fromCharCode(65 + index) : String(index + 1);
            return (
              <button
                className={`
                  group/opt relative min-h-12 rounded-xl border px-4 py-3 text-left text-sm
                  font-medium outline-none ring-offset-2 transition-all
                  focus-visible:ring-2 focus-visible:ring-accent
                  ${
                    isSelected
                      ? "border-accent bg-accent/5 text-accent shadow-sm"
                      : "border-ink/10 bg-surface text-ink hover:border-accent/30 hover:bg-accent/[0.03] active:scale-[0.99]"
                  }
                `}
                disabled={Boolean(selected)}
                key={option.optionKey}
                onClick={() => handleAnswer(option.optionKey)}
                type="button"
              >
                <span className="flex items-start gap-3">
                  <span
                    className={`
                      mt-0.5 inline-flex h-6 w-6 flex-shrink-0 items-center justify-center
                      rounded-full text-xs font-bold transition
                      ${
                        isSelected
                          ? "bg-action text-white"
                          : "border border-ink/15 bg-paper text-muted group-hover/opt:border-accent/30 group-hover/opt:text-accent"
                      }
                    `}
                  >
                    {displayLabel}
                  </span>
                  <span className="flex-1 leading-relaxed">{option.text}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Confidence indicator */}
        {!selected && !studyFocus && (
          <div className="mt-3 flex items-center gap-2" data-study-ambient="confidence">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted">
              {labels.confidenceSure ? "" : ""}
            </span>
            <button
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                confidence === "sure"
                  ? "bg-leaf-soft text-leaf-strong ring-1 ring-leaf/30"
                  : "bg-ink/4 text-muted hover:bg-ink/8"
              }`}
              onClick={() => setConfidence((c) => (c === "sure" ? null : "sure"))}
              type="button"
            >
              <svg
                className="h-3 w-3"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {labels.confidenceSure ?? "Chắc chắn"}
            </button>
            <button
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                confidence === "guessing"
                  ? "bg-amber-soft text-amber-strong ring-1 ring-amber/30"
                  : "bg-ink/4 text-muted hover:bg-ink/8"
              }`}
              onClick={() => setConfidence((c) => (c === "guessing" ? null : "guessing"))}
              type="button"
            >
              <svg
                className="h-3 w-3"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <circle cx={12} cy={12} r={10} />
                <path
                  d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line x1="12" x2="12.01" y1="17" y2="17" />
              </svg>
              {labels.confidenceGuessing ?? "Đoán"}
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/*  Results Summary                                                    */
/* ------------------------------------------------------------------ */

function ResultsSummary({
  confidenceMap,
  flaggedCount,
  historyCount,
  labels,
  onRetry,
  onViewBreakdown,
  results,
  showBreakdownBtn,
  userId
}: {
  confidenceMap: Record<string, "sure" | "guessing">;
  flaggedCount: number;
  historyCount: number;
  labels: QuizLabels;
  onRetry: () => void;
  onViewBreakdown: () => void;
  results: SessionPayload;
  showBreakdownBtn: boolean;
  userId: string;
}) {
  const accuracy =
    results.totalQuestions > 0
      ? Math.round((results.correctCount / results.totalQuestions) * 100)
      : 0;
  const band = results.estimatedBjtBand;
  const hasEstimatedScore = results.estimatedScore != null;
  const hasEstimates = hasEstimatedScore || Boolean(band);
  const score = results.estimatedScore ?? 0;
  const bandColor = BAND_COLORS[band ?? ""] ?? "text-ink";

  // Animated values
  const animAccuracy = useAnimatedNumber(accuracy);
  const animScore = useAnimatedNumber(score, 1500);

  // Band reveal delay
  const [bandVisible, setBandVisible] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setBandVisible(true), 1600);
    return () => clearTimeout(t);
  }, []);

  const guessedCount = Object.values(confidenceMap).filter((c) => c === "guessing").length;

  const ringColor =
    accuracy >= 80 ? "stroke-emerald-500" : accuracy >= 50 ? "stroke-amber-500" : "stroke-sakura";
  const circumference = 2 * Math.PI * 54;
  const animStrokeDashoffset = circumference - (animAccuracy / 100) * circumference;

  return (
    <div className="space-y-6">
      {/* Hero result card */}
      <div className="overflow-hidden rounded-2xl border border-ink/8 bg-surface shadow-sm">
        <div className="h-1.5 w-full bg-gradient-to-r from-accent via-emerald-400 to-amber-400" />
        <div className="px-5 py-6 sm:px-8 sm:py-8">
          <h1 className="text-center text-lg font-extrabold text-ink sm:text-xl">
            {labels.completedTitle}
          </h1>

          {/* Score ring + stats */}
          <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-10">
            {/* Circular progress */}
            <div className="relative flex-shrink-0">
              <svg className="h-32 w-32 -rotate-90 sm:h-36 sm:w-36" viewBox="0 0 120 120">
                <circle
                  className="stroke-ink/5"
                  cx={60}
                  cy={60}
                  fill="none"
                  r={54}
                  strokeWidth={8}
                />
                <circle
                  className={`${ringColor} transition-all duration-1000 ease-out`}
                  cx={60}
                  cy={60}
                  fill="none"
                  r={54}
                  strokeDasharray={circumference}
                  strokeDashoffset={animStrokeDashoffset}
                  strokeLinecap="round"
                  strokeWidth={8}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-extrabold tabular-nums text-ink sm:text-3xl">
                  {animAccuracy}%
                </span>
                <span className="text-[10px] font-medium uppercase tracking-wider text-muted">
                  {labels.correctSummary
                    .replace("{correct}", String(results.correctCount))
                    .replace("{total}", String(results.totalQuestions))}
                </span>
              </div>
            </div>

            {hasEstimates && (
              <div className="flex gap-6 text-center sm:flex-col sm:gap-4 sm:text-left">
                {hasEstimatedScore && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      {(labels.scoreLabel ?? "Điểm").replace(":", "").replace(" (thang 800)", "")}
                    </p>
                    <p className="mt-1 text-3xl font-extrabold tabular-nums text-ink">
                      {formatEstimatedScore(results.estimatedScore, animScore)}
                    </p>
                    <p className="text-[10px] text-muted">{labels.totalScore ?? "/ 800"}</p>
                  </div>
                )}
                {band && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      {labels.bandLabel}
                    </p>
                    <p
                      className={`mt-1 text-3xl font-extrabold transition-all duration-500 ${bandVisible ? bandColor : "text-transparent"}`}
                    >
                      {bandVisible ? band : "—"}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Coach message */}
          <div className="mx-auto mt-6 max-w-lg rounded-xl bg-paper/70 px-4 py-3 text-center">
            <p className="text-sm leading-relaxed text-ink/80">
              {coachForBand(results.estimatedBjtBand, labels)}
            </p>
          </div>

          {/* Flagged / guessed stats */}
          {(flaggedCount > 0 || guessedCount > 0) && (
            <div className="mx-auto mt-3 flex max-w-lg items-center justify-center gap-4">
              {flaggedCount > 0 && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-strong">
                  <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                    <line x1="4" x2="4" y1="22" y2="15" />
                  </svg>
                  {(labels.flaggedCount ?? "{n} flagged").replace("{n}", String(flaggedCount))}
                </span>
              )}
              {guessedCount > 0 && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-strong">
                  <svg
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <circle cx={12} cy={12} r={10} />
                    <path
                      d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <line x1="12" x2="12.01" y1="17" y2="17" />
                  </svg>
                  {guessedCount} đoán
                </span>
              )}
            </div>
          )}

          {hasEstimates && (
            <p className="mt-3 text-center text-[11px] text-muted">{labels.estimatedScoreCaveat}</p>
          )}
          {results.testType === "practice" && labels.practiceAudioRecovery && (
            <p className="mt-3 text-center text-xs leading-5 text-muted">{labels.practiceAudioRecovery.resultNotice}</p>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex items-center justify-center gap-3 border-t border-ink/6 bg-paper/30 px-5 py-4">
          {showBreakdownBtn && (
            <button
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-ink px-5 text-sm font-bold text-surface outline-none ring-offset-2 transition hover:bg-ink/85 focus-visible:ring-2 focus-visible:ring-accent active:scale-[0.98]"
              onClick={onViewBreakdown}
              type="button"
            >
              {labels.viewBreakdown ?? "Xem chi tiết"}
            </button>
          )}
          <button
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-ink/12 bg-surface px-5 text-sm font-bold text-ink outline-none ring-offset-2 transition hover:bg-paper focus-visible:ring-2 focus-visible:ring-accent active:scale-[0.98]"
            onClick={onRetry}
            type="button"
          >
            {labels.retryQuiz ?? "Làm bài khác"}
          </button>
          <button
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-ink/12 bg-surface px-5 text-sm font-bold text-ink outline-none ring-offset-2 transition hover:bg-paper focus-visible:ring-2 focus-visible:ring-accent active:scale-[0.98]"
            onClick={() => setShareOpen(true)}
            type="button"
          >
            <svg
              className="mr-1.5 h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {labels.shareResult ?? "Chia sẻ kết quả"}
          </button>
          <ShareDrawer
            hasOptedIn={false}
            kind="bjt_result"
            labels={SHARE_LABELS}
            onClose={() => setShareOpen(false)}
            open={shareOpen}
            payload={{ band: results.estimatedBjtBand ?? "" }}
            userId={userId}
          />
        </div>
      </div>

      {/* Achievement badges */}
      <AchievementBadges
        accuracy={accuracy}
        historyCount={historyCount}
        labels={labels}
        score={score}
      />

      {/* Encouragement note */}
      <p className="text-center text-xs text-muted">{labels.anotherRound}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Achievement Badges                                                 */
/* ------------------------------------------------------------------ */

function AchievementBadges({
  accuracy,
  historyCount,
  labels,
  score
}: {
  accuracy: number;
  historyCount: number;
  labels: QuizLabels;
  score: number;
}) {
  const badges: Array<{ emoji: string; label: string; earned: boolean }> = [
    {
      emoji: "🎯",
      label: labels.achievementPerfect ?? "100% chính xác!",
      earned: accuracy === 100
    },
    {
      emoji: "🏅",
      label: labels.achievementFirst ?? "Bài đầu tiên hoàn thành!",
      earned: historyCount <= 1
    },
    {
      emoji: "🔥",
      label: labels.achievementStreak ?? "Đã làm 10+ bài!",
      earned: historyCount >= 10
    },
    { emoji: "⭐", label: labels.achievementScore600 ?? "Đạt 600+ điểm", earned: score >= 600 },
    { emoji: "💎", label: labels.achievementScore700 ?? "Đạt 700+ điểm", earned: score >= 700 }
  ];

  const earned = badges.filter((b) => b.earned);
  if (earned.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {earned.map((b) => (
        <span
          key={b.label}
          className="inline-flex items-center gap-1.5 rounded-full bg-amber-soft px-3 py-1.5 text-xs font-bold text-amber-strong ring-1 ring-amber/30 animate-in fade-in duration-500"
        >
          <span className="text-sm">{b.emoji}</span>
          {b.label}
        </span>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Recommended Next                                                   */
/* ------------------------------------------------------------------ */

function RecommendedNext({
  breakdown,
  labels,
  onRetry
}: {
  breakdown: BreakdownResponse;
  labels: QuizLabels;
  onRetry: () => void;
}) {
  // Find weakest sections
  const weakAreas = useMemo(() => {
    const map: Record<string, { total: number; correct: number }> = {};
    for (const q of breakdown.breakdown) {
      const code = q.sectionCode ?? q.skillTag ?? "general";
      if (!map[code]) map[code] = { total: 0, correct: 0 };
      map[code].total++;
      if (q.isCorrect) map[code].correct++;
    }
    return Object.entries(map)
      .map(([area, s]) => ({
        area,
        pct: s.total > 0 ? Math.round((s.correct / s.total) * 100) : 100
      }))
      .filter((a) => a.pct < 80)
      .sort((a, b) => a.pct - b.pct)
      .slice(0, 3);
  }, [breakdown]);

  if (weakAreas.length === 0) return null;

  return (
    <div className="overflow-hidden rounded-2xl border border-accent/15 bg-accent/[0.02] shadow-sm">
      <div className="border-b border-accent/10 bg-accent/5 px-4 py-3">
        <h3 className="text-sm font-bold text-accent">
          {labels.recommendedNextTitle ?? "Luyện thêm theo điểm yếu"}
        </h3>
        <p className="mt-0.5 text-[11px] text-muted">
          {labels.recommendedNextDesc ?? "Areas to improve based on your recent exam results"}
        </p>
      </div>
      <div className="flex flex-wrap gap-2 px-4 py-3">
        {weakAreas.map((a) => (
          <span
            key={a.area}
            className="inline-flex items-center gap-1.5 rounded-full bg-sakura/8 px-3 py-1.5 text-xs font-semibold text-sakura"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-sakura" />
            {SECTION_NAMES[a.area] ?? a.area} — {a.pct}%
          </span>
        ))}
      </div>
      <div className="border-t border-accent/10 px-4 py-3">
        <button
          className="inline-flex min-h-9 items-center justify-center rounded-xl bg-action px-4 text-sm font-bold text-white outline-none ring-offset-2 transition hover:bg-action-hover focus-visible:ring-2 focus-visible:ring-accent active:scale-[0.98]"
          onClick={onRetry}
          type="button"
        >
          {labels.retryQuiz ?? "Làm bài khác"}
        </button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Session History Timeline                                           */
/* ------------------------------------------------------------------ */

function SessionHistoryTimeline({
  history,
  labels,
  locale
}: {
  history: SessionHistoryItem[];
  labels: QuizLabels;
  locale: string;
}) {
  // An unfinished session has no result yet, so it would only show blanks.
  const completed = history.filter((s) => s.completedAt);
  if (completed.length === 0) return null;

  return (
    <section className="overflow-hidden rounded-2xl border border-ink/8 bg-surface shadow-sm">
      <div className="border-b border-ink/6 bg-paper/40 px-4 py-3">
        <h3 className="text-sm font-bold text-ink">{labels.historyTitle ?? "Lịch sử luyện tập"}</h3>
      </div>
      <div className="divide-y divide-ink/5">
        {completed.slice(0, 5).map((s) => {
          const accuracy = s.totalQuestions > 0 ? Math.round((s.correctCount / s.totalQuestions) * 100) : 0;
          const bandColor = BAND_COLORS[s.estimatedBjtBand ?? ""] ?? "text-ink";
          const date = s.completedAt ? new Date(s.completedAt) : null;
          const historyTitle = resolveQuizTestTitle({
            labels,
            level: s.testLevel,
            locale,
            titleJa: s.testTitleJa,
            titleVi: s.testTitleVi,
            type: s.testType
          });
          return (
            <div key={s.id} className="flex items-center gap-3 px-4 py-2.5">
              {/* Score dot */}
              <div className={`h-2.5 w-2.5 flex-shrink-0 rounded-full ${
                accuracy >= 80 ? "bg-emerald-500" : accuracy >= 50 ? "bg-amber-400" : "bg-sakura"
              }`} />
              {/* Info */}
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-ink">{historyTitle}</p>
                <p className="text-[10px] text-muted">
                  {date ? date.toLocaleDateString(toIntlLocale(locale)) : null}
                  {" · "}
                  {s.correctCount}/{s.totalQuestions} ({accuracy}%)
                </p>
              </div>
              {/* Score + band */}
              <div className="flex items-center gap-2 flex-shrink-0">
                {s.estimatedScore != null ? (
                  <span className="text-xs font-bold tabular-nums text-ink">{s.estimatedScore}</span>
                ) : null}
                {s.estimatedBjtBand && (
                  <span className={`text-xs font-bold ${bandColor}`}>{s.estimatedBjtBand}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {history.length === 0 && (
        <p className="px-4 py-6 text-center text-xs text-muted">
          {labels.historyEmpty ?? "No exam history yet."}
        </p>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Skill & Section Breakdown                                          */
/* ------------------------------------------------------------------ */

const SECTION_NAMES: Record<string, string> = {
  // Full section codes from BJT structure
  LC_SCENE: "Nắm bắt tình huống (聴解)",
  LC_STATEMENT: "Nghe hiểu phát ngôn (聴解)",
  LC_INTEGRATED: "Nghe hiểu tổng hợp (聴解)",
  LR_SITUATION: "Nắm bắt tình huống (聴読解)",
  LR_DOCUMENT: "Đọc tài liệu kết hợp nghe",
  LR_INTEGRATED: "Nghe-đọc tổng hợp (聴読解)",
  RC_VOCAB_GRAMMAR: "Từ vựng - Ngữ pháp (読解)",
  RC_EXPRESSION: "Biểu đạt - Đọc hiểu (読解)",
  RC_INTEGRATED: "Đọc hiểu tổng hợp (読解)",
  // Fallback short codes
  LC: "Nghe hiểu (聴解)",
  LR: "Nghe-đọc hiểu (聴読解)",
  RC: "Đọc hiểu (読解)"
};

function formatSkillTag(tag: string, labels: QuizLabels): string {
  if (labels.skillTagLabels?.[tag]) return labels.skillTagLabels[tag];
  // Fallback: convert snake_case to readable
  return tag.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function SkillSectionBreakdown({
  breakdown,
  labels
}: {
  breakdown: BreakdownResponse;
  labels: QuizLabels;
}) {
  // Group by sectionCode
  const sectionStats = useMemo(() => {
    const map: Record<string, { total: number; correct: number }> = {};
    for (const q of breakdown.breakdown) {
      const code = q.sectionCode ?? "other";
      if (!map[code]) map[code] = { total: 0, correct: 0 };
      map[code].total++;
      if (q.isCorrect) map[code].correct++;
    }
    return Object.entries(map)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([code, stats]) => ({
        code,
        name: labels.sectionNameLabels?.[code] ?? SECTION_NAMES[code] ?? code,
        ...stats,
        pct: stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0
      }));
  }, [breakdown, labels.sectionNameLabels]);

  // Group by skillTag
  const skillStats = useMemo(() => {
    const map: Record<string, { total: number; correct: number }> = {};
    for (const q of breakdown.breakdown) {
      const tag = q.skillTag ?? "general";
      if (!map[tag]) map[tag] = { total: 0, correct: 0 };
      map[tag].total++;
      if (q.isCorrect) map[tag].correct++;
    }
    return Object.entries(map)
      .sort(([, a], [, b]) => b.total - a.total)
      .map(([tag, stats]) => ({
        tag,
        ...stats,
        pct: stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0
      }));
  }, [breakdown]);

  if (sectionStats.length === 0 && skillStats.length === 0) return null;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {/* Section scores */}
      {sectionStats.length > 0 && (
        <div className="overflow-hidden rounded-2xl border border-ink/8 bg-surface shadow-sm">
          <div className="border-b border-ink/6 bg-paper/40 px-4 py-3">
            <h3 className="text-sm font-bold text-ink">
              {labels.sectionScoreLabel ?? "Điểm theo phần"}
            </h3>
          </div>
          <div className="space-y-3 p-4">
            {sectionStats.map((s) => (
              <div key={s.code}>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-semibold text-ink">{s.name}</span>
                  <span className="text-xs font-bold tabular-nums text-muted">
                    {s.correct}/{s.total} ({s.pct}%)
                  </span>
                </div>
                <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-ink/5">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ease-out ${
                      s.pct >= 80 ? "bg-emerald-500" : s.pct >= 50 ? "bg-amber-400" : "bg-sakura"
                    }`}
                    style={{ width: `${s.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skill tag radar (bar chart visualization) */}
      {skillStats.length > 0 && (
        <div className="overflow-hidden rounded-2xl border border-ink/8 bg-surface shadow-sm">
          <div className="border-b border-ink/6 bg-paper/40 px-4 py-3">
            <h3 className="text-sm font-bold text-ink">
              {labels.skillBreakdownTitle ?? "Phân tích theo kỹ năng"}
            </h3>
          </div>
          <div className="space-y-2.5 p-4">
            {skillStats.map((s) => (
              <div key={s.tag} className="flex items-center gap-2">
                <span
                  className="w-28 truncate text-[11px] font-medium text-muted"
                  title={formatSkillTag(s.tag, labels)}
                >
                  {formatSkillTag(s.tag, labels)}
                </span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-ink/5">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ease-out ${
                      s.pct >= 80 ? "bg-accent" : s.pct >= 50 ? "bg-amber-400" : "bg-sakura"
                    }`}
                    style={{ width: `${s.pct}%` }}
                  />
                </div>
                <span className="w-10 text-right text-[11px] font-bold tabular-nums text-ink">
                  {s.pct}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Exam Timer                                                         */
/* ------------------------------------------------------------------ */

function ExamTimer({ seconds, warningLabel }: { seconds: number; warningLabel?: string }) {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const isWarning = seconds <= 60;
  const isCritical = seconds <= 30;

  return (
    <div
      aria-label={warningLabel ?? "Thời gian còn lại"}
      aria-live="polite"
      className={`
        inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold tabular-nums
        ${
          isCritical
            ? "animate-pulse bg-sakura/15 text-sakura"
            : isWarning
              ? "bg-amber-soft text-amber-strong"
              : "bg-ink/5 text-ink"
        }
      `}
      role="timer"
    >
      <svg
        className="h-3.5 w-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <circle cx={12} cy={12} r={10} />
        <path d="M12 6v6l4 2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {String(minutes).padStart(2, "0")}:{String(secs).padStart(2, "0")}
    </div>
  );
}
