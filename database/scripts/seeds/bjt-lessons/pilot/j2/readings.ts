// Kana of the words in the J2 dialogues that PILOT_COMPOUNDS
// (../../validators/pilot-content-validator.ts) does not have. A key is a whole
// run of kanji (営業部: "えいぎょうぶ"), or kanji with kana where that decides the
// reading (行く: "いく"). Take the reading from a dictionary, not from the dialogue:
// the validator compares the two.
export const J2_READINGS: Readonly<Record<string, string>> = {
  希望: "きぼう",
  声: "こえ",
  困: "こま",
  特に: "とくに",
  使: "つか",
  多: "おお",
  難: "むずか",
  納め: "おさめ",
  届: "とど",
  混: "ま",
  欄: "らん",
  古: "ふる",
  倉庫: "そうこ",
  渡: "わた",
  助: "たす",
  写真: "しゃしん",
  夏: "なつ",
  予測: "よそく",
  高: "たか",
  迎: "むか",
  伸: "の",
  勧: "すす",
  訓練: "くんれん",
  買: "か",
  破棄: "はき",
  努: "つと",
  列: "れつ",
  詫: "わ",
  棚卸し: "たなおろし",
  練習: "れんしゅう",
  沿: "そ",
  曖昧: "あいまい",
  再教育: "さいきょういく",
  温度: "おんど",
  警告: "けいこく",
  教: "おし"
};
