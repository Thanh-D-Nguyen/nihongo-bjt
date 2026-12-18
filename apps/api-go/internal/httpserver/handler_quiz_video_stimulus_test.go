package httpserver

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/session"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/studyplan"
)

func TestBJT831PracticeQuestionVideoStimulus(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	sessions := session.NewStore(db)
	router := NewRouter(Dependencies{Config: &config.Config{CORSOrigins: []string{"http://localhost:3000"}}, Logger: testLogger(), DBPool: db, SessionStore: sessions, StudyPlanStore: studyplan.NewStore(db)})
	userID := newUUID(t)
	seedActiveUser(t, db, userID, "Practice video learner", "video-"+userID[:8]+"@example.com", "")
	token := createLearnerSession(t, sessions, userID)
	templateID := seedQuizTemplate(t, db, 1)
	exec := func(stmt string, args ...any) {
		t.Helper()
		if _, err := db.Exec(ctx, stmt, args...); err != nil {
			t.Fatal(err)
		}
	}
	exec(`UPDATE assessment.bjt_test_section SET code='LC_SCENE' WHERE test_id=$1`, templateID)
	videoID, captionID, wrongCaptionID := newUUID(t), newUUID(t), newUUID(t)
	for _, fixture := range []struct{ id, mime string }{{videoID, "video/mp4"}, {captionID, "text/vtt"}, {wrongCaptionID, "video/mp4"}} {
		exec(`INSERT INTO media.asset(id,object_key,mime_type,byte_size,rights_status,license,provenance,updated_at)
			VALUES($1,$2,$3,240,'cleared','CC-BY-3.0','{"source":"test fixture","audience":"bjt_free_practice"}',now())`, fixture.id, "bjt-practice/"+fixture.id, fixture.mime)
		t.Cleanup(func() { _, _ = db.Exec(ctx, `DELETE FROM media.asset WHERE id=$1`, fixture.id) })
	}
	edit := func(video, caption string) {
		flags, err := json.Marshal(map[string]any{"bjtPracticeVideo": map[string]string{
			"videoAssetId": video, "captionAssetId": caption, "descriptionJa": "客がフロントに近づきます。", "credit": "Audio: editorial fixture, CC BY 3.0",
		}})
		if err != nil {
			t.Fatal(err)
		}
		exec(`UPDATE assessment.bjt_question SET quality_flags=$1 WHERE section_id IN (SELECT id FROM assessment.bjt_test_section WHERE test_id=$2)`, flags, templateID)
	}
	edit(videoID, captionID)
	started := quizRequest(t, router, token, http.MethodPost, "/api/quiz/start", fmt.Sprintf(`{"templateId":%q}`, templateID))
	var start struct {
		ID string `json:"id"`
	}
	if started.Code != http.StatusCreated || json.Unmarshal(started.Body.Bytes(), &start) != nil || start.ID == "" {
		t.Fatalf("start practice fixture: %d %s", started.Code, started.Body.String())
	}
	path := "/api/quiz/session/" + start.ID + "/question"
	get := func() []byte {
		t.Helper()
		w := quizRequest(t, router, token, http.MethodGet, path, "")
		if w.Code != http.StatusOK {
			t.Fatalf("get practice fixture: %d %s", w.Code, w.Body.String())
		}
		return w.Body.Bytes()
	}
	got := get()
	var payload struct {
		Question struct {
			Video *struct {
				URL         string `json:"url"`
				CaptionURL  string `json:"captionUrl"`
				Description string `json:"descriptionJa"`
				Credit      string `json:"credit"`
			} `json:"videoStimulus"`
		} `json:"question"`
	}
	if err := json.Unmarshal(got, &payload); err != nil {
		t.Fatal(err)
	}
	v := payload.Question.Video
	if v == nil || v.URL != "/api/media/"+videoID+"/stream" || v.CaptionURL != "/api/media/"+captionID+"/stream" ||
		v.Description != "客がフロントに近づきます。" || v.Credit != "Audio: editorial fixture, CC BY 3.0" {
		t.Fatalf("approved listening clip and captions must be returned together: %s", got)
	}
	assertMissing := func(reason string) {
		t.Helper()
		body := get()
		if bytes.Contains(body, []byte("videoStimulus")) || bytes.Contains(body, []byte(videoID)) || bytes.Contains(body, []byte(captionID)) {
			t.Fatalf("%s leaked the media: %s", reason, body)
		}
	}
	exec(`UPDATE media.asset SET rights_status='blocked' WHERE id=$1`, captionID)
	assertMissing("revoked captions")
	exec(`UPDATE media.asset SET rights_status='cleared' WHERE id=$1`, captionID)
	exec(`UPDATE media.asset SET object_key=$2 WHERE id=$1`, videoID, "other/"+videoID)
	assertMissing("non-editorial namespace")
	exec(`UPDATE media.asset SET object_key=$2 WHERE id=$1`, videoID, "bjt-practice/"+videoID)
	edit(videoID, wrongCaptionID)
	assertMissing("file with wrong caption MIME")
	edit("https://example.test/external.mp4", captionID)
	assertMissing("external URL")
	edit(videoID, captionID)
	exec(`UPDATE assessment.bjt_test_section SET code='RC_EXPRESSION' WHERE test_id=$1`, templateID)
	assertMissing("non-listening question")
	exec(`UPDATE assessment.bjt_test_section SET code='LC_SCENE' WHERE test_id=$1`, templateID)
	exec(`UPDATE assessment.bjt_mock_test SET type='mock' WHERE id=$1`, templateID)
	assertMissing("mock question")
	exec(`UPDATE assessment.bjt_mock_test SET type='practice' WHERE id=$1`, templateID)
	exec(`UPDATE assessment.bjt_question SET quality_flags=NULL WHERE section_id IN (SELECT id FROM assessment.bjt_test_section WHERE test_id=$1)`, templateID)
	assertMissing("unbound legacy question")
}
