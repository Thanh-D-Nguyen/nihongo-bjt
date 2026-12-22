"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { claimPlayback, local, releasePlayback } from "../../../../../_components/study-media";
import { cancelJapaneseSpeech, speakJapanese } from "../../../../../../../lib/japanese-speech";
import type { Example } from "./lesson-practice";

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

/** Dialogue and comparison Vietnamese start visible at J5–J4 and unknown levels. */
export function showsVietnameseByDefault(levelCode: string) {
  return !["J3", "J2", "J1"].includes(level(levelCode));
}

/** How much Vietnamese a practice question shows before the learner asks for it. */
export function activityVietnamese(levelCode: string): "full" | "explanation-hidden" | "hidden" {
  const code = level(levelCode);
  if (code === "J4" || code === "J3") return "explanation-hidden";
  if (code === "J2" || code === "J1") return "hidden";
  return "full";
}

/** Speak-back gap: the clip length when known, else ~0.18 s per character, 1.5–4 s. */
function gapMs(seconds: number, script: string) {
  const length = Number.isFinite(seconds) && seconds > 0 ? seconds : script.length * 0.18;
  return Math.min(4, Math.max(1.5, length)) * 1000;
}

export function LessonDialoguePlayer({
  examples,
  levelCode,
  locale
}: {
  examples: Example[];
  levelCode: string;
  locale: string;
}) {
  const lines = useMemo(
    () =>
      examples.map((example, index) => {
        const { speaker, script } = splitSpeaker(example.japanese);
        const fallback = index === 0 ? "A" : "B";
        return {
          ...example,
          script,
          labelled: speaker !== null,
          speaker: speaker ?? local(locale, "Người ", "Speaker ", "話者") + fallback
        };
      }),
    [examples, locale]
  );
  const [active, setActive] = useState<number | null>(null);
  const [gap, setGap] = useState(false);
  const [failed, setFailed] = useState(false);
  const [rate, setRate] = useState(1);
  const [showScript, setShowScript] = useState(true);
  const [showVi, setShowVi] = useState(() => showsVietnameseByDefault(levelCode));
  const [shadowing, setShadowing] = useState(false);
  const audios = useRef<(HTMLAudioElement | null)[]>([]);
  const playing = useRef<HTMLAudioElement | null>(null);
  const speaking = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const busy = useRef(false);
  const rateRef = useRef(rate);
  const shadowingRef = useRef(shadowing);
  // Every play and stop starts a new session. Callbacks of an older session
  // (a late ended, the "interrupted" error of cancelled speech, an aborted
  // play()) see a different id and do nothing.
  const session = useRef(0);

  const stop = useCallback(() => {
    session.current += 1;
    if (!busy.current) return;
    busy.current = false;
    clearTimeout(timer.current);
    const audio = playing.current;
    playing.current = null;
    if (audio) {
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
    }
    if (speaking.current) cancelJapaneseSpeech();
    speaking.current = false;
    setActive(null);
    setGap(false);
    releasePlayback(stop);
  }, []);

  useEffect(() => stop, [stop]);
  useEffect(() => {
    rateRef.current = rate;
    if (playing.current) playing.current.playbackRate = rate;
  }, [rate]);
  useEffect(() => {
    shadowingRef.current = shadowing;
  }, [shadowing]);

  const play = useCallback(
    (order: number[]) => {
      stop();
      setFailed(false);
      claimPlayback(stop);
      busy.current = true;
      const id = session.current;
      const step = (position: number) => {
        if (session.current !== id) return;
        const index = order[position];
        if (index === undefined) return stop();
        const line = lines[index];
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
          const audio = playing.current;
          playing.current = null;
          speaking.current = false;
          if (!shadowingRef.current) return step(position + 1);
          setGap(true);
          timer.current = setTimeout(
            () => {
              setGap(false);
              step(position + 1);
            },
            gapMs(audio?.duration ?? Number.NaN, line.script)
          );
        });
        setActive(index);
        const audio = line.audioUrl ? audios.current[index] : null;
        if (audio) {
          playing.current = audio;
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
    [lines, stop]
  );

  if (!lines.length) return null;
  const isPlaying = active !== null;
  const allLabel = local(locale, "Phát cả hội thoại", "Play the dialogue", "会話を再生");
  const stopLabel = local(locale, "Dừng phát", "Stop", "停止");
  return (
    <div className="space-y-3 rounded-xl border border-border p-4" data-testid="lesson-dialogue">
      <div className="flex flex-wrap items-center gap-1">
        <button
          type="button"
          aria-label={isPlaying ? stopLabel : allLabel}
          onClick={isPlaying ? stop : () => play(lines.map((_, index) => index))}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-action px-4 text-sm font-bold text-white"
        >
          <span aria-hidden>{isPlaying ? "■" : "▶"}</span>
          {isPlaying ? stopLabel : allLabel}
        </button>
        <span className="inline-flex rounded-xl border border-border p-0.5">
          {[0.75, 1].map((speed) => (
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
      {!showScript && (
        <p className="rounded-lg border border-dashed border-border px-3 py-2 text-center text-sm text-muted">
          {local(
            locale,
            "Nghe rồi nói theo, không nhìn chữ",
            "Listen, then repeat without the text",
            "文字を見ずに聞いて繰り返す"
          )}
        </p>
      )}
      <ol className="space-y-2">
        {lines.map((line, index) => (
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
                onClick={() => play([index])}
                className="ml-auto inline-grid size-11 place-items-center rounded-full text-accent hover:bg-accent/10"
              >
                <span aria-hidden>↻</span>
              </button>
            </div>
            {showScript && (
              <p className="mt-1 text-lg leading-8 text-ink" lang="ja">
                {line.script}
              </p>
            )}
            {showVi && (
              <>
                <p className="text-sm text-muted">{line.vietnamese}</p>
                {line.noteVi && <p className="text-sm text-muted">{line.noteVi}</p>}
              </>
            )}
            {gap && active === index && (
              <p role="status" className="mt-1 text-sm font-semibold text-accent">
                {local(locale, "Nói theo…", "Your turn…", "続けて言ってみよう…")}
              </p>
            )}
          </li>
        ))}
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
