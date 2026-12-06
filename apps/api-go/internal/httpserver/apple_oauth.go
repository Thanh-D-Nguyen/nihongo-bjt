package httpserver

import (
	"context"
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"encoding/base64"
	"encoding/json"
	"errors"
	"io"
	"log/slog"
	"net/http"
	"net/url"
	"strings"
	"time"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

var errAppleRevocationUnavailable = errors.New("Apple token revocation unavailable")

type appleOAuth struct {
	client  *http.Client
	baseURL string
	secrets map[string]string
	cipher  cipher.AEAD
}

func newAppleOAuth(secretsJSON, keyBase64 string) (*appleOAuth, error) {
	if secretsJSON == "" && keyBase64 == "" {
		return nil, nil
	}
	var secrets map[string]string
	if err := json.Unmarshal([]byte(secretsJSON), &secrets); err != nil || len(secrets) == 0 {
		return nil, errors.New("invalid Apple OAuth client secret configuration")
	}
	key, err := base64.StdEncoding.DecodeString(keyBase64)
	if err != nil || len(key) != 32 {
		return nil, errors.New("Apple OAuth token key must be 32 bytes encoded as base64")
	}
	block, err := aes.NewCipher(key)
	if err != nil {
		return nil, err
	}
	aead, err := cipher.NewGCM(block)
	if err != nil {
		return nil, err
	}
	return &appleOAuth{
		client: &http.Client{
			Timeout: 5 * time.Second,
			CheckRedirect: func(*http.Request, []*http.Request) error {
				return http.ErrUseLastResponse
			},
		},
		baseURL: "https://appleid.apple.com/auth",
		secrets: secrets,
		cipher:  aead,
	}, nil
}

func (a *appleOAuth) post(ctx context.Context, endpoint, clientID string, form url.Values) (*http.Response, error) {
	if a == nil || a.secrets[clientID] == "" {
		return nil, errAppleRevocationUnavailable
	}
	form.Set("client_id", clientID)
	form.Set("client_secret", a.secrets[clientID])
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, a.baseURL+endpoint, strings.NewReader(form.Encode()))
	if err != nil {
		return nil, errAppleRevocationUnavailable
	}
	req.Header.Set("Content-Type", "application/x-www-form-urlencoded")
	res, err := a.client.Do(req)
	if err != nil {
		return nil, errAppleRevocationUnavailable
	}
	return res, nil
}

func (a *appleOAuth) exchange(ctx context.Context, code, rawNonce string, identity appleIdentity, verify appleTokenVerifier) (string, error) {
	res, err := a.post(ctx, "/token", identity.Audience, url.Values{
		"grant_type": {"authorization_code"},
		"code":       {code},
	})
	if err != nil {
		return "", err
	}
	defer res.Body.Close()
	if res.StatusCode >= 500 || res.StatusCode == http.StatusTooManyRequests {
		return "", errAppleRevocationUnavailable
	}
	if res.StatusCode != http.StatusOK {
		return "", errInvalidAppleToken
	}
	var result struct {
		IDToken      string `json:"id_token"`
		RefreshToken string `json:"refresh_token"`
	}
	if err := json.NewDecoder(io.LimitReader(res.Body, 16384)).Decode(&result); err != nil || result.RefreshToken == "" {
		return "", errAppleRevocationUnavailable
	}
	exchanged, err := verify(ctx, result.IDToken, []string{identity.Audience}, rawNonce)
	if err != nil || !exchanged.Verified || exchanged.Subject != identity.Subject || exchanged.Audience != identity.Audience {
		return "", errInvalidAppleToken
	}
	return result.RefreshToken, nil
}

// canCapture reports whether a refresh token can be exchanged and stored for
// the audience. It is safe to call on a nil receiver.
func (a *appleOAuth) canCapture(audience string) bool {
	return a != nil && a.secrets[audience] != ""
}

func (a *appleOAuth) capture(ctx context.Context, db *pgxpool.Pool, identity appleIdentity, name, code, nonce string, verify appleTokenVerifier, logger *slog.Logger) (string, string, error) {
	if !a.canCapture(identity.Audience) {
		return "", "", errAppleRevocationUnavailable
	}
	if err := ctx.Err(); err != nil {
		return "", "", err
	}
	// Once an authorization code can be consumed, complete token capture even
	// if the client disconnects. The profile row is locked across exchange and
	// commit, so unlink and erasure cannot miss a newly issued grant.
	ctx, cancel := context.WithTimeout(context.WithoutCancel(ctx), 15*time.Second)
	defer cancel()
	tx, err := db.Begin(ctx)
	if err != nil {
		return "", "", err
	}
	defer tx.Rollback(ctx)
	userID, status, err := providerLearnerIdentityTx(ctx, tx, "apple", identity.Subject, identity.Email, name)
	if err != nil || status != "active" {
		return userID, status, err
	}
	refresh, err := a.exchange(ctx, code, nonce, identity, verify)
	if err != nil {
		return "", "", err
	}
	err = a.storeRefreshToken(ctx, tx, userID, identity, refresh)
	if err == nil {
		err = tx.Commit(ctx)
	}
	if err != nil {
		cleanupCtx, cleanupCancel := context.WithTimeout(context.WithoutCancel(ctx), 5*time.Second)
		defer cleanupCancel()
		if revokeErr := a.revokeRefresh(cleanupCtx, identity.Audience, refresh); revokeErr != nil {
			logger.Error("apple login: could not revoke an unpersisted refresh credential")
		}
		return "", "", err
	}
	return userID, status, nil
}

func (a *appleOAuth) storeRefreshToken(ctx context.Context, tx pgx.Tx, userID string, identity appleIdentity, refresh string) error {
	nonce := make([]byte, a.cipher.NonceSize())
	if _, err := rand.Read(nonce); err != nil {
		return err
	}
	ciphertext := a.cipher.Seal(nonce, nonce, []byte(refresh), appleTokenAssociatedData(userID, identity.Audience))
	tag, err := tx.Exec(ctx, `UPDATE auth.identity_provider_account
		SET apple_refresh_grants=apple_refresh_grants || jsonb_build_object($2::text, encode($3::bytea, 'base64'))
		WHERE user_id=$1 AND provider='apple' AND provider_subject=$4`, userID, identity.Audience, ciphertext, identity.Subject)
	if err != nil {
		return err
	}
	if tag.RowsAffected() != 1 {
		return errInvalidAppleToken
	}
	return nil
}

func appleTokenAssociatedData(userID, clientID string) []byte {
	return []byte(userID + ":" + clientID)
}

func (a *appleOAuth) revoke(ctx context.Context, userID, clientID string, ciphertext []byte) error {
	if a == nil {
		return errAppleRevocationUnavailable
	}
	nonceSize := a.cipher.NonceSize()
	if len(ciphertext) < nonceSize {
		return errAppleRevocationUnavailable
	}
	refresh, err := a.cipher.Open(nil, ciphertext[:nonceSize], ciphertext[nonceSize:], appleTokenAssociatedData(userID, clientID))
	if err != nil {
		return errAppleRevocationUnavailable
	}
	return a.revokeRefresh(ctx, clientID, string(refresh))
}

func (a *appleOAuth) revokeRefresh(ctx context.Context, clientID, refresh string) error {
	res, err := a.post(ctx, "/revoke", clientID, url.Values{
		"token": {refresh}, "token_type_hint": {"refresh_token"},
	})
	if err != nil {
		return err
	}
	defer res.Body.Close()
	if res.StatusCode != http.StatusOK {
		return errAppleRevocationUnavailable
	}
	return nil
}

// revokeStored revokes one linked identity or all Apple grants for a locked account.
func (a *appleOAuth) revokeStored(ctx context.Context, tx pgx.Tx, userID string, identityID *string) error {
	rows, err := tx.Query(ctx, `SELECT g.key, decode(g.value, 'base64')
		FROM auth.identity_provider_account i CROSS JOIN LATERAL jsonb_each_text(i.apple_refresh_grants) g
		WHERE i.user_id=$1 AND i.provider='apple' AND ($2::uuid IS NULL OR i.id=$2)
		ORDER BY i.id, g.key`, userID, identityID)
	if err != nil {
		return err
	}
	type appleCredential struct {
		ClientID string
		Token    []byte
	}
	credentials, err := pgx.CollectRows(rows, pgx.RowToStructByPos[appleCredential])
	if err != nil {
		return err
	}
	// Grants are independent and share the account-erasure deadline.
	results := make(chan error, len(credentials))
	for _, credential := range credentials {
		go func() { results <- a.revoke(ctx, userID, credential.ClientID, credential.Token) }()
	}
	var revokeErr error
	for range credentials {
		if err := <-results; err != nil {
			revokeErr = err
		}
	}
	if revokeErr != nil {
		return revokeErr
	}
	if len(credentials) != 0 {
		_, err = tx.Exec(ctx, `UPDATE auth.identity_provider_account SET apple_refresh_grants='{}'
			WHERE user_id=$1 AND provider='apple' AND apple_refresh_grants <> '{}' AND ($2::uuid IS NULL OR id=$2)`,
			userID, identityID)
	}
	return err
}
