package httpserver

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"testing"
	"time"

	"github.com/google/uuid"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/authn"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/authz"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/credential"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/exercisereview"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/flashcarddeck"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/flashcardreview"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/profile"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/session"
)

// F-2: Admin-archived custom variants must remain moderated across learner sync and PATCH,
// appear tombstoned (never live) in sync snapshots and delta changes, and advance deck watermarks.
func TestSync1FollowupAdminArchivedVariantPreservedAcrossSyncAndSnapshots(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()

	ownerID := newUUID(t)
	adminID := newUUID(t)
	seedActiveUser(t, db, ownerID, "Variant Mod Owner", fmt.Sprintf("sync5-f2-owner-%s@example.test", ownerID[:8]), "")
	seedAdminActor(t, db, adminID, fmt.Sprintf("sync5-f2-admin-%s@example.test", adminID[:8]), "Content Moderator")
	grantAdminPermission(t, db, adminID, "admin.content.write")

	sessions := session.NewStore(db)
	ownerToken := createLearnerSession(t, sessions, ownerID)
	adminToken := createAdminSession(t, sessions, adminID)

	router := NewRouter(Dependencies{
		Config:               &config.Config{Port: "4001", CORSOrigins: []string{audit159Wave7Origin}},
		Logger:               testLogger(),
		DBPool:               db,
		SessionStore:         sessions,
		ProfileStore:         profile.NewStore(db),
		RBACStore:            authz.NewStore(db),
		ExerciseReviewStore:  exercisereview.NewStore(db),
		FlashcardDeckStore:   flashcarddeck.NewStore(db),
		FlashcardReviewStore: flashcardreview.NewStore(db),
	})

	deckID := uuid.NewString()
	dc1ID := uuid.NewString()
	dc2ID := uuid.NewString()

	t.Cleanup(func() {
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_sync_mutation WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM ops.admin_audit_log WHERE actor_id=$1`, adminID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_card WHERE deck_id=$1`, deckID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id=$1`, deckID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck WHERE id=$1`, deckID)
		_, _ = db.Exec(ctx, `DELETE FROM auth.admin_session WHERE actor_id=$1`, adminID)
		_, _ = db.Exec(ctx, `DELETE FROM authz.admin_actor_role WHERE actor_id=$1`, adminID)
		_, _ = db.Exec(ctx, `DELETE FROM authz.admin_actor WHERE id=$1`, adminID)
		_, _ = db.Exec(ctx, `DELETE FROM auth.session WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM profile.user_profile WHERE id=$1`, ownerID)
	})

	t0 := time.Now().UTC().Add(-5 * time.Minute).Truncate(time.Millisecond)
	createBody := fmt.Sprintf(`{
		"clientMutationId":"f2-init-1",
		"titleVi":"Variant Moderation Deck",
		"updatedAt":%q,
		"cards":[
			{"deckCardId":%q,"frontText":"禁止語","backText":"moderated card","position":0,"updatedAt":%q},
			{"deckCardId":%q,"frontText":"普通語","backText":"normal card","position":1,"updatedAt":%q}
		]
	}`, t0.Format(time.RFC3339Nano), dc1ID, t0.Format(time.RFC3339Nano), dc2ID, t0.Format(time.RFC3339Nano))
	rrCreate := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, createBody, true)
	if rrCreate.Code != http.StatusOK {
		t.Fatalf("create deck status=%d body=%s", rrCreate.Code, rrCreate.Body.String())
	}
	var initSnap flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrCreate.Body.Bytes(), &initSnap); err != nil {
		t.Fatalf("decode init snapshot: %v", err)
	}
	var variant1ID string
	for _, c := range initSnap.Cards {
		if c.DeckCardID == dc1ID {
			variant1ID = c.CardID
		}
	}
	if variant1ID == "" {
		t.Fatalf("missing card1 in initial snapshot: %+v", initSnap.Cards)
	}

	// Capture initial sync cursor before admin archives variant1.
	rrChanges0 := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/sync/changes", "", false)
	if rrChanges0.Code != http.StatusOK {
		t.Fatalf("initial sync/changes status=%d body=%s", rrChanges0.Code, rrChanges0.Body.String())
	}
	var changes0 flashcarddeck.SyncChangesResponse
	if err := json.Unmarshal(rrChanges0.Body.Bytes(), &changes0); err != nil {
		t.Fatalf("decode initial changes: %v", err)
	}

	// Admin archives variant1 via POST /api/admin/flashcards/variants/{id}/transition.
	adminReq := httptest.NewRequest(http.MethodPost, "/api/admin/flashcards/variants/"+variant1ID+"/transition",
		strings.NewReader(`{"next":"archived","reason":"policy violation test"}`))
	adminReq.Header.Set("Content-Type", "application/json")
	adminReq.Header.Set("Origin", audit159Wave7Origin)
	adminReq.Header.Set("X-CSRF-Token", "sync5-csrf")
	adminReq.AddCookie(&http.Cookie{Name: "bjt_admin_session", Value: adminToken})
	adminRR := httptest.NewRecorder()
	router.ServeHTTP(adminRR, adminReq)
	if adminRR.Code != http.StatusOK {
		t.Fatalf("admin variant transition status=%d body=%s", adminRR.Code, adminRR.Body.String())
	}

	// 1. Delta sync cursor must advance and surface variant1 as tombstoned (DeletedAt != nil), never live.
	rrChanges1 := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/sync/changes?cursor="+changes0.NextCursor, "", false)
	if rrChanges1.Code != http.StatusOK {
		t.Fatalf("post-archive sync/changes status=%d body=%s", rrChanges1.Code, rrChanges1.Body.String())
	}
	var changes1 flashcarddeck.SyncChangesResponse
	if err := json.Unmarshal(rrChanges1.Body.Bytes(), &changes1); err != nil {
		t.Fatalf("decode post-archive changes: %v", err)
	}
	if len(changes1.Decks) != 1 || changes1.Decks[0].ID != deckID {
		t.Fatalf("admin-archived variant did not advance deck delta watermark: got %d decks (%+v)", len(changes1.Decks), changes1.Decks)
	}
	var foundCard1Tombstoned, foundCard2Live bool
	for _, c := range changes1.Decks[0].Cards {
		if c.DeckCardID == dc1ID {
			if c.DeletedAt == nil {
				t.Fatalf("admin-archived variant returned as live card in sync/changes: %+v", c)
			}
			foundCard1Tombstoned = true
		}
		if c.DeckCardID == dc2ID && c.DeletedAt == nil {
			foundCard2Live = true
		}
	}
	if !foundCard1Tombstoned || !foundCard2Live {
		t.Fatalf("expected card1 tombstoned and card2 live in sync/changes, got %+v", changes1.Decks[0].Cards)
	}

	// 2. Learner PUT /sync/decks attempting to edit/reactivate the admin-archived variant must not revive or fork it.
	tNewer := time.Now().UTC().Add(10 * time.Second).Truncate(time.Millisecond)
	reviveSyncBody := fmt.Sprintf(`{
		"clientMutationId":"f2-revive-sync",
		"titleVi":"Variant Moderation Deck",
		"updatedAt":%q,
		"cards":[
			{"deckCardId":%q,"frontText":"復活試行","backText":"attempt revive","position":0,"updatedAt":%q},
			{"deckCardId":%q,"frontText":"普通語","backText":"normal card","position":1,"updatedAt":%q}
		]
	}`, tNewer.Format(time.RFC3339Nano), dc1ID, tNewer.Format(time.RFC3339Nano), dc2ID, tNewer.Format(time.RFC3339Nano))
	rrRevive := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, reviveSyncBody, true)
	if rrRevive.Code != http.StatusOK {
		t.Fatalf("revive sync PUT status=%d body=%s", rrRevive.Code, rrRevive.Body.String())
	}
	var reviveSnap flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrRevive.Body.Bytes(), &reviveSnap); err != nil {
		t.Fatalf("decode revive snapshot: %v", err)
	}
	for _, c := range reviveSnap.Cards {
		if c.DeckCardID == dc1ID {
			if c.DeletedAt == nil {
				t.Fatalf("admin-archived variant reactivated as live in sync snapshot: %+v", c)
			}
			if c.CardID != variant1ID {
				t.Fatalf("admin-archived variant forked around moderation: cardId=%s want %s", c.CardID, variant1ID)
			}
		}
	}
	var fvStatus string
	if err := db.QueryRow(ctx, `SELECT status FROM learning.flashcard_variant WHERE id=$1`, variant1ID).Scan(&fvStatus); err != nil {
		t.Fatalf("query variant status: %v", err)
	}
	if fvStatus != "archived" {
		t.Fatalf("admin-archived variant status reactivated to %q via sync PUT", fvStatus)
	}

	// 3. Learner PATCH /api/flashcards/decks/{id} attempting to edit/reactivate the moderated variant must be denied.
	patchBody := fmt.Sprintf(`{"cards":[{"deckCardId":%q,"cardId":%q,"frontText":"PATCH復活","backText":"attempt patch revive"},{"deckCardId":%q,"frontText":"普通語","backText":"normal card"}]}`,
		dc1ID, variant1ID, dc2ID)
	rrPatch := audit159Wave7Request(t, router, ownerToken, http.MethodPatch, "/api/flashcards/decks/"+deckID, patchBody, true)
	if rrPatch.Code != http.StatusForbidden {
		t.Fatalf("admin-archived variant allowed in PATCH /decks: status=%d body=%s; want 403", rrPatch.Code, rrPatch.Body.String())
	}
	if err := db.QueryRow(ctx, `SELECT status FROM learning.flashcard_variant WHERE id=$1`, variant1ID).Scan(&fvStatus); err != nil {
		t.Fatalf("query variant status after PATCH: %v", err)
	}
	if fvStatus != "archived" {
		t.Fatalf("admin-archived variant status changed to %q after PATCH", fvStatus)
	}

	// 4. Deck detail cardCount must exclude the admin-archived variant.
	rrDetail := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/decks/"+deckID, "", false)
	if rrDetail.Code != http.StatusOK {
		t.Fatalf("get deck detail status=%d body=%s", rrDetail.Code, rrDetail.Body.String())
	}
	var detail flashcarddeck.DeckDetail
	if err := json.Unmarshal(rrDetail.Body.Bytes(), &detail); err != nil {
		t.Fatalf("decode deck detail: %v", err)
	}
	if detail.CardCount != 1 || len(detail.Cards) != 1 || detail.Cards[0].ID != dc2ID {
		t.Fatalf("admin-archived variant counted in GetDeck: cardCount=%d cards=%+v; want 1 (%s)", detail.CardCount, detail.Cards, dc2ID)
	}
}

// F-5: Keyless PUT /api/flashcards/sync/decks/{id} with sparse card positions must be idempotent
// on exact retry without rewriting cards or advancing the deck watermark/cursor.
func TestSync1FollowupKeylessSyncPutSparsePositionRetryIdempotent(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	router, ownerID, ownerToken := audit159Wave7Router(t, db)

	deckID := uuid.NewString()
	dcA := uuid.NewString()
	dcB := uuid.NewString()
	t.Cleanup(func() {
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_sync_mutation WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_card WHERE deck_id=$1`, deckID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id=$1`, deckID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck WHERE id=$1`, deckID)
	})

	t0 := time.Now().UTC().Add(-2 * time.Minute).Truncate(time.Millisecond)
	sparsePayload := fmt.Sprintf(`{
		"titleVi":"Sparse Position Retry Deck",
		"updatedAt":%q,
		"cards":[
			{"deckCardId":%q,"frontText":"甲","backText":"alpha","position":10,"updatedAt":%q},
			{"deckCardId":%q,"frontText":"乙","backText":"beta","position":25,"updatedAt":%q}
		]
	}`, t0.Format(time.RFC3339Nano), dcA, t0.Format(time.RFC3339Nano), dcB, t0.Format(time.RFC3339Nano))

	rr1 := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, sparsePayload, true)
	if rr1.Code != http.StatusOK {
		t.Fatalf("first keyless sparse PUT status=%d body=%s", rr1.Code, rr1.Body.String())
	}
	var snap1 flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rr1.Body.Bytes(), &snap1); err != nil {
		t.Fatalf("decode snap1: %v", err)
	}

	rrChanges1 := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/sync/changes", "", false)
	if rrChanges1.Code != http.StatusOK {
		t.Fatalf("sync/changes #1 status=%d body=%s", rrChanges1.Code, rrChanges1.Body.String())
	}
	var changes1 flashcarddeck.SyncChangesResponse
	if err := json.Unmarshal(rrChanges1.Body.Bytes(), &changes1); err != nil {
		t.Fatalf("decode changes1: %v", err)
	}

	// Exact retry with the same fixed timestamp and sparse positions 10, 25 (no clientMutationId).
	rr2 := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, sparsePayload, true)
	if rr2.Code != http.StatusOK {
		t.Fatalf("retry keyless sparse PUT status=%d body=%s", rr2.Code, rr2.Body.String())
	}
	var snap2 flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rr2.Body.Bytes(), &snap2); err != nil {
		t.Fatalf("decode snap2: %v", err)
	}
	if !snap2.UpdatedAt.Equal(snap1.UpdatedAt) {
		t.Fatalf("keyless sparse-position retry advanced deck watermark: before=%s after=%s", snap1.UpdatedAt.Format(time.RFC3339Nano), snap2.UpdatedAt.Format(time.RFC3339Nano))
	}

	rrChanges2 := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/sync/changes?cursor="+changes1.NextCursor, "", false)
	if rrChanges2.Code != http.StatusOK {
		t.Fatalf("sync/changes #2 status=%d body=%s", rrChanges2.Code, rrChanges2.Body.String())
	}
	var changes2 flashcarddeck.SyncChangesResponse
	if err := json.Unmarshal(rrChanges2.Body.Bytes(), &changes2); err != nil {
		t.Fatalf("decode changes2: %v", err)
	}
	if len(changes2.Decks) != 0 {
		t.Fatalf("keyless sparse-position retry advanced deck watermark: sync/changes returned %d decks", len(changes2.Decks))
	}

	// Genuine reorder with newer timestamp and sparse positions must still apply.
	t1 := t0.Add(30 * time.Second)
	reorderPayload := fmt.Sprintf(`{
		"titleVi":"Sparse Position Retry Deck",
		"updatedAt":%q,
		"cards":[
			{"deckCardId":%q,"frontText":"甲","backText":"alpha","position":25,"updatedAt":%q},
			{"deckCardId":%q,"frontText":"乙","backText":"beta","position":10,"updatedAt":%q}
		]
	}`, t1.Format(time.RFC3339Nano), dcA, t1.Format(time.RFC3339Nano), dcB, t1.Format(time.RFC3339Nano))
	rrReorder := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, reorderPayload, true)
	if rrReorder.Code != http.StatusOK {
		t.Fatalf("reorder sparse PUT status=%d body=%s", rrReorder.Code, rrReorder.Body.String())
	}
	var snapReorder flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrReorder.Body.Bytes(), &snapReorder); err != nil {
		t.Fatalf("decode snapReorder: %v", err)
	}
	if len(snapReorder.Cards) != 2 || snapReorder.Cards[0].DeckCardID != dcB || snapReorder.Cards[1].DeckCardID != dcA {
		t.Fatalf("sparse reorder failed to swap cards: got %+v", snapReorder.Cards)
	}
}

// F-7: Soft-deleting an image-bearing custom card must preserve its primary image link so
// resurrecting the card via either PATCH /decks or PUT /sync/decks without image fields retains it.
func TestSync1FollowupTombstonedCardResurrectionPreservesPrimaryImage(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	router, ownerID, ownerToken := audit159Wave7Router(t, db)

	var assetID string
	if err := db.QueryRow(ctx, `INSERT INTO media.asset (owner_user_id, object_key, mime_type, status, rights_status, updated_at)
		VALUES ($1, gen_random_uuid()::text, 'image/png', 'active', 'cleared', NOW()) RETURNING id::text`, ownerID).Scan(&assetID); err != nil {
		t.Fatalf("seed media asset: %v", err)
	}

	var patchDeckID string
	syncDeckID := uuid.NewString()
	syncDCID := uuid.NewString()

	t.Cleanup(func() {
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_sync_mutation WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.card_media_link WHERE asset_id=$1`, assetID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_card WHERE deck_id IN (SELECT id FROM learning.deck WHERE owner_user_id=$1)`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id IN (SELECT id FROM learning.deck WHERE owner_user_id=$1)`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck WHERE owner_user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM media.asset WHERE id=$1`, assetID)
	})

	// Subcase A: PATCH soft-delete followed by PATCH resurrection omitting primaryImageAssetId.
	createPatchBody := fmt.Sprintf(`{"name":"Patch Image Deck","cards":[{"frontText":"写真","backText":"photo","primaryImageAssetId":%q}]}`, assetID)
	rrCreate := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/decks", createPatchBody, true)
	if rrCreate.Code != http.StatusCreated {
		t.Fatalf("create patch deck status=%d body=%s", rrCreate.Code, rrCreate.Body.String())
	}
	var createdDeck flashcarddeck.Deck
	if err := json.Unmarshal(rrCreate.Body.Bytes(), &createdDeck); err != nil {
		t.Fatalf("decode created deck: %v", err)
	}
	patchDeckID = createdDeck.ID

	rrDetail0 := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/decks/"+patchDeckID, "", false)
	var detail0 flashcarddeck.DeckDetail
	if err := json.Unmarshal(rrDetail0.Body.Bytes(), &detail0); err != nil || len(detail0.Cards) != 1 || detail0.Cards[0].Card.PrimaryImage == nil {
		t.Fatalf("initial patch deck detail missing image: %+v err=%v", detail0, err)
	}
	patchDCID := detail0.Cards[0].ID

	// Soft-delete card via PATCH.
	rrDelPatch := audit159Wave7Request(t, router, ownerToken, http.MethodPatch, "/api/flashcards/decks/"+patchDeckID, `{"cards":[]}`, true)
	if rrDelPatch.Code != http.StatusOK {
		t.Fatalf("soft-delete PATCH status=%d body=%s", rrDelPatch.Code, rrDelPatch.Body.String())
	}

	// Revive the tombstoned card via PATCH while omitting primaryImageAssetId.
	revivePatchBody := fmt.Sprintf(`{"cards":[{"deckCardId":%q,"frontText":"写真","backText":"photo revived"}]}`, patchDCID)
	rrRevivePatch := audit159Wave7Request(t, router, ownerToken, http.MethodPatch, "/api/flashcards/decks/"+patchDeckID, revivePatchBody, true)
	if rrRevivePatch.Code != http.StatusOK {
		t.Fatalf("revive PATCH status=%d body=%s", rrRevivePatch.Code, rrRevivePatch.Body.String())
	}
	rrDetail1 := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/decks/"+patchDeckID, "", false)
	var detail1 flashcarddeck.DeckDetail
	if err := json.Unmarshal(rrDetail1.Body.Bytes(), &detail1); err != nil {
		t.Fatalf("decode revived patch detail: %v", err)
	}
	if len(detail1.Cards) != 1 || detail1.Cards[0].Card.PrimaryImage == nil || detail1.Cards[0].Card.PrimaryImage.AssetID != assetID {
		t.Fatalf("tombstoned card resurrection lost primary image on PATCH: %+v", detail1.Cards)
	}

	// Explicit removePrimaryImage must still clear it.
	clearPatchBody := fmt.Sprintf(`{"cards":[{"deckCardId":%q,"frontText":"写真","backText":"photo cleared","removePrimaryImage":true}]}`, patchDCID)
	if rr := audit159Wave7Request(t, router, ownerToken, http.MethodPatch, "/api/flashcards/decks/"+patchDeckID, clearPatchBody, true); rr.Code != http.StatusOK {
		t.Fatalf("clear image PATCH status=%d body=%s", rr.Code, rr.Body.String())
	}
	rrDetail2 := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/decks/"+patchDeckID, "", false)
	var detail2 flashcarddeck.DeckDetail
	if err := json.Unmarshal(rrDetail2.Body.Bytes(), &detail2); err != nil {
		t.Fatalf("decode cleared patch detail: %v", err)
	}
	if len(detail2.Cards) != 1 || detail2.Cards[0].Card.PrimaryImage != nil {
		t.Fatalf("removePrimaryImage did not clear image on PATCH: %+v", detail2.Cards)
	}

	// Subcase B: Sync PUT delete followed by Sync PUT resurrection omitting primaryImageAssetId.
	t0 := time.Now().UTC().Add(-4 * time.Minute).Truncate(time.Millisecond)
	t1 := t0.Add(1 * time.Minute)
	t2 := t0.Add(2 * time.Minute)
	t3 := t0.Add(3 * time.Minute)

	syncCreate := fmt.Sprintf(`{
		"clientMutationId":"f7-sync-create",
		"titleVi":"Sync Image Deck",
		"updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"画像","backText":"image","position":0,"primaryImageAssetId":%q,"updatedAt":%q}]
	}`, t0.Format(time.RFC3339Nano), syncDCID, assetID, t0.Format(time.RFC3339Nano))
	if rr := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+syncDeckID, syncCreate, true); rr.Code != http.StatusOK {
		t.Fatalf("sync create status=%d body=%s", rr.Code, rr.Body.String())
	}

	syncDelete := fmt.Sprintf(`{
		"clientMutationId":"f7-sync-delete",
		"titleVi":"Sync Image Deck",
		"updatedAt":%q,
		"cards":[{"deckCardId":%q,"updatedAt":%q,"deletedAt":%q}]
	}`, t1.Format(time.RFC3339Nano), syncDCID, t1.Format(time.RFC3339Nano), t1.Format(time.RFC3339Nano))
	if rr := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+syncDeckID, syncDelete, true); rr.Code != http.StatusOK {
		t.Fatalf("sync delete status=%d body=%s", rr.Code, rr.Body.String())
	}

	syncRevive := fmt.Sprintf(`{
		"clientMutationId":"f7-sync-revive",
		"titleVi":"Sync Image Deck",
		"updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"画像","backText":"image revived","position":0,"updatedAt":%q}]
	}`, t2.Format(time.RFC3339Nano), syncDCID, t2.Format(time.RFC3339Nano))
	rrSyncRevive := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+syncDeckID, syncRevive, true)
	if rrSyncRevive.Code != http.StatusOK {
		t.Fatalf("sync revive status=%d body=%s", rrSyncRevive.Code, rrSyncRevive.Body.String())
	}
	var revivedSnap flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrSyncRevive.Body.Bytes(), &revivedSnap); err != nil {
		t.Fatalf("decode revived sync snapshot: %v", err)
	}
	if len(revivedSnap.Cards) != 1 || revivedSnap.Cards[0].DeletedAt != nil || revivedSnap.Cards[0].PrimaryImage == nil || revivedSnap.Cards[0].PrimaryImage.AssetID != assetID {
		t.Fatalf("tombstoned card resurrection lost primary image on sync PUT: %+v", revivedSnap.Cards)
	}

	// Explicit removePrimaryImage via sync PUT still clears it.
	syncClear := fmt.Sprintf(`{
		"clientMutationId":"f7-sync-clear",
		"titleVi":"Sync Image Deck",
		"updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"画像","backText":"image cleared","position":0,"removePrimaryImage":true,"updatedAt":%q}]
	}`, t3.Format(time.RFC3339Nano), syncDCID, t3.Format(time.RFC3339Nano))
	rrSyncClear := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+syncDeckID, syncClear, true)
	if rrSyncClear.Code != http.StatusOK {
		t.Fatalf("sync clear status=%d body=%s", rrSyncClear.Code, rrSyncClear.Body.String())
	}
	var clearedSnap flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrSyncClear.Body.Bytes(), &clearedSnap); err != nil {
		t.Fatalf("decode cleared sync snapshot: %v", err)
	}
	if len(clearedSnap.Cards) != 1 || clearedSnap.Cards[0].PrimaryImage != nil {
		t.Fatalf("removePrimaryImage did not clear image on sync PUT: %+v", clearedSnap.Cards)
	}
}

// F-8: Both learner self-service account deletion (POST /api/auth/delete) and admin-confirmed
// privacy erasure (POST /api/admin/privacy/requests/{id}/erasure-confirm) must purge both
// learning.client_review_attempt and learning.deck_sync_mutation transactionally.
func TestSync1FollowupAccountDeletionAndPrivacyErasurePurgeSyncTables(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()

	userA := newUUID(t)
	userB := newUUID(t)
	adminID := newUUID(t)
	reqB := newUUID(t)
	seedActiveUser(t, db, userA, "Delete Self User", fmt.Sprintf("sync5-f8-a-%s@example.test", userA[:8]), "")
	seedActiveUser(t, db, userB, "Privacy Erase User", fmt.Sprintf("sync5-f8-b-%s@example.test", userB[:8]), "")
	seedAdminActor(t, db, adminID, fmt.Sprintf("sync5-f8-admin-%s@example.test", adminID[:8]), "Privacy Admin")
	grantAdminPermission(t, db, adminID, "privacy.manage")

	sessions := session.NewStore(db)
	tokenA := createLearnerSession(t, sessions, userA)
	tokenB := createLearnerSession(t, sessions, userB)
	adminToken := createAdminSession(t, sessions, adminID)

	limiter, err := authn.NewRateLimiter(authn.RateLimiterConfig{
		Limit: 100, Window: time.Minute, TTL: time.Minute, EvictEvery: time.Minute, MaxKeys: 1000,
	})
	if err != nil {
		t.Fatalf("rate limiter: %v", err)
	}

	router := NewRouter(Dependencies{
		Config:               &config.Config{Port: "4001", CORSOrigins: []string{audit159Wave7Origin}},
		Logger:               testLogger(),
		DBPool:               db,
		CredentialStore:      credential.NewStore(db),
		SessionStore:         sessions,
		RateLimiter:          limiter,
		ProfileStore:         profile.NewStore(db),
		RBACStore:            authz.NewStore(db),
		ExerciseReviewStore:  exercisereview.NewStore(db),
		FlashcardDeckStore:   flashcarddeck.NewStore(db),
		FlashcardReviewStore: flashcardreview.NewStore(db),
	})

	deckA, dcA := uuid.NewString(), uuid.NewString()
	deckB, dcB := uuid.NewString(), uuid.NewString()

	t.Cleanup(func() {
		_, _ = db.Exec(ctx, `DELETE FROM learning.client_review_attempt WHERE user_id IN ($1,$2)`, userA, userB)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_sync_mutation WHERE user_id IN ($1,$2)`, userA, userB)
		_, _ = db.Exec(ctx, `DELETE FROM learning.review_event WHERE user_id IN ($1,$2)`, userA, userB)
		_, _ = db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE user_id IN ($1,$2)`, userA, userB)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_card WHERE deck_id IN ($1,$2)`, deckA, deckB)
		_, _ = db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id IN ($1,$2)`, deckA, deckB)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck WHERE id IN ($1,$2)`, deckA, deckB)
		_, _ = db.Exec(ctx, `DELETE FROM profile.privacy_request WHERE id=$1`, reqB)
		_, _ = db.Exec(ctx, `DELETE FROM ops.admin_audit_log WHERE actor_id=$1`, adminID)
		_, _ = db.Exec(ctx, `DELETE FROM auth.admin_session WHERE actor_id=$1`, adminID)
		_, _ = db.Exec(ctx, `DELETE FROM authz.admin_actor_role WHERE actor_id=$1`, adminID)
		_, _ = db.Exec(ctx, `DELETE FROM authz.admin_actor WHERE id=$1`, adminID)
		_, _ = db.Exec(ctx, `DELETE FROM auth.session WHERE user_id IN ($1,$2)`, userA, userB)
		_, _ = db.Exec(ctx, `DELETE FROM profile.user_profile WHERE id IN ($1,$2)`, userA, userB)
	})

	seedSyncRows := func(label, tok, dID, cardLinkID string) {
		t.Helper()
		t0 := time.Now().UTC().Add(-time.Minute).Truncate(time.Millisecond)
		deckBody := fmt.Sprintf(`{
			"clientMutationId":"f8-deck-%s",
			"titleVi":"Erasure Deck %s",
			"updatedAt":%q,
			"cards":[{"deckCardId":%q,"frontText":"消去","backText":"erase","position":0,"updatedAt":%q}]
		}`, label, label, t0.Format(time.RFC3339Nano), cardLinkID, t0.Format(time.RFC3339Nano))
		if rr := audit159Wave7Request(t, router, tok, http.MethodPut, "/api/flashcards/sync/decks/"+dID, deckBody, true); rr.Code != http.StatusOK {
			t.Fatalf("seed deck %s status=%d body=%s", label, rr.Code, rr.Body.String())
		}
		attemptBody := fmt.Sprintf(`{"items":[{"clientMutationId":"f8-att-%s","deckCardId":%q,"skill":"selfRecall","result":"remembered","hints":[],"answeredAt":%q}]}`,
			label, cardLinkID, t0.Format(time.RFC3339Nano))
		if rr := audit159Wave7Request(t, router, tok, http.MethodPost, "/api/flashcards/reviews/attempts:batch", attemptBody, true); rr.Code != http.StatusOK {
			t.Fatalf("seed attempt %s status=%d body=%s", label, rr.Code, rr.Body.String())
		}
	}

	seedSyncRows("A", tokenA, deckA, dcA)
	seedSyncRows("B", tokenB, deckB, dcB)

	// Confirm both tables are populated before erasure.
	for _, u := range []struct{ name, id string }{{"A", userA}, {"B", userB}} {
		var attempts, muts int
		if err := db.QueryRow(ctx, `SELECT COUNT(*) FROM learning.client_review_attempt WHERE user_id=$1`, u.id).Scan(&attempts); err != nil || attempts < 1 {
			t.Fatalf("user %s missing pre-erasure client_review_attempt: count=%d err=%v", u.name, attempts, err)
		}
		if err := db.QueryRow(ctx, `SELECT COUNT(*) FROM learning.deck_sync_mutation WHERE user_id=$1`, u.id).Scan(&muts); err != nil || muts < 1 {
			t.Fatalf("user %s missing pre-erasure deck_sync_mutation: count=%d err=%v", u.name, muts, err)
		}
	}

	// Path 1: Learner A self-service account deletion via POST /api/auth/delete.
	rrDelA := audit159Wave7Request(t, router, tokenA, http.MethodPost, "/api/auth/delete", "", true)
	if rrDelA.Code != http.StatusOK {
		t.Fatalf("POST /api/auth/delete status=%d body=%s", rrDelA.Code, rrDelA.Body.String())
	}

	// Path 2: Learner B admin-confirmed privacy erasure.
	if _, err := db.Exec(ctx, `INSERT INTO profile.privacy_request (id, user_id, kind, status) VALUES ($1, $2, 'delete', 'pending')`, reqB, userB); err != nil {
		t.Fatalf("seed privacy request: %v", err)
	}
	eraseReq := httptest.NewRequest(http.MethodPost, "/api/admin/privacy/requests/"+reqB+"/erasure-confirm",
		strings.NewReader(`{"reason":"sync5 erasure verification","confirmationToken":"`+reqB+`"}`))
	eraseReq.Header.Set("Content-Type", "application/json")
	eraseReq.Header.Set("Origin", audit159Wave7Origin)
	eraseReq.Header.Set("X-CSRF-Token", "sync5-csrf")
	eraseReq.AddCookie(&http.Cookie{Name: "bjt_admin_session", Value: adminToken})
	eraseRR := httptest.NewRecorder()
	router.ServeHTTP(eraseRR, eraseReq)
	if eraseRR.Code != http.StatusOK {
		t.Fatalf("erasure-confirm status=%d body=%s", eraseRR.Code, eraseRR.Body.String())
	}

	for _, u := range []struct{ name, id string }{{"account-delete", userA}, {"erasure-confirm", userB}} {
		var attempts, muts int
		if err := db.QueryRow(ctx, `SELECT COUNT(*) FROM learning.client_review_attempt WHERE user_id=$1`, u.id).Scan(&attempts); err != nil {
			t.Fatalf("query client_review_attempt (%s): %v", u.name, err)
		}
		if attempts != 0 {
			t.Fatalf("client_review_attempt retained after erasure (%s): count=%d; want 0", u.name, attempts)
		}
		if err := db.QueryRow(ctx, `SELECT COUNT(*) FROM learning.deck_sync_mutation WHERE user_id=$1`, u.id).Scan(&muts); err != nil {
			t.Fatalf("query deck_sync_mutation (%s): %v", u.name, err)
		}
		if muts != 0 {
			t.Fatalf("deck_sync_mutation retained after erasure (%s): count=%d; want 0", u.name, muts)
		}
	}
}

// F-4: Parse both Phase 1 and Phase 2 rollback SQL directly from docs/FLASHCARD_SYNC_P1_CONTRACT.md,
// run an actual pre-SYNC-1 legacy UpdateDeck delete-and-recreate edit between them, and verify:
// (1) retained cards recover original deck_card.id + client_card_key and repoint rollback attempts,
// (2) omitted cards become tombstones preserving attempt clientCardKey joins and delta sync,
// (3) newly added cards remain live, and (4) both ops.rollback_* tables are completely drained.
func TestSync1FollowupRollbackRunbookReconcilesLegacyUpdateDeck(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	router, ownerID, ownerToken := audit159Wave7Router(t, db)

	deckID := uuid.NewString()
	retainedDCID := uuid.NewString()
	omittedDCID := uuid.NewString()
	priorTombDCID := uuid.NewString()
	tombTable := "ops.test_f4_tomb_" + strings.ReplaceAll(deckID, "-", "_")
	liveTable := "ops.test_f4_live_" + strings.ReplaceAll(deckID, "-", "_")

	t.Cleanup(func() {
		_, _ = db.Exec(ctx, "DROP TABLE IF EXISTS "+tombTable+", "+liveTable)
		_, _ = db.Exec(ctx, `DELETE FROM learning.client_review_attempt WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_sync_mutation WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.review_event WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_card WHERE deck_id=$1`, deckID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id=$1`, deckID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck WHERE id=$1`, deckID)
	})

	t0 := time.Now().UTC().Add(-10 * time.Minute).Truncate(time.Millisecond)
	seedBody := fmt.Sprintf(`{
		"clientMutationId":"f4-seed-1",
		"clientDeckKey":"f4:legacy-rb-deck",
		"titleVi":"Legacy Rollback Deck",
		"updatedAt":%q,
		"cards":[
			{"deckCardId":%q,"clientCardKey":"f4:retained","frontText":"残存","backText":"retained","position":0,"updatedAt":%q},
			{"deckCardId":%q,"clientCardKey":"f4:omitted","frontText":"削除","backText":"omitted","position":1,"updatedAt":%q},
			{"deckCardId":%q,"clientCardKey":"f4:prior-tomb","updatedAt":%q,"deletedAt":%q}
		]
	}`, t0.Format(time.RFC3339Nano),
		retainedDCID, t0.Format(time.RFC3339Nano),
		omittedDCID, t0.Format(time.RFC3339Nano),
		priorTombDCID, t0.Format(time.RFC3339Nano), t0.Format(time.RFC3339Nano))
	rrSeed := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, seedBody, true)
	if rrSeed.Code != http.StatusOK {
		t.Fatalf("seed deck status=%d body=%s", rrSeed.Code, rrSeed.Body.String())
	}
	var seedSnap flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrSeed.Body.Bytes(), &seedSnap); err != nil {
		t.Fatalf("decode seed snapshot: %v", err)
	}
	var retainedVariantID string
	for _, c := range seedSnap.Cards {
		if c.DeckCardID == retainedDCID {
			retainedVariantID = c.CardID
		}
	}
	if retainedVariantID == "" {
		t.Fatalf("missing retained variant in seed snapshot: %+v", seedSnap.Cards)
	}

	// Record review attempts on both live cards before rollback.
	attBody := fmt.Sprintf(`{"items":[
		{"clientMutationId":"f4-att-retained-pre","deckCardId":%q,"skill":"selfRecall","result":"remembered","hints":[],"answeredAt":%q},
		{"clientMutationId":"f4-att-omitted-pre","deckCardId":%q,"skill":"selfRecall","result":"remembered","hints":[],"answeredAt":%q}
	]}`, retainedDCID, t0.Add(time.Minute).Format(time.RFC3339Nano), omittedDCID, t0.Add(2*time.Minute).Format(time.RFC3339Nano))
	if rr := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/attempts:batch", attBody, true); rr.Code != http.StatusOK {
		t.Fatalf("seed attempts status=%d body=%s", rr.Code, rr.Body.String())
	}

	// Capture cursor before rollback so we verify Phase 2 surfaces the omitted tombstone in delta sync.
	rrCursor := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/sync/changes", "", false)
	var changesBefore flashcarddeck.SyncChangesResponse
	if err := json.Unmarshal(rrCursor.Body.Bytes(), &changesBefore); err != nil {
		t.Fatalf("decode changes before rollback: %v", err)
	}

	// Parse both Phase 1 and Phase 2 SQL directly from docs/FLASHCARD_SYNC_P1_CONTRACT.md.
	contractBytes, err := os.ReadFile("../../../../docs/FLASHCARD_SYNC_P1_CONTRACT.md")
	if err != nil {
		t.Fatalf("read contract doc: %v", err)
	}
	extractSQL := func(marker string) string {
		t.Helper()
		_, section, ok := strings.Cut(string(contractBytes), marker)
		if !ok {
			t.Fatalf("missing section %q in contract", marker)
		}
		_, section, ok = strings.Cut(section, "  BEGIN;")
		body, _, closed := strings.Cut(section, "  COMMIT;")
		if !ok || !closed {
			t.Fatalf("missing SQL block for %q in contract", marker)
		}
		return body
	}
	phase1SQL := extractSQL("**Before starting the pre-")
	phase2SQL := extractSQL("**Before re-deploying")

	// Phase 1: Archive tombstones AND snapshot live deck_card links.
	// Guard every literal replacement so doc wording drift fails immediately rather than running unscoped.
	const (
		p1TombClause = "WHERE deleted_at IS NOT NULL RETURNING *"
		p1LiveClause = "WHERE deleted_at IS NULL"
	)
	if !strings.Contains(phase1SQL, p1TombClause) || !strings.Contains(phase1SQL, p1LiveClause) {
		t.Fatalf("contract Phase 1 SQL missing expected scoping predicates")
	}
	p1 := strings.ReplaceAll(phase1SQL, "ops.rollback_deck_card_tombstones", tombTable)
	p1 = strings.ReplaceAll(p1, "ops.rollback_deck_card_live_snapshot", liveTable)
	p1 = strings.ReplaceAll(p1, "rollback_deck_card_tombstones_pkey", "pk_f4_tomb_"+strings.ReplaceAll(deckID, "-", "_"))
	p1 = strings.ReplaceAll(p1, "rollback_deck_card_live_snapshot_pkey", "pk_f4_live_"+strings.ReplaceAll(deckID, "-", "_"))
	p1 = strings.ReplaceAll(p1, p1TombClause, fmt.Sprintf("WHERE deck_id = '%s' AND deleted_at IS NOT NULL RETURNING *", deckID))
	p1 = strings.ReplaceAll(p1, p1LiveClause, fmt.Sprintf("WHERE deck_id = '%s' AND deleted_at IS NULL", deckID))
	if strings.Contains(p1, "ops.rollback_deck_card_") {
		t.Fatalf("contract Phase 1 SQL still references production rollback tables after scoping")
	}
	if _, err := db.Exec(ctx, p1); err != nil {
		t.Fatalf("execute contract Phase 1 SQL: %v", err)
	}

	// Simulate an actual legacy pre-SYNC-1 UpdateDeck edit during the rollback window:
	// DELETE all deck_card links for the deck, re-INSERT retained variant with a fresh UUID and
	// NULL client_card_key, omit omittedDCID, and add one brand-new card.
	legacyRetainedNewID := uuid.NewString()
	legacyAddedNewID := uuid.NewString()
	var addedVariantID string
	if err := db.QueryRow(ctx, `INSERT INTO learning.flashcard_variant (source_type, source_id, front_text, back_text, status, updated_at)
		VALUES ('custom', $1, '新規', 'added during rollback', 'active', NOW()) RETURNING id::text`, deckID).Scan(&addedVariantID); err != nil {
		t.Fatalf("insert rollback added variant: %v", err)
	}
	if _, err := db.Exec(ctx, `DELETE FROM learning.deck_card WHERE deck_id=$1`, deckID); err != nil {
		t.Fatalf("legacy UpdateDeck DELETE: %v", err)
	}
	if _, err := db.Exec(ctx, `INSERT INTO learning.deck_card (id, deck_id, card_id, position, updated_at)
		VALUES ($1, $2, $3, 0, NOW()), ($4, $2, $5, 1, NOW())`,
		legacyRetainedNewID, deckID, retainedVariantID,
		legacyAddedNewID, addedVariantID); err != nil {
		t.Fatalf("legacy UpdateDeck re-INSERT: %v", err)
	}
	// Also record an attempt referencing the temporary legacy UUID during rollback.
	if _, err := db.Exec(ctx, `INSERT INTO learning.client_review_attempt
		(user_id, client_mutation_id, deck_id, deck_card_id, skill, result, hints, rating, content_version, answered_at)
		VALUES ($1, 'f4-att-retained-during-rb', $2, $3, 'selfRecall', 'remembered', '{}', 'good', '', NOW())`,
		ownerID, deckID, legacyRetainedNewID); err != nil {
		t.Fatalf("insert rollback-window attempt: %v", err)
	}

	// Phase 2: Execute contract Phase 2 SQL in one transaction.
	rbTx, err := db.Begin(ctx)
	if err != nil {
		t.Fatal(err)
	}
	defer rbTx.Rollback(ctx)
	p2 := strings.ReplaceAll(phase2SQL, "ops.rollback_deck_card_tombstones", tombTable)
	p2 = strings.ReplaceAll(p2, "ops.rollback_deck_card_live_snapshot", liveTable)
	p2 = strings.ReplaceAll(p2, ":T_rollback", "'infinity'")
	if _, err := rbTx.Exec(ctx, p2); err != nil {
		t.Fatalf("execute contract Phase 2 SQL: %v", err)
	}
	var remTomb, remLive int
	if err := rbTx.QueryRow(ctx, "SELECT count(*) FROM "+tombTable).Scan(&remTomb); err != nil || remTomb != 0 {
		t.Fatalf("Phase 2 left %d rows in rollback tombstones (err=%v)", remTomb, err)
	}
	if err := rbTx.QueryRow(ctx, "SELECT count(*) FROM "+liveTable).Scan(&remLive); err != nil || remLive != 0 {
		t.Fatalf("Phase 2 left %d rows in rollback live snapshot (err=%v)", remLive, err)
	}
	if err := rbTx.Commit(ctx); err != nil {
		t.Fatalf("commit Phase 2: %v", err)
	}

	// Verify GET /api/flashcards/sync/changes reflects reconciled retained ID, omitted tombstone,
	// prior tombstone, and newly added live card.
	rrChangesAfter := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/sync/changes?cursor="+changesBefore.NextCursor, "", false)
	if rrChangesAfter.Code != http.StatusOK {
		t.Fatalf("sync/changes after Phase 2 status=%d body=%s", rrChangesAfter.Code, rrChangesAfter.Body.String())
	}
	var changesAfter flashcarddeck.SyncChangesResponse
	if err := json.Unmarshal(rrChangesAfter.Body.Bytes(), &changesAfter); err != nil {
		t.Fatalf("decode changes after Phase 2: %v", err)
	}
	if len(changesAfter.Decks) != 1 || changesAfter.Decks[0].ID != deckID {
		t.Fatalf("expected deck %s in post-Phase2 delta changes, got %+v", deckID, changesAfter.Decks)
	}
	byID := make(map[string]flashcarddeck.SyncCardSnapshot)
	for _, c := range changesAfter.Decks[0].Cards {
		byID[c.DeckCardID] = c
	}
	if retCard, ok := byID[retainedDCID]; !ok || retCard.DeletedAt != nil || retCard.ClientCardKey == nil || *retCard.ClientCardKey != "f4:retained" {
		t.Fatalf("retained card failed to recover original deckCardId + clientCardKey: %+v", byID)
	}
	if _, leaked := byID[legacyRetainedNewID]; leaked {
		t.Fatalf("temporary legacy UUID %s still present after Phase 2 reconciliation: %+v", legacyRetainedNewID, byID)
	}
	if omitCard, ok := byID[omittedDCID]; !ok || omitCard.DeletedAt == nil || omitCard.ClientCardKey == nil || *omitCard.ClientCardKey != "f4:omitted" {
		t.Fatalf("omitted card missing tombstone or clientCardKey after Phase 2: %+v", byID)
	}
	if priorCard, ok := byID[priorTombDCID]; !ok || priorCard.DeletedAt == nil {
		t.Fatalf("prior tombstone missing after Phase 2: %+v", byID)
	}
	if addCard, ok := byID[legacyAddedNewID]; !ok || addCard.DeletedAt != nil || addCard.FrontText != "新規" {
		t.Fatalf("newly added card missing or tombstoned after Phase 2: %+v", byID)
	}

	// Verify GET /api/flashcards/reviews/attempts resolves clientCardKey for ALL 3 attempts
	// (including the rollback-window attempt repointed to retainedDCID and the omitted card attempt).
	rrAtts := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/reviews/attempts", "", false)
	if rrAtts.Code != http.StatusOK {
		t.Fatalf("pull attempts after Phase 2 status=%d body=%s", rrAtts.Code, rrAtts.Body.String())
	}
	var attResp struct {
		Items []flashcardreview.ReviewAttemptRecord `json:"items"`
	}
	if err := json.Unmarshal(rrAtts.Body.Bytes(), &attResp); err != nil {
		t.Fatalf("decode attempts: %v", err)
	}
	attByMut := make(map[string]flashcardreview.ReviewAttemptRecord)
	for _, a := range attResp.Items {
		attByMut[a.ClientMutationID] = a
	}
	for mut, want := range map[string]struct{ dcID, key string }{
		"f4-att-retained-pre":       {retainedDCID, "f4:retained"},
		"f4-att-retained-during-rb": {retainedDCID, "f4:retained"},
		"f4-att-omitted-pre":        {omittedDCID, "f4:omitted"},
	} {
		rec, ok := attByMut[mut]
		if !ok || rec.DeckCardID != want.dcID || rec.ClientCardKey == nil || *rec.ClientCardKey != want.key {
			t.Fatalf("attempt %s mismatch after Phase 2: got %+v, want dcID=%s key=%s", mut, rec, want.dcID, want.key)
		}
	}
}

// F-6: Deterministically exercise the post-lock deduplication branch in ApplyBatchReviewItem
// (after acquiring FOR UPDATE on learning.user_flashcard) when a concurrent review commits
// against the pre-fork variant while the deck_card link has forked to a new variant.
// The retry for the same deckCardId must return "duplicate" (not "invalid"), while a
// concurrent collision on a different deckCardId must still return "invalid".
func TestSync1FollowupReviewBatchPostLockDedupeSurvivesVariantFork(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	router, userID, token := audit159Wave7Router(t, db)
	deckStore := flashcarddeck.NewStore(db)
	reviewStore := flashcardreview.NewStore(db)

	deck1, err := deckStore.CreateDeck(ctx, flashcarddeck.CreateDeckInput{
		UserID: userID,
		Name:   "Post-lock fork dedupe deck",
		Cards:  []flashcarddeck.DeckCardInput{{FrontText: "元", BackText: "original"}},
	})
	if err != nil {
		t.Fatal(err)
	}
	detail1, err := deckStore.GetDeck(ctx, userID, deck1.ID)
	if err != nil || len(detail1.Cards) != 1 {
		t.Fatalf("load deck1: %+v err=%v", detail1, err)
	}
	linkID := detail1.Cards[0].ID
	origVariantID := detail1.Cards[0].Card.ID

	deck2, err := deckStore.CreateDeck(ctx, flashcarddeck.CreateDeckInput{
		UserID: userID,
		Name:   "Shared variant deck",
		Cards:  []flashcarddeck.DeckCardInput{{FrontText: "別", BackText: "other"}},
	})
	if err != nil {
		t.Fatal(err)
	}
	detail2, err := deckStore.GetDeck(ctx, userID, deck2.ID)
	if err != nil || len(detail2.Cards) != 1 {
		t.Fatalf("load deck2: %+v err=%v", detail2, err)
	}
	otherLinkID := detail2.Cards[0].ID

	t.Cleanup(func() {
		_, _ = db.Exec(ctx, `DELETE FROM learning.client_review_attempt WHERE user_id=$1`, userID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.review_event WHERE user_id=$1`, userID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE user_id=$1`, userID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_card WHERE deck_id IN ($1,$2)`, deck1.ID, deck2.ID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id IN ($1,$2)`, deck1.ID, deck2.ID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck WHERE id IN ($1,$2)`, deck1.ID, deck2.ID)
	})

	// Link origVariantID into deck2 so editing deck1 forks a new variant while preserving linkID.
	if _, err := db.Exec(ctx, `INSERT INTO learning.deck_card (deck_id, card_id, position) VALUES ($1, $2, 1)`, deck2.ID, origVariantID); err != nil {
		t.Fatalf("share variant across decks: %v", err)
	}
	var ufOrigID string
	if err := db.QueryRow(ctx, `SELECT id::text FROM learning.user_flashcard WHERE user_id=$1 AND card_id=$2`, userID, origVariantID).Scan(&ufOrigID); err != nil {
		t.Fatalf("lookup original user_flashcard: %v", err)
	}

	// Fork linkID in deck1 to a new variant while preserving linkID.
	editBody := fmt.Sprintf(`{"cards":[{"deckCardId":%q,"frontText":"改","backText":"forked"}]}`, linkID)
	if rr := audit159Wave7Request(t, router, token, http.MethodPatch, "/api/flashcards/decks/"+deck1.ID, editBody, true); rr.Code != http.StatusOK {
		t.Fatalf("fork card via PATCH: status=%d body=%s", rr.Code, rr.Body.String())
	}
	forkedDetail, err := deckStore.GetDeck(ctx, userID, deck1.ID)
	if err != nil || len(forkedDetail.Cards) != 1 || forkedDetail.Cards[0].ID != linkID || forkedDetail.Cards[0].Card.ID == origVariantID {
		t.Fatalf("expected forked variant keeping linkID=%s: %+v err=%v", linkID, forkedDetail, err)
	}
	forkedVariantID := forkedDetail.Cards[0].Card.ID
	var ufForkedID string
	if err := db.QueryRow(ctx, `SELECT id::text FROM learning.user_flashcard WHERE user_id=$1 AND card_id=$2`, userID, forkedVariantID).Scan(&ufForkedID); err != nil {
		t.Fatalf("lookup forked user_flashcard: %v", err)
	}

	// Hold FOR UPDATE on ufForkedID in blockerTx while inserting the uncommitted pre-fork
	// review_event (referencing ufOrigID -> origVariantID) and mirrored attempt (referencing linkID).
	// A concurrent ApplyBatchReviewItem(linkID) passes the pre-lock check, blocks on ufForkedID,
	// and executes the post-lock dedupe check immediately after blockerTx commits.
	blockerTx, err := db.Begin(ctx)
	if err != nil {
		t.Fatal(err)
	}
	defer blockerTx.Rollback(ctx)

	var blockerPID int32
	if err := blockerTx.QueryRow(ctx, `SELECT pg_backend_pid()`).Scan(&blockerPID); err != nil {
		t.Fatal(err)
	}
	var lockedID string
	if err := blockerTx.QueryRow(ctx, `SELECT id::text FROM learning.user_flashcard WHERE id=$1 FOR UPDATE`, ufForkedID).Scan(&lockedID); err != nil {
		t.Fatal(err)
	}
	const mutID = "f6-postlock-fork-retry"
	now := time.Now().UTC().Truncate(time.Second)
	if _, err := blockerTx.Exec(ctx, `INSERT INTO learning.review_event
		(user_id, user_flashcard_id, client_mutation_id, rating, previous_due_at, next_due_at, reviewed_at)
		VALUES ($1, $2, $3, 'good', $4, $5, $4)`,
		userID, ufOrigID, mutID, now, now.Add(24*time.Hour)); err != nil {
		t.Fatalf("insert uncommitted pre-fork review_event: %v", err)
	}
	if _, err := blockerTx.Exec(ctx, `INSERT INTO learning.client_review_attempt
		(user_id, client_mutation_id, deck_id, deck_card_id, skill, result, hints, rating, content_version, answered_at)
		VALUES ($1, $2, $3, $4, 'selfRecall', 'remembered', '{}', 'good', '', $5)`,
		userID, mutID, deck1.ID, linkID, now); err != nil {
		t.Fatalf("insert uncommitted mirrored attempt: %v", err)
	}

	resCh := make(chan flashcardreview.BatchReviewResult, 1)
	go func() {
		resCh <- reviewStore.ApplyBatchReviewItem(ctx, userID, flashcardreview.BatchReviewItem{
			ClientMutationID: mutID,
			DeckCardID:       linkID,
			Rating:           "good",
		}, now)
	}()

	// Deterministically wait until the concurrent goroutine is blocked on blockerTx's row lock.
	deadline := time.Now().Add(5 * time.Second)
	blocked := false
	for time.Now().Before(deadline) {
		var waiting bool
		if err := db.QueryRow(ctx, `SELECT EXISTS (
			SELECT 1 FROM pg_locks w
			JOIN pg_locks h ON h.locktype = w.locktype
			  AND h.database IS NOT DISTINCT FROM w.database
			  AND h.relation IS NOT DISTINCT FROM w.relation
			  AND h.page IS NOT DISTINCT FROM w.page
			  AND h.tuple IS NOT DISTINCT FROM w.tuple
			  AND h.transactionid IS NOT DISTINCT FROM w.transactionid
			  AND h.pid <> w.pid
			WHERE NOT w.granted AND h.granted AND h.pid = $1
		)`, blockerPID).Scan(&waiting); err == nil && waiting {
			blocked = true
			break
		}
		time.Sleep(10 * time.Millisecond)
	}
	if !blocked {
		t.Fatal("timed out waiting for ApplyBatchReviewItem to block on user_flashcard FOR UPDATE")
	}

	if err := blockerTx.Commit(ctx); err != nil {
		t.Fatalf("commit blockerTx: %v", err)
	}

	res := <-resCh
	if !res.OK || res.Status != "duplicate" {
		t.Fatalf("post-lock review batch dedupe rejected forked variant retry: got %+v; want ok=true status=duplicate", res)
	}

	// Negative check: reusing the same clientMutationId against a different deckCardId must still fail invalid.
	otherRes := reviewStore.ApplyBatchReviewItem(ctx, userID, flashcardreview.BatchReviewItem{
		ClientMutationID: mutID,
		DeckCardID:       otherLinkID,
		Rating:           "good",
	}, now)
	if otherRes.OK || otherRes.Status != "invalid" {
		t.Fatalf("expected invalid on cross-card clientMutationId reuse, got %+v", otherRes)
	}
}
