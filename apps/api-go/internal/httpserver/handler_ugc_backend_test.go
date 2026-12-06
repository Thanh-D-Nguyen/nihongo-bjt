package httpserver

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgconn"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/authn"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/credential"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/flashcarddeck"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/flashcardreview"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/profile"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/session"
)

const ugcDecks = "/api/flashcards/decks"

type ugcTestFixture struct {
	db       *pgxpool.Pool
	store    *flashcarddeck.Store
	sessions *session.Store
	server   *httptest.Server
}

func newUGCTestFixture(t *testing.T) ugcTestFixture {
	t.Helper()
	db := testPool(t)
	store := flashcarddeck.NewStore(db)
	sessions := session.NewStore(db)
	limiter, err := authn.NewRateLimiter(authn.DefaultRateLimiterConfig())
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(limiter.Stop)
	router := NewRouter(Dependencies{
		Config: &config.Config{CORSOrigins: []string{audit159w6Origin}},
		Logger: testLogger(), DBPool: db, SessionStore: sessions, RateLimiter: limiter,
		FlashcardDeckStore: store, FlashcardReviewStore: flashcardreview.NewStore(db), CredentialStore: credential.NewStore(db), ProfileStore: profile.NewStore(db),
	})
	server := httptest.NewServer(router)
	t.Cleanup(server.Close)
	return ugcTestFixture{db: db, store: store, sessions: sessions, server: server}
}

func (f ugcTestFixture) account(t *testing.T) (string, string) {
	ctx := context.Background()
	t.Helper()
	id := newUUID(t)
	seedActiveUser(t, f.db, id, "UGC fixture", id+"@example.test", "")
	t.Cleanup(func() {
		// Delete fixture decks explicitly so exercising the baseline also leaves no public fixtures.
		if _, err := f.db.Exec(ctx, `DELETE FROM learning.deck WHERE owner_user_id=$1`, id); err != nil {
			t.Error(err)
		}
		if _, err := f.db.Exec(ctx, `DELETE FROM profile.user_profile WHERE id=$1`, id); err != nil {
			t.Error(err)
		}
	})
	return id, createLearnerSession(t, f.sessions, id)
}

func (f ugcTestFixture) request(t *testing.T, method, path, token, body string, expected int) map[string]any {
	t.Helper()
	req, err := http.NewRequest(method, f.server.URL+path, strings.NewReader(body))
	if err != nil {
		t.Fatal(err)
	}
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Origin", audit159w6Origin)
	if token != "" {
		req.Header.Set("Authorization", "Bearer "+token)
	}
	res, err := f.server.Client().Do(req)
	if err != nil {
		t.Fatal(err)
	}
	defer res.Body.Close()
	var result map[string]any
	if res.StatusCode != http.StatusNoContent {
		_ = json.NewDecoder(res.Body).Decode(&result)
	}
	if res.StatusCode != expected {
		t.Fatalf("UGC contract: %s %s returned %d, want %d (body %v)", method, path, res.StatusCode, expected, result)
	}
	return result
}

func (f ugcTestFixture) createShared(t *testing.T, author, visibility string) (string, string, string) {
	t.Helper()
	body := f.request(t, "POST", ugcDecks, author, fmt.Sprintf(`{"name":"Greetings","visibility":%q,"cards":[{"frontText":"会議","backText":"meeting"}]}`, visibility), 201)
	id := body["id"].(string)
	link := f.request(t, "POST", ugcDecks+"/"+id+"/share", author, "", 200)["shareToken"].(string)
	deck, err := f.store.GetDeck(context.Background(), body["ownerUserId"].(string), id)
	if err != nil || len(deck.Cards) != 1 {
		t.Fatalf("load fixture cards: %v", err)
	}
	return id, link, deck.Cards[0].Card.ID
}

func TestUGCBackendHTTP(t *testing.T) {
	f := newUGCTestFixture(t)
	ctx := context.Background()
	t.Run("reject public title", func(t *testing.T) {
		_, author := f.account(t)
		f.request(t, "POST", ugcDecks, author, `{"name":"ＮＡＺＩ ＰＲＯＰＡＧＡＮＤＡ","visibility":"public"}`, 422)
	})
	t.Run("classify threats and benign learning phrases", func(t *testing.T) {
		_, author := f.account(t)
		for _, phrase := range []string{
			"I'm going to stab you", "I will murder you", "I want to kill you", "I'll find and hurt you",
			"I'm coming to kill you", "お前を刺す", "お前を殺したい", "tao sẽ bắn mày", "tao muốn giết mày",
		} {
			body := fmt.Sprintf(`{"name":"Practice","visibility":"public","cards":[{"frontText":"Practice","backText":"exercise","note":%q}]}`, phrase)
			result := f.request(t, "POST", ugcDecks, author, body, 422)
			if result["code"] != "deck_publication_rejected" {
				t.Fatalf("UGC contract: publication rejection missing stable code: %v", result)
			}
		}
		for _, phrase := range []string{"The farmer will kill weeds", "shoot a photo", "殺菌効果", "bắn ảnh chân dung"} {
			body := fmt.Sprintf(`{"name":"Practice","visibility":"public","cards":[{"frontText":"Practice","backText":%q}]}`, phrase)
			f.request(t, "POST", ugcDecks, author, body, 201)
		}
	})
	t.Run("reject share with objectionable card", func(t *testing.T) {
		_, author := f.account(t)
		body := f.request(t, "POST", ugcDecks, author, `{"name":"Vocabulary","cards":[{"frontText":"見出し","backText":"rape threat"}]}`, 201)
		id := body["id"].(string)
		f.request(t, "POST", ugcDecks+"/"+id+"/share", author, "", 422)
	})
	t.Run("reject objectionable edit to shared deck", func(t *testing.T) {
		_, author := f.account(t)
		id, link, _ := f.createShared(t, author, "private")
		f.request(t, "PATCH", ugcDecks+"/"+id, author, `{"description":"kill yourself"}`, 422)
		f.request(t, "GET", "/api/public/decks/"+link, "", "", 200)
	})
	t.Run("foreign detail uses one snapshot across a private edit", func(t *testing.T) {
		_, author := f.account(t)
		viewerID, _ := f.account(t)
		deckID, _, cardID := f.createShared(t, author, "public")
		ctx, cancel := context.WithTimeout(ctx, 8*time.Second)
		defer cancel()
		edit, err := f.db.Begin(ctx)
		if err != nil {
			t.Fatal(err)
		}
		defer edit.Rollback(ctx)
		// Let the deck lookup run, but delay the card query until the
		// private edit commits. The reader must see the earlier cards.
		if _, err := edit.Exec(ctx, `LOCK TABLE media.asset IN ACCESS EXCLUSIVE MODE`); err != nil {
			t.Fatal(err)
		}
		if _, err := edit.Exec(ctx, `UPDATE learning.deck SET visibility='private',share_token=NULL WHERE id=$1`, deckID); err != nil {
			t.Fatal(err)
		}
		if _, err := edit.Exec(ctx, `UPDATE learning.flashcard_variant SET back_text='rape threat' WHERE id=$1`, cardID); err != nil {
			t.Fatal(err)
		}
		type readResult struct {
			deck *flashcarddeck.DeckDetail
			err  error
		}
		result := make(chan readResult, 1)
		go func() {
			deck, err := f.store.GetDeck(ctx, viewerID, deckID)
			result <- readResult{deck, err}
		}()
		ticker := time.NewTicker(20 * time.Millisecond)
		defer ticker.Stop()
		for {
			select {
			case <-ctx.Done():
				t.Fatal(ctx.Err())
			case read := <-result:
				t.Fatalf("detail completed before its card query waited: %v", read.err)
			case <-ticker.C:
			}
			var waiting bool
			if err := f.db.QueryRow(ctx, `SELECT EXISTS(SELECT 1 FROM pg_locks
				WHERE relation='media.asset'::regclass AND NOT granted)`).Scan(&waiting); err != nil {
				t.Fatal(err)
			}
			if waiting {
				break
			}
		}
		if err := edit.Commit(ctx); err != nil {
			t.Fatal(err)
		}
		read := <-result
		if read.err != nil || len(read.deck.Cards) != 1 || read.deck.Cards[0].Card.BackText != "meeting" {
			t.Fatalf("UGC contract: foreign detail did not preserve its authorized snapshot: %+v, %v", read.deck, read.err)
		}
	})
	t.Run("hold unscreened images even when rights are cleared", func(t *testing.T) {
		authorID, author := f.account(t)
		var assetID string
		if err := f.db.QueryRow(ctx, `INSERT INTO media.asset (owner_user_id, object_key, mime_type, status, rights_status, updated_at)
			VALUES ($1, gen_random_uuid()::text, 'image/png','active','cleared',now()) RETURNING id`, authorID).Scan(&assetID); err != nil {
			t.Fatal(err)
		}
		t.Cleanup(func() {
			if _, err := f.db.Exec(ctx, `DELETE FROM learning.card_media_link WHERE asset_id=$1`, assetID); err != nil {
				t.Error(err)
			}
			if _, err := f.db.Exec(ctx, `DELETE FROM media.asset WHERE id=$1`, assetID); err != nil {
				t.Error(err)
			}
		})
		body := f.request(t, "POST", ugcDecks, author, fmt.Sprintf(`{"name":"Image vocabulary","cards":[{"frontText":"絵","backText":"image","primaryImageAssetId":%q}]}`, assetID), 201)
		id := body["id"].(string)
		f.request(t, "POST", ugcDecks+"/"+id+"/share", author, "", 422)
		f.request(t, "PATCH", ugcDecks+"/"+id, author, `{"visibility":"public"}`, 422)
		var pgErr *pgconn.PgError
		if _, err := f.db.Exec(ctx, `UPDATE learning.deck SET visibility='public' WHERE id=$1`, id); !errors.As(err, &pgErr) || pgErr.ConstraintName != "ugc_publication_screening" {
			// The baseline runs without the migration. This assertion proves
			// writers that do not call the HTTP publication handler are covered.
			t.Fatalf("UGC contract: direct publication of image returned %v", err)
		}
	})
}

func TestUGCBackendReports(t *testing.T) {
	f := newUGCTestFixture(t)
	ctx := context.Background()
	t.Run("report shared deck and card", func(t *testing.T) {
		_, author := f.account(t)
		viewerID, viewer := f.account(t)
		id, token, card := f.createShared(t, author, "private")
		shared := "/api/public/decks/" + token
		f.request(t, "POST", shared+"/report", "", `{"reason":"abuse"}`, 401)
		for i := 0; i < 2; i++ {
			f.request(t, "POST", shared+"/report", viewer, `{"reason":"abuse"}`, 200)
			f.request(t, "POST", "/api/flashcards/cards/"+card+"/report", viewer, fmt.Sprintf(`{"reason":"abuse","shareToken":%q}`, token), 200)
		}
		f.request(t, "POST", "/api/flashcards/cards/"+card+"/report", viewer, `{"reason":"abuse"}`, 404)
		cardReport := "/api/flashcards/cards/" + card + "/report"
		_, wrongToken, _ := f.createShared(t, author, "private")
		f.request(t, "POST", cardReport, viewer, fmt.Sprintf(`{"reason":"abuse","shareToken":%q}`, wrongToken), 404)
		f.request(t, "POST", cardReport, author, fmt.Sprintf(`{"reason":"abuse","shareToken":%q}`, token), 404)
		rows, err := f.db.Query(ctx, `SELECT t.target_type || ':' || t.target_id::text
			FROM ops.deck_report_target t JOIN ops.deck_report r ON r.id=t.report_id
			WHERE r.deck_id=$1 AND r.reporter_user_id=$2 AND r.reason='abuse' AND t.created_at IS NOT NULL
			ORDER BY t.target_type`, id, viewerID)
		if err != nil {
			t.Fatal(err)
		}
		targets, err := pgx.CollectRows(rows, pgx.RowTo[string])
		want := []string{"card:" + card, "shared_deck:" + id}
		if err != nil || fmt.Sprint(targets) != fmt.Sprint(want) {
			t.Fatalf("UGC contract: report targets %v, want %v (%v)", targets, want, err)
		}
		if _, err := f.db.Exec(ctx, `UPDATE ops.deck_report SET status='dismissed'
			WHERE deck_id=$1 AND reporter_user_id=$2 AND reason='abuse'`, id, viewerID); err != nil {
			t.Fatal(err)
		}
		status := func() string {
			t.Helper()
			var v string
			if err := f.db.QueryRow(ctx, `SELECT status FROM ops.deck_report
				WHERE deck_id=$1 AND reporter_user_id=$2 AND reason='abuse'`, id, viewerID).Scan(&v); err != nil {
				t.Fatal(err)
			}
			return v
		}
		f.request(t, "POST", shared+"/report", viewer, `{"reason":"abuse"}`, 200)
		if got := status(); got != "dismissed" {
			t.Fatalf("retry changed reviewed disposition: %s", got)
		}
		f.request(t, "DELETE", ugcDecks+"/"+id+"/share", author, "", 200)
		f.request(t, "POST", shared+"/report", viewer, `{"reason":"abuse"}`, 404)
		newToken := f.request(t, "POST", ugcDecks+"/"+id+"/share", author, "", 200)["shareToken"].(string)
		newShared := "/api/public/decks/" + newToken
		f.request(t, "POST", newShared+"/report", viewer, `{"reason":"abuse"}`, 200)
		if got := status(); got != "pending" {
			t.Fatalf("UGC contract: replacement link did not reopen the queue item: %s", got)
		}
		if _, err := f.db.Exec(ctx, `UPDATE ops.deck_report SET status='dismissed'
			WHERE deck_id=$1 AND reporter_user_id=$2 AND reason='abuse'`, id, viewerID); err != nil {
			t.Fatal(err)
		}
		f.request(t, "POST", newShared+"/report", viewer, `{"reason":"abuse"}`, 200)
		if got := status(); got != "dismissed" {
			t.Fatalf("UGC contract: replacement link retry changed reviewed disposition: %s", got)
		}
		f.request(t, "POST", cardReport, viewer, fmt.Sprintf(`{"reason":"abuse","shareToken":%q}`, newToken), 200)
		if got := status(); got != "pending" {
			t.Fatalf("UGC contract: card report on replacement link did not reopen the queue item: %s", got)
		}
		var count int
		if err := f.db.QueryRow(ctx, `SELECT count(*) FROM ops.deck_report_target t JOIN ops.deck_report r ON r.id=t.report_id
			WHERE r.deck_id=$1 AND r.reporter_user_id=$2 AND r.reason='abuse'`, id, viewerID).Scan(&count); err != nil || count != 4 {
			t.Fatalf("UGC contract: expected two targets per link, got %d (%v)", count, err)
		}
		if _, err := f.db.Exec(ctx, `UPDATE ops.deck_report SET status='dismissed'
			WHERE deck_id=$1 AND reporter_user_id=$2 AND reason='abuse'`, id, viewerID); err != nil {
			t.Fatal(err)
		}

		f.request(t, "PATCH", ugcDecks+"/"+id, author, `{"visibility":"public"}`, 200)
		f.request(t, "POST", ugcDecks+"/"+id+"/report", viewer, `{"reason":"abuse"}`, 200)
		if got := status(); got != "pending" {
			t.Fatalf("new public target did not reopen the queue item: %s", got)
		}
		if _, err := f.db.Exec(ctx, `UPDATE ops.deck_report SET status='dismissed'
			WHERE deck_id=$1 AND reporter_user_id=$2 AND reason='abuse'`, id, viewerID); err != nil {
			t.Fatal(err)
		}
		f.request(t, "PATCH", ugcDecks+"/"+id, author, `{"description":"A revised lesson"}`, 200)
		f.request(t, "POST", newShared+"/report", viewer, `{"reason":"abuse"}`, 200)
		if got := status(); got != "pending" {
			t.Fatalf("UGC contract: new content on the same link did not reopen the queue item: %s", got)
		}
		publicID, _, publicCard := f.createShared(t, author, "public")
		// This is the base writer's three-column insert and conflict key.
		const legacyReport = `INSERT INTO ops.deck_report (reporter_user_id,deck_id,reason)
			SELECT $1,d.id,$3 FROM learning.deck d WHERE d.id=$2 AND d.visibility='public'
			ON CONFLICT (reporter_user_id,deck_id,reason) DO NOTHING`
		tag, err := f.db.Exec(ctx, legacyReport, viewerID, publicID, "abuse")
		if err != nil || tag.RowsAffected() != 1 {
			t.Fatalf("legacy report insert: %v", err)
		}
		if _, err := f.db.Exec(ctx, `UPDATE ops.deck_report SET status='dismissed'
			WHERE deck_id=$1 AND reporter_user_id=$2 AND reason='abuse'`, publicID, viewerID); err != nil {
			t.Fatal(err)
		}
		f.request(t, "POST", ugcDecks+"/"+publicID+"/report", viewer, `{"reason":"abuse"}`, 200)
		var legacyStatus string
		if err := f.db.QueryRow(ctx, `SELECT status FROM ops.deck_report
			WHERE deck_id=$1 AND reporter_user_id=$2 AND reason='abuse'`, publicID, viewerID).Scan(&legacyStatus); err != nil || legacyStatus != "dismissed" {
			t.Fatalf("UGC contract: an unchanged legacy report retry changed status to %q (%v)", legacyStatus, err)
		}
		if _, err := f.db.Exec(ctx, legacyReport, viewerID, publicID, "other"); err != nil {
			t.Fatal(err)
		}
		f.request(t, "PATCH", ugcDecks+"/"+publicID, author, `{"name":"Legacy report edited"}`, 200)
		if _, err := f.db.Exec(ctx, `UPDATE ops.deck_report SET status='dismissed'
			WHERE deck_id=$1 AND reporter_user_id=$2 AND reason='other'`, publicID, viewerID); err != nil {
			t.Fatal(err)
		}
		var legacyTitle string
		if err := f.db.QueryRow(ctx, `SELECT t.snapshot->>'titleVi'
			FROM ops.deck_report_target t JOIN ops.deck_report r ON r.id=t.report_id
			WHERE r.deck_id=$1 AND r.reporter_user_id=$2 AND r.reason='other'`, publicID, viewerID).Scan(&legacyTitle); err != nil || legacyTitle != "Greetings" {
			t.Fatalf("UGC contract: legacy report lost its original title (%q, %v)", legacyTitle, err)
		}
		publicReport := "/api/flashcards/cards/" + publicCard + "/report"
		f.request(t, "POST", publicReport, viewer, fmt.Sprintf(`{"reason":"abuse","deckId":%q}`, id), 404)
		f.request(t, "POST", publicReport, viewer, fmt.Sprintf(`{"reason":"abuse","deckId":%q}`, publicID), 200)
		for revision := range 9 {
			f.request(t, "PATCH", ugcDecks+"/"+id, author, fmt.Sprintf(`{"description":"Lesson revision %d"}`, revision), 200)
			f.request(t, "POST", newShared+"/report", viewer, `{"reason":"abuse"}`, 200)
		}
		var newest string
		if err := f.db.QueryRow(ctx, `SELECT count(*), max(t.snapshot->>'descriptionVi')
			FROM ops.deck_report_target t JOIN ops.deck_report r ON r.id=t.report_id
			WHERE r.deck_id=$1 AND r.reporter_user_id=$2 AND r.reason='abuse' AND t.target_type='shared_deck'`, id, viewerID).Scan(&count, &newest); err != nil || count != 8 || newest != "Lesson revision 8" {
			t.Fatalf("UGC contract: expected the eight latest targets ending in revision 8, got %d %q (%v)", count, newest, err)
		}
		if err := f.db.QueryRow(ctx, `SELECT count(*) FROM ops.deck_report_target t JOIN ops.deck_report r ON r.id=t.report_id
			WHERE r.deck_id=$1 AND r.reporter_user_id=$2 AND r.reason='abuse' AND t.target_type='card'`, id, viewerID).Scan(&count); err != nil || count != 2 {
			t.Fatalf("UGC contract: trimming share link revisions removed card evidence (%d, %v)", count, err)
		}

		if _, err := f.db.Exec(ctx, `UPDATE learning.deck SET owner_user_id=NULL WHERE id=$1`, id); err != nil {
			t.Fatal(err)
		}
		t.Cleanup(func() {
			if _, err := f.db.Exec(ctx, `DELETE FROM learning.deck WHERE id=$1`, id); err != nil {
				t.Error(err)
			}
		})
		f.request(t, "POST", ugcDecks+"/"+id+"/report", viewer, `{"reason":"spam"}`, 200)
		f.request(t, "POST", newShared+"/report", viewer, `{"reason":"spam"}`, 200)
		f.request(t, "POST", cardReport, viewer, fmt.Sprintf(`{"reason":"spam","shareToken":%q}`, newToken), 200)
	})
}

func TestUGCBackendAuthorBlocks(t *testing.T) {
	f := newUGCTestFixture(t)
	ctx := context.Background()
	t.Run("block preview and clone and manage blocks", func(t *testing.T) {
		authorID, author := f.account(t)
		_, viewer := f.account(t)
		_, control := f.account(t)
		id, token, _ := f.createShared(t, author, "public")
		preview := "/api/public/decks/" + token
		f.request(t, "POST", ugcDecks+"/"+id+"/block-author", viewer, "", 200)
		// Blocking must not prevent reporting the same content afterwards.
		f.request(t, "POST", ugcDecks+"/"+id+"/report", viewer, `{"reason":"abuse"}`, 200)
		f.request(t, "POST", "/api/public/decks/"+token+"/report", viewer, `{"reason":"spam"}`, 200)
		f.request(t, "GET", preview, viewer, "", 403)
		f.request(t, "POST", ugcDecks+"/clone/"+token, viewer, "", 403)
		anonymous := f.request(t, "GET", preview, "", "", 200)
		if len(anonymous["sampleCards"].([]any)) != 1 || anonymous["authorId"] != nil || strings.Contains(fmt.Sprint(anonymous), authorID) {
			t.Fatalf("UGC contract: anonymous preview exposed author identity or lost its sample: %v", anonymous)
		}
		p := f.request(t, "GET", preview, control, "", 200)
		moderationID, _ := p["authorId"].(string)
		if _, err := uuid.Parse(moderationID); err != nil || strings.Contains(fmt.Sprint(p), authorID) {
			t.Fatalf("UGC contract: missing opaque author identity or exposed account identity: %v", p)
		}
		detail := f.request(t, "GET", ugcDecks+"/"+id, control, "", 200)
		if detail["authorId"] != moderationID || strings.Contains(fmt.Sprint(detail), authorID) {
			t.Fatalf("foreign deck returned an inconsistent or private author identity: %v", detail)
		}
		blocks := f.request(t, "GET", "/api/flashcards/author-blocks", viewer, "", 200)
		items := blocks["blocks"].([]any)
		if len(items) != 1 || items[0].(map[string]any)["authorId"] != moderationID || strings.Contains(fmt.Sprint(blocks), authorID) {
			t.Fatalf("UGC contract: block list %v", blocks)
		}
		f.request(t, "DELETE", "/api/flashcards/author-blocks/"+moderationID, control, "", 204)
		f.request(t, "DELETE", "/api/flashcards/author-blocks/"+authorID, viewer, "", 204)
		f.request(t, "GET", preview, viewer, "", 403)
		f.request(t, "DELETE", "/api/flashcards/author-blocks/"+moderationID, viewer, "", 204)
		f.request(t, "GET", preview, viewer, "", 200)
		f.request(t, "POST", ugcDecks+"/clone/"+token, viewer, "", 201)
		_, privateToken, _ := f.createShared(t, author, "private")
		f.request(t, "POST", "/api/public/decks/"+privateToken+"/block-author", viewer, "", 200)
		f.request(t, "GET", preview, viewer, "", 403)
	})
	t.Run("draft visibility agrees with moderation", func(t *testing.T) {
		_, author := f.account(t)
		_, viewer := f.account(t)
		id, token, _ := f.createShared(t, author, "public")
		if _, err := f.db.Exec(ctx, `UPDATE learning.deck SET status='draft' WHERE id=$1`, id); err != nil {
			t.Fatal(err)
		}
		f.request(t, "GET", ugcDecks+"/"+id, viewer, "", 404)
		f.request(t, "GET", ugcDecks+"/"+id, author, "", 200)
		f.request(t, "GET", "/api/public/decks/"+token, "", "", 404)
		f.request(t, "POST", ugcDecks+"/"+id+"/report", viewer, `{"reason":"abuse"}`, 404)
	})
}

func TestUGCBackendAccountDeletion(t *testing.T) {
	f := newUGCTestFixture(t)
	ctx := context.Background()
	t.Run("legacy profile deletion also purges publications", func(t *testing.T) {
		authorID, author := f.account(t)
		_, viewer := f.account(t)
		id, link, _ := f.createShared(t, author, "public")
		if _, err := f.db.Exec(ctx, `DELETE FROM profile.user_profile WHERE id=$1`, authorID); err != nil {
			t.Fatal(err)
		}
		f.request(t, "GET", ugcDecks+"/"+id, viewer, "", 404)
		f.request(t, "GET", "/api/public/decks/"+link, "", "", 404)
	})
	t.Run("preserve account when a captured Apple grant cannot be revoked", func(t *testing.T) {
		id, token := f.account(t)
		if _, err := f.db.Exec(ctx, `INSERT INTO auth.identity_provider_account (user_id,provider,provider_subject)
			VALUES ($1,'apple',$1::uuid::text)`, id); err != nil {
			t.Fatal(err)
		}
		t.Cleanup(func() {
			if _, err := f.db.Exec(ctx, `UPDATE auth.identity_provider_account SET apple_refresh_grants='{}'
				WHERE user_id=$1`, id); err != nil {
				var pgErr *pgconn.PgError
				if !errors.As(err, &pgErr) || pgErr.Code != "42703" {
					t.Error(err)
				}
			}
		})
		_, err := f.db.Exec(ctx, `UPDATE auth.identity_provider_account SET apple_refresh_grants='{"fixture":"AA=="}'
			WHERE user_id=$1`, id)
		if err != nil {
			// The pre-migration RED schema has no grant storage. CI also replays
			// against the expanded schema, where the old API hits the erase guard.
			var pgErr *pgconn.PgError
			if !errors.As(err, &pgErr) || pgErr.Code != "42703" {
				t.Fatal(err)
			}
		}
		f.request(t, "POST", "/api/auth/delete", token, "", 503)
		f.request(t, "GET", "/api/auth/me", token, "", 200)
	})
	t.Run("in-flight private deck insert cannot survive deletion", func(t *testing.T) {
		id, _ := f.account(t)
		ctx, cancel := context.WithTimeout(ctx, 10*time.Second)
		defer cancel()
		deleteTx, err := f.db.Begin(ctx)
		if err != nil {
			t.Fatal(err)
		}
		defer deleteTx.Rollback(ctx)
		if _, err := deleteTx.Exec(ctx, `SELECT id FROM profile.user_profile WHERE id=$1 FOR UPDATE`, id); err != nil {
			t.Fatal(err)
		}
		raceQuery := "/* ugc-owner-race-" + id + " */"
		result := make(chan error, 1)
		go func() {
			_, err := f.db.Exec(ctx, raceQuery+`INSERT INTO learning.deck (owner_user_id,title_vi,updated_at)
				VALUES ($1,'Concurrent private deck',now())`, id)
			result <- err
		}()
		ticker := time.NewTicker(20 * time.Millisecond)
		defer ticker.Stop()
		for {
			select {
			case err := <-result:
				t.Fatalf("UGC contract: private deck write did not wait for account deletion: %v", err)
			case <-ctx.Done():
				t.Fatal(ctx.Err())
			case <-ticker.C:
				var locked bool
				if err := f.db.QueryRow(ctx, `SELECT EXISTS (SELECT 1 FROM pg_stat_activity
					WHERE wait_event_type='Lock' AND query LIKE $1)`, raceQuery+"%").Scan(&locked); err != nil {
					t.Fatal(err)
				}
				if !locked {
					continue
				}
			}
			break
		}
		if _, err := deleteTx.Exec(ctx, `DELETE FROM profile.user_profile WHERE id=$1`, id); err != nil {
			t.Fatal(err)
		}
		if err := deleteTx.Commit(ctx); err != nil {
			t.Fatal(err)
		}
		var pgErr *pgconn.PgError
		if err := <-result; !errors.As(err, &pgErr) || pgErr.ConstraintName != "ugc_deleted_deck_owner" {
			t.Fatalf("UGC contract: stale private deck insert returned %v", err)
		}
	})
	t.Run("delete owned decks and links", func(t *testing.T) {
		authorID, author := f.account(t)
		viewerID, viewer := f.account(t)
		id, token, _ := f.createShared(t, author, "public")
		_, privateToken, _ := f.createShared(t, author, "private")
		f.request(t, "GET", ugcDecks+"/"+id, viewer, "", 200)
		copy := f.request(t, "POST", ugcDecks+"/clone/"+token, viewer, "", 201)
		copyID := copy["id"].(string)
		var copyCardID string
		if err := f.db.QueryRow(ctx, `SELECT id FROM learning.deck_card WHERE deck_id=$1`, copyID).Scan(&copyCardID); err != nil {
			t.Fatal(err)
		}
		copyAttempt := fmt.Sprintf(`{"items":[{"clientMutationId":"ugc-copy-review","deckCardId":%q,"rating":"good","reviewedAt":%q}]}`,
			copyCardID, time.Now().UTC().Format(time.RFC3339Nano))
		review := f.request(t, "POST", "/api/flashcards/reviews/batch", viewer, copyAttempt, 200)
		results, ok := review["results"].([]any)
		if !ok || len(results) != 1 {
			t.Fatalf("UGC contract: clone review result is missing: %v", review)
		}
		result, ok := results[0].(map[string]any)
		if !ok || result["status"] != "applied" {
			t.Fatalf("UGC contract: clone review was not applied: %v", review)
		}
		if _, err := f.db.Exec(ctx, `UPDATE learning.deck_card SET deleted_at=now() WHERE id=$1`, copyCardID); err != nil {
			t.Fatal(err)
		}
		var deckCardID string
		if err := f.db.QueryRow(ctx, `SELECT id FROM learning.deck_card WHERE deck_id=$1`, id).Scan(&deckCardID); err != nil {
			t.Fatal(err)
		}
		attempt := fmt.Sprintf(`{"items":[{"clientMutationId":"ugc-erasure","deckCardId":%q,"rating":"good","reviewedAt":%q}]}`,
			deckCardID, time.Now().UTC().Format(time.RFC3339Nano))
		f.request(t, "POST", "/api/flashcards/reviews/batch", author, attempt, 200)
		var attempts int
		if err := f.db.QueryRow(ctx, `SELECT count(*) FROM learning.client_review_attempt WHERE user_id=$1`, authorID).Scan(&attempts); err != nil || attempts != 1 {
			t.Fatalf("UGC contract: expected one recorded review attempt, got %d (%v)", attempts, err)
		}

		t.Run("writers allow erasure to lock the deck", func(t *testing.T) {
			erasure, err := f.db.Begin(ctx)
			if err != nil {
				t.Fatal(err)
			}
			defer erasure.Rollback(ctx)
			if _, err := erasure.Exec(ctx, `SELECT id FROM profile.user_profile WHERE id=$1 FOR UPDATE`, authorID); err != nil {
				t.Fatal(err)
			}
			review, err := f.db.Begin(ctx)
			if err != nil {
				t.Fatal(err)
			}
			defer review.Rollback(ctx)
			if _, err := review.Exec(ctx, `SELECT id FROM learning.user_flashcard WHERE user_id=$1 FOR UPDATE`, authorID); err != nil {
				t.Fatal(err)
			}
			if _, err := review.Exec(ctx, `SET LOCAL lock_timeout='2s'`); err != nil {
				t.Fatal(err)
			}
			_, err = review.Exec(ctx, `INSERT INTO learning.client_review_attempt
				(user_id,client_mutation_id,deck_id,deck_card_id,skill,result,hints,content_version,elapsed_ms,answered_at)
				SELECT user_id,'legacy-in-flight',deck_id,deck_card_id,skill,result,hints,content_version,elapsed_ms,answered_at
				FROM learning.client_review_attempt WHERE user_id=$1`, authorID)
			var lockErr *pgconn.PgError
			if !errors.As(err, &lockErr) || lockErr.Code != "55P03" || strings.Contains(lockErr.Message, "timeout") {
				t.Fatalf("UGC contract: legacy review should fail immediately on the profile lock: %v", err)
			}
			if err := review.Rollback(ctx); err != nil && !errors.Is(err, pgx.ErrTxClosed) {
				t.Fatal(err)
			}
			publish, err := f.db.Begin(ctx)
			if err != nil {
				t.Fatal(err)
			}
			defer publish.Rollback(ctx)
			if _, err := publish.Exec(ctx, `SET LOCAL lock_timeout='2s'`); err != nil {
				t.Fatal(err)
			}
			if _, err := publish.Exec(ctx, `UPDATE learning.deck SET title_vi='Concurrent edit' WHERE id=$1`, id); err != nil {
				t.Fatal(err)
			}
			err = publish.Commit(ctx)
			if !errors.As(err, &lockErr) || lockErr.Code != "55P03" || strings.Contains(lockErr.Message, "timeout") {
				t.Fatalf("UGC contract: public edit should fail immediately on the erasure lock: %v", err)
			}
			if err := publish.Rollback(ctx); err != nil && !errors.Is(err, pgx.ErrTxClosed) {
				t.Fatal(err)
			}
			blockCtx, cancel := context.WithCancel(ctx)
			defer cancel()
			block := make(chan error, 1)
			go func() { block <- f.store.BlockDeckAuthor(blockCtx, viewerID, id) }()
			clone := make(chan error, 1)
			go func() {
				_, err := f.store.CloneDeck(blockCtx, authorID, token)
				clone <- err
			}()
			syncPush := make(chan error, 1)
			go func() {
				_, err := f.store.UpsertSyncDeck(blockCtx, authorID, id, flashcarddeck.SyncDeckInput{
					ClientMutationID: "ugc-erasure-sync-order",
					TitleVi:          "Greetings",
					Visibility:       "public",
				})
				syncPush <- err
			}()
			defer func() {
				_ = erasure.Rollback(ctx)
				cancel()
			}()
			deadline := time.NewTimer(4 * time.Second)
			defer deadline.Stop()
			ticker := time.NewTicker(20 * time.Millisecond)
			defer ticker.Stop()
			for waiting := false; !waiting; {
				select {
				case <-deadline.C:
					t.Fatal("UGC contract: author block, clone and sync did not all wait on the erasure profile lock")
				case err := <-block:
					t.Fatalf("UGC contract: author block completed before erasure released the profile: %v", err)
				case err := <-clone:
					t.Fatalf("UGC contract: clone completed before erasure released the profile: %v", err)
				case err := <-syncPush:
					t.Fatalf("UGC contract: sync completed before erasure released the profile: %v", err)
				case <-ticker.C:
					pollCtx, pollCancel := context.WithTimeout(blockCtx, 500*time.Millisecond)
					err := f.db.QueryRow(pollCtx, `SELECT count(*)=3
						FROM pg_stat_activity WHERE datname=current_database() AND wait_event_type='Lock'
						AND (query LIKE '%INSERT INTO ops.deck_author_block%'
							OR query LIKE 'SELECT id FROM profile.user_profile WHERE id=$1 FOR KEY SHARE')`).Scan(&waiting)
					pollCancel()
					if err != nil {
						t.Fatalf("UGC contract: poll lock waiters: %v", err)
					}
				}
			}
			if _, err := erasure.Exec(blockCtx, `UPDATE learning.deck SET status='archived' WHERE id=$1`, id); err != nil {
				t.Fatalf("UGC contract: concurrent writer held the deck while waiting on erasure: %v", err)
			}
			if err := erasure.Rollback(blockCtx); err != nil {
				t.Fatal(err)
			}
			if err := <-block; err != nil {
				t.Fatal(err)
			}
			if err := <-clone; err != nil {
				t.Fatal(err)
			}
			if err := <-syncPush; err != nil {
				t.Fatal(err)
			}
		})

		f.request(t, "POST", "/api/auth/delete", author, "", 200)
		f.request(t, "GET", ugcDecks+"/"+copyID, viewer, "", 200)
		var copyReviewSurvived bool
		if err := f.db.QueryRow(ctx, `SELECT EXISTS(
			SELECT 1 FROM learning.deck_card dc JOIN learning.user_flashcard uf ON uf.card_id=dc.card_id
			JOIN learning.client_review_attempt a ON a.deck_card_id=dc.id AND a.user_id=uf.user_id
			WHERE dc.id=$1 AND dc.deleted_at IS NOT NULL AND uf.user_id=$2 AND a.client_mutation_id='ugc-copy-review')`, copyCardID, viewerID).Scan(&copyReviewSurvived); err != nil || !copyReviewSurvived {
			t.Fatalf("UGC contract: erasure removed another learner's archived card or progress: %v", err)
		}
		f.request(t, "GET", "/api/auth/me", author, "", 401)
		if err := f.db.QueryRow(ctx, `SELECT count(*) FROM learning.client_review_attempt WHERE user_id=$1`, authorID).Scan(&attempts); err != nil || attempts != 0 {
			t.Fatalf("UGC contract: deletion retained %d review attempts (%v)", attempts, err)
		}

		var remaining int
		if err := f.db.QueryRow(ctx, `SELECT count(*) FROM learning.deck WHERE owner_user_id=$1`, authorID).Scan(&remaining); err != nil || remaining != 0 {
			t.Fatalf("UGC contract: deletion left %d owned decks: %v", remaining, err)
		}
		f.request(t, "GET", ugcDecks+"/"+id, viewer, "", 404)
		for _, link := range []string{token, privateToken} {
			f.request(t, "GET", "/api/public/decks/"+link, "", "", 404)
			f.request(t, "POST", ugcDecks+"/clone/"+link, viewer, "", 404)
		}
	})
}
