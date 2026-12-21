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

func TestJ4VisualStillsOperator(t *testing.T) {
	dsn := os.Getenv("TEST_DATABASE_URL")
	if dsn == "" {
		t.Fatal("TEST_DATABASE_URL is required for the J4 media operator integration test")
	}
	// This fixture starts multiple bounded CLI subprocesses against all sixteen images.
	ctx, cancel := context.WithTimeout(context.Background(), 120*time.Second)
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
	const template = "1dcfa5ef-76eb-445a-9019-f8289204f426"
	dbRun := func(q string, args ...any) {
		t.Helper()
		if _, e := db.Exec(ctx, q, args...); e != nil {
			t.Fatal(e)
		}
	}
	dbRun(`INSERT INTO assessment.bjt_mock_test(id,slug,title_vi,type,status,level,updated_at) VALUES($1,'bjt-j4-practice-v3','J4 operator fixture','practice','published','J4',now())`, template)
	defer db.Exec(context.Background(), `DELETE FROM assessment.bjt_mock_test WHERE id=$1`, template)
	items := []struct {
		id, section, prompt, scenario, alt, correct string
		choices                                     []string
	}{
		{"53be3eeb-0c74-4fae-b5ff-bf92dbcf6ef8", "LC_SCENE", "コピー室で社員がコピー機の前に立って、紙を入れています。隣の社員が「裏表逆ですよ」と言っています。", "オフィスのコピー室。", "ビジネスシーンの写真：オフィスのコピー室。", "B", []string{"コピー機が故障しています。", "紙の向きが間違っています。", "コピー用紙がなくなりました。", "社員がコピーを取り消しています。"}},
		{"4cd710a0-7f43-4cb5-8757-08a41d19877e", "LC_SCENE", "上司がホワイトボードの前に立って、グラフを指さしながら「先月の売上はこのとおりです」と説明しています。", "会議室。5人ほどの社員が座って聞いている。", "ビジネスシーンの写真：会議室。5人ほどの社員が座って聞いている。", "B", []string{"上司が質問に答えています。", "上司が売上について説明しています。", "上司が新商品を紹介しています。", "上司が部下を注意しています。"}},
		{"30b56f4f-7361-449b-84ed-ce0ac1565ba3", "LC_SCENE", "社員が自分のパソコンの画面を見ながら、隣の同僚に「このメールの宛先、これで合ってますか」と確認しています。", "オフィスのデスク。メール作成画面が開いている。", "ビジネスシーンの写真：オフィスのデスク。メール作成画面が開いている。", "B", []string{"メールを受信しています。", "メールの送り先を確認しています。", "パソコンが故障しています。", "同僚にメールを転送しています。"}},
		{"8c68b7cc-f74d-4af9-97b4-2a2ec67e1861", "LC_SCENE", "社員が「すみません、プロジェクターが映らないのですが」と電話で話しています。会議室にはプロジェクターとスクリーンがあります。", "会議室。会議が始まる直前。", "ビジネスシーンの写真：会議室。会議が始まる直前。", "B", []string{"会議が終わって、プロジェクターを片付けています。", "プロジェクターの故障を報告しています。", "新しいプロジェクターを注文しています。", "プレゼンの練習をしています。"}},
		{"decda669-94ac-4eee-a426-a9f539092b73", "LR_SITUATION", "オフィスのドアに「会議中　関係者以外立入禁止」と書いてあります。今、中に入ってもいいですか。", "会議室のドア。中から話し声が聞こえる。", "ビジネスシーンの写真：会議室のドア。中から話し声が聞こえる。", "B", []string{"ドアをノックすれば誰でも入れる。", "関係者でなければ入れない。", "誰でも入れる。", "5分後に入れる。"}},
		{"c12f9086-431b-43e1-9bd2-093931525f93", "LR_SITUATION", "社内掲示板に「歓迎会のお知らせ　日時：4月5日（金）19:00～　場所：駅前の居酒屋「さくら」　会費：3,000円　参加希望は4月1日までに佐藤まで」とあります。参加するにはどうしますか。", "社内掲示板を見ている。", "ビジネスシーンの写真：社内掲示板を見ている。", "B", []string{"当日、直接行く。", "4月1日までに佐藤さんに連絡する。", "3,000円を先に払う。", "4月5日に居酒屋「さくら」に電話して予約する。"}},
		{"b66396bf-6edc-4da6-8dab-13525c1bbbff", "LR_SITUATION", "社内メールに「来週から空調の設定温度を28度にします。暑い場合は卓上扇風機の使用を許可します」と書いてあります。暑いときはどうしますか。", "社内メールを読んでいる。", "ビジネスシーンの写真：社内メールを読んでいる。", "B", []string{"エアコンの温度を下げる。", "卓上扇風機を使う。", "窓を開ける。", "上司に相談する。"}},
		{"698b82ad-4741-4d61-b079-9ef2b688edcf", "LR_SITUATION", "名刺に「営業部　主任　田中太郎」と書いてあります。田中さんの役職は何ですか。", "名刺交換の場面。", "ビジネスシーンの写真：名刺交換の場面。", "C", []string{"部長。", "課長。", "主任。", "係長。"}},
		{"307a56ed-c460-4516-b8fd-5cf5d24b2787", "LR_SITUATION", "オフィスの壁に避難経路図が貼ってあります。「火災時は階段を使用してください。エレベーターは使わないでください。集合場所は正面玄関前です」。火事のとき、どこに集まりますか。", "オフィスの壁。避難経路図を見ている。", "ビジネスシーンの写真：オフィスの壁。避難経路図を見ている。", "C", []string{"エレベーターの前。", "屋上。", "正面玄関前。", "自分のデスク。"}},
		{"f173236d-a6c3-4485-909e-260ddf59b784", "LR_DOCUMENT", "社内の座席表を見ています。「1列目：受付、2列目：営業部、3列目：経理部、4列目：人事部」。経理部のフロアに行きたいとき、何列目に行きますか。", "オフィスフロアの座席表。", "資料・グラフ：オフィスフロアの座席表。", "C", []string{"1列目。", "2列目。", "3列目。", "4列目。"}},
		{"c70b6a74-10a4-4c62-a79f-db19dcabac94", "LR_DOCUMENT", "給与明細を見ています。「基本給200,000円、残業手当15,000円、通勤手当10,000円、控除合計35,000円、差引支給額190,000円」。手取り額はいくらですか。", "給与明細書を確認している。", "資料・グラフ：給与明細書を確認している。", "C", []string{"200,000円。", "225,000円。", "190,000円。", "215,000円。"}},
		{"60a45e1a-b817-43ee-bbf0-b2600e0e1128", "LR_DOCUMENT", "社内の健康診断の案内を見ています。「日時：5月20日・21日　場所：3階会議室B　予約制（1人30分）　前日の夜9時以降は飲食禁止」。健康診断の前日、何に気をつけますか。", "健康診断の案内ポスター。", "資料・グラフ：健康診断の案内ポスター。", "B", []string{"夜9時までに寝て、朝ごはんをたくさん食べる。", "夜9時以降は何も食べたり飲んだりしない。", "運動をする。", "薬を飲む。"}},
		{"4020d089-b937-48a7-866e-f788e2c39d7a", "LR_INTEGRATED", "営業の人が見積書を見せながら話しています。「商品A：10個×500円＝5,000円、商品B：5個×1,000円＝5,000円、送料500円、合計10,500円です。10,000円以上で送料無料なので、送料はかかりません」。支払い額はいくらですか。", "取引先と見積書を確認中。", "資料・グラフ：取引先と見積書を確認中。", "B", []string{"10,500円。", "10,000円。", "5,000円。", "11,000円。"}},
		{"beee0978-c469-40b3-b163-167729129ae8", "LR_INTEGRATED", "旅行会社のパンフレットを見ながら説明を聞いています。「Aプラン：1泊2食付き25,000円、Bプラン：1泊朝食のみ18,000円、Cプラン：素泊まり12,000円。お子様は全プラン半額です」。大人2人と子供1人でBプランの場合、合計いくらですか。", "旅行の予約相談。パンフレットを見ている。", "資料・グラフ：旅行の予約相談。パンフレットを見ている。", "B", []string{"54,000円。", "45,000円。", "36,000円。", "27,000円。"}},
		{"50a66659-4401-443d-9dce-d103209af1dd", "LR_INTEGRATED", "社内研修のスケジュールを見ながら説明を聞いています。「9:00 受付、9:30 オリエンテーション、10:00 ビジネスマナー講座、12:00 昼食、13:00 グループワーク、15:00 発表、16:00 閉会」。グループワークは何時間ですか。", "研修のスケジュール表を配布されて説明を聞いている。", "資料・グラフ：研修のスケジュール表を配布されて説明を聞いている。", "B", []string{"1時間。", "2時間。", "3時間。", "30分。"}},
		{"f69cc6ab-cee6-4f7d-b0b8-69cb4681dfdf", "LR_INTEGRATED", "電器店のチラシを見ながら店員が説明しています。「このエアコンは通常価格98,000円ですが、今週末限定で20%オフです。さらに古いエアコンの下取りで5,000円引きになります」。下取りありで買うといくらですか。", "電器店でエアコンを検討中。チラシを持っている。", "資料・グラフ：電器店でエアコンを検討中。チラシを持っている。", "B", []string{"78,400円。", "73,400円。", "93,000円。", "74,200円。"}},
	}
	sections := make(map[string]string)
	for i, code := range []string{"LC_SCENE", "LR_SITUATION", "LR_DOCUMENT", "LR_INTEGRATED"} {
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
	defer db.Exec(context.Background(), `DELETE FROM media.asset WHERE provenance->>'releaseBatch'='j4-original-visuals-bjt843-v1'`)
	type report struct {
		Mode      string
		Changed   int
		Questions []struct{ ID, ImageURL string }
	}
	command := func(mode string) (report, string, error) {
		t.Helper()
		cmd := exec.Command(bin, "-bjt-j4-visual-stills", mode)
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
		if e != nil || r.Mode != mode || r.Changed != want || len(r.Questions) != 16 {
			t.Fatalf("exact sixteen J4 original visuals operator must return %s (%d changes): %v %s", mode, want, e, out)
		}
		return r
	}
	assertMode("check", 0)
	// Even the expected IDs, source text, and old media state are not sufficient on a non-practice form.
	dbRun(`UPDATE assessment.bjt_mock_test SET type='official' WHERE id=$1`, template)
	if _, out, e := command("apply"); e == nil || !strings.Contains(out, "expected published free J4 practice target") {
		t.Fatalf("non-practice target not refused: %v %s", e, out)
	}
	dbRun(`UPDATE assessment.bjt_mock_test SET type='practice' WHERE id=$1`, template)
	dbRun(`UPDATE assessment.bjt_mock_test SET level='J5' WHERE id=$1`, template)
	if _, out, e := command("apply"); e == nil || !strings.Contains(out, "expected published free J4 practice target") {
		t.Fatalf("wrong practice level not refused: %v %s", e, out)
	}
	dbRun(`UPDATE assessment.bjt_mock_test SET level='J4' WHERE id=$1`, template)
	if _, e := os.Stat(filepath.Join(dir, "media")); !os.IsNotExist(e) {
		t.Fatal("check created filesystem state")
	}
	dbRun(`UPDATE assessment.bjt_question_option SET text='changed' WHERE question_id=$1 AND option_key='D'`, items[15].id)
	if _, out, e := command("apply"); e == nil || !strings.Contains(out, "source content changed") {
		t.Fatalf("drift not refused: %v %s", e, out)
	}
	var n int
	if e := db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id::text = ANY($1) AND image_url IS NOT NULL`, ids).Scan(&n); e != nil || n != 0 {
		t.Fatalf("failed batch changed images: %d %v", n, e)
	}
	dbRun(`UPDATE assessment.bjt_question_option SET text=$2 WHERE question_id=$1 AND option_key='D'`, items[15].id, items[15].choices[3])
	last := items[15].id
	dbRun(`UPDATE assessment.bjt_question SET image_url='' WHERE id=$1`, last)
	if _, out, e := command("apply"); e == nil || !strings.Contains(out, "existing illustration or alt differs") {
		t.Fatalf("empty URL is not the required pending NULL: %v %s", e, out)
	}
	if e := db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id::text = ANY($1) AND image_url IS NOT NULL`, ids).Scan(&n); e != nil || n != 1 {
		t.Fatalf("empty-URL conflict changed other questions: %d %v", n, e)
	}
	if e := db.QueryRow(ctx, `SELECT count(*) FROM media.asset WHERE provenance->>'releaseBatch'=$1`, "j4-original-visuals-bjt843-v1").Scan(&n); e != nil || n != 0 {
		t.Fatalf("conflicting batch registered any assets: %d %v", n, e)
	}
	if _, e := os.Stat(filepath.Join(dir, "media")); !os.IsNotExist(e) {
		t.Fatal("conflicting batch created filesystem state")
	}
	dbRun(`UPDATE assessment.bjt_question SET image_url=NULL WHERE id=$1`, last)
	r := assertMode("apply", 16)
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
	if e := db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id::text = ANY($1) AND explanation_vi='keep explanation' AND audio_url IS NULL AND audio_script IS NULL AND image_url IS NOT NULL`, ids).Scan(&n); e != nil || n != 16 {
		t.Fatalf("non-image data changed: %d %v", n, e)
	}
	if e := db.QueryRow(ctx, `SELECT count(*) FROM media.asset WHERE provenance->>'releaseBatch'=$1 AND provenance->>'typeface' LIKE 'Noto Sans CJK JP%' AND owner_user_id IS NULL`, "j4-original-visuals-bjt843-v1").Scan(&n); e != nil || n != 12 {
		t.Fatalf("sign attribution or ownerless audience changed: %d %v", n, e)
	}
	assertMode("undo", 16)
	assertMode("undo", 0)
	if e := db.QueryRow(ctx, `SELECT count(*) FROM media.asset WHERE provenance->>'releaseBatch'=$1 AND status='blocked' AND rights_status='blocked'`, "j4-original-visuals-bjt843-v1").Scan(&n); e != nil || n != 16 {
		t.Fatalf("undo did not block all sixteen media records: %d %v", n, e)
	}
	for _, x := range items {
		if e := db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id=$1 AND image_alt=$2 AND image_url IS NULL`, x.id, x.alt).Scan(&n); e != nil || n != 1 {
			t.Fatalf("undo failed to restore exact data: %d %v", n, e)
		}
	}
}
