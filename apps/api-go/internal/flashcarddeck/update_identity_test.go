package flashcarddeck

import (
	"context"
	"errors"
	"os"
	"strings"
	"testing"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5/pgxpool"
)

func TestUpdateDeckPreservesDeckCardIDs(t *testing.T) {
	url := os.Getenv("TEST_DATABASE_URL")
	if url == "" {
		t.Fatal("TEST_DATABASE_URL required; run with scripts/quality/with-test-db.sh")
	}
	ctx := context.Background()
	db, err := pgxpool.New(ctx, url)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(db.Close)

	var user string
	if err := db.QueryRow(ctx, `SELECT gen_random_uuid()::text`).Scan(&user); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE user_id=$1`, user)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_card WHERE deck_id IN (SELECT id FROM learning.deck WHERE owner_user_id=$1)`, user)
		_, _ = db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id IN (SELECT id FROM learning.deck WHERE owner_user_id=$1)`, user)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck WHERE owner_user_id=$1`, user)
	})

	store := NewStore(db)
	deck, err := store.CreateDeck(ctx, CreateDeckInput{
		UserID: user,
		Name:   "Identity test deck",
		Cards: []DeckCardInput{
			{FrontText: "確認", BackText: "xác nhận"},
			{FrontText: "会議", BackText: "cuộc họp"},
			{FrontText: "報告", BackText: "báo cáo"},
		},
	})
	if err != nil {
		t.Fatalf("create deck: %v", err)
	}
	before, err := store.GetDeck(ctx, user, deck.ID)
	if err != nil || len(before.Cards) != 3 {
		t.Fatalf("get deck before update: detail=%+v err=%v", before, err)
	}
	idA, cardA := before.Cards[0].ID, before.Cards[0].Card.ID
	idB, cardB := before.Cards[1].ID, before.Cards[1].Card.ID
	idC, cardC := before.Cards[2].ID, before.Cards[2].Card.ID

	// Edit card B, keep A and C (reordered), and append a brand-new card D with client UUID.
	clientIDD := uuid.NewString()
	updatedCards := []DeckCardInput{
		{CardID: cardC, FrontText: "報告", BackText: "báo cáo"},
		{CardID: cardB, FrontText: "会議", BackText: "cuộc họp quan trọng"},
		{CardID: cardA, FrontText: "確認", BackText: "xác nhận"},
		{DeckCardID: clientIDD, FrontText: "承認", BackText: "phê duyệt"},
	}
	if _, err := store.UpdateDeck(ctx, user, deck.ID, UpdateDeckInput{Cards: &updatedCards}); err != nil {
		t.Fatalf("update deck: %v", err)
	}
	after, err := store.GetDeck(ctx, user, deck.ID)
	if err != nil || len(after.Cards) != 4 {
		t.Fatalf("get deck after update: detail=%+v err=%v", after, err)
	}
	if after.Cards[0].ID != idC {
		t.Fatalf("deck_card.id changed for unchanged card C: got %s, want %s", after.Cards[0].ID, idC)
	}
	if after.Cards[1].ID != idB {
		t.Fatalf("deck_card.id changed for edited card B: got %s, want %s", after.Cards[1].ID, idB)
	}
	if after.Cards[1].Card.BackText != "cuộc họp quan trọng" {
		t.Fatalf("edited card B text not updated: got %q", after.Cards[1].Card.BackText)
	}
	if after.Cards[2].ID != idA {
		t.Fatalf("deck_card.id changed for unchanged card A: got %s, want %s", after.Cards[2].ID, idA)
	}
	if after.Cards[3].ID != clientIDD {
		t.Fatalf("new card D did not keep client-supplied deckCardId: got %s, want %s", after.Cards[3].ID, clientIDD)
	}
	cardD := after.Cards[3].Card.ID

	// Update by deckCardId alone and remove only card A; B, C, D must keep their exact deck_card.id.
	afterRemoveCards := []DeckCardInput{
		{DeckCardID: idC, FrontText: "報告", BackText: "báo cáo"},
		{DeckCardID: idB, FrontText: "会議", BackText: "cuộc họp tuần"},
		{CardID: cardD, FrontText: "承認", BackText: "phê duyệt"},
	}
	if _, err := store.UpdateDeck(ctx, user, deck.ID, UpdateDeckInput{Cards: &afterRemoveCards}); err != nil {
		t.Fatalf("remove card A: %v", err)
	}
	afterRemove, err := store.GetDeck(ctx, user, deck.ID)
	if err != nil || len(afterRemove.Cards) != 3 {
		t.Fatalf("get deck after remove: detail=%+v err=%v", afterRemove, err)
	}
	if afterRemove.Cards[0].ID != idC || afterRemove.Cards[1].ID != idB || afterRemove.Cards[2].ID != clientIDD {
		t.Fatalf("deck_card.id changed after removing card A: got [%s,%s,%s], want [%s,%s,%s]",
			afterRemove.Cards[0].ID, afterRemove.Cards[1].ID, afterRemove.Cards[2].ID, idC, idB, clientIDD)
	}
	if afterRemove.Cards[1].Card.BackText != "cuộc họp tuần" {
		t.Fatalf("deckCardId-only edit did not update card B text: got %q", afterRemove.Cards[1].Card.BackText)
	}
}

func TestUpdateDeckPreservesDeckCardIDOnCanonicalForkAndRejectsForeignID(t *testing.T) {
	url := os.Getenv("TEST_DATABASE_URL")
	if url == "" {
		t.Fatal("TEST_DATABASE_URL required; run with scripts/quality/with-test-db.sh")
	}
	ctx := context.Background()
	db, err := pgxpool.New(ctx, url)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(db.Close)

	var user, other, lexeme, canonical string
	if err := db.QueryRow(ctx, `SELECT gen_random_uuid()::text,gen_random_uuid()::text,gen_random_uuid()::text`).Scan(&user, &other, &lexeme); err != nil {
		t.Fatal(err)
	}
	if _, err := db.Exec(ctx, `INSERT INTO content.lexeme (id, headword, short_meaning_vi, jlpt_level, created_at, updated_at) VALUES ($1, '提案', 'đề xuất', 'N3', NOW(), NOW())`, lexeme); err != nil {
		t.Fatal(err)
	}
	if err := db.QueryRow(ctx, `INSERT INTO learning.flashcard_variant (source_type, source_id, front_text, back_text, status, updated_at) VALUES ('lexeme', $1, '提案', 'đề xuất', 'active', NOW()) RETURNING id::text`, lexeme).Scan(&canonical); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE user_id IN ($1,$2)`, user, other)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_card WHERE deck_id IN (SELECT id FROM learning.deck WHERE owner_user_id IN ($1,$2))`, user, other)
		_, _ = db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE (source_type='custom' AND source_id IN (SELECT id FROM learning.deck WHERE owner_user_id IN ($1,$2))) OR id=$3`, user, other, canonical)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck WHERE owner_user_id IN ($1,$2)`, user, other)
		_, _ = db.Exec(ctx, `DELETE FROM content.lexeme WHERE id=$1`, lexeme)
	})

	store := NewStore(db)
	deck, err := store.CreateDeck(ctx, CreateDeckInput{
		UserID: user,
		Name:   "Canonical fork identity",
		Cards:  []DeckCardInput{{CardID: canonical}},
	})
	if err != nil {
		t.Fatal(err)
	}
	before, err := store.GetDeck(ctx, user, deck.ID)
	if err != nil || len(before.Cards) != 1 {
		t.Fatalf("get deck: %+v %v", before, err)
	}
	origDeckCardID := before.Cards[0].ID

	// Editing a canonical card forks flashcard_variant.id but must preserve deck_card.id.
	edited := []DeckCardInput{{CardID: canonical, FrontText: "提案", BackText: "đề xuất (dự án)"}}
	if _, err := store.UpdateDeck(ctx, user, deck.ID, UpdateDeckInput{Cards: &edited}); err != nil {
		t.Fatalf("fork canonical card: %v", err)
	}
	after, err := store.GetDeck(ctx, user, deck.ID)
	if err != nil || len(after.Cards) != 1 {
		t.Fatalf("get deck after fork: %+v %v", after, err)
	}
	if after.Cards[0].ID != origDeckCardID {
		t.Fatalf("deck_card.id changed on canonical fork: got %s, want %s", after.Cards[0].ID, origDeckCardID)
	}
	if after.Cards[0].Card.ID == canonical {
		t.Fatalf("expected canonical variant to fork to a personal custom variant")
	}

	// Another user's deck cannot steal an existing deck_card.id.
	otherDeck, err := store.CreateDeck(ctx, CreateDeckInput{UserID: other, Name: "Other user deck"})
	if err != nil {
		t.Fatal(err)
	}
	hijack := []DeckCardInput{{DeckCardID: origDeckCardID, FrontText: "steal", BackText: "id"}}
	if _, err := store.UpdateDeck(ctx, other, otherDeck.ID, UpdateDeckInput{Cards: &hijack}); !errors.Is(err, ErrNotOwner) {
		t.Fatalf("foreign deckCardId: got %v, want ErrNotOwner", err)
	}
}

func TestUpdateDeckHandlesSoftDeletedReuseAndRejectsDuplicateOrConflictingIDs(t *testing.T) {
	url := os.Getenv("TEST_DATABASE_URL")
	if url == "" {
		t.Fatal("TEST_DATABASE_URL required; run with scripts/quality/with-test-db.sh")
	}
	ctx := context.Background()
	db, err := pgxpool.New(ctx, url)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(db.Close)

	var user string
	if err := db.QueryRow(ctx, `SELECT gen_random_uuid()::text`).Scan(&user); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE user_id=$1`, user)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_card WHERE deck_id IN (SELECT id FROM learning.deck WHERE owner_user_id=$1)`, user)
		_, _ = db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id IN (SELECT id FROM learning.deck WHERE owner_user_id=$1)`, user)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck WHERE owner_user_id=$1`, user)
	})

	store := NewStore(db)
	deck, err := store.CreateDeck(ctx, CreateDeckInput{
		UserID: user,
		Name:   "Edge case deck",
		Cards: []DeckCardInput{
			{FrontText: "一", BackText: "one"},
			{FrontText: "二", BackText: "two"},
		},
	})
	if err != nil {
		t.Fatal(err)
	}
	detail, err := store.GetDeck(ctx, user, deck.ID)
	if err != nil || len(detail.Cards) != 2 {
		t.Fatalf("get deck: %+v %v", detail, err)
	}
	dc1, c1 := detail.Cards[0].ID, detail.Cards[0].Card.ID
	dc2, c2 := detail.Cards[1].ID, detail.Cards[1].Card.ID

	// Duplicate new DeckCardID must return ErrInvalidInput (400), not 500 PK violation.
	dupID := uuid.NewString()
	dupPayload := []DeckCardInput{
		{DeckCardID: dupID, FrontText: "a", BackText: "b"},
		{DeckCardID: dupID, FrontText: "c", BackText: "d"},
	}
	if _, err := store.UpdateDeck(ctx, user, deck.ID, UpdateDeckInput{Cards: &dupPayload}); !errors.Is(err, ErrInvalidInput) {
		t.Fatalf("duplicate deckCardId: got %v, want ErrInvalidInput", err)
	}

	// Conflicting DeckCardID + CardID must return ErrInvalidInput (400).
	conflictPayload := []DeckCardInput{
		{DeckCardID: dc1, CardID: c2, FrontText: "x", BackText: "y"},
	}
	if _, err := store.UpdateDeck(ctx, user, deck.ID, UpdateDeckInput{Cards: &conflictPayload}); !errors.Is(err, ErrInvalidInput) {
		t.Fatalf("conflicting deckCardId+cardId: got %v, want ErrInvalidInput", err)
	}

	// Cross-entry CardID + DeckCardID collision ([{CardID: c1}, {DeckCardID: dc1, ...}])
	// must return ErrInvalidInput (400), never a 500 deck_card_pkey violation.
	crossEntryConflict := []DeckCardInput{
		{CardID: c1, FrontText: "一", BackText: "one"},
		{DeckCardID: dc1, FrontText: "一(dup)", BackText: "one dup"},
	}
	if _, err := store.UpdateDeck(ctx, user, deck.ID, UpdateDeckInput{Cards: &crossEntryConflict}); !errors.Is(err, ErrInvalidInput) {
		t.Fatalf("cross-entry cardId+deckCardId collision: got %v, want ErrInvalidInput", err)
	}

	// Soft-delete card 1, then re-add with the same dc1 UUID -> must revive cleanly without 500 PK error.
	keepOnly2 := []DeckCardInput{{DeckCardID: dc2, CardID: c2}}
	if _, err := store.UpdateDeck(ctx, user, deck.ID, UpdateDeckInput{Cards: &keepOnly2}); err != nil {
		t.Fatalf("soft-delete dc1: %v", err)
	}
	revive := []DeckCardInput{
		{DeckCardID: dc1, FrontText: "一(revived)", BackText: "one revived"},
		{DeckCardID: dc2, CardID: c2},
	}
	if _, err := store.UpdateDeck(ctx, user, deck.ID, UpdateDeckInput{Cards: &revive}); err != nil {
		t.Fatalf("reuse soft-deleted dc1: %v", err)
	}
	after, err := store.GetDeck(ctx, user, deck.ID)
	if err != nil || len(after.Cards) != 2 || after.Cards[0].ID != dc1 || after.Cards[0].Card.FrontText != "一(revived)" || after.Cards[1].ID != dc2 {
		t.Fatalf("after revive: %+v err=%v", after, err)
	}

	// Uppercase UUIDs (Swift UUID.uuidString) must canonicalize cleanly without 500 PK collision,
	// and mixed-case duplicate DeckCardIDs must return ErrInvalidInput (400).
	upperUpdate := []DeckCardInput{
		{DeckCardID: strings.ToUpper(dc1), FrontText: "一(upper)", BackText: "one upper"},
		{DeckCardID: strings.ToUpper(dc2), CardID: strings.ToUpper(c2)},
	}
	if _, err := store.UpdateDeck(ctx, user, strings.ToUpper(deck.ID), UpdateDeckInput{Cards: &upperUpdate}); err != nil {
		t.Fatalf("uppercase UpdateDeck: %v", err)
	}
	afterUpper, err := store.GetDeck(ctx, user, deck.ID)
	if err != nil || len(afterUpper.Cards) != 2 || afterUpper.Cards[0].ID != dc1 || afterUpper.Cards[0].Card.FrontText != "一(upper)" || afterUpper.Cards[1].ID != dc2 {
		t.Fatalf("after uppercase UpdateDeck: %+v err=%v", afterUpper, err)
	}
	mixedDup := []DeckCardInput{
		{DeckCardID: dc1, FrontText: "a", BackText: "b"},
		{DeckCardID: strings.ToUpper(dc1), FrontText: "c", BackText: "d"},
	}
	if _, err := store.UpdateDeck(ctx, user, deck.ID, UpdateDeckInput{Cards: &mixedDup}); !errors.Is(err, ErrInvalidInput) {
		t.Fatalf("mixed-case duplicate deckCardId: got %v, want ErrInvalidInput", err)
	}
	_ = c1
}

func TestAdversarialPatchSingleCardPreservesAllRemainingIDsAndRevivesWithCardID(t *testing.T) {
	url := os.Getenv("TEST_DATABASE_URL")
	if url == "" {
		t.Fatal("TEST_DATABASE_URL required; run with scripts/quality/with-test-db.sh")
	}
	ctx := context.Background()
	db, err := pgxpool.New(ctx, url)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(db.Close)

	var user string
	if err := db.QueryRow(ctx, `SELECT gen_random_uuid()::text`).Scan(&user); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE user_id=$1`, user)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_card WHERE deck_id IN (SELECT id FROM learning.deck WHERE owner_user_id=$1)`, user)
		_, _ = db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id IN (SELECT id FROM learning.deck WHERE owner_user_id=$1)`, user)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck WHERE owner_user_id=$1`, user)
	})

	store := NewStore(db)
	deck, err := store.CreateDeck(ctx, CreateDeckInput{
		UserID: user,
		Name:   "Adversarial 5-card deck",
		Cards: []DeckCardInput{
			{FrontText: "一", BackText: "một"},
			{FrontText: "二", BackText: "hai"},
			{FrontText: "三", BackText: "ba"},
			{FrontText: "四", BackText: "bốn"},
			{FrontText: "五", BackText: "năm"},
		},
	})
	if err != nil {
		t.Fatalf("create 5-card deck: %v", err)
	}
	before, err := store.GetDeck(ctx, user, deck.ID)
	if err != nil || len(before.Cards) != 5 {
		t.Fatalf("get 5-card deck before edit: %+v err=%v", before, err)
	}
	origDC := make([]string, 5)
	origCard := make([]string, 5)
	for i, c := range before.Cards {
		origDC[i] = c.ID
		origCard[i] = c.Card.ID
	}

	// 1. Edit ONLY card #2 (middle card); verify ALL 5 deck_card.id and all 4 untouched card_id values are unchanged.
	editMiddle := []DeckCardInput{
		{DeckCardID: origDC[0], CardID: origCard[0], FrontText: "一", BackText: "một"},
		{DeckCardID: origDC[1], CardID: origCard[1], FrontText: "二", BackText: "hai"},
		{DeckCardID: origDC[2], CardID: origCard[2], FrontText: "三", BackText: "ba (đã sửa)"},
		{DeckCardID: origDC[3], CardID: origCard[3], FrontText: "四", BackText: "bốn"},
		{DeckCardID: origDC[4], CardID: origCard[4], FrontText: "五", BackText: "năm"},
	}
	if _, err := store.UpdateDeck(ctx, user, deck.ID, UpdateDeckInput{Cards: &editMiddle}); err != nil {
		t.Fatalf("edit single middle card: %v", err)
	}
	afterSingleEdit, err := store.GetDeck(ctx, user, deck.ID)
	if err != nil || len(afterSingleEdit.Cards) != 5 {
		t.Fatalf("get deck after single edit: %+v err=%v", afterSingleEdit, err)
	}
	for i, c := range afterSingleEdit.Cards {
		if c.ID != origDC[i] {
			t.Fatalf("card %d deck_card.id mutated: got %s, want %s", i, c.ID, origDC[i])
		}
		if c.Card.ID != origCard[i] {
			t.Fatalf("card %d flashcard_variant.id mutated: got %s, want %s", i, c.Card.ID, origCard[i])
		}
	}
	if afterSingleEdit.Cards[2].Card.BackText != "ba (đã sửa)" {
		t.Fatalf("edited middle card text = %q, want %q", afterSingleEdit.Cards[2].Card.BackText, "ba (đã sửa)")
	}

	// 2. Seed FSRS progress on card #1, soft-delete it via PATCH, then revive it passing BOTH deckCardId and cardId.
	if _, err := db.Exec(ctx, `UPDATE learning.user_flashcard
		SET state='review', repetitions=2, interval_days=11, stability=10.9643, difficulty=2.1112, updated_at=NOW()
		WHERE user_id=$1 AND card_id=$2`, user, origCard[1]); err != nil {
		t.Fatalf("seed FSRS state on card #1: %v", err)
	}
	omitCard1 := []DeckCardInput{
		{DeckCardID: origDC[0], CardID: origCard[0], FrontText: "一", BackText: "một"},
		{DeckCardID: origDC[2], CardID: origCard[2], FrontText: "三", BackText: "ba (đã sửa)"},
		{DeckCardID: origDC[3], CardID: origCard[3], FrontText: "四", BackText: "bốn"},
		{DeckCardID: origDC[4], CardID: origCard[4], FrontText: "五", BackText: "năm"},
	}
	if _, err := store.UpdateDeck(ctx, user, deck.ID, UpdateDeckInput{Cards: &omitCard1}); err != nil {
		t.Fatalf("soft-delete card #1: %v", err)
	}

	reviveWithCardID := []DeckCardInput{
		{DeckCardID: origDC[0], CardID: origCard[0], FrontText: "一", BackText: "một"},
		{DeckCardID: origDC[1], CardID: origCard[1], FrontText: "二", BackText: "hai (khôi phục)"},
		{DeckCardID: origDC[2], CardID: origCard[2], FrontText: "三", BackText: "ba (đã sửa)"},
		{DeckCardID: origDC[3], CardID: origCard[3], FrontText: "四", BackText: "bốn"},
		{DeckCardID: origDC[4], CardID: origCard[4], FrontText: "五", BackText: "năm"},
	}
	if _, err := store.UpdateDeck(ctx, user, deck.ID, UpdateDeckInput{Cards: &reviveWithCardID}); err != nil {
		t.Fatalf("revive soft-deleted custom card with cardId failed: %v", err)
	}
	afterRevive, err := store.GetDeck(ctx, user, deck.ID)
	if err != nil || len(afterRevive.Cards) != 5 {
		t.Fatalf("get deck after revive: %+v err=%v", afterRevive, err)
	}
	for i, c := range afterRevive.Cards {
		if c.ID != origDC[i] {
			t.Fatalf("revived deck card %d deck_card.id = %s, want %s", i, c.ID, origDC[i])
		}
	}
	var reps int
	var stab float64
	if err := db.QueryRow(ctx, `SELECT repetitions, stability FROM learning.user_flashcard WHERE user_id=$1 AND card_id=$2`,
		user, afterRevive.Cards[1].Card.ID).Scan(&reps, &stab); err != nil {
		t.Fatalf("load revived card FSRS progress: %v", err)
	}
	if reps != 2 || stab < 10.9 {
		t.Fatalf("reviving soft-deleted custom card lost FSRS progress: reps=%d stab=%.4f", reps, stab)
	}
}
