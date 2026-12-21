package learnerview

import (
	"regexp"
	"strings"

	"github.com/google/uuid"
)

// QuestionID keeps the UUID used to generate the recorded LC order off
// pre-answer payloads. No lookup table is needed to check the current question.
func QuestionID(scope, id string, stored bool) string {
	if !stored {
		return id
	}
	return uuid.NewSHA1(uuid.NameSpaceOID, []byte("bjt:"+scope+":"+id)).String()
}

// Go regexp's word boundaries are ASCII-only. Treat combining marks as
// part of their word too, including decomposed Vietnamese accents.
const wordChars = `\p{L}\p{M}\p{N}\p{Pc}`

var (
	choiceSuffix    = regexp.MustCompile(`(?i) *\(lựa chọn [a-d]\)`)
	choiceMarker    = regexp.MustCompile(`\([A-D]\)|[Đđ]áp án [A-D](?:$|[^` + wordChars + `])|(?:^|[^` + wordChars + `])[A-D] (?:là câu hỏi|phù hợp với|là cách|là lời)`)
	explanationWord = regexp.MustCompile(`[` + wordChars + `]+`)
)

// Explanation removes redundant source badges and remaps explicit option
// discussions. Room and company names (e.g. phòng họp C) are content.
func Explanation(text string, keys []string) string {
	text = choiceSuffix.ReplaceAllString(text, "")
	if !choiceMarker.MatchString(text) {
		return text
	}
	labels := map[string]string{}
	for i, k := range keys {
		labels[k] = OptionKey(i)
	}
	var out strings.Builder
	start := 0
	for _, at := range explanationWord.FindAllStringIndex(text, -1) {
		if at[1]-at[0] != 1 {
			continue
		}
		prefix := text[:at[0]]
		if strings.HasSuffix(prefix, "công ty ") || strings.HasSuffix(prefix, "phòng họp ") || strings.HasSuffix(prefix, "phòng ") {
			continue
		}
		if label := labels[text[at[0]:at[1]]]; label != "" {
			out.WriteString(text[start:at[0]])
			out.WriteString(label)
			start = at[1]
		}
	}
	out.WriteString(text[start:])
	return out.String()
}
