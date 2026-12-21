package httpserver

import (
	"context"
	"fmt"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"testing"
	"time"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/authn"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/session"
)

type r2Admin struct {
	authn.SessionLookup
	actor string
}

func (a r2Admin) LookupAdminSession(context.Context, string) (*session.AdminSession, error) {
	return &session.AdminSession{ActorID: a.actor}, nil
}

func TestBJTR2_P1_6AdminLinks(t *testing.T) {
	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Minute)
	defer cancel()
	dsn := os.Getenv("TEST_DATABASE_URL")
	if dsn == "" {
		t.Fatal("require disposable TEST_DATABASE_URL")
	}
	db, err := pgxpool.New(ctx, dsn)
	if err != nil {
		t.Fatal(err)
	}
	defer db.Close()
	exec := func(sql string, args ...any) {
		t.Helper()
		if _, err := db.Exec(context.Background(), sql, args...); err != nil {
			t.Fatal(err)
		}
	}
	exam, sec, asset, owner, other := uuid.NewString(), uuid.NewString(), uuid.NewString(), uuid.NewString(), uuid.NewString()
	stream := "/api/media/" + asset + "/stream"
	exec("INSERT INTO assessment.bjt_mock_test(id,slug,type,title_vi,updated_at) VALUES($1,$2,'mock','R2',now())", exam, exam)
	defer exec("DELETE FROM assessment.bjt_mock_test WHERE slug IN ($1,$2)", exam, exam+"-copy")
	exec("INSERT INTO assessment.bjt_test_section(id,test_id,code,title_vi,display_order) VALUES($1,$2,'LC_SCENE','R2',1)", sec, exam)
	exec(`INSERT INTO assessment.bjt_question(id,section_id,prompt,explanation_vi,skill_tag,audio_url,updated_at)
 VALUES($1,$2,'','','R2',$3,now()),($4,$2,'','','R2',NULL,now())`, owner, sec, stream, other)
	exec(`INSERT INTO media.asset(id,object_key,mime_type,status,rights_status,provenance,updated_at)
 VALUES($1,$2,'audio/mpeg','active','cleared',jsonb_build_object('questionId',$3::text),now())`, asset, "bjt-staging/"+asset, other)
	defer exec("DELETE FROM media.asset WHERE id=$1", asset)
	actor := uuid.NewString()
	exec("INSERT INTO authz.admin_actor(id,email,display_name,updated_at) VALUES($1,$2,'R2',now())", actor, actor+"@example.test")
	defer exec("DELETE FROM authz.admin_actor WHERE id=$1", actor)
	defer exec("DELETE FROM ops.admin_audit_log WHERE actor_id=$1", actor)
	call := func(h http.HandlerFunc, path, body string) int {
		method := http.MethodPost
		if strings.HasPrefix(path, "question-bank/") {
			method = http.MethodPatch
		}
		req := httptest.NewRequest(method, "/api/admin/assessment/"+path, strings.NewReader(body)).WithContext(ctx)
		req.AddCookie(&http.Cookie{Name: "bjt_admin_session", Value: "test"})
		w := httptest.NewRecorder()
		authn.AdminGuard(r2Admin{actor: actor}, authn.GuardConfig{})(h).ServeHTTP(w, req)
		return w.Code
	}
	logger := slog.Default()
	patch := adminAssessmentQuestionBankPatchHandler(db, logger)
	tx, err := db.Begin(ctx)
	if err != nil {
		t.Fatal(err)
	}
	defer tx.Rollback(ctx)
	// A stale read would approve "other". Wait for the publisher's row lock and check again.
	if _, err = tx.Exec(ctx, `UPDATE media.asset SET provenance=jsonb_build_object('questionId',$2::text) WHERE id=$1`, asset, owner); err != nil {
		t.Fatal(err)
	}
	result := make(chan int, 1)
	go func() { result <- call(patch, "question-bank/"+other, fmt.Sprintf(`{"audioUrl":%q}`, stream)) }()
	for {
		select {
		case code := <-result:
			t.Fatalf("PATCH while publisher held asset lock returned %d, want lock wait", code)
		case <-time.After(10 * time.Millisecond):
			var blocked bool
			if err := tx.QueryRow(ctx, `SELECT EXISTS(SELECT 1 FROM pg_locks WHERE NOT granted AND pg_backend_pid()=ANY(pg_blocking_pids(pid)))`).Scan(&blocked); err != nil {
				t.Fatal(err)
			}
			if !blocked {
				continue
			}
		}
		break
	}
	if err = tx.Commit(ctx); err != nil {
		t.Fatal(err)
	}
	if got := <-result; got != 409 {
		t.Errorf("PATCH after lock = %d, want 409", got)
	}
	if got := call(patch, "question-bank/"+owner, fmt.Sprintf(`{"imageUrl":"https://example.test%s?x=1"}`, stream)); got != 409 {
		t.Errorf("wrong MIME PATCH = %d, want 409", got)
	}
	if got := call(adminAssessmentQuestionBankCreateHandler(db, logger), "question-bank", fmt.Sprintf(`{"sectionId":%q,"prompt":"a","explanationVi":"b","skillTag":"c","difficulty":"standard","audioUrl":%q}`, sec, stream)); got != 409 {
		t.Errorf("create = %d, want 409", got)
	}
	if got := call(adminAssessmentMockExamsDuplicateHandler(db, logger), "mock-exams/"+exam+"/duplicate", "{}"); got != 409 {
		t.Errorf("duplicate = %d, want 409", got)
	}
	if got := call(patch, "question-bank/"+owner, fmt.Sprintf(`{"audioUrl":%q}`, stream)); got != 200 {
		t.Errorf("owner PATCH = %d, want 200", got)
	}
	exec("UPDATE media.asset SET status='blocked' WHERE id=$1", asset)
	if got := call(patch, "question-bank/"+owner, fmt.Sprintf(`{"audioUrl":%q}`, stream)); got != 409 {
		t.Errorf("blocked PATCH = %d, want 409", got)
	}
	var count int
	if err := db.QueryRow(ctx, "SELECT count(*) FROM assessment.bjt_question WHERE $1 IN (audio_url,image_url)", stream).Scan(&count); err != nil || count != 1 {
		t.Fatalf("links = %d, %v, want 1", count, err)
	}
}
