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

func TestJ5VisualStillsOperator(t *testing.T) {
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
		id, section, prompt, scenario, alt, correct string
		choices                                     []string
	}{
		{"1c1d4e8f-37a9-480a-a953-96e76a05b9ff", "LC_SCENE", "ホテルのフロントで「チェックインですか」とスタッフが聞いています。お客さんがスーツケースを持っています。", "ホテルのフロントデスク。夕方。", "ビジネスシーンの写真：ホテルのフロントデスク。夕方。", "B", []string{"お客さんがチェックアウトしています。", "お客さんがホテルに到着したところです。", "スタッフが掃除をしています。", "お客さんがレストランを探しています。"}},
		{"df8e9eb4-6cbb-415c-980b-6248106224b0", "LC_SCENE", "バスのドライバーが「次は○○駅前です。お降りの方はボタンを押してください」と言っています。", "路線バスの車内。乗客が数人座っている。", "ビジネスシーンの写真：路線バスの車内。乗客が数人座っている。", "B", []string{"バスが終点に着きました。", "次の停留所の案内をしています。", "バスが故障しました。", "ドライバーが道を間違えてしまいました。"}},
		{"87b2f7e7-111f-4e43-9ce3-b0dee04cc5a7", "LC_SCENE", "郵便局の窓口で「この荷物は速達でよろしいですか」と聞いています。お客さんが小さな箱を出しています。", "郵便局の窓口。", "ビジネスシーンの写真：郵便局の窓口。", "B", []string{"お客さんが手紙を受け取っています。", "荷物の送り方を確認しています。", "窓口が閉まっています。", "お客さんが切手を買っています。"}},
		{"65683ab5-7e08-4e8b-96f1-d4db5b8865d5", "LC_SCENE", "ドラッグストアのスタッフが「ポイントカードはお持ちですか」と聞いています。お客さんが財布を開けています。", "ドラッグストアのレジ。", "ビジネスシーンの写真：ドラッグストアのレジ。", "A", []string{"スタッフがポイントカードについて聞いています。", "お客さんが風邪の薬についてスタッフに相談しています。", "スタッフが商品を説明しています。", "お客さんが返品しています。"}},
		{"a771fec1-91eb-4936-9240-0552140b0eee", "LC_SCENE", "駅の改札で駅員が「このきっぷは期限が切れています」と言っています。お客さんが困った顔をしています。", "駅の改札口。お客さんがきっぷを持っている。", "ビジネスシーンの写真：駅の改札口。お客さんがきっぷを持っている。", "A", []string{"お客さんのきっぷに問題があります。", "改札機が故障して、動かなくなっています。", "駅員がきっぷを販売しています。", "お客さんが定期券を更新しています。"}},
		{"2591b617-5738-4bd5-95f9-14c6ef040a68", "LR_SITUATION", "コンビニの入口に「アルバイト募集　時給1,050円　週3日～OK」と書いてあります。この紙は何を知らせていますか。", "コンビニの入口に貼り紙がある。通りがかりの人が見ている。", "ビジネスシーンの写真：コンビニの入口に貼り紙がある。通りがかりの人が見ている。", "B", []string{"新商品の案内。", "アルバイトを募集している。", "営業時間の変更。", "店が来週から休みになるお知らせ。"}},
		{"2b897245-766a-413b-98e9-137d04ac23fd", "LR_SITUATION", "エレベーターに「定員10名　最大積載量650kg」と書いてあります。今8人乗っています。あと何人乗れますか。", "オフィスビルのエレベーター内。", "ビジネスシーンの写真：オフィスビルのエレベーター内。", "C", []string{"あと5人。", "あと3人。", "あと2人。", "もう乗れない。"}},
		{"0f8b443c-5388-44a2-9ec3-7bacd75cb6aa", "LR_SITUATION", "店の入口に「本日定休日」と書いてあります。お客さんが来ました。どうしますか。", "飲食店の前。看板が出ている。", "ビジネスシーンの写真：飲食店の前。看板が出ている。", "B", []string{"中に入って待つ。", "今日は休みなので、別の日に来る。", "裏口から入る。", "店に電話をかけて、ドアを開けてもらう。"}},
		{"b3ec820a-7899-4728-8447-059e9e6a9d85", "LR_SITUATION", "駅の時刻表を見ています。「平日　始発5:12　終電23:45」「土日祝　始発5:30　終電23:15」。日曜日の終電は何時ですか。", "駅のホームに時刻表が掲示されている。", "ビジネスシーンの写真：駅のホームに時刻表が掲示されている。", "D", []string{"23:45", "5:30", "5:12", "23:15"}},
		{"ff701a4a-8f59-4a54-9dc5-9a37c9d5d2b0", "LR_SITUATION", "病院の受付に「診察受付時間　午前8:30～12:00　午後1:30～5:00　水曜午後・日曜・祝日は休診」と書いてあります。水曜日の午後に行けますか。", "病院の入口。受付時間の案内板。", "ビジネスシーンの写真：病院の入口。受付時間の案内板。", "B", []string{"水曜日も午後1:30から5:00まで行ける。", "水曜日の午後は休みなので行けない。", "午後5時まで行ける。", "水曜日は一日中休み。"}},
	}
	sections := make(map[string]string)
	for i, code := range []string{"LC_SCENE", "LR_SITUATION"} {
		var id string
		if e := db.QueryRow(ctx, `INSERT INTO assessment.bjt_test_section(test_id,code,title_vi,display_order) VALUES($1,$2,'Section',$3) RETURNING id`, template, code, i+1).Scan(&id); e != nil {
			t.Fatal(e)
		}
		sections[code] = id
	}
	var ids []string
	for _, x := range items {
		ids = append(ids, x.id)
		dbRun(`INSERT INTO assessment.bjt_question(id,section_id,prompt,scenario,image_alt,explanation_vi,skill_tag,status,updated_at) VALUES($1,$2,$3,$4,$5,'keep explanation','fixture','published',now())`, x.id, sections[x.section], x.prompt, x.scenario, x.alt)
		for k, choice := range x.choices {
			key := string(rune('A' + k))
			dbRun(`INSERT INTO assessment.bjt_question_option(question_id,option_key,text,is_correct) VALUES($1,$2,$3,$4)`, x.id, key, choice, key == x.correct)
		}
	}
	defer db.Exec(context.Background(), `DELETE FROM media.asset WHERE provenance->>'releaseBatch'='j5-original-visuals-05-09-12-31-35-v1'`)
	type report struct {
		Mode      string
		Changed   int
		Questions []struct{ ID, ImageURL string }
	}
	command := func(mode string) (report, string, error) {
		t.Helper()
		cmd := exec.Command(bin, "-bjt-visual-stills", mode)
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
		if e != nil || r.Mode != mode || r.Changed != want || len(r.Questions) != 10 {
			t.Fatalf("exact ten J5 original visuals operator must return %s (%d changes): %v %s", mode, want, e, out)
		}
		return r
	}
	assertMode("check", 0)
	if _, e := os.Stat(filepath.Join(dir, "media")); !os.IsNotExist(e) {
		t.Fatal("check created filesystem state")
	}
	dbRun(`UPDATE assessment.bjt_question_option SET text='changed' WHERE question_id=$1 AND option_key='D'`, items[9].id)
	if _, out, e := command("apply"); e == nil || !strings.Contains(out, "source content changed") {
		t.Fatalf("drift not refused: %v %s", e, out)
	}
	var n int
	if e := db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id::text = ANY($1) AND image_url IS NOT NULL`, ids).Scan(&n); e != nil || n != 0 {
		t.Fatalf("failed batch changed images: %d %v", n, e)
	}
	dbRun(`UPDATE assessment.bjt_question_option SET text=$2 WHERE question_id=$1 AND option_key='D'`, items[9].id, items[9].choices[3])
	last := items[9].id
	dbRun(`UPDATE assessment.bjt_question SET image_url='' WHERE id=$1`, last)
	if _, out, e := command("apply"); e == nil || !strings.Contains(out, "existing illustration or alt differs") {
		t.Fatalf("empty URL is not the required pending NULL: %v %s", e, out)
	}
	if e := db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id::text = ANY($1) AND image_url IS NOT NULL`, ids).Scan(&n); e != nil || n != 1 {
		t.Fatalf("empty-URL conflict changed other questions: %d %v", n, e)
	}
	if e := db.QueryRow(ctx, `SELECT count(*) FROM media.asset WHERE provenance->>'releaseBatch'=$1`, "j5-original-visuals-05-09-12-31-35-v1").Scan(&n); e != nil || n != 0 {
		t.Fatalf("conflicting batch registered any assets: %d %v", n, e)
	}
	if _, e := os.Stat(filepath.Join(dir, "media")); !os.IsNotExist(e) {
		t.Fatal("conflicting batch created filesystem state")
	}
	dbRun(`UPDATE assessment.bjt_question SET image_url=NULL WHERE id=$1`, last)
	r := assertMode("apply", 10)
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
	if e := db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id::text = ANY($1) AND explanation_vi='keep explanation' AND audio_url IS NULL AND audio_script IS NULL AND image_url IS NOT NULL`, ids).Scan(&n); e != nil || n != 10 {
		t.Fatalf("non-image data changed: %d %v", n, e)
	}
	assertMode("undo", 10)
	assertMode("undo", 0)
	for _, x := range items {
		if e := db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id=$1 AND image_alt=$2 AND image_url IS NULL`, x.id, x.alt).Scan(&n); e != nil || n != 1 {
			t.Fatalf("undo failed to restore exact data: %d %v", n, e)
		}
	}
}
