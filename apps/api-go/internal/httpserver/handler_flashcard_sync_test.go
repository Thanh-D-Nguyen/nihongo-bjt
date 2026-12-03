package httpserver

import (
	"context"
	"encoding/json"
	"fmt"
	"math"
	"net/http"
	"strings"
	"testing"
	"time"

	"github.com/google/uuid"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/flashcarddeck"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/flashcardreview"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/session"
)

func TestSyncCapabilitiesRouteNotShadowedByPostParam(t *testing.T) {
	db := testPool(t)
	router, _, token := audit159Wave7Router(t, db)

	anon := audit159Wave7Request(t, router, "", http.MethodGet, "/api/flashcards/reviews/sync-capabilities", "", false)
	if anon.Code != http.StatusUnauthorized {
		t.Fatalf("anonymous GET /api/flashcards/reviews/sync-capabilities status=%d; want 401", anon.Code)
	}

	auth := audit159Wave7Request(t, router, token, http.MethodGet, "/api/flashcards/reviews/sync-capabilities", "", false)
	if auth.Code != http.StatusOK {
		t.Fatalf("authenticated GET /api/flashcards/reviews/sync-capabilities status=%d body=%s; want 200", auth.Code, auth.Body.String())
	}

	var caps flashcardreview.SyncCapabilities
	if err := json.Unmarshal(auth.Body.Bytes(), &caps); err != nil {
		t.Fatalf("decode sync-capabilities: %v body=%s", err, auth.Body.String())
	}
	if !caps.IdempotentBatch || !caps.DeckCardIdentity || !caps.AttemptLogPull || !caps.DeckDeltaSync {
		t.Fatalf("unexpected sync capabilities flags: %+v", caps)
	}
	if caps.MaxItems != 100 || caps.MaxAgeDays < 30 || caps.SchedulerAlgorithm != flashcardreview.FSRS6Algorithm {
		t.Fatalf("unexpected sync capabilities limits/scheduler: %+v", caps)
	}
}

func TestReviewBatchIdempotencyByDeckCardIDAndSupersession(t *testing.T) {
	db := testPool(t)
	router, ownerID, ownerToken := audit159Wave7Router(t, db)

	otherID := newUUID(t)
	seedActiveUser(t, db, otherID, "Other sync learner", fmt.Sprintf("sync-other-%s@example.test", otherID), "")
	otherToken := createLearnerSession(t, session.NewStore(db), otherID)

	deckStore := flashcarddeck.NewStore(db)
	deck, err := deckStore.CreateDeck(context.Background(), flashcarddeck.CreateDeckInput{
		UserID: ownerID,
		Name:   "Batch sync deck",
		Cards: []flashcarddeck.DeckCardInput{
			{FrontText: "確認", BackText: "xác nhận"},
			{FrontText: "連絡", BackText: "liên lạc"},
		},
	})
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.client_review_attempt WHERE user_id IN ($1,$2)`, ownerID, otherID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.review_event WHERE user_id IN ($1,$2)`, ownerID, otherID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.user_flashcard WHERE user_id IN ($1,$2)`, ownerID, otherID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck WHERE id=$1`, deck.ID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id=$1`, deck.ID)
	})
	detail, err := deckStore.GetDeck(context.Background(), ownerID, deck.ID)
	if err != nil || len(detail.Cards) != 2 {
		t.Fatalf("get deck: %+v %v", detail, err)
	}
	dc1, card1 := detail.Cards[0].ID, detail.Cards[0].Card.ID
	dc2 := detail.Cards[1].ID

	t1 := time.Now().UTC().Add(-2 * time.Minute).Truncate(time.Millisecond)
	t2 := time.Now().UTC().Add(-1 * time.Minute).Truncate(time.Millisecond)
	payload := fmt.Sprintf(`{"items":[
		{"clientMutationId":"run/0","deckCardId":%q,"rating":"good","reviewedAt":%q},
		{"clientMutationId":"run/1","deckCardId":%q,"rating":"again","reviewedAt":%q}
	]}`, dc1, t1.Format(time.RFC3339Nano), dc2, t2.Format(time.RFC3339Nano))

	// Anonymous -> 401
	if code := audit159Wave7Request(t, router, "", http.MethodPost, "/api/flashcards/reviews/batch", payload, true).Code; code != http.StatusUnauthorized {
		t.Fatalf("anonymous batch status=%d; want 401", code)
	}
	// Missing trusted origin -> 403
	if code := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/batch", payload, false).Code; code != http.StatusForbidden {
		t.Fatalf("untrusted origin batch status=%d; want 403", code)
	}

	// First send: applied once with FSRS-6.
	rr1 := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/batch", payload, true)
	if rr1.Code != http.StatusOK {
		t.Fatalf("first batch status=%d body=%s", rr1.Code, rr1.Body.String())
	}
	var resp1 struct {
		Results []flashcardreview.BatchReviewResult `json:"results"`
	}
	if err := json.Unmarshal(rr1.Body.Bytes(), &resp1); err != nil || len(resp1.Results) != 2 {
		t.Fatalf("decode first batch: %+v err=%v", resp1, err)
	}
	if !resp1.Results[0].OK || resp1.Results[0].Status != "applied" || !resp1.Results[1].OK || resp1.Results[1].Status != "applied" {
		t.Fatalf("first batch statuses: %+v", resp1.Results)
	}

	var stab1 float64
	var reps1 int
	if err := db.QueryRow(context.Background(), `SELECT stability, repetitions FROM learning.user_flashcard WHERE user_id=$1 AND card_id=$2`, ownerID, card1).Scan(&stab1, &reps1); err != nil {
		t.Fatal(err)
	}
	if reps1 != 1 || math.Abs(stab1-2.3065) > 1e-9 {
		t.Fatalf("after first batch card1: reps=%d stab=%.6f", reps1, stab1)
	}

	// Replay exact same batch -> duplicate, zero double application.
	rr2 := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/batch", payload, true)
	if rr2.Code != http.StatusOK {
		t.Fatalf("replay batch status=%d body=%s", rr2.Code, rr2.Body.String())
	}
	var resp2 struct {
		Results []flashcardreview.BatchReviewResult `json:"results"`
	}
	if err := json.Unmarshal(rr2.Body.Bytes(), &resp2); err != nil || len(resp2.Results) != 2 {
		t.Fatalf("decode replay batch: %+v err=%v", resp2, err)
	}
	if !resp2.Results[0].OK || resp2.Results[0].Status != "duplicate" || !resp2.Results[1].OK || resp2.Results[1].Status != "duplicate" {
		t.Fatalf("replay batch statuses: %+v", resp2.Results)
	}
	var repsAfterReplay int
	if err := db.QueryRow(context.Background(), `SELECT repetitions FROM learning.user_flashcard WHERE user_id=$1 AND card_id=$2`, ownerID, card1).Scan(&repsAfterReplay); err != nil || repsAfterReplay != 1 {
		t.Fatalf("duplicate batch mutated repetitions=%d err=%v", repsAfterReplay, err)
	}

	// Older review on card1 -> superseded, newer schedule preserved.
	older := fmt.Sprintf(`{"items":[{"clientMutationId":"run/2","deckCardId":%q,"rating":"again","reviewedAt":%q}]}`,
		dc1, t1.Add(-10*time.Minute).Format(time.RFC3339Nano))
	rr3 := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/batch", older, true)
	var resp3 struct {
		Results []flashcardreview.BatchReviewResult `json:"results"`
	}
	if err := json.Unmarshal(rr3.Body.Bytes(), &resp3); err != nil || len(resp3.Results) != 1 || !resp3.Results[0].OK || resp3.Results[0].Status != "superseded" {
		t.Fatalf("older review result=%+v err=%v body=%s", resp3, err, rr3.Body.String())
	}
	var stabAfterSuperseded float64
	if err := db.QueryRow(context.Background(), `SELECT stability FROM learning.user_flashcard WHERE user_id=$1 AND card_id=$2`, ownerID, card1).Scan(&stabAfterSuperseded); err != nil || math.Abs(stabAfterSuperseded-stab1) > 1e-9 {
		t.Fatalf("superseded review changed stability: got %.6f want %.6f", stabAfterSuperseded, stab1)
	}

	// Foreign user cannot review owner's private deckCardId.
	foreignPayload := fmt.Sprintf(`{"items":[{"clientMutationId":"foreign/0","deckCardId":%q,"rating":"again"}]}`, dc1)
	rrForeign := audit159Wave7Request(t, router, otherToken, http.MethodPost, "/api/flashcards/reviews/batch", foreignPayload, true)
	var respForeign struct {
		Results []flashcardreview.BatchReviewResult `json:"results"`
	}
	if err := json.Unmarshal(rrForeign.Body.Bytes(), &respForeign); err != nil || len(respForeign.Results) != 1 || respForeign.Results[0].OK {
		t.Fatalf("foreign user batch should fail item: %+v err=%v", respForeign, err)
	}
}

func TestReviewAttemptsBatchIdempotencyAndMonotonicSeq(t *testing.T) {
	db := testPool(t)
	router, ownerID, ownerToken := audit159Wave7Router(t, db)
	otherID := newUUID(t)
	seedActiveUser(t, db, otherID, "Other attempt learner", fmt.Sprintf("attempt-other-%s@example.test", otherID), "")
	otherToken := createLearnerSession(t, session.NewStore(db), otherID)

	deckStore := flashcarddeck.NewStore(db)
	deck, err := deckStore.CreateDeck(context.Background(), flashcarddeck.CreateDeckInput{
		UserID: ownerID,
		Name:   "Attempts sync deck",
		Cards:  []flashcarddeck.DeckCardInput{{FrontText: "報告", BackText: "báo cáo"}},
	})
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.client_review_attempt WHERE user_id IN ($1,$2)`, ownerID, otherID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.review_event WHERE user_id IN ($1,$2)`, ownerID, otherID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.user_flashcard WHERE user_id IN ($1,$2)`, ownerID, otherID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck WHERE id=$1`, deck.ID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id=$1`, deck.ID)
	})
	detail, err := deckStore.GetDeck(context.Background(), ownerID, deck.ID)
	if err != nil || len(detail.Cards) != 1 {
		t.Fatalf("get deck: %+v %v", detail, err)
	}
	dcID, cardID := detail.Cards[0].ID, detail.Cards[0].Card.ID

	now := time.Now().UTC().Truncate(time.Millisecond)
	pushBody := fmt.Sprintf(`{"items":[
		{"clientMutationId":"att/1","deckCardId":%q,"result":"remembered","hints":[],"contentVersion":"v1","elapsedMs":1800,"answeredAt":%q},
		{"clientMutationId":"att/2","deckCardId":%q,"result":"correct","hints":[],"contentVersion":"v1","elapsedMs":900,"answeredAt":%q},
		{"clientMutationId":"att/3","deckCardId":%q,"result":"typedCorrect","hints":["reading"],"contentVersion":"v1","elapsedMs":2500,"answeredAt":%q}
	]}`, dcID, now.Add(-3*time.Minute).Format(time.RFC3339Nano),
		dcID, now.Add(-2*time.Minute).Format(time.RFC3339Nano),
		dcID, now.Add(-1*time.Minute).Format(time.RFC3339Nano))

	rr := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/attempts:batch", pushBody, true)
	if rr.Code != http.StatusOK {
		t.Fatalf("push attempts status=%d body=%s", rr.Code, rr.Body.String())
	}
	var pushResp struct {
		Results []flashcardreview.ReviewAttemptBatchResult `json:"results"`
	}
	if err := json.Unmarshal(rr.Body.Bytes(), &pushResp); err != nil || len(pushResp.Results) != 3 {
		t.Fatalf("decode push attempts: %+v err=%v", pushResp, err)
	}
	for i, r := range pushResp.Results {
		if !r.OK || r.Status != "applied" || r.ServerSeq <= 0 {
			t.Fatalf("attempt %d unexpected result: %+v", i, r)
		}
		if i > 0 && r.ServerSeq <= pushResp.Results[i-1].ServerSeq {
			t.Fatalf("serverSeq not monotonic: %+v", pushResp.Results)
		}
	}
	// Only selfRecall ("remembered") updates user_flashcard once.
	var reps int
	if err := db.QueryRow(context.Background(), `SELECT repetitions FROM learning.user_flashcard WHERE user_id=$1 AND card_id=$2`, ownerID, cardID).Scan(&reps); err != nil || reps != 1 {
		t.Fatalf("user_flashcard reps=%d err=%v, want 1", reps, err)
	}

	// Replay exact same batch -> duplicate, same serverSeq, reps still 1.
	rrDup := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/attempts:batch", pushBody, true)
	var dupResp struct {
		Results []flashcardreview.ReviewAttemptBatchResult `json:"results"`
	}
	if err := json.Unmarshal(rrDup.Body.Bytes(), &dupResp); err != nil || len(dupResp.Results) != 3 {
		t.Fatalf("decode duplicate attempts: %+v err=%v", dupResp, err)
	}
	for i, r := range dupResp.Results {
		if !r.OK || r.Status != "duplicate" || r.ServerSeq != pushResp.Results[i].ServerSeq {
			t.Fatalf("duplicate attempt %d: got %+v want seq %d", i, r, pushResp.Results[i].ServerSeq)
		}
	}

	// Offline device pushes an attempt dated 3 days ago -> still gets a NEW higher serverSeq!
	seqBeforeLate := pushResp.Results[2].ServerSeq
	lateBody := fmt.Sprintf(`{"items":[{"clientMutationId":"att/late","deckCardId":%q,"result":"needsReview","hints":[],"contentVersion":"v1","answeredAt":%q}]}`,
		dcID, now.Add(-72*time.Hour).Format(time.RFC3339Nano))
	rrLate := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/attempts:batch", lateBody, true)
	var lateResp struct {
		Results []flashcardreview.ReviewAttemptBatchResult `json:"results"`
	}
	if err := json.Unmarshal(rrLate.Body.Bytes(), &lateResp); err != nil || len(lateResp.Results) != 1 || !lateResp.Results[0].OK || lateResp.Results[0].Status != "superseded" || lateResp.Results[0].ServerSeq <= seqBeforeLate {
		t.Fatalf("late attempt result=%+v err=%v prevSeq=%d", lateResp, err, seqBeforeLate)
	}

	// Pull with pagination from afterSeq=0, limit=2 -> gets first 2, hasMore=true, then remaining 2 including backdated attempt!
	rrPull1 := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/reviews/attempts?afterSeq=0&limit=2", "", false)
	if rrPull1.Code != http.StatusOK {
		t.Fatalf("pull attempts page 1 status=%d body=%s", rrPull1.Code, rrPull1.Body.String())
	}
	var pull1 flashcardreview.PullAttemptsResponse
	if err := json.Unmarshal(rrPull1.Body.Bytes(), &pull1); err != nil || len(pull1.Items) != 2 || !pull1.HasMore {
		t.Fatalf("pull page 1: %+v err=%v", pull1, err)
	}
	rrPull2 := audit159Wave7Request(t, router, ownerToken, http.MethodGet, fmt.Sprintf("/api/flashcards/reviews/attempts?afterSeq=%d&limit=10", pull1.LastSeq), "", false)
	var pull2 flashcardreview.PullAttemptsResponse
	if err := json.Unmarshal(rrPull2.Body.Bytes(), &pull2); err != nil || len(pull2.Items) != 2 || pull2.HasMore || pull2.Items[1].ClientMutationID != "att/late" {
		t.Fatalf("pull page 2: %+v err=%v", pull2, err)
	}

	// Other user sees zero of owner's attempts and cannot push against owner's private card.
	rrOtherPull := audit159Wave7Request(t, router, otherToken, http.MethodGet, "/api/flashcards/reviews/attempts?afterSeq=0&limit=50", "", false)
	var otherPull flashcardreview.PullAttemptsResponse
	if err := json.Unmarshal(rrOtherPull.Body.Bytes(), &otherPull); err != nil || len(otherPull.Items) != 0 {
		t.Fatalf("other user leaked attempts: %+v err=%v", otherPull, err)
	}
	rrOtherPush := audit159Wave7Request(t, router, otherToken, http.MethodPost, "/api/flashcards/reviews/attempts:batch", lateBody, true)
	var otherPush struct {
		Results []flashcardreview.ReviewAttemptBatchResult `json:"results"`
	}
	if err := json.Unmarshal(rrOtherPush.Body.Bytes(), &otherPush); err != nil || len(otherPush.Results) != 1 || otherPush.Results[0].OK || otherPush.Results[0].Status != "not_found" {
		t.Fatalf("other user push should be not_found: %+v err=%v", otherPush, err)
	}
}

func TestSyncDeckIdempotentUpsertCardMergeTombstonesAndPullDelta(t *testing.T) {
	db := testPool(t)
	router, ownerID, ownerToken := audit159Wave7Router(t, db)
	otherID := newUUID(t)
	seedActiveUser(t, db, otherID, "Other deck sync learner", fmt.Sprintf("decksync-other-%s@example.test", otherID), "")
	otherToken := createLearnerSession(t, session.NewStore(db), otherID)

	deckA := uuid.NewString()
	deckBDevice2 := uuid.NewString()
	card1ID := uuid.NewString()
	card2ID := uuid.NewString()
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.user_flashcard WHERE user_id IN ($1,$2)`, ownerID, otherID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck_card WHERE deck_id IN (SELECT id FROM learning.deck WHERE owner_user_id IN ($1,$2))`, ownerID, otherID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id IN (SELECT id FROM learning.deck WHERE owner_user_id IN ($1,$2))`, ownerID, otherID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck WHERE owner_user_id IN ($1,$2)`, ownerID, otherID)
	})

	t0 := time.Now().UTC().Truncate(time.Millisecond)
	body1 := fmt.Sprintf(`{
		"clientMutationId":"m-1",
		"clientDeckKey":"dictionary-saved",
		"titleVi":"Đã lưu từ từ điển",
		"direction":"jp_to_vn",
		"visibility":"private",
		"updatedAt":%q,
		"cards":[
			{"deckCardId":%q,"clientCardKey":"dict:1","frontText":"確認","backText":"xác nhận","reading":"かくにん","note":"ghi chú 1","position":0,"updatedAt":%q}
		]
	}`, t0.Format(time.RFC3339Nano), card1ID, t0.Format(time.RFC3339Nano))

	// Anonymous -> 401; missing CSRF -> 403.
	if code := audit159Wave7Request(t, router, "", http.MethodPut, "/api/flashcards/sync/decks/"+deckA, body1, true).Code; code != http.StatusUnauthorized {
		t.Fatalf("anon PUT sync deck=%d; want 401", code)
	}
	if code := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckA, body1, false).Code; code != http.StatusForbidden {
		t.Fatalf("untrusted origin PUT sync deck=%d; want 403", code)
	}

	// Push twice -> idempotent, preserves client deckId and deckCardId and note.
	var snap1 flashcarddeck.DeckSyncSnapshot
	for attempt := 1; attempt <= 2; attempt++ {
		rr := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckA, body1, true)
		if rr.Code != http.StatusOK {
			t.Fatalf("PUT sync deck attempt %d status=%d body=%s", attempt, rr.Code, rr.Body.String())
		}
		if err := json.Unmarshal(rr.Body.Bytes(), &snap1); err != nil {
			t.Fatalf("decode snap1: %v", err)
		}
		if snap1.ID != deckA || len(snap1.Cards) != 1 || snap1.Cards[0].DeckCardID != card1ID || snap1.Cards[0].Note == nil || *snap1.Cards[0].Note != "ghi chú 1" {
			t.Fatalf("unexpected snap1 on attempt %d: %+v", attempt, snap1)
		}
	}

	// Device 2 pushes card 2 with a different local UUID but same clientDeckKey="dictionary-saved":
	// must merge into deckA AND preserve card 1 untouched!
	t1 := t0.Add(2 * time.Second)
	bodyDevice2 := fmt.Sprintf(`{
		"clientMutationId":"m-2",
		"clientDeckKey":"dictionary-saved",
		"titleVi":"Đã lưu từ từ điển",
		"direction":"jp_to_vn",
		"updatedAt":%q,
		"cards":[
			{"deckCardId":%q,"clientCardKey":"dict:2","frontText":"承認","backText":"phê duyệt","reading":"しょうにん","position":1,"updatedAt":%q}
		]
	}`, t1.Format(time.RFC3339Nano), card2ID, t1.Format(time.RFC3339Nano))
	rrMerge := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckBDevice2, bodyDevice2, true)
	if rrMerge.Code != http.StatusOK {
		t.Fatalf("device2 merge status=%d body=%s", rrMerge.Code, rrMerge.Body.String())
	}
	var merged flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrMerge.Body.Bytes(), &merged); err != nil {
		t.Fatal(err)
	}
	if merged.ID != deckA || len(merged.Cards) != 2 {
		t.Fatalf("expected merge into %s with 2 cards, got id=%s len=%d cards=%+v", deckA, merged.ID, len(merged.Cards), merged.Cards)
	}

	// Tombstone card 1 explicitly.
	t2 := t1.Add(2 * time.Second)
	bodyTombstone := fmt.Sprintf(`{
		"titleVi":"Đã lưu từ từ điển",
		"updatedAt":%q,
		"cards":[
			{"deckCardId":%q,"frontText":"確認","backText":"xác nhận","updatedAt":%q,"deletedAt":%q}
		]
	}`, t2.Format(time.RFC3339Nano), card1ID, t2.Format(time.RFC3339Nano), t2.Format(time.RFC3339Nano))
	rrTomb := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckA, bodyTombstone, true)
	if rrTomb.Code != http.StatusOK {
		t.Fatalf("tombstone status=%d body=%s", rrTomb.Code, rrTomb.Body.String())
	}

	// Pull delta from cursor="" -> returns deckA with card2 active and card1 tombstoned (deletedAt != nil).
	rrPull := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/sync/changes?cursor=&limit=50", "", false)
	if rrPull.Code != http.StatusOK {
		t.Fatalf("pull changes status=%d body=%s", rrPull.Code, rrPull.Body.String())
	}
	var delta flashcarddeck.SyncChangesResponse
	if err := json.Unmarshal(rrPull.Body.Bytes(), &delta); err != nil || len(delta.Decks) != 1 || delta.HasMore || delta.NextCursor == "" {
		t.Fatalf("pull delta unexpected: %+v err=%v", delta, err)
	}
	var foundActive, foundDeleted bool
	for _, c := range delta.Decks[0].Cards {
		if c.DeckCardID == card2ID && c.DeletedAt == nil {
			foundActive = true
		}
		if c.DeckCardID == card1ID && c.DeletedAt != nil {
			foundDeleted = true
		}
	}
	if !foundActive || !foundDeleted {
		t.Fatalf("expected card2 active & card1 tombstoned, got %+v", delta.Decks[0].Cards)
	}

	// Pulling again with nextCursor returns 0 changes.
	rrEmpty := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/sync/changes?cursor="+delta.NextCursor+"&limit=50", "", false)
	var deltaEmpty flashcarddeck.SyncChangesResponse
	if err := json.Unmarshal(rrEmpty.Body.Bytes(), &deltaEmpty); err != nil || len(deltaEmpty.Decks) != 0 {
		t.Fatalf("expected empty delta at watermark, got %+v err=%v", deltaEmpty, err)
	}

	// Foreign user cannot overwrite owner's deck (403) and sees 0 decks in pull changes.
	if code := audit159Wave7Request(t, router, otherToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckA, body1, true).Code; code != http.StatusForbidden {
		t.Fatalf("foreign PUT sync deck status=%d; want 403", code)
	}
	rrOtherPull := audit159Wave7Request(t, router, otherToken, http.MethodGet, "/api/flashcards/sync/changes?cursor=&limit=50", "", false)
	var otherDelta flashcarddeck.SyncChangesResponse
	if err := json.Unmarshal(rrOtherPull.Body.Bytes(), &otherDelta); err != nil || len(otherDelta.Decks) != 0 {
		t.Fatalf("other user leaked owner deck in sync/changes: %+v err=%v", otherDelta, err)
	}
}

func TestSyncDeckOfflineSequentialPastTimestampsEditWinsAndPartialPreservation(t *testing.T) {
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

	// Sequential offline past timestamps (all < serverNow): t0 < t1 < t2 < t3.
	now := time.Now().UTC().Truncate(time.Millisecond)
	t0 := now.Add(-10 * time.Minute)
	t1 := now.Add(-5 * time.Minute)
	t2 := now.Add(-4 * time.Minute)
	t3 := now.Add(-2 * time.Minute)

	// 1. Initial offline creation at t0 with visibility="public", direction="vn_to_jp".
	push0 := fmt.Sprintf(`{
		"titleVi":"Offline v0","direction":"vn_to_jp","visibility":"public","updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"案","backText":"v0","position":0,"updatedAt":%q}]
	}`, t0.Format(time.RFC3339Nano), cardID, t0.Format(time.RFC3339Nano))
	rr0 := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, push0, true)
	if rr0.Code != http.StatusOK {
		t.Fatalf("push0 status=%d body=%s", rr0.Code, rr0.Body.String())
	}

	// 2. Sequential offline edit at t1 (< serverNow!) omitting direction/visibility:
	//    must apply card & title edit AND preserve visibility="public", direction="vn_to_jp".
	push1 := fmt.Sprintf(`{
		"titleVi":"Offline v1","updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"案","backText":"v1","position":0,"updatedAt":%q}]
	}`, t1.Format(time.RFC3339Nano), cardID, t1.Format(time.RFC3339Nano))
	rr1 := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, push1, true)
	var snap1 flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rr1.Body.Bytes(), &snap1); err != nil {
		t.Fatal(err)
	}
	if snap1.TitleVi != "Offline v1" || snap1.Visibility != "public" || snap1.Direction != "vn_to_jp" || len(snap1.Cards) != 1 || snap1.Cards[0].BackText != "v1" {
		t.Fatalf("sequential offline push1 dropped or clobbered fields: %+v", snap1)
	}

	// 3. Stale push (t0 - 1m) must be ignored AND must not bump deck.updatedAt watermark.
	staleTs := t0.Add(-time.Minute)
	pushStale := fmt.Sprintf(`{
		"titleVi":"Stale title","updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"案","backText":"stale","position":0,"updatedAt":%q}]
	}`, staleTs.Format(time.RFC3339Nano), cardID, staleTs.Format(time.RFC3339Nano))
	rrStale := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, pushStale, true)
	var snapStale flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrStale.Body.Bytes(), &snapStale); err != nil {
		t.Fatal(err)
	}
	if snapStale.TitleVi != "Offline v1" || snapStale.Cards[0].BackText != "v1" || !snapStale.UpdatedAt.Equal(snap1.UpdatedAt) {
		t.Fatalf("stale push mutated deck or bumped watermark: before=%s after=%+v", snap1.UpdatedAt, snapStale)
	}

	// 4. Tombstone card at t2, then edit-wins resurrection at t3 (> t2, still < serverNow).
	pushTomb := fmt.Sprintf(`{
		"titleVi":"Offline v1","updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"案","backText":"v1","updatedAt":%q,"deletedAt":%q}]
	}`, t2.Format(time.RFC3339Nano), cardID, t2.Format(time.RFC3339Nano), t2.Format(time.RFC3339Nano))
	rrTomb := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, pushTomb, true)
	var snapTomb flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrTomb.Body.Bytes(), &snapTomb); err != nil || len(snapTomb.Cards) != 1 || snapTomb.Cards[0].DeletedAt == nil {
		t.Fatalf("expected tombstoned card at t2: %+v err=%v", snapTomb, err)
	}

	pushResurrect := fmt.Sprintf(`{
		"titleVi":"Offline v1","updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"案","backText":"resurrected","position":0,"updatedAt":%q}]
	}`, t3.Format(time.RFC3339Nano), cardID, t3.Format(time.RFC3339Nano))
	rrRes := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, pushResurrect, true)
	var snapRes flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrRes.Body.Bytes(), &snapRes); err != nil || len(snapRes.Cards) != 1 || snapRes.Cards[0].DeletedAt != nil || snapRes.Cards[0].BackText != "resurrected" {
		t.Fatalf("edit-wins resurrection failed: %+v err=%v", snapRes, err)
	}

	// 5. Future clock-skew (+2h) is clamped to <= serverNow + 60s so it cannot lock the card permanently.
	futureTs := now.Add(2 * time.Hour)
	pushFuture := fmt.Sprintf(`{
		"titleVi":"Future skew","updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"案","backText":"skewed","position":0,"updatedAt":%q}]
	}`, futureTs.Format(time.RFC3339Nano), cardID, futureTs.Format(time.RFC3339Nano))
	rrFuture := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, pushFuture, true)
	if rrFuture.Code != http.StatusOK {
		t.Fatalf("future skew status=%d body=%s", rrFuture.Code, rrFuture.Body.String())
	}
	var storedClientUpdated time.Time
	if err := db.QueryRow(context.Background(), `SELECT client_updated_at FROM learning.deck_card WHERE id=$1`, cardID).Scan(&storedClientUpdated); err != nil {
		t.Fatal(err)
	}
	if storedClientUpdated.After(time.Now().UTC().Add(65 * time.Second)) {
		t.Fatalf("future clock skew was not clamped to +60s: stored=%s", storedClientUpdated)
	}
}

func TestWebSingleReviewMirrorsIntoAttemptsPullAndContentCardUpdatesDelta(t *testing.T) {
	db := testPool(t)
	router, ownerID, ownerToken := audit159Wave7Router(t, db)
	deckID, userCardID := audit159Wave7SeedCard(t, db, ownerID, "mirror", false)
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.client_review_attempt WHERE user_id=$1`, ownerID)
	})

	// 1. Web single review mirrors into GET /api/flashcards/reviews/attempts.
	rrRev := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/"+userCardID, `{"rating":"good"}`, true)
	if rrRev.Code != http.StatusOK {
		t.Fatalf("single review status=%d body=%s", rrRev.Code, rrRev.Body.String())
	}
	rrPullAtt := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/reviews/attempts?afterSeq=0&limit=10", "", false)
	var pulled flashcardreview.PullAttemptsResponse
	if err := json.Unmarshal(rrPullAtt.Body.Bytes(), &pulled); err != nil || len(pulled.Items) != 1 || pulled.Items[0].Skill != "selfRecall" || pulled.Items[0].Result != "remembered" {
		t.Fatalf("web single review did not mirror into attempts pull: %+v err=%v", pulled, err)
	}

	// 2. Establish watermark cursor, then add a card via CreateCardFromContent -> must appear in next delta pull.
	rrInit := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/sync/changes?cursor=&limit=50", "", false)
	var initDelta flashcarddeck.SyncChangesResponse
	if err := json.Unmarshal(rrInit.Body.Bytes(), &initDelta); err != nil || initDelta.NextCursor == "" {
		t.Fatalf("initial delta: %+v err=%v", initDelta, err)
	}

	lexID := newUUID(t)
	if _, err := db.Exec(context.Background(), `INSERT INTO content.lexeme (id,headword,jlpt_level,status,created_at,updated_at) VALUES ($1,'追加','N3','active',NOW(),NOW())`, lexID); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id=$1`, deckID)
		_, _ = db.Exec(context.Background(), `DELETE FROM content.lexeme WHERE id=$1`, lexID)
	})
	if _, err := flashcarddeck.NewStore(db).CreateCardFromContent(context.Background(), flashcarddeck.CreateCardFromContentInput{
		UserID: ownerID, DeckID: deckID, SourceType: "lexeme", SourceID: lexID, FrontText: "追加", BackText: "thêm vào",
	}); err != nil {
		t.Fatalf("CreateCardFromContent: %v", err)
	}

	rrNext := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/sync/changes?cursor="+initDelta.NextCursor+"&limit=50", "", false)
	var nextDelta flashcarddeck.SyncChangesResponse
	if err := json.Unmarshal(rrNext.Body.Bytes(), &nextDelta); err != nil || len(nextDelta.Decks) != 1 || len(nextDelta.Decks[0].Cards) != 2 {
		t.Fatalf("CreateCardFromContent did not surface in delta sync: %+v err=%v", nextDelta, err)
	}
}

func TestSyncDeckIdempotentWatermarkEditWinsResurrectionPositionNormalizationAndPrivacy(t *testing.T) {
	db := testPool(t)
	router, ownerID, ownerToken := audit159Wave7Router(t, db)
	otherID := newUUID(t)
	seedActiveUser(t, db, otherID, "Other Author", "other-author-"+otherID+"@example.test", "sub-other-author-"+otherID)
	otherToken, err := session.NewStore(db).CreateLearnerSession(context.Background(), otherID, "test", "127.0.0.1", time.Now().Add(time.Hour))
	if err != nil {
		t.Fatal(err)
	}
	deckID := newUUID(t)
	dc1 := newUUID(t)
	dc2 := newUUID(t)
	pubDeckID := newUUID(t)
	pubDC := newUUID(t)
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.client_review_attempt WHERE user_id IN ($1, $2)`, ownerID, otherID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.review_event WHERE user_id IN ($1, $2)`, ownerID, otherID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.user_flashcard WHERE user_id IN ($1, $2)`, ownerID, otherID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck_card WHERE deck_id IN ($1, $2)`, deckID, pubDeckID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id IN ($1, $2)`, deckID, pubDeckID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.deck WHERE id IN ($1, $2)`, deckID, pubDeckID)
		_, _ = db.Exec(context.Background(), `DELETE FROM auth.session WHERE user_id=$1`, otherID)
		_, _ = db.Exec(context.Background(), `DELETE FROM profile.user_profile WHERE id=$1`, otherID)
	})

	t0 := time.Now().UTC().Add(-10 * time.Minute).Truncate(time.Second)
	t1 := t0.Add(2 * time.Minute)
	t2 := t1.Add(2 * time.Minute)

	// 1. Create deck with 2 cards at t0, then retry identically -> deck.updated_at watermark MUST NOT bump.
	createBody := fmt.Sprintf(`{
		"titleVi":"Watermark Deck","direction":"jaToVi","visibility":"private",
		"updatedAt":%q,
		"cards":[
			{"deckCardId":%q,"frontText":"甲","backText":"A","position":0,"updatedAt":%q},
			{"deckCardId":%q,"frontText":"乙","backText":"B","position":1,"updatedAt":%q}
		]
	}`, t0.Format(time.RFC3339), dc1, t0.Format(time.RFC3339), dc2, t0.Format(time.RFC3339))
	rr1 := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, createBody, true)
	if rr1.Code != http.StatusOK {
		t.Fatalf("create status=%d body=%s", rr1.Code, rr1.Body.String())
	}
	var snap1 flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rr1.Body.Bytes(), &snap1); err != nil {
		t.Fatal(err)
	}
	time.Sleep(15 * time.Millisecond)
	rrRetry := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, createBody, true)
	if rrRetry.Code != http.StatusOK {
		t.Fatalf("retry status=%d body=%s", rrRetry.Code, rrRetry.Body.String())
	}
	var snapRetry flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrRetry.Body.Bytes(), &snapRetry); err != nil {
		t.Fatal(err)
	}
	if !snapRetry.UpdatedAt.Equal(snap1.UpdatedAt) {
		t.Fatalf("identical retry bumped watermark: before=%v after=%v", snap1.UpdatedAt, snapRetry.UpdatedAt)
	}

	// 2. Tombstone dc1 (position 0) at t1 -> dc2 must normalize to position 0.
	tombBody := fmt.Sprintf(`{
		"titleVi":"Watermark Deck","updatedAt":%q,
		"cards":[{"deckCardId":%q,"deletedAt":%q,"updatedAt":%q}]
	}`, t1.Format(time.RFC3339), dc1, t1.Format(time.RFC3339), t1.Format(time.RFC3339))
	rrTomb := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, tombBody, true)
	if rrTomb.Code != http.StatusOK {
		t.Fatalf("tombstone status=%d body=%s", rrTomb.Code, rrTomb.Body.String())
	}
	var snapTomb flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrTomb.Body.Bytes(), &snapTomb); err != nil {
		t.Fatal(err)
	}
	for _, c := range snapTomb.Cards {
		if c.DeckCardID == dc2 && c.Position != 0 {
			t.Fatalf("remaining active card dc2 position=%d, want 0 after tombstoning dc1", c.Position)
		}
	}

	// 3. Equal-timestamp active update on tombstoned dc1 (t1 == t1) MUST NOT resurrect it.
	eqResBody := fmt.Sprintf(`{
		"titleVi":"Watermark Deck","updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"甲(eq)","backText":"A(eq)","position":1,"updatedAt":%q}]
	}`, t1.Format(time.RFC3339), dc1, t1.Format(time.RFC3339))
	rrEq := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, eqResBody, true)
	var snapEq flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrEq.Body.Bytes(), &snapEq); err != nil {
		t.Fatal(err)
	}
	for _, c := range snapEq.Cards {
		if c.DeckCardID == dc1 && c.DeletedAt == nil {
			t.Fatalf("equal-timestamp active card resurrected tombstoned dc1: %+v", c)
		}
	}

	// 4. Archive deck at t1, verify equal-timestamp active deck does NOT resurrect,
	//    then resurrect via newer active card at t2 (edit-wins), then retry archive at t1 -> MUST stay active!
	archBody := fmt.Sprintf(`{"titleVi":"Watermark Deck","deletedAt":%q,"updatedAt":%q,"cards":[]}`, t1.Format(time.RFC3339), t1.Format(time.RFC3339))
	rrArch := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, archBody, true)
	var snapArch flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrArch.Body.Bytes(), &snapArch); err != nil || snapArch.Status != "archived" {
		t.Fatalf("archive failed: %+v err=%v", snapArch, err)
	}
	eqDeckBody := fmt.Sprintf(`{"titleVi":"Watermark Deck","updatedAt":%q,"cards":[]}`, t1.Format(time.RFC3339))
	rrEqDeck := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, eqDeckBody, true)
	var snapEqDeck flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrEqDeck.Body.Bytes(), &snapEqDeck); err != nil || snapEqDeck.Status != "archived" {
		t.Fatalf("equal-timestamp deck update resurrected archived deck: %+v", snapEqDeck)
	}
	// Edit-wins resurrection: deck updatedAt is still t1, active card updatedAt is t2 > t1.
	editWinsBody := fmt.Sprintf(`{
		"titleVi":"Watermark Deck","updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"乙(win)","backText":"B(win)","position":0,"updatedAt":%q}]
	}`, t1.Format(time.RFC3339), dc2, t2.Format(time.RFC3339))
	rrEW := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, editWinsBody, true)
	var snapEW flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrEW.Body.Bytes(), &snapEW); err != nil || snapEW.Status != "active" {
		t.Fatalf("edit-wins did not resurrect deck: %+v err=%v", snapEW, err)
	}
	// Replay old archive at t1 -> client_updated_at was advanced to t2, so deck MUST stay active!
	rrReArch := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, archBody, true)
	var snapReArch flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrReArch.Body.Bytes(), &snapReArch); err != nil || snapReArch.Status != "active" {
		t.Fatalf("stale archive retry re-archived edit-wins deck: %+v err=%v", snapReArch, err)
	}

	// 5. Key length validation returns 400 (not 500).
	longKey := strings.Repeat("k", 129)
	rrLong := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID,
		fmt.Sprintf(`{"titleVi":"X","clientDeckKey":%q,"cards":[]}`, longKey), true)
	if rrLong.Code != http.StatusBadRequest {
		t.Fatalf("overlong clientDeckKey status=%d, want 400 body=%s", rrLong.Code, rrLong.Body.String())
	}

	// 6. Foreign public deck author's clientCardKey MUST NOT leak in PullReviewAttempts.
	pubBody := fmt.Sprintf(`{
		"titleVi":"Public Deck","visibility":"public","clientDeckKey":"author-secret-deck-key",
		"cards":[{"deckCardId":%q,"clientCardKey":"author-secret-card-key","frontText":"公","backText":"public","position":0}]
	}`, pubDC)
	rrPub := audit159Wave7Request(t, router, otherToken, http.MethodPut, "/api/flashcards/sync/decks/"+pubDeckID, pubBody, true)
	if rrPub.Code != http.StatusOK {
		t.Fatalf("create public deck status=%d body=%s", rrPub.Code, rrPub.Body.String())
	}
	rrAtt := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/attempts:batch",
		fmt.Sprintf(`{"items":[{"clientMutationId":"pub-att-1","deckCardId":%q,"skill":"selfRecall","result":"remembered"}]}`, pubDC), true)
	if rrAtt.Code != http.StatusOK {
		t.Fatalf("attempt on public card status=%d body=%s", rrAtt.Code, rrAtt.Body.String())
	}
	rrPull := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/reviews/attempts?afterSeq=0&limit=10", "", false)
	var pulled flashcardreview.PullAttemptsResponse
	if err := json.Unmarshal(rrPull.Body.Bytes(), &pulled); err != nil || len(pulled.Items) != 1 {
		t.Fatalf("pull public attempt: %+v err=%v", pulled, err)
	}
	if pulled.Items[0].ClientDeckKey != nil || pulled.Items[0].ClientCardKey != nil {
		t.Fatalf("leaked foreign author keys in PullReviewAttempts: deckKey=%v cardKey=%v", pulled.Items[0].ClientDeckKey, pulled.Items[0].ClientCardKey)
	}

	// 7. Foreign viewer reading public deck via GET /api/flashcards/decks and GET /api/flashcards/decks/{id}
	//    MUST NOT see the author's private clientDeckKey.
	rrPubGet := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/decks/"+pubDeckID, "", false)
	if rrPubGet.Code != http.StatusOK {
		t.Fatalf("GET foreign public deck status=%d body=%s", rrPubGet.Code, rrPubGet.Body.String())
	}
	if strings.Contains(rrPubGet.Body.String(), "author-secret-deck-key") {
		t.Fatalf("GET public deck leaked foreign author clientDeckKey: %s", rrPubGet.Body.String())
	}
	rrPubList := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/decks?limit=50", "", false)
	if rrPubList.Code != http.StatusOK {
		t.Fatalf("LIST decks status=%d body=%s", rrPubList.Code, rrPubList.Body.String())
	}
	if strings.Contains(rrPubList.Body.String(), "author-secret-deck-key") {
		t.Fatalf("LIST decks leaked foreign author clientDeckKey: %s", rrPubList.Body.String())
	}

	// 8. Swift UUID().uuidString emits UPPERCASE UUIDs: UpsertSyncDeck retries/updates with uppercase
	//    deckId & deckCardId must canonicalize cleanly (no 500 PK violation) and reject mixed-case duplicates with 400.
	upperDeckID := strings.ToUpper(deckID)
	upperDC2 := strings.ToUpper(dc2)
	t3 := t2.Add(2 * time.Minute)
	upperBody := fmt.Sprintf(`{
		"titleVi":"Watermark Deck","updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"乙(upper)","backText":"B(upper)","position":0,"updatedAt":%q}]
	}`, t3.Format(time.RFC3339), upperDC2, t3.Format(time.RFC3339))
	rrUp1 := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+upperDeckID, upperBody, true)
	if rrUp1.Code != http.StatusOK {
		t.Fatalf("uppercase sync PUT #1 status=%d body=%s", rrUp1.Code, rrUp1.Body.String())
	}
	var snapUp1 flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrUp1.Body.Bytes(), &snapUp1); err != nil {
		t.Fatal(err)
	}
	time.Sleep(15 * time.Millisecond)
	rrUp2 := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+upperDeckID, upperBody, true)
	if rrUp2.Code != http.StatusOK {
		t.Fatalf("uppercase sync PUT retry #2 status=%d body=%s", rrUp2.Code, rrUp2.Body.String())
	}
	var snapUp2 flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrUp2.Body.Bytes(), &snapUp2); err != nil {
		t.Fatal(err)
	}
	if !snapUp2.UpdatedAt.Equal(snapUp1.UpdatedAt) {
		t.Fatalf("uppercase identical retry bumped watermark: before=%v after=%v", snapUp1.UpdatedAt, snapUp2.UpdatedAt)
	}
	mixedDupBody := fmt.Sprintf(`{
		"titleVi":"Watermark Deck","updatedAt":%q,
		"cards":[
			{"deckCardId":%q,"frontText":"a","backText":"b","position":0,"updatedAt":%q},
			{"deckCardId":%q,"frontText":"c","backText":"d","position":1,"updatedAt":%q}
		]
	}`, t3.Format(time.RFC3339), dc2, t3.Format(time.RFC3339), upperDC2, t3.Format(time.RFC3339))
	rrMixed := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+upperDeckID, mixedDupBody, true)
	if rrMixed.Code != http.StatusBadRequest {
		t.Fatalf("mixed-case duplicate deckCardId status=%d, want 400 body=%s", rrMixed.Code, rrMixed.Body.String())
	}

	// 9. Deleting a deck at t5 while sending an active card edited at t4 (t3 < t4 < t5) MUST archive the deck
	//    (only active card edits strictly newer than the deletion timestamp itself beat a deck delete).
	t4 := t3.Add(1 * time.Minute)
	t5 := t4.Add(1 * time.Minute)
	delWithOlderCardBody := fmt.Sprintf(`{
		"titleVi":"Watermark Deck","deletedAt":%q,"updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"乙(before-del)","backText":"B(before-del)","position":0,"updatedAt":%q}]
	}`, t5.Format(time.RFC3339), t5.Format(time.RFC3339), dc2, t4.Format(time.RFC3339))
	rrDelOlder := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, delWithOlderCardBody, true)
	if rrDelOlder.Code != http.StatusOK {
		t.Fatalf("delete with older card status=%d body=%s", rrDelOlder.Code, rrDelOlder.Body.String())
	}
	var snapDelOlder flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrDelOlder.Body.Bytes(), &snapDelOlder); err != nil {
		t.Fatal(err)
	}
	if snapDelOlder.Status != "archived" {
		t.Fatalf("deck delete at t5 with older active card at t4 did not archive: status=%s", snapDelOlder.Status)
	}

	// 10. Uppercase owned primaryImageAssetId must canonicalize cleanly without 403 or spurious imageChanged.
	assetID := newUUID(t)
	if _, err := db.Exec(context.Background(), `INSERT INTO media.asset (id,owner_user_id,provider,object_key,mime_type,byte_size,status,rights_status,created_at,updated_at)
		VALUES ($1,$2,'local','local/test-upper.png','image/png',128,'active','cleared',NOW(),NOW())`, assetID, ownerID); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.card_media_link WHERE asset_id=$1`, assetID)
		_, _ = db.Exec(context.Background(), `DELETE FROM media.asset WHERE id=$1`, assetID)
	})
	t6 := t5.Add(1 * time.Minute)
	imgBody := fmt.Sprintf(`{
		"titleVi":"Watermark Deck","updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"乙(img)","backText":"B(img)","position":0,"primaryImageAssetId":%q,"updatedAt":%q}]
	}`, t6.Format(time.RFC3339), dc2, strings.ToUpper(assetID), t6.Format(time.RFC3339))
	rrImg1 := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, imgBody, true)
	if rrImg1.Code != http.StatusOK {
		t.Fatalf("uppercase primaryImageAssetId PUT #1 status=%d body=%s", rrImg1.Code, rrImg1.Body.String())
	}
	var snapImg1 flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrImg1.Body.Bytes(), &snapImg1); err != nil {
		t.Fatal(err)
	}
	time.Sleep(15 * time.Millisecond)
	rrImg2 := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, imgBody, true)
	if rrImg2.Code != http.StatusOK {
		t.Fatalf("uppercase primaryImageAssetId retry status=%d body=%s", rrImg2.Code, rrImg2.Body.String())
	}
	var snapImg2 flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrImg2.Body.Bytes(), &snapImg2); err != nil {
		t.Fatal(err)
	}
	if !snapImg2.UpdatedAt.Equal(snapImg1.UpdatedAt) {
		t.Fatalf("uppercase primaryImageAssetId identical retry bumped watermark: before=%v after=%v", snapImg1.UpdatedAt, snapImg2.UpdatedAt)
	}
}
