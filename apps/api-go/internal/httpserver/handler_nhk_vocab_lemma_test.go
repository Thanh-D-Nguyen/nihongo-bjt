package httpserver

import (
	"context"
	"encoding/json"
	"testing"
)

// Report #1: NHK Easy puts furigana on the kanji only, so 決まりました was
// listed as 決 (lá phiếu), 4月 as 月 (mặt trăng), and words with no meaning
// showed a dash.
func TestNHKVocabularyUsesDictionaryFormsForKanjiWithOkurigana(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	ids := []string{}
	for _, row := range []struct{ headword, reading, meaning string }{
		{"決", "けつ", "quyết định; lá phiếu"},
		{"決まる", "きまる", "được quyết định"},
		{"月", "つき", "mặt trăng"},
		{"店", "みせ", "cửa hàng"},
		{"飲む", "のむ", "uống"},
		{"飲", "いん", "uống (kanji)"},
	} {
		id := newUUID(t)
		ids = append(ids, id)
		if _, err := db.Exec(ctx, `INSERT INTO content.lexeme
			(id, headword, reading, short_meaning_vi, status, created_at, updated_at)
			VALUES ($1, $2, $3, $4, 'active', NOW(), NOW())`, id, row.headword, row.reading, row.meaning); err != nil {
			t.Fatalf("create lexeme %s: %v", row.headword, err)
		}
	}
	t.Cleanup(func() { _, _ = db.Exec(context.Background(), `DELETE FROM content.lexeme WHERE id = ANY($1)`, ids) })

	articles := []nhkFeedArticle{{
		ID:        "easy:vocab-lemma-fixture",
		Title:     "お茶の値段",
		BodyHTML:  `<p>4<ruby>月<rt>がつ</rt></ruby>から<ruby>値段<rt>ねだん</rt></ruby>が<ruby>決<rt>き</rt></ruby>まりました。<ruby>店<rt>みせ</rt></ruby>でお<ruby>茶<rt>ちゃ</rt></ruby>を<ruby>飲<rt>の</rt></ruby>みます。</p>`,
		BodyPlain: "4月から値段が決まりました。店でお茶を飲みます。",
	}}
	enrichNHKArticlesWithLexemes(ctx, db, articles)

	var vocab []nhkVocabItem
	if err := json.Unmarshal(articles[0].VocabularyJSON, &vocab); err != nil {
		t.Fatalf("decode vocabulary %s: %v", articles[0].VocabularyJSON, err)
	}
	got := make(map[string]string)
	for _, item := range vocab {
		if item.Meaning == nil {
			t.Fatalf("row %q has no meaning; rows without a meaning must be left out: %s", item.Word, articles[0].VocabularyJSON)
		}
		got[item.Word] = *item.Meaning
	}
	for word, meaning := range map[string]string{"決まる": "được quyết định", "飲む": "uống", "4月": "tháng 4", "店": "cửa hàng"} {
		if got[word] != meaning {
			t.Fatalf("word %q: meaning %q, want %q; vocabulary %s", word, got[word], meaning, articles[0].VocabularyJSON)
		}
	}
	for _, wrong := range []string{"決", "月", "飲"} {
		if _, ok := got[wrong]; ok {
			t.Fatalf("lone kanji %q must not be listed with its own meaning: %s", wrong, articles[0].VocabularyJSON)
		}
	}
}
