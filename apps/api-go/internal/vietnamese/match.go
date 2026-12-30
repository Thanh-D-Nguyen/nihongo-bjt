// Package vietnamese matches Vietnamese meanings with their tone marks.
//
// Meilisearch folds Vietnamese tone marks, so "họp" (meeting), "hộp" (box)
// and "hợp" (fit) are one word to it and the meeting words drown in the
// others (report #4). These helpers find and rank the meanings that carry
// exactly the marks the learner typed.
package vietnamese

import (
	"sort"
	"strings"
	"unicode"

	"golang.org/x/text/unicode/norm"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/search"
)

// HasToneMarks reports whether q has a Latin letter with a
// diacritic (tone marks, ơ ư ă â ê ô, đ) that Meilisearch would fold away.
func HasToneMarks(q string) bool {
	latin := false
	for _, r := range norm.NFD.String(q) {
		if r == 'đ' || r == 'Đ' {
			return true
		}
		if unicode.Is(unicode.Mn, r) {
			// Only marks on Latin letters are Vietnamese tone marks;
			// Japanese dakuten (べ, ぎ) must not enter this path.
			if latin {
				return true
			}
			continue
		}
		latin = unicode.Is(unicode.Latin, r)
	}
	return false
}

// splitWords splits s into lower-case NFC words, so "Họp," and "họp" match.
func splitWords(s string) []string {
	return strings.FieldsFunc(strings.ToLower(norm.NFC.String(s)), func(r rune) bool {
		return !unicode.IsLetter(r) && !unicode.IsDigit(r) && !unicode.Is(unicode.Mn, r)
	})
}

func containsWordRun(words, run []string) bool {
	if len(run) == 0 {
		return false
	}
	for i := 0; i+len(run) <= len(words); i++ {
		match := true
		for j := range run {
			if words[i+j] != run[j] {
				match = false
				break
			}
		}
		if match {
			return true
		}
	}
	return false
}

var kindOrder = map[string]int{"lexeme": 0, "kanji": 1, "grammar": 2, "example": 3, "lesson": 4}

// RankExactMatches keeps the documents whose meaning holds the query
// as whole words with the same tone marks. A meaning that is exactly the query
// comes first, then earlier meanings before later ones, words before examples.
func RankExactMatches(query string, docs []search.SearchResult) []search.SearchResult {
	queryWords := splitWords(query)
	type ranked struct {
		doc                      search.SearchResult
		exact, segment, kind, ln int
	}
	matches := make([]ranked, 0)
	for _, doc := range docs {
		if doc.Description == nil {
			continue
		}
		segments := strings.FieldsFunc(*doc.Description, func(r rune) bool {
			return strings.ContainsRune(",;/、；，／\n", r)
		})
		for i, segment := range segments {
			words := splitWords(segment)
			if !containsWordRun(words, queryWords) {
				continue
			}
			exact := 1
			if len(words) == len(queryWords) {
				exact = 0
			}
			kind, ok := kindOrder[doc.Kind]
			if !ok {
				kind = len(kindOrder)
			}
			matches = append(matches, ranked{doc: doc, exact: exact, segment: i, kind: kind, ln: len(words)})
			break
		}
	}
	sort.SliceStable(matches, func(a, b int) bool {
		x, y := matches[a], matches[b]
		if x.exact != y.exact {
			return x.exact < y.exact
		}
		if x.segment != y.segment {
			return x.segment < y.segment
		}
		if x.kind != y.kind {
			return x.kind < y.kind
		}
		return x.ln < y.ln
	})
	out := make([]search.SearchResult, len(matches))
	for i, m := range matches {
		out[i] = m.doc
	}
	return out
}
