package gamification

import (
	"context"
	"fmt"
	"time"
)

// syncAchievementProgressSQL recomputes a learner's progress on every enabled
// achievement from the same study history that the profile and analytics
// pages count, and marks a tier earned once its threshold is reached.
// Achievements whose metric has no source here keep their stored progress.
const syncAchievementProgressSQL = `WITH study_day AS (
		SELECT DISTINCT reviewed_at::date AS day FROM learning.review_event WHERE user_id = $1
	), run AS (
		SELECT day - (ROW_NUMBER() OVER (ORDER BY day))::int AS grp FROM study_day
	), learned AS (
		SELECT fv.source_type
		FROM learning.user_flashcard uf
		JOIN learning.flashcard_variant fv ON fv.id = uf.card_id
		WHERE uf.user_id = $1 AND uf.last_reviewed_at IS NOT NULL
	), metric(metric_key, value) AS (VALUES
		('reviews_done', (SELECT count(*)::int FROM learning.review_event WHERE user_id = $1)),
		('daily_sessions_completed', (SELECT count(*)::int FROM study_day)),
		('streak_days', GREATEST(
			(SELECT COALESCE(max(length), 0) FROM (SELECT count(*)::int AS length FROM run GROUP BY grp) streak),
			(SELECT COALESCE(max(longest_streak), 0) FROM gamification.user_streak WHERE user_id = $1))),
		('quizzes_passed', (SELECT count(*)::int FROM assessment.quiz_session WHERE user_id = $1 AND status = 'completed')),
		('battles_won', (SELECT count(*)::int FROM learning.battle_session
			WHERE status = 'completed'
			  AND ((user_id = $1 AND user_score > opponent_score) OR (opponent_user_id = $1 AND opponent_score > user_score)))),
		('words_learned', (SELECT count(*)::int FROM learned WHERE source_type NOT IN ('kanji', 'grammar'))),
		('kanji_learned', (SELECT count(*)::int FROM learned WHERE source_type = 'kanji')),
		('grammar_points_learned', (SELECT count(*)::int FROM learned WHERE source_type = 'grammar'))
	)
	INSERT INTO gamification.user_achievement (user_id, achievement_id, tier_id, current_progress, earned_at, updated_at)
	SELECT $1, ad.id, at.id, m.value, CASE WHEN m.value >= at.threshold THEN NOW() END, NOW()
	FROM gamification.achievement_definition ad
	JOIN gamification.achievement_tier at ON at.achievement_id = ad.id
	JOIN metric m ON m.metric_key = ad.metric_key
	WHERE ad.enabled AND m.value > 0
	ON CONFLICT (user_id, tier_id) DO UPDATE SET
		current_progress = EXCLUDED.current_progress,
		earned_at = COALESCE(gamification.user_achievement.earned_at, EXCLUDED.earned_at),
		updated_at = NOW()
	WHERE gamification.user_achievement.current_progress IS DISTINCT FROM EXCLUDED.current_progress
	   OR (gamification.user_achievement.earned_at IS NULL AND EXCLUDED.earned_at IS NOT NULL)`

// SyncAchievementProgress brings the learner's stored achievement progress in
// line with their study history. It is safe to call on every read: rows only
// change when the computed progress moves, and an earned tier stays earned.
func (s *Store) SyncAchievementProgress(ctx context.Context, userID string) error {
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()
	if _, err := s.db.Exec(ctx, syncAchievementProgressSQL, userID); err != nil {
		return fmt.Errorf("gamification: sync achievement progress: %w", err)
	}
	return nil
}
