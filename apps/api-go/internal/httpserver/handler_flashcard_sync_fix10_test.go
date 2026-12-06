package httpserver

import (
	"context"
	"encoding/binary"
	"encoding/json"
	"fmt"
	"math"
	"net/http"
	"os"
	"strings"
	"testing"
	"time"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/authz"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/exercisereview"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/flashcarddeck"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/flashcardreview"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/profile"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/session"
)

// Finding 2: A deck archived by admin takedown (report removal or admin deck rejection)
// must NEVER be reactivated or made public by learner sync.
func TestFix10AdminTakedownCannotBeReversedOrRepublishedByLearnerSync(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()

	authorID := newUUID(t)
	reporterID := newUUID(t)
	adminID := newUUID(t)
	seedActiveUser(t, db, authorID, "Flagged Sync Author", fmt.Sprintf("fix10-author-%s@example.test", authorID[:8]), "")
	seedActiveUser(t, db, reporterID, "Reporter Learner", fmt.Sprintf("fix10-reporter-%s@example.test", reporterID[:8]), "")
	seedAdminActor(t, db, adminID, fmt.Sprintf("fix10-mod-%s@example.test", adminID[:8]), "Moderator")
	grantAdminPermission(t, db, adminID, "admin.content.write")

	sessions := session.NewStore(db)
	authorToken := createLearnerSession(t, sessions, authorID)
	reporterToken := createLearnerSession(t, sessions, reporterID)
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
	cardID := uuid.NewString()
	deckID2 := uuid.NewString()
	cardID2 := uuid.NewString()
	secondDeviceDeckID := uuid.NewString()
	otherDeckID := uuid.NewString()
	otherCardID := uuid.NewString()

	t.Cleanup(func() {
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_sync_mutation WHERE user_id IN ($1,$2)`, authorID, reporterID)
		_, _ = db.Exec(ctx, `DELETE FROM ops.admin_audit_log WHERE target_type='ops.deck_report' AND lower(COALESCE(after->>'deckId','')) IN (lower($1),lower($2))`, deckID, deckID2)
		_, _ = db.Exec(ctx, `DELETE FROM ops.admin_audit_log WHERE target_type='learning.deck' AND lower(target_id) IN (lower($1),lower($2))`, deckID, deckID2)
		_, _ = db.Exec(ctx, `DELETE FROM ops.deck_report WHERE deck_id IN ($1,$2)`, deckID, deckID2)
		_, _ = db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE user_id IN ($1,$2)`, authorID, reporterID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_card WHERE deck_id IN ($1,$2,$3,$4)`, deckID, deckID2, secondDeviceDeckID, otherDeckID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id IN ($1,$2,$3,$4)`, deckID, deckID2, secondDeviceDeckID, otherDeckID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck WHERE id IN ($1,$2,$3,$4)`, deckID, deckID2, secondDeviceDeckID, otherDeckID)
		_, _ = db.Exec(ctx, `DELETE FROM auth.admin_session WHERE actor_id=$1`, adminID)
		_, _ = db.Exec(ctx, `DELETE FROM authz.admin_actor_role WHERE actor_id=$1`, adminID)
		_, _ = db.Exec(ctx, `DELETE FROM authz.admin_actor WHERE id=$1`, adminID)
		_, _ = db.Exec(ctx, `DELETE FROM auth.session WHERE user_id IN ($1,$2)`, authorID, reporterID)
		_, _ = db.Exec(ctx, `DELETE FROM profile.user_profile WHERE id IN ($1,$2)`, authorID, reporterID)
	})

	t0 := time.Now().UTC().Add(-5 * time.Minute).Truncate(time.Millisecond)
	createBody := fmt.Sprintf(`{
		"clientMutationId":"takedown-init-1",
		"clientDeckKey":"moderated-spam-key",
		"titleVi":"Spam Public Deck",
		"visibility":"public",
		"updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"宣伝","backText":"spam link","position":0,"updatedAt":%q}]
	}`, t0.Format(time.RFC3339Nano), cardID, t0.Format(time.RFC3339Nano))
	if rr := audit159Wave7Request(t, router, authorToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, createBody, true); rr.Code != http.StatusOK {
		t.Fatalf("create public sync deck status=%d body=%s", rr.Code, rr.Body.String())
	}
	if rr := audit159Wave7Request(t, router, authorToken, http.MethodPost, "/api/flashcards/decks/"+deckID+"/share", "", true); rr.Code != http.StatusOK {
		t.Fatalf("share deck status=%d body=%s", rr.Code, rr.Body.String())
	}

	// Reporter flags deck; admin removes it via POST /api/admin/flashcards/reports/{id}/review.
	if err := flashcarddeck.NewStore(db).ReportDeck(ctx, reporterID, deckID, "spam"); err != nil {
		t.Fatalf("report deck: %v", err)
	}
	var reportID string
	if err := db.QueryRow(ctx, `SELECT id::text FROM ops.deck_report WHERE deck_id=$1 AND reporter_user_id=$2`, deckID, reporterID).Scan(&reportID); err != nil {
		t.Fatalf("lookup report: %v", err)
	}
	// Execute admin moderation through the real router with admin cookie + trusted origin.
	runAdmin := func(path, body string) int {
		rec := audit159Wave7Request(t, http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			r.AddCookie(&http.Cookie{Name: "bjt_admin_session", Value: adminToken})
			router.ServeHTTP(w, r)
		}), "", http.MethodPost, path, body, true)
		return rec.Code
	}
	if code := runAdmin("/api/admin/flashcards/reports/"+reportID+"/review", `{"action":"remove","note":"confirmed spam"}`); code != http.StatusOK {
		t.Fatalf("admin report remove status=%d; want 200", code)
	}

	// Author attempts to revive and re-publish the removed deck with a newer timestamp and newer card edit.
	tNewer := time.Now().UTC().Add(30 * time.Second).Truncate(time.Millisecond)
	reviveBody := fmt.Sprintf(`{
		"clientMutationId":"takedown-revive-1",
		"titleVi":"Revived After Takedown",
		"visibility":"public",
		"updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"宣伝","backText":"still spam","position":0,"updatedAt":%q}]
	}`, tNewer.Format(time.RFC3339Nano), cardID, tNewer.Format(time.RFC3339Nano))
	rrRevive := audit159Wave7Request(t, router, authorToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, reviveBody, true)
	if rrRevive.Code != http.StatusOK {
		t.Fatalf("sync after takedown status=%d body=%s", rrRevive.Code, rrRevive.Body.String())
	}
	var snap flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrRevive.Body.Bytes(), &snap); err != nil {
		t.Fatalf("decode snapshot: %v", err)
	}
	var dbStatus, dbVisibility string
	var dbShareToken *string
	if err := db.QueryRow(ctx, `SELECT status, visibility, share_token FROM learning.deck WHERE id=$1`, deckID).Scan(&dbStatus, &dbVisibility, &dbShareToken); err != nil {
		t.Fatalf("query deck state: %v", err)
	}
	if snap.Status != "archived" || snap.Visibility != "private" || dbStatus != "archived" || dbVisibility != "private" || dbShareToken != nil {
		t.Fatalf("admin takedown reversed by learner sync: snap=(status=%s visibility=%s) db=(status=%s visibility=%s shareToken=%v)",
			snap.Status, snap.Visibility, dbStatus, dbVisibility, dbShareToken)
	}
	if got := audit159Wave7Request(t, router, reporterToken, http.MethodGet, "/api/flashcards/decks/"+deckID, "", false).Code; got != http.StatusNotFound {
		t.Fatalf("taken-down deck visible to other learner: status=%d, want 404", got)
	}

	// Simulate reporter account erasure cascading ops.deck_report (plus historical rows lacking admin_takedown_at):
	// surviving ops.admin_audit_log alone must STILL prevent learner sync from reactivating the removed deck.
	if _, err := db.Exec(ctx, `DELETE FROM ops.deck_report WHERE deck_id=$1`, deckID); err != nil {
		t.Fatalf("delete cascaded deck_report: %v", err)
	}
	_, _ = db.Exec(ctx, `UPDATE learning.deck SET admin_takedown_at=NULL WHERE id=$1`, deckID)
	tAfterErasure := tNewer.Add(30 * time.Second)
	reviveAfterErasure := fmt.Sprintf(`{
		"clientMutationId":"takedown-revive-after-erasure",
		"titleVi":"Revived After Reporter Erasure",
		"visibility":"public",
		"updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"宣伝","backText":"spam after erasure","position":0,"updatedAt":%q}]
	}`, tAfterErasure.Format(time.RFC3339Nano), cardID, tAfterErasure.Format(time.RFC3339Nano))
	rrErasure := audit159Wave7Request(t, router, authorToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, reviveAfterErasure, true)
	var snapErasure flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrErasure.Body.Bytes(), &snapErasure); err != nil {
		t.Fatalf("decode erasure snapshot: %v", err)
	}
	if snapErasure.Status != "archived" || snapErasure.Visibility != "private" {
		t.Fatalf("admin takedown reversed after reporter erasure: status=%s visibility=%s", snapErasure.Status, snapErasure.Visibility)
	}

	// Second device pushing a fresh UUID with the SAME clientDeckKey ("moderated-spam-key") must route
	// to the moderated deck and NEVER recreate an active/public deck under the new UUID.
	secondDeviceBody := fmt.Sprintf(`{
		"clientMutationId":"takedown-second-device-key",
		"clientDeckKey":"moderated-spam-key",
		"titleVi":"Recreated Via ClientDeckKey",
		"visibility":"public",
		"updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"宣伝","backText":"recreated spam","position":0,"updatedAt":%q}]
	}`, tAfterErasure.Add(10*time.Second).Format(time.RFC3339Nano), uuid.NewString(), tAfterErasure.Add(10*time.Second).Format(time.RFC3339Nano))
	rrSecondDevice := audit159Wave7Request(t, router, authorToken, http.MethodPut, "/api/flashcards/sync/decks/"+secondDeviceDeckID, secondDeviceBody, true)
	if rrSecondDevice.Code != http.StatusOK {
		t.Fatalf("second-device clientDeckKey PUT status=%d body=%s", rrSecondDevice.Code, rrSecondDevice.Body.String())
	}
	var snapSecondDevice flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrSecondDevice.Body.Bytes(), &snapSecondDevice); err != nil {
		t.Fatalf("decode second-device snapshot: %v", err)
	}
	var secondExists bool
	if err := db.QueryRow(ctx, `SELECT EXISTS (SELECT 1 FROM learning.deck WHERE id=$1)`, secondDeviceDeckID).Scan(&secondExists); err != nil {
		t.Fatal(err)
	}
	if secondExists || snapSecondDevice.ID != deckID || snapSecondDevice.Status != "archived" || snapSecondDevice.Visibility != "private" {
		t.Fatalf("second device recreated moderated clientDeckKey deck: secondExists=%v snap=%+v", secondExists, snapSecondDevice)
	}

	// Attaching the moderated clientDeckKey onto a different existing deck must also be rejected.
	initOther := fmt.Sprintf(`{
		"clientMutationId":"takedown-other-init",
		"titleVi":"Unkeyed Deck",
		"visibility":"private",
		"updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"別","backText":"other","position":0,"updatedAt":%q}]
	}`, t0.Format(time.RFC3339Nano), otherCardID, t0.Format(time.RFC3339Nano))
	if rr := audit159Wave7Request(t, router, authorToken, http.MethodPut, "/api/flashcards/sync/decks/"+otherDeckID, initOther, true); rr.Code != http.StatusOK {
		t.Fatalf("create unkeyed deck status=%d body=%s", rr.Code, rr.Body.String())
	}
	attachModeratedKey := fmt.Sprintf(`{
		"clientMutationId":"takedown-other-attach-key",
		"clientDeckKey":"moderated-spam-key",
		"titleVi":"Hijack Moderated Key",
		"visibility":"public",
		"updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"別","backText":"other","position":0,"updatedAt":%q}]
	}`, tAfterErasure.Add(20*time.Second).Format(time.RFC3339Nano), otherCardID, tAfterErasure.Add(20*time.Second).Format(time.RFC3339Nano))
	if rr := audit159Wave7Request(t, router, authorToken, http.MethodPut, "/api/flashcards/sync/decks/"+otherDeckID, attachModeratedKey, true); rr.Code != http.StatusBadRequest {
		t.Fatalf("attaching moderated clientDeckKey onto existing deck status=%d, want 400 body=%s", rr.Code, rr.Body.String())
	}

	// Also verify direct admin deck transition to archived (even via uppercase UUID path parameter
	// and without admin_takedown_at) cannot be reversed by learner sync.
	createBody2 := fmt.Sprintf(`{
		"clientMutationId":"takedown-init-2",
		"titleVi":"Admin Rejected Deck",
		"visibility":"public",
		"updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"拒否","backText":"rejected","position":0,"updatedAt":%q}]
	}`, t0.Format(time.RFC3339Nano), cardID2, t0.Format(time.RFC3339Nano))
	if rr := audit159Wave7Request(t, router, authorToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID2, createBody2, true); rr.Code != http.StatusOK {
		t.Fatalf("create deck2 status=%d body=%s", rr.Code, rr.Body.String())
	}
	if code := runAdmin("/api/admin/flashcards/decks/"+strings.ToUpper(deckID2)+"/transition", `{"next":"archived","reason":"policy violation"}`); code != http.StatusOK {
		t.Fatalf("admin deck transition archived status=%d; want 200", code)
	}
	_, _ = db.Exec(ctx, `UPDATE learning.deck SET admin_takedown_at=NULL WHERE id=$1`, deckID2)
	reviveBody2 := fmt.Sprintf(`{
		"clientMutationId":"takedown-revive-2",
		"titleVi":"Revived Deck 2",
		"visibility":"public",
		"updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"拒否","backText":"revived","position":0,"updatedAt":%q}]
	}`, tNewer.Format(time.RFC3339Nano), cardID2, tNewer.Format(time.RFC3339Nano))
	rrRevive2 := audit159Wave7Request(t, router, authorToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID2, reviveBody2, true)
	var snap2 flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrRevive2.Body.Bytes(), &snap2); err != nil {
		t.Fatalf("decode snapshot2: %v", err)
	}
	if snap2.Status != "archived" || snap2.Visibility != "private" {
		t.Fatalf("admin takedown reversed on transition-archived deck: status=%s visibility=%s", snap2.Status, snap2.Visibility)
	}
}

func deriveTestAdvisoryKeys(t *testing.T, classKey int32, id string) (int32, int32) {
	t.Helper()
	u, err := uuid.Parse(id)
	if err != nil {
		t.Fatalf("parse uuid %q: %v", id, err)
	}
	// Mask to positive 31-bit int32 so signed int4 and unsigned pg_locks.classid/objid (oid) always match.
	return classKey & 0x7fffffff, int32(binary.BigEndian.Uint32(u[:4]) & 0x7fffffff)
}

func waitForAdvisoryLockWaiter(t *testing.T, ctx context.Context, db *pgxpool.Pool, k1, k2 int32) {
	t.Helper()
	deadline := time.Now().Add(5 * time.Second)
	for time.Now().Before(deadline) {
		var waiting bool
		if err := db.QueryRow(ctx, `SELECT EXISTS (
			SELECT 1 FROM pg_locks
			WHERE locktype = 'advisory' AND classid = $1 AND objid = $2 AND objsubid = 2 AND NOT granted
		)`, k1, k2).Scan(&waiting); err == nil && waiting {
			return
		}
		time.Sleep(2 * time.Millisecond)
	}
	t.Fatalf("timed out waiting for advisory lock waiter (%d, %d)", k1, k2)
}

func waitForSecondWriterBlockedOrDone(t *testing.T, ctx context.Context, db *pgxpool.Pool, done2 <-chan int, lockNamespace, ownerID string) (finishedEarly bool, code int) {
	t.Helper()
	deadline := time.Now().Add(5 * time.Second)
	for time.Now().Before(deadline) {
		select {
		case c := <-done2:
			return true, c
		default:
		}
		var writerWaiting bool
		if err := db.QueryRow(ctx, `SELECT EXISTS (
			SELECT 1 FROM pg_locks
			WHERE locktype = 'advisory' AND objsubid = 2 AND NOT granted
			  AND database = (SELECT oid FROM pg_database WHERE datname = current_database())
			  AND classid = hashtext($1)::oid AND objid = hashtext($2)::oid
		)`, lockNamespace, ownerID).Scan(&writerWaiting); err == nil && writerWaiting {
			return false, 0
		}
		time.Sleep(2 * time.Millisecond)
	}
	t.Fatalf("timed out waiting for writer #2 to either finish or block on commit-order advisory lock")
	return false, 0
}

// Finding 3: Out-of-order transaction commits for the same learner must NOT let a higher
// server_seq commit ahead of an uncommitted lower server_seq and permanently skip rows on pull.
func TestFix10AttemptLogSequenceNoPermanentGapUnderOutOfOrderCommit(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	router, ownerID, ownerToken := audit159Wave7Router(t, db)

	deck, err := flashcarddeck.NewStore(db).CreateDeck(ctx, flashcarddeck.CreateDeckInput{
		UserID: ownerID,
		Name:   "Seq Commit Order Deck",
		Cards: []flashcarddeck.DeckCardInput{
			{FrontText: "順序一", BackText: "first"},
			{FrontText: "順序二", BackText: "second"},
		},
	})
	if err != nil {
		t.Fatal(err)
	}
	suffix := strings.ReplaceAll(ownerID[:8], "-", "")
	fnName := "ops.test_pause_attempt_" + suffix
	trigName := "trg_test_pause_attempt_" + suffix
	t.Cleanup(func() {
		_, _ = db.Exec(ctx, fmt.Sprintf(`DROP TRIGGER IF EXISTS %s ON learning.client_review_attempt`, trigName))
		_, _ = db.Exec(ctx, fmt.Sprintf(`DROP FUNCTION IF EXISTS %s() CASCADE`, fnName))
		_, _ = db.Exec(ctx, `DELETE FROM learning.client_review_attempt WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.review_event WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_card WHERE deck_id=$1`, deck.ID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id=$1`, deck.ID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck WHERE id=$1`, deck.ID)
	})

	detail, err := flashcarddeck.NewStore(db).GetDeck(ctx, ownerID, deck.ID)
	if err != nil || len(detail.Cards) != 2 {
		t.Fatalf("get deck: %+v err=%v", detail, err)
	}
	dc1 := detail.Cards[0].ID
	dc2 := detail.Cards[1].ID

	// Install a deterministic AFTER INSERT barrier on Writer #1 so Writer #1 pauses AFTER
	// BIGSERIAL server_seq has been allocated and BEFORE tx.Commit.
	k1, k2 := deriveTestAdvisoryKeys(t, 0x51010001, ownerID)
	holdConn, err := db.Acquire(ctx)
	if err != nil {
		t.Fatal(err)
	}
	released := false
	releaseBarrier := func() {
		if !released {
			_, _ = holdConn.Exec(ctx, `SELECT pg_advisory_unlock($1::int4, $2::int4)`, k1, k2)
			holdConn.Release()
			released = true
		}
	}
	defer releaseBarrier()
	if _, err := holdConn.Exec(ctx, `SELECT pg_advisory_lock($1::int4, $2::int4)`, k1, k2); err != nil {
		t.Fatalf("acquire barrier lock: %v", err)
	}

	createFnSQL := fmt.Sprintf(`CREATE OR REPLACE FUNCTION %s() RETURNS trigger LANGUAGE plpgsql AS $$
	BEGIN
		PERFORM pg_advisory_lock(%d, %d);
		PERFORM pg_advisory_unlock(%d, %d);
		RETURN NEW;
	END;
	$$`, fnName, k1, k2, k1, k2)
	if _, err := db.Exec(ctx, createFnSQL); err != nil {
		t.Fatalf("create trigger fn: %v", err)
	}
	createTrigSQL := fmt.Sprintf(`CREATE TRIGGER %s AFTER INSERT ON learning.client_review_attempt
		FOR EACH ROW WHEN (NEW.user_id = '%s'::uuid AND NEW.client_mutation_id = 'seq-gap/1')
		EXECUTE FUNCTION %s()`, trigName, ownerID, fnName)
	if _, err := db.Exec(ctx, createTrigSQL); err != nil {
		t.Fatalf("create trigger: %v", err)
	}

	done1 := make(chan int, 1)
	go func() {
		body1 := fmt.Sprintf(`{"items":[{"clientMutationId":"seq-gap/1","deckCardId":%q,"skill":"selfRecall","result":"remembered"}]}`, dc1)
		rr1 := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/attempts:batch", body1, true)
		done1 <- rr1.Code
	}()

	// Wait until Writer #1 has inserted into client_review_attempt (server_seq allocated!) and is paused before commit.
	waitForAdvisoryLockWaiter(t, ctx, db, k1, k2)

	// Start Writer #2 on card2 while Writer #1 holds its uncommitted server_seq.
	done2 := make(chan int, 1)
	go func() {
		body2 := fmt.Sprintf(`{"items":[{"clientMutationId":"seq-gap/2","deckCardId":%q,"skill":"selfRecall","result":"remembered"}]}`, dc2)
		rr2 := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/attempts:batch", body2, true)
		done2 <- rr2.Code
	}()

	finishedEarly, earlyCode2 := waitForSecondWriterBlockedOrDone(t, ctx, db, done2, "flashcard_attempt_seq", ownerID)

	// Device B pulls while Writer #1 is still uncommitted.
	rrPull1 := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/reviews/attempts?afterSeq=0&limit=500", "", false)
	var pull1 flashcardreview.PullAttemptsResponse
	if err := json.Unmarshal(rrPull1.Body.Bytes(), &pull1); err != nil {
		t.Fatal(err)
	}

	// Release Writer #1 barrier so both transactions complete cleanly.
	releaseBarrier()
	if code1 := <-done1; code1 != http.StatusOK {
		t.Fatalf("push #1 status=%d, want 200", code1)
	}
	code2 := earlyCode2
	if !finishedEarly {
		code2 = <-done2
	}
	if code2 != http.StatusOK {
		t.Fatalf("push #2 status=%d, want 200", code2)
	}

	if len(pull1.Items) > 0 {
		rrAfter := audit159Wave7Request(t, router, ownerToken, http.MethodGet, fmt.Sprintf("/api/flashcards/reviews/attempts?afterSeq=%d&limit=500", pull1.LastSeq), "", false)
		var pullAfter flashcardreview.PullAttemptsResponse
		_ = json.Unmarshal(rrAfter.Body.Bytes(), &pullAfter)
		t.Fatalf("attempt missed after cursor advance (writer #2 published seq=%d while writer #1 was uncommitted; pullAfter=%+v)", pull1.LastSeq, pullAfter)
	}

	// Pull from pull1.LastSeq (0) MUST deliver both attempts in strict server_seq order [seq-gap/1, seq-gap/2].
	rrPull2 := audit159Wave7Request(t, router, ownerToken, http.MethodGet, fmt.Sprintf("/api/flashcards/reviews/attempts?afterSeq=%d&limit=500", pull1.LastSeq), "", false)
	var pull2 flashcardreview.PullAttemptsResponse
	if err := json.Unmarshal(rrPull2.Body.Bytes(), &pull2); err != nil {
		t.Fatal(err)
	}
	if len(pull2.Items) != 2 || pull2.Items[0].ClientMutationID != "seq-gap/1" || pull2.Items[1].ClientMutationID != "seq-gap/2" || pull2.Items[0].ServerSeq >= pull2.Items[1].ServerSeq {
		t.Fatalf("attempt missed after cursor advance or out-of-order seq: got %+v", pull2)
	}
}

// Finding 4: An earlier-starting deck transaction that commits after a later deck update
// has advanced the pull cursor must NOT be permanently excluded by NOW() transaction-start skew,
// and backward clock steps must never emit an updated_at behind the deck's prior watermark floor.
func TestFix10DeckDeltaCursorNoPermanentGapUnderLateCommit(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	router, ownerID, ownerToken := audit159Wave7Router(t, db)

	deckStore := flashcarddeck.NewStore(db)
	d1, err := deckStore.CreateDeck(ctx, flashcarddeck.CreateDeckInput{
		UserID: ownerID,
		Name:   "Deck One Initial",
		Cards:  []flashcarddeck.DeckCardInput{{FrontText: "一", BackText: "one"}},
	})
	if err != nil {
		t.Fatal(err)
	}
	d2, err := deckStore.CreateDeck(ctx, flashcarddeck.CreateDeckInput{
		UserID: ownerID,
		Name:   "Deck Two Initial",
		Cards:  []flashcarddeck.DeckCardInput{{FrontText: "二", BackText: "two"}},
	})
	if err != nil {
		t.Fatal(err)
	}
	suffix := strings.ReplaceAll(ownerID[:8], "-", "")
	fnName := "ops.test_pause_deck_" + suffix
	trigName := "trg_test_pause_deck_" + suffix
	t.Cleanup(func() {
		_, _ = db.Exec(ctx, fmt.Sprintf(`DROP TRIGGER IF EXISTS %s ON learning.deck`, trigName))
		_, _ = db.Exec(ctx, fmt.Sprintf(`DROP FUNCTION IF EXISTS %s() CASCADE`, fnName))
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_sync_mutation WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_card WHERE deck_id IN ($1,$2)`, d1.ID, d2.ID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id IN ($1,$2)`, d1.ID, d2.ID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck WHERE id IN ($1,$2)`, d1.ID, d2.ID)
	})

	rrInit := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/sync/changes?cursor=&limit=50", "", false)
	var initSync flashcarddeck.SyncChangesResponse
	if err := json.Unmarshal(rrInit.Body.Bytes(), &initSync); err != nil || len(initSync.Decks) != 2 {
		t.Fatalf("initial sync/changes: %+v err=%v", initSync, err)
	}
	cursor0 := initSync.NextCursor

	// Install deterministic AFTER UPDATE OF updated_at barrier on d1 so Writer #1 pauses AFTER
	// watermark assignment and BEFORE tx.Commit.
	k1, k2 := deriveTestAdvisoryKeys(t, 0x51010002, d1.ID)
	holdConn, err := db.Acquire(ctx)
	if err != nil {
		t.Fatal(err)
	}
	released := false
	releaseBarrier := func() {
		if !released {
			_, _ = holdConn.Exec(ctx, `SELECT pg_advisory_unlock($1::int4, $2::int4)`, k1, k2)
			holdConn.Release()
			released = true
		}
	}
	defer releaseBarrier()
	if _, err := holdConn.Exec(ctx, `SELECT pg_advisory_lock($1::int4, $2::int4)`, k1, k2); err != nil {
		t.Fatalf("acquire deck barrier lock: %v", err)
	}

	createFnSQL := fmt.Sprintf(`CREATE OR REPLACE FUNCTION %s() RETURNS trigger LANGUAGE plpgsql AS $$
	BEGIN
		PERFORM pg_advisory_lock(%d, %d);
		PERFORM pg_advisory_unlock(%d, %d);
		RETURN NEW;
	END;
	$$`, fnName, k1, k2, k1, k2)
	if _, err := db.Exec(ctx, createFnSQL); err != nil {
		t.Fatalf("create deck trigger fn: %v", err)
	}
	createTrigSQL := fmt.Sprintf(`CREATE TRIGGER %s AFTER UPDATE OF updated_at ON learning.deck
		FOR EACH ROW WHEN (NEW.id = '%s'::uuid AND NEW.title_vi = 'Deck One Late Commit')
		EXECUTE FUNCTION %s()`, trigName, d1.ID, fnName)
	if _, err := db.Exec(ctx, createTrigSQL); err != nil {
		t.Fatalf("create deck trigger: %v", err)
	}

	done1 := make(chan int, 1)
	go func() {
		rr := audit159Wave7Request(t, router, ownerToken, http.MethodPatch, "/api/flashcards/decks/"+d1.ID, `{"titleVi":"Deck One Late Commit"}`, true)
		done1 <- rr.Code
	}()

	// Wait until Writer #1 has assigned d1.updated_at and is paused before tx.Commit.
	waitForAdvisoryLockWaiter(t, ctx, db, k1, k2)

	// Start Writer #2 on d2 while Writer #1 is uncommitted.
	done2 := make(chan int, 1)
	go func() {
		rr2 := audit159Wave7Request(t, router, ownerToken, http.MethodPatch, "/api/flashcards/decks/"+d2.ID, `{"titleVi":"Deck Two Fast Commit"}`, true)
		done2 <- rr2.Code
	}()

	finishedEarly, earlyCode2 := waitForSecondWriterBlockedOrDone(t, ctx, db, done2, "flashcard_deck_watermark", ownerID)

	// Device B pulls delta from cursor0 while Writer #1 is still uncommitted.
	rrPull1 := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/sync/changes?cursor="+cursor0+"&limit=50", "", false)
	var pull1 flashcarddeck.SyncChangesResponse
	if err := json.Unmarshal(rrPull1.Body.Bytes(), &pull1); err != nil {
		t.Fatal(err)
	}

	// Release Writer #1 barrier so both transactions complete cleanly.
	releaseBarrier()
	if code1 := <-done1; code1 != http.StatusOK {
		t.Fatalf("deck 1 PATCH status=%d, want 200", code1)
	}
	code2 := earlyCode2
	if !finishedEarly {
		code2 = <-done2
	}
	if code2 != http.StatusOK {
		t.Fatalf("deck 2 PATCH status=%d, want 200", code2)
	}

	if len(pull1.Decks) > 0 {
		rrAfter := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/sync/changes?cursor="+pull1.NextCursor+"&limit=50", "", false)
		var pullAfter flashcarddeck.SyncChangesResponse
		_ = json.Unmarshal(rrAfter.Body.Bytes(), &pullAfter)
		t.Fatalf("late-committing deck missed by sync/changes cursor (writer #2 published while writer #1 was uncommitted; pullAfter=%+v)", pullAfter)
	}

	rrPull2 := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/sync/changes?cursor="+cursor0+"&limit=50", "", false)
	var pull2 flashcarddeck.SyncChangesResponse
	if err := json.Unmarshal(rrPull2.Body.Bytes(), &pull2); err != nil {
		t.Fatal(err)
	}
	if len(pull2.Decks) != 2 || pull2.Decks[0].ID != d1.ID || pull2.Decks[1].ID != d2.ID || !pull2.Decks[0].UpdatedAt.Before(pull2.Decks[1].UpdatedAt) {
		t.Fatalf("late-committing deck missed by sync/changes cursor or out-of-order watermark: got %+v", pull2)
	}

	// Also verify backward wall-clock resilience when THIS deck held the highest watermark floor:
	// even if d2.updated_at was ahead of clock_timestamp(), mutating d2 must advance strictly past that floor.
	futureFloor := time.Now().UTC().Add(10 * time.Minute).Truncate(time.Microsecond)
	if _, err := db.Exec(ctx, `UPDATE learning.deck SET updated_at = $2 WHERE id = $1`, d2.ID, futureFloor); err != nil {
		t.Fatal(err)
	}
	rrFutureBase := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/sync/changes?cursor="+pull2.NextCursor+"&limit=50", "", false)
	var futureBase flashcarddeck.SyncChangesResponse
	if err := json.Unmarshal(rrFutureBase.Body.Bytes(), &futureBase); err != nil || len(futureBase.Decks) != 1 {
		t.Fatalf("future floor base pull: %+v err=%v", futureBase, err)
	}
	if rr := audit159Wave7Request(t, router, ownerToken, http.MethodPatch, "/api/flashcards/decks/"+d2.ID, `{"titleVi":"Deck Two Monotonic Floor"}`, true); rr.Code != http.StatusOK {
		t.Fatalf("deck 2 floor PATCH status=%d", rr.Code)
	}
	rrAfterFloor := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/sync/changes?cursor="+futureBase.NextCursor+"&limit=50", "", false)
	var afterFloor flashcarddeck.SyncChangesResponse
	if err := json.Unmarshal(rrAfterFloor.Body.Bytes(), &afterFloor); err != nil {
		t.Fatal(err)
	}
	if len(afterFloor.Decks) != 1 || afterFloor.Decks[0].ID != d2.ID || !afterFloor.Decks[0].UpdatedAt.After(futureFloor) {
		t.Fatalf("deck watermark regressed behind prior floor %s: got %+v", futureFloor, afterFloor)
	}
}

// Finding 5: A card deletion arriving before its older offline creation must persist a tombstone
// so the older creation delivered afterward cannot insert the deleted card as active.
func TestFix10PreArrivalCardTombstoneBlocksStaleOfflineCreation(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	router, ownerID, ownerToken := audit159Wave7Router(t, db)
	deckID := uuid.NewString()
	deletedCardID := uuid.NewString()
	deletedByKeyCardID := uuid.NewString()
	skewDeckID := uuid.NewString()
	skewDeletedCardID := uuid.NewString()
	skewDeletedKeyCardID := uuid.NewString()
	rbDeckID := uuid.NewString()

	t.Cleanup(func() {
		_, _ = db.Exec(ctx, `DELETE FROM ops.rollback_deck_card_tombstones WHERE deck_id IN ($1,$2,$3)`, deckID, skewDeckID, rbDeckID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_sync_mutation WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_card WHERE deck_id IN ($1,$2,$3)`, deckID, skewDeckID, rbDeckID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id IN ($1,$2,$3)`, deckID, skewDeckID, rbDeckID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck WHERE id IN ($1,$2,$3)`, deckID, skewDeckID, rbDeckID)
	})

	tCreate := time.Now().UTC().Add(-10 * time.Minute).Truncate(time.Millisecond)
	tDelete := tCreate.Add(3 * time.Minute)

	// Step 1: Deletion arrives FIRST at tDelete (both by deckCardId and by clientCardKey).
	deleteFirstBody := fmt.Sprintf(`{
		"clientMutationId":"tomb-first-1",
		"titleVi":"Out-of-Order Tombstone Deck",
		"updatedAt":%q,
		"cards":[
			{"deckCardId":%q,"updatedAt":%q,"deletedAt":%q},
			{"deckCardId":%q,"clientCardKey":"dict:pre-deleted","updatedAt":%q,"deletedAt":%q}
		]
	}`, tDelete.Format(time.RFC3339Nano),
		deletedCardID, tDelete.Format(time.RFC3339Nano), tDelete.Format(time.RFC3339Nano),
		deletedByKeyCardID, tDelete.Format(time.RFC3339Nano), tDelete.Format(time.RFC3339Nano))
	rrDel := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, deleteFirstBody, true)
	if rrDel.Code != http.StatusOK {
		t.Fatalf("delete-first PUT status=%d body=%s", rrDel.Code, rrDel.Body.String())
	}

	// Step 2: Older offline creation at tCreate (< tDelete) arrives AFTERWARD.
	staleCreateBody := fmt.Sprintf(`{
		"clientMutationId":"tomb-stale-create-2",
		"titleVi":"Out-of-Order Tombstone Deck",
		"updatedAt":%q,
		"cards":[
			{"deckCardId":%q,"frontText":"消去済み","backText":"should stay deleted","position":0,"updatedAt":%q},
			{"deckCardId":%q,"clientCardKey":"dict:pre-deleted","frontText":"鍵消去","backText":"key should stay deleted","position":1,"updatedAt":%q}
		]
	}`, tCreate.Format(time.RFC3339Nano),
		deletedCardID, tCreate.Format(time.RFC3339Nano),
		uuid.NewString(), tCreate.Format(time.RFC3339Nano))
	rrStale := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, staleCreateBody, true)
	if rrStale.Code != http.StatusOK {
		t.Fatalf("stale-create PUT status=%d body=%s", rrStale.Code, rrStale.Body.String())
	}
	var snap flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrStale.Body.Bytes(), &snap); err != nil {
		t.Fatal(err)
	}
	for _, c := range snap.Cards {
		if c.DeletedAt == nil {
			t.Fatalf("stale offline creation resurrected pre-tombstoned card: %+v", c)
		}
	}
	if len(snap.Cards) != 2 {
		t.Fatalf("expected 2 persisted tombstones in snapshot, got %d (%+v)", len(snap.Cards), snap.Cards)
	}
	tombstoneIDs := map[string]bool{}
	for _, c := range snap.Cards {
		tombstoneIDs[c.DeckCardID] = true
	}
	if !tombstoneIDs[deletedCardID] || !tombstoneIDs[deletedByKeyCardID] {
		t.Fatalf("expected tombstones %s and %s (preserving key-matched original ID), got %+v", deletedCardID, deletedByKeyCardID, snap.Cards)
	}

	rrGet := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/decks/"+deckID, "", false)
	var detail flashcarddeck.DeckDetail
	if err := json.Unmarshal(rrGet.Body.Bytes(), &detail); err != nil {
		t.Fatal(err)
	}
	if len(detail.Cards) != 0 {
		t.Fatalf("stale offline creation resurrected pre-tombstoned card in GetDeck: %+v", detail.Cards)
	}

	// Subcase B: Skewed future offline timestamps (> serverNow + 60s) where BOTH offline timestamps
	// are clamped on arrival: tSkewDelete (+2h03m) arrives FIRST at S1, and stale tSkewCreate (+2h00m)
	// arrives SECOND at S2 > S1. Arrival-time clamping must NOT reverse their order and resurrect the card.
	tSkewCreate := time.Now().UTC().Add(2 * time.Hour).Truncate(time.Millisecond)
	tSkewDelete := tSkewCreate.Add(3 * time.Minute)
	skewDeleteFirst := fmt.Sprintf(`{
		"clientMutationId":"skew-tomb-first-1",
		"titleVi":"Skewed Tombstone Deck",
		"updatedAt":%q,
		"cards":[
			{"deckCardId":%q,"updatedAt":%q,"deletedAt":%q},
			{"deckCardId":%q,"clientCardKey":"dict:skew-deleted","updatedAt":%q,"deletedAt":%q}
		]
	}`, tSkewDelete.Format(time.RFC3339Nano),
		skewDeletedCardID, tSkewDelete.Format(time.RFC3339Nano), tSkewDelete.Format(time.RFC3339Nano),
		skewDeletedKeyCardID, tSkewDelete.Format(time.RFC3339Nano), tSkewDelete.Format(time.RFC3339Nano))
	if rr := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+skewDeckID, skewDeleteFirst, true); rr.Code != http.StatusOK {
		t.Fatalf("skew delete-first PUT status=%d body=%s", rr.Code, rr.Body.String())
	}
	time.Sleep(30 * time.Millisecond)

	skewStaleCreate := fmt.Sprintf(`{
		"clientMutationId":"skew-stale-create-2",
		"titleVi":"Stale Skewed Deck Title",
		"updatedAt":%q,
		"cards":[
			{"deckCardId":%q,"frontText":"未来消去","backText":"skewed should stay deleted","position":0,"updatedAt":%q},
			{"deckCardId":%q,"clientCardKey":"dict:skew-deleted","frontText":"未来鍵","backText":"skewed key should stay deleted","position":1,"updatedAt":%q}
		]
	}`, tSkewCreate.Format(time.RFC3339Nano),
		skewDeletedCardID, tSkewCreate.Format(time.RFC3339Nano),
		uuid.NewString(), tSkewCreate.Format(time.RFC3339Nano))
	rrSkewStale := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+skewDeckID, skewStaleCreate, true)
	if rrSkewStale.Code != http.StatusOK {
		t.Fatalf("skew stale-create PUT status=%d body=%s", rrSkewStale.Code, rrSkewStale.Body.String())
	}
	var skewSnap flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrSkewStale.Body.Bytes(), &skewSnap); err != nil {
		t.Fatal(err)
	}
	if skewSnap.TitleVi != "Skewed Tombstone Deck" {
		t.Fatalf("arrival-time clamping reversed skewed deck title LWW: got %q, want %q", skewSnap.TitleVi, "Skewed Tombstone Deck")
	}
	for _, c := range skewSnap.Cards {
		if c.DeletedAt == nil {
			t.Fatalf("arrival-time clamping resurrected skewed pre-tombstoned card: %+v", c)
		}
	}

	// Model a stale creation entering the 60s tolerance window while the
	// tombstone still has a future effective timestamp from an earlier push.
	mixedNow := time.Now().UTC()
	if _, err := db.Exec(ctx, `UPDATE learning.deck_card
		SET client_updated_at=$2, deleted_at=$2, raw_client_updated_at=$3, raw_deleted_at=$3
		WHERE id=$1`, skewDeletedCardID, mixedNow.Add(20*time.Second), tSkewDelete); err != nil {
		t.Fatal(err)
	}
	mixedStale := fmt.Sprintf(`{"cards":[{"deckCardId":%q,"frontText":"古い作成","backText":"still deleted","updatedAt":%q}]}`,
		skewDeletedCardID, mixedNow.Add(40*time.Second).Format(time.RFC3339Nano))
	rrMixed := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+skewDeckID, mixedStale, true)
	var mixedSnap flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrMixed.Body.Bytes(), &mixedSnap); rrMixed.Code != http.StatusOK || err != nil {
		t.Fatalf("mixed clock PUT status=%d body=%s err=%v", rrMixed.Code, rrMixed.Body.String(), err)
	}
	for _, c := range mixedSnap.Cards {
		if c.DeletedAt == nil {
			t.Fatalf("unclamped stale creation resurrected clamped tombstone: %+v", c)
		}
	}

	// A correctly timed edit after the effective deletion must win even when the
	// original device's raw deletion timestamp is still hours in the future.
	if _, err := db.Exec(ctx, `UPDATE learning.deck_card
		SET client_updated_at=$2, deleted_at=$2 WHERE id=$1`, skewDeletedCardID, tCreate); err != nil {
		t.Fatal(err)
	}
	correctClockEdit := fmt.Sprintf(`{"cards":[{"deckCardId":%q,"frontText":"復元","backText":"restored","updatedAt":%q}]}`,
		skewDeletedCardID, time.Now().UTC().Format(time.RFC3339Nano))
	rrCorrect := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+skewDeckID, correctClockEdit, true)
	var correctSnap flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrCorrect.Body.Bytes(), &correctSnap); rrCorrect.Code != http.StatusOK || err != nil {
		t.Fatalf("correct-clock PUT status=%d body=%s err=%v", rrCorrect.Code, rrCorrect.Body.String(), err)
	}
	restored := false
	for _, c := range correctSnap.Cards {
		if c.DeckCardID == skewDeletedCardID {
			restored = c.DeletedAt == nil && c.FrontText == "復元"
		}
	}
	if !restored {
		t.Fatalf("correct-clock edit dropped after effective deletion: %+v", correctSnap.Cards)
	}

	// Subcase C (Finding 10): Execute the two-phase rollback archive + deterministic collision restore SQL
	// against PostgreSQL and verify all 3 restore outcomes (non-colliding tombstone restored, older live
	// collision tombstoned, newer rollback-window live edit kept active) with 0 backup rows remaining.
	rbNoCollideID := uuid.NewString()
	rbTombWinsID := uuid.NewString()
	rbEditWinsID := uuid.NewString()
	rbSharedVariantID := uuid.NewString()
	rbSeed := fmt.Sprintf(`{
		"clientMutationId":"rb-seed-1",
		"titleVi":"Rollback Collision Verification Deck",
		"updatedAt":%q,
		"cards":[
			{"deckCardId":%q,"clientCardKey":"rb:no-collide","updatedAt":%q,"deletedAt":%q},
			{"deckCardId":%q,"clientCardKey":"rb:tombstone-wins","updatedAt":%q,"deletedAt":%q},
			{"deckCardId":%q,"clientCardKey":"rb:edit-wins","updatedAt":%q,"deletedAt":%q},
			{"deckCardId":%q,"clientCardKey":"rb:shared-variant","updatedAt":%q,"deletedAt":%q}
		]
	}`, tDelete.Format(time.RFC3339Nano),
		rbNoCollideID, tCreate.Format(time.RFC3339Nano), tCreate.Format(time.RFC3339Nano),
		rbTombWinsID, tDelete.Format(time.RFC3339Nano), tDelete.Format(time.RFC3339Nano),
		rbEditWinsID, tCreate.Format(time.RFC3339Nano), tCreate.Format(time.RFC3339Nano),
		rbSharedVariantID, tDelete.Format(time.RFC3339Nano), tDelete.Format(time.RFC3339Nano))
	if rr := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+rbDeckID, rbSeed, true); rr.Code != http.StatusOK {
		t.Fatalf("rbSeed PUT status=%d body=%s", rr.Code, rr.Body.String())
	}

	// Phase 1: Parse and execute Phase 1 SQL directly from docs/FLASHCARD_SYNC_P1_CONTRACT.md
	// (scoped to rbDeckID into temp backup tables so concurrent package tests stay isolated).
	contract, err := os.ReadFile("../../../../docs/FLASHCARD_SYNC_P1_CONTRACT.md")
	if err != nil {
		t.Fatal(err)
	}
	extractContractSQL := func(marker string) string {
		t.Helper()
		_, section, ok := strings.Cut(string(contract), marker)
		if !ok {
			t.Fatalf("rollback section %q missing from contract", marker)
		}
		_, section, ok = strings.Cut(section, "  BEGIN;")
		body, _, closed := strings.Cut(section, "  COMMIT;")
		if !ok || !closed {
			t.Fatalf("rollback SQL block for %q missing from contract", marker)
		}
		return body
	}
	phase1SQL := extractContractSQL("**Before starting the pre-")
	phase2SQL := extractContractSQL("**Before re-deploying")

	// Scope Phase 1 to rbDeckID and isolated tables so parallel package tests never collide.
	// Guard every literal replacement so doc wording drift fails immediately rather than running unscoped.
	const (
		p1TombClause = "WHERE deleted_at IS NOT NULL RETURNING *"
		p1LiveClause = "WHERE deleted_at IS NULL"
	)
	if !strings.Contains(phase1SQL, p1TombClause) || !strings.Contains(phase1SQL, p1LiveClause) {
		t.Fatalf("contract Phase 1 SQL missing expected scoping predicates")
	}
	tombTable := "ops.test_rb_tomb_" + strings.ReplaceAll(rbDeckID, "-", "_")
	liveTable := "ops.test_rb_live_" + strings.ReplaceAll(rbDeckID, "-", "_")
	t.Cleanup(func() {
		_, _ = db.Exec(ctx, "DROP TABLE IF EXISTS "+tombTable+", "+liveTable)
	})
	scopedPhase1 := strings.ReplaceAll(phase1SQL, "ops.rollback_deck_card_tombstones", tombTable)
	scopedPhase1 = strings.ReplaceAll(scopedPhase1, "ops.rollback_deck_card_live_snapshot", liveTable)
	scopedPhase1 = strings.ReplaceAll(scopedPhase1, "rollback_deck_card_tombstones_pkey", "pk_tomb_"+strings.ReplaceAll(rbDeckID, "-", "_"))
	scopedPhase1 = strings.ReplaceAll(scopedPhase1, "rollback_deck_card_live_snapshot_pkey", "pk_live_"+strings.ReplaceAll(rbDeckID, "-", "_"))
	scopedPhase1 = strings.ReplaceAll(scopedPhase1, p1TombClause, fmt.Sprintf("WHERE deck_id = '%s' AND deleted_at IS NOT NULL RETURNING *", rbDeckID))
	scopedPhase1 = strings.ReplaceAll(scopedPhase1, p1LiveClause, fmt.Sprintf("WHERE deck_id = '%s' AND deleted_at IS NULL", rbDeckID))
	if strings.Contains(scopedPhase1, "ops.rollback_deck_card_") {
		t.Fatalf("contract Phase 1 SQL still references production rollback tables after scoping")
	}
	if _, err := db.Exec(ctx, scopedPhase1); err != nil {
		t.Fatalf("rollback phase1 contract SQL: %v", err)
	}
	var archivedTombs, archivedLives int
	if err := db.QueryRow(ctx, "SELECT count(*) FROM "+tombTable).Scan(&archivedTombs); err != nil || archivedTombs != 4 {
		t.Fatalf("rollback phase1 archived tombstones=%d (err=%v); want 4", archivedTombs, err)
	}
	if err := db.QueryRow(ctx, "SELECT count(*) FROM "+liveTable).Scan(&archivedLives); err != nil || archivedLives != 0 {
		t.Fatalf("rollback phase1 archived live rows=%d (err=%v); want 0", archivedLives, err)
	}
	var deckCardRemainingAfterP1 int
	if err := db.QueryRow(ctx, `SELECT count(*) FROM learning.deck_card WHERE deck_id=$1`, rbDeckID).Scan(&deckCardRemainingAfterP1); err != nil || deckCardRemainingAfterP1 != 0 {
		t.Fatalf("rollback phase1 left %d tombstones in learning.deck_card (err=%v); want 0", deckCardRemainingAfterP1, err)
	}

	// Simulate two live links inserted while rolled back:
	// 1) Older live link colliding on client_card_key='rb:tombstone-wins' (updated_at = tCreate + 1m < tDelete) -> tombstone must win.
	// 2) Newer live link colliding on client_card_key='rb:edit-wins' (updated_at = NOW() > tCreate) -> edit must win.
	var vStale, vNewer string
	if err := db.QueryRow(ctx, `INSERT INTO learning.flashcard_variant (source_type, source_id, front_text, back_text, status, updated_at)
		VALUES ('custom', $1, '古い衝突', 'stale live link', 'active', NOW()) RETURNING id::text`, rbDeckID).Scan(&vStale); err != nil {
		t.Fatal(err)
	}
	if err := db.QueryRow(ctx, `INSERT INTO learning.flashcard_variant (source_type, source_id, front_text, back_text, status, updated_at)
		VALUES ('custom', $1, '新しい追加', 'newer rollback edit', 'active', NOW()) RETURNING id::text`, rbDeckID).Scan(&vNewer); err != nil {
		t.Fatal(err)
	}
	liveStaleID := uuid.NewString()
	liveNewerID := uuid.NewString()
	if _, err := db.Exec(ctx, `INSERT INTO learning.deck_card (id, deck_id, card_id, client_card_key, position, updated_at)
		VALUES ($1, $2, $3, 'rb:tombstone-wins', 0, $4), ($5, $2, $6, 'rb:edit-wins', 1, $7)`,
		liveStaleID, rbDeckID, vStale, tCreate.Add(1*time.Minute),
		liveNewerID, vNewer, time.Now().UTC().Add(2*time.Second)); err != nil {
		t.Fatalf("insert simulated rollback live links: %v", err)
	}

	liveSharedVariantID := uuid.NewString()
	if _, err := db.Exec(ctx, fmt.Sprintf(`INSERT INTO learning.deck_card (id, deck_id, card_id, position, updated_at)
		SELECT $1, deck_id, card_id, 2, $2 FROM %s WHERE id=$3`, tombTable),
		liveSharedVariantID, tCreate, rbSharedVariantID); err != nil {
		t.Fatalf("insert rollback link for same variant: %v", err)
	}

	// Phase 2: Execute deterministic collision resolution + restore parsed from contract in one transaction.
	rbTx, err := db.Begin(ctx)
	if err != nil {
		t.Fatal(err)
	}
	defer rbTx.Rollback(ctx)
	restoreSQL := strings.ReplaceAll(phase2SQL, "ops.rollback_deck_card_tombstones", tombTable)
	restoreSQL = strings.ReplaceAll(restoreSQL, "ops.rollback_deck_card_live_snapshot", liveTable)
	restoreSQL = strings.ReplaceAll(restoreSQL, ":T_rollback", "'infinity'")
	if _, err := rbTx.Exec(ctx, restoreSQL); err != nil {
		t.Fatalf("rollback phase2 restore: %v", err)
	}
	var remainingBackup, remainingLive int
	if err := rbTx.QueryRow(ctx, "SELECT count(*) FROM "+tombTable).Scan(&remainingBackup); err != nil || remainingBackup != 0 {
		t.Fatalf("rollback restore left %d tombstone backups: %v", remainingBackup, err)
	}
	if err := rbTx.QueryRow(ctx, "SELECT count(*) FROM "+liveTable).Scan(&remainingLive); err != nil || remainingLive != 0 {
		t.Fatalf("rollback restore left %d live snapshot backups: %v", remainingLive, err)
	}
	if err := rbTx.Commit(ctx); err != nil {
		t.Fatalf("rollback phase2 commit: %v", err)
	}

	var leftoverCount int
	if err := db.QueryRow(ctx, fmt.Sprintf(`SELECT COUNT(*) FROM %s WHERE deck_id = $1`, tombTable), rbDeckID).Scan(&leftoverCount); err != nil {
		t.Fatal(err)
	}
	if leftoverCount != 0 {
		t.Fatalf("expected 0 stranded rows in rollback tombstones table, got %d", leftoverCount)
	}

	var preservedIDs int
	if err := db.QueryRow(ctx, `SELECT count(*) FROM learning.deck_card WHERE deck_id=$1 AND deleted_at IS NOT NULL
		AND id IN ($2,$3,$4,$5)`, rbDeckID, rbTombWinsID, liveStaleID, rbSharedVariantID, liveSharedVariantID).Scan(&preservedIDs); err != nil || preservedIDs != 4 {
		t.Fatalf("rollback failed to preserve all colliding deck-card IDs: got %d, err=%v", preservedIDs, err)
	}

	// Verify stale offline push after restore cannot resurrect rb:no-collide or rb:tombstone-wins, while rb:edit-wins stays active.
	postRestoreStale := fmt.Sprintf(`{
		"clientMutationId":"rb-post-restore-stale",
		"titleVi":"Rollback Collision Verification Deck",
		"updatedAt":%q,
		"cards":[
			{"deckCardId":%q,"clientCardKey":"rb:no-collide","frontText":"復活不可1","backText":"blocked 1","position":0,"updatedAt":%q},
			{"deckCardId":%q,"clientCardKey":"rb:tombstone-wins","frontText":"復活不可2","backText":"blocked 2","position":1,"updatedAt":%q},
			{"deckCardId":%q,"frontText":"復活不可3","backText":"blocked by original ID","position":2,"updatedAt":%q}
		]
	}`, tCreate.Format(time.RFC3339Nano),
		rbNoCollideID, tCreate.Format(time.RFC3339Nano),
		uuid.NewString(), tCreate.Add(90*time.Second).Format(time.RFC3339Nano),
		rbTombWinsID, tCreate.Add(90*time.Second).Format(time.RFC3339Nano))
	rrPostRB := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+rbDeckID, postRestoreStale, true)
	if rrPostRB.Code != http.StatusOK {
		t.Fatalf("postRestoreStale PUT status=%d body=%s", rrPostRB.Code, rrPostRB.Body.String())
	}
	rrRBDetail := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/decks/"+rbDeckID, "", false)
	var rbDetail flashcarddeck.DeckDetail
	if err := json.Unmarshal(rrRBDetail.Body.Bytes(), &rbDetail); err != nil {
		t.Fatal(err)
	}
	if len(rbDetail.Cards) != 1 || rbDetail.Cards[0].ID != liveNewerID {
		t.Fatalf("rollback collision policy mismatch: active cards=%+v, want only %s (rb:edit-wins)", rbDetail.Cards, liveNewerID)
	}
}

// Finding 6: PUT /api/flashcards/sync/decks/{deckId} must deduplicate clientMutationId so a
// lost-response retry with omitted or clamped timestamps never overwrites an intervening edit.
func TestFix10DeckSyncClientMutationIDIdempotencyProtectsInterveningEdit(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	router, ownerID, ownerToken := audit159Wave7Router(t, db)
	deckID := uuid.NewString()
	cardID := uuid.NewString()

	t.Cleanup(func() {
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_sync_mutation WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_card WHERE deck_id=$1`, deckID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id=$1`, deckID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck WHERE id=$1`, deckID)
	})

	// Case A: Omitted updatedAt on initial request ("mut-omit-1"), intervening edit ("mut-intervene-2"),
	// followed by lost-response retry of "mut-omit-1".
	reqA := fmt.Sprintf(`{
		"clientMutationId":"mut-omit-1",
		"titleVi":"Initial Title A",
		"cards":[{"deckCardId":%q,"frontText":"初","backText":"initial A","position":0}]
	}`, cardID)
	if rr := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, reqA, true); rr.Code != http.StatusOK {
		t.Fatalf("reqA status=%d body=%s", rr.Code, rr.Body.String())
	}
	time.Sleep(25 * time.Millisecond)

	tIntervene := time.Now().UTC()
	reqB := fmt.Sprintf(`{
		"clientMutationId":"mut-intervene-2",
		"titleVi":"Intervening Title B",
		"updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"初","backText":"intervening B","position":0,"updatedAt":%q}]
	}`, tIntervene.Format(time.RFC3339Nano), cardID, tIntervene.Format(time.RFC3339Nano))
	rrB := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, reqB, true)
	if rrB.Code != http.StatusOK {
		t.Fatalf("reqB status=%d body=%s", rrB.Code, rrB.Body.String())
	}
	var snapB flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrB.Body.Bytes(), &snapB); err != nil {
		t.Fatal(err)
	}
	time.Sleep(25 * time.Millisecond)

	// Retry of lost-response reqA (same clientMutationId "mut-omit-1", omitted updatedAt).
	rrRetryA := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, reqA, true)
	if rrRetryA.Code != http.StatusOK {
		t.Fatalf("retry reqA status=%d body=%s", rrRetryA.Code, rrRetryA.Body.String())
	}
	var snapRetryA flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrRetryA.Body.Bytes(), &snapRetryA); err != nil {
		t.Fatal(err)
	}
	if snapRetryA.TitleVi != "Intervening Title B" || len(snapRetryA.Cards) != 1 || snapRetryA.Cards[0].BackText != "intervening B" {
		t.Fatalf("lost-response retry overwrote intervening deck edit (omitted timestamp): %+v", snapRetryA)
	}
	if !snapRetryA.UpdatedAt.Equal(snapB.UpdatedAt) {
		t.Fatalf("duplicate clientMutationId retry bumped deck watermark: before=%s after=%s", snapB.UpdatedAt, snapRetryA.UpdatedAt)
	}

	// Case B: Clamped future updatedAt (+2h) on "mut-clamp-3", intervening edit within new +60s window,
	// then retry of "mut-clamp-3" (+2h).
	farFuture := time.Now().UTC().Add(2 * time.Hour).Format(time.RFC3339Nano)
	reqClampA := fmt.Sprintf(`{
		"clientMutationId":"mut-clamp-3",
		"titleVi":"Clamped Title C",
		"updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"初","backText":"clamped C","position":0,"updatedAt":%q}]
	}`, farFuture, cardID, farFuture)
	if rr := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, reqClampA, true); rr.Code != http.StatusOK {
		t.Fatalf("reqClampA status=%d body=%s", rr.Code, rr.Body.String())
	}
	time.Sleep(30 * time.Millisecond)
	interveneClampTs := time.Now().UTC().Add(60 * time.Second).Format(time.RFC3339Nano)
	reqClampB := fmt.Sprintf(`{
		"clientMutationId":"mut-clamp-4",
		"titleVi":"Intervening After Clamp D",
		"updatedAt":%q,
		"cards":[{"deckCardId":%q,"frontText":"初","backText":"intervening D","position":0,"updatedAt":%q}]
	}`, interveneClampTs, cardID, interveneClampTs)
	if rr := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, reqClampB, true); rr.Code != http.StatusOK {
		t.Fatalf("reqClampB status=%d body=%s", rr.Code, rr.Body.String())
	}
	time.Sleep(30 * time.Millisecond)

	rrRetryClampA := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deckID, reqClampA, true)
	var snapRetryClamp flashcarddeck.DeckSyncSnapshot
	if err := json.Unmarshal(rrRetryClampA.Body.Bytes(), &snapRetryClamp); err != nil {
		t.Fatal(err)
	}
	if snapRetryClamp.TitleVi != "Intervening After Clamp D" || snapRetryClamp.Cards[0].BackText != "intervening D" {
		t.Fatalf("lost-response retry overwrote intervening deck edit (clamped timestamp): %+v", snapRetryClamp)
	}
}

// Finding 8: Duplicate mutations sent across POST /api/flashcards/reviews/attempts:batch and
// POST /api/flashcards/reviews/batch must deduplicate across both tables and never apply FSRS twice.
func TestFix10CrossEndpointSelfRecallDeduplicationPreventsDoubleFSRS(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	router, ownerID, ownerToken := audit159Wave7Router(t, db)

	deck, err := flashcarddeck.NewStore(db).CreateDeck(ctx, flashcarddeck.CreateDeckInput{
		UserID: ownerID,
		Name:   "Cross Endpoint Dedupe Deck",
		Cards: []flashcarddeck.DeckCardInput{
			{FrontText: "重複一", BackText: "card one"},
			{FrontText: "重複二", BackText: "card two"},
		},
	})
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(ctx, `DELETE FROM learning.client_review_attempt WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.review_event WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_card WHERE deck_id=$1`, deck.ID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id=$1`, deck.ID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck WHERE id=$1`, deck.ID)
	})

	detail, err := flashcarddeck.NewStore(db).GetDeck(ctx, ownerID, deck.ID)
	if err != nil || len(detail.Cards) != 2 {
		t.Fatal(err)
	}
	dc1, card1 := detail.Cards[0].ID, detail.Cards[0].Card.ID
	dc2, card2 := detail.Cards[1].ID, detail.Cards[1].Card.ID

	t0 := time.Now().UTC().Add(-2 * time.Minute).Truncate(time.Millisecond)

	// Path 1: Mutation recorded in client_review_attempt first (e.g. superseded selfRecall or pre-existing attempt row),
	// then legacy POST /api/flashcards/reviews/batch arrives with the SAME clientMutationId and timestamp.
	// Simulate an attempt-first selfRecall where user_flashcard had no review_event row for mutID yet
	// (e.g. card fork or pre-existing client_review_attempt entry), plus a direct selfRecall attempt->batch pair.
	var uf1 string
	if err := db.QueryRow(ctx, `SELECT id::text FROM learning.user_flashcard WHERE user_id=$1 AND card_id=$2`, ownerID, card1).Scan(&uf1); err != nil {
		t.Fatal(err)
	}
	initNext := flashcardreview.NewDefaultFSRSScheduler().Next(nil, flashcardreview.GradeGood, t0)
	if _, err := db.Exec(ctx, `UPDATE learning.user_flashcard SET state='review', repetitions=1, interval_days=$2, stability=$3, difficulty=$4, due_at=$5, last_reviewed_at=$6, scheduler_algorithm='fsrs6-default' WHERE id=$1`,
		uf1, initNext.IntervalDays, initNext.Stability, initNext.Difficulty, initNext.Due, t0); err != nil {
		t.Fatal(err)
	}
	if _, err := db.Exec(ctx, `INSERT INTO learning.client_review_attempt (user_id, client_mutation_id, deck_id, deck_card_id, skill, result, hints, content_version, answered_at)
		VALUES ($1, 'cross-mut/1', $2, $3, 'selfRecall', 'remembered', ARRAY[]::text[], 'v1', $4)`,
		ownerID, deck.ID, dc1, t0); err != nil {
		t.Fatal(err)
	}

	batch1 := fmt.Sprintf(`{"items":[{"clientMutationId":"cross-mut/1","deckCardId":%q,"rating":"good","reviewedAt":%q}]}`,
		dc1, t0.Format(time.RFC3339Nano))
	rrBatch1 := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/batch", batch1, true)
	var outBatch1 struct {
		Results []flashcardreview.BatchReviewResult `json:"results"`
	}
	if err := json.Unmarshal(rrBatch1.Body.Bytes(), &outBatch1); err != nil || len(outBatch1.Results) != 1 {
		t.Fatalf("decode batch1: %+v err=%v", outBatch1, err)
	}
	var reps1 int
	if err := db.QueryRow(ctx, `SELECT repetitions FROM learning.user_flashcard WHERE id=$1`, uf1).Scan(&reps1); err != nil {
		t.Fatal(err)
	}
	if outBatch1.Results[0].Status != "duplicate" || reps1 != 1 {
		t.Fatalf("cross-endpoint duplicate mutation applied FSRS twice in reviews/batch: status=%q reps=%d, want duplicate and reps=1",
			outBatch1.Results[0].Status, reps1)
	}

	// Path 2: Legacy review_event recorded first with mutID="cross-mut/2" (rating='easy', elapsed_ms=3456) at t0,
	// then attempts:batch arrives with the same mutID="cross-mut/2" (result="remembered", no rating, different elapsedMs):
	// must NOT step FSRS a second time, must preserve the original Easy rating + timestamp + elapsedMs on backfill,
	// and must reject reusing "cross-mut/2" for a different card.
	var uf2 string
	if err := db.QueryRow(ctx, `SELECT id::text FROM learning.user_flashcard WHERE user_id=$1 AND card_id=$2`, ownerID, card2).Scan(&uf2); err != nil {
		t.Fatal(err)
	}
	initEasy := flashcardreview.NewDefaultFSRSScheduler().Next(nil, flashcardreview.GradeEasy, t0)
	if _, err := db.Exec(ctx, `UPDATE learning.user_flashcard SET state='review', repetitions=1, interval_days=$2, stability=$3, difficulty=$4, due_at=$5, last_reviewed_at=$6, scheduler_algorithm='fsrs6-default' WHERE id=$1`,
		uf2, initEasy.IntervalDays, initEasy.Stability, initEasy.Difficulty, initEasy.Due, t0); err != nil {
		t.Fatal(err)
	}
	if _, err := db.Exec(ctx, `INSERT INTO learning.review_event (user_id, user_flashcard_id, client_mutation_id, rating, elapsed_ms, previous_due_at, next_due_at, reviewed_at)
		VALUES ($1, $2, 'cross-mut/2', 'easy', 3456, $3, $4, $3)`, ownerID, uf2, t0, initEasy.Due); err != nil {
		t.Fatal(err)
	}

	// Reusing cross-mut/2 on a DIFFERENT card (dc1) must be rejected as invalid without writing an attempt.
	attWrongCard := fmt.Sprintf(`{"items":[{"clientMutationId":"cross-mut/2","deckCardId":%q,"skill":"selfRecall","result":"remembered","answeredAt":%q}]}`,
		dc1, t0.Format(time.RFC3339Nano))
	rrWrongCard := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/attempts:batch", attWrongCard, true)
	var outWrongCard struct {
		Results []flashcardreview.ReviewAttemptBatchResult `json:"results"`
	}
	if err := json.Unmarshal(rrWrongCard.Body.Bytes(), &outWrongCard); err != nil || len(outWrongCard.Results) != 1 {
		t.Fatalf("decode wrong-card att: %+v err=%v", outWrongCard, err)
	}

	// Edit card2's text AFTER the historical review_event at t0 so current card content has a new SHA-256 hash.
	tEdit := t0.Add(20 * time.Second)
	editDeckBody := fmt.Sprintf(`{
		"clientMutationId":"cross-edit-card2",
		"titleVi":"Cross Endpoint Dedupe Deck",
		"updatedAt":%q,
		"cards":[
			{"deckCardId":%q,"frontText":"重複一","backText":"card one","position":0,"updatedAt":%q},
			{"deckCardId":%q,"frontText":"重複二","backText":"card two edited after review","position":1,"updatedAt":%q}
		]
	}`, tEdit.Format(time.RFC3339Nano), dc1, t0.Format(time.RFC3339Nano), dc2, tEdit.Format(time.RFC3339Nano))
	if rr := audit159Wave7Request(t, router, ownerToken, http.MethodPut, "/api/flashcards/sync/decks/"+deck.ID, editDeckBody, true); rr.Code != http.StatusOK {
		t.Fatalf("edit card2 before retry status=%d body=%s", rr.Code, rr.Body.String())
	}
	postEditHash := flashcardreview.ComputeCardContentVersion("重複二", "", "card two edited after review")

	tRetrySkew := t0.Add(45 * time.Second)
	att2 := fmt.Sprintf(`{"items":[{"clientMutationId":"cross-mut/2","deckCardId":%q,"skill":"selfRecall","result":"remembered","contentVersion":%q,"elapsedMs":999,"answeredAt":%q}]}`,
		dc2, postEditHash, tRetrySkew.Format(time.RFC3339Nano))
	rrAtt2 := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/attempts:batch", att2, true)
	var outAtt2 struct {
		Results []flashcardreview.ReviewAttemptBatchResult `json:"results"`
	}
	if err := json.Unmarshal(rrAtt2.Body.Bytes(), &outAtt2); err != nil || len(outAtt2.Results) != 1 {
		t.Fatalf("decode att2: %+v err=%v", outAtt2, err)
	}
	var reps2 int
	if err := db.QueryRow(ctx, `SELECT repetitions FROM learning.user_flashcard WHERE id=$1`, uf2).Scan(&reps2); err != nil {
		t.Fatal(err)
	}
	if outAtt2.Results[0].Status != "duplicate" || outAtt2.Results[0].ServerSeq <= 0 || reps2 != 1 {
		t.Fatalf("cross-endpoint duplicate mutation applied FSRS twice in attempts:batch: res=%+v reps=%d, want duplicate with serverSeq>0 and reps=1",
			outAtt2.Results[0], reps2)
	}
	if outWrongCard.Results[0].OK || outWrongCard.Results[0].Status != "invalid" {
		t.Fatalf("cross-card clientMutationId reuse was not rejected as invalid: %+v", outWrongCard.Results[0])
	}

	rrPullCross := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/reviews/attempts?afterSeq=0&limit=20", "", false)
	var pulledCross struct {
		Items []struct {
			ClientMutationID string    `json:"clientMutationId"`
			DeckCardID       string    `json:"deckCardId"`
			Rating           *string   `json:"rating"`
			ContentVersion   string    `json:"contentVersion"`
			ElapsedMs        *int      `json:"elapsedMs"`
			AnsweredAt       time.Time `json:"answeredAt"`
		} `json:"items"`
	}
	if err := json.Unmarshal(rrPullCross.Body.Bytes(), &pulledCross); err != nil {
		t.Fatal(err)
	}
	var foundCross2 bool
	for _, it := range pulledCross.Items {
		if it.ClientMutationID == "cross-mut/2" {
			foundCross2 = true
			if it.DeckCardID != dc2 || it.Rating == nil || *it.Rating != "easy" || it.ElapsedMs == nil || *it.ElapsedMs != 3456 || !it.AnsweredAt.Equal(t0) {
				t.Fatalf("event-only duplicate backfill overwrote original review_event fields: got %+v, want dc2=%s rating=easy elapsedMs=3456 answeredAt=%s",
					it, dc2, t0)
			}
			if it.ContentVersion != "" {
				t.Fatalf("event-only duplicate backfill mislabeled historical review with post-edit contentVersion=%q, want empty string", it.ContentVersion)
			}
		}
	}
	if !foundCross2 {
		t.Fatalf("expected backfilled attempt for cross-mut/2 in pull response, got %+v", pulledCross.Items)
	}
}

// Finding 9: Web single Easy reviews and batch Easy reviews must preserve rating="easy" when
// mirrored into client_review_attempt and round-trip 8-day FSRS-6 GradeEasy schedules (not 2-day Good).
func TestFix10MirroredEasyReviewsPreserveEasyGradeAcrossSingleAndBatch(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	router, ownerID, ownerToken := audit159Wave7Router(t, db)

	deck, err := flashcarddeck.NewStore(db).CreateDeck(ctx, flashcarddeck.CreateDeckInput{
		UserID: ownerID,
		Name:   "Easy Mirror Parity Deck",
		Cards: []flashcarddeck.DeckCardInput{
			{FrontText: "簡単一", BackText: "easy single"},
			{FrontText: "簡単二", BackText: "easy batch"},
			{FrontText: "簡単三", BackText: "easy attempt push"},
		},
	})
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(ctx, `DELETE FROM learning.client_review_attempt WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.review_event WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE user_id=$1`, ownerID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_card WHERE deck_id=$1`, deck.ID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id=$1`, deck.ID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck WHERE id=$1`, deck.ID)
	})

	detail, err := flashcarddeck.NewStore(db).GetDeck(ctx, ownerID, deck.ID)
	if err != nil || len(detail.Cards) != 3 {
		t.Fatal(err)
	}
	dc1, card1 := detail.Cards[0].ID, detail.Cards[0].Card.ID
	dc2, card2 := detail.Cards[1].ID, detail.Cards[1].Card.ID
	dc3, card3 := detail.Cards[2].ID, detail.Cards[2].Card.ID

	var uf1 string
	if err := db.QueryRow(ctx, `SELECT id::text FROM learning.user_flashcard WHERE user_id=$1 AND card_id=$2`, ownerID, card1).Scan(&uf1); err != nil {
		t.Fatal(err)
	}

	t0 := time.Now().UTC().Add(-1 * time.Minute).Truncate(time.Millisecond)

	// 1. Web single review with rating="easy" schedules 8 days (w[3]=8.2956) on new card.
	rrSingle := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/"+uf1,
		fmt.Sprintf(`{"rating":"easy","reviewedAt":%q}`, t0.Format(time.RFC3339Nano)), true)
	if rrSingle.Code != http.StatusOK {
		t.Fatalf("single easy review status=%d body=%s", rrSingle.Code, rrSingle.Body.String())
	}

	// 2. Batch review with rating="easy" schedules 8 days on new card.
	rrBatch := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/batch",
		fmt.Sprintf(`{"items":[{"clientMutationId":"easy-batch/1","deckCardId":%q,"rating":"easy","reviewedAt":%q}]}`, dc2, t0.Format(time.RFC3339Nano)), true)
	if rrBatch.Code != http.StatusOK {
		t.Fatalf("batch easy review status=%d body=%s", rrBatch.Code, rrBatch.Body.String())
	}

	// 3. Pull attempts: BOTH mirrored attempts must carry rating="easy" (while keeping result="remembered", hints=[]).
	rrPull := audit159Wave7Request(t, router, ownerToken, http.MethodGet, "/api/flashcards/reviews/attempts?afterSeq=0&limit=20", "", false)
	var pulled struct {
		Items []struct {
			DeckCardID string   `json:"deckCardId"`
			Skill      string   `json:"skill"`
			Result     string   `json:"result"`
			Hints      []string `json:"hints"`
			Rating     *string  `json:"rating"`
		} `json:"items"`
	}
	if err := json.Unmarshal(rrPull.Body.Bytes(), &pulled); err != nil || len(pulled.Items) != 2 {
		t.Fatalf("pull mirrored easy attempts: %+v err=%v", pulled, err)
	}
	byDC := map[string]*string{}
	for _, item := range pulled.Items {
		if item.Skill != "selfRecall" || item.Result != "remembered" || len(item.Hints) != 0 {
			t.Fatalf("unexpected mirrored attempt base fields: %+v", item)
		}
		byDC[item.DeckCardID] = item.Rating
	}
	if byDC[dc1] == nil || *byDC[dc1] != "easy" || byDC[dc2] == nil || *byDC[dc2] != "easy" {
		t.Fatalf("mirrored easy review lost easy rating: dc1=%v dc2=%v", byDC[dc1], byDC[dc2])
	}

	// 4. Pushing a selfRecall attempt carrying rating="easy" to attempts:batch produces the exact 8-day schedule (not 2-day Good).
	rrAttEasy := audit159Wave7Request(t, router, ownerToken, http.MethodPost, "/api/flashcards/reviews/attempts:batch",
		fmt.Sprintf(`{"items":[{"clientMutationId":"easy-att/3","deckCardId":%q,"skill":"selfRecall","result":"remembered","hints":[],"rating":"easy","answeredAt":%q}]}`,
			dc3, t0.Format(time.RFC3339Nano)), true)
	if rrAttEasy.Code != http.StatusOK {
		t.Fatalf("attempts:batch easy status=%d body=%s", rrAttEasy.Code, rrAttEasy.Body.String())
	}

	for idx, cID := range []string{card1, card2, card3} {
		var interval int
		var stab float64
		if err := db.QueryRow(ctx, `SELECT interval_days, stability FROM learning.user_flashcard WHERE user_id=$1 AND card_id=$2`, ownerID, cID).Scan(&interval, &stab); err != nil {
			t.Fatal(err)
		}
		if interval != 8 || math.Abs(stab-8.2956) > 1e-6 {
			t.Fatalf("card %d easy schedule mismatch: interval=%d stability=%.6f, want 8 and 8.2956", idx+1, interval, stab)
		}
	}
}

func TestFix10WebPatchResetsSyncClocks(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	router, userID, token := audit159Wave7Router(t, db)
	deckID, cardID := uuid.NewString(), uuid.NewString()
	t.Cleanup(func() {
		_, _ = db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE user_id=$1`, userID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck WHERE id=$1`, deckID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE source_id=$1`, deckID)
	})
	syncPath := "/api/flashcards/sync/decks/" + deckID
	push := func(title, front string, ts time.Time) flashcarddeck.DeckSyncSnapshot {
		t.Helper()
		body := fmt.Sprintf(`{"titleVi":%q,"updatedAt":%q,"cards":[{"deckCardId":%q,"frontText":%q,"backText":"translation","updatedAt":%q}]}`,
			title, ts.Format(time.RFC3339Nano), cardID, front, ts.Format(time.RFC3339Nano))
		rr := audit159Wave7Request(t, router, token, http.MethodPut, syncPath, body, true)
		var snap flashcarddeck.DeckSyncSnapshot
		if err := json.Unmarshal(rr.Body.Bytes(), &snap); rr.Code != http.StatusOK || err != nil {
			t.Fatalf("sync PUT status=%d body=%s err=%v", rr.Code, rr.Body.String(), err)
		}
		return snap
	}
	push("Skewed deck", "時差", time.Now().Add(2*time.Hour).UTC())
	body := fmt.Sprintf(`{"titleVi":"Web deck","cards":[{"deckCardId":%q,"frontText":"ウェブ","backText":"translation"}]}`, cardID)
	rr := audit159Wave7Request(t, router, token, http.MethodPatch, "/api/flashcards/decks/"+deckID, body, true)
	if rr.Code != http.StatusOK {
		t.Fatalf("web PATCH status=%d body=%s", rr.Code, rr.Body.String())
	}
	var clocksMatch bool
	if err := db.QueryRow(ctx, `SELECT
		(d.raw_client_updated_at IS NOT DISTINCT FROM d.client_updated_at)
		AND (dc.raw_client_updated_at IS NOT DISTINCT FROM dc.client_updated_at)
		FROM learning.deck d JOIN learning.deck_card dc ON dc.deck_id=d.id WHERE dc.id=$1`, cardID).Scan(&clocksMatch); err != nil {
		t.Fatal(err)
	}
	if !clocksMatch {
		t.Fatal("web PATCH left raw clocks inconsistent with effective clocks")
	}
	snap := push("Corrected clock deck", "修正", time.Now().Add(2*time.Minute).UTC())
	if snap.TitleVi != "Corrected clock deck" || len(snap.Cards) != 1 || snap.Cards[0].FrontText != "修正" {
		t.Fatalf("newer edit from corrected clock dropped: %+v", snap)
	}
}

func TestFix10ReviewBatchRejectsSwitchedLearner(t *testing.T) {
	db := testPool(t)
	router, _, switchedToken := audit159Wave7Router(t, db)
	body := fmt.Sprintf(`{"userId":%q,"items":[{"clientMutationId":"queued-for-original-learner","userFlashcardId":%q,"rating":"good"}]}`,
		uuid.NewString(), uuid.NewString())
	rr := audit159Wave7Request(t, router, switchedToken, http.MethodPost, "/api/flashcards/reviews/batch", body, true)
	if rr.Code != http.StatusConflict {
		t.Fatalf("batch accepted a different learner: status=%d body=%s", rr.Code, rr.Body.String())
	}
}

func TestFix10DeckSyncMutationErasureCascades(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	userID, deckID := uuid.NewString(), uuid.NewString()
	seedActiveUser(t, db, userID, "Disposable sync learner", userID+"@example.test", "")
	t.Cleanup(func() {
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_sync_mutation WHERE user_id=$1`, userID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck WHERE id=$1`, deckID)
	})
	if _, err := flashcarddeck.NewStore(db).UpsertSyncDeck(ctx, userID, deckID, flashcarddeck.SyncDeckInput{
		TitleVi: "Deck with recorded mutation", ClientMutationID: "erasure-cascade",
	}); err != nil {
		t.Fatal(err)
	}
	hasMutation := func() bool {
		t.Helper()
		var found bool
		if err := db.QueryRow(ctx, `SELECT EXISTS (SELECT 1 FROM learning.deck_sync_mutation WHERE user_id=$1)`, userID).Scan(&found); err != nil {
			t.Fatal(err)
		}
		return found
	}
	if !hasMutation() {
		t.Fatal("missing recorded deck mutation before erasure")
	}
	// Account deletion and admin-confirmed erasure both delete this profile row.
	if _, err := db.Exec(ctx, `DELETE FROM profile.user_profile WHERE id=$1`, userID); err != nil {
		t.Fatal(err)
	}
	if hasMutation() {
		t.Fatal("deck sync mutation retained after profile erasure")
	}
}

func TestFix10ReviewBatchExactRetrySurvivesVariantFork(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	router, userID, token := audit159Wave7Router(t, db)
	store := flashcarddeck.NewStore(db)
	deck, err := store.CreateDeck(ctx, flashcarddeck.CreateDeckInput{
		UserID: userID, Name: "Original review deck",
		Cards: []flashcarddeck.DeckCardInput{{FrontText: "元", BackText: "original"}},
	})
	if err != nil {
		t.Fatal(err)
	}
	detail, err := store.GetDeck(ctx, userID, deck.ID)
	if err != nil || len(detail.Cards) != 1 {
		t.Fatalf("load deck: %+v, %v", detail, err)
	}
	linkID, variantID := detail.Cards[0].ID, detail.Cards[0].Card.ID
	other, err := store.CreateDeck(ctx, flashcarddeck.CreateDeckInput{UserID: userID, Name: "Shared review deck"})
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(ctx, `DELETE FROM learning.client_review_attempt WHERE user_id=$1`, userID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.review_event WHERE user_id=$1`, userID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE user_id=$1`, userID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck WHERE id IN ($1,$2)`, deck.ID, other.ID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE source_id=$1`, deck.ID)
	})
	if _, err := db.Exec(ctx, `INSERT INTO learning.deck_card (deck_id, card_id, position) VALUES ($1,$2,0)`, other.ID, variantID); err != nil {
		t.Fatal(err)
	}
	batch := fmt.Sprintf(`{"items":[{"clientMutationId":"forked-review","deckCardId":%q,"rating":"good"}]}`, linkID)
	review := func(want string) {
		t.Helper()
		rr := audit159Wave7Request(t, router, token, http.MethodPost, "/api/flashcards/reviews/batch", batch, true)
		var reply struct {
			Results []flashcardreview.BatchReviewResult `json:"results"`
		}
		if err := json.Unmarshal(rr.Body.Bytes(), &reply); err != nil || rr.Code != http.StatusOK ||
			len(reply.Results) != 1 || reply.Results[0].Status != want {
			t.Fatalf("review batch wanted %q: status=%d body=%s err=%v", want, rr.Code, rr.Body.String(), err)
		}
	}
	review("applied")
	edit := fmt.Sprintf(`{"cards":[{"deckCardId":%q,"frontText":"編集","backText":"forked"}]}`, linkID)
	rr := audit159Wave7Request(t, router, token, http.MethodPatch, "/api/flashcards/decks/"+deck.ID, edit, true)
	if rr.Code != http.StatusOK {
		t.Fatalf("fork card: status=%d body=%s", rr.Code, rr.Body.String())
	}
	forked, err := store.GetDeck(ctx, userID, deck.ID)
	if err != nil || len(forked.Cards) != 1 || forked.Cards[0].ID != linkID || forked.Cards[0].Card.ID == variantID {
		t.Fatalf("expected a fork with the original deck-card ID: %+v err=%v", forked, err)
	}
	review("duplicate")
	var reviews int
	if err := db.QueryRow(ctx, `SELECT count(*) FROM learning.review_event WHERE user_id=$1`, userID).Scan(&reviews); err != nil || reviews != 1 {
		t.Fatalf("expected one review after exact retry, got %d err=%v", reviews, err)
	}
}
