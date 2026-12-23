import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";

// J1 week 7, by slug.

const deputy: PilotSpeaker = { speakerJa: "部長代理", speakerVi: "Phó phòng", voice: "female" };
const officer: PilotSpeaker = {
  speakerJa: "執行役員",
  speakerVi: "Giám đốc điều hành",
  voice: "male"
};

const grammar = {
  "～を議論の出発点としたい": {
    structureJa:
      "名詞＋を議論の出発点としたい。会議の冒頭で何を共通の前提にして話し始めるかを提案する。相手の同意をまだ得ていない場合は「よろしいでしょうか」と確認する。例えば「先月の解約理由を議論の出発点としたいのですが、いかがでしょうか」。会議の進め方を提案する表現なので、後ろには、その話題を先に扱う理由を添えるとよい。例えば「まず既存の契約が何件残るかを議論の出発点としたいと思います。そこが決まらなければ、他の市場に何人回せるかも決まりません」。このように、前提から実際の判断に至る道筋を二文に分けて示す。",
    contrastJa:
      "「実績を議論の出発点としたい」はこれから検討するための土台を示す。「実績をもって結論としたい」では検討を終えることになる。前提自体に異論がないか、先に確かめておく。「実績を参考にしたい」では資料の一つに位置付けるだけで、話し合う順序までは指定しない。司会者から上席者に提案するなら「まず実績から検討してはいかがでしょうか」と疑問の形にしてもよい。",
    contrastVi: "Mở thảo luận.",
    pitfallVi: "Đừng dịch thành chốt ý."
  },
  "～とは限りません": {
    structureJa:
      "普通形＋とは限りません。名詞やナ形容詞の現在肯定では「だ」を挟む形も使う。一般に成り立つように見える関係に例外があると指摘し、検証の余地を残す。「問い合わせが多くても、契約に至るとは限りません」。否定がどこにかかるかにも注意したい。「価格を下げなければ売れないとは限りません」では、値下げをしなくても売れる場合があると言っている。否定が重なって聞き取りにくい場面では「今の価格でも売れる可能性はあります」と言い換え、何を確かめればよいかを続ける。",
    contrastJa:
      "「売れない」と断じると可能性を否定する。「売れるとは限らない」なら売れる場合も認めたうえで、予測の根拠を問い直せる。続けて例外が生じる条件を挙げると、慎重な言い方にも説得力が出る。例えば「試験期間中に売れても、通常の価格に戻した後も売れるとは限りません。割引をやめた翌月の注文数を確認しましょう」。譲歩の「ても」で認める事実を先に置くと、相手の調査そのものを否定せずに済む。",
    contrastVi: "Chưa chắc.",
    pitfallVi: "Tránh phủ định tuyệt đối."
  }
};
export const J1_W07: Readonly<Record<string, PilotLesson>> = {
  "j1-w07-l01": {
    dialogue: [
      turn(
        officer,
        "新しい市場に人を移す件だが、もう全員賛成だろう。",
        "あたらしいしじょうにひとをうつすけんだが、もうぜんいんさんせいだろう。",
        "Đều thuận chuyển người chứ?"
      ),
      turn(
        deputy,
        "方向性については、おっしゃる通りです。ただ、時期にはかなりの幅があります。",
        "ほうこうせいについては、おっしゃるとおりです。ただ、じきにはかなりのはばがあります。",
        "Vâng, thời điểm còn lệch."
      ),
      turn(
        officer,
        "では、会議で改めて何を話すんだ。",
        "では、かいぎであらためてなにをはなすんだ。",
        "Còn bàn gì?"
      ),
      turn(
        deputy,
        "方向性への賛否ではなく、移行速度を論点としたいと思います。",
        "ほうこうせいへのさんぴではなく、いこうそくどをろんてんとしたいとおもいます。",
        "Bàn tốc độ, hướng đã rõ."
      ),
      turn(
        officer,
        "一気に移すか、段階を踏むか、ということか。",
        "いっきにうつすか、だんかいをふむか、ということか。",
        "Một lượt hay từng đợt?"
      ),
      turn(
        deputy,
        "はい。営業は四月に半分、現場は一年かけて半分と考えています。",
        "はい。えいぎょうはしがつにはんぶん、げんばはいちねんかけてはんぶんとかんがえています。",
        "Tháng tư hay cả năm mới chuyển nửa."
      ),
      turn(
        officer,
        "その間、お客様への対応はどうなる。",
        "そのあいだ、おきゃくさまへのたいおうはどうなる。",
        "Ai lo khách?"
      ),
      turn(
        deputy,
        "今の人数でどこまで対応できるか、そこを議論の出発点としたいんです。",
        "いまのにんずうでどこまでたいおうできるか、そこをぎろんのしゅっぱつてんとしたいんです。",
        "Xét sức đội hiện có trước."
      ),
      turn(
        officer,
        "それなら先に、今の担当を外せない理由を聞こう。",
        "それならさきに、いまのたんとうをはずせないりゆうをきこう。",
        "Hỏi lý do giữ người trước."
      ),
      turn(
        deputy,
        "承知しました。四月に動ける人数を今日のうちに確認します。",
        "しょうちしました。しがつにうごけるにんずうをきょうのうちにかくにんします。",
        "Hôm nay chốt số người rảnh tháng tư."
      )
    ],
    vocabulary: {
      論点設計: {
        collocationJa: "論点設計を見直す",
        collocationVi: "đổi trọng tâm",
        exampleJa: "採決の前に論点設計の段階で抜け落ちた選択肢を拾い直そう。",
        exampleVi: "xét thêm hướng"
      },
      資源配分: {
        collocationJa: "資源配分を改める",
        collocationVi: "phân bổ lại",
        exampleJa: "増員の時期をずらすだけでも資源配分は変わる。",
        exampleVi: "lùi tuyển"
      },
      成熟市場: {
        collocationJa: "成熟市場に残る",
        collocationVi: "trụ lại",
        exampleJa: "成熟市場に残る営業担当の負担も試算した。",
        exampleVi: "tính tải"
      },
      成長仮説: {
        collocationJa: "成長仮説を検証する",
        collocationVi: "kiểm chứng",
        exampleJa: "移行を急ぐ前に成長仮説の前提を書き出した。",
        exampleVi: "ghi giả định"
      },
      同調圧力: {
        collocationJa: "同調圧力が働く",
        collocationVi: "áp lực thuận",
        exampleJa: "挙手で決めると同調圧力が働きやすい。",
        exampleVi: "giơ tay"
      },
      反証: {
        collocationJa: "反証を探す",
        collocationVi: "tìm phản chứng",
        exampleJa: "移行を遅らせるべきだという説にも反証はある。",
        exampleVi: "có ngoại lệ"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "海外出店には全員が賛成ですが、一年で何店開くかは白紙です。司会を務める部長代理として、出席者が同じ言葉を違う意味で使っていないか確かめ、今日決めたいことを具体的な問いにして提示してください。発言は二文程度にまとめます。最初の一文では、すでに共有できている点を認めるか、検討する範囲を絞ってください。次の一文では、担当者が手元の資料や現場の経験をもとに答えられるよう、時期や数量、判断の条件のいずれかを明示してください。",
        promptVi: "Mở bao nhiêu?",
        modelJa:
          "出店の是非ではなく、一年で何店までなら店長を育てられるかを論点としたいと思います。",
        modelVi: "Xét sức đào tạo."
      },
      {
        promptJa:
          "研修を一斉にオンラインに切り替えるよう求められました。執行役員に対して、どんな結果が出れば判断を変えるのかが分かるように、理由と次の一手を添えて答えてください。ここでは会議の結論がまだ出ていません。自分の提案と決定済みの事項を区別し、予想が外れた場合にも対応できる答え方を考えましょう。相手が「それなら次回までに何を調べればよいか」と問い返さずに済むよう、比較の対象や観察する数字を具体的に述べます。",
        promptVi: "Đổi đào tạo",
        modelJa: "移行速度を決める前に一部で試します。修了率が下がれば、対面の回も残します。",
        modelVi: "Giữ lớp nếu giảm."
      }
    ]
  },
  "j1-w07-l02": {
    dialogue: [
      turn(
        officer,
        "市場が三割も伸びるなら、今のうちに投資を増やしてはどうだ。",
        "しじょうがさんわりものびるなら、いまのうちにとうしをふやしてはどうだ。",
        "Tăng đầu tư đón mức 30%?"
      ),
      turn(
        deputy,
        "一点、気になるのが値引きです。新しいお客様ほど値引きを求めます。",
        "いってん、きになるのがねびきです。あたらしいおきゃくさまほどねびきをもとめます。",
        "Khách mới hay đòi giảm giá."
      ),
      turn(
        officer,
        "数が出れば、利益も増えるんじゃないか。",
        "かずがでれば、りえきもふえるんじゃないか。",
        "Bán nhiều lãi tăng chứ?"
      ),
      turn(
        deputy,
        "市場成長が収益成長につながるとは限りません。",
        "しじょうせいちょうがしゅうえきせいちょうにつながるとはかぎりません。",
        "Thị trường tăng chưa chắc lãi tăng."
      ),
      turn(officer, "何か根拠があるのか。", "なにかこんきょがあるのか。", "Dựa vào đâu?"),
      turn(
        deputy,
        "昨年は売上が二割増えましたが、利益率は半分に落ちました。",
        "さくねんはうりあげがにわりふえましたが、りえきりつははんぶんにおちました。",
        "Doanh thu tăng 20%, biên lãi còn nửa."
      ),
      turn(
        officer,
        "それは一時的な広告の影響ではないのか。",
        "それはいちじてきなこうこくのえいきょうではないのか。",
        "Do quảng cáo nhất thời?"
      ),
      turn(
        deputy,
        "広告をやめた後も、値引きだけは残っています。",
        "こうこくをやめたあとも、ねびきだけはのこっています。",
        "Ngừng quảng cáo vẫn giảm giá."
      ),
      turn(
        officer,
        "なるほど。値引きなしで売れた商品を見たいな。",
        "なるほど。ねびきなしでうれたしょうひんをみたいな。",
        "Tách phần bán nguyên giá."
      ),
      turn(
        deputy,
        "では、来週までに価格ごとの利益を比較しておきます。",
        "では、らいしゅうまでにかかくごとのりえきをひかくしておきます。",
        "Tuần sau so lãi theo giá."
      )
    ],
    vocabulary: {
      論点設計: {
        collocationJa: "論点設計を見直す",
        collocationVi: "đổi trọng tâm",
        exampleJa: "利益の出どころが分かるように論点設計を改めた。",
        exampleVi: "tìm nguồn lãi"
      },
      資源配分: {
        collocationJa: "資源配分を改める",
        collocationVi: "phân bổ lại",
        exampleJa: "粗利に応じた資源配分なら売上の順位とは逆になる。",
        exampleVi: "theo lãi gộp"
      },
      成熟市場: {
        collocationJa: "成熟市場に残る",
        collocationVi: "trụ lại",
        exampleJa: "成熟市場の保守契約が新事業の赤字を補っている。",
        exampleVi: "bù lỗ"
      },
      成長仮説: {
        collocationJa: "成長仮説を検証する",
        collocationVi: "kiểm chứng",
        exampleJa: "単価が下がれば当初の成長仮説は崩れる。",
        exampleVi: "giá giảm"
      },
      同調圧力: {
        collocationJa: "同調圧力が働く",
        collocationVi: "áp lực thuận",
        exampleJa: "好調な売上がかえって同調圧力を強めた。",
        exampleVi: "doanh số cao"
      },
      反証: {
        collocationJa: "反証を探す",
        collocationVi: "tìm phản chứng",
        exampleJa: "薄利でも成功した例を反証として挙げた。",
        exampleVi: "lãi mỏng"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "無料体験の登録が倍増し、有料会員も倍になると期待されています。司会を務める部長代理として、出席者が同じ言葉を違う意味で使っていないか確かめ、今日決めたいことを具体的な問いにして提示してください。発言は二文程度にまとめます。最初の一文では、すでに共有できている点を認めるか、検討する範囲を絞ってください。次の一文では、担当者が手元の資料や現場の経験をもとに答えられるよう、時期や数量、判断の条件のいずれかを明示してください。",
        promptVi: "Đổi sang trả phí",
        modelJa:
          "登録増がそのまま有料化につながるとは限りません。体験後に何人が残ったかを議論の出発点としたいと思います。",
        modelVi: "Xét số ở lại."
      },
      {
        promptJa:
          "来場者が増えた展示会に来年も出るかを聞かれました。執行役員に対して、どんな結果が出れば判断を変えるのかが分かるように、理由と次の一手を添えて答えてください。ここでは会議の結論がまだ出ていません。自分の提案と決定済みの事項を区別し、予想が外れた場合にも対応できる答え方を考えましょう。相手が「それなら次回までに何を調べればよいか」と問い返さずに済むよう、比較の対象や観察する数字を具体的に述べます。",
        promptVi: "Có dự tiếp?",
        modelJa:
          "人が集まっても受注できるとは限りません。商談一件当たりの費用が昨年を下回れば出展を勧めます。",
        modelVi: "So chi phí."
      }
    ]
  },
  "j1-w07-l03": {
    dialogue: [
      turn(
        officer,
        "この一覧表は数字が多いな。一つだけ確かめるなら、どれだ。",
        "このいちらんひょうはすうじがおおいな。ひとつだけたしかめるなら、どれだ。",
        "Chọn một số nào?"
      ),
      turn(
        deputy,
        "最も不確実な仮説は顧客獲得コストです。",
        "もっともふかくじつなかせつはこきゃくかくとくコストです。",
        "Bấp bênh nhất là phí thu hút khách."
      ),
      turn(
        officer,
        "単価のほうは、もう動かないのか。",
        "たんかのほうは、もううごかないのか。",
        "Đơn giá đã chắc?"
      ),
      turn(
        deputy,
        "価格は先方と合意しています。一方、広告費はまだ仮の数字です。",
        "かかくはせんぽうとごういしています。いっぽう、こうこくひはまだかりのすうじです。",
        "Giá đã chốt, phí quảng cáo tạm tính."
      ),
      turn(
        officer,
        "どうやってその数字を出したんだ。",
        "どうやってそのすうじをだしたんだ。",
        "Tính thế nào?"
      ),
      turn(
        deputy,
        "昨年の広告費を新しいお客様の数で割りました。",
        "さくねんのこうこくひをあたらしいおきゃくさまのかずでわりました。",
        "Chia phí cho số khách mới."
      ),
      turn(
        officer,
        "紹介で来た人まで入っていないか。",
        "しょうかいできたひとまではいっていないか。",
        "Kể cả khách được giới thiệu?"
      ),
      turn(
        deputy,
        "はい。そこを外すと、一件当たりの費用は倍になります。",
        "はい。そこをはずすと、いっけんあたりのひようはばいになります。",
        "Loại ra thì phí gấp đôi."
      ),
      turn(
        officer,
        "それでは今の予算で何社と契約できるかも変わるな。",
        "それではいまのよさんでなんしゃとけいやくできるかもかわるな。",
        "Số khách dự kiến cũng đổi."
      ),
      turn(
        deputy,
        "ご指摘の通りです。紹介と広告を分けて、改めて計算します。",
        "ごしてきのとおりです。しょうかいとこうこくをわけて、あらためてけいさんします。",
        "Tôi sẽ tính riêng từng nguồn."
      )
    ],
    vocabulary: {
      論点設計: {
        collocationJa: "論点設計を見直す",
        collocationVi: "đổi trọng tâm",
        exampleJa: "何を測れば結論が変わるかを考えるのが論点設計の第一歩だ。",
        exampleVi: "chọn biến"
      },
      資源配分: {
        collocationJa: "資源配分を改める",
        collocationVi: "phân bổ lại",
        exampleJa: "調査結果を待ってから来期の資源配分を決める。",
        exampleVi: "chờ khảo sát"
      },
      成熟市場: {
        collocationJa: "成熟市場に残る",
        collocationVi: "trụ lại",
        exampleJa: "成熟市場で得た紹介客には広告費がかからない。",
        exampleVi: "khách giới thiệu"
      },
      成長仮説: {
        collocationJa: "成長仮説を検証する",
        collocationVi: "kiểm chứng",
        exampleJa: "広告単価を変えて成長仮説の強さを測る。",
        exampleVi: "đổi đơn giá"
      },
      同調圧力: {
        collocationJa: "同調圧力が働く",
        collocationVi: "áp lực thuận",
        exampleJa: "担当者は同調圧力に負けて低い見積もりを出した。",
        exampleVi: "ước thấp"
      },
      反証: {
        collocationJa: "反証を探す",
        collocationVi: "tìm phản chứng",
        exampleJa: "紹介経由の実績が有力な反証になった。",
        exampleVi: "khách quen"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "通販の採算を左右するのは返品率ですが、まだ他社の数字しかありません。司会を務める部長代理として、出席者が同じ言葉を違う意味で使っていないか確かめ、今日決めたいことを具体的な問いにして提示してください。発言は二文程度にまとめます。最初の一文では、すでに共有できている点を認めるか、検討する範囲を絞ってください。次の一文では、担当者が手元の資料や現場の経験をもとに答えられるよう、時期や数量、判断の条件のいずれかを明示してください。",
        promptVi: "Tỷ lệ trả",
        modelJa:
          "最も不確実なのは返品率です。自社の試験販売でどこまで許容できるかを今日の論点にしませんか。",
        modelVi: "Chốt mức chịu được."
      },
      {
        promptJa:
          "新工場の原価見積もりで歩留まりの幅が大きくなっています。執行役員に対して、どんな結果が出れば判断を変えるのかが分かるように、理由と次の一手を添えて答えてください。ここでは会議の結論がまだ出ていません。自分の提案と決定済みの事項を区別し、予想が外れた場合にも対応できる答え方を考えましょう。相手が「それなら次回までに何を調べればよいか」と問い返さずに済むよう、比較の対象や観察する数字を具体的に述べます。",
        promptVi: "Tỷ lệ đạt",
        modelJa: "一番読めないのは歩留まりです。試作で九割に届かなければ設備の仕様から見直します。",
        modelVi: "Dưới 90% thì xét lại."
      }
    ]
  },
  "j1-w07-l04": {
    dialogue: [
      turn(
        officer,
        "会議の冒頭で私から案を説明しようか。",
        "かいぎのぼうとうでわたしからあんをせつめいしようか。",
        "Tôi trình trước nhé?"
      ),
      turn(
        deputy,
        "お気遣いありがとうございます。ただ、今回は少し順番を変えてもよろしいでしょうか。",
        "おきづかいありがとうございます。ただ、こんかいはすこしじゅんばんをかえてもよろしいでしょうか。",
        "Xin phép đổi thứ tự."
      ),
      turn(
        officer,
        "誰から話してもらうつもりだ。",
        "だれからはなしてもらうつもりだ。",
        "Ai trước?"
      ),
      turn(
        deputy,
        "反対意見を先に伺いたいと思います。",
        "はんたいいけんをさきにうかがいたいとおもいます。",
        "Xin nghe phản đối trước."
      ),
      turn(
        officer,
        "私が先に話すと、皆が遠慮するというわけか。",
        "わたしがさきにはなすと、みんながえんりょするというわけか。",
        "Sợ tôi nói rồi họ ngại?"
      ),
      turn(
        deputy,
        "昨日も、会議の後で初めて現場の不安を聞きました。",
        "きのうも、かいぎのあとではじめてげんばのふあんをききました。",
        "Hôm qua họp xong mới nghe lo ngại."
      ),
      turn(officer, "どんな不安だったんだ。", "どんなふあんだったんだ。", "Họ lo gì?"),
      turn(
        deputy,
        "人を減らせば、今のお客様を守れないのではないかと。",
        "ひとをへらせば、いまのおきゃくさまをまもれないのではないかと。",
        "Bớt người khó giữ khách."
      ),
      turn(
        officer,
        "それは聞いておきたい。私の意見は最後にしよう。",
        "それはきいておきたい。わたしのいけんはさいごにしよう。",
        "Tôi sẽ nói cuối."
      ),
      turn(
        deputy,
        "助かります。では、現場の課長に最初の発言をお願いします。",
        "たすかります。では、げんばのかちょうにさいしょのはつげんをおねがいします。",
        "Xin mời trưởng ban trước."
      )
    ],
    vocabulary: {
      論点設計: {
        collocationJa: "論点設計を見直す",
        collocationVi: "đổi trọng tâm",
        exampleJa: "発言の順序まで含めて論点設計を任された。",
        exampleVi: "xếp lượt"
      },
      資源配分: {
        collocationJa: "資源配分を改める",
        collocationVi: "phân bổ lại",
        exampleJa: "部門ごとの資源配分に異議を唱えたのは現場だった。",
        exampleVi: "tuyến đầu phản đối"
      },
      成熟市場: {
        collocationJa: "成熟市場に残る",
        collocationVi: "trụ lại",
        exampleJa: "成熟市場を軽視する風潮に技術部が警鐘を鳴らした。",
        exampleVi: "cảnh báo"
      },
      成長仮説: {
        collocationJa: "成長仮説を検証する",
        collocationVi: "kiểm chứng",
        exampleJa: "営業以外の立場からも成長仮説を批判してほしい。",
        exampleVi: "mời phản biện"
      },
      同調圧力: {
        collocationJa: "同調圧力が働く",
        collocationVi: "áp lực thuận",
        exampleJa: "無記名でも同調圧力が消えるとは言い切れない。",
        exampleVi: "vẫn chịu ép"
      },
      反証: {
        collocationJa: "反証を探す",
        collocationVi: "tìm phản chứng",
        exampleJa: "若手が示した反証で会議の流れが変わった。",
        exampleVi: "đổi hướng"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "新しい当番制について、部長の発案なので誰も口を開きません。司会を務める部長代理として、出席者が同じ言葉を違う意味で使っていないか確かめ、今日決めたいことを具体的な問いにして提示してください。発言は二文程度にまとめます。最初の一文では、すでに共有できている点を認めるか、検討する範囲を絞ってください。次の一文では、担当者が手元の資料や現場の経験をもとに答えられるよう、時期や数量、判断の条件のいずれかを明示してください。",
        promptVi: "Lịch trực",
        modelJa:
          "まず当番に入れない事情から伺いたいと思います。今の案で特に困るのはどの時間帯でしょうか。",
        modelVi: "Hỏi giờ khó trực."
      },
      {
        promptJa:
          "若手から匿名で反論が届き、採決を急ぐべきか相談されました。執行役員に対して、どんな結果が出れば判断を変えるのかが分かるように、理由と次の一手を添えて答えてください。ここでは会議の結論がまだ出ていません。自分の提案と決定済みの事項を区別し、予想が外れた場合にも対応できる答え方を考えましょう。相手が「それなら次回までに何を調べればよいか」と問い返さずに済むよう、比較の対象や観察する数字を具体的に述べます。",
        promptVi: "Ý ẩn danh",
        modelJa: "先に異論を取り上げましょう。試算の前提が覆るようなら、採決は次回に回します。",
        modelVi: "Sai giả định thì hoãn."
      }
    ]
  },
  "j1-w07-l05": {
    dialogue: [
      turn(
        officer,
        "この一億円、今日ここで全額を決める必要があるのか。",
        "このいちおくえん、きょうここでぜんがくをきめるひつようがあるのか。",
        "Duyệt cả 100 triệu hôm nay?"
      ),
      turn(
        deputy,
        "いいえ。まずは小さく始める案を用意しました。",
        "いいえ。まずはちいさくはじめるあんをよういしました。",
        "Có cách thử nhỏ."
      ),
      turn(officer, "具体的にはいくら使う。", "ぐたいてきにはいくらつかう。", "Chi bao nhiêu?"),
      turn(
        deputy,
        "投資の10パーセントで仮説検証を行い、次回判断します。",
        "とうしのじゅうパーセントでかせつけんしょうをおこない、じかいはんだんします。",
        "Thử bằng 10%, kỳ sau quyết."
      ),
      turn(
        officer,
        "その一千万円で何が分かるんだ。",
        "そのいっせんまんえんでなにがわかるんだ。",
        "10 triệu đủ đo gì?"
      ),
      turn(
        deputy,
        "一社との契約にいくらかかるか、二つの地域で比べます。",
        "いっしゃとのけいやくにいくらかかるか、ふたつのちいきでくらべます。",
        "So phí mỗi hợp đồng ở hai vùng."
      ),
      turn(
        officer,
        "安いほうだけを見て判断してはいけないよ。",
        "やすいほうだけをみてはんだんしてはいけないよ。",
        "Đừng chỉ nhìn nơi rẻ."
      ),
      turn(
        deputy,
        "もちろんです。どちらも上限を下回ることを条件にします。",
        "もちろんです。どちらもじょうげんをしたまわることをじょうけんにします。",
        "Cả hai phải dưới trần."
      ),
      turn(
        officer,
        "では、残りの九割はそれまで動かさないんだな。",
        "では、のこりのきゅうわりはそれまでうごかさないんだな。",
        "90% còn lại giữ nguyên?"
      ),
      turn(
        deputy,
        "はい。次回、結果をご覧いただくまでは発注しません。",
        "はい。じかい、けっかをごらんいただくまでははっちゅうしません。",
        "Chờ xem kết quả mới đặt."
      )
    ],
    vocabulary: {
      論点設計: {
        collocationJa: "論点設計を見直す",
        collocationVi: "đổi trọng tâm",
        exampleJa: "小さな実験で答えが出るように論点設計を工夫した。",
        exampleVi: "thử nhỏ"
      },
      資源配分: {
        collocationJa: "資源配分を改める",
        collocationVi: "phân bổ lại",
        exampleJa: "試験期間中の資源配分には上限を設けた。",
        exampleVi: "đặt trần"
      },
      成熟市場: {
        collocationJa: "成熟市場に残る",
        collocationVi: "trụ lại",
        exampleJa: "成熟市場の一地区だけを比較対象に選んだ。",
        exampleVi: "đối chứng"
      },
      成長仮説: {
        collocationJa: "成長仮説を検証する",
        collocationVi: "kiểm chứng",
        exampleJa: "試験販売で成長仮説を裏付ける数字が出た。",
        exampleVi: "có số liệu"
      },
      同調圧力: {
        collocationJa: "同調圧力が働く",
        collocationVi: "áp lực thuận",
        exampleJa: "同調圧力を避けるため評価は個別に頼んだ。",
        exampleVi: "chấm riêng"
      },
      反証: {
        collocationJa: "反証を探す",
        collocationVi: "tìm phản chứng",
        exampleJa: "反証が一件でも出たら試験を延長する。",
        exampleVi: "kéo dài thử"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "新製品の試作に予算の一割だけを使い、残りは保留します。司会を務める部長代理として、出席者が同じ言葉を違う意味で使っていないか確かめ、今日決めたいことを具体的な問いにして提示してください。発言は二文程度にまとめます。最初の一文では、すでに共有できている点を認めるか、検討する範囲を絞ってください。次の一文では、担当者が手元の資料や現場の経験をもとに答えられるよう、時期や数量、判断の条件のいずれかを明示してください。",
        promptVi: "Thử mẫu",
        modelJa:
          "投資の一〇％で耐久性を確かめたいと思います。次回は量産に進める強度が得られたかを議論しましょう。",
        modelVi: "Kiểm độ bền."
      },
      {
        promptJa:
          "全国配送の前に離島だけで試せないかと聞かれました。執行役員に対して、どんな結果が出れば判断を変えるのかが分かるように、理由と次の一手を添えて答えてください。ここでは会議の結論がまだ出ていません。自分の提案と決定済みの事項を区別し、予想が外れた場合にも対応できる答え方を考えましょう。相手が「それなら次回までに何を調べればよいか」と問い返さずに済むよう、比較の対象や観察する数字を具体的に述べます。",
        promptVi: "Thử ở đảo",
        modelJa: "予算の五％で離島への配送を試し、破損率が基準を超えれば梱包を改めて再試験します。",
        modelVi: "Vỡ nhiều thì gói lại."
      }
    ]
  },
  "j1-w07-review": {
    dialogue: [
      turn(
        officer,
        "東と西で結果が分かれたね。どちらも売上は伸びたんだろう。",
        "ひがしとにしでけっかがわかれたね。どちらもうりあげはのびたんだろう。",
        "Hai miền đều tăng doanh số?"
      ),
      turn(
        deputy,
        "ええ。ただ、西では一社当たりの費用が上限を超えました。",
        "ええ。ただ、にしではいっしゃあたりのひようがじょうげんをこえました。",
        "Miền tây vượt trần phí."
      ),
      turn(
        officer,
        "では、西の責任者に理由を聞く前に、東の成功を共有しよう。",
        "では、にしのせきにんしゃにりゆうをきくまえに、ひがしのせいこうをきょうゆうしよう。",
        "Nêu thành công phía đông trước."
      ),
      turn(
        deputy,
        "その前に、西の反対意見を伺えませんか。東と同じ条件とは限りません。",
        "そのまえに、にしのはんたいいけんをうかがえませんか。ひがしとおなじじょうけんとはかぎりません。",
        "Xin nghe phía tây, điều kiện có thể khác."
      ),
      turn(
        officer,
        "確かに、西には紹介してくれる人が少ないな。",
        "たしかに、にしにはしょうかいしてくれるひとがすくないな。",
        "Phía tây ít người giới thiệu."
      ),
      turn(
        deputy,
        "そこです。紹介がなくても利益が出るという前提を見直したいんです。",
        "そこです。しょうかいがなくてもりえきがでるというぜんていをみなおしたいんです。",
        "Xét lại lãi khi thiếu giới thiệu."
      ),
      turn(
        officer,
        "それでも東に人を移す件は進められるか。",
        "それでもひがしにひとをうつすけんはすすめられるか。",
        "Vẫn chuyển người sang đông?"
      ),
      turn(
        deputy,
        "東だけなら、四月から二人お願いできます。",
        "ひがしだけなら、しがつからふたりおねがいできます。",
        "Tháng tư xin hai người."
      ),
      turn(
        officer,
        "西の分はどうする。予定通りか。",
        "にしのぶんはどうする。よていどおりか。",
        "Còn phía tây?"
      ),
      turn(
        deputy,
        "移行を急がず、広告を変えてもう一度、費用を確かめます。",
        "いこうをいそがず、こうこくをかえてもういちど、ひようをたしかめます。",
        "Đổi quảng cáo, đo lại trước."
      )
    ],
    vocabulary: {
      論点設計: {
        collocationJa: "論点設計を見直す",
        collocationVi: "đổi trọng tâm",
        exampleJa: "地域差を見落としたのは論点設計の失敗だった。",
        exampleVi: "sót khác biệt"
      },
      資源配分: {
        collocationJa: "資源配分を改める",
        collocationVi: "phân bổ lại",
        exampleJa: "東西で異なる資源配分を認めることにした。",
        exampleVi: "tùy vùng"
      },
      成熟市場: {
        collocationJa: "成熟市場に残る",
        collocationVi: "trụ lại",
        exampleJa: "成熟市場にも開拓の余地があると支店長は言う。",
        exampleVi: "còn dư địa"
      },
      成長仮説: {
        collocationJa: "成長仮説を検証する",
        collocationVi: "kiểm chứng",
        exampleJa: "地方では本社の成長仮説が通用しなかった。",
        exampleVi: "sai ở tỉnh"
      },
      同調圧力: {
        collocationJa: "同調圧力が働く",
        collocationVi: "áp lực thuận",
        exampleJa: "支店では本社以上に同調圧力が強かった。",
        exampleVi: "chi nhánh"
      },
      反証: {
        collocationJa: "反証を探す",
        collocationVi: "tìm phản chứng",
        exampleJa: "都市部の結果だけでは地方の仮説への反証にならない。",
        exampleVi: "khác vùng"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "二つの支店で解約率に差があり、人員増の要望も異なります。司会を務める部長代理として、出席者が同じ言葉を違う意味で使っていないか確かめ、今日決めたいことを具体的な問いにして提示してください。発言は二文程度にまとめます。最初の一文では、すでに共有できている点を認めるか、検討する範囲を絞ってください。次の一文では、担当者が手元の資料や現場の経験をもとに答えられるよう、時期や数量、判断の条件のいずれかを明示してください。",
        promptVi: "Hai chi nhánh",
        modelJa:
          "増員の賛否より、どちらにいつ応援を出すかを論点にしましょう。まず解約率の高い支店の異論を伺います。",
        modelVi: "Nghe nơi mất khách."
      },
      {
        promptJa:
          "紹介制度の試行で応募は増えましたが採用は横ばいです。執行役員に対して、どんな結果が出れば判断を変えるのかが分かるように、理由と次の一手を添えて答えてください。ここでは会議の結論がまだ出ていません。自分の提案と決定済みの事項を区別し、予想が外れた場合にも対応できる答え方を考えましょう。相手が「それなら次回までに何を調べればよいか」と問い返さずに済むよう、比較の対象や観察する数字を具体的に述べます。",
        promptVi: "Thử giới thiệu",
        modelJa:
          "応募が増えても採用増につながるとは限りません。面接通過率が改善するまで全社展開は待ちます。",
        modelVi: "Chờ qua phỏng vấn."
      }
    ]
  },
  "j1-w07-checkpoint": {
    dialogue: [
      turn(
        officer,
        "今日の議事録には全員賛成とあるが、これで決裁に回せるか。",
        "きょうのぎじろくにはぜんいんさんせいとあるが、これでけっさいにまわせるか。",
        "Biên bản nhất trí, trình được chưa?"
      ),
      turn(
        deputy,
        "このままでは、全額の投資に合意したように読めます。",
        "このままでは、ぜんがくのとうしにごういしたようによめます。",
        "Dễ hiểu là duyệt hết."
      ),
      turn(
        officer,
        "合意したのは東への二人の異動だけだったな。",
        "ごういしたのはひがしへのふたりのいどうだけだったな。",
        "Mới chốt chuyển hai người sang đông."
      ),
      turn(
        deputy,
        "はい。西については、現場から追加の検証を求める声が出ました。",
        "はい。にしについては、げんばからついかのけんしょうをもとめるこえがでました。",
        "Phía tây muốn kiểm chứng thêm."
      ),
      turn(
        officer,
        "西もいずれ利益が出るという意見はどう扱う。",
        "にしもいずれりえきがでるといういけんはどうあつかう。",
        "Còn dự đoán sẽ có lãi?"
      ),
      turn(
        deputy,
        "見通しと事実を分けます。市場が伸びても、費用が下がるとは限りません。",
        "みとおしとじじつをわけます。しじょうがのびても、ひようがさがるとはかぎりません。",
        "Tách dự báo, phí chưa chắc giảm."
      ),
      turn(
        officer,
        "では、次回は何を決めると書こうか。",
        "では、じかいはなにをきめるとかこうか。",
        "Kỳ sau quyết gì?"
      ),
      turn(
        deputy,
        "西への移行時期です。費用が上限を超えたら延期します。",
        "にしへのいこうじきです。ひようがじょうげんをこえたらえんきします。",
        "Vượt trần thì hoãn chuyển."
      ),
      turn(
        officer,
        "その条件は反対した人にも確認してくれ。",
        "そのじょうけんははんたいしたひとにもかくにんしてくれ。",
        "Hỏi cả người phản đối."
      ),
      turn(
        deputy,
        "承知しました。異論が残れば、決裁の前に必ずお伝えします。",
        "しょうちしました。いろんがのこれば、けっさいのまえにかならずおつたえします。",
        "Còn bất đồng sẽ báo trước."
      )
    ],
    vocabulary: {
      論点設計: {
        collocationJa: "論点設計を見直す",
        collocationVi: "đổi trọng tâm",
        exampleJa: "論点設計の良し悪しは議事録の決定事項に表れる。",
        exampleVi: "xem biên bản"
      },
      資源配分: {
        collocationJa: "資源配分を改める",
        collocationVi: "phân bổ lại",
        exampleJa: "撤退条件を満たしたら直ちに資源配分を元に戻す。",
        exampleVi: "hoàn nguyên"
      },
      成熟市場: {
        collocationJa: "成熟市場に残る",
        collocationVi: "trụ lại",
        exampleJa: "成熟市場の顧客を失う費用まで計算に入れた。",
        exampleVi: "tính mất khách"
      },
      成長仮説: {
        collocationJa: "成長仮説を検証する",
        collocationVi: "kiểm chứng",
        exampleJa: "成長仮説を棄却する条件を先に決めた。",
        exampleVi: "định ngưỡng"
      },
      同調圧力: {
        collocationJa: "同調圧力が働く",
        collocationVi: "áp lực thuận",
        exampleJa: "社長の沈黙さえ同調圧力になり得る。",
        exampleVi: "im cũng ép"
      },
      反証: {
        collocationJa: "反証を探す",
        collocationVi: "tìm phản chứng",
        exampleJa: "決裁後も反証を受け付ける窓口を残した。",
        exampleVi: "vẫn tiếp nhận"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "購買の集約に合意した会議で、開始月だけが決まっていません。司会を務める部長代理として、出席者が同じ言葉を違う意味で使っていないか確かめ、今日決めたいことを具体的な問いにして提示してください。発言は二文程度にまとめます。最初の一文では、すでに共有できている点を認めるか、検討する範囲を絞ってください。次の一文では、担当者が手元の資料や現場の経験をもとに答えられるよう、時期や数量、判断の条件のいずれかを明示してください。",
        promptVi: "Gom mua hàng",
        modelJa:
          "集約の方向は確認できました。次は何月から一本化できるか、準備が遅れている拠点から伺いたいと思います。",
        modelVi: "Hỏi nơi chậm."
      },
      {
        promptJa:
          "二種類の広告のうち片方しか継続できません。執行役員に対して、どんな結果が出れば判断を変えるのかが分かるように、理由と次の一手を添えて答えてください。ここでは会議の結論がまだ出ていません。自分の提案と決定済みの事項を区別し、予想が外れた場合にも対応できる答え方を考えましょう。相手が「それなら次回までに何を調べればよいか」と問い返さずに済むよう、比較の対象や観察する数字を具体的に述べます。",
        promptVi: "Chọn quảng cáo",
        modelJa:
          "閲覧数だけでは効果が分かりません。同額で試して、契約一件当たりの費用が低いほうを残します。",
        modelVi: "So phí mỗi đơn."
      }
    ]
  }
};
