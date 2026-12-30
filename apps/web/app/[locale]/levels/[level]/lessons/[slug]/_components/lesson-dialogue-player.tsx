"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { claimPlayback, releasePlayback } from "../../../../../_components/study-media";
import { cancelJapaneseSpeech, speakJapanese } from "../../../../../../../lib/japanese-speech";
import { VietnameseText } from "./lesson-japanese";
import type { Example } from "./lesson-practice";
import { TextSwitch } from "./lesson-text-switch";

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

/** UI copy of the player (messages/*.json lessonDetail.dialoguePlayer). */
export type DialoguePlayerLabels = {
  playAll: string;
  stop: string;
  shadowing: string;
  showText: string;
  hideText: string;
  showVietnamese: string;
  hideVietnamese: string;
  /** Switch names of the pilot player: what is shown, not what a press does. */
  japaneseText: string;
  reading: string;
  vietnamese: string;
  rolePlay: string;
  rolePlayHint: string;
  /** "{speaker}" is the speaker label. */
  playRole: string;
  /** "{line}" is the 1-based line number. */
  repeatLine: string;
  /** "{label}" is A or B. */
  speakerFallback: string;
  listenFirst: string;
  listenRepeat: string;
  shadowPrompt: string;
  yourTurn: string;
  playbackError: string;
};

/** Fills one "{name}" placeholder of a catalog string. */
export function fill(template: string, name: string, value: string | number) {
  return template.replace(`{${name}}`, String(value));
}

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
  speakerVi?: string;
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
 *
 * `practice` = false leaves out shadowing and role-play (the Listen stage): a
 * choice made earlier is kept but not applied. `open` starts with the text shown.
 */
export function LessonDialoguePlayer({
  examples,
  dialogue,
  levelCode,
  labels,
  testId = "lesson-dialogue",
  practice = true,
  open = false,
  speakerReadings = {}
}: {
  examples?: Example[];
  dialogue?: DialogueTurn[];
  levelCode: string;
  labels: DialoguePlayerLabels;
  testId?: string;
  practice?: boolean;
  open?: boolean;
  /** Kana by speakerJa, where the lesson provides one. */
  speakerReadings?: Record<string, string>;
}) {
  const blind = dialogue !== undefined;
  const lines = useMemo<Line[]>(
    () =>
      dialogue
        ? dialogue.map((turn) => ({
            // Match normalizeSpeakerLabel in the pilot validator for both role buttons and playback.
            speaker: turn.speakerJa.normalize("NFKC").trim().replace(/\s+/gu, " "),
            speakerVi: turn.speakerVi,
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
              speaker: speaker ?? fill(labels.speakerFallback, "label", fallback)
            };
          }),
    [dialogue, examples, labels.speakerFallback]
  );
  const speakers = useMemo(() => [...new Set(lines.map((line) => line.speaker))], [lines]);
  const hasReading = lines.some((line) => line.reading);
  const [active, setActive] = useState<number | null>(null);
  const [gap, setGap] = useState<"shadow" | "turn" | null>(null);
  const [failed, setFailed] = useState(false);
  const [rate, setRate] = useState(1);
  const [showScript, setShowScript] = useState(!blind || open);
  const [showVi, setShowVi] = useState(
    () => (!blind || open) && showsVietnameseByDefault(levelCode)
  );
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
    shadowingRef.current = practice && shadowing;
  }, [practice, shadowing]);
  useEffect(() => {
    roleRef.current = practice ? role : null;
  }, [practice, role]);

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
          // settle ignores rejections from stopped or completed attempts.
          void audio.play().catch(fail);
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
  const allLabel = labels.playAll;
  const stopLabel = labels.stop;
  // A role change takes effect on the next Play all: a running session (a
  // playing turn, a muted turn or a shadowing gap) is stopped, so the current
  // turn never keeps the old role's audio or "your turn" state.
  const chooseRole = (speaker: string) => {
    stop();
    setRole(role === speaker ? null : speaker);
  };
  const withVietnamese = (speaker: string) => {
    const speakerVi = lines.find((line) => line.speaker === speaker)?.speakerVi;
    return speakerVi ? `${speaker} · ${speakerVi}` : speaker;
  };
  return (
    <div
      className={"rounded-xl border border-border " + (blind ? "space-y-2 p-3" : "space-y-3 p-4")}
      data-testid={testId}
    >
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
        <span className={"inline-flex rounded-xl border border-border " + (blind ? "" : "p-0.5")}>
          {[0.75, 1, 1.25].map((speed) => (
            <button
              key={speed}
              type="button"
              aria-pressed={rate === speed}
              onClick={() => setRate(speed)}
              className={
                "min-h-11 min-w-11 rounded-lg text-sm font-semibold tabular-nums text-muted aria-pressed:bg-accent/10 aria-pressed:text-accent " +
                (blind ? "px-0.5" : "px-2")
              }
            >
              {speed}×
            </button>
          ))}
        </span>
        {practice && (
          <button
            type="button"
            className={control}
            aria-pressed={shadowing}
            onClick={() => setShadowing(!shadowing)}
          >
            {labels.shadowing}
          </button>
        )}
        {blind ? (
          <span className="flex flex-wrap gap-x-2">
            <TextSwitch label={labels.japaneseText} checked={showScript} onChange={setShowScript} />
            {hasReading && (
              <TextSwitch label={labels.reading} checked={showReading} onChange={setShowReading} />
            )}
            <TextSwitch label={labels.vietnamese} checked={showVi} onChange={setShowVi} />
          </span>
        ) : (
          <>
            <button
              type="button"
              className={control}
              aria-expanded={showScript}
              onClick={() => setShowScript(!showScript)}
            >
              {showScript ? labels.hideText : labels.showText}
            </button>
            <button
              type="button"
              className={control}
              aria-expanded={showVi}
              onClick={() => setShowVi(!showVi)}
            >
              {showVi ? labels.hideVietnamese : labels.showVietnamese}
            </button>
          </>
        )}
      </div>
      {practice && speakers.length > 1 && (
        <div
          className="flex flex-wrap items-center gap-1"
          role="group"
          aria-label={labels.rolePlay}
        >
          <span className="text-sm text-muted">{labels.rolePlayHint}</span>
          {speakers.map((speaker) => (
            <button
              key={speaker}
              type="button"
              className={control}
              aria-label={
                blind ? fill(labels.playRole, "speaker", withVietnamese(speaker)) : undefined
              }
              aria-pressed={role === speaker}
              onClick={() => chooseRole(speaker)}
            >
              {blind ? (
                // The hint already says what choosing does; the full name is the aria-label.
                <>
                  <span className="text-lg" lang="ja">
                    {speaker}
                  </span>
                  {withVietnamese(speaker).slice(speaker.length)}
                </>
              ) : (
                fill(labels.playRole, "speaker", withVietnamese(speaker))
              )}
            </button>
          ))}
        </div>
      )}
      {/* The Speak stage of a pilot lesson comes after listening: no "listen first" there. */}
      {!showScript && !(blind && practice) && (
        <p className="rounded-lg border border-dashed border-border px-3 py-2 text-center text-sm text-muted">
          {blind ? labels.listenFirst : labels.listenRepeat}
        </p>
      )}
      <ol className={blind ? undefined : "space-y-2"}>
        {lines.map((line, index) => {
          const yourTurn = gap === "turn" && active === index;
          const scriptVisible = showScript || yourTurn;
          return (
            <li
              key={index}
              aria-current={active === index ? "true" : undefined}
              className={
                "rounded-xl border-l-4 " +
                (blind ? "px-2 " : "p-3 ") +
                (active === index ? "border-accent bg-accent-soft" : "border-transparent bg-paper")
              }
            >
              <div className="flex items-center gap-2">
                {line.speakerVi && (
                  <span className="text-sm font-semibold text-ink">{line.speakerVi}</span>
                )}
                <span
                  data-speaker
                  className={
                    blind
                      ? "text-lg leading-6 text-muted"
                      : "rounded-full bg-surface px-2.5 py-1 text-xs font-bold text-accent ring-1 ring-border"
                  }
                  lang={line.labelled ? "ja" : undefined}
                >
                  {speakerReadings[line.speaker] ? (
                    <ruby>
                      {line.speaker}
                      <rt>{speakerReadings[line.speaker]}</rt>
                    </ruby>
                  ) : (
                    line.speaker
                  )}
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
                  aria-label={fill(labels.repeatLine, "line", index + 1)}
                  onClick={() => play([index], { rolePlay: false })}
                  className={
                    "ml-auto inline-grid size-11 place-items-center rounded-full text-accent hover:bg-accent/10" +
                    (blind ? " shrink-0" : "")
                  }
                >
                  <span aria-hidden>↻</span>
                </button>
              </div>
              {scriptVisible && (
                <p
                  className={"mt-1 leading-8 text-ink " + (blind ? "text-xl" : "text-lg")}
                  lang="ja"
                >
                  {line.script}
                </p>
              )}
              {scriptVisible && showReading && line.reading && (
                <p className="text-lg leading-7 text-muted" lang="ja" data-reading>
                  {line.reading}
                </p>
              )}
              {showVi && (
                <>
                  <p className="text-sm text-muted">
                    {blind ? <VietnameseText text={line.vietnamese} /> : line.vietnamese}
                  </p>
                  {line.noteVi && <p className="text-sm text-muted">{line.noteVi}</p>}
                </>
              )}
              {gap === "shadow" && active === index && (
                <p role="status" className="mt-1 text-sm font-semibold text-accent">
                  {labels.shadowPrompt}
                </p>
              )}
              {yourTurn && (
                <p role="status" className="mt-1 text-sm font-semibold text-accent">
                  {labels.yourTurn}
                </p>
              )}
            </li>
          );
        })}
      </ol>
      {failed && (
        <p role="alert" className="text-sm text-[#B91C1C]">
          {labels.playbackError}
        </p>
      )}
    </div>
  );
}
