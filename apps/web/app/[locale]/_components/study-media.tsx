"use client";

import { useEffect, useRef, useState } from "react";
import { cancelJapaneseSpeech, speakJapanese } from "../../../lib/japanese-speech";

export type Media = {
  audioUrl?: string | null;
  imageUrl?: string | null;
  imageAlt?: string | null;
  illustrationUrl?: string | null;
  illustrationAlt?: string | null;
  exampleImageUrl?: string | null;
  exampleImageAlt?: string | null;
};

export function local(locale: string, vi: string, en: string, ja: string) {
  return locale === "ja" ? ja : locale === "en" ? en : vi;
}

export function StudyImage({
  src,
  alt,
  thumb = false
}: {
  src?: string | null;
  alt?: string | null;
  thumb?: boolean;
}) {
  return src ? (
    <img
      src={src}
      alt={alt ?? ""}
      loading="lazy"
      className={
        thumb
          ? "size-16 shrink-0 rounded-xl object-contain"
          : "mx-auto my-4 block max-h-48 w-full object-contain"
      }
    />
  ) : null;
}

let stopCurrent: (() => void) | undefined;

/** Stop whatever clip or speech is playing and make `stop` the current playback. */
export function claimPlayback(stop: () => void) {
  const previous = stopCurrent;
  stopCurrent = undefined;
  if (previous && previous !== stop) previous();
  stopCurrent = stop;
}

/** Forget `stop` once its playback ended on its own. */
export function releasePlayback(stop: () => void) {
  if (stopCurrent === stop) stopCurrent = undefined;
}

export function Listen({
  url,
  text,
  locale,
  rate = 1,
  fallback = false,
  label
}: {
  url?: string | null;
  text: string;
  locale: string;
  rate?: number;
  fallback?: boolean;
  label?: string;
}) {
  const player = useRef<HTMLAudioElement>(null);
  const owner = useRef<() => void>(undefined);
  const [failed, setFailed] = useState(false);
  useEffect(
    () => () => {
      if (owner.current === stopCurrent) stopCurrent?.();
    },
    [text, url]
  );
  if (!url && !fallback) return null;
  function play() {
    setFailed(false);
    const audio = player.current;
    const stop = () => {
      if (audio) audio.pause();
      else cancelJapaneseSpeech();
      releasePlayback(stop);
    };
    claimPlayback(stop);
    owner.current = stop;
    const error = () => {
      if (stopCurrent === stop) setFailed(true);
    };
    if (audio) {
      audio.currentTime = 0;
      audio.playbackRate = rate;
      void audio.play().catch(error);
    } else speakJapanese(text, { rate, onError: error });
  }
  return (
    <span className="relative inline-flex shrink-0 flex-col items-center">
      {url && <audio ref={player} src={url} preload="none" />}
      <button
        type="button"
        onClick={play}
        aria-label={local(locale, "Nghe", "Listen", "聞く") + " " + (label ?? text)}
        className="inline-grid size-11 place-items-center rounded-full bg-accent/10 text-accent hover:bg-accent/20"
      >
        <svg
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14" />
        </svg>
      </button>
      {failed && (
        <small role="alert">{local(locale, "Lỗi âm thanh", "Audio error", "再生エラー")}</small>
      )}
    </span>
  );
}
