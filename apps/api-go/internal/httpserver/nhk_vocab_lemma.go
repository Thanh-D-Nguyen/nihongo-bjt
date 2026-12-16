package httpserver

import (
	"encoding/json"
	"strings"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/nhkvocab"
)

func nhkArticlePlainText(title, bodyPlain, bodyHTML string) string {
	body := bodyPlain
	if strings.TrimSpace(body) == "" {
		body = nhkSummaryText(bodyHTML)
	}
	return title + "\n" + body
}

// nhkVocabularyNeedsRebuild reports whether a saved vocabulary list has the
// faults of report #1 (see nhkvocab.NeedsRebuild).
func nhkVocabularyNeedsRebuild(vocabulary []byte, plainText string) bool {
	var items []nhkVocabItem
	if err := json.Unmarshal(vocabulary, &items); err != nil {
		return false
	}
	entries := make([]nhkvocab.Entry, len(items))
	for i, item := range items {
		entries[i] = nhkvocab.Entry{Word: item.Word, Meaning: item.Meaning}
	}
	return nhkvocab.NeedsRebuild(entries, plainText)
}
