import type { QuestionEvent } from "../battle-types";

export function BattleDocument({ question }: { question: QuestionEvent["question"] }) {
  const { scenario, imageUrl, imageAlt } = question;
  if (!scenario && !imageUrl && !imageAlt) return null;

  return (
    <div className="space-y-2 whitespace-pre-wrap break-words text-base leading-7 text-ink" lang="ja">
      {scenario && <p>{scenario}</p>}
      {imageUrl && (
        <img
          src={imageUrl}
          alt={imageAlt ?? ""}
          className="mx-auto max-h-80 max-w-full rounded-lg object-contain"
        />
      )}
      {imageAlt && imageAlt !== scenario && (
        <p className="text-sm leading-6 text-muted" aria-hidden={imageUrl ? true : undefined}>{imageAlt}</p>
      )}
    </div>
  );
}
