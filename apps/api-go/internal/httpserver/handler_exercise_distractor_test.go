package httpserver

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/session"
)

// Reports #83 and #109: wrong choices must look like the right one. A
// capitalised greeting next to lowercase nouns gives the answer away.
func TestExerciseGenerate_KeepsChoicesInOneWordGroup(t *testing.T) {
	db := testPool(t)
	sessStore := session.NewStore(db)
	router := NewRouter(Dependencies{
		Config:       &config.Config{CORSOrigins: []string{"http://localhost:3000"}},
		Logger:       testLogger(),
		DBPool:       db,
		SessionStore: sessStore,
	})
	userID := newUUID(t)
	seedActiveUser(t, db, userID, "EX Groups", fmt.Sprintf("ex-groups-%s@example.test", userID[:8]), "")
	prefix := "audit-distractor-" + userID + "-"
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM exercise.exercise WHERE source_id IN (SELECT id FROM content.lexeme WHERE headword LIKE $1 || '%')`, prefix)
		_, _ = db.Exec(context.Background(), `DELETE FROM content.lexeme WHERE headword LIKE $1 || '%'`, prefix)
		_, _ = db.Exec(context.Background(), `DELETE FROM auth.session WHERE user_id = $1`, userID)
		_, _ = db.Exec(context.Background(), `DELETE FROM profile.user_profile WHERE id = $1`, userID)
	})
	seed := func(kind, meaning, pos string, total int) {
		t.Helper()
		if _, err := db.Exec(context.Background(), `WITH added AS (
			INSERT INTO content.lexeme (headword, reading, short_meaning_vi, jlpt_level, created_at, updated_at)
			SELECT $1 || $2 || n::text, 'よみ' || n::text, $3 || ' ' || n::text, 'N5', NOW(), NOW()
			FROM generate_series(1, $5::int) n RETURNING id, short_meaning_vi)
			INSERT INTO content.lexeme_sense (lexeme_id, position, part_of_speech, meaning_vi)
			SELECT id, 1, $4, short_meaning_vi FROM added`, prefix, kind, meaning, pos, total); err != nil {
			t.Fatalf("seed %s: %v", kind, err)
		}
	}
	seed("noun-", "đồ vật", "noun", 28)
	seed("expr-", "Lời chào", "expression", 12)

	token := createLearnerSession(t, sessStore, userID)
	req := httptest.NewRequest(http.MethodPost, "/api/exercises/generate", bytes.NewBufferString(`{"type":"meaning_match","count":10,"level":"N5"}`))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Origin", "http://localhost:3000")
	req.Header.Set("X-CSRF-Token", "test-csrf")
	req.AddCookie(&http.Cookie{Name: "bjt_web_session", Value: token})
	response := httptest.NewRecorder()
	router.ServeHTTP(response, req)
	if response.Code != http.StatusOK {
		t.Fatalf("generate status = %d: %s", response.Code, response.Body.String())
	}
	var exercises []struct {
		Choices []map[string]string `json:"choices"`
	}
	if err := json.Unmarshal(response.Body.Bytes(), &exercises); err != nil {
		t.Fatalf("decode generated questions: %v", err)
	}
	for _, ex := range exercises {
		greetings := 0
		for _, choice := range ex.Choices {
			if strings.HasPrefix(choice["text"], "Lời chào") {
				greetings++
			}
		}
		if greetings != 0 && greetings != len(ex.Choices) {
			t.Fatalf("question mixes word groups in its choices: %+v", ex.Choices)
		}
	}
	if len(exercises) != 10 {
		t.Fatalf("generated %d questions; want 10", len(exercises))
	}
}
