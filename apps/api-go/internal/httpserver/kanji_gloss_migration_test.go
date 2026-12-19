package httpserver

import (
	"context"
	"os"
	"testing"
)

const kanjiGlossMigration = "../../../../packages/database/prisma/migrations/20261219140000_kanji_gloss_vi/migration.sql"

// TestKanjiGlossMigration covers report #59: kanji showed only their Hán Việt
// reading (殿 "ĐIỆN, ĐIẾN"). The migration adds short Vietnamese meanings, puts
// them on generated kanji flashcards with both on and kun readings, and shows
// them in search documents, without overwriting edited text.
func TestKanjiGlossMigration(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	sqlBytes, err := os.ReadFile(kanjiGlossMigration)
	if err != nil {
		t.Fatal(err)
	}
	migration := string(sqlBytes)
	tx, err := db.Begin(ctx)
	if err != nil {
		t.Fatal(err)
	}
	defer tx.Rollback(ctx)
	exec := func(q string, args ...any) {
		t.Helper()
		if _, err := tx.Exec(ctx, q, args...); err != nil {
			t.Fatalf("%v", err)
		}
	}
	one := func(q string, dest any, args ...any) {
		t.Helper()
		if err := tx.QueryRow(ctx, q, args...).Scan(dest); err != nil {
			t.Fatalf("%v\n%s", err, q)
		}
	}
	exec(migration) // the column exists from here on, as on a provisioned database
	exec(`DELETE FROM content.kanji WHERE character IN ('殿', '様', '日', '𠀋')`)
	insertKanji := func(ch, hv, on, kun string) string {
		t.Helper()
		var id string
		one(`INSERT INTO content.kanji (character, meaning_vi, onyomi, kunyomi, level, updated_at) VALUES ($1, $2, $3, $4, 2, now()) RETURNING id::text`, &id, ch, hv, on, kun)
		return id
	}
	den := insertKanji("殿", "ĐIỆN, ĐIẾN", "デン テン", "との -どの")
	sama := insertKanji("様", "DẠNG", "ヨウ", "さま")
	hi := insertKanji("日", "NHẬT, NHỰT", "ニチ ジツ", "ひ -び -か")
	rare := insertKanji("𠀋", "TRƯỢNG", "ジョウ", "")
	exec(`UPDATE content.kanji SET gloss_vi = 'nghĩa do biên tập viên viết' WHERE id = $1`, sama)

	insertCard := func(kanjiID, back, reading string) string {
		t.Helper()
		var id string
		one(`INSERT INTO learning.flashcard_variant (source_type, source_id, front_text, back_text, reading, updated_at)
			SELECT 'kanji', k.id, k.character, $2, $3, now() FROM content.kanji k WHERE k.id = $1 RETURNING id::text`, &id, kanjiID, back, reading)
		return id
	}
	denCard := insertCard(den, "ĐIỆN, ĐIẾN", "デン テン")
	editedCard := insertCard(hi, "ngày (thẻ tự viết)", "にち")
	rareCard := insertCard(rare, "TRƯỢNG", "ジョウ")
	takenDownCard := insertCard(den, "ĐIỆN, ĐIẾN", "デン テン")
	exec(`UPDATE learning.flashcard_variant SET admin_takedown_at = now() WHERE id = $1`, takenDownCard)
	editedBackCard := insertCard(den, "cung điện (thẻ tự viết)", "デン テン")
	editedReadingCard := insertCard(den, "ĐIỆN, ĐIẾN", "でん")
	var reversedCard string
	one(`INSERT INTO learning.flashcard_variant (source_type, source_id, front_text, back_text, reading, updated_at)
		VALUES ('kanji', $1, 'ĐIỆN, ĐIẾN', '殿', 'デン テン', now()) RETURNING id::text`, &reversedCard, den)
	bigDeckCard := insertCard(hi, "NHẬT, NHỰT", "ニチ ジツ")

	// A public deck that holds the 殿 card, and a deck already close to the
	// 131,072-byte publication total: the 日 card in it must be left alone so the deferred
	// publication checks still pass at commit.
	newDeck := func(title string) string {
		t.Helper()
		var id string
		one(`INSERT INTO learning.deck (title_vi, visibility, status, updated_at) VALUES ($1, 'public', 'active', now()) RETURNING id::text`, &id, title)
		return id
	}
	addCard := func(deck, card string) {
		t.Helper()
		exec(`INSERT INTO learning.deck_card (deck_id, card_id, position) VALUES ($1, $2, (SELECT count(*) FROM learning.deck_card WHERE deck_id = $1))`, deck, card)
	}
	smallDeck := newDeck("Chữ Hán thử")
	addCard(smallDeck, denCard)
	// The near-limit deck is shared by link only, which the publication checks also cover.
	var bigDeck string
	one(`INSERT INTO learning.deck (title_vi, visibility, share_token, status, updated_at)
		VALUES ('Bộ thẻ lớn', 'private', 'kanji-gloss-test-token', 'active', now()) RETURNING id::text`, &bigDeck)
	addCard(bigDeck, bigDeckCard)
	for i := 0; i < 16; i++ {
		var filler string
		one(`INSERT INTO learning.flashcard_variant (source_type, source_id, front_text, back_text, updated_at)
			VALUES ('custom', gen_random_uuid(), 'thẻ', repeat('a', 8000), now()) RETURNING id::text`, &filler)
		addCard(bigDeck, filler)
	}
	var lastFiller string
	one(`INSERT INTO learning.flashcard_variant (source_type, source_id, front_text, back_text, updated_at)
		SELECT 'custom', gen_random_uuid(), 'thẻ', repeat('a', (learning.ugc_publication_total_text_limit() - 10 - (
			octet_length(d.title_vi) + (SELECT sum(octet_length(concat_ws(E'\n', v.front_text, v.back_text, v.reading, v.note)))
				FROM learning.deck_card dc JOIN learning.flashcard_variant v ON v.id = dc.card_id WHERE dc.deck_id = d.id)
			+ octet_length(E'thẻ\n')))::int), now()
		FROM learning.deck d WHERE d.id = $1 RETURNING id::text`, &lastFiller, bigDeck)
	addCard(bigDeck, lastFiller)
	exec(`SET CONSTRAINTS ALL IMMEDIATE`)
	exec(`SET CONSTRAINTS ALL DEFERRED`)

	exec(migration)
	// Fire the deferred publication checks now, as the deploy's commit would.
	exec(`SET CONSTRAINTS ALL IMMEDIATE`)
	exec(`SET CONSTRAINTS ALL DEFERRED`)

	gloss := func(id string) *string {
		t.Helper()
		var g *string
		one(`SELECT gloss_vi FROM content.kanji WHERE id = $1`, &g, id)
		return g
	}
	if g := gloss(den); g == nil || *g != "cung điện; ngài (hậu tố kính ngữ -dono)" {
		t.Errorf("殿 gloss = %v", g)
	}
	if g := gloss(sama); g == nil || *g != "nghĩa do biên tập viên viết" {
		t.Errorf("edited 様 gloss overwritten: %v", g)
	}
	if g := gloss(hi); g == nil || *g != "ngày; mặt trời; Nhật Bản" {
		t.Errorf("日 gloss = %v", g)
	}
	if g := gloss(rare); g != nil {
		t.Errorf("kanji outside the list got a gloss: %v", *g)
	}
	card := func(id string) (string, string) {
		t.Helper()
		var back, reading string
		if err := tx.QueryRow(ctx, `SELECT back_text, reading FROM learning.flashcard_variant WHERE id = $1`, id).Scan(&back, &reading); err != nil {
			t.Fatal(err)
		}
		return back, reading
	}
	if back, reading := card(denCard); back != "ĐIỆN, ĐIẾN; cung điện; ngài (hậu tố kính ngữ -dono)" || reading != "デン テン / との -どの" {
		t.Errorf("殿 card = %q / %q", back, reading)
	}
	if back, reading := card(editedCard); back != "ngày (thẻ tự viết)" || reading != "にち" {
		t.Errorf("edited card changed: %q / %q", back, reading)
	}
	if back, reading := card(rareCard); back != "TRƯỢNG" || reading != "ジョウ" {
		t.Errorf("card of a kanji without gloss or kun changed: %q / %q", back, reading)
	}
	if back, reading := card(takenDownCard); back != "ĐIỆN, ĐIẾN" || reading != "デン テン" {
		t.Errorf("taken-down card changed: %q / %q", back, reading)
	}
	if back, reading := card(editedBackCard); back != "cung điện (thẻ tự viết)" || reading != "デン テン / との -どの" {
		t.Errorf("card with an edited back = %q / %q, want the back kept and the reading updated", back, reading)
	}
	if back, reading := card(editedReadingCard); back != "ĐIỆN, ĐIẾN; cung điện; ngài (hậu tố kính ngữ -dono)" || reading != "でん" {
		t.Errorf("card with an edited reading = %q / %q, want the reading kept and the back updated", back, reading)
	}
	var front string
	one(`SELECT front_text FROM learning.flashcard_variant WHERE id = $1`, &front, reversedCard)
	if back, reading := card(reversedCard); front != "ĐIỆN, ĐIẾN; cung điện; ngài (hậu tố kính ngữ -dono)" || back != "殿" || reading != "デン テン / との -どの" {
		t.Errorf("reversed card = %q / %q / %q", front, back, reading)
	}
	if back, reading := card(bigDeckCard); back != "NHẬT, NHỰT" || reading != "ニチ ジツ" {
		t.Errorf("card in a public deck at the size limit changed: %q / %q", back, reading)
	}
	var desc string
	one(`SELECT description FROM reporting.v_content_search_documents WHERE id = $1`, &desc, den)
	if desc != "ĐIỆN, ĐIẾN; cung điện; ngài (hậu tố kính ngữ -dono)" {
		t.Errorf("search description = %q", desc)
	}
	one(`SELECT description FROM reporting.v_content_search_documents WHERE id = $1`, &desc, rare)
	if desc != "TRƯỢNG" {
		t.Errorf("search description without gloss = %q", desc)
	}

	snapshot := `SELECT md5(string_agg(k.id::text || coalesce(k.gloss_vi, '') || coalesce(fv.front_text, '') || coalesce(fv.back_text, '') || coalesce(fv.reading, ''), '|' ORDER BY k.id, fv.id))
		FROM content.kanji k LEFT JOIN learning.flashcard_variant fv ON fv.source_type = 'kanji' AND fv.source_id = k.id`
	var first, second string
	one(snapshot, &first)
	exec(migration)
	one(snapshot, &second)
	if first != second {
		t.Errorf("second run changed data")
	}
}
