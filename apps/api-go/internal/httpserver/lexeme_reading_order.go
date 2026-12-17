package httpserver

import (
	"encoding/json"
	"strings"
)

// commonReadingFirst returns a lexeme's readings for display, with the word's
// common reading (its first pronunciation entry) first and every other reading
// after it in stored order. Imported dictionaries list readings in an order
// that can bury the common one (頭: "つぶり つむ … あたま …").
//
// The stored reading is never changed: hosted pictures and word audio are
// named from the stored string, so callers compute those URLs first and only
// the response field uses this order. When the common reading is unknown or
// not among the readings, the reading is returned as stored.
func commonReadingFirst(reading *string, commonKana string) *string {
	commonKana = strings.TrimSpace(commonKana)
	if reading == nil || commonKana == "" {
		return reading
	}
	tokens := strings.Split(*reading, " ")
	if len(tokens) < 2 {
		return reading
	}
	found := false
	others := make([]string, 0, len(tokens))
	for _, token := range tokens {
		if token == commonKana {
			found = true
			continue
		}
		if token != "" {
			others = append(others, token)
		}
	}
	if !found {
		return reading
	}
	ordered := strings.Join(append([]string{commonKana}, others...), " ")
	return &ordered
}

// commonKanaFromPronunciation reads the kana of a lexeme's first pronunciation
// entry, or "" when the pronunciation is not a list of entries.
func commonKanaFromPronunciation(pronunciation json.RawMessage) string {
	var entries []struct {
		Kana string `json:"kana"`
	}
	if len(pronunciation) == 0 || json.Unmarshal(pronunciation, &entries) != nil || len(entries) == 0 {
		return ""
	}
	return entries[0].Kana
}

// commonKanaSQL selects a lexeme's first pronunciation kana, or ” when it has none.
const commonKanaSQL = `COALESCE(CASE WHEN jsonb_typeof(pronunciation) = 'array' THEN pronunciation -> 0 ->> 'kana' END, '')`
