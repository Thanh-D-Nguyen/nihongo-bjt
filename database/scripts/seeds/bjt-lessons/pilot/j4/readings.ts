// Kana of the words in the J4 dialogues that PILOT_COMPOUNDS
// (../../validators/pilot-content-validator.ts) does not have. A key is a whole
// run of kanji (営業部: "えいぎょうぶ"), or kanji with kana where that decides the
// reading (行く: "いく"). Take the reading from a dictionary, not from the dialogue:
// the validator compares the two.
export const J4_READINGS: Readonly<Record<string, string>> = {
  伺: "うかが",
  店: "みせ",
  案内: "あんない",
  席: "せき",
  朝: "あさ",
  見: "み",
  読: "よ",
  昼: "ひる",
  練習: "れんしゅう",
  使: "つか",
  印刷: "いんさつ",
  終: "お",
  七割: "ななわり",
  遅: "おく",
  削除: "さくじょ",
  残: "のこ",
  戻: "もど",
  折: "お",
  返: "かえ",
  添付: "てんぷ",
  数字: "すうじ",
  赤: "あか",
  点: "てん",
  少: "すこ",
  郵送: "ゆうそう",
  費用: "ひよう",
  高: "たか",
  賛成: "さんせい",
  速: "はや",
  午後: "ごご",
  替: "か",
  準備: "じゅんび"
};
