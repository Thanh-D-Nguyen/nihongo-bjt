"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  cancelJapaneseSpeech,
  speakJapanese
} from "../../../../lib/japanese-speech";

/* ------------------------------------------------------------------ */
/*  BJT Audio Player                                                   */
/*  Plays real audio file (audioUrl) or falls back to browser TTS      */
/*  for the audioScript. Limits replays to maxPlays (BJT exam = 2).   */
/* ------------------------------------------------------------------ */

export interface PracticeAudioRecoveryLabels {
  playbackError: string;
  retryAudio: string;
  switchToText: string;
  textPracticeNotice: string;
  resultNotice: string;
  creditLabel: string;
  stopAudio: string;
}

export interface PracticeAudioAttribution {
  credit: string;
  licenseUrl: string;
}

export function validatePracticeAudioAttribution(value: unknown): PracticeAudioAttribution | null {
  if (!value || typeof value !== "object") return null;
  const item = value as Partial<PracticeAudioAttribution>;
  if (typeof item.credit !== "string" || !item.credit.trim() ||
      item.licenseUrl !== "https://creativecommons.org/licenses/by/3.0/") return null;
  return {credit: item.credit, licenseUrl: item.licenseUrl};
}

interface BjtAudioPlayerProps {
  /** Pre-recorded audio file URL (media storage) */
  audioUrl?: string | null;
  /** Japanese text script for TTS fallback */
  audioScript?: string | null;
  /** Section code to show context label */
  sectionCode?: string | null;
  /** Max number of plays allowed (default: 2, like real BJT) */
  maxPlays?: number;
  /** Transcript is visible in practice, but withheld during a live official simulation. */
  transcriptAvailable?: boolean;
  /** Only for free practice, never a timed paid simulation. */
  practiceRecovery?: PracticeAudioRecoveryLabels;
  attribution?: PracticeAudioAttribution | null;
  /** Labels for i18n */
  labels: {
    listenAudio: string;
    playCount: string;
    ttsNotice: string;
    showScript: string;
    hideScript: string;
    audioSection: string;
    transcriptAfterExam: string;
  };
}

/** Strip stage directions like 【場面説明】 and （効果音：...） for TTS reading */
export function stripDirections(text: string): string {
  return text
    .replace(/【[^】]*】/g, "")
    .replace(/（[^）]*）/g, "")
    .replace(/^\s*\n/gm, "")
    .trim();
}

export function cancelJapaneseSpeechSynthesis(): void {
  cancelJapaneseSpeech();
}

/**
 * Browser Japanese TTS (same voice selection as BJT quiz fallback).
 * Call only in response to explicit user action (no autoplay).
 */
export function speakJapaneseWithBrowserTts(
  text: string,
  handlers: { onStart?: () => void; onEnd?: () => void; onError?: () => void }
): void {
  const cleanText = stripDirections(text);
  if (!cleanText) {
    handlers.onError?.();
    return;
  }
  speakJapanese(cleanText, handlers);
}

/** Check if a section code is an audio section (LC or LR) */
export function isAudioSection(sectionCode: string | null | undefined): boolean {
  if (!sectionCode) return false;
  return sectionCode.startsWith("LC") || sectionCode.startsWith("LR");
}

/** Human-readable section type label */
function sectionTypeLabel(code: string | null | undefined): string {
  if (!code) return "";
  if (code.startsWith("LC")) return "聴解";
  if (code.startsWith("LR")) return "聴読解";
  return "";
}

export function BjtAudioPlayer({
  audioUrl,
  audioScript,
  sectionCode,
  maxPlays = 2,
  transcriptAvailable = true,
  practiceRecovery,
  attribution,
  labels,
}: BjtAudioPlayerProps) {
  const isPractice = Boolean(practiceRecovery);
  const [playCount, setPlayCount] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [showScript, setShowScript] = useState(transcriptAvailable && !isPractice);
  const transcriptId = useId();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const attemptRef = useRef(0);
  const busyRef = useRef(false);

  const canPlay = playCount < maxPlays;
  const hasAudioFile = Boolean(audioUrl?.trim());
  const hasScript = Boolean(audioScript?.trim());

  const cancelPlayback = useCallback(() => {
    attemptRef.current += 1;
    busyRef.current = false;
    const activeAudio = audioRef.current;
    audioRef.current = null;
    if (activeAudio) {
      activeAudio.onplay = null;
      activeAudio.onended = null;
      activeAudio.onerror = null;
      activeAudio.pause();
    }
    cancelJapaneseSpeechSynthesis();
  }, []);

  useEffect(() => {
    setPlayCount(0);
    setIsPlaying(false);
    setFailed(false);
    setShowScript(transcriptAvailable && !isPractice);
    return cancelPlayback;
  }, [audioScript, audioUrl, transcriptAvailable, isPractice, cancelPlayback]);

  const playTTS = useCallback((attempt: number) => {
    if (!audioScript?.trim()) return;
    speakJapaneseWithBrowserTts(audioScript, {
      onEnd: () => {
        if (attemptRef.current !== attempt) return;
        busyRef.current = false;
        setIsPlaying(false);
        setPlayCount((c) => c + 1);
      },
      onError: () => {
        if (attemptRef.current !== attempt) return;
        busyRef.current = false;
        setIsPlaying(false);
        if (isPractice) setFailed(true);
      },
      onStart: () => {
        if (attemptRef.current === attempt) setIsPlaying(true);
      }
    });
  }, [audioScript, isPractice]);

  const handlePlay = useCallback(() => {
    if (!canPlay || busyRef.current || (!hasAudioFile && !hasScript)) return;
    const attempt = ++attemptRef.current;
    busyRef.current = true;
    setFailed(false);
    if (isPractice) setIsPlaying(true);
    if (!audioUrl?.trim()) {
      playTTS(attempt);
      return;
    }
    const audio = new Audio(audioUrl);
    audioRef.current = audio;
    const active = () => attemptRef.current === attempt && audioRef.current === audio;
    const onFailure = () => {
      if (!active()) return;
      audioRef.current = null;
      audio.onplay = audio.onended = audio.onerror = null;
      audio.pause();
      setIsPlaying(false);
      if (isPractice) {
        busyRef.current = false;
        setFailed(true);
      } else if (hasScript) {
        // Preserve legacy fallback outside the new free-practice flow.
        playTTS(attempt);
      } else {
        busyRef.current = false;
      }
    };
    audio.onplay = () => {
      if (active()) setIsPlaying(true);
    };
    audio.onended = () => {
      if (!active()) return;
      audioRef.current = null;
      busyRef.current = false;
      setIsPlaying(false);
      setPlayCount((c) => c + 1);
    };
    audio.onerror = onFailure;
    void audio.play().catch(onFailure);
  }, [audioUrl, canPlay, hasAudioFile, hasScript, isPractice, playTTS]);

  const handleStop = useCallback(() => {
    cancelPlayback();
    setIsPlaying(false);
  }, [cancelPlayback]);

  if (!hasAudioFile && !hasScript) return null;

  const sectionLabel = sectionTypeLabel(sectionCode);
  const playLabel = practiceRecovery && failed ? practiceRecovery.retryAudio : labels.listenAudio;

  return (
    <div className="mb-4 rounded-xl border border-accent/15 bg-accent/[0.03] p-3 sm:p-4">
      {/* Section indicator */}
      <div className="mb-2.5 flex items-center gap-2">
        {/* Headphone icon */}
        <svg className="h-4 w-4 text-accent" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
        </svg>
        <span className="text-xs font-bold uppercase tracking-wider text-accent">
          {labels.audioSection}{sectionLabel ? ` — ${sectionLabel}` : ""}
        </span>
      </div>

      {/* Play controls */}
      <div className="flex items-center gap-3">
        {isPlaying ? (
          <button
            onClick={handleStop}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-sakura/10 text-sakura transition-colors hover:bg-sakura/20"
            aria-label={practiceRecovery?.stopAudio ?? "Stop"}
            type="button"
          >
            {/* Stop icon */}
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <rect x="6" y="6" width="12" height="12" rx="1" />
            </svg>
          </button>
        ) : (
          <button
            onClick={handlePlay}
            disabled={!canPlay}
            className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors ${
              canPlay
                ? "bg-accent/10 text-accent hover:bg-accent/20"
                : "bg-muted/20 text-muted cursor-not-allowed"
            }`}
            aria-label={playLabel}
            type="button"
          >
            {/* Play icon */}
            <svg className="h-5 w-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5.14v14l11-7-11-7z" />
            </svg>
          </button>
        )}

        <div className="flex flex-col gap-0.5">
          <span className="text-sm font-medium text-ink">
            {playLabel}
          </span>
          <span className={`text-[11px] ${canPlay ? "text-muted" : "text-sakura font-medium"}`}>
            {labels.playCount
              .replace("{current}", String(playCount))
              .replace("{max}", String(maxPlays))}
          </span>
        </div>

        {/* Pulsing indicator when playing */}
        {isPlaying && (
          <div className="ml-auto flex items-center gap-1">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            <span className="h-3 w-3 animate-pulse rounded-full bg-accent/60" style={{ animationDelay: "150ms" }} />
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" style={{ animationDelay: "300ms" }} />
          </div>
        )}
      </div>

      {practiceRecovery && failed && (
        <p className="mt-2 text-sm leading-6 text-ink" role="alert">{practiceRecovery.playbackError}</p>
      )}

      {/* TTS notice (when using TTS, not real audio) */}
      {!hasAudioFile && hasScript && (
        <p className="mt-2 text-[10px] text-muted/70 italic">
          {labels.ttsNotice}
        </p>
      )}

      {/* Script toggle (for study/review — hidden during timed exam if desired) */}
      {hasScript && transcriptAvailable && (
        <div className="mt-2.5 border-t border-accent/10 pt-2">
          <button
            onClick={() => {
              if (practiceRecovery && !showScript) handleStop();
              setShowScript(!showScript);
            }}
            className="min-h-12 text-sm font-medium text-accent underline-offset-4 hover:underline"
            type="button"
            aria-expanded={showScript}
            aria-controls={transcriptId}
          >
            {showScript ? labels.hideScript : (practiceRecovery?.switchToText ?? labels.showScript)}
          </button>
          <div id={transcriptId}>
            {showScript && (
              <>
                {practiceRecovery && <p className="text-xs leading-5 text-muted">{practiceRecovery.textPracticeNotice}</p>}
                <p lang="ja" className="mt-2 whitespace-pre-wrap rounded-lg bg-paper/60 p-3 text-sm leading-relaxed text-ink">
                  {audioScript}
                </p>
              </>
            )}
          </div>
        </div>
      )}
      {hasAudioFile && practiceRecovery && attribution && (
        <p className="mt-2 text-xs leading-5 text-muted">
          {practiceRecovery.creditLabel}: {attribution.credit}{" "}
          <a className="text-accent underline underline-offset-2" href={attribution.licenseUrl} target="_blank" rel="noreferrer">CC BY 3.0</a>
        </p>
      )}
      {hasScript && !transcriptAvailable && (
        <p className="mt-2.5 border-t border-accent/10 pt-2 text-xs text-muted">
          {labels.transcriptAfterExam}
        </p>
      )}
    </div>
  );
}
