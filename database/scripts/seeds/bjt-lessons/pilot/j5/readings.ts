// Kana of the words in the J5 dialogues that PILOT_COMPOUNDS
// (../../validators/pilot-content-validator.ts) does not have. A key is a whole
// run of kanji (営業部: "えいぎょうぶ"), or kanji with kana where that decides the
// reading (行く: "いく"). Take the reading from a dictionary, not from the dialogue:
// the validator compares the two.
export const J5_READINGS: Readonly<Record<string, string>> = {
  // Week 1
  隣: "となり",
  机: "つくえ",
  高橋: "たかはし",
  北: "きた",
  町: "まち",
  寒: "さむ",
  暑: "あつ",
  冬: "ふゆ",
  少し: "すこし",
  食べ: "たべ",
  声: "こえ",
  終: "お",
  帰: "かえ",
  挨拶: "あいさつ",
  楽: "たの",
  練習: "れんしゅう",
  国: "くに",
  // Week 2
  使: "つか",
  置: "お",
  箱: "はこ",
  棚: "たな",
  封筒: "ふうとう",
  戻: "もど",
  音: "おと",
  機: "き",
  古: "ふる",
  渡: "わた",
  // Week 3
  教: "おし",
  待: "ま",
  少: "すく",
  助: "たす",
  貼: "は",
  難: "むずか",
  // Week 4
  遅: "おそ",
  雨: "あめ",
  車: "くるま",
  倉庫: "そうこ",
  八つ: "やっつ",
  在庫: "ざいこ",
  開け: "あけ",
  開い: "あい",
  写真: "しゃしん",
  撮: "と",
  故障: "こしょう",
  色: "いろ",
  // Week 5
  少々: "しょうしょう",
  遠い: "とおい",
  // Week 6
  短: "みじか",
  読: "よ",
  忘: "わす",
  // Week 7
  片付: "かたづ",
  茶: "ちゃ",
  詳: "くわ",
  多: "おお",
  掃除: "そうじ",
  // Week 8
  空: "あ",
  // Week 9
  赤: "あか",
  印刷: "いんさつ",
  困: "こま",
  青: "あお",
  開き: "ひらき",
  英語: "えいご",
  閉: "し",
  近: "ちか",
  // Week 10
  温: "あたた",
  忙: "いそが",
  袋: "ふくろ",
  買: "か",
  訳: "わけ",
  電車: "でんしゃ",
  遅れ: "おくれ",
  // Week 11
  並べ: "ならべ",
  左: "ひだり",
  右: "みぎ",
  太: "ふと",
  丸: "まる",
  線: "せん",
  駅: "えき",
  // Week 12
  足: "た",
  届: "とど",
};
