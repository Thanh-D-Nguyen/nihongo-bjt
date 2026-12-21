package httpserver

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"slices"
	"strings"
	"testing"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/optionshuffle"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/quiztemplate"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/session"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/studyplan"
)

// Verbatim from export-v2 index 240 (bjt-j1-practice-v3 LC_SCENE).
const r2Prompt240 = "取締役会で議長が「本件に関しまして、反対のご意見がなければ、原案通り承認とさせていただきます」と述べています。出席者が静かに頷いています。"
const r2Speech240 = "原案通り承認"

type r2Fixture struct {
	testID, questionID, correctText string
	correctPosition                 int
}

// The original correct key is B. Pick an ID whose fixed display order moves it,
// so a positional key cannot coincide with the stored key.
func seedR2ListeningTemplate(t *testing.T, db *pgxpool.Pool) r2Fixture {
	t.Helper()
	ctx := context.Background()
	f := r2Fixture{testID: newUUID(t), correctText: "議案の承認手続きを進めています。"}
	for {
		f.questionID = newUUID(t)
		order := optionshuffle.BJT([]string{"A", "B", "C", "D"}, f.questionID)
		f.correctPosition = slices.Index(order, "B")
		if f.correctPosition != 1 && !slices.Equal(order, []string{"A", "B", "C", "D"}) {
			break
		}
	}
	sectionID := newUUID(t)
	if _, err := db.Exec(ctx, `INSERT INTO assessment.bjt_mock_test(id,slug,title_vi,type,status,time_limit_seconds,created_at,updated_at)
		VALUES($1,$2,'R2 listening fixture','practice','published',NULL,NOW(),NOW())`, f.testID, "r2-listening-"+f.testID); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM assessment.quiz_session WHERE test_id=$1`, f.testID)
		_, _ = db.Exec(context.Background(), `DELETE FROM assessment.bjt_mock_test WHERE id=$1`, f.testID)
	})
	if _, err := db.Exec(ctx, `INSERT INTO assessment.bjt_test_section(id,test_id,code,title_vi,display_order,created_at)
		VALUES($1,$2,'LC_SCENE','Part 1',1,NOW())`, sectionID, f.testID); err != nil {
		t.Fatal(err)
	}
	audio := "/api/media/" + newUUID(t) + "/stream"
	if _, err := db.Exec(ctx, `INSERT INTO assessment.bjt_question(id,section_id,prompt,scenario,explanation_vi,skill_tag,status,audio_url,created_at,updated_at)
		VALUES($1,$2,$3,'議長が「異議なし」と確認する。','R2 giải thích nội bộ','keigo','published',$4,NOW(),NOW())`, f.questionID, sectionID, r2Prompt240, audio); err != nil {
		t.Fatal(err)
	}
	if _, err := db.Exec(ctx, `INSERT INTO assessment.bjt_question_option(question_id,option_key,text,is_correct,created_at) VALUES
		($1,'A','議長が辞任を表明しています。',false,NOW()),($1,'B',$2,true,NOW()),
		($1,'C','出席者が異議を唱えています。',false,NOW()),($1,'D','新しい議案を提出しようとしています。',false,NOW())`, f.questionID, f.correctText); err != nil {
		t.Fatal(err)
	}
	return f
}

func r2Router(db *pgxpool.Pool, sessions *session.Store) http.Handler {
	return NewRouter(Dependencies{
		Config:            &config.Config{CORSOrigins: []string{"http://localhost:3000"}},
		Logger:            testLogger(),
		DBPool:            db,
		SessionStore:      sessions,
		StudyPlanStore:    studyplan.NewStore(db),
		QuizTemplateStore: quiztemplate.NewStore(db),
	})
}

func TestBJTR2_F1F2QuizSessionPreAnswerPayload(t *testing.T) {
	db := testPool(t)
	sessions := session.NewStore(db)
	router := r2Router(db, sessions)
	userID := newUUID(t)
	seedActiveUser(t, db, userID, "R2 learner", fmt.Sprintf("r2-%s@example.com", userID[:8]), "")
	token := createLearnerSession(t, sessions, userID)
	f := seedR2ListeningTemplate(t, db)

	started := quizRequest(t, router, token, http.MethodPost, "/api/quiz/start", fmt.Sprintf(`{"templateId":%q}`, f.testID))
	if started.Code != http.StatusCreated {
		t.Fatalf("start: %d %s", started.Code, started.Body.String())
	}
	var s struct{ ID string }
	if err := json.Unmarshal(started.Body.Bytes(), &s); err != nil {
		t.Fatal(err)
	}
	res := quizRequest(t, router, token, http.MethodGet, "/api/quiz/session/"+s.ID+"/question", "")
	if res.Code != http.StatusOK {
		t.Fatalf("question: %d %s", res.Code, res.Body.String())
	}
	body := res.Body.String()
	for _, leak := range []string{r2Speech240, "異議なし"} {
		if strings.Contains(body, leak) {
			t.Errorf("pre-answer payload leaks transcript %q", leak)
		}
	}
	var payload struct {
		Question struct {
			Prompt  string
			Options []struct{ OptionKey, Text string }
		}
	}
	if err := json.Unmarshal(res.Body.Bytes(), &payload); err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(payload.Question.Prompt, "と述べています") {
		t.Errorf("pre-answer prompt lost its frame: %q", payload.Question.Prompt)
	}
	correctKey := ""
	for i, o := range payload.Question.Options {
		if want := string(rune('A' + i)); o.OptionKey != want {
			t.Errorf("option %d key = %q, want positional %q", i, o.OptionKey, want)
		}
		if o.Text == f.correctText {
			if i != f.correctPosition {
				t.Errorf("correct text at %d, want fixed position %d", i, f.correctPosition)
			}
			correctKey = o.OptionKey
		}
	}
	if correctKey == "" || correctKey == "B" {
		t.Fatalf("served key for correct text = %q; must be positional and differ from stored B", correctKey)
	}
	if bad := quizRequest(t, router, token, http.MethodPost, "/api/quiz/session/"+s.ID+"/answer",
		fmt.Sprintf(`{"questionId":%q,"selectedOption":"Z"}`, f.questionID)); bad.Code != http.StatusBadRequest {
		t.Fatalf("unknown key: want 400, got %d", bad.Code)
	}
	ans := quizRequest(t, router, token, http.MethodPost, "/api/quiz/session/"+s.ID+"/answer",
		fmt.Sprintf(`{"questionId":%q,"selectedOption":%q}`, f.questionID, correctKey))
	if ans.Code != http.StatusCreated || !strings.Contains(ans.Body.String(), `"correctCount":1`) {
		t.Fatalf("grade positional key: %d %s", ans.Code, ans.Body.String())
	}
	var stored string
	if err := db.QueryRow(context.Background(), `SELECT selected_option FROM assessment.quiz_answer WHERE session_id=$1`, s.ID).Scan(&stored); err != nil || stored != "B" {
		t.Fatalf("stored answer = %q (%v), want original key B", stored, err)
	}
	bd := quizRequest(t, router, token, http.MethodGet, "/api/quiz/session/"+s.ID+"/results/breakdown", "")
	if bd.Code != http.StatusOK || !strings.Contains(bd.Body.String(), r2Speech240) {
		t.Fatalf("post-answer breakdown must keep the full prompt: %d %s", bd.Code, bd.Body.String())
	}
	if !strings.Contains(bd.Body.String(), fmt.Sprintf(`"selectedDisplayOption":%q`, correctKey)) {
		t.Errorf("breakdown display option differs from served key %s: %s", correctKey, bd.Body.String())
	}
}

func TestBJTR2_F5PrintableHidesKeyUntilCompleted(t *testing.T) {
	db := testPool(t)
	sessions := session.NewStore(db)
	router := r2Router(db, sessions)
	f := seedR2ListeningTemplate(t, db)
	path := "/api/quiz/templates/" + f.testID + "/printable"

	type printed struct {
		Sections []struct {
			Questions []struct {
				Prompt, CorrectKey, CorrectAnswer, ExplanationVi string
				Options                                          []struct{ Key, Text string }
			}
		}
	}
	get := func(token string) (printed, string) {
		t.Helper()
		req := httptest.NewRequest(http.MethodGet, path, nil)
		req.Header.Set("Origin", "http://localhost:3000")
		if token != "" {
			req.AddCookie(&http.Cookie{Name: "bjt_web_session", Value: token})
		}
		res := httptest.NewRecorder()
		router.ServeHTTP(res, req)
		if res.Code != http.StatusOK {
			t.Fatalf("printable: %d %s", res.Code, res.Body.String())
		}
		var p printed
		if err := json.Unmarshal(res.Body.Bytes(), &p); err != nil || len(p.Sections) != 1 || len(p.Sections[0].Questions) != 1 {
			t.Fatalf("printable shape: %v %s", err, res.Body.String())
		}
		return p, res.Body.String()
	}
	hidden := func(label, token string) {
		t.Helper()
		p, body := get(token)
		q := p.Sections[0].Questions[0]
		if q.CorrectKey != "" || q.CorrectAnswer != "" || q.ExplanationVi != "" || strings.Contains(body, "R2 giải thích") {
			t.Errorf("%s: printable exposes key/explanation: %+v", label, q)
		}
		if strings.Contains(body, r2Speech240) {
			t.Errorf("%s: printable exposes transcript", label)
		}
		for i, o := range q.Options {
			if o.Key != string(rune('A'+i)) {
				t.Errorf("%s: option %d key %q is not positional", label, i, o.Key)
			}
		}
	}
	hidden("anonymous", "")

	userID := newUUID(t)
	seedActiveUser(t, db, userID, "R2 printer", fmt.Sprintf("r2p-%s@example.com", userID[:8]), "")
	token := createLearnerSession(t, sessions, userID)
	hidden("signed in, not attempted", token)

	started := quizRequest(t, router, token, http.MethodPost, "/api/quiz/start", fmt.Sprintf(`{"templateId":%q}`, f.testID))
	var s struct{ ID string }
	if err := json.Unmarshal(started.Body.Bytes(), &s); err != nil {
		t.Fatal(err)
	}
	hidden("attempt in progress", token)
	ans := quizRequest(t, router, token, http.MethodPost, "/api/quiz/session/"+s.ID+"/answer",
		fmt.Sprintf(`{"questionId":%q,"selectedOption":"A"}`, f.questionID))
	if ans.Code != http.StatusCreated {
		t.Fatalf("answer: %d %s", ans.Code, ans.Body.String())
	}
	p, body := get(token)
	q := p.Sections[0].Questions[0]
	want := string(rune('A' + f.correctPosition))
	if q.CorrectKey != want || q.Options[f.correctPosition].Text != f.correctText || q.ExplanationVi == "" || !strings.Contains(body, r2Speech240) {
		t.Fatalf("completed learner should get positional key %s, explanation and full prompt: %+v", want, q)
	}
}

func TestBJTR3_StoredOrderAndPrintable(t *testing.T) {
	db := testPool(t)
	sessions := session.NewStore(db)
	router := r2Router(db, sessions)
	user := newUUID(t)
	seedActiveUser(t, db, user, "R3", user+"@example.com", "")
	token := createLearnerSession(t, sessions, user)
	f := seedR2ListeningTemplate(t, db)
	ctx := context.Background()
	// The fixture's UUID shuffle never puts B second.
	if _, err := db.Exec(ctx, `UPDATE assessment.bjt_question SET quality_flags='{"bjtDisplayPermutation":["D","B","C","A"]}', explanation_vi='C室 (lựa chọn B). Đáp án A đúng. B, C và D sai.' WHERE id=$1`, f.questionID); err != nil {
		t.Fatal(err)
	}
	if _, err := db.Exec(ctx, `UPDATE assessment.bjt_mock_test SET time_limit_seconds=60 WHERE id=$1`, f.testID); err != nil {
		t.Fatal(err)
	}
	request := func(method, path, data string, status int) string {
		t.Helper()
		w := quizRequest(t, router, token, method, path, data)
		if w.Code != status {
			t.Fatalf("%s %s = %d, want %d: %s", method, path, w.Code, status, w.Body.String())
		}
		return w.Body.String()
	}
	start := func() string {
		var s struct{ ID string }
		if err := json.Unmarshal([]byte(request("POST", "/api/quiz/start", fmt.Sprintf(`{"templateId":%q}`, f.testID), 201)), &s); err != nil {
			t.Fatal(err)
		}
		return s.ID
	}
	printSheet := func() string { return request("GET", "/api/quiz/templates/"+f.testID+"/printable", "", 200) }
	for _, key := range []string{"correctKey", "correctAnswer", "explanationVi", f.questionID} {
		if strings.Contains(printSheet(), key) {
			t.Errorf("locked printable contains %q, want absent", key)
		}
	}
	expired := start()
	if _, err := db.Exec(ctx, `UPDATE assessment.quiz_session SET started_at=NOW()-interval '61 seconds' WHERE id=$1`, expired); err != nil {
		t.Fatal(err)
	}
	if !strings.Contains(request("GET", "/api/quiz/session/"+expired+"/question", "", 200), `"status":"completed"`) {
		t.Fatal("expired fixture did not complete")
	}
	if strings.Contains(printSheet(), "C室") {
		t.Error("completed with zero answers unlocked printable")
	}
	base := "/api/quiz/session/" + start()
	var p struct {
		Question struct {
			ID      string
			Options []struct{ Text string }
		}
	}
	body := request("GET", base+"/question", "", 200)
	if err := json.Unmarshal([]byte(body), &p); err != nil {
		t.Fatal(err)
	}
	if strings.Contains(body, f.questionID) || strings.Contains(body, "bjtDisplayPermutation") {
		t.Error("quiz exposes UUID shuffle seed or stored order")
	}
	if len(p.Question.Options) != 4 || p.Question.Options[1].Text != f.correctText {
		t.Errorf("quiz order %v, want correct text second", p.Question.Options)
	}
	result := request("POST", base+"/answer", fmt.Sprintf(`{"questionId":%q,"selectedOption":"B"}`, p.Question.ID), 201)
	if !strings.Contains(result, `"correctCount":1`) {
		t.Error("quiz did not grade stored position B as correct")
	}
	sheet := printSheet()
	if !strings.Contains(sheet, `"correctKey":"B"`) {
		t.Error("printable ignores stored position B")
	}
	for label, out := range map[string]string{"print": sheet, "breakdown": request("GET", base+"/results/breakdown", "", 200)} {
		if !strings.Contains(out, "C室. Đáp án D đúng. B, C và A sai.") {
			t.Errorf("%s has stale option labels, want remapped explanation", label)
		}
	}
}
