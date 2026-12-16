/** Helpers that tidy text taken from NHK feeds before learners see it. */

const ORIGINAL_LINK_TEXT = "original";
const FEED_ONLY_LINK_TEXT = new Set(["original", "permalink"]);

function isNhkUrl(href: string): boolean {
  try {
    const url = new URL(href);
    return url.protocol === "https:" && (url.hostname === "nhk.or.jp" || url.hostname.endsWith(".nhk.or.jp"));
  } catch {
    return false;
  }
}

/**
 * Removes the feed's own "Original" and "Permalink" links from an article body
 * and returns the NHK address the "Original" link pointed at, if any.
 */
export function splitNhkFeedLinks(html: string): { html: string; nhkUrl: string | null } {
  if (!html || typeof DOMParser === "undefined") return { html, nhkUrl: null };
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");
  const root = doc.body.firstElementChild;
  if (!root) return { html, nhkUrl: null };
  let nhkUrl: string | null = null;
  for (const link of [...root.querySelectorAll("a")]) {
    const text = (link.textContent ?? "").trim().toLowerCase();
    if (!FEED_ONLY_LINK_TEXT.has(text)) continue;
    const href = link.getAttribute("href") ?? "";
    if (text === ORIGINAL_LINK_TEXT && !nhkUrl && isNhkUrl(href)) nhkUrl = href;
    const parent = link.parentElement;
    link.remove();
    if (parent && parent !== root && !(parent.textContent ?? "").replace(/[\s|·•\-–—]/g, "")) parent.remove();
  }
  return { html: root.innerHTML, nhkUrl };
}

const OLD_SPELLINGS: Array<[RegExp, string]> = [
  [/(?<![\p{L}])chánh trị(?![\p{L}])/giu, "chính trị"],
  [/(?<![\p{L}])chánh phủ(?![\p{L}])/giu, "chính phủ"],
  [/(?<![\p{L}])chánh sách(?![\p{L}])/giu, "chính sách"]
];

/** Keeps only the first short meaning of a dictionary entry, in plain words. */
export function shortNhkMeaning(meaning: string | null): string | null {
  if (!meaning) return null;
  let text = meaning.split(/[;\n；]|\s\/\s/)[0] ?? "";
  text = text.replace(/\+/g, " ").replace(/\s+/g, " ").trim();
  for (const [pattern, replacement] of OLD_SPELLINGS) text = text.replace(pattern, replacement);
  if (text.length > 60) {
    const cut = text.slice(0, 60);
    const comma = cut.lastIndexOf(",");
    text = (comma > 15 ? cut.slice(0, comma) : cut).trim() + "…";
  }
  if (!text) return null;
  return text;
}

/** Turns a dictionary part-of-speech code into the learner's language. */
export function nhkPartOfSpeech(pos: string | null, labels: Record<string, string> | undefined): string | null {
  if (!pos) return null;
  const key = pos.trim().toLowerCase();
  if (!labels) return pos;
  if (labels[key]) return labels[key];
  if (/^v[15]/.test(key) || key.startsWith("vk") || key.startsWith("vs-")) return labels.verb ?? pos;
  if (key.startsWith("adj")) return labels.adjective ?? pos;
  if (key.startsWith("adv") || key === "n-adv") return labels.adverb ?? pos;
  if (key.startsWith("n")) return labels.noun ?? pos;
  return labels.other ?? pos;
}

const JLPT_TO_BJT: Record<string, string> = { N5: "J5", N4: "J4", N3: "J3", N2: "J2", N1: "J1" };

/**
 * Names an article's level in the BJT terms used across the site. Easy news is
 * tagged by the feed, not measured, so it gets no level.
 */
export function newsLevelLabel(difficulty: string | null, sourceType: string | undefined, template: string | undefined): string | null {
  if (!difficulty || sourceType === "easy") return null;
  const jlpt = difficulty.trim().toUpperCase();
  const bjt = JLPT_TO_BJT[jlpt];
  if (!bjt) return difficulty;
  return (template ?? "JLPT {jlpt} (≈ {bjt})").replace("{jlpt}", jlpt).replace("{bjt}", bjt);
}
