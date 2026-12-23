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
  欄: "らん"
};
