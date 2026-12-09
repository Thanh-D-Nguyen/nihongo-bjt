package config

import (
	"net"
	"os"
	"strings"
	"testing"
	"time"
)

func TestLoad_RequiresDatabaseURL(t *testing.T) {
	os.Unsetenv("DATABASE_URL")
	_, err := Load()
	if err == nil {
		t.Fatal("expected error when DATABASE_URL is missing")
	}
	if !strings.Contains(err.Error(), "DATABASE_URL is required") {
		t.Errorf("expected 'DATABASE_URL is required' in error, got: %v", err)
	}
}

func TestLoad_InvalidDatabaseURL(t *testing.T) {
	t.Setenv("DATABASE_URL", "://bad-url")
	_, err := Load()
	if err == nil {
		t.Fatal("expected error for invalid DATABASE_URL")
	}
	if !strings.Contains(err.Error(), "not a valid URL") {
		t.Errorf("expected 'not a valid URL' in error, got: %v", err)
	}
	// Ensure no secret leakage in error
	if strings.Contains(err.Error(), "secret") || strings.Contains(err.Error(), "password") {
		t.Errorf("error message may leak secrets: %v", err)
	}
}

func TestLoad_Defaults(t *testing.T) {
	t.Setenv("DATABASE_URL", "postgres://localhost/test")
	os.Unsetenv("REDIS_URL")
	os.Unsetenv("API_GO_PORT")
	os.Unsetenv("LOG_LEVEL")
	os.Unsetenv("SERVER_READ_TIMEOUT")
	os.Unsetenv("DB_POOL_MAX_CONNS")
	os.Unsetenv("DB_POOL_MIN_CONNS")

	cfg, err := Load()
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if cfg.Port != "4001" {
		t.Errorf("expected default port 4001, got %s", cfg.Port)
	}
	if cfg.LogLevel != "info" {
		t.Errorf("expected default log level info, got %s", cfg.LogLevel)
	}
	if cfg.ServerReadTimeout != 15*time.Second {
		t.Errorf("expected default read timeout 15s, got %v", cfg.ServerReadTimeout)
	}
	if cfg.DBPoolMaxConns != 20 {
		t.Errorf("expected default max conns 20, got %d", cfg.DBPoolMaxConns)
	}
	if cfg.DBPoolMinConns != 2 {
		t.Errorf("expected default min conns 2, got %d", cfg.DBPoolMinConns)
	}
	if cfg.RedisURL != "" {
		t.Errorf("expected empty redis url, got %s", cfg.RedisURL)
	}
}

func TestLoad_SMTPRequiresSTARTTLSOutsideLoopback(t *testing.T) {
	t.Setenv("DATABASE_URL", "postgres://localhost/test")
	t.Setenv("WEB_PUBLIC_URL", "https://example.com")
	t.Setenv("SMTP_ADDRESS", "smtp.example.com:587")
	t.Setenv("SMTP_REQUIRE_STARTTLS", "false")
	if _, err := Load(); err == nil || !strings.Contains(err.Error(), "loopback SMTP") {
		t.Fatalf("expected insecure remote SMTP to be rejected, got %v", err)
	}

	t.Setenv("SMTP_ADDRESS", "127.0.0.1:1025")
	if _, err := Load(); err != nil {
		t.Fatalf("expected loopback Mailpit configuration to be accepted, got %v", err)
	}
}

func TestLoad_SMTPRequiresExplicitPublicResetURL(t *testing.T) {
	t.Setenv("DATABASE_URL", "postgres://localhost/test")
	t.Setenv("SMTP_ADDRESS", "127.0.0.1:1025")
	t.Setenv("WEB_PUBLIC_URL", "")
	if _, err := Load(); err == nil || !strings.Contains(err.Error(), "WEB_PUBLIC_URL is required") {
		t.Fatalf("configured mail delivery must require its public reset URL, got %v", err)
	}
	t.Setenv("WEB_PUBLIC_URL", "http://localhost:18081")
	if _, err := Load(); err != nil {
		t.Fatalf("explicit local audit URL should be accepted, got %v", err)
	}
}

func TestLoad_CustomValues(t *testing.T) {
	t.Setenv("DATABASE_URL", "postgres://localhost/test")
	t.Setenv("REDIS_URL", "redis://localhost:6379")
	t.Setenv("API_GO_PORT", "8080")
	t.Setenv("LOG_LEVEL", "debug")
	t.Setenv("SERVER_READ_TIMEOUT", "30s")
	t.Setenv("DB_POOL_MAX_CONNS", "50")
	t.Setenv("DB_POOL_MIN_CONNS", "5")

	cfg, err := Load()
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if cfg.Port != "8080" {
		t.Errorf("expected port 8080, got %s", cfg.Port)
	}
	if cfg.RedisURL != "redis://localhost:6379" {
		t.Errorf("expected redis url, got %s", cfg.RedisURL)
	}
	if cfg.LogLevel != "debug" {
		t.Errorf("expected debug, got %s", cfg.LogLevel)
	}
	if cfg.ServerReadTimeout != 30*time.Second {
		t.Errorf("expected 30s, got %v", cfg.ServerReadTimeout)
	}
	if cfg.DBPoolMaxConns != 50 {
		t.Errorf("expected 50, got %d", cfg.DBPoolMaxConns)
	}
	if cfg.DBPoolMinConns != 5 {
		t.Errorf("expected 5, got %d", cfg.DBPoolMinConns)
	}
}

func TestLoad_InvalidPort(t *testing.T) {
	t.Setenv("DATABASE_URL", "postgres://localhost/test")
	t.Setenv("API_GO_PORT", "99999")
	_, err := Load()
	if err == nil {
		t.Fatal("expected error for out-of-range port")
	}
	if !strings.Contains(err.Error(), "out of range") {
		t.Errorf("expected 'out of range' in error, got: %v", err)
	}
}

func TestLoad_InvalidPortNonNumeric(t *testing.T) {
	t.Setenv("DATABASE_URL", "postgres://localhost/test")
	t.Setenv("API_GO_PORT", "abc")
	_, err := Load()
	if err == nil {
		t.Fatal("expected error for non-numeric port")
	}
	if !strings.Contains(err.Error(), "invalid port") {
		t.Errorf("expected 'invalid port' in error, got: %v", err)
	}
}

func TestLoad_NegativeTimeout(t *testing.T) {
	t.Setenv("DATABASE_URL", "postgres://localhost/test")
	t.Setenv("SERVER_READ_TIMEOUT", "-5s")
	_, err := Load()
	if err == nil {
		t.Fatal("expected error for negative timeout")
	}
	if !strings.Contains(err.Error(), "must be positive") {
		t.Errorf("expected 'must be positive' in error, got: %v", err)
	}
}

func TestLoad_InvalidDuration(t *testing.T) {
	t.Setenv("DATABASE_URL", "postgres://localhost/test")
	t.Setenv("SERVER_WRITE_TIMEOUT", "notaduration")
	_, err := Load()
	if err == nil {
		t.Fatal("expected error for invalid duration")
	}
	if !strings.Contains(err.Error(), "invalid duration") {
		t.Errorf("expected 'invalid duration' in error, got: %v", err)
	}
}

func TestLoad_PoolMinLessThanOne(t *testing.T) {
	t.Setenv("DATABASE_URL", "postgres://localhost/test")
	t.Setenv("DB_POOL_MIN_CONNS", "0")
	_, err := Load()
	if err == nil {
		t.Fatal("expected error for min conns < 1")
	}
	if !strings.Contains(err.Error(), "must be positive") {
		t.Errorf("expected 'must be positive' in error, got: %v", err)
	}
}

func TestLoad_PoolMaxLessThanMin(t *testing.T) {
	t.Setenv("DATABASE_URL", "postgres://localhost/test")
	t.Setenv("DB_POOL_MAX_CONNS", "2")
	t.Setenv("DB_POOL_MIN_CONNS", "5")
	_, err := Load()
	if err == nil {
		t.Fatal("expected error for max < min")
	}
	if !strings.Contains(err.Error(), "must be >= DB_POOL_MIN_CONNS") {
		t.Errorf("expected 'must be >= DB_POOL_MIN_CONNS' in error, got: %v", err)
	}
}

func TestLoad_NoSecretLeakageInErrors(t *testing.T) {
	sentinelPassword := "SUPER_SECRET_PASSWORD_12345"
	t.Setenv("DATABASE_URL", "postgres://user:"+sentinelPassword+"@localhost:5432/db")
	t.Setenv("API_GO_PORT", "invalid")
	_, err := Load()
	if err == nil {
		t.Fatal("expected error")
	}
	if strings.Contains(err.Error(), sentinelPassword) {
		t.Errorf("error message leaks password: %v", err)
	}
}

func TestLoad_CORSOrigins_Valid(t *testing.T) {
	t.Setenv("DATABASE_URL", "postgres://localhost/test")
	t.Setenv("CORS_ORIGINS", "https://app.example.com, http://localhost:3000 , https://admin.example.com")
	cfg, err := Load()
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if len(cfg.CORSOrigins) != 3 {
		t.Fatalf("expected 3 origins, got %d: %v", len(cfg.CORSOrigins), cfg.CORSOrigins)
	}
	want := []string{"https://app.example.com", "http://localhost:3000", "https://admin.example.com"}
	for i, w := range want {
		if cfg.CORSOrigins[i] != w {
			t.Errorf("origin[%d] = %q, want %q", i, cfg.CORSOrigins[i], w)
		}
	}
}

func TestLoad_CORSOrigins_Empty(t *testing.T) {
	t.Setenv("DATABASE_URL", "postgres://localhost/test")
	t.Setenv("CORS_ORIGINS", "")
	cfg, err := Load()
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if cfg.CORSOrigins != nil {
		t.Errorf("expected nil origins for empty input, got %v", cfg.CORSOrigins)
	}
}

func TestLoad_CORSOrigins_InvalidScheme(t *testing.T) {
	t.Setenv("DATABASE_URL", "postgres://localhost/test")
	t.Setenv("CORS_ORIGINS", "ftp://example.com")
	_, err := Load()
	if err == nil {
		t.Fatal("expected error for non-http scheme")
	}
	if !strings.Contains(err.Error(), "scheme must be http or https") {
		t.Errorf("expected scheme error, got: %v", err)
	}
}

func TestLoad_CORSOrigins_MissingHost(t *testing.T) {
	t.Setenv("DATABASE_URL", "postgres://localhost/test")
	t.Setenv("CORS_ORIGINS", "https://")
	_, err := Load()
	if err == nil {
		t.Fatal("expected error for missing host")
	}
	if !strings.Contains(err.Error(), "missing host") {
		t.Errorf("expected missing host error, got: %v", err)
	}
}

func TestLoad_CORSOrigins_PathNotAllowed(t *testing.T) {
	t.Setenv("DATABASE_URL", "postgres://localhost/test")
	t.Setenv("CORS_ORIGINS", "https://example.com/api")
	_, err := Load()
	if err == nil {
		t.Fatal("expected error for path in origin")
	}
	if !strings.Contains(err.Error(), "path not allowed") {
		t.Errorf("expected path error, got: %v", err)
	}
}

func TestLoad_CORSOrigins_UserinfoNotAllowed(t *testing.T) {
	t.Setenv("DATABASE_URL", "postgres://localhost/test")
	t.Setenv("CORS_ORIGINS", "https://user:pass@example.com")
	_, err := Load()
	if err == nil {
		t.Fatal("expected error for userinfo in origin")
	}
	if !strings.Contains(err.Error(), "userinfo not allowed") {
		t.Errorf("expected userinfo error, got: %v", err)
	}
}

func TestParseTrustedProxyCIDRs(t *testing.T) {
	networks, err := parseTrustedProxyCIDRs("172.29.254.3, 192.0.2.0/24")
	if err != nil {
		t.Fatal(err)
	}
	if len(networks) != 2 || !networks[0].Contains(net.ParseIP("172.29.254.3")) || networks[0].Contains(net.ParseIP("172.29.254.4")) {
		t.Fatalf("trusted proxy list did not preserve the single-IP boundary: %v", networks)
	}
	if _, err := parseTrustedProxyCIDRs("172.29.254.3/garbage"); err == nil {
		t.Fatal("expected invalid trusted proxy entry to be rejected")
	}
}

func TestLoad_TrustedProxyCIDRs(t *testing.T) {
	t.Setenv("DATABASE_URL", "postgres://localhost/test")
	t.Setenv("TRUSTED_PROXY_CIDRS", "172.29.254.3/32")
	cfg, err := Load()
	if err != nil {
		t.Fatal(err)
	}
	if len(cfg.TrustedProxyCIDRs) != 1 || !cfg.TrustedProxyCIDRs[0].Contains(net.ParseIP("172.29.254.3")) {
		t.Fatalf("trusted proxy configuration not loaded: %v", cfg.TrustedProxyCIDRs)
	}
}

func TestLoad_ShibaLLMValidConfig(t *testing.T) {
	t.Setenv("DATABASE_URL", "postgres://localhost/test")
	t.Setenv("SHIBA_LLM_BASE_URL", "https://llm.example.com/v1")
	t.Setenv("SHIBA_LLM_MODEL", "qwen2.5:7b")
	t.Setenv("SHIBA_LLM_TIMEOUT", "45s")
	t.Setenv("SHIBA_LLM_CF_ACCESS_CLIENT_ID", "id.access")
	t.Setenv("SHIBA_LLM_CF_ACCESS_CLIENT_SECRET", "cf-secret")
	cfg, err := Load()
	if err != nil {
		t.Fatal(err)
	}
	if cfg.ShibaLLMBaseURL != "https://llm.example.com/v1" || cfg.ShibaLLMModel != "qwen2.5:7b" {
		t.Fatalf("shiba llm config not loaded: %+v", cfg)
	}
	if cfg.ShibaLLMTimeout != 45*time.Second {
		t.Fatalf("timeout = %v, want 45s", cfg.ShibaLLMTimeout)
	}
	if cfg.ShibaLLMCFAccessClientID != "id.access" || cfg.ShibaLLMCFAccessClientSecret != "cf-secret" {
		t.Fatalf("cf access pair not loaded: %+v", cfg)
	}
}

func TestLoad_ShibaLLMRequiresModel(t *testing.T) {
	t.Setenv("DATABASE_URL", "postgres://localhost/test")
	t.Setenv("SHIBA_LLM_BASE_URL", "https://llm.example.com/v1")
	t.Setenv("SHIBA_LLM_MODEL", "")
	if _, err := Load(); err == nil || !strings.Contains(err.Error(), "SHIBA_LLM_MODEL is required") {
		t.Fatalf("expected model-required error, got: %v", err)
	}
}

func TestLoad_ShibaLLMRejectsBadBaseURLs(t *testing.T) {
	for _, raw := range []string{
		"ftp://llm.example.com/v1",
		"https://user:pass@llm.example.com/v1",
		"://missing-scheme",
	} {
		t.Setenv("DATABASE_URL", "postgres://localhost/test")
		t.Setenv("SHIBA_LLM_BASE_URL", raw)
		t.Setenv("SHIBA_LLM_MODEL", "qwen2.5:7b")
		if _, err := Load(); err == nil {
			t.Fatalf("expected error for base URL %q", raw)
		}
	}
}

func TestLoad_ShibaLLMCFAccessPairMustBeComplete(t *testing.T) {
	for _, pair := range [][2]string{{"id.access", ""}, {"", "cf-secret"}} {
		t.Setenv("DATABASE_URL", "postgres://localhost/test")
		t.Setenv("SHIBA_LLM_BASE_URL", "")
		t.Setenv("SHIBA_LLM_CF_ACCESS_CLIENT_ID", pair[0])
		t.Setenv("SHIBA_LLM_CF_ACCESS_CLIENT_SECRET", pair[1])
		if _, err := Load(); err == nil || !strings.Contains(err.Error(), "must be set together") {
			t.Fatalf("expected pair error for %q/%q, got: %v", pair[0], pair[1], err)
		}
	}
}

func TestLoad_RejectsInvalidAppleOAuthTokenConfig(t *testing.T) {
	t.Setenv("DATABASE_URL", "postgres://localhost/test")
	validKey := "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA="
	for name, tc := range map[string]struct{ secrets, key string }{
		"secrets without key":   {`{"com.example.app":"jwt"}`, ""},
		"key without secrets":   {"", validKey},
		"malformed secrets":     {`not-json`, validKey},
		"empty secret map":      {`{}`, validKey},
		"blank client secret":   {`{"com.example.app":" "}`, validKey},
		"short encryption key":  {`{"com.example.app":"jwt"}`, "AAAA"},
		"non-base64 encryption": {`{"com.example.app":"jwt"}`, "%%%"},
	} {
		t.Run(name, func(t *testing.T) {
			t.Setenv("APPLE_OAUTH_CLIENT_SECRETS", tc.secrets)
			t.Setenv("APPLE_OAUTH_TOKEN_KEY", tc.key)
			_, err := Load()
			if err == nil || !strings.Contains(err.Error(), "APPLE_OAUTH") {
				t.Fatalf("UGC contract: invalid Apple OAuth token config must fail startup, got %v", err)
			}
			if strings.Contains(err.Error(), "jwt") || strings.Contains(err.Error(), validKey) {
				t.Fatalf("Apple OAuth config error leaks a secret: %v", err)
			}
		})
	}
	t.Setenv("APPLE_OAUTH_CLIENT_SECRETS", `{"com.example.app":"jwt"}`)
	t.Setenv("APPLE_OAUTH_TOKEN_KEY", validKey)
	if _, err := Load(); err != nil {
		t.Fatalf("valid Apple OAuth token config rejected: %v", err)
	}
	t.Setenv("APPLE_OAUTH_CLIENT_SECRETS", "")
	t.Setenv("APPLE_OAUTH_TOKEN_KEY", "")
	if _, err := Load(); err != nil {
		t.Fatalf("absent Apple OAuth token config must stay optional: %v", err)
	}
}

func TestLoad_KanjiIllustrationConfigDefaultsAndValidation(t *testing.T) {
	t.Setenv("DATABASE_URL", "postgres://localhost/test")
	t.Setenv("MEDIA_BASE_PATH", "/tmp/media-root")
	t.Setenv("KANJI_ILLUSTRATION_DIR", "")
	t.Setenv("KANJI_ILLUSTRATION_BASE_URL", "")

	cfg, err := Load()
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if cfg.KanjiIllustrationDir != "/tmp/media-root/kanji-illustrations" {
		t.Fatalf("KanjiIllustrationDir=%q want /tmp/media-root/kanji-illustrations", cfg.KanjiIllustrationDir)
	}
	if cfg.KanjiIllustrationBaseURL != "" {
		t.Fatalf("KanjiIllustrationBaseURL=%q want empty", cfg.KanjiIllustrationBaseURL)
	}

	t.Setenv("KANJI_ILLUSTRATION_DIR", "/custom/kanji")
	t.Setenv("KANJI_ILLUSTRATION_BASE_URL", "https://cdn.kiokoto.com/kanji-illustrations/")
	cfg, err = Load()
	if err != nil {
		t.Fatalf("unexpected error with custom overrides: %v", err)
	}
	if cfg.KanjiIllustrationDir != "/custom/kanji" {
		t.Fatalf("KanjiIllustrationDir=%q want /custom/kanji", cfg.KanjiIllustrationDir)
	}
	if cfg.KanjiIllustrationBaseURL != "https://cdn.kiokoto.com/kanji-illustrations" {
		t.Fatalf("KanjiIllustrationBaseURL=%q want trimmed https://cdn.kiokoto.com/kanji-illustrations", cfg.KanjiIllustrationBaseURL)
	}

	for _, bad := range []string{
		"ftp://cdn.kiokoto.com/kanji",
		"https://user:pass@cdn.kiokoto.com/kanji",
		"https://cdn.kiokoto.com/kanji?foo=bar",
		"https://cdn.kiokoto.com/kanji#frag",
	} {
		t.Setenv("KANJI_ILLUSTRATION_BASE_URL", bad)
		if _, err := Load(); err == nil {
			t.Fatalf("expected error for invalid KANJI_ILLUSTRATION_BASE_URL %q", bad)
		}
	}
}

func TestLoad_TTSAudioConfigDefaultsAndValidation(t *testing.T) {
	t.Setenv("DATABASE_URL", "postgres://localhost/test")
	t.Setenv("MEDIA_BASE_PATH", "/tmp/media-root")
	t.Setenv("TTS_AUDIO_DIR", "")
	t.Setenv("TTS_AUDIO_BASE_URL", "")

	cfg, err := Load()
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if cfg.TTSAudioDir != "/tmp/media-root/tts-audio" {
		t.Fatalf("TTSAudioDir=%q want /tmp/media-root/tts-audio", cfg.TTSAudioDir)
	}
	if cfg.TTSAudioBaseURL != "" {
		t.Fatalf("TTSAudioBaseURL=%q want empty", cfg.TTSAudioBaseURL)
	}

	t.Setenv("TTS_AUDIO_DIR", "/custom/audio")
	t.Setenv("TTS_AUDIO_BASE_URL", "https://cdn.kiokoto.com/tts-audio/")
	cfg, err = Load()
	if err != nil {
		t.Fatalf("unexpected error with overrides: %v", err)
	}
	if cfg.TTSAudioDir != "/custom/audio" || cfg.TTSAudioBaseURL != "https://cdn.kiokoto.com/tts-audio" {
		t.Fatalf("overrides not applied: dir=%q base=%q", cfg.TTSAudioDir, cfg.TTSAudioBaseURL)
	}

	t.Setenv("TTS_AUDIO_BASE_URL", "ftp://cdn.kiokoto.com/audio")
	if _, err := Load(); err == nil {
		t.Fatal("expected error for non-http TTS_AUDIO_BASE_URL")
	}
}
