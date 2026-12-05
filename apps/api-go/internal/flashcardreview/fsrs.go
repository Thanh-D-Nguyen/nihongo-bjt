package flashcardreview

import (
	"math"
	"time"
)

// FSRS6Algorithm identifies the default FSRS-6 parameter set shared with iOS FlashcardApp
// (py-fsrs 6.3.2 default 21 weights, R=0.9, no learning steps, no fuzzing).
const FSRS6Algorithm = "fsrs6-default"

const (
	fsrsSecondsPerDay = 86400.0
	fsrsMinStability  = 0.001
	fsrsMinDifficulty = 1.0
	fsrsMaxDifficulty = 10.0
)

// FSRSGrade represents the 4-point FSRS recall grade matching iOS ReviewGrade.
type FSRSGrade int

const (
	GradeAgain FSRSGrade = 1
	GradeHard  FSRSGrade = 2
	GradeGood  FSRSGrade = 3
	GradeEasy  FSRSGrade = 4
)

// ParseFSRSGrade maps API rating strings ("again"|"hard"|"good"|"easy") to FSRSGrade.
func ParseFSRSGrade(rating string) (FSRSGrade, bool) {
	switch rating {
	case "again":
		return GradeAgain, true
	case "hard":
		return GradeHard, true
	case "good":
		return GradeGood, true
	case "easy":
		return GradeEasy, true
	default:
		return 0, false
	}
}

// GradeFromAttempt maps an iOS ReviewAttempt result and hints to an FSRSGrade,
// matching ReviewScheduler.grade(for:) in FlashcardApp.
func GradeFromAttempt(result string, hints []string) (FSRSGrade, bool) {
	switch result {
	case "incorrect", "needsReview", "typedIncorrect":
		return GradeAgain, true
	case "correct", "remembered", "typedCorrect":
		if len(hints) == 0 {
			return GradeGood, true
		}
		return GradeHard, true
	default:
		return 0, false
	}
}

// GradeFromAttemptWithRating derives an FSRSGrade from an attempt result, hints, and an
// optional explicit 4-point rating ("again"|"hard"|"good"|"easy").
// When rating is empty, it delegates to GradeFromAttempt. When rating is provided, it must
// be consistent with result/hints so mirrored Easy reviews preserve GradeEasy (8-day initial
// FSRS-6 interval) while contradictory combinations are rejected.
func GradeFromAttemptWithRating(result string, hints []string, rating string) (FSRSGrade, bool) {
	baseGrade, ok := GradeFromAttempt(result, hints)
	if !ok {
		return 0, false
	}
	if rating == "" {
		return baseGrade, true
	}
	explicitGrade, rok := ParseFSRSGrade(rating)
	if !rok {
		return 0, false
	}
	switch explicitGrade {
	case GradeAgain:
		if baseGrade != GradeAgain {
			return 0, false
		}
	case GradeHard:
		if baseGrade == GradeAgain {
			return 0, false
		}
	case GradeGood, GradeEasy:
		if baseGrade != GradeGood {
			return 0, false
		}
	}
	return explicitGrade, true
}

// RatingFromGrade maps FSRSGrade back to the canonical review_event rating string.
func RatingFromGrade(g FSRSGrade) string {
	switch g {
	case GradeAgain:
		return "again"
	case GradeHard:
		return "hard"
	case GradeGood:
		return "good"
	case GradeEasy:
		return "easy"
	default:
		return "good"
	}
}

// DefaultFSRS6Weights are the 21 default FSRS-6 parameters of py-fsrs 6.3.2
// (identical to FSRSParameters.defaultWeights in FlashcardApp/Entities/ReviewScheduler.swift).
var DefaultFSRS6Weights = [21]float64{
	0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796,
	1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542,
}

// FSRSParameters configures an FSRS-6 scheduler instance.
type FSRSParameters struct {
	Weights          [21]float64
	DesiredRetention float64
	MaximumInterval  int
}

// DefaultFSRS6Parameters returns the canonical FSRS-6 parameter set used by both iOS and backend.
func DefaultFSRS6Parameters() FSRSParameters {
	return FSRSParameters{
		Weights:          DefaultFSRS6Weights,
		DesiredRetention: 0.9,
		MaximumInterval:  36500,
	}
}

// FSRSState captures the 3-component DSR memory state and schedule timestamps.
type FSRSState struct {
	Algorithm    string
	Stability    float64
	Difficulty   float64
	Due          time.Time
	LastReview   time.Time
	Reviews      int
	Lapses       int
	IntervalDays int
}

// FSRSScheduler implements FSRS-6 (D/S/R) matching py-fsrs 6.3.2 and FlashcardApp ReviewScheduler.
type FSRSScheduler struct {
	params FSRSParameters
	decay  float64
	factor float64
}

// NewDefaultFSRSScheduler constructs a scheduler with DefaultFSRS6Parameters.
func NewDefaultFSRSScheduler() FSRSScheduler {
	return NewFSRSScheduler(DefaultFSRS6Parameters())
}

// NewFSRSScheduler constructs an FSRS-6 scheduler with custom parameters.
func NewFSRSScheduler(params FSRSParameters) FSRSScheduler {
	if params.DesiredRetention <= 0 || params.DesiredRetention >= 1 {
		params.DesiredRetention = 0.9
	}
	if params.MaximumInterval < 1 {
		params.MaximumInterval = 36500
	}
	decay := -params.Weights[20]
	factor := math.Pow(0.9, 1.0/decay) - 1.0
	return FSRSScheduler{
		params: params,
		decay:  decay,
		factor: factor,
	}
}

// Next advances the FSRS-6 memory state by one review at reviewedAt.
// When previous is nil or uses another algorithm, the card starts fresh via initial D/S.
// An answer dated before previous.LastReview is clamped to previous.LastReview so schedules never move backwards.
func (s FSRSScheduler) Next(previous *FSRSState, grade FSRSGrade, reviewedAt time.Time) FSRSState {
	if previous == nil || previous.Algorithm != FSRS6Algorithm || previous.Stability <= 0 {
		stab := s.initialStability(grade)
		diff := s.initialDifficulty(grade, true)
		return s.buildState(stab, diff, reviewedAt, 1, 0)
	}
	at := reviewedAt
	if at.Before(previous.LastReview) {
		at = previous.LastReview
	}
	elapsedDays := math.Floor(at.Sub(previous.LastReview).Seconds() / fsrsSecondsPerDay)
	var stab float64
	if elapsedDays < 1 {
		stab = s.shortTermStability(previous.Stability, grade)
	} else {
		r := s.Retrievability(previous.Stability, elapsedDays)
		stab = s.nextStability(previous.Difficulty, previous.Stability, r, grade)
	}
	diff := s.nextDifficulty(previous.Difficulty, grade)
	lapses := previous.Lapses
	if grade == GradeAgain {
		lapses++
	}
	return s.buildState(stab, diff, at, previous.Reviews+1, lapses)
}

// Retrievability returns R(t, S) = (1 + factor * max(0, elapsedDays) / stability)^decay.
func (s FSRSScheduler) Retrievability(stability, elapsedDays float64) float64 {
	if elapsedDays < 0 {
		elapsedDays = 0
	}
	return math.Pow(1.0+s.factor*elapsedDays/stability, s.decay)
}

// IntervalDays returns whole days until retrievability reaches DesiredRetention,
// using round-half-to-even (matching py-fsrs and Swift .toNearestOrEven), clamped to [1, MaximumInterval].
func (s FSRSScheduler) IntervalDays(stability float64) int {
	days := (stability / s.factor) * (math.Pow(s.params.DesiredRetention, 1.0/s.decay) - 1.0)
	rounded := math.RoundToEven(days)
	if rounded < 1 {
		return 1
	}
	if rounded > float64(s.params.MaximumInterval) {
		return s.params.MaximumInterval
	}
	return int(rounded)
}

func (s FSRSScheduler) buildState(stability, difficulty float64, reviewedAt time.Time, reviews, lapses int) FSRSState {
	days := s.IntervalDays(stability)
	due := reviewedAt.Add(time.Duration(days) * 24 * time.Hour)
	return FSRSState{
		Algorithm:    FSRS6Algorithm,
		Stability:    stability,
		Difficulty:   difficulty,
		Due:          due,
		LastReview:   reviewedAt,
		Reviews:      reviews,
		Lapses:       lapses,
		IntervalDays: days,
	}
}

func clampFSRSStability(v float64) float64 {
	if v < fsrsMinStability {
		return fsrsMinStability
	}
	return v
}

func clampFSRSDifficulty(v float64) float64 {
	if v < fsrsMinDifficulty {
		return fsrsMinDifficulty
	}
	if v > fsrsMaxDifficulty {
		return fsrsMaxDifficulty
	}
	return v
}

func (s FSRSScheduler) initialStability(grade FSRSGrade) float64 {
	return clampFSRSStability(s.params.Weights[int(grade)-1])
}

func (s FSRSScheduler) initialDifficulty(grade FSRSGrade, clamp bool) float64 {
	w := s.params.Weights
	v := w[4] - math.Exp(w[5]*float64(int(grade)-1)) + 1.0
	if clamp {
		return clampFSRSDifficulty(v)
	}
	return v
}

func (s FSRSScheduler) nextDifficulty(difficulty float64, grade FSRSGrade) float64 {
	w := s.params.Weights
	delta := -(w[6] * float64(int(grade)-3))
	damped := difficulty + (10.0-difficulty)*delta/9.0
	easy := s.initialDifficulty(GradeEasy, false)
	return clampFSRSDifficulty(w[7]*easy + (1.0-w[7])*damped)
}

func (s FSRSScheduler) shortTermStability(stability float64, grade FSRSGrade) float64 {
	w := s.params.Weights
	increase := math.Exp(w[17]*(float64(int(grade)-3)+w[18])) * math.Pow(stability, -w[19])
	if grade != GradeAgain {
		increase = math.Max(increase, 1.0)
	}
	return clampFSRSStability(stability * increase)
}

func (s FSRSScheduler) nextStability(difficulty, stability, retrievability float64, grade FSRSGrade) float64 {
	w := s.params.Weights
	if grade == GradeAgain {
		longTerm := w[11] * math.Pow(difficulty, -w[12]) * (math.Pow(stability+1.0, w[13]) - 1.0) * math.Exp((1.0-retrievability)*w[14])
		shortTerm := stability / math.Exp(w[17]*w[18])
		return clampFSRSStability(math.Min(longTerm, shortTerm))
	}
	hardPenalty := 1.0
	if grade == GradeHard {
		hardPenalty = w[15]
	}
	easyBonus := 1.0
	if grade == GradeEasy {
		easyBonus = w[16]
	}
	growth := math.Exp(w[8]) * (11.0 - difficulty) * math.Pow(stability, -w[9]) * (math.Exp((1.0-retrievability)*w[10]) - 1.0)
	return clampFSRSStability(stability * (1.0 + growth*hardPenalty*easyBonus))
}

// ConvertSM2ToFSRS6 initializes FSRS-6 DSR state from a legacy SM-2 user_flashcard row
// without resetting reviewed cards or pushing existing due dates into the future.
//
// Formula (identical to the SQL backfill migration):
//   - Brand-new cards (state=="new" && repetitions==0 && intervalDays==0 && lapses==0): returns nil (unreviewed).
//   - Difficulty: D = clamp(5.0 - 3.5*(easeFactor - 2.5) + min(1.5, 0.35*max(0, lapses)), 1.0, 10.0)
//   - Stability:
//     intervalDays >= 1  -> clamp(float64(intervalDays), 0.212, 36500.0)  (exact 1:1 interval match at R=0.9)
//     intervalDays == 0 && (lapses > 0 || state in {"learning","relearning","lapsed"}) -> 0.212 (w[0])
//     intervalDays == 0 && repetitions > 0 -> 1.0
//   - Due: preserved unchanged from the SM-2 row.
//   - LastReview: lastReviewedAt if known; else dueAt - intervalDays*24h when intervalDays>0; else updatedAt/dueAt.
func ConvertSM2ToFSRS6(state string, easeFactor float64, intervalDays, repetitions, lapses int, dueAt, lastReviewedAt, updatedAt time.Time) *FSRSState {
	if state == "new" && repetitions == 0 && intervalDays == 0 && lapses == 0 {
		return nil
	}
	if easeFactor <= 0 {
		easeFactor = 2.5
	}
	safeLapses := maxInt(0, lapses)
	dBase := 5.0 - 3.5*(easeFactor-2.5)
	lapsePenalty := math.Min(1.5, 0.35*float64(safeLapses))
	difficulty := clampFSRSDifficulty(dBase + lapsePenalty)

	var stability float64
	switch {
	case intervalDays >= 1:
		stability = math.Min(float64(intervalDays), 36500.0)
		if stability < DefaultFSRS6Weights[0] {
			stability = DefaultFSRS6Weights[0]
		}
	case safeLapses > 0 || state == "learning" || state == "relearning" || state == "lapsed":
		stability = DefaultFSRS6Weights[0] // 0.212
	default:
		stability = 1.0
	}

	lastRev := lastReviewedAt
	if lastRev.IsZero() {
		if intervalDays > 0 {
			lastRev = dueAt.Add(-time.Duration(intervalDays) * 24 * time.Hour)
		} else if !updatedAt.IsZero() {
			lastRev = updatedAt
		} else {
			lastRev = dueAt
		}
	}
	if !dueAt.IsZero() && lastRev.After(dueAt) {
		lastRev = dueAt
	}

	reviews := maxInt(1, maxInt(0, repetitions)+safeLapses)
	return &FSRSState{
		Algorithm:    FSRS6Algorithm,
		Stability:    stability,
		Difficulty:   difficulty,
		Due:          dueAt,
		LastReview:   lastRev,
		Reviews:      reviews,
		Lapses:       safeLapses,
		IntervalDays: maxInt(0, intervalDays),
	}
}
