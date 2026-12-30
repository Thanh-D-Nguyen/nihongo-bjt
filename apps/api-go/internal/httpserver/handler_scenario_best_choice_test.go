package httpserver

import (
	"context"
	"encoding/json"
	"fmt"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/scenario"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/session"
)

// TestScenarioAnswerNamesTheBestChoice covers report #99: after a weaker answer
// the learner is told which choice was best, so the page can mark it and the
// summary can build the model email.
func TestScenarioAnswerNamesTheBestChoice(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	sessions := session.NewStore(db)
	router := NewRouter(Dependencies{
		Config:        &config.Config{CORSOrigins: []string{scenarioTestOrigin}},
		Logger:        slog.Default(),
		SessionStore:  sessions,
		ScenarioStore: scenario.NewStore(db),
	})
	userID := newUUID(t)
	seedActiveUser(t, db, userID, "Scenario Best Choice", fmt.Sprintf("scenario-best-%s@example.com", userID[:8]), "")
	token := createLearnerSession(t, sessions, userID)

	var scenarioID, stepID string
	if err := db.QueryRow(ctx, `INSERT INTO content.business_scenario (slug, title_vi, title_ja, description_vi, difficulty, category, icon_emoji, estimated_min, active, sort_order)
		VALUES ($1, 'Tình huống tốt nhất', 'ベスト', 'Mô tả', 'beginner', 'email', 'E', 3, true, -1000) RETURNING id::text`,
		fmt.Sprintf("best-choice-%s", newUUID(t)[:8])).Scan(&scenarioID); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _, _ = db.Exec(ctx, `DELETE FROM content.business_scenario WHERE id = $1`, scenarioID) })
	if err := db.QueryRow(ctx, `INSERT INTO content.scenario_step (scenario_id, step_order, situation_vi, situation_ja, speaker_name, speaker_role)
		VALUES ($1, 1, 'Tình huống', '状況', 'Hệ thống', 'Narrator') RETURNING id::text`, scenarioID).Scan(&stepID); err != nil {
		t.Fatal(err)
	}
	if _, err := db.Exec(ctx, `INSERT INTO content.scenario_choice (step_id, choice_key, text_vi, text_ja, is_optimal, feedback_vi, points_awarded)
		VALUES ($1, 'A', 'Tạm', 'ふつう', false, 'Chưa tốt', 5), ($1, 'B', 'Tốt', 'よい', true, 'Đúng', 10), ($1, 'C', 'Kém', 'わるい', false, 'Sai', 0)`, stepID); err != nil {
		t.Fatal(err)
	}

	for _, answer := range []string{"A", "B", "C"} {
		req := httptest.NewRequest(http.MethodPost, "/api/scenarios/steps/"+stepID+"/answer", strings.NewReader(`{"choiceKey":"`+answer+`"}`))
		req.Header.Set("Content-Type", "application/json")
		req.Header.Set("Origin", scenarioTestOrigin)
		req.Header.Set("Authorization", "Bearer "+token)
		rr := httptest.NewRecorder()
		router.ServeHTTP(rr, req)
		if rr.Code != http.StatusOK {
			t.Fatalf("answer %s = %d: %s", answer, rr.Code, rr.Body.String())
		}
		var result struct {
			OptimalChoiceKey string `json:"optimalChoiceKey"`
		}
		if err := json.Unmarshal(rr.Body.Bytes(), &result); err != nil {
			t.Fatalf("answer %s is not JSON: %s", answer, rr.Body.String())
		}
		if result.OptimalChoiceKey != "B" {
			t.Errorf("answer %s: optimalChoiceKey = %q, want the best choice B", answer, result.OptimalChoiceKey)
		}
	}
}
