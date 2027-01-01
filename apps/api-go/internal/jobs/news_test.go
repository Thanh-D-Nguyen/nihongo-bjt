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
	jst := time.FixedZone("JST", 9*3600)
	start := time.Date(2027, 1, 1, 0, 0, 0, 0, jst)
	for _, e := range s.cron.Entries() {
		first := e.Schedule.Next(start)
		if first.Equal(start.Add(390*time.Minute)) && e.Schedule.Next(first).Equal(first.Add(11*time.Hour)) {
			return
		}
	}
	t.Fatal("missing Tokyo news schedule")
}
