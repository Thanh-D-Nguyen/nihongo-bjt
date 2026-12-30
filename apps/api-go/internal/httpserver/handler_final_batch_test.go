package httpserver

import (
	"bytes"
	"context"
	"encoding/json"
	"io"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/jackc/pgx/v5/pgxpool"
)

// A closed pool returns 500 if validation reaches Begin. No database is needed.
func closedAnalyticsPool(t *testing.T) *pgxpool.Pool {
	t.Helper()
	db, err := pgxpool.New(context.Background(), "postgres://localhost/unused?pool_min_conns=0")
	if err != nil {
		t.Fatal(err)
	}
	db.Close()
	return db
}

func TestPostAnalyticsEventsRejectsUnsafeIOSBatch(t *testing.T) {
	handler := postAnalyticsEventsHandler(closedAnalyticsPool(t), slog.New(slog.NewTextHandler(io.Discard, nil)))
	const session = `{"source":"ios-app","eventName":"ios_session_started","payload":{"platform":"ios","schemaVersion":"1","appVersion":"1.2"}}`
	const purchase = `{"source":"ios-app","eventName":"ios_purchase_completed","payload":{"platform":"ios","schemaVersion":"1","appVersion":"1.2","plan":"monthly"}}`
	for _, change := range [][2]string{
		{"ios_purchase_completed", "ios_unknown"}, {"monthly", "com.example.pro.monthly"},
		{"monthly", "person@example.org"}, {"monthly", "yearly "}, {`"monthly"`, `["monthly"]`},
		{"plan", "email"}, {`,"plan":"monthly"`, ""}, {`"plan":`, `"email":"person@example.org","plan":`},
		{"ios_purchase_completed", "ios_session_started"}, {"ios_purchase_completed", "ios_trial_started_extra"},
		{`"plan":"monthly"`, `"plan":null`}, {`"1"`, "1"}, {"1.2", "person@example.org"}, {"1.2", "1..2"},
		{"1.2", "1.0.2.4"}, {"1.2", "12345678901234567"}, {`"ios"`, `"android"`}, {`"1"`, `"2"`},
		{`"platform":"ios",`, ""}, {"ios-app", " ios-app "},
	} {
		invalid := strings.Replace(purchase, change[0], change[1], 1)
		if change[0] == "ios-app" {
			invalid = strings.Replace(invalid, "monthly", "other", 1)
		}
		req := httptest.NewRequest(http.MethodPost, "/api/analytics/events", strings.NewReader("["+session+","+invalid+"]"))
		res := httptest.NewRecorder()
		handler.ServeHTTP(res, req)
		if res.Code != http.StatusBadRequest {
			t.Errorf("unsafe iOS batch reached persistence for %q: got %d, want 400", change, res.Code)
		}
	}
}

func TestPostAnalyticsEventsRejectsAmbiguousIOSInput(t *testing.T) {
	handler := postAnalyticsEventsHandler(closedAnalyticsPool(t), slog.New(slog.NewTextHandler(io.Discard, nil)))
	const web = `{"eventName":"content_search_submitted","source":"learner_web","payload":{"query":"漢字","resultCount":3}}`
	const purchase = `{"source":"ios-app","eventName":"ios_purchase_completed","payload":{"schemaVersion":"1","platform":"ios","appVersion":"1.0","plan":"monthly"}}`
	for _, change := range [][2]string{
		{`"source":`, `"email":"person@example.org","source":`},
		{"ios-app", " IOS-APP "}, {"ios-app", "iOS-App"}, {"ios-app", " ios-app "}, {"ios-app", `\tIOS-APP\u00a0`},
		{`"plan":"monthly"`, `"plan":"person@example.org","plan":"monthly"`},
		{`"plan":"monthly"`, `"plan":"monthly","plan":"person@example.org"`},
		{`"plan":`, `"pl\u0061n":"yearly","plan":`},
		{`"source":"ios-app"`, `"source":"ios-app","source":"learner_web"`},
		{`"source":"ios-app"`, `"source":"learner_web","source":"ios-app"`},
		{`"source":"ios-app"`, `"Source":" IOS-APP ","source":"learner_web"`},
		{`"source":"ios-app"`, `"source":"ios-app","SOURCE":"ios-app"`},
		{`"eventName":`, `"eventName":"ios_unknown","eventName":`},
		{`"payload":`, `"payload":{},"payload":`},
	} {
		event := strings.Replace(purchase, change[0], change[1], 1)
		for _, body := range []string{event, "[" + web + "," + event + "]"} {
			res := httptest.NewRecorder()
			handler.ServeHTTP(res, httptest.NewRequest(http.MethodPost, "/api/analytics/events", strings.NewReader(body)))
			if res.Code != http.StatusBadRequest {
				t.Errorf("ambiguous iOS event reached persistence for %q (batch=%t): got %d, want 400", change, body[0] == '[', res.Code)
			}
		}
	}
}

func TestPostAnalyticsEventsValidatesIOSBatchAndWebSearchBeforePersistence(t *testing.T) {
	const base = `"schemaVersion":"1","platform":"ios","appVersion":"1.0.3"`
	events := []string{
		`{"eventName":"ios_session_started","source":"ios-app","payload":{` + base + `}}`,
		`{"eventName":"ios_lesson_completed","source":"ios-app","payload":{` + base + `,"level":"J4"}}`,
		`{"eventName":"ios_review_session_finished","source":"ios-app","payload":{` + base + `,"ratedBucket":"50+"}}`,
		`{"eventName":"ios_paywall_opened","source":"ios-app","payload":{` + base + `,"context":"lesson_level"}}`,
		`{"eventName":"ios_trial_started","source":"ios-app","payload":{` + base + `,"plan":"monthly"}}`,
		`{"eventName":"ios_purchase_completed","source":"ios-app","payload":{` + base + `,"plan":"yearly"}}`,
		`{"eventName":"ios_restore_completed","source":"ios-app","payload":{` + base + `,"result":"empty"}}`,
	}
	handler := postAnalyticsEventsHandler(closedAnalyticsPool(t), slog.New(slog.NewTextHandler(io.Discard, nil)))
	const web = `{"eventName":"content_search_submitted","source":"learner_web","payload":{"query":"漢字","resultCount":3}}`
	for _, body := range []string{"[" + strings.Join(events, ",") + "]", web, "[" + web + "," + events[0] + "]",
		`{"source":"learner_web","eventName":"search","payload":{"query":"ios-app","query":"漢字"}}`,
		`{"eventName":"audit","source":" local_audit ","payload":{"nested":[{"plan":"other"}]}}`} {
		res := httptest.NewRecorder()
		handler.ServeHTTP(res, httptest.NewRequest(http.MethodPost, "/api/analytics/events", strings.NewReader(body)))
		// Only valid requests reach the deliberately unavailable persistence layer.
		if res.Code != http.StatusInternalServerError {
			t.Fatalf("valid event rejected before persistence: %d %s", res.Code, res.Body)
		}
	}
	for _, change := range [][2]string{{"J4", "J6"}, {"50+", "100"}, {"lesson_level", "private-slug"}, {"monthly", "trial"}, {"empty", "error"}} {
		body := strings.Replace(strings.Join(events, ","), change[0], change[1], 1)
		res := httptest.NewRecorder()
		handler.ServeHTTP(res, httptest.NewRequest(http.MethodPost, "/api/analytics/events", strings.NewReader("["+body+"]")))
		if res.Code != http.StatusBadRequest {
			t.Errorf("invalid %v: status=%d", change, res.Code)
		}
	}
}

func TestPostAnalyticsEventsPersistsSingleAndBatchPayloads(t *testing.T) {
	db := testPool(t)
	logger := slog.New(slog.NewTextHandler(io.Discard, nil))
	requests := []string{
		`{"eventName":"content_search_submitted","payload":{"query":"漢字","resultCount":3,"scope":"all","level":"N2"},"source":"learner_web"}`,
		`[{"eventName":"audit_batch_one","payload":{"n":1},"source":"local_audit"},{"eventName":"audit_batch_two","payload":{"n":2},"source":"local_audit"}]`,
	}
	ids := make([]string, 0, 3)
	t.Cleanup(func() {
		if len(ids) > 0 {
			_, _ = db.Exec(context.Background(), `DELETE FROM analytics.analytics_event WHERE id = ANY($1::uuid[])`, ids)
		}
	})

	for _, body := range requests {
		req := httptest.NewRequest(http.MethodPost, "/api/analytics/events", bytes.NewBufferString(body))
		req.Header.Set("Content-Type", "application/json")
		res := httptest.NewRecorder()
		postAnalyticsEventsHandler(db, logger).ServeHTTP(res, req)
		if res.Code != http.StatusOK {
			t.Fatalf("POST status = %d, body=%s", res.Code, res.Body.String())
		}
		var result map[string]bool
		if err := json.Unmarshal(res.Body.Bytes(), &result); err != nil || !result["accepted"] {
			t.Fatalf("response = %s, want accepted=true (err=%v)", res.Body.String(), err)
		}
	}

	rows, err := db.Query(context.Background(), `SELECT id::text, event_name, source, payload FROM analytics.analytics_event WHERE (source='local_audit' AND event_name LIKE 'audit_batch_%') OR (event_name='content_search_submitted' AND source='learner_web') ORDER BY created_at DESC LIMIT 3`)
	if err != nil {
		t.Fatal(err)
	}
	defer rows.Close()
	seen := map[string]bool{}
	for rows.Next() {
		var id, name, source string
		var payload []byte
		if err := rows.Scan(&id, &name, &source, &payload); err != nil {
			t.Fatal(err)
		}
		ids = append(ids, id)
		var values map[string]any
		if err := json.Unmarshal(payload, &values); err != nil {
			t.Fatal(err)
		}
		if name == "content_search_submitted" && (source != "learner_web" || values["query"] != "漢字" || values["resultCount"] != float64(3)) {
			t.Fatalf("persisted learner event = name:%s source:%s payload:%s", name, source, payload)
		}
		seen[name] = true
	}
	if err := rows.Err(); err != nil {
		t.Fatal(err)
	}
	for _, name := range []string{"content_search_submitted", "audit_batch_one", "audit_batch_two"} {
		if !seen[name] {
			t.Errorf("event %q was not persisted", name)
		}
	}
}

func TestPostAnalyticsEventsRejectsInvalidEvent(t *testing.T) {
	db := closedAnalyticsPool(t)
	logger := slog.New(slog.NewTextHandler(io.Discard, nil))
	for _, body := range []string{`{`, `{"eventName":"","payload":{},"source":"learner_web"}`, `{"eventName":"event","payload":[],"source":"learner_web"}`} {
		req := httptest.NewRequest(http.MethodPost, "/api/analytics/events", bytes.NewBufferString(body))
		res := httptest.NewRecorder()
		postAnalyticsEventsHandler(db, logger).ServeHTTP(res, req)
		if res.Code != http.StatusBadRequest {
			t.Errorf("body %q returned %d, want 400: %s", body, res.Code, res.Body.String())
		}
	}
}

func TestPostAnalyticsEventsReturnsServerErrorWhenPersistenceFails(t *testing.T) {
	db := closedAnalyticsPool(t)
	logger := slog.New(slog.NewTextHandler(io.Discard, nil))
	req := httptest.NewRequest(http.MethodPost, "/api/analytics/events", bytes.NewBufferString(`{"eventName":"event","payload":{},"source":"learner_web"}`))
	res := httptest.NewRecorder()
	postAnalyticsEventsHandler(db, logger).ServeHTTP(res, req)
	if res.Code != http.StatusInternalServerError {
		t.Fatalf("status = %d, want 500: %s", res.Code, res.Body.String())
	}
}

func TestPostAdsClickPersistsCanonicalMonetizationEvent(t *testing.T) {
	db := testPool(t)
	srv, _ := adminRBACTestServer(t)
	defer srv.Close()

	placementCode := "audit-click-" + newUUID(t)
	var placementID string
	if err := db.QueryRow(context.Background(), `INSERT INTO monetization.ad_placement (code, active, config, updated_at)
		VALUES ($1, TRUE, '{}'::jsonb, NOW()) RETURNING id`, placementCode).Scan(&placementID); err != nil {
		t.Fatalf("seed ad placement: %v", err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM monetization.ad_placement WHERE id=$1`, placementID)
	})

	body := `{"placementCode":"` + placementCode + `","decisionKey":"audit-decision-1","clientContext":{"locale":"vi","device":"desktop"}}`
	req, err := http.NewRequest(http.MethodPost, srv.URL+"/api/ads/click", bytes.NewBufferString(body))
	if err != nil {
		t.Fatal(err)
	}
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Origin", "http://localhost:3000")
	resp, err := srv.Client().Do(req)
	if err != nil {
		t.Fatalf("post click: %v", err)
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusNoContent {
		t.Fatalf("status = %d, want 204", resp.StatusCode)
	}
	var count int
	err = db.QueryRow(context.Background(), `SELECT count(*) FROM monetization.ad_impression
		WHERE placement_id=$1 AND kind='click' AND decision_key='audit-decision-1'
		AND client_context->>'locale'='vi' AND client_context->>'device'='desktop'`, placementID).Scan(&count)
	if err != nil {
		t.Fatalf("query click event: %v", err)
	}
	if count != 1 {
		t.Fatalf("expected one persisted ad click, got %d events", count)
	}
}

func TestPostAdsClickRejectsInactivePlacement(t *testing.T) {
	db := testPool(t)
	srv, _ := adminRBACTestServer(t)
	defer srv.Close()

	placementCode := "audit-inactive-click-" + newUUID(t)
	var placementID string
	if err := db.QueryRow(context.Background(), `INSERT INTO monetization.ad_placement (code, active, config, updated_at)
		VALUES ($1, FALSE, '{}'::jsonb, NOW()) RETURNING id`, placementCode).Scan(&placementID); err != nil {
		t.Fatalf("seed inactive ad placement: %v", err)
	}
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM monetization.ad_placement WHERE id=$1`, placementID)
	})

	req, err := http.NewRequest(http.MethodPost, srv.URL+"/api/ads/click", bytes.NewBufferString(`{"placementCode":"`+placementCode+`"}`))
	if err != nil {
		t.Fatal(err)
	}
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Origin", "http://localhost:3000")
	resp, err := srv.Client().Do(req)
	if err != nil {
		t.Fatalf("post inactive placement click: %v", err)
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusNotFound {
		t.Fatalf("status = %d, want 404", resp.StatusCode)
	}
}
