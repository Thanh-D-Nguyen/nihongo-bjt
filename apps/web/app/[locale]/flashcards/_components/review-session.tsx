"use client";

import type { FlashcardThemeConfig } from "@nihongo-bjt/shared";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { useGoAuth } from "../../../../lib/go-auth-provider";
import { enqueueReview } from "../../../../lib/offline-review-queue";
import { learnerApiFetch, learnerMediaUrl } from "../../../../lib/learner-api";
import { speakJapanese } from "../../../../lib/japanese-speech";
import { useStudyFocusMode } from "../../../../lib/use-study-focus-mode";
import { StudyFocusToggle } from "../../_components/study-focus-toggle";
import { flashcardThemeCss } from "./flashcard-theme-css";

/* ═══════════════════════════════════════════════════════
   Types
   ═══════════════════════════════════════════════════════ */

interface CardExample {
  japaneseText: string;
  reading: string | null;
  translationVi: string | null;
}

interface DueCard {
  card: { backText: string; frontText: string; id: string; reading: string | null };
  cardId: string;
  examples?: CardExample[];
  id: string;
  /** Days until the next review for each rating, previewed by the API (report #56). */
  nextIntervalDays?: Partial<Record<Rating, number>> | null;
  primaryAudio: { assetId: string; mimeType: string; readUrl: string | null } | null;
  primaryImage: {
    assetId: string;
    mimeType: string;
    readUrl: string | null;
    provider?: string;
    sourceUrl?: string;
    author?: string;
    authorUrl?: string;
    license?: string;
    licenseUrl?: string;
  } | null;
  state: string;
}

type Phase = "loading" | "entry" | "review" | "summary";
type Mode = "flip" | "type" | "match";
type Rating = "again" | "hard" | "good" | "easy";
type CardState = "new" | "learning" | "review" | "lapsed";

export interface ReviewSessionLabels {
  entryTitle: string;
  entrySubtitle: string;
  startSession: string;
  exitSession: string;
  noCards: string;
  noCardsDesc: string;
  emptyDueTitle?: string;
  emptyDueDesc?: string;
  emptyDueCtaSearch?: string;
  emptyDueCtaDecks?: string;
  flipPrompt: string;
  typePrompt: string;
  typePlaceholder: string;
  typeSubmit: string;
  matchPrompt: string;
  again: string;
  hard: string;
  good: string;
  easy: string;
  comboLabel: string;
  correct: string;
  incorrect: string;
  almost: string;
  yourAnswer: string;
  correctAnswer: string;
  summaryTitle: string;
  summaryGreat: string;
  summaryCards: string;
  summaryAccuracy: string;
  summaryCombo: string;
  summaryTime: string;
  reviewMore: string;
  backToLibrary: string;
  loadingCards: string;
  errorLoading: string;
  retry: string;
  keyboardHint: string;
  sessionOf: string;
  tapToReveal: string;
  reading: string;
  playAudio: string;
  examplesLabel: string;
  focusMode?: string;
  keyboardHintType?: string;
  keyboardHintMatch?: string;
  undo?: string;
  showReading?: string;
  intervalDays?: string;
  intervalMonths?: string;
  intervalYears?: string;
}

interface Stats {
  total: number;
  good: number;
  hard: number;
  again: number;
  easy: number;
  maxCombo: number;
  startTime: number;
}

/* ═══════════════════════════════════════════════════════
   Helpers
   ═══════════════════════════════════════════════════════ */

/**
 * Pick review mode based on SRS state.
 * - new / lapsed: only flip or type (no multi-choice — too easy when memory is fresh/broken)
 * - learning: flip + type alternation
 * - review: full rotation flip/type/match
 */
function pickMode(index: number, state: CardState): Mode {
  if (state === "new" || state === "lapsed") {
    return index % 2 === 0 ? "flip" : "type";
  }
  if (state === "learning") {
    return index % 2 === 0 ? "flip" : "type";
  }
  // review
  const modes: Mode[] = ["flip", "type", "match"];
  return modes[index % 3];
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Fold katakana → hiragana, trim, lowercase, collapse whitespace. */
function normalizeAnswer(s: string): string {
  // NFC first: macOS and some IMEs send decomposed Vietnamese (e + combining marks).
  let out = s.normalize("NFC").trim().toLowerCase();
  // Katakana (U+30A1-U+30F6) → Hiragana (offset -0x60)
  out = out.replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
  // Full-width space → half-width, collapse runs
  out = out.replace(/\u3000/g, " ").replace(/\s+/g, " ");
  return out;
}

/** Levenshtein distance (edit distance). */
function editDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;
  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;
  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a.charCodeAt(i - 1) === b.charCodeAt(j - 1) ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

type Grade = "correct" | "almost" | "wrong";

/**
 * Grade typed answer against backText and (optionally) reading.
 * - exact normalized match against the whole backText, any one meaning in its
 *   list, or the reading → "correct"
 * - edit distance ≤ 1 (for short answers) or ≤ 20% of length → "almost"
 * - else → "wrong"
 */
/** Separators between alternative meanings in a card's answer, e.g. "ĐIỆN, ĐIẾN". */
const ANSWER_LIST_SEPARATOR = /[,、;；/／]/u;

function gradeTyped(input: string, backText: string, reading: string | null): Grade {
  const n = normalizeAnswer(input);
  if (!n) return "wrong";
  // The whole answer still counts, and so does any one meaning from its list.
  const candidates = [backText, ...backText.split(ANSWER_LIST_SEPARATOR)].map(normalizeAnswer);
  if (reading) candidates.push(normalizeAnswer(reading));
  for (const c of candidates) {
    if (!c) continue;
    if (n === c) return "correct";
  }
  for (const c of candidates) {
    if (!c) continue;
    const dist = editDistance(n, c);
    const threshold = Math.max(1, Math.floor(c.length * 0.2));
    if (dist <= threshold) return "almost";
  }
  return "wrong";
}

function gradeToRating(g: Grade): Rating {
  if (g === "correct") return "good";
  if (g === "almost") return "hard";
  return "again";
}

/**
 * Build multiple-choice options from real distractors only.
 * Deduplicates by normalized text against both the correct answer and other
 * distractors, never padding missing options with synthetic placeholders.
 */
export function buildOptions(correct: string, distractors: string[]): string[] {
  const trimmedCorrect = correct.trim();
  const normalizedCorrect = normalizeAnswer(trimmedCorrect);
  if (!normalizedCorrect) return [];
  const seen = new Set<string>([normalizedCorrect]);
  const uniqueDistractors: string[] = [];
  for (const raw of distractors) {
    const trimmed = typeof raw === "string" ? raw.trim() : "";
    const normalized = normalizeAnswer(trimmed);
    if (!normalized || seen.has(normalized)) continue;
    seen.add(normalized);
    uniqueDistractors.push(trimmed);
    if (uniqueDistractors.length >= 3) break;
  }
  return shuffle([trimmedCorrect, ...uniqueDistractors]);
}

function formatTime(ms: number): string {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, "0")}`;
}

/** "8 ngày", "2 tháng", "1 năm" under the rating buttons (report #56). */
export function formatInterval(days: number, labels: ReviewSessionLabels): string {
  const fill = (template: string | undefined, fallback: string, n: number) =>
    (template ?? fallback).replace("{n}", String(n));
  if (days >= 365) return fill(labels.intervalYears, "{n}y", Math.round(days / 365));
  if (days >= 30) return fill(labels.intervalMonths, "{n}mo", Math.round(days / 30));
  return fill(labels.intervalDays, "{n}d", Math.max(1, Math.round(days)));
}

/* ═══════════════════════════════════════════════════════
   Inline Keyframes (injected once)
   ═══════════════════════════════════════════════════════ */

const STYLE_ID = "review-session-keyframes";

function ensureKeyframes() {
  if (typeof document === "undefined") return;
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = `
    @keyframes rs-confetti {
      0% { transform: translateY(-10px) rotate(0deg); opacity: 1; }
      100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
    }
    @keyframes rs-combo-pop {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.2); }
    }
    @keyframes rs-card-enter {
      0% { opacity: 0; transform: scale(0.92) translateY(16px); }
      100% { opacity: 1; transform: scale(1) translateY(0); }
    }
    @keyframes rs-glow-pulse {
      0%, 100% { box-shadow: 0 0 20px rgba(16,185,129,0.15); }
      50% { box-shadow: 0 0 40px rgba(16,185,129,0.3); }
    }
    @keyframes rs-flip-in {
      0% { transform: rotateY(90deg); opacity: 0; }
      100% { transform: rotateY(0deg); opacity: 1; }
    }
  `;
  document.head.appendChild(style);
}

/* ═══════════════════════════════════════════════════════
   Progress Ring
   ═══════════════════════════════════════════════════════ */

function ProgressRing({
  value,
  size = 52,
  label
}: {
  value: number;
  size?: number;
  label?: string;
}) {
  const r = (size - 6) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (Math.min(Math.max(value, 0), 100) / 100) * circ;
  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg className="drop-shadow-lg" height={size} width={size}>
        <circle
          className="text-white/10"
          cx={size / 2}
          cy={size / 2}
          fill="none"
          r={r}
          stroke="currentColor"
          strokeWidth={4}
        />
        <circle
          className="text-emerald-400 transition-all duration-700 ease-out"
          cx={size / 2}
          cy={size / 2}
          fill="none"
          r={r}
          stroke="currentColor"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          strokeWidth={4}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      {label ? (
        <span className="absolute text-[11px] font-bold tabular-nums text-white/80">{label}</span>
      ) : null}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   Combo Display
   ═══════════════════════════════════════════════════════ */

function ComboDisplay({ combo }: { combo: number }) {
  if (combo < 2) return null;
  return (
    <div
      className="flex items-center gap-1.5"
      style={{ animation: "rs-combo-pop 0.4s ease-out" }}
      key={combo}
    >
      <span className="text-2xl" aria-hidden>
        🔥
      </span>
      <span className="text-lg font-black tabular-nums text-amber-400">x{combo}</span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   Confetti
   ═══════════════════════════════════════════════════════ */

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        size: 6 + Math.random() * 6,
        color: ["#10B981", "#F59E0B", "#3B82F6", "#EC4899", "#8B5CF6"][
          Math.floor(Math.random() * 5)
        ],
        dur: 1.5 + Math.random() * 1.5
      })),
    []
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-sm"
          style={{
            left: `${p.left}%`,
            top: -20,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: Math.random() > 0.5 ? "50%" : "2px",
            animation: `rs-confetti ${p.dur}s ${p.delay}s ease-out forwards`
          }}
        />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   Card Image
   ═══════════════════════════════════════════════════════ */

function CardImage({
  image,
  alt,
  onFlip,
  flipLabel
}: {
  image: NonNullable<DueCard["primaryImage"]>;
  alt: string;
  onFlip?: () => void;
  flipLabel?: string;
}) {
  const credits = [
    [image.provider, image.sourceUrl],
    [image.author, image.authorUrl],
    [image.license, image.licenseUrl]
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
  if (!image.readUrl) return null;
  const picture = (
    <img
      src={learnerMediaUrl(image.readUrl)}
      alt={alt}
      className="h-full max-h-48 w-full object-contain"
      loading="lazy"
    />
  );
  return (
    <figure className="mx-auto mb-4 w-full max-w-xs">
      <div className="flashcard-theme-divider max-h-48 overflow-hidden rounded-2xl border bg-[var(--flashcard-content-surface)]">
        {onFlip ? (
          <button
            type="button"
            aria-label={flipLabel}
            onClick={onFlip}
            className="flashcard-theme-focus w-full rounded-2xl"
          >
            {picture}
          </button>
        ) : (
          picture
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

/* ═══════════════════════════════════════════════════════
   Audio Button (file → fallback to browser TTS)
   ═══════════════════════════════════════════════════════ */

function AudioButton({
  audioUrl,
  ttsText,
  label
}: {
  audioUrl: string | null;
  ttsText: string;
  label: string;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const play = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (playing) return;
      if (audioUrl) {
        if (!audioRef.current) {
          audioRef.current = new Audio(audioUrl);
          audioRef.current.onended = () => setPlaying(false);
          audioRef.current.onerror = () => setPlaying(false);
        }
        setPlaying(true);
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => setPlaying(false));
        return;
      }
      // Fallback: browser TTS
      setPlaying(true);
      speakJapanese(ttsText, {
        onEnd: () => setPlaying(false),
        onError: () => setPlaying(false)
      });
    },
    [audioUrl, ttsText, playing]
  );

  if (!ttsText && !audioUrl) return null;

  return (
    <button
      type="button"
      onClick={play}
      aria-label={label}
      className={`flashcard-theme-control flashcard-theme-focus inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border outline-none transition hover:opacity-90 ${
        playing ? "ring-2 ring-[var(--flashcard-focus-ring)]" : ""
      }`}
    >
      <svg width={16} height={16} viewBox="0 0 16 16" fill="currentColor" aria-hidden>
        <path d="M3 6v4h2.5L9 13V3L5.5 6H3zm9.5 2c0-1.3-.6-2.5-1.6-3.3l-.7.7c.8.6 1.3 1.6 1.3 2.6s-.5 2-1.3 2.6l.7.7c1-.8 1.6-2 1.6-3.3z" />
      </svg>
    </button>
  );
}

/* ═══════════════════════════════════════════════════════
   Example List
   ═══════════════════════════════════════════════════════ */

function ExampleList({ examples, label }: { examples: CardExample[]; label: string }) {
  if (!examples || examples.length === 0) return null;
  return (
    <div
      className="flashcard-theme-divider mt-4 w-full space-y-2 border-t pt-3 text-left"
      style={{ animation: "rs-flip-in 0.35s ease-out" }}
    >
      <p className="flashcard-theme-accent text-[11px] font-bold uppercase tracking-wider">
        {label}
      </p>
      <ul className="space-y-2">
        {examples.map((ex, i) => (
          <li key={i} className="flashcard-theme-divider rounded-xl border px-3 py-2 text-sm">
            <p className="font-semibold text-[var(--flashcard-foreground)]" lang="ja">
              {ex.japaneseText}
            </p>
            {ex.reading ? (
              <p className="flashcard-theme-muted text-xs" lang="ja">
                {ex.reading}
              </p>
            ) : null}
            {ex.translationVi ? (
              <p className="flashcard-theme-muted mt-1 text-xs">{ex.translationVi}</p>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   Card wrapper (shared dark card shell)
   ═══════════════════════════════════════════════════════ */

function ReviewCard({
  children,
  cardStyle
}: {
  children: React.ReactNode;
  cardStyle?: FlashcardThemeConfig | null;
}) {
  // The theme font (often a serif) is meant for Japanese; Vietnamese and English text on the
  // card keeps the app font (report #65).
  const { fontFamily, ...themeCss } = flashcardThemeCss(cardStyle);
  return (
    <div
      className="flashcard-theme-surface flashcard-review-card relative mx-auto w-full max-w-lg select-none overflow-hidden rounded-3xl border p-3 shadow-2xl sm:p-4"
      data-review-card=""
      style={
        {
          ...themeCss,
          "--flashcard-ja-font": fontFamily,
          animation: "rs-card-enter 0.4s ease-out",
          animationFillMode: "both"
        } as React.CSSProperties
      }
    >
      <div className="flashcard-theme-content rounded-[calc(var(--radius-xl)-2px)] border p-5 sm:p-7">
        {children}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   Flip Mode
   ═══════════════════════════════════════════════════════ */

function FlipReview({
  card,
  labels,
  flipped,
  cardStyle,
  onFlip
}: {
  card: DueCard;
  labels: ReviewSessionLabels;
  flipped: boolean;
  cardStyle?: FlashcardThemeConfig | null;
  onFlip: () => void;
}) {
  const audioUrl = card.primaryAudio?.readUrl ?? null;
  const ttsText = card.card.reading ?? card.card.frontText;
  // The front asks the learner to recall the reading, so it stays hidden until they flip
  // or ask for it (report #61).
  const [readingShown, setReadingShown] = useState(false);
  const showReading = flipped || readingShown;
  return (
    <ReviewCard cardStyle={cardStyle}>
      <div className="min-h-[200px] flex flex-col items-center justify-center gap-3 text-center">
        {card.primaryImage?.readUrl ? (
          <CardImage
            image={card.primaryImage}
            alt={card.card.frontText}
            onFlip={onFlip}
            flipLabel={flipped ? labels.flipPrompt : labels.tapToReveal}
          />
        ) : null}
        <button
          aria-label={flipped ? labels.flipPrompt : labels.tapToReveal}
          aria-pressed={flipped}
          className="flashcard-theme-focus w-full rounded-2xl px-2 py-3 outline-none transition-opacity hover:opacity-90"
          onClick={onFlip}
          type="button"
        >
          <p className="flashcard-theme-primary font-black" lang="ja">
            {card.card.frontText}
          </p>
          {card.card.reading && showReading ? (
            <p className="flashcard-theme-muted mt-2 text-lg font-medium" lang="ja">
              {card.card.reading}
            </p>
          ) : null}

          {!flipped ? (
            <p className="flashcard-theme-muted mt-5 text-sm font-semibold">{labels.tapToReveal}</p>
          ) : (
            <div
              aria-live="polite"
              className="flashcard-theme-divider mt-6 w-full border-t pt-6"
              style={{ animation: "rs-flip-in 0.35s ease-out" }}
            >
              <p className="flashcard-theme-accent text-sm font-semibold uppercase tracking-wider">
                {labels.correctAnswer}
              </p>
              <p className="flashcard-theme-answer mt-2 font-bold">{card.card.backText}</p>
              <ExampleList examples={card.examples ?? []} label={labels.examplesLabel} />
            </div>
          )}
        </button>
        <div className="flex items-center gap-3">
          {card.card.reading && !showReading ? (
            <button
              className="flashcard-theme-control flashcard-theme-focus min-h-11 rounded-xl border px-4 py-2 text-sm font-semibold outline-none transition-opacity hover:opacity-90"
              onClick={() => setReadingShown(true)}
              type="button"
            >
              {labels.showReading ?? labels.reading}
            </button>
          ) : null}
          <AudioButton audioUrl={audioUrl} ttsText={ttsText} label={labels.playAudio} />
        </div>
      </div>
    </ReviewCard>
  );
}

/* ═══════════════════════════════════════════════════════
   Type Mode
   ═══════════════════════════════════════════════════════ */

function TypeReview({
  card,
  labels,
  revealed,
  cardStyle,
  onReveal
}: {
  card: DueCard;
  labels: ReviewSessionLabels;
  revealed: boolean;
  cardStyle?: FlashcardThemeConfig | null;
  onReveal: (typed: string, grade: Grade) => void;
}) {
  const [input, setInput] = useState("");
  const [grade, setGrade] = useState<Grade | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // After checking, focus the result instead of letting it fall on a rating button, so
  // the Enter that submitted the answer cannot also rate the card (report #60).
  useEffect(() => {
    if (revealed) resultRef.current?.focus();
  }, [revealed]);

  const submit = () => {
    const g = gradeTyped(input, card.card.backText, card.card.reading);
    setGrade(g);
    onReveal(input.trim(), g);
  };

  const gradeIcon = grade === "correct" ? "✓" : grade === "almost" ? "≈" : "×";
  const gradeLabel =
    grade === "correct" ? labels.correct : grade === "almost" ? labels.almost : labels.incorrect;
  const audioUrl = card.primaryAudio?.readUrl ?? null;
  const ttsText = card.card.reading ?? card.card.frontText;

  return (
    <ReviewCard cardStyle={cardStyle}>
      <div className="min-h-[200px] flex flex-col items-center justify-center gap-3 text-center">
        {card.primaryImage?.readUrl ? (
          <CardImage image={card.primaryImage} alt={card.card.frontText} />
        ) : null}
        <p className="flashcard-theme-primary font-black" lang="ja">
          {card.card.frontText}
        </p>
        {/* Reading + audio hidden until revealed — would leak the answer */}
        {revealed && card.card.reading ? (
          <div className="flex items-center gap-3">
            <p className="flashcard-theme-muted text-lg font-medium" lang="ja">
              {card.card.reading}
            </p>
            <AudioButton audioUrl={audioUrl} ttsText={ttsText} label={labels.playAudio} />
          </div>
        ) : null}

        {!revealed ? (
          <div className="mt-6 flex w-full max-w-xs flex-col gap-3">
            <label
              className="flashcard-theme-muted text-sm font-semibold"
              data-type-prompt=""
              htmlFor="rs-type-input"
            >
              {labels.typePrompt}
            </label>
            <input
              ref={inputRef}
              id="rs-type-input"
              className="flashcard-theme-control flashcard-theme-focus min-h-11 rounded-xl border px-4 py-3 text-center text-lg font-semibold outline-none placeholder:opacity-60"
              placeholder={labels.typePlaceholder}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  submit();
                }
              }}
            />
            <button
              className="flashcard-theme-control flashcard-theme-focus min-h-11 rounded-xl border px-6 py-2.5 text-sm font-bold outline-none transition-opacity hover:opacity-90"
              onClick={submit}
              type="button"
            >
              {labels.typeSubmit}
            </button>
          </div>
        ) : (
          <div
            ref={resultRef}
            aria-live="polite"
            className="flashcard-theme-divider mt-6 w-full space-y-3 border-t pt-6 outline-none"
            data-review-result=""
            style={{ animation: "rs-flip-in 0.35s ease-out" }}
            tabIndex={-1}
          >
            {grade ? (
              <p className="text-base font-bold text-[var(--flashcard-foreground)]">
                <span aria-hidden>{gradeIcon} </span>
                {gradeLabel}
              </p>
            ) : null}
            {input ? (
              <p className="flashcard-theme-muted text-base">
                <span>{labels.yourAnswer}: </span>
                <span className="font-semibold text-[var(--flashcard-foreground)]">{input}</span>
              </p>
            ) : null}
            <p className="flashcard-theme-accent text-sm font-semibold uppercase tracking-wider">
              {labels.correctAnswer}
            </p>
            <p className="flashcard-theme-answer font-bold">{card.card.backText}</p>
            <ExampleList examples={card.examples ?? []} label={labels.examplesLabel} />
          </div>
        )}
      </div>
    </ReviewCard>
  );
}

/* ═══════════════════════════════════════════════════════
   Match Mode
   ═══════════════════════════════════════════════════════ */

function MatchReview({
  card,
  options,
  labels,
  cardStyle,
  onAnswer
}: {
  card: DueCard;
  options: string[];
  labels: ReviewSessionLabels;
  cardStyle?: FlashcardThemeConfig | null;
  onAnswer: (correct: boolean, elapsedMs: number) => void;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const startRef = useRef<number>(Date.now());
  const correct = card.card.backText.trim();
  const isCorrect = selected === correct;

  const handleSelect = (opt: string) => {
    if (selected) return;
    setSelected(opt);
    onAnswer(opt === correct, Date.now() - startRef.current);
  };

  const audioUrl = card.primaryAudio?.readUrl ?? null;
  const ttsText = card.card.reading ?? card.card.frontText;

  return (
    <ReviewCard cardStyle={cardStyle}>
      <div className="min-h-[200px] flex flex-col items-center justify-center gap-3 text-center">
        {card.primaryImage?.readUrl ? (
          <CardImage image={card.primaryImage} alt={card.card.frontText} />
        ) : null}
        <p className="flashcard-theme-muted text-sm font-semibold uppercase tracking-wider">
          {labels.matchPrompt}
        </p>
        <p className="flashcard-theme-primary font-black" lang="ja">
          {card.card.frontText}
        </p>
        {/* Reading visible on front for match mode — recognition task, not recall */}
        <div className="flex items-center gap-3">
          {card.card.reading ? (
            <p className="flashcard-theme-muted text-lg font-medium" lang="ja">
              {card.card.reading}
            </p>
          ) : null}
          <AudioButton audioUrl={audioUrl} ttsText={ttsText} label={labels.playAudio} />
        </div>

        {options.length === 0 ? (
          <p className="mt-6 text-sm font-medium text-white/50">{labels.loadingCards}</p>
        ) : (
          <div className="mt-6 grid w-full max-w-sm grid-cols-1 gap-2.5 sm:grid-cols-2">
            {options.map((opt, i) => {
              let stateClass = "flashcard-theme-control hover:opacity-90";
              if (selected) {
                if (opt === correct) stateClass = "border-success bg-success-soft text-success";
                else if (opt === selected) stateClass = "border-danger bg-danger-soft text-danger";
                else stateClass = "flashcard-theme-control opacity-45";
              }
              const stateIcon =
                selected && opt === correct ? "✓ " : selected && opt === selected ? "× " : "";
              return (
                <button
                  key={`${opt}-${i}`}
                  className={`flashcard-theme-focus min-h-11 rounded-xl border px-4 py-3 text-sm font-semibold outline-none transition-all ${stateClass}`}
                  onClick={() => handleSelect(opt)}
                  disabled={selected !== null}
                  type="button"
                >
                  <span aria-hidden>{stateIcon}</span>
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {selected ? (
          <>
            <p
              className="mt-3 text-sm font-bold text-[var(--flashcard-foreground)]"
              style={{ animation: "rs-flip-in 0.25s ease-out" }}
            >
              <span aria-hidden>{isCorrect ? "✓ " : "× "}</span>
              {isCorrect ? labels.correct : labels.incorrect}
            </p>
            <ExampleList examples={card.examples ?? []} label={labels.examplesLabel} />
          </>
        ) : null}
      </div>
    </ReviewCard>
  );
}

/* ═══════════════════════════════════════════════════════
   Rating Buttons
   ═══════════════════════════════════════════════════════ */

function RatingButtons({
  labels,
  onRate,
  suggested,
  intervals
}: {
  labels: ReviewSessionLabels;
  onRate: (r: Rating) => void;
  suggested?: Rating | null;
  intervals?: Partial<Record<Rating, number>> | null;
}) {
  const ring = (r: Rating) =>
    suggested === r ? "ring-2 ring-white/70 ring-offset-2 ring-offset-transparent" : "";
  const when = (r: Rating) => {
    const days = intervals?.[r];
    if (typeof days !== "number" || !Number.isFinite(days) || days <= 0) return null;
    return (
      <span className="mt-0.5 block text-xs font-semibold opacity-75" data-rating-interval={r}>
        {formatInterval(days, labels)}
      </span>
    );
  };
  return (
    <div
      className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
      style={{ animation: "rs-card-enter 0.3s ease-out 0.1s both" }}
    >
      <button
        className={`min-w-[72px] rounded-2xl border border-red-400/30 bg-red-500/15 px-4 py-3 text-sm font-bold text-red-300 transition hover:bg-red-500/25 ${ring("again")}`}
        onClick={() => onRate("again")}
        type="button"
      >
        {labels.again} 😅
        {when("again")}
      </button>
      <button
        className={`min-w-[72px] rounded-2xl border border-amber-400/30 bg-amber-500/15 px-4 py-3 text-sm font-bold text-amber-300 transition hover:bg-amber-500/25 ${ring("hard")}`}
        onClick={() => onRate("hard")}
        type="button"
      >
        {labels.hard} 🤔
        {when("hard")}
      </button>
      <button
        className={`min-w-[72px] rounded-2xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-3 text-sm font-bold text-emerald-300 transition hover:bg-emerald-500/25 ${ring("good")}`}
        onClick={() => onRate("good")}
        type="button"
      >
        {labels.good} 👍
        {when("good")}
      </button>
      <button
        className={`min-w-[72px] rounded-2xl border border-sky-400/30 bg-sky-500/15 px-4 py-3 text-sm font-bold text-sky-300 transition hover:bg-sky-500/25 ${ring("easy")}`}
        onClick={() => onRate("easy")}
        type="button"
      >
        {labels.easy} ✨{when("easy")}
      </button>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   Entry Screen
   ═══════════════════════════════════════════════════════ */

function EntryScreen({
  dueCount,
  labels,
  locale,
  onStart,
  onExit
}: {
  dueCount: number;
  labels: ReviewSessionLabels;
  locale: string;
  onStart: () => void;
  onExit: () => void;
}) {
  const hasCards = dueCount > 0;
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 px-4 text-center">
      <div
        className={`flex h-28 w-28 items-center justify-center rounded-full ${
          hasCards ? "bg-emerald-500/15 shadow-lg shadow-emerald-500/10" : "bg-white/10"
        }`}
        style={hasCards ? { animation: "rs-glow-pulse 3s ease-in-out infinite" } : undefined}
      >
        <span className="text-6xl" aria-hidden>
          {hasCards ? "🧠" : "📚"}
        </span>
      </div>

      <div className="max-w-md">
        <h2 className="text-3xl font-black text-white sm:text-4xl">
          {hasCards ? labels.entryTitle : (labels.emptyDueTitle ?? "No cards due right now")}
        </h2>
        <p className="mt-3 text-lg text-white/60">
          {hasCards
            ? labels.entrySubtitle.replace("{n}", String(dueCount))
            : (labels.emptyDueDesc ?? labels.noCardsDesc)}
        </p>
      </div>

      {hasCards ? (
        <button
          className="rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-10 py-4 text-lg font-black text-white shadow-xl shadow-emerald-500/25 transition-all hover:scale-105 hover:shadow-emerald-500/40 active:scale-[0.98]"
          onClick={onStart}
          type="button"
        >
          {labels.startSession} →
        </button>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-white px-7 py-3 text-sm font-black text-slate-900 transition hover:bg-white/90"
            href={`/${locale}/search`}
          >
            {labels.emptyDueCtaSearch ?? "Add cards from Search"}
          </Link>
          <button
            className="inline-flex min-h-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 px-7 py-3 text-sm font-bold text-white transition hover:bg-white/15"
            onClick={onExit}
            type="button"
          >
            {labels.emptyDueCtaDecks ?? labels.backToLibrary}
          </button>
        </div>
      )}

      {hasCards ? (
        <button
          className="text-sm font-semibold text-white/40 underline-offset-4 transition hover:text-white/60 hover:underline"
          onClick={onExit}
          type="button"
        >
          {labels.exitSession}
        </button>
      ) : null}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   Summary Screen
   ═══════════════════════════════════════════════════════ */

function SummaryScreen({
  stats,
  labels,
  studyFocus = false,
  onReviewMore,
  onExit
}: {
  stats: Stats;
  labels: ReviewSessionLabels;
  studyFocus?: boolean;
  onReviewMore: () => void;
  onExit: () => void;
}) {
  const elapsed = Date.now() - stats.startTime;
  // good + easy both count as correct recall for accuracy
  const accuracy =
    stats.total > 0 ? Math.round(((stats.good + stats.easy) / stats.total) * 100) : 0;
  const showConfetti = accuracy >= 70 && !studyFocus;

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center gap-8 px-4 text-center">
      {showConfetti ? <Confetti /> : null}

      <div>
        <h2 className="text-3xl font-black text-white sm:text-4xl">{labels.summaryTitle} 🎉</h2>
        <p className="mt-2 text-lg text-white/60">{labels.summaryGreat}</p>
      </div>

      <div className="grid w-full max-w-md grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { value: String(stats.total), label: labels.summaryCards, color: "text-white" },
          {
            value: `${accuracy}%`,
            label: labels.summaryAccuracy,
            color: accuracy >= 70 ? "text-emerald-400" : "text-amber-400"
          },
          { value: `x${stats.maxCombo}`, label: labels.summaryCombo, color: "text-amber-400" },
          { value: formatTime(elapsed), label: labels.summaryTime, color: "text-white/80" }
        ].map((s) => (
          <div
            key={s.label}
            className="flex flex-col items-center gap-1 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
          >
            <span className={`text-2xl font-black tabular-nums ${s.color}`}>{s.value}</span>
            <span className="text-xs font-semibold text-white/40">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Rating breakdown bar */}
      {stats.total > 0 ? (
        <div className="flex w-full max-w-xs gap-1 overflow-hidden rounded-full">
          {stats.easy > 0 ? (
            <div
              className="h-2.5 bg-sky-500 transition-all"
              style={{ width: `${(stats.easy / stats.total) * 100}%` }}
            />
          ) : null}
          {stats.good > 0 ? (
            <div
              className="h-2.5 bg-emerald-500 transition-all"
              style={{ width: `${(stats.good / stats.total) * 100}%` }}
            />
          ) : null}
          {stats.hard > 0 ? (
            <div
              className="h-2.5 bg-amber-500 transition-all"
              style={{ width: `${(stats.hard / stats.total) * 100}%` }}
            />
          ) : null}
          {stats.again > 0 ? (
            <div
              className="h-2.5 bg-red-500 transition-all"
              style={{ width: `${(stats.again / stats.total) * 100}%` }}
            />
          ) : null}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          className="rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-8 py-3.5 text-base font-bold text-white shadow-lg transition hover:scale-105 active:scale-[0.98]"
          onClick={onReviewMore}
          type="button"
        >
          {labels.reviewMore}
        </button>
        <button
          className="rounded-2xl border border-white/15 bg-white/[0.06] px-8 py-3.5 text-base font-bold text-white/70 transition hover:bg-white/10"
          onClick={onExit}
          type="button"
        >
          {labels.backToLibrary}
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   Main: ReviewSession
   ═══════════════════════════════════════════════════════ */

interface PendingReview {
  card: DueCard;
  rating: Rating;
  elapsedMs: number;
  idx: number;
  mode: Mode;
  stats: Stats;
  combo: number;
}

/** How long the last rating can be undone before it is sent (report #57). */
const UNDO_WINDOW_MS = 10_000;

export function ReviewSession({
  labels,
  locale,
  scopeDeckId,
  styleConfig,
  autoStart = false,
  onExit
}: {
  labels: ReviewSessionLabels;
  locale: string;
  scopeDeckId?: string | null;
  styleConfig?: FlashcardThemeConfig | null;
  /** Skip the entry screen when the learner already pressed a start button (report #54). */
  autoStart?: boolean;
  onExit: () => void;
}) {
  const { userId } = useGoAuth();
  const { focused: studyFocus, toggle: toggleStudyFocus } = useStudyFocusMode();

  const [phase, setPhase] = useState<Phase>("loading");
  const [error, setError] = useState<string | null>(null);
  const [cards, setCards] = useState<DueCard[]>([]);
  const [totalDue, setTotalDue] = useState(0);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [mode, setMode] = useState<Mode>("flip");
  const [flipped, setFlipped] = useState(false);
  const [typeRevealed, setTypeRevealed] = useState(false);
  const [typeGrade, setTypeGrade] = useState<Grade | null>(null);
  const [matchOptions, setMatchOptions] = useState<string[]>([]);
  const [matchAnswered, setMatchAnswered] = useState<{
    correct: boolean;
    elapsedMs: number;
  } | null>(null);
  const [combo, setCombo] = useState(0);
  const [stats, setStats] = useState<Stats>({
    total: 0,
    good: 0,
    hard: 0,
    again: 0,
    easy: 0,
    maxCombo: 0,
    startTime: Date.now()
  });
  // Track reviewed card ids so we don't re-rate
  const reviewedIds = useRef(new Set<string>());
  // When current card was first shown (for elapsedMs tracking)
  const cardStartRef = useRef<number>(Date.now());

  // Ensure CSS keyframes are injected
  useEffect(() => {
    ensureKeyframes();
  }, []);

  // The session covers the whole screen, so the page behind it must not scroll (report #64).
  useEffect(() => {
    const body = document.body;
    const html = document.documentElement;
    const previous = { body: body.style.overflow, html: html.style.overflow };
    body.style.overflow = "hidden";
    html.style.overflow = "hidden";
    return () => {
      body.style.overflow = previous.body;
      html.style.overflow = previous.html;
    };
  }, []);

  /* ── Fetch due cards ── */
  const fetchCards = useCallback(async () => {
    if (!userId) return [];
    const params = new URLSearchParams({ limit: "50", userId });
    if (scopeDeckId) params.set("deckId", scopeDeckId);
    const res = await learnerApiFetch(`/api/flashcards/reviews/due?${params.toString()}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as DueCard[];
    return Array.isArray(data) ? data : [];
  }, [userId, scopeDeckId]);

  /* ── Fetch distractors from backend (full deck pool, same sourceType) ── */
  const fetchDistractors = useCallback(
    async (card: DueCard): Promise<string[]> => {
      if (!userId) return [];
      try {
        const params = new URLSearchParams({ n: "3", userId });
        const res = await learnerApiFetch(
          `/api/flashcards/reviews/${card.id}/distractors?${params.toString()}`
        );
        if (!res.ok) return [];
        const data = (await res.json()) as { items?: string[] };
        return Array.isArray(data.items) ? data.items : [];
      } catch {
        return [];
      }
    },
    [userId]
  );

  /* ── Setup a card slot: reset per-card state, fetch options if match mode ── */
  const setupEpochRef = useRef(0);
  const setupCard = useCallback(
    async (card: DueCard, m: Mode) => {
      const epoch = ++setupEpochRef.current;
      setMode(m);
      setFlipped(false);
      setTypeRevealed(false);
      setTypeGrade(null);
      setMatchAnswered(null);
      setMatchOptions([]);
      cardStartRef.current = Date.now();
      if (m === "match") {
        const distractors = await fetchDistractors(card);
        if (setupEpochRef.current !== epoch) return;
        const opts = buildOptions(card.card.backText, distractors);
        if (opts.length < 2) {
          setMode("flip");
          setMatchOptions([]);
          return;
        }
        setMatchOptions(opts);
      }
    },
    [fetchDistractors]
  );

  /* ── Initial load ── */
  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    setPhase("loading");
    fetchCards()
      .then((loaded) => {
        if (cancelled) return;
        // Filter out any already-reviewed cards
        const fresh = loaded.filter((c) => !reviewedIds.current.has(c.id));
        setCards(fresh);
        setTotalDue(fresh.length);
        setPhase("entry");
      })
      .catch(() => {
        if (!cancelled) setError(labels.errorLoading);
        setPhase("entry");
      });
    return () => {
      cancelled = true;
    };
  }, [userId, fetchCards, labels.errorLoading]);

  /* ── Opened from a start button: go straight to the first card (report #54) ── */
  const autoStartedRef = useRef(false);

  /* ── Start session ── */
  const startSession = useCallback(() => {
    if (cards.length === 0) return;
    const first = cards[0];
    const m = pickMode(0, (first.state as CardState) ?? "review");
    setCurrentIdx(0);
    setStats({ total: 0, good: 0, hard: 0, again: 0, easy: 0, maxCombo: 0, startTime: Date.now() });
    setCombo(0);
    setPhase("review");
    void setupCard(first, m);
  }, [cards, setupCard]);

  /* ── Send a rating to the backend (with offline fallback) ── */
  const sendReview = useCallback(
    async (card: DueCard, rating: Rating, elapsedMs: number) => {
      if (!userId) return;
      const payload = { elapsedMs, rating, userId };
      try {
        const res = await learnerApiFetch(`/api/flashcards/reviews/${card.id}`, {
          body: JSON.stringify(payload),
          headers: { "Content-Type": "application/json" },
          method: "POST"
        });
        if (!res.ok) throw new Error("submit-fail");
      } catch {
        try {
          await enqueueReview({
            clientMutationId: `${card.id}-${Date.now()}`,
            elapsedMs,
            rating,
            userId,
            userFlashcardId: card.id
          });
        } catch {
          /* best effort */
        }
      }
    },
    [userId]
  );
  const sendReviewRef = useRef(sendReview);
  sendReviewRef.current = sendReview;

  /* ── Undo: the last rating waits a moment before it is sent (report #57) ── */
  const pendingRef = useRef<PendingReview | null>(null);
  const undoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [undoAvailable, setUndoAvailable] = useState(false);

  const flushPending = useCallback(async () => {
    const pending = pendingRef.current;
    if (undoTimerRef.current) {
      clearTimeout(undoTimerRef.current);
      undoTimerRef.current = null;
    }
    if (!pending) return;
    pendingRef.current = null;
    setUndoAvailable(false);
    await sendReviewRef.current(pending.card, pending.rating, pending.elapsedMs);
  }, []);

  // Never lose a waiting rating when the session closes or the page goes away.
  useEffect(() => {
    const flushNow = () => {
      const pending = pendingRef.current;
      if (!pending) return;
      pendingRef.current = null;
      void sendReviewRef.current(pending.card, pending.rating, pending.elapsedMs);
    };
    window.addEventListener("pagehide", flushNow);
    return () => {
      window.removeEventListener("pagehide", flushNow);
      if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
      flushNow();
    };
  }, []);

  /* ── Submit rating ── */
  const submitRating = useCallback(
    async (rating: Rating) => {
      const card = cards[currentIdx];
      if (!card || !userId) return;
      const elapsedMs = Date.now() - cardStartRef.current;

      // A wrong typed or picked answer breaks the streak whatever the self-rating (report #66).
      const answeredWrong =
        (mode === "type" && typeGrade === "wrong") ||
        (mode === "match" && matchAnswered !== null && !matchAnswered.correct);
      const nextCombo =
        answeredWrong || rating === "again"
          ? 0
          : rating === "good" || rating === "easy"
            ? combo + 1
            : combo;
      const previousStats = stats;
      const previousCombo = combo;
      setStats((prev) => ({
        ...prev,
        total: prev.total + 1,
        [rating]: prev[rating] + 1,
        maxCombo: Math.max(prev.maxCombo, nextCombo)
      }));
      setCombo(nextCombo);

      // Mark as reviewed
      reviewedIds.current.add(card.id);

      // The previous rating can no longer be undone once the next card is rated.
      await flushPending();

      // Move to next card or load more
      const nextIdx = currentIdx + 1;
      if (nextIdx >= cards.length) {
        // Last card of the batch: send now, the next batch must not include it again.
        await sendReview(card, rating, elapsedMs);
        try {
          const more = await fetchCards();
          const fresh = more.filter((c) => !reviewedIds.current.has(c.id));
          if (fresh.length > 0) {
            setCards(fresh);
            setCurrentIdx(0);
            const m = pickMode(0, (fresh[0].state as CardState) ?? "review");
            await setupCard(fresh[0], m);
          } else {
            setPhase("summary");
          }
        } catch {
          setPhase("summary");
        }
      } else {
        pendingRef.current = {
          card,
          rating,
          elapsedMs,
          idx: currentIdx,
          mode,
          stats: previousStats,
          combo: previousCombo
        };
        setUndoAvailable(true);
        undoTimerRef.current = setTimeout(() => void flushPending(), UNDO_WINDOW_MS);
        setCurrentIdx(nextIdx);
        const next = cards[nextIdx];
        const m = pickMode(nextIdx, (next.state as CardState) ?? "review");
        await setupCard(next, m);
      }
    },
    [
      cards,
      currentIdx,
      userId,
      mode,
      typeGrade,
      matchAnswered,
      combo,
      stats,
      flushPending,
      sendReview,
      fetchCards,
      setupCard
    ]
  );

  const undoLastRating = useCallback(() => {
    const pending = pendingRef.current;
    if (!pending) return;
    if (undoTimerRef.current) {
      clearTimeout(undoTimerRef.current);
      undoTimerRef.current = null;
    }
    pendingRef.current = null;
    setUndoAvailable(false);
    reviewedIds.current.delete(pending.card.id);
    setStats(pending.stats);
    setCombo(pending.combo);
    setCurrentIdx(pending.idx);
    void setupCard(pending.card, pending.mode);
  }, [setupCard]);

  /* ── Leaving mid-session shows what was done first (report #62) ── */
  const exitSession = useCallback(async () => {
    await flushPending();
    if (phase === "review" && stats.total > 0) {
      setPhase("summary");
      return;
    }
    onExit();
  }, [flushPending, phase, stats.total, onExit]);

  useEffect(() => {
    if (!autoStart || autoStartedRef.current || phase !== "entry" || error) return;
    if (cards.length === 0) return;
    autoStartedRef.current = true;
    startSession();
  }, [autoStart, phase, error, cards.length, startSession]);

  /* ── Keyboard shortcuts ── */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLButtonElement ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      )
        return;

      if (e.key === "Escape") {
        void exitSession();
        return;
      }

      if (phase !== "review") return;

      const card = cards[currentIdx];
      if (!card) return;

      const rate = (key: string) => {
        if (key === "1") void submitRating("again");
        else if (key === "2") void submitRating("hard");
        else if (key === "3") void submitRating("good");
        else if (key === "4") void submitRating("easy");
      };

      if (mode === "flip") {
        if (!flipped && (e.key === " " || e.key === "Enter")) {
          e.preventDefault();
          setFlipped(true);
          return;
        }
        if (flipped) rate(e.key);
      }
      if (mode === "type" && typeRevealed) rate(e.key);
      if (mode === "match" && matchAnswered) rate(e.key);
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [
    phase,
    mode,
    flipped,
    typeRevealed,
    matchAnswered,
    cards,
    currentIdx,
    submitRating,
    exitSession
  ]);

  /* ── Touch swipe (flip mode) ── */
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, []);
  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (!touchStart.current || !flipped || mode !== "flip") return;
      const dx = e.changedTouches[0].clientX - touchStart.current.x;
      const dy = e.changedTouches[0].clientY - touchStart.current.y;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        void submitRating(dx > 0 ? "good" : "again");
      }
      touchStart.current = null;
    },
    [flipped, mode, submitRating]
  );

  /* ── Review more (after summary) ── */
  const reviewMore = useCallback(async () => {
    setPhase("loading");
    try {
      const more = await fetchCards();
      const fresh = more.filter((c) => !reviewedIds.current.has(c.id));
      setCards(fresh);
      setTotalDue(fresh.length);
      if (fresh.length > 0) {
        startSession();
      } else {
        setPhase("entry");
      }
    } catch {
      setPhase("entry");
    }
  }, [fetchCards, startSession]);

  /* ── Render ── */
  const currentCard = cards[currentIdx] ?? null;
  const batchProgress = cards.length > 0 ? ((currentIdx + 1) / cards.length) * 100 : 0;
  const showRating =
    (mode === "flip" && flipped) ||
    (mode === "type" && typeRevealed) ||
    (mode === "match" && matchAnswered !== null);

  // Suggested rating for highlight ring on RatingButtons
  let suggestedRating: Rating | null = null;
  if (mode === "type" && typeRevealed && typeGrade) {
    suggestedRating = gradeToRating(typeGrade);
  } else if (mode === "match" && matchAnswered) {
    if (!matchAnswered.correct) suggestedRating = "again";
    else if (matchAnswered.elapsedMs <= 3000) suggestedRating = "good";
    else suggestedRating = "hard";
  }

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A]"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Loading */}
      {phase === "loading" ? (
        <div className="flex flex-1 items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-400/30 border-t-emerald-400" />
            <p className="text-sm font-semibold text-white/50">{labels.loadingCards}</p>
          </div>
        </div>
      ) : null}

      {/* Error */}
      {error && phase !== "loading" ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4">
          <p className="text-white/60">{error}</p>
          <button
            className="rounded-xl bg-white/10 px-6 py-2 text-sm font-bold text-white"
            onClick={() => {
              setError(null);
              setPhase("loading");
              void fetchCards()
                .then((loaded) => {
                  setCards(loaded);
                  setTotalDue(loaded.length);
                  setPhase("entry");
                })
                .catch(() => {
                  setError(labels.errorLoading);
                  setPhase("entry");
                });
            }}
            type="button"
          >
            {labels.retry}
          </button>
        </div>
      ) : null}

      {/* Entry */}
      {phase === "entry" && !error ? (
        <EntryScreen
          dueCount={totalDue}
          labels={labels}
          locale={locale}
          onStart={startSession}
          onExit={onExit}
        />
      ) : null}

      {/* Review */}
      {phase === "review" && currentCard ? (
        <>
          {/* Top bar */}
          <header className="flex items-center justify-between px-4 py-3 sm:px-6">
            <div className="flex items-center gap-1">
              <button
                className="flex h-10 w-10 items-center justify-center rounded-full text-white/40 transition hover:bg-white/10 hover:text-white"
                onClick={() => void exitSession()}
                type="button"
                aria-label={labels.exitSession}
              >
                <svg
                  width={20}
                  height={20}
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                >
                  <path d="M5 5l10 10M15 5L5 15" />
                </svg>
              </button>
              {undoAvailable ? (
                <button
                  className="flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-white/60 transition hover:bg-white/10 hover:text-white"
                  data-review-undo=""
                  onClick={undoLastRating}
                  type="button"
                >
                  <span aria-hidden>↶</span>
                  {labels.undo ?? "Undo"}
                </button>
              ) : null}
            </div>

            <div className="flex items-center gap-2">
              <ProgressRing
                value={batchProgress}
                size={44}
                label={`${currentIdx + 1} / ${cards.length}`}
              />
            </div>

            <div className="flex items-center gap-2">
              {!studyFocus ? <ComboDisplay combo={combo} /> : null}
              <StudyFocusToggle
                focused={studyFocus}
                label={labels.focusMode ?? "Tập trung"}
                onToggle={toggleStudyFocus}
                variant="overlay"
              />
            </div>
          </header>

          {/* Card area */}
          <div
            className="flex flex-1 flex-col items-center justify-center px-4 pb-4"
            key={`${currentCard.id}-${mode}`}
          >
            {mode === "flip" ? (
              <FlipReview
                card={currentCard}
                labels={labels}
                flipped={flipped}
                cardStyle={styleConfig}
                onFlip={() => setFlipped(true)}
              />
            ) : mode === "type" ? (
              <TypeReview
                card={currentCard}
                labels={labels}
                revealed={typeRevealed}
                cardStyle={styleConfig}
                onReveal={(_typed, g) => {
                  setTypeGrade(g);
                  setTypeRevealed(true);
                }}
              />
            ) : mode === "match" ? (
              <MatchReview
                card={currentCard}
                options={matchOptions}
                labels={labels}
                cardStyle={styleConfig}
                onAnswer={(correct, elapsedMs) => setMatchAnswered({ correct, elapsedMs })}
              />
            ) : null}

            {/* Rating buttons (after reveal/answer) */}
            {showRating ? (
              <RatingButtons
                labels={labels}
                onRate={(r) => void submitRating(r)}
                suggested={suggestedRating}
                intervals={currentCard.nextIntervalDays}
              />
            ) : null}
          </div>

          {/* Bottom hint */}
          {!studyFocus ? (
            <footer className="pb-4 text-center sm:pb-6" data-study-ambient="keyboard-hint">
              <p className="text-xs text-white/25">
                {mode === "type"
                  ? (labels.keyboardHintType ?? labels.keyboardHint)
                  : mode === "match"
                    ? (labels.keyboardHintMatch ?? labels.keyboardHint)
                    : labels.keyboardHint}
              </p>
            </footer>
          ) : null}
        </>
      ) : null}

      {/* Summary */}
      {phase === "summary" ? (
        <SummaryScreen
          stats={stats}
          labels={labels}
          studyFocus={studyFocus}
          onReviewMore={() => void reviewMore()}
          onExit={() => void flushPending().then(onExit)}
        />
      ) : null}
    </div>
  );
}
