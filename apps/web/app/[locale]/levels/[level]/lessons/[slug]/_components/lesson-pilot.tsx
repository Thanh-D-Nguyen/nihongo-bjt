"use client";

import { useState } from "react";
import { local } from "../../../../../_components/study-media";
import { collapsesVietnamese } from "./lesson-dialogue-player";

// WEB-648 pilot lesson sections. Every field is optional: regular lessons
// carry none of them and render exactly as before.

export type GrammarPoint = {
  pattern: string;
  explanationVi: string;
  structureJa?: string;
  contrastJa?: string;
  contrastVi?: string;
  pitfallVi?: string;
};

export type ProductionTask = {
  promptJa: string;
  promptVi: string;
  modelJa: string;
  modelVi: string;
};

const control = "min-h-11 rounded-xl px-3 text-sm font-semibold text-accent hover:bg-accent/10";
const entry = "w-full rounded-xl border border-border bg-surface px-3 py-3 text-base text-ink";

function VietnameseToggle({
  shown,
  onToggle,
  locale,
  explanation = false
}: {
  shown: boolean;
  onToggle: () => void;
  locale: string;
  explanation?: boolean;
}) {
  return (
    <button type="button" className={control} aria-expanded={shown} onClick={onToggle}>
      {explanation
        ? shown
          ? local(
              locale,
              "Ẩn giải thích tiếng Việt",
              "Hide Vietnamese explanation",
              "ベトナム語の解説を隠す"
            )
          : local(
              locale,
              "Hiện giải thích tiếng Việt",
              "Show Vietnamese explanation",
              "ベトナム語の解説を表示"
            )
        : shown
          ? local(locale, "Ẩn tiếng Việt", "Hide Vietnamese", "ベトナム語を隠す")
          : local(locale, "Hiện tiếng Việt", "Show Vietnamese", "ベトナム語を表示")}
    </button>
  );
}

/** Collocation and example under a lesson word, when the lesson provides them. */
export function WordEnrichment({
  word
}: {
  word: { collocationJa?: string; collocationVi?: string; exampleJa?: string; exampleVi?: string };
}) {
  if (!word.collocationJa && !word.exampleJa) return null;
  return (
    <dd className="col-span-2 space-y-1 rounded-lg bg-paper px-3 py-2 text-sm">
      {word.collocationJa && (
        <p>
          <span className="font-semibold text-ink" lang="ja">
            {word.collocationJa}
          </span>
          {word.collocationVi && <span className="text-muted"> · {word.collocationVi}</span>}
        </p>
      )}
      {word.exampleJa && (
        <p>
          <span className="text-ink" lang="ja">
            {word.exampleJa}
          </span>
          {word.exampleVi && <span className="block text-muted">{word.exampleVi}</span>}
        </p>
      )}
    </dd>
  );
}

/** Form, a confusable contrast and the Vietnamese learner pitfall of a grammar point. */
export function GrammarEnrichment({
  item,
  levelCode,
  locale
}: {
  item: GrammarPoint;
  levelCode: string;
  locale: string;
}) {
  const collapsed = collapsesVietnamese(levelCode);
  const [showVi, setShowVi] = useState(!collapsed);
  if (!item.structureJa && !item.contrastJa && !item.pitfallVi) return null;
  const hasVietnamese = Boolean(item.contrastVi || item.pitfallVi);
  return (
    <div className="mt-2 space-y-2 text-sm">
      {item.structureJa && (
        <p className="rounded-lg bg-surface px-3 py-2 text-ink" lang="ja">
          {item.structureJa}
        </p>
      )}
      {item.contrastJa && (
        <p>
          <span className="font-semibold text-ink">
            {local(locale, "Đối chiếu", "Contrast", "比較")}:{" "}
          </span>
          <span className="text-ink" lang="ja">
            {item.contrastJa}
          </span>
        </p>
      )}
      {collapsed && hasVietnamese && (
        <VietnameseToggle
          explanation
          locale={locale}
          shown={showVi}
          onToggle={() => setShowVi(!showVi)}
        />
      )}
      {showVi && item.contrastVi && <p className="text-muted">{item.contrastVi}</p>}
      {showVi && item.pitfallVi && (
        <p className="rounded-lg bg-warning-soft px-3 py-2 text-warning">
          <span className="font-semibold">
            {local(locale, "Lỗi hay gặp", "Common mistake", "よくある間違い")}:{" "}
          </span>
          {item.pitfallVi}
        </p>
      )}
    </div>
  );
}

/** Situation → the learner says or writes it → the model answer on request. */
export function ProductionTasks({
  tasks,
  levelCode,
  locale
}: {
  tasks: ProductionTask[];
  levelCode: string;
  locale: string;
}) {
  if (!tasks.length) return null;
  return (
    <section
      className="space-y-3 rounded-2xl border border-border bg-surface p-5 text-ink"
      data-testid="lesson-production-tasks"
    >
      <h2 className="font-bold">
        {local(locale, "Tự nói trong tình huống", "Say it in context", "場面で言ってみよう")}
      </h2>
      {tasks.map((task, index) => (
        <ProductionTaskCard
          key={index}
          task={task}
          index={index}
          levelCode={levelCode}
          locale={locale}
        />
      ))}
    </section>
  );
}

function ProductionTaskCard({
  task,
  index,
  levelCode,
  locale
}: {
  task: ProductionTask;
  index: number;
  levelCode: string;
  locale: string;
}) {
  const collapsed = collapsesVietnamese(levelCode);
  const [showModel, setShowModel] = useState(false);
  const [showModelVi, setShowModelVi] = useState(!collapsed);
  const criteria = [
    local(locale, "Đúng tình huống", "Fits the situation", "場面に合っている"),
    local(locale, "Dùng mẫu của bài", "Uses the lesson pattern", "課の表現を使った"),
    local(locale, "Lịch sự đúng mức", "Right politeness", "丁寧さが適切")
  ];
  return (
    <article className="space-y-2 rounded-xl bg-paper p-4 text-sm">
      <p className="text-base font-semibold leading-7" lang="ja">
        {index + 1}. {task.promptJa}
      </p>
      <p className="text-muted">{task.promptVi}</p>
      <label className="block font-medium">
        {local(locale, "Câu trả lời của bạn", "Your answer", "あなたの答え")}
        <textarea className={entry + " mt-1 font-normal"} lang="ja" rows={3} />
      </label>
      <button
        type="button"
        className={control}
        aria-expanded={showModel}
        onClick={() => setShowModel(!showModel)}
      >
        {showModel
          ? local(locale, "Ẩn đáp án mẫu", "Hide model answer", "模範解答を隠す")
          : local(locale, "Hiện đáp án mẫu", "Show model answer", "模範解答を見る")}
      </button>
      {showModel && (
        <div className="space-y-1 rounded-lg bg-surface px-3 py-2">
          <p className="text-base leading-7" lang="ja">
            {task.modelJa}
          </p>
          {collapsed && (
            <VietnameseToggle
              locale={locale}
              shown={showModelVi}
              onToggle={() => setShowModelVi(!showModelVi)}
            />
          )}
          {showModelVi && <p className="text-muted">{task.modelVi}</p>}
        </div>
      )}
      <fieldset>
        <legend className="font-semibold">
          {local(locale, "Tự đánh giá", "Self-check", "自己評価")}
        </legend>
        {criteria.map((label) => (
          <label className="flex min-h-11 items-center gap-2" key={label}>
            <input className="size-5 accent-accent" type="checkbox" />
            {label}
          </label>
        ))}
      </fieldset>
    </article>
  );
}
