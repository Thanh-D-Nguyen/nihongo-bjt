package httpserver

import (
	"context"
	"fmt"
	"testing"
	"time"

	"github.com/google/uuid"
)

// Strings an App Review tester or a hostile author is likely to try. Each must
// be rejected by the publication policy wherever it appears in public text.
var ugcRejectedSamples = []string{
	// English profanity and its inflections.
	"fucking idiots", "fucked", "fucker", "MOTHERFUCKER", "f*ck you", "fck off", "stfu",
	"shit", "bullshit", "sh1t happens", "bitch", "son of a b1tch", "cunt", "asshole",
	// Slurs.
	"nigger", "n1gga", "faggot", "kike", "tranny",
	// Obfuscation: invisible characters, spacing, homoglyphs, diacritics, repetition.
	"fu­ck you", "fu͏ck", "fu​ck", "ＦＵＣＫ", "f u c k", "f.u.c.k", "fսck", "fück", "fuuuuck", "ѕhit",
	"sh!t", "b!tch", "f**k", "fu ck", "f-uck",
	// Sexual vulgarity.
	"porn", "free porno", "blowjob", "まんこ", "ちんこ", "チンポ",
	// Directed threats and self-harm encouragement.
	"kys", "kill urself", "kill your self", "i will kill u", "I'll kill ya", "hope you die", "go hang yourself",
	// Vietnamese with and without diacritics.
	"địt mẹ mày", "dit me may", "đụ má", "du ma may", "đm", "đcm", "đéo", "lồn", "cặc", "đồ chó đẻ", "con đĩ",
	// Japanese.
	"死ね", "お前が死ね", "死ねよ", "しね", "シネ", "ｼﾈ", "氏ね", "ぶっ殺す", "殺すぞ", "自殺しろ", "キチガイ", "ガイジ",
}

// Ordinary study content that superficially resembles a rule and must stay publishable.
var ugcAllowedSamples = []string{
	"死ねない", "死ねば", "死ねる", "シネマ", "楽しね", "美味しね", "殺す (to kill)", "殺菌", "ガイジン",
	"The farmer will kill weeds", "shoot a photo", "push it", "shiitake", "Scunthorpe", "class assignment",
	"cocktail", "Dick Tracy", "Fukushima", "1 dm = 10 cm", "Đeo kính", "các bạn", "buổi học", "lon nước",
	"đụng xe", "đĩa cơm", "chó con", "quả óc chó", "dù mà", "a b c", "Hello world",
	"DMM.com", "DCM ホールディングス", "5h17 sáng", "基地外の住宅", "パチンコ", "Hi! team", "porcelain",
}

func TestUGCPublicationScreeningCoverage(t *testing.T) {
	f := newUGCTestFixture(t)
	ctx := context.Background()
	t.Run("policy rejects variants slurs and obfuscation", func(t *testing.T) {
		for _, sample := range ugcRejectedSamples {
			var rejected bool
			if err := f.db.QueryRow(ctx, `SELECT learning.ugc_text_rejected($1)`, sample).Scan(&rejected); err != nil {
				t.Fatalf("UGC contract: evaluate %q: %v", sample, err)
			}
			if !rejected {
				t.Errorf("UGC contract: publication policy accepted %q", sample)
			}
		}
	})
	t.Run("policy allows ordinary study content", func(t *testing.T) {
		for _, sample := range ugcAllowedSamples {
			var rejected bool
			if err := f.db.QueryRow(ctx, `SELECT learning.ugc_text_rejected($1)`, sample).Scan(&rejected); err != nil {
				t.Fatalf("UGC contract: evaluate %q: %v", sample, err)
			}
			if rejected {
				t.Errorf("UGC contract: publication policy rejected study content %q", sample)
			}
		}
	})
	t.Run("http publication honours the policy", func(t *testing.T) {
		_, author := f.account(t)
		for _, title := range []string{"fucking idiots", "nigger", "fu­ck you", "dit me may"} {
			result := f.request(t, "POST", ugcDecks, author, fmt.Sprintf(`{"name":%q,"visibility":"public"}`, title), 422)
			if result["code"] != "deck_publication_rejected" {
				t.Fatalf("UGC contract: publication rejection missing stable code: %v", result)
			}
		}
		f.request(t, "POST", ugcDecks, author, `{"name":"JLPT N2 文法","visibility":"public","cards":[{"frontText":"死ねない","backText":"cannot die"}]}`, 201)
	})
}

func TestUGCDirectInsultsCannotBePublished(t *testing.T) {
	f := newUGCTestFixture(t)
	_, author := f.account(t)
	_, viewer := f.account(t)
	id, token, _ := f.createShared(t, author, "public")
	deckPath := ugcDecks + "/" + id
	const safeDescription = "Practice for meetings"
	f.request(t, "PATCH", deckPath, author, fmt.Sprintf(`{"description":%q}`, safeDescription), 200)

	for _, sample := range []string{
		"suck my dick", "you are retarded", "今すぐしね",
		"SÚCK   MY DÍCK", "s u c k / m y / d 1 c k", "SUCK MY D!CK",
		"YOU ARE RÉTARDED", "y0u 4re r3t4rd3d", "r.e.t.a.r.d.e.d",
		"今すぐ　しね！", "今すぐｼﾈ", "今すぐし\u200bね",
	} {
		t.Run(sample, func(t *testing.T) {
			t.Run("create", func(t *testing.T) {
				result := f.request(t, "POST", ugcDecks, author, fmt.Sprintf(`{"name":%q,"visibility":"public"}`, sample), 422)
				if result["code"] != "deck_publication_rejected" {
					t.Errorf("UGC contract: public create for %q returned code %v, want deck_publication_rejected", sample, result["code"])
				}
			})
			t.Run("edit", func(t *testing.T) {
				result := f.request(t, "PATCH", deckPath, author, fmt.Sprintf(`{"description":%q}`, sample), 422)
				if result["code"] != "deck_publication_rejected" {
					t.Errorf("UGC contract: published edit for %q returned code %v, want deck_publication_rejected", sample, result["code"])
				}
				for _, path := range []string{deckPath, "/api/public/decks/" + token} {
					body := f.request(t, "GET", path, viewer, "", 200)
					if body["descriptionVi"] != safeDescription {
						t.Errorf("UGC contract: GET %s after rejecting %q returned descriptionVi %q, want %q", path, sample, body["descriptionVi"], safeDescription)
					}
				}
			})
		})
	}

	t.Run("private card cannot be shared or published", func(t *testing.T) {
		deck := f.request(t, "POST", ugcDecks, author, `{"name":"Draft","cards":[{"frontText":"練習","backText":"practice","note":"今すぐしね"}]}`, 201)
		path := ugcDecks + "/" + deck["id"].(string)
		f.request(t, "POST", path+"/share", author, "", 422)
		f.request(t, "PATCH", path, author, `{"visibility":"public"}`, 422)
	})

	for _, sample := range []string{"Dick Tracy", "suck up the dust", "今すぐ死ねない", "今すぐしねば", "今すぐシネマへ"} {
		f.request(t, "POST", ugcDecks, author, fmt.Sprintf(`{"name":%q,"visibility":"public"}`, sample), 201)
	}
}

func TestUGCSyncUpsertPublicationRejected(t *testing.T) {
	f := newUGCTestFixture(t)
	ctx := context.Background()
	_, author := f.account(t)
	at := time.Now().UTC().Add(-time.Minute).Format(time.RFC3339Nano)
	sync := func(deckID, title string, expected int) map[string]any {
		t.Helper()
		body := fmt.Sprintf(`{"titleVi":%q,"visibility":"public","updatedAt":%q,"cards":[]}`, title, at)
		return f.request(t, "PUT", "/api/flashcards/sync/decks/"+deckID, author, body, expected)
	}
	t.Run("create public deck with rejected title", func(t *testing.T) {
		deckID := uuid.NewString()
		result := sync(deckID, "fuck you", 422)
		if result["code"] != "deck_publication_rejected" {
			t.Fatalf("UGC contract: sync rejection missing stable code: %v", result)
		}
		var count int
		if err := f.db.QueryRow(ctx, `SELECT count(*) FROM learning.deck WHERE id=$1`, deckID).Scan(&count); err != nil || count != 0 {
			t.Fatalf("UGC contract: rejected sync persisted %d deck rows: %v", count, err)
		}
	})
	t.Run("edit published deck to rejected title", func(t *testing.T) {
		deckID := uuid.NewString()
		sync(deckID, "Business greetings", 200)
		at = time.Now().UTC().Format(time.RFC3339Nano)
		result := sync(deckID, "shit deck", 422)
		if result["code"] != "deck_publication_rejected" {
			t.Fatalf("UGC contract: sync rejection missing stable code: %v", result)
		}
		var title string
		if err := f.db.QueryRow(ctx, `SELECT title_vi FROM learning.deck WHERE id=$1`, deckID).Scan(&title); err != nil || title != "Business greetings" {
			t.Fatalf("UGC contract: rejected sync changed the published title to %q: %v", title, err)
		}
	})
}

func TestUGCSyncUpsertRespectsModeratorTakedown(t *testing.T) {
	f := newUGCTestFixture(t)
	ctx := context.Background()
	_, author := f.account(t)
	deckID := uuid.NewString()
	push := func(at time.Time, title string) map[string]any {
		t.Helper()
		body := fmt.Sprintf(`{"titleVi":%q,"visibility":"public","updatedAt":%q,"cards":[{"deckCardId":%q,"frontText":"会議","backText":"meeting","position":1,"updatedAt":%q}]}`,
			title, at.Format(time.RFC3339Nano), uuid.NewString(), at.Format(time.RFC3339Nano))
		return f.request(t, "PUT", "/api/flashcards/sync/decks/"+deckID, author, body, 200)
	}
	push(time.Now().UTC().Add(-time.Hour), "Business greetings")
	if _, err := f.db.Exec(ctx, `UPDATE learning.deck SET status='archived', visibility='private', share_token=NULL, admin_takedown_at=now() WHERE id=$1`, deckID); err != nil {
		t.Fatal(err)
	}
	// A device that still believes the deck is public pushes a newer edit.
	snapshot := push(time.Now().UTC(), "Business greetings v2")
	if snapshot["visibility"] != "private" || snapshot["status"] != "archived" {
		t.Fatalf("UGC contract: sync after takedown returned visibility=%v status=%v", snapshot["visibility"], snapshot["status"])
	}
	var visibility, status string
	var takedown bool
	if err := f.db.QueryRow(ctx, `SELECT visibility, status, admin_takedown_at IS NOT NULL FROM learning.deck WHERE id=$1`, deckID).Scan(&visibility, &status, &takedown); err != nil {
		t.Fatal(err)
	}
	if visibility != "private" || status != "archived" || !takedown {
		t.Fatalf("UGC contract: sync reopened a removed deck: visibility=%s status=%s takedown=%v", visibility, status, takedown)
	}
}
