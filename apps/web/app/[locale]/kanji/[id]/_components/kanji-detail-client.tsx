"use client";

import { useEffect, useState } from "react";
import { StudyImage, type Media, Listen, local } from "../../../_components/study-media";
import Link from "next/link";

import { learnerApiFetchOptional } from "../../../../../lib/learner-api";
import { ContentActions, type ContentActionLabels } from "../../../_components/content-actions";

interface KanjiComponent {
  id: string;
  character: string;
  hanViet: string | null;
  position: number;
}

interface KanjiExample {
  audioUrl?: string;
  id: string;
  word: string;
  reading: string | null;
  meaningVi: string | null;
  hanViet: string | null;
}

interface KanjiDetail extends Media {
  id: string;
  character: string;
  meaningVi: string | null;
  /** Vietnamese meaning beside the Hán Việt reading (report #59). */
  glossVi?: string | null;
  onyomi: string | null;
  kunyomi: string | null;
  strokeCount: number | null;
  level: number | null;
  frequency: number | null;
  tip?: string;
  detail?: string;
  readingAudio?: { reading: string; audioUrl: string }[];
  strokeSvgPath: string | null;
  components?: KanjiComponent[];
  examples: KanjiExample[];
}

interface Labels {
  title: string;
  back: string;
  strokeCount: string;
  onyomi: string;
  kunyomi: string;
  components: string;
  examples: string;
  frequency: string;
  loading: string;
  notFound: string;
  error: string;
}

export function KanjiDetailClient({
  actionLabels,
  id,
  labels,
  locale
}: {
  actionLabels: ContentActionLabels;
  id: string;
  labels: Labels;
  locale: string;
}) {
  const [item, setItem] = useState<KanjiDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    void (async () => {
      try {
        const res = await learnerApiFetchOptional(`/api/content/kanji/${id}`);
        if (res.ok) setItem(await res.json());
        else setError(true);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8">
        <div className="flex justify-center">
          <div className="h-32 w-32 animate-pulse rounded-2xl bg-surface-subtle" />
        </div>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-8 text-center">
        <p className="text-sm text-muted">{error ? labels.error : labels.notFound}</p>
        <Link
          className="mt-2 inline-block text-sm font-medium text-accent hover:underline"
          href={`/${locale}/search?scope=kanji`}
        >
          ← {labels.back}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6">
      <Link
        className="text-sm font-medium text-accent hover:underline"
        href={`/${locale}/search?scope=kanji`}
      >
        ← {labels.back}
      </Link>

      {/* Character display */}
      <div className="mt-6 flex flex-col items-center">
        <div className="flex h-36 w-36 items-center justify-center rounded-2xl border border-border bg-surface shadow-sm">
          <span className="jp-text text-7xl font-bold text-ink" lang="ja">
            {item.character}
          </span>
        </div>
        <span className="mt-2">
          <Listen url={item.audioUrl} text={item.character} locale={locale} />
        </span>
        {item.meaningVi && (
          <p className="mt-2 text-sm text-muted">
            {local(locale, "Hán Việt", "Sino-Vietnamese", "漢越音")} · {item.meaningVi}
          </p>
        )}
        {item.glossVi ? (
          <p className="mt-1 text-center text-lg font-semibold text-ink">{item.glossVi}</p>
        ) : null}
        {item.level != null ? (
          <span className="mt-1 rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent">
            N{item.level}
          </span>
        ) : null}
        <StudyImage src={item.illustrationUrl} alt={item.illustrationAlt} />
      </div>

      {/* Actions: bookmark + flashcard */}
      <div className="mt-4 flex justify-center">
        <ContentActions
          backText={[item.meaningVi, item.glossVi].filter(Boolean).join("; ")}
          contentId={item.id}
          frontText={item.character}
          labels={actionLabels}
          targetType="kanji"
        />
      </div>

      {/* Readings + stats */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        {(["onyomi", "kunyomi"] as const).map((field) =>
          item[field] ? (
            <div key={field} className="rounded-xl border border-border bg-surface p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                {labels[field]}
              </p>
              <p className="jp-text mt-1 text-sm font-medium text-ink" lang="ja">
                {item[field]
                  .split(/[\s、,;；，]+/)
                  .filter(Boolean)
                  .map((token, i) => (
                    <span key={i} className="mr-2 inline-flex items-center">
                      {i ? " " : ""}
                      {token}
                      <Listen
                        locale={locale}
                        text={token}
                        url={item.readingAudio?.find((a) => a.reading === token)?.audioUrl}
                      />
                    </span>
                  ))}
              </p>
            </div>
          ) : null
        )}
        {item.strokeCount != null ? (
          <div className="rounded-xl border border-border bg-surface p-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
              {labels.strokeCount}
            </p>
            <p className="mt-1 text-sm font-medium tabular-nums text-ink">{item.strokeCount}</p>
          </div>
        ) : null}
        {item.frequency != null ? (
          <div className="rounded-xl border border-border bg-surface p-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
              {labels.frequency}
            </p>
            <p className="mt-1 text-sm font-medium tabular-nums text-ink">#{item.frequency}</p>
          </div>
        ) : null}
      </div>

      {item.tip && (
        <aside className="mt-5 rounded-xl bg-accent/10 p-4 text-ink">
          <h2 className="font-bold">{local(locale, "Mẹo nhớ", "Memory aid", "覚え方")}</h2>
          <p className="whitespace-pre-line">{plain(item.tip)}</p>
        </aside>
      )}
      {item.detail
        ?.split("##")
        .map(plain)
        .filter(Boolean)
        .map((part, index) => (
          <p className="mt-4 whitespace-pre-line leading-7 text-ink" key={index}>
            {part}
          </p>
        ))}
      {item.strokeSvgPath && (
        <StudyImage
          src={`/api/kanji/${item.id}/stroke`}
          alt={local(locale, "Thứ tự nét", "Stroke order", "筆順") + " " + item.character}
        />
      )}
      {/* Components / radicals — cross-linked to kanji detail */}
      {item.components?.length ? (
        <section className="mt-6">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
            {labels.components}
          </h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {item.components.map((c) => (
              <Link
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-sm transition-colors hover:border-accent/40 hover:bg-surface-subtle"
                href={`/${locale}/kanji/${c.id}`}
                key={c.id}
              >
                <span className="jp-text text-lg font-bold text-ink" lang="ja">
                  {c.character}
                </span>
                {c.hanViet ? <span className="text-xs text-muted">({c.hanViet})</span> : null}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {/* Example words — cross-linked to dictionary detail */}
      {item.examples.length > 0 ? (
        <section className="mt-6">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
            {labels.examples}
          </h2>
          <ul className="mt-2 space-y-2">
            {item.examples.map((ex) => (
              <li className="flex items-center gap-2" key={ex.id}>
                <Listen locale={locale} text={ex.word} url={ex.audioUrl} />
                <Link
                  className="block flex-1 rounded-xl border border-border bg-surface px-4 py-3 transition-colors hover:border-accent/40 hover:bg-surface-subtle"
                  href={`/${locale}/dictionary/${ex.id}`}
                >
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="jp-text text-sm font-semibold text-ink" lang="ja">
                      {ex.word}
                    </span>
                    {ex.reading ? (
                      <span className="jp-text text-xs text-muted" lang="ja">
                        {ex.reading}
                      </span>
                    ) : null}
                    {ex.hanViet ? <span className="text-xs text-muted">({ex.hanViet})</span> : null}
                  </div>
                  {ex.meaningVi ? (
                    <p className="mt-0.5 text-xs text-muted">{ex.meaningVi}</p>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Cross-links */}
      <nav className="mt-8 flex flex-wrap gap-2 border-t border-border pt-4">
        <Link
          className="inline-flex min-h-9 items-center rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-accent/30 hover:text-ink"
          href={`/${locale}/search?scope=lexeme`}
        >
          {locale === "ja" ? "辞書 →" : locale === "en" ? "Dictionary →" : "Từ điển →"}
        </Link>
        <Link
          className="inline-flex min-h-9 items-center rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-accent/30 hover:text-ink"
          href={`/${locale}/search?scope=grammar`}
        >
          {locale === "ja" ? "文法 →" : locale === "en" ? "Grammar →" : "Ngữ pháp →"}
        </Link>
      </nav>
    </div>
  );
}

function plain(value: string) {
  return value
    .replace(/<br\s*\/?\s*>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .replace(/\*\*/g, "")
    .trim();
}
