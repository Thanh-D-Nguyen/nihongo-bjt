package httpserver

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/jackc/pgx/v5"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/media"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/quiztemplate"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/realtime"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/session"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/studyplan"
)

func TestBJT834EditorialAudioCredit(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	sessions := session.NewStore(db)
	bucket, err := media.OpenBucket(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { media.CloseBucket(bucket) })
	router := NewRouter(Dependencies{Config: &config.Config{CORSOrigins: []string{"http://localhost:3000"}}, Logger: testLogger(), DBPool: db, SessionStore: sessions, MediaStore: media.NewStore(db), MediaBucket: bucket, StudyPlanStore: studyplan.NewStore(db)})
	user := newUUID(t)
	seedActiveUser(t, db, user, "BJT audio credit", user+"@example.test", "")
	token := createLearnerSession(t, sessions, user)
	testID := seedQuizTemplate(t, db, 1)
	exec := func(sql string, args ...any) {
		t.Helper()
		if _, e := db.Exec(ctx, sql, args...); e != nil {
			t.Fatal(e)
		}
	}
	audioID, imageID := newUUID(t), newUUID(t)
	for _, x := range []struct{ id, mime, credit string }{{audioID, "audio/mpeg", "Mei editorial credit"}, {imageID, "image/webp", "Original editorial illustration"}} {
		key := "bjt-practice/" + x.id
		exec(`INSERT INTO media.asset(id,object_key,mime_type,byte_size,rights_status,license,provenance,updated_at)
  VALUES($1,$2,$3,5,'cleared','CC BY 3.0',jsonb_build_object('audience','bjt_free_practice','source','fixture','attribution',$4::text),now())`, x.id, key, x.mime, x.credit)
		t.Cleanup(func() { _, _ = db.Exec(ctx, `DELETE FROM media.asset WHERE id=$1`, x.id) })
		if err := bucket.WriteAll(ctx, key, []byte("bytes"), nil); err != nil {
			t.Fatal(err)
		}
	}
	audioURL := "/api/media/" + audioID + "/stream"
	exec(`UPDATE assessment.bjt_test_section SET code='LR_DOCUMENT' WHERE test_id=$1`, testID)
	exec(`UPDATE assessment.bjt_question SET audio_url=$1,audio_script='午後三時に行きます。',image_url=$2 WHERE section_id IN (SELECT id FROM assessment.bjt_test_section WHERE test_id=$3)`, audioURL, "/api/media/"+imageID+"/stream", testID)
	w := quizRequest(t, router, token, http.MethodPost, "/api/quiz/start", fmt.Sprintf(`{"templateId":%q}`, testID))
	var start struct {
		ID string `json:"id"`
	}
	if w.Code != http.StatusCreated || json.Unmarshal(w.Body.Bytes(), &start) != nil || start.ID == "" {
		t.Fatalf("start fixture failed: %d", w.Code)
	}
	endpoint := "/api/quiz/session/" + start.ID + "/question"
	body := func() []byte {
		t.Helper()
		w := quizRequest(t, router, token, http.MethodGet, endpoint, "")
		if w.Code != http.StatusOK {
			t.Fatalf("question status: %d", w.Code)
		}
		if b := w.Body.Bytes(); bytes.Contains(b, []byte("audioScript")) || bytes.Contains(b, []byte("午後三時")) || bytes.Contains(b, []byte("transcript")) {
			t.Fatal("pre-answer transcript leaked")
		}
		return w.Body.Bytes()
	}
	if !bytes.Contains(body(), []byte(`"audioAttribution":{"credit":"Mei editorial credit","licenseUrl":"https://creativecommons.org/licenses/by/3.0/"}`)) {
		t.Fatal("BJT834 reviewed practice audio must expose verified credit")
	}
	verifyStream := func(url, mime string, code int) {
		t.Helper()
		w := quizRequest(t, router, token, http.MethodGet, url, "")
		if w.Code != code || code == http.StatusOK && (w.Header().Get("Content-Type") != mime || w.Header().Get("Cache-Control") != "no-store") {
			t.Errorf("stream: code=%d, headers=%v, want %d %s", w.Code, w.Header(), code, mime)
		}
	}
	verifyStream(audioURL, "audio/mpeg", http.StatusOK)
	verifyStream("/api/media/"+imageID+"/stream", "image/webp", http.StatusOK)
	exec(`UPDATE media.asset SET provenance=jsonb_set(provenance,'{attribution}',to_jsonb($2::text)) WHERE id=$1`, audioID, "\t\n\u00a0")
	verifyStream(audioURL, "", http.StatusNotFound)
	if bytes.Contains(body(), []byte("audioAttribution")) {
		t.Fatal("whitespace-only audio attribution exposed")
	}
	exec(`UPDATE media.asset SET provenance=provenance-'attribution' WHERE id=$1`, audioID)
	verifyStream(audioURL, "", http.StatusNotFound)
	if b := body(); bytes.Contains(b, []byte("audioAttribution")) || !bytes.Contains(b, []byte(audioURL)) {
		t.Fatal("missing attribution must preserve audio URL and suppress credit")
	}
	exec(`UPDATE media.asset SET provenance=provenance||'{"attribution":"Mei editorial credit"}'::jsonb,rights_status='blocked' WHERE id=$1`, audioID)
	verifyStream(audioURL, "", http.StatusNotFound)
	if bytes.Contains(body(), []byte("audioAttribution")) {
		t.Fatal("revoked audio credit exposed")
	}
	exec(`UPDATE media.asset SET rights_status='cleared' WHERE id=$1`, audioID)
	exec(`UPDATE assessment.bjt_mock_test SET type='mock' WHERE id=$1`, testID)
	if b := body(); bytes.Contains(b, []byte("audioAttribution")) || bytes.Contains(b, []byte("publicShortAudioRecovery")) {
		t.Fatal("ordinary mock must not get practice audio recovery")
	}
	for _, slug := range []string{"bjt-production-bjt-j5", "bjt-production-bjt-j4"} {
		exec(`UPDATE assessment.bjt_mock_test SET slug=$2 WHERE id=$1`, testID, slug)
		startedShort := quizRequest(t, router, token, http.MethodPost, "/api/quiz/start", fmt.Sprintf(`{"templateId":%q}`, testID))
		if startedShort.Code != http.StatusCreated || json.Unmarshal(startedShort.Body.Bytes(), &start) != nil || start.ID == "" {
			t.Fatalf("start restored short %s: %d %s", slug, startedShort.Code, startedShort.Body.String())
		}
		endpoint = "/api/quiz/session/" + start.ID + "/question"
		if b := body(); !bytes.Contains(b, []byte(`"publicShortAudioRecovery":true`)) ||
			!bytes.Contains(b, []byte(`"credit":"Mei editorial credit"`)) || !bytes.Contains(b, []byte(`"testType":"mock"`)) {
			t.Fatalf("published restored short %s missing recovery or credit, or changed type: %s", slug, b)
		}
	}
	exec(`UPDATE assessment.bjt_question SET audio_url='tts://speak?text=private-transcript' WHERE section_id IN (SELECT id FROM assessment.bjt_test_section WHERE test_id=$1)`, testID)
	if bytes.Contains(body(), []byte("tts://")) {
		t.Fatal("browser TTS exposed text")
	}
}

type bjtAssetRow struct {
	pgx.Tx
	id, mime, status, rights, license string
}

func (a *bjtAssetRow) QueryRow(context.Context, string, ...any) pgx.Row { return a }
func (a *bjtAssetRow) Scan(d ...any) error {
	*d[0].(*string), *d[1].(*string), *d[2].(*int64), *d[3].(*string) = a.id, a.mime, 3, "bjt-staging/"+a.id
	*d[8].(*string), *d[9].(*string), *d[10].(*string) = a.status, a.rights, a.license
	return nil
}
func TestBJTP1_3Revocation(t *testing.T) {
	bucket, err := media.OpenBucket(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { media.CloseBucket(bucket) })
	a := &bjtAssetRow{id: newUUID(t), status: "active", mime: "audio/mpeg", rights: "cleared", license: "ElevenLabs commercial"}
	if err = bucket.WriteAll(context.Background(), "bjt-staging/"+a.id, []byte("abc"), nil); err != nil {
		t.Fatal(err)
	}
	router := NewRouter(Dependencies{Config: &config.Config{}, Logger: testLogger(), MediaStore: media.NewStore(a), MediaBucket: bucket})
	check := func(want int) {
		t.Helper()
		for _, suffix := range []string{"", "/stream"} {
			for _, method := range []string{"GET", "HEAD", "Range", "InvalidRange"} {
				req := httptest.NewRequest("GET", "/api/media/"+a.id+suffix, nil)
				code := want
				if method == "HEAD" {
					req.Method = method
				}
				if method == "Range" {
					req.Header.Set("Range", "bytes=0-1")
					if code == 200 && suffix != "" {
						code = 206
					}
				}
				if method == "InvalidRange" && suffix != "" && code == 200 {
					req.Header.Set("Range", "bytes=99-100")
					code = 416
				}
				w := httptest.NewRecorder()
				router.ServeHTTP(w, req)
				if w.Code != code || w.Header().Get("Cache-Control") != "no-store" || code == 206 && w.Body.String() != "ab" {
					t.Errorf("%s %s %s/%s: got %d %s, want %d no-store", method, suffix, a.rights, a.license, w.Code, w.Header().Get("Cache-Control"), code)
				}
			}
		}
	}
	check(200)
	a.rights = "blocked"
	check(404)
	a.rights, a.license = "cleared", "CC BY 3.0"
	check(404)
	a.mime, a.license = "image/webp", "original-generated"
	check(200)
	a.status = "blocked"
	check(404)
}

func TestBJTP1_5LearnerMediaJSON(t *testing.T) {
	valid := "/api/media/496b44ee-b3b3-5884-816f-2df598e4987e/stream"
	for _, url := range []string{valid, "\ttts://speak?text=SECRET", "\rtts://SECRET", "\ntts://SECRET", "\u00a0tts://SECRET", "TTS://SECRET", " tts:SECRET", "https://example.org/SECRET", valid + "?text=SECRET", valid + "\n", " " + valid, valid[:13] + " " + valid[13:]} {
		q := map[string]any{}
		setQuestionMedia(q, &url, &url)
		event := realtime.QuestionEventPayload{Question: realtime.ClientQuestionBody{AudioUrl: &url}}
		for _, dto := range []any{q, quiztemplate.PrintableQuestion{AudioURL: &url, ImageURL: &url}, realtime.BattleQuestionPayload{AudioUrl: &url}, event, realtime.PvpResyncPayload{Question: &event}} {
			data, err := json.Marshal(dto)
			if err != nil || bytes.Contains(data, []byte("SECRET")) || bytes.Contains(data, []byte("/api/media/")) != (url == valid) {
				t.Errorf("%T(%q)=%s,%v want only exact stream", dto, url, data, err)
			}
		}
	}
}

func TestBJTPublicShortAudioEligibility(t *testing.T) {
	// Select by exact slug; preserve existing mock/official semantics.
	for _, tc := range []struct {
		mode, status, slug, section string
		want                        bool
	}{
		{"mock", "published", "bjt-production-bjt-j5", "LC_SCENE", true},
		{"mock", "published", "bjt-production-bjt-j4", "LR_DOCUMENT", true},
		{"mock", "draft", "bjt-production-bjt-j5", "LC_SCENE", false},
		{"mock", "published", "bjt-production-bjt-j3", "LC_SCENE", false},
		{"official", "published", "bjt-production-bjt-j5", "LC_SCENE", false},
		{"mock", "published", "bjt-production-bjt-j4", "RC_EXPRESSION", false},
	} {
		if got := isBJTPublicShortAudio(tc.mode, tc.status, tc.slug, tc.section); got != tc.want {
			t.Errorf("public short media: %+v returned %t", tc, got)
		}
	}
}
