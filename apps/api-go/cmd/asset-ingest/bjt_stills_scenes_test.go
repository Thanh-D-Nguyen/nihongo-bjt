package main

import (
	"bytes"
	"context"
	"encoding/json"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/media"
)

func TestJ5SceneStillsOperator(t *testing.T) {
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
	dbRun := func(q string, args ...any) {
		t.Helper()
		if _, e := db.Exec(ctx, q, args...); e != nil {
			t.Fatal(e)
		}
	}
	dbRun(`INSERT INTO assessment.bjt_mock_test(id,slug,title_vi,type,status,level,updated_at) VALUES($1,'bjt-j5-practice-v3','J5 operator fixture','practice','published','J5',now())`, template)
	defer db.Exec(context.Background(), `DELETE FROM assessment.bjt_mock_test WHERE id=$1`, template)
	items := []struct {
		id, prompt, scenario, alt, correct string
		choices                            []string
	}{
		{"6f60fac4-8d96-416f-884f-545c79ae3e81", "レストランのウェイターが「ご注文はお決まりですか」と聞いています。お客さんはメニューを見ています。", "レストランのテーブル。お客さん2人がメニューを広げている。", "ビジネスシーンの写真：レストランのテーブル。お客さん2人がメニューを広げている。", "C", []string{"お客さんは食事が終わったところです。", "ウェイターが料理を運んでいます。", "お客さんはこれから注文するところです。", "お客さんがお会計をしています。"}},
		{"6e5b7bc0-ac7c-420c-ad69-6b922c9517de", "受付の人が「おはようございます。ご用件をお聞かせください」と言っています。訪問者がカバンを持って立っています。", "会社の受付ロビー。朝の時間帯。", "ビジネスシーンの写真：会社の受付ロビー。朝の時間帯。", "C", []string{"訪問者が帰ろうとしています。", "受付の人が退勤しています。", "訪問者が会社を訪れたところです。", "受付が閉まっています。"}},
		{"f94db567-f99b-4e35-8dbe-b2189edcece6", "宅配便のドライバーが「こちらにサインをお願いします」と言っています。受け取る人がペンを持っています。", "マンションの玄関前。宅配便の荷物が1つ。", "ビジネスシーンの写真：マンションの玄関前。宅配便の荷物が1つ。", "B", []string{"ドライバーが荷物を集荷しています。", "荷物の受け取りのサインを求めています。", "ドライバーが道を聞いています。", "荷物を返送しています。"}},
	}
	var section string
	if e := db.QueryRow(ctx, `INSERT INTO assessment.bjt_test_section(test_id,code,title_vi,display_order) VALUES($1,'LC_SCENE','Section',1) RETURNING id`, template).Scan(&section); e != nil {
		t.Fatal(e)
	}
	var ids []string
	for _, x := range items {
		ids = append(ids, x.id)
		dbRun(`INSERT INTO assessment.bjt_question(id,section_id,prompt,scenario,image_alt,explanation_vi,skill_tag,status,updated_at) VALUES($1,$2,$3,$4,$5,'keep explanation','fixture','published',now())`, x.id, section, x.prompt, x.scenario, x.alt)
		for k, choice := range x.choices {
			key := string(rune('A' + k))
			dbRun(`INSERT INTO assessment.bjt_question_option(question_id,option_key,text,is_correct) VALUES($1,$2,$3,$4)`, x.id, key, choice, key == x.correct)
		}
	}
	defer db.Exec(context.Background(), `DELETE FROM media.asset WHERE provenance->>'releaseBatch'='j5-original-scenes-02-03-07-v1'`)
	type report struct {
		Mode      string
		Changed   int
		Questions []struct{ ID, ImageURL string }
	}
	command := func(mode string) (report, string, error) {
		t.Helper()
		cmd := exec.Command(bin, "-bjt-scene-stills", mode)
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
		if e != nil || r.Mode != mode || r.Changed != want || len(r.Questions) != 3 {
			t.Fatalf("exact three J5 original scene stills operator must return %s (%d changes): %v %s", mode, want, e, out)
		}
		return r
	}
	assertMode("check", 0)
	if _, e := os.Stat(filepath.Join(dir, "media")); !os.IsNotExist(e) {
		t.Fatal("check created filesystem state")
	}
	dbRun(`UPDATE assessment.bjt_question_option SET text='changed' WHERE question_id=$1 AND option_key='D'`, items[2].id)
	if _, out, e := command("apply"); e == nil || !strings.Contains(out, "source content changed") {
		t.Fatalf("drift not refused: %v %s", e, out)
	}
	var n int
	if e := db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id::text = ANY($1) AND image_url IS NOT NULL`, ids).Scan(&n); e != nil || n != 0 {
		t.Fatalf("failed batch changed images: %d %v", n, e)
	}
	dbRun(`UPDATE assessment.bjt_question_option SET text=$2 WHERE question_id=$1 AND option_key='D'`, items[2].id, items[2].choices[3])
	r := assertMode("apply", 3)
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
	if e := db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id::text = ANY($1) AND explanation_vi='keep explanation' AND audio_url IS NULL AND audio_script IS NULL AND image_url IS NOT NULL`, ids).Scan(&n); e != nil || n != 3 {
		t.Fatalf("non-image data changed: %d %v", n, e)
	}
	assertMode("undo", 3)
	assertMode("undo", 0)
	for _, x := range items {
		if e := db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id=$1 AND image_alt=$2 AND image_url IS NULL`, x.id, x.alt).Scan(&n); e != nil || n != 1 {
			t.Fatalf("undo failed to restore exact data: %d %v", n, e)
		}
	}
}
