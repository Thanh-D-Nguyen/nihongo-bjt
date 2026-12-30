import { Fragment } from "react";

// WEB-651: Japanese in a pilot lesson is at least 18 px, also where a Vietnamese
// explanation quotes it. Furigana (rt) is the only smaller Japanese.

/**
 * Put on a container: sizes every lang="ja" inside. `!` because the learner's
 * font preference in globals.css is unlayered and would otherwise win with 14 px;
 * its largest step (20 px) is kept, and larger headings stay larger.
 */
export const japaneseSizes =
  "[--ja-size:1.125rem] [[data-jp-font-size=xl]_&]:[--ja-size:1.25rem] " +
  "[&_[lang=ja]]:!text-[length:var(--ja-size)] " +
  "[&_.text-xl[lang=ja]]:!text-xl [&_.text-2xl[lang=ja]]:!text-2xl " +
  "[&_.text-3xl[lang=ja]]:!text-3xl [&_.text-4xl[lang=ja]]:!text-4xl";

const LETTER = "[\\p{scx=Hiragana}\\p{scx=Katakana}\\p{Script=Han}]";
// A quote keeps its marks and the digits or Latin letters inside it ("10時", "B社の件").
const QUOTE = new RegExp(
  `([「『（［【〈《～〜]*\\d*${LETTER}(?:[\\w０-９Ａ-Ｚａ-ｚ：／＋・％.:/-]*${LETTER})*[」』）］】〉》]*)`,
  "u"
);

/** Vietnamese text whose Japanese quotes are marked as Japanese. */
export function VietnameseText({ text }: { text: string }) {
  // split() with one group: the quotes are at the odd places.
  return text.split(QUOTE).map((part, index) =>
    index % 2 ? (
      <span key={index} lang="ja">
        {part}
      </span>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    )
  );
}
