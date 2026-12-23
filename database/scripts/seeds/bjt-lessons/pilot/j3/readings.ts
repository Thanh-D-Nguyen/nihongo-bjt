// Kana of the words in the J3 dialogues that PILOT_COMPOUNDS
// (../../validators/pilot-content-validator.ts) does not have. A key is a whole
// run of kanji (営業部: "えいぎょうぶ"), or kanji with kana where that decides the
// reading (行く: "いく"). Take the reading from a dictionary, not from the dialogue:
// the validator compares the two.
export const J3_READINGS: Readonly<Record<string, string>> = {
  線: "せん",
  届: "とど",
  青: "あお",
  右: "みぎ",
  左: "ひだり",
  欄: "らん",
  空け: "あけ",
  戻り: "もどり",
  使う: "つかう",
  写真: "しゃしん",
  並べ: "ならべ",
  困り: "こまり",
  詳しい: "くわしい",
  印刷: "いんさつ",
  教え: "おしえ",
  使え: "つかえ",
  遅れ: "おくれ",
  使い: "つかい",
  空いて: "あいて",
  古い: "ふるい",
  戻ら: "もどら",
  戻る: "もどる",
  近く: "ちかく",
  助かり: "たすかり",
  戻ったら: "もどったら",
  遅く: "おそく",
  箱: "はこ",
  色: "いろ",
  似た: "にた",
  特に: "とくに",
  難しい: "むずかしい",
  多く: "おおく",
  声: "こえ",
  助かる: "たすかる",
  原稿: "げんこう",
  倉庫: "そうこ",
  登録: "とうろく"
};
