package gamification

import (
	"os"
	"regexp"
	"testing"
)

// TestGamificationSeedFilesDailyExplorerUnderLearning keeps the seed in step
// with the content-quality migration (report #132): the daily-sessions
// achievement is about learning, and re-running the seed must not move it back
// under social.
func TestGamificationSeedFilesDailyExplorerUnderLearning(t *testing.T) {
	src, err := os.ReadFile("../../../../database/scripts/seeds/core/seed-gamification.ts")
	if err != nil {
		t.Fatal(err)
	}
	block := regexp.MustCompile(`slug: "daily-explorer",[^}]*?category: "([a-z]+)"`).FindSubmatch(src)
	if block == nil {
		t.Fatal("seed has no daily-explorer achievement with a category")
	}
	if got := string(block[1]); got != "learning" {
		t.Errorf("daily-explorer seed category = %q, want learning", got)
	}
}
