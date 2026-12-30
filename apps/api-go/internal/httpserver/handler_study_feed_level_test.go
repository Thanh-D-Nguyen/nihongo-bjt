package httpserver

import (
	"context"
	"encoding/json"
	"net/http/httptest"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/authn"
)

// Report #108: the study feed opened on J1 lessons for every learner. It must
// start at the learner's own level, and at J5 for someone with no level yet.
func TestStudyFeed_StartsAtTheLearnersLevel(t *testing.T) {
	db := testPool(t)
	for i, level := range []string{"J1", "J3", "J5"} {
		id := newUUID(t)
		if _, err := db.Exec(context.Background(), `
			INSERT INTO curriculum.bjt_lesson
				(id, level_code, sort_order, slug, title_vi, title_ja, status, published_at, updated_at)
			VALUES ($1, $2, $3, $4, $5, '会社での挨拶', 'published', NOW(), NOW())`,
			id, level, i, "feed-level-"+id, "Bài "+level); err != nil {
			t.Fatalf("seed lesson %s: %v", level, err)
		}
		t.Cleanup(func() {
			_, _ = db.Exec(context.Background(), `DELETE FROM curriculum.bjt_lesson WHERE id = $1`, id)
		})
	}
	firstLevel := func(level int) string {
		t.Helper()
		req := studyFeedRequest(t, db, "?limit=3")
		identity, _ := authn.GetLearnerIdentity(req.Context())
		if _, err := db.Exec(context.Background(), `UPDATE profile.user_profile SET onboarding_current_level = $2 WHERE id::text = $1`, identity.UserID, level); err != nil {
			t.Fatalf("set learner level: %v", err)
		}
		rr := httptest.NewRecorder()
		getStudyFeedHandler(db, testLogger()).ServeHTTP(rr, req)
		var feed struct {
			Items []struct {
				Metadata map[string]string `json:"metadata"`
			} `json:"items"`
		}
		if err := json.Unmarshal(rr.Body.Bytes(), &feed); err != nil || len(feed.Items) == 0 {
			t.Fatalf("decode feed %d: %s", rr.Code, rr.Body.String())
		}
		return feed.Items[0].Metadata["levelCode"]
	}
	if got := firstLevel(0); got != "J5" {
		t.Fatalf("new learner feed starts at %s; want J5", got)
	}
	if got := firstLevel(3); got != "J3" {
		t.Fatalf("level-3 learner feed starts at %s; want J3", got)
	}
}
