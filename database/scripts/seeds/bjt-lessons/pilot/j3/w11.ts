import type { PilotLesson } from "../index.js";

export const J3_W11: Readonly<Record<string, PilotLesson>> = {
  "j3-w11-l01": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "料金だけ見ると、A社がよさそうですね。",
        reading: "りょうきんだけみると、エーしゃがよさそうですね。",
        vietnamese: "Nhìn phí thì A có vẻ tốt."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "A社は安い一方で、遅延率が高いです。",
        reading: "エーしゃはやすいいっぽうで、ちえんりつがたかいです。",
        vietnamese: "A rẻ nhưng tỷ lệ chậm cao."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "遅れるのは遠い場所だけですか。",
        reading: "おくれるのはとおいばしょだけですか。",
        vietnamese: "Chỉ chậm ở nơi xa à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "いいえ。大阪でも遅れが出ています。",
        reading: "いいえ。おおさかでもおくれがでています。",
        vietnamese: "Không, Osaka cũng chậm."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "大阪には毎日、荷物を出していますね。",
        reading: "おおさかにはまいにち、にもつをだしていますね。",
        vietnamese: "Ta gửi Osaka hằng ngày nhỉ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。特に金曜日の荷物に遅れが多いです。",
        reading: "はい。とくにきんようびのにもつにおくれがおおいです。",
        vietnamese: "Vâng, nhất là hàng thứ sáu."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "金曜日だけ別の会社に頼めませんか。",
        reading: "きんようびだけべつのかいしゃにたのめませんか。",
        vietnamese: "Riêng thứ sáu thuê hãng khác nhé?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "その場合、A社の割引が使えなくなります。",
        reading: "そのばあい、エーしゃのわりびきがつかえなくなります。",
        vietnamese: "Vậy sẽ mất ưu đãi của A."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "割引の条件は荷物の数ですか。",
        reading: "わりびきのじょうけんはにもつのかずですか。",
        vietnamese: "Ưu đãi tùy số kiện à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。月に出す数で料金が変わるんです。",
        reading: "はい。つきにだすかずでりょうきんがかわるんです。",
        vietnamese: "Vâng, phí tùy số kiện mỗi tháng."
      }
    ],
    vocabulary: {
      配送会社: {
        collocationJa: "配送会社を選ぶ",
        collocationVi: "chọn hãng",
        exampleJa: "配送会社を選ぶときは、集荷に来る時間も調べます。",
        exampleVi: "Xét cả giờ lấy."
      },
      実績: {
        collocationJa: "実績に基づく",
        collocationVi: "dựa thực tế",
        exampleJa: "過去の実績に応じて割引の金額が決まります。",
        exampleVi: "Giảm theo lượng gửi."
      },
      遅延率: {
        collocationJa: "遅延率を比べる",
        collocationVi: "so tỷ lệ trễ",
        exampleJa: "遅延率を比べるには配送件数も必要です。",
        exampleVi: "Cần tổng số đơn."
      },
      契約期間: {
        collocationJa: "契約期間を延ばす",
        collocationVi: "gia hạn",
        exampleJa: "契約期間が短いと月々の料金が上がります。",
        exampleVi: "Kỳ ngắn phí cao."
      },
      比較: {
        collocationJa: "同じ条件で比較する",
        collocationVi: "so cùng điều kiện",
        exampleJa: "同じ重さの荷物で送料を比較しました。",
        exampleVi: "So cùng cân nặng."
      },
      推奨: {
        collocationJa: "推奨する理由",
        collocationVi: "lý do đề xuất",
        exampleJa: "料金だけを理由に一社を推奨するのは難しいです。",
        exampleVi: "Giá chưa đủ."
      }
    },
    grammar: {
      "～一方で": {
        structureJa:
          "動詞・い形容詞の普通形、または「名詞＋である」「な形容詞＋な」に「一方で」を続けます。同じ案の中にある二つの面を並べたり、二つの案の違いを示したりします。比較の対象が途中で変わる場合は、後半でも会社名を出すと聞き手が迷いません。割引が続く条件を確認し、遅れによる費用を別に計算します。",
        contrastJa:
          "料金が低い一方で、遅れが多いです。／料金が低いので、予算内に収まります。前者は異なる面を対等に取り上げています。後者では最初の内容を理由にして、そこから導かれる結果を述べています。評価の基準を一つに絞らずに検討するときは前者が便利です。",
        contrastVi: "Đối chiếu và giải thích lý do.",
        pitfallVi: "Không thêm だ sau 料金が低い."
      },
      "～を踏まえると": {
        structureJa:
          "判断の根拠となる事実や条件を表す名詞＋を踏まえると、提案や評価。比較した数字を読み上げるだけでなく、その中でどの点を重く見たかを聞き手に伝えます。別の条件では判断が変わるなら、その条件も添えてください。安さが一番大切な荷物と、到着の時刻が大切な荷物を分けて考えましょう。",
        contrastJa:
          "金曜日の配送状況を踏まえると、もう少し検討が必要です。／金曜日の配送状況について、もう少し検討が必要です。前者ではその情報をすでに判断の材料にしています。後者ではその情報自体がこれから話し合う対象です。",
        contrastVi: "Căn cứ và chủ đề.",
        pitfallVi: "Dùng を trước 踏まえると, không dùng に."
      }
    },
    productionTasks: [
      {
        promptJa:
          "会議室を選びます。駅前の会場は交通の便がよいのですが、利用料が予算を超えます。二つの面を一文で示し、費用を抑えるためにできることも提案してください。",
        promptVi: "So lợi và phí hội trường.",
        modelJa:
          "駅前の会場は便利な一方で、料金が予算を超えます。利用時間を短くできないか相談しましょう。",
        modelVi: "Gần ga tiện nhưng vượt quỹ, thử rút giờ thuê."
      },
      {
        promptJa:
          "新しい仕入れ先は価格が安いのですが、一度に大量に注文する必要があります。倉庫の空きが少ないことを考えて、安さだけで決められない理由を述べてください。",
        promptVi: "Cân nhắc kho nhỏ.",
        modelJa:
          "単価が安い一方で、最低注文数が多いです。今の倉庫に入るか先に確認する必要があります。",
        modelVi: "Giá thấp nhưng phải mua nhiều, cần kiểm sức chứa."
      }
    ]
  },
  "j3-w11-l02": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "先月はどちらも遅れが少なかったですね。",
        reading: "せんげつはどちらもおくれがすくなかったですね。",
        vietnamese: "Tháng trước cả hai ít trễ nhỉ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。ただ、B社は実績が安定しています。",
        reading: "はい。ただ、ビーしゃはじっせきがあんていしています。",
        vietnamese: "Vâng, nhưng B ổn định qua các tháng."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "どのくらい前まで調べましたか。",
        reading: "どのくらいまえまでしらべましたか。",
        vietnamese: "Xem ngược bao lâu?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "去年の今ごろまでです。月ごとにまとめました。",
        reading: "きょねんのいまごろまでです。つきごとにまとめました。",
        vietnamese: "Tới cùng kỳ năm ngoái, theo tháng."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "荷物の多い時期も変わりませんか。",
        reading: "にもつのおおいじきもかわりませんか。",
        vietnamese: "Mùa nhiều hàng vẫn vậy à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "年末も大きな変化はありませんでした。",
        reading: "ねんまつもおおきなへんかはありませんでした。",
        vietnamese: "Cuối năm cũng ít đổi."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "同じ地域で比べたんですよね。",
        reading: "おなじちいきでくらべたんですよね。",
        vietnamese: "So cùng khu vực chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "ええ。大阪に送った荷物だけで比べました。",
        reading: "ええ。おおさかにおくったにもつだけでくらべました。",
        vietnamese: "Vâng, chỉ hàng gửi Osaka."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "その一覧表をあとで送ってもらえますか。",
        reading: "そのいちらんひょうをあとでおくってもらえますか。",
        vietnamese: "Lát gửi bảng đó nhé?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。実際に届いた日も入れておきます。",
        reading: "はい。じっさいにとどいたひもいれておきます。",
        vietnamese: "Tôi thêm cả ngày giao thực tế."
      }
    ],
    vocabulary: {
      配送会社: {
        collocationJa: "配送会社を選ぶ",
        collocationVi: "chọn hãng",
        exampleJa: "配送会社から毎月の配達記録を取り寄せました。",
        exampleVi: "Xin dữ liệu tháng."
      },
      実績: {
        collocationJa: "実績に基づく",
        collocationVi: "dựa thực tế",
        exampleJa: "実績に基づく評価と営業の印象は違いました。",
        exampleVi: "Khác cảm nhận."
      },
      遅延率: {
        collocationJa: "遅延率を比べる",
        collocationVi: "so tỷ lệ trễ",
        exampleJa: "雪の多い月だけ遅延率が上がりました。",
        exampleVi: "Trễ vào tháng tuyết."
      },
      契約期間: {
        collocationJa: "契約期間を延ばす",
        collocationVi: "gia hạn",
        exampleJa: "契約期間中の記録を地域別にまとめています。",
        exampleVi: "Tổng hợp theo vùng."
      },
      比較: {
        collocationJa: "同じ条件で比較する",
        collocationVi: "so cùng điều kiện",
        exampleJa: "昨年との比較には季節の違いも考慮します。",
        exampleVi: "Xét mùa."
      },
      推奨: {
        collocationJa: "推奨する理由",
        collocationVi: "lý do đề xuất",
        exampleJa: "推奨する理由を実際の到着日で説明しました。",
        exampleVi: "Dẫn ngày thực giao."
      }
    },
    grammar: {
      "～一方で": {
        structureJa:
          "動詞・い形容詞の普通形、または「名詞＋である」「な形容詞＋な」に「一方で」を続けます。同じ案の中にある二つの面を並べたり、二つの案の違いを示したりします。比較の対象が途中で変わる場合は、後半でも会社名を出すと聞き手が迷いません。先月だけの数字と年間の傾向を区別します。",
        contrastJa:
          "実績が安定している一方で、費用は高めです。／実績が安定しているので、予定を立てやすいです。前者は異なる面を対等に取り上げています。後者では最初の内容を理由にして、そこから導かれる結果を述べています。評価の基準を一つに絞らずに検討するときは前者が便利です。",
        contrastVi: "Đối chiếu và giải thích lý do.",
        pitfallVi: "Không thêm だ sau 実績が安定している."
      },
      "～を踏まえると": {
        structureJa:
          "判断の根拠となる事実や条件を表す名詞＋を踏まえると、提案や評価。比較した数字を読み上げるだけでなく、その中でどの点を重く見たかを聞き手に伝えます。別の条件では判断が変わるなら、その条件も添えてください。季節によって荷物の数が変わるため、忙しい月を含めたかどうかも示します。",
        contrastJa:
          "過去一年の記録を踏まえると、もう少し検討が必要です。／過去一年の記録について、もう少し検討が必要です。前者ではその情報をすでに判断の材料にしています。後者ではその情報自体がこれから話し合う対象です。",
        contrastVi: "Căn cứ và chủ đề.",
        pitfallVi: "Dùng を trước 踏まえると, không dùng に."
      }
    },
    productionTasks: [
      {
        promptJa:
          "翻訳会社を比較しています。一社は直近の仕事だけ早く、もう一社は半年間すべての納期を守りました。どちらが安定しているか、期間を含めて説明してください。",
        promptVi: "Chọn bên ổn định.",
        modelJa:
          "一社目は今回だけ早かったのですが、二社目は半年間一度も遅れておらず、実績が安定しています。",
        modelVi: "Bên thứ hai nửa năm không trễ."
      },
      {
        promptJa:
          "修理を頼む会社が、忙しい時期にも約束した日までに作業を終えています。価格の差は小さいです。どんな実績を重視しているかを課長に伝えてください。",
        promptVi: "Nêu căn cứ chọn bên sửa.",
        modelJa:
          "料金に大きな差がないので、忙しい時期にも修理の期限を守ってきた実績を重視しています。",
        modelVi: "Giá gần nhau, ưu tiên đúng hẹn lúc bận."
      }
    ]
  },
  "j3-w11-l03": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "安定しているなら、B社に決めませんか。",
        reading: "あんていしているなら、ビーしゃにきめませんか。",
        vietnamese: "Ổn định thì chọn B nhé?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "その前に一点、契約期間はB社のほうが長いです。",
        reading: "そのまえにいってん、けいやくきかんはビーしゃのほうがながいです。",
        vietnamese: "Có điểm này, hợp đồng B dài hơn."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "途中で会社を変えられないんですか。",
        reading: "とちゅうでかいしゃをかえられないんですか。",
        vietnamese: "Giữa chừng không đổi được à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "変えられますが、追加の費用がかかります。",
        reading: "かえられますが、ついかのひようがかかります。",
        vietnamese: "Đổi được nhưng mất thêm phí."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "いつまでに連絡すればいいですか。",
        reading: "いつまでにれんらくすればいいですか。",
        vietnamese: "Cần báo trước bao lâu?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "契約が終わる一か月ほど前までです。",
        reading: "けいやくがおわるいっかげつほどまえまでです。",
        vietnamese: "Khoảng một tháng trước khi hết hạn."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "連絡しないと、どうなりますか。",
        reading: "れんらくしないと、どうなりますか。",
        vietnamese: "Không báo thì sao?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "同じ条件で契約が続きます。",
        reading: "おなじじょうけんでけいやくがつづきます。",
        vietnamese: "Hợp đồng tiếp tục với điều kiện cũ."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "それは忘れないようにしないといけませんね。",
        reading: "それはわすれないようにしないといけませんね。",
        vietnamese: "Cần nhớ việc đó đấy."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。判断する日を先に決めておきましょう。",
        reading: "はい。はんだんするひをさきにきめておきましょう。",
        vietnamese: "Vâng, ta chốt ngày quyết định trước."
      }
    ],
    vocabulary: {
      配送会社: {
        collocationJa: "配送会社を選ぶ",
        collocationVi: "chọn hãng",
        exampleJa: "配送会社を変更するには一か月前の通知が必要です。",
        exampleVi: "Báo trước một tháng."
      },
      実績: {
        collocationJa: "実績に基づく",
        collocationVi: "dựa thực tế",
        exampleJa: "実績を見てから来年の契約を決めます。",
        exampleVi: "Xem kết quả rồi ký."
      },
      遅延率: {
        collocationJa: "遅延率を比べる",
        collocationVi: "so tỷ lệ trễ",
        exampleJa: "遅延率が下がらない場合の条件も確認しましょう。",
        exampleVi: "Xét nếu vẫn trễ."
      },
      契約期間: {
        collocationJa: "契約期間を延ばす",
        collocationVi: "gia hạn",
        exampleJa: "契約期間を延ばすときには書面で合意します。",
        exampleVi: "Gia hạn bằng văn bản."
      },
      比較: {
        collocationJa: "同じ条件で比較する",
        collocationVi: "so cùng điều kiện",
        exampleJa: "途中で解約する場合の費用も比較に入れました。",
        exampleVi: "Tính phí hủy sớm."
      },
      推奨: {
        collocationJa: "推奨する理由",
        collocationVi: "lý do đề xuất",
        exampleJa: "長期契約を推奨する前に、出荷量の見通しを聞きます。",
        exampleVi: "Hỏi lượng dự kiến."
      }
    },
    grammar: {
      "～一方で": {
        structureJa:
          "動詞・い形容詞の普通形、または「名詞＋である」「な形容詞＋な」に「一方で」を続けます。同じ案の中にある二つの面を並べたり、二つの案の違いを示したりします。比較の対象が途中で変わる場合は、後半でも会社名を出すと聞き手が迷いません。契約の途中で条件を変更できるかどうかも大切です。",
        contrastJa:
          "割引が大きい一方で、契約が長くなります。／割引が大きいので、年間の費用が下がります。前者は異なる面を対等に取り上げています。後者では最初の内容を理由にして、そこから導かれる結果を述べています。評価の基準を一つに絞らずに検討するときは前者が便利です。",
        contrastVi: "Đối chiếu và giải thích lý do.",
        pitfallVi: "Không thêm だ sau 割引が大きい."
      },
      "～を踏まえると": {
        structureJa:
          "判断の根拠となる事実や条件を表す名詞＋を踏まえると、提案や評価。比較した数字を読み上げるだけでなく、その中でどの点を重く見たかを聞き手に伝えます。別の条件では判断が変わるなら、その条件も添えてください。何か月前に知らせる必要があるかによって、実際に判断できる期間も変わります。",
        contrastJa:
          "解約の条件を踏まえると、もう少し検討が必要です。／解約の条件について、もう少し検討が必要です。前者ではその情報をすでに判断の材料にしています。後者ではその情報自体がこれから話し合う対象です。",
        contrastVi: "Căn cứ và chủ đề.",
        pitfallVi: "Dùng を trước 踏まえると, không dùng に."
      }
    },
    productionTasks: [
      {
        promptJa:
          "コピー機の二つの契約案を比べます。月々の料金が安い案は三年契約で、もう一つは一年です。金額と期間を結び付けて長い契約の注意点を述べてください。",
        promptVi: "So hợp đồng thuê máy.",
        modelJa:
          "月額が安い案のほうが契約期間は二年長くなります。途中で機械を変える場合の費用を確認しましょう。",
        modelVi: "Gói rẻ dài hơn hai năm, cần kiểm phí đổi."
      },
      {
        promptJa:
          "保管場所を借ります。大きい倉庫は一年、小さい倉庫は半年から利用できます。来年の荷物の量が未定であることを踏まえて提案してください。",
        promptVi: "Đề xuất kỳ thuê.",
        modelJa:
          "大きい倉庫のほうが契約期間が長いです。来年の量が未定ですので、まず小さい倉庫を半年借りませんか。",
        modelVi: "Kho lớn thuê lâu hơn, thử kho nhỏ nửa năm nhé?"
      }
    ]
  },
  "j3-w11-l04": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "明日の会議でどちらを提案しますか。",
        reading: "あしたのかいぎでどちらをていあんしますか。",
        vietnamese: "Mai họp sẽ đề xuất bên nào?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "遅延実績を踏まえると、B社を推奨します。",
        reading: "ちえんじっせきをふまえると、ビーしゃをすいしょうします。",
        vietnamese: "Xét lịch sử chậm, tôi đề xuất B."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "費用が上がってもですか。",
        reading: "ひようがあがってもですか。",
        vietnamese: "Dù tốn hơn à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。今回は開店の前に届くことが条件です。",
        reading: "はい。こんかいはかいてんのまえにとどくことがじょうけんです。",
        vietnamese: "Vâng, lần này phải giao trước giờ mở cửa."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "遅れると、売るものがなくなりますからね。",
        reading: "おくれると、うるものがなくなりますからね。",
        vietnamese: "Trễ thì không có hàng bán nhỉ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "そうです。前回は営業が店まで届けました。",
        reading: "そうです。ぜんかいはえいぎょうがみせまでとどけました。",
        vietnamese: "Đúng, lần trước kinh doanh phải tự giao."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "そのときの費用も入れて比べましたか。",
        reading: "そのときのひようもいれてくらべましたか。",
        vietnamese: "Đã tính chi phí lần đó chưa?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "いえ、今は配送の料金だけです。",
        reading: "いえ、いまははいそうのりょうきんだけです。",
        vietnamese: "Chưa, mới tính cước."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "では、営業が使った時間も調べましょう。",
        reading: "では、えいぎょうがつかったじかんもしらべましょう。",
        vietnamese: "Vậy kiểm cả giờ công kinh doanh."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "会議までに、追加の費用として計算します。",
        reading: "かいぎまでに、ついかのひようとしてけいさんします。",
        vietnamese: "Tôi tính vào chi phí phát sinh trước họp."
      }
    ],
    vocabulary: {
      配送会社: {
        collocationJa: "配送会社を選ぶ",
        collocationVi: "chọn hãng",
        exampleJa: "早朝に対応できる配送会社は限られています。",
        exampleVi: "Ít hãng giao sớm."
      },
      実績: {
        collocationJa: "実績に基づく",
        collocationVi: "dựa thực tế",
        exampleJa: "開店前に納品した実績を重視しています。",
        exampleVi: "Ưu tiên giao trước giờ mở."
      },
      遅延率: {
        collocationJa: "遅延率を比べる",
        collocationVi: "so tỷ lệ trễ",
        exampleJa: "全体の遅延率よりも朝の便の数字を見てください。",
        exampleVi: "Xem riêng chuyến sáng."
      },
      契約期間: {
        collocationJa: "契約期間を延ばす",
        collocationVi: "gia hạn",
        exampleJa: "契約期間の長さは今回の提案の弱点です。",
        exampleVi: "Bất lợi vì kỳ dài."
      },
      比較: {
        collocationJa: "同じ条件で比較する",
        collocationVi: "so cùng điều kiện",
        exampleJa: "追加費用も含めて同じ条件で比較する必要があります。",
        exampleVi: "Tính cả phụ phí."
      },
      推奨: {
        collocationJa: "推奨する理由",
        collocationVi: "lý do đề xuất",
        exampleJa: "現場がこの案を推奨した理由は人手の不足です。",
        exampleVi: "Do thiếu người."
      }
    },
    grammar: {
      "～一方で": {
        structureJa:
          "動詞・い形容詞の普通形、または「名詞＋である」「な形容詞＋な」に「一方で」を続けます。同じ案の中にある二つの面を並べたり、二つの案の違いを示したりします。比較の対象が途中で変わる場合は、後半でも会社名を出すと聞き手が迷いません。到着が遅れた場合に、自社の人が代わりに届ける費用も考えます。",
        contrastJa:
          "朝の便が多い一方で、追加料金がかかります。／朝の便が多いので、開店に間に合います。前者は異なる面を対等に取り上げています。後者では最初の内容を理由にして、そこから導かれる結果を述べています。評価の基準を一つに絞らずに検討するときは前者が便利です。",
        contrastVi: "Đối chiếu và giải thích lý do.",
        pitfallVi: "Không thêm だ sau 朝の便が多い."
      },
      "～を踏まえると": {
        structureJa:
          "判断の根拠となる事実や条件を表す名詞＋を踏まえると、提案や評価。比較した数字を読み上げるだけでなく、その中でどの点を重く見たかを聞き手に伝えます。別の条件では判断が変わるなら、その条件も添えてください。利用者が必要とする時刻に届くことを優先して提案します。",
        contrastJa:
          "開店前の納品実績を踏まえると、もう少し検討が必要です。／開店前の納品実績について、もう少し検討が必要です。前者ではその情報をすでに判断の材料にしています。後者ではその情報自体がこれから話し合う対象です。",
        contrastVi: "Căn cứ và chủ đề.",
        pitfallVi: "Dùng を trước 踏まえると, không dùng に."
      }
    },
    productionTasks: [
      {
        promptJa:
          "二つの印刷会社を比較します。色の違いによるやり直しが少ない会社は高めです。今回の仕事は納期に余裕がありません。実績と条件を結び付けて推薦してください。",
        promptVi: "Chọn nhà in khi gấp.",
        modelJa:
          "過去の印刷実績と今回の納期を踏まえると、少し高くてもやり直しの少ない会社を推奨します。",
        modelVi: "Gấp nên chọn nơi ít in lại dù đắt."
      },
      {
        promptJa:
          "研修には遠方からの参加者が多く、午前の開始では宿泊費がかかります。交通と費用の両方を根拠に、開始時刻の変更を提案してください。",
        promptVi: "Đề xuất học chiều.",
        modelJa: "参加者の移動時間と宿泊費を踏まえると、午後から始めるのがよいと思います。",
        modelVi: "Xét giờ đi và phí nghỉ, nên học chiều."
      }
    ]
  },
  "j3-w11-l05": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "長い契約をいきなり結ぶのは心配です。",
        reading: "ながいけいやくをいきなりむすぶのはしんぱいです。",
        vietnamese: "Tôi ngại ký dài hạn ngay."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "まず三か月の試行契約を交渉します。",
        reading: "まずさんかげつのしこうけいやくをこうしょうします。",
        vietnamese: "Tôi sẽ đàm phán thử ba tháng trước."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "B社が応じなかったらどうしますか。",
        reading: "ビーしゃがおうじなかったらどうしますか。",
        vietnamese: "Nếu B không chịu?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "大阪だけで始められないか聞いてみます。",
        reading: "おおさかだけではじめられないかきいてみます。",
        vietnamese: "Tôi hỏi thử riêng Osaka."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "試す間は何を記録しますか。",
        reading: "ためすあいだはなにをきろくしますか。",
        vietnamese: "Thời gian thử ghi gì?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "約束の時間に届いたかを店に聞きます。",
        reading: "やくそくのじかんにとどいたかをみせにききます。",
        vietnamese: "Hỏi cửa hàng có nhận đúng giờ không."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "料金のほうも忘れないでください。",
        reading: "りょうきんのほうもわすれないでください。",
        vietnamese: "Nhớ cả cước nhé."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。追加の費用も含めて月ごとに出します。",
        reading: "はい。ついかのひようもふくめてつきごとにだします。",
        vietnamese: "Vâng, tính cả phụ phí theo tháng."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "では、いつ結果を見せてもらえますか。",
        reading: "では、いつけっかをみせてもらえますか。",
        vietnamese: "Vậy lúc nào có kết quả?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "最初の一か月が終わったところで一度、ご報告します。",
        reading: "さいしょのいっかげつがおわったところでいちど、ごほうこくします。",
        vietnamese: "Hết tháng đầu tôi báo một lần."
      }
    ],
    vocabulary: {
      配送会社: {
        collocationJa: "配送会社を選ぶ",
        collocationVi: "chọn hãng",
        exampleJa: "配送会社と試行の条件を話し合いました。",
        exampleVi: "Bàn điều kiện thử."
      },
      実績: {
        collocationJa: "実績に基づく",
        collocationVi: "dựa thực tế",
        exampleJa: "試行中の実績は店長が毎日記録します。",
        exampleVi: "Ghi hằng ngày."
      },
      遅延率: {
        collocationJa: "遅延率を比べる",
        collocationVi: "so tỷ lệ trễ",
        exampleJa: "目標の遅延率を先に決めておきます。",
        exampleVi: "Đặt ngưỡng trước."
      },
      契約期間: {
        collocationJa: "契約期間を延ばす",
        collocationVi: "gia hạn",
        exampleJa: "試しに使う間も契約期間に含まれますか。",
        exampleVi: "Tính cả lúc thử?"
      },
      比較: {
        collocationJa: "同じ条件で比較する",
        collocationVi: "so cùng điều kiện",
        exampleJa: "試す前の記録を残すと比較が簡単です。",
        exampleVi: "Lưu mốc ban đầu."
      },
      推奨: {
        collocationJa: "推奨する理由",
        collocationVi: "lý do đề xuất",
        exampleJa: "契約の継続を推奨するには、まだ資料が足りません。",
        exampleVi: "Chưa đủ căn cứ."
      }
    },
    grammar: {
      "～一方で": {
        structureJa:
          "動詞・い形容詞の普通形、または「名詞＋である」「な形容詞＋な」に「一方で」を続けます。同じ案の中にある二つの面を並べたり、二つの案の違いを示したりします。比較の対象が途中で変わる場合は、後半でも会社名を出すと聞き手が迷いません。試行中と正式な契約の後では条件が異なることがあります。",
        contrastJa:
          "短い期間で試せる一方で、割引はありません。／短い期間で試せるので、結果を早く確認できます。前者は異なる面を対等に取り上げています。後者では最初の内容を理由にして、そこから導かれる結果を述べています。評価の基準を一つに絞らずに検討するときは前者が便利です。",
        contrastVi: "Đối chiếu và giải thích lý do.",
        pitfallVi: "Không thêm だ sau 短い期間で試せる."
      },
      "～を踏まえると": {
        structureJa:
          "判断の根拠となる事実や条件を表す名詞＋を踏まえると、提案や評価。比較した数字を読み上げるだけでなく、その中でどの点を重く見たかを聞き手に伝えます。別の条件では判断が変わるなら、その条件も添えてください。正式に契約した場合に限って使える割引を、試行中の金額に入れないようにします。",
        contrastJa:
          "試行中の料金を踏まえると、もう少し検討が必要です。／試行中の料金について、もう少し検討が必要です。前者ではその情報をすでに判断の材料にしています。後者ではその情報自体がこれから話し合う対象です。",
        contrastVi: "Căn cứ và chủ đề.",
        pitfallVi: "Dùng を trước 踏まえると, không dùng に."
      }
    },
    productionTasks: [
      {
        promptJa:
          "清掃を外部に頼む予定ですが、いきなり全館を任せるのは不安です。どの場所で何か月試すかと、試した後に見る項目を説明してください。",
        promptVi: "Đề xuất thử dịch vụ vệ sinh.",
        modelJa:
          "まず受付だけで二か月試せるよう交渉します。清掃にかかる時間と仕上がりを確認してから範囲を広げます。",
        modelVi: "Thử sảnh hai tháng, xét giờ và chất lượng."
      },
      {
        promptJa:
          "新しい弁当の業者は一年契約を希望しています。社員の意見を先に聞くため、短い期間の利用を交渉することと、結果を判断する方法を伝えてください。",
        promptVi: "Thương lượng thử cơm.",
        modelJa:
          "まず一か月の試行を交渉します。利用した社員に味と量を聞いたうえで、年間契約を検討します。",
        modelVi: "Thử một tháng, hỏi vị và lượng rồi xét ký năm."
      }
    ]
  },
  "j3-w11-review": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "A社から新しい見積もりが届きましたよ。",
        reading: "エーしゃからあたらしいみつもりがとどきましたよ。",
        vietnamese: "A vừa gửi báo giá mới."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "前のものより、さらに安くなっていますね。",
        reading: "まえのものより、さらにやすくなっていますね。",
        vietnamese: "Còn rẻ hơn trước nhỉ."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "これなら大阪も任せられませんか。",
        reading: "これならおおさかもまかせられませんか。",
        vietnamese: "Vậy giao cả Osaka được chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "金曜日の遅れについて何か説明はありましたか。",
        reading: "きんようびのおくれについてなにかせつめいはありましたか。",
        vietnamese: "Họ giải thích việc trễ thứ sáu chưa?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "来月から車を増やすそうです。",
        reading: "らいげつからくるまをふやすそうです。",
        vietnamese: "Họ bảo tháng sau tăng xe."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、まだ結果は出ていないんですね。",
        reading: "では、まだけっかはでていないんですね。",
        vietnamese: "Vậy chưa có kết quả thực tế."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "ええ。今ある記録で判断するしかありません。",
        reading: "ええ。いまあるきろくではんだんするしかありません。",
        vietnamese: "Ừ, đành dựa trên ghi chép hiện có."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "急ぎの荷物はB社のままにしたいです。",
        reading: "いそぎのにもつはビーしゃのままにしたいです。",
        vietnamese: "Hàng gấp tôi muốn giữ B."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "急ぎでないものはどうしますか。",
        reading: "いそぎでないものはどうしますか。",
        vietnamese: "Còn hàng không gấp?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "A社に頼んだ場合の合計を出してみます。",
        reading: "エーしゃにたのんだばあいのごうけいをだしてみます。",
        vietnamese: "Tôi tính tổng nếu giao cho A."
      }
    ],
    vocabulary: {
      配送会社: {
        collocationJa: "配送会社を選ぶ",
        collocationVi: "chọn hãng",
        exampleJa: "二つの配送会社で荷物を分ける方法もあります。",
        exampleVi: "Chia hai hãng."
      },
      実績: {
        collocationJa: "実績に基づく",
        collocationVi: "dựa thực tế",
        exampleJa: "新しい便にはまだ十分な実績がありません。",
        exampleVi: "Tuyến mới ít dữ liệu."
      },
      遅延率: {
        collocationJa: "遅延率を比べる",
        collocationVi: "so tỷ lệ trễ",
        exampleJa: "月末の遅延率を別に計算してみました。",
        exampleVi: "Tách cuối tháng."
      },
      契約期間: {
        collocationJa: "契約期間を延ばす",
        collocationVi: "gia hạn",
        exampleJa: "契約期間が同じでも割引の条件が異なります。",
        exampleVi: "Cùng kỳ khác ưu đãi."
      },
      比較: {
        collocationJa: "同じ条件で比較する",
        collocationVi: "so cùng điều kiện",
        exampleJa: "新旧の見積書を並べて比較しました。",
        exampleVi: "Đối chiếu báo giá."
      },
      推奨: {
        collocationJa: "推奨する理由",
        collocationVi: "lý do đề xuất",
        exampleJa: "急ぎの場合は時間を指定できる便を推奨します。",
        exampleVi: "Gấp chọn chuyến hẹn giờ."
      }
    },
    grammar: {
      "～一方で": {
        structureJa:
          "動詞・い形容詞の普通形、または「名詞＋である」「な形容詞＋な」に「一方で」を続けます。同じ案の中にある二つの面を並べたり、二つの案の違いを示したりします。比較の対象が途中で変わる場合は、後半でも会社名を出すと聞き手が迷いません。計画が決まったことと、実際に結果が出たことを分けて伝えます。",
        contrastJa:
          "車が増える一方で、料金も変わります。／車が増えるので、運べる量が増えます。前者は異なる面を対等に取り上げています。後者では最初の内容を理由にして、そこから導かれる結果を述べています。評価の基準を一つに絞らずに検討するときは前者が便利です。",
        contrastVi: "Đối chiếu và giải thích lý do.",
        pitfallVi: "Không thêm だ sau 車が増える."
      },
      "～を踏まえると": {
        structureJa:
          "判断の根拠となる事実や条件を表す名詞＋を踏まえると、提案や評価。比較した数字を読み上げるだけでなく、その中でどの点を重く見たかを聞き手に伝えます。別の条件では判断が変わるなら、その条件も添えてください。見積もりの変更で何が変わり、何が分からないままかを説明します。",
        contrastJa:
          "今ある記録を踏まえると、もう少し検討が必要です。／今ある記録について、もう少し検討が必要です。前者ではその情報をすでに判断の材料にしています。後者ではその情報自体がこれから話し合う対象です。",
        contrastVi: "Căn cứ và chủ đề.",
        pitfallVi: "Dùng を trước 踏まえると, không dùng に."
      }
    },
    productionTasks: [
      {
        promptJa:
          "夜行便は安いのですが、朝の到着時刻が一定しません。展示会に使う見本と、予備の資料を別々に送れます。どちらをどの便にするか理由とともに提案してください。",
        promptVi: "Chia hàng theo độ gấp.",
        modelJa:
          "夜行便は安い一方で、到着時刻が不安定です。予備の資料だけ夜行便にし、見本は時間指定の便で送りましょう。",
        modelVi: "Tài liệu dự phòng đi đêm, mẫu gửi hẹn giờ."
      },
      {
        promptJa:
          "ある支店で新しい機械の故障が減りました。ただし使い始めて一週間です。すぐに全店に導入する案について、確認できたことと不足している根拠を分けて述べてください。",
        promptVi: "Đánh giá một tuần thử.",
        modelJa:
          "故障は減りましたが、実績はまだ一週間だけです。忙しい月の結果も見てから全店への導入を判断したいです。",
        modelVi: "Ít hỏng hơn nhưng cần xem cả tháng bận."
      }
    ]
  },
  "j3-w11-checkpoint": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "B社との交渉はどうなりましたか。",
        reading: "ビーしゃとのこうしょうはどうなりましたか。",
        vietnamese: "Đàm phán với B thế nào?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "大阪に限って、三か月なら試せるとのことです。",
        reading: "おおさかにかぎって、さんかげつならためせるとのことです。",
        vietnamese: "Họ cho thử ba tháng riêng Osaka."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "料金は最初の話と同じですか。",
        reading: "りょうきんはさいしょのはなしとおなじですか。",
        vietnamese: "Cước như ban đầu chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。ただし、試す間は割引がありません。",
        reading: "はい。ただし、ためすあいだはわりびきがありません。",
        vietnamese: "Vâng, nhưng lúc thử không giảm giá."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "それでも試す意味はありますか。",
        reading: "それでもためすいみはありますか。",
        vietnamese: "Vậy có đáng thử không?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。開店に間に合うか、実際の荷物で確認できます。",
        reading: "はい。かいてんにまにあうか、じっさいのにもつでかくにんできます。",
        vietnamese: "Có, kiểm được giao kịp mở cửa không."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "三か月のあと、自動で契約が続くんですか。",
        reading: "さんかげつのあと、じどうでけいやくがつづくんですか。",
        vietnamese: "Sau ba tháng tự gia hạn à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "いいえ。続ける場合は改めて契約します。",
        reading: "いいえ。つづけるばあいはあらためてけいやくします。",
        vietnamese: "Không, muốn tiếp tục phải ký lại."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "では、条件を書いた資料を用意してください。",
        reading: "では、じょうけんをかいたしりょうをよういしてください。",
        vietnamese: "Vậy soạn tài liệu ghi điều kiện."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "承知しました。比較に使う項目も一緒にお送りします。",
        reading: "しょうちしました。ひかくにつかうこうもくもいっしょにおおくりします。",
        vietnamese: "Vâng, tôi gửi kèm tiêu chí so sánh."
      }
    ],
    vocabulary: {
      配送会社: {
        collocationJa: "配送会社を選ぶ",
        collocationVi: "chọn hãng",
        exampleJa: "配送会社に報告を求める項目を決めました。",
        exampleVi: "Chốt mục báo cáo."
      },
      実績: {
        collocationJa: "実績に基づく",
        collocationVi: "dựa thực tế",
        exampleJa: "実績と予測を分けて会議で説明します。",
        exampleVi: "Tách số và dự báo."
      },
      遅延率: {
        collocationJa: "遅延率を比べる",
        collocationVi: "so tỷ lệ trễ",
        exampleJa: "遅延率の計算には取り消した注文を含めません。",
        exampleVi: "Loại đơn hủy."
      },
      契約期間: {
        collocationJa: "契約期間を延ばす",
        collocationVi: "gia hạn",
        exampleJa: "契約期間が終わる前に最終評価を行います。",
        exampleVi: "Đánh giá trước hạn."
      },
      比較: {
        collocationJa: "同じ条件で比較する",
        collocationVi: "so cùng điều kiện",
        exampleJa: "二社の比較結果を一枚にまとめました。",
        exampleVi: "Tóm tắt một trang."
      },
      推奨: {
        collocationJa: "推奨する理由",
        collocationVi: "lý do đề xuất",
        exampleJa: "推奨した案が採用され、来月から試すことになりました。",
        exampleVi: "Tháng sau thử."
      }
    },
    grammar: {
      "～一方で": {
        structureJa:
          "動詞・い形容詞の普通形、または「名詞＋である」「な形容詞＋な」に「一方で」を続けます。同じ案の中にある二つの面を並べたり、二つの案の違いを示したりします。比較の対象が途中で変わる場合は、後半でも会社名を出すと聞き手が迷いません。試しやすくなる反面、比較に必要な量の記録が集まるか確認が必要です。",
        contrastJa:
          "地域を限定できる一方で、件数は少なくなります。／地域を限定できるので、小規模に始められます。前者は異なる面を対等に取り上げています。後者では最初の内容を理由にして、そこから導かれる結果を述べています。評価の基準を一つに絞らずに検討するときは前者が便利です。",
        contrastVi: "Đối chiếu và giải thích lý do.",
        pitfallVi: "Không thêm だ sau 地域を限定できる."
      },
      "～を踏まえると": {
        structureJa:
          "判断の根拠となる事実や条件を表す名詞＋を踏まえると、提案や評価。比較した数字を読み上げるだけでなく、その中でどの点を重く見たかを聞き手に伝えます。別の条件では判断が変わるなら、その条件も添えてください。試した地域の結果をほかの地域にも使えるかどうかは別に判断します。",
        contrastJa:
          "対象地域の件数を踏まえると、もう少し検討が必要です。／対象地域の件数について、もう少し検討が必要です。前者ではその情報をすでに判断の材料にしています。後者ではその情報自体がこれから話し合う対象です。",
        contrastVi: "Căn cứ và chủ đề.",
        pitfallVi: "Dùng を trước 踏まえると, không dùng に."
      }
    },
    productionTasks: [
      {
        promptJa:
          "新しい受付サービスは応答が早い反面、契約期間が長くなります。現在のお客様の不満と契約の条件を考慮して、試したい期間と評価方法を述べてください。",
        promptVi: "Chọn kỳ và cách đánh giá.",
        modelJa:
          "待ち時間への不満を踏まえると、新しいサービスが有力です。契約が長いので、まず三か月試して応答時間を比べたいです。",
        modelVi: "Khách ngại chờ, nên thử ba tháng và so giờ phản hồi."
      },
      {
        promptJa:
          "二社のうち、遠い工場は加工費が安く、近い工場は予定どおりに届く割合が高いです。発売日を変えられない商品に限った提案をして、次の交渉内容を示してください。",
        promptVi: "Chọn xưởng cho hàng ra mắt.",
        modelJa:
          "納品の実績を踏まえると、発売日が決まっている商品には近い工場を推奨します。数量に応じた割引を交渉します。",
        modelVi: "Chọn xưởng gần vì đúng hạn, xin giảm theo lượng."
      }
    ]
  }
};
