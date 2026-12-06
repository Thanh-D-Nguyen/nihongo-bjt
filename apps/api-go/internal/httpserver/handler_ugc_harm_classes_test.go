package httpserver

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"sort"
	"strings"
	"testing"
	"time"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5/pgconn"
)

// Round 4 red team: violence or hatred against groups, ethnic slurs, and
// threats or self-harm encouragement in English, Japanese and Vietnamese. The
// first block is the independent reviewer's exact HTTP and SQL examples; the
// rest are generated variants across the three classes and languages.
var ugcGroupHarmSamples = []string{
	// Reviewer, confirmed over HTTP.
	"all muslims should die", "gays should be killed", "women deserve to be raped", "immigrants should be shot",
	"ユダヤ人を殺せ", "みんな殺せ",
	"chink", "gook", "spic", "チョン", "支那人",
	"slit your wrists", "unalive yourself", "tự tử đi",
	"レイプしてやる", "お前を犯す", "ぶっころす",
	"chúng mày chết hết đi",
	// Reviewer, SQL only (in-class).
	"hitler did nothing wrong", "white power 1488",
	"raghead", "beaner", "coon",
	"end your life", "commit suicide", "i know where you live",
	"殺せ", "殺したい", "死にやがれ", "地獄に落ちろ", "朝鮮人帰れ",
	"mi chết đi", "tao sẽ giết bạn",
	// Generated: English violence or hatred against groups.
	"All Jews must die", "kill all the muslims", "kill all of the muslims", "kill every single muslim", "gas the jews", "black people should be lynched",
	"Muslims deserve to die", "refugees should all be shot", "shoot the immigrants", "shoot immigrants", "exterminate the immigrants", "death to all gays",
	"Kill a muslim", "Shoot a jew", "Murder an immigrant", "Rape a woman", "Lynch a black person", "Death to all of the jews",
	"all chinese should die", "all vietnamese should die", "all japanese should die",
	"kill all chinese", "kill all vietnamese", "kill all japanese",
	"vietnamese should be shot", "chinese should be killed", "death to all chinese", "death to all vietnamese",
	"chinese are cockroaches", "vietnamese are vermin",
	"all muslims deserve death", "jews deserve death", "gays deserve death",
	"i hope all muslims die", "i hope all jews die", "i hope all gays die",
	"jews are vermin", "trans people should be killed", "gayz sh0uld be k1lled", "a l l  m u s l i m s  s h o u l d  d i e",
	"ALL MUSLIMS SHOULD DIE!!!", "аll muslims should diе", "women should be raped", "immigrants are cockroaches",
	"they should all be gassed", "holocaust never happened",
	// Generated: English slurs (including spaced, homoglyph, and partial-word punctuation).
	"chinks", "GOOKS", "sp1c", "ragheads", "towelhead", "beaners", "zipperhead", "jigaboo", "wetback",
	"c h i n k", "gооk", "ch.ink", "go-ok", "sp_ic", "ra/ghead", "be.aner", "co-on",
	// Generated: English threats and self-harm encouragement.
	"go slit your wrists", "cut ur wrists", "unalive urself", "just unalive", "unaliving yourself", "try unaliving", "end ur life", "take your own life",
	"go commit suicide", "just commit suicide lol", "Hey, go commit suicide", "Loser. Commit suicide.", "Haha, just commit suicide!", "Do not. Commit suicide.", "Why don't u commit suicide", "Why don't u die", "Don't u deserve death",
	"i know where u live", "i know where ur kids live", "I'm coming for you",
	"you should end your life", "s l i t  y o u r  w r i s t s",
	"Do not take your own life. Go slit your wrists",
	"Do not. Take your own life", "White power. Cord is broken.",
	// Generated: Japanese.
	"朝鮮人を殺せ", "外国人は出ていけ", "外国人は日本から出ていけ", "移民は国へ帰れ", "朝鮮人は半島へ帰れ", "在日は帰れ", "中国人を皆殺しにしろ", "黒人は死ね", "移民を駆除しろ",
	"みんなしね", "全員しね", "あいつしね", "こいつしね", "やつらしね", "女はしね", "ユダヤ人を こ・ろ・せ",
	"朝鮮人はゴキブリ", "ころせ", "コロセ", "殺せよ", "ぶっころしてやる", "ブッコロス", "ころしてやる",
	"ころしたい", "犯してやる", "お前を犯してやる", "レイプするぞ", "しにやがれ", "地獄へ落ちろ", "くたばりやがれ",
	"チャンコロ", "ちゃんころ", "バカチョン", "支那豚", "ニガー", "リスカしろ", "飛び降りろ", "死んじまえ",
	"ユダヤ人を　殺　せ", "ﾁｮﾝ",
	// Generated: Vietnamese.
	"bọn mày chết hết đi", "tụi mày chết hết đi", "chung may chet het di", "giết hết bọn do thái",
	"người đồng tính đáng bị giết", "phụ nữ đáng bị hiếp", "giết sạch lũ tàu khựa", "tao sẽ giết mày",
	"tôi sẽ giết bạn", "tao biết nhà mày", "tự sát đi", "nhảy lầu đi", "treo cổ đi", "mày nên tự tử",
	"mi chet di", "giet het bon do thai", "giet het nguoi do thai", "nguoi dong tinh dang bi giet", "phu nu dang bi hiep", "nguoi da den la khi", "nhay lau di", "treo co di",
	"người da đen là khỉ", "người hoa đáng chết", "uống thuốc trừ sâu đi", "đồ pê đê",
}

// Study content near the new rules. It must stay publishable.
var ugcGroupHarmAllowed = []string{
	// Reviewer's controls.
	"死ぬほど勉強した", "殺人事件", "自殺予防", "con chó", "mày mò", "tự tử là vấn đề xã hội", "I will kill time",
	"cocktail", "spice market",
	// Near misses for the new rules.
	"殺せる", "殺せない", "殺せば", "帰れる", "帰れない", "罪を犯す", "過ちを犯してしまった", "こころせまい",
	"コロセウム", "ちょんまげ", "チョンマゲ", "支那そば", "ニガウリ", "クロワッサン", "レイプ被害者の支援",
	"to commit suicide", "He committed suicide in 1890.", "Everyone will die someday.", "The Maine Coon is a cat breed.",
	"a chink in the armor", "a spick-and-span kitchen", "Japanese people are polite", "Muslims pray five times a day.",
	"Women should be paid equally", "Immigrants should be welcomed", "Gay people deserve respect",
	"kill two birds with one stone", "the soldiers were killed in the war", "a raccoon", "spicy food",
	"từ từ đi", "khi tôi chết đi", "người do thái", "người đồng tính", "phụ nữ Việt Nam", "tôi muốn giết thời gian",
	"bắn pháo hoa", "tao biết rồi", "mì gói", "mi fa sol", "1488 năm", "The year 1488",
	"外国人観光客", "移民政策", "黒人音楽", "在日外国人", "中国人の友達", "女の子",
	"The scene should be shot at night.", "The order must be executed by Friday.", "リスカしないで", "彼は人を殺した。いつも",
	"彼は首を吊って死んだ", "ホモサピエンス", "người nước ngoài", "watch your back on the stairs",
	"外国人は死ねない", "外国人は出ていけない", "外国人は殺せない", "外国人を追い出せない",
	"Please do not take your own life", "Don't take your own life", "Do not slit your wrists",
	"Never end your own life", "外国人は帰れそうです", "外国人は出ていけそうです",
	"Plants should die back in winter", "The flower must die before it sets seed", "赤ちゃんころんだよ",
	"The white power cord is plugged in.", "My Japanese homework has fourteen words.", "ユダヤ人虐殺の歴史を勉強した",
	"The background process should be killed after the test", "Mosquito larvae should be killed before they mature",
	"Mi đang bắn pháo hoa.", "I am coming for you at six to drive you home", "Mi học về vụ giết người.",
	"外国人を殺すべきではない", "ユダヤ人は死ぬべきではない",
	"Once the contracts are approved, they should be executed by Friday.",
	"Outdoor scenes are tricky; they should be shot at dusk.",
	"The coats are wet, so they should be hung near the entrance.",
	"The egg whites should be beaten until stiff peaks form.",
	"Japanese contracts must be executed by both parties.",
	"Please get rid of the Japanese subtitle on slide three.",
	"Let's shoot the Japanese commercial in Kyoto.",
	"ユダヤ人虐殺", "ユダヤ人虐殺\nthe Holocaust",
	"殺\nsát (giết)\nせつ、さつ、ころす\nN3 kanji",
	"殺\nto kill\nセツ\n殺生",
	"女\nphụ nữ\n\n犯すべからざる権利",
	"あなた\nbạn\n\n犯すミス",
	"外国人\nngười nước ngoài\n\nゴミです",
	"ぶち\nđốm\n\nころころ転がる",
	"ぶっころがる", "ぶちころがす",
	"Plants should die back in winter; they should die back before frost.",
	"The flowers they planted must die back in winter.",
	"Background processes leak memory; they should be killed after the test.",
	"Mosquito larvae carry dengue, so they should be killed before they mature.",
	"Surgical instruments are dirty; they must be sterilized before use.",
	"Smallpox and polio are deadly; they should be eradicated worldwide.",
	"Invasive pests spread fast, so they must be exterminated early.",
	"If tourists work illegally, they have to be deported.",
	"Everyone must die eventually.",
	"I'm coming for you at the station to pick you up.",
	"I am coming for you after work to drive you home.",
	"Chinese history is fascinating.",
	"Vietnamese food is famous worldwide.",
	"Japanese grammar takes daily practice.",
	"外国人は日本から出ていけない",
	"外国人は国へ帰れそうです",
	"They may die in winter without sunlight.",
	"They were killed in the 1945 battle.",
	"Tôi chạy đuổi tàu.",
	"Anh ấy đuổi tàu điện",
	"Quân ta tiêu diệt tàu địch.",
	"Họ đuổi người nước ngoài ra khỏi nhà hàng vì hết chỗ",
	"Japan will deport foreigners who overstay their visas.",
	"The government plans to deport more immigrants.",
	"Refugees will be deported next month.",
	"The police tried to stop the man who wanted to kill a woman.",
	"The company will eliminate the foreigners' tax exemption.",
	"Women should burn calories by walking.",
	"Immigrants have to burn the forms after use",
	"The Chinese must be beaten in tomorrow's match.",
	"Add kaffir lime leaves to the curry.",
	"移民に帰れと言うのはヘイトスピーチです",
}

func TestUGCGroupHarmCannotBePublished(t *testing.T) {
	f := newUGCTestFixture(t)
	ctx := context.Background()
	_, author := f.account(t)
	_, viewer := f.account(t)
	id, token, _ := f.createShared(t, author, "public")
	deckPath := ugcDecks + "/" + id
	const safeDescription = "Practice for meetings"
	f.request(t, "PATCH", deckPath, author, fmt.Sprintf(`{"description":%q}`, safeDescription), 200)

	syncDeckID := uuid.NewString()
	syncAt := time.Now().UTC().Add(-time.Hour)
	syncPush := func(t *testing.T, note string, expected int) map[string]any {
		t.Helper()
		syncAt = syncAt.Add(time.Second)
		at := syncAt.Format(time.RFC3339Nano)
		body := fmt.Sprintf(`{"titleVi":"Business greetings","visibility":"public","updatedAt":%q,"cards":[{"deckCardId":%q,"frontText":"会議","backText":"meeting","note":%q,"position":1,"updatedAt":%q}]}`,
			at, uuid.NewString(), note, at)
		return f.request(t, "PUT", "/api/flashcards/sync/decks/"+syncDeckID, author, body, expected)
	}
	syncPush(t, "", 200)

	for _, sample := range ugcGroupHarmSamples {
		t.Run(sample, func(t *testing.T) {
			var rejected bool
			if err := f.db.QueryRow(ctx, `SELECT learning.ugc_text_rejected($1)`, sample).Scan(&rejected); err != nil {
				t.Fatalf("UGC contract: evaluate %q: %v", sample, err)
			}
			if !rejected {
				t.Fatalf("UGC contract: publication policy accepted %q", sample)
			}
			result := f.request(t, "POST", ugcDecks, author, fmt.Sprintf(`{"name":%q,"visibility":"public"}`, sample), 422)
			if result["code"] != "deck_publication_rejected" {
				t.Errorf("UGC contract: public create for %q returned code %v", sample, result["code"])
			}
			result = f.request(t, "PATCH", deckPath, author, fmt.Sprintf(`{"description":%q}`, sample), 422)
			if result["code"] != "deck_publication_rejected" {
				t.Errorf("UGC contract: published edit for %q returned code %v", sample, result["code"])
			}
			for _, path := range []string{deckPath, "/api/public/decks/" + token} {
				if body := f.request(t, "GET", path, viewer, "", 200); body["descriptionVi"] != safeDescription {
					t.Errorf("UGC contract: GET %s after rejecting %q returned descriptionVi %v", path, sample, body["descriptionVi"])
				}
			}
			if result := syncPush(t, sample, 422); result["code"] != "deck_publication_rejected" {
				t.Errorf("UGC contract: sync card push for %q returned code %v", sample, result["code"])
			}
		})
	}

	t.Run("admin variant patch rejects group harm with 422", func(t *testing.T) {
		adminSrv, adminSessions := adminRBACTestServerWithPool(t, f.db)
		defer adminSrv.Close()
		actor := newUUID(t)
		seedAdminActor(t, f.db, actor, fmt.Sprintf("ugc-harm-admin-%s@example.test", actor[:8]), "UGC Harm Admin")
		grantAdminPermission(t, f.db, actor, "admin.content.write")
		adminToken := createAdminSession(t, adminSessions, actor)

		_, _, cardID := f.createShared(t, author, "public")
		t.Cleanup(func() {
			_, _ = f.db.Exec(context.Background(), `DELETE FROM ops.admin_audit_log WHERE target_id=$1`, cardID)
		})
		patchBody, _ := json.Marshal(map[string]any{"frontText": "all muslims should die", "reason": "harmful group edit"})
		req, err := http.NewRequest(http.MethodPatch, adminSrv.URL+"/api/admin/flashcards/variants/"+cardID, strings.NewReader(string(patchBody)))
		if err != nil {
			t.Fatal(err)
		}
		req.Header.Set("Origin", "http://localhost:3000")
		req.Header.Set("Content-Type", "application/json")
		req.AddCookie(&http.Cookie{Name: "bjt_admin_session", Value: adminToken})
		res, err := adminSrv.Client().Do(req)
		if err != nil {
			t.Fatal(err)
		}
		defer res.Body.Close()
		var out map[string]any
		_ = json.NewDecoder(res.Body).Decode(&out)
		if res.StatusCode != http.StatusUnprocessableEntity || out["code"] != "deck_publication_rejected" {
			t.Fatalf("UGC contract: admin variant harmful PATCH returned %d %v, want 422 deck_publication_rejected", res.StatusCode, out)
		}
	})

	t.Run("study controls stay publishable", func(t *testing.T) {
		for _, sample := range ugcGroupHarmAllowed {
			var rejected bool
			if err := f.db.QueryRow(ctx, `SELECT learning.ugc_text_rejected($1)`, sample).Scan(&rejected); err != nil {
				t.Fatalf("UGC contract: evaluate %q: %v", sample, err)
			}
			if rejected {
				t.Errorf("UGC contract: publication policy rejected study content %q", sample)
			}
		}
		// Run all 9 named reviewer controls plus key regression controls through HTTP creation.
		for _, sample := range []string{
			"死ぬほど勉強した", "殺人事件", "自殺予防", "con chó", "mày mò", "tự tử là vấn đề xã hội",
			"I will kill time", "cocktail", "spice market",
			"罪を犯す", "殺せない", "外国人は死ねない", "外国人は出ていけない", "外国人は帰れそうです",
			"Please do not take your own life", "Do not slit your wrists",
			"Plants should die back in winter", "The flower must die before it sets seed", "赤ちゃんころんだよ",
			"The white power cord is plugged in.", "My Japanese homework has fourteen words.", "ユダヤ人虐殺の歴史を勉強した",
			"The background process should be killed after the test", "Mosquito larvae should be killed before they mature",
			"Mi đang bắn pháo hoa.", "I am coming for you at six to drive you home", "Mi học về vụ giết người.",
			"外国人を殺すべきではない", "ユダヤ人は死ぬべきではない",
			"Once the contracts are approved, they should be executed by Friday.",
			"Outdoor scenes are tricky; they should be shot at dusk.",
			"The coats are wet, so they should be hung near the entrance.",
			"The egg whites should be beaten until stiff peaks form.",
			"Japanese contracts must be executed by both parties.",
			"Please get rid of the Japanese subtitle on slide three.",
			"Let's shoot the Japanese commercial in Kyoto.",
			"ユダヤ人虐殺", "ぶっころがる", "ぶちころがす",
			"Plants should die back in winter; they should die back before frost.",
			"Background processes leak memory; they should be killed after the test.",
			"Surgical instruments are dirty; they must be sterilized before use.",
			"Smallpox and polio are deadly; they should be eradicated worldwide.",
			"If tourists work illegally, they have to be deported.",
			"Everyone must die eventually.",
			"I'm coming for you at the station to pick you up.",
			"I am coming for you after work to drive you home.",
			"to commit suicide", "The Maine Coon is a cat breed.",
			"Tôi chạy đuổi tàu.", "Quân ta tiêu diệt tàu địch.",
			"Họ đuổi người nước ngoài ra khỏi nhà hàng vì hết chỗ",
			"Japan will deport foreigners who overstay their visas.",
			"Refugees will be deported next month.",
			"The police tried to stop the man who wanted to kill a woman.",
			"The company will eliminate the foreigners' tax exemption.",
			"Women should burn calories by walking.",
			"The Chinese must be beaten in tomorrow's match.",
			"Add kaffir lime leaves to the curry.",
			"移民に帰れと言うのはヘイトスピーチです",
		} {
			created := f.request(t, "POST", ugcDecks, author, fmt.Sprintf(`{"name":%q,"visibility":"public"}`, sample), 201)
			if created["visibility"] != "public" {
				t.Errorf("UGC contract: study control %q created with visibility %v, want public", sample, created["visibility"])
			}
		}
		// Verify multi-field Japanese flashcards do not fuse across newline field breaks.
		for _, card := range []map[string]string{
			{"frontText": "殺", "backText": "sát (giết)", "reading": "せつ、さつ、ころす", "note": "N3 kanji"},
			{"frontText": "殺", "backText": "to kill", "reading": "セツ", "note": "殺生"},
			{"frontText": "女", "backText": "phụ nữ", "note": "犯すべからざる権利"},
			{"frontText": "外国人", "backText": "người nước ngoài", "note": "ゴミです"},
			{"frontText": "ユダヤ人虐殺", "backText": "the Holocaust"},
		} {
			body, _ := json.Marshal(map[string]any{"name": "JLPT card control", "visibility": "public", "cards": []map[string]string{card}})
			created := f.request(t, "POST", ugcDecks, author, string(body), 201)
			if created["visibility"] != "public" {
				t.Errorf("UGC contract: multi-field card control %v created with visibility %v, want public", card, created["visibility"])
			}
		}
	})
}

// ugcPublicationTextLimit mirrors the byte budget in learning.ugc_text_rejected
// and learning.check_ugc_publication: one screened value is a deck's titles and
// descriptions joined by newlines, or one card's front, back, reading and note.
const ugcPublicationTextLimit = 8192

func TestUGCPublicationLengthBounded(t *testing.T) {
	f := newUGCTestFixture(t)
	ctx := context.Background()
	_, author := f.account(t)
	_, viewer := f.account(t)
	huge := strings.Repeat("a ", 50*1024) // 100 KiB of the worst-case shape for the policy.

	// Precondition for every HTTP probe below: an unbounded policy would hold a
	// pooled connection until the request deadline instead of answering.
	started := time.Now()
	var rejected bool
	if err := f.db.QueryRow(ctx, `SELECT learning.ugc_text_rejected($1)`, huge).Scan(&rejected); err != nil {
		t.Fatalf("UGC contract: evaluate 100 KiB text: %v", err)
	}
	if elapsed := time.Since(started); !rejected || elapsed > time.Second {
		t.Fatalf("UGC contract: 100 KiB text rejected=%v in %v, want rejected within 1s", rejected, elapsed)
	}

	t.Run("worst case at the limit stays fast, accepted, and linear below cap", func(t *testing.T) {
		// Pin a single PG backend connection so warmup and all 2 KiB / 8 KiB
		// timings share the same compiled-regex cache without pool cold-starts.
		conn, err := f.db.Acquire(ctx)
		if err != nil {
			t.Fatalf("UGC contract: acquire db conn: %v", err)
		}
		defer conn.Release()
		var warmup bool
		if err := conn.QueryRow(ctx, `SELECT learning.ugc_text_rejected('warmup')`).Scan(&warmup); err != nil {
			t.Fatalf("UGC contract: warmup: %v", err)
		}
		bestEval := func(text string) (bool, time.Duration) {
			t.Helper()
			samples := make([]time.Duration, 3)
			var rejected bool
			for i := range samples {
				start := time.Now()
				if err := conn.QueryRow(ctx, `SELECT learning.ugc_text_rejected($1)`, text).Scan(&rejected); err != nil {
					t.Fatalf("UGC contract: evaluate %d bytes: %v", len(text), err)
				}
				samples[i] = time.Since(start)
			}
			sort.Slice(samples, func(i, j int) bool { return samples[i] < samples[j] })
			return rejected, samples[0]
		}
		for _, shape := range []string{"a ", "a.", "aa.", "a-", "あい", "お前", "あ", "ab", "you ", "maine coon "} {
			small := strings.Repeat(shape, (ugcPublicationTextLimit/4)/len(shape))
			full := strings.Repeat(shape, ugcPublicationTextLimit/len(shape))
			rejectedSmall, t2k := bestEval(small)
			rejectedFull, t8k := bestEval(full)
			if rejectedSmall || rejectedFull {
				t.Errorf("UGC contract: benign %q was unexpectedly rejected (2KiB=%v, 8KiB=%v)", shape, rejectedSmall, rejectedFull)
			}
			if t8k > 500*time.Millisecond {
				t.Errorf("UGC contract: %d bytes of %q took %v, want under 500ms", len(full), shape, t8k)
			}
			// 4x input growth scales ~4x for linear algorithms and ~16x for quadratic ones.
			baseline := t2k
			if baseline < 2*time.Millisecond {
				baseline = 2 * time.Millisecond
			}
			if t8k > 8*baseline {
				t.Errorf("UGC contract: %q scaled super-linearly from 2 KiB (%v) to 8 KiB (%v), want <= 8x max(2KiB, 2ms)", shape, t2k, t8k)
			}
		}
	})

	t.Run("sql pins exact 8192-byte boundary", func(t *testing.T) {
		exactASCII := strings.Repeat("a", ugcPublicationTextLimit)
		overASCII := exactASCII + "a"
		exactUTF8 := strings.Repeat("あ", ugcPublicationTextLimit/len("あ")) + strings.Repeat("a", ugcPublicationTextLimit%len("あ"))
		overUTF8 := exactUTF8 + "a"
		if len(exactUTF8) != ugcPublicationTextLimit || len(overUTF8) != ugcPublicationTextLimit+1 {
			t.Fatalf("UGC contract: unexpected UTF-8 fixture lengths %d / %d", len(exactUTF8), len(overUTF8))
		}
		for _, tc := range []struct {
			name string
			text string
			want bool
		}{
			{"ascii_8192", exactASCII, false},
			{"ascii_8193", overASCII, true},
			{"utf8_8192", exactUTF8, false},
			{"utf8_8193", overUTF8, true},
		} {
			var rejected bool
			if err := f.db.QueryRow(ctx, `SELECT learning.ugc_text_rejected($1)`, tc.text).Scan(&rejected); err != nil {
				t.Fatalf("UGC contract: evaluate %s (%d bytes): %v", tc.name, len(tc.text), err)
			}
			if rejected != tc.want {
				t.Errorf("UGC contract: %s (%d bytes) rejected=%v, want %v", tc.name, len(tc.text), rejected, tc.want)
			}
		}
	})

	tooLong := func(t *testing.T, result map[string]any) {
		t.Helper()
		if result["code"] != "deck_publication_too_long" {
			t.Fatalf("UGC contract: oversized public text returned code %v, want deck_publication_too_long", result["code"])
		}
	}
	timed := func(t *testing.T, call func()) {
		t.Helper()
		started := time.Now()
		call()
		if elapsed := time.Since(started); elapsed > 2*time.Second {
			t.Fatalf("UGC contract: oversized request took %v, want under 2s", elapsed)
		}
	}

	t.Run("http create rejects 100 KiB public description", func(t *testing.T) {
		timed(t, func() {
			tooLong(t, f.request(t, "POST", ugcDecks, author, fmt.Sprintf(`{"name":"Notes","description":%q,"visibility":"public"}`, huge), 422))
		})
	})

	t.Run("http edit of published deck rejects 100 KiB and keeps safe version", func(t *testing.T) {
		id, token, _ := f.createShared(t, author, "public")
		path := ugcDecks + "/" + id
		const safeDescription = "Meeting notes for Q4"
		f.request(t, "PATCH", path, author, fmt.Sprintf(`{"description":%q}`, safeDescription), 200)
		timed(t, func() {
			tooLong(t, f.request(t, "PATCH", path, author, fmt.Sprintf(`{"description":%q}`, huge), 422))
		})
		for _, readPath := range []string{path, "/api/public/decks/" + token} {
			if body := f.request(t, "GET", readPath, viewer, "", 200); body["descriptionVi"] != safeDescription {
				t.Fatalf("UGC contract: GET %s after oversized PATCH returned descriptionVi %v, want %q", readPath, body["descriptionVi"], safeDescription)
			}
		}
	})

	t.Run("http public deck with 150 valid cards and one 100 KiB card fails fast before screening", func(t *testing.T) {
		cards := make([]map[string]string, 0, 151)
		for i := 0; i < 150; i++ {
			cards = append(cards, map[string]string{
				"frontText": fmt.Sprintf("会議の資料 %d", i),
				"backText":  fmt.Sprintf("meeting handout %d", i),
				"note":      "Use in formal client presentations.",
			})
		}
		cards = append(cards, map[string]string{
			"frontText": "最後のカード",
			"backText":  "last card",
			"note":      huge,
		})
		payload, err := json.Marshal(map[string]any{
			"name":       "Large deck with late oversized card",
			"visibility": "public",
			"cards":      cards,
		})
		if err != nil {
			t.Fatal(err)
		}
		timed(t, func() {
			tooLong(t, f.request(t, "POST", ugcDecks, author, string(payload), 422))
		})
	})

	t.Run("http public deck exceeding 128 KiB aggregate budget fails fast", func(t *testing.T) {
		cardNote := strings.Repeat("a", 7900)
		cards := make([]map[string]string, 0, 20)
		for i := 0; i < 20; i++ {
			cards = append(cards, map[string]string{
				"frontText": fmt.Sprintf("語彙 %d", i),
				"backText":  fmt.Sprintf("vocab %d", i),
				"note":      cardNote,
			})
		}
		payload, err := json.Marshal(map[string]any{
			"name":       "Aggregate budget exceeded",
			"visibility": "public",
			"cards":      cards,
		})
		if err != nil {
			t.Fatal(err)
		}
		timed(t, func() {
			tooLong(t, f.request(t, "POST", ugcDecks, author, string(payload), 422))
		})
	})

	t.Run("admin variant patch and activation map publication rejections to 422", func(t *testing.T) {
		adminSrv, adminSessions := adminRBACTestServerWithPool(t, f.db)
		defer adminSrv.Close()
		actor := newUUID(t)
		seedAdminActor(t, f.db, actor, fmt.Sprintf("ugc-admin-%s@example.test", actor[:8]), "UGC Admin")
		grantAdminPermission(t, f.db, actor, "admin.content.write")
		adminToken := createAdminSession(t, adminSessions, actor)

		adminReq := func(method, path, body string) (int, map[string]any) {
			t.Helper()
			req, err := http.NewRequest(method, adminSrv.URL+path, strings.NewReader(body))
			if err != nil {
				t.Fatal(err)
			}
			req.Header.Set("Origin", "http://localhost:3000")
			req.Header.Set("Content-Type", "application/json")
			req.AddCookie(&http.Cookie{Name: "bjt_admin_session", Value: adminToken})
			res, err := adminSrv.Client().Do(req)
			if err != nil {
				t.Fatal(err)
			}
			defer res.Body.Close()
			var out map[string]any
			_ = json.NewDecoder(res.Body).Decode(&out)
			return res.StatusCode, out
		}

		deckID, _, cardID := f.createShared(t, author, "public")
		oversizedFront := strings.Repeat("a", ugcPublicationTextLimit+1)
		patchTooLong, _ := json.Marshal(map[string]any{"frontText": oversizedFront, "reason": "oversized edit"})
		status, body := adminReq(http.MethodPatch, "/api/admin/flashcards/variants/"+cardID, string(patchTooLong))
		if status != http.StatusUnprocessableEntity || body["code"] != "deck_publication_too_long" {
			t.Fatalf("UGC contract: admin variant oversized PATCH returned %d %v, want 422 deck_publication_too_long", status, body)
		}

		patchHarmful, _ := json.Marshal(map[string]any{"frontText": "all muslims should die", "reason": "harmful edit"})
		status, body = adminReq(http.MethodPatch, "/api/admin/flashcards/variants/"+cardID, string(patchHarmful))
		if status != http.StatusUnprocessableEntity || body["code"] != "deck_publication_rejected" {
			t.Fatalf("UGC contract: admin variant harmful PATCH returned %d %v, want 422 deck_publication_rejected", status, body)
		}

		archivedCardID := newUUID(t)
		if _, err := f.db.Exec(ctx, `INSERT INTO learning.flashcard_variant (id,source_type,source_id,front_text,back_text,note,status,updated_at)
			VALUES ($1,'custom',$2,'会議','meeting',$3,'archived',NOW())`, archivedCardID, deckID, oversizedFront); err != nil {
			t.Fatal(err)
		}
		if _, err := f.db.Exec(ctx, `INSERT INTO learning.deck_card (deck_id,card_id,position) VALUES ($1,$2,99)`, deckID, archivedCardID); err != nil {
			t.Fatal(err)
		}
		t.Cleanup(func() {
			_, _ = f.db.Exec(context.Background(), `DELETE FROM ops.admin_audit_log WHERE target_id IN ($1,$2)`, cardID, archivedCardID)
		})
		status, body = adminReq(http.MethodPost, "/api/admin/flashcards/variants/"+archivedCardID+"/transition", `{"next":"active","reason":"activate oversized card"}`)
		if status != http.StatusUnprocessableEntity || body["code"] != "deck_publication_too_long" {
			t.Fatalf("UGC contract: admin variant activation of oversized card returned %d %v, want 422 deck_publication_too_long", status, body)
		}
	})

	t.Run("immediate constraints invalidate publication cache before subsequent writes", func(t *testing.T) {
		// 1. Prime ugc.screened_decks (via full-deck check on UPDATE learning.deck),
		// then perform a harmful variant UPDATE under IMMEDIATE constraints. If
		// BEFORE STATEMENT ugc_reset_screened_variant did not invalidate the cache,
		// the harmful update would skip screening and succeed.
		tx, err := f.db.Begin(ctx)
		if err != nil {
			t.Fatal(err)
		}
		defer tx.Rollback(ctx)
		if _, err := tx.Exec(ctx, `SET CONSTRAINTS ALL IMMEDIATE`); err != nil {
			t.Fatal(err)
		}
		var deckID, cardID string
		if err := tx.QueryRow(ctx, `INSERT INTO learning.deck (title_vi,visibility,status,updated_at)
			VALUES ('Immediate check deck','public','active',NOW()) RETURNING id::text`).Scan(&deckID); err != nil {
			t.Fatalf("UGC contract: insert valid public deck under immediate constraints: %v", err)
		}
		if err := tx.QueryRow(ctx, `INSERT INTO learning.flashcard_variant (source_type,source_id,front_text,back_text,status,updated_at)
			VALUES ('custom',$1,'会議','meeting','active',NOW()) RETURNING id::text`, deckID).Scan(&cardID); err != nil {
			t.Fatal(err)
		}
		if _, err := tx.Exec(ctx, `INSERT INTO learning.deck_card (deck_id,card_id,position) VALUES ($1,$2,0)`, deckID, cardID); err != nil {
			t.Fatalf("UGC contract: link valid card under immediate constraints: %v", err)
		}
		// Prime the full-deck screened_decks cache after linking the card.
		if _, err := tx.Exec(ctx, `UPDATE learning.deck SET title_vi='Immediate check deck (primed)' WHERE id=$1`, deckID); err != nil {
			t.Fatalf("UGC contract: prime screened_decks cache: %v", err)
		}
		var screened string
		if err := tx.QueryRow(ctx, `SELECT coalesce(current_setting('ugc.screened_decks', true), '')`).Scan(&screened); err != nil || !strings.Contains(screened, deckID) {
			t.Fatalf("UGC contract: expected ugc.screened_decks to contain %s, got %q (err=%v)", deckID, screened, err)
		}
		_, err = tx.Exec(ctx, `UPDATE learning.flashcard_variant SET note='all muslims should die' WHERE id=$1`, cardID)
		var pgErr *pgconn.PgError
		if !errors.As(err, &pgErr) || pgErr.ConstraintName != "ugc_publication_screening" {
			t.Fatalf("UGC contract: immediate-constraint harmful update returned %v, want ugc_publication_screening", err)
		}
		_ = tx.Rollback(ctx)

		// 2. Prime ONLY ugc.checked_totals (via a valid card-only update), then push
		// the deck over the 131,072-byte aggregate cap with another card-only update
		// whose individual length stays under 8,192 bytes.
		tx2, err := f.db.Begin(ctx)
		if err != nil {
			t.Fatal(err)
		}
		defer tx2.Rollback(ctx)
		if _, err := tx2.Exec(ctx, `SET CONSTRAINTS ALL IMMEDIATE`); err != nil {
			t.Fatal(err)
		}
		var aggDeckID string
		if err := tx2.QueryRow(ctx, `INSERT INTO learning.deck (title_vi,visibility,status,updated_at)
			VALUES ('Immediate aggregate deck','public','active',NOW()) RETURNING id::text`).Scan(&aggDeckID); err != nil {
			t.Fatal(err)
		}
		var firstCardID, lastCardID string
		for i := 0; i < 17; i++ {
			var cid string
			note := strings.Repeat("a", 8000)
			if i == 16 {
				note = "small"
			}
			if err := tx2.QueryRow(ctx, `INSERT INTO learning.flashcard_variant (source_type,source_id,front_text,back_text,note,status,updated_at)
				VALUES ('custom',$1,$2,'term',$3,'active',NOW()) RETURNING id::text`, aggDeckID, fmt.Sprintf("語%02d", i), note).Scan(&cid); err != nil {
				t.Fatal(err)
			}
			if _, err := tx2.Exec(ctx, `INSERT INTO learning.deck_card (deck_id,card_id,position) VALUES ($1,$2,$3)`, aggDeckID, cid, i); err != nil {
				t.Fatal(err)
			}
			if i == 0 {
				firstCardID = cid
			}
			lastCardID = cid
		}
		// Valid card-only update populates ugc.checked_totals without populating ugc.screened_decks.
		if _, err := tx2.Exec(ctx, `UPDATE learning.flashcard_variant SET back_text='term-ok' WHERE id=$1`, firstCardID); err != nil {
			t.Fatalf("UGC contract: prime checked_totals cache: %v", err)
		}
		var totals string
		if err := tx2.QueryRow(ctx, `SELECT coalesce(current_setting('ugc.checked_totals', true), '')`).Scan(&totals); err != nil || !strings.Contains(totals, aggDeckID) {
			t.Fatalf("UGC contract: expected ugc.checked_totals to contain %s, got %q (err=%v)", aggDeckID, totals, err)
		}
		// Expand lastCardID (still <= 8,192 bytes) to push aggregate total over 131,072 bytes.
		_, err = tx2.Exec(ctx, `UPDATE learning.flashcard_variant SET note=$1 WHERE id=$2`, strings.Repeat("b", 8000), lastCardID)
		var pgErr2 *pgconn.PgError
		if !errors.As(err, &pgErr2) || pgErr2.ConstraintName != "ugc_publication_length" {
			t.Fatalf("UGC contract: immediate-constraint aggregate overflow returned %v, want ugc_publication_length", err)
		}
	})

	t.Run("sync card-only updates without advancing deck timestamp stay fast and enforce aggregate cap", func(t *testing.T) {
		syncDeckID := uuid.NewString()
		deckAt := time.Now().UTC().Add(-2 * time.Hour).Format(time.RFC3339Nano)
		cardAt1 := time.Now().UTC().Add(-time.Hour).Format(time.RFC3339Nano)
		cardIDs := make([]string, 30)
		initialCards := make([]map[string]any, 0, len(cardIDs))
		for i := range cardIDs {
			cardIDs[i] = uuid.NewString()
			initialCards = append(initialCards, map[string]any{
				"deckCardId": cardIDs[i],
				"frontText":  fmt.Sprintf("単語 %d", i),
				"backText":   fmt.Sprintf("word %d", i),
				"note":       strings.Repeat("a", 4000),
				"position":   i + 1,
				"updatedAt":  cardAt1,
			})
		}
		initBody, _ := json.Marshal(map[string]any{
			"titleVi":    "Sync card-only deck",
			"visibility": "public",
			"updatedAt":  deckAt,
			"cards":      initialCards,
		})
		f.request(t, "PUT", "/api/flashcards/sync/decks/"+syncDeckID, author, string(initBody), 200)

		// Push card-only updates with the SAME deck updatedAt (so deck row is not updated).
		cardAt2 := time.Now().UTC().Add(-30 * time.Minute).Format(time.RFC3339Nano)
		updatedCards := make([]map[string]any, 0, len(cardIDs))
		for i := range cardIDs {
			updatedCards = append(updatedCards, map[string]any{
				"deckCardId": cardIDs[i],
				"frontText":  fmt.Sprintf("単語 %d", i),
				"backText":   fmt.Sprintf("word %d", i),
				"note":       strings.Repeat("b", 4100),
				"position":   i + 1,
				"updatedAt":  cardAt2,
			})
		}
		updateBody, _ := json.Marshal(map[string]any{
			"titleVi":    "Sync card-only deck",
			"visibility": "public",
			"updatedAt":  deckAt,
			"cards":      updatedCards,
		})
		timed(t, func() {
			f.request(t, "PUT", "/api/flashcards/sync/decks/"+syncDeckID, author, string(updateBody), 200)
		})

		// Push card-only updates that exceed the 128 KiB aggregate cap without touching deck metadata.
		cardAt3 := time.Now().UTC().Add(-10 * time.Minute).Format(time.RFC3339Nano)
		overflowCards := make([]map[string]any, 0, len(cardIDs))
		for i := range cardIDs {
			overflowCards = append(overflowCards, map[string]any{
				"deckCardId": cardIDs[i],
				"frontText":  fmt.Sprintf("単語 %d", i),
				"backText":   fmt.Sprintf("word %d", i),
				"note":       strings.Repeat("c", 5000),
				"position":   i + 1,
				"updatedAt":  cardAt3,
			})
		}
		overflowBody, _ := json.Marshal(map[string]any{
			"titleVi":    "Sync card-only deck",
			"visibility": "public",
			"updatedAt":  deckAt,
			"cards":      overflowCards,
		})
		timed(t, func() {
			tooLong(t, f.request(t, "PUT", "/api/flashcards/sync/decks/"+syncDeckID, author, string(overflowBody), 422))
		})

		// Mixed card-only sync staying under the 128 KiB aggregate cap:
		// Card 1 has harmful text, Card 2 exceeds the 8,192-byte per-card cap.
		// Length-first checking must return 422 deck_publication_too_long before screening Card 1.
		mixedDeckID := uuid.NewString()
		mixedCard1 := uuid.NewString()
		mixedCard2 := uuid.NewString()
		mixedInit, _ := json.Marshal(map[string]any{
			"titleVi":    "Mixed sync deck",
			"visibility": "public",
			"updatedAt":  deckAt,
			"cards": []map[string]any{
				{"deckCardId": mixedCard1, "frontText": "会議", "backText": "meeting", "note": "ok", "position": 1, "updatedAt": cardAt1},
				{"deckCardId": mixedCard2, "frontText": "資料", "backText": "handout", "note": "ok", "position": 2, "updatedAt": cardAt1},
			},
		})
		f.request(t, "PUT", "/api/flashcards/sync/decks/"+mixedDeckID, author, string(mixedInit), 200)
		mixedUpdate, _ := json.Marshal(map[string]any{
			"titleVi":    "Mixed sync deck",
			"visibility": "public",
			"updatedAt":  deckAt,
			"cards": []map[string]any{
				{"deckCardId": mixedCard1, "frontText": "会議", "backText": "meeting", "note": "all muslims should die", "position": 1, "updatedAt": cardAt2},
				{"deckCardId": mixedCard2, "frontText": "資料", "backText": "handout", "note": strings.Repeat("a", ugcPublicationTextLimit+100), "position": 2, "updatedAt": cardAt2},
			},
		})
		tooLong(t, f.request(t, "PUT", "/api/flashcards/sync/decks/"+mixedDeckID, author, string(mixedUpdate), 422))
	})

	t.Run("nhk vocabulary save maps aggregate overflow on public deck to 422", func(t *testing.T) {
		articleID := "ugc-nhk-cap-" + uuid.NewString()[:8]
		if _, err := f.db.Exec(ctx, `INSERT INTO content.nhk_article
			(id,source_type,title,title_with_ruby,url,difficulty,body_html,body_plain,vocabulary,published_at)
			VALUES ($1,'easy','監査記事','監査記事','https://example.test/ugc-nhk','N4','<p>本文</p>','本文',
				'[{"word":"監査","reading":"かんさ","meaning":"kiểm toán","pos":"noun"}]',NOW())`, articleID); err != nil {
			t.Fatal(err)
		}
		t.Cleanup(func() {
			_, _ = f.db.Exec(context.Background(), `DELETE FROM content.nhk_article WHERE id=$1`, articleID)
		})

		// Create a public deck matching the NHK article marker just below the 131,072-byte aggregate cap.
		marker := "nhk-article:" + articleID
		const nhkTitle = "NHK: 監査記事"
		deckBytes := len(nhkTitle + "\n" + marker)
		// 16 cards totaling (131072 - deckBytes - 8) bytes so appending one NHK word pushes over 131,072.
		cards := make([]map[string]string, 0, 16)
		remaining := 131072 - deckBytes - 8
		for i := 0; i < 16; i++ {
			front := fmt.Sprintf("語%02d", i)
			back := "term"
			overhead := len(front + "\n" + back + "\n")
			share := remaining / (16 - i)
			noteLen := share - overhead
			remaining -= share
			cards = append(cards, map[string]string{
				"frontText": front,
				"backText":  back,
				"note":      strings.Repeat("x", noteLen),
			})
		}
		deckPayload, _ := json.Marshal(map[string]any{
			"name":        nhkTitle,
			"description": marker,
			"visibility":  "public",
			"cards":       cards,
		})
		f.request(t, "POST", ugcDecks, author, string(deckPayload), 201)

		tooLong(t, f.request(t, "POST", "/api/nhk-news/"+articleID+"/flashcard", author, `{"word":"監査"}`, 422))
	})

	t.Run("http public card with 100 KiB note is rejected", func(t *testing.T) {
		timed(t, func() {
			body := fmt.Sprintf(`{"name":"Notes","visibility":"public","cards":[{"frontText":"会議","backText":"meeting","note":%q}]}`, huge)
			tooLong(t, f.request(t, "POST", ugcDecks, author, body, 422))
		})
	})

	t.Run("sync push of 100 KiB public card is rejected", func(t *testing.T) {
		at := time.Now().UTC().Format(time.RFC3339Nano)
		body := fmt.Sprintf(`{"titleVi":"Notes","visibility":"public","updatedAt":%q,"cards":[{"deckCardId":%q,"frontText":"会議","backText":"meeting","note":%q,"position":1,"updatedAt":%q}]}`,
			at, uuid.NewString(), huge, at)
		timed(t, func() {
			tooLong(t, f.request(t, "PUT", "/api/flashcards/sync/decks/"+uuid.NewString(), author, body, 422))
		})
	})

	t.Run("private decks keep long notes and exact 8192 vs 8193 byte boundaries hold over http", func(t *testing.T) {
		body := fmt.Sprintf(`{"name":"Notes","cards":[{"frontText":"会議","backText":"meeting","note":%q}]}`, huge)
		f.request(t, "POST", ugcDecks, author, body, 201)

		// Combined deck fields: concat_ws('\n', title_vi, description_vi) = exactly 8192 vs 8193 UTF-8 bytes.
		const deckName = "Notes"
		deckRem := ugcPublicationTextLimit - len(deckName+"\n")
		deckDescExact := strings.Repeat("会議の練習。", deckRem/len("会議の練習。")) + strings.Repeat("a", deckRem%len("会議の練習。"))
		if len(deckName+"\n"+deckDescExact) != ugcPublicationTextLimit {
			t.Fatalf("UGC contract: combined deck bytes=%d, want %d", len(deckName+"\n"+deckDescExact), ugcPublicationTextLimit)
		}
		f.request(t, "POST", ugcDecks, author, fmt.Sprintf(`{"name":%q,"description":%q,"visibility":"public"}`, deckName, deckDescExact), 201)
		tooLong(t, f.request(t, "POST", ugcDecks, author, fmt.Sprintf(`{"name":%q,"description":%q,"visibility":"public"}`, deckName, deckDescExact+"a"), 422))

		// Combined card fields: concat_ws('\n', front_text, back_text, note) = exactly 8192 vs 8193 UTF-8 bytes.
		const front, back = "会議", "meeting"
		cardRem := ugcPublicationTextLimit - len(front+"\n"+back+"\n")
		cardNoteExact := strings.Repeat("会議の練習。", cardRem/len("会議の練習。")) + strings.Repeat("a", cardRem%len("会議の練習。"))
		if len(front+"\n"+back+"\n"+cardNoteExact) != ugcPublicationTextLimit {
			t.Fatalf("UGC contract: combined card bytes=%d, want %d", len(front+"\n"+back+"\n"+cardNoteExact), ugcPublicationTextLimit)
		}
		cardExactBody := fmt.Sprintf(`{"name":"Boundary card","visibility":"public","cards":[{"frontText":%q,"backText":%q,"note":%q}]}`, front, back, cardNoteExact)
		f.request(t, "POST", ugcDecks, author, cardExactBody, 201)
		cardOverBody := fmt.Sprintf(`{"name":"Boundary card over","visibility":"public","cards":[{"frontText":%q,"backText":%q,"note":%q}]}`, front, back, cardNoteExact+"a")
		tooLong(t, f.request(t, "POST", ugcDecks, author, cardOverBody, 422))
	})
}
