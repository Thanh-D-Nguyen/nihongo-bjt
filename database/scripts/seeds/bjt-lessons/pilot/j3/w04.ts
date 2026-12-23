import type { PilotLesson } from "../index.js";

export const J3_W04: Readonly<Record<string, PilotLesson>> = {
  "j3-w04-l01": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "公開前の確認は終わりましたか。",
        reading: "こうかいまえのかくにんはおわりましたか。",
        vietnamese: "Kiểm xong trước khi đăng chưa?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "課長、公開価格に差異を確認しました。",
        reading: "かちょう、こうかいかかくにさいをかくにんしました。",
        vietnamese: "Có chênh lệch giá sắp đăng ạ."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "どの商品ですか。",
        reading: "どのしょうひんですか。",
        vietnamese: "Sản phẩm nào?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "キャンペーンの青いケースです。",
        reading: "キャンペーンのあおいケースです。",
        vietnamese: "Hộp xanh đang khuyến mãi."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "どの資料と比べたんですか。",
        reading: "どのしりょうとくらべたんですか。",
        vietnamese: "So với tài liệu nào?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "営業から届いた価格表と画面を比べました。",
        reading: "えいぎょうからとどいたかかくひょうとがめんをくらべました。",
        vietnamese: "Tôi so bảng giá với màn hình."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "画面のほうが安いんですか。",
        reading: "がめんのほうがやすいんですか。",
        vietnamese: "Trên màn hình rẻ hơn à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "逆です。前の価格のままです。",
        reading: "ぎゃくです。まえのかかくのままです。",
        vietnamese: "Ngược lại, vẫn giá cũ."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "白いケースも同じですか。",
        reading: "しろいケースもおなじですか。",
        vietnamese: "Hộp trắng cũng vậy à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "白いほうは価格表と合っています。",
        reading: "しろいほうはかかくひょうとあっています。",
        vietnamese: "Hộp trắng khớp bảng giá."
      }
    ],
    vocabulary: {
      設定差異: {
        collocationJa: "設定差異を検出する",
        collocationVi: "phát hiện lệch",
        exampleJa: "本店と支店の設定差異を一覧にして、変更した日付を調べました。",
        exampleVi: "So cài đặt hai nơi."
      },
      公開: {
        collocationJa: "公開を延期する",
        collocationVi: "hoãn đăng",
        exampleJa: "公開の前に、古い画面の記録を残しておきましょう。",
        exampleVi: "Lưu màn cũ."
      },
      影響範囲: {
        collocationJa: "影響範囲を絞る",
        collocationVi: "khoanh vùng",
        exampleJa: "販売地域ごとに影響範囲を調べる必要があります。",
        exampleVi: "Kiểm theo vùng."
      },
      緊急度: {
        collocationJa: "緊急度を判断する",
        collocationVi: "xét độ khẩn",
        exampleJa: "誤りを発見した時刻だけでは緊急度は決まりません。",
        exampleVi: "Còn tùy hậu quả."
      },
      承認: {
        collocationJa: "承認を得る",
        collocationVi: "xin duyệt",
        exampleJa: "課長の承認を受けた価格表を基準にしてください。",
        exampleVi: "Theo bảng đã duyệt."
      },
      保留: {
        collocationJa: "保留を解除する",
        collocationVi: "bỏ tạm hoãn",
        exampleJa: "証拠が足りないため、原因の判断は保留にしました。",
        exampleVi: "Chưa kết luận."
      }
    },
    grammar: {
      "～恐れがあります": {
        structureJa:
          "動詞の普通形＋恐れがあります。名詞の場合は「の」を入れます。望ましくない結果を予測して、まだ対策が間に合う段階で注意を促す表現です。すでに確かめた事実を先に述べ、そこから予想される影響を分けて伝えましょう。価格表と画面の違いは確認した事実ですが、注文はまだ入っていません。",
        contrastJa:
          "古い価格で注文が入る恐れがあります。／古い価格で注文が入る見込みです。前者は問題を防ぐための警告です。後者は根拠のある予測を伝える言い方で、聞き手に注意を促す働きは弱くなります。",
        contrastVi: "Cảnh báo và dự báo.",
        pitfallVi: "Đã thấy lệch thì dùng 確認しました."
      },
      "～次第": {
        structureJa:
          "動詞のます形から「ます」を取った形＋次第、これから行うこと。条件が整ったら時間を置かずに行動する意思を示します。先に必要な手続きと、その後の行動を取り違えないようにしてください。金額の違いを見つけたら、原因の調査が終わるまで連絡を待つ必要はありません。",
        contrastJa:
          "違いが分かり次第、担当者に知らせます。／違いが分かりましたら、担当者に知らせます。どちらも丁寧ですが、「次第」は準備ができた段階ですぐに動くことを相手に約束する言い方です。",
        contrastVi: "次第 nhấn mạnh làm ngay.",
        pitfallVi: "Dùng 違いが分かり次第, bỏ ます."
      }
    },
    productionTasks: [
      {
        promptJa:
          "店頭の値札には税込みとありますが、レジでは税金が追加されます。開店前に二つの表示を比べた結果を店長に報告し、どちらを直すべきか判断を求めてください。",
        promptVi: "Báo lệch tiền thuế.",
        modelJa:
          "値札とレジの金額に差異を確認しました。値札は税込みですが、レジでは税金が加算されます。どちらを修正しましょうか。",
        modelVi: "Nhãn gồm thuế, máy cộng thêm. Sửa bên nào?"
      },
      {
        promptJa:
          "研修の案内と予約画面で開始時刻が違います。両方を開いて確認したところ、案内は九時、予約画面は十時です。まだ原因を推測せずに、分かったことだけを担当者に伝えてください。",
        promptVi: "Báo lệch giờ học.",
        modelJa:
          "案内と予約画面で開始時刻が異なることを確認しました。案内では九時、予約画面では十時となっています。",
        modelVi: "Thông báo chín giờ, trang đặt mười giờ."
      }
    ]
  },
  "j3-w04-l02": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "お客様はもうこの画面を見られますか。",
        reading: "おきゃくさまはもうこのがめんをみられますか。",
        vietnamese: "Khách xem được chưa?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "いいえ、今は社内だけです。",
        reading: "いいえ、いまはしゃないだけです。",
        vietnamese: "Giờ chỉ nội bộ."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "公開まであと二時間ですね。",
        reading: "こうかいまであとにじかんですね。",
        vietnamese: "Hai giờ nữa đăng nhỉ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。このままでは誤表示になる恐れがあります。",
        reading: "はい。このままではごひょうじになるおそれがあります。",
        vietnamese: "Vâng, để vậy có thể hiện sai."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "注文の画面ではいくらになりますか。",
        reading: "ちゅうもんのがめんではいくらになりますか。",
        vietnamese: "Màn đặt hàng tính giá nào?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "そちらには新しい価格が出ます。",
        reading: "そちらにはあたらしいかかくがでます。",
        vietnamese: "Màn đó hiện giá mới."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "途中で金額が変わるわけですね。",
        reading: "とちゅうできんがくがかわるわけですね。",
        vietnamese: "Vậy giá đổi giữa chừng."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。お客様が注文をやめるかもしれません。",
        reading: "はい。おきゃくさまがちゅうもんをやめるかもしれません。",
        vietnamese: "Vâng, khách có thể bỏ mua."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "先に営業に知らせましょう。",
        reading: "さきにえいぎょうにしらせましょう。",
        vietnamese: "Báo kinh doanh trước nhé."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "両方の画面を送って説明します。",
        reading: "りょうほうのがめんをおくってせつめいします。",
        vietnamese: "Tôi gửi cả hai màn hình."
      }
    ],
    vocabulary: {
      設定差異: {
        collocationJa: "設定差異を検出する",
        collocationVi: "phát hiện lệch",
        exampleJa: "送料の設定差異で地域によって請求額が変わる恐れがあります。",
        exampleVi: "Có thể tính sai phí."
      },
      公開: {
        collocationJa: "公開を延期する",
        collocationVi: "hoãn đăng",
        exampleJa: "公開後に誤りが見つかった場合の連絡先を決めました。",
        exampleVi: "Chọn nơi báo lỗi."
      },
      影響範囲: {
        collocationJa: "影響範囲を絞る",
        collocationVi: "khoanh vùng",
        exampleJa: "影響範囲が広がる前に古いリンクを削除しましょう。",
        exampleVi: "Xóa liên kết cũ."
      },
      緊急度: {
        collocationJa: "緊急度を判断する",
        collocationVi: "xét độ khẩn",
        exampleJa: "注文を受け付けている時間帯は緊急度が上がります。",
        exampleVi: "Khẩn hơn khi nhận đơn."
      },
      承認: {
        collocationJa: "承認を得る",
        collocationVi: "xin duyệt",
        exampleJa: "承認を待つ間も、問い合わせに備えてください。",
        exampleVi: "Chờ duyệt vẫn trực."
      },
      保留: {
        collocationJa: "保留を解除する",
        collocationVi: "bỏ tạm hoãn",
        exampleJa: "保留中の注文を誤って発送しないよう注意してください。",
        exampleVi: "Tránh gửi nhầm."
      }
    },
    grammar: {
      "～恐れがあります": {
        structureJa:
          "動詞の普通形＋恐れがあります。名詞の場合は「の」を入れます。望ましくない結果を予測して、まだ対策が間に合う段階で注意を促す表現です。すでに確かめた事実を先に述べ、そこから予想される影響を分けて伝えましょう。画面ごとに価格が違うため、利用者が不安になるという経緯を説明します。",
        contrastJa:
          "注文が減る恐れがあります。／注文が減る見込みです。前者は問題を防ぐための警告です。後者は根拠のある予測を伝える言い方で、聞き手に注意を促す働きは弱くなります。",
        contrastVi: "Cảnh báo và dự báo.",
        pitfallVi: "Không dùng cho tin vui như 増収."
      },
      "～次第": {
        structureJa:
          "動詞のます形から「ます」を取った形＋次第、これから行うこと。条件が整ったら時間を置かずに行動する意思を示します。先に必要な手続きと、その後の行動を取り違えないようにしてください。どこまで影響するか調べる人と、判断をする人が違う場合に役立ちます。",
        contrastJa:
          "影響範囲が分かり次第、対応を相談します。／影響範囲が分かりましたら、対応を相談します。どちらも丁寧ですが、「次第」は準備ができた段階ですぐに動くことを相手に約束する言い方です。",
        contrastVi: "次第 nhấn mạnh làm ngay.",
        pitfallVi: "Dùng 影響範囲が分かり次第, bỏ ます."
      }
    },
    productionTasks: [
      {
        promptJa:
          "会場が変わりましたが、招待状の地図は古いままです。まだ発送はしていません。今のまま送ると参加者がどうなるか、発送担当者に注意を促してください。",
        promptVi: "Cảnh báo sai địa điểm.",
        modelJa:
          "招待状には変更前の地図が載っています。このままでは参加者が前の会場に行ってしまう恐れがあります。",
        modelVi: "Bản đồ cũ có thể khiến khách đi nhầm."
      },
      {
        promptJa:
          "注文の確認メールが二度送られる設定です。注文自体は一件しかありません。受け取った人がどんな誤解をするか予測し、設定の変更を提案してください。",
        promptVi: "Cảnh báo thư trùng.",
        modelJa:
          "メールが二通届くと、二重に注文したと思われる恐れがあります。送信は一回にしましょう。",
        modelVi: "Khách dễ tưởng đặt hai lần. Chỉ gửi một thư."
      }
    ]
  },
  "j3-w04-l03": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "時間になると自動で公開されますよ。",
        reading: "じかんになるとじどうでこうかいされますよ。",
        vietnamese: "Đúng giờ sẽ tự đăng đấy."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "それなら、公開作業を一時保留にしてください。",
        reading: "それなら、こうかいさぎょうをいちじほりゅうにしてください。",
        vietnamese: "Vậy xin tạm dừng đăng."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "キャンペーンを中止するんですか。",
        reading: "キャンペーンをちゅうしするんですか。",
        vietnamese: "Hủy khuyến mãi à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "いいえ、価格の確認が終わるまでです。",
        reading: "いいえ、かかくのかくにんがおわるまでです。",
        vietnamese: "Chỉ chờ kiểm giá xong thôi."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "ほかのページも止めますか。",
        reading: "ほかのページもとめますか。",
        vietnamese: "Dừng cả trang khác?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "青いケースのページだけで結構です。",
        reading: "あおいケースのページだけでけっこうです。",
        vietnamese: "Chỉ trang hộp xanh thôi."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "分かりました。今、予約を外しました。",
        reading: "わかりました。いま、よやくをはずしました。",
        vietnamese: "Được, tôi vừa bỏ lịch."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "こちらでも確認してみます。",
        reading: "こちらでもかくにんしてみます。",
        vietnamese: "Tôi kiểm tra bên này."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "公開の予定は消えましたか。",
        reading: "こうかいのよていはきえましたか。",
        vietnamese: "Lịch đăng mất chưa?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい、予約の欄が空いています。",
        reading: "はい、よやくのらんがあいています。",
        vietnamese: "Vâng, ô đặt lịch trống rồi."
      }
    ],
    vocabulary: {
      設定差異: {
        collocationJa: "設定差異を検出する",
        collocationVi: "phát hiện lệch",
        exampleJa: "割引率の設定差異が解消するまで販売を見合わせます。",
        exampleVi: "Chờ khớp mức giảm."
      },
      公開: {
        collocationJa: "公開を延期する",
        collocationVi: "hoãn đăng",
        exampleJa: "公開を延期する場合は広告の日程も変えます。",
        exampleVi: "Dời cả quảng cáo."
      },
      影響範囲: {
        collocationJa: "影響範囲を絞る",
        collocationVi: "khoanh vùng",
        exampleJa: "一つの画面を止めるだけで影響範囲を絞れます。",
        exampleVi: "Chỉ dừng một màn."
      },
      緊急度: {
        collocationJa: "緊急度を判断する",
        collocationVi: "xét độ khẩn",
        exampleJa: "緊急度の高い連絡は電話で行う決まりです。",
        exampleVi: "Việc gấp gọi điện."
      },
      承認: {
        collocationJa: "承認を得る",
        collocationVi: "xin duyệt",
        exampleJa: "作業を止めるだけなら事前の承認は不要です。",
        exampleVi: "Dừng không cần duyệt."
      },
      保留: {
        collocationJa: "保留を解除する",
        collocationVi: "bỏ tạm hoãn",
        exampleJa: "保留を解除できる人を当番表に書いておきます。",
        exampleVi: "Ghi người có quyền."
      }
    },
    grammar: {
      "～恐れがあります": {
        structureJa:
          "動詞の普通形＋恐れがあります。名詞の場合は「の」を入れます。望ましくない結果を予測して、まだ対策が間に合う段階で注意を促す表現です。すでに確かめた事実を先に述べ、そこから予想される影響を分けて伝えましょう。一時的に止めることで、次の作業に影響が出ないかも考えておきます。",
        contrastJa:
          "作業が遅れる恐れがあります。／作業が遅れる見込みです。前者は問題を防ぐための警告です。後者は根拠のある予測を伝える言い方で、聞き手に注意を促す働きは弱くなります。",
        contrastVi: "Cảnh báo và dự báo.",
        pitfallVi: "遅れる giữ nguyên る trước 恐れ."
      },
      "～次第": {
        structureJa:
          "動詞のます形から「ます」を取った形＋次第、これから行うこと。条件が整ったら時間を置かずに行動する意思を示します。先に必要な手続きと、その後の行動を取り違えないようにしてください。何を待っているかを伝えることで、永久に取りやめたという誤解を防ぎます。",
        contrastJa:
          "確認が済み次第、保留を解除します。／確認が済みましたら、保留を解除します。どちらも丁寧ですが、「次第」は準備ができた段階ですぐに動くことを相手に約束する言い方です。",
        contrastVi: "次第 nhấn mạnh làm ngay.",
        pitfallVi: "Dùng 確認が済み次第, bỏ ます."
      }
    },
    productionTasks: [
      {
        promptJa:
          "チラシの電話番号に誤りが見つかりました。すでに印刷会社に原稿を渡してあります。会社に電話して、一度止めてほしい作業と、いつ再開の連絡をするかを伝えてください。",
        promptVi: "Xin tạm ngừng in.",
        modelJa:
          "電話番号を確認しますので、印刷を一時保留にしていただけますか。番号が分かり次第、ご連絡します。",
        modelVi: "Xin hoãn in, có số đúng tôi báo ngay."
      },
      {
        promptJa:
          "倉庫にある荷物の一部で、送り先の住所が読めません。すべての出荷を止める必要はありません。どの荷物を待ってほしいか、対象が分かるように指示してください。",
        promptVi: "Giữ riêng kiện khó đọc.",
        modelJa:
          "住所が読めない荷物だけ、出荷を一時保留にしてください。残りは予定どおり発送をお願いします。",
        modelVi: "Chỉ giữ kiện mờ địa chỉ, còn lại gửi đúng lịch."
      }
    ]
  },
  "j3-w04-l04": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "価格の件、だれに知らせましたか。",
        reading: "かかくのけん、だれにしらせましたか。",
        vietnamese: "Đã báo giá lệch cho ai?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "営業とシステム担当へ連絡済みです。",
        reading: "えいぎょうとシステムたんとうへれんらくずみです。",
        vietnamese: "Đã báo kinh doanh và bên hệ thống."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "どちらからも返事がありましたか。",
        reading: "どちらからもへんじがありましたか。",
        vietnamese: "Cả hai trả lời chưa?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "営業からは正しい価格が届きました。",
        reading: "えいぎょうからはただしいかかくがとどきました。",
        vietnamese: "Kinh doanh đã gửi giá đúng."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "システムのほうはまだですか。",
        reading: "システムのほうはまだですか。",
        vietnamese: "Còn bên hệ thống?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。メールを送ったところです。",
        reading: "はい。メールをおくったところです。",
        vietnamese: "Tôi vừa gửi thư."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "急ぎですから、電話でもお願いします。",
        reading: "いそぎですから、でんわでもおねがいします。",
        vietnamese: "Gấp nên gọi cả điện thoại nhé."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。設定を変えた時間も聞いてみます。",
        reading: "はい。せっていをかえたじかんもきいてみます。",
        vietnamese: "Tôi hỏi cả giờ đổi cài đặt."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "それが分かると、原因を調べやすいですね。",
        reading: "それがわかると、げんいんをしらべやすいですね。",
        vietnamese: "Thế dễ tìm nguyên nhân hơn."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "返事があり次第、課長にもお伝えします。",
        reading: "へんじがありしだい、かちょうにもおつたえします。",
        vietnamese: "Có phản hồi tôi báo anh ngay."
      }
    ],
    vocabulary: {
      設定差異: {
        collocationJa: "設定差異を検出する",
        collocationVi: "phát hiện lệch",
        exampleJa: "営業に設定差異を伝える際は、該当する商品番号も知らせます。",
        exampleVi: "Kèm mã hàng."
      },
      公開: {
        collocationJa: "公開を延期する",
        collocationVi: "hoãn đăng",
        exampleJa: "公開の担当者が不在なら、代理の方に連絡してください。",
        exampleVi: "Báo người thay."
      },
      影響範囲: {
        collocationJa: "影響範囲を絞る",
        collocationVi: "khoanh vùng",
        exampleJa: "担当部署から影響範囲について追加の質問が来ました。",
        exampleVi: "Hỏi thêm phạm vi."
      },
      緊急度: {
        collocationJa: "緊急度を判断する",
        collocationVi: "xét độ khẩn",
        exampleJa: "件名に緊急度を書くだけでは伝わらないこともあります。",
        exampleVi: "Tiêu đề chưa đủ."
      },
      承認: {
        collocationJa: "承認を得る",
        collocationVi: "xin duyệt",
        exampleJa: "承認の依頼先が変わったことを全員に知らせました。",
        exampleVi: "Báo đổi người duyệt."
      },
      保留: {
        collocationJa: "保留を解除する",
        collocationVi: "bỏ tạm hoãn",
        exampleJa: "保留の理由は次の担当者に引き継いでください。",
        exampleVi: "Bàn giao lý do."
      }
    },
    grammar: {
      "～恐れがあります": {
        structureJa:
          "動詞の普通形＋恐れがあります。名詞の場合は「の」を入れます。望ましくない結果を予測して、まだ対策が間に合う段階で注意を促す表現です。すでに確かめた事実を先に述べ、そこから予想される影響を分けて伝えましょう。別々の人が同じ依頼をすると、どちらを優先するか分からなくなることがあります。",
        contrastJa:
          "連絡が行き違いになる恐れがあります。／連絡が行き違いになる見込みです。前者は問題を防ぐための警告です。後者は根拠のある予測を伝える言い方で、聞き手に注意を促す働きは弱くなります。",
        contrastVi: "Cảnh báo và dự báo.",
        pitfallVi: "Danh từ 行き違い cần の trước 恐れ."
      },
      "～次第": {
        structureJa:
          "動詞のます形から「ます」を取った形＋次第、これから行うこと。条件が整ったら時間を置かずに行動する意思を示します。先に必要な手続きと、その後の行動を取り違えないようにしてください。メールを送った時刻と、相手が内容を確認した時刻は別です。何を待つのかを明確にしましょう。",
        contrastJa:
          "返事が届き次第、関係者に転送します。／返事が届きましたら、関係者に転送します。どちらも丁寧ですが、「次第」は準備ができた段階ですぐに動くことを相手に約束する言い方です。",
        contrastVi: "次第 nhấn mạnh làm ngay.",
        pitfallVi: "Dùng 返事が届き次第, bỏ ます."
      }
    },
    productionTasks: [
      {
        promptJa:
          "納品の遅れを倉庫と販売店に伝えました。倉庫からは返事が来ましたが、販売店にはまだ電話がつながりません。連絡を送ったことと返事の有無を区別して報告してください。",
        promptVi: "Báo ai đã phản hồi.",
        modelJa:
          "倉庫と販売店にはメールで連絡済みです。倉庫からは返事がありました。販売店にはもう一度電話します。",
        modelVi: "Đã gửi cả hai, kho đã đáp, sẽ gọi lại cửa hàng."
      },
      {
        promptJa:
          "会議の日程が変わり、社内の出席者にはすでに知らせました。社外の講師への連絡は秘書が担当します。重複して電話をかけないよう、課長に分担を伝えてください。",
        promptVi: "Báo phân công liên hệ.",
        modelJa:
          "社内の出席者には連絡済みです。社外の講師には秘書からお電話することになっています。",
        modelVi: "Đã báo nội bộ, thư ký gọi giảng viên."
      }
    ]
  },
  "j3-w04-l05": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "新しい価格を入れた画面を見せてください。",
        reading: "あたらしいかかくをいれたがめんをみせてください。",
        vietnamese: "Cho tôi xem màn giá mới."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "こちらです。営業にも確認してもらいました。",
        reading: "こちらです。えいぎょうにもかくにんしてもらいました。",
        vietnamese: "Đây ạ, kinh doanh đã kiểm."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "もう本番の画面も変えましたか。",
        reading: "もうほんばんのがめんもかえましたか。",
        vietnamese: "Đã đổi trên trang chính chưa?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "まだです。承認が取れ次第、修正を反映します。",
        reading: "まだです。しょうにんがとれしだい、しゅうせいをはんえいします。",
        vietnamese: "Chưa, duyệt xong tôi cập nhật ngay."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "承認するのは部長ですね。",
        reading: "しょうにんするのはぶちょうですね。",
        vietnamese: "Trưởng phòng duyệt nhỉ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。今、会議に出ていらっしゃいます。",
        reading: "はい。いま、かいぎにでていらっしゃいます。",
        vietnamese: "Vâng, đang họp ạ."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "会議が終わったら、私からも話します。",
        reading: "かいぎがおわったら、わたしからもはなします。",
        vietnamese: "Họp xong tôi cũng sẽ nói."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "ありがとうございます。修正のあとでお願いがあります。",
        reading: "ありがとうございます。しゅうせいのあとでおねがいがあります。",
        vietnamese: "Cảm ơn anh. Sửa xong tôi muốn nhờ anh."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "私も画面を確認すればいいですか。",
        reading: "わたしもがめんをかくにんすればいいですか。",
        vietnamese: "Tôi kiểm lại màn hình à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい、注文の画面まで一緒にお願いします。",
        reading: "はい、ちゅうもんのがめんまでいっしょにおねがいします。",
        vietnamese: "Vâng, kiểm cùng tôi đến bước đặt hàng."
      }
    ],
    vocabulary: {
      設定差異: {
        collocationJa: "設定差異を検出する",
        collocationVi: "phát hiện lệch",
        exampleJa: "修正後にもう一度設定差異がないか確認します。",
        exampleVi: "So lại sau sửa."
      },
      公開: {
        collocationJa: "公開を延期する",
        collocationVi: "hoãn đăng",
        exampleJa: "公開の許可と価格変更の許可は別々に取ります。",
        exampleVi: "Xin phép riêng."
      },
      影響範囲: {
        collocationJa: "影響範囲を絞る",
        collocationVi: "khoanh vùng",
        exampleJa: "影響範囲に応じて必要な確認の手順が変わります。",
        exampleVi: "Tùy phạm vi."
      },
      緊急度: {
        collocationJa: "緊急度を判断する",
        collocationVi: "xét độ khẩn",
        exampleJa: "緊急度に関係なく、修正前の記録を残します。",
        exampleVi: "Gấp vẫn lưu."
      },
      承認: {
        collocationJa: "承認を得る",
        collocationVi: "xin duyệt",
        exampleJa: "承認を得るために変更前後の写真を添えました。",
        exampleVi: "Kèm ảnh đối chiếu."
      },
      保留: {
        collocationJa: "保留を解除する",
        collocationVi: "bỏ tạm hoãn",
        exampleJa: "確認が済んだ商品から順に保留を解除します。",
        exampleVi: "Mở từng món."
      }
    },
    grammar: {
      "～恐れがあります": {
        structureJa:
          "動詞の普通形＋恐れがあります。名詞の場合は「の」を入れます。望ましくない結果を予測して、まだ対策が間に合う段階で注意を促す表現です。すでに確かめた事実を先に述べ、そこから予想される影響を分けて伝えましょう。承認する人が不在の場合は、期限を過ぎてしまう前に相談しましょう。",
        contrastJa:
          "修正が間に合わなくなる恐れがあります。／修正が間に合わなくなる見込みです。前者は問題を防ぐための警告です。後者は根拠のある予測を伝える言い方で、聞き手に注意を促す働きは弱くなります。",
        contrastVi: "Cảnh báo và dự báo.",
        pitfallVi: "Phủ định dùng 間に合わない."
      },
      "～次第": {
        structureJa:
          "動詞のます形から「ます」を取った形＋次第、これから行うこと。条件が整ったら時間を置かずに行動する意思を示します。先に必要な手続きと、その後の行動を取り違えないようにしてください。許可を出すのは上司で、変更するのは自分です。二つの動作の主体が違っても使えます。",
        contrastJa:
          "許可が下り次第、価格を変更します。／許可が下りましたら、価格を変更します。どちらも丁寧ですが、「次第」は準備ができた段階ですぐに動くことを相手に約束する言い方です。",
        contrastVi: "次第 nhấn mạnh làm ngay.",
        pitfallVi: "Dùng 許可が下り次第, bỏ ます."
      }
    },
    productionTasks: [
      {
        promptJa:
          "新しいロゴを案内状に使うには広報の許可が必要です。印刷会社に急かされていますが、まだ許可は出ていません。条件とその直後に行うことをセットで答えてください。",
        promptVi: "Hẹn gửi khi được phép.",
        modelJa:
          "広報の許可が下り次第、新しいロゴを入れた原稿をお送りします。今しばらくお待ちください。",
        modelVi: "Được phép tôi gửi ngay bản có logo mới."
      },
      {
        promptJa:
          "見積書の金額は直しましたが、まだ部長が内容を確認していません。取引先から今日中に届くか聞かれました。確約できない時刻を避けて、送付の条件を説明してください。",
        promptVi: "Hẹn gửi báo giá.",
        modelJa:
          "金額の修正は済んでおります。部長の確認が取れ次第、メールで見積書をお送りいたします。",
        modelVi: "Đã sửa tiền, trưởng phòng duyệt xong tôi gửi ngay."
      }
    ]
  },
  "j3-w04-review": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "営業から、広告は出していいかと聞かれました。",
        reading: "えいぎょうから、こうこくはだしていいかときかれました。",
        vietnamese: "Kinh doanh hỏi chạy quảng cáo được chưa."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "青いケースの広告でしょうか。",
        reading: "あおいケースのこうこくでしょうか。",
        vietnamese: "Quảng cáo hộp xanh ạ?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "ええ、商品ページへのリンクがあります。",
        reading: "ええ、しょうひんページへのリンクがあります。",
        vietnamese: "Phải, có liên kết đến trang hàng."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "そのページは今、公開を保留しています。",
        reading: "そのページはいま、こうかいをほりゅうしています。",
        vietnamese: "Trang đó đang tạm ngừng đăng."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "広告だけ先に出すとどうなりますか。",
        reading: "こうこくだけさきにだすとどうなりますか。",
        vietnamese: "Chạy quảng cáo trước thì sao?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "リンクを押しても商品が見られません。",
        reading: "リンクをおしてもしょうひんがみられません。",
        vietnamese: "Bấm vào không xem được hàng."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "では、広告も待ってもらいましょう。",
        reading: "では、こうこくもまってもらいましょう。",
        vietnamese: "Vậy nhờ họ chờ luôn."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "私から営業に理由を説明しましょうか。",
        reading: "わたしからえいぎょうにりゆうをせつめいしましょうか。",
        vietnamese: "Tôi giải thích cho kinh doanh nhé?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "お願いします。再開の条件も伝えてください。",
        reading: "おねがいします。さいかいのじょうけんもつたえてください。",
        vietnamese: "Nhớ báo cả điều kiện chạy lại."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "価格を直してページを公開したら、すぐに知らせます。",
        reading: "かかくをなおしてページをこうかいしたら、すぐにしらせます。",
        vietnamese: "Sửa giá và đăng xong tôi báo ngay."
      }
    ],
    vocabulary: {
      設定差異: {
        collocationJa: "設定差異を検出する",
        collocationVi: "phát hiện lệch",
        exampleJa: "広告にも同じ設定差異が見つかり、配信時刻を変更しました。",
        exampleVi: "Dời giờ chạy."
      },
      公開: {
        collocationJa: "公開を延期する",
        collocationVi: "hoãn đăng",
        exampleJa: "商品を公開しても、すぐには検索結果に出ません。",
        exampleVi: "Chưa tìm ngay được."
      },
      影響範囲: {
        collocationJa: "影響範囲を絞る",
        collocationVi: "khoanh vùng",
        exampleJa: "別のサイトから来る人も影響範囲に含めて考えます。",
        exampleVi: "Kể cả khách ngoài."
      },
      緊急度: {
        collocationJa: "緊急度を判断する",
        collocationVi: "xét độ khẩn",
        exampleJa: "広告の配信までの残り時間から緊急度を判断します。",
        exampleVi: "Xét giờ còn lại."
      },
      承認: {
        collocationJa: "承認を得る",
        collocationVi: "xin duyệt",
        exampleJa: "写真の使用については制作会社の承認が必要です。",
        exampleVi: "Xin phép dùng ảnh."
      },
      保留: {
        collocationJa: "保留を解除する",
        collocationVi: "bỏ tạm hoãn",
        exampleJa: "広告だけを保留にしても問題は解決しません。",
        exampleVi: "Hoãn quảng cáo chưa đủ."
      }
    },
    grammar: {
      "～恐れがあります": {
        structureJa:
          "動詞の普通形＋恐れがあります。名詞の場合は「の」を入れます。望ましくない結果を予測して、まだ対策が間に合う段階で注意を促す表現です。すでに確かめた事実を先に述べ、そこから予想される影響を分けて伝えましょう。リンク先が開かないとき、すでに発生した費用と今後発生する費用を区別します。",
        contrastJa:
          "広告の費用が無駄になる恐れがあります。／広告の費用が無駄になる見込みです。前者は問題を防ぐための警告です。後者は根拠のある予測を伝える言い方で、聞き手に注意を促す働きは弱くなります。",
        contrastVi: "Cảnh báo và dự báo.",
        pitfallVi: "Đừng thêm だ sau なる."
      },
      "～次第": {
        structureJa:
          "動詞のます形から「ます」を取った形＋次第、これから行うこと。条件が整ったら時間を置かずに行動する意思を示します。先に必要な手続きと、その後の行動を取り違えないようにしてください。広告の配信を始める前に、利用者と同じ方法で商品が見えるか確かめます。",
        contrastJa:
          "ページが開き次第、リンクを確認します。／ページが開きましたら、リンクを確認します。どちらも丁寧ですが、「次第」は準備ができた段階ですぐに動くことを相手に約束する言い方です。",
        contrastVi: "次第 nhấn mạnh làm ngay.",
        pitfallVi: "Dùng ページが開き次第, bỏ ます."
      }
    },
    productionTasks: [
      {
        promptJa:
          "採用案内の締め切りが二つのサイトで違っています。人事にはすでに知らせました。応募者への影響を考えて、掲載担当者に一時的な対応を依頼してください。",
        promptVi: "Xin ẩn tin lệch hạn.",
        modelJa:
          "締め切りを誤解される恐れがあるため、案内の掲載を一時保留にしてください。人事には連絡済みです。",
        modelVi: "Tránh hiểu sai hạn, xin hoãn đăng. Đã báo nhân sự."
      },
      {
        promptJa:
          "展示会の案内にあるリンクが去年のページを開きます。修正の担当者はすでに作業中です。案内を配る営業部に、いつ配布を始めてよいか伝えてください。",
        promptVi: "Hẹn lúc phát tờ giới thiệu.",
        modelJa:
          "今は去年のページが開くため、配布はお待ちください。今年のページに移ることを確認し次第、お知らせします。",
        modelVi: "Khoan phát, mở đúng trang năm nay tôi báo ngay."
      }
    ]
  },
  "j3-w04-checkpoint": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "部長の承認が出ました。今の状況はどうですか。",
        reading: "ぶちょうのしょうにんがでました。いまのじょうきょうはどうですか。",
        vietnamese: "Đã được duyệt. Giờ thế nào?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "青いケースの価格を修正したところです。",
        reading: "あおいケースのかかくをしゅうせいしたところです。",
        vietnamese: "Vừa sửa giá hộp xanh."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "注文の画面と同じになりましたか。",
        reading: "ちゅうもんのがめんとおなじになりましたか。",
        vietnamese: "Khớp màn đặt hàng chưa?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。ただ、広告にはまだ古い価格が出ています。",
        reading: "はい。ただ、こうこくにはまだふるいかかくがでています。",
        vietnamese: "Rồi, nhưng quảng cáo còn giá cũ."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "広告はまだ社内でしか見られませんね。",
        reading: "こうこくはまだしゃないでしかみられませんね。",
        vietnamese: "Quảng cáo vẫn chỉ nội bộ chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。営業に修正を依頼しました。",
        reading: "はい。えいぎょうにしゅうせいをいらいしました。",
        vietnamese: "Vâng, tôi đã nhờ kinh doanh sửa."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "では、何を確認してから公開しますか。",
        reading: "では、なにをかくにんしてからこうかいしますか。",
        vietnamese: "Vậy cần kiểm gì trước khi đăng?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "広告と商品のページを改めて比べます。",
        reading: "こうこくとしょうひんのページをあらためてくらべます。",
        vietnamese: "Tôi so lại quảng cáo và trang hàng."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "価格が合っていたら、私を呼んでください。",
        reading: "かかくがあっていたら、わたしをよんでください。",
        vietnamese: "Giá khớp thì gọi tôi."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。課長の確認を受けてから予約を入れ直します。",
        reading: "はい。かちょうのかくにんをうけてからよやくをいれなおします。",
        vietnamese: "Anh kiểm xong tôi đặt lại lịch."
      }
    ],
    vocabulary: {
      設定差異: {
        collocationJa: "設定差異を検出する",
        collocationVi: "phát hiện lệch",
        exampleJa: "設定差異の原因を記録し、翌月の点検項目に加えました。",
        exampleVi: "Thêm mục kiểm."
      },
      公開: {
        collocationJa: "公開を延期する",
        collocationVi: "hoãn đăng",
        exampleJa: "公開の直後は注文の流れを担当者が確認します。",
        exampleVi: "Kiểm luồng đặt hàng."
      },
      影響範囲: {
        collocationJa: "影響範囲を絞る",
        collocationVi: "khoanh vùng",
        exampleJa: "影響範囲が分かった時点で、関係する店舗に電話します。",
        exampleVi: "Gọi nơi liên quan."
      },
      緊急度: {
        collocationJa: "緊急度を判断する",
        collocationVi: "xét độ khẩn",
        exampleJa: "緊急度が下がった理由も報告書に残しましょう。",
        exampleVi: "Ghi lý do hạ mức."
      },
      承認: {
        collocationJa: "承認を得る",
        collocationVi: "xin duyệt",
        exampleJa: "最終承認の時刻を記録してから予約を入れます。",
        exampleVi: "Ghi giờ duyệt."
      },
      保留: {
        collocationJa: "保留を解除する",
        collocationVi: "bỏ tạm hoãn",
        exampleJa: "保留が続く場合は次の確認時刻を共有してください。",
        exampleVi: "Hẹn giờ kiểm lại."
      }
    },
    grammar: {
      "～恐れがあります": {
        structureJa:
          "動詞の普通形＋恐れがあります。名詞の場合は「の」を入れます。望ましくない結果を予測して、まだ対策が間に合う段階で注意を促す表現です。すでに確かめた事実を先に述べ、そこから予想される影響を分けて伝えましょう。価格を訂正した後も、古い広告を見た人から質問を受ける場合があります。",
        contrastJa:
          "問い合わせが集中する恐れがあります。／問い合わせが集中する見込みです。前者は問題を防ぐための警告です。後者は根拠のある予測を伝える言い方で、聞き手に注意を促す働きは弱くなります。",
        contrastVi: "Cảnh báo và dự báo.",
        pitfallVi: "Tránh khẳng định bằng 必ず."
      },
      "～次第": {
        structureJa:
          "動詞のます形から「ます」を取った形＋次第、これから行うこと。条件が整ったら時間を置かずに行動する意思を示します。先に必要な手続きと、その後の行動を取り違えないようにしてください。修正を依頼しただけでは表示が変わったとは言えません。実際の変化を確かめてから記録を残します。",
        contrastJa:
          "表示が変わり次第、画面を保存します。／表示が変わりましたら、画面を保存します。どちらも丁寧ですが、「次第」は準備ができた段階ですぐに動くことを相手に約束する言い方です。",
        contrastVi: "次第 nhấn mạnh làm ngay.",
        pitfallVi: "Dùng 表示が変わり次第, bỏ ます."
      }
    },
    productionTasks: [
      {
        promptJa:
          "通販の送料が広告では無料、注文画面では有料になっています。受付開始まで一時間です。課長に事実と心配な点を伝え、どの作業を止めるべきか提案してください。",
        promptVi: "Báo lệch phí gửi.",
        modelJa:
          "広告と注文画面で送料が異なります。このままでは苦情が出る恐れがあります。注文の受付開始を一時保留にしませんか。",
        modelVi: "Lệch phí dễ bị phàn nàn. Tạm hoãn nhận đơn nhé?"
      },
      {
        promptJa:
          "修理の受付時間を変更しました。店長の承認はあり、店内の掲示は直しましたが、ウェブの表示はまだです。すでに連絡した相手と、次に何を確かめるかも含めて報告してください。",
        promptVi: "Báo tiến độ đổi giờ.",
        modelJa:
          "店長の承認を得て掲示を直しました。ウェブ担当には連絡済みです。表示が変わり次第、店内の掲示と照らし合わせます。",
        modelVi: "Đã duyệt, sửa bảng và báo bên web. Cập nhật xong sẽ đối chiếu."
      }
    ]
  }
};
