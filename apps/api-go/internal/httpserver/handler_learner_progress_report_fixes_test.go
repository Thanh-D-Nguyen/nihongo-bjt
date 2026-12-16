package httpserver

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/gamification"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/session"
)

// seedReportReviews gives the learner one reviewed card and one review on each
// of the given days ago.
func seedReportReviews(t *testing.T, db *pgxpool.Pool, userID string, daysAgo ...int) {
	t.Helper()
	ctx := context.Background()
	var cardID, userCardID string
	if err := db.QueryRow(ctx, `INSERT INTO learning.flashcard_variant (source_type, source_id, front_text, back_text, created_at, updated_at)
		VALUES ('vocabulary', gen_random_uuid(), 'front', 'back', now(), now()) RETURNING id`).Scan(&cardID); err != nil {
		t.Fatalf("seed card: %v", err)
	}
	if err := db.QueryRow(ctx, `INSERT INTO learning.user_flashcard (user_id, card_id, last_reviewed_at, created_at, updated_at)
		VALUES ($1, $2, now(), now(), now()) RETURNING id`, userID, cardID).Scan(&userCardID); err != nil {
		t.Fatalf("seed user card: %v", err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.review_event WHERE user_flashcard_id=$1`, userCardID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.user_flashcard WHERE id=$1`, userCardID)
		_, _ = db.Exec(context.Background(), `DELETE FROM learning.flashcard_variant WHERE id=$1`, cardID)
	})
	for _, ago := range daysAgo {
		if _, err := db.Exec(ctx, `INSERT INTO learning.review_event (user_id, user_flashcard_id, rating, elapsed_ms, previous_due_at, next_due_at, reviewed_at)
			VALUES ($1, $2, 'good', 300, now(), now() + interval '1 day', now() - make_interval(days => $3))`, userID, userCardID, ago); err != nil {
			t.Fatalf("seed review: %v", err)
		}
	}
}

// Report #128: achievement progress stayed at zero however much the learner
// studied, because nothing ever recorded it.
func TestAchievementProgressFollowsStudyHistory(t *testing.T) {
	db := testPool(t)
	ctx := context.Background()
	userID := newUUID(t)
	seedActiveUser(t, db, userID, "Achievement Learner", fmt.Sprintf("report128-%s@example.test", userID[:8]), "")
	seedReportReviews(t, db, userID, 0, 1)

	achievementID, bronzeID, silverID := newUUID(t), newUUID(t), newUUID(t)
	for _, q := range []struct {
		sql  string
		args []any
	}{
		{`INSERT INTO gamification.achievement_definition(id,slug,name_key,description_key,category,metric_key,display_order,enabled,updated_at) VALUES($1,$2,'achievement.r128.name','achievement.r128.description','learning','reviews_done',999,true,NOW())`, []any{achievementID, "report128-" + achievementID}},
		{`INSERT INTO gamification.achievement_tier(id,achievement_id,tier,threshold,name_key) VALUES($1,$2,'bronze',2,'achievement.r128.bronze')`, []any{bronzeID, achievementID}},
		{`INSERT INTO gamification.achievement_tier(id,achievement_id,tier,threshold,name_key) VALUES($1,$2,'silver',5,'achievement.r128.silver')`, []any{silverID, achievementID}},
	} {
		if _, err := db.Exec(ctx, q.sql, q.args...); err != nil {
			t.Fatalf("seed achievement: %v", err)
		}
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM gamification.user_achievement WHERE user_id=$1`, userID)
		_, _ = db.Exec(context.Background(), `DELETE FROM gamification.achievement_tier WHERE achievement_id=$1`, achievementID)
		_, _ = db.Exec(context.Background(), `DELETE FROM gamification.achievement_definition WHERE id=$1`, achievementID)
	})

	sessions := session.NewStore(db)
	router := NewRouter(Dependencies{Config: &config.Config{CORSOrigins: []string{"http://localhost:3000"}}, Logger: testLogger(), DBPool: db, SessionStore: sessions, GamificationStore: gamification.NewStore(db)})
	token := createLearnerSession(t, sessions, userID)
	res := gamificationRouteRequest(router, token, http.MethodGet, "/api/gamification/achievements/browse", "")
	if res.Code != http.StatusOK {
		t.Fatalf("browse status=%d body=%s", res.Code, res.Body.String())
	}
	var achievements []struct {
		ID    string `json:"id"`
		Tiers []struct {
			Tier         string `json:"tier"`
			UserProgress *struct {
				CurrentProgress int     `json:"currentProgress"`
				EarnedAt        *string `json:"earnedAt"`
			} `json:"userProgress"`
		} `json:"tiers"`
	}
	if err := json.Unmarshal(res.Body.Bytes(), &achievements); err != nil {
		t.Fatalf("decode browse: %v %s", err, res.Body.String())
	}
	found := false
	for _, a := range achievements {
		if a.ID != achievementID {
			continue
		}
		found = true
		for _, tier := range a.Tiers {
			if tier.UserProgress == nil || tier.UserProgress.CurrentProgress != 2 {
				t.Errorf("tier %s progress = %+v, want 2 reviews", tier.Tier, tier.UserProgress)
				continue
			}
			earned := tier.UserProgress.EarnedAt != nil
			if want := tier.Tier == "bronze"; earned != want {
				t.Errorf("tier %s earned=%v, want %v", tier.Tier, earned, want)
			}
		}
	}
	if !found {
		t.Fatalf("seeded achievement missing from browse: %s", res.Body.String())
	}
}

// Report #127: the progress page only counted timed study sessions, so a
// learner who reviewed cards saw an empty chart, and the selected period had
// no totals or comparison with the period before.
func TestAnalyticsLearnerCountsReviewsInTheSelectedPeriod(t *testing.T) {
	db := testPool(t)
	userID := newUUID(t)
	seedActiveUser(t, db, userID, "Analytics Reviews", fmt.Sprintf("report127-%s@example.test", userID[:8]), "")
	seedReportReviews(t, db, userID, 0, 0, 10)

	sessions := session.NewStore(db)
	router := NewRouter(Dependencies{Config: &config.Config{}, Logger: testLogger(), DBPool: db, SessionStore: sessions})
	req := httptest.NewRequest(http.MethodGet, "/api/analytics/learner?days=7", nil)
	req.AddCookie(&http.Cookie{Name: "bjt_web_session", Value: createLearnerSession(t, sessions, userID)})
	w := httptest.NewRecorder()
	router.ServeHTTP(w, req)
	if w.Code != http.StatusOK {
		t.Fatalf("status=%d body=%s", w.Code, w.Body.String())
	}
	var body struct {
		DailyStats []struct {
			Reviews int `json:"reviews"`
		} `json:"dailyStats"`
		Range *struct {
			Days int `json:"days"`
		} `json:"range"`
		RangeTotals *struct {
			ReviewCount int `json:"reviewCount"`
		} `json:"rangeTotals"`
		PreviousTotals *struct {
			ReviewCount int `json:"reviewCount"`
		} `json:"previousTotals"`
	}
	if err := json.Unmarshal(w.Body.Bytes(), &body); err != nil {
		t.Fatalf("decode: %v", err)
	}
	reviews := 0
	for _, day := range body.DailyStats {
		reviews += day.Reviews
	}
	if reviews != 2 {
		t.Errorf("daily reviews in the last 7 days = %d, want 2: %s", reviews, w.Body.String())
	}
	if body.Range == nil || body.Range.Days != 7 {
		t.Errorf("range must describe the selected 7 days: %s", w.Body.String())
	}
	if body.RangeTotals == nil || body.RangeTotals.ReviewCount != 2 {
		t.Errorf("rangeTotals must count the 2 reviews in the period: %s", w.Body.String())
	}
	if body.PreviousTotals == nil || body.PreviousTotals.ReviewCount != 1 {
		t.Errorf("previousTotals must count the 1 review in the 7 days before: %s", w.Body.String())
	}
}
