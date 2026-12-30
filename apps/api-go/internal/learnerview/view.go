// Package learnerview shapes BJT question text that learners see before answering.
package learnerview

import "strings"

// Masked replaces quoted speech that the recording plays.
const Masked = "「…」"

// PreAnswer hides every outermost 「…」 span of a listening question (LC_/LR_)
// whose recording the learner can play. The narration carries that speech, and
// documents quoted in the prompt are also rendered in the question image. Text
// without playable audio is returned unchanged because it is the only source.
func PreAnswer(section string, playableAudio bool, text string) string {
	if !playableAudio || !(strings.HasPrefix(section, "LC_") || strings.HasPrefix(section, "LR_")) {
		return text
	}
	var b strings.Builder
	depth := 0
	for _, r := range text {
		switch {
		case r == '「':
			if depth == 0 {
				b.WriteString("「…")
			}
			depth++
		case r == '」' && depth > 0:
			depth--
			if depth == 0 {
				b.WriteRune('」')
			}
		case depth == 0:
			b.WriteRune(r)
		}
	}
	return b.String()
}

// PreAnswerPtr applies PreAnswer to optional text.
func PreAnswerPtr(section string, playableAudio bool, text *string) *string {
	if text == nil {
		return nil
	}
	masked := PreAnswer(section, playableAudio, *text)
	return &masked
}

// OptionKey is the opaque key of the option displayed at position (A, B, …).
// Serving it instead of the stored option_key keeps the source key layout private.
func OptionKey(position int) string {
	if position < 0 || position >= 26 {
		return ""
	}
	return string(rune('A' + position))
}
