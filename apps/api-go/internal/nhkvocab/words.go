// Package nhkvocab picks the dictionary words of an NHK article.
//
// NHK Easy puts furigana on the kanji only, so a verb like 決まりました used
// to be looked up as 決 alone and got the meaning of the kanji ("lá phiếu"),
// not of 決まる (report #1). These helpers read each kanji run with the kana
// that follows it, list its likely dictionary forms, turn numbers with 月 into
// months, and spot lone kanji that are only part of a longer word.
package nhkvocab

import (
	"regexp"
	"strconv"
	"strings"
	"unicode"
)

// wordRe captures digits before a kanji run, the run, and the kana after it.
var wordRe = regexp.MustCompile(`([0-9０-９]*)([\p{Han}][\p{Han}ヶヵ々]*)(\p{Hiragana}*)`)

type Occurrence struct {
	Digits    string // ASCII digits written right before the kanji, e.g. "4" in 4月
	Kanji     string
	Okurigana string
}

func Occurrences(text string) []Occurrence {
	var out []Occurrence
	for _, m := range wordRe.FindAllStringSubmatch(text, -1) {
		out = append(out, Occurrence{Digits: asciiDigits(m[1]), Kanji: m[2], Okurigana: m[3]})
	}
	return out
}

func asciiDigits(s string) string {
	var b strings.Builder
	for _, r := range s {
		if r >= '０' && r <= '９' {
			r = '0' + (r - '０')
		}
		b.WriteRune(r)
	}
	return b.String()
}

var (
	godanStem   = map[rune]rune{'い': 'う', 'き': 'く', 'ぎ': 'ぐ', 'し': 'す', 'ち': 'つ', 'に': 'ぬ', 'び': 'ぶ', 'み': 'む', 'り': 'る'}
	ichidanStem = map[rune]bool{
		'い': true, 'き': true, 'ぎ': true, 'し': true, 'じ': true, 'ち': true, 'に': true, 'ひ': true, 'び': true, 'み': true, 'り': true,
		'え': true, 'け': true, 'げ': true, 'せ': true, 'ぜ': true, 'て': true, 'で': true, 'ね': true, 'へ': true, 'べ': true, 'め': true, 'れ': true,
	}
	particles = map[rune]bool{'が': true, 'を': true, 'に': true, 'は': true, 'の': true, 'で': true, 'と': true, 'も': true, 'へ': true, 'や': true, 'か': true}
)

// LemmaCandidates lists the dictionary forms a kanji run with okurigana may
// stand for, most likely first. 決+まりました gives 決まる among others,
// 食+べました gives 食べる, 開+いた gives 開く and 高+かった gives 高い.
func LemmaCandidates(kanji, okurigana string) []string {
	kana := []rune(okurigana)
	seen := make(map[string]bool)
	var out []string
	add := func(stem []rune, tail string) {
		w := kanji + string(stem) + tail
		if w != kanji && !seen[w] {
			seen[w] = true
			out = append(out, w)
		}
	}
	for k := len(kana); k >= 1; k-- {
		p := kana[:k]
		last := p[k-1]
		var forms [][2]string // stem, tail
		if r, ok := godanStem[last]; ok {
			forms = append(forms, [2]string{string(p[:k-1]), string(r)})
		}
		if last == 'い' {
			forms = append(forms, [2]string{string(p[:k-1]), "く"}, [2]string{string(p[:k-1]), "ぐ"})
		}
		if ichidanStem[last] {
			forms = append(forms, [2]string{string(p), "る"})
		}
		switch last {
		case 'っ':
			if k >= 2 && p[k-2] == 'か' { // 高かった → 高い
				forms = append(forms, [2]string{string(p[:k-2]), "い"})
			}
			forms = append(forms, [2]string{string(p[:k-1]), "る"}, [2]string{string(p[:k-1]), "う"}, [2]string{string(p[:k-1]), "つ"})
		case 'ん':
			forms = append(forms, [2]string{string(p[:k-1]), "む"}, [2]string{string(p[:k-1]), "ぬ"}, [2]string{string(p[:k-1]), "ぶ"})
		case 'く', 'け':
			forms = append(forms, [2]string{string(p[:k-1]), "い"})
		}
		// Before a particle the kana usually belong to a noun (決まりが),
		// before ます/た/て to a verb (決まりました).
		rest := kana[k:]
		rawFirst := len(rest) == 0 || particles[rest[0]]
		if rawFirst {
			add(p, "")
		}
		for _, f := range forms {
			add([]rune(f[0]), f[1])
		}
		if !rawFirst {
			add(p, "")
		}
	}
	// Ichidan verbs with no okurigana: 見+ました → 見る, 出+た → 出る.
	if len(kana) > 0 && strings.ContainsRune("まなたてよらさ", kana[0]) {
		add(nil, "る")
	}
	return out
}

var monthReadings = []string{"", "いちがつ", "にがつ", "さんがつ", "しがつ", "ごがつ", "ろくがつ", "しちがつ", "はちがつ", "くがつ", "じゅうがつ", "じゅういちがつ", "じゅうにがつ"}

// MonthWord turns 4 + 月 into 4月 (しがつ, tháng 4) instead of 月 (mặt trăng).
func MonthWord(o Occurrence) (word, reading, meaning string, ok bool) {
	if o.Kanji != "月" || o.Digits == "" {
		return "", "", "", false
	}
	n, err := strconv.Atoi(o.Digits)
	if err != nil || n < 1 || n > 12 {
		return "", "", "", false
	}
	return o.Digits + "月", monthReadings[n], "tháng " + o.Digits, true
}

func isSingleHan(word string) bool {
	runes := []rune(word)
	return len(runes) == 1 && unicode.Is(unicode.Han, runes[0])
}

// ResolveWords decides, per kanji run, which dictionary word stands for it.
// lemmaFor maps a run to the dictionary form found for it (決 → 決まる).
// hidden holds single kanji that never stand alone in the text, so looking
// them up alone would give the meaning of another word. A run followed by a
// particle with no dictionary form found counts as standing alone (店で).
func ResolveWords(occurrences []Occurrence, lemmaOf func(Occurrence) (string, bool)) (lemmaFor map[string]string, hidden map[string]bool) {
	lemmaFor = make(map[string]string)
	partOfWord := make(map[string]bool)
	standsAlone := make(map[string]bool)
	for _, o := range occurrences {
		if _, _, _, ok := MonthWord(o); ok {
			partOfWord[o.Kanji] = true
			continue
		}
		if o.Okurigana == "" {
			standsAlone[o.Kanji] = true
			continue
		}
		if lemma, ok := lemmaOf(o); ok {
			if _, seen := lemmaFor[o.Kanji]; !seen {
				lemmaFor[o.Kanji] = lemma
			}
			partOfWord[o.Kanji] = true
			continue
		}
		if particles[[]rune(o.Okurigana)[0]] || !isSingleHan(o.Kanji) {
			standsAlone[o.Kanji] = true
			continue
		}
		partOfWord[o.Kanji] = true
	}
	hidden = make(map[string]bool)
	for k := range partOfWord {
		if isSingleHan(k) && !standsAlone[k] {
			hidden[k] = true
		}
	}
	return lemmaFor, hidden
}

// Entry is one saved vocabulary row.
type Entry struct {
	Word    string
	Meaning *string
}

// NeedsRebuild spots a list saved before report #1 was fixed: a row without
// a meaning, or a lone kanji that in the article is only part of a longer word.
func NeedsRebuild(entries []Entry, plainText string) bool {
	if len(entries) == 0 {
		return false
	}
	noDictionary := func(Occurrence) (string, bool) { return "", false }
	_, hidden := ResolveWords(Occurrences(plainText), noDictionary)
	for _, e := range entries {
		if e.Meaning == nil || strings.TrimSpace(*e.Meaning) == "" || hidden[e.Word] {
			return true
		}
	}
	return false
}
