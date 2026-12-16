package httpserver

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/session"
)

// Report #49: a learner who studied yesterday and today still saw a 0-day
// streak, because only some activities updated the streak table.
func TestGetAnalyticsLearner_StreakCountsAnyStudyDay(t *testing.T) {
	db := testPool(t)
	userID := newUUID(t)
	seedActiveUser(t, db, userID, "Streak Learner", fmt.Sprintf("streak-%s@example.com", userID[:8]), "")
	if _, err := db.Exec(context.Background(), `INSERT INTO learning.study_session (user_id, duration_minutes, xp_earned, started_at)
		VALUES ($1, 5, 2, NOW() - INTERVAL '1 day'), ($1, 4, 2, NOW())`, userID); err != nil {
		t.Fatalf("seed study sessions: %v", err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.study_session WHERE user_id = $1`, userID)
	})
	sessions := session.NewStore(db)
	rawToken := createLearnerSession(t, sessions, userID)
	router := NewRouter(Dependencies{Config: &config.Config{}, Logger: testLogger(), DBPool: db, SessionStore: sessions})
	req := httptest.NewRequest(http.MethodGet, "/api/analytics/learner?days=7", nil)
	req.AddCookie(&http.Cookie{Name: "bjt_web_session", Value: rawToken})
	w := httptest.NewRecorder()
	router.ServeHTTP(w, req)
	if w.Code != http.StatusOK {
		t.Fatalf("analytics status = %d: %s", w.Code, w.Body.String())
	}
	var body struct {
		Totals struct {
			StreakDays int `json:"streakDays"`
		} `json:"totals"`
	}
	if err := json.Unmarshal(w.Body.Bytes(), &body); err != nil {
		t.Fatalf("decode analytics: %v", err)
	}
	if body.Totals.StreakDays != 2 {
		t.Fatalf("streakDays = %d after studying yesterday and today; want 2", body.Totals.StreakDays)
	}
}
