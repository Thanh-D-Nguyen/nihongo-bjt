package ugctest

import (
	"bytes"
	"context"
	"crypto"
	"crypto/rand"
	"crypto/rsa"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"strings"
	"sync/atomic"
	"testing"
	"time"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/authn"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/authz"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/credential"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/httpserver"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/profile"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/session"
)

type appleTransport struct {
	provider  *url.URL
	transport http.RoundTripper
}

func (a appleTransport) RoundTrip(request *http.Request) (*http.Response, error) {
	if request.URL.Host != "appleid.apple.com" {
		return a.transport.RoundTrip(request)
	}
	revised := request.Clone(request.Context())
	revised.URL.Scheme, revised.URL.Host = a.provider.Scheme, a.provider.Host
	revised.Host = a.provider.Host
	return a.transport.RoundTrip(revised)
}

func TestAppleAuthorizationCodeRevokedOnAccountDeletion(t *testing.T) {
	ctx := context.Background()
	databaseURL := os.Getenv("TEST_DATABASE_URL")
	if databaseURL == "" {
		t.Fatal("TEST_DATABASE_URL required; run with scripts/quality/with-test-db.sh")
	}
	db, err := pgxpool.New(ctx, databaseURL)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(db.Close)
	sessions := session.NewStore(db)
	limiter, err := authn.NewRateLimiter(authn.DefaultRateLimiterConfig())
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(limiter.Stop)

	const audience = "com.example.ugc"
	const secondAudience = "com.example.ugc.web"
	const nonce = "test-nonce"
	const origin = "https://ugc.example.test"
	key, err := rsa.GenerateKey(rand.Reader, 2048)
	if err != nil {
		t.Fatal(err)
	}
	encode := base64.RawURLEncoding.EncodeToString
	sign := func(subject, clientID string) string {
		t.Helper()
		now := time.Now()
		claims, err := json.Marshal(map[string]any{
			"iss": "https://appleid.apple.com", "aud": clientID, "sub": subject,
			"nonce": fmt.Sprintf("%x", sha256.Sum256([]byte(nonce))),
			"iat":   now.Unix(), "exp": now.Add(time.Minute).Unix(),
			"email": subject + "@example.test", "email_verified": true,
		})
		if err != nil {
			t.Fatal(err)
		}
		token := encode([]byte(`{"alg":"RS256","kid":"test"}`)) + "." + encode(claims)
		digest := sha256.Sum256([]byte(token))
		sig, err := rsa.SignPKCS1v15(rand.Reader, key, crypto.SHA256, digest[:])
		if err != nil {
			t.Fatal(err)
		}
		return token + "." + encode(sig)
	}
	subject := uuid.NewString()
	idToken := sign(subject, audience)
	secondIDToken := sign(subject, secondAudience)
	otherIDToken := sign(uuid.NewString(), audience)
	var revocations atomic.Int32
	var webRevocations atomic.Int32
	firstPair := make(chan struct{})
	provider := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path == "/auth/keys" && r.Method == http.MethodGet {
			_ = json.NewEncoder(w).Encode(map[string]any{"keys": []map[string]string{
				{"kid": "test", "kty": "RSA", "alg": "RS256", "use": "sig", "n": encode(key.N.Bytes()), "e": "AQAB"},
			}})
			return
		}
		if r.Method != http.MethodPost || r.ParseForm() != nil || r.Form.Get("client_secret") != "provider-secret" {
			http.Error(w, "invalid OAuth form", 400)
			return
		}
		clientID := r.Form.Get("client_id")
		if clientID != audience && clientID != secondAudience {
			http.Error(w, "invalid OAuth audience", 400)
			return
		}
		refreshToken := "provider-refresh-token"
		if clientID == secondAudience {
			refreshToken += "-web"
		}
		switch r.URL.Path {
		case "/auth/token":
			if r.Form.Get("grant_type") != "authorization_code" {
				http.Error(w, "invalid grant", 400)
				return
			}
			resultIDToken := idToken
			if clientID == secondAudience {
				resultIDToken = secondIDToken
			}
			if r.Form.Get("code") == "other-users-code" {
				resultIDToken = otherIDToken
			}
			_ = json.NewEncoder(w).Encode(map[string]string{"refresh_token": refreshToken, "id_token": resultIDToken})
		case "/auth/revoke":
			if r.Form.Get("token") != refreshToken || r.Form.Get("token_type_hint") != "refresh_token" {
				http.Error(w, "wrong credential", 400)
				return
			}
			if clientID == secondAudience {
				webRevocations.Add(1)
			}
			call := revocations.Add(1)
			if call == 2 {
				close(firstPair)
			}
			if call <= 2 {
				select {
				case <-firstPair:
				case <-r.Context().Done():
					return
				}
			}
			if call == 1 {
				http.Error(w, "temporary outage", 503)
			}
		default:
			http.NotFound(w, r)
		}
	}))
	t.Cleanup(provider.Close)
	mockURL, err := url.Parse(provider.URL)
	if err != nil {
		t.Fatal(err)
	}
	// This package has its own test process so only this router uses the mock
	// Apple transport. All production routes and signatures are exercised.
	originalTransport := http.DefaultTransport
	http.DefaultTransport = appleTransport{provider: mockURL, transport: originalTransport}
	t.Cleanup(func() { http.DefaultTransport = originalTransport })
	t.Setenv("DATABASE_URL", databaseURL)
	t.Setenv("APPLE_OAUTH_CLIENT_IDS", audience+","+secondAudience)
	t.Setenv("APPLE_OAUTH_CLIENT_SECRETS", `{"com.example.ugc":"provider-secret","com.example.ugc.web":"provider-secret"}`)
	t.Setenv("APPLE_OAUTH_TOKEN_KEY", base64.StdEncoding.EncodeToString(make([]byte, 32)))
	t.Setenv("CORS_ORIGINS", origin)
	cfg, err := config.Load()
	if err != nil {
		t.Fatal(err)
	}
	router := httpserver.NewRouter(httpserver.Dependencies{
		Config: cfg, Logger: slog.Default(), DBPool: db,
		SessionStore: sessions, CredentialStore: credential.NewStore(db),
		ProfileStore: profile.NewStore(db), RateLimiter: limiter, RBACStore: authz.NewStore(db),
	})
	api := httptest.NewServer(router)
	t.Cleanup(api.Close)
	client := api.Client()
	request := func(path, bearer, body string, expected int) *http.Response {
		t.Helper()
		method := http.MethodPost
		if strings.HasPrefix(path, "/api/auth/identities/") {
			method = http.MethodDelete
		}
		req, err := http.NewRequest(method, api.URL+path, strings.NewReader(body))
		if err != nil {
			t.Fatal(err)
		}
		req.Header.Set("Content-Type", "application/json")
		req.Header.Set("Origin", origin)
		if strings.HasPrefix(path, "/api/admin/") {
			req.AddCookie(&http.Cookie{Name: "bjt_admin_session", Value: bearer})
		} else if bearer != "" {
			req.Header.Set("Authorization", "Bearer "+bearer)
		}
		res, err := client.Do(req)
		if err != nil {
			t.Fatal(err)
		}
		t.Cleanup(func() { res.Body.Close() })
		if res.StatusCode != expected {
			t.Fatalf("Apple revocation contract: %s returned %d, want %d", path, res.StatusCode, expected)
		}
		return res
	}
	login := func(code string, expected int) *http.Response {
		t.Helper()
		return request("/api/auth/apple", "", fmt.Sprintf(`{"idToken":%q,"nonce":%q,"authorizationCode":%q}`, idToken, nonce, code), expected)
	}
	login("other-users-code", 401).Body.Close()
	activate := func() (string, string) {
		t.Helper()
		res := login("correct-code", 200)
		defer res.Body.Close()
		var result struct{ Token string }
		if err := json.NewDecoder(res.Body).Decode(&result); err != nil || result.Token == "" {
			t.Fatalf("Apple app session missing: %v", err)
		}
		current, err := sessions.LookupLearnerSession(ctx, result.Token)
		if err != nil {
			t.Fatal(err)
		}
		t.Cleanup(func() {
			// Remove fake test-provider credentials even when a preceding assertion failed.
			if _, err := db.Exec(ctx, `UPDATE auth.identity_provider_account SET apple_refresh_grants='{}' WHERE user_id=$1`, current.UserID); err != nil {
				t.Error(err)
			}
			if _, err := db.Exec(ctx, `DELETE FROM profile.user_profile WHERE id=$1`, current.UserID); err != nil {
				t.Error(err)
			}
		})
		return current.UserID, result.Token
	}
	userID, learnerToken := activate()
	request("/api/auth/apple", "", fmt.Sprintf(`{"idToken":%q,"nonce":%q,"authorizationCode":"web-code"}`, secondIDToken, nonce), 200).Body.Close()
	var stored []byte
	var grants int
	if err := db.QueryRow(ctx, `SELECT apple_refresh_grants, (SELECT count(*) FROM jsonb_object_keys(apple_refresh_grants))
		FROM auth.identity_provider_account WHERE user_id=$1 AND provider='apple'`, userID).Scan(&stored, &grants); err != nil || grants != 2 || bytes.Contains(stored, []byte("provider-refresh-token")) {
		t.Fatalf("Apple refresh grants are missing or unencrypted: count=%d, %v", grants, err)
	}
	for _, expected := range []int{503, 200, 401} {
		request("/api/auth/delete", learnerToken, "", expected).Body.Close()
	}
	var retained bool
	if err := db.QueryRow(ctx, `SELECT EXISTS(SELECT 1 FROM auth.identity_provider_account WHERE user_id=$1)`, userID).Scan(&retained); err != nil || retained || revocations.Load() != 4 || webRevocations.Load() != 2 {
		t.Fatalf("Apple credential retained=%v revoke calls=%d web calls=%d err=%v", retained, revocations.Load(), webRevocations.Load(), err)
	}

	unlinkUser, unlinkSession := activate()
	var identityID string
	if err := db.QueryRow(ctx, `SELECT id FROM auth.identity_provider_account WHERE user_id=$1 AND provider='apple'`, unlinkUser).Scan(&identityID); err != nil {
		t.Fatal(err)
	}
	request("/api/auth/identities/"+identityID, unlinkSession, "", 204).Body.Close()
	request("/api/auth/delete", unlinkSession, "", 200).Body.Close()
	if revocations.Load() != 5 {
		t.Fatalf("Apple unlink must revoke exactly once, total revoke calls=%d", revocations.Load())
	}

	eraseUser, eraseSession := activate()
	actorID, roleID, requestID := uuid.NewString(), uuid.NewString(), uuid.NewString()
	if _, err := db.Exec(ctx, `INSERT INTO authz.admin_actor (id,email,display_name,status,updated_at)
		VALUES ($1,$2,'Apple Erasure Test','active',now())`, actorID, actorID+"@example.test"); err != nil {
		t.Fatal(err)
	}
	permission, err := db.Exec(ctx, `INSERT INTO authz.admin_permission(code) VALUES ('iam.manage') ON CONFLICT(code) DO NOTHING`)
	if err != nil {
		t.Fatal(err)
	}
	if permission.RowsAffected() != 0 {
		t.Cleanup(func() {
			if _, err := db.Exec(ctx, `DELETE FROM authz.admin_permission WHERE code='iam.manage'`); err != nil {
				t.Error(err)
			}
		})
	}
	t.Cleanup(func() {
		for _, item := range []struct{ query, id string }{
			{`DELETE FROM ops.admin_audit_log WHERE actor_id=$1`, actorID},
			{`DELETE FROM authz.admin_actor WHERE id=$1`, actorID},
			{`DELETE FROM authz.admin_role WHERE id=$1`, roleID},
			{`DELETE FROM profile.privacy_request WHERE id=$1`, requestID},
		} {
			if _, err := db.Exec(ctx, item.query, item.id); err != nil {
				t.Error(err)
			}
		}
	})
	if _, err := db.Exec(ctx, `INSERT INTO authz.admin_role (id,code,name) VALUES($1,$2,'Apple Erasure Test')`, roleID, "apple-"+roleID); err != nil {
		t.Fatal(err)
	}
	tag, err := db.Exec(ctx, `INSERT INTO authz.admin_role_permission (role_id,permission_id)
		SELECT $1,id FROM authz.admin_permission WHERE code='iam.manage'`, roleID)
	if err != nil || tag.RowsAffected() != 1 {
		t.Fatalf("grant erasure permission failed: %v", err)
	}
	if _, err := db.Exec(ctx, `INSERT INTO authz.admin_actor_role (actor_id,role_id) VALUES($1,$2)`, actorID, roleID); err != nil {
		t.Fatal(err)
	}
	adminToken, err := sessions.CreateAdminSession(ctx, actorID, "ugc-test", "127.0.0.1", time.Now().Add(time.Hour))
	if err != nil {
		t.Fatal(err)
	}
	if _, err := db.Exec(ctx, `INSERT INTO profile.privacy_request (id,user_id,kind,status)
		VALUES ($1,$2,'delete','pending')`, requestID, eraseUser); err != nil {
		t.Fatal(err)
	}
	request("/api/admin/privacy/requests/"+requestID+"/erasure-confirm", adminToken,
		fmt.Sprintf(`{"reason":"Test provider revocation","confirmationToken":%q}`, requestID), 200).Body.Close()
	request("/api/auth/delete", eraseSession, "", 401).Body.Close()
	if revocations.Load() != 6 {
		t.Fatalf("admin erasure must revoke the Apple grant, total revoke calls=%d", revocations.Load())
	}

	// Fail the database write after Apple has issued a token. The API must
	// revoke that unpersisted credential and roll back the new account.
	constraint := "ugc_reject_grant_" + strings.ReplaceAll(uuid.NewString(), "-", "")
	if _, err := db.Exec(ctx, fmt.Sprintf(`ALTER TABLE auth.identity_provider_account
		ADD CONSTRAINT %s CHECK (provider_subject <> '%s' OR apple_refresh_grants = '{}')`, constraint, subject)); err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() {
		if _, err := db.Exec(ctx, "ALTER TABLE auth.identity_provider_account DROP CONSTRAINT "+constraint); err != nil {
			t.Error(err)
		}
	})
	login("correct-code", 500).Body.Close()
	var retainedProfile bool
	if err := db.QueryRow(ctx, `SELECT EXISTS(SELECT 1 FROM profile.user_profile WHERE email=$1)`,
		subject+"@example.test").Scan(&retainedProfile); err != nil || retainedProfile || revocations.Load() != 7 {
		t.Fatalf("failed capture left profile=%v, revoke calls=%d, err=%v", retainedProfile, revocations.Load(), err)
	}

	// The authorization code is optional input. A deployment without a token
	// service for this audience must still sign the user in, without capture.
	t.Cleanup(func() {
		if _, err := db.Exec(ctx, `DELETE FROM profile.user_profile WHERE email=$1`, subject+"@example.test"); err != nil {
			t.Error(err)
		}
	})
	for _, deployment := range []struct{ name, secrets, key string }{
		{"unconfigured", "", ""},
		{"audience not configured", `{"com.example.other":"provider-secret"}`, base64.StdEncoding.EncodeToString(make([]byte, 32))},
	} {
		t.Setenv("APPLE_OAUTH_CLIENT_SECRETS", deployment.secrets)
		t.Setenv("APPLE_OAUTH_TOKEN_KEY", deployment.key)
		uncapturedConfig, err := config.Load()
		if err != nil {
			t.Fatal(err)
		}
		uncaptured := httptest.NewServer(httpserver.NewRouter(httpserver.Dependencies{
			Config: uncapturedConfig, Logger: slog.Default(), DBPool: db,
			SessionStore: sessions, CredentialStore: credential.NewStore(db),
			ProfileStore: profile.NewStore(db), RateLimiter: limiter, RBACStore: authz.NewStore(db),
		}))
		req, err := http.NewRequest(http.MethodPost, uncaptured.URL+"/api/auth/apple",
			strings.NewReader(fmt.Sprintf(`{"idToken":%q,"nonce":%q,"authorizationCode":"correct-code"}`, idToken, nonce)))
		if err != nil {
			t.Fatal(err)
		}
		req.Header.Set("Content-Type", "application/json")
		req.Header.Set("Origin", origin)
		res, err := uncaptured.Client().Do(req)
		if err != nil {
			t.Fatal(err)
		}
		res.Body.Close()
		uncaptured.Close()
		if res.StatusCode != http.StatusOK {
			t.Fatalf("Apple revocation contract: %s sign-in with an uncapturable code returned %d, want 200", deployment.name, res.StatusCode)
		}
		var stored bool
		if err := db.QueryRow(ctx, `SELECT apple_refresh_grants <> '{}' FROM auth.identity_provider_account
			WHERE provider='apple' AND provider_subject=$1`, subject).Scan(&stored); err != nil || stored {
			t.Fatalf("Apple revocation contract: %s sign-in stored a grant=%v err=%v", deployment.name, stored, err)
		}
	}
}
