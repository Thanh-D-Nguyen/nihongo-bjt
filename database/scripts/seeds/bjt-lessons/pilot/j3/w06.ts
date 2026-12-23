import type { PilotLesson } from "../index.js";

export const J3_W06: Readonly<Record<string, PilotLesson>> = {
  "j3-w06-l01": {
    counterpart: {
      ja: "取引先の担当者",
      vi: "Đại diện đối tác"
    },
    dialogue: [
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "先ほどのメールの件でお電話しました。",
        reading: "さきほどのメールのけんでおでんわしました。",
        vietnamese: "Tôi gọi về thư vừa rồi."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "ありがとうございます。仕様書の二点につきまして確認をお願いいたします。",
        reading:
          "ありがとうございます。しようしょのにてんにつきましてかくにんをおねがいいたします。",
        vietnamese: "Cảm ơn anh. Xin kiểm hai điểm trong đặc tả."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "箱の色と大きさでしょうか。",
        reading: "はこのいろとおおきさでしょうか。",
        vietnamese: "Màu và cỡ hộp ạ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "色と、名前を入れる位置でございます。",
        reading: "いろと、なまえをいれるいちでございます。",
        vietnamese: "Màu và vị trí ghi tên ạ."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "大きさは前と同じですね。",
        reading: "おおきさはまえとおなじですね。",
        vietnamese: "Cỡ vẫn như trước nhỉ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。今回は変更ございません。",
        reading: "はい。こんかいはへんこうございません。",
        vietnamese: "Vâng, lần này giữ nguyên."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "色は工場に聞いてみます。",
        reading: "いろはこうじょうにきいてみます。",
        vietnamese: "Màu thì tôi hỏi xưởng."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "位置のほうはお分かりになりますか。",
        reading: "いちのほうはおわかりになりますか。",
        vietnamese: "Còn vị trí anh biết chứ ạ?"
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "はい、図を見ながらお答えできます。",
        reading: "はい、ずをみながらおこたえできます。",
        vietnamese: "Vâng, xem hình là trả lời được."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、位置から伺ってもよろしいですか。",
        reading: "では、いちからうかがってもよろしいですか。",
        vietnamese: "Vậy xin hỏi vị trí trước."
      }
    ],
    vocabulary: {
      仕様: {
        collocationJa: "仕様を決める",
        collocationVi: "chốt đặc tả",
        exampleJa: "内側の仕様はそのままで、外側だけを変更します。",
        exampleVi: "Chỉ đổi mặt ngoài."
      },
      該当箇所: {
        collocationJa: "該当箇所を示す",
        collocationVi: "chỉ chỗ cần xem",
        exampleJa: "長い資料では目次から該当箇所へ移動できます。",
        exampleVi: "Tra từ mục lục."
      },
      認識: {
        collocationJa: "認識を合わせる",
        collocationVi: "thống nhất cách hiểu",
        exampleJa: "注文を受ける前に数量の単位について認識を合わせました。",
        exampleVi: "Thống nhất đơn vị."
      },
      製造開始: {
        collocationJa: "製造開始に備える",
        collocationVi: "chuẩn bị sản xuất",
        exampleJa: "製造開始までに新しい型が必要です。",
        exampleVi: "Cần khuôn mới."
      },
      回答期限: {
        collocationJa: "回答期限を設ける",
        collocationVi: "đặt hạn trả lời",
        exampleJa: "質問ごとに回答期限が異なるのでご注意ください。",
        exampleVi: "Mỗi câu một hạn."
      },
      添付資料: {
        collocationJa: "添付資料を開く",
        collocationVi: "mở tệp kèm",
        exampleJa: "添付資料の最初に確認事項をまとめました。",
        exampleVi: "Đầu tệp có danh mục."
      }
    },
    grammar: {
      "～につきまして": {
        structureJa:
          "話題を表す名詞＋につきまして、相手に伝えたい内容。「について」を丁寧にした形です。社外へのメールでは、何について書いているのかを冒頭で示し、その直後に依頼や報告の目的を置きます。質問の数を示しておくと、相手は返事に必要な時間を見積もれます。",
        contrastJa:
          "箱の仕様につきまして、二点ご相談があります。／箱の仕様について、二点ご相談があります。扱う話題は同じですが、前者は初めて取引する相手への依頼など、改まった場面に向きます。後者は社内の短い連絡にも使えます。",
        contrastVi: "Cùng chủ đề, khác độ trang trọng.",
        pitfallVi: "Không chèn の trước につきまして."
      },
      "～いただけますと幸いです": {
        structureJa:
          "ご＋動作を表す名詞＋いただけますと幸いです。または動詞のて形＋いただけますと幸いです。相手に何かをしてもらいたいとき、自分にとって助かることだと伝えて依頼を和らげます。二つの質問に番号を付けておけば、相手は同じ番号を使って順番に答えられます。",
        contrastJa:
          "色と位置をそれぞれご確認いただけますと幸いです。／色と位置をそれぞれご確認いただく必要があります。前者は相手の都合に配慮した依頼、後者は必要な手続きの説明です。必ず守ってほしい期限があるときは、理由と日付を別に書き添えましょう。",
        contrastVi: "Nhờ mềm và nêu yêu cầu bắt buộc.",
        pitfallVi: "Giữ ます trong いただけますと."
      }
    },
    productionTasks: [
      {
        promptJa:
          "取引先に新しい制服の注文書を送ります。サイズと枚数だけを確かめたいことが最初の一文で伝わるように、依頼の書き出しを考えてください。",
        promptVi: "Xin kiểm cỡ và số lượng.",
        modelJa: "制服の注文書につきまして、サイズと枚数の二点をご確認いただけますと幸いです。",
        modelVi: "Xin kiểm cỡ và số lượng đồng phục."
      },
      {
        promptJa:
          "会場の予約について、日程は決まっています。担当者に確認したいのは、机の数と入り口の場所です。決まったことを再び質問せず、用件をまとめてください。",
        promptVi: "Hỏi bàn và lối vào.",
        modelJa: "予約した会場の設備につきまして、机の数と入り口の位置を確認させていただけますか。",
        modelVi: "Xin xác nhận số bàn và vị trí lối vào."
      }
    ]
  },
  "j3-w06-l02": {
    counterpart: {
      ja: "取引先の担当者",
      vi: "Đại diện đối tác"
    },
    dialogue: [
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "添付の資料を開きました。赤い文字がありますね。",
        reading: "てんぷのしりょうをひらきました。あかいもじがありますね。",
        vietnamese: "Tôi mở tệp rồi, có chữ đỏ nhỉ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。当社の認識を赤字で記載しております。",
        reading: "はい。とうしゃのにんしきをあかじできさいしております。",
        vietnamese: "Vâng, chữ đỏ là cách hiểu bên tôi."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "赤いほうが新しい指示ですか。",
        reading: "あかいほうがあたらしいしじですか。",
        vietnamese: "Màu đỏ là chỉ thị mới à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "いいえ、まだ決まったわけではございません。",
        reading: "いいえ、まだきまったわけではございません。",
        vietnamese: "Không, vẫn chưa chốt ạ."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "黒い文字は元の仕様書ですね。",
        reading: "くろいもじはもとのしようしょですね。",
        vietnamese: "Chữ đen là bản gốc nhỉ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。違いが分かるように並べました。",
        reading: "はい。ちがいがわかるようにならべました。",
        vietnamese: "Vâng, đặt cạnh nhau để dễ so."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "こちらで直す場合も赤字ですか。",
        reading: "こちらでなおすばあいもあかじですか。",
        vietnamese: "Bên tôi sửa cũng dùng đỏ à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "恐れ入りますが、青でお願いいたします。",
        reading: "おそれいりますが、あおでおねがいいたします。",
        vietnamese: "Phiền anh dùng xanh."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "では、青い文字で意見を入れます。",
        reading: "では、あおいもじでいけんをいれます。",
        vietnamese: "Vậy tôi góp ý bằng chữ xanh."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "ありがとうございます。元の文字は残してください。",
        reading: "ありがとうございます。もとのもじはのこしてください。",
        vietnamese: "Cảm ơn anh. Xin giữ chữ gốc."
      }
    ],
    vocabulary: {
      仕様: {
        collocationJa: "仕様を決める",
        collocationVi: "chốt đặc tả",
        exampleJa: "仕様の変更点には下線を引いてあります。",
        exampleVi: "Gạch dưới chỗ đổi."
      },
      該当箇所: {
        collocationJa: "該当箇所を示す",
        collocationVi: "chỉ chỗ cần xem",
        exampleJa: "該当箇所を黄色で示し、右に注釈を入れました。",
        exampleVi: "Tô vàng, ghi chú bên phải."
      },
      認識: {
        collocationJa: "認識を合わせる",
        collocationVi: "thống nhất cách hiểu",
        exampleJa: "先方の認識では、今回の変更は試作品に限られます。",
        exampleVi: "Họ hiểu chỉ đổi mẫu."
      },
      製造開始: {
        collocationJa: "製造開始に備える",
        collocationVi: "chuẩn bị sản xuất",
        exampleJa: "製造開始の目印は図面の承認印です。",
        exampleVi: "Cần dấu duyệt."
      },
      回答期限: {
        collocationJa: "回答期限を設ける",
        collocationVi: "đặt hạn trả lời",
        exampleJa: "回答期限は件名にも入れておきましょう。",
        exampleVi: "Ghi hạn ở tiêu đề."
      },
      添付資料: {
        collocationJa: "添付資料を開く",
        collocationVi: "mở tệp kèm",
        exampleJa: "添付資料を開くと、修正前後の写真が並んでいます。",
        exampleVi: "Ảnh trước và sau."
      }
    },
    grammar: {
      "～につきまして": {
        structureJa:
          "話題を表す名詞＋につきまして、相手に伝えたい内容。「について」を丁寧にした形です。社外へのメールでは、何について書いているのかを冒頭で示し、その直後に依頼や報告の目的を置きます。目印の意味を説明し、赤字が決定事項だと思われないようにします。",
        contrastJa:
          "赤字の部分につきまして、当社の考えを説明いたします。／赤字の部分について、当社の考えを説明いたします。扱う話題は同じですが、前者は初めて取引する相手への依頼など、改まった場面に向きます。後者は社内の短い連絡にも使えます。",
        contrastVi: "Cùng chủ đề, khác độ trang trọng.",
        pitfallVi: "赤字につきまして không có nghĩa vì thua lỗ ở đây."
      },
      "～いただけますと幸いです": {
        structureJa:
          "ご＋動作を表す名詞＋いただけますと幸いです。または動詞のて形＋いただけますと幸いです。相手に何かをしてもらいたいとき、自分にとって助かることだと伝えて依頼を和らげます。色だけで見分けにくい場合は、修正する欄の名前も指定しましょう。",
        contrastJa:
          "違いを青字で示していただけますと幸いです。／違いを青字で示していただく必要があります。前者は相手の都合に配慮した依頼、後者は必要な手続きの説明です。必ず守ってほしい期限があるときは、理由と日付を別に書き添えましょう。",
        contrastVi: "Nhờ mềm và nêu yêu cầu bắt buộc.",
        pitfallVi: "Giữ ます trong いただけますと."
      }
    },
    productionTasks: [
      {
        promptJa:
          "見積書の金額に関する社内の考えを、右端の欄に書きました。先方が確定した価格だと思わないように、どこに何を書いたかを説明してください。",
        promptVi: "Chỉ ô ghi dự tính.",
        modelJa:
          "見積金額につきまして、当社の認識を右端の欄に記載しております。まだ確定した金額ではございません。",
        modelVi: "Ô cuối bên phải là cách hiểu bên tôi, chưa chốt."
      },
      {
        promptJa:
          "予定表には二種類の線があります。実線は先方が希望した日で、点線は工場からの提案です。相手が希望した日と提案を区別できるように説明してください。",
        promptVi: "Giải thích hai loại nét.",
        modelJa: "納品日につきまして、ご希望の日を実線で、工場からの提案を点線で示しております。",
        modelVi: "Nét liền là ngày mong muốn, nét đứt là đề xuất."
      }
    ]
  },
  "j3-w06-l03": {
    counterpart: {
      ja: "取引先の担当者",
      vi: "Đại diện đối tác"
    },
    dialogue: [
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "どの図を見ればよろしいですか。",
        reading: "どのずをみればよろしいですか。",
        vietnamese: "Cần xem hình nào ạ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "最後の図です。該当箇所をご確認いただけますでしょうか。",
        reading: "さいごのずです。がいとうかしょをごかくにんいただけますでしょうか。",
        vietnamese: "Hình cuối. Xin kiểm phần liên quan."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "箱の右に線がありますね。",
        reading: "はこのみぎにせんがありますね。",
        vietnamese: "Có vạch bên phải hộp nhỉ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "その線の上に会社名を入れる予定です。",
        reading: "そのせんのうえにかいしゃめいをいれるよていです。",
        vietnamese: "Dự kiến đặt tên công ty trên vạch."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "右から見ると、少し見にくいですね。",
        reading: "みぎからみると、すこしみにくいですね。",
        vietnamese: "Nhìn từ phải hơi khó đọc."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、左に移したほうがよろしいですか。",
        reading: "では、ひだりにうつしたほうがよろしいですか。",
        vietnamese: "Chuyển sang trái thì hơn ạ?"
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "ええ、左なら文字がよく見えます。",
        reading: "ええ、ひだりならもじがよくみえます。",
        vietnamese: "Vâng, bên trái dễ nhìn."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "線も一緒に移しますか。",
        reading: "せんもいっしょにうつしますか。",
        vietnamese: "Chuyển cả vạch chứ ạ?"
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "線の位置は変えないでください。",
        reading: "せんのいちはかえないでください。",
        vietnamese: "Xin giữ nguyên vạch."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "会社名だけ左に移して、図をお送りします。",
        reading: "かいしゃめいだけひだりにうつして、ずをおおくりします。",
        vietnamese: "Tôi chỉ chuyển tên sang trái rồi gửi hình."
      }
    ],
    vocabulary: {
      仕様: {
        collocationJa: "仕様を決める",
        collocationVi: "chốt đặc tả",
        exampleJa: "ふたの仕様を決めるには、本体の寸法が必要です。",
        exampleVi: "Cần cỡ thân hộp."
      },
      該当箇所: {
        collocationJa: "該当箇所を示す",
        collocationVi: "chỉ chỗ cần xem",
        exampleJa: "該当箇所だけを拡大した写真をお送りします。",
        exampleVi: "Gửi ảnh phóng to."
      },
      認識: {
        collocationJa: "認識を合わせる",
        collocationVi: "thống nhất cách hiểu",
        exampleJa: "図だけでは左右の認識がずれることがあります。",
        exampleVi: "Dễ nhầm trái phải."
      },
      製造開始: {
        collocationJa: "製造開始に備える",
        collocationVi: "chuẩn bị sản xuất",
        exampleJa: "製造開始に備えて、見本を各工場に配りました。",
        exampleVi: "Phát mẫu cho xưởng."
      },
      回答期限: {
        collocationJa: "回答期限を設ける",
        collocationVi: "đặt hạn trả lời",
        exampleJa: "回答期限の前日に担当者に電話しました。",
        exampleVi: "Gọi trước hạn một ngày."
      },
      添付資料: {
        collocationJa: "添付資料を開く",
        collocationVi: "mở tệp kèm",
        exampleJa: "添付資料の裏面に印刷の位置を示してあります。",
        exampleVi: "Mặt sau ghi vị trí in."
      }
    },
    grammar: {
      "～につきまして": {
        structureJa:
          "話題を表す名詞＋につきまして、相手に伝えたい内容。「について」を丁寧にした形です。社外へのメールでは、何について書いているのかを冒頭で示し、その直後に依頼や報告の目的を置きます。資料が複数あるときはファイル名を先に伝え、どの図かを特定します。",
        contrastJa:
          "最後の図につきまして、お願いがございます。／最後の図について、お願いがございます。扱う話題は同じですが、前者は初めて取引する相手への依頼など、改まった場面に向きます。後者は社内の短い連絡にも使えます。",
        contrastVi: "Cùng chủ đề, khác độ trang trọng.",
        pitfallVi: "Dùng 図につきまして, bỏ を."
      },
      "～いただけますと幸いです": {
        structureJa:
          "ご＋動作を表す名詞＋いただけますと幸いです。または動詞のて形＋いただけますと幸いです。相手に何かをしてもらいたいとき、自分にとって助かることだと伝えて依頼を和らげます。「こちら」だけでは、メールを読み返したときに位置が分からなくなることがあります。",
        contrastJa:
          "線の位置をご確認いただけますと幸いです。／線の位置をご確認いただく必要があります。前者は相手の都合に配慮した依頼、後者は必要な手続きの説明です。必ず守ってほしい期限があるときは、理由と日付を別に書き添えましょう。",
        contrastVi: "Nhờ mềm và nêu yêu cầu bắt buộc.",
        pitfallVi: "Giữ ます trong いただけますと."
      }
    },
    productionTasks: [
      {
        promptJa:
          "添付した説明書は二十ページあります。確認が必要なのは三ページ目の写真の下だけです。場所を絞り、部品名が正しいか見てほしいと伝えてください。",
        promptVi: "Nhờ kiểm tên linh kiện.",
        modelJa:
          "添付の説明書の三ページ目をご覧ください。写真の下の部品名をご確認いただけますと幸いです。",
        modelVi: "Xin kiểm tên linh kiện dưới ảnh trang ba."
      },
      {
        promptJa:
          "取引先に送った地図で、搬入口を丸で囲みました。運転手が迷わないように、その位置が正しいかどうかを先方に尋ねてください。",
        promptVi: "Hỏi vị trí cửa giao hàng.",
        modelJa: "搬入口につきまして、地図の丸で囲んだ箇所が正しいかご確認いただけますでしょうか。",
        modelVi: "Xin kiểm chỗ khoanh tròn có đúng cửa giao hàng không."
      }
    ]
  },
  "j3-w06-l04": {
    counterpart: {
      ja: "取引先の担当者",
      vi: "Đại diện đối tác"
    },
    dialogue: [
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "回答は来週でも間に合いますか。",
        reading: "かいとうはらいしゅうでもまにあいますか。",
        vietnamese: "Tuần sau trả lời kịp chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "製造準備の都合上、金曜日までにお願いいたします。",
        reading: "せいぞうじゅんびのつごうじょう、きんようびまでにおねがいいたします。",
        vietnamese: "Để chuẩn bị sản xuất, xin trả lời chậm nhất thứ sáu."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "月曜日にはもう作り始めるんですか。",
        reading: "げつようびにはもうつくりはじめるんですか。",
        vietnamese: "Thứ hai làm luôn à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。朝から箱を作る予定です。",
        reading: "はい。あさからはこをつくるよていです。",
        vietnamese: "Vâng, sáng bắt đầu làm hộp."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "色の見本が届くのが金曜日の午後なんです。",
        reading: "いろのみほんがとどくのがきんようびのごごなんです。",
        vietnamese: "Chiều thứ sáu mẫu màu mới tới."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "それでしたら、夕方までお待ちします。",
        reading: "それでしたら、ゆうがたまでおまちします。",
        vietnamese: "Vậy tôi chờ đến chiều tối."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "位置については今日お返事できます。",
        reading: "いちについてはきょうおへんじできます。",
        vietnamese: "Vị trí thì hôm nay trả lời được."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、二回に分けていただけますか。",
        reading: "では、にかいにわけていただけますか。",
        vietnamese: "Vậy chia hai lần được chứ?"
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "分かりました。先に位置をお知らせします。",
        reading: "わかりました。さきにいちをおしらせします。",
        vietnamese: "Được, tôi báo vị trí trước."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "色のご連絡も金曜日にお待ちしております。",
        reading: "いろのごれんらくもきんようびにおまちしております。",
        vietnamese: "Thứ sáu tôi chờ tin về màu."
      }
    ],
    vocabulary: {
      仕様: {
        collocationJa: "仕様を決める",
        collocationVi: "chốt đặc tả",
        exampleJa: "月末までに仕様が決まれば、材料をまとめて注文できます。",
        exampleVi: "Chốt sớm để đặt chung."
      },
      該当箇所: {
        collocationJa: "該当箇所を示す",
        collocationVi: "chỉ chỗ cần xem",
        exampleJa: "先方が急いでいると聞き、該当箇所に印を付けて送りました。",
        exampleVi: "Đánh dấu chỗ gấp."
      },
      認識: {
        collocationJa: "認識を合わせる",
        collocationVi: "thống nhất cách hiểu",
        exampleJa: "納期について双方の認識に違いがないか確かめます。",
        exampleVi: "So cách hiểu hạn giao."
      },
      製造開始: {
        collocationJa: "製造開始に備える",
        collocationVi: "chuẩn bị sản xuất",
        exampleJa: "材料が届かず、製造開始が一週間遅れました。",
        exampleVi: "Thiếu vật liệu, trễ một tuần."
      },
      回答期限: {
        collocationJa: "回答期限を設ける",
        collocationVi: "đặt hạn trả lời",
        exampleJa: "回答期限を設ける理由も本文で説明します。",
        exampleVi: "Nêu lý do đặt hạn."
      },
      添付資料: {
        collocationJa: "添付資料を開く",
        collocationVi: "mở tệp kèm",
        exampleJa: "添付資料には工場が休みになる日も記載しています。",
        exampleVi: "Có ngày nghỉ xưởng."
      }
    },
    grammar: {
      "～につきまして": {
        structureJa:
          "話題を表す名詞＋につきまして、相手に伝えたい内容。「について」を丁寧にした形です。社外へのメールでは、何について書いているのかを冒頭で示し、その直後に依頼や報告の目的を置きます。工場が準備に入る日を添えると、なぜその日までに回答が必要か伝わります。",
        contrastJa:
          "回答の期限につきまして、ご相談がございます。／回答の期限について、ご相談がございます。扱う話題は同じですが、前者は初めて取引する相手への依頼など、改まった場面に向きます。後者は社内の短い連絡にも使えます。",
        contrastVi: "Cùng chủ đề, khác độ trang trọng.",
        pitfallVi: "Phân biệt chủ đề với hạn までに."
      },
      "～いただけますと幸いです": {
        structureJa:
          "ご＋動作を表す名詞＋いただけますと幸いです。または動詞のて形＋いただけますと幸いです。相手に何かをしてもらいたいとき、自分にとって助かることだと伝えて依頼を和らげます。回答が難しい場合は、先に分かった部分だけを送る方法も提案できます。",
        contrastJa:
          "金曜日までにご返信いただけますと幸いです。／金曜日までにご返信いただく必要があります。前者は相手の都合に配慮した依頼、後者は必要な手続きの説明です。必ず守ってほしい期限があるときは、理由と日付を別に書き添えましょう。",
        contrastVi: "Nhờ mềm và nêu yêu cầu bắt buộc.",
        pitfallVi: "Giữ ます trong いただけますと."
      }
    },
    productionTasks: [
      {
        promptJa:
          "印刷は木曜日の朝に始まります。前日までに原稿の確認が必要です。印刷会社の都合を理由にして、相手に曜日を明示して返事をお願いしてください。",
        promptVi: "Hẹn phản hồi trước khi in.",
        modelJa:
          "木曜日の朝から印刷に入りますので、水曜日までに原稿の確認結果をお知らせいただけますと幸いです。",
        modelVi: "Thứ năm in, xin báo kết quả chậm nhất thứ tư."
      },
      {
        promptJa:
          "金曜日に弁当を注文する予定です。最終人数が分からない場合にも手配を進めたいので、木曜日までにおおよその人数を知らせてもらってください。",
        promptVi: "Xin số người dự kiến.",
        modelJa:
          "金曜日に弁当を注文する都合上、木曜日までにおおよその人数をお知らせいただけますか。",
        modelVi: "Thứ sáu đặt cơm, xin số dự kiến chậm nhất thứ năm."
      }
    ]
  },
  "j3-w06-l05": {
    counterpart: {
      ja: "取引先の担当者",
      vi: "Đại diện đối tác"
    },
    dialogue: [
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "色の名前がこちらの資料と違います。",
        reading: "いろのなまえがこちらのしりょうとちがいます。",
        vietnamese: "Tên màu khác tài liệu bên tôi."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "認識が異なる場合は修正案をお知らせください。",
        reading: "にんしきがことなるばあいはしゅうせいあんをおしらせください。",
        vietnamese: "Nếu hiểu khác xin đề xuất sửa."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "名前を直すだけでいいですか。",
        reading: "なまえをなおすだけでいいですか。",
        vietnamese: "Chỉ sửa tên thôi à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "できれば、色の番号もお願いいたします。",
        reading: "できれば、いろのばんごうもおねがいいたします。",
        vietnamese: "Nếu được xin cả mã màu."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "番号なら工場でも確認できますね。",
        reading: "ばんごうならこうじょうでもかくにんできますね。",
        vietnamese: "Có mã thì xưởng cũng kiểm được."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。よく似た色があるものですから。",
        reading: "はい。よくにたいろがあるものですから。",
        vietnamese: "Vâng, có màu rất giống nhau."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "今の番号は消してもいいですか。",
        reading: "いまのばんごうはけしてもいいですか。",
        vietnamese: "Xóa mã hiện tại được không?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "元の番号の下に書いていただけると助かります。",
        reading: "もとのばんごうのしたにかいていただけるとたすかります。",
        vietnamese: "Phiền ghi bên dưới mã cũ."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "では、下の欄に正しい番号を書きます。",
        reading: "では、したのらんにただしいばんごうをかきます。",
        vietnamese: "Tôi ghi mã đúng ở ô dưới."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "届きましたら、こちらで見本と比べます。",
        reading: "とどきましたら、こちらでみほんとくらべます。",
        vietnamese: "Nhận được tôi sẽ so với mẫu."
      }
    ],
    vocabulary: {
      仕様: {
        collocationJa: "仕様を決める",
        collocationVi: "chốt đặc tả",
        exampleJa: "試作品を確認してから正式な仕様を決定します。",
        exampleVi: "Xem mẫu rồi chốt."
      },
      該当箇所: {
        collocationJa: "該当箇所を示す",
        collocationVi: "chỉ chỗ cần xem",
        exampleJa: "修正が必要でしたら、該当箇所を表の番号でお知らせください。",
        exampleVi: "Báo số mục cần sửa."
      },
      認識: {
        collocationJa: "認識を合わせる",
        collocationVi: "thống nhất cách hiểu",
        exampleJa: "認識の違いに気づいたら、具体例を挙げて相談しましょう。",
        exampleVi: "Nêu ví dụ khi hiểu khác."
      },
      製造開始: {
        collocationJa: "製造開始に備える",
        collocationVi: "chuẩn bị sản xuất",
        exampleJa: "図面を変更すると製造開始にも影響します。",
        exampleVi: "Đổi hình ảnh hưởng lịch."
      },
      回答期限: {
        collocationJa: "回答期限を設ける",
        collocationVi: "đặt hạn trả lời",
        exampleJa: "回答期限までに代わりの案を提出しました。",
        exampleVi: "Nộp phương án khác."
      },
      添付資料: {
        collocationJa: "添付資料を開く",
        collocationVi: "mở tệp kèm",
        exampleJa: "添付資料の余白にご意見をお書きください。",
        exampleVi: "Ghi ý kiến bên lề."
      }
    },
    grammar: {
      "～につきまして": {
        structureJa:
          "話題を表す名詞＋につきまして、相手に伝えたい内容。「について」を丁寧にした形です。社外へのメールでは、何について書いているのかを冒頭で示し、その直後に依頼や報告の目的を置きます。色の名前だけでは判断できない理由を説明してから、番号を尋ねましょう。",
        contrastJa:
          "色の番号につきまして、一点伺います。／色の番号について、一点伺います。扱う話題は同じですが、前者は初めて取引する相手への依頼など、改まった場面に向きます。後者は社内の短い連絡にも使えます。",
        contrastVi: "Cùng chủ đề, khác độ trang trọng.",
        pitfallVi: "Không nối trực tiếp với động từ."
      },
      "～いただけますと幸いです": {
        structureJa:
          "ご＋動作を表す名詞＋いただけますと幸いです。または動詞のて形＋いただけますと幸いです。相手に何かをしてもらいたいとき、自分にとって助かることだと伝えて依頼を和らげます。修正がない場合にも返事が必要なら、その場合の書き方も示します。",
        contrastJa:
          "別の案をお知らせいただけますと幸いです。／別の案をお知らせいただく必要があります。前者は相手の都合に配慮した依頼、後者は必要な手続きの説明です。必ず守ってほしい期限があるときは、理由と日付を別に書き添えましょう。",
        contrastVi: "Nhờ mềm và nêu yêu cầu bắt buộc.",
        pitfallVi: "Giữ ます trong いただけますと."
      }
    },
    productionTasks: [
      {
        promptJa:
          "配送先の一覧を送りました。住所が変わっている場合には新しい住所を、変更がない場合にはその旨を返信してほしいと依頼してください。",
        promptVi: "Xin xác nhận cả khi không đổi.",
        modelJa:
          "送付先に変更がある場合は新しいご住所を、変更がない場合もその旨をお知らせいただけますと幸いです。",
        modelVi: "Xin báo địa chỉ mới hoặc xác nhận giữ nguyên."
      },
      {
        promptJa:
          "研修の日程を提案しました。参加できない場合には、別の候補を二つ挙げてもらえると調整が早くなります。先方にその条件を伝えてください。",
        promptVi: "Xin hai lịch thay thế.",
        modelJa:
          "研修の日程につきまして、ご都合が合わない場合は、ほかの候補日を二つお知らせいただけますと幸いです。",
        modelVi: "Nếu bận xin đề xuất hai ngày khác."
      }
    ]
  },
  "j3-w06-review": {
    counterpart: {
      ja: "取引先の担当者",
      vi: "Đại diện đối tác"
    },
    dialogue: [
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "メールをいただきましたが、図が入っていないようです。",
        reading: "メールをいただきましたが、ずがはいっていないようです。",
        vietnamese: "Tôi nhận thư nhưng hình như thiếu hình."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "失礼いたしました。すぐに資料をお送りし直します。",
        reading: "しつれいいたしました。すぐにしりょうをおおくりしなおします。",
        vietnamese: "Xin lỗi, tôi gửi lại ngay."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "前に届いた図でも確認できますか。",
        reading: "まえにとどいたずでもかくにんできますか。",
        vietnamese: "Xem hình trước được không?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "今回は名前の位置を変えましたので、新しい図をご覧ください。",
        reading: "こんかいはなまえのいちをかえましたので、あたらしいずをごらんください。",
        vietnamese: "Lần này đổi chỗ tên, xin xem hình mới."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "今、届きました。日付は今日ですね。",
        reading: "いま、とどきました。ひづけはきょうですね。",
        vietnamese: "Vừa đến rồi. Đề ngày hôm nay nhỉ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。赤字の部分についてご意見を伺えますか。",
        reading: "はい。あかじのぶぶんについてごいけんをうかがえますか。",
        vietnamese: "Vâng, xin góp ý phần chữ đỏ."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "色の番号も入っていますね。",
        reading: "いろのばんごうもはいっていますね。",
        vietnamese: "Có cả mã màu đây."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "そちらも金曜日までにご確認をお願いいたします。",
        reading: "そちらもきんようびまでにごかくにんをおねがいいたします。",
        vietnamese: "Phần đó cũng xin kiểm trước hạn thứ sáu."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "間に合わない場合はどうしましょうか。",
        reading: "まにあわないばあいはどうしましょうか。",
        vietnamese: "Nếu không kịp thì sao?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "分かった時点で、いつお返事いただけるかお知らせください。",
        reading: "わかったじてんで、いつおへんじいただけるかおしらせください。",
        vietnamese: "Biết trễ xin báo ngay khi nào trả lời được."
      }
    ],
    vocabulary: {
      仕様: {
        collocationJa: "仕様を決める",
        collocationVi: "chốt đặc tả",
        exampleJa: "前回の仕様を参照する場合は、品番も確認してください。",
        exampleVi: "Kiểm mã hàng cũ."
      },
      該当箇所: {
        collocationJa: "該当箇所を示す",
        collocationVi: "chỉ chỗ cần xem",
        exampleJa: "検索しても該当箇所が見つからず、ページを教えてもらいました。",
        exampleVi: "Hỏi số trang."
      },
      認識: {
        collocationJa: "認識を合わせる",
        collocationVi: "thống nhất cách hiểu",
        exampleJa: "電話で認識を合わせた後、決まった点をメールに残しました。",
        exampleVi: "Chốt qua điện thoại rồi ghi thư."
      },
      製造開始: {
        collocationJa: "製造開始に備える",
        collocationVi: "chuẩn bị sản xuất",
        exampleJa: "製造開始の通知は最新版の図面と一緒に届きました。",
        exampleVi: "Kèm bản vẽ mới."
      },
      回答期限: {
        collocationJa: "回答期限を設ける",
        collocationVi: "đặt hạn trả lời",
        exampleJa: "資料の再送に伴い、回答期限を延ばしました。",
        exampleVi: "Gửi lại nên gia hạn."
      },
      添付資料: {
        collocationJa: "添付資料を開く",
        collocationVi: "mở tệp kèm",
        exampleJa: "添付資料が重いため、写真を別に送ります。",
        exampleVi: "Tệp nặng, gửi ảnh riêng."
      }
    },
    grammar: {
      "～につきまして": {
        structureJa:
          "話題を表す名詞＋につきまして、相手に伝えたい内容。「について」を丁寧にした形です。社外へのメールでは、何について書いているのかを冒頭で示し、その直後に依頼や報告の目的を置きます。送付した時刻を入れると、同じ件名のメールが何通あっても見分けられます。",
        contrastJa:
          "先ほどのメールにつきまして、おわび申し上げます。／先ほどのメールについて、おわび申し上げます。扱う話題は同じですが、前者は初めて取引する相手への依頼など、改まった場面に向きます。後者は社内の短い連絡にも使えます。",
        contrastVi: "Cùng chủ đề, khác độ trang trọng.",
        pitfallVi: "Không nhầm につきまして với 届きまして."
      },
      "～いただけますと幸いです": {
        structureJa:
          "ご＋動作を表す名詞＋いただけますと幸いです。または動詞のて形＋いただけますと幸いです。相手に何かをしてもらいたいとき、自分にとって助かることだと伝えて依頼を和らげます。古い資料を使わないように、差し替えの対象を明らかにします。",
        contrastJa:
          "新しい図をご覧いただけますと幸いです。／新しい図をご覧いただく必要があります。前者は相手の都合に配慮した依頼、後者は必要な手続きの説明です。必ず守ってほしい期限があるときは、理由と日付を別に書き添えましょう。",
        contrastVi: "Nhờ mềm và nêu yêu cầu bắt buộc.",
        pitfallVi: "Giữ ます trong いただけますと."
      }
    },
    productionTasks: [
      {
        promptJa:
          "先ほど送ったファイルは古い版でした。新しい版を添付し直すメールで、おわびをしてから、どの部分をいつまでに見てほしいか伝えてください。",
        promptVi: "Xin lỗi và gửi lại.",
        modelJa:
          "古い資料をお送りし、申し訳ございません。今回の添付資料の最終ページを火曜日までにご確認いただけますと幸いです。",
        modelVi: "Xin lỗi gửi nhầm, xin kiểm trang cuối tệp mới chậm nhất thứ ba."
      },
      {
        promptJa:
          "部品の寸法は今日決めなければなりませんが、包装の方法は来週でも間に合います。相手が一度に答えられない場合の返信方法を提案してください。",
        promptVi: "Đề nghị trả lời hai đợt.",
        modelJa:
          "本日は寸法だけでもご回答いただけますと幸いです。包装につきましては、来週のお返事で結構です。",
        modelVi: "Hôm nay xin kích thước, đóng gói tuần sau."
      }
    ]
  },
  "j3-w06-checkpoint": {
    counterpart: {
      ja: "取引先の担当者",
      vi: "Đại diện đối tác"
    },
    dialogue: [
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "工場から返事が来ました。箱の色は問題ありません。",
        reading: "こうじょうからへんじがきました。はこのいろはもんだいありません。",
        vietnamese: "Xưởng đã trả lời, màu hộp ổn."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "ありがとうございます。会社名の位置はいかがでしょうか。",
        reading: "ありがとうございます。かいしゃめいのいちはいかがでしょうか。",
        vietnamese: "Cảm ơn anh. Vị trí tên công ty thì sao?"
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "左で結構ですが、文字を少し大きくしてください。",
        reading: "ひだりでけっこうですが、もじをすこしおおきくしてください。",
        vietnamese: "Bên trái được, xin tăng cỡ chữ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "文字を大きくすると、線にかかる恐れがあります。",
        reading: "もじをおおきくすると、せんにかかるおそれがあります。",
        vietnamese: "Chữ to có thể chạm vạch."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "では、線を少し下げてはどうでしょう。",
        reading: "では、せんをすこしさげてはどうでしょう。",
        vietnamese: "Vậy hạ vạch chút nhé?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "その案を図にして、改めてメールでお送りします。",
        reading: "そのあんをずにして、あらためてメールでおおくりします。",
        vietnamese: "Tôi vẽ phương án đó rồi gửi lại."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "いつまでに返事が必要ですか。",
        reading: "いつまでにへんじがひつようですか。",
        vietnamese: "Cần trả lời khi nào?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "月曜日から作りますので、金曜日の夕方までにお願いします。",
        reading: "げつようびからつくりますので、きんようびのゆうがたまでにおねがいします。",
        vietnamese: "Thứ hai làm nên hạn là chiều tối thứ sáu."
      },
      {
        speakerJa: "取引先の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "では、図が届いたらすぐに確認します。",
        reading: "では、ずがとどいたらすぐにかくにんします。",
        vietnamese: "Nhận hình tôi kiểm ngay."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "ご確認のあと、メールでお返事いただけますと幸いです。",
        reading: "ごかくにんのあと、メールでおへんじいただけますとさいわいです。",
        vietnamese: "Kiểm xong xin trả lời qua thư."
      }
    ],
    vocabulary: {
      仕様: {
        collocationJa: "仕様を決める",
        collocationVi: "chốt đặc tả",
        exampleJa: "色以外の仕様については合意が取れています。",
        exampleVi: "Chỉ còn màu."
      },
      該当箇所: {
        collocationJa: "該当箇所を示す",
        collocationVi: "chỉ chỗ cần xem",
        exampleJa: "最終版の該当箇所を二人で読み合わせました。",
        exampleVi: "Hai người cùng soát."
      },
      認識: {
        collocationJa: "認識を合わせる",
        collocationVi: "thống nhất cách hiểu",
        exampleJa: "口頭の説明と書面の内容で認識が変わることがあります。",
        exampleVi: "Nói và viết dễ lệch."
      },
      製造開始: {
        collocationJa: "製造開始に備える",
        collocationVi: "chuẩn bị sản xuất",
        exampleJa: "製造開始の許可が出るまで機械は動かせません。",
        exampleVi: "Chờ phép chạy máy."
      },
      回答期限: {
        collocationJa: "回答期限を設ける",
        collocationVi: "đặt hạn trả lời",
        exampleJa: "回答期限を過ぎた場合の連絡先も決めておきます。",
        exampleVi: "Chốt nơi báo quá hạn."
      },
      添付資料: {
        collocationJa: "添付資料を開く",
        collocationVi: "mở tệp kèm",
        exampleJa: "添付資料と本文で数字が一致していることを確認しました。",
        exampleVi: "Số liệu khớp."
      }
    },
    grammar: {
      "～につきまして": {
        structureJa:
          "話題を表す名詞＋につきまして、相手に伝えたい内容。「について」を丁寧にした形です。社外へのメールでは、何について書いているのかを冒頭で示し、その直後に依頼や報告の目的を置きます。同意を得た部分を再び質問すると、相手が何に答えるのか迷う原因になります。",
        contrastJa:
          "文字の大きさにつきまして、変更案をお送りします。／文字の大きさについて、変更案をお送りします。扱う話題は同じですが、前者は初めて取引する相手への依頼など、改まった場面に向きます。後者は社内の短い連絡にも使えます。",
        contrastVi: "Cùng chủ đề, khác độ trang trọng.",
        pitfallVi: "Chỉ nêu mục còn mở."
      },
      "～いただけますと幸いです": {
        structureJa:
          "ご＋動作を表す名詞＋いただけますと幸いです。または動詞のて形＋いただけますと幸いです。相手に何かをしてもらいたいとき、自分にとって助かることだと伝えて依頼を和らげます。電話で確認した内容を文章で残すときは、返信に使ってほしい方法も書きましょう。",
        contrastJa:
          "最終案についてご回答いただけますと幸いです。／最終案についてご回答いただく必要があります。前者は相手の都合に配慮した依頼、後者は必要な手続きの説明です。必ず守ってほしい期限があるときは、理由と日付を別に書き添えましょう。",
        contrastVi: "Nhờ mềm và nêu yêu cầu bắt buộc.",
        pitfallVi: "Giữ ます trong いただけますと."
      }
    },
    productionTasks: [
      {
        promptJa:
          "看板を作る前に、店名の表記と営業時間の確認が必要です。金曜日に作業を始めることと、直す場合に記入する場所を含めて依頼してください。",
        promptVi: "Xin duyệt biển hiệu.",
        modelJa:
          "店名と営業時間をご確認ください。金曜日に制作を始めますので、木曜日までに修正案を右の欄にご記入いただけますと幸いです。",
        modelVi: "Xin kiểm tên và giờ mở cửa, ghi sửa vào ô phải chậm nhất thứ năm để thứ sáu làm."
      },
      {
        promptJa:
          "新しい取扱説明書の案を送ります。安全上の注意は承認済みです。操作手順だけに絞って、図と文章が合わない場合に何を返してほしいか説明してください。",
        promptVi: "Chỉ hỏi trình tự thao tác.",
        modelJa:
          "操作手順につきまして、図と説明が異なる場合は、ページ番号と正しい手順をお知らせいただけますと幸いです。",
        modelVi: "Nếu hình lệch lời xin số trang và trình tự đúng."
      }
    ]
  }
};
