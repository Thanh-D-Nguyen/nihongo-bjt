"use client";

import { useState } from "react";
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

/** UI copy of the pilot sections (messages/*.json lessonDetail.pilot). */
export type PilotLabels = {
  showVietnamese: string;
  hideVietnamese: string;
  showExplanationVi: string;
  hideExplanationVi: string;
  contrast: string;
  commonMistake: string;
  productionSection: string;
  yourAnswer: string;
  showModel: string;
  hideModel: string;
  selfCheck: string;
  fitsSituation: string;
  usesPattern: string;
  rightPoliteness: string;
};

const control = "min-h-11 rounded-xl px-3 text-sm font-semibold text-accent hover:bg-accent/10";
const entry = "w-full rounded-xl border border-border bg-surface px-3 py-3 text-base text-ink";

function VietnameseToggle({
  shown,
  onToggle,
  labels,
  explanation = false
}: {
  shown: boolean;
  onToggle: () => void;
  labels: PilotLabels;
  explanation?: boolean;
}) {
  return (
    <button type="button" className={control} aria-expanded={shown} onClick={onToggle}>
      {explanation
        ? shown
          ? labels.hideExplanationVi
          : labels.showExplanationVi
        : shown
          ? labels.hideVietnamese
          : labels.showVietnamese}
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
  labels
}: {
  item: GrammarPoint;
  levelCode: string;
  labels: PilotLabels;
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
          <span className="font-semibold text-ink">{labels.contrast}: </span>
          <span className="text-ink" lang="ja">
            {item.contrastJa}
          </span>
        </p>
      )}
      {collapsed && hasVietnamese && (
        <VietnameseToggle
          explanation
          labels={labels}
          shown={showVi}
          onToggle={() => setShowVi(!showVi)}
        />
      )}
      {showVi && item.contrastVi && <p className="text-muted">{item.contrastVi}</p>}
      {showVi && item.pitfallVi && (
        <p className="rounded-lg bg-warning-soft px-3 py-2 text-warning">
          <span className="font-semibold">{labels.commonMistake}: </span>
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
  labels
}: {
  tasks: ProductionTask[];
  levelCode: string;
  labels: PilotLabels;
}) {
  if (!tasks.length) return null;
  return (
    <section
      className="space-y-3 rounded-2xl border border-border bg-surface p-5 text-ink"
      data-testid="lesson-production-tasks"
    >
      <h2 className="font-bold">{labels.productionSection}</h2>
      {tasks.map((task, index) => (
        <ProductionTaskCard
          key={index}
          task={task}
          index={index}
          levelCode={levelCode}
          labels={labels}
        />
      ))}
    </section>
  );
}

function ProductionTaskCard({
  task,
  index,
  levelCode,
  labels
}: {
  task: ProductionTask;
  index: number;
  levelCode: string;
  labels: PilotLabels;
}) {
  const collapsed = collapsesVietnamese(levelCode);
  const [showModel, setShowModel] = useState(false);
  const [showModelVi, setShowModelVi] = useState(!collapsed);
  const criteria = [labels.fitsSituation, labels.usesPattern, labels.rightPoliteness];
  return (
    <article className="space-y-2 rounded-xl bg-paper p-4 text-sm">
      <p className="text-base font-semibold leading-7" lang="ja">
        {index + 1}. {task.promptJa}
      </p>
      <p className="text-muted">{task.promptVi}</p>
      <label className="block font-medium">
        {labels.yourAnswer}
        <textarea className={entry + " mt-1 font-normal"} lang="ja" rows={3} />
      </label>
      <button
        type="button"
        className={control}
        aria-expanded={showModel}
        onClick={() => setShowModel(!showModel)}
      >
        {showModel ? labels.hideModel : labels.showModel}
      </button>
      {showModel && (
        <div className="space-y-1 rounded-lg bg-surface px-3 py-2">
          <p className="text-base leading-7" lang="ja">
            {task.modelJa}
          </p>
          {collapsed && (
            <VietnameseToggle
              labels={labels}
              shown={showModelVi}
              onToggle={() => setShowModelVi(!showModelVi)}
            />
          )}
          {showModelVi && <p className="text-muted">{task.modelVi}</p>}
        </div>
      )}
      <fieldset>
        <legend className="font-semibold">{labels.selfCheck}</legend>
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
