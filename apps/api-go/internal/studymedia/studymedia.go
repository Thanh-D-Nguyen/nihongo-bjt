// Package studymedia derives the text that accompanies study media: image alt
// text and the meaning shown on kanji cards.
package studymedia

import "strings"

// Kanji gloss sources emitted as glossSource ("gloss" | "han_viet" | null).
const (
	GlossSourceGloss   = "gloss"
	GlossSourceHanViet = "han_viet"
)

// RealGloss trims a stored meaning and treats blank values (including
// ideographic spaces) as missing.
func RealGloss(gloss *string) *string {
	if gloss == nil {
		return nil
	}
	trimmed := strings.TrimSpace(*gloss)
	if trimmed == "" {
		return nil
	}
	return &trimmed
}

// KanjiGloss picks what a kanji card displays: the real gloss when present,
// else the Hán Việt reading (labelled han_viet, because it is a reading and
// not a meaning), else nothing. meaning is the real gloss only, for alt text.
func KanjiGloss(gloss, hanViet *string) (display, source, meaning *string) {
	meaning = RealGloss(gloss)
	if meaning != nil {
		s := GlossSourceGloss
		return meaning, &s, meaning
	}
	if reading := RealGloss(hanViet); reading != nil {
		s := GlossSourceHanViet
		return reading, &s, nil
	}
	return nil, nil, nil
}

// Alt describes an image: label plus up to 60 runes of meaning, or nil when
// there is no image.
func Alt(url *string, label string, meaning *string) *string {
	if url == nil {
		return nil
	}
	if meaning != nil && strings.TrimSpace(*meaning) != "" {
		chars := []rune(strings.TrimSpace(*meaning))
		label += " — " + string(chars[:min(60, len(chars))])
	}
	return &label
}

// WordAlt describes vocabulary artwork in display order: word (reading) — meaning.
func WordAlt(url *string, word string, reading, meaning *string) *string {
	if reading != nil && *reading != "" {
		word += " (" + *reading + ")"
	}
	return Alt(url, "Ảnh minh họa cho từ "+word, meaning)
}

// KanjiAlt describes a kanji illustration with its real gloss.
func KanjiAlt(url *string, character string, gloss *string) *string {
	return Alt(url, "Ảnh minh họa kanji "+character, gloss)
}
