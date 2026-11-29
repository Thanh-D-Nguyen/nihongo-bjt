package httpserver

import (
	"context"
	"encoding/json"
	"net/http/httptest"
	"testing"
)

// TestKanjiGroupsReturnsSeededCards verifies the Phase 1 illustrated-card
// endpoint: groups ordered by day, members by position, card fields
// (cardReading, glossVi, meaningVi, illustrationAssetId, radical) mapped
// from kanji_group_member + content.kanji + first kanji_component.
func TestKanjiGroupsReturnsSeededCards(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()

	groupID := newUUID(t)
	slug := "test-group-" + groupID[:8]
	if _, err := db.Exec(ctx, `INSERT INTO content.kanji_theme_group (id, slug, title_vi, title_ja, day_index, sort_order, status, created_at, updated_at)
		VALUES ($1, $2, 'Nhóm kiểm thử', 'テスト', 99, 99, 'active', NOW(), NOW())`, groupID, slug); err != nil {
		t.Fatalf("create group fixture: %v", err)
	}
	t.Cleanup(func() { _, _ = db.Exec(context.Background(), `DELETE FROM content.kanji_theme_group WHERE id=$1`, groupID) })

	// Two kanji fixtures; characters must be unique across the shared DB.
	kanjiIDs := make([]string, 2)
	characters := []string{"測" + groupID[:2], "試" + groupID[2:4]}
	for i := range kanjiIDs {
		kanjiIDs[i] = newUUID(t)
		if _, err := db.Exec(ctx, `INSERT INTO content.kanji (id, character, meaning_vi, onyomi, kunyomi, level, status, created_at, updated_at)
			VALUES ($1, $2, 'HÁN VIỆT', 'ソク', 'はか.る', 3, 'active', NOW(), NOW())`, kanjiIDs[i], characters[i]); err != nil {
			t.Fatalf("create kanji fixture %d: %v", i, err)
		}
		id := kanjiIDs[i]
		t.Cleanup(func() { _, _ = db.Exec(context.Background(), `DELETE FROM content.kanji WHERE id=$1`, id) })
	}
	// Radical component only for the first kanji.
	if _, err := db.Exec(ctx, `INSERT INTO content.kanji_component (kanji_id, position, character, han_viet)
		VALUES ($1, 1, '氵', 'Thủy')`, kanjiIDs[0]); err != nil {
		t.Fatalf("create component fixture: %v", err)
	}
	// Members inserted out of position order to prove ORDER BY position.
	members := []struct {
		kanjiID     string
		position    int
		cardReading string
		glossVi     string
	}{
		{kanjiIDs[1], 2, "ためし", "thử nghiệm"},
		{kanjiIDs[0], 1, "はかる", "đo lường"},
	}
	for _, m := range members {
		if _, err := db.Exec(ctx, `INSERT INTO content.kanji_group_member (group_id, kanji_id, position, card_reading, gloss_vi, created_at, updated_at)
			VALUES ($1, $2, $3, $4, $5, NOW(), NOW())`, groupID, m.kanjiID, m.position, m.cardReading, m.glossVi); err != nil {
			t.Fatalf("create member fixture: %v", err)
		}
	}

	w := httptest.NewRecorder()
	listKanjiGroupsHandler(db, testLogger())(w, httptest.NewRequest("GET", "/api/content/kanji/groups", nil))
	if w.Code != 200 {
		t.Fatalf("status=%d body=%s", w.Code, w.Body.String())
	}
	var groups []struct {
		Slug     string `json:"slug"`
		TitleVi  string `json:"titleVi"`
		DayIndex int    `json:"dayIndex"`
		Members  []struct {
			Character           string  `json:"character"`
			Position            int     `json:"position"`
			CardReading         *string `json:"cardReading"`
			GlossVi             *string `json:"glossVi"`
			MeaningVi           *string `json:"meaningVi"`
			IllustrationAssetID *string `json:"illustrationAssetId"`
			Radical             *string `json:"radical"`
		} `json:"members"`
	}
	if err := json.Unmarshal(w.Body.Bytes(), &groups); err != nil {
		t.Fatalf("decode response: %v", err)
	}
	var got *struct {
		Slug     string `json:"slug"`
		TitleVi  string `json:"titleVi"`
		DayIndex int    `json:"dayIndex"`
		Members  []struct {
			Character           string  `json:"character"`
			Position            int     `json:"position"`
			CardReading         *string `json:"cardReading"`
			GlossVi             *string `json:"glossVi"`
			MeaningVi           *string `json:"meaningVi"`
			IllustrationAssetID *string `json:"illustrationAssetId"`
			Radical             *string `json:"radical"`
		} `json:"members"`
	}
	for i := range groups {
		if groups[i].Slug == slug {
			got = &groups[i]
			break
		}
	}
	if got == nil {
		t.Fatalf("fixture group %q missing from response (%d groups)", slug, len(groups))
	}
	if got.TitleVi != "Nhóm kiểm thử" || got.DayIndex != 99 {
		t.Fatalf("group fields mismatch: %+v", got)
	}
	if len(got.Members) != 2 {
		t.Fatalf("members=%d want 2", len(got.Members))
	}
	first, second := got.Members[0], got.Members[1]
	if first.Position != 1 || first.Character != characters[0] {
		t.Fatalf("member order wrong: %+v", got.Members)
	}
	if first.CardReading == nil || *first.CardReading != "はかる" || first.GlossVi == nil || *first.GlossVi != "đo lường" {
		t.Fatalf("first card fields mismatch: %+v", first)
	}
	if first.MeaningVi == nil || *first.MeaningVi != "HÁN VIỆT" {
		t.Fatalf("meaningVi (Han-Viet) mismatch: %+v", first)
	}
	if first.IllustrationAssetID != nil {
		t.Fatalf("illustrationAssetId should be null in Phase 1, got %v", *first.IllustrationAssetID)
	}
	if first.Radical == nil || *first.Radical != "氵" {
		t.Fatalf("radical placeholder mismatch: %+v", first)
	}
	if second.Radical != nil {
		t.Fatalf("second card has no components; radical should be null, got %v", *second.Radical)
	}
}
