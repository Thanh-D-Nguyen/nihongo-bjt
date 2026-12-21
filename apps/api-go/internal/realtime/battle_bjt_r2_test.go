package realtime

import (
	"context"
	"encoding/json"
	"strings"
	"testing"
	"time"
)

// Verbatim from export-v2 index 240 (LC_SCENE).
const r2BattlePrompt = "取締役会で議長が「本件に関しまして、反対のご意見がなければ、原案通り承認とさせていただきます」と述べています。出席者が静かに頷いています。"

func TestBJTR2_F1F2BattlePoolPreAnswer(t *testing.T) {
	db := realtimeTestPool(t)
	store := NewPostgresBattleStore(db)
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()
	var testID, sectionID string
	if err := db.QueryRow(ctx, `INSERT INTO assessment.bjt_mock_test (slug, title_vi, status, updated_at)
		VALUES ($1, 'R2 battle', 'published', now()) RETURNING id::text`, "r2-battle-"+newTestUUID(t)).Scan(&testID); err != nil {
		t.Fatal(err)
	}
	userID := newTestUUID(t)
	questionID := "00000000-0000-4000-8000-000000000451"
	t.Cleanup(func() {
		c, done := context.WithTimeout(context.Background(), 10*time.Second)
		defer done()
		_, _ = db.Exec(c, `DELETE FROM learning.battle_session WHERE user_id = $1::uuid`, userID)
		_, _ = db.Exec(c, `DELETE FROM assessment.bjt_mock_test WHERE id = $1::uuid`, testID)
	})
	if err := db.QueryRow(ctx, `INSERT INTO assessment.bjt_test_section (test_id, code, title_vi, display_order)
		VALUES ($1::uuid, 'LC_SCENE', 'Section', 1) RETURNING id::text`, testID).Scan(&sectionID); err != nil {
		t.Fatal(err)
	}
	_, _ = db.Exec(ctx, `DELETE FROM learning.battle_round WHERE question_id = $1::uuid`, questionID)
	_, _ = db.Exec(ctx, `DELETE FROM assessment.bjt_question WHERE id = $1::uuid`, questionID)
	if _, err := db.Exec(ctx, `INSERT INTO assessment.bjt_question (id, section_id, prompt, explanation_vi, skill_tag, status, audio_url, updated_at)
		VALUES ($1::uuid, $2::uuid, $3, 'x', 'keigo', 'published', '/api/media/7d3c3f3e-1111-4c4c-8888-000000000451/stream', now())`, questionID, sectionID, r2BattlePrompt); err != nil {
		t.Fatal(err)
	}
	texts := map[string]string{"A": "辞任", "B": "承認手続き", "C": "異議", "D": "新議案"}
	for _, key := range []string{"A", "B", "C", "D"} {
		if _, err := db.Exec(ctx, `INSERT INTO assessment.bjt_question_option (question_id, option_key, text, is_correct)
			VALUES ($1::uuid, $2, $3, $4)`, questionID, key, texts[key], key == "B"); err != nil {
			t.Fatal(err)
		}
	}
	created, err := store.CreateBotBattle(ctx, userID, "bot_j1", "r2-seed", 200, "listening_challenge")
	if err != nil {
		t.Fatal(err)
	}
	var q *BattleQuestionPayload
	for i := range created.Questions {
		if created.Questions[i].QuestionID == questionID {
			q = &created.Questions[i]
		}
	}
	if q == nil {
		t.Fatal("fixture question not in pool")
	}
	if q.AudioUrl == nil || *q.AudioUrl != "/api/media/7d3c3f3e-1111-4c4c-8888-000000000451/stream" {
		t.Fatal("listening challenge missing audio")
	}
	correctPos := -1
	for i, o := range q.Options {
		if o.OptionKey != string(rune('A'+i)) {
			t.Errorf("option %d key %q is not positional", i, o.OptionKey)
		}
		if o.Text == texts["B"] {
			correctPos = i
		}
	}
	if correctPos < 0 || q.CorrectOptionKey() != string(rune('A'+correctPos)) || !q.HasOption("D") || q.HasOption("Z") {
		t.Fatalf("grading key must follow the display position %d: %+v", correctPos, q.Options)
	}
	wire, err := json.Marshal(ClientQuestionBody{QuestionID: q.QuestionID, Prompt: q.Prompt, Options: q.SafeOptions()})
	if err != nil {
		t.Fatal(err)
	}
	if strings.Contains(string(wire), "原案通り承認") || !strings.Contains(string(wire), "と述べています") {
		t.Errorf("battle:question prompt must hide only the quoted speech: %s", wire)
	}
	if !strings.Contains(q.AnswerReveal(), "原案通り承認") {
		t.Errorf("battle:answer_result must reveal the full prompt, got %q", q.AnswerReveal())
	}
}

func TestBJTR3_SpeedPool(t *testing.T) {
	db := realtimeTestPool(t)
	ctx := context.Background()
	listen := seedPublishedBattleQuestions(t, db, 1)
	read := seedPublishedBattleQuestions(t, db, 1)
	if _, err := db.Exec(ctx, `UPDATE assessment.bjt_test_section SET code='LR_DOCUMENT' WHERE test_id=$1`, listen.testID); err != nil {
		t.Fatal(err)
	}
	if _, err := db.Exec(ctx, `UPDATE assessment.bjt_question SET prompt='「電話です」',audio_url='/api/media/7d3c3f3e-1111-4c4c-8888-000000000451/stream' WHERE id=$1`, listen.questionIDs[0]); err != nil {
		t.Fatal(err)
	}
	if _, err := db.Exec(ctx, `UPDATE assessment.bjt_question SET quality_flags='{"bjtDisplayPermutation":["D","C","B","A"]}' WHERE id=$1`, read.questionIDs[0]); err != nil {
		t.Fatal(err)
	}
	store := NewPostgresBattleStore(db)
	bot, err := store.CreateBotBattle(ctx, newTestUUID(t), "bot_j1", "seed", 200, "speed_duel")
	if err != nil {
		t.Fatal(err)
	}
	pvp, err := store.CreatePvpBattle(ctx, newTestUUID(t), newTestUUID(t), "seed", 200)
	if err != nil {
		t.Fatal(err)
	}
	for mode, b := range map[string]*CreatedBattle{"bot": bot, "pvp": pvp} {
		found := false
		for _, q := range b.Questions {
			if q.QuestionID == listen.questionIDs[0] || q.Prompt == "「…」" {
				t.Errorf("%s Speed Duel got listening prompt %s", mode, q.Prompt)
			}
			if q.QuestionID == read.questionIDs[0] {
				found = true
				if q.clientBody(b.RoomCode).QuestionID == q.QuestionID {
					t.Error("exposed original battle ID")
				}
				if q.CorrectOptionKey() != "D" || q.Options[0].Text != "選択肢D" {
					t.Errorf("%s options %v, want DCBA with D correct", mode, q.Options)
				}
			}
		}
		if !found {
			t.Errorf("%s omitted reading question", mode)
		}
	}
}
