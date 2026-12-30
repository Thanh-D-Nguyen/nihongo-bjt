package httpserver

import (
	"errors"
	"log/slog"
	"net/http"
	"time"

	"github.com/go-chi/chi/v5"
	"github.com/google/uuid"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/authn"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/profile"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/realtime"
)

func publicProfileHandler(store *profile.Store, presence *realtime.PresenceService, logger *slog.Logger) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID := chi.URLParam(r, "userId")
		if _, err := uuid.Parse(userID); err != nil {
			writeJSONError(w, "userId must be a valid UUID", http.StatusBadRequest)
			return
		}
		if store == nil {
			writeJSONError(w, "service unavailable", http.StatusServiceUnavailable)
			return
		}
		var viewerID *string
		if identity, ok := authn.GetLearnerIdentity(r.Context()); ok {
			viewerID = &identity.UserID
		}
		result, err := store.GetPublicProfile(r.Context(), userID, viewerID)
		if errors.Is(err, profile.ErrProfileNotFound) {
			writeJSONError(w, "User not found", http.StatusNotFound)
			return
		}
		if err != nil {
			logger.Error("get public profile", "user_id", userID, "error", err)
			writeJSONError(w, "internal error", http.StatusInternalServerError)
			return
		}
		// Presence follows the same privacy gate as the other profile detail:
		// GetPublicProfile populates Stats only for viewers allowed to see it.
		if result.Stats != nil {
			if presence != nil {
				values, err := presence.GetPresenceBatch(r.Context(), []string{userID})
				if err == nil {
					if value, ok := values[userID]; ok {
						result.Online, result.LastSeenAt = value.Online, value.LastSeenAt
					}
				}
			}
			applyRecentActivity(result, time.Now())
		}
		writeJSON(w, http.StatusOK, result)
	}
}

// recentActivityOnlineWindow is how recently a learner must have studied for
// their profile to read as online when no realtime connection reports them.
const recentActivityOnlineWindow = 5 * time.Minute

// applyRecentActivity keeps "online" and "last active" in step with learning
// activity, and shows learners viewing their own profile as online.
func applyRecentActivity(p *profile.PublicProfile, now time.Time) {
	if p.Relationship != nil && *p.Relationship == "self" {
		p.Online = true
	}
	if p.LastActivityAt == nil {
		return
	}
	activity := p.LastActivityAt.UTC()
	if p.LastSeenAt == nil {
		lastSeen := activity.Format(time.RFC3339)
		p.LastSeenAt = &lastSeen
	} else if seen, err := time.Parse(time.RFC3339, *p.LastSeenAt); err != nil || activity.After(seen) {
		lastSeen := activity.Format(time.RFC3339)
		p.LastSeenAt = &lastSeen
	}
	if now.Sub(activity) < recentActivityOnlineWindow {
		p.Online = true
	}
}
