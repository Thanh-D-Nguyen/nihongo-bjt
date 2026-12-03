package httpserver

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"net/http"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/google/uuid"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/flashcarddeck"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/flashcardreview"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/session"
)

func TestAdversarialSyncDeckClearsNullableTextFields(t *testing.T) {
	db := testPool(t)
	router, ownerID, ownerToken := audit159Wave7Router(t, db)
	deckID := uuid.NewString()
	cardID := uuid.NewString()
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.user_flashcard WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck_card WHERE deck_id=$1`, deckID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id=$1`, deckID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck WHERE id=$1`, deckID)
	})

	t0 := time.Now().UTC().Add(-5 * time.Minute).Truncate(time.Millisecond)
	t1 := t0.Add(time.Minute)

	initBody := fmt.Sprintf(`{
		"titleVi":"Bộ thẻ ghi chú",
		"titleJa":"ノート単語帳",
		"descriptionVi":"Mô tả ban đầu",
		"descriptionJa":"初期説明",
		"updatedAt":%q,
		"cards":[
			{"deckCardId":%q,"frontText":"確認","backText":"xác nhận","reading":"かくにん","note":"ghi chú ban đầu","position":0,"updatedAt":%q}
		]
	}`, t0.Format(time.RFC3339Nano), cardID, t0.Format(time.RFC3339Nano))
	rr0 := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, initBody, true)
	if rr0.Code != http.StatusOK {
		t.Fatalf("init PUT status=%d body=%s", rr0.Code, rr0.Body.String())
	}

	// Clear note & descriptionVi via JSON null, clear reading & titleJa via "", omit descriptionJa (must be preserved).
	clearBody := fmt.Sprintf(`{
		"titleVi":"Bộ thẻ ghi chú",
		"titleJa":"",
		"descriptionVi":null,
		"updatedAt":%q,
		"cards":[
			{"deckCardId":%q,"frontText":"確認","backText":"xác nhận","reading":"","note":null,"position":0,"updatedAt":%q}
		]
	}`, t1.Format(time.RFC3339Nano), cardID, t1.Format(time.RFC3339Nano))
	rr1 := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, clearBody, true)
	if rr1.Code != http.StatusOK {
		t.Fatalf("clear PUT status=%d body=%s", rr1.Code, rr1.Body.String())
	}
	var snap flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rr1.Body.Bytes(), &snap); err != nil {
		t.Fatal(err)
	}
	if len(snap.Cards) != 1 {
		t.Fatalf("expected 1 card, got %+v", snap.Cards)
	}
	if snap.Cards[0].Note != nil {
		t.Fatalf("clearing note via null failed: got %q, want nil", *snap.Cards[0].Note)
	}
	if snap.Cards[0].Reading != nil {
		t.Fatalf("clearing reading via empty string failed: got %q, want nil", *snap.Cards[0].Reading)
	}
	if snap.DescriptionVi != nil {
		t.Fatalf("clearing descriptionVi via null failed: got %q, want nil", *snap.DescriptionVi)
	}
	if snap.TitleJa != nil {
		t.Fatalf("clearing titleJa via empty string failed: got %q, want nil", *snap.TitleJa)
	}
	if snap.DescriptionJa == nil || *snap.DescriptionJa != "初期説明" {
		t.Fatalf("omitted descriptionJa was not preserved: got %v, want 初期説明", snap.DescriptionJa)
	}
}

func TestAdversarialBatchReviewRefusalStatusAndSupersededAttemptMirror(t *testing.T) {
	db := testPool(t)
	router, ownerID, ownerToken := audit159Wave7Router(t, db)
	deck, err := flashcarddeck.NewStore(db).CreateDeck(context.Background(), flashcarddeck.CreateDeckInput{
		UserID: ownerID,
		Name:   "Adversarial batch deck",
		Cards:  []flashcarddeck.DeckCardInput{{FrontText: "交渉", BackText: "đàm phán"}},
	})
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.client_review_attempt WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.review_event WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.user_flashcard WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck_card WHERE deck_id=$1`, deck.ID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id=$1`, deck.ID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck WHERE id=$1`, deck.ID)
	})
	detail, err := flashcarddeck.NewStore(db).GetDeck(context.Background(), ownerID, deck.ID)
	if err != nil || len(detail.Cards) != 1 {
		t.Fatalf("get deck: %+v err=%v", detail, err)
	}
	dcID, cardID := detail.Cards[0].ID, detail.Cards[0].Card.ID

	// 1. Permanent refusals (missing card & invalid rating) MUST set non-empty status so iOS ReviewSync.swift marks ledger done.
	missingDC := uuid.NewString()
	refusalPayload := fmt.Sprintf(`{"items":[
		{"clientMutationId":"refuse/missing","deckCardId":%q,"rating":"good"},
		{"clientMutationId":"refuse/bad-rating","deckCardId":%q,"rating":"impossible"}
	]}`, missingDC, dcID)
	rrRef := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/batch", refusalPayload, true)
	if rrRef.Code != http.StatusOK {
		t.Fatalf("refusal batch status=%d body=%s", rrRef.Code, rrRef.Body.String())
	}
	var refResp struct {
		Results []flashcardreview.BatchReviewResult `json:"results"`
	}
	if err := json.Unmarshal(rrRef.Body.Bytes(), &refResp); err != nil || len(refResp.Results) != 2 {
		t.Fatalf("decode refusal batch: %+v err=%v", refResp, err)
	}
	for i, r := range refResp.Results {
		if r.OK {
			t.Fatalf("refusal item %d unexpectedly succeeded: %+v", i, r)
		}
		if r.Status == "" {
			t.Fatalf("permanent refusal must set non-empty status for iOS ReviewSync ledger (item %d: %+v)", i, r)
		}
	}

	// 2. Duplicate clientMutationId sent twice -> applied once, second call returns duplicate.
	tNow := time.Now().UTC().Add(-1 * time.Minute).Truncate(time.Millisecond)
	dupBatch := fmt.Sprintf(`{"items":[{"clientMutationId":"adv-dup/1","deckCardId":%q,"rating":"good","reviewedAt":%q}]}`,
		dcID, tNow.Format(time.RFC3339Nano))
	for call := 1; call <= 2; call++ {
		rr := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/batch", dupBatch, true)
		var out struct {
			Results []flashcardreview.BatchReviewResult `json:"results"`
		}
		if err := json.Unmarshal(rr.Body.Bytes(), &out); err != nil || len(out.Results) != 1 || !out.Results[0].OK {
			t.Fatalf("call %d batch failed: %+v err=%v", call, out, err)
		}
		wantStatus := "applied"
		if call == 2 {
			wantStatus = "duplicate"
		}
		if out.Results[0].Status != wantStatus {
			t.Fatalf("call %d status=%q, want %q", call, out.Results[0].Status, wantStatus)
		}
	}
	var reps int
	if err := db.QueryRow(context.Background(), `SELECT repetitions FROM learning.user_flashcard WHERE user_id=$1 AND card_id=$2`, ownerID, cardID).Scan(&reps); err != nil || reps != 1 {
		t.Fatalf("duplicate clientMutationId mutated repetitions=%d err=%v, want 1", reps, err)
	}

	// 3. Superseded historical device rating sent via /reviews/batch must still mirror into /reviews/attempts for cold restore.
	tOlder := tNow.Add(-2 * time.Hour)
	supBatch := fmt.Sprintf(`{"items":[{"clientMutationId":"adv-sup/1","deckCardId":%q,"rating":"again","reviewedAt":%q}]}`,
		dcID, tOlder.Format(time.RFC3339Nano))
	rrSup := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/batch", supBatch, true)
	var supOut struct {
		Results []flashcardreview.BatchReviewResult `json:"results"`
	}
	if err := json.Unmarshal(rrSup.Body.Bytes(), &supOut); err != nil || len(supOut.Results) != 1 || supOut.Results[0].Status != "superseded" {
		t.Fatalf("expected superseded status, got %+v err=%v", supOut, err)
	}
	rrPull := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/reviews/attempts?afterSeq=0&limit=50", "", false)
	var pulled flashcardreview.PullAttemptsResponse
	if err := json.Unmarshal(rrPull.Body.Bytes(), &pulled); err != nil {
		t.Fatal(err)
	}
	foundSupersededAttempt := false
	for _, it := range pulled.Items {
		if it.ClientMutationID == "adv-sup/1" && it.Result == "needsReview" {
			foundSupersededAttempt = true
		}
	}
	if !foundSupersededAttempt {
		t.Fatalf("superseded batch review was not mirrored into client_review_attempt: %+v", pulled.Items)
	}
}

func TestAdversarialConcurrentSyncDeckFirstPushAndKeyMerge(t *testing.T) {
	db := testPool(t)
	router, ownerID, ownerToken := audit159Wave7Router(t, db)
	sameDeckID := uuid.NewString()
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.user_flashcard WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck_card WHERE deck_id IN (SELECT id FROM learning.deck WHERE owner_user_id=$1)`, ownerID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id IN (SELECT id FROM learning.deck WHERE owner_user_id=$1)`, ownerID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck WHERE owner_user_id=$1`, ownerID)
	})

	now := time.Now().UTC().Truncate(time.Millisecond)
	sameCardID := uuid.NewString()
	sameBody := fmt.Sprintf(`{
		"titleVi":"Concurrent Retry Deck",
		"updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"同時","backText":"đồng thời","position":0,"updatedAt":%q}]
	}`, now.Format(time.RFC3339Nano), sameCardID, now.Format(time.RFC3339Nano))

	// 1. 8 concurrent identical first-push requests for the same new deckID (simulating mobile .interrupted retry).
	const workers = 8
	codes := make([]int, workers)
	bodies := make([]string, workers)
	start := make(chan struct{})
	var wg sync.WaitGroup
	for i := 0; i < workers; i++ {
		wg.Add(1)
		go func(idx int) {
			defer wg.Done()
			<-start
			rr := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+sameDeckID, sameBody, true)
			codes[idx] = rr.Code
			bodies[idx] = rr.Body.String()
		}(i)
	}
	close(start)
	wg.Wait()
	for i, code := range codes {
		if code != http.StatusOK {
			t.Fatalf("concurrent sync deck PUT returned status=%d (worker %d): %s", code, i, bodies[i])
		}
	}

	// 2. 6 concurrent multi-device Guest Claim pushes with different deckIDs sharing clientDeckKey="dictionary-saved".
	const devices = 6
	keyCodes := make([]int, devices)
	keyBodies := make([]string, devices)
	startKey := make(chan struct{})
	for i := 0; i < devices; i++ {
		wg.Add(1)
		devDeckID := uuid.NewString()
		devCardID := uuid.NewString()
		devBody := fmt.Sprintf(`{
			"clientDeckKey":"dictionary-saved",
			"titleVi":"Đã lưu từ từ điển",
			"updatedAt":%q,
			"cards":[{"deckCardId":%q,"clientCardKey":"dict:item-%d","frontText":"語%d","backText":"từ %d","position":%d,"updatedAt":%q}]
		}`, now.Format(time.RFC3339Nano), devCardID, i, i, i, i, now.Format(time.RFC3339Nano))
		go func(idx int, dID, payload string) {
			defer wg.Done()
			<-startKey
			rr := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+dID, payload, true)
			keyCodes[idx] = rr.Code
			keyBodies[idx] = rr.Body.String()
		}(i, devDeckID, devBody)
	}
	close(startKey)
	wg.Wait()
	for i, code := range keyCodes {
		if code != http.StatusOK {
			t.Fatalf("concurrent clientDeckKey PUT returned status=%d (device %d): %s", code, i, keyBodies[i])
		}
	}
	var sysDeckCount, sysCardCount int
	if err := db.QueryRow(context.Background(), `SELECT COUNT(*) FROM learning.deck WHERE owner_user_id=$1 AND client_deck_key='dictionary-saved' AND status='active'`, ownerID).Scan(&sysDeckCount); err != nil {
		t.Fatal(err)
	}
	if err := db.QueryRow(context.Background(), `SELECT COUNT(*) FROM learning.deck_card dc JOIN learning.deck d ON d.id=dc.deck_id WHERE d.owner_user_id=$1 AND d.client_deck_key='dictionary-saved' AND dc.deleted_at IS NULL`, ownerID).Scan(&sysCardCount); err != nil {
		t.Fatal(err)
	}
	if sysDeckCount != 1 || sysCardCount != devices {
		t.Fatalf("expected 1 merged dictionary-saved deck with %d cards, got decks=%d cards=%d", devices, sysDeckCount, sysCardCount)
	}
}

func TestAdversarialNHKIncrementalSaveDeltaWatermarkAndPositionGap(t *testing.T) {
	db := testPool(t)
	router, ownerID, ownerToken := audit159Wave7Router(t, db)
	articleID := "adv-nhk-" + uuid.NewString()[:8]
	_, err := db.Exec(context.Background(), `INSERT INTO content.nhk_article
		(id,source_type,title,url,difficulty,body_html,body_plain,vocabulary,published_at)
		VALUES ($1,'easy','同期検証','https://example.test/nhk','N4','<p>本文</p>','本文',
			'[{"word":"監査","reading":"かんさ","meaning":"kiểm toán","pos":"noun"},{"word":"承認","reading":"しょうにん","meaning":"phê duyệt","pos":"noun"},{"word":"報告","reading":"ほうこく","meaning":"báo cáo","pos":"noun"}]',NOW())`,
		articleID)
	if err != nil {
		t.Fatalf("insert NHK fixture: %v", err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.user_flashcard WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck_card WHERE deck_id IN (SELECT id FROM learning.deck WHERE owner_user_id=$1)`, ownerID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id IN (SELECT id FROM learning.deck WHERE owner_user_id=$1)`, ownerID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck WHERE owner_user_id=$1`, ownerID)
		_, _ = db.Exec(context.Background(), `DELETE FROM content.nhk_article WHERE id=$1`, articleID)
	})

	// 1. Save word 1 from NHK article, capture delta sync cursor, then save word 2 -> must appear in delta sync!
	rrW1 := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/nhk-news/"+articleID+"/flashcard", `{"word":"監査"}`, true)
	if rrW1.Code != http.StatusCreated {
		t.Fatalf("save NHK word 1 status=%d body=%s", rrW1.Code, rrW1.Body.String())
	}
	rrInit := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/sync/changes?cursor=&limit=50", "", false)
	var initDelta flashcarddeck.SyncChangesResponse
	if err := json.Unmarshal(rrInit.Body.Bytes(), &initDelta); err != nil || len(initDelta.Decks) != 1 || initDelta.NextCursor == "" {
		t.Fatalf("initial NHK delta: %+v err=%v", initDelta, err)
	}
	time.Sleep(10 * time.Millisecond)

	rrW2 := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/nhk-news/"+articleID+"/flashcard", `{"word":"承認"}`, true)
	if rrW2.Code != http.StatusCreated {
		t.Fatalf("save NHK word 2 status=%d body=%s", rrW2.Code, rrW2.Body.String())
	}
	rrNext := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/sync/changes?cursor="+initDelta.NextCursor+"&limit=50", "", false)
	var nextDelta flashcarddeck.SyncChangesResponse
	if err := json.Unmarshal(rrNext.Body.Bytes(), &nextDelta); err != nil {
		t.Fatal(err)
	}
	if len(nextDelta.Decks) != 1 || len(nextDelta.Decks[0].Cards) != 2 {
		t.Fatalf("incremental NHK word save did not advance deck watermark in sync/changes: %+v", nextDelta)
	}

	// 2. Simulate a position gap (positions [0, 2]) and save word 3 -> MAX(position)+1=3 must not collide with COUNT(*)=2.
	if _, err := db.Exec(context.Background(), `UPDATE learning.deck_card SET position = 2 WHERE deck_id=$1 AND position = 1`, initDelta.Decks[0].ID); err != nil {
		t.Fatal(err)
	}
	rrW3 := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/nhk-news/"+articleID+"/flashcard", `{"word":"報告"}`, true)
	if rrW3.Code != http.StatusCreated {
		t.Fatalf("save NHK word 3 after position gap status=%d body=%s", rrW3.Code, rrW3.Body.String())
	}
}

func TestAdversarialSingleReviewClampsFutureReviewedAtSkew(t *testing.T) {
	db := testPool(t)
	router, ownerID, ownerToken := audit159Wave7Router(t, db)
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.client_review_attempt WHERE user_id=$1`, ownerID)
	})
	_, ufID := audit159Wave7SeedCard(t, db, ownerID, "skew-single", false)
	futureSkew := time.Now().UTC().Add(365 * 24 * time.Hour).Format(time.RFC3339Nano)
	rrSkew := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/"+ufID,
		fmt.Sprintf(`{"rating":"good","reviewedAt":%q}`, futureSkew), true)
	if rrSkew.Code != http.StatusOK {
		t.Fatalf("skewed single review status=%d body=%s", rrSkew.Code, rrSkew.Body.String())
	}
	var lastReviewed time.Time
	if err := db.QueryRow(context.Background(), `SELECT last_reviewed_at FROM learning.user_flashcard WHERE id=$1`, ufID).Scan(&lastReviewed); err != nil {
		t.Fatal(err)
	}
	if lastReviewed.After(time.Now().UTC().Add(65 * time.Second)) {
		t.Fatalf("single review did not clamp future reviewedAt clock skew: stored=%s", lastReviewed)
	}
}

func TestAdversarialPullDeltaTombstonesAndCrossUserIsolation(t *testing.T) {
	db := testPool(t)
	router, userBID, userBToken := audit159Wave7Router(t, db)
	userAID := newUUID(t)
	seedActiveUser(t, db, userAID, "Adversarial Attacker A", fmt.Sprintf("attacker-a-%s@example.test", userAID), "")
	userAToken := createLearnerSession(t, session.NewStore(db), userAID)

	assetB := newUUID(t)
	if _, err := db.Exec(context.Background(), `INSERT INTO media.asset (id,owner_user_id,provider,object_key,mime_type,byte_size,status,rights_status,created_at,updated_at)
		VALUES ($1,$2,'local','local/b-private.png','image/png',64,'active','cleared',NOW(),NOW())`, assetB, userBID); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.client_review_attempt WHERE user_id IN ($1,$2)`, userAID, userBID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.review_event WHERE user_id IN ($1,$2)`, userAID, userBID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.user_flashcard WHERE user_id IN ($1,$2)`, userAID, userBID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.card_media_link WHERE asset_id=$1`, assetB)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck_card WHERE deck_id IN (SELECT id FROM learning.deck WHERE owner_user_id IN ($1,$2))`, userAID, userBID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id IN (SELECT id FROM learning.deck WHERE owner_user_id IN ($1,$2))`, userAID, userBID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck WHERE owner_user_id IN ($1,$2)`, userAID, userBID)
		_, _ = db.Exec(context.Background(), `DELETE FROM media.asset WHERE id=$1`, assetB)
		_, _ = db.Exec(context.Background(), `DELETE FROM auth.session WHERE user_id=$1`, userAID)
		_, _ = db.Exec(context.Background(), `DELETE FROM profile.user_profile WHERE id=$1`, userAID)
	})

	// User B creates a private deck with 3 cards via POST /api/flashcards/decks.
	rrCreate := audit159Wave7Request(t, router, userBToken, http.MethodPost, "/api/flashcards/decks", `{
		"titleVi":"Bộ riêng tư của B",
		"visibility":"private",
		"cards":[
			{"frontText":"秘1","backText":"bí mật 1"},
			{"frontText":"秘2","backText":"bí mật 2"},
			{"frontText":"秘3","backText":"bí mật 3"}
		]
	}`, true)
	if rrCreate.Code != http.StatusCreated {
		t.Fatalf("create user B deck status=%d body=%s", rrCreate.Code, rrCreate.Body.String())
	}
	var createdDeck flashcarddeck.Deck
	if err := json.Unmarshal(rrCreate.Body.Bytes(), &createdDeck); err != nil {
		t.Fatal(err)
	}
	deckBID := createdDeck.ID

	rrDetailB := audit159Wave7Request(t, router, userBToken, http.MethodGet, "/api/flashcards/decks/"+deckBID, "", false)
	var detailB flashcarddeck.DeckDetail
	if err := json.Unmarshal(rrDetailB.Body.Bytes(), &detailB); err != nil || len(detailB.Cards) != 3 {
		t.Fatalf("get user B deck detail: %+v err=%v", detailB, err)
	}
	dcB0, cardB0 := detailB.Cards[0].ID, detailB.Cards[0].Card.ID
	dcB1, cardB1 := detailB.Cards[1].ID, detailB.Cards[1].Card.ID
	dcB2, cardB2 := detailB.Cards[2].ID, detailB.Cards[2].Card.ID

	var ufB0 string
	if err := db.QueryRow(context.Background(), `SELECT id::text FROM learning.user_flashcard WHERE user_id=$1 AND card_id=$2`, userBID, cardB0).Scan(&ufB0); err != nil {
		t.Fatal(err)
	}

	// Record User B attempt so User B has attempt history too.
	audit159Wave7Request(t, router, userBToken, http.MethodPost, "/api/flashcards/reviews/attempts:batch",
		fmt.Sprintf(`{"items":[{"clientMutationId":"b-att/0","deckCardId":%q,"result":"remembered"}]}`, dcB0), true)

	// === Exhaustive Cross-User Isolation: User A attempting to read/write User B's resources ===
	if got := audit159Wave7Request(t, router, userAToken, http.MethodGet, "/api/flashcards/decks/"+deckBID, "", false).Code; got != http.StatusNotFound {
		t.Fatalf("User A GET User B private deck = %d, want 404", got)
	}
	if got := audit159Wave7Request(t, router, userAToken, http.MethodPatch, "/api/flashcards/decks/"+deckBID, `{"titleVi":"hacked"}`, true).Code; got != http.StatusForbidden {
		t.Fatalf("User A PATCH User B deck = %d, want 403", got)
	}
	if got := audit159Wave7Request(t, router, userAToken, http.MethodDelete, "/api/flashcards/decks/"+deckBID, "", true).Code; got != http.StatusForbidden {
		t.Fatalf("User A DELETE User B deck = %d, want 403", got)
	}
	if got := audit159Wave7Request(t, router, userAToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckBID, `{"titleVi":"hacked","cards":[]}`, true).Code; got != http.StatusForbidden {
		t.Fatalf("User A PUT sync User B deck = %d, want 403", got)
	}
	deckAID := uuid.NewString()
	if got := audit159Wave7Request(t, router, userAToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckAID,
		fmt.Sprintf(`{"titleVi":"A deck","cards":[{"deckCardId":%q,"frontText":"x","backText":"y","position":0}]}`, dcB0), true).Code; got != http.StatusForbidden {
		t.Fatalf("User A claiming User B deckCardId = %d, want 403", got)
	}
	if got := audit159Wave7Request(t, router, userAToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckAID,
		fmt.Sprintf(`{"titleVi":"A deck","cards":[{"deckCardId":%q,"frontText":"x","backText":"y","primaryImageAssetId":%q,"position":0}]}`, uuid.NewString(), assetB), true).Code; got != http.StatusForbidden {
		t.Fatalf("User A claiming User B primaryImageAssetId = %d, want 403", got)
	}
	rrAChanges := audit159Wave7Request(t, router, userAToken, http.MethodGet, "/api/flashcards/sync/changes?cursor=&limit=50", "", false)
	var aChanges flashcarddeck.SyncChangesResponse
	if err := json.Unmarshal(rrAChanges.Body.Bytes(), &aChanges); err != nil || len(aChanges.Decks) != 0 {
		t.Fatalf("User A sync/changes leaked User B decks: %+v err=%v", aChanges, err)
	}
	if got := audit159Wave7Request(t, router, userAToken, http.MethodPost, "/api/flashcards/reviews/"+ufB0, `{"rating":"again"}`, true).Code; got != http.StatusNotFound {
		t.Fatalf("User A POST review on User B userFlashcardId = %d, want 404", got)
	}
	if got := audit159Wave7Request(t, router, userAToken, http.MethodGet, "/api/flashcards/reviews/"+ufB0+"/distractors", "", false).Code; got != http.StatusNotFound {
		t.Fatalf("User A GET distractors on User B userFlashcardId = %d, want 404", got)
	}
	rrABatch := audit159Wave7Request(t, router, userAToken, http.MethodPost, "/api/flashcards/reviews/batch",
		fmt.Sprintf(`{"items":[
			{"clientMutationId":"a-steal-dc","deckCardId":%q,"rating":"again"},
			{"clientMutationId":"a-steal-uf","userFlashcardId":%q,"rating":"again"}
		]}`, dcB0, ufB0), true)
	var aBatch struct {
		Results []flashcardreview.BatchReviewResult `json:"results"`
	}
	if err := json.Unmarshal(rrABatch.Body.Bytes(), &aBatch); err != nil || len(aBatch.Results) != 2 || aBatch.Results[0].OK || aBatch.Results[1].OK {
		t.Fatalf("User A batch review against User B cards should fail both items: %+v err=%v", aBatch, err)
	}
	rrAAttPush := audit159Wave7Request(t, router, userAToken, http.MethodPost, "/api/flashcards/reviews/attempts:batch",
		fmt.Sprintf(`{"items":[{"clientMutationId":"a-steal-att","deckCardId":%q,"result":"remembered"}]}`, dcB0), true)
	var aAttPush struct {
		Results []flashcardreview.ReviewAttemptBatchResult `json:"results"`
	}
	if err := json.Unmarshal(rrAAttPush.Body.Bytes(), &aAttPush); err != nil || len(aAttPush.Results) != 1 || aAttPush.Results[0].OK {
		t.Fatalf("User A push attempt against User B card should fail: %+v err=%v", aAttPush, err)
	}
	rrAAttPull := audit159Wave7Request(t, router, userAToken, http.MethodGet, "/api/flashcards/reviews/attempts?afterSeq=0&limit=50", "", false)
	var aAttPull flashcardreview.PullAttemptsResponse
	if err := json.Unmarshal(rrAAttPull.Body.Bytes(), &aAttPull); err != nil || len(aAttPull.Items) != 0 {
		t.Fatalf("User A pull attempts leaked User B attempts: %+v err=%v", aAttPull, err)
	}

	// === User B: HTTP PATCH 1 card -> remaining IDs unchanged; then delete card -> tombstone in pull delta; then delete deck -> archived tombstone in pull delta ===
	rrInitB := audit159Wave7Request(t, router, userBToken, http.MethodGet, "/api/flashcards/sync/changes?cursor=&limit=50", "", false)
	var initB flashcarddeck.SyncChangesResponse
	if err := json.Unmarshal(rrInitB.Body.Bytes(), &initB); err != nil || len(initB.Decks) != 1 {
		t.Fatalf("User B initial delta: %+v err=%v", initB, err)
	}
	cursor1 := initB.NextCursor

	// PATCH modifying ONLY card B1, keeping B0 and B2.
	patchEdit1 := fmt.Sprintf(`{"cards":[
		{"deckCardId":%q,"cardId":%q,"frontText":"秘1","backText":"bí mật 1"},
		{"deckCardId":%q,"cardId":%q,"frontText":"秘2","backText":"bí mật 2 (sửa)"},
		{"deckCardId":%q,"cardId":%q,"frontText":"秘3","backText":"bí mật 3"}
	]}`, dcB0, cardB0, dcB1, cardB1, dcB2, cardB2)
	if rr := audit159Wave7Request(t, router, userBToken, http.MethodPatch, "/api/flashcards/decks/"+deckBID, patchEdit1, true); rr.Code != http.StatusOK {
		t.Fatalf("PATCH edit 1 card status=%d body=%s", rr.Code, rr.Body.String())
	}
	rrAfterEdit := audit159Wave7Request(t, router, userBToken, http.MethodGet, "/api/flashcards/decks/"+deckBID, "", false)
	var afterEdit flashcarddeck.DeckDetail
	if err := json.Unmarshal(rrAfterEdit.Body.Bytes(), &afterEdit); err != nil || len(afterEdit.Cards) != 3 {
		t.Fatalf("get deck after PATCH edit: %+v err=%v", afterEdit, err)
	}
	if afterEdit.Cards[0].ID != dcB0 || afterEdit.Cards[1].ID != dcB1 || afterEdit.Cards[2].ID != dcB2 {
		t.Fatalf("HTTP PATCH changed deck_card.id: got [%s,%s,%s], want [%s,%s,%s]",
			afterEdit.Cards[0].ID, afterEdit.Cards[1].ID, afterEdit.Cards[2].ID, dcB0, dcB1, dcB2)
	}

	// PATCH removing card B0 -> pull delta after cursor1 must show dcB0 with deletedAt != nil!
	patchRemove0 := fmt.Sprintf(`{"cards":[
		{"deckCardId":%q,"cardId":%q,"frontText":"秘2","backText":"bí mật 2 (sửa)"},
		{"deckCardId":%q,"cardId":%q,"frontText":"秘3","backText":"bí mật 3"}
	]}`, dcB1, cardB1, dcB2, cardB2)
	if rr := audit159Wave7Request(t, router, userBToken, http.MethodPatch, "/api/flashcards/decks/"+deckBID, patchRemove0, true); rr.Code != http.StatusOK {
		t.Fatalf("PATCH remove card 0 status=%d body=%s", rr.Code, rr.Body.String())
	}
	rrCardTomb := audit159Wave7Request(t, router, userBToken, http.MethodGet, "/api/flashcards/sync/changes?cursor="+cursor1+"&limit=50", "", false)
	var cardTombDelta flashcarddeck.SyncChangesResponse
	if err := json.Unmarshal(rrCardTomb.Body.Bytes(), &cardTombDelta); err != nil || len(cardTombDelta.Decks) != 1 {
		t.Fatalf("pull delta after card delete: %+v err=%v", cardTombDelta, err)
	}
	var sawTombstoneB0 bool
	for _, c := range cardTombDelta.Decks[0].Cards {
		if c.DeckCardID == dcB0 && c.DeletedAt != nil {
			sawTombstoneB0 = true
		}
	}
	if !sawTombstoneB0 {
		t.Fatalf("deleted card %s missing tombstone in pull delta: %+v", dcB0, cardTombDelta.Decks[0].Cards)
	}
	cursor2 := cardTombDelta.NextCursor

	// DELETE deck B -> pull delta after cursor2 must return deck B with status="archived" and all cards tombstoned!
	if rr := audit159Wave7Request(t, router, userBToken, http.MethodDelete, "/api/flashcards/decks/"+deckBID, "", true); rr.Code != http.StatusOK {
		t.Fatalf("DELETE deck B status=%d body=%s", rr.Code, rr.Body.String())
	}
	rrDeckTomb := audit159Wave7Request(t, router, userBToken, http.MethodGet, "/api/flashcards/sync/changes?cursor="+cursor2+"&limit=50", "", false)
	var deckTombDelta flashcarddeck.SyncChangesResponse
	if err := json.Unmarshal(rrDeckTomb.Body.Bytes(), &deckTombDelta); err != nil || len(deckTombDelta.Decks) != 1 || deckTombDelta.Decks[0].Status != "archived" {
		t.Fatalf("archived deck missing tombstone in pull delta: %+v err=%v", deckTombDelta, err)
	}
}

func TestIntegrationMirroredAttemptsCarryIOSContentVersionSHA256(t *testing.T) {
	db := testPool(t)
	router, ownerID, ownerToken := audit159Wave7Router(t, db)
	reading := "かくにん"
	deck, err := flashcarddeck.NewStore(db).CreateDeck(context.Background(), flashcarddeck.CreateDeckInput{
		UserID: ownerID,
		Name:   "Mirror ContentVersion Deck",
		Cards:  []flashcarddeck.DeckCardInput{{FrontText: "確認", BackText: "xác nhận", Reading: &reading}},
	})
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.client_review_attempt WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.review_event WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.user_flashcard WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck_card WHERE deck_id=$1`, deck.ID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id=$1`, deck.ID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck WHERE id=$1`, deck.ID)
	})
	detail, err := flashcarddeck.NewStore(db).GetDeck(context.Background(), ownerID, deck.ID)
	if err != nil || len(detail.Cards) != 1 {
		t.Fatalf("get deck: %+v err=%v", detail, err)
	}
	dcID, cardID := detail.Cards[0].ID, detail.Cards[0].Card.ID
	var ufID string
	if err := db.QueryRow(context.Background(), `SELECT id::text FROM learning.user_flashcard WHERE user_id=$1 AND card_id=$2`, ownerID, cardID).Scan(&ufID); err != nil {
		t.Fatal(err)
	}

	sum := sha256.Sum256([]byte("確認\x1fかくにん\x1fxác nhận"))
	wantVer := hex.EncodeToString(sum[:])

	// 1. Web single review
	if rr := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/"+ufID, `{"rating":"good"}`, true); rr.Code != http.StatusOK {
		t.Fatalf("web single review status=%d body=%s", rr.Code, rr.Body.String())
	}
	// 2. iOS BJTReviewSyncAPI batch review
	batchBody := fmt.Sprintf(`{"items":[{"clientMutationId":"ios-batch/0","deckCardId":%q,"rating":"hard","reviewedAt":%q}]}`,
		strings.ToUpper(dcID), time.Now().UTC().Format(time.RFC3339Nano))
	if rr := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/batch", batchBody, true); rr.Code != http.StatusOK {
		t.Fatalf("batch review status=%d body=%s", rr.Code, rr.Body.String())
	}

	rrPull := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/reviews/attempts?afterSeq=0&limit=20", "", false)
	var pulled flashcardreview.PullAttemptsResponse
	if err := json.Unmarshal(rrPull.Body.Bytes(), &pulled); err != nil || len(pulled.Items) != 2 {
		t.Fatalf("pull mirrored attempts: %+v err=%v", pulled, err)
	}
	for i, it := range pulled.Items {
		if it.ContentVersion != wantVer {
			t.Fatalf("mirrored attempt %d (%s) missing SHA-256 contentVersion: got %q, want %q", i, it.ClientMutationID, it.ContentVersion, wantVer)
		}
		if it.DeckCardID != strings.ToLower(dcID) {
			t.Fatalf("mirrored attempt %d deckCardId not canonical lowercase: got %q", i, it.DeckCardID)
		}
	}
}

func TestIntegrationAttemptsBatchPermanentValidationRefusalsSetInvalidStatus(t *testing.T) {
	db := testPool(t)
	router, ownerID, ownerToken := audit159Wave7Router(t, db)
	deck, err := flashcarddeck.NewStore(db).CreateDeck(context.Background(), flashcarddeck.CreateDeckInput{
		UserID: ownerID,
		Name:   "Attempts Refusal Status Deck",
		Cards:  []flashcarddeck.DeckCardInput{{FrontText: "契約", BackText: "hợp đồng"}},
	})
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.client_review_attempt WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.user_flashcard WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck_card WHERE deck_id=$1`, deck.ID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id=$1`, deck.ID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck WHERE id=$1`, deck.ID)
	})
	detail, err := flashcarddeck.NewStore(db).GetDeck(context.Background(), ownerID, deck.ID)
	if err != nil || len(detail.Cards) != 1 {
		t.Fatal(err)
	}
	dcID := detail.Cards[0].ID
	tooOld := time.Now().UTC().Add(-4000 * 24 * time.Hour).Format(time.RFC3339)

	body := fmt.Sprintf(`{"items":[
		{"clientMutationId":"","deckCardId":%q,"result":"remembered"},
		{"clientMutationId":"inv/1","deckCardId":"not-a-uuid","result":"remembered"},
		{"clientMutationId":"inv/2","deckCardId":%q,"result":"unknown_result"},
		{"clientMutationId":"inv/3","deckCardId":%q,"skill":"typedRecall","result":"remembered"},
		{"clientMutationId":"inv/4","deckCardId":%q,"result":"remembered","contentVersion":%q},
		{"clientMutationId":"inv/5","deckCardId":%q,"result":"remembered","answeredAt":%q}
	]}`, dcID, dcID, dcID, dcID, strings.Repeat("a", 65), dcID, tooOld)

	rr := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/attempts:batch", body, true)
	if rr.Code != http.StatusOK {
		t.Fatalf("attempts:batch status=%d body=%s", rr.Code, rr.Body.String())
	}
	var out struct {
		Results []flashcardreview.ReviewAttemptBatchResult `json:"results"`
	}
	if err := json.Unmarshal(rr.Body.Bytes(), &out); err != nil || len(out.Results) != 6 {
		t.Fatalf("decode attempts:batch: %+v err=%v", out, err)
	}
	for i, res := range out.Results {
		if res.OK || res.Status != "invalid" {
			t.Fatalf("permanent attempt validation refusal missing status=invalid at index %d: %+v", i, res)
		}
	}
}

func TestIntegrationDeckSnapshotExposesClientLWWClockAndCardClientUpdatedAt(t *testing.T) {
	db := testPool(t)
	router, ownerID, ownerToken := audit159Wave7Router(t, db)
	deckID := uuid.NewString()
	cardID := uuid.NewString()
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.user_flashcard WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck_card WHERE deck_id=$1`, deckID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id=$1`, deckID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck WHERE id=$1`, deckID)
	})

	t0 := time.Now().UTC().Add(-5 * time.Minute).Truncate(time.Millisecond)
	pushBody := fmt.Sprintf(`{
		"titleVi":"Clock Separation Deck",
		"updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"時計","backText":"đồng hồ","position":0,"updatedAt":%q}]
	}`, t0.Format(time.RFC3339Nano), cardID, t0.Format(time.RFC3339Nano))

	rr := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, pushBody, true)
	if rr.Code != http.StatusOK {
		t.Fatalf("PUT sync deck status=%d body=%s", rr.Code, rr.Body.String())
	}

	type wireSnap struct {
		ID              string     `json:"id"`
		UpdatedAt       time.Time  `json:"updatedAt"`
		ClientUpdatedAt *time.Time `json:"clientUpdatedAt"`
		Cards           []struct {
			DeckCardID string    `json:"deckCardId"`
			UpdatedAt  time.Time `json:"updatedAt"`
		} `json:"cards"`
	}
	var snap wireSnap
	if err := json.Unmarshal(rr.Body.Bytes(), &snap); err != nil {
		t.Fatal(err)
	}
	if snap.ClientUpdatedAt == nil || !snap.ClientUpdatedAt.Equal(t0) {
		t.Fatalf("sync snapshot missing clientUpdatedAt LWW clock: got %v, want %v", snap.ClientUpdatedAt, t0)
	}
	if len(snap.Cards) != 1 || !snap.Cards[0].UpdatedAt.Equal(t0) {
		t.Fatalf("sync card snapshot updatedAt did not preserve client LWW timestamp: got %+v, want %v", snap.Cards, t0)
	}
	if !snap.UpdatedAt.After(t0) {
		t.Fatalf("deck watermark updatedAt should be server NOW() > t0: got %v", snap.UpdatedAt)
	}

	rrPull := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/sync/changes?cursor=&limit=50", "", false)
	var delta struct {
		Decks []wireSnap `json:"decks"`
	}
	if err := json.Unmarshal(rrPull.Body.Bytes(), &delta); err != nil || len(delta.Decks) != 1 {
		t.Fatalf("pull sync changes: %+v err=%v", delta, err)
	}
	if delta.Decks[0].ClientUpdatedAt == nil || !delta.Decks[0].ClientUpdatedAt.Equal(t0) || !delta.Decks[0].Cards[0].UpdatedAt.Equal(t0) {
		t.Fatalf("pull delta snapshot missing client LWW clocks: %+v", delta.Decks[0])
	}
}
