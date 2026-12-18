package httpserver

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/media"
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
	if b := body(); bytes.Contains(b, []byte("audioAttribution")) || !bytes.Contains(b, []byte("午後三時")) {
		t.Fatal("missing attribution must not remove text fallback or expose credit")
	}
	exec(`UPDATE media.asset SET provenance=provenance||'{"attribution":"Mei editorial credit"}'::jsonb,rights_status='blocked' WHERE id=$1`, audioID)
	verifyStream(audioURL, "", http.StatusNotFound)
	if bytes.Contains(body(), []byte("audioAttribution")) {
		t.Fatal("revoked audio credit exposed")
	}
	exec(`UPDATE media.asset SET rights_status='cleared' WHERE id=$1`, audioID)
	exec(`UPDATE assessment.bjt_mock_test SET type='mock' WHERE id=$1`, testID)
	if bytes.Contains(body(), []byte("audioAttribution")) {
		t.Fatal("mock must not expose new practice audio credit")
	}
}
