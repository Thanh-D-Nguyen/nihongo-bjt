export type FuriganaSegment = { text: string; reading?: string };

/**
 * Shows Japanese text with furigana over each known kanji word. Falls back to
 * the plain text when the segments are missing or don't spell the same text.
 */
export function FuriganaText({ text, segments }: { text: string; segments?: FuriganaSegment[] | null }) {
  if (!segments || segments.length === 0 || segments.map((segment) => segment.text).join("") !== text) {
    return <>{text}</>;
  }
  return (
    <>
      {segments.map((segment, index) =>
        segment.reading ? (
          <ruby key={index}>
            {segment.text}
            <rt className="text-[0.6em] font-normal">{segment.reading}</rt>
          </ruby>
        ) : (
          <span key={index}>{segment.text}</span>
        )
      )}
    </>
  );
}
