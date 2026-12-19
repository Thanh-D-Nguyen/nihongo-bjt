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

func TestJ5DocumentStillsOperator(t *testing.T) {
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
		{"d3c51ce9-b2a3-4090-85e6-6ed3888e7936", "スーパーのチラシを見ています。「本日限り！卵1パック98円（お一人様2パックまで）」。一人で3パック買えますか。", "スーパーのチラシを見ている場面。", "資料・グラフ：スーパーのチラシを見ている場面。", "B", []string{"はい、3パック買えます。", "いいえ、2パックまでです。", "いいえ、1パックだけです。", "今日は買えません。"}},
		{"8563e474-e997-4f0c-8e78-dbdc49415cad", "オフィス用プリンターの説明書を読んでいます。「使用方法：①電源を入れる ②用紙をセットする ③印刷部数を入力する ④印刷ボタンを押す」。用紙をセットした後、何をしますか。", "オフィス用プリンターの使用説明書。", "資料・グラフ：オフィス用プリンターの使用説明書。", "C", []string{"電源を切る。", "用紙を取り出す。", "印刷部数を入力する。", "印刷ボタンを押す。"}},
		{"8b1f8479-7862-4edb-be58-d567ca62889e", "アパートの掲示板に「ゴミの出し方：燃えるゴミ→月・木、燃えないゴミ→火、ペットボトル→水、朝8時までに出してください」と書いてあります。ペットボトルは何曜日に出しますか。", "アパートのゴミ置き場の掲示板。", "資料・グラフ：アパートのゴミ置き場の掲示板。", "C", []string{"月曜日。", "火曜日。", "水曜日。", "木曜日。"}},
	}
	var section string
	if e := db.QueryRow(ctx, `INSERT INTO assessment.bjt_test_section(test_id,code,title_vi,display_order) VALUES($1,'LR_DOCUMENT','Section',1) RETURNING id`, template).Scan(&section); e != nil {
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
	defer db.Exec(context.Background(), `DELETE FROM media.asset WHERE provenance->>'releaseBatch'='j5-original-documents-37-39-40-v1'`)
	type report struct {
		Mode      string
		Changed   int
		Questions []struct{ ID, ImageURL string }
	}
	command := func(mode string) (report, string, error) {
		t.Helper()
		cmd := exec.Command(bin, "-bjt-document-stills", mode)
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
			t.Fatalf("exact three J5 original document stills operator must return %s (%d changes): %v %s", mode, want, e, out)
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
