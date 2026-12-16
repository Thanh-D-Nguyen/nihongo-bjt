"use client";

import { EmptyState, ErrorState, LoadingSkeleton, TabButton, TabsList } from "@nihongo-bjt/ui";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import { useGoAuth } from "../../../../lib/go-auth-provider";
import { learnerApiFetchOptional } from "../../../../lib/learner-api";
import { StudyTrackTabs, type StudyTrackTabsLabels } from "../../levels/_components/study-track-tabs";
import { newsLevelLabel } from "./nhk-text";

type NewsType = "easy" | "normal" | "business" | "livedoor";

interface NhkArticle {
  id: string;
  title: string;
  publishedAt: string;
  imageUrl: string | null;
  difficulty: string | null;
  url: string;
  sourceType?: NewsType;
  hasBody: boolean;
}

interface Labels {
  backToHome: string;
  title: string;
  difficulty: string;
  loading: string;
  errorLoad: string;
  levelTemplate?: string;
}

interface HomepageLabels {
  newsEasy: string;
  newsEmpty: string;
  newsNormal: string;
  newsBusiness?: string;
  newsLivedoor?: string;
  newsTimeAgo: string;
  newsMinutesAgo: string;
  newsHoursAgo: string;
  newsDaysAgo: string;
  newsLoadMore?: string;
  newsRead?: string;
  newsContentUnavailable?: string;
  newsLatestPublished?: string;
  newsStale?: string;
}

function sourceTabLabel(type: NewsType, labels: HomepageLabels): string {
  switch (type) {
    case "easy":
      return labels.newsEasy;
    case "business":
      return labels.newsBusiness ?? "NHK Business";
    case "livedoor":
      return labels.newsLivedoor ?? "Livedoor Business";
    default:
      return labels.newsNormal;
  }
}

function timeAgo(dateStr: string, labels: HomepageLabels): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) {
    return labels.newsTimeAgo.replace("{time}", labels.newsMinutesAgo.replace("{n}", String(Math.max(1, minutes))));
  }
  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return labels.newsTimeAgo.replace("{time}", labels.newsHoursAgo.replace("{n}", String(hours)));
  }
  const days = Math.floor(hours / 24);
  return labels.newsTimeAgo.replace("{time}", labels.newsDaysAgo.replace("{n}", String(days)));
}

export function NhkNewsListClient({
  labels,
  homepageLabels,
  locale,
  studyTrackLabels,
}: {
  labels: Labels;
  homepageLabels: HomepageLabels;
  locale: string;
  studyTrackLabels?: StudyTrackTabsLabels;
}) {
  const auth = useGoAuth();
  const PAGE_SIZE = 12;
  const [activeType, setActiveType] = useState<NewsType>("easy");
  const [articles, setArticles] = useState<NhkArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [readArticleIds, setReadArticleIds] = useState<Set<string>>(new Set());
  const latestPublished = articles.reduce((latest, article) => Math.max(latest, Date.parse(article.publishedAt) || 0), 0);

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    setHasMore(true);
    try {
      const res = await learnerApiFetchOptional(
        `/api/nhk-news?type=${activeType}&limit=${PAGE_SIZE}&offset=0&locale=${locale}`
      );
      if (!res?.ok) throw new Error("Failed");
      const data: NhkArticle[] = await res.json();
      setArticles(data);
      setHasMore(data.length >= PAGE_SIZE);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [activeType, locale]);

  const loadMore = useCallback(async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    try {
      const res = await learnerApiFetchOptional(
        `/api/nhk-news?type=${activeType}&limit=${PAGE_SIZE}&offset=${articles.length}&locale=${locale}`
      );
      if (!res?.ok) throw new Error("Failed");
      const data: NhkArticle[] = await res.json();
      setArticles((prev) => [...prev, ...data]);
      setHasMore(data.length >= PAGE_SIZE);
    } catch { /* silent */ } finally {
      setLoadingMore(false);
    }
  }, [activeType, articles.length, hasMore, loadingMore, locale]);

  useEffect(() => {
    void load();
  }, [load]);

  // Fetch reading progress for loaded articles
  useEffect(() => {
    if (!auth.userId || articles.length === 0) return;
    const ids = articles.map((a) => a.id).join(",");
    void learnerApiFetchOptional(`/api/nhk-news/reading/progress?articleIds=${encodeURIComponent(ids)}`)
      .then(async (r) => {
        if (!r?.ok) return;
        const data: { articleId: string }[] = await r.json();
        setReadArticleIds(new Set(data.map((d) => d.articleId)));
      })
      .catch(() => {});
  }, [auth.userId, articles]);

  return (
    <main className="py-6">
      <StudyTrackTabs activeTrack="reading" className="mb-5" labels={studyTrackLabels} locale={locale} />

      <h1 className="mb-2 text-2xl font-bold text-ink">{labels.title}</h1>

      <TabsList className="mt-4 flex w-full flex-wrap sm:w-fit">
        {(["easy", "normal", "business", "livedoor"] as const).map((type) => (
          <TabButton active={activeType === type} key={type} onClick={() => setActiveType(type)}>
            {sourceTabLabel(type, homepageLabels)}
          </TabButton>
        ))}
      </TabsList>
      {!loading && !error && latestPublished > 0 && <p className="mt-4 text-sm text-muted" role="status">
        {homepageLabels.newsLatestPublished?.replace("{time}", new Date(latestPublished).toLocaleDateString(locale))}
        {Date.now() - latestPublished > 7 * 86400000 && <> {homepageLabels.newsStale}</>}
      </p>}

      {loading && (
        <div aria-busy className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4].map((i) => (
            <LoadingSkeleton className="h-64 rounded-2xl" key={i} />
          ))}
        </div>
      )}

      {error ? <ErrorState className="mt-6" description={labels.errorLoad} title={labels.title} /> : null}

      {!loading && !error && articles.length === 0 ? (
        <EmptyState className="mt-6" description={homepageLabels.newsEmpty} title={labels.title} />
      ) : null}

      {!loading && !error && articles.length > 0 && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <Link
              key={article.id}
              href={`/${locale}/news/${article.id}`}
              className="group flex flex-col overflow-hidden rounded-2xl bg-surface shadow-sm ring-1 ring-border transition-all hover:shadow-md hover:-translate-y-0.5"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-paper">
                {article.imageUrl ? (
                  <img
                    alt={article.title}
                    className="h-full w-full object-contain"
                    decoding="async"
                    height={360}
                    width={640}
                    loading={index < 6 ? "eager" : "lazy"}
                    src={article.imageUrl}
                  />
                ) : (
                  <div
                    className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${
                      activeType === "easy"
                        ? "from-sky-600 via-blue-700 to-indigo-900"
                        : "from-[#1B2A4A] via-slate-800 to-indigo-950"
                    } text-white select-none`}
                  >
                    <span className="rounded-lg border border-white/20 bg-white/10 px-3 py-1 text-xs font-black tracking-widest backdrop-blur-sm">
                      {activeType === "easy" ? "NHK NEWS EASY" : activeType === "business" ? "NHK BUSINESS" : activeType === "livedoor" ? "LIVEDOOR ECO" : "NHK NEWS WEB"}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="mb-2 flex flex-wrap items-center gap-1.5">
                  <span
                    className={
                      activeType === "easy"
                        ? "inline-flex min-h-6 items-center rounded-full bg-accent-soft px-2.5 text-[11px] font-semibold leading-none text-brand-accent"
                        : "inline-flex min-h-6 items-center rounded-full bg-paper px-2.5 text-[11px] font-semibold leading-none text-muted ring-1 ring-border"
                    }
                  >
                    {sourceTabLabel(activeType, homepageLabels)}
                  </span>
                  {newsLevelLabel(article.difficulty, article.sourceType ?? activeType, labels.levelTemplate) ? (
                    <span className="inline-flex min-h-6 items-center rounded-full bg-paper px-2.5 text-[11px] font-semibold leading-none text-muted ring-1 ring-border">
                      {newsLevelLabel(article.difficulty, article.sourceType ?? activeType, labels.levelTemplate)}
                    </span>
                  ) : null}
                  {readArticleIds.has(article.id) && (
                    <span className="inline-flex min-h-6 items-center gap-0.5 rounded-full bg-accent-soft px-2.5 text-[11px] font-semibold leading-none text-brand-accent">
                      <svg aria-hidden="true" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" /></svg>
                      {homepageLabels.newsRead ?? "Đã đọc"}
                    </span>
                  )}
                </div>
                <h2 className="line-clamp-2 text-sm font-semibold text-ink" lang="ja">
                  {article.title}
                </h2>
                {!article.hasBody && <p className="mt-2 text-xs text-muted">{homepageLabels.newsContentUnavailable}</p>}
                <p className="mt-auto pt-2 text-xs text-muted">
                  {timeAgo(article.publishedAt, homepageLabels)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {!loading && !error && hasMore && articles.length > 0 && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            disabled={loadingMore}
            onClick={() => void loadMore()}
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-ink px-6 text-sm font-semibold text-surface transition hover:bg-ink/90 disabled:opacity-50"
          >
            {loadingMore ? labels.loading : homepageLabels.newsLoadMore ?? "Xem thêm"}
          </button>
        </div>
      )}
    </main>
  );
}
