// Package authn provides HTTP session authentication guards for learner and admin sessions.
// These guards validate opaque session cookies against a session lookup seam.
// They do NOT implement login endpoints or credential verification.
package authn

import (
	"context"
	"encoding/json"
	"errors"
	"log/slog"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/session"
)

// Context keys for authenticated identity. Unexported to prevent cross-package collision.
type contextKey int

const (
	learnerIdentityKey contextKey = iota
	adminIdentityKey
)

// LearnerIdentity is the authenticated learner extracted from a valid session.
type LearnerIdentity struct {
	SessionID string
	UserID    string
}

// AdminIdentity is the authenticated admin actor extracted from a valid session.
type AdminIdentity struct {
	SessionID string
	ActorID   string
}

// SessionLookup is the subset of session.Store used by guards.
// This interface enables unit testing without a real database.
type SessionLookup interface {
	LookupLearnerSession(ctx context.Context, rawToken string) (*session.LearnerSession, error)
	LookupAdminSession(ctx context.Context, rawToken string) (*session.AdminSession, error)
}

// GuardConfig holds configuration for session guards.
type GuardConfig struct {
	LearnerCookieName string // default: "bjt_web_session"
	AdminCookieName   string // default: "bjt_admin_session"
	Logger            *slog.Logger
	// SetLearnerCookie synchronizes browser expiry after renewal, including renewal on another request.
	SetLearnerCookie func(w http.ResponseWriter, name, value string, expiresAt time.Time)
}

// DefaultGuardConfig returns sensible defaults matching canonical spec cookie naming.
func DefaultGuardConfig(logger *slog.Logger) GuardConfig {
	return GuardConfig{
		LearnerCookieName: "bjt_web_session",
		AdminCookieName:   "bjt_admin_session",
		Logger:            logger,
	}
}

// jsonError writes a JSON error response with the given status code.
func jsonError(w http.ResponseWriter, msg string, status int) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(map[string]string{"error": msg})
}

// LearnerGuard returns middleware that validates a learner session cookie and injects
// LearnerIdentity into the request context. Returns 401 for missing/invalid/expired/revoked/disabled sessions.
// Does NOT touch health routes — caller should mount only on authenticated route groups.
func LearnerGuard(store SessionLookup, cfg GuardConfig) func(http.Handler) http.Handler {
	cookieName := cfg.LearnerCookieName
	if cookieName == "" {
		cookieName = "bjt_web_session"
	}
	logger := cfg.Logger
	if logger == nil {
		logger = slog.Default()
	}

	return func(next http.Handler) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			cookie := extractCookie(r, cookieName)
			raw := cookie
			if raw == "" {
				// Fallback: accept session token via Authorization: Bearer header for
				// non-browser clients (e.g., Flutter mobile) that cannot persist cookies.
				raw = extractBearerToken(r)
			}
			if raw == "" {
				jsonError(w, "unauthorized", http.StatusUnauthorized)
				return
			}

			sess, err := store.LookupLearnerSession(r.Context(), raw)
			if err != nil {
				if errors.Is(err, session.ErrSessionNotFound) || errors.Is(err, session.ErrInvalidToken) {
					jsonError(w, "unauthorized", http.StatusUnauthorized)
					return
				}
				logger.Error("learner session lookup failed", "error", err)
				jsonError(w, "internal", http.StatusInternalServerError)
				return
			}

			syncLearnerCookie(w, r, cfg, cookieName, cookie, sess)
			ctx := context.WithValue(r.Context(), learnerIdentityKey, LearnerIdentity{
				SessionID: sess.ID,
				UserID:    sess.UserID,
			})
			next.ServeHTTP(w, r.WithContext(ctx))
		})
	}
}

// OptionalLearnerGuard injects a learner identity when the request carries a valid
// session and otherwise continues as a guest. Session-store failures still fail closed.
func OptionalLearnerGuard(store SessionLookup, cfg GuardConfig) func(http.Handler) http.Handler {
	cookieName := cfg.LearnerCookieName
	if cookieName == "" {
		cookieName = "bjt_web_session"
	}
	logger := cfg.Logger
	if logger == nil {
		logger = slog.Default()
	}

	return func(next http.Handler) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			cookie := extractCookie(r, cookieName)
			raw := cookie
			if raw == "" {
				raw = extractBearerToken(r)
			}
			if raw == "" || store == nil {
				next.ServeHTTP(w, r)
				return
			}

			sess, err := store.LookupLearnerSession(r.Context(), raw)
			if errors.Is(err, session.ErrSessionNotFound) || errors.Is(err, session.ErrInvalidToken) {
				next.ServeHTTP(w, r)
				return
			}
			if err != nil || sess == nil {
				logger.Error("optional learner session lookup failed", "error", err)
				jsonError(w, "internal", http.StatusInternalServerError)
				return
			}

			syncLearnerCookie(w, r, cfg, cookieName, cookie, sess)
			ctx := context.WithValue(r.Context(), learnerIdentityKey, LearnerIdentity{
				SessionID: sess.ID,
				UserID:    sess.UserID,
			})
			next.ServeHTTP(w, r.WithContext(ctx))
		})
	}
}

// AdminGuard returns middleware that validates an admin session cookie and injects
// AdminIdentity into the request context. Returns 401 for missing/invalid/expired/revoked/disabled sessions.
func AdminGuard(store SessionLookup, cfg GuardConfig) func(http.Handler) http.Handler {
	cookieName := cfg.AdminCookieName
	if cookieName == "" {
		cookieName = "bjt_admin_session"
	}
	logger := cfg.Logger
	if logger == nil {
		logger = slog.Default()
	}

	return func(next http.Handler) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			raw := extractCookie(r, cookieName)
			if raw == "" {
				// Fallback: accept session token via Authorization: Bearer header for
				// non-browser clients (e.g., Flutter mobile) that cannot persist cookies.
				raw = extractBearerToken(r)
			}
			if raw == "" {
				jsonError(w, "unauthorized", http.StatusUnauthorized)
				return
			}

			sess, err := store.LookupAdminSession(r.Context(), raw)
			if err != nil {
				if errors.Is(err, session.ErrSessionNotFound) || errors.Is(err, session.ErrInvalidToken) {
					jsonError(w, "unauthorized", http.StatusUnauthorized)
					return
				}
				logger.Error("admin session lookup failed", "error", err)
				jsonError(w, "internal", http.StatusInternalServerError)
				return
			}

			ctx := context.WithValue(r.Context(), adminIdentityKey, AdminIdentity{
				SessionID: sess.ID,
				ActorID:   sess.ActorID,
			})
			next.ServeHTTP(w, r.WithContext(ctx))
		})
	}
}

// GetLearnerIdentity extracts the authenticated learner from the request context.
// Returns zero value and false if not authenticated.
func GetLearnerIdentity(ctx context.Context) (LearnerIdentity, bool) {
	id, ok := ctx.Value(learnerIdentityKey).(LearnerIdentity)
	return id, ok
}

// GetAdminIdentity extracts the authenticated admin from the request context.
// Returns zero value and false if not authenticated.
func GetAdminIdentity(ctx context.Context) (AdminIdentity, bool) {
	id, ok := ctx.Value(adminIdentityKey).(AdminIdentity)
	return id, ok
}

// syncLearnerCookie only reissues a cookie whose browser expiry is stale.
func syncLearnerCookie(w http.ResponseWriter, r *http.Request, cfg GuardConfig, name, raw string, sess *session.LearnerSession) {
	if cfg.SetLearnerCookie == nil || raw == "" || !sess.ExpiresAt.After(sess.CreatedAt.Add(session.LearnerTTL)) {
		return
	}

	// The marker is scoped to this session and expiry. It is only a hint
	// for cookie delivery and is never used to authenticate a request.
	markerName := name + "_expiry"
	marker := sess.ID + "." + strconv.FormatInt(sess.ExpiresAt.Unix(), 10)
	if extractCookie(r, markerName) == marker {
		return
	}
	cfg.SetLearnerCookie(w, name, raw, sess.ExpiresAt)
	cfg.SetLearnerCookie(w, markerName, marker, sess.ExpiresAt)
}

func extractCookie(r *http.Request, name string) string {
	c, err := r.Cookie(name)
	if err != nil {
		return ""
	}
	return strings.TrimSpace(c.Value)
}

// extractBearerToken extracts a session token from the Authorization: Bearer header.
// Returns empty string if the header is absent or malformed. This enables non-browser
// clients (e.g., Flutter mobile) that cannot persist cookies to authenticate using
// the same session tokens via an explicit header.
func extractBearerToken(r *http.Request) string {
	auth := r.Header.Get("Authorization")
	if auth == "" {
		return ""
	}
	const prefix = "Bearer "
	if !strings.HasPrefix(auth, prefix) {
		return ""
	}
	token := strings.TrimSpace(auth[len(prefix):])
	if token == "" {
		return ""
	}
	return token
}
