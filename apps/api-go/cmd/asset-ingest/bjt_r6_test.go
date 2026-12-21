package main

import (
	"context"
	"errors"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgconn"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/authz"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/httpserver"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/media"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/session"
)

func TestBJTR6OutsideStreams(t *testing.T) {
	b := newR2Batch(t)
	ctx := context.Background()
	x := b.p.Items[0]
	stream := "/api/media/" + x.ID + "/stream"
	set := func(audio, image any) {
		t.Helper()
		if _, err := b.db.Exec(ctx, "UPDATE assessment.bjt_question SET audio_url=$2,image_url=$3 WHERE id=$1", b.outside, audio, image); err != nil {
			t.Fatal(err)
		}
	}
	for _, tc := range []struct {
		name         string
		audio, image any
	}{
		{"query", stream + "?v=1", nil},
		{"uppercase", "/api/media/" + strings.ToUpper(x.ID) + "/stream", nil},
		{"absolute", "https://example.test" + stream, nil},
		{"fragment", nil, stream + "#t=1"},
		{"trailing slash", stream + "/", nil},
		{"double slash", nil, strings.Replace(stream, "media/", "media//", 1)},
		{"compound slash", "//api//media/" + x.ID + "/stream?v=1", nil},
	} {
		t.Run(tc.name, func(t *testing.T) {
			set(tc.audio, tc.image)
			b.run(t, "publish-dry-run", b.pub, 0, b.outside)
		})
	}
	for _, alias := range []string{stream + "?v=1", "/api/media/" + strings.ToUpper(x.ID) + "/stream"} {
		set(alias, nil)
		b.run(t, "publish", b.pub, 0, b.outside)
		b.run(t, "undo", b.stage, 0, x.ID)
	}
	var staged int
	if err := b.db.QueryRow(ctx, "SELECT count(*) FROM media.asset WHERE provenance->>'manifest'=$1 AND status='blocked' AND NOT provenance ? 'publication'", b.p.ManifestSHA).Scan(&staged); err != nil || staged != len(b.p.Items) {
		t.Fatalf("staged after rejected publish and undo = %d, %v, want %d", staged, err, len(b.p.Items))
	}
}

func TestBJTR6FinalCheck(t *testing.T) {
	b := newR2Batch(t)
	n, err := withBJTTransaction(b.p, "publish", func(ctx context.Context, tx pgx.Tx, dir string) (int, error) {
		interleave := &r2Interleave{tx, func() error {
			_, err := b.db.Exec(ctx, "UPDATE assessment.bjt_question SET image_url=$2 WHERE id=$1", b.outside, "/api/media/"+strings.ToUpper(b.p.Items[504].ID)+"/stream?v=1")
			return err
		}}
		return bindBundle(ctx, interleave, dir, b.pub, "publish", b.p, &publishCounts{})
	})
	if err == nil || !strings.Contains(err.Error(), b.outside) || n != 0 {
		t.Fatalf("publish after concurrent alias = %d, %v, want outside conflict", n, err)
	}
}

func TestBJTR6LinkGuard(t *testing.T) {
	b := newR2Batch(t)
	b.run(t, "publish", b.pub, 2348, "")
	ctx := context.Background()
	x := b.p.Items[0]
	stream := "/api/media/" + x.ID + "/stream"
	check := func(link string) {
		t.Helper()
		tx, err := b.db.Begin(ctx)
		if err != nil {
			t.Fatal(err)
		}
		defer tx.Rollback(ctx)
		if err := media.LockQuestionLink(ctx, tx, x.QuestionID, x.MIME, &link); !errors.Is(err, media.ErrQuestionLink) {
			t.Errorf("LockQuestionLink(%q) = %v, want stream conflict", link, err)
		}
	}
	check(stream + "?v=1")
	check("//api//media/" + x.ID + "/stream")
	if _, err := b.db.Exec(ctx, "UPDATE assessment.bjt_question SET image_url=$2 WHERE id=$1", b.outside, "https://example.test/api/media/"+strings.ToUpper(x.ID)+"/stream/#t=1"); err != nil {
		t.Fatal(err)
	}
	check(stream)
	// A legacy note can coexist with the exact mapping, but cannot replace it.
	if _, err := b.db.Exec(ctx, `UPDATE media.asset SET provenance=(provenance-'questionId') || '{"note":"review"}' WHERE id=$1`, x.ID); err != nil {
		t.Fatal(err)
	}
	b.run(t, "publish-rollback", b.pub, 0, "inconsistent staged mapping")
	if _, err := b.db.Exec(ctx, `UPDATE media.asset SET provenance=provenance||$2::jsonb WHERE id=$1`, x.ID, x.Provenance); err != nil {
		t.Fatal(err)
	}
	b.run(t, "publish-rollback", b.pub, 2348, "")
	var note string
	if err := b.db.QueryRow(ctx, `SELECT provenance->>'note' FROM media.asset WHERE id=$1 AND status='blocked'`, x.ID).Scan(&note); err != nil || note != "review" {
		t.Errorf("rollback legacy note = %q, %v, want review", note, err)
	}
}

func TestBJTR6MetadataRollback(t *testing.T) {
	for _, tc := range []struct {
		name, body string
		want       int
		source     any
	}{
		{"empty source", `"sourceUrl":""`, http.StatusOK, ""},
		{"replace", `"provenance":{"note":"review"}`, http.StatusConflict, nil},
		{"extend", "", http.StatusConflict, nil},
		{"edited source", `"sourceUrl":"https://example.test/edit"`, http.StatusOK, "https://example.test/edit"},
	} {
		t.Run(tc.name, func(t *testing.T) {
			b := newR2Batch(t)
			b.run(t, "publish", b.pub, 2348, "")
			ctx := context.Background()
			id := b.p.Items[504].ID
			t.Cleanup(func() {
				if _, err := b.db.Exec(ctx, "DELETE FROM media.asset WHERE id=$1", id); err != nil {
					t.Error(err)
				}
			})
			body := tc.body
			if body == "" {
				var extended string
				if err := b.db.QueryRow(ctx, `SELECT (provenance || '{"note":"review"}')::text FROM media.asset WHERE id=$1`, id).Scan(&extended); err != nil {
					t.Fatal(err)
				}
				body = `"provenance":` + extended
			}
			got := patchBJTMetadata(t, b, id, body)
			if got.Code != tc.want {
				t.Errorf("metadata PATCH(%s) = %d %s, want %d", tc.name, got.Code, got.Body, tc.want)
			}
			b.run(t, "publish-rollback", b.pub, 2348, "")
			b.run(t, "publish-rollback", b.pub, 0, "")
			var valid bool
			if err := b.db.QueryRow(ctx, `SELECT status='blocked' AND (source_url IS NOT DISTINCT FROM $2) AND (provenance-'stage'-'publication')=$3::jsonb FROM media.asset WHERE id=$1`, id, tc.source, b.p.Items[504].Provenance).Scan(&valid); err != nil || !valid {
				t.Errorf("rollback(%s) metadata preserved = %t, %v, want true", tc.name, valid, err)
			}
		})
	}
}

func patchBJTMetadata(t *testing.T, b *r2Batch, id, body string) *httptest.ResponseRecorder {
	t.Helper()
	ctx := context.Background()
	actor := uuid.NewString()
	exec := func(query string) {
		t.Helper()
		if _, err := b.db.Exec(ctx, query, actor); err != nil {
			t.Fatal(err)
		}
	}
	exec(`INSERT INTO authz.admin_actor(id,email,display_name,status,updated_at) VALUES($1::uuid,$1::uuid::text||'@example.test','R6','active',now())`)
	t.Cleanup(func() {
		exec("DELETE FROM ops.admin_audit_log WHERE actor_id=$1")
		exec("DELETE FROM authz.admin_actor WHERE id=$1")
		exec("DELETE FROM authz.admin_role WHERE id=$1")
		exec("DELETE FROM authz.admin_permission WHERE id=$1")
	})
	exec(`INSERT INTO authz.admin_permission(id,code) VALUES($1,'admin.content.write') ON CONFLICT(code) DO NOTHING`)
	exec(`INSERT INTO authz.admin_role(id,code,name) VALUES($1::uuid,$1::uuid::text,'R6')`)
	exec(`INSERT INTO authz.admin_role_permission(role_id,permission_id) SELECT $1,id FROM authz.admin_permission WHERE code='admin.content.write'`)
	exec(`INSERT INTO authz.admin_actor_role(actor_id,role_id) VALUES($1,$1)`)
	sessions := session.NewStore(b.db)
	token, err := sessions.CreateAdminSession(ctx, actor, "", "", time.Now().Add(time.Hour))
	if err != nil {
		t.Fatal(err)
	}
	const origin = "http://localhost:3000"
	router := httpserver.NewRouter(httpserver.Dependencies{DBPool: b.db, SessionStore: sessions, RBACStore: authz.NewStore(b.db), Config: &config.Config{CORSOrigins: []string{origin}}, Logger: slog.Default()})
	req := httptest.NewRequest(http.MethodPatch, "/api/admin/media/"+id+"/metadata", strings.NewReader(`{"reason":"R6 review",`+body+`}`))
	req.Header.Set("Origin", origin)
	req.Header.Set("Content-Type", "application/json")
	req.AddCookie(&http.Cookie{Name: "bjt_admin_session", Value: token})
	w := httptest.NewRecorder()
	router.ServeHTTP(w, req)
	return w
}

// A direct SQL writer cannot commit a new link between the last scan and commit.
func TestBJTR6AfterFinalScan(t *testing.T) {
	b := newR2Batch(t)
	ctx := context.Background()
	tx, err := b.db.Begin(ctx)
	if err != nil {
		t.Fatal(err)
	}
	defer tx.Rollback(ctx)
	if _, err := bindBundle(ctx, tx, b.root+"/"+stageFolder, b.pub, "publish", b.p, &publishCounts{}); err != nil {
		t.Fatal(err)
	}
	writer, err := b.db.Begin(ctx)
	if err != nil {
		t.Fatal(err)
	}
	defer writer.Rollback(ctx)
	if _, err := writer.Exec(ctx, "SET LOCAL lock_timeout='200ms'"); err != nil {
		t.Fatal(err)
	}
	_, err = writer.Exec(ctx, "UPDATE assessment.bjt_question SET audio_url=$2 WHERE id=$1", b.outside, "/api/media/"+b.p.Items[0].ID+"/stream?v=1")
	var pgErr *pgconn.PgError
	if !errors.As(err, &pgErr) || pgErr.Code != "55P03" {
		t.Errorf("outside writer after final scan = %v, want lock timeout", err)
	}
}
