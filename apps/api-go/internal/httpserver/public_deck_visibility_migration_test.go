package httpserver

import (
	"context"
	"os"
	"strings"
	"testing"
)

const publicDeckVisibilityMigration = "../../../../packages/database/prisma/migrations/20261219120000_public_deck_visibility/migration.sql"

// TestPublicDeckVisibilityMigration covers the public decks report: two system
// decks showed no cards (cards stored as 'published' with made-up seed images)
// and two were withdrawn because three cards used ○, which the publication
// filter rejects.
func TestPublicDeckVisibilityMigration(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	sqlBytes, err := os.ReadFile(publicDeckVisibilityMigration)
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
			t.Fatalf("%v\n%s", err, q)
		}
	}
	one := func(q string, dest any, args ...any) {
		t.Helper()
		if err := tx.QueryRow(ctx, q, args...).Scan(dest); err != nil {
			t.Fatalf("%v\n%s", err, q)
		}
	}
	const (
		vocabDeck = "00000000-0000-4000-8000-fc0000000001"
		keigoDeck = "00000000-0000-4000-8000-fc0000000002"
	)
	exec(`DELETE FROM learning.deck WHERE id IN ($1, $2)`, vocabDeck, keigoDeck)
	exec(`INSERT INTO learning.deck (id, title_vi, title_ja, description_vi, description_ja, visibility, status, updated_at) VALUES
		($1, 'BJT Từ vựng kinh doanh cơ bản', 'BJT基本ビジネス語彙', '20 từ vựng kinh doanh thiết yếu cho BJT J5-J3. Mỗi thẻ có hình ảnh minh họa.', 'BJT J5〜J3向けビジネス基本語彙20語。各カードにイメージ付き。', 'public', 'active', now()),
		($2, 'Keigo trong email business', 'ビジネスメール敬語', '10 mẫu câu kính ngữ thường dùng trong email kinh doanh. Mỗi thẻ có hình minh họa.', 'ビジネスメールで使う敬語フレーズ10選。各カードにイメージ付き。', 'public', 'active', now())`,
		vocabDeck, keigoDeck)

	// The vocabulary deck holds two of its seed cards as 'published', each with a
	// made-up seed image; the keigo deck never got its cards.
	var publishedCard, otherCard string
	one(`INSERT INTO learning.flashcard_variant (source_type, source_id, front_text, back_text, reading, status, updated_at)
		VALUES ('bjt_vocabulary', $1, '会議', 'cuộc họp / meeting', 'かいぎ', 'published', now()) RETURNING id::text`, &publishedCard, vocabDeck)
	one(`INSERT INTO learning.flashcard_variant (source_type, source_id, front_text, back_text, reading, status, updated_at)
		VALUES ('bjt_vocabulary', $1, '納期', 'hạn giao hàng / delivery deadline', 'のうき', 'published', now()) RETURNING id::text`, &otherCard, vocabDeck)
	exec(`INSERT INTO learning.deck_card (deck_id, card_id, position) VALUES ($1, $2, 0), ($1, $3, 1)`, vocabDeck, publishedCard, otherCard)
	for i, card := range []string{publishedCard, otherCard} {
		var asset string
		one(`INSERT INTO media.asset (object_key, mime_type, provider, rights_status, status, updated_at)
			VALUES ($1, 'image/jpeg', 'unsplash', 'approved', 'active', now()) RETURNING id::text`, &asset,
			[]string{"seed/nihongo-bjt-learning-seed-v1/test-a.jpg", "seed/nihongo-bjt-learning-seed-v1/test-b.jpg"}[i])
		exec(`INSERT INTO learning.card_media_link (card_id, asset_id, role) VALUES ($1, $2, 'primary_image')`, card, asset)
	}

	// Cards the migration must leave hidden: one with an image that is not a made-up
	// seed image, one that is not a seed card, and one an admin took down.
	insertVocab := func(sourceType, front string) string {
		t.Helper()
		var id string
		one(`INSERT INTO learning.flashcard_variant (source_type, source_id, front_text, back_text, reading, status, updated_at)
			VALUES ($1, $2, $3, 'nghĩa', 'よみ', 'published', now()) RETURNING id::text`, &id, sourceType, vocabDeck, front)
		exec(`INSERT INTO learning.deck_card (deck_id, card_id, position) VALUES ($1, $2, 10 + (SELECT count(*) FROM learning.deck_card WHERE deck_id = $1))`, vocabDeck, id)
		return id
	}
	realImageCard := insertVocab("bjt_vocabulary", "経費")
	var realAsset string
	one(`INSERT INTO media.asset (object_key, mime_type, provider, rights_status, status, updated_at)
		VALUES ('uploads/test-real.jpg', 'image/jpeg', 'local', 'cleared', 'active', now()) RETURNING id::text`, &realAsset)
	exec(`INSERT INTO learning.card_media_link (card_id, asset_id, role) VALUES ($1, $2, 'primary_image')`, realImageCard, realAsset)
	otherSourceCard := insertVocab("user", "売上")
	takenDownVariant := insertVocab("bjt_vocabulary", "人事")
	exec(`UPDATE learning.flashcard_variant SET admin_takedown_at = now() WHERE id = $1`, takenDownVariant)

	// The two workplace decks as 20261205120000 left them: private, with ○ cards.
	insertDeck := func(title, visibility, status string, owner any) string {
		t.Helper()
		var id string
		one(`INSERT INTO learning.deck (owner_user_id, title_vi, visibility, status, updated_at) VALUES ($1, $2, $3, $4, now()) RETURNING id::text`,
			&id, owner, title, visibility, status)
		return id
	}
	insertCard := func(deck, front, back, reading string) string {
		t.Helper()
		var id string
		one(`INSERT INTO learning.flashcard_variant (source_type, source_id, front_text, back_text, reading, updated_at)
			VALUES ('seed_workplace', $1, $2, $3, $4, now()) RETURNING id::text`, &id, deck, front, back, reading)
		exec(`INSERT INTO learning.deck_card (deck_id, card_id, position) VALUES ($1, $2, (SELECT count(*) FROM learning.deck_card WHERE deck_id = $1))`, deck, id)
		return id
	}
	intro := insertDeck("Tự giới thiệu & Chào hỏi nơi công sở", "private", "active", nil)
	introCard := insertCard(intro, "初めまして、〇〇と申します。", "Xin chào, tôi là ○○. (Lần đầu gặp mặt)", "はじめまして、○○ともうします。")
	phone := insertDeck("Ứng xử qua điện thoại công sở", "private", "active", nil)
	phoneCard := insertCard(phone, "お電話ありがとうございます。〇〇会社でございます。", "Cảm ơn quý khách đã gọi điện. Đây là công ty ○○.", "おでんわありがとうございます。○○かいしゃでございます。")
	// A copy an admin took down must stay down.
	takenDown := insertDeck("Ứng xử qua điện thoại công sở", "private", "archived", nil)
	exec(`UPDATE learning.deck SET admin_takedown_at = now() WHERE id = $1`, takenDown)
	takenDownCard := insertCard(takenDown, "〇〇は只今席を外しております。", "○○ hiện không có mặt.", "○○はただいませきをはずしております。")

	// A withdrawn system deck with another card the filter rejects stays private.
	stillRejected := insertDeck("Tự giới thiệu & Chào hỏi nơi công sở", "private", "active", nil)
	insertCard(stillRejected, "初めまして、〇〇と申します。", "Xin chào, tôi là ○○.", "はじめまして、○○ともうします。")
	insertCard(stillRejected, "殺してやる", "câu bị bộ lọc chặn", "ころしてやる")
	// A user's own deck with the same title and a ○ card is not a system deck.
	var userID string
	one(`INSERT INTO profile.user_profile (id, display_name, email, status, updated_at)
		VALUES (gen_random_uuid(), 'Deck owner', 'deck-owner-' || gen_random_uuid()::text || '@example.test', 'active', now()) RETURNING id::text`, &userID)
	userDeck := insertDeck("Ứng xử qua điện thoại công sở", "private", "active", userID)
	insertCard(userDeck, "〇〇会社でございます。", "Đây là công ty ○○.", "○○かいしゃでございます。")

	// Everything outside the four system decks is left as it is.
	var outsideBefore string
	outsideHash := `SELECT md5(coalesce(string_agg(d.id::text || d.visibility || d.status || coalesce(d.description_vi, '') || fv.id::text || fv.status || fv.front_text || fv.back_text || coalesce(fv.reading, ''), '|' ORDER BY d.id, fv.id), ''))
		FROM learning.deck d LEFT JOIN learning.deck_card dc ON dc.deck_id = d.id LEFT JOIN learning.flashcard_variant fv ON fv.id = dc.card_id
		WHERE d.id NOT IN ($1, $2, $3, $4, $5)`
	one(outsideHash, &outsideBefore, vocabDeck, keigoDeck, intro, phone, stillRejected)

	run := func() {
		t.Helper()
		exec(migration)
		// The publication checks are deferred to commit; run them now.
		exec(`SET CONSTRAINTS ALL IMMEDIATE`)
		exec(`SET CONSTRAINTS ALL DEFERRED`)
	}
	run()

	activeCards := func(deck string) int {
		t.Helper()
		var n int
		one(`SELECT count(*) FROM learning.deck_card dc JOIN learning.flashcard_variant fv ON fv.id = dc.card_id
			WHERE dc.deck_id = $1 AND dc.deleted_at IS NULL AND fv.status = 'active'`, &n, deck)
		return n
	}
	if n := activeCards(vocabDeck); n != 2 {
		t.Errorf("vocabulary deck shows %d active cards, want its 2 existing cards", n)
	}
	if n := activeCards(keigoDeck); n != 10 {
		t.Errorf("keigo deck shows %d active cards, want the 10 seed cards", n)
	}
	for name, card := range map[string]string{"card with a real image": realImageCard, "non-seed card": otherSourceCard, "taken-down card": takenDownVariant} {
		var status string
		one(`SELECT status FROM learning.flashcard_variant WHERE id = $1`, &status, card)
		if status != "published" {
			t.Errorf("%s became %s, want it left hidden", name, status)
		}
	}
	var realLinks int
	one(`SELECT count(*) FROM learning.card_media_link WHERE card_id = $1`, &realLinks, realImageCard)
	if realLinks != 1 {
		t.Errorf("real image link removed")
	}
	var stillVis string
	one(`SELECT visibility FROM learning.deck WHERE id = $1`, &stillVis, stillRejected)
	if stillVis != "private" {
		t.Errorf("deck with a rejected card became %s", stillVis)
	}
	var links int
	one(`SELECT count(*) FROM learning.card_media_link WHERE card_id IN ($1, $2)`, &links, publishedCard, otherCard)
	if links != 0 {
		t.Errorf("made-up seed images still linked: %d", links)
	}
	var keigoFronts string
	one(`SELECT string_agg(fv.front_text || '=' || fv.reading, ',' ORDER BY dc.position) FROM learning.deck_card dc
		JOIN learning.flashcard_variant fv ON fv.id = dc.card_id WHERE dc.deck_id = $1`, &keigoFronts, keigoDeck)
	if !strings.HasPrefix(keigoFronts, "お世話になっております=おせわになっております,ご確認ください=") ||
		!strings.HasSuffix(keigoFronts, "何卒よろしくお願い申し上げます=なにとぞよろしくおねがいもうしあげます") {
		t.Errorf("keigo deck cards not in seed order: %s", keigoFronts)
	}
	var desc string
	one(`SELECT description_vi || '|' || description_ja FROM learning.deck WHERE id = $1`, &desc, vocabDeck)
	if desc != "20 từ vựng kinh doanh thiết yếu cho BJT J5-J3.|BJT J5〜J3向けビジネス基本語彙20語。" {
		t.Errorf("vocabulary deck description = %q", desc)
	}
	one(`SELECT description_vi || '|' || description_ja FROM learning.deck WHERE id = $1`, &desc, keigoDeck)
	if desc != "10 mẫu câu kính ngữ thường dùng trong email kinh doanh.|ビジネスメールで使う敬語フレーズ10選。" {
		t.Errorf("keigo deck description = %q", desc)
	}

	for deck, card := range map[string]string{intro: introCard, phone: phoneCard} {
		var vis, text string
		one(`SELECT visibility FROM learning.deck WHERE id = $1`, &vis, deck)
		if vis != "public" {
			t.Errorf("withdrawn workplace deck %s is %s, want public", deck, vis)
		}
		one(`SELECT concat_ws('|', front_text, back_text, reading) FROM learning.flashcard_variant WHERE id = $1`, &text, card)
		if strings.Contains(text, "○") || !strings.Contains(text, "〇〇") {
			t.Errorf("card %s still uses ○: %s", card, text)
		}
	}
	var introBack string
	one(`SELECT back_text FROM learning.flashcard_variant WHERE id = $1`, &introBack, introCard)
	if introBack != "Xin chào, tôi là 〇〇. (Lần đầu gặp mặt)" {
		t.Errorf("intro card back = %q", introBack)
	}
	var downVis, downStatus string
	if err := tx.QueryRow(ctx, `SELECT visibility, status FROM learning.deck WHERE id = $1`, takenDown).Scan(&downVis, &downStatus); err != nil {
		t.Fatal(err)
	}
	if downVis != "private" || downStatus != "archived" {
		t.Errorf("admin-removed deck became %s/%s", downVis, downStatus)
	}
	_ = takenDownCard

	var outsideAfter string
	one(outsideHash, &outsideAfter, vocabDeck, keigoDeck, intro, phone, stillRejected)
	if outsideAfter != outsideBefore {
		t.Errorf("migration changed decks outside the four system decks")
	}

	// A second run is a no-op.
	snapshot := `SELECT md5(string_agg(d.id::text || d.visibility || coalesce(d.description_vi, '') || coalesce(fv.id::text, '') || coalesce(fv.status, '') || coalesce(fv.back_text, ''), '|' ORDER BY d.id, fv.id))
		FROM learning.deck d LEFT JOIN learning.deck_card dc ON dc.deck_id = d.id LEFT JOIN learning.flashcard_variant fv ON fv.id = dc.card_id`
	var first, second string
	one(snapshot, &first)
	run()
	one(snapshot, &second)
	if first != second {
		t.Errorf("second run changed data")
	}
}
