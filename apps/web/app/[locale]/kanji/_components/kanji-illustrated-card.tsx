import Link from "next/link";
import { useState } from "react";

import { kanaToRomaji } from "../_lib/kana-romaji";

// Card DTO returned by GET /api/content/kanji/groups (SPEC 4.2).
export interface KanjiCardItem {
  id: string;
  character: string;
  position: number;
  cardReading: string | null;
  glossVi: string | null;
  meaningVi: string | null;
  onyomi: string | null;
  kunyomi: string | null;
  illustrationAssetId: string | null;
  illustrationUrl?: string | null;
  level: number | null;
  radical: string | null;
}

export interface KanjiCardLabels {
  illustrationPending: string;
}

export type ReadingMode = "kana" | "romaji";

// The reading shown on the card face: editorial cardReading when present,
// otherwise the first listed kun'yomi, then on'yomi (SPEC 3.2 fallback).
export function cardFaceReading(item: KanjiCardItem, mode: ReadingMode): string {
  const firstToken = (value: string | null): string | null => {
    const token = value?.trim().split(/\s+/)[0];
    return token ? token : null;
  };
  const kana = item.cardReading ?? firstToken(item.kunyomi) ?? firstToken(item.onyomi) ?? "";
  return mode === "romaji" ? kanaToRomaji(kana) : kana;
}

// One illustrated card (SPEC 2.1): reading on top, big kanji left +
// illustration area right, Vietnamese gloss at the bottom. The card face
// keeps its light poster surface in dark mode via the .kanji-card classes
// in globals.css (SPEC 2.3). When the API resolves an illustrationUrl the
// card shows that image (Phase 2); a missing URL — or an image that fails
// to load — falls back to the typographic radical placeholder (SPEC 6.1):
// the kanji's first component, large and faded, with an honest caption.
// A broken image is never rendered.
export function KanjiIllustratedCard({
  item,
  labels,
  learned,
  locale,
  onToggleLearned,
  readingMode
}: {
  item: KanjiCardItem;
  labels: KanjiCardLabels;
  learned: boolean;
  locale: string;
  onToggleLearned: (kanjiId: string) => void;
  readingMode: ReadingMode;
}) {
  const reading = cardFaceReading(item, readingMode);
  const gloss = item.glossVi ?? item.meaningVi;
  const ariaLabel = [item.character, reading, gloss].filter(Boolean).join(" ");
  const [imageFailed, setImageFailed] = useState(false);
  const showIllustration = Boolean(item.illustrationUrl) && !imageFailed;

  return (
    <div className="kanji-card relative flex aspect-[4/5] flex-col rounded-[20px] p-3 shadow-sm transition-shadow hover:shadow-md">
      <Link
        aria-label={ariaLabel}
        className="absolute inset-0 rounded-[20px]"
        href={`/${locale}/kanji/${item.id}`}
      >
        <span className="sr-only">{ariaLabel}</span>
      </Link>

      <button
        aria-label={ariaLabel}
        aria-pressed={learned}
        className={`absolute right-2 top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full border text-xs font-bold transition-colors ${
          learned
            ? "border-emerald-600 bg-emerald-600 text-white"
            : "border-slate-300 bg-white/80 text-transparent hover:border-emerald-600"
        }`}
        onClick={() => onToggleLearned(item.id)}
        type="button"
      >
        ✓
      </button>

      <div className="kanji-card-reading pointer-events-none min-h-6 pr-7 text-sm font-medium">
        {readingMode === "kana" ? (
          <span className="jp-text" lang="ja">{reading}</span>
        ) : (
          <span>{reading}</span>
        )}
      </div>

      <div className="pointer-events-none mt-1 flex flex-1 items-center gap-2">
        <span className="jp-text w-[40%] text-center text-5xl font-semibold leading-none" lang="ja">
          {item.character}
        </span>
        <div className="kanji-card-illus flex aspect-square w-[45%] flex-col items-center justify-center rounded-xl">
          {showIllustration ? (
            // Phase 2: real illustration assets render here (SPEC 2.4).
            // A load error swaps back to the placeholder below.
            <img
              alt=""
              className="h-full w-full rounded-xl object-cover"
              onError={() => setImageFailed(true)}
              src={item.illustrationUrl ?? undefined}
            />
          ) : (
            <>
              <span className="jp-text text-4xl font-semibold leading-none" lang="ja" aria-hidden="true">
                {item.radical ?? item.character}
              </span>
              <span className="kanji-card-illus-label mt-1 px-1 text-center text-[9px] leading-tight">
                {labels.illustrationPending}
              </span>
            </>
          )}
        </div>
      </div>

      <div className="pointer-events-none mt-2">
        {gloss ? (
          <p className="kanji-card-gloss line-clamp-2 text-sm font-semibold leading-snug">{gloss}</p>
        ) : null}
        {item.glossVi && item.meaningVi ? (
          <p className="kanji-card-sub mt-0.5 truncate text-[11px]" title={item.meaningVi}>
            {item.meaningVi}
          </p>
        ) : null}
      </div>
    </div>
  );
}
