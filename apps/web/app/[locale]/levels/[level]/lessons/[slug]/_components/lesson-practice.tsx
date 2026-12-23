"use client";

import { useState, type ReactNode } from "react";
import { Listen, local } from "../../../../../_components/study-media";

export type Word = {
  japanese: string;
  reading: string;
  meaningVi: string;
  audioUrl?: string | null;
  /** Pilot lessons (WEB-648) only. */
  collocationJa?: string;
  collocationVi?: string;
  exampleJa?: string;
  exampleVi?: string;
};
export type Example = {
  japanese: string;
  vietnamese: string;
  noteVi: string;
  audioUrl?: string | null;
};

const control = "min-h-11 rounded-xl px-3 text-sm font-semibold text-accent hover:bg-accent/10";
const entry = "w-full rounded-xl border border-border bg-surface px-3 py-3 text-base text-ink";

function normalize(text: string) {
  return text.trim().replace(/\s+/gu, "").normalize("NFC");
}

export function Recall({
  words,
  locale,
  layout = (cards) => cards
}: {
  words: Word[];
  locale: string;
  /** Arranges the word cards, e.g. one at a time. */
  layout?: (cards: ReactNode[]) => ReactNode;
}) {
  const [results, setResults] = useState<Record<number, boolean>>({});
  if (!words.length) return null;
  return (
    <section className="space-y-3 rounded-2xl border border-border bg-surface p-5 text-ink">
      <h2 className="font-bold">
        {local(locale, "Nhớ lại từ vựng", "Recall the words", "単語を思い出す")}
      </h2>
      <p aria-live="polite" className="text-sm font-medium text-accent">
        {Object.values(results).filter(Boolean).length}/{words.length}{" "}
        {local(locale, "tự nhớ", "recalled", "正解")}
      </p>
      {layout(
        words.map((word, index) => (
          <RecallWord
            key={index}
            word={word}
            locale={locale}
            result={results[index]}
            onAnswer={(correct) =>
              setResults((previous) => ({ ...previous, [index]: previous[index] ?? correct }))
            }
          />
        ))
      )}
    </section>
  );
}

function RecallWord({
  word,
  locale,
  result,
  onAnswer
}: {
  word: Word;
  locale: string;
  result?: boolean;
  onAnswer: (correct: boolean) => void;
}) {
  const [answer, setAnswer] = useState("");
  const value = normalize(answer);
  return (
    <form
      className={
        "rounded-xl border p-3 " +
        (result === undefined
          ? "border-transparent bg-paper"
          : result
            ? "border-success/30 bg-success-soft"
            : "border-warning/30 bg-warning-soft")
      }
      onSubmit={(event) => {
        event.preventDefault();
        if (value)
          onAnswer([word.japanese, word.reading].some((text) => text && normalize(text) === value));
      }}
    >
      <label className="block space-y-2">
        <span className="font-semibold">{word.meaningVi}</span>
        <input
          className={entry + " disabled:text-muted"}
          lang="ja"
          autoComplete="off"
          placeholder={local(
            locale,
            "Gõ từ hoặc cách đọc",
            "Type the word or reading",
            "単語または読み方"
          )}
          value={answer}
          disabled={result !== undefined}
          onChange={(event) => setAnswer(event.target.value)}
        />
      </label>
      {result === undefined ? (
        <div className="mt-2 flex flex-wrap gap-1">
          <button
            className="min-h-11 rounded-xl bg-action px-4 font-semibold text-white disabled:opacity-50"
            disabled={!value}
            type="submit"
          >
            {local(locale, "Kiểm tra", "Check", "確認")}
          </button>
          <button className={control} type="button" onClick={() => onAnswer(false)}>
            {local(locale, "Chưa nhớ — xem đáp án", "Show answer", "答えを見る")}
          </button>
        </div>
      ) : (
        <p role="status" className="mt-2 text-sm text-ink">
          <strong className={result ? "text-success" : "text-warning"}>
            {result
              ? local(locale, "Đúng", "Correct", "正解")
              : local(locale, "Chưa đúng", "Not recalled", "要復習")}
          </strong>{" "}
          ·{" "}
          <span className="text-base font-semibold" lang="ja">
            {word.japanese}（{word.reading}）
          </span>
        </p>
      )}
    </form>
  );
}

export function Shadowing({
  example,
  locale,
  index,
  defaultShowVietnamese = true
}: {
  example: Example;
  locale: string;
  index: number;
  /** false: the Vietnamese starts hidden behind its own toggle (higher levels). */
  defaultShowVietnamese?: boolean;
}) {
  const [show, setShow] = useState(true);
  const [showVi, setShowVi] = useState(defaultShowVietnamese);
  const [rate, setRate] = useState(1);
  return (
    <article className="space-y-2 rounded-xl border border-border p-4">
      <div className="flex flex-wrap items-center gap-1">
        <Listen
          fallback
          locale={locale}
          text={example.japanese}
          label={local(locale, "câu", "sentence", "例文") + " " + (index + 1)}
          url={example.audioUrl}
          rate={rate}
        />
        <span className="inline-flex rounded-xl border border-border p-0.5">
          {[0.75, 1].map((speed) => (
            <button
              key={speed}
              type="button"
              aria-pressed={rate === speed}
              onClick={() => setRate(speed)}
              className="min-h-11 min-w-11 rounded-lg px-2 text-sm font-semibold tabular-nums text-muted aria-pressed:bg-accent/10 aria-pressed:text-accent"
            >
              {speed}×
            </button>
          ))}
        </span>
        <button
          type="button"
          className={control + " ml-auto"}
          aria-expanded={show}
          onClick={() => setShow(!show)}
        >
          {show
            ? local(locale, "Ẩn chữ", "Hide text", "非表示")
            : local(locale, "Hiện chữ", "Show text", "表示")}
        </button>
      </div>
      {show ? (
        <>
          <p className="whitespace-pre-line text-lg leading-8 text-ink" lang="ja">
            {example.japanese}
          </p>
          {!defaultShowVietnamese && (
            <button
              type="button"
              className={control}
              aria-expanded={showVi}
              onClick={() => setShowVi(!showVi)}
            >
              {showVi
                ? local(locale, "Ẩn tiếng Việt", "Hide Vietnamese", "ベトナム語を隠す")
                : local(locale, "Hiện tiếng Việt", "Show Vietnamese", "ベトナム語を表示")}
            </button>
          )}
          {showVi && (
            <>
              <p className="text-sm text-muted">{example.vietnamese}</p>
              {example.noteVi && <p className="text-sm text-muted">{example.noteVi}</p>}
            </>
          )}
        </>
      ) : (
        <p className="rounded-lg border border-dashed border-border px-3 py-4 text-center text-sm text-muted">
          {local(
            locale,
            "Nghe rồi nói theo, không nhìn chữ",
            "Listen, then repeat without the text",
            "文字を見ずに聞いて繰り返す"
          )}
        </p>
      )}
    </article>
  );
}

export function Production({
  pattern,
  examples,
  locale
}: {
  pattern: string;
  examples: Example[];
  locale: string;
}) {
  const [show, setShow] = useState(false);
  const criteria = [
    local(locale, "Đúng mẫu", "Correct pattern", "文型が正しい"),
    local(locale, "Đúng thông tin", "Accurate information", "内容が正しい"),
    local(locale, "Lịch sự", "Polite", "丁寧な表現")
  ];
  return (
    <div className="mt-3 text-sm text-ink">
      <label className="block font-medium">
        {local(locale, "Tự đặt câu với", "Write a sentence using", "例文を作る")} {pattern}
        <textarea className={entry + " mt-1 font-normal"} lang="ja" rows={2} />
      </label>
      {examples.length > 0 && (
        <button
          className={control}
          type="button"
          aria-expanded={show}
          onClick={() => setShow(!show)}
        >
          {show
            ? local(locale, "Ẩn ví dụ", "Hide examples", "例文を隠す")
            : local(locale, "Xem ví dụ của bài", "See lesson examples", "例文を見る")}
        </button>
      )}
      {show &&
        examples.map((example, index) => (
          <p className="mb-2" key={index}>
            <span lang="ja">{example.japanese}</span> · {example.vietnamese}
          </p>
        ))}
      <fieldset className="mt-2">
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
    </div>
  );
}
