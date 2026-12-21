package main

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/httpserver"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/media"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/session"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/studyplan"
)

func TestJ2VisualStillsOperator(t *testing.T) {
	dsn := os.Getenv("TEST_DATABASE_URL")
	if dsn == "" {
		t.Fatal("TEST_DATABASE_URL is required for the J2 media operator integration test")
	}
	// This fixture starts multiple bounded CLI subprocesses against all nineteen images.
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
	const template = "3255fa9b-89c3-4e35-9aab-df250dd7cfa4"
	dbRun := func(q string, args ...any) {
		t.Helper()
		if _, e := db.Exec(ctx, q, args...); e != nil {
			t.Fatal(e)
		}
	}
	dbRun(`INSERT INTO assessment.bjt_mock_test(id,slug,title_vi,type,status,level,updated_at) VALUES($1,'bjt-j2-practice-v3','J2 operator fixture','practice','published','J2',now())`, template)
	defer db.Exec(context.Background(), `DELETE FROM assessment.bjt_mock_test WHERE id=$1`, template)
	items := []struct {
		id, section, prompt, scenario, alt, correct string
		choices                                     []string
	}{
		{"f86e36b7-8680-4c92-9261-c837d2ef5817", "LC_SCENE", "取引先の部長が「御社の提案書を拝見しましたが、コスト面でもう少しご検討いただけないでしょうか」と言っています。営業担当が資料を広げています。", "取引先の応接室。商談中、双方がテーブルを挟んで座っている。", "ビジネスシーンの写真：取引先の応接室。商談中、双方がテーブルを挟んで座っている。", "B", []string{"取引先が提案を全面的に受け入れています。", "取引先がコスト面で再検討を求めています。", "営業担当が契約書にサインしています。", "取引先が別の会社に発注しようとしています。"}},
		{"d5497e6e-adca-4475-ace1-d75ee2e2ac41", "LC_SCENE", "顧客が「先月納品された製品に不具合が見つかりまして、早急に対応していただきたいのですが」と電話で話しています。品質管理部の担当者がメモを取っています。", "オフィスの品質管理部。担当者が電話対応中。", "ビジネスシーンの写真：オフィスの品質管理部。担当者が電話対応中。", "C", []string{"顧客が新規注文の相談をしています。", "品質管理部が製品検査をしています。", "顧客が製品の不具合について苦情を伝えています。", "担当者が納品スケジュールを確認しています。"}},
		{"dfc6d3ab-9fab-42c5-8116-8584dc62cf0c", "LC_SCENE", "経理部長が「今期の予算配分について、各部門からの要望を踏まえて再度調整が必要です」と発言しています。ホワイトボードに予算表が書かれています。", "経営会議室。役員と各部門長が出席している。", "ビジネスシーンの写真：経営会議室。役員と各部門長が出席している。", "B", []string{"経理部長が決算報告をしています。", "予算配分の再調整について議論しています。", "各部門が予算を削減しています。", "経理部長が新規採用を提案しています。"}},
		{"925892b7-eaa3-4fd2-b2c8-f1925345145b", "LC_SCENE", "弁護士が「本契約の第7条について、免責条項の範囲を明確にする必要がございます」と説明しています。両社の代表が契約書を見ています。", "法律事務所の会議室。契約締結前の最終確認。", "ビジネスシーンの写真：法律事務所の会議室。契約締結前の最終確認。", "B", []string{"弁護士が訴訟の準備をしています。", "契約書の免責条項について確認・説明しています。", "両社が契約を解除しようとしています。", "弁護士が会社設立の手続きをしています。"}},
		{"29e81983-3ed1-40c5-8964-7078e6be7e9b", "LC_SCENE", "海外営業部の課長が「現地パートナーとの合弁事業について、リスク分担の条件を詰める段階に入りました」と報告しています。", "本社の国際事業部会議。スクリーンに海外市場データが映されている。", "ビジネスシーンの写真：本社の国際事業部会議。スクリーンに海外市場データが映されている。", "B", []string{"合弁事業の契約がすでに締結され、リスク分担も決まりました。", "合弁事業のリスク分担条件の交渉段階に入っています。", "海外営業部が撤退を検討しています。", "現地パートナーが契約を拒否しています。"}},
		{"01743781-49f5-4293-8f97-a245060e1a61", "LR_SITUATION", "画面に表示されたメール：「件名：契約更新のご確認　本文：山本様、現行契約の満了日が来月15日に迫っております。更新条件について変更がある場合は、今月末までにお知らせください。ご連絡がない場合は、現行条件で自動更新とさせていただきます。」音声：「山本さん、このメール見た？契約条件、来期から支払いサイトを60日から45日に変更してもらいたいんだけど、今月中に返事しないとそのまま更新されちゃうよ。」山本さんが取るべき行動は何ですか。", "オフィスで上司が山本さんにメールの対応を指示。", "ビジネスシーンの写真：オフィスで上司が山本さんにメールの対応を指示。", "B", []string{"来月15日まで何もしない。", "今月末までに支払いサイト変更の連絡をする。", "契約を解除する連絡をする。", "現行の条件のまま、自動更新されるのを来月まで待つ。"}},
		{"4c66f0fe-a667-4b70-8efb-74a1b07ddf41", "LR_SITUATION", "画面に表示された組織図：営業本部の下に「第一営業部」「第二営業部」「海外営業部」がある。音声：「来月の組織改編で、第一営業部と第二営業部を統合して『国内営業部』にします。海外営業部はそのままですが、名称を『グローバル事業部』に変更します。統合後の国内営業部長は現第一営業部長の佐藤さんが就任予定です。」改編後の組織として正しいものはどれですか。", "人事部からの組織改編説明会。", "ビジネスシーンの写真：人事部からの組織改編説明会。", "A", []string{"営業本部の下に「国内営業部」と「グローバル事業部」の2部門になる。", "営業本部の下に3部門がそのまま残る。", "海外営業部が廃止される。", "第一営業部と第二営業部が統合され、第二営業部長が国内営業部長に就任する。"}},
		{"b6200383-88e4-453b-a42a-f6ea7bd67a77", "LR_SITUATION", "画面に表示された出張精算規程の抜粋：「日当：国内出張5,000円/日、海外出張10,000円/日。宿泊費上限：国内15,000円/泊、海外25,000円/泊。超過分は事前承認必要。」音声：「田中さん、来週のシンガポール出張3泊4日の精算書なんだけど、ホテル代が1泊28,000円になってるよ。規程では25,000円が上限だから、超過分の3,000円×3泊分は事前承認取ってないと自己負担になるけど、承認書ある？」田中さんの状況として正しいものはどれですか。", "経理部で出張精算の確認中。", "ビジネスシーンの写真：経理部で出張精算の確認中。", "B", []string{"ホテル代は1泊28,000円だが、海外出張の上限内なので事前承認がなくても問題ない。", "1泊3,000円×3泊分の超過があり、事前承認がないと自己負担になる。", "日当の金額が間違っている。", "出張自体が承認されていない。"}},
		{"c9d0bb36-175d-4409-a565-c04f5293f048", "LR_SITUATION", "画面に表示されたプロジェクト進捗表：タスクA（完了）、タスクB（進行中・遅延2日）、タスクC（未着手・Bの完了待ち）、タスクD（進行中・予定通り）。音声：「今のままだとタスクBの遅れがタスクCに波及して、最終納期に影響が出ます。タスクBに追加リソースを投入するか、タスクCの作業範囲を縮小するか、どちらかで対応する必要があります。」正しい状況理解はどれですか。", "週次プロジェクト進捗会議。PM が説明中。", "ビジネスシーンの写真：週次プロジェクト進捗会議。PM が説明中。", "B", []string{"すべてのタスクが予定通りに進んでいる。", "タスクBの遅延がCに波及し、追加リソースか範囲縮小の対応が必要。", "タスクDの遅れがタスクCに波及するため、タスクDに追加リソースが必要。", "タスクAをやり直す必要がある。"}},
		{"581a5966-89aa-4484-ae05-8879ec735b8e", "LR_DOCUMENT", "【資料】四半期売上比較表：\n第1Q: 国内8,500万円、海外3,200万円\n第2Q: 国内9,100万円、海外2,800万円\n第3Q: 国内8,800万円、海外3,500万円\n第4Q: 国内9,500万円、海外4,100万円\n\n音声：「この表を見ると、国内は安定的に推移していますが、海外は第2Qに一度落ち込んだ後、回復傾向にありますね。特に第4Qの海外売上は過去最高を記録しています。」資料と音声から正しいものはどれですか。", "年度末の売上報告ミーティング。", "資料・グラフ：年度末の売上報告ミーティング。", "B", []string{"海外売上は年間を通じて減少し続けています。", "海外は第2Qに落ち込んだ後回復し、第4Qが過去最高です。", "国内は大きく変動しましたが、海外は年間を通じて安定的に推移しています。", "第3Qの海外売上が最も高いです。"}},
		{"bc1e0f1e-9e08-438a-b51d-22a49998ee7d", "LR_DOCUMENT", "【資料】新規事業投資計画書：\n投資額：2億円\n回収期間：3年（予定）\n年間見込み売上：1億2,000万円（3年目以降）\n損益分岐点：年間売上8,000万円\n主なリスク：技術変化、競合参入、規制変更\n\n音声：「この計画で気になるのは、損益分岐点が8,000万円で、3年目の見込み売上が1億2,000万円ということは、余裕が4,000万円しかありません。リスク要因を考慮すると、もう少し保守的なシナリオも検討すべきではないでしょうか。」発言者の主な懸念は何ですか。", "投資審査委員会。委員が質問中。", "資料・グラフ：投資審査委員会。委員が質問中。", "B", []string{"投資額が大きすぎることです。", "損益分岐点と見込み売上の差が小さく、リスクに対する余裕が不十分なことです。", "回収期間が長すぎることです。", "3年目の見込み売上が損益分岐点を下回っているので、投資は回収できないと指摘しています。"}},
		{"e27cbef0-2295-4477-b676-eff1c7f63d03", "LR_DOCUMENT", "【資料】従業員満足度調査結果：\n総合満足度：3.2/5.0（前年3.5）\n項目別：給与 2.8、福利厚生 3.5、人間関係 3.8、成長機会 2.5、ワークライフバランス 3.0\n自由回答（抜粋）：「キャリアパスが不明確」「研修機会が少ない」「残業が多い」\n\n音声：「総合満足度が0.3ポイント下がっています。特に『成長機会』が2.5と最も低く、自由回答でもキャリアや研修に関する不満が目立ちます。離職率上昇との相関も見られますので、人材開発プログラムの拡充を優先施策として提案します。」最も優先すべき施策はどれですか。", "人事部の年次レビュー会議。", "資料・グラフ：人事部の年次レビュー会議。", "B", []string{"給与の引き上げです。", "人材開発プログラムの拡充です。", "福利厚生の改善です。", "オフィス環境の整備です。"}},
		{"7b798bcc-b957-41c4-852c-ad167430aff7", "LR_DOCUMENT", "【資料】貿易書類（インボイス）：\n輸出者：株式会社ABC（東京）\n輸入者：XYZ Trading Co.（バンコク）\n品目：工業用精密部品　型番P-5500\n数量：2,000個\n単価：USD 45.00\n総額：USD 90,000\n貿易条件：CIF Bangkok\n支払条件：L/C at sight\n\n音声：「このインボイスなんですが、先方から『数量を3,000個に変更したい』と連絡がありました。L/Cの金額変更が必要になりますので、銀行にアメンドの手続きをお願いしてください。新しい総額はUSD 135,000になります。」対応として必要な手続きは何ですか。", "貿易部のオフィス。上司が担当者に指示。", "資料・グラフ：貿易部のオフィス。上司が担当者に指示。", "B", []string{"数量変更に合わせて新しいインボイスを作成するだけで、銀行での手続きは不要である。", "L/Cの金額変更（アメンド）の手続きを銀行に依頼する。", "支払条件をT/Tに変更する。", "輸出を中止する手続きをする。"}},
		{"87e5ada8-3081-408d-8569-509be884ca0a", "LR_DOCUMENT", "【資料】社内規程（抜粋）：\n「決裁権限規程 第5条：以下の金額区分に従い決裁権限を定める。\n100万円未満：課長決裁\n100万円以上500万円未満：部長決裁\n500万円以上1,000万円未満：本部長決裁\n1,000万円以上：取締役会決議」\n\n音声：「今回のシステム改修費が見積もりで780万円来ているんだけど、これだと本部長決裁が必要だね。ただ、年度内に完了させたいから、来週の本部長面談で説明できるように資料を整えておいて。」この案件の決裁に必要な手続きはどれですか。", "IT部門のオフィス。課長が担当者に指示中。", "資料・グラフ：IT部門のオフィス。課長が担当者に指示中。", "B", []string{"課長の決裁で承認できる。", "本部長の決裁が必要で、来週の面談で説明する。", "取締役会の決議が必要。", "780万円は500万円未満に当たるので、部長の決裁で十分である。"}},
		{"de0f95b6-4498-412a-9599-35d2ba35c9e6", "LR_INTEGRATED", "【資料1】取引先A社からのメール：「貴社との基本契約について、来期より支払条件を「月末締め翌月末払い」から「月末締め翌々月末払い」に変更をお願いしたく存じます。」\n【資料2】社内方針：「支払サイト延長要請への対応：原則として応じない。ただし、年間取引額5億円以上の重要顧客については、与信審査の上、個別対応可。」\n\n音声：「A社との年間取引額を確認したところ6億2,000万円でした。与信情報にも問題はありません。ただし、当社のキャッシュフローへの影響も考慮し、段階的な移行を提案してはどうでしょうか。」最も適切な対応はどれですか。", "営業部と経理部の合同会議。A社の支払条件変更について協議中。", "資料・グラフ：営業部と経理部の合同会議。A社の支払条件変更について協議中。", "B", []string{"原則通り、A社の要請を拒否する。", "A社は重要顧客の基準を満たすため、段階的移行を提案する。", "A社は重要顧客なので、与信審査なしで来期から一括して要請どおりに変更する。", "A社との取引を縮小する。"}},
		{"5e72303e-3d92-4fec-a97d-938fb17bee24", "LR_INTEGRATED", "【資料1】競合分析レポート：「競合B社が当社主力製品と同等性能の製品を20%安い価格で発売。市場シェア：当社35%→30%に低下。」\n【資料2】顧客アンケート結果：「当社製品の優位点：アフターサービス(85%)、信頼性(78%)、技術サポート(72%)。改善要望：価格(65%)、納期(45%)。」\n\n音声：「単純な値下げ競争に入ると利益率が大幅に悪化します。むしろ、顧客が評価しているサービス面を強化し、保守契約を含めたトータルコストで訴求する戦略に切り替えるべきだと考えます。」提案されている戦略はどれですか。", "経営戦略会議。マーケティング部長が提案中。", "資料・グラフ：経営戦略会議。マーケティング部長が提案中。", "B", []string{"競合B社に対抗して20%値下げし、価格面で市場シェアを取り戻す戦略です。", "サービス面を強化し、保守契約含むトータルコストで訴求する戦略です。", "市場から撤退する戦略です。", "製品の性能を大幅に向上させる戦略です。"}},
		{"8bdf4d4a-8cdf-4e61-9f13-88337e4ba232", "LR_INTEGRATED", "【資料1】社内メモ：「来期の新卒採用計画：営業職15名、技術職20名、管理部門5名。合計40名。」\n【資料2】直近の離職率データ：「入社3年以内離職率：営業職40%、技術職15%、管理部門10%。」\n\n音声：「採用計画を見ると営業が15名ですが、離職率40%を考えると3年後には9名しか残らない計算です。そもそも定着率を改善しない限り、採用を増やしても根本的な解決にはなりません。OJT制度の見直しとメンター制度の導入を先に検討すべきです。」発言者が最も重視していることは何ですか。", "人事部と各部門長の採用戦略会議。", "資料・グラフ：人事部と各部門長の採用戦略会議。", "B", []string{"離職率40%で減る人数を補うために、営業職の新卒採用人数を計画より大幅に増やすことです。", "採用増より先に離職率を下げる施策（OJT見直し・メンター制度）を優先することです。", "営業職の採用を中止することです。", "技術職の離職率改善です。"}},
		{"0be61e3d-7451-489c-98e7-c1b0f81b348e", "LR_INTEGRATED", "【資料1】海外拠点月次報告：「ベトナム工場：稼働率95%、不良率0.8%、人件費前年比+12%」\n【資料2】本社方針：「海外拠点は稼働率90%以上維持、不良率1%以下、人件費上昇は年10%以内を目標」\n\n音声：「ベトナム工場は稼働率・不良率ともに目標をクリアしていますが、人件費上昇が12%と目標の10%を超えています。現地の最低賃金引き上げの影響ですが、このトレンドが続くと3年後には当初の投資回収計算が崩れます。自動化投資の前倒しを検討すべき時期に来ています。」報告者が提起している課題は何ですか。", "海外事業本部の月次レビュー。", "資料・グラフ：海外事業本部の月次レビュー。", "B", []string{"ベトナム工場の品質問題です。", "人件費上昇が目標超過し、投資回収に影響するため自動化前倒しが必要です。", "人件費は目標内に収まっているが、稼働率が目標の90%を下回っているため改善が必要なことです。", "ベトナム工場の閉鎖を提案しています。"}},
		{"a8b0b454-ff87-4dcb-a3f0-3548c14c89b6", "LR_INTEGRATED", "【資料1】事業計画書：「新規ECサイト立ち上げ。初期投資3,000万円。月間目標売上：半年後500万円、1年後1,500万円、2年後3,000万円。」\n【資料2】実績報告（6か月経過）：「月間売上：280万円。会員登録数：計画比60%。リピート率：8%（目標15%）」\n\n音声：「半年経過時点で売上が計画の56%、会員数60%、リピート率が目標の半分程度です。特にリピート率の低さが問題です。新規獲得に予算を使い続けるよりも、既存会員のLTV向上施策、具体的にはポイント制度やレコメンド機能の強化に予算を振り向けるべきだと考えます。」提案の核心はどれですか。", "EC事業の半期レビュー会議。", "資料・グラフ：EC事業の半期レビュー会議。", "B", []string{"ECサイトを閉鎖すべきだという提案です。", "新規獲得よりリピート率向上（LTV施策）に予算を移すべきという提案です。", "初期投資を追加で3,000万円増やすべきという提案です。", "計画通りに進んでいるので変更不要という報告です。"}},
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
	defer db.Exec(context.Background(), `DELETE FROM media.asset WHERE provenance->>'releaseBatch'='j2-original-visuals-bjt845-v1'`)
	type report struct {
		Mode      string
		Changed   int
		Questions []struct{ ID, ImageURL string }
	}
	command := func(mode string) (report, string, error) {
		t.Helper()
		cmd := exec.Command(bin, "-bjt-j2-visual-stills", mode)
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
		if e != nil || r.Mode != mode || r.Changed != want || len(r.Questions) != 19 {
			t.Fatalf("exact nineteen J2 original visuals operator must return %s (%d changes): %v %s", mode, want, e, out)
		}
		return r
	}
	assertMode("check", 0)
	// Even the expected IDs, source text, and old media state are not sufficient on a non-practice form.
	dbRun(`UPDATE assessment.bjt_mock_test SET type='official' WHERE id=$1`, template)
	if _, out, e := command("apply"); e == nil || !strings.Contains(out, "expected published free J2 practice target") {
		t.Fatalf("non-practice target not refused: %v %s", e, out)
	}
	dbRun(`UPDATE assessment.bjt_mock_test SET type='practice' WHERE id=$1`, template)
	dbRun(`UPDATE assessment.bjt_mock_test SET level='J5' WHERE id=$1`, template)
	if _, out, e := command("apply"); e == nil || !strings.Contains(out, "expected published free J2 practice target") {
		t.Fatalf("wrong practice level not refused: %v %s", e, out)
	}
	dbRun(`UPDATE assessment.bjt_mock_test SET level='J2' WHERE id=$1`, template)
	if _, e := os.Stat(filepath.Join(dir, "media")); !os.IsNotExist(e) {
		t.Fatal("check created filesystem state")
	}
	dbRun(`UPDATE assessment.bjt_question_option SET text='changed' WHERE question_id=$1 AND option_key='D'`, items[18].id)
	if _, out, e := command("apply"); e == nil || !strings.Contains(out, "source content changed") {
		t.Fatalf("drift not refused: %v %s", e, out)
	}
	var n int
	if e := db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id::text = ANY($1) AND image_url IS NOT NULL`, ids).Scan(&n); e != nil || n != 0 {
		t.Fatalf("failed batch changed images: %d %v", n, e)
	}
	dbRun(`UPDATE assessment.bjt_question_option SET text=$2 WHERE question_id=$1 AND option_key='D'`, items[18].id, items[18].choices[3])
	last := items[18].id
	dbRun(`UPDATE assessment.bjt_question SET image_url='' WHERE id=$1`, last)
	if _, out, e := command("apply"); e == nil || !strings.Contains(out, "existing illustration or alt differs") {
		t.Fatalf("empty URL is not the required pending NULL: %v %s", e, out)
	}
	if e := db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id::text = ANY($1) AND image_url IS NOT NULL`, ids).Scan(&n); e != nil || n != 1 {
		t.Fatalf("empty-URL conflict changed other questions: %d %v", n, e)
	}
	if e := db.QueryRow(ctx, `SELECT count(*) FROM media.asset WHERE provenance->>'releaseBatch'=$1`, "j2-original-visuals-bjt845-v1").Scan(&n); e != nil || n != 0 {
		t.Fatalf("conflicting batch registered any assets: %d %v", n, e)
	}
	if _, e := os.Stat(filepath.Join(dir, "media")); !os.IsNotExist(e) {
		t.Fatal("conflicting batch created filesystem state")
	}
	dbRun(`UPDATE assessment.bjt_question SET image_url=NULL WHERE id=$1`, last)
	r := assertMode("apply", 19)
	assertMode("apply", 0)
	bucket, err := media.OpenBucket(filepath.Join(dir, "media"))
	if err != nil {
		t.Fatal(err)
	}
	defer media.CloseBucket(bucket)

	user := uuid.NewString()
	dbRun(`INSERT INTO profile.user_profile(id,display_name,email,status,updated_at) VALUES($1,'BJT-845 fixture',$2,'active',now())`, user, user+"@example.test")
	defer db.Exec(context.Background(), `DELETE FROM profile.user_profile WHERE id=$1`, user)
	sessions := session.NewStore(db)
	token, err := sessions.CreateLearnerSession(ctx, user, "bjt845-fixture", "127.0.0.1", time.Now().Add(time.Hour))
	if err != nil {
		t.Fatal(err)
	}
	router := httpserver.NewRouter(httpserver.Dependencies{Config: &config.Config{CORSOrigins: []string{"http://localhost:3000"}}, Logger: slog.Default(), DBPool: db, SessionStore: sessions, MediaStore: media.NewStore(db), MediaBucket: bucket, StudyPlanStore: studyplan.NewStore(db)})
	request := func(method, path, body string, authenticated bool) *httptest.ResponseRecorder {
		t.Helper()
		req := httptest.NewRequest(method, path, strings.NewReader(body))
		req.Header.Set("Origin", "http://localhost:3000")
		if authenticated {
			req.AddCookie(&http.Cookie{Name: "bjt_web_session", Value: token})
		}
		if method == http.MethodPost {
			req.Header.Set("Content-Type", "application/json")
			req.Header.Set("X-CSRF-Token", "test-csrf")
		}
		res := httptest.NewRecorder()
		router.ServeHTTP(res, req)
		return res
	}
	begin := request(http.MethodPost, "/api/quiz/start", fmt.Sprintf(`{"templateId":%q}`, template), true)
	var attempt struct {
		ID string `json:"id"`
	}
	if begin.Code != http.StatusCreated || json.Unmarshal(begin.Body.Bytes(), &attempt) != nil || attempt.ID == "" {
		t.Fatalf("start authenticated J2 attempt: %d %s", begin.Code, begin.Body.String())
	}
	defer db.Exec(context.Background(), `DELETE FROM assessment.quiz_session WHERE id=$1`, attempt.ID)
	qpath := "/api/quiz/session/" + attempt.ID + "/question"
	if withoutAuth := request(http.MethodGet, qpath, "", false); withoutAuth.Code != http.StatusUnauthorized {
		t.Fatalf("anonymous attempt access: %d", withoutAuth.Code)
	}
	current := request(http.MethodGet, qpath, "", true)
	if current.Code != http.StatusOK {
		t.Fatalf("authenticated J2 question: %d %s", current.Code, current.Body.String())
	}
	matched := false
	for _, item := range r.Questions {
		if strings.Contains(current.Body.String(), item.ImageURL) {
			matched = true
			break
		}
	}
	if !matched {
		t.Fatalf("J2 current question did not expose an approved image: %s", current.Body.String())
	}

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
		res := request(http.MethodGet, x.ImageURL, "", true)
		if res.Code != http.StatusOK || res.Header().Get("Content-Type") != "image/webp" || res.Header().Get("Cache-Control") != "no-store" || !bytes.Equal(res.Body.Bytes(), data) {
			t.Fatalf("authenticated WebP HTTP stream failed: %d for %s", res.Code, x.ID)
		}
		served, err := bucket.ReadAll(ctx, registered.StorageKey)
		if err != nil || !bytes.Equal(served, data) {
			t.Fatalf("file bucket did not serve the immutable bytes: %v", err)
		}
	}
	if e := db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id::text = ANY($1) AND explanation_vi='keep explanation' AND audio_url IS NULL AND audio_script IS NULL AND image_url IS NOT NULL`, ids).Scan(&n); e != nil || n != 19 {
		t.Fatalf("non-image data changed: %d %v", n, e)
	}
	if e := db.QueryRow(ctx, `SELECT count(*) FROM media.asset WHERE provenance->>'releaseBatch'=$1 AND provenance->>'typeface' LIKE 'Noto Sans CJK JP%' AND owner_user_id IS NULL`, "j2-original-visuals-bjt845-v1").Scan(&n); e != nil || n != 14 {
		t.Fatalf("sign attribution or ownerless audience changed: %d %v", n, e)
	}
	assertMode("undo", 19)
	assertMode("undo", 0)
	afterUndo := request(http.MethodGet, qpath, "", true)
	if afterUndo.Code != http.StatusOK || strings.Contains(afterUndo.Body.String(), "/api/media/") {
		t.Fatalf("undo damaged attempt or retained active image: %d %s", afterUndo.Code, afterUndo.Body)
	}
	if blocked := request(http.MethodGet, r.Questions[0].ImageURL, "", true); blocked.Code != http.StatusNotFound {
		t.Fatalf("undo did not revoke HTTP stream: %d", blocked.Code)
	}

	if e := db.QueryRow(ctx, `SELECT count(*) FROM media.asset WHERE provenance->>'releaseBatch'=$1 AND status='blocked' AND rights_status='blocked'`, "j2-original-visuals-bjt845-v1").Scan(&n); e != nil || n != 19 {
		t.Fatalf("undo did not block all nineteen media records: %d %v", n, e)
	}
	for _, x := range items {
		if e := db.QueryRow(ctx, `SELECT count(*) FROM assessment.bjt_question WHERE id=$1 AND image_alt=$2 AND image_url IS NULL`, x.id, x.alt).Scan(&n); e != nil || n != 1 {
			t.Fatalf("undo failed to restore exact data: %d %v", n, e)
		}
	}
}
