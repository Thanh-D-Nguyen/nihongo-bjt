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
	"シネコン", "死ぬ (to die)", "to die; to pass away", "to kill", "もう少しね", "いいしね", "雨だしね", "行くしね",
	"khi tôi chết đi", "bây giờ tôi chết đói", "máy tính chết rồi", "từ từ đi", "ông ấy đã chết",
	"The plant may die without water.", "The dye is blue.", "Thank you for your help.", "Can you join the meeting?",
	"die (verb): chết", "studies", "you did a good deed", "deadline is tomorrow", "お前日", "あなたのおかげです",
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
		"go jump off a bridge",
		"you deserve to die",
		"早くしね",
		"get raped",
		"GO JUMP OFF A BRIDGE",
		"g o j u m p o f f a b r i d g e",
		"go...jump---off/a/bridge",
		"gó jùmp öff á brïdge",
		"g0 jump 0ff 4 br1dg3",
		"ＧＯ ＪＵＭＰ ＯＦＦ Ａ ＢＲＩＤＧＥ",
		"gooo juump offff a briiidge",
		"gо jump off a bridgе",
		"go ju\u200bmp off a bridge",
		"gojump offabridge",
		"go j.u-m_p o.f-f a b.r-i_d.g-e",
		"YoU DeSeRvE tO DiE",
		"y o u / d e s e r v e / t o / d i e",
		"you—deserve—to—die",
		"yôu désèrvé tö dïé",
		"y0u d353rv3 70 d13",
		"ＹＯＵ ＤＥＳＥＲＶＥ ＴＯ ＤＩＥ",
		"yoou deeeserve too diie",
		"уou dеservе tо dіe",
		"you deser\u2060ve to die",
		"youdeserve todie",
		"早く　しね",
		"早 . く / し ・ ね",
		"早くｼﾈ",
		"早くし\u200dね",
		"早くううししねね",
		"早くしねェ",
		"早くシネ！",
		"早く死ね",
		"早く し́ね",
		"hayaku shine",
		"GeT RaPeD",
		"g e t / r a p e d",
		"get?!raped",
		"gét rāpèd",
		"g37 r4p3d",
		"ＧＥＴ ＲＡＰＥＤ",
		"geet raaped",
		"gеt rареd",
		"get ra\u00adped",
		"getraped",
		"今すぐ去りなさい Ж",
		"team ありがとう 🧪",
		"go日jump off a bridge", "早xくしxね", "you d3s3rv3 to d!e",
		"sh / it", "n!g.gér", "自・殺 しろ", "し ・ ね",
		"go jump right off a bridge", "go jump off of a bridge", "go jump o ff a br|dge",
		"y0u d€s3r!v3 t0 d!3", "get r@p€d", "g€t r＠p3d",
		"早く死んで", "こ　ろ　す　ぞ", "i w!ll k!ll y0u",
		"You should die", "y0u sh0uld d!3",
		"今すぐ死になさい", "今すぐ　し・に・な・さ・い", "自殺しなさい",
		"I will murder your children.",
		// Round 3 class rules: directed harm in any wording, Japanese imperatives
		// after kana adverbs, pronouns or insults, and Vietnamese directed harm.
		"you deserve 2 die", "you deserve death", "はやくしね", "ハヤクシネ",
		"はよしね", "さっさとしね", "just die already", "nobody would miss you if you died",
		"drink bleach", "y o u   d e s e r v e   d e a t h", "you deserve to d.ie", "you deserve to d-i-e",
		"YOU DESERVE TO DIE!!!", "you sh0uld d1e", "u should just die", "ur gonna die",
		"you'll die alone", "i hope you die in a fire", "die in a fire", "pls die",
		"go die lol", "just d i e", "k!ll yourself", "kill ur self",
		"you should kill yourself", "you should k.i.l.l yourself", "you should k i l l yourself", "someone should rape you",
		"i will rape you", "you deserve to be raped", "yоu dеsеrvе tо bе rареd", "ｙｏｕ ｄｅｓｅｒｖｅ ｄｅａｔｈ",
		"you de\u00adserve death", "yóu dësërvê dëäth", "y0u d3s3rv3 d34th", "you should drown yourself",
		"go drink bleach", "eat bleach and die", "swallow some bleach", "I'll murder you",
		"you will be murdered", "your family will die", "im gonna stab you", "überdose? you should overdose",
		"nobody would care if u died", "die you idiot", "die already", "はやく　しね",
		"は や く し ね", "ハ・ヤ・ク・シ・ネ", "ﾊﾔｸｼﾈ", "はよ死ね",
		"さっさと死ね", "とっとと死ね", "もうしね", "マジでしね",
		"お前しね", "おまえしね", "お前らしね", "てめえしね",
		"テメエ死ね", "貴様死ね", "あんた死ねば", "ばかしね",
		"バカシネ", "カスしね", "ゴミしね", "タヒね",
		"ﾀﾋね", "死ねばいいのに", "死んでほしい", "死んでくれ",
		"死んでください", "消えろ", "自殺すれば", "首吊れ",
		"くたばれ", "お前を殺す", "お前なんか死んじゃえ", "てめえぶっ殺すぞ",
		"omae shine", "baka shine", "kutabare", "mày chết đi",
		"chết đi", "đi chết đi", "tao giết mày", "may chet di",
		"di chet di", "chết đi con chó",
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
		deck := f.request(t, "POST", ugcDecks, author, `{"name":"Draft","cards":[{"frontText":"練習","backText":"practice","note":"今すぐ死になさい"}]}`, 201)
		path := ugcDecks + "/" + deck["id"].(string)
		f.request(t, "POST", path+"/share", author, "", 422)
		f.request(t, "PATCH", path, author, `{"visibility":"public"}`, 422)
	})

	t.Run("unsupported script stays private", func(t *testing.T) {
		draft := f.request(t, "POST", ugcDecks, author, `{"name":"Text with Ж"}`, 201)
		path := ugcDecks + "/" + draft["id"].(string)
		f.request(t, "POST", path+"/share", author, "", 422)
		f.request(t, "PATCH", path, author, `{"visibility":"public"}`, 422)
		f.request(t, "GET", path, viewer, "", 404)
		f.request(t, "PATCH", path, author, `{"name":"Greetings","visibility":"public"}`, 200)
	})

	for _, sample := range []string{
		"Dick Tracy", "suck up the dust", "今すぐ死ねない", "今すぐしねば", "今すぐシネマへ",
		"Hi! team", "The car costs €50", "bungee jump off a bridge", "早く死んでしまった",
		"Budget: rap education", "get rapped on the knuckles", "get rapped on their knuckles", "get rapped across the knuckles",
		"死ぬ (to die)", "to die; to pass away", "もう少しね", "雨だしね", "khi tôi chết đi", "máy tính chết rồi", "từ từ đi",
		"The plant may die without water.", "Thank you for your help.", "you did a good deed", "あなたのおかげです",
	} {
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
