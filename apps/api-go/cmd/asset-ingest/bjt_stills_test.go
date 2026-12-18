package main

import (
	"bytes"
	"context"
	"encoding/json"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/media"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
)

func TestBJT835J5StillOperator(t *testing.T) {
	dsn := os.Getenv("TEST_DATABASE_URL")
	if dsn == "" {
		t.Fatal("TEST_DATABASE_URL is required for the J5 media operator integration test")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 25*time.Second)
	defer cancel()
	db, e := pgxpool.New(ctx, dsn)
	if e != nil {
		t.Fatal(e)
	}
	defer db.Close()
	dir := t.TempDir()
	bin := filepath.Join(dir, "asset-ingest")
	if out, e := exec.Command("go", "build", "-o", bin, ".").CombinedOutput(); e != nil {
		t.Fatalf("build: %v %s", e, out)
	}
	const template = "3ca718ee-10db-42c6-b455-f1a10e78babf"
	const a = "f40e666c-01f2-461c-b8b5-c32e14f11f8d"
	const b = "899aae61-2377-44fe-800a-3a6238e93e18"
	const aAlt = "ビジネスシーンの写真：コンビニのレジ前。お客さんがお弁当を持って並んでいる。"
	const bAlt = "資料・グラフ：レストラン。メニュー表を読みながら注文する場面。"
	dbRun := func(q string, args ...any) {
		t.Helper()
		if _, e := db.Exec(ctx, q, args...); e != nil {
			t.Fatal(e)
		}
	}
	dbRun(`INSERT INTO assessment.bjt_mock_test(id,slug,title_vi,type,status,level,updated_at) VALUES($1,'bjt-j5-practice-v3','J5 operator fixture','practice','published','J5',now())`, template)
	defer db.Exec(context.Background(), `DELETE FROM assessment.bjt_mock_test WHERE id=$1`, template)
	items := []struct {
		id, code, prompt, scenario, alt string
		choices                         []string
	}{
		{a, "LC_SCENE", "コンビニの店員が「いらっしゃいませ」と言っています。お客さんはレジの前に立っています。", "コンビニのレジ前。お客さんがお弁当を持って並んでいる。", aAlt, []string{"お客さんが商品を棚に戻しています。", "お客さんが買い物をしようとしています。", "店員が休憩をしています。", "お客さんが店を出ようとしています。"}},
		{b, "LR_DOCUMENT", "レストランのメニューを見ています。「ランチセット：パスタ＋サラダ＋ドリンク　980円（11:00～14:00限定）」。午後3時に来たら、ランチセットは頼めますか。", "レストラン。メニュー表を読みながら注文する場面。", bAlt, []string{"はい、頼めます。", "いいえ、14時までなので頼めません。", "ドリンクだけ頼めます。", "980円追加で頼めます。"}},
	}
	for i, x := range items {
		var section string
		if e := db.QueryRow(ctx, `INSERT INTO assessment.bjt_test_section(test_id,code,title_vi,display_order) VALUES($1,$2,'Section',$3) RETURNING id`, template, x.code, i+1).Scan(&section); e != nil {
			t.Fatal(e)
		}
		dbRun(`INSERT INTO assessment.bjt_question(id,section_id,prompt,scenario,image_alt,explanation_vi,skill_tag,status,updated_at) VALUES($1,$2,$3,$4,$5,'keep explanation','fixture','published',now())`, x.id, section, x.prompt, x.scenario, x.alt)
		for k, choice := range x.choices {
			dbRun(`INSERT INTO assessment.bjt_question_option(question_id,option_key,text,is_correct) VALUES($1,$2,$3,$4)`, x.id, string(rune('A'+k)), choice, k == 1)
		}
	}
	defer db.Exec(context.Background(), `DELETE FROM media.asset WHERE provenance->>'releaseBatch'='j5-original-stills-v1'`)
	type report struct {
		Mode      string
		Changed   int
		Questions []struct{ ID, ImageURL string }
	}
	command := func(mode string) (report, string, error) {
		t.Helper()
		cmd := exec.Command(bin, "-bjt-stills", mode)
		cmd.Env = append(os.Environ(), "DATABASE_URL="+dsn, "MEDIA_BASE_PATH="+filepath.Join(dir, "media"))
		out, e := cmd.CombinedOutput()
		var r report
		if e == nil {
			e = json.Unmarshal(out, &r)
		}
		return r, string(out), e
	}
	assertMode := func(mode string, want int) report {
		t.Helper()
		r, out, e := command(mode)
		if e != nil || r.Mode != mode || r.Changed != want || len(r.Questions) != 2 {
			t.Fatalf("BJT835 exact two original stills operator must return %s (%d changes): %v %s", mode, want, e, out)
		}
		return r
	}
	assertMode("check", 0)
	if _, e := os.Stat(filepath.Join(dir, "media")); !os.IsNotExist(e) {
		t.Fatal("check created filesystem state")
	}
	dbRun(`UPDATE assessment.bjt_question_option SET text='changed' WHERE question_id=$1 AND option_key='D'`, b)
	if _, out, e := command("apply"); e == nil || !strings.Contains(out, "source content changed") {
		t.Fatalf("drift not refused: %v %s", e, out)
	}
	var n int
	if e := db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id IN ($1,$2) AND image_url IS NOT NULL`, a, b).Scan(&n); e != nil || n != 0 {
		t.Fatalf("failed batch changed images: %d %v", n, e)
	}
	dbRun(`UPDATE assessment.bjt_question_option SET text=$2 WHERE question_id=$1 AND option_key='D'`, b, items[1].choices[3])
	r := assertMode("apply", 2)
	assertMode("apply", 0)
	bucket, err := media.OpenBucket(filepath.Join(dir, "media"))
	if err != nil {
		t.Fatal(err)
	}
	defer media.CloseBucket(bucket)
	for _, x := range r.Questions {
		id := strings.TrimSuffix(strings.TrimPrefix(x.ImageURL, "/api/media/"), "/stream")
		data, e := os.ReadFile(filepath.Join(dir, "media", "bjt-practice", id))
		if e != nil || len(data) == 0 {
			t.Fatalf("missing immutable asset: %v", e)
		}
		registered, err := media.NewStore(db).GetAsset(ctx, id)
		if err != nil || registered == nil || !registered.IsPublicBJTPractice() || registered.ContentType != "image/webp" {
			t.Fatalf("asset unavailable to normal media serving: %+v %v", registered, err)
		}
		served, err := bucket.ReadAll(ctx, registered.StorageKey)
		if err != nil || !bytes.Equal(served, data) {
			t.Fatalf("file bucket did not serve the immutable bytes: %v", err)
		}
	}
	if e := db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id IN ($1,$2) AND explanation_vi='keep explanation' AND audio_url IS NULL AND audio_script IS NULL AND image_url IS NOT NULL`, a, b).Scan(&n); e != nil || n != 2 {
		t.Fatalf("non-image data changed: %d %v", n, e)
	}
	assertMode("undo", 2)
	assertMode("undo", 0)
	if e := db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE (id=$1 AND image_alt=$2 OR id=$3 AND image_alt=$4) AND image_url IS NULL`, a, aAlt, b, bAlt).Scan(&n); e != nil || n != 2 {
		t.Fatalf("undo failed to restore exact data: %d %v", n, e)
	}
}
