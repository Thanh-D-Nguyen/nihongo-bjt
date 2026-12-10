package session

import (
	"context"
	"testing"
	"time"
)

func TestLearnerSessionSlidingExpiry(t *testing.T) {
	db := testPool(t)
	store := NewStore(db)
	ctx := context.Background()
	userID := newUUID(t)
	seedActiveUser(t, db, userID)

	const day = 24 * time.Hour
	for _, tt := range []struct {
		name      string
		remaining time.Duration
		renew     bool
	}{
		{name: "outside window", remaining: 46 * day},
		{name: "inside window", remaining: 44 * day, renew: true},
		{name: "legacy session", remaining: time.Hour, renew: true},
	} {
		t.Run(tt.name, func(t *testing.T) {
			expires := time.Now().Add(tt.remaining).Truncate(time.Microsecond)
			raw, err := store.CreateLearnerSession(ctx, userID, "", "", expires)
			if err != nil {
				t.Fatal(err)
			}
			sess, err := store.LookupLearnerSession(ctx, raw)
			if err != nil {
				t.Fatal(err)
			}
			if tt.renew {
				if remaining := time.Until(sess.ExpiresAt); remaining < 90*day-time.Minute || remaining > 90*day {
					t.Errorf("lookup expiry has %s remaining, want approximately 90 days", remaining)
				}
			} else if !sess.ExpiresAt.Equal(expires) {
				t.Errorf("lookup expiry = %v, want original expiry %v", sess.ExpiresAt, expires)
			}

			again, err := store.LookupLearnerSession(ctx, raw)
			if err != nil {
				t.Fatal(err)
			}
			var persisted time.Time
			if err := db.QueryRow(ctx, `SELECT expires_at FROM auth.session WHERE id = $1`, sess.ID).Scan(&persisted); err != nil {
				t.Fatal(err)
			}
			if !again.ExpiresAt.Equal(sess.ExpiresAt) || !persisted.Equal(sess.ExpiresAt) {
				t.Errorf("repeat lookup expiry = %v, persisted expiry = %v, want %v", again.ExpiresAt, persisted, sess.ExpiresAt)
			}
		})
	}
}
