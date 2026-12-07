package httpserver

import (
	"context"
	"encoding/json"
	"net/http/httptest"
	"os"
	"path/filepath"
	"runtime"
	"testing"
)

// TestKanjiGroupsReturnsSeededCards verifies the illustrated-card
// endpoint: groups ordered by day, members by position, card fields
// (cardReading, glossVi, meaningVi, illustrationAssetId, radical) mapped
// from kanji_group_member + content.kanji + first kanji_component.
// Phase 2: a member whose illustrationAssetId is registered also gets a
// resolved illustrationUrl; an unregistered/absent id gets none.
func TestKanjiGroupsReturnsSeededCards(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()

	groupID := newUUID(t)
	slug := "test-group-" + groupID[:8]
	if _, err := db.Exec(ctx, `INSERT INTO content.kanji_theme_group (id, slug, title_vi, title_ja, day_index, sort_order, status, created_at, updated_at)
		VALUES ($1, $2, 'Nhóm kiểm thử', 'テスト', 99, 99, 'active', NOW(), NOW())`, groupID, slug); err != nil {
		t.Fatalf("create group fixture: %v", err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM content.kanji_theme_group WHERE id=$1`, groupID)
	})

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
	// The first member carries the registered technique-test asset id.
	members := []struct {
		kanjiID     string
		position    int
		cardReading string
		glossVi     string
		assetID     *string
	}{
		{kanjiIDs[1], 2, "ためし", "thử nghiệm", nil},
		{kanjiIDs[0], 1, "はかる", "đo lường", strPtr("test/fluent-emoji-3d/egg")},
	}
	for _, m := range members {
		if _, err := db.Exec(ctx, `INSERT INTO content.kanji_group_member (group_id, kanji_id, position, card_reading, gloss_vi, illustration_asset_id, created_at, updated_at)
			VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())`, groupID, m.kanjiID, m.position, m.cardReading, m.glossVi, m.assetID); err != nil {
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
			IllustrationURL     *string `json:"illustrationUrl"`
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
			IllustrationURL     *string `json:"illustrationUrl"`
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
	if first.IllustrationAssetID == nil || *first.IllustrationAssetID != "test/fluent-emoji-3d/egg" {
		t.Fatalf("illustrationAssetId mismatch: %+v", first)
	}
	if first.IllustrationURL == nil || *first.IllustrationURL != "https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Egg/3D/egg_3d.png" {
		t.Fatalf("illustrationUrl should resolve from the registered test asset, got %+v", first.IllustrationURL)
	}
	if second.IllustrationAssetID != nil || second.IllustrationURL != nil {
		t.Fatalf("second card has no asset; illustration fields should be absent, got id=%v url=%v", second.IllustrationAssetID, second.IllustrationURL)
	}
	if first.Radical == nil || *first.Radical != "氵" {
		t.Fatalf("radical placeholder mismatch: %+v", first)
	}
	if second.Radical != nil {
		t.Fatalf("second card has no components; radical should be null, got %v", *second.Radical)
	}
}

// TestKanjiGroupsIllustrationAndPlaceholderContract verifies that GET
// /api/content/kanji/groups resolves registered Fluent Emoji 3D asset IDs into
// illustrationUrl while keeping the placeholder contract (omitting
// illustrationUrl) for both NULL and unknown/unregistered asset IDs.
func TestKanjiGroupsIllustrationAndPlaceholderContract(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()

	groupID := newUUID(t)
	slug := "test-illus-contract-" + groupID[:8]
	if _, err := db.Exec(ctx, `INSERT INTO content.kanji_theme_group (id, slug, title_vi, title_ja, day_index, sort_order, status, created_at, updated_at)
		VALUES ($1, $2, 'Nhóm minh họa', 'テスト', 98, 98, 'active', NOW(), NOW())`, groupID, slug); err != nil {
		t.Fatalf("create group fixture: %v", err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM content.kanji_theme_group WHERE id=$1`, groupID)
	})

	kanjiIDs := make([]string, 3)
	chars := []string{"画" + groupID[:2], "無" + groupID[2:4], "未" + groupID[4:6]}
	for i := range kanjiIDs {
		kanjiIDs[i] = newUUID(t)
		if _, err := db.Exec(ctx, `INSERT INTO content.kanji (id, character, meaning_vi, onyomi, kunyomi, level, status, created_at, updated_at)
			VALUES ($1, $2, 'KIỂM THỬ', 'ガ', 'え', 3, 'active', NOW(), NOW())`, kanjiIDs[i], chars[i]); err != nil {
			t.Fatalf("create kanji fixture %d: %v", i, err)
		}
		id := kanjiIDs[i]
		t.Cleanup(func() { _, _ = db.Exec(context.Background(), `DELETE FROM content.kanji WHERE id=$1`, id) })
	}

	fixtures := []struct {
		kanjiID  string
		position int
		assetID  *string
	}{
		{kanjiIDs[0], 1, strPtr("fluent-emoji-3d/cooked-rice")},
		{kanjiIDs[1], 2, nil},
		{kanjiIDs[2], 3, strPtr("fluent-emoji-3d/unregistered-placeholder")},
	}
	for _, f := range fixtures {
		if _, err := db.Exec(ctx, `INSERT INTO content.kanji_group_member (group_id, kanji_id, position, card_reading, gloss_vi, illustration_asset_id, created_at, updated_at)
			VALUES ($1, $2, $3, 'てすと', 'kiểm thử', $4, NOW(), NOW())`, groupID, f.kanjiID, f.position, f.assetID); err != nil {
			t.Fatalf("create member fixture pos %d: %v", f.position, err)
		}
	}

	w := httptest.NewRecorder()
	listKanjiGroupsHandler(db, testLogger())(w, httptest.NewRequest("GET", "/api/content/kanji/groups", nil))
	if w.Code != 200 {
		t.Fatalf("status=%d body=%s", w.Code, w.Body.String())
	}

	var groups []struct {
		Slug    string                   `json:"slug"`
		Members []map[string]interface{} `json:"members"`
	}
	if err := json.Unmarshal(w.Body.Bytes(), &groups); err != nil {
		t.Fatalf("decode response: %v", err)
	}
	var members []map[string]interface{}
	for _, g := range groups {
		if g.Slug == slug {
			members = g.Members
			break
		}
	}
	if len(members) != 3 {
		t.Fatalf("members=%d want 3", len(members))
	}

	// Card 1: registered asset resolves illustrationUrl.
	wantURL := "https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Cooked%20rice/3D/cooked_rice_3d.png"
	if gotID, _ := members[0]["illustrationAssetId"].(string); gotID != "fluent-emoji-3d/cooked-rice" {
		t.Fatalf("card 1 illustrationAssetId=%q want fluent-emoji-3d/cooked-rice", gotID)
	}
	gotURL, ok := members[0]["illustrationUrl"].(string)
	if !ok || gotURL != wantURL {
		t.Fatalf("expected illustrationUrl for registered asset fluent-emoji-3d/cooked-rice, got %v", members[0]["illustrationUrl"])
	}

	// Card 2: absent asset omits both illustrationAssetId and illustrationUrl (placeholder contract).
	if _, exists := members[1]["illustrationAssetId"]; exists {
		t.Fatalf("card 2 should omit illustrationAssetId, got %v", members[1]["illustrationAssetId"])
	}
	if _, exists := members[1]["illustrationUrl"]; exists {
		t.Fatalf("card 2 should omit illustrationUrl (placeholder contract), got %v", members[1]["illustrationUrl"])
	}

	// Card 3: unknown asset keeps illustrationAssetId but omits illustrationUrl (placeholder contract).
	if gotID, _ := members[2]["illustrationAssetId"].(string); gotID != "fluent-emoji-3d/unregistered-placeholder" {
		t.Fatalf("card 3 illustrationAssetId=%q want fluent-emoji-3d/unregistered-placeholder", gotID)
	}
	if _, exists := members[2]["illustrationUrl"]; exists {
		t.Fatalf("card 3 unknown asset must omit illustrationUrl (placeholder contract), got %v", members[2]["illustrationUrl"])
	}
}

// TestKanjiIllustrationMigrationIdempotent executes the real Prisma migration
// SQL inside a rolled-back transaction against all 20 kanji group members (plus
// a custom-art guard member), verifying that:
//  1. All 20 kanji receive their expected fluent-emoji-3d/* illustration_asset_id
//     and every assigned ID resolves through kanjiIllustrationURL.
//  2. Re-running the migration updates 0 rows (idempotent).
//  3. Existing non-Fluent-Emoji custom artwork is preserved.
func TestKanjiIllustrationMigrationIdempotent(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()

	_, thisFile, _, ok := runtime.Caller(0)
	if !ok {
		t.Fatal("cannot resolve test file path")
	}
	migPath := filepath.Clean(filepath.Join(
		filepath.Dir(thisFile),
		"../../../../packages/database/prisma/migrations/20261207120000_kanji_group_member_illustrations/migration.sql",
	))
	sqlBytes, err := os.ReadFile(migPath)
	if err != nil {
		t.Fatalf("read migration %s: %v", migPath, err)
	}
	migrationSQL := string(sqlBytes)

	tx, err := db.Begin(ctx)
	if err != nil {
		t.Fatalf("begin tx: %v", err)
	}
	defer func() { _ = tx.Rollback(context.Background()) }()

	groupID := newUUID(t)
	if _, err := tx.Exec(ctx, `INSERT INTO content.kanji_theme_group (id, slug, title_vi, title_ja, day_index, sort_order, status, created_at, updated_at)
		VALUES ($1, $2, 'Migration Test', 'テスト', 97, 97, 'active', NOW(), NOW())`, groupID, "test-mig-"+groupID[:8]); err != nil {
		t.Fatalf("insert test group: %v", err)
	}

	expected := map[string]string{
		"米": "fluent-emoji-3d/cooked-rice",
		"水": "fluent-emoji-3d/droplet",
		"茶": "fluent-emoji-3d/teacup-without-handle",
		"酒": "fluent-emoji-3d/sake",
		"肉": "fluent-emoji-3d/cut-of-meat",
		"卵": "fluent-emoji-3d/egg",
		"魚": "fluent-emoji-3d/fish",
		"塩": "fluent-emoji-3d/salt",
		"豆": "fluent-emoji-3d/beans",
		"麦": "fluent-emoji-3d/sheaf-of-rice",
		"猫": "fluent-emoji-3d/cat",
		"犬": "fluent-emoji-3d/dog",
		"鳥": "fluent-emoji-3d/bird",
		"牛": "fluent-emoji-3d/cow",
		"馬": "fluent-emoji-3d/horse",
		"羊": "fluent-emoji-3d/ewe",
		"豚": "fluent-emoji-3d/pig",
		"兎": "fluent-emoji-3d/rabbit",
		"熊": "fluent-emoji-3d/bear",
		"鶏": "fluent-emoji-3d/rooster",
	}

	pos := 1
	for ch := range expected {
		var kanjiID string
		if err := tx.QueryRow(ctx, `INSERT INTO content.kanji (character, meaning_vi, status, created_at, updated_at)
			VALUES ($1, 'TEST', 'active', NOW(), NOW())
			ON CONFLICT (character) DO UPDATE SET character = EXCLUDED.character
			RETURNING id::text`, ch).Scan(&kanjiID); err != nil {
			t.Fatalf("upsert kanji %s: %v", ch, err)
		}
		var initialAsset *string
		if ch == "卵" {
			initialAsset = strPtr("test/fluent-emoji-3d/egg")
		}
		if _, err := tx.Exec(ctx, `INSERT INTO content.kanji_group_member (group_id, kanji_id, position, illustration_asset_id, created_at, updated_at)
			VALUES ($1, $2::uuid, $3, $4, NOW(), NOW())
			ON CONFLICT (kanji_id) DO UPDATE SET group_id = EXCLUDED.group_id, illustration_asset_id = EXCLUDED.illustration_asset_id`,
			groupID, kanjiID, pos, initialAsset); err != nil {
			t.Fatalf("upsert member %s: %v", ch, err)
		}
		pos++
	}

	// Run 1: assigns all 20 cards (including migrating 卵 from test/fluent-emoji-3d/egg).
	tag1, err := tx.Exec(ctx, migrationSQL)
	if err != nil {
		t.Fatalf("migration run 1 failed: %v", err)
	}
	if tag1.RowsAffected() != 20 {
		t.Fatalf("migration run 1 rowsAffected=%d want 20", tag1.RowsAffected())
	}

	// Run 2: idempotent — 0 rows affected.
	tag2, err := tx.Exec(ctx, migrationSQL)
	if err != nil {
		t.Fatalf("migration run 2 failed: %v", err)
	}
	if tag2.RowsAffected() != 0 {
		t.Fatalf("migration run 2 should be idempotent (0 rows), got %d", tag2.RowsAffected())
	}

	// Verify all 20 rows match expected asset IDs and resolve via registry.
	rows, err := tx.Query(ctx, `SELECT k.character, m.illustration_asset_id
		FROM content.kanji_group_member m
		JOIN content.kanji k ON k.id = m.kanji_id
		WHERE m.group_id = $1::uuid`, groupID)
	if err != nil {
		t.Fatalf("query migrated members: %v", err)
	}
	defer rows.Close()

	seen := 0
	for rows.Next() {
		var ch string
		var assetID *string
		if err := rows.Scan(&ch, &assetID); err != nil {
			t.Fatalf("scan migrated member: %v", err)
		}
		wantAsset := expected[ch]
		if assetID == nil || *assetID != wantAsset {
			t.Fatalf("kanji %s assetID=%v want %q", ch, assetID, wantAsset)
		}
		if resolved := kanjiIllustrationURL(assetID); resolved == nil || *resolved == "" {
			t.Fatalf("kanji %s assetID %q did not resolve to a URL", ch, *assetID)
		}
		seen++
	}
	if err := rows.Err(); err != nil {
		t.Fatalf("iterate migrated members: %v", err)
	}
	if seen != 20 {
		t.Fatalf("verified %d migrated members, want 20", seen)
	}

	// Verify custom non-fluent-emoji artwork is NOT overwritten on re-run.
	if _, err := tx.Exec(ctx, `UPDATE content.kanji_group_member m
		SET illustration_asset_id = 'watercolor/rice-v1'
		FROM content.kanji k
		WHERE m.kanji_id = k.id AND k.character = '米'`); err != nil {
		t.Fatalf("set custom asset: %v", err)
	}
	tag3, err := tx.Exec(ctx, migrationSQL)
	if err != nil {
		t.Fatalf("migration run 3 failed: %v", err)
	}
	if tag3.RowsAffected() != 0 {
		t.Fatalf("migration run 3 must not overwrite custom art, affected=%d", tag3.RowsAffected())
	}
}
