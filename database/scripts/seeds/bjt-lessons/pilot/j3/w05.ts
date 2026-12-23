import type { PilotLesson } from "../index.js";

export const J3_W05: Readonly<Record<string, PilotLesson>> = {
  "j3-w05-l01": {
    counterpart: {
      ja: "取引先の田中",
      vi: "Anh Tanaka bên đối tác"
    },
    dialogue: [
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "さくら商事の田中と申します。",
        reading: "さくらしょうじのたなかともうします。",
        vietnamese: "Tôi là Tanaka bên Sakura."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "田中様、いつも大変お世話になっております。",
        reading: "たなかさま、いつもたいへんおせわになっております。",
        vietnamese: "Cảm ơn anh luôn hỗ trợ."
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "こちらこそ。山田さんをお願いできますか。",
        reading: "こちらこそ。やまださんをおねがいできますか。",
        vietnamese: "Tôi cũng vậy. Cho gặp anh Yamada nhé?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "あいにく、山田は外出中でございます。",
        reading: "あいにく、やまだはがいしゅつちゅうでございます。",
        vietnamese: "Tiếc là anh ấy ra ngoài rồi ạ."
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "では、また午後にかけます。",
        reading: "では、またごごにかけます。",
        vietnamese: "Vậy chiều tôi gọi lại."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "よろしければ、こちらからお電話いたしますが。",
        reading: "よろしければ、こちらからおでんわいたしますが。",
        vietnamese: "Để bên tôi gọi lại nhé?"
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "そうですか。契約更新の件なんです。",
        reading: "そうですか。けいやくこうしんのけんなんです。",
        vietnamese: "Vậy à. Tôi hỏi việc gia hạn."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "契約更新の件でございますね。",
        reading: "けいやくこうしんのけんでございますね。",
        vietnamese: "Về gia hạn hợp đồng ạ."
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "ええ、詳しいことは山田さんと話します。",
        reading: "ええ、くわしいことはやまださんとはなします。",
        vietnamese: "Vâng, chi tiết tôi nói riêng với anh ấy."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "かしこまりました。山田にそのように申し伝えます。",
        reading: "かしこまりました。やまだにそのようにもうしつたえます。",
        vietnamese: "Tôi sẽ nhắn lại như vậy."
      }
    ],
    vocabulary: {
      契約更新: {
        collocationJa: "契約更新の手続き",
        collocationVi: "thủ tục gia hạn",
        exampleJa: "契約更新のご案内は担当の者がお持ちいたします。",
        exampleVi: "Phụ trách mang thông báo."
      },
      外出: {
        collocationJa: "外出先から戻る",
        collocationVi: "đi ngoài về",
        exampleJa: "外出先から戻った山田に伝言を渡しました。",
        exampleVi: "Đã đưa lời nhắn."
      },
      戻り予定: {
        collocationJa: "戻り予定を確認する",
        collocationVi: "hỏi giờ về",
        exampleJa: "朝の会議で全員の戻り予定を確認します。",
        exampleVi: "Hỏi giờ về khi họp."
      },
      差し支え: {
        collocationJa: "差し支えなければ",
        collocationVi: "nếu tiện",
        exampleJa: "差し支えなければ、担当の名前をお聞かせください。",
        exampleVi: "Xin tên phụ trách."
      },
      会社名: {
        collocationJa: "会社名を伺う",
        collocationVi: "hỏi tên công ty",
        exampleJa: "電話に出たら最初に会社名を名乗ります。",
        exampleVi: "Xưng tên công ty trước."
      },
      折り返し: {
        collocationJa: "折り返しの電話",
        collocationVi: "cuộc gọi lại",
        exampleJa: "折り返しの電話を希望する方が増えました。",
        exampleVi: "Nhiều người muốn được gọi lại."
      }
    },
    grammar: {
      "お～いたします": {
        structureJa:
          "お＋動詞のます形から「ます」を取った形＋いたします。電話を受けた自分や自社の者が、相手のために行う動作を低く表します。漢語には「ご連絡いたします」のように「ご」を付けるものがあります。最初のあいさつで日頃の感謝を伝えた後、どちらから電話をかけるかを提案します。",
        contrastJa:
          "こちらからお電話いたします。／お電話になりますか。最初の文では動作をするのはこちらの会社の人です。後の文では、電話の相手がその動作をするかどうかを尋ねています。主語が省かれていても、動作の向きから判断しましょう。",
        contrastVi: "Mình làm và khách làm.",
        pitfallVi: "Đừng dùng お電話になります cho mình."
      },
      "～ていらっしゃいますか": {
        structureJa:
          "動詞のて形＋いらっしゃいますか。「～ていますか」の尊敬語です。電話の相手が今どんな状態にあるのか、またはすでに何かを行っているのかを丁寧に尋ねます。長く待たせたかどうかを確かめる場合は、返事を受けてからおわびの言葉を添えます。",
        contrastJa:
          "電話を待っていらっしゃいますか。／電話を待っております。前者は相手側への問いかけで、後者は自分や自社の者の状況を述べる言い方です。電話では相手の顔が見えないので、分かりにくい場合は名前を添えましょう。",
        contrastVi: "Kính khách, khiêm mình.",
        pitfallVi: "Giữ dạng 電話を待って trước いらっしゃいますか."
      }
    },
    productionTasks: [
      {
        promptJa:
          "毎月注文をくださる取引先から電話があり、相手が名乗りました。初対面のあいさつではなく、これまでのお付き合いに対する感謝を示し、担当の佐藤に電話をつないでください。",
        promptVi: "Chào khách quen rồi nối máy.",
        modelJa:
          "いつも大変お世話になっております。担当の佐藤におつなぎいたしますので、少々お待ちください。",
        modelVi: "Cảm ơn anh. Xin chờ tôi nối máy Sato."
      },
      {
        promptJa:
          "長く取引している印刷会社に、初めてあなたが電話をかけます。会社同士の関係を意識してあいさつをし、自分の名前と、見本が届いたことを知らせてください。",
        promptVi: "Gọi báo đã nhận mẫu.",
        modelJa:
          "いつもお世話になっております。営業のファムと申します。本日、見本を受け取りましたので、お電話いたしました。",
        modelVi: "Phạm phòng kinh doanh xin cảm ơn. Mẫu đã đến."
      }
    ]
  },
  "j3-w05-l02": {
    counterpart: {
      ja: "取引先の田中",
      vi: "Anh Tanaka bên đối tác"
    },
    dialogue: [
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "先ほどの件で、山田さんに代わってください。",
        reading: "さきほどのけんで、やまださんにかわってください。",
        vietnamese: "Cho gặp anh Yamada về việc vừa rồi."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "恐れ入ります。会社名とお名前を伺ってもよろしいでしょうか。",
        reading: "おそれいります。かいしゃめいとおなまえをうかがってもよろしいでしょうか。",
        vietnamese: "Xin cho biết công ty và quý danh."
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "さくらの田中です。",
        reading: "さくらのたなかです。",
        vietnamese: "Tanaka bên Sakura."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "さくら商事の田中様でいらっしゃいますか。",
        reading: "さくらしょうじのたなかさまでいらっしゃいますか。",
        vietnamese: "Anh Tanaka bên Sakura Shoji ạ?"
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "はい。営業部の田中です。",
        reading: "はい。えいぎょうぶのたなかです。",
        vietnamese: "Vâng, phòng kinh doanh."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "失礼いたしました。山田は今、席を外しております。",
        reading: "しつれいいたしました。やまだはいま、せきをはずしております。",
        vietnamese: "Xin lỗi, anh Yamada đang vắng mặt."
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "さっき送った書類を見てほしいんです。",
        reading: "さっきおくったしょるいをみてほしいんです。",
        vietnamese: "Tôi muốn anh ấy xem hồ sơ vừa gửi."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "書類の確認でございますね。お急ぎでしょうか。",
        reading: "しょるいのかくにんでございますね。おいそぎでしょうか。",
        vietnamese: "Kiểm hồ sơ ạ. Có gấp không?"
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "今日中に見てもらえれば大丈夫です。",
        reading: "きょうじゅうにみてもらえればだいじょうぶです。",
        vietnamese: "Trong hôm nay là được."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "本日中に確認するよう、山田に伝えます。",
        reading: "ほんじつじゅうにかくにんするよう、やまだにつたえます。",
        vietnamese: "Tôi nhắn anh ấy xem trong hôm nay."
      }
    ],
    vocabulary: {
      契約更新: {
        collocationJa: "契約更新の手続き",
        collocationVi: "thủ tục gia hạn",
        exampleJa: "契約更新の窓口は会社名の変更も受け付けています。",
        exampleVi: "Nhận cả đổi tên."
      },
      外出: {
        collocationJa: "外出先から戻る",
        collocationVi: "đi ngoài về",
        exampleJa: "外出中に届いた書類には受取人の名前を付けておきます。",
        exampleVi: "Ghi tên người nhận."
      },
      戻り予定: {
        collocationJa: "戻り予定を確認する",
        collocationVi: "hỏi giờ về",
        exampleJa: "戻り予定が分からない場合は、時刻を約束しません。",
        exampleVi: "Chưa rõ thì đừng hẹn."
      },
      差し支え: {
        collocationJa: "差し支えなければ",
        collocationVi: "nếu tiện",
        exampleJa: "もう一度お名前を伺っても差し支えありませんか。",
        exampleVi: "Xin nhắc lại tên."
      },
      会社名: {
        collocationJa: "会社名を伺う",
        collocationVi: "hỏi tên công ty",
        exampleJa: "会社名の漢字を一文字ずつ確認しました。",
        exampleVi: "Soát từng chữ."
      },
      折り返し: {
        collocationJa: "折り返しの電話",
        collocationVi: "cuộc gọi lại",
        exampleJa: "折り返しの際は部署名もお伝えください。",
        exampleVi: "Gọi lại nhớ nêu phòng."
      }
    },
    grammar: {
      "お～いたします": {
        structureJa:
          "お＋動詞のます形から「ます」を取った形＋いたします。電話を受けた自分や自社の者が、相手のために行う動作を低く表します。漢語には「ご連絡いたします」のように「ご」を付けるものがあります。書類を送った人が相手なのか自分なのかで、同じ動詞でも敬語の形が変わります。",
        contrastJa:
          "こちらからお送りいたします。／お送りになりますか。最初の文では動作をするのはこちらの会社の人です。後の文では、電話の相手がその動作をするかどうかを尋ねています。主語が省かれていても、動作の向きから判断しましょう。",
        contrastVi: "Mình làm và khách làm.",
        pitfallVi: "送り dùng お, không dùng ご."
      },
      "～ていらっしゃいますか": {
        structureJa:
          "動詞のて形＋いらっしゃいますか。「～ていますか」の尊敬語です。電話の相手が今どんな状態にあるのか、またはすでに何かを行っているのかを丁寧に尋ねます。同じ名字の方がいるとき、担当している仕事を聞けば相手を区別できます。",
        contrastJa:
          "営業を担当していらっしゃいますか。／営業を担当しております。前者は相手側への問いかけで、後者は自分や自社の者の状況を述べる言い方です。電話では相手の顔が見えないので、分かりにくい場合は名前を添えましょう。",
        contrastVi: "Kính khách, khiêm mình.",
        pitfallVi: "Giữ dạng 営業を担当して trước いらっしゃいますか."
      }
    },
    productionTasks: [
      {
        promptJa:
          "周りの音で相手の会社名だけが聞き取れませんでした。田中さんという名前は分かっています。聞こえた部分を繰り返し、足りない情報だけを丁寧に聞き直してください。",
        promptVi: "Hỏi lại tên công ty.",
        modelJa:
          "田中様でいらっしゃいますね。お電話が少し遠いようです。もう一度、会社名を伺ってもよろしいでしょうか。",
        modelVi: "Anh Tanaka ạ, hơi khó nghe. Xin nhắc tên công ty."
      },
      {
        promptJa:
          "会社の名前だけを告げて部長を呼んでほしいと言われました。どの部署のどなたからの電話かを部長に伝えるため、必要な情報を一度に伺ってください。",
        promptVi: "Hỏi phòng và tên.",
        modelJa: "部長におつなぎする前に、恐れ入りますが、部署名とお名前をお聞かせいただけますか。",
        modelVi: "Trước khi nối máy xin cho biết phòng và tên."
      }
    ]
  },
  "j3-w05-l03": {
    counterpart: {
      ja: "取引先の田中",
      vi: "Anh Tanaka bên đối tác"
    },
    dialogue: [
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "山田さんはもうお戻りですか。",
        reading: "やまださんはもうおもどりですか。",
        vietnamese: "Anh Yamada về chưa?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "申し訳ございません。山田はただいま外出しております。",
        reading: "もうしわけございません。やまだはただいまがいしゅつしております。",
        vietnamese: "Xin lỗi, anh ấy đang ra ngoài."
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "何時ごろ戻られますか。",
        reading: "なんじごろもどられますか。",
        vietnamese: "Khoảng mấy giờ về?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "三時に戻る予定でございます。",
        reading: "さんじにもどるよていでございます。",
        vietnamese: "Dự kiến ba giờ ạ."
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "では、三時に伺ってもいいですか。",
        reading: "では、さんじにうかがってもいいですか。",
        vietnamese: "Vậy ba giờ tôi qua nhé?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "お約束の時間はお決まりでしょうか。",
        reading: "おやくそくのじかんはおきまりでしょうか。",
        vietnamese: "Anh đã hẹn giờ chưa ạ?"
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "いいえ、近くまで来たものですから。",
        reading: "いいえ、ちかくまできたものですから。",
        vietnamese: "Chưa, tôi tiện đường qua."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "それでしたら、まず山田に確認いたします。",
        reading: "それでしたら、まずやまだにかくにんいたします。",
        vietnamese: "Vậy để tôi hỏi anh ấy trước."
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "では、連絡を待ってから伺います。",
        reading: "では、れんらくをまってからうかがいます。",
        vietnamese: "Tôi chờ báo rồi qua."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "ありがとうございます。お電話でお知らせいたします。",
        reading: "ありがとうございます。おでんわでおしらせいたします。",
        vietnamese: "Cảm ơn anh, tôi sẽ gọi báo."
      }
    ],
    vocabulary: {
      契約更新: {
        collocationJa: "契約更新の手続き",
        collocationVi: "thủ tục gia hạn",
        exampleJa: "契約更新の面談は予約が必要です。",
        exampleVi: "Cần hẹn trước."
      },
      外出: {
        collocationJa: "外出先から戻る",
        collocationVi: "đi ngoài về",
        exampleJa: "担当者の外出の理由までお話しする必要はありません。",
        exampleVi: "Không cần kể lý do."
      },
      戻り予定: {
        collocationJa: "戻り予定を確認する",
        collocationVi: "hỏi giờ về",
        exampleJa: "戻り予定より早く着いたので先に受付へ連絡しました。",
        exampleVi: "Về sớm, báo lễ tân."
      },
      差し支え: {
        collocationJa: "差し支えなければ",
        collocationVi: "nếu tiện",
        exampleJa: "明日の午後でしたら、訪問しても差し支えありません。",
        exampleVi: "Chiều mai đến được."
      },
      会社名: {
        collocationJa: "会社名を伺う",
        collocationVi: "hỏi tên công ty",
        exampleJa: "受付で会社名と訪問先を記入してください。",
        exampleVi: "Ghi công ty và nơi gặp."
      },
      折り返し: {
        collocationJa: "折り返しの電話",
        collocationVi: "cuộc gọi lại",
        exampleJa: "折り返しのお電話で訪問の日時を決めましょう。",
        exampleVi: "Gọi lại chốt lịch."
      }
    },
    grammar: {
      "お～いたします": {
        structureJa:
          "お＋動詞のます形から「ます」を取った形＋いたします。電話を受けた自分や自社の者が、相手のために行う動作を低く表します。漢語には「ご連絡いたします」のように「ご」を付けるものがあります。約束の時間が決まっていないときは、確認した結果を知らせるところまでを引き受けます。",
        contrastJa:
          "こちらからお知らせいたします。／お知らせになりますか。最初の文では動作をするのはこちらの会社の人です。後の文では、電話の相手がその動作をするかどうかを尋ねています。主語が省かれていても、動作の向きから判断しましょう。",
        contrastVi: "Mình làm và khách làm.",
        pitfallVi: "Không thêm します sau いたします."
      },
      "～ていらっしゃいますか": {
        structureJa:
          "動詞のて形＋いらっしゃいますか。「～ていますか」の尊敬語です。電話の相手が今どんな状態にあるのか、またはすでに何かを行っているのかを丁寧に尋ねます。訪問を受けられるか判断する前に、相手がすでに移動しているかを確かめます。",
        contrastJa:
          "近くに来ていらっしゃいますか。／近くに来ております。前者は相手側への問いかけで、後者は自分や自社の者の状況を述べる言い方です。電話では相手の顔が見えないので、分かりにくい場合は名前を添えましょう。",
        contrastVi: "Kính khách, khiêm mình.",
        pitfallVi: "Giữ dạng 近くに来て trước いらっしゃいますか."
      }
    },
    productionTasks: [
      {
        promptJa:
          "先方から「鈴木課長はいますか」と聞かれました。鈴木さんは外出しており、戻る時刻が決まっていません。社外の方に上司をどう呼ぶかに注意して答えてください。",
        promptVi: "Báo Suzuki vắng.",
        modelJa:
          "鈴木はただいま外出しております。申し訳ございませんが、戻りの時刻はまだ決まっておりません。",
        modelVi: "Suzuki ra ngoài, chưa rõ giờ về."
      },
      {
        promptJa:
          "取引先が予約なしで訪ねたいと電話してきました。担当者は午後に戻る予定ですが、面談できるかはまだ分かりません。予定と約束を区別して応対してください。",
        promptVi: "Chưa hẹn giờ gặp.",
        modelJa:
          "担当は午後に戻る予定でございます。お会いできるかどうか確認のうえ、こちらからお知らせいたします。",
        modelVi: "Dự kiến chiều về, tôi hỏi rồi báo."
      }
    ]
  },
  "j3-w05-l04": {
    counterpart: {
      ja: "取引先の田中",
      vi: "Anh Tanaka bên đối tác"
    },
    dialogue: [
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "さくら商事の田中ですが、山田さんはまだ外ですか。",
        reading: "さくらしょうじのたなかですが、やまださんはまだそとですか。",
        vietnamese: "Tanaka bên Sakura đây. Anh ấy còn ở ngoài à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。差し支えなければ、ご用件を承ります。",
        reading: "はい。さしつかえなければ、ごようけんをうけたまわります。",
        vietnamese: "Vâng. Nếu tiện xin cho biết nội dung."
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "契約のことで、少し話しにくいのですが。",
        reading: "けいやくのことで、すこしはなしにくいのですが。",
        vietnamese: "Chuyện hợp đồng hơi khó nói."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、詳しいお話は山田が伺います。",
        reading: "では、くわしいおはなしはやまだがうかがいます。",
        vietnamese: "Vậy anh ấy sẽ nghe."
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "更新の条件を相談したいとだけ伝えてください。",
        reading: "こうしんのじょうけんをそうだんしたいとだけつたえてください。",
        vietnamese: "Chỉ nhắn tôi muốn bàn điều kiện gia hạn."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "更新の条件についてのご相談ですね。",
        reading: "こうしんのじょうけんについてのごそうだんですね。",
        vietnamese: "Bàn điều kiện gia hạn ạ."
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "そうです。金額は今は言わなくてもいいですか。",
        reading: "そうです。きんがくはいまはいわなくてもいいですか。",
        vietnamese: "Giờ chưa cần nói số tiền chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。金額はおっしゃらなくて結構です。",
        reading: "はい。きんがくはおっしゃらなくてけっこうです。",
        vietnamese: "Vâng, anh không cần nói ạ."
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "助かります。では、よろしくお願いします。",
        reading: "たすかります。では、よろしくおねがいします。",
        vietnamese: "May quá, nhờ chị nhé."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "ご相談の件だけ、山田に申し伝えます。",
        reading: "ごそうだんのけんだけ、やまだにもうしつたえます。",
        vietnamese: "Tôi chỉ nhắn nội dung cần bàn."
      }
    ],
    vocabulary: {
      契約更新: {
        collocationJa: "契約更新の手続き",
        collocationVi: "thủ tục gia hạn",
        exampleJa: "契約更新の条件は本人に直接説明します。",
        exampleVi: "Giải thích trực tiếp."
      },
      外出: {
        collocationJa: "外出先から戻る",
        collocationVi: "đi ngoài về",
        exampleJa: "外出する前に伝言の受け取り方を決めました。",
        exampleVi: "Hẹn cách nhận tin."
      },
      戻り予定: {
        collocationJa: "戻り予定を確認する",
        collocationVi: "hỏi giờ về",
        exampleJa: "予定表には行き先を書かずに戻り予定だけを記入します。",
        exampleVi: "Chỉ ghi giờ về."
      },
      差し支え: {
        collocationJa: "差し支えなければ",
        collocationVi: "nếu tiện",
        exampleJa: "お仕事に差し支えのない時間にお電話いたします。",
        exampleVi: "Gọi lúc tiện."
      },
      会社名: {
        collocationJa: "会社名を伺う",
        collocationVi: "hỏi tên công ty",
        exampleJa: "会社名だけではどなたからの伝言か分かりません。",
        exampleVi: "Thiếu tên người nhắn."
      },
      折り返し: {
        collocationJa: "折り返しの電話",
        collocationVi: "cuộc gọi lại",
        exampleJa: "折り返しが必要かどうかを最後に伺います。",
        exampleVi: "Hỏi cần gọi lại không."
      }
    },
    grammar: {
      "お～いたします": {
        structureJa:
          "お＋動詞のます形から「ます」を取った形＋いたします。電話を受けた自分や自社の者が、相手のために行う動作を低く表します。漢語には「ご連絡いたします」のように「ご」を付けるものがあります。内容を伝えるときは、相手が伝えてよいと言った範囲を守ります。",
        contrastJa:
          "こちらからお伝えいたします。／お伝えになりますか。最初の文では動作をするのはこちらの会社の人です。後の文では、電話の相手がその動作をするかどうかを尋ねています。主語が省かれていても、動作の向きから判断しましょう。",
        contrastVi: "Mình làm và khách làm.",
        pitfallVi: "伝えていたします thừa て."
      },
      "～ていらっしゃいますか": {
        structureJa:
          "動詞のて形＋いらっしゃいますか。「～ていますか」の尊敬語です。電話の相手が今どんな状態にあるのか、またはすでに何かを行っているのかを丁寧に尋ねます。手元の資料を案内する前に、相手が同じページを開いているか確認します。",
        contrastJa:
          "資料を見ていらっしゃいますか。／資料を見ております。前者は相手側への問いかけで、後者は自分や自社の者の状況を述べる言い方です。電話では相手の顔が見えないので、分かりにくい場合は名前を添えましょう。",
        contrastVi: "Kính khách, khiêm mình.",
        pitfallVi: "Giữ dạng 資料を見て trước いらっしゃいますか."
      }
    },
    productionTasks: [
      {
        promptJa:
          "採用担当に電話がありました。相手は面接の結果について話したいようですが、あなたには答えられません。話せる範囲で用件だけを聞き、担当者に伝えると申し出てください。",
        promptVi: "Xin nội dung có thể nhắn.",
        modelJa:
          "差し支えなければ、ご用件だけ伺ってもよろしいでしょうか。採用担当の者に申し伝えます。",
        modelVi: "Nếu tiện xin cho biết việc cần nhắn bộ phận tuyển dụng."
      },
      {
        promptJa:
          "担当者が席にいないと伝えると、相手は本人以外には話したくないと言いました。理由を尋ねずに希望を受け止め、電話があったことだけを伝えると答えてください。",
        promptVi: "Tôn trọng yêu cầu giữ kín.",
        modelJa:
          "かしこまりました。詳しい内容は伺わず、お電話をいただいたことだけ担当にお伝えいたします。",
        modelVi: "Tôi chỉ nhắn anh đã gọi."
      }
    ]
  },
  "j3-w05-l05": {
    counterpart: {
      ja: "取引先の田中",
      vi: "Anh Tanaka bên đối tác"
    },
    dialogue: [
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "さくら商事の田中です。山田さんから電話をいただけますか。",
        reading: "さくらしょうじのたなかです。やまださんからでんわをいただけますか。",
        vietnamese: "Tanaka bên Sakura. Nhờ Yamada gọi lại nhé?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。戻り次第、折り返すよう申し伝えます。",
        reading: "はい。もどりしだい、おりかえすようもうしつたえます。",
        vietnamese: "Anh ấy về tôi nhắn gọi lại ngay."
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "午後は会議があるんです。",
        reading: "ごごはかいぎがあるんです。",
        vietnamese: "Chiều tôi có họp."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "お電話は何時ごろがよろしいでしょうか。",
        reading: "おでんわはなんじごろがよろしいでしょうか。",
        vietnamese: "Mấy giờ tiện nghe máy ạ?"
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "四時を過ぎれば出られます。",
        reading: "よじをすぎればでられます。",
        vietnamese: "Sau bốn giờ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、四時を過ぎてからと伝えます。",
        reading: "では、よじをすぎてからとつたえます。",
        vietnamese: "Tôi sẽ nhắn sau bốn giờ."
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "番号は山田さんが知っています。",
        reading: "ばんごうはやまださんがしっています。",
        vietnamese: "Anh ấy biết số rồi."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "いつもの会社の番号でよろしいですか。",
        reading: "いつものかいしゃのばんごうでよろしいですか。",
        vietnamese: "Số công ty như thường lệ ạ?"
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "はい、営業部にお願いします。",
        reading: "はい、えいぎょうぶにおねがいします。",
        vietnamese: "Vâng, gọi phòng kinh doanh."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "営業部の田中様あてにお電話するよう伝えます。",
        reading: "えいぎょうぶのたなかさまあてにおでんわするようつたえます。",
        vietnamese: "Tôi nhắn gọi anh Tanaka phòng kinh doanh."
      }
    ],
    vocabulary: {
      契約更新: {
        collocationJa: "契約更新の手続き",
        collocationVi: "thủ tục gia hạn",
        exampleJa: "契約更新の期限が近いため、本日中の連絡をご希望です。",
        exampleVi: "Sắp hết hạn, cần gọi ngay."
      },
      外出: {
        collocationJa: "外出先から戻る",
        collocationVi: "đi ngoài về",
        exampleJa: "外出先でも会社の電話で連絡が取れます。",
        exampleVi: "Liên lạc qua máy công ty."
      },
      戻り予定: {
        collocationJa: "戻り予定を確認する",
        collocationVi: "hỏi giờ về",
        exampleJa: "戻り予定の変更を受付に知らせてください。",
        exampleVi: "Báo đổi giờ về."
      },
      差し支え: {
        collocationJa: "差し支えなければ",
        collocationVi: "nếu tiện",
        exampleJa: "この番号にかけ直しても差し支えないでしょうか。",
        exampleVi: "Gọi số này được chứ?"
      },
      会社名: {
        collocationJa: "会社名を伺う",
        collocationVi: "hỏi tên công ty",
        exampleJa: "同じ会社名が二つあるので支店名も確認します。",
        exampleVi: "Trùng tên, hỏi chi nhánh."
      },
      折り返し: {
        collocationJa: "折り返しの電話",
        collocationVi: "cuộc gọi lại",
        exampleJa: "折り返しのご希望は午後四時以降と伺いました。",
        exampleVi: "Khách muốn sau bốn giờ."
      }
    },
    grammar: {
      "お～いたします": {
        structureJa:
          "お＋動詞のます形から「ます」を取った形＋いたします。電話を受けた自分や自社の者が、相手のために行う動作を低く表します。漢語には「ご連絡いたします」のように「ご」を付けるものがあります。電話を切る前に連絡先と都合のよい時間を確認してから、自分がかけ直すことを伝えます。",
        contrastJa:
          "こちらからおかけ直しいたします。／おかけ直しになりますか。最初の文では動作をするのはこちらの会社の人です。後の文では、電話の相手がその動作をするかどうかを尋ねています。主語が省かれていても、動作の向きから判断しましょう。",
        contrastVi: "Mình làm và khách làm.",
        pitfallVi: "Bỏ ます trong かけ直します."
      },
      "～ていらっしゃいますか": {
        structureJa:
          "動詞のて形＋いらっしゃいますか。「～ていますか」の尊敬語です。電話の相手が今どんな状態にあるのか、またはすでに何かを行っているのかを丁寧に尋ねます。外出していた相手が、すでに会社に着いたかどうかを聞くときに使えます。",
        contrastJa:
          "会社に戻っていらっしゃいますか。／会社に戻っております。前者は相手側への問いかけで、後者は自分や自社の者の状況を述べる言い方です。電話では相手の顔が見えないので、分かりにくい場合は名前を添えましょう。",
        contrastVi: "Kính khách, khiêm mình.",
        pitfallVi: "Giữ dạng 会社に戻って trước いらっしゃいますか."
      }
    },
    productionTasks: [
      {
        promptJa:
          "先方は移動中で、次に電話に出られるのは午後二時以降です。担当はその前に帰社する予定です。担当者に伝言を渡す時点と、実際に電話をかける時間を分けて答えてください。",
        promptVi: "Nhắn gọi sau hai giờ.",
        modelJa: "担当が戻り次第、午後二時以降に折り返しお電話するよう申し伝えます。",
        modelVi: "Về là tôi nhắn gọi lại sau hai giờ."
      },
      {
        promptJa:
          "担当者は会議中です。取引先から携帯電話ではなく会社の代表番号にかけてほしいと言われました。かける先を復唱し、会議の後で伝えることを約束してください。",
        promptVi: "Xác nhận số tổng đài.",
        modelJa:
          "会社の代表番号でございますね。会議が終わり次第、そちらに折り返すよう担当に申し伝えます。",
        modelVi: "Tổng đài công ty ạ. Họp xong tôi nhắn gọi lại."
      }
    ]
  },
  "j3-w05-review": {
    counterpart: {
      ja: "取引先の田中",
      vi: "Anh Tanaka bên đối tác"
    },
    dialogue: [
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "契約更新の書類、今日中に送ってもらえますか。",
        reading: "けいやくこうしんのしょるい、きょうじゅうにおくってもらえますか。",
        vietnamese: "Hôm nay gửi hồ sơ gia hạn được chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "失礼ですが、どちら様でいらっしゃいますか。",
        reading: "しつれいですが、どちらさまでいらっしゃいますか。",
        vietnamese: "Xin hỏi ai gọi ạ?"
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "さくら商事で営業をしております、田中です。",
        reading: "さくらしょうじでえいぎょうをしております、たなかです。",
        vietnamese: "Tanaka, kinh doanh Sakura."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "田中様、いつもお世話になっております。担当の山田は外出中です。",
        reading:
          "たなかさま、いつもおせわになっております。たんとうのやまだはがいしゅつちゅうです。",
        vietnamese: "Cảm ơn anh. Anh Yamada đang ra ngoài."
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "では、代わりに送ってください。",
        reading: "では、かわりにおくってください。",
        vietnamese: "Vậy chị gửi thay nhé."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "申し訳ありません。契約の書類は担当からお送りしております。",
        reading: "もうしわけありません。けいやくのしょるいはたんとうからおおくりしております。",
        vietnamese: "Xin lỗi, chỉ người phụ trách gửi hồ sơ."
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "今日が期限なので、急いでいるんです。",
        reading: "きょうがきげんなので、いそいでいるんです。",
        vietnamese: "Hạn hôm nay nên tôi cần gấp."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "本日が期限ですね。すぐに山田に連絡を取ります。",
        reading: "ほんじつがきげんですね。すぐにやまだにれんらくをとります。",
        vietnamese: "Hạn hôm nay ạ. Tôi liên hệ ngay."
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "送れるかどうかだけでも、先に教えてください。",
        reading: "おくれるかどうかだけでも、さきにおしえてください。",
        vietnamese: "Báo trước có gửi được không nhé."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。まず山田からお電話するよう申し伝えます。",
        reading: "はい。まずやまだからおでんわするようもうしつたえます。",
        vietnamese: "Tôi nhắn anh ấy gọi trước."
      }
    ],
    vocabulary: {
      契約更新: {
        collocationJa: "契約更新の手続き",
        collocationVi: "thủ tục gia hạn",
        exampleJa: "契約更新の書類は登録された住所にお送りします。",
        exampleVi: "Gửi địa chỉ đã đăng ký."
      },
      外出: {
        collocationJa: "外出先から戻る",
        collocationVi: "đi ngoài về",
        exampleJa: "外出中の社員に急ぎの伝言を届けました。",
        exampleVi: "Chuyển tin gấp."
      },
      戻り予定: {
        collocationJa: "戻り予定を確認する",
        collocationVi: "hỏi giờ về",
        exampleJa: "戻り予定を過ぎても連絡がなければ、代理の者に相談します。",
        exampleVi: "Quá giờ hỏi người thay."
      },
      差し支え: {
        collocationJa: "差し支えなければ",
        collocationVi: "nếu tiện",
        exampleJa: "差し支えがある場合は、理由をお話しにならなくても結構です。",
        exampleVi: "Bất tiện thì khỏi giải thích."
      },
      会社名: {
        collocationJa: "会社名を伺う",
        collocationVi: "hỏi tên công ty",
        exampleJa: "正式な会社名を確認してから封筒を用意します。",
        exampleVi: "Kiểm tên trước khi ghi bì."
      },
      折り返し: {
        collocationJa: "折り返しの電話",
        collocationVi: "cuộc gọi lại",
        exampleJa: "折り返しの連絡が遅れたことをおわびしました。",
        exampleVi: "Xin lỗi gọi muộn."
      }
    },
    grammar: {
      "お～いたします": {
        structureJa:
          "お＋動詞のます形から「ます」を取った形＋いたします。電話を受けた自分や自社の者が、相手のために行う動作を低く表します。漢語には「ご連絡いたします」のように「ご」を付けるものがあります。届けるのが自社の上司であっても、お客様には自社の者として扱います。",
        contrastJa:
          "こちらからお届けいたします。／お届けになりますか。最初の文では動作をするのはこちらの会社の人です。後の文では、電話の相手がその動作をするかどうかを尋ねています。主語が省かれていても、動作の向きから判断しましょう。",
        contrastVi: "Mình làm và khách làm.",
        pitfallVi: "Không nói お届けになります về mình."
      },
      "～ていらっしゃいますか": {
        structureJa:
          "動詞のて形＋いらっしゃいますか。「～ていますか」の尊敬語です。電話の相手が今どんな状態にあるのか、またはすでに何かを行っているのかを丁寧に尋ねます。相手が急いでいる場合でも、必要な書類の種類を決めつけないようにします。",
        contrastJa:
          "書類を探していらっしゃいますか。／書類を探しております。前者は相手側への問いかけで、後者は自分や自社の者の状況を述べる言い方です。電話では相手の顔が見えないので、分かりにくい場合は名前を添えましょう。",
        contrastVi: "Kính khách, khiêm mình.",
        pitfallVi: "Giữ dạng 書類を探して trước いらっしゃいますか."
      }
    },
    productionTasks: [
      {
        promptJa:
          "以前にも何度か取引があったという方から、名前を名乗らずに見積書を再送してほしいと頼まれました。すぐに送付を約束せず、まず相手を確認し、担当が外出中であることを伝えてください。",
        promptVi: "Hỏi danh tính, báo vắng.",
        modelJa:
          "恐れ入りますが、会社名とお名前を伺えますか。担当はただいま外出しておりますので、戻り次第、再送の件を申し伝えます。",
        modelVi: "Xin công ty và tên. Phụ trách về tôi nhắn việc gửi lại."
      },
      {
        promptJa:
          "担当の高橋は戻りましたが、別のお客様と話しています。電話を切らずに待つ時間がないという方に、用件を伺ってから後で電話する方法を提案してください。",
        promptVi: "Đề nghị nhận lời nhắn.",
        modelJa:
          "高橋はただいま接客中です。差し支えなければ、ご用件を伺ったうえで、こちらからお電話いたしましょうか。",
        modelVi: "Takahashi đang tiếp khách, xin nhận lời nhắn rồi gọi lại nhé?"
      }
    ]
  },
  "j3-w05-checkpoint": {
    counterpart: {
      ja: "取引先の田中",
      vi: "Anh Tanaka bên đối tác"
    },
    dialogue: [
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "さくら商事の田中です。契約の金額について伺いたいのですが。",
        reading: "さくらしょうじのたなかです。けいやくのきんがくについてうかがいたいのですが。",
        vietnamese: "Tanaka bên Sakura. Tôi muốn hỏi giá hợp đồng."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "いつもありがとうございます。担当は山田でよろしいでしょうか。",
        reading: "いつもありがとうございます。たんとうはやまだでよろしいでしょうか。",
        vietnamese: "Cảm ơn anh. Yamada phụ trách ạ?"
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "はい。山田さんは今、いらっしゃいますか。",
        reading: "はい。やまださんはいま、いらっしゃいますか。",
        vietnamese: "Vâng, anh ấy có đó không?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "あいにく外出しておりまして、戻りは夕方の予定です。",
        reading: "あいにくがいしゅつしておりまして、もどりはゆうがたのよていです。",
        vietnamese: "Tiếc là ra ngoài, chiều tối mới về."
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "前と同じ金額かどうか、分かりませんか。",
        reading: "まえとおなじきんがくかどうか、わかりませんか。",
        vietnamese: "Giá có như cũ không?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "恐れ入りますが、金額は山田からご案内いたします。",
        reading: "おそれいりますが、きんがくはやまだからごあんないいたします。",
        vietnamese: "Xin phép để anh ấy báo giá."
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "では、戻ったら会社に電話をください。",
        reading: "では、もどったらかいしゃにでんわをください。",
        vietnamese: "Vậy về thì gọi công ty nhé."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "営業部の田中様におつなぎいただけばよろしいですか。",
        reading: "えいぎょうぶのたなかさまにおつなぎいただけばよろしいですか。",
        vietnamese: "Xin nối máy anh Tanaka phòng kinh doanh ạ?"
      },
      {
        speakerJa: "取引先の田中",
        speakerVi: "Anh Tanaka bên đối tác",
        voice: "male",
        japanese: "ええ、五時までは席にいます。",
        reading: "ええ、ごじまではせきにいます。",
        vietnamese: "Vâng, tôi ở bàn đến năm giờ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "五時までと伝えます。遅くなる場合もご連絡いたします。",
        reading: "ごじまでとつたえます。おそくなるばあいもごれんらくいたします。",
        vietnamese: "Tôi nhắn trước năm giờ. Trễ cũng sẽ báo."
      }
    ],
    vocabulary: {
      契約更新: {
        collocationJa: "契約更新の手続き",
        collocationVi: "thủ tục gia hạn",
        exampleJa: "契約更新についての質問は担当者以外には回しません。",
        exampleVi: "Chỉ chuyển đúng người."
      },
      外出: {
        collocationJa: "外出先から戻る",
        collocationVi: "đi ngoài về",
        exampleJa: "外出から戻るまで、書類は鍵のかかる場所で保管します。",
        exampleVi: "Cất hồ sơ có khóa."
      },
      戻り予定: {
        collocationJa: "戻り予定を確認する",
        collocationVi: "hỏi giờ về",
        exampleJa: "戻り予定と電話に出られる時間は必ずしも同じではありません。",
        exampleVi: "Về chưa chắc nghe máy."
      },
      差し支え: {
        collocationJa: "差し支えなければ",
        collocationVi: "nếu tiện",
        exampleJa: "ご説明できる範囲で差し支えありませんので、概要をお願いします。",
        exampleVi: "Xin nội dung có thể nói."
      },
      会社名: {
        collocationJa: "会社名を伺う",
        collocationVi: "hỏi tên công ty",
        exampleJa: "会社名を聞いただけで契約内容を答えてはいけません。",
        exampleVi: "Biết tên chưa đủ."
      },
      折り返し: {
        collocationJa: "折り返しの電話",
        collocationVi: "cuộc gọi lại",
        exampleJa: "折り返しに備えて、先方の都合のよい時間を記録します。",
        exampleVi: "Ghi giờ khách tiện."
      }
    },
    grammar: {
      "お～いたします": {
        structureJa:
          "お＋動詞のます形から「ます」を取った形＋いたします。電話を受けた自分や自社の者が、相手のために行う動作を低く表します。漢語には「ご連絡いたします」のように「ご」を付けるものがあります。契約書を渡す権限がない場合は、担当者に伝言を渡すことだけを約束します。",
        contrastJa:
          "こちらからお渡しいたします。／お渡しになりますか。最初の文では動作をするのはこちらの会社の人です。後の文では、電話の相手がその動作をするかどうかを尋ねています。主語が省かれていても、動作の向きから判断しましょう。",
        contrastVi: "Mình làm và khách làm.",
        pitfallVi: "Dùng お渡し, không dùng お渡す."
      },
      "～ていらっしゃいますか": {
        structureJa:
          "動詞のて形＋いらっしゃいますか。「～ていますか」の尊敬語です。電話の相手が今どんな状態にあるのか、またはすでに何かを行っているのかを丁寧に尋ねます。相手の意向を確認する質問と、自社から契約内容を伝えることは分けて考えましょう。",
        contrastJa:
          "契約を検討していらっしゃいますか。／契約を検討しております。前者は相手側への問いかけで、後者は自分や自社の者の状況を述べる言い方です。電話では相手の顔が見えないので、分かりにくい場合は名前を添えましょう。",
        contrastVi: "Kính khách, khiêm mình.",
        pitfallVi: "Giữ dạng 契約を検討して trước いらっしゃいますか."
      }
    },
    productionTasks: [
      {
        promptJa:
          "初めて電話を受けた会社から、前の担当者と決めた値引きの内容を教えてほしいと言われました。担当は外出しています。条件を口にせず、相手の身元と連絡の希望を確かめてください。",
        promptVi: "Không tiết lộ mức giảm.",
        modelJa:
          "恐れ入りますが、会社名とお名前を伺ってもよろしいですか。担当は外出しております。戻りましたらお電話を差し上げてもよろしいでしょうか。",
        modelVi: "Xin công ty và tên. Phụ trách về gọi lại được chứ?"
      },
      {
        promptJa:
          "お客様は三時までに返事が必要ですが、担当の木村が戻るのは四時です。無理な約束をせず、急ぎの伝言を外出先に届けることと、途中で一度連絡することを伝えてください。",
        promptVi: "Hạn trước giờ về.",
        modelJa:
          "木村の戻りは四時の予定です。すぐに外出先の木村に伝え、三時までに私から一度状況をお知らせいたします。",
        modelVi: "Kimura bốn giờ về, tôi nhắn ngay và báo trước ba giờ."
      }
    ]
  }
};
