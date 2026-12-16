"use client";

import { cn } from "@nihongo-bjt/ui";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useGoAuth } from "../../../../lib/go-auth-provider";
import { learnerApiFetch } from "../../../../lib/learner-api";
import { StudyTrackTabs, type StudyTrackTabsLabels } from "../../levels/_components/study-track-tabs";

interface Scenario {
  id: string;
  slug: string;
  titleVi: string;
  titleJa?: string | null;
  descriptionVi: string | null;
  difficulty: string;
  category: string;
  iconEmoji: string;
  estimatedMin: number;
  _count: { steps: number; attempts: number };
}

interface ScenarioListCopy {
  title: string;
  description: string;
  difficulty: Record<string, string>;
  categories: Record<string, string>;
  duration: string;
  steps: string;
  stepsOne?: string;
  attempts: string;
  attemptsOne?: string;
  empty: string;
  loadError: string;
  retry: string;
  searchLabel?: string;
  searchPlaceholder?: string;
  groupLabel?: string;
  groupAll?: string;
  groupWork?: string;
  groupLife?: string;
  difficultyLabel?: string;
  difficultyAll?: string;
  noMatch?: string;
}

// Report #100: workplace scenarios and everyday-life scenarios are told apart.
const WORK_CATEGORIES = new Set(["email", "phone", "meeting", "work"]);
type ScenarioGroup = "all" | "work" | "life";

function normalizeSearch(value: string) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim();
}

function formatCountLabel(count: number, plural: string, singular?: string): string {
  const template = count === 1 && singular ? singular : plural;
  return template.replace("{count}", String(count));
}

const DIFFICULTY_COLORS: Record<string, string> = {
  beginner: "bg-matcha-soft text-matcha-strong dark:text-matcha",
  intermediate: "bg-amber-soft text-amber-strong",
  advanced: "bg-sakura-soft text-sakura-strong",
};

export function ScenarioListClient({
  locale,
  copy,
  studyTrackLabels
}: {
  locale: string;
  copy: ScenarioListCopy;
  studyTrackLabels?: StudyTrackTabsLabels;
}) {
  const { userId } = useGoAuth();
  const router = useRouter();
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [group, setGroup] = useState<ScenarioGroup>("all");
  const [difficulty, setDifficulty] = useState("all");
  const [query, setQuery] = useState("");
  // Report #101: filter by group and level, and search by name.
  const needle = normalizeSearch(query);
  const visible = scenarios.filter((scenario) => {
    if (group === "work" && !WORK_CATEGORIES.has(scenario.category)) return false;
    if (group === "life" && WORK_CATEGORIES.has(scenario.category)) return false;
    if (difficulty !== "all" && scenario.difficulty !== difficulty) return false;
    if (!needle) return true;
    return [scenario.titleVi, scenario.titleJa ?? "", scenario.descriptionVi ?? ""].some((text) =>
      normalizeSearch(text).includes(needle)
    );
  });
  const difficulties = [...new Set(scenarios.map((scenario) => scenario.difficulty))];
  const groups = new Map<string, Scenario[]>();
  for (const scenario of visible) {
    groups.set(scenario.category, [...(groups.get(scenario.category) ?? []), scenario]);
  }

  const load = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    setError(false);
    try {
      const r = await learnerApiFetch("/api/scenarios");
      if (!r.ok) throw new Error("load scenarios");
      const data: unknown = await r.json();
      if (!Array.isArray(data)) throw new Error("invalid scenarios response");
      setScenarios(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    void load();
  }, [load]);

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl p-4 space-y-4">
        <StudyTrackTabs activeTrack="scenarios" className="mb-1" labels={studyTrackLabels} locale={locale} />
        <div className="h-8 w-48 rounded bg-ink/10 animate-pulse" />
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-28 rounded-2xl bg-ink/5 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl p-4">
      <StudyTrackTabs activeTrack="scenarios" className="mb-5" labels={studyTrackLabels} locale={locale} />
      <h1 className="text-xl font-black text-ink mb-1">
        💼 {copy.title}
      </h1>
      <p className="text-sm text-muted mb-6">
        {copy.description}
      </p>

      {scenarios.length > 0 && (
        <div className="mb-6 space-y-3">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label={copy.searchLabel ?? "Tìm tình huống"}
            placeholder={copy.searchPlaceholder ?? copy.searchLabel ?? "Tìm tình huống"}
            className="min-h-11 w-full rounded-xl border border-border bg-surface px-3 text-sm text-ink placeholder:text-muted"
          />
          <div className="flex flex-wrap gap-2" role="group" aria-label={copy.groupLabel ?? "Nhóm"}>
            {(["all", "work", "life"] as const).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={group === value}
                onClick={() => setGroup(value)}
                className={cn(
                  "min-h-9 rounded-full border px-3 text-xs font-semibold",
                  group === value ? "border-ink bg-ink text-surface" : "border-border bg-surface text-ink hover:bg-ink/5",
                )}
              >
                {value === "all" ? copy.groupAll ?? "Tất cả" : value === "work" ? copy.groupWork ?? "Công sở" : copy.groupLife ?? "Đời sống"}
              </button>
            ))}
          </div>
          {difficulties.length > 1 && (
            <div className="flex flex-wrap gap-2" role="group" aria-label={copy.difficultyLabel ?? "Cấp độ"}>
              {["all", ...difficulties].map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={difficulty === value}
                  onClick={() => setDifficulty(value)}
                  className={cn(
                    "min-h-9 rounded-full border px-3 text-xs font-semibold",
                    difficulty === value ? "border-ink bg-ink text-surface" : "border-border bg-surface text-ink hover:bg-ink/5",
                  )}
                >
                  {value === "all" ? copy.difficultyAll ?? copy.groupAll ?? "Tất cả" : copy.difficulty[value] ?? value}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="space-y-8">
        {[...groups].map(([category, items]) => (
          <section key={category}>
            <h2 className="mb-3 text-lg font-bold text-ink">{copy.categories[category] ?? category.replace(/[_-]+/g, " ")}</h2>
            <div className="space-y-3">
              {items.map((s) => (
                <button
                  key={s.id}
                  onClick={() => router.push(`/${locale}/scenarios/${s.id}`)}
                  className="w-full rounded-2xl border border-border bg-surface p-4 text-left shadow-sm transition-all hover:shadow-md hover:border-border-hover active:scale-[0.99]"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{s.iconEmoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-ink truncate">
                          {locale === "vi" ? s.titleVi : s.titleJa || s.titleVi}
                        </h3>
                        <span
                          className={cn(
                            "rounded-full px-2 py-0.5 text-[10px] font-bold",
                            DIFFICULTY_COLORS[s.difficulty] ?? "bg-ink/10 text-ink",
                          )}
                        >
                          {copy.difficulty[s.difficulty] ?? s.difficulty}
                        </span>
                      </div>
                      {locale === "vi" && s.descriptionVi && (
                        <p className="mt-1 text-xs text-muted line-clamp-2">
                          {s.descriptionVi}
                        </p>
                      )}
                      <div className="mt-2 flex gap-3 text-[10px] text-muted">
                        <span>{copy.duration.replace("{count}", String(s.estimatedMin))}</span>
                        <span>{formatCountLabel(s._count.steps, copy.steps, copy.stepsOne)}</span>
                        <span>{formatCountLabel(s._count.attempts, copy.attempts, copy.attemptsOne)}</span>
                      </div>
                    </div>
                    <span className="text-muted text-sm">→</span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>

      {error && (
        <div role="alert" className="text-center py-8">
          <p className="text-sm text-sakura-strong">{copy.loadError}</p>
          <button
            type="button"
            onClick={() => void load()}
            className="mt-3 min-h-12 rounded-xl border border-border bg-surface px-4 font-semibold text-ink hover:bg-ink/5"
          >
            {copy.retry}
          </button>
        </div>
      )}

      {!error && scenarios.length > 0 && visible.length === 0 && (
        <p className="py-8 text-center text-sm text-muted">{copy.noMatch ?? copy.empty}</p>
      )}

      {!error && scenarios.length === 0 && (
        <div className="text-center py-12">
          <p className="text-4xl">💼</p>
          <p className="mt-3 text-sm text-muted">{copy.empty}</p>
        </div>
      )}
    </div>
  );
}
