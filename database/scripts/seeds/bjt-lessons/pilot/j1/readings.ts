// Kana of the words in the J1 dialogues that PILOT_COMPOUNDS
// (../../validators/pilot-content-validator.ts) does not have. A key is a whole
// run of kanji (営業部: "えいぎょうぶ"), or kanji with kana where that decides the
// reading (行く: "いく"). Take the reading from a dictionary, not from the dialogue:
// the validator compares the two.
export const J1_READINGS: Readonly<Record<string, string>> = {
  不可抗力: "ふかこうりょく",
  主張: "しゅちょう",
  伸: "の",
  使: "つか",
  助: "たす",
  古: "ふる",
  右: "みぎ",
  困: "こま",
  困難: "こんなん",
  声: "こえ",
  多: "おお",
  家族: "かぞく",
  届: "とど",
  左: "ひだり",
  希望: "きぼう",
  帰: "かえ",
  忘: "わす",
  惜: "お",
  戻: "もど",
  教: "おし",
  東: "ひがし",
  渡: "わた",
  秋: "あき",
  線: "せん",
  縦: "たて",
  詳: "くわ",
  誠: "まこと",
  読: "よ",
  諮: "はか",
  買: "か",
  閉: "と",
  閉める: "しめる",
  閉鎖: "へいさ",
  難: "むずか",
  音: "おと",
  顔色: "かおいろ",
  高: "たか"
};
