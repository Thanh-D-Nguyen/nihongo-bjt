"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { claimPlayback, local, releasePlayback } from "../../../../../_components/study-media";
import { cancelJapaneseSpeech, speakJapanese } from "../../../../../../../lib/japanese-speech";
import type { Example } from "./lesson-practice";

/** One turn of a pilot lesson dialogue (lessonContent.dialogue, WEB-648). */
export type DialogueTurn = {
  speakerJa: string;
  speakerVi?: string;
  voice?: "female" | "male";
  japanese: string;
  vietnamese: string;
  /** Kana of the whole turn, shown by the furigana toggle. */
  reading?: string;
  audioUrl?: string | null;
};

const control =
  "min-h-11 rounded-xl px-3 text-sm font-semibold text-accent hover:bg-accent/10 aria-pressed:bg-accent/10";

// Same rule as lessonSpeakerPrefix in apps/api-go/internal/ttsaudio/lesson.go:
// a 1–12 character label without whitespace or punctuation, then "：" or ":".
// "件名：" is read content, and the "10" of "10:30" is a clock hour.
const SPEAKER = /^([^\t\n\f\r ：:。、！？]{1,12})[：:]\s*/u;

export function splitSpeaker(text: string): { speaker: string | null; script: string } {
  const match = SPEAKER.exec(text);
  if (!match || match[1] === "件名" || /^\d+$/u.test(match[1]))
    return { speaker: null, script: text };
  return { speaker: match[1], script: text.slice(match[0].length) };
}

const level = (levelCode: string) => levelCode.trim().toUpperCase();
// J1+ is above J1 and behaves like it everywhere.
const UPPER = new Set(["J3", "J2", "J1", "J1+"]);
const TOP = new Set(["J2", "J1", "J1+"]);

/** Dialogue and comparison Vietnamese start visible at J5–J4 and unknown levels. */
export function showsVietnameseByDefault(levelCode: string) {
  return !UPPER.has(level(levelCode));
}

/** The kana reading of a pilot turn starts visible at J5–J4 and unknown levels. */
export function showsReadingByDefault(levelCode: string) {
  return !UPPER.has(level(levelCode));
}

/** J2 and above keep explanatory Vietnamese (grammar notes, model answers) one tap away. */
export function collapsesVietnamese(levelCode: string) {
  return TOP.has(level(levelCode));
}

/** How much Vietnamese a practice question shows before the learner asks for it. */
export function activityVietnamese(levelCode: string): "full" | "explanation-hidden" | "hidden" {
  const code = level(levelCode);
  if (code === "J4" || code === "J3") return "explanation-hidden";
  if (TOP.has(code)) return "hidden";
  return "full";
}

/** Speak-back gap: the clip length when known, else ~0.18 s per character, 1.5–4 s. */
function gapMs(seconds: number, script: string) {
  const length = Number.isFinite(seconds) && seconds > 0 ? seconds : script.length * 0.18;
  return Math.min(4, Math.max(1.5, length)) * 1000;
}

type Line = {
  speaker: string;
  labelled: boolean;
  script: string;
  reading?: string;
  vietnamese: string;
  noteVi?: string;
  audioUrl?: string | null;
};

/**
 * Plays a lesson dialogue line by line. Regular lessons pass examples[0..1]
 * ("話者：…" lines); pilot lessons pass lessonContent.dialogue, which starts
 * blind (script and Vietnamese hidden) for listening first.
 */
export function LessonDialoguePlayer({
  examples,
  dialogue,
  levelCode,
  locale,
  testId = "lesson-dialogue"
}: {
  examples?: Example[];
  dialogue?: DialogueTurn[];
  levelCode: string;
  locale: string;
  testId?: string;
}) {
  const blind = dialogue !== undefined;
  const lines = useMemo<Line[]>(
    () =>
      dialogue
        ? dialogue.map((turn) => ({
            speaker: turn.speakerJa,
            labelled: true,
            script: turn.japanese,
            reading: turn.reading,
            vietnamese: turn.vietnamese,
            audioUrl: turn.audioUrl
          }))
        : (examples ?? []).map((example, index) => {
            const { speaker, script } = splitSpeaker(example.japanese);
            const fallback = index === 0 ? "A" : "B";
            return {
              ...example,
              script,
              labelled: speaker !== null,
              speaker: speaker ?? local(locale, "Người ", "Speaker ", "話者") + fallback
            };
          }),
    [dialogue, examples, locale]
  );
  const speakers = useMemo(() => [...new Set(lines.map((line) => line.speaker))], [lines]);
  const hasReading = lines.some((line) => line.reading);
  const [active, setActive] = useState<number | null>(null);
  const [gap, setGap] = useState<"shadow" | "turn" | null>(null);
  const [failed, setFailed] = useState(false);
  const [rate, setRate] = useState(1);
  const [showScript, setShowScript] = useState(!blind);
  const [showVi, setShowVi] = useState(() => !blind && showsVietnameseByDefault(levelCode));
  const [showReading, setShowReading] = useState(() => showsReadingByDefault(levelCode));
  const [shadowing, setShadowing] = useState(false);
  const [role, setRole] = useState<string | null>(null);
  // Every attempt gets its own media node: a finished or stopped clip is
  // retired (handlers removed, paused, its <audio> re-keyed), so a late ended
  // or error event of an old attempt can never drive a newer session.
  const [mediaKeys, setMediaKeys] = useState<number[]>([]);
  const audios = useRef<(HTMLAudioElement | null)[]>([]);
  const retired = useRef(new WeakSet<HTMLAudioElement>());
  const playing = useRef<{ index: number; audio: HTMLAudioElement } | null>(null);
  const speaking = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const busy = useRef(false);
  const rateRef = useRef(rate);
  const shadowingRef = useRef(shadowing);
  const roleRef = useRef(role);
  // Every play and stop starts a new session. Callbacks of an older session
  // (the "interrupted" error of cancelled speech, an aborted play(), a pending
  // gap) see a different id and do nothing.
  const session = useRef(0);

  const retire = useCallback((index: number, audio: HTMLAudioElement) => {
    audio.onended = null;
    audio.onerror = null;
    audio.pause();
    retired.current.add(audio);
    setMediaKeys((previous) => {
      const next = [...previous];
      next[index] = (next[index] ?? 0) + 1;
      return next;
    });
  }, []);

  const stop = useCallback(() => {
    session.current += 1;
    if (!busy.current) return;
    busy.current = false;
    clearTimeout(timer.current);
    const clip = playing.current;
    playing.current = null;
    if (clip) retire(clip.index, clip.audio);
    if (speaking.current) cancelJapaneseSpeech();
    speaking.current = false;
    setActive(null);
    setGap(null);
    releasePlayback(stop);
  }, [retire]);

  useEffect(() => stop, [stop]);
  useEffect(() => {
    rateRef.current = rate;
    if (playing.current) playing.current.audio.playbackRate = rate;
  }, [rate]);
  useEffect(() => {
    shadowingRef.current = shadowing;
  }, [shadowing]);
  useEffect(() => {
    roleRef.current = role;
  }, [role]);

  const play = useCallback(
    (order: number[], { rolePlay }: { rolePlay: boolean }) => {
      stop();
      setFailed(false);
      claimPlayback(stop);
      busy.current = true;
      const id = session.current;
      const wait = (kind: "shadow" | "turn", ms: number, then: () => void) => {
        setGap(kind);
        timer.current = setTimeout(() => {
          if (session.current !== id) return;
          setGap(null);
          then();
        }, ms);
      };
      const step = (position: number) => {
        if (session.current !== id) return;
        const index = order[position];
        if (index === undefined) return stop();
        const line = lines[index];
        const next = () => step(position + 1);
        setActive(index);
        // Role-play: the learner says this turn. No audio, a speak-back gap
        // estimated from its length, then the partner's turn.
        if (rolePlay && roleRef.current === line.speaker)
          return wait("turn", gapMs(Number.NaN, line.script), next);
        let settled = false;
        const settle = (then: () => void) => () => {
          if (settled || session.current !== id) return;
          settled = true;
          then();
        };
        const fail = settle(() => {
          stop();
          setFailed(true);
        });
        const done = settle(() => {
          const clip = playing.current;
          playing.current = null;
          speaking.current = false;
          const seconds = clip ? clip.audio.duration : Number.NaN;
          if (clip) retire(clip.index, clip.audio);
          if (!shadowingRef.current) return next();
          wait("shadow", gapMs(seconds, line.script), next);
        });
        let audio = line.audioUrl ? audios.current[index] : null;
        // Replaying the line that was just retired, before React swapped in
        // its fresh node: use a detached element for this attempt.
        if (audio && retired.current.has(audio)) audio = new Audio(line.audioUrl ?? undefined);
        if (audio) {
          playing.current = { index, audio };
          audio.currentTime = 0;
          audio.playbackRate = rateRef.current;
          audio.onended = done;
          audio.onerror = fail;
          void audio.play().catch((error: unknown) => {
            // AbortError: pause() interrupted play() on purpose.
            if (error instanceof DOMException && error.name === "AbortError") return;
            fail();
          });
        } else {
          speaking.current = true;
          speakJapanese(line.script, { rate: rateRef.current, onEnd: done, onError: fail });
        }
      };
      step(0);
    },
    [lines, retire, stop]
  );

  if (!lines.length) return null;
  const isPlaying = active !== null;
  const allLabel = local(locale, "Phát cả hội thoại", "Play the dialogue", "会話を再生");
  const stopLabel = local(locale, "Dừng phát", "Stop", "停止");
  return (
    <div className="space-y-3 rounded-xl border border-border p-4" data-testid={testId}>
      <div className="flex flex-wrap items-center gap-1">
        <button
          type="button"
          aria-label={isPlaying ? stopLabel : allLabel}
          onClick={
            isPlaying
              ? stop
              : () =>
                  play(
                    lines.map((_, index) => index),
                    { rolePlay: true }
                  )
          }
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-action px-4 text-sm font-bold text-white"
        >
          <span aria-hidden>{isPlaying ? "■" : "▶"}</span>
          {isPlaying ? stopLabel : allLabel}
        </button>
        <span className="inline-flex rounded-xl border border-border p-0.5">
          {[0.75, 1, 1.25].map((speed) => (
            <button
              key={speed}
              type="button"
              aria-pressed={rate === speed}
              onClick={() => setRate(speed)}
              className="min-h-11 min-w-11 rounded-lg px-2 text-sm font-semibold tabular-nums text-muted aria-pressed:bg-accent/10 aria-pressed:text-accent"
            >
              {speed}×
            </button>
          ))}
        </span>
        <button
          type="button"
          className={control}
          aria-pressed={shadowing}
          onClick={() => setShadowing(!shadowing)}
        >
          {local(locale, "Chế độ nói theo", "Shadowing mode", "シャドーイング")}
        </button>
        <button
          type="button"
          className={control}
          aria-expanded={showScript}
          onClick={() => setShowScript(!showScript)}
        >
          {showScript
            ? local(locale, "Ẩn chữ", "Hide text", "非表示")
            : local(locale, "Hiện chữ", "Show text", "表示")}
        </button>
        {hasReading && (
          <button
            type="button"
            className={control}
            aria-pressed={showReading}
            onClick={() => setShowReading(!showReading)}
          >
            {showReading
              ? local(locale, "Ẩn cách đọc", "Hide reading", "読み方を隠す")
              : local(locale, "Hiện cách đọc", "Show reading", "読み方を表示")}
          </button>
        )}
        <button
          type="button"
          className={control}
          aria-expanded={showVi}
          onClick={() => setShowVi(!showVi)}
        >
          {showVi
            ? local(locale, "Ẩn tiếng Việt", "Hide Vietnamese", "ベトナム語を隠す")
            : local(locale, "Hiện tiếng Việt", "Show Vietnamese", "ベトナム語を表示")}
        </button>
      </div>
      {speakers.length > 1 && (
        <div
          className="flex flex-wrap items-center gap-1"
          role="group"
          aria-label={local(locale, "Nhập vai", "Role-play", "ロールプレイ")}
        >
          <span className="text-sm text-muted">
            {local(
              locale,
              "Chọn vai để tự nói lượt đó:",
              "Pick a role to speak its turns:",
              "自分が話す役を選ぶ："
            )}
          </span>
          {speakers.map((speaker) => (
            <button
              key={speaker}
              type="button"
              className={control}
              aria-pressed={role === speaker}
              onClick={() => setRole(role === speaker ? null : speaker)}
            >
              {local(locale, "Nhập vai ", "Play ", "役：") + speaker}
            </button>
          ))}
        </div>
      )}
      {!showScript && (
        <p className="rounded-lg border border-dashed border-border px-3 py-2 text-center text-sm text-muted">
          {blind
            ? local(
                locale,
                "Nghe trước, chưa nhìn chữ — bấm “Hiện chữ” khi cần",
                "Listen first without the text — show it when you need it",
                "まず文字を見ずに聞いてみよう"
              )
            : local(
                locale,
                "Nghe rồi nói theo, không nhìn chữ",
                "Listen, then repeat without the text",
                "文字を見ずに聞いて繰り返す"
              )}
        </p>
      )}
      <ol className="space-y-2">
        {lines.map((line, index) => {
          const yourTurn = gap === "turn" && active === index;
          const scriptVisible = showScript || yourTurn;
          return (
            <li
              key={index}
              aria-current={active === index ? "true" : undefined}
              className={
                "rounded-xl border-l-4 p-3 " +
                (active === index ? "border-accent bg-accent-soft" : "border-transparent bg-paper")
              }
            >
              <div className="flex items-center gap-2">
                <span
                  data-speaker
                  className="rounded-full bg-surface px-2.5 py-1 text-xs font-bold text-accent ring-1 ring-border"
                  lang={line.labelled ? "ja" : undefined}
                >
                  {line.speaker}
                </span>
                {line.audioUrl && (
                  <audio
                    key={`${index}-${mediaKeys[index] ?? 0}`}
                    ref={(element) => {
                      audios.current[index] = element;
                    }}
                    src={line.audioUrl}
                    preload="none"
                  />
                )}
                <button
                  type="button"
                  aria-label={
                    local(locale, "Nghe lại dòng ", "Repeat line ", "もう一度聞く ") + (index + 1)
                  }
                  onClick={() => play([index], { rolePlay: false })}
                  className="ml-auto inline-grid size-11 place-items-center rounded-full text-accent hover:bg-accent/10"
                >
                  <span aria-hidden>↻</span>
                </button>
              </div>
              {scriptVisible && (
                <p className="mt-1 text-lg leading-8 text-ink" lang="ja">
                  {line.script}
                </p>
              )}
              {scriptVisible && showReading && line.reading && (
                <p className="text-sm leading-6 text-muted" lang="ja" data-reading>
                  {line.reading}
                </p>
              )}
              {showVi && (
                <>
                  <p className="text-sm text-muted">{line.vietnamese}</p>
                  {line.noteVi && <p className="text-sm text-muted">{line.noteVi}</p>}
                </>
              )}
              {gap === "shadow" && active === index && (
                <p role="status" className="mt-1 text-sm font-semibold text-accent">
                  {local(locale, "Nói theo…", "Your turn…", "続けて言ってみよう…")}
                </p>
              )}
              {yourTurn && (
                <p role="status" className="mt-1 text-sm font-semibold text-accent">
                  {local(
                    locale,
                    "Lượt của bạn — nói theo script",
                    "Your turn — say the line",
                    "あなたの番です — 台本を見て言いましょう"
                  )}
                </p>
              )}
            </li>
          );
        })}
      </ol>
      {failed && (
        <p role="alert" className="text-sm text-[#B91C1C]">
          {local(
            locale,
            "Không phát được âm thanh hội thoại.",
            "The dialogue audio could not be played.",
            "会話の音声を再生できませんでした。"
          )}
        </p>
      )}
    </div>
  );
}
