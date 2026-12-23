"use client";

import type { ReactNode } from "react";
import { collapsesVietnamese } from "./lesson-dialogue-player";
import { VietnameseText } from "./lesson-japanese";
import { useKept } from "./lesson-memory";
import { SelfCheck } from "./lesson-practice";
import { TextSwitch } from "./lesson-text-switch";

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
  vietnamese: string;
  explanationVi: string;
  contrast: string;
  commonMistake: string;
  productionSection: string;
  yourAnswer: string;
  model: string;
  selfCheck: string;
  fitsSituation: string;
  usesPattern: string;
  rightPoliteness: string;
};

const control = "min-h-11 rounded-xl px-3 text-sm font-semibold text-accent hover:bg-accent/10";
const entry = "w-full rounded-xl border border-border bg-surface px-3 py-3 text-base text-ink";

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
          {word.collocationVi && (
            <span className="text-muted">
              {" "}
              · <VietnameseText text={word.collocationVi} />
            </span>
          )}
        </p>
      )}
      {word.exampleJa && (
        <p>
          <span className="text-ink" lang="ja">
            {word.exampleJa}
          </span>
          {word.exampleVi && (
            <span className="block text-muted">
              <VietnameseText text={word.exampleVi} />
            </span>
          )}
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
  const [showVi, setShowVi] = useKept(`grammar:${item.pattern}:vi`, !collapsed);
  if (!item.structureJa && !item.contrastJa && !item.pitfallVi) return null;
  const hasVietnamese = Boolean(item.contrastVi || item.pitfallVi);
  return (
    <div className="mt-1 space-y-1 text-sm">
      {item.structureJa && (
        <p className="rounded-lg bg-paper px-2 py-1 text-ink" lang="ja">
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
        <TextSwitch label={labels.explanationVi} checked={showVi} onChange={setShowVi} />
      )}
      {showVi && item.contrastVi && (
        <p className="text-muted">
          <VietnameseText text={item.contrastVi} />
        </p>
      )}
      {showVi && item.pitfallVi && (
        <p className="rounded-lg bg-warning-soft px-3 py-2 text-warning">
          <span className="font-semibold">{labels.commonMistake}: </span>
          <VietnameseText text={item.pitfallVi} />
        </p>
      )}
    </div>
  );
}

/** Situation → the learner says or writes it → the model answer on request. */
export function ProductionTasks({
  tasks,
  levelCode,
  labels,
  layout = (cards) => cards
}: {
  tasks: ProductionTask[];
  levelCode: string;
  labels: PilotLabels;
  /** Arranges the task cards, e.g. one at a time. */
  layout?: (cards: ReactNode[]) => ReactNode;
}) {
  if (!tasks.length) return null;
  return (
    <section
      className="space-y-2 rounded-2xl border border-border bg-surface p-3 text-ink"
      data-testid="lesson-production-tasks"
    >
      <h2 className="font-bold">{labels.productionSection}</h2>
      {layout(
        tasks.map((task, index) => (
          <ProductionTaskCard
            key={index}
            task={task}
            index={index}
            levelCode={levelCode}
            labels={labels}
          />
        ))
      )}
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
  const [draft, setDraft] = useKept(`task:${index}`, "");
  const [showModel, setShowModel] = useKept(`task:${index}:model`, false);
  const [showModelVi, setShowModelVi] = useKept(`task:${index}:vi`, !collapsed);
  const criteria = [labels.fitsSituation, labels.usesPattern, labels.rightPoliteness];
  return (
    <article className="space-y-1 text-sm">
      <p className="text-base font-semibold leading-7" lang="ja">
        {index + 1}. {task.promptJa}
      </p>
      <p className="text-muted">
        <VietnameseText text={task.promptVi} />
      </p>
      <label className="block font-medium">
        {labels.yourAnswer}
        <textarea
          className={entry + " mt-1 font-normal"}
          lang="ja"
          rows={2}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
      </label>
      <button
        type="button"
        className={control + " after:ml-1 after:content-['▾'] aria-expanded:after:content-['▴']"}
        aria-expanded={showModel}
        onClick={() => setShowModel(!showModel)}
      >
        {labels.model}
      </button>
      {showModel && (
        <div className="space-y-1 rounded-lg bg-paper px-3 py-2">
          <p className="text-base leading-7" lang="ja">
            {task.modelJa}
          </p>
          {collapsed && (
            <TextSwitch label={labels.vietnamese} checked={showModelVi} onChange={setShowModelVi} />
          )}
          {showModelVi && (
            <p className="text-muted">
              <VietnameseText text={task.modelVi} />
            </p>
          )}
        </div>
      )}
      <SelfCheck
        className="flex flex-wrap gap-x-4"
        criteria={criteria}
        name={`task:${index}`}
        title={labels.selfCheck}
      />
    </article>
  );
}
