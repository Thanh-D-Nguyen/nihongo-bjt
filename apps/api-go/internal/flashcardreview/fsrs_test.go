package flashcardreview

import (
	"context"
	"math"
	"os"
	"testing"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/flashcarddeck"
)

type fsrsVectorStep struct {
	grade      FSRSGrade
	at         float64
	stability  float64
	difficulty float64
	due        float64
}

type fsrsVector struct {
	name             string
	desiredRetention float64
	maximumInterval  int
	steps            []fsrsVectorStep
}

// Reference vectors from FlashcardAppTests/FSRSReferenceVectors.swift (py-fsrs 6.3.2,
// FSRS-6 default parameters, no learning steps, no fuzzing).
// `at` and `due` are seconds after 2026-01-01T00:00:00Z.
var fsrsReferenceVectors = []fsrsVector{
	{
		name: "good streak", desiredRetention: 0.9, maximumInterval: 36500,
		steps: []fsrsVectorStep{
			{3, 0.0, 2.3065, 2.118103970459016, 172800.0},
			{3, 172800.0, 10.964332335820698, 2.111214235785395, 1123200.0},
			{3, 1123200.0, 46.28021728755693, 2.1043313908464483, 5097600.0},
			{3, 5097600.0, 162.86220163874916, 2.0974554287524403, 19180800.0},
			{3, 19180800.0, 497.4471936002745, 2.0905863426205262, 62121600.0},
			{3, 62121600.0, 1345.52877754259, 2.083724125574744, 178416000.0},
			{3, 178416000.0, 3292.2795956995105, 2.0768687707460076, 462844800.0},
			{3, 462844800.0, 7397.830529065618, 2.0700202712721, 1102032000.0},
		},
	},
	{
		name: "again first then recovery", desiredRetention: 0.9, maximumInterval: 36500,
		steps: []fsrsVectorStep{
			{1, 0.0, 0.212, 6.4133, 86400.0},
			{3, 86400.0, 1.8867876195204154, 6.402115069296838, 259200.0},
			{3, 259200.0, 6.269161317502347, 6.3909413235243795, 777600.0},
			{2, 777600.0, 12.950731946480067, 7.589367037717998, 1900800.0},
		},
	},
	{
		name: "hard first", desiredRetention: 0.9, maximumInterval: 36500,
		steps: []fsrsVectorStep{
			{2, 0.0, 1.2931, 5.112170705601056, 86400.0},
			{3, 86400.0, 4.546029441066125, 5.102286904192293, 518400.0},
			{3, 518400.0, 16.55126457228478, 5.0924129865849395, 1987200.0},
		},
	},
	{
		name: "easy first", desiredRetention: 0.9, maximumInterval: 36500,
		steps: []fsrsVectorStep{
			{4, 0.0, 8.2956, 1.0, 691200.0},
			{4, 691200.0, 65.62422616189994, 1.0, 6393600.0},
			{3, 6393600.0, 242.43601386431766, 1.0, 27302400.0},
		},
	},
	{
		name: "lapse after a good run", desiredRetention: 0.9, maximumInterval: 36500,
		steps: []fsrsVectorStep{
			{3, 0.0, 2.3065, 2.118103970459016, 172800.0},
			{3, 172800.0, 10.964332335820698, 2.111214235785395, 1123200.0},
			{3, 1123200.0, 46.28021728755693, 2.1043313908464483, 5097600.0},
			{1, 5097600.0, 2.9325804541638116, 7.389975788014609, 5356800.0},
			{3, 5356800.0, 7.778225744797728, 7.377814181523433, 6048000.0},
			{3, 6048000.0, 18.7816340167913, 7.365664736638748, 7689600.0},
		},
	},
	{
		name: "early reviews", desiredRetention: 0.9, maximumInterval: 36500,
		steps: []fsrsVectorStep{
			{3, 0.0, 2.3065, 2.118103970459016, 172800.0},
			{3, 86400.0, 7.31530074407728, 2.111214235785395, 691200.0},
			{3, 259200.0, 16.127271827103982, 2.1043313908464483, 1641600.0},
			{3, 864000.0, 41.52021157615492, 2.0974554287524403, 4492800.0},
			{3, 2160000.0, 89.35835891098532, 2.0905863426205262, 9849600.0},
		},
	},
	{
		name: "late reviews", desiredRetention: 0.9, maximumInterval: 36500,
		steps: []fsrsVectorStep{
			{3, 0.0, 2.3065, 2.118103970459016, 172800.0},
			{3, 2678400.0, 37.79687597755233, 2.111214235785395, 5961600.0},
			{1, 7776000.0, 2.8534568825569595, 7.392238132342694, 8035200.0},
			{3, 7862800.0, 4.881121920971528, 7.38007426350719, 8294800.0},
		},
	},
	{
		name: "same day reviews", desiredRetention: 0.9, maximumInterval: 36500,
		steps: []fsrsVectorStep{
			{3, 0.0, 2.3065, 2.118103970459016, 172800.0},
			{3, 7200.0, 2.3065, 2.111214235785395, 180000.0},
			{1, 10800.0, 0.7750839828558984, 7.392238132342694, 97200.0},
			{2, 18000.0, 0.7750839828558984, 8.254074519842886, 104400.0},
			{3, 21600.0, 0.8281648000472626, 8.24104881461988, 108000.0},
			{3, 172800.0, 2.2773820588052716, 8.228036135102098, 345600.0},
		},
	},
	{
		name: "good streak with 80 percent retention", desiredRetention: 0.8, maximumInterval: 36500,
		steps: []fsrsVectorStep{
			{3, 0.0, 2.3065, 2.118103970459016, 691200.0},
			{3, 691200.0, 22.768180240175987, 2.111214235785395, 7171200.0},
			{3, 7171200.0, 157.23906677864542, 2.1043313908464483, 52185600.0},
			{3, 52185600.0, 832.824425556497, 2.0974554287524403, 290822400.0},
			{3, 290822400.0, 3546.7133855694365, 2.0905863426205262, 1306972800.0},
			{3, 1306972800.0, 12631.951090246554, 2.083724125574744, 4460572800.0},
		},
	},
	{
		name: "good streak with a 30 day cap", desiredRetention: 0.9, maximumInterval: 30,
		steps: []fsrsVectorStep{
			{3, 0.0, 2.3065, 2.118103970459016, 172800.0},
			{3, 172800.0, 10.964332335820698, 2.111214235785395, 1123200.0},
			{3, 1123200.0, 46.28021728755693, 2.1043313908464483, 3715200.0},
			{3, 3715200.0, 130.89269840163442, 2.0974554287524403, 6307200.0},
			{3, 6307200.0, 214.30393080852804, 2.0905863426205262, 8899200.0},
			{3, 8899200.0, 294.2797257860097, 2.083724125574744, 11491200.0},
			{3, 11491200.0, 371.54081638280144, 2.0768687707460076, 14083200.0},
		},
	},
	{
		name: "random history (seed 42)", desiredRetention: 0.9, maximumInterval: 36500,
		steps: []fsrsVectorStep{
			{4, 192380.0, 8.2956, 1.0, 883580.0},
			{2, 234697.0, 8.2956, 4.010608969296839, 925897.0},
			{4, 411808.0, 21.177264108825547, 1.994461961754711, 2226208.0},
			{3, 479411.0, 21.177264108825547, 1.9876958690897946, 2293811.0},
			{2, 479925.0, 21.177264108825547, 4.666287513826144, 2294325.0},
			{1, 523587.0, 6.150426848489642, 8.232073344336397, 1041987.0},
			{4, 678203.0, 8.924702815824928, 7.626543010692614, 1455803.0},
			{2, 1619861.0, 16.26486537477976, 8.409617016698894, 3002261.0},
			{1, 1874423.0, 1.4932104663113794, 9.462480297290051, 1960823.0},
			{4, 4659334.0, 10.70770140357861, 9.26809463035937, 5609734.0},
			{2, 4806322.0, 11.23230697244582, 9.499355478139162, 5756722.0},
			{3, 4889025.0, 11.23230697244582, 9.48508449195786, 5839425.0},
			{1, 4890627.0, 3.4011496955923057, 9.81597914322884, 5149827.0},
			{3, 5037074.0, 4.062268265680115, 9.80139153338245, 5382674.0},
			{4, 5176545.0, 5.303651974271111, 9.720254208290246, 5608545.0},
			{3, 5408195.0, 6.5875247406488855, 9.705762323378794, 6012995.0},
			{4, 5417734.0, 10.518219867758278, 9.592670172624555, 6368134.0},
			{3, 6106261.0, 14.493070420202072, 9.578305871748768, 7315861.0},
			{1, 6255784.0, 1.3855563117053797, 9.846620376860729, 6342184.0},
			{3, 6267210.0, 1.424926501341826, 9.832002125780706, 6353610.0},
			{1, 6281989.0, 0.49425441856215513, 9.930008610426501, 6368389.0},
			{4, 6402073.0, 1.4461159677801056, 9.891849118926629, 6488473.0},
			{3, 7662933.0, 4.129216991628048, 9.87718563910454, 8008533.0},
			{3, 7699135.0, 4.129216991628048, 9.862536822762273, 8044735.0},
			{4, 9317674.0, 13.037723484077606, 9.80183140401032, 10440874.0},
			{2, 9328199.0, 13.037723484077606, 9.853674820622315, 10451399.0},
			{2, 9895167.0, 14.768343840570145, 9.888090896472571, 11191167.0},
			{4, 10059091.0, 15.77472085457206, 9.835924458334766, 11441491.0},
			{4, 11021500.0, 24.724943782698176, 9.766326427527323, 13181500.0},
			{1, 11167144.0, 1.756441718878936, 9.90842145500536, 11339944.0},
		},
	},
}

func TestFSRS6MatchesReferenceVectors(t *testing.T) {
	epoch := time.Date(2026, 1, 1, 0, 0, 0, 0, time.UTC)
	for _, vec := range fsrsReferenceVectors {
		t.Run(vec.name, func(t *testing.T) {
			params := DefaultFSRS6Parameters()
			params.DesiredRetention = vec.desiredRetention
			params.MaximumInterval = vec.maximumInterval
			sched := NewFSRSScheduler(params)

			var prev *FSRSState
			for i, step := range vec.steps {
				at := epoch.Add(time.Duration(step.at) * time.Second)
				got := sched.Next(prev, step.grade, at)
				if math.Abs(got.Stability-step.stability) > 1e-9 {
					t.Fatalf("step %d stability = %.15f, want %.15f", i, got.Stability, step.stability)
				}
				if math.Abs(got.Difficulty-step.difficulty) > 1e-9 {
					t.Fatalf("step %d difficulty = %.15f, want %.15f", i, got.Difficulty, step.difficulty)
				}
				gotDueSec := got.Due.Sub(epoch).Seconds()
				if math.Abs(gotDueSec-step.due) > 1e-6 {
					t.Fatalf("step %d due = %.1f, want %.1f", i, gotDueSec, step.due)
				}
				copied := got
				prev = &copied
			}
		})
	}
}

func TestFSRS6OutOfOrderTimestampDoesNotMoveBackwards(t *testing.T) {
	sched := NewDefaultFSRSScheduler()
	t0 := time.Date(2026, 5, 10, 12, 0, 0, 0, time.UTC)
	s1 := sched.Next(nil, GradeGood, t0)
	s2 := sched.Next(&s1, GradeGood, t0.Add(-24*time.Hour))
	if s2.LastReview.Before(s1.LastReview) {
		t.Fatalf("lastReview moved backwards: %s < %s", s2.LastReview, s1.LastReview)
	}
	if s2.Due.Before(s2.LastReview) {
		t.Fatalf("due moved before lastReview: %s < %s", s2.Due, s2.LastReview)
	}
}

// TestFSRS6MatchesIOSReviewSchedulerSampleCases verifies direct step-for-step parity
// against outputs executed by FlashcardApp/Entities/ReviewScheduler.swift (Swift 6.4).
func TestFSRS6MatchesIOSReviewSchedulerSampleCases(t *testing.T) {
	epoch := time.Date(2026, 1, 1, 0, 0, 0, 0, time.UTC)
	type step struct {
		grade        FSRSGrade
		offsetSec    float64
		stability    float64
		difficulty   float64
		intervalDays int
	}
	cases := []struct {
		name  string
		steps []step
	}{
		{
			name: "standard_good_streak",
			steps: []step{
				{GradeGood, 0, 2.306500000000, 2.118103970459, 2},
				{GradeGood, 2 * 86400, 10.964332335821, 2.111214235785, 11},
				{GradeGood, 13 * 86400, 46.280217287557, 2.104331390846, 46},
				{GradeGood, 59 * 86400, 162.862201638749, 2.097455428752, 163},
			},
		},
		{
			name: "lapse_and_hard_recovery",
			steps: []step{
				{GradeGood, 0, 2.306500000000, 2.118103970459, 2},
				{GradeGood, 2 * 86400, 10.964332335821, 2.111214235785, 11},
				{GradeAgain, 13 * 86400, 1.538337235883, 7.392238132343, 2},
				{GradeHard, 14 * 86400, 2.750502688467, 8.254074519843, 3},
				{GradeGood, 16 * 86400, 5.465881596105, 8.241048814620, 5},
			},
		},
		{
			name: "same_day_then_overdue",
			steps: []step{
				{GradeAgain, 0, 0.212000000000, 6.413300000000, 1},
				{GradeGood, 3600, 0.246689187776, 6.402115069297, 1},
				{GradeGood, 90 * 86400, 5.895230973155, 6.390941323524, 6},
				{GradeEasy, 300 * 86400, 104.839077692389, 5.170190465277, 105},
			},
		},
	}

	sched := NewDefaultFSRSScheduler()
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			var prev *FSRSState
			for i, st := range tc.steps {
				at := epoch.Add(time.Duration(st.offsetSec) * time.Second)
				got := sched.Next(prev, st.grade, at)
				if math.Abs(got.Stability-st.stability) > 1e-11 {
					t.Fatalf("step %d stability=%.12f, iOS=%.12f", i, got.Stability, st.stability)
				}
				if math.Abs(got.Difficulty-st.difficulty) > 1e-11 {
					t.Fatalf("step %d difficulty=%.12f, iOS=%.12f", i, got.Difficulty, st.difficulty)
				}
				if got.IntervalDays != st.intervalDays {
					t.Fatalf("step %d intervalDays=%d, iOS=%d", i, got.IntervalDays, st.intervalDays)
				}
				copied := got
				prev = &copied
			}
		})
	}
}

func TestSubmitReviewUsesFSRS6AndPersistsDSRState(t *testing.T) {
	url := os.Getenv("TEST_DATABASE_URL")
	if url == "" {
		t.Fatal("TEST_DATABASE_URL required; run with scripts/quality/with-test-db.sh")
	}
	ctx := context.Background()
	db, err := pgxpool.New(ctx, url)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(db.Close)

	var user string
	if err := db.QueryRow(ctx, `SELECT gen_random_uuid()::text`).Scan(&user); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(ctx, `DELETE FROM learning.client_review_attempt WHERE user_id=$1`, user)
		_, _ = db.Exec(ctx, `DELETE FROM learning.review_event WHERE user_id=$1`, user)
		_, _ = db.Exec(ctx, `DELETE FROM learning.user_flashcard WHERE user_id=$1`, user)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck_card WHERE deck_id IN (SELECT id FROM learning.deck WHERE owner_user_id=$1)`, user)
		_, _ = db.Exec(ctx, `DELETE FROM learning.flashcard_variant WHERE source_type='custom' AND source_id IN (SELECT id FROM learning.deck WHERE owner_user_id=$1)`, user)
		_, _ = db.Exec(ctx, `DELETE FROM learning.deck WHERE owner_user_id=$1`, user)
	})

	deck, err := flashcarddeck.NewStore(db).CreateDeck(ctx, flashcarddeck.CreateDeckInput{
		UserID: user,
		Name:   "FSRS-6 persistence",
		Cards:  []flashcarddeck.DeckCardInput{{FrontText: "確認", BackText: "xác nhận"}},
	})
	if err != nil {
		t.Fatal(err)
	}
	store := NewStore(db)
	due, err := store.GetDueFlashcards(ctx, user, 10)
	if err != nil || len(due) != 1 {
		t.Fatalf("initial due cards=%d err=%v (deck=%s)", len(due), err, deck.ID)
	}
	ufID := due[0].ID

	t0 := time.Date(2026, 6, 1, 0, 0, 0, 0, time.UTC)
	if err := store.SubmitReview(ctx, user, ReviewInput{UserFlashcardID: ufID, Rating: "good", ReviewedAt: t0}); err != nil {
		t.Fatalf("first review: %v", err)
	}

	var state, algo string
	var interval, reps, lapses int
	var stab, diff float64
	var dueAt, lastRev time.Time
	if err := db.QueryRow(ctx, `SELECT state, scheduler_algorithm, interval_days, repetitions, lapses, stability, difficulty, due_at, last_reviewed_at
		FROM learning.user_flashcard WHERE id=$1`, ufID).Scan(&state, &algo, &interval, &reps, &lapses, &stab, &diff, &dueAt, &lastRev); err != nil {
		t.Fatal(err)
	}
	// Must match py-fsrs 6.3.2 vector "good streak" step 0 exactly.
	if state != "review" || algo != FSRS6Algorithm || interval != 2 || reps != 1 || lapses != 0 {
		t.Fatalf("after 1st good: state=%s algo=%s interval=%d reps=%d lapses=%d", state, algo, interval, reps, lapses)
	}
	if math.Abs(stab-2.3065) > 1e-9 || math.Abs(diff-2.118103970459016) > 1e-9 {
		t.Fatalf("after 1st good: stab=%.12f diff=%.12f", stab, diff)
	}
	if !dueAt.Equal(t0.Add(48 * time.Hour)) {
		t.Fatalf("after 1st good: due=%s want %s", dueAt, t0.Add(48*time.Hour))
	}

	// Second review after 2 days (vector step 1).
	t1 := t0.Add(48 * time.Hour)
	if err := store.SubmitReview(ctx, user, ReviewInput{UserFlashcardID: ufID, Rating: "good", ReviewedAt: t1}); err != nil {
		t.Fatalf("second review: %v", err)
	}
	if err := db.QueryRow(ctx, `SELECT state, interval_days, repetitions, lapses, stability, difficulty, due_at
		FROM learning.user_flashcard WHERE id=$1`, ufID).Scan(&state, &interval, &reps, &lapses, &stab, &diff, &dueAt); err != nil {
		t.Fatal(err)
	}
	if state != "review" || interval != 11 || reps != 2 || lapses != 0 {
		t.Fatalf("after 2nd good: state=%s interval=%d reps=%d lapses=%d", state, interval, reps, lapses)
	}
	if math.Abs(stab-10.964332335820698) > 1e-9 || math.Abs(diff-2.111214235785395) > 1e-9 {
		t.Fatalf("after 2nd good: stab=%.12f diff=%.12f", stab, diff)
	}

	// Third review rated "again" sets state="learning", increments lapses, and drops stability.
	t2 := t1.Add(11 * 24 * time.Hour)
	if err := store.SubmitReview(ctx, user, ReviewInput{UserFlashcardID: ufID, Rating: "again", ReviewedAt: t2}); err != nil {
		t.Fatalf("again review: %v", err)
	}
	if err := db.QueryRow(ctx, `SELECT state, interval_days, repetitions, lapses, stability
		FROM learning.user_flashcard WHERE id=$1`, ufID).Scan(&state, &interval, &reps, &lapses, &stab); err != nil {
		t.Fatal(err)
	}
	if state != "learning" || reps != 3 || lapses != 1 || stab >= 10.96 || interval < 1 {
		t.Fatalf("after again: state=%s interval=%d reps=%d lapses=%d stab=%.6f", state, interval, reps, lapses, stab)
	}
}
