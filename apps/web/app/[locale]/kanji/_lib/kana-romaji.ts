// Kana -> Hepburn romaji conversion (SPEC 3.3, web side).
// Pure and dependency-free: no external service, fully unit-testable.
// Katakana input is normalized to hiragana first. Long vowels use macrons
// (とうきょう -> tōkyō); ん becomes "m" before b/p/m and "n'" before a
// vowel or y (traditional Hepburn disambiguation).

const BASE: Record<string, string> = {
  あ: "a", い: "i", う: "u", え: "e", お: "o",
  か: "ka", き: "ki", く: "ku", け: "ke", こ: "ko",
  さ: "sa", し: "shi", す: "su", せ: "se", そ: "so",
  た: "ta", ち: "chi", つ: "tsu", て: "te", と: "to",
  な: "na", に: "ni", ぬ: "nu", ね: "ne", の: "no",
  は: "ha", ひ: "hi", ふ: "fu", へ: "he", ほ: "ho",
  ま: "ma", み: "mi", む: "mu", め: "me", も: "mo",
  や: "ya", ゆ: "yu", よ: "yo",
  ら: "ra", り: "ri", る: "ru", れ: "re", ろ: "ro",
  わ: "wa", を: "o", ん: "n",
  が: "ga", ぎ: "gi", ぐ: "gu", げ: "ge", ご: "go",
  ざ: "za", じ: "ji", ず: "zu", ぜ: "ze", ぞ: "zo",
  だ: "da", ぢ: "ji", づ: "zu", で: "de", ど: "do",
  ば: "ba", び: "bi", ぶ: "bu", べ: "be", ぼ: "bo",
  ぱ: "pa", ぴ: "pi", ぷ: "pu", ぺ: "pe", ぽ: "po",
  ぁ: "a", ぃ: "i", ぅ: "u", ぇ: "e", ぉ: "o",
  ゃ: "ya", ゅ: "yu", ょ: "yo", ゎ: "wa"
};

const DIGRAPHS: Record<string, string> = {
  きゃ: "kya", きゅ: "kyu", きょ: "kyo",
  しゃ: "sha", しゅ: "shu", しょ: "sho",
  ちゃ: "cha", ちゅ: "chu", ちょ: "cho",
  にゃ: "nya", にゅ: "nyu", にょ: "nyo",
  ひゃ: "hya", ひゅ: "hyu", ひょ: "hyo",
  みゃ: "mya", みゅ: "myu", みょ: "myo",
  りゃ: "rya", りゅ: "ryu", りょ: "ryo",
  ぎゃ: "gya", ぎゅ: "gyu", ぎょ: "gyo",
  じゃ: "ja", じゅ: "ju", じょ: "jo",
  ぢゃ: "ja", ぢゅ: "ju", ぢょ: "jo",
  びゃ: "bya", びゅ: "byu", びょ: "byo",
  ぴゃ: "pya", ぴゅ: "pyu", ぴょ: "pyo"
};

const MACRON: Record<string, string> = { a: "ā", i: "ī", u: "ū", e: "ē", o: "ō" };

function toHiragana(input: string): string {
  let out = "";
  for (const ch of input) {
    const code = ch.codePointAt(0) ?? 0;
    // Katakana ァ (U+30A1) .. ヶ (U+30F6) map to hiragana by -0x60.
    if (code >= 0x30a1 && code <= 0x30f6) out += String.fromCodePoint(code - 0x60);
    else out += ch;
  }
  return out;
}

export function kanaToRomaji(input: string): string {
  const kana = toHiragana(input.trim());
  let out = "";
  let i = 0;
  while (i < kana.length) {
    const ch = kana[i];

    if (ch === "ー") {
      // Long-vowel mark: lengthen the previous vowel with a macron.
      const last = out[out.length - 1];
      if (last && MACRON[last]) out = out.slice(0, -1) + MACRON[last];
      i += 1;
      continue;
    }

    if (ch === "っ") {
      // Sokuon: geminate the next syllable's initial consonant.
      // Hepburn writes っち as "tchi", not "cchi".
      const nextTwo = kana.slice(i + 1, i + 3);
      const nextOne = kana.slice(i + 1, i + 2);
      const nextRomaji = DIGRAPHS[nextTwo] ?? BASE[nextOne] ?? "";
      if (nextRomaji.startsWith("ch")) out += "t";
      else if (nextRomaji) out += nextRomaji[0];
      i += 1;
      continue;
    }

    if (ch === "ん") {
      const nextRomaji = DIGRAPHS[kana.slice(i + 1, i + 3)] ?? BASE[kana[i + 1]] ?? "";
      if (nextRomaji.startsWith("b") || nextRomaji.startsWith("p") || nextRomaji.startsWith("m")) out += "m";
      else if (/^[aiueoy]/.test(nextRomaji)) out += "n'";
      else out += "n";
      i += 1;
      continue;
    }

    const digraph = DIGRAPHS[kana.slice(i, i + 2)];
    if (digraph) {
      out += digraph;
      i += 2;
      continue;
    }

    // Long-vowel sequences written without ー: a う or お that repeats the
    // previous syllable's o/u vowel lengthens it (とうきょう -> tōkyō,
    // くうき -> kūki). えい is intentionally left as "ei" (せんせい -> sensei).
    const last = out[out.length - 1];
    if ((ch === "う" || ch === "お") && last === "o") {
      out = out.slice(0, -1) + MACRON.o;
      i += 1;
      continue;
    }
    if (ch === "う" && last === "u") {
      out = out.slice(0, -1) + MACRON.u;
      i += 1;
      continue;
    }

    out += BASE[ch] ?? ch;
    i += 1;
  }
  return out;
}
