package jobs

import (
	"context"
	"log/slog"
	"testing"
	"time"
)

func TestNewsSchedule(t *testing.T) {
	cfg := Config{Enabled: true}
	s := NewScheduler(nil, slog.Default(), cfg)
	h := NewHandlers(nil, slog.Default(), cfg)
	h.NewsSyncFunc = func(context.Context) (int, error) { return 0, nil }
	if err := RegisterAll(s, h); err != nil {
		t.Fatal(err)
	}
	// Identify the extra job by comparing with registration without News.
	baseline := NewScheduler(nil, slog.Default(), cfg)
	h.NewsSyncFunc = nil
	if err := RegisterAll(baseline, h); err != nil {
		t.Fatal(err)
	}
	start := time.Date(2027, 1, 1, 0, 0, 0, 0, s.cron.Location())
	times := func(s *Scheduler) map[[3]time.Time]int {
		runs := map[[3]time.Time]int{}
		for _, entry := range s.cron.Entries() {
			first := entry.Schedule.Next(start)
			second := entry.Schedule.Next(first)
			runs[[3]time.Time{first.UTC(), second.UTC(), entry.Schedule.Next(second).UTC()}]++
		}
		return runs
	}
	want := [3]time.Time{start.Add(270 * time.Minute).UTC(), start.Add(930 * time.Minute).UTC(), start.Add(1710 * time.Minute).UTC()}
	if times(s)[want]-times(baseline)[want] != 1 {
		t.Fatalf("missing 06:30, 17:30 and next 06:30 JST from %v", start)
	}
}
