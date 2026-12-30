package httpserver

import (
	"context"
	"encoding/json"
	"net/http"
	"testing"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/authn"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/profile"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/session"
)

func reportProfileRouter(t *testing.T, db *pgxpool.Pool) http.Handler {
	t.Helper()
	limiter, err := authn.NewRateLimiter(authn.RateLimiterConfig{
		Limit: 100, Window: time.Minute, TTL: 5 * time.Minute, MaxKeys: 100, EvictEvery: time.Minute,
	})
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(limiter.Stop)
	return NewRouter(withLevelReadLimiter(Dependencies{
		Config: &config.Config{Port: "4001", CORSOrigins: []string{audit159w6Origin}, CookieSecure: true},
		Logger: testLogger(), DBPool: db, SessionStore: session.NewStore(db),
		ProfileStore: profile.NewStore(db), RateLimiter: limiter, Version: "test",
	}, levelTestRateLimiter(t)))
}

func decodePublicProfileBody(t *testing.T, raw []byte) map[string]any {
	t.Helper()
	var body map[string]any
	if err := json.Unmarshal(raw, &body); err != nil {
		t.Fatalf("decode profile: %v body=%s", err, raw)
	}
	return body
}

// Report #137: a public profile must not be shown to everyone until the
// learner turns it on, and the learner can turn it on and off.
func TestPublicProfileIsHiddenUntilLearnerTurnsItOn(t *testing.T) {
	db := testPool(t)
	router := reportProfileRouter(t, db)
	ownerID, strangerID := newUUID(t), newUUID(t)
	seedActiveUser(t, db, ownerID, "Report Owner", "report137-owner-"+ownerID[:8]+"@example.test", "report137-owner-"+ownerID[:8])
	seedActiveUser(t, db, strangerID, "Report Stranger", "report137-stranger-"+strangerID[:8]+"@example.test", "report137-stranger-"+strangerID[:8])
	if _, err := db.Exec(context.Background(), `UPDATE profile.user_profile SET learning_purpose='reading_news' WHERE id=$1`, ownerID); err != nil {
		t.Fatalf("set purpose: %v", err)
	}
	sessions := session.NewStore(db)
	ownerCookie := &http.Cookie{Name: learnerCookieName, Value: createLearnerSession(t, sessions, ownerID)}
	strangerCookie := &http.Cookie{Name: learnerCookieName, Value: createLearnerSession(t, sessions, strangerID)}
	path := "/api/users/" + ownerID + "/profile"

	anonymous := decodePublicProfileBody(t, audit159w6Request(t, router, http.MethodGet, path, "", nil, "").Body.Bytes())
	if anonymous["stats"] != nil || anonymous["learningPurpose"] != nil {
		t.Errorf("default profile visible to anonymous viewers: stats=%v purpose=%v", anonymous["stats"], anonymous["learningPurpose"])
	}
	stranger := decodePublicProfileBody(t, audit159w6Request(t, router, http.MethodGet, path, "", strangerCookie, "").Body.Bytes())
	if stranger["stats"] != nil {
		t.Errorf("default profile visible to signed-in strangers: stats=%v", stranger["stats"])
	}
	self := decodePublicProfileBody(t, audit159w6Request(t, router, http.MethodGet, path, "", ownerCookie, "").Body.Bytes())
	if self["stats"] == nil {
		t.Errorf("owner must still see their own profile")
	}

	current := audit159w6Request(t, router, http.MethodGet, "/api/auth/profile", "", ownerCookie, "")
	var envelope struct {
		Profile struct {
			PrivacyLevel string `json:"privacyLevel"`
		} `json:"profile"`
	}
	if err := json.Unmarshal(current.Body.Bytes(), &envelope); err != nil || envelope.Profile.PrivacyLevel != "standard" {
		t.Errorf("auth profile must report the privacy level, got %q (%v): %s", envelope.Profile.PrivacyLevel, err, current.Body.String())
	}
	if invalid := audit159w6Request(t, router, http.MethodPut, "/api/auth/profile", `{"privacyLevel":"everyone"}`, ownerCookie, audit159w6Origin); invalid.Code != http.StatusBadRequest {
		t.Errorf("unknown privacy level must be rejected, got %d: %s", invalid.Code, invalid.Body.String())
	}
	turnOn := audit159w6Request(t, router, http.MethodPut, "/api/auth/profile", `{"privacyLevel":"public"}`, ownerCookie, audit159w6Origin)
	if turnOn.Code != http.StatusOK {
		t.Fatalf("turning the public profile on failed: %d %s", turnOn.Code, turnOn.Body.String())
	}
	public := decodePublicProfileBody(t, audit159w6Request(t, router, http.MethodGet, path, "", nil, "").Body.Bytes())
	if public["stats"] == nil || public["learningPurpose"] != "reading_news" {
		t.Errorf("public profile must be visible after turning it on: stats=%v purpose=%v", public["stats"], public["learningPurpose"])
	}
	turnOff := audit159w6Request(t, router, http.MethodPut, "/api/auth/profile", `{"privacyLevel":"private"}`, ownerCookie, audit159w6Origin)
	if turnOff.Code != http.StatusOK {
		t.Fatalf("turning the public profile off failed: %d %s", turnOff.Code, turnOff.Body.String())
	}
	hidden := decodePublicProfileBody(t, audit159w6Request(t, router, http.MethodGet, path, "", nil, "").Body.Bytes())
	if hidden["stats"] != nil {
		t.Errorf("profile still visible after turning it off")
	}
}

// Reports #139 and #142: streaks follow the learner's study days, and a
// recent review keeps the profile online with an up-to-date last activity.
func TestPublicProfileStreakAndActivityFollowStudyHistory(t *testing.T) {
	db := testPool(t)
	router := reportProfileRouter(t, db)
	userID := newUUID(t)
	seedActiveUser(t, db, userID, "Streak Learner", "report142-"+userID[:8]+"@example.test", "report142-"+userID[:8])
	if _, err := db.Exec(context.Background(), `UPDATE profile.user_profile SET privacy_level='public' WHERE id=$1`, userID); err != nil {
		t.Fatalf("make profile public: %v", err)
	}
	ctx := context.Background()
	var cardID, flashcardID string
	if err := db.QueryRow(ctx, `INSERT INTO learning.flashcard_variant (source_type,source_id,front_text,back_text,reading,status,updated_at) VALUES ('report142',gen_random_uuid(),'会議','meeting','かいぎ','active',NOW()) RETURNING id`).Scan(&cardID); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _, _ = db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE id=$1`, cardID) })
	if err := db.QueryRow(ctx, `INSERT INTO learning.user_flashcard (user_id,card_id,state,due_at,interval_days,ease_factor,repetitions,lapses,updated_at) VALUES ($1,$2,'review',NOW()+INTERVAL '1 day',1,2.5,2,0,NOW()) RETURNING id`, userID, cardID).Scan(&flashcardID); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(ctx, `DELETE FROM learning.review_event WHERE user_flashcard_id=$1`, flashcardID)
		_, _ = db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE id=$1`, flashcardID)
	})
	// Six study days in a row ending today (the last one a minute ago), then
	// an older separate day. No row in the streak table.
	for _, offset := range []string{"1 minute", "1 day", "2 days", "3 days", "4 days", "5 days", "20 days"} {
		if _, err := db.Exec(ctx, `INSERT INTO learning.review_event (user_id,user_flashcard_id,rating,elapsed_ms,previous_due_at,next_due_at,reviewed_at)
			VALUES ($1,$2,'good',400,NOW()-INTERVAL '1 day',NOW()+INTERVAL '1 day',NOW()-$3::interval)`, userID, flashcardID, offset); err != nil {
			t.Fatalf("seed review %s: %v", offset, err)
		}
	}
	response := audit159w6Request(t, router, http.MethodGet, "/api/users/"+userID+"/profile", "", nil, "")
	body := decodePublicProfileBody(t, response.Body.Bytes())
	stats, _ := body["stats"].(map[string]any)
	if stats == nil {
		t.Fatalf("public profile has no stats: %s", response.Body.String())
	}
	if stats["totalStudyDays"] != float64(7) {
		t.Errorf("study days=%v, want 7", stats["totalStudyDays"])
	}
	if stats["longestStreak"] != float64(6) {
		t.Errorf("longest streak %v ignores the study history, want 6", stats["longestStreak"])
	}
	if stats["currentStreak"] != float64(6) {
		t.Errorf("current streak %v ignores the study history, want 6", stats["currentStreak"])
	}
	if body["online"] != true {
		t.Errorf("learner who reviewed a minute ago shows as offline")
	}
	lastSeen, _ := body["lastSeenAt"].(string)
	seen, err := time.Parse(time.RFC3339, lastSeen)
	if err != nil || time.Since(seen) > 10*time.Minute {
		t.Errorf("last activity %q does not follow the latest review", lastSeen)
	}
}
