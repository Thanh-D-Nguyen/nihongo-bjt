import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";

// J1 week 10, by slug.

const deputy: PilotSpeaker = { speakerJa: "部長代理", speakerVi: "Phó phòng", voice: "female" };
const client: PilotSpeaker = {
  speakerJa: "取引先の部長",
  speakerVi: "Trưởng phòng đối tác",
  voice: "male"
};

const grammar = {
  "～と受け止めております": {
    structureJa:
      "普通形＋と受け止めております。先方の言葉を自分がどう理解したか、現在もそのように認識していることを丁重に伝える。「配送にも影響が及んだと受け止めております」では、話し手自身が影響を認識している。先方の説明を重く見ていることに焦点を置く場合は「配送にも影響が及んだとのお申し出を重く受け止めております」と、引用の後に名詞を補う。何について認識が一致し、どこからが調査中かを次の文で示すと、後で読み返しても境目が分かる。",
    contrastJa:
      "「ご指摘を承りました」は話を聞いたという受領の報告。「ご指摘を重く受け止めております」は重要な問題として扱う姿勢まで伝える。「ご指摘のとおりです」と答えると、内容そのものへの同意を表す。相手が訴えている負担を具体的に言い直さず、毎回同じ決まり文句だけを返すと、かえって距離を感じさせる点にも注意したい。例えば「単に配達が遅れたというだけでなく、予定していた実演ができなかったことが問題だと受け止めております」と言えば、相手が一番困った点に耳を傾けていることが伝わる。認識が合っているか確かめるには、最後に「この理解でよろしいでしょうか」と尋ねてもよい。",
    contrastVi: "Ghi nhận nghiêm túc.",
    pitfallVi: "Đừng tự nhận lỗi thay lời khách."
  },
  "～を差し控えます": {
    structureJa:
      "名詞＋を差し控えます。今ここで発言したり行動したりすることを自分の判断で慎む表現。「原因についての断定を差し控えます」のように、対象を狭く限定する。名詞句が長い場合は「原因につきましては、調査が終わるまで断定を差し控えます」と話題を先に出せる。相手の質問が複数あるときは、回答できる部分を先に伝えたうえで、保留する部分だけに使う。最後に、誰が何を確認してから答えるかを具体的に付け加える。",
    contrastJa:
      "「分かりません」は知識や情報が足りないという説明。「回答を差し控えます」は情報の有無にかかわらず今は答えないという意思表示。「回答しかねます」では回答が難しいことに重点が置かれる。いずれも、理由や次の連絡がなければ拒絶と受け取られかねない。「差し控えてください」は相手の行動を制限する依頼になるので、自分の回答を保留する場合と取り違えないこと。なお「コメントは差し控えさせていただきます」と敬語を重ねても、回答できる範囲が広がるわけではない。急いでいる相手には「金額については回答を差し控えます。発送の時刻でしたら今すぐ確認できます」と、二つの短い文に分けて答える方法もある。",
    contrastVi: "Tạm chưa trả lời.",
    pitfallVi: "Không dùng ください để tự hoãn."
  }
};
export const J1_W10: Readonly<Record<string, PilotLesson>> = {
  "j1-w10-l01": {
    counterpart: { ja: "取引先の部長", vi: "Trưởng phòng đối tác" },
    dialogue: [
      turn(
        client,
        "昨日のシステム停止で、うちは夕方の注文をすべて逃したんですよ。",
        "きのうのシステムていしで、うちはゆうがたのちゅうもんをすべてのがしたんですよ。",
        "Chiều qua mất hết đơn vì hệ thống ngừng."
      ),
      turn(
        deputy,
        "ご不便をおかけし、誠に申し訳ございません。",
        "ごふべんをおかけし、まことにもうしわけございません。",
        "Thành thật xin lỗi."
      ),
      turn(
        client,
        "不便という程度ではありません。一日の売上の半分です。",
        "ふべんというていどではありません。いちにちのうりあげのはんぶんです。",
        "Thiệt hại nửa doanh thu ngày đấy."
      ),
      turn(
        deputy,
        "重大な事業影響が生じたとのご主張を重く受け止めております。",
        "じゅうだいなじぎょうえいきょうがしょうじたとのごしゅちょうをおもくうけとめております。",
        "Chúng tôi nghiêm túc ghi nhận phản ánh."
      ),
      turn(
        client,
        "それなら、なぜ今まで連絡がなかったんですか。",
        "それなら、なぜいままでれんらくがなかったんですか。",
        "Sao giờ mới liên lạc?"
      ),
      turn(
        deputy,
        "復旧を急ぐあまり、ご報告が遅れました。おわび申し上げます。",
        "ふっきゅうをいそぐあまり、ごほうこくがおくれました。おわびもうしあげます。",
        "Mải khôi phục nên báo chậm, xin lỗi."
      ),
      turn(
        client,
        "こちらは電話で注文を受ける人まで増やしたんです。",
        "こちらはでんわでちゅうもんをうけるひとまでふやしたんです。",
        "Phải tăng người trực điện thoại."
      ),
      turn(
        deputy,
        "追加で人を手配されたご事情も、責任者に申し伝えます。",
        "ついかでひとをてはいされたごじじょうも、せきにんしゃにもうしつたえます。",
        "Tôi sẽ báo cả việc tăng người."
      ),
      turn(
        client,
        "売上だけの問題ではないと分かってください。",
        "うりあげだけのもんだいではないとわかってください。",
        "Đâu chỉ doanh thu."
      ),
      turn(
        deputy,
        "はい。現場の皆様のご負担も含めて、私が窓口を務めます。",
        "はい。げんばのみなさまのごふたんもふくめて、わたしがまどぐちをつとめます。",
        "Tôi tiếp nhận cả gánh nặng nhân sự."
      )
    ],
    vocabulary: {
      逸失利益: {
        collocationJa: "逸失利益を主張する",
        collocationVi: "đòi lãi mất",
        exampleJa: "先方は休業中の逸失利益に言及した。",
        exampleVi: "thời gian nghỉ"
      },
      損害賠償: {
        collocationJa: "損害賠償を求める",
        collocationVi: "đòi bồi thường",
        exampleJa: "電話の最後に損害賠償の話が出た。",
        exampleVi: "cuối cuộc gọi"
      },
      責任制限: {
        collocationJa: "責任制限を確認する",
        collocationVi: "xét giới hạn",
        exampleJa: "初めから責任制限を持ち出すと反発を招く。",
        exampleVi: "dễ phản ứng"
      },
      法的見解: {
        collocationJa: "法的見解を求める",
        collocationVi: "hỏi ý pháp lý",
        exampleJa: "おわびの言葉と法的見解は分けて考える。",
        exampleVi: "tách xin lỗi"
      },
      証拠保全: {
        collocationJa: "証拠保全を行う",
        collocationVi: "giữ chứng cứ",
        exampleJa: "連絡を受けた時点で証拠保全に着手した。",
        exampleVi: "làm ngay"
      },
      和解案: {
        collocationJa: "和解案を練る",
        collocationVi: "soạn hòa giải",
        exampleJa: "和解案を示す前に先方の要望を聞く。",
        exampleVi: "nghe trước"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "予約画面が開かず、宿泊客を待たせたと電話がありました。あなたは取引先から直接電話を受けた部長代理です。相手はすでに一度事情を説明しており、初めから話し直すことに抵抗を感じています。相手が訴えている具体的な不都合を一つ取り上げて、何を理解したかが伝わるように応答してください。まだ調査中の原因や責任まで確定したように聞こえないか、述語の主語を意識しましょう。資料をお願いする場合は使い道を、回答を待っていただく場合は次に連絡する時期か担当を添えてください。",
        promptVi: "Khách phải chờ",
        modelJa:
          "お客様をお待たせになったとのお話を重く受け止めております。画面の状況を確認し、本日中に私からご連絡します。",
        modelVi: "Hôm nay báo lại."
      },
      {
        promptJa:
          "納品の遅れで販売の機会を失ったと伺いました。先方の部長に送る短い面談記録を作ってください。口頭で伺った内容とこちらが約束できる作業を分けて書きます。相手の説明を引用する部分では、どちらの見解かが後から読んでも分かる形を選びましょう。先方にお願いする作業がある場合は、必要な範囲を絞り、すでに頂いた資料を二度求めないようにします。自社で進める作業については、確認の相手、具体的な手順、回答の期限のいずれかを示し、社外向けの丁寧な文体で結んでください。",
        promptVi: "Lỡ dịp bán",
        modelJa:
          "販売にも影響が及んだとのお申し出を重く受け止めております。出荷時の記録と照合し、明朝に経過をご報告いたします。",
        modelVi: "Sáng báo tiến độ."
      }
    ]
  },
  "j1-w10-l02": {
    counterpart: { ja: "取引先の部長", vi: "Trưởng phòng đối tác" },
    dialogue: [
      turn(
        client,
        "昨日の件、御社が全額を負担するという理解でいいですね。",
        "きのうのけん、おんしゃがぜんがくをふたんするというりかいでいいですね。",
        "Quý công ty chịu hết chứ?"
      ),
      turn(
        deputy,
        "金額については、まだ確認が取れておりません。",
        "きんがくについては、まだかくにんがとれておりません。",
        "Chưa xác minh số tiền."
      ),
      turn(
        client,
        "金額は後でいい。責任を認めるかどうかを聞いているんです。",
        "きんがくはあとでいい。せきにんをみとめるかどうかをきいているんです。",
        "Có nhận trách nhiệm không?"
      ),
      turn(
        deputy,
        "現段階で責任範囲に関する回答は差し控えます。",
        "げんだんかいでせきにんはんいにかんするかいとうはさしひかえます。",
        "Hiện xin chưa trả lời phạm vi trách nhiệm."
      ),
      turn(
        client,
        "契約を理由に、何も答えないおつもりですか。",
        "けいやくをりゆうに、なにもこたえないおつもりですか。",
        "Viện hợp đồng để im lặng?"
      ),
      turn(
        deputy,
        "いいえ。停止した時間は確認できましたので、今お伝えできます。",
        "いいえ。ていししたじかんはかくにんできましたので、いまおつたえできます。",
        "Đã rõ thời gian ngừng."
      ),
      turn(
        client,
        "では、何時間、止まっていたんです。",
        "では、なんじかん、とまっていたんです。",
        "Bao nhiêu giờ?"
      ),
      turn(
        deputy,
        "四時から六時までの二時間です。原因は調べております。",
        "よじからろくじまでのにじかんです。げんいんはしらべております。",
        "Từ bốn đến sáu, đang tìm nguyên nhân."
      ),
      turn(
        client,
        "原因が分かるまで待てということですか。",
        "げんいんがわかるまでまてということですか。",
        "Phải đợi rõ nguyên nhân?"
      ),
      turn(
        deputy,
        "本日中に、分かったことと調査中の点を分けてご報告します。",
        "ほんじつじゅうに、わかったこととちょうさちゅうのてんをわけてごほうこくします。",
        "Hôm nay báo riêng phần đã rõ."
      )
    ],
    vocabulary: {
      逸失利益: {
        collocationJa: "逸失利益を主張する",
        collocationVi: "đòi lãi mất",
        exampleJa: "逸失利益の額はまだ確認できていない。",
        exampleVi: "chưa rõ số"
      },
      損害賠償: {
        collocationJa: "損害賠償を求める",
        collocationVi: "đòi bồi thường",
        exampleJa: "損害賠償の可否は面談で即答しなかった。",
        exampleVi: "chưa trả lời"
      },
      責任制限: {
        collocationJa: "責任制限を確認する",
        collocationVi: "xét giới hạn",
        exampleJa: "責任制限の文言を法務に照会した。",
        exampleVi: "hỏi pháp chế"
      },
      法的見解: {
        collocationJa: "法的見解を求める",
        collocationVi: "hỏi ý pháp lý",
        exampleJa: "法的見解が出るまで推測は伝えない。",
        exampleVi: "tránh đoán"
      },
      証拠保全: {
        collocationJa: "証拠保全を行う",
        collocationVi: "giữ chứng cứ",
        exampleJa: "回答を待つ間も証拠保全を進めた。",
        exampleVi: "trong lúc chờ"
      },
      和解案: {
        collocationJa: "和解案を練る",
        collocationVi: "soạn hòa giải",
        exampleJa: "和解案を約束した事実はない。",
        exampleVi: "chưa hứa"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "破損した荷物の代金を全額返すかと聞かれました。あなたは取引先から直接電話を受けた部長代理です。相手はすでに一度事情を説明しており、初めから話し直すことに抵抗を感じています。相手が訴えている具体的な不都合を一つ取り上げて、何を理解したかが伝わるように応答してください。まだ調査中の原因や責任まで確定したように聞こえないか、述語の主語を意識しましょう。資料をお願いする場合は使い道を、回答を待っていただく場合は次に連絡する時期か担当を添えてください。",
        promptVi: "Hàng hỏng",
        modelJa:
          "破損のご連絡は承りました。配送時の記録を調べるまで返金額の回答は差し控えますが、夕方に経過をお伝えします。",
        modelVi: "Chiều báo tiến độ."
      },
      {
        promptJa:
          "先方が口頭で原因を断定するよう求めています。先方の部長に送る短い面談記録を作ってください。口頭で伺った内容とこちらが約束できる作業を分けて書きます。相手の説明を引用する部分では、どちらの見解かが後から読んでも分かる形を選びましょう。先方にお願いする作業がある場合は、必要な範囲を絞り、すでに頂いた資料を二度求めないようにします。自社で進める作業については、確認の相手、具体的な手順、回答の期限のいずれかを示し、社外向けの丁寧な文体で結んでください。",
        promptVi: "Đòi kết luận",
        modelJa:
          "原因の特定をお急ぎと受け止めております。現時点で断定は差し控え、検査担当と確認のうえ明日ご連絡いたします。",
        modelVi: "Mai trả lời."
      }
    ]
  },
  "j1-w10-l03": {
    counterpart: { ja: "取引先の部長", vi: "Trưởng phòng đối tác" },
    dialogue: [
      turn(
        client,
        "さっき、古いログは今夜、消えると聞きました。本当ですか。",
        "さっき、ふるいログはこんや、きえるとききました。ほんとうですか。",
        "Tối nay nhật ký bị xóa?"
      ),
      turn(
        deputy,
        "通常はそうですが、今回はすでに保存を依頼しております。",
        "つうじょうはそうですが、こんかいはすでにほぞんをいらいしております。",
        "Thường vậy, lần này đã yêu cầu lưu."
      ),
      turn(
        client,
        "こちらの電話の内容も残るんでしょうね。",
        "こちらのでんわのないようものこるんでしょうね。",
        "Cả nội dung cuộc gọi chứ?"
      ),
      turn(
        deputy,
        "事実関係とログを保全し、法務と確認します。",
        "じじつかんけいとログをほぜんし、ほうむとかくにんします。",
        "Bảo toàn dữ kiện và nhật ký, kiểm cùng pháp chế."
      ),
      turn(
        client,
        "電話をかけた時刻がそちらの記録と違うんですよ。",
        "でんわをかけたじこくがそちらのきろくとちがうんですよ。",
        "Giờ gọi hai bên khác nhau."
      ),
      turn(
        deputy,
        "私どもの記録では、最初のお電話は四時半です。",
        "わたしどものきろくでは、さいしょのおでんわはよじはんです。",
        "Bên tôi ghi bốn rưỡi."
      ),
      turn(
        client,
        "それは二回目です。最初は四時にかけています。",
        "それはにかいめです。さいしょはよじにかけています。",
        "Đó là lần hai, lần đầu lúc bốn."
      ),
      turn(
        deputy,
        "失礼いたしました。最初は代表番号におかけになりましたか。",
        "しつれいいたしました。さいしょはだいひょうばんごうにおかけになりましたか。",
        "Lần đầu gọi tổng đài?"
      ),
      turn(
        client,
        "ええ。そこから担当の方に代わりました。",
        "ええ。そこからたんとうのかたにかわりました。",
        "Vâng, rồi chuyển máy."
      ),
      turn(
        deputy,
        "では、代表番号の記録もあわせて確認し、違いをご説明します。",
        "では、だいひょうばんごうのきろくもあわせてかくにんし、ちがいをごせつめいします。",
        "Sẽ kiểm cả tổng đài và giải thích."
      )
    ],
    vocabulary: {
      逸失利益: {
        collocationJa: "逸失利益を主張する",
        collocationVi: "đòi lãi mất",
        exampleJa: "逸失利益の算定に用いた記録を残す。",
        exampleVi: "giữ căn cứ"
      },
      損害賠償: {
        collocationJa: "損害賠償を求める",
        collocationVi: "đòi bồi thường",
        exampleJa: "損害賠償に関するメールを保存した。",
        exampleVi: "lưu thư"
      },
      責任制限: {
        collocationJa: "責任制限を確認する",
        collocationVi: "xét giới hạn",
        exampleJa: "責任制限の交渉経緯をたどった。",
        exampleVi: "tra lịch sử"
      },
      法的見解: {
        collocationJa: "法的見解を求める",
        collocationVi: "hỏi ý pháp lý",
        exampleJa: "記録の写しを添えて法的見解を求めた。",
        exampleVi: "gửi bản sao"
      },
      証拠保全: {
        collocationJa: "証拠保全を行う",
        collocationVi: "giữ chứng cứ",
        exampleJa: "証拠保全の担当者と作業時刻を記録する。",
        exampleVi: "ghi người và giờ"
      },
      和解案: {
        collocationJa: "和解案を練る",
        collocationVi: "soạn hòa giải",
        exampleJa: "経緯が分かれば和解案を検討できる。",
        exampleVi: "cần diễn biến"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "返品を受け付けた記録がないと言われました。あなたは取引先から直接電話を受けた部長代理です。相手はすでに一度事情を説明しており、初めから話し直すことに抵抗を感じています。相手が訴えている具体的な不都合を一つ取り上げて、何を理解したかが伝わるように応答してください。まだ調査中の原因や責任まで確定したように聞こえないか、述語の主語を意識しましょう。資料をお願いする場合は使い道を、回答を待っていただく場合は次に連絡する時期か担当を添えてください。",
        promptVi: "Thiếu phiếu trả",
        modelJa:
          "受付記録が見当たらないとのことですね。伝票の原本と受信履歴を保全し、倉庫の責任者と確認します。",
        modelVi: "Giữ phiếu và lịch sử."
      },
      {
        promptJa:
          "先方の画面と自社の注文履歴で数量が違います。先方の部長に送る短い面談記録を作ってください。口頭で伺った内容とこちらが約束できる作業を分けて書きます。相手の説明を引用する部分では、どちらの見解かが後から読んでも分かる形を選びましょう。先方にお願いする作業がある場合は、必要な範囲を絞り、すでに頂いた資料を二度求めないようにします。自社で進める作業については、確認の相手、具体的な手順、回答の期限のいずれかを示し、社外向けの丁寧な文体で結んでください。",
        promptVi: "Lệch số lượng",
        modelJa:
          "画面には十件と表示されたと伺いました。弊社の注文履歴は変更せずに保存し、担当部署と両方の記録を照合します。",
        modelVi: "Giữ nguyên để so."
      }
    ]
  },
  "j1-w10-l04": {
    counterpart: { ja: "取引先の部長", vi: "Trưởng phòng đối tác" },
    dialogue: [
      turn(
        client,
        "損失は全部で二百万円です。昨日もそう申し上げました。",
        "そんしつはぜんぶでにひゃくまんえんです。きのうもそうもうしあげました。",
        "Đã báo mất hai triệu yên."
      ),
      turn(
        deputy,
        "はい。総額は確かに伺っております。",
        "はい。そうがくはたしかにうかがっております。",
        "Đã nhận tổng số."
      ),
      turn(
        client,
        "それなのに、また何が必要なんですか。",
        "それなのに、またなにがひつようなんですか。",
        "Cần gì nữa?"
      ),
      turn(
        deputy,
        "お申し出の損失内訳をご提示いただけますか。",
        "おもうしでのそんしつうちわけをごていじいただけますか。",
        "Xin chi tiết tổn thất."
      ),
      turn(
        client,
        "注文ごとにすべて書き出せと言うんですか。",
        "ちゅうもんごとにすべてかきだせというんですか。",
        "Liệt kê từng đơn sao?"
      ),
      turn(
        deputy,
        "いいえ。売上と追加の人件費を分けていただくだけで結構です。",
        "いいえ。うりあげとついかのじんけんひをわけていただくだけでけっこうです。",
        "Chỉ tách doanh thu và tiền công thêm."
      ),
      turn(
        client,
        "人件費の資料はもう送りましたよ。",
        "じんけんひのしりょうはもうおくりましたよ。",
        "Đã gửi tiền công."
      ),
      turn(
        deputy,
        "ありがとうございます。では、売上の計算に使われた数字だけで結構です。",
        "ありがとうございます。では、うりあげのけいさんにつかわれたすうじだけでけっこうです。",
        "Chỉ xin số liệu tính doanh thu."
      ),
      turn(
        client,
        "昨年の同じ日の数字でもいいですか。",
        "さくねんのおなじひのすうじでもいいですか。",
        "Cùng ngày năm ngoái được chứ?"
      ),
      turn(
        deputy,
        "はい。比較された日付も添えていただければ助かります。",
        "はい。ひかくされたひづけもそえていただければたすかります。",
        "Vâng, xin kèm ngày so sánh."
      )
    ],
    vocabulary: {
      逸失利益: {
        collocationJa: "逸失利益を主張する",
        collocationVi: "đòi lãi mất",
        exampleJa: "売上と逸失利益を別の欄に記す。",
        exampleVi: "tách doanh thu"
      },
      損害賠償: {
        collocationJa: "損害賠償を求める",
        collocationVi: "đòi bồi thường",
        exampleJa: "損害賠償の請求書に明細が付いていた。",
        exampleVi: "có chi tiết"
      },
      責任制限: {
        collocationJa: "責任制限を確認する",
        collocationVi: "xét giới hạn",
        exampleJa: "責任制限の話は金額確認の後に回した。",
        exampleVi: "để sau"
      },
      法的見解: {
        collocationJa: "法的見解を求める",
        collocationVi: "hỏi ý pháp lý",
        exampleJa: "追加資料で法的見解が変わる可能性がある。",
        exampleVi: "có thể đổi"
      },
      証拠保全: {
        collocationJa: "証拠保全を行う",
        collocationVi: "giữ chứng cứ",
        exampleJa: "添付資料も証拠保全の対象に含めた。",
        exampleVi: "cả tệp đính kèm"
      },
      和解案: {
        collocationJa: "和解案を練る",
        collocationVi: "soạn hòa giải",
        exampleJa: "内訳の訂正を和解案に反映した。",
        exampleVi: "sửa số"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "追加の運送費と保管料が一括で請求されています。あなたは取引先から直接電話を受けた部長代理です。相手はすでに一度事情を説明しており、初めから話し直すことに抵抗を感じています。相手が訴えている具体的な不都合を一つ取り上げて、何を理解したかが伝わるように応答してください。まだ調査中の原因や責任まで確定したように聞こえないか、述語の主語を意識しましょう。資料をお願いする場合は使い道を、回答を待っていただく場合は次に連絡する時期か担当を添えてください。",
        promptVi: "Phí gộp",
        modelJa:
          "追加のご負担について承りました。費目別に確認するため、運送費と保管料の内訳をお示しいただけますか。",
        modelVi: "Xin tách hai phí."
      },
      {
        promptJa:
          "既に頂いた請求書に作業時間だけがありません。先方の部長に送る短い面談記録を作ってください。口頭で伺った内容とこちらが約束できる作業を分けて書きます。相手の説明を引用する部分では、どちらの見解かが後から読んでも分かる形を選びましょう。先方にお願いする作業がある場合は、必要な範囲を絞り、すでに頂いた資料を二度求めないようにします。自社で進める作業については、確認の相手、具体的な手順、回答の期限のいずれかを示し、社外向けの丁寧な文体で結んでください。",
        promptVi: "Thiếu giờ làm",
        modelJa:
          "請求書は受領いたしました。追加作業の金額を照合するため、作業時間のみお知らせいただけますでしょうか。",
        modelVi: "Chỉ xin giờ."
      }
    ]
  },
  "j1-w10-l05": {
    counterpart: { ja: "取引先の部長", vi: "Trưởng phòng đối tác" },
    dialogue: [
      turn(
        client,
        "これまでの話は分かりました。いつ正式な返事をいただけますか。",
        "これまでのはなしはわかりました。いつせいしきなへんじをいただけますか。",
        "Bao giờ trả lời chính thức?"
      ),
      turn(
        deputy,
        "決裁の権限を持つ者から直接お答えしたいと考えております。",
        "けっさいのけんげんをもつものからちょくせつおこたえしたいとかんがえております。",
        "Xin để người có thẩm quyền trả lời."
      ),
      turn(
        client,
        "その方が出てくるまで、また一週間ですか。",
        "そのかたがでてくるまで、またいっしゅうかんですか。",
        "Lại chờ một tuần?"
      ),
      turn(
        deputy,
        "責任者同席のうえ、三営業日以内に正式回答します。",
        "せきにんしゃどうせきのうえ、さんえいぎょうびいないにせいしきかいとうします。",
        "Cùng người phụ trách trả lời trong ba ngày làm việc."
      ),
      turn(
        client,
        "それは今日から数えるんですか。",
        "それはきょうからかぞえるんですか。",
        "Tính từ hôm nay?"
      ),
      turn(
        deputy,
        "はい。本日を含めて、水曜日の夕方までです。",
        "はい。ほんじつをふくめて、すいようびのゆうがたまでです。",
        "Kể cả hôm nay, chậm nhất chiều thứ tư."
      ),
      turn(
        client,
        "水曜日は午後から外に出ています。午前中にできませんか。",
        "すいようびはごごからそとにでています。ごぜんちゅうにできませんか。",
        "Xin chuyển sang sáng thứ tư."
      ),
      turn(
        deputy,
        "では、十時からのご面談はいかがでしょうか。",
        "では、じゅうじからのごめんだんはいかがでしょうか。",
        "Gặp lúc mười giờ được chứ?"
      ),
      turn(
        client,
        "十時なら、こちらも営業の責任者が出られます。",
        "じゅうじなら、こちらもえいぎょうのせきにんしゃがでられます。",
        "Mười giờ trưởng kinh doanh dự được."
      ),
      turn(
        deputy,
        "ありがとうございます。私から本日中に、ご面談の内容をお送りします。",
        "ありがとうございます。わたしからほんじつじゅうに、ごめんだんのないようをおおくりします。",
        "Hôm nay tôi gửi nội dung họp."
      )
    ],
    vocabulary: {
      逸失利益: {
        collocationJa: "逸失利益を主張する",
        collocationVi: "đòi lãi mất",
        exampleJa: "逸失利益への回答期限を文書で伝えた。",
        exampleVi: "hẹn bằng văn bản"
      },
      損害賠償: {
        collocationJa: "損害賠償を求める",
        collocationVi: "đòi bồi thường",
        exampleJa: "損害賠償については部長が回答する予定だ。",
        exampleVi: "trưởng phòng đáp"
      },
      責任制限: {
        collocationJa: "責任制限を確認する",
        collocationVi: "xét giới hạn",
        exampleJa: "責任制限についての質問を議題に加えた。",
        exampleVi: "thêm mục"
      },
      法的見解: {
        collocationJa: "法的見解を求める",
        collocationVi: "hỏi ý pháp lý",
        exampleJa: "面談前に社内で法的見解を共有した。",
        exampleVi: "chia sẻ trước"
      },
      証拠保全: {
        collocationJa: "証拠保全を行う",
        collocationVi: "giữ chứng cứ",
        exampleJa: "証拠保全の状況を責任者が確認した。",
        exampleVi: "đã kiểm"
      },
      和解案: {
        collocationJa: "和解案を練る",
        collocationVi: "soạn hòa giải",
        exampleJa: "和解案の提示日と回答日を分けた。",
        exampleVi: "tách ngày"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "検品の結果について工場長による説明を求められました。あなたは取引先から直接電話を受けた部長代理です。相手はすでに一度事情を説明しており、初めから話し直すことに抵抗を感じています。相手が訴えている具体的な不都合を一つ取り上げて、何を理解したかが伝わるように応答してください。まだ調査中の原因や責任まで確定したように聞こえないか、述語の主語を意識しましょう。資料をお願いする場合は使い道を、回答を待っていただく場合は次に連絡する時期か担当を添えてください。",
        promptVi: "Hẹn quản đốc",
        modelJa:
          "工場長からの説明をご希望ですね。工場長同席のうえ、二営業日以内に検品の結果をご説明いたします。",
        modelVi: "Trong hai ngày làm việc."
      },
      {
        promptJa:
          "翌週の会議までに書面で回答する約束をしました。先方の部長に送る短い面談記録を作ってください。口頭で伺った内容とこちらが約束できる作業を分けて書きます。相手の説明を引用する部分では、どちらの見解かが後から読んでも分かる形を選びましょう。先方にお願いする作業がある場合は、必要な範囲を絞り、すでに頂いた資料を二度求めないようにします。自社で進める作業については、確認の相手、具体的な手順、回答の期限のいずれかを示し、社外向けの丁寧な文体で結んでください。",
        promptVi: "Hẹn văn bản",
        modelJa:
          "会議前に書面が必要と伺いました。品質責任者の確認を経て、今週金曜日の正午までに正式な回答をお届けします。",
        modelVi: "Trưa thứ sáu."
      }
    ]
  },
  "j1-w10-review": {
    counterpart: { ja: "取引先の部長", vi: "Trưởng phòng đối tác" },
    dialogue: [
      turn(
        client,
        "面談の前に一つ。二百万円を認めたと社内に伝えていいですか。",
        "めんだんのまえにひとつ。にひゃくまんえんをみとめたとしゃないにつたえていいですか。",
        "Báo nội bộ đã duyệt hai triệu nhé?"
      ),
      turn(
        deputy,
        "恐れ入りますが、伺ったのはご請求の金額です。",
        "おそれいりますが、うかがったのはごせいきゅうのきんがくです。",
        "Đó là số quý công ty yêu cầu."
      ),
      turn(
        client,
        "では、人件費のほうもまだ決まっていないんですか。",
        "では、じんけんひのほうもまだきまっていないんですか。",
        "Tiền công cũng chưa chốt?"
      ),
      turn(
        deputy,
        "追加のご負担は重く受け止めております。費用の負担については確認中です。",
        "ついかのごふたんはおもくうけとめております。ひようのふたんについてはかくにんちゅうです。",
        "Ghi nhận gánh nặng, đang xét bên chịu."
      ),
      turn(
        client,
        "こちらの資料に何か足りない点がありましたか。",
        "こちらのしりょうになにかたりないてんがありましたか。",
        "Còn thiếu gì?"
      ),
      turn(
        deputy,
        "内訳はそろいました。ただ、お電話の時刻に違いがございました。",
        "うちわけはそろいました。ただ、おでんわのじこくにちがいがございました。",
        "Đủ chi tiết, giờ gọi còn lệch."
      ),
      turn(
        client,
        "その記録は残してありますね。",
        "そのきろくはのこしてありますね。",
        "Đã giữ nhật ký chứ?"
      ),
      turn(
        deputy,
        "はい。代表番号の記録も保存し、法務にも共有しております。",
        "はい。だいひょうばんごうのきろくもほぞんし、ほうむにもきょうゆうしております。",
        "Đã giao pháp chế cả nhật ký tổng đài."
      ),
      turn(
        client,
        "それなら、水曜日に両方の記録を見ながら話しましょう。",
        "それなら、すいようびにりょうほうのきろくをみながらはなしましょう。",
        "Thứ tư cùng đối chiếu."
      ),
      turn(
        deputy,
        "承知しました。時刻の違いが分かる資料を私が用意いたします。",
        "しょうちしました。じこくのちがいがわかるしりょうをわたしがよういいたします。",
        "Tôi chuẩn bị bản so giờ."
      )
    ],
    vocabulary: {
      逸失利益: {
        collocationJa: "逸失利益を主張する",
        collocationVi: "đòi lãi mất",
        exampleJa: "逸失利益の計算から重複分を除いた。",
        exampleVi: "trừ trùng"
      },
      損害賠償: {
        collocationJa: "損害賠償を求める",
        collocationVi: "đòi bồi thường",
        exampleJa: "損害賠償と返金の希望を分けて聞いた。",
        exampleVi: "tách hoàn tiền"
      },
      責任制限: {
        collocationJa: "責任制限を確認する",
        collocationVi: "xét giới hạn",
        exampleJa: "旧版と新版で責任制限の表現が違った。",
        exampleVi: "khác bản"
      },
      法的見解: {
        collocationJa: "法的見解を求める",
        collocationVi: "hỏi ý pháp lý",
        exampleJa: "技術報告に法的見解を混ぜないようにした。",
        exampleVi: "tách kỹ thuật"
      },
      証拠保全: {
        collocationJa: "証拠保全を行う",
        collocationVi: "giữ chứng cứ",
        exampleJa: "証拠保全のため元の記録を別に保管した。",
        exampleVi: "giữ bản gốc"
      },
      和解案: {
        collocationJa: "和解案を練る",
        collocationVi: "soạn hòa giải",
        exampleJa: "費用負担の異なる二つの和解案を比べた。",
        exampleVi: "so hai cách"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "会場変更の費用を認めたと誤解されています。あなたは取引先から直接電話を受けた部長代理です。相手はすでに一度事情を説明しており、初めから話し直すことに抵抗を感じています。相手が訴えている具体的な不都合を一つ取り上げて、何を理解したかが伝わるように応答してください。まだ調査中の原因や責任まで確定したように聞こえないか、述語の主語を意識しましょう。資料をお願いする場合は使い道を、回答を待っていただく場合は次に連絡する時期か担当を添えてください。",
        promptVi: "Hiểu nhầm",
        modelJa:
          "ご負担が増えたとのお話は承りました。費用の分担はまだ決まっておりませんので、明日責任者からご説明します。",
        modelVi: "Mai làm rõ."
      },
      {
        promptJa:
          "障害報告と請求書で対象の日が異なります。先方の部長に送る短い面談記録を作ってください。口頭で伺った内容とこちらが約束できる作業を分けて書きます。相手の説明を引用する部分では、どちらの見解かが後から読んでも分かる形を選びましょう。先方にお願いする作業がある場合は、必要な範囲を絞り、すでに頂いた資料を二度求めないようにします。自社で進める作業については、確認の相手、具体的な手順、回答の期限のいずれかを示し、社外向けの丁寧な文体で結んでください。",
        promptVi: "Lệch ngày",
        modelJa:
          "停止日は月曜日と伺いました。請求書では火曜日となっておりますので、記録を保全したうえで両日の明細を照合いたします。",
        modelVi: "So hai ngày."
      }
    ]
  },
  "j1-w10-checkpoint": {
    counterpart: { ja: "取引先の部長", vi: "Trưởng phòng đối tác" },
    dialogue: [
      turn(
        client,
        "今日の面談で、注文を逃した理由は分かるんでしょうね。",
        "きょうのめんだんで、ちゅうもんをのがしたりゆうはわかるんでしょうね。",
        "Hôm nay rõ vì sao mất đơn chứ?"
      ),
      turn(
        deputy,
        "お待たせしました。まず、停止が二時間に及んだことをおわび申し上げます。",
        "おまたせしました。まず、ていしがにじかんにおよんだことをおわびもうしあげます。",
        "Xin lỗi vì ngừng hai giờ."
      ),
      turn(
        client,
        "最初の電話が四時だったことは確認できましたか。",
        "さいしょのでんわがよじだったことはかくにんできましたか。",
        "Xác nhận cuộc gọi lúc bốn chưa?"
      ),
      turn(
        deputy,
        "はい。代表番号の記録で確認できました。四時半は二回目でした。",
        "はい。だいひょうばんごうのきろくでかくにんできました。よじはんはにかいめでした。",
        "Đúng, bốn rưỡi là lần hai."
      ),
      turn(
        client,
        "その間に受けられなかった注文はどうなるんです。",
        "そのあいだにうけられなかったちゅうもんはどうなるんです。",
        "Đơn lỡ trong lúc đó thì sao?"
      ),
      turn(
        deputy,
        "売上への影響は重く受け止めております。ただ、件数にはまだ差があります。",
        "うりあげへのえいきょうはおもくうけとめております。ただ、けんすうにはまださがあります。",
        "Ghi nhận tác động, số đơn còn lệch."
      ),
      turn(
        client,
        "また資料をすべて出せということですか。",
        "またしりょうをすべてだせということですか。",
        "Lại nộp hết sao?"
      ),
      turn(
        deputy,
        "いいえ。電話で受けた注文の数だけ、ご確認いただけますか。",
        "いいえ。でんわでうけたちゅうもんのかずだけ、ごかくにんいただけますか。",
        "Chỉ xin số đơn qua điện thoại."
      ),
      turn(
        client,
        "それなら今ここでお答えできます。五件です。",
        "それならいまここでおこたえできます。ごけんです。",
        "Năm đơn."
      ),
      turn(
        deputy,
        "ありがとうございます。では、その五件を除いた金額について、責任者から正式にご回答いたします。",
        "ありがとうございます。では、そのごけんをのぞいたきんがくについて、せきにんしゃからせいしきにごかいとういたします。",
        "Người phụ trách sẽ trả lời sau khi trừ năm đơn."
      )
    ],
    vocabulary: {
      逸失利益: {
        collocationJa: "逸失利益を主張する",
        collocationVi: "đòi lãi mất",
        exampleJa: "逸失利益の見積もりに幅がある理由を尋ねた。",
        exampleVi: "hỏi chênh lệch"
      },
      損害賠償: {
        collocationJa: "損害賠償を求める",
        collocationVi: "đòi bồi thường",
        exampleJa: "損害賠償の協議に両社の責任者が出席した。",
        exampleVi: "hai bên dự"
      },
      責任制限: {
        collocationJa: "責任制限を確認する",
        collocationVi: "xét giới hạn",
        exampleJa: "責任制限の解釈に関する両社の差を整理した。",
        exampleVi: "so cách hiểu"
      },
      法的見解: {
        collocationJa: "法的見解を求める",
        collocationVi: "hỏi ý pháp lý",
        exampleJa: "法的見解への質問には担当者が答えた。",
        exampleVi: "đúng người đáp"
      },
      証拠保全: {
        collocationJa: "証拠保全を行う",
        collocationVi: "giữ chứng cứ",
        exampleJa: "双方が証拠保全の手順を確認し合った。",
        exampleVi: "cùng xác nhận"
      },
      和解案: {
        collocationJa: "和解案を練る",
        collocationVi: "soạn hòa giải",
        exampleJa: "和解案の持ち帰りを先方が希望した。",
        exampleVi: "xin xem lại"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "納期の誤案内で発生した費用の一部だけが確認済みです。あなたは取引先から直接電話を受けた部長代理です。相手はすでに一度事情を説明しており、初めから話し直すことに抵抗を感じています。相手が訴えている具体的な不都合を一つ取り上げて、何を理解したかが伝わるように応答してください。まだ調査中の原因や責任まで確定したように聞こえないか、述語の主語を意識しましょう。資料をお願いする場合は使い道を、回答を待っていただく場合は次に連絡する時期か担当を添えてください。",
        promptVi: "Xác minh một phần",
        modelJa:
          "ご案内の誤りをおわびします。送料は確認できましたが、保管料の回答は明細を確認するまで差し控えます。午後に私からご連絡します。",
        modelVi: "Chiều báo phí kho."
      },
      {
        promptJa:
          "電話注文とオンライン注文の重複が疑われます。先方の部長に送る短い面談記録を作ってください。口頭で伺った内容とこちらが約束できる作業を分けて書きます。相手の説明を引用する部分では、どちらの見解かが後から読んでも分かる形を選びましょう。先方にお願いする作業がある場合は、必要な範囲を絞り、すでに頂いた資料を二度求めないようにします。自社で進める作業については、確認の相手、具体的な手順、回答の期限のいずれかを示し、社外向けの丁寧な文体で結んでください。",
        promptVi: "Nghi trùng đơn",
        modelJa:
          "二つの経路でご注文いただいたと伺いました。双方の受付記録を保存して重複を確認し、明日中に責任者同席のうえご回答いたします。",
        modelVi: "Mai cùng trả lời."
      }
    ]
  }
};
