// Package config loads and validates application configuration from environment variables.
package config

import (
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net"
	"net/url"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"time"
)

// Config holds all validated application configuration.
type Config struct {
	Port                     string
	DatabaseURL              string
	RedisURL                 string
	UnsplashAccessKey        string
	PixabayAPIKey            string
	PexelsAPIKey             string
	ImageSelectionSigningKey string
	LogLevel                 string
	ServerReadTimeout        time.Duration
	ServerWriteTimeout       time.Duration
	ServerIdleTimeout        time.Duration
	ShutdownTimeout          time.Duration
	DBPoolMaxConns           int32
	DBPoolMinConns           int32
	DBConnAcquireTimeout     time.Duration

	// CORSOrigins is the parsed list of trusted origins for CSRF validation.
	// Sourced from CORS_ORIGINS env var (comma-separated). Empty is valid but
	// rejects all unsafe requests until configured.
	CORSOrigins []string

	// TrustedProxyCIDRs contains only proxy peers allowed to supply client IPs
	// through X-Forwarded-For. Loopback proxies are trusted separately.
	TrustedProxyCIDRs []*net.IPNet

	// MediaBasePath is the filesystem path for media file storage.
	// Sourced from MEDIA_BASE_PATH env var. Defaults to /srv/kotobawork/data/media.
	MediaBasePath string

	// KanjiIllustrationDir is the filesystem directory storing self-hosted
	// original Kanji WebP illustrations. Sourced from KANJI_ILLUSTRATION_DIR;
	// defaults to filepath.Join(MediaBasePath, "kanji-illustrations").
	KanjiIllustrationDir string

	// KanjiIllustrationBaseURL is an optional public URL prefix (without
	// trailing slash) for self-hosted Kanji illustrations (e.g. a Cloudflare R2
	// or CDN base URL). Sourced from KANJI_ILLUSTRATION_BASE_URL. When empty,
	// handlers resolve self-hosted paths against WEB_PUBLIC_URL +
	// "/api/media/kanji-illustrations" or relative "/api/media/kanji-illustrations".
	KanjiIllustrationBaseURL string

	// TTSAudioDir holds pre-generated, content-addressed Japanese TTS clips
	// ("<sha256>.mp3"). Sourced from TTS_AUDIO_DIR; defaults to
	// filepath.Join(MediaBasePath, "tts-audio").
	TTSAudioDir string

	// TTSAudioBaseURL is an optional public URL prefix (without trailing
	// slash) for TTS clips (e.g. a CDN). Sourced from TTS_AUDIO_BASE_URL. When
	// empty, handlers use WEB_PUBLIC_URL + "/api/media/tts-audio" or the
	// relative "/api/media/tts-audio".
	TTSAudioBaseURL string

	// MeilisearchURL is the base URL for the Meilisearch instance.
	// Sourced from MEILISEARCH_URL env var. Empty disables search endpoints (503).
	MeilisearchURL string

	// MeilisearchAPIKey is the API key for Meilisearch authentication.
	// Sourced from MEILISEARCH_API_KEY env var. Empty is valid when Meilisearch has no auth.
	MeilisearchAPIKey string

	// StripeWebhookSecret is the signing secret for Stripe webhook signature verification.
	// Sourced from STRIPE_WEBHOOK_SECRET env var. Empty disables the webhook endpoint (503).
	StripeWebhookSecret string

	// CookieSecure controls whether session cookies are marked Secure.
	// Sourced from COOKIE_SECURE env var. Defaults to true (production HTTPS).
	// Set to "false" for HTTP-only staging environments (e.g., LAN testing).
	CookieSecure            bool
	SMTPAddress             string
	SMTPFrom                string
	SMTPUsername            string
	SMTPPassword            string
	SMTPRequireStartTLS     bool
	WebPublicURL            string
	GoogleOAuthClientID     string
	AppleOAuthClientIDs     []string
	AppleOAuthClientSecrets string
	AppleOAuthTokenKey      string

	// ShibaLLMBaseURL is the OpenAI-compatible base URL of the
	// self-hosted LLM used by the Shiba companion chat (SHIBA_LLM_BASE_URL).
	// Empty disables the chat endpoint (503); the web companion then
	// falls back to its built-in rule-based replies.
	ShibaLLMBaseURL string
	// ShibaLLMAPIKey is an optional bearer key for the endpoint
	// (SHIBA_LLM_API_KEY). Never logged or returned to clients.
	ShibaLLMAPIKey string
	// ShibaLLMModel is the upstream model name (SHIBA_LLM_MODEL).
	ShibaLLMModel string
	// ShibaLLMTimeout bounds one upstream chat call (SHIBA_LLM_TIMEOUT).
	ShibaLLMTimeout time.Duration
	// ShibaLLMCFAccessClientID / ShibaLLMCFAccessClientSecret carry an
	// optional Cloudflare Access service token used when the endpoint
	// sits behind a Cloudflare Tunnel + Access application
	// (SHIBA_LLM_CF_ACCESS_CLIENT_ID / SHIBA_LLM_CF_ACCESS_CLIENT_SECRET).
	ShibaLLMCFAccessClientID     string
	ShibaLLMCFAccessClientSecret string
}

// Load reads configuration from environment variables and validates required fields.
// Returns safe error messages that never contain credentials or connection strings.
func Load() (*Config, error) {
	dbURL := os.Getenv("DATABASE_URL")
	if dbURL == "" {
		return nil, fmt.Errorf("config: DATABASE_URL is required")
	}
	// Validate DATABASE_URL is parseable; do not include it in errors
	if _, err := url.Parse(dbURL); err != nil {
		return nil, fmt.Errorf("config: DATABASE_URL is not a valid URL")
	}

	port := getEnv("API_GO_PORT", "4001")
	if err := validatePort(port); err != nil {
		return nil, fmt.Errorf("config: API_GO_PORT %w", err)
	}

	readTimeout, err := durEnv("SERVER_READ_TIMEOUT", 15*time.Second)
	if err != nil {
		return nil, fmt.Errorf("config: SERVER_READ_TIMEOUT %w", err)
	}
	writeTimeout, err := durEnv("SERVER_WRITE_TIMEOUT", 15*time.Second)
	if err != nil {
		return nil, fmt.Errorf("config: SERVER_WRITE_TIMEOUT %w", err)
	}
	idleTimeout, err := durEnv("SERVER_IDLE_TIMEOUT", 60*time.Second)
	if err != nil {
		return nil, fmt.Errorf("config: SERVER_IDLE_TIMEOUT %w", err)
	}
	shutdownTimeout, err := durEnv("SHUTDOWN_TIMEOUT", 10*time.Second)
	if err != nil {
		return nil, fmt.Errorf("config: SHUTDOWN_TIMEOUT %w", err)
	}
	acquireTimeout, err := durEnv("DB_CONN_ACQUIRE_TIMEOUT", 5*time.Second)
	if err != nil {
		return nil, fmt.Errorf("config: DB_CONN_ACQUIRE_TIMEOUT %w", err)
	}

	maxConns, err := int32Env("DB_POOL_MAX_CONNS", 20)
	if err != nil {
		return nil, fmt.Errorf("config: DB_POOL_MAX_CONNS %w", err)
	}
	minConns, err := int32Env("DB_POOL_MIN_CONNS", 2)
	if err != nil {
		return nil, fmt.Errorf("config: DB_POOL_MIN_CONNS %w", err)
	}
	if minConns < 1 {
		return nil, fmt.Errorf("config: DB_POOL_MIN_CONNS must be >= 1")
	}
	if maxConns < minConns {
		return nil, fmt.Errorf("config: DB_POOL_MAX_CONNS must be >= DB_POOL_MIN_CONNS")
	}

	corsOrigins, err := parseCORSOrigins(os.Getenv("CORS_ORIGINS"))
	if err != nil {
		return nil, fmt.Errorf("config: CORS_ORIGINS %w", err)
	}
	trustedProxyCIDRs, err := parseTrustedProxyCIDRs(os.Getenv("TRUSTED_PROXY_CIDRS"))
	if err != nil {
		return nil, fmt.Errorf("config: TRUSTED_PROXY_CIDRS %w", err)
	}

	shibaLLMTimeout, err := durEnv("SHIBA_LLM_TIMEOUT", 120*time.Second)
	if err != nil {
		return nil, fmt.Errorf("config: SHIBA_LLM_TIMEOUT %w", err)
	}
	shibaLLMBaseURL := strings.TrimSpace(os.Getenv("SHIBA_LLM_BASE_URL"))
	if shibaLLMBaseURL != "" {
		u, err := url.Parse(shibaLLMBaseURL)
		if err != nil || (u.Scheme != "http" && u.Scheme != "https") || u.Host == "" {
			return nil, fmt.Errorf("config: SHIBA_LLM_BASE_URL must be a valid http(s) URL")
		}
		if u.User != nil {
			return nil, fmt.Errorf("config: SHIBA_LLM_BASE_URL must not contain credentials; use SHIBA_LLM_API_KEY")
		}
		if strings.TrimSpace(os.Getenv("SHIBA_LLM_MODEL")) == "" {
			return nil, fmt.Errorf("config: SHIBA_LLM_MODEL is required when SHIBA_LLM_BASE_URL is set")
		}
	}
	shibaLLMCFAccessID := strings.TrimSpace(os.Getenv("SHIBA_LLM_CF_ACCESS_CLIENT_ID"))
	shibaLLMCFAccessSecret := os.Getenv("SHIBA_LLM_CF_ACCESS_CLIENT_SECRET")
	if (shibaLLMCFAccessID == "") != (shibaLLMCFAccessSecret == "") {
		return nil, fmt.Errorf("config: SHIBA_LLM_CF_ACCESS_CLIENT_ID and SHIBA_LLM_CF_ACCESS_CLIENT_SECRET must be set together")
	}

	mediaBasePath := getEnv("MEDIA_BASE_PATH", "/srv/kotobawork/data/media")
	kanjiIllustrationDir := strings.TrimSpace(os.Getenv("KANJI_ILLUSTRATION_DIR"))
	if kanjiIllustrationDir == "" {
		kanjiIllustrationDir = filepath.Join(mediaBasePath, "kanji-illustrations")
	}
	kanjiIllustrationBaseURL, err := parseOptionalBaseURL(os.Getenv("KANJI_ILLUSTRATION_BASE_URL"))
	if err != nil {
		return nil, fmt.Errorf("config: KANJI_ILLUSTRATION_BASE_URL %w", err)
	}
	ttsAudioDir := strings.TrimSpace(os.Getenv("TTS_AUDIO_DIR"))
	if ttsAudioDir == "" {
		ttsAudioDir = filepath.Join(mediaBasePath, "tts-audio")
	}
	ttsAudioBaseURL, err := parseOptionalBaseURL(os.Getenv("TTS_AUDIO_BASE_URL"))
	if err != nil {
		return nil, fmt.Errorf("config: TTS_AUDIO_BASE_URL %w", err)
	}
	smtpAddress := os.Getenv("SMTP_ADDRESS")
	webPublicURL := strings.TrimSpace(os.Getenv("WEB_PUBLIC_URL"))
	smtpRequireStartTLS := strings.ToLower(getEnv("SMTP_REQUIRE_STARTTLS", "true")) != "false"
	if smtpAddress != "" && webPublicURL == "" {
		return nil, fmt.Errorf("config: WEB_PUBLIC_URL is required when SMTP_ADDRESS is configured")
	}
	if smtpAddress != "" {
		host, _, err := net.SplitHostPort(smtpAddress)
		if err != nil {
			return nil, fmt.Errorf("config: SMTP_ADDRESS must include a valid host and port")
		}
		ip := net.ParseIP(host)
		if !smtpRequireStartTLS && host != "localhost" && (ip == nil || !ip.IsLoopback()) {
			return nil, fmt.Errorf("config: SMTP_REQUIRE_STARTTLS may be disabled only for loopback SMTP")
		}
	}

	cfg := &Config{
		Port:                         port,
		DatabaseURL:                  dbURL,
		RedisURL:                     os.Getenv("REDIS_URL"), // optional; empty = skip Redis in readiness
		UnsplashAccessKey:            os.Getenv("UNSPLASH_ACCESS_KEY"),
		PixabayAPIKey:                os.Getenv("PIXABAY_API_KEY"),
		PexelsAPIKey:                 os.Getenv("PEXELS_API_KEY"),
		ImageSelectionSigningKey:     os.Getenv("IMAGE_SELECTION_SIGNING_KEY"),
		LogLevel:                     getEnv("LOG_LEVEL", "info"),
		ServerReadTimeout:            readTimeout,
		ServerWriteTimeout:           writeTimeout,
		ServerIdleTimeout:            idleTimeout,
		ShutdownTimeout:              shutdownTimeout,
		DBPoolMaxConns:               maxConns,
		DBPoolMinConns:               minConns,
		DBConnAcquireTimeout:         acquireTimeout,
		CORSOrigins:                  corsOrigins,
		TrustedProxyCIDRs:            trustedProxyCIDRs,
		MediaBasePath:                mediaBasePath,
		KanjiIllustrationDir:         kanjiIllustrationDir,
		KanjiIllustrationBaseURL:     kanjiIllustrationBaseURL,
		TTSAudioDir:                  ttsAudioDir,
		TTSAudioBaseURL:              ttsAudioBaseURL,
		MeilisearchURL:               os.Getenv("MEILISEARCH_URL"),
		MeilisearchAPIKey:            os.Getenv("MEILISEARCH_API_KEY"),
		StripeWebhookSecret:          os.Getenv("STRIPE_WEBHOOK_SECRET"),
		CookieSecure:                 strings.ToLower(os.Getenv("COOKIE_SECURE")) != "false",
		SMTPAddress:                  smtpAddress,
		SMTPFrom:                     getEnv("SMTP_FROM", "no-reply@kotobawork.local"),
		SMTPUsername:                 os.Getenv("SMTP_USERNAME"),
		SMTPPassword:                 os.Getenv("SMTP_PASSWORD"),
		SMTPRequireStartTLS:          smtpRequireStartTLS,
		WebPublicURL:                 webPublicURL,
		GoogleOAuthClientID:          strings.TrimSpace(os.Getenv("GOOGLE_OAUTH_CLIENT_ID")),
		AppleOAuthClientIDs:          splitAppleClientIDs(os.Getenv("APPLE_OAUTH_CLIENT_IDS")),
		AppleOAuthClientSecrets:      os.Getenv("APPLE_OAUTH_CLIENT_SECRETS"),
		AppleOAuthTokenKey:           os.Getenv("APPLE_OAUTH_TOKEN_KEY"),
		ShibaLLMBaseURL:              shibaLLMBaseURL,
		ShibaLLMAPIKey:               os.Getenv("SHIBA_LLM_API_KEY"),
		ShibaLLMModel:                strings.TrimSpace(os.Getenv("SHIBA_LLM_MODEL")),
		ShibaLLMTimeout:              shibaLLMTimeout,
		ShibaLLMCFAccessClientID:     shibaLLMCFAccessID,
		ShibaLLMCFAccessClientSecret: shibaLLMCFAccessSecret,
	}
	if err := validateAppleOAuthTokenConfig(cfg.AppleOAuthClientSecrets, cfg.AppleOAuthTokenKey); err != nil {
		return nil, err
	}
	return cfg, nil
}

// validateAppleOAuthTokenConfig fails startup on a partial or malformed Apple
// token capture configuration. Without it, account deletion could not revoke
// grants that were captured earlier. Both values absent disables capture.
// Errors never include the secret values.
func validateAppleOAuthTokenConfig(secretsJSON, keyBase64 string) error {
	if secretsJSON == "" && keyBase64 == "" {
		return nil
	}
	var secrets map[string]string
	if err := json.Unmarshal([]byte(secretsJSON), &secrets); err != nil || len(secrets) == 0 {
		return fmt.Errorf("config: APPLE_OAUTH_CLIENT_SECRETS must be a non-empty JSON object of client ID to client secret")
	}
	for clientID, secret := range secrets {
		if strings.TrimSpace(clientID) == "" || strings.TrimSpace(secret) == "" {
			return fmt.Errorf("config: APPLE_OAUTH_CLIENT_SECRETS contains an empty client ID or secret")
		}
	}
	key, err := base64.StdEncoding.DecodeString(keyBase64)
	if err != nil || len(key) != 32 {
		return fmt.Errorf("config: APPLE_OAUTH_TOKEN_KEY must be 32 bytes encoded as base64")
	}
	return nil
}

// parseCORSOrigins splits a comma-separated list of origins, trims whitespace,
// and validates each entry is a well-formed scheme+host URL suitable for CSRF.
// Empty input returns nil (valid but rejects all unsafe requests until configured).
func parseCORSOrigins(raw string) ([]string, error) {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return nil, nil
	}
	parts := strings.Split(raw, ",")
	out := make([]string, 0, len(parts))
	for i, p := range parts {
		p = strings.TrimSpace(p)
		if p == "" {
			continue
		}
		u, err := url.Parse(p)
		if err != nil {
			return nil, fmt.Errorf("origin[%d]: invalid URL", i)
		}
		if u.Scheme != "http" && u.Scheme != "https" {
			return nil, fmt.Errorf("origin[%d]: scheme must be http or https", i)
		}
		if u.Host == "" {
			return nil, fmt.Errorf("origin[%d]: missing host", i)
		}
		if u.User != nil {
			return nil, fmt.Errorf("origin[%d]: userinfo not allowed", i)
		}
		if u.Path != "" && u.Path != "/" {
			return nil, fmt.Errorf("origin[%d]: path not allowed", i)
		}
		if u.RawQuery != "" {
			return nil, fmt.Errorf("origin[%d]: query not allowed", i)
		}
		if u.Fragment != "" {
			return nil, fmt.Errorf("origin[%d]: fragment not allowed", i)
		}
		out = append(out, p)
	}
	return out, nil
}

func parseTrustedProxyCIDRs(raw string) ([]*net.IPNet, error) {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return nil, nil
	}
	parts := strings.Split(raw, ",")
	out := make([]*net.IPNet, 0, len(parts))
	for i, part := range parts {
		part = strings.TrimSpace(part)
		if part == "" {
			continue
		}
		if ip := net.ParseIP(part); ip != nil {
			if ip4 := ip.To4(); ip4 != nil {
				ip = ip4
			}
			bits := 128
			if ip.To4() != nil {
				bits = 32
			}
			_, network, _ := net.ParseCIDR(fmt.Sprintf("%s/%d", ip, bits))
			out = append(out, network)
			continue
		}
		_, network, err := net.ParseCIDR(part)
		if err != nil {
			return nil, fmt.Errorf("entry[%d]: must be an IP address or CIDR", i)
		}
		out = append(out, network)
	}
	return out, nil
}

func getEnv(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return fallback
}

func durEnv(key string, fallback time.Duration) (time.Duration, error) {
	v := os.Getenv(key)
	if v == "" {
		return fallback, nil
	}
	d, err := time.ParseDuration(v)
	if err != nil {
		return 0, fmt.Errorf("invalid duration %q: %w", v, err)
	}
	if d <= 0 {
		return 0, fmt.Errorf("must be positive, got %v", d)
	}
	return d, nil
}

func int32Env(key string, fallback int32) (int32, error) {
	v := os.Getenv(key)
	if v == "" {
		return fallback, nil
	}
	n, err := strconv.ParseInt(v, 10, 32)
	if err != nil {
		return 0, fmt.Errorf("invalid integer %q: %w", v, err)
	}
	if n <= 0 {
		return 0, fmt.Errorf("must be positive, got %d", n)
	}
	return int32(n), nil
}

func validatePort(port string) error {
	n, err := strconv.Atoi(port)
	if err != nil {
		return fmt.Errorf("invalid port %q: %w", port, err)
	}
	if n < 1 || n > 65535 {
		return fmt.Errorf("port %d out of range [1, 65535]", n)
	}
	return nil
}

// Empty config disables Apple sign-in; bundle IDs are public OAuth client audiences.
func splitAppleClientIDs(raw string) []string {
	var ids []string
	for _, id := range strings.Split(raw, ",") {
		if id = strings.TrimSpace(id); id != "" {
			ids = append(ids, id)
		}
	}
	return ids
}

// parseOptionalBaseURL validates an optional public base URL (http/https,
// non-empty host, no credentials/query/fragment) and strips trailing slashes.
func parseOptionalBaseURL(raw string) (string, error) {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return "", nil
	}
	u, err := url.Parse(raw)
	if err != nil || (u.Scheme != "http" && u.Scheme != "https") || u.Host == "" {
		return "", fmt.Errorf("must be a valid http(s) URL")
	}
	if u.User != nil {
		return "", fmt.Errorf("must not contain credentials")
	}
	if u.RawQuery != "" || u.Fragment != "" {
		return "", fmt.Errorf("must not contain query or fragment")
	}
	return strings.TrimRight(raw, "/"), nil
}
