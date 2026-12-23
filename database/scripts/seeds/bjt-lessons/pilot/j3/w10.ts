import type { PilotLesson } from "../index.js";

export const J3_W10: Readonly<Record<string, PilotLesson>> = {
  "j3-w10-l01": {
    counterpart: {
      ja: "お客様",
      vi: "Khách hàng"
    },
    dialogue: [
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "請求額が違うじゃないですか。これでは支払いができません。",
        reading: "せいきゅうがくがちがうじゃないですか。これではしはらいができません。",
        vietnamese: "Sai tiền hóa đơn rồi! Sao thanh toán được?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "このたびはご迷惑をおかけし、申し訳ございません。",
        reading: "このたびはごめいわくをおかけし、もうしわけございません。",
        vietnamese: "Thành thật xin lỗi vì đã gây phiền."
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "今日が社内の締め切りなんですよ。",
        reading: "きょうがしゃないのしめきりなんですよ。",
        vietnamese: "Hôm nay là hạn nội bộ đấy."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "本日が締め切りとのことですね。すぐに確認いたします。",
        reading: "ほんじつがしめきりとのことですね。すぐにかくにんいたします。",
        vietnamese: "Hạn hôm nay ạ. Tôi kiểm ngay."
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "前にも同じ説明をしましたよ。",
        reading: "まえにもおなじせつめいをしましたよ。",
        vietnamese: "Tôi nói y vậy rồi."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "何度も申し訳ございません。ここからはファムが承ります。",
        reading: "なんどももうしわけございません。ここからはファムがうけたまわります。",
        vietnamese: "Xin lỗi đã phiền nhiều lần. Tôi là Phạm, xin tiếp nhận."
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "では、前の電話の記録を見てください。",
        reading: "では、まえのでんわのきろくをみてください。",
        vietnamese: "Vậy xem ghi chép cuộc gọi trước đi."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。今朝いただいたお電話でございますね。",
        reading: "はい。けさいただいたおでんわでございますね。",
        vietnamese: "Vâng, cuộc gọi sáng nay ạ?"
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "そうです。営業の方に伝えました。",
        reading: "そうです。えいぎょうのかたにつたえました。",
        vietnamese: "Đúng, tôi đã báo kinh doanh."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "営業の記録を確認して、私からお電話いたします。",
        reading: "えいぎょうのきろくをかくにんして、わたしからおでんわいたします。",
        vietnamese: "Tôi kiểm bên kinh doanh rồi gọi lại."
      }
    ],
    vocabulary: {
      請求額: {
        collocationJa: "請求額を照合する",
        collocationVi: "đối chiếu tiền",
        exampleJa: "請求額の違いで支払いが止まっていると伺いました。",
        exampleVi: "Chưa trả vì lệch tiền."
      },
      訂正: {
        collocationJa: "訂正を依頼する",
        collocationVi: "yêu cầu sửa",
        exampleJa: "訂正をお待ちの間に何度もお電話をいただきました。",
        exampleVi: "Khách gọi nhiều lần."
      },
      経緯: {
        collocationJa: "経緯をたどる",
        collocationVi: "rà diễn biến",
        exampleJa: "これまでの経緯は私から担当に伝えます。",
        exampleVi: "Tôi sẽ chuyển lời."
      },
      ご指摘: {
        collocationJa: "ご指摘を受ける",
        collocationVi: "nhận phản ánh",
        exampleJa: "同じご指摘を二度いただく結果となりました。",
        exampleVi: "Khách phải nhắc lại."
      },
      確認事項: {
        collocationJa: "確認事項を絞る",
        collocationVi: "lọc mục cần hỏi",
        exampleJa: "確認事項を絞り、お客様を長くお待たせしないようにします。",
        exampleVi: "Hạn chế chờ."
      },
      責任者: {
        collocationJa: "責任者に取り次ぐ",
        collocationVi: "nối máy quản lý",
        exampleJa: "責任者が不在でも、まず私が事情を伺います。",
        exampleVi: "Tôi tiếp nhận trước."
      }
    },
    grammar: {
      "～とのこと": {
        structureJa:
          "普通形または名詞＋とのこと。相手から聞いた内容を取り上げます。「～とのことですね」と相手に返すと、聞き違いがないか確かめられます。お客様の話を受け止める場面と、こちらで資料を確認して事実を報告する場面で言い方を分けます。まず不便をかけたことをおわびし、そのあとで相手が困っている点を短く言い直します。",
        contrastJa:
          "お支払いができないとのことですね。／支払いが止まっていることを確認しました。前者では相手が話した内容を自分の言葉で確認しています。後者では自分の側で確認した結果を述べています。情報をどこから得たかがあいまいなまま、二つの表現を入れ替えないようにしましょう。",
        contrastVi: "Nhắc lời khách và báo kết quả.",
        pitfallVi: "Xin lỗi trước khi hỏi."
      },
      "～次第ご連絡します": {
        structureJa:
          "動詞のます形から「ます」を取った形＋次第ご連絡します。確認が終わればすぐに知らせるという約束です。相手がすでに長く待っている場合は、結論が出なくても一度状況を知らせる時刻を併せて伝えます。以前の電話の記録が見つからない場合にも、相手を待たせたままにしないようにします。",
        contrastJa:
          "記録が見つかり次第ご連絡します。／本日中にご連絡します。前者は行動を起こす条件を、後者は連絡する期限を示します。どちらも連絡の約束で、金額の訂正や返金そのものをその時点で約束する表現ではありません。",
        contrastVi: "Điều kiện và hạn phản hồi.",
        pitfallVi: "Dùng 記録が見つかり次第, bỏ ます."
      }
    },
    productionTasks: [
      {
        promptJa:
          "荷物が届かず、開店の準備が止まっていると電話がありました。配送が遅れた理由はまだ分かりません。相手が困っている点に触れておわびし、最初に何を調べるか伝えてください。",
        promptVi: "Xin lỗi vì chưa có hàng.",
        modelJa:
          "開店のご準備にご迷惑をおかけし、申し訳ございません。すぐに荷物が今どこにあるか確認いたします。",
        modelVi: "Xin lỗi ảnh hưởng khai trương. Tôi kiểm vị trí kiện hàng ngay."
      },
      {
        promptJa:
          "何度電話しても担当につながらないと苦情を受けました。相手に同じ説明を繰り返させず、自分が責任を持って話を引き継ぐことを伝えてください。",
        promptVi: "Nhận xử lý cuộc gọi.",
        modelJa:
          "何度もお電話をいただき、申し訳ございません。これまでの記録を確認し、ここからは私が承ります。",
        modelVi: "Xin lỗi anh phải gọi nhiều lần. Tôi xem hồ sơ và tiếp nhận."
      }
    ]
  },
  "j3-w10-l02": {
    counterpart: {
      ja: "お客様",
      vi: "Khách hàng"
    },
    dialogue: [
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "届いた請求書、早く直してもらえませんか。",
        reading: "とどいたせいきゅうしょ、はやくなおしてもらえませんか。",
        vietnamese: "Sửa ngay hóa đơn vừa gửi được không?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "お待たせして申し訳ございません。ご指摘の内容を確認させてください。",
        reading: "おまたせしてもうしわけございません。ごしてきのないようをかくにんさせてください。",
        vietnamese: "Xin lỗi để anh đợi. Cho tôi xác nhận lại."
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "合計が見積もりより高いんです。",
        reading: "ごうけいがみつもりよりたかいんです。",
        vietnamese: "Tổng cao hơn báo giá."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "見積もりと違うのは、どの商品でしょうか。",
        reading: "みつもりとちがうのは、どのしょうひんでしょうか。",
        vietnamese: "Mặt hàng nào khác ạ?"
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "右のページの青いケースです。",
        reading: "みぎのページのあおいケースです。",
        vietnamese: "Hộp xanh trang bên phải."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "青いケースですね。価格の欄をご覧いただけますか。",
        reading: "あおいケースですね。かかくのらんをごらんいただけますか。",
        vietnamese: "Hộp xanh ạ. Anh xem ô giá giúp tôi."
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "価格は同じです。数が違います。",
        reading: "かかくはおなじです。かずがちがいます。",
        vietnamese: "Giá đúng, sai số lượng."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "数量のほうでございますね。ご注文の記録と比べます。",
        reading: "すうりょうのほうでございますね。ごちゅうもんのきろくとくらべます。",
        vietnamese: "Vậy là số lượng, tôi đối chiếu đơn."
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "見積もりもそちらにありますよね。",
        reading: "みつもりもそちらにありますよね。",
        vietnamese: "Bên chị có cả báo giá chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。どちらの資料もございます。",
        reading: "はい。どちらのしりょうもございます。",
        vietnamese: "Vâng, tôi có cả hai."
      }
    ],
    vocabulary: {
      請求額: {
        collocationJa: "請求額を照合する",
        collocationVi: "đối chiếu tiền",
        exampleJa: "請求額を照合するために注文番号を伺いました。",
        exampleVi: "Hỏi mã đơn."
      },
      訂正: {
        collocationJa: "訂正を依頼する",
        collocationVi: "yêu cầu sửa",
        exampleJa: "住所の訂正はすでに済んでおります。",
        exampleVi: "Đã sửa địa chỉ."
      },
      経緯: {
        collocationJa: "経緯をたどる",
        collocationVi: "rà diễn biến",
        exampleJa: "価格が変わった経緯を営業に確認しました。",
        exampleVi: "Hỏi lý do đổi giá."
      },
      ご指摘: {
        collocationJa: "ご指摘を受ける",
        collocationVi: "nhận phản ánh",
        exampleJa: "ご指摘の行に印を付けて経理に渡しました。",
        exampleVi: "Đánh dấu dòng sai."
      },
      確認事項: {
        collocationJa: "確認事項を絞る",
        collocationVi: "lọc mục cần hỏi",
        exampleJa: "確認事項は商品の番号と色の二点です。",
        exampleVi: "Hỏi mã và màu."
      },
      責任者: {
        collocationJa: "責任者に取り次ぐ",
        collocationVi: "nối máy quản lý",
        exampleJa: "責任者に取り次ぐ前に要点を伝えます。",
        exampleVi: "Tóm tắt trước."
      }
    },
    grammar: {
      "～とのこと": {
        structureJa:
          "普通形または名詞＋とのこと。相手から聞いた内容を取り上げます。「～とのことですね」と相手に返すと、聞き違いがないか確かめられます。お客様の話を受け止める場面と、こちらで資料を確認して事実を報告する場面で言い方を分けます。合計だけでなく、どの欄を見ているかを尋ねると、その後の確認が早くなります。",
        contrastJa:
          "見積もりより高いとのことですね。／見積額との差を確認しました。前者では相手が話した内容を自分の言葉で確認しています。後者では自分の側で確認した結果を述べています。情報をどこから得たかがあいまいなまま、二つの表現を入れ替えないようにしましょう。",
        contrastVi: "Nhắc lời khách và báo kết quả.",
        pitfallVi: "高い nối thẳng với とのこと."
      },
      "～次第ご連絡します": {
        structureJa:
          "動詞のます形から「ます」を取った形＋次第ご連絡します。確認が終わればすぐに知らせるという約束です。相手がすでに長く待っている場合は、結論が出なくても一度状況を知らせる時刻を併せて伝えます。どちらが正しいかを判断するために必要な資料をそろえておきます。",
        contrastJa:
          "違いが分かり次第ご連絡します。／本日中にご連絡します。前者は行動を起こす条件を、後者は連絡する期限を示します。どちらも連絡の約束で、金額の訂正や返金そのものをその時点で約束する表現ではありません。",
        contrastVi: "Điều kiện và hạn phản hồi.",
        pitfallVi: "Dùng 違いが分かり次第, bỏ ます."
      }
    },
    productionTasks: [
      {
        promptJa:
          "注文した商品と違う色が届いたそうです。どちらの手違いかはまだ分かりません。相手の許可を得てから、注文した色と届いた色を分けて尋ねてください。",
        promptVi: "Hỏi hai màu.",
        modelJa:
          "ご指摘の点を確認させてください。ご注文の色と、実際に届いた商品の色をそれぞれ伺えますか。",
        modelVi: "Xin xác nhận màu đặt và màu nhận."
      },
      {
        promptJa:
          "書類に誤りがあるので全部作り直してほしいと言われました。何枚目のどの項目に間違いがあるか分かりません。作り直しを約束する前に場所を尋ねてください。",
        promptVi: "Hỏi đúng vị trí lỗi.",
        modelJa:
          "まずご指摘の箇所を確認してもよろしいでしょうか。何枚目のどの項目かお聞かせください。",
        modelVi: "Xin cho biết trang và mục sai."
      }
    ]
  },
  "j3-w10-l03": {
    counterpart: {
      ja: "お客様",
      vi: "Khách hàng"
    },
    dialogue: [
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "八個しか届いていないのに、十個になっていますよ。",
        reading: "はっこしかとどいていないのに、じゅっこになっていますよ。",
        vietnamese: "Nhận tám mà ghi mười đấy."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "請求書では数量が十個とのことですね。",
        reading: "せいきゅうしょではすうりょうがじゅっことのことですね。",
        vietnamese: "Hóa đơn ghi mười cái ạ?"
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "ええ。払うのは八個だけですよね。",
        reading: "ええ。はらうのははっこだけですよね。",
        vietnamese: "Vâng, chỉ trả tám cái thôi chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "先に、届いた商品の数を確認してもよろしいですか。",
        reading: "さきに、とどいたしょうひんのかずをかくにんしてもよろしいですか。",
        vietnamese: "Xin kiểm số đã nhận trước ạ."
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "箱を開けて数えました。八個です。",
        reading: "はこをあけてかぞえました。はっこです。",
        vietnamese: "Tôi mở hộp đếm rồi. Tám cái."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "箱は一つだけでしたか。",
        reading: "はこはひとつだけでしたか。",
        vietnamese: "Chỉ có một hộp ạ?"
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "はい。ほかに荷物は届いていません。",
        reading: "はい。ほかににもつはとどいていません。",
        vietnamese: "Vâng, không nhận gì khác."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "ありがとうございます。倉庫の出荷記録を確認いたします。",
        reading: "ありがとうございます。そうこのしゅっかきろくをかくにんいたします。",
        vietnamese: "Cảm ơn anh. Tôi kiểm ghi chép xuất kho."
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "残りを送ってほしいわけじゃありませんよ。",
        reading: "のこりをおくってほしいわけじゃありませんよ。",
        vietnamese: "Tôi đâu yêu cầu gửi thêm."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。金額についてのご相談として承っております。",
        reading: "はい。きんがくについてのごそうだんとしてうけたまわっております。",
        vietnamese: "Vâng, tôi đã ghi nhận vấn đề số tiền."
      }
    ],
    vocabulary: {
      請求額: {
        collocationJa: "請求額を照合する",
        collocationVi: "đối chiếu tiền",
        exampleJa: "数量が同じでも送料によって請求額が変わります。",
        exampleVi: "Còn tùy phí gửi."
      },
      訂正: {
        collocationJa: "訂正を依頼する",
        collocationVi: "yêu cầu sửa",
        exampleJa: "箱の数と商品の数を区別して訂正してください。",
        exampleVi: "Phân biệt hộp và món."
      },
      経緯: {
        collocationJa: "経緯をたどる",
        collocationVi: "rà diễn biến",
        exampleJa: "受取人が数を確認した経緯を記録しました。",
        exampleVi: "Ghi cách đếm."
      },
      ご指摘: {
        collocationJa: "ご指摘を受ける",
        collocationVi: "nhận phản ánh",
        exampleJa: "ご指摘のとおり、納品書には八個とあります。",
        exampleVi: "Đúng là tám cái."
      },
      確認事項: {
        collocationJa: "確認事項を絞る",
        collocationVi: "lọc mục cần hỏi",
        exampleJa: "確認事項を読み上げ、数字に違いがないか伺いました。",
        exampleVi: "Đọc lại số."
      },
      責任者: {
        collocationJa: "責任者に取り次ぐ",
        collocationVi: "nối máy quản lý",
        exampleJa: "出荷の責任者が倉庫で残りの数を調べています。",
        exampleVi: "Đang kiểm hàng còn."
      }
    },
    grammar: {
      "～とのこと": {
        structureJa:
          "普通形または名詞＋とのこと。相手から聞いた内容を取り上げます。「～とのことですね」と相手に返すと、聞き違いがないか確かめられます。お客様の話を受け止める場面と、こちらで資料を確認して事実を報告する場面で言い方を分けます。先方が受け取った数と倉庫から出た数は別の情報です。単位も添えて繰り返します。",
        contrastJa:
          "お手元には八個届いたとのことですね。／八個の出荷を確認しました。前者では相手が話した内容を自分の言葉で確認しています。後者では自分の側で確認した結果を述べています。情報をどこから得たかがあいまいなまま、二つの表現を入れ替えないようにしましょう。",
        contrastVi: "Nhắc lời khách và báo kết quả.",
        pitfallVi: "Đừng đổi 個 thành 箱."
      },
      "～次第ご連絡します": {
        structureJa:
          "動詞のます形から「ます」を取った形＋次第ご連絡します。確認が終わればすぐに知らせるという約束です。相手がすでに長く待っている場合は、結論が出なくても一度状況を知らせる時刻を併せて伝えます。先方の希望が追加の発送か、金額の確認かも聞いておきましょう。",
        contrastJa:
          "数が確認でき次第ご連絡します。／本日中にご連絡します。前者は行動を起こす条件を、後者は連絡する期限を示します。どちらも連絡の約束で、金額の訂正や返金そのものをその時点で約束する表現ではありません。",
        contrastVi: "Điều kiện và hạn phản hồi.",
        pitfallVi: "Dùng 数が確認でき次第, bỏ ます."
      }
    },
    productionTasks: [
      {
        promptJa:
          "納品書には十二箱とあり、実際に受け取ったのは十一箱だと聞きました。相手の説明を正しく理解したか、二つの数と単位を含めて確認してください。",
        promptVi: "Nhắc lại số thùng.",
        modelJa: "納品書には十二箱とあり、お受け取りになったのは十一箱とのことですね。",
        modelVi: "Phiếu ghi mười hai, anh nhận mười một thùng ạ?"
      },
      {
        promptJa:
          "予約した日は木曜日なのに、確認のメールには金曜日とあるそうです。予約内容が間違っているとまだ断定せず、お客様が見ている情報を復唱してください。",
        promptVi: "Nhắc lại hai ngày.",
        modelJa:
          "ご予約は木曜日で、確認メールには金曜日と書かれているとのことですね。すぐに記録を調べます。",
        modelVi: "Anh đặt thứ năm, thư ghi thứ sáu ạ? Tôi kiểm ngay."
      }
    ]
  },
  "j3-w10-l04": {
    counterpart: {
      ja: "お客様",
      vi: "Khách hàng"
    },
    dialogue: [
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "責任者を出してください。昨日から待っているんです。",
        reading: "せきにんしゃをだしてください。きのうからまっているんです。",
        vietnamese: "Cho gặp quản lý. Tôi đợi từ hôm qua."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "お待たせいたしました。経緯を確認し、責任者へ報告します。",
        reading: "おまたせいたしました。けいいをかくにんし、せきにんしゃへほうこくします。",
        vietnamese: "Xin lỗi đã để anh đợi. Tôi rà diễn biến và báo quản lý."
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "また最初から話すんですか。",
        reading: "またさいしょからはなすんですか。",
        vietnamese: "Lại phải kể từ đầu à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "いいえ。昨日の受付の記録がございます。",
        reading: "いいえ。きのうのうけつけのきろくがございます。",
        vietnamese: "Không ạ, đã có ghi chép hôm qua."
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "数を変更したメールも見ましたか。",
        reading: "かずをへんこうしたメールもみましたか。",
        vietnamese: "Đã xem thư đổi số lượng chưa?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "昨日の午後にいただいたメールでしょうか。",
        reading: "きのうのごごにいただいたメールでしょうか。",
        vietnamese: "Thư chiều qua ạ?"
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "そうです。注文のあとで送りました。",
        reading: "そうです。ちゅうもんのあとでおくりました。",
        vietnamese: "Đúng, gửi sau khi đặt."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "そのメールも含めて、変更の流れを調べます。",
        reading: "そのメールもふくめて、へんこうのながれをしらべます。",
        vietnamese: "Tôi rà cả thư đó và quá trình đổi."
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "責任者から電話をもらえますね。",
        reading: "せきにんしゃからでんわをもらえますね。",
        vietnamese: "Quản lý sẽ gọi lại chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。責任者からのご連絡をご希望と申し伝えます。",
        reading: "はい。せきにんしゃからのごれんらくをごきぼうともうしつたえます。",
        vietnamese: "Tôi sẽ chuyển yêu cầu quản lý gọi lại."
      }
    ],
    vocabulary: {
      請求額: {
        collocationJa: "請求額を照合する",
        collocationVi: "đối chiếu tiền",
        exampleJa: "請求額が決まるまでの記録を日付順に並べました。",
        exampleVi: "Xếp theo ngày."
      },
      訂正: {
        collocationJa: "訂正を依頼する",
        collocationVi: "yêu cầu sửa",
        exampleJa: "訂正を依頼した人と受け付けた人の両方に話を聞きます。",
        exampleVi: "Hỏi cả hai bên."
      },
      経緯: {
        collocationJa: "経緯をたどる",
        collocationVi: "rà diễn biến",
        exampleJa: "メールを一通ずつ開いて変更の経緯をたどりました。",
        exampleVi: "Rà từng thư."
      },
      ご指摘: {
        collocationJa: "ご指摘を受ける",
        collocationVi: "nhận phản ánh",
        exampleJa: "ご指摘を受けた時刻も引き継ぎに含めました。",
        exampleVi: "Kèm giờ tiếp nhận."
      },
      確認事項: {
        collocationJa: "確認事項を絞る",
        collocationVi: "lọc mục cần hỏi",
        exampleJa: "追加の確認事項は私がまとめて伺います。",
        exampleVi: "Tôi gom câu hỏi."
      },
      責任者: {
        collocationJa: "責任者に取り次ぐ",
        collocationVi: "nối máy quản lý",
        exampleJa: "責任者に報告した後も私が窓口を務めます。",
        exampleVi: "Tôi vẫn làm đầu mối."
      }
    },
    grammar: {
      "～とのこと": {
        structureJa:
          "普通形または名詞＋とのこと。相手から聞いた内容を取り上げます。「～とのことですね」と相手に返すと、聞き違いがないか確かめられます。お客様の話を受け止める場面と、こちらで資料を確認して事実を報告する場面で言い方を分けます。すでに聞いた内容を最初から話してもらう前に、自社の記録を調べます。",
        contrastJa:
          "昨日もお電話をくださったとのことですね。／昨日の受付記録を確認しました。前者では相手が話した内容を自分の言葉で確認しています。後者では自分の側で確認した結果を述べています。情報をどこから得たかがあいまいなまま、二つの表現を入れ替えないようにしましょう。",
        contrastVi: "Nhắc lời khách và báo kết quả.",
        pitfallVi: "Khách gọi dùng くださった."
      },
      "～次第ご連絡します": {
        structureJa:
          "動詞のます形から「ます」を取った形＋次第ご連絡します。確認が終わればすぐに知らせるという約束です。相手がすでに長く待っている場合は、結論が出なくても一度状況を知らせる時刻を併せて伝えます。自分が電話するのか、責任者が電話するのかを明らかにします。",
        contrastJa:
          "責任者が戻り次第ご連絡します。／本日中にご連絡します。前者は行動を起こす条件を、後者は連絡する期限を示します。どちらも連絡の約束で、金額の訂正や返金そのものをその時点で約束する表現ではありません。",
        contrastVi: "Điều kiện và hạn phản hồi.",
        pitfallVi: "Dùng 責任者が戻り次第, bỏ ます."
      }
    },
    productionTasks: [
      {
        promptJa:
          "先週取り消した注文が発送されたと連絡がありました。受付と倉庫の両方を調べる必要があります。確認する記録と、その後だれに報告するかを伝えてください。",
        promptVi: "Giải thích cách tra đơn hủy.",
        modelJa: "取り消しの受付と倉庫の発送記録を調べ、発送に至った経緯を責任者に報告いたします。",
        modelVi: "Tôi đối chiếu lệnh hủy và xuất kho rồi báo quản lý."
      },
      {
        promptJa:
          "前に相談した担当者とは話したくないと言われました。別の担当として受け付け、前のやり取りを調べたうえで上司に相談することを約束してください。",
        promptVi: "Tiếp nhận thay đồng nghiệp.",
        modelJa: "今回は私が承ります。これまでのやり取りを確認し、責任者に対応を相談いたします。",
        modelVi: "Lần này tôi nhận, rà trao đổi rồi hỏi quản lý."
      }
    ]
  },
  "j3-w10-l05": {
    counterpart: {
      ja: "お客様",
      vi: "Khách hàng"
    },
    dialogue: [
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "いつまで待てばいいんですか。",
        reading: "いつまでまてばいいんですか。",
        vietnamese: "Tôi phải đợi đến bao giờ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "本日中に確認結果をご連絡します。",
        reading: "ほんじつじゅうにかくにんけっかをごれんらくします。",
        vietnamese: "Hôm nay tôi sẽ báo kết quả kiểm tra."
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "今日中に新しい請求書が届くということですね。",
        reading: "きょうじゅうにあたらしいせいきゅうしょがとどくということですね。",
        vietnamese: "Vậy hôm nay có hóa đơn mới nhé?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "申し訳ございません。今お約束できるのは結果のご連絡です。",
        reading: "もうしわけございません。いまおやくそくできるのはけっかのごれんらくです。",
        vietnamese: "Xin lỗi, giờ tôi chỉ hẹn báo kết quả."
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "それでは経理に説明できませんよ。",
        reading: "それではけいりにせつめいできませんよ。",
        vietnamese: "Vậy sao giải thích với kế toán?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、確認中であることを先にメールでお伝えしましょうか。",
        reading: "では、かくにんちゅうであることをさきにメールでおつたえしましょうか。",
        vietnamese: "Tôi gửi thư xác nhận đang kiểm trước nhé?"
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "それなら、今すぐ送ってください。",
        reading: "それなら、いますぐおくってください。",
        vietnamese: "Vậy gửi ngay đi."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "かしこまりました。登録のアドレスにお送りします。",
        reading: "かしこまりました。とうろくのアドレスにおおくりします。",
        vietnamese: "Vâng, tôi gửi địa chỉ đã đăng ký."
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "結果は電話でお願いします。",
        reading: "けっかはでんわでおねがいします。",
        vietnamese: "Kết quả xin báo qua điện thoại."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。結果が分かり次第、私からお電話いたします。",
        reading: "はい。けっかがわかりしだい、わたしからおでんわいたします。",
        vietnamese: "Rõ kết quả tôi sẽ gọi ngay."
      }
    ],
    vocabulary: {
      請求額: {
        collocationJa: "請求額を照合する",
        collocationVi: "đối chiếu tiền",
        exampleJa: "請求額の内訳を夕方までにお知らせします。",
        exampleVi: "Chiều báo chi tiết."
      },
      訂正: {
        collocationJa: "訂正を依頼する",
        collocationVi: "yêu cầu sửa",
        exampleJa: "訂正後の書類は明日の便で発送する予定です。",
        exampleVi: "Mai gửi bản sửa."
      },
      経緯: {
        collocationJa: "経緯をたどる",
        collocationVi: "rà diễn biến",
        exampleJa: "対応が遅れた経緯は改めてご説明いたします。",
        exampleVi: "Sẽ giải thích chậm trễ."
      },
      ご指摘: {
        collocationJa: "ご指摘を受ける",
        collocationVi: "nhận phản ánh",
        exampleJa: "ご指摘への回答は電話がよいとのことです。",
        exampleVi: "Khách muốn nghe máy."
      },
      確認事項: {
        collocationJa: "確認事項を絞る",
        collocationVi: "lọc mục cần hỏi",
        exampleJa: "確認事項が残っていても約束の時刻に連絡します。",
        exampleVi: "Đúng hẹn vẫn gọi."
      },
      責任者: {
        collocationJa: "責任者に取り次ぐ",
        collocationVi: "nối máy quản lý",
        exampleJa: "責任者の判断を待つ間に途中経過をお知らせしました。",
        exampleVi: "Báo trong lúc chờ."
      }
    },
    grammar: {
      "～とのこと": {
        structureJa:
          "普通形または名詞＋とのこと。相手から聞いた内容を取り上げます。「～とのことですね」と相手に返すと、聞き違いがないか確かめられます。お客様の話を受け止める場面と、こちらで資料を確認して事実を報告する場面で言い方を分けます。相手の社内の締め切りを聞いたことと、その時刻までの発行を引き受けたことは別です。",
        contrastJa:
          "本日が期限とのことですね。／書類で本日の期限を確認しました。前者では相手が話した内容を自分の言葉で確認しています。後者では自分の側で確認した結果を述べています。情報をどこから得たかがあいまいなまま、二つの表現を入れ替えないようにしましょう。",
        contrastVi: "Nhắc lời khách và báo kết quả.",
        pitfallVi: "Không hứa thay bộ phận khác."
      },
      "～次第ご連絡します": {
        structureJa:
          "動詞のます形から「ます」を取った形＋次第ご連絡します。確認が終わればすぐに知らせるという約束です。相手がすでに長く待っている場合は、結論が出なくても一度状況を知らせる時刻を併せて伝えます。発行までに時間がかかる場合にも、先に予定を知らせることができます。",
        contrastJa:
          "発行日が決まり次第ご連絡します。／本日中にご連絡します。前者は行動を起こす条件を、後者は連絡する期限を示します。どちらも連絡の約束で、金額の訂正や返金そのものをその時点で約束する表現ではありません。",
        contrastVi: "Điều kiện và hạn phản hồi.",
        pitfallVi: "Dùng 発行日が決まり次第, bỏ ます."
      }
    },
    productionTasks: [
      {
        promptJa:
          "お客様は今日中の返金を求めています。あなたが今日中にできるのは申請状況の確認と連絡です。できることを時刻とともに示し、返金の日はまだ決まっていないと伝えてください。",
        promptVi: "Hẹn báo tiến độ hoàn tiền.",
        modelJa:
          "返金の日はまだ決まっておりません。本日五時までに申請の状況を確認し、私からご連絡します。",
        modelVi: "Chưa chốt ngày hoàn, trước năm giờ tôi báo tiến độ."
      },
      {
        promptJa:
          "修理に必要な部品の到着日を問い合わせています。相手は明日の予定を立てたいそうです。分かればすぐに、分からなくても夕方に一度連絡すると伝えてください。",
        promptVi: "Hẹn báo dù chưa rõ.",
        modelJa:
          "到着日が分かり次第ご連絡します。夕方までに返事がない場合も、一度状況をお知らせします。",
        modelVi: "Biết ngày tôi báo ngay, chưa rõ vẫn cập nhật chiều nay."
      }
    ]
  },
  "j3-w10-review": {
    counterpart: {
      ja: "お客様",
      vi: "Khách hàng"
    },
    dialogue: [
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "注文を変えたのに、前の数で請求されています。",
        reading: "ちゅうもんをかえたのに、まえのかずでせいきゅうされています。",
        vietnamese: "Đổi đơn rồi vẫn tính số cũ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "ご不便をおかけしております。変更はお電話でしたか。",
        reading: "ごふべんをおかけしております。へんこうはおでんわでしたか。",
        vietnamese: "Xin lỗi vì bất tiện. Anh đổi qua điện thoại ạ?"
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "メールですよ。返事ももらいました。",
        reading: "メールですよ。へんじももらいました。",
        vietnamese: "Qua thư, còn có hồi âm."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "当社から返事が届いたとのことですね。",
        reading: "とうしゃからへんじがとどいたとのことですね。",
        vietnamese: "Anh đã nhận thư trả lời từ chúng tôi ạ?"
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "はい。受け付けましたと書いてありました。",
        reading: "はい。うけつけましたとかいてありました。",
        vietnamese: "Vâng, ghi đã tiếp nhận."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "変更を受け付けたときの記録を確認いたします。",
        reading: "へんこうをうけつけたときのきろくをかくにんいたします。",
        vietnamese: "Tôi kiểm hồ sơ lúc tiếp nhận thay đổi."
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "私が間違えたと言うんですか。",
        reading: "わたしがまちがえたというんですか。",
        vietnamese: "Ý chị là tôi sai à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "いいえ。どこで違いが出たかを調べております。",
        reading: "いいえ。どこでちがいがでたかをしらべております。",
        vietnamese: "Không ạ, tôi đang tìm khâu phát sinh chênh lệch."
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "では、分かったらすぐに知らせてください。",
        reading: "では、わかったらすぐにしらせてください。",
        vietnamese: "Vậy biết thì báo ngay."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。遅くとも本日の夕方までに一度お電話します。",
        reading: "はい。おそくともほんじつのゆうがたまでにいちどおでんわします。",
        vietnamese: "Muộn nhất chiều nay tôi sẽ gọi cập nhật."
      }
    ],
    vocabulary: {
      請求額: {
        collocationJa: "請求額を照合する",
        collocationVi: "đối chiếu tiền",
        exampleJa: "変更前の請求額が表示されている理由を調べています。",
        exampleVi: "Tìm lý do hiện số cũ."
      },
      訂正: {
        collocationJa: "訂正を依頼する",
        collocationVi: "yêu cầu sửa",
        exampleJa: "訂正の受付と処理の完了は別々に通知されます。",
        exampleVi: "Báo riêng hai bước."
      },
      経緯: {
        collocationJa: "経緯をたどる",
        collocationVi: "rà diễn biến",
        exampleJa: "注文を変更した経緯が電話の記録にも残っています。",
        exampleVi: "Có ghi cuộc gọi."
      },
      ご指摘: {
        collocationJa: "ご指摘を受ける",
        collocationVi: "nhận phản ánh",
        exampleJa: "ご指摘を受けるまで古い伝票に気づきませんでした。",
        exampleVi: "Khách nhắc mới biết."
      },
      確認事項: {
        collocationJa: "確認事項を絞る",
        collocationVi: "lọc mục cần hỏi",
        exampleJa: "社内で分かることは確認事項から外しました。",
        exampleVi: "Tự tra trước."
      },
      責任者: {
        collocationJa: "責任者に取り次ぐ",
        collocationVi: "nối máy quản lý",
        exampleJa: "責任者と相談し、同じ質問を繰り返さないようにしました。",
        exampleVi: "Tránh hỏi lại."
      }
    },
    grammar: {
      "～とのこと": {
        structureJa:
          "普通形または名詞＋とのこと。相手から聞いた内容を取り上げます。「～とのことですね」と相手に返すと、聞き違いがないか確かめられます。お客様の話を受け止める場面と、こちらで資料を確認して事実を報告する場面で言い方を分けます。変更の連絡が届いた後、実際に処理されたかどうかは別に確かめます。",
        contrastJa:
          "変更を依頼されたとのことですね。／変更の依頼を受けた記録がありました。前者では相手が話した内容を自分の言葉で確認しています。後者では自分の側で確認した結果を述べています。情報をどこから得たかがあいまいなまま、二つの表現を入れ替えないようにしましょう。",
        contrastVi: "Nhắc lời khách và báo kết quả.",
        pitfallVi: "受付 chưa phải 完了."
      },
      "～次第ご連絡します": {
        structureJa:
          "動詞のます形から「ます」を取った形＋次第ご連絡します。確認が終わればすぐに知らせるという約束です。相手がすでに長く待っている場合は、結論が出なくても一度状況を知らせる時刻を併せて伝えます。いつだれが処理したか確認できたら、相手の質問に関係する部分をまとめます。",
        contrastJa:
          "経緯が分かり次第ご連絡します。／本日中にご連絡します。前者は行動を起こす条件を、後者は連絡する期限を示します。どちらも連絡の約束で、金額の訂正や返金そのものをその時点で約束する表現ではありません。",
        contrastVi: "Điều kiện và hạn phản hồi.",
        pitfallVi: "Dùng 経緯が分かり次第, bỏ ます."
      }
    },
    productionTasks: [
      {
        promptJa:
          "お客様は住所を変更したのに前の住所に荷物が届いたと怒っています。おわびをし、聞いたことを確認してから、どの記録を調べるか伝えてください。",
        promptVi: "Xử lý giao sai địa chỉ.",
        modelJa:
          "ご迷惑をおかけして申し訳ございません。変更前の住所に届いたとのことですね。住所変更の受付記録を確認します。",
        modelVi: "Xin lỗi, hàng tới địa chỉ cũ ạ? Tôi kiểm yêu cầu đổi."
      },
      {
        promptJa:
          "窓口で割引を約束されたのに請求書に反映されていないそうです。すぐに値引きできる権限はありません。何を確認し、いつ相手に連絡するかを答えてください。",
        promptVi: "Kiểm lời hẹn giảm giá.",
        modelJa:
          "窓口で割引のご案内があったとのことですね。担当に経緯を確認し、本日中に結果をご連絡いたします。",
        modelVi: "Quầy đã báo giảm ạ? Tôi hỏi và báo lại hôm nay."
      }
    ]
  },
  "j3-w10-checkpoint": {
    counterpart: {
      ja: "お客様",
      vi: "Khách hàng"
    },
    dialogue: [
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "今朝の請求書の件です。もう訂正できましたか。",
        reading: "けさのせいきゅうしょのけんです。もうていせいできましたか。",
        vietnamese: "Hóa đơn sáng nay sửa xong chưa?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "お待たせしております。倉庫から返事がございました。",
        reading: "おまたせしております。そうこからへんじがございました。",
        vietnamese: "Xin lỗi để anh đợi. Kho đã trả lời."
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "やはり八個しか出していませんよね。",
        reading: "やはりはっこしかだしていませんよね。",
        vietnamese: "Đúng là chỉ xuất tám cái chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。出荷した数は八個と確認できました。",
        reading: "はい。しゅっかしたかずははっことかくにんできました。",
        vietnamese: "Vâng, đã xác nhận xuất tám cái."
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "それなら、すぐに金額を直してください。",
        reading: "それなら、すぐにきんがくをなおしてください。",
        vietnamese: "Thế sửa số tiền ngay đi."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "今、責任者が変更の記録と請求額を確認しております。",
        reading: "いま、せきにんしゃがへんこうのきろくとせいきゅうがくをかくにんしております。",
        vietnamese: "Quản lý đang đối chiếu thay đổi và số tiền."
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "またこちらから電話する必要がありますか。",
        reading: "またこちらからでんわするひつようがありますか。",
        vietnamese: "Tôi lại phải gọi sang à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "いいえ。本日中に私から結果をご連絡いたします。",
        reading: "いいえ。ほんじつじゅうにわたしからけっかをごれんらくいたします。",
        vietnamese: "Không ạ, hôm nay tôi chủ động báo kết quả."
      },
      {
        speakerJa: "お客様",
        speakerVi: "Khách hàng",
        voice: "male",
        japanese: "新しい請求書がいつ届くかも知りたいです。",
        reading: "あたらしいせいきゅうしょがいつとどくかもしりたいです。",
        vietnamese: "Tôi muốn biết khi nào có hóa đơn mới."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "承知しました。訂正が必要な場合は、発行の予定もお伝えします。",
        reading:
          "しょうちしました。ていせいがひつようなばあいは、はっこうのよていもおつたえします。",
        vietnamese: "Vâng, nếu cần sửa tôi báo cả lịch phát hành."
      }
    ],
    vocabulary: {
      請求額: {
        collocationJa: "請求額を照合する",
        collocationVi: "đối chiếu tiền",
        exampleJa: "正しい請求額が分かり次第、差額もお伝えします。",
        exampleVi: "Sẽ báo chênh lệch."
      },
      訂正: {
        collocationJa: "訂正を依頼する",
        collocationVi: "yêu cầu sửa",
        exampleJa: "訂正が必要かどうかを経理が判断します。",
        exampleVi: "Kế toán quyết định."
      },
      経緯: {
        collocationJa: "経緯をたどる",
        collocationVi: "rà diễn biến",
        exampleJa: "今回の経緯をまとめ、再発を防ぐ方法を検討します。",
        exampleVi: "Rà để tránh lặp."
      },
      ご指摘: {
        collocationJa: "ご指摘を受ける",
        collocationVi: "nhận phản ánh",
        exampleJa: "ご指摘のおかげで別の伝票の誤りも見つかりました。",
        exampleVi: "Phát hiện thêm lỗi."
      },
      確認事項: {
        collocationJa: "確認事項を絞る",
        collocationVi: "lọc mục cần hỏi",
        exampleJa: "最後の確認事項は新しい書類の送付先です。",
        exampleVi: "Chốt nơi gửi."
      },
      責任者: {
        collocationJa: "責任者に取り次ぐ",
        collocationVi: "nối máy quản lý",
        exampleJa: "責任者の承認を受けて請求書を発行し直しました。",
        exampleVi: "Đã duyệt và cấp lại."
      }
    },
    grammar: {
      "～とのこと": {
        structureJa:
          "普通形または名詞＋とのこと。相手から聞いた内容を取り上げます。「～とのことですね」と相手に返すと、聞き違いがないか確かめられます。お客様の話を受け止める場面と、こちらで資料を確認して事実を報告する場面で言い方を分けます。急ぐ理由をすでに聞いていれば、必要な対応だけを確認します。",
        contrastJa:
          "書類が必要だとのことですね。／急ぎの依頼として受け付けました。前者では相手が話した内容を自分の言葉で確認しています。後者では自分の側で確認した結果を述べています。情報をどこから得たかがあいまいなまま、二つの表現を入れ替えないようにしましょう。",
        contrastVi: "Nhắc lời khách và báo kết quả.",
        pitfallVi: "必要だ giữ だ trước とのこと."
      },
      "～次第ご連絡します": {
        structureJa:
          "動詞のます形から「ます」を取った形＋次第ご連絡します。確認が終わればすぐに知らせるという約束です。相手がすでに長く待っている場合は、結論が出なくても一度状況を知らせる時刻を併せて伝えます。書類が必要になる日と、こちらから連絡できる日を照らし合わせます。",
        contrastJa:
          "訂正の要否が分かり次第ご連絡します。／本日中にご連絡します。前者は行動を起こす条件を、後者は連絡する期限を示します。どちらも連絡の約束で、金額の訂正や返金そのものをその時点で約束する表現ではありません。",
        contrastVi: "Điều kiện và hạn phản hồi.",
        pitfallVi: "Dùng 訂正の要否が分かり次第, bỏ ます."
      }
    },
    productionTasks: [
      {
        promptJa:
          "同じ月の利用料が二度引き落とされたという連絡です。通帳の表示と社内の記録をまだ比べていません。相手の不安を受け止めてから、報告先と次の連絡時刻を伝えてください。",
        promptVi: "Nhận phản ánh trừ hai lần.",
        modelJa:
          "ご心配をおかけし、申し訳ございません。同じ月の利用料が二回とのことですね。責任者に報告し、午後三時までに状況をお伝えします。",
        modelVi: "Xin lỗi, cùng tháng trừ hai lần ạ? Tôi báo quản lý và gọi trước ba giờ."
      },
      {
        promptJa:
          "商品の交換を希望する方に、返品の到着だけは確認できました。交換できるかの判断は責任者が行います。分かった事実と、次に連絡できる条件をはっきり伝えてください。",
        promptVi: "Tách nhận hàng và duyệt đổi.",
        modelJa:
          "返品のお荷物は届いております。交換につきましては、責任者の判断が出次第ご連絡します。",
        modelVi: "Đã nhận hàng trả. Quản lý quyết định xong tôi báo ngay."
      }
    ]
  }
};
