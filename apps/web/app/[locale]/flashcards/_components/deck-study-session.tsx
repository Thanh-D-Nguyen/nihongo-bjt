"use client";

import type { BattleBotAnimationState, FlashcardThemeConfig } from "@nihongo-bjt/shared";
import { cn } from "@nihongo-bjt/ui";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { BattleBotAvatar } from "../../../_components/battle-bot-avatar";
import { cancelJapaneseSpeech, speakJapanese } from "../../../../lib/japanese-speech";
import { learnerMediaUrl } from "../../../../lib/learner-api";
import { flashcardThemeCss } from "./flashcard-theme-css";

type StudyMode = "flip" | "shuffle" | "quiz";
type Rating = "again" | "hard" | "good" | "easy";

/** Detect if text contains Japanese characters (Hiragana, Katakana, CJK) */
function hasJapanese(text: string): boolean {
  return /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF\u3400-\u4DBF]/.test(text);
}

export type DeckStudySessionLabels = {
  deckStudyEyebrow: string;
  deckStudyFaceBack: string;
  deckStudyFaceFront: string;
  deckStudyFlipPrompt: string;
  deckStudyKeyboardHint: string;
  deckStudyModeFlip: string;
  deckStudyModeShuffle: string;
  deckStudyModeQuiz: string;
  deckStudyQuizPrompt: string;
  deckStudyQuizCorrect: string;
  deckStudyQuizWrong: string;
  deckStudyQuizAnswer: string;
  deckStudyComplete: string;
  deckStudyCompleteDesc: string;
  deckStudyCompleteAccuracy: string;
  deckStudyRestart: string;
  deckStudyStartReview: string;
  deckStudyModeNote: string;
  deckStudyNext: string;
  deckStudyPrev: string;
  deckStudyProgressTpl: string;
  deckStudyAutoRead: string;
  deckStudyHideReading: string;
  deckStudyShowReading: string;
  deckStudyTapToRevealReading: string;
  deckStudyHideImages: string;
  deckStudyReadCard: string;
  deckStudyShowImages: string;
  deckStudyTapToFlip: string;
  deckStudyToolsAria: string;
  exampleCopied: string;
  exampleCopy: string;
  exampleEmpty: string;
  exampleFilterPlaceholder: string;
  exampleHeading: string;
  exampleManage: string;
  exampleRead: string;
  exampleSourceGrammar: string;
  exampleSourceKanji: string;
  exampleSourceLexeme: string;
  exampleToggleHide: string;
  exampleToggleShow: string;
  /* ── rating / mentor / streak labels ── */
  deckStudyRateAgain: string;
  deckStudyRateHard: string;
  deckStudyRateGood: string;
  deckStudyRateEasy: string;
  deckStudyRateHint: string;
  mentorName: string;
  mentorGoodEmoji: string;
  mentorGoodText: string;
  mentorHardEmoji: string;
  mentorHardText: string;
  mentorAgainEmoji: string;
  mentorAgainText: string;
  mentorMilestone5: string;
  mentorMilestone10: string;
  mentorMilestone25: string;
  streakLabel: string;
};

export type DeckStudyCard = {
  backText: string;
  examples?: DeckStudyExample[];
  frontText: string;
  id: string;
  primaryAudio?: DeckStudyMedia | null;
  primaryImage?: DeckStudyMedia | null;
  reading: string | null;
};

export type DeckStudyMedia = {
  assetId: string;
  mimeType: string;
  readUrl: string | null;
  provider?: string;
  sourceUrl?: string;
  author?: string;
  authorUrl?: string;
  license?: string;
  licenseUrl?: string;
};

export type DeckStudyExample = {
  id: string;
  japaneseText: string;
  reading: string | null;
  sourceKind: "grammar" | "kanji" | "lexeme";
  translationVi: string | null;
};

/**
 * In-deck browse study with multiple modes: flip, shuffle, quiz.
 * Completion screen when all cards viewed.
 */

function shuffleArr<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateQuizOptions(current: DeckStudyCard, all: DeckStudyCard[]): string[] {
  const correct = current.backText;
  const others = all
    .filter((c) => c.id !== current.id && c.backText !== correct)
    .map((c) => c.backText);
  const picks = shuffleArr(others).slice(0, 3);
  while (picks.length < 3) picks.push("—");
  return shuffleArr([correct, ...picks]);
}

export function DeckStudySession({
  cards,
  deckId,
  focusIndex,
  labels,
  onIndexChange,
  styleConfig
}: {
  cards: DeckStudyCard[];
  deckId?: string;
  focusIndex?: number | null;
  labels: DeckStudySessionLabels;
  onIndexChange?: (index: number) => void;
  styleConfig?: FlashcardThemeConfig | null;
}) {
  const [mode, setMode] = useState<StudyMode>("flip");
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [exampleFilter, setExampleFilter] = useState("");
  const [examplesOpen, setExamplesOpen] = useState(true);
  const [autoRead, setAutoRead] = useState(false);
  const [readingVisible, setReadingVisible] = useState(true);
  const [imagesVisible, setImagesVisible] = useState(true);
  const [copiedExampleId, setCopiedExampleId] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  // Quiz state
  const [quizSelected, setQuizSelected] = useState<string | null>(null);
  const [quizCorrectCount, setQuizCorrectCount] = useState(0);
  const [quizTotalCount, setQuizTotalCount] = useState(0);

  // Shuffled order (recomputed when mode changes)
  const [shuffledCards, setShuffledCards] = useState<DeckStudyCard[]>([]);

  // ── Progress persistence (sessionStorage) ──
  const progressKey = deckId ? `nihongo_study_progress_${deckId}` : null;
  const restoredRef = useRef(false);

  // Restore progress on mount
  useEffect(() => {
    if (!progressKey || restoredRef.current) return;
    restoredRef.current = true;
    try {
      const raw = sessionStorage.getItem(progressKey);
      if (!raw) return;
      const saved = JSON.parse(raw) as {
        mode?: StudyMode;
        index?: number;
        quizCorrectCount?: number;
        quizTotalCount?: number;
      };
      if (saved.mode) setMode(saved.mode);
      if (typeof saved.index === "number" && saved.index < cards.length) setIndex(saved.index);
      if (typeof saved.quizCorrectCount === "number") setQuizCorrectCount(saved.quizCorrectCount);
      if (typeof saved.quizTotalCount === "number") setQuizTotalCount(saved.quizTotalCount);
    } catch {
      /* ignore corrupt */
    }
  }, [progressKey, cards.length]);

  // Save progress on state changes
  useEffect(() => {
    if (!progressKey || completed) {
      if (progressKey && completed) {
        try {
          sessionStorage.removeItem(progressKey);
        } catch {
          /* ok */
        }
      }
      return;
    }
    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem(
          progressKey,
          JSON.stringify({ mode, index, quizCorrectCount, quizTotalCount })
        );
      } catch {
        /* quota */
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [progressKey, mode, index, quizCorrectCount, quizTotalCount, completed]);

  // ── Card animation state ──
  const [cardAnim, setCardAnim] = useState<"enter" | "exit" | "idle">("idle");
  const prevCardId = useRef<string | null>(null);

  // ── Streak ──
  const { bump: bumpStreak, milestone, streak } = useStreak();

  // ── Mentor bubble ──
  const [mentorState, setMentorState] = useState<{ exiting: boolean; rating: Rating } | null>(null);
  const mentorTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Ref for scroll into view ──
  const sectionRef = useRef<HTMLElement>(null);

  const activeCards = mode === "shuffle" || mode === "quiz" ? shuffledCards : cards;
  const deckHasImages = useMemo(
    () => cards.some((card) => Boolean(card.primaryImage?.readUrl)),
    [cards]
  );

  // ── Card style from user preference ──
  const cardThemeStyle = useMemo(() => flashcardThemeCss(styleConfig), [styleConfig]);

  const total = activeCards.length;
  const safeIndex = total === 0 ? 0 : Math.min(Math.max(0, index), total - 1);
  const current = total === 0 ? undefined : activeCards[safeIndex];
  const primaryImageUrl = current?.primaryImage?.readUrl
    ? learnerMediaUrl(current.primaryImage.readUrl)
    : null;
  const primaryAudioUrl = current?.primaryAudio?.readUrl ?? null;
  const currentCanSpeak = Boolean(current?.frontText);
  const showCardImage = Boolean(primaryImageUrl && imagesVisible);

  // Quiz options for current card
  const quizOptions = useMemo(() => {
    if (mode !== "quiz" || !current) return [];
    return generateQuizOptions(current, cards);
  }, [mode, current, cards]);

  // Switching mode keeps the card being looked at, in the same place, so the counter and the
  // card never disagree (report #71).
  const currentIdRef = useRef<string | null>(null);
  currentIdRef.current = current?.id ?? null;
  const safeIndexRef = useRef(0);
  safeIndexRef.current = safeIndex;
  const switchMode = useCallback(
    (m: StudyMode) => {
      const keepId = currentIdRef.current;
      setMode(m);
      setFlipped(false);
      setCompleted(false);
      setQuizSelected(null);
      setQuizCorrectCount(0);
      setQuizTotalCount(0);
      setCardAnim("enter");
      if (m === "shuffle" || m === "quiz") {
        const position = safeIndexRef.current;
        const shuffled = shuffleArr(cards.filter((card) => card.id !== keepId));
        const kept = cards.find((card) => card.id === keepId);
        if (kept) shuffled.splice(Math.min(position, shuffled.length), 0, kept);
        setShuffledCards(shuffled);
        setIndex(kept ? Math.min(position, shuffled.length - 1) : 0);
      } else {
        const position = keepId ? cards.findIndex((card) => card.id === keepId) : -1;
        setIndex(position >= 0 ? position : 0);
      }
    },
    [cards]
  );

  // ── Handle focusIndex from parent (card list click) ──
  useEffect(() => {
    if (focusIndex != null && focusIndex >= 0 && focusIndex < cards.length && mode !== "quiz") {
      // Only in flip mode, go directly to index
      if (mode === "shuffle") {
        switchMode("flip");
      }
      setIndex(focusIndex);
      setFlipped(false);
      setCardAnim("enter");
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [cards.length, focusIndex, mode, switchMode]);

  useEffect(() => {
    if (index !== safeIndex) {
      setIndex(safeIndex);
    }
  }, [index, safeIndex]);

  // Card enter animation on card change
  useEffect(() => {
    const cid = current?.id ?? null;
    if (cid && prevCardId.current && cid !== prevCardId.current) {
      setCardAnim("enter");
    }
    prevCardId.current = cid;
  }, [current?.id]);

  // Clear enter anim after it plays
  useEffect(() => {
    if (cardAnim === "enter") {
      const t = setTimeout(() => setCardAnim("idle"), 400);
      return () => clearTimeout(t);
    }
  }, [cardAnim]);

  // Clean up mentor timer
  useEffect(() => {
    return () => {
      if (mentorTimer.current) clearTimeout(mentorTimer.current);
    };
  }, []);

  useEffect(() => {
    setFlipped(false);
    setExampleFilter("");
    setCopiedExampleId(null);
    setQuizSelected(null);
    setMentorState(null);
  }, [safeIndex]);

  // Notify parent of index changes outside setState updater (avoids render-during-render)
  useEffect(() => {
    onIndexChange?.(safeIndex);
  }, [safeIndex, onIndexChange]);

  const goPrev = useCallback(() => {
    setIndex((i) => (i <= 0 ? 0 : i - 1));
    setFlipped(false);
    setCardAnim("enter");
  }, []);

  const goNext = useCallback(() => {
    if (index >= total - 1) {
      setCompleted(true);
      return;
    }
    setCardAnim("exit");
    setTimeout(() => {
      setIndex((i) => i + 1);
      setFlipped(false);
      setCardAnim("enter");
    }, 300);
  }, [index, total]);

  const toggleFlip = useCallback(() => {
    if (total === 0) return;
    setFlipped((f) => !f);
  }, [total]);

  const readCurrentCard = useCallback(() => {
    if (!current?.frontText) return;
    readJapanese(current.frontText);
  }, [current?.frontText]);

  // ── Self-rating handler (flip/shuffle mode) ──
  const handleRate = useCallback(
    (rating: Rating) => {
      bumpStreak(rating);

      // Show mentor bubble briefly
      setMentorState({ exiting: false, rating });
      if (mentorTimer.current) clearTimeout(mentorTimer.current);
      mentorTimer.current = setTimeout(() => {
        setMentorState((prev) => (prev ? { ...prev, exiting: true } : null));
        setTimeout(() => setMentorState(null), 280);
      }, 1600);

      // Exit animation then advance (or stay for "again")
      if (rating === "again") {
        // Stay on same card, just unflip
        setFlipped(false);
        return;
      }
      // "hard" or "good" → advance
      goNext();
    },
    [bumpStreak, goNext]
  );

  const quizAdvanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (quizAdvanceTimer.current) clearTimeout(quizAdvanceTimer.current);
    },
    []
  );
  const cancelQuizAdvance = useCallback(() => {
    if (quizAdvanceTimer.current) {
      clearTimeout(quizAdvanceTimer.current);
      quizAdvanceTimer.current = null;
    }
  }, []);

  // Quiz answer handler
  const handleQuizAnswer = useCallback(
    (opt: string) => {
      if (quizSelected || !current) return;
      setQuizSelected(opt);
      const isCorrect = opt === current.backText;
      setQuizTotalCount((c) => c + 1);
      if (isCorrect) setQuizCorrectCount((c) => c + 1);
      // Auto-advance after delay (cancelled if the learner moves on with the buttons)
      if (quizAdvanceTimer.current) clearTimeout(quizAdvanceTimer.current);
      quizAdvanceTimer.current = setTimeout(() => {
        quizAdvanceTimer.current = null;
        goNext();
      }, 1200);
    },
    [quizSelected, current, goNext]
  );

  useEffect(() => {
    if (total === 0 || completed) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target;
      if (
        t instanceof Element &&
        t.closest("button, input, textarea, select, a, [contenteditable='true']")
      ) {
        return;
      }
      if (mode === "quiz") return; // Quiz uses click only
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
        return;
      }
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        toggleFlip();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, toggleFlip, total, mode, completed]);

  useEffect(() => {
    if (!autoRead || !current?.frontText || completed) return;
    const timer = window.setTimeout(() => readJapanese(current.frontText), 180);
    return () => window.clearTimeout(timer);
  }, [autoRead, completed, current?.frontText, current?.id]);

  useEffect(() => {
    return () => {
      cancelJapaneseSpeech();
    };
  }, []);

  if (cards.length === 0) {
    return null;
  }

  // Completion screen
  if (completed) {
    const quizAccuracy =
      quizTotalCount > 0 ? Math.round((quizCorrectCount / quizTotalCount) * 100) : 0;
    return (
      <section className="mb-8 rounded-3xl border border-ink/10 bg-gradient-to-b from-surface via-surface to-paper/70 p-5 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.12)] ring-1 ring-ink/[0.04] sm:p-7">
        <div className="flex flex-col items-center gap-6 py-10 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 shadow-md">
            <span className="text-4xl" aria-hidden>
              🎉
            </span>
          </div>
          <div>
            <h3 className="text-2xl font-black text-ink">{labels.deckStudyComplete}</h3>
            <p className="mt-2 text-sm text-muted">
              {labels.deckStudyCompleteDesc.replace("{total}", String(cards.length))}
            </p>
          </div>
          {mode === "quiz" && quizTotalCount > 0 ? (
            <div className="flex items-center gap-3 rounded-xl border border-ink/8 bg-surface px-5 py-3">
              <span className="text-sm font-semibold text-muted">
                {labels.deckStudyCompleteAccuracy}:
              </span>
              <span
                className={`text-2xl font-black tabular-nums ${quizAccuracy >= 70 ? "text-emerald-600" : "text-amber-500"}`}
              >
                {quizAccuracy}%
              </span>
            </div>
          ) : null}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              className="rounded-2xl bg-ink px-6 py-3 text-sm font-bold text-surface shadow-md transition hover:bg-ink/90"
              onClick={() => switchMode(mode)}
              type="button"
            >
              {labels.deckStudyRestart}
            </button>
            {mode !== "quiz" ? (
              <button
                className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-6 py-3 text-sm font-bold text-emerald-700 transition hover:bg-emerald-500/20"
                onClick={() => switchMode("quiz")}
                type="button"
              >
                {labels.deckStudyModeQuiz}
              </button>
            ) : null}
          </div>
        </div>
      </section>
    );
  }

  if (total === 0 || !current) {
    return null;
  }

  const displayIndex = safeIndex + 1;
  const progressLabel = labels.deckStudyProgressTpl
    .replace("{current}", String(displayIndex))
    .replace("{total}", String(total));
  const progressPct = total > 0 ? (displayIndex / total) * 100 : 0;
  const atStart = safeIndex <= 0;
  // Previous / next stay available in every mode, quiz included (report #72).
  const navigation = (
    <div className="sticky bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-20 mt-4 flex items-stretch justify-between gap-2 rounded-2xl border border-ink/10 bg-paper/95 p-2 shadow-[0_12px_32px_-18px_rgba(15,23,42,0.55)] backdrop-blur sm:static sm:mt-5 sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none sm:backdrop-blur-none">
      <button
        className="inline-flex min-h-[3rem] min-w-0 flex-1 items-center justify-center gap-1.5 rounded-xl border border-ink/15 bg-surface px-3 text-sm font-bold text-ink outline-none ring-offset-2 transition-colors hover:border-ink/25 hover:bg-white focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-35 sm:min-w-[8rem] sm:flex-none"
        disabled={atStart}
        onClick={() => {
          cancelQuizAdvance();
          goPrev();
        }}
        type="button"
      >
        <span aria-hidden className="text-xs">
          ←
        </span>{" "}
        {labels.deckStudyPrev}
      </button>
      <button
        className="inline-flex min-h-[3rem] min-w-0 flex-1 items-center justify-center gap-1.5 rounded-xl bg-ink px-3 text-sm font-bold text-surface outline-none ring-offset-2 transition-colors hover:bg-ink/90 active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-35 sm:min-w-[8rem] sm:flex-none"
        onClick={() => {
          cancelQuizAdvance();
          goNext();
        }}
        type="button"
      >
        {labels.deckStudyNext}{" "}
        <span aria-hidden className="text-xs">
          →
        </span>
      </button>
    </div>
  );

  const examples = current.examples ?? [];
  const normalizedFilter = exampleFilter.trim().toLowerCase();
  const filteredExamples = normalizedFilter
    ? examples.filter((example) => {
        const haystack =
          `${example.japaneseText} ${example.reading ?? ""} ${example.translationVi ?? ""}`.toLowerCase();
        return haystack.includes(normalizedFilter);
      })
    : examples;

  const flipAriaLabel = flipped
    ? `${labels.deckStudyFaceBack}. ${labels.deckStudyTapToFlip}`
    : `${labels.deckStudyFaceFront}. ${labels.deckStudyTapToFlip}`;
  const flipTransform =
    styleConfig?.flipAnimation === "rotateX" ? "rotateX(180deg)" : "rotateY(180deg)";

  const modeButtons: { id: StudyMode; label: string; icon: string }[] = [
    { id: "flip", label: labels.deckStudyModeFlip, icon: "↻" },
    { id: "shuffle", label: labels.deckStudyModeShuffle, icon: "⇄" },
    { id: "quiz", label: labels.deckStudyModeQuiz, icon: "?" }
  ];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="deck-study-eyebrow"
      className="mb-8 rounded-[1.75rem] border border-ink/10 bg-surface p-3 shadow-[0_18px_55px_-36px_rgba(15,23,42,0.45)] sm:p-5"
    >
      <div
        className="flashcard-study-workspace mx-auto max-w-4xl"
        data-testid="deck-study-workspace"
      >
        <div
          className="mb-4 overflow-hidden rounded-2xl border border-ink/10 bg-paper/70"
          data-testid="deck-study-header"
        >
          <div className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:px-4 sm:py-3.5">
            <div className="min-w-0">
              <p
                className="text-[10px] font-black uppercase tracking-[0.2em] text-accent"
                id="deck-study-eyebrow"
              >
                {labels.deckStudyEyebrow}
              </p>
              <div
                aria-label={labels.deckStudyEyebrow}
                className="mt-2 flex max-w-full snap-x gap-1.5 overflow-x-auto pb-1"
                role="group"
              >
                {modeButtons.map((m) => (
                  <button
                    key={m.id}
                    aria-pressed={mode === m.id}
                    className={cn(
                      "inline-flex min-h-11 shrink-0 snap-start items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-bold outline-none transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper motion-safe:active:scale-[0.98]",
                      mode === m.id
                        ? "border-ink bg-ink text-surface shadow-sm"
                        : "border-ink/10 bg-surface/80 text-muted hover:border-ink/20 hover:text-ink"
                    )}
                    onClick={() => switchMode(m.id)}
                    type="button"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "grid h-5 w-5 place-items-center rounded-full text-sm leading-none",
                        mode === m.id ? "bg-surface/15" : "bg-ink/[0.06]"
                      )}
                    >
                      {m.icon}
                    </span>
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-end">
              {mode !== "quiz" && streak >= 2 ? (
                <StreakBadge label={labels.streakLabel} streak={streak} />
              ) : null}
              <p
                className="inline-flex min-h-10 items-center rounded-full border border-ink/10 bg-surface px-3.5 py-2 text-sm font-black tabular-nums tracking-tight text-ink shadow-sm"
                role="status"
              >
                {progressLabel}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-ink/[0.08] px-3 py-2.5 sm:px-4">
            <div
              aria-label={labels.deckStudyToolsAria}
              className="flex min-w-0 w-full gap-2 overflow-x-auto py-0.5"
              role="toolbar"
            >
              <ToolButton
                active={autoRead}
                ariaPressed
                icon={<VolumeIcon />}
                label={labels.deckStudyAutoRead}
                onClick={() => setAutoRead((value) => !value)}
              />
              <ToolButton
                disabled={!currentCanSpeak}
                icon={<VolumeIcon />}
                label={labels.deckStudyReadCard}
                onClick={readCurrentCard}
              />
              <ToolButton
                active={!readingVisible}
                ariaPressed
                icon={<ReadingToggleIcon hidden={!readingVisible} />}
                label={readingVisible ? labels.deckStudyHideReading : labels.deckStudyShowReading}
                onClick={() => setReadingVisible((value) => !value)}
              />
              <ToolButton
                active={imagesVisible && deckHasImages}
                ariaPressed
                disabled={!deckHasImages}
                icon={imagesVisible && deckHasImages ? <ImageIcon /> : <ImageOffIcon />}
                label={
                  imagesVisible && deckHasImages
                    ? labels.deckStudyHideImages
                    : labels.deckStudyShowImages
                }
                onClick={() => setImagesVisible((value) => !value)}
              />
            </div>
          </div>

          <div
            aria-label={progressLabel}
            aria-valuemax={total}
            aria-valuemin={1}
            aria-valuenow={displayIndex}
            className="h-1.5 overflow-hidden bg-ink/[0.08]"
            role="progressbar"
          >
            <div
              className="h-full rounded-r-full bg-gradient-to-r from-accent via-accent to-leaf motion-reduce:transition-none motion-safe:transition-[width] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {mode === "quiz" ? (
          /* ── Quiz mode: show front + 4 options ── */
          <div
            className={cn(
              "flashcard-theme-surface fc-card-shell rounded-[1.75rem] border p-2 text-center",
              cardAnim === "enter" && "fc-card-enter",
              cardAnim === "exit" && "fc-card-exit"
            )}
            key={current.id}
            style={cardThemeStyle}
          >
            <div className="flashcard-theme-content rounded-[1.25rem] border p-5 sm:p-7">
              <p className="flashcard-theme-muted text-[11px] font-bold uppercase tracking-widest">
                {labels.deckStudyQuizPrompt}
              </p>
              <p
                className="flashcard-theme-primary flashcard-study-term jp-text mt-5 font-black"
                lang="ja"
              >
                {current.frontText}
              </p>
              {current.reading && hasJapanese(current.frontText) ? (
                <ReadingReveal
                  reading={current.reading}
                  revealLabel={labels.deckStudyTapToRevealReading}
                  visible={readingVisible}
                />
              ) : null}
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {quizOptions.map((opt) => {
                  const correct = current.backText;
                  let stateClass = "flashcard-theme-control hover:opacity-90";
                  if (quizSelected) {
                    if (opt === correct) stateClass = "border-success bg-success-soft text-success";
                    else if (opt === quizSelected)
                      stateClass = "border-danger bg-danger-soft text-danger";
                    else stateClass = "flashcard-theme-control opacity-45";
                  }
                  const stateIcon =
                    quizSelected && opt === correct
                      ? "✓ "
                      : quizSelected && opt === quizSelected
                        ? "× "
                        : "";
                  return (
                    <button
                      key={opt}
                      className={`flashcard-theme-focus min-h-11 rounded-2xl border-2 px-5 py-4 text-base font-semibold outline-none transition-opacity ${stateClass}`}
                      onClick={() => handleQuizAnswer(opt)}
                      disabled={quizSelected !== null}
                      type="button"
                    >
                      <span aria-hidden>{stateIcon}</span>
                      {opt}
                    </button>
                  );
                })}
              </div>
              {quizSelected ? (
                <p className="mt-3 text-sm font-bold text-[var(--flashcard-foreground)]">
                  <span aria-hidden>{quizSelected === current.backText ? "✓ " : "× "}</span>
                  {quizSelected === current.backText
                    ? labels.deckStudyQuizCorrect
                    : `${labels.deckStudyQuizWrong} — ${labels.deckStudyQuizAnswer}: ${current.backText}`}
                </p>
              ) : null}
            </div>
            <div className="mt-4">{navigation}</div>
          </div>
        ) : (
          /* ── Flip/Shuffle mode: 3D card with animations ── */
          <div
            className={cn(
              cardAnim === "enter" && "fc-card-enter",
              cardAnim === "exit" && "fc-card-exit"
            )}
          >
            <div className={cn("relative [perspective:1400px]", flipped && "fc-card-reveal")}>
              <div
                className={cn(
                  "flashcard-theme-surface fc-card-shell relative h-[clamp(22rem,52svh,30rem)] w-full rounded-[1.75rem] border p-1.5 text-left sm:h-[clamp(24rem,54svh,32rem)] sm:p-2",
                  "[transform-style:preserve-3d]"
                )}
                style={cardThemeStyle}
              >
                <div
                  className={cn(
                    "relative h-full w-full motion-reduce:transition-none motion-safe:transition-transform motion-safe:duration-600 motion-safe:[transition-timing-function:cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d]"
                  )}
                  style={flipped ? { transform: flipTransform } : undefined}
                >
                  {/* ── Front face ── */}
                  <div
                    aria-hidden={flipped}
                    inert={flipped ? true : undefined}
                    className="flashcard-theme-surface absolute inset-0 flex min-h-0 flex-col overflow-hidden rounded-[1.25rem] border p-3 pb-[4.5rem] backface-hidden sm:p-4 sm:pb-[4.75rem]"
                  >
                    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain pr-1">
                      <div className="flex items-center gap-2">
                        <span className="flashcard-theme-control inline-flex rounded-full border px-2 py-1 text-[9px] font-black uppercase tracking-wider">
                          {labels.deckStudyFaceFront}
                        </span>
                      </div>
                      <div
                        className={cn(
                          "flashcard-theme-content mt-3 grid min-h-[14rem] flex-1 gap-4 rounded-2xl border p-5 sm:min-h-[16rem] sm:p-7",
                          showCardImage
                            ? "sm:grid-cols-[minmax(0,1fr)_minmax(13rem,42%)] sm:items-center"
                            : "place-items-center text-center"
                        )}
                        data-testid="deck-study-card-content"
                      >
                        <div
                          className={cn(
                            "min-w-0 w-full",
                            !showCardImage && "mx-auto max-w-[34rem]"
                          )}
                        >
                          <p className="flashcard-theme-muted text-[11px] font-bold uppercase tracking-widest">
                            {labels.deckStudyFlipPrompt}
                          </p>
                          <p
                            className="flashcard-theme-primary flashcard-study-term jp-text mt-3 font-black"
                            lang="ja"
                          >
                            {current.frontText}
                          </p>
                          {current.reading && hasJapanese(current.frontText) ? (
                            <ReadingReveal
                              reading={current.reading}
                              revealLabel={labels.deckStudyTapToRevealReading}
                              visible={readingVisible}
                            />
                          ) : null}
                        </div>
                        {showCardImage && primaryImageUrl ? (
                          <MediaStage
                            alt={current.frontText}
                            image={current.primaryImage}
                            priority
                            src={primaryImageUrl}
                          />
                        ) : null}
                      </div>
                    </div>
                  </div>
                  {/* ── Back face ── */}
                  <div
                    aria-hidden={!flipped}
                    inert={!flipped ? true : undefined}
                    className="flashcard-theme-surface absolute inset-0 flex min-h-0 flex-col overflow-hidden rounded-[1.25rem] border p-3 pb-[4.5rem] backface-hidden sm:p-4 sm:pb-[4.75rem]"
                    style={{ transform: flipTransform }}
                  >
                    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain pr-1">
                      <span className="flashcard-theme-control inline-flex self-start rounded-full border px-2 py-1 text-[9px] font-black uppercase tracking-wider">
                        {labels.deckStudyFaceBack}
                      </span>
                      <div
                        className={cn(
                          "flashcard-theme-content mt-3 grid min-h-[14rem] flex-1 gap-4 rounded-2xl border p-5 sm:min-h-[16rem] sm:p-7",
                          showCardImage
                            ? "sm:grid-cols-[minmax(0,1fr)_minmax(13rem,40%)] sm:items-center"
                            : "place-items-center text-center"
                        )}
                      >
                        {/* Answer with slide-in animation */}
                        <div
                          className={cn(
                            "min-w-0 w-full",
                            flipped ? "fc-answer-enter" : "",
                            !showCardImage && "mx-auto max-w-[34rem]"
                          )}
                        >
                          <p className="flashcard-theme-answer flashcard-study-answer font-black">
                            {current.backText}
                          </p>
                          <div className="flashcard-theme-divider mt-5 rounded-2xl border px-4 py-3 text-left">
                            <p
                              className="flashcard-study-reference jp-text font-bold text-[var(--flashcard-foreground)]"
                              lang="ja"
                            >
                              {current.frontText}
                            </p>
                            {/* The back is the answer side: the reading is part of it (report #73). */}
                            {current.reading && hasJapanese(current.frontText) ? (
                              <ReadingReveal
                                compact
                                reading={current.reading}
                                revealLabel={labels.deckStudyTapToRevealReading}
                                visible
                              />
                            ) : null}
                            {examples[0] ? (
                              <div
                                className="mt-3 border-t border-[var(--flashcard-border)] pt-3"
                                data-back-example=""
                              >
                                <p
                                  className="flashcard-study-reference jp-text font-semibold text-[var(--flashcard-foreground)]"
                                  lang="ja"
                                >
                                  {examples[0].japaneseText}
                                </p>
                                {examples[0].translationVi ? (
                                  <p className="flashcard-theme-muted mt-1 text-sm">
                                    {examples[0].translationVi}
                                  </p>
                                ) : null}
                              </div>
                            ) : null}
                          </div>
                        </div>
                        {showCardImage && primaryImageUrl ? (
                          <MediaStage
                            alt={current.frontText}
                            compact
                            image={current.primaryImage}
                            src={primaryImageUrl}
                          />
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  aria-label={flipAriaLabel}
                  aria-pressed={flipped}
                  className="flashcard-theme-control flashcard-theme-focus absolute bottom-4 left-1/2 z-10 inline-flex min-h-11 w-[calc(100%_-_2rem)] max-w-md -translate-x-1/2 items-center justify-center gap-2 rounded-full border px-4 text-xs font-bold outline-none transition-[opacity,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 motion-safe:active:scale-[0.98] sm:px-5 sm:text-sm"
                  onClick={toggleFlip}
                  type="button"
                >
                  <span aria-hidden>↻</span>
                  {labels.deckStudyTapToFlip}
                </button>
              </div>
            </div>

            {primaryAudioUrl ? (
              <div className="mt-4 rounded-2xl border border-ink/10 bg-white/80 px-3 py-2 shadow-sm">
                <audio
                  className="h-9 w-full"
                  controls
                  controlsList="nodownload"
                  preload="none"
                  src={primaryAudioUrl}
                >
                  <track kind="captions" />
                </audio>
              </div>
            ) : null}

            {mentorState ? (
              <ShibaCompanion
                exiting={mentorState.exiting}
                labels={labels}
                milestone={milestone}
                rating={mentorState.rating}
              />
            ) : null}

            {flipped ? (
              <div className="fc-btn-stagger mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
                <button
                  className="fc-btn-press inline-flex min-h-[3.25rem] min-w-0 items-center justify-center gap-1.5 rounded-xl border-2 border-sakura/25 bg-sakura/10 px-2 text-xs font-bold text-sakura outline-none ring-offset-2 transition-colors hover:border-sakura/40 hover:bg-sakura/15 focus-visible:ring-2 focus-visible:ring-sakura/50 sm:text-sm"
                  onClick={() => handleRate("again")}
                  type="button"
                >
                  <span className="text-base">🌱</span> {labels.deckStudyRateAgain}
                </button>
                <button
                  className="fc-btn-press inline-flex min-h-[3.25rem] min-w-0 items-center justify-center gap-1.5 rounded-xl border-2 border-sun/30 bg-sun/10 px-2 text-xs font-bold text-amber-700 outline-none ring-offset-2 transition-colors hover:border-sun/45 hover:bg-sun/15 focus-visible:ring-2 focus-visible:ring-sun/50 sm:text-sm"
                  onClick={() => handleRate("hard")}
                  type="button"
                >
                  <span className="text-base">💪</span> {labels.deckStudyRateHard}
                </button>
                <button
                  className="fc-btn-press inline-flex min-h-[3.25rem] min-w-0 items-center justify-center gap-1.5 rounded-xl border-2 border-leaf bg-leaf px-2 text-xs font-bold text-white outline-none ring-offset-2 transition-colors hover:bg-emerald-700 focus-visible:ring-2 focus-visible:ring-leaf/50 sm:text-sm"
                  onClick={() => handleRate("good")}
                  type="button"
                >
                  <span className="text-base">🎉</span> {labels.deckStudyRateGood}
                </button>
                <button
                  className="fc-btn-press inline-flex min-h-[3.25rem] min-w-0 items-center justify-center gap-1.5 rounded-xl border-2 border-ink/15 bg-surface px-2 text-xs font-bold text-ink outline-none transition-colors hover:bg-paper focus-visible:ring-2 focus-visible:ring-accent sm:text-sm"
                  onClick={() => handleRate("easy")}
                  type="button"
                >
                  <span aria-hidden>✨</span> {labels.deckStudyRateEasy}
                </button>
              </div>
            ) : null}
            <p className="mt-3 text-center text-sm text-muted">{labels.deckStudyModeNote}</p>
            {flipped ? (
              <p className="mt-2 text-center text-[10px] font-semibold text-muted/70">
                {labels.deckStudyRateHint}
              </p>
            ) : null}

            {navigation}
          </div>
        )}

        <p className="mt-3 text-center text-xs font-medium text-muted">
          {labels.deckStudyKeyboardHint}
        </p>
      </div>

      <section className="mt-6 overflow-hidden rounded-3xl border border-ink/10 bg-surface shadow-sm">
        <div className="flex flex-col gap-3 border-b border-ink/8 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="min-w-0">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">
              {labels.exampleManage}
            </p>
            <h3 className="mt-1 text-base font-bold text-ink">
              {labels.exampleHeading}{" "}
              <span className="ml-1 rounded-full bg-paper px-2 py-0.5 text-xs font-black tabular-nums text-muted">
                {examples.length}
              </span>
            </h3>
          </div>
          <button
            className="inline-flex min-h-10 items-center justify-center rounded-xl border border-ink/12 bg-paper px-3 text-xs font-black text-ink outline-none ring-offset-2 transition hover:bg-white focus-visible:ring-2 focus-visible:ring-accent"
            onClick={() => setExamplesOpen((value) => !value)}
            type="button"
          >
            {examplesOpen ? labels.exampleToggleHide : labels.exampleToggleShow}
          </button>
        </div>

        {examplesOpen ? (
          <div className="space-y-4 p-4 sm:p-5">
            {examples.length > 0 ? (
              <label className="block">
                <span className="sr-only">{labels.exampleFilterPlaceholder}</span>
                <input
                  className="min-h-11 w-full rounded-2xl border border-ink/12 bg-paper px-4 text-sm font-semibold text-ink outline-none ring-offset-2 placeholder:text-muted/70 focus:border-accent focus:bg-white focus-visible:ring-2 focus-visible:ring-accent"
                  onChange={(event) => setExampleFilter(event.target.value)}
                  placeholder={labels.exampleFilterPlaceholder}
                  type="search"
                  value={exampleFilter}
                />
              </label>
            ) : null}

            {filteredExamples.length > 0 ? (
              <ul className="grid gap-3">
                {filteredExamples.map((example) => (
                  <li
                    className="rounded-2xl border border-ink/10 bg-paper/70 p-4 shadow-sm"
                    key={example.id}
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <span className="inline-flex rounded-full border border-accent/20 bg-accent-soft/40 px-2 py-0.5 text-[10px] font-black uppercase tracking-[0.16em] text-accent">
                          {sourceLabel(example.sourceKind, labels)}
                        </span>
                        <p
                          className="jp-text mt-2 text-base font-bold leading-relaxed text-ink"
                          lang="ja"
                        >
                          {example.japaneseText}
                        </p>
                        {example.reading ? (
                          <p className="jp-text mt-1 text-sm leading-relaxed text-muted" lang="ja">
                            {example.reading}
                          </p>
                        ) : null}
                        {example.translationVi ? (
                          <p className="mt-2 text-sm leading-relaxed text-ink/80">
                            {example.translationVi}
                          </p>
                        ) : null}
                      </div>
                      <div className="flex shrink-0 flex-wrap gap-2">
                        <button
                          aria-label={labels.exampleRead}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink/12 bg-surface text-ink outline-none ring-offset-2 transition hover:bg-white focus-visible:ring-2 focus-visible:ring-accent"
                          onClick={() => readJapanese(example.japaneseText)}
                          title={labels.exampleRead}
                          type="button"
                        >
                          <VolumeIcon />
                        </button>
                        <button
                          aria-label={
                            copiedExampleId === example.id
                              ? labels.exampleCopied
                              : labels.exampleCopy
                          }
                          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink/12 bg-surface text-ink outline-none ring-offset-2 transition hover:bg-white focus-visible:ring-2 focus-visible:ring-accent"
                          onClick={() => void copyExample(example)}
                          title={
                            copiedExampleId === example.id
                              ? labels.exampleCopied
                              : labels.exampleCopy
                          }
                          type="button"
                        >
                          {copiedExampleId === example.id ? <CheckIcon /> : <CopyIcon />}
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="rounded-2xl border border-dashed border-ink/12 bg-paper/60 px-4 py-6 text-center text-sm font-semibold leading-relaxed text-muted">
                {labels.exampleEmpty}
              </p>
            )}
          </div>
        ) : null}
      </section>
    </section>
  );

  async function copyExample(example: DeckStudyExample) {
    const text = [example.japaneseText, example.reading, example.translationVi]
      .filter(Boolean)
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedExampleId(example.id);
      window.setTimeout(() => setCopiedExampleId(null), 1600);
    } catch {
      setCopiedExampleId(null);
    }
  }
}

function ToolButton({
  active,
  ariaPressed,
  disabled,
  icon,
  label,
  onClick
}: {
  active?: boolean;
  ariaPressed?: boolean;
  disabled?: boolean;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      aria-label={label}
      aria-pressed={ariaPressed ? Boolean(active && !disabled) : undefined}
      className={cn(
        "inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border px-3 text-sm font-semibold text-ink outline-none ring-offset-2 transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:border-dashed disabled:text-muted disabled:opacity-50 motion-safe:active:scale-[0.96]",
        // A locked button never looks switched on (report #81).
        active && !disabled
          ? "border-accent/35 bg-accent-soft/70 shadow-sm"
          : "border-ink/10 bg-paper hover:bg-white"
      )}
      disabled={disabled}
      onClick={onClick}
      title={label}
      type="button"
    >
      {icon}
      <span className="hidden whitespace-nowrap sm:inline">{label}</span>
    </button>
  );
}

function MediaStage({
  alt,
  compact,
  image,
  priority,
  src
}: {
  alt: string;
  compact?: boolean;
  image?: DeckStudyMedia | null;
  priority?: boolean;
  src: string;
}) {
  const [broken, setBroken] = useState(false);

  const credits = [
    [image?.provider, image?.sourceUrl],
    [image?.author, image?.authorUrl],
    [image?.license, image?.licenseUrl]
  ]
    .map(([label, url]) => {
      let safeUrl: string | undefined;
      try {
        if (url && ["http:", "https:"].includes(new URL(url).protocol)) safeUrl = url;
      } catch {
        // Invalid attribution URLs remain plain text.
      }
      return { label: label || safeUrl, url: safeUrl };
    })
    .filter((credit) => credit.label);

  return (
    <figure className="min-w-0 w-full">
      <div
        className={cn(
          "flashcard-theme-divider flex w-full items-center justify-center overflow-hidden rounded-2xl border bg-[var(--flashcard-content-surface)] p-2",
          compact ? "h-[clamp(8rem,24vh,13rem)]" : "h-[clamp(10rem,30vh,16rem)]"
        )}
      >
        {broken ? (
          <div className="flashcard-theme-muted flex flex-col items-center gap-1">
            <svg
              className="h-8 w-8"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z"
              />
            </svg>
            <span className="text-xs">Image unavailable</span>
          </div>
        ) : (
          <img
            alt={alt}
            className="h-full w-full object-contain"
            loading={priority ? "eager" : "lazy"}
            onError={() => setBroken(true)}
            src={src}
          />
        )}
      </div>
      {credits.length > 0 ? (
        <figcaption className="flashcard-theme-muted mt-1 break-words text-xs">
          {credits.map((credit, index) => (
            <span key={index}>
              {index > 0 ? " · " : null}
              {credit.url ? (
                <a
                  className="underline"
                  href={credit.url}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {credit.label}
                </a>
              ) : (
                credit.label
              )}
            </span>
          ))}
        </figcaption>
      ) : null}
    </figure>
  );
}

function IconBase({ children }: { children: React.ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      {children}
    </svg>
  );
}

function VolumeIcon() {
  return (
    <IconBase>
      <path d="M11 5 6 9H3v6h3l5 4V5Z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.5 5.5a9 9 0 0 1 0 13" />
    </IconBase>
  );
}

function ImageIcon() {
  return (
    <IconBase>
      <rect height="16" rx="2" width="18" x="3" y="4" />
      <circle cx="8.5" cy="9" r="1.5" />
      <path d="m21 15-5-5L5 21" />
    </IconBase>
  );
}

function ImageOffIcon() {
  return (
    <IconBase>
      <path d="m2 2 20 20" />
      <path d="M10.4 4H19a2 2 0 0 1 2 2v8.6" />
      <path d="M16.8 16.8 15 15l-2 2-3-3-5 5" />
      <path d="M3 6.2V19a2 2 0 0 0 2 2h12.8" />
    </IconBase>
  );
}

function ReadingToggleIcon({ hidden }: { hidden: boolean }) {
  return (
    <IconBase>
      {hidden ? (
        <>
          <path d="m2 2 20 20" />
          <path d="M6 6a8 8 0 0 0 12 12" />
          <path d="M12 4c3.5 0 6.4 2 7.8 5a13 13 0 0 1-1.6 2.5" />
          <path d="M12 4a8 8 0 0 0-7.8 5 13 13 0 0 0 1.6 2.5" />
        </>
      ) : (
        <>
          <path d="M4 7V4h16v3" />
          <path d="M9 20h6" />
          <path d="M12 4v16" />
        </>
      )}
    </IconBase>
  );
}

/** Reading reveal component — blurs reading when hidden, tappable to reveal per-instance */
function ReadingReveal({
  compact,
  reading,
  revealLabel,
  visible
}: {
  compact?: boolean;
  reading: string;
  revealLabel: string;
  visible: boolean;
}) {
  const [localRevealed, setLocalRevealed] = useState(false);

  // Reset local reveal when global visibility changes or card changes
  useEffect(() => {
    setLocalRevealed(false);
  }, [visible, reading]);

  const isShown = visible || localRevealed;
  const className = cn(
    "flashcard-study-reading jp-text mt-2 block w-full whitespace-pre-wrap break-words font-semibold [overflow-wrap:anywhere]",
    compact ? "flashcard-study-reference text-left" : "text-center"
  );

  if (isShown) {
    return (
      <p className={cn(className, "flashcard-theme-muted")} lang="ja">
        {reading}
      </p>
    );
  }

  return (
    <button
      aria-label={revealLabel}
      className={cn(
        className,
        "flashcard-theme-control flashcard-theme-focus min-h-11 cursor-pointer select-none rounded-lg border px-2 py-1 outline-none [filter:blur(6px)] transition-opacity hover:opacity-90"
      )}
      lang="ja"
      onClick={() => {
        setLocalRevealed(true);
      }}
      title={revealLabel}
      type="button"
    >
      {reading}
    </button>
  );
}

function CopyIcon() {
  return (
    <IconBase>
      <rect height="14" rx="2" width="14" x="8" y="8" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </IconBase>
  );
}

function CheckIcon() {
  return (
    <IconBase>
      <path d="m20 6-11 11-5-5" />
    </IconBase>
  );
}

function readJapanese(text: string) {
  speakJapanese(text);
}

function sourceLabel(kind: DeckStudyExample["sourceKind"], labels: DeckStudySessionLabels) {
  if (kind === "grammar") return labels.exampleSourceGrammar;
  if (kind === "kanji") return labels.exampleSourceKanji;
  return labels.exampleSourceLexeme;
}

/* ─── Streak hook ─── */

function useStreak() {
  const [streak, setStreak] = useState(0);
  const [milestone, setMilestone] = useState<number | null>(null);
  const milestoneTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const bump = useCallback((rating: Rating) => {
    if (rating === "again") {
      setStreak(0);
      return;
    }
    setStreak((prev) => {
      const next = prev + 1;
      if (next === 5 || next === 10 || next === 25) {
        setMilestone(next);
        if (milestoneTimer.current) clearTimeout(milestoneTimer.current);
        milestoneTimer.current = setTimeout(() => {
          setMilestone(null);
          milestoneTimer.current = null;
        }, 2200);
      }
      return next;
    });
  }, []);

  useEffect(() => {
    return () => {
      if (milestoneTimer.current) clearTimeout(milestoneTimer.current);
    };
  }, []);

  return { bump, milestone, streak };
}

/* ─── Streak Badge ─── */

function StreakBadge({ label, streak }: { label: string; streak: number }) {
  if (streak < 2) return null;
  return (
    <span
      className={cn(
        "fc-streak-pop inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold tabular-nums shadow-sm ring-1",
        streak >= 10
          ? "bg-gradient-to-r from-leaf/90 to-leaf text-white ring-leaf/30"
          : streak >= 5
            ? "bg-leaf-soft/70 text-leaf-strong ring-leaf/25"
            : "bg-paper text-muted ring-ink/10"
      )}
      key={streak}
    >
      <span aria-hidden>{streak >= 10 ? "🔥" : streak >= 5 ? "⚡" : "✦"}</span>
      {label}: {streak}
    </span>
  );
}

/* ─── Mentor Bubble ─── */

type ShibaCompanionLabels = Pick<
  DeckStudySessionLabels,
  | "mentorName"
  | "mentorGoodText"
  | "mentorHardText"
  | "mentorAgainText"
  | "mentorMilestone5"
  | "mentorMilestone10"
  | "mentorMilestone25"
>;

/* ─── Rive companion asset (same as global companion bot) ─── */

const companionRive = {
  artboard: null,
  src: "/assets/battle/bots/18912-35694-lil-guy.riv",
  stateMachine: null
};

const ratingToRiveState: Record<Rating, BattleBotAnimationState> = {
  easy: "correct",
  good: "correct",
  hard: "thinking",
  again: "wrong"
};

/* ─── Shiba Companion (Rive-animated) ─── */

function ShibaCompanion({
  exiting,
  labels,
  milestone,
  rating
}: {
  exiting: boolean;
  labels: ShibaCompanionLabels;
  milestone: number | null;
  rating: Rating;
}) {
  const text =
    rating === "good" || rating === "easy"
      ? labels.mentorGoodText
      : rating === "hard"
        ? labels.mentorHardText
        : labels.mentorAgainText;

  const milestoneText =
    milestone === 5
      ? labels.mentorMilestone5
      : milestone === 10
        ? labels.mentorMilestone10
        : milestone === 25
          ? labels.mentorMilestone25
          : null;

  const bubbleBg =
    rating === "good" || rating === "easy"
      ? "bg-gradient-to-br from-white to-emerald-50 ring-leaf/20"
      : rating === "hard"
        ? "bg-gradient-to-br from-white to-amber-50 ring-sun/20"
        : "bg-gradient-to-br from-white to-pink-50 ring-sakura/20";

  return (
    <div
      className={cn("mt-4 flex items-end gap-3", exiting ? "fc-shiba-exit" : "fc-shiba-enter")}
      role="status"
      aria-live="polite"
    >
      {/* Rive companion avatar */}
      <div className="fc-shiba-bob h-14 w-14 shrink-0 drop-shadow-md sm:h-16 sm:w-16">
        <BattleBotAvatar
          fallback="🐕"
          rive={companionRive}
          showSignal={false}
          state={ratingToRiveState[rating]}
          variant="companion"
        />
      </div>
      {/* Speech bubble */}
      <div
        className={cn(
          "fc-shiba-bubble relative min-w-0 flex-1 rounded-2xl px-4 py-3 shadow-md ring-1",
          bubbleBg
        )}
      >
        <div className="absolute -left-1.5 bottom-3 h-3 w-3 rotate-45 bg-white" />
        <p className="relative text-sm font-semibold leading-relaxed text-ink">{text}</p>
        {milestoneText && milestone ? (
          <div className="fc-milestone-burst relative mt-1.5 inline-flex items-center gap-1.5 rounded-lg bg-white/80 px-2.5 py-1 text-xs font-bold text-leaf shadow-sm ring-1 ring-leaf/20">
            <span className="fc-confetti">
              🔥
              <span className="fc-confetti-extra" aria-hidden />
            </span>
            {milestoneText.replace("{n}", String(milestone))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
