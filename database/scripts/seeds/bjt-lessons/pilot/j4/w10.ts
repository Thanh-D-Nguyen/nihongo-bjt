import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";
const junior: PilotSpeaker = { speakerJa: "若手社員", speakerVi: "Nhân viên trẻ", voice: "male" };
const partner: PilotSpeaker = { speakerJa: "お客様", speakerVi: "Khách hàng", voice: "female" };
export const J4_W10: Readonly<Record<string, PilotLesson>> = {
  "j4-w10-l01": {
    counterpart: { ja: "お客様", vi: "Khách hàng" },
    dialogue: [
      turn(
        partner,
        "昨日、届くはずの机がまだ来ません。",
        "きのう、とどくはずのつくえがまだきません。",
        "Bàn hẹn giao hôm qua vẫn chưa đến."
      ),
      turn(
        junior,
        "ご不便をおかけして申し訳ありません。",
        "ごふべんをおかけしてもうしわけありません。",
        "Xin lỗi đã gây bất tiện cho chị."
      ),
      turn(
        partner,
        "今日から店で使うんです。",
        "きょうからみせでつかうんです。",
        "Hôm nay tôi cần dùng ở cửa hàng."
      ),
      turn(
        junior,
        "お急ぎですね。お名前を伺えますか。",
        "おいそぎですね。おなまえをうかがえますか。",
        "Chị cần gấp nhỉ. Xin cho biết tên ạ?"
      ),
      turn(partner, "あおいどうの佐藤です。", "あおいどうのさとうです。", "Sato bên Aoi-do."),
      turn(
        junior,
        "佐藤様、いつごろ店を開けますか。",
        "さとうさま、いつごろみせをあけますか。",
        "Chị Sato, mấy giờ mở cửa ạ?"
      ),
      turn(
        partner,
        "昼です。それまでに来ますか。",
        "ひるです。それまでにきますか。",
        "Trưa. Trước đó đến chứ?"
      ),
      turn(
        junior,
        "まず、今どこにあるか確認します。",
        "まず、いまどこにあるかかくにんします。",
        "Trước hết tôi kiểm tra hàng ở đâu."
      ),
      turn(
        partner,
        "分かったらすぐに教えてください。",
        "わかったらすぐにおしえてください。",
        "Biết thì báo ngay nhé."
      ),
      turn(
        junior,
        "はい、三十分以内に一度お電話します。",
        "はい、さんじゅっぷんいないにいちどおでんわします。",
        "Vâng, tôi sẽ gọi trong ba mươi phút."
      )
    ],
    vocabulary: {
      到着: {
        collocationJa: "到着を待つ",
        collocationVi: "đợi hàng đến",
        exampleJa: "机の到着を受付で待っています。",
        exampleVi: "Tôi đợi bàn ở lễ tân."
      },
      遅延: {
        collocationJa: "配送の遅延",
        collocationVi: "giao trễ",
        exampleJa: "机の配送の遅延をお客様に伝えました。",
        exampleVi: "Tôi báo khách việc giao bàn trễ."
      },
      注文品: {
        collocationJa: "注文品がそろう",
        collocationVi: "đủ hàng đặt",
        exampleJa: "注文品の机は全部そろいましたか。",
        exampleVi: "Đã đủ bàn đặt mua chưa?"
      },
      状況: {
        collocationJa: "状況を調べる",
        collocationVi: "tra tình trạng",
        exampleJa: "机の発送状況を調べてください。",
        exampleVi: "Hãy tra tình trạng gửi bàn."
      },
      確認: {
        collocationJa: "確認を取る",
        collocationVi: "xác nhận",
        exampleJa: "机の色は店に確認を取ります。",
        exampleVi: "Tôi hỏi cửa hàng xác nhận màu bàn."
      },
      折り返し: {
        collocationJa: "折り返しの電話",
        collocationVi: "cuộc gọi lại",
        exampleJa: "机の件で折り返しの電話がありました。",
        exampleVi: "Đã có người gọi lại về bàn."
      }
    },
    grammar: {
      "～て申し訳ありません": {
        structureJa:
          "「遅れる」のて形は「遅れて」です。開店に必要な机がまだ届かないので、まず何が遅れたかを言って謝ります。例：机のお届けが遅れて申し訳ありません。",
        contrastJa: "開店の準備を遅らせて申し訳ありません。／開店の準備が遅れています。",
        contrastVi: "Xin lỗi vì làm chậm khâu chuẩn bị khai trương và báo việc chuẩn bị đang trễ.",
        pitfallVi: "Bên giao làm chậm việc của khách thì dùng 遅らせて."
      },
      "～以内に": {
        structureJa:
          "「三十分以内に」は、今から三十分たつまでの間に、という意味です。店が開く時刻とは分けて、電話の約束に使います。例：三十分以内に机の配達予定をお知らせします。",
        contrastJa: "三十分以内に折り返します。／正午までに折り返します。",
        contrastVi: "Gọi lại trong vòng 30 phút và gọi lại chậm nhất lúc 12 giờ trưa.",
        pitfallVi: "三十分 là khoảng thời gian, 三十日 là ngày 30 hoặc 30 ngày."
      }
    },
    productionTasks: [
      {
        promptJa: "修理を待つお客様に謝ってください。",
        promptVi: "Xin lỗi khách đợi sửa hàng.",
        modelJa: "修理でお待たせして申し訳ありません。",
        modelVi: "Xin lỗi đã để chị chờ sửa hàng."
      },
      {
        promptJa: "予約の変更で迷惑をかけたことを謝ってください。",
        promptVi: "Xin lỗi vì đổi lịch gây phiền.",
        modelJa: "予約の変更でご迷惑をおかけして申し訳ありません。",
        modelVi: "Xin lỗi đã gây phiền vì đổi lịch."
      }
    ]
  },
  "j4-w10-l02": {
    counterpart: { ja: "お客様", vi: "Khách hàng" },
    dialogue: [
      turn(
        partner,
        "いすのことで、あおいどうの佐藤です。",
        "いすのことで、あおいどうのさとうです。",
        "Sato bên Aoi-do, tôi hỏi về ghế."
      ),
      turn(
        junior,
        "佐藤様、お待たせして申し訳ありません。",
        "さとうさま、おまたせしてもうしわけありません。",
        "Chị Sato, xin lỗi đã để chị đợi."
      ),
      turn(
        partner,
        "昨日からずっと待っています。",
        "きのうからずっとまっています。",
        "Tôi đợi suốt từ hôm qua."
      ),
      turn(
        junior,
        "すぐに調べます。注文番号を確認させてください。",
        "すぐにしらべます。ちゅうもんばんごうをかくにんさせてください。",
        "Tôi tra ngay. Xin xác nhận mã đơn."
      ),
      turn(partner, "どこにありますか。", "どこにありますか。", "Mã ở đâu?"),
      turn(
        junior,
        "メールの一番上にあります。",
        "メールのいちばんうえにあります。",
        "Ngay đầu thư ạ."
      ),
      turn(
        partner,
        "ありました。二、八、四、です。",
        "ありました。に、はち、よん、です。",
        "Đây rồi. Hai, tám, bốn."
      ),
      turn(junior, "二、八、四、ですね。", "に、はち、よん、ですね。", "Hai, tám, bốn nhỉ."),
      turn(partner, "はい、白いいすです。", "はい、しろいいすです。", "Vâng, ghế trắng."),
      turn(
        junior,
        "はい、白いいすの注文を確認できました。",
        "はい、しろいいすのちゅうもんをかくにんできました。",
        "Vâng, tôi đã tìm thấy đơn ghế trắng."
      )
    ],
    vocabulary: {
      到着: {
        collocationJa: "到着を待つ",
        collocationVi: "đợi hàng đến",
        exampleJa: "到着予定日は明日です。",
        exampleVi: "Dự kiến ngày mai tới."
      },
      遅延: {
        collocationJa: "配送の遅延",
        collocationVi: "giao trễ",
        exampleJa: "遅延の理由を伺えますか。",
        exampleVi: "Xin hỏi lý do chậm?"
      },
      注文品: {
        collocationJa: "注文品がそろう",
        collocationVi: "đủ hàng đặt",
        exampleJa: "注文品の色が違います。",
        exampleVi: "Hàng đặt sai màu."
      },
      状況: {
        collocationJa: "状況を調べる",
        collocationVi: "tra tình trạng",
        exampleJa: "状況が変わったら知らせます。",
        exampleVi: "Tình hình đổi tôi báo."
      },
      確認: {
        collocationJa: "確認を取る",
        collocationVi: "xác nhận",
        exampleJa: "番号の確認に少し時間がかかります。",
        exampleVi: "Kiểm mã mất chút thời gian."
      },
      折り返し: {
        collocationJa: "折り返しの電話",
        collocationVi: "cuộc gọi lại",
        exampleJa: "折り返しご連絡ください。",
        exampleVi: "Xin liên hệ lại."
      }
    },
    grammar: {
      "～て申し訳ありません": {
        structureJa:
          "昨日からいすを待っているお客様に謝ります。「待つ」のはお客様なので、店の人は「待たせて」を丁寧にして「お待たせして」と言います。例：昨日から長い間お待たせして申し訳ありません。",
        contrastJa: "いすの件でお待たせしました。／いすの件でお待ちしていました。",
        contrastVi: "Đã để khách đợi và đã đợi khách về việc ghế.",
        pitfallVi: "お待ちしていました đảo vai người chờ."
      },
      "～以内に": {
        structureJa:
          "注文番号が分かった時から数えるなら、「確認してから」のあとに時間の長さを入れます。番号の数字と分けて聞きましょう。例：番号を伺ってから五分以内に注文を調べます。",
        contrastJa: "五分以内に注文を確認します。／注文の確認に五分ほどかかります。",
        contrastVi: "Kiểm đơn trong vòng 5 phút và mất khoảng 5 phút để kiểm.",
        pitfallVi: "ほど chỉ ước lượng, không ấn định hạn."
      }
    },
    productionTasks: [
      {
        promptJa: "返品の伝票番号を確認してください。",
        promptVi: "Xin kiểm số phiếu trả hàng.",
        modelJa: "返品の伝票番号を確認させてください。",
        modelVi: "Xin cho kiểm số phiếu trả hàng."
      },
      {
        promptJa: "注文した日と名前を丁寧に聞いてください。",
        promptVi: "Hỏi lịch sự ngày đặt và tên.",
        modelJa: "ご注文の日とお名前を伺ってもよろしいですか。",
        modelVi: "Xin hỏi ngày đặt và tên chị ạ?"
      }
    ]
  },
  "j4-w10-l03": {
    counterpart: { ja: "お客様", vi: "Khách hàng" },
    dialogue: [
      turn(partner, "棚だけ届いていません。", "たなだけとどいていません。", "Chỉ còn kệ chưa đến."),
      turn(
        junior,
        "一日遅れていて申し訳ありません。",
        "いちにちおくれていてもうしわけありません。",
        "Xin lỗi vì trễ một ngày."
      ),
      turn(partner, "なぜ遅れたんですか。", "なぜおくれたんですか。", "Sao trễ thế?"),
      turn(
        junior,
        "まだ理由が分かりません。現在の状況を調べます。",
        "まだりゆうがわかりません。げんざいのじょうきょうをしらべます。",
        "Chưa rõ nguyên nhân. Tôi sẽ tra tình trạng hiện tại."
      ),
      turn(
        partner,
        "荷物はもう店を出ましたか。",
        "にもつはもうみせをでましたか。",
        "Hàng rời cửa hàng chưa?"
      ),
      turn(
        junior,
        "はい、昨日の朝に出ています。",
        "はい、きのうのあさにでています。",
        "Vâng, đã rời sáng qua."
      ),
      turn(
        partner,
        "では、どこで止まっていますか。",
        "では、どこでとまっていますか。",
        "Vậy đang kẹt ở đâu?"
      ),
      turn(
        junior,
        "今、配達の会社に聞いてみます。",
        "いま、はいたつのかいしゃにきいてみます。",
        "Tôi hỏi bên giao ngay."
      ),
      turn(
        partner,
        "その間、電話は切ってもいいですか。",
        "そのあいだ、でんわはきってもいいですか。",
        "Trong lúc đó tôi cúp máy nhé?"
      ),
      turn(
        junior,
        "はい、こちらから折り返します。",
        "はい、こちらからおりかえします。",
        "Vâng, tôi sẽ gọi lại."
      )
    ],
    vocabulary: {
      到着: {
        collocationJa: "到着を待つ",
        collocationVi: "đợi hàng đến",
        exampleJa: "荷物の到着が遅れています。",
        exampleVi: "Hàng đến trễ."
      },
      遅延: {
        collocationJa: "配送の遅延",
        collocationVi: "giao trễ",
        exampleJa: "遅延は一日だけです。",
        exampleVi: "Chỉ trễ một ngày."
      },
      注文品: {
        collocationJa: "注文品がそろう",
        collocationVi: "đủ hàng đặt",
        exampleJa: "注文品は倉庫にあります。",
        exampleVi: "Hàng đặt đang ở kho."
      },
      状況: {
        collocationJa: "状況を調べる",
        collocationVi: "tra tình trạng",
        exampleJa: "今の状況を説明します。",
        exampleVi: "Tôi giải thích tình hình hiện giờ."
      },
      確認: {
        collocationJa: "確認を取る",
        collocationVi: "xác nhận",
        exampleJa: "配送会社に確認しました。",
        exampleVi: "Tôi đã hỏi bên giao hàng."
      },
      折り返し: {
        collocationJa: "折り返しの電話",
        collocationVi: "cuộc gọi lại",
        exampleJa: "折り返しは午後でもいいですか。",
        exampleVi: "Chiều gọi lại được không?"
      }
    },
    grammar: {
      "～て申し訳ありません": {
        structureJa:
          "棚は店を出ましたが、今ある場所が分かりません。「分かる」の否定を「分からなくて」にすると、答えられないことを謝れます。例：棚が今どこにあるか分からなくて申し訳ありません。",
        contrastJa: "すぐにお答えできず、申し訳ありません。／ただいま配達先を確認しております。",
        contrastVi: "Xin lỗi vì chưa thể trả lời ngay và báo đang kiểm tra nơi giao.",
        pitfallVi: "Chưa rõ nguyên nhân thì đừng nói 配送会社のミスで."
      },
      "～以内に": {
        structureJa:
          "「一時間以内に」の前に「電話を切ってから」を置くと、いつからの一時間かが分かります。返事をするのは店の人です。例：電話を切ってから一時間以内に、棚の件で折り返します。",
        contrastJa: "一時間以内に配達会社に聞きます。／一時間後に配達会社に聞きます。",
        contrastVi: "Hỏi hãng giao hàng trong vòng một giờ và một giờ nữa mới hỏi.",
        pitfallVi: "後に không có nghĩa là chậm nhất."
      }
    },
    productionTasks: [
      {
        promptJa: "修理がどこまで進んだか調べると伝えてください。",
        promptVi: "Hứa kiểm tiến độ sửa.",
        modelJa: "修理の進み具合を調べます。",
        modelVi: "Tôi sẽ kiểm tiến độ sửa."
      },
      {
        promptJa: "原因が不明な段階で次の行動を説明してください。",
        promptVi: "Nêu bước tiếp khi chưa rõ lý do.",
        modelJa: "原因はまだ不明です。倉庫の状況を確認します。",
        modelVi: "Chưa rõ lý do. Tôi kiểm tình hình ở kho."
      }
    ]
  },
  "j4-w10-l04": {
    counterpart: { ja: "お客様", vi: "Khách hàng" },
    dialogue: [
      turn(
        partner,
        "看板はいつ来ますか。もう一日遅れています。",
        "かんばんはいつきますか。もういちにちおくれています。",
        "Bao giờ biển hiệu đến? Trễ một ngày rồi."
      ),
      turn(
        junior,
        "申し訳ありません。今、確認しています。",
        "もうしわけありません。いま、かくにんしています。",
        "Xin lỗi chị. Tôi đang kiểm tra."
      ),
      turn(
        partner,
        "あとどのくらい待てばいいですか。",
        "あとどのくらいまてばいいですか。",
        "Tôi còn phải chờ bao lâu?"
      ),
      turn(
        junior,
        "一時間以内にご連絡します。",
        "いちじかんいないにごれんらくします。",
        "Tôi sẽ liên hệ trong vòng một giờ."
      ),
      turn(
        partner,
        "一時間で届くんですか。",
        "いちじかんでとどくんですか。",
        "Một giờ nữa hàng tới à?"
      ),
      turn(
        junior,
        "いいえ、お電話までの時間です。",
        "いいえ、おでんわまでのじかんです。",
        "Không ạ, đó là thời gian chờ cuộc gọi."
      ),
      turn(
        partner,
        "では、まだ届く時間は分からないんですね。",
        "では、まだとどくじかんはわからないんですね。",
        "Vậy chưa biết giờ hàng đến nhỉ."
      ),
      turn(
        junior,
        "はい、確認できたところまでご報告します。",
        "はい、かくにんできたところまでごほうこくします。",
        "Vâng, tôi sẽ báo những gì xác minh được."
      ),
      turn(
        partner,
        "店の電話にお願いします。",
        "みせのでんわにおねがいします。",
        "Gọi số cửa hàng nhé."
      ),
      turn(
        junior,
        "はい、店のほうにおかけします。",
        "はい、みせのほうにおかけします。",
        "Vâng, tôi gọi đến cửa hàng."
      )
    ],
    vocabulary: {
      到着: {
        collocationJa: "到着を待つ",
        collocationVi: "đợi hàng đến",
        exampleJa: "到着の時間を調べます。",
        exampleVi: "Tôi tra giờ đến."
      },
      遅延: {
        collocationJa: "配送の遅延",
        collocationVi: "giao trễ",
        exampleJa: "遅延のお知らせが届きました。",
        exampleVi: "Đã nhận thông báo chậm trễ."
      },
      注文品: {
        collocationJa: "注文品がそろう",
        collocationVi: "đủ hàng đặt",
        exampleJa: "注文品を店で受け取れますか。",
        exampleVi: "Nhận hàng đặt tại cửa hàng được không?"
      },
      状況: {
        collocationJa: "状況を調べる",
        collocationVi: "tra tình trạng",
        exampleJa: "道路の状況が悪いです。",
        exampleVi: "Tình hình đường sá xấu."
      },
      確認: {
        collocationJa: "確認を取る",
        collocationVi: "xác nhận",
        exampleJa: "確認が取れたら出発します。",
        exampleVi: "Xác nhận xong tôi khởi hành."
      },
      折り返し: {
        collocationJa: "折り返しの電話",
        collocationVi: "cuộc gọi lại",
        exampleJa: "折り返しの時刻を決めました。",
        exampleVi: "Đã chốt giờ gọi lại."
      }
    },
    grammar: {
      "～て申し訳ありません": {
        structureJa:
          "看板が届く時刻と電話をする時刻を、お客様が取り違えました。「説明が足りない」を「足りなくて」に変えて、説明した側から謝ります。例：先ほどの説明が足りなくて申し訳ありません。",
        contrastJa: "分かりにくい言い方をして申し訳ありません。／もう一度ご説明します。",
        contrastVi: "Xin lỗi vì nói khó hiểu và đề nghị giải thích lại.",
        pitfallVi: "Tránh お間違えになって vì nghe như đổ lỗi cho khách."
      },
      "～以内に": {
        structureJa:
          "時間のあとに「以内に」をつけたら、何をするかまで言いましょう。看板の到着を約束できないときは、「連絡する」を使います。例：一時間以内にお店に確認の電話を入れます。",
        contrastJa: "一時間以内に看板が届きます。／一時間以内に看板の件でご連絡します。",
        contrastVi: "Biển hiệu sẽ tới và bên bán sẽ liên lạc trong vòng một giờ.",
        pitfallVi: "Đừng lược ご連絡します khiến khách tưởng là hạn giao."
      }
    },
    productionTasks: [
      {
        promptJa: "二十分以内に調査の結果を知らせると約束してください。",
        promptVi: "Hứa báo kết quả trong hai mươi phút.",
        modelJa: "二十分以内に調査の結果をご連絡します。",
        modelVi: "Tôi báo kết quả trong hai mươi phút."
      },
      {
        promptJa: "到着ではなく返信の期限を伝えてください。",
        promptVi: "Nêu hạn trả lời thay vì hạn giao.",
        modelJa: "到着時刻は確認中です。三十分以内に返信します。",
        modelVi: "Đang kiểm giờ đến. Tôi trả lời trong ba mươi phút."
      }
    ]
  },
  "j4-w10-l05": {
    counterpart: { ja: "お客様", vi: "Khách hàng" },
    dialogue: [
      turn(
        partner,
        "制服が昨日、届きませんでした。今日は昼に受け取れません。",
        "せいふくがきのう、とどきませんでした。きょうはひるにうけとれません。",
        "Đồng phục hôm qua không tới. Trưa nay tôi không nhận được."
      ),
      turn(
        junior,
        "ご不便をおかけして申し訳ありません。ご希望の時間を伺います。",
        "ごふべんをおかけしてもうしわけありません。ごきぼうのじかんをうかがいます。",
        "Xin lỗi vì bất tiện. Xin hỏi giờ chị muốn nhận."
      ),
      turn(
        partner,
        "今日の夕方がいいです。",
        "きょうのゆうがたがいいです。",
        "Chiều tối nay thì tốt."
      ),
      turn(
        junior,
        "五時から六時の間ですか。",
        "ごじからろくじのあいだですか。",
        "Khoảng năm đến sáu giờ ạ?"
      ),
      turn(
        partner,
        "はい、六時には店を閉めます。",
        "はい、ろくじにはみせをしめます。",
        "Vâng, sáu giờ tôi đóng cửa."
      ),
      turn(
        junior,
        "では、五時ごろで相談してみます。",
        "では、ごじごろでそうだんしてみます。",
        "Vậy tôi hỏi xem khoảng năm giờ được không."
      ),
      turn(
        partner,
        "無理なら、明日の朝でもいいです。",
        "むりなら、あしたのあさでもいいです。",
        "Không được thì sáng mai cũng được."
      ),
      turn(
        junior,
        "明日なら、何時からでしょうか。",
        "あしたなら、なんじからでしょうか。",
        "Nếu mai thì từ mấy giờ ạ?"
      ),
      turn(partner, "九時からです。", "くじからです。", "Từ chín giờ."),
      turn(
        junior,
        "では、確認してからお電話いたします。",
        "では、かくにんしてからおでんわいたします。",
        "Vậy kiểm tra xong tôi sẽ gọi."
      )
    ],
    vocabulary: {
      到着: {
        collocationJa: "到着を待つ",
        collocationVi: "đợi hàng đến",
        exampleJa: "到着後に箱を開けてください。",
        exampleVi: "Hàng đến hãy mở hộp."
      },
      遅延: {
        collocationJa: "配送の遅延",
        collocationVi: "giao trễ",
        exampleJa: "雪で遅延が出ています。",
        exampleVi: "Có chậm trễ do tuyết."
      },
      注文品: {
        collocationJa: "注文品がそろう",
        collocationVi: "đủ hàng đặt",
        exampleJa: "注文品のサイズを変更します。",
        exampleVi: "Tôi đổi cỡ hàng đặt."
      },
      状況: {
        collocationJa: "状況を調べる",
        collocationVi: "tra tình trạng",
        exampleJa: "状況によっては明日になります。",
        exampleVi: "Tùy tình hình có thể sang mai."
      },
      確認: {
        collocationJa: "確認を取る",
        collocationVi: "xác nhận",
        exampleJa: "希望日の確認をお願いします。",
        exampleVi: "Nhờ xác nhận ngày mong muốn."
      },
      折り返し: {
        collocationJa: "折り返しの電話",
        collocationVi: "cuộc gọi lại",
        exampleJa: "折り返しは携帯にお願いします。",
        exampleVi: "Xin gọi lại số di động."
      }
    },
    grammar: {
      "～て申し訳ありません": {
        structureJa:
          "制服を届ける約束を守れなかったときは、できなかったことを「お届けできなくて」でつなぎます。次に、受け取れる時刻を聞きます。例：昨日のうちに制服をお届けできなくて申し訳ありません。",
        contrastJa: "制服の配達が遅れてすみません。／制服の配達が遅れて申し訳ありません。",
        contrastVi: "Cùng xin lỗi vì giao đồng phục trễ, câu sau trang trọng hơn.",
        pitfallVi: "Dù lỡ hẹn hôm qua, vẫn có thể xin lỗi bằng ありません."
      },
      "～以内に": {
        structureJa:
          "お客様の希望は五時から六時までです。「以内に」で返事の早さを伝えるときは、この時間帯とは別に、必要な時間の長さを言います。例：十五分以内に夕方の配達ができるかお答えします。",
        contrastJa: "五時から一時間以内に届けます。／五時ごろに届けます。",
        contrastVi: "Giao trong vòng một giờ tính từ 5 giờ và giao khoảng 5 giờ.",
        pitfallVi: "五時以内に không diễn tả khoảng 5 đến 6 giờ."
      }
    },
    productionTasks: [
      {
        promptJa: "再配達の希望日を聞いてください。",
        promptVi: "Hỏi ngày muốn giao lại.",
        modelJa: "再配達のご希望の日を伺います。",
        modelVi: "Xin hỏi ngày chị muốn giao lại."
      },
      {
        promptJa: "電話に出られる時間を聞いてください。",
        promptVi: "Hỏi lúc khách nghe máy được.",
        modelJa: "何時ごろお電話してもよろしいでしょうか。",
        modelVi: "Khoảng mấy giờ tôi gọi được ạ?"
      }
    ]
  },
  "j4-w10-review": {
    counterpart: { ja: "お客様", vi: "Khách hàng" },
    dialogue: [
      turn(
        partner,
        "時計がまだです。昨日の約束でしたよね。",
        "とけいがまだです。きのうのやくそくでしたよね。",
        "Đồng hồ chưa tới. Đã hẹn hôm qua mà."
      ),
      turn(
        junior,
        "はい、遅れて申し訳ありません。番号を伺えますか。",
        "はい、おくれてもうしわけありません。ばんごうをうかがえますか。",
        "Vâng, xin lỗi vì trễ. Xin hỏi mã đơn?"
      ),
      turn(partner, "三、二、五、です。", "さん、に、ご、です。", "Ba, hai, năm."),
      turn(
        junior,
        "三、二、五、ですね。すぐに状況を調べます。",
        "さん、に、ご、ですね。すぐにじょうきょうをしらべます。",
        "Ba, hai, năm nhỉ. Tôi tra ngay."
      ),
      turn(partner, "午後には店を出ます。", "ごごにはみせをでます。", "Chiều tôi rời cửa hàng."),
      turn(
        junior,
        "いつまでなら受け取れますか。",
        "いつまでならうけとれますか。",
        "Chị nhận được đến mấy giờ?"
      ),
      turn(
        partner,
        "昼までです。間に合いますか。",
        "ひるまでです。まにあいますか。",
        "Đến trưa. Kịp không?"
      ),
      turn(
        junior,
        "今はまだお約束できません。",
        "いまはまだおやくそくできません。",
        "Giờ tôi chưa thể hứa."
      ),
      turn(
        partner,
        "では、いつ返事をもらえますか。",
        "では、いつへんじをもらえますか。",
        "Thế bao giờ tôi nhận trả lời?"
      ),
      turn(
        junior,
        "一時間以内に私からお電話します。",
        "いちじかんいないにわたしからおでんわします。",
        "Tôi sẽ gọi trong một giờ."
      )
    ],
    vocabulary: {
      到着: {
        collocationJa: "到着を待つ",
        collocationVi: "đợi hàng đến",
        exampleJa: "到着したのは何時ですか。",
        exampleVi: "Mấy giờ hàng tới?"
      },
      遅延: {
        collocationJa: "配送の遅延",
        collocationVi: "giao trễ",
        exampleJa: "遅延についておわびします。",
        exampleVi: "Xin lỗi vì chậm trễ."
      },
      注文品: {
        collocationJa: "注文品がそろう",
        collocationVi: "đủ hàng đặt",
        exampleJa: "注文品が一つ足りません。",
        exampleVi: "Thiếu một món hàng đặt."
      },
      状況: {
        collocationJa: "状況を調べる",
        collocationVi: "tra tình trạng",
        exampleJa: "状況を店長に伝えました。",
        exampleVi: "Tôi đã báo tình hình cho quản lý."
      },
      確認: {
        collocationJa: "確認を取る",
        collocationVi: "xác nhận",
        exampleJa: "中身を確認しましょう。",
        exampleVi: "Kiểm bên trong nhé."
      },
      折り返し: {
        collocationJa: "折り返しの電話",
        collocationVi: "cuộc gọi lại",
        exampleJa: "先ほど折り返しがありました。",
        exampleVi: "Vừa có người gọi lại."
      }
    },
    grammar: {
      "～て申し訳ありません": {
        structureJa:
          "時計を待つお客様は昼に出かけます。二度手間になったことを謝るなら、「手間をかける」を「お手数をおかけして」にします。例：時計の件で何度もお手数をおかけして申し訳ありません。",
        contrastJa: "お電話をいただいて恐縮です。／お電話のお手間を取らせて申し訳ありません。",
        contrastVi: "Cảm kích vì khách gọi và xin lỗi vì khiến khách mất công gọi.",
        pitfallVi: "Đừng dùng 電話して nếu chính khách là người phải gọi."
      },
      "～以内に": {
        structureJa:
          "店を出る前に返事がほしいお客様には、「以内に」の起点も伝えます。今が十時半なら、一時間以内は十一時半までです。例：今から一時間以内に時計の配達状況をお伝えします。",
        contrastJa: "十一時半までにお返事します。／十一時半にお返事します。",
        contrastVi: "Trả lời chậm nhất lúc 11 giờ rưỡi và trả lời đúng giờ đó.",
        pitfallVi: "Không cộng thêm một giờ từ lúc khách rời cửa hàng."
      }
    },
    productionTasks: [
      {
        promptJa: "配達の遅れを謝り番号を聞いてください。",
        promptVi: "Xin lỗi giao trễ và hỏi mã.",
        modelJa: "配達が遅れて申し訳ありません。注文番号を伺えますか。",
        modelVi: "Xin lỗi giao trễ. Cho tôi xin mã đơn?"
      },
      {
        promptJa: "希望を聞き折り返す期限を伝えてください。",
        promptVi: "Hỏi nguyện vọng và hẹn gọi lại.",
        modelJa: "ご希望は何時ですか。十分以内に折り返します。",
        modelVi: "Chị muốn mấy giờ? Tôi gọi lại trong mười phút."
      }
    ]
  },
  "j4-w10-checkpoint": {
    counterpart: { ja: "お客様", vi: "Khách hàng" },
    dialogue: [
      turn(
        partner,
        "昨日のライトの件です。まだ誰からも連絡がありません。",
        "きのうのライトのけんです。まだだれからもれんらくがありません。",
        "Về đèn hôm qua. Vẫn chưa ai báo tôi."
      ),
      turn(
        junior,
        "お待ちいただいて申し訳ありません。あおいどう様ですね。",
        "おまちいただいてもうしわけありません。あおいどうさまですね。",
        "Xin lỗi đã để chị đợi. Aoi-do phải không ạ?"
      ),
      turn(
        partner,
        "はい、注文は五、五、一、です。",
        "はい、ちゅうもんはご、ご、いち、です。",
        "Vâng, mã năm, năm, một."
      ),
      turn(
        junior,
        "確認しました。今、配送の会社から返事を待っています。",
        "かくにんしました。いま、はいそうのかいしゃからへんじをまっています。",
        "Đã xác nhận. Hiện đang chờ bên giao trả lời."
      ),
      turn(
        partner,
        "今日の午後に使いたいんです。",
        "きょうのごごにつかいたいんです。",
        "Chiều nay tôi cần dùng."
      ),
      turn(
        junior,
        "ご希望は何時でしょうか。",
        "ごきぼうはなんじでしょうか。",
        "Chị muốn mấy giờ ạ?"
      ),
      turn(
        partner,
        "二時です。だめならほかを探します。",
        "にじです。だめならほかをさがします。",
        "Hai giờ. Không được tôi tìm chỗ khác."
      ),
      turn(
        junior,
        "では、十分以内に途中の状況もお知らせします。",
        "では、じゅっぷんいないにとちゅうのじょうきょうもおしらせします。",
        "Vậy trong mười phút tôi báo cả tiến độ."
      ),
      turn(
        partner,
        "返事がなくても電話をくださいね。",
        "へんじがなくてもでんわをくださいね。",
        "Chưa có trả lời cũng gọi nhé."
      ),
      turn(
        junior,
        "はい、私が必ずおかけします。",
        "はい、わたしがかならずおかけします。",
        "Vâng, tôi nhất định sẽ gọi."
      )
    ],
    vocabulary: {
      到着: {
        collocationJa: "到着を待つ",
        collocationVi: "đợi hàng đến",
        exampleJa: "到着まであと十分です。",
        exampleVi: "Còn mười phút nữa đến."
      },
      遅延: {
        collocationJa: "配送の遅延",
        collocationVi: "giao trễ",
        exampleJa: "遅延が続いています。",
        exampleVi: "Tình trạng chậm trễ vẫn tiếp diễn."
      },
      注文品: {
        collocationJa: "注文品がそろう",
        collocationVi: "đủ hàng đặt",
        exampleJa: "注文品を二つに分けて送ります。",
        exampleVi: "Tôi chia hàng đặt làm hai đợt gửi."
      },
      状況: {
        collocationJa: "状況を調べる",
        collocationVi: "tra tình trạng",
        exampleJa: "詳しい状況はまだ分かりません。",
        exampleVi: "Vẫn chưa rõ tình hình cụ thể."
      },
      確認: {
        collocationJa: "確認を取る",
        collocationVi: "xác nhận",
        exampleJa: "確認のメールを送りました。",
        exampleVi: "Tôi đã gửi thư xác nhận."
      },
      折り返し: {
        collocationJa: "折り返しの電話",
        collocationVi: "cuộc gọi lại",
        exampleJa: "折り返しの電話を待ちます。",
        exampleVi: "Tôi chờ cuộc gọi lại."
      }
    },
    grammar: {
      "～て申し訳ありません": {
        structureJa:
          "昨日の問い合わせにまだ返事をしていません。「遅くなる」は「遅くなって」とつなぎます。ライトの配達と返事のどちらが遅れたかを先に言います。例：ライトについてのお返事が遅くなって申し訳ありません。",
        contrastJa: "ご連絡が遅れて申し訳ありません。／配達が遅れて申し訳ありません。",
        contrastVi: "Xin lỗi vì liên hệ muộn và vì giao hàng muộn.",
        pitfallVi: "Dùng ご連絡 khi xin lỗi về cuộc gọi đã hẹn."
      },
      "～以内に": {
        structureJa:
          "「十分以内に」の「十分」はここでは時間の長さで、「じゅっぷん」と読みます。返事が来ないときも、分かったことだけを先に伝えます。例：配送会社から返事がなくても、十分以内に一度ご連絡します。",
        contrastJa: "十分以内に状況をお知らせします。／十分ごとに状況をお知らせします。",
        contrastVi: "Báo tình hình trong vòng 10 phút và cứ 10 phút báo một lần.",
        pitfallVi: "ごとに hứa báo nhiều lần, khác 一度."
      }
    },
    productionTasks: [
      {
        promptJa: "回答を待たせたことを謝り、確認状況を伝えてください。",
        promptVi: "Xin lỗi để khách chờ và báo tiến độ.",
        modelJa: "回答が遅れて申し訳ありません。今、配送先を確認中です。",
        modelVi: "Xin lỗi trả lời chậm. Tôi đang kiểm nơi giao."
      },
      {
        promptJa: "未確定の時刻を約束せずに次の連絡を案内してください。",
        promptVi: "Hẹn báo tiếp khi chưa chắc giờ đến.",
        modelJa: "到着はまだ未定です。十五分以内に状況をお伝えします。",
        modelVi: "Chưa chốt giờ đến. Tôi báo tình hình trong mười lăm phút."
      }
    ]
  }
};
