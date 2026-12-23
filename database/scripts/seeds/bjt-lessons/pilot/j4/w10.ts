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
        "きのうとどくはずのつくえがまだきません。",
        "きのうとどくはずのつくえがまだきません。",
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
        "きょうから店で使うんです。",
        "きょうからみせでつかうんです。",
        "Hôm nay tôi cần dùng ở cửa hàng."
      ),
      turn(
        junior,
        "おいそぎですね。お名前を伺えますか。",
        "おいそぎですね。おなまえをうかがえますか。",
        "Chị cần gấp nhỉ. Xin cho biết tên ạ?"
      ),
      turn(partner, "あおいどうのさとうです。", "あおいどうのさとうです。", "Sato bên Aoi-do."),
      turn(
        junior,
        "さとうさま、いつごろ店をあけますか。",
        "さとうさま、いつごろみせをあけますか。",
        "Chị Sato, mấy giờ mở cửa ạ?"
      ),
      turn(
        partner,
        "昼です。それまでにきますか。",
        "ひるです。それまでにきますか。",
        "Trưa. Trước đó đến chứ?"
      ),
      turn(
        junior,
        "まず、いまどこにあるか確認します。",
        "まず、いまどこにあるかかくにんします。",
        "Trước hết tôi kiểm tra hàng ở đâu."
      ),
      turn(
        partner,
        "分かったらすぐにおしえてください。",
        "わかったらすぐにおしえてください。",
        "Biết thì báo ngay nhé."
      ),
      turn(
        junior,
        "はい、さんじゅっぷんいないにいちどお電話します。",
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
        collocationJa: "注文品の数",
        collocationVi: "số hàng đặt",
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
          "動詞て形＋申し訳ありません。まず相手が困っていることを具体的に挙げて謝ります。「待たせる」は「お待たせして」と言えます。",
        contrastJa: "お待たせして申し訳ありません。／お待ちください。",
        contrastVi: "Xin lỗi vì để đợi và yêu cầu đợi.",
        pitfallVi: "Người khiến khách đợi là mình, tránh 待って申し訳ありません。"
      },
      "～以内に": {
        structureJa:
          "時間の長さ＋以内に＋動作。今から数える長さを示します。時計の時刻を伝えるなら「三時までに」と言います。",
        contrastJa: "一時間以内に電話します。／一時間後に電話します。",
        contrastVi: "Trong vòng một giờ và một giờ sau.",
        pitfallVi: "Không dùng 三時以内に khi hẹn trước ba giờ."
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
        "いすのことで、あおいどうのさとうです。",
        "いすのことで、あおいどうのさとうです。",
        "Sato bên Aoi-do, tôi hỏi về ghế."
      ),
      turn(
        junior,
        "さとうさま、おまたせして申し訳ありません。",
        "さとうさま、おまたせしてもうしわけありません。",
        "Chị Sato, xin lỗi đã để chị đợi."
      ),
      turn(
        partner,
        "きのうからずっとまっています。",
        "きのうからずっとまっています。",
        "Tôi đợi suốt từ hôm qua."
      ),
      turn(
        junior,
        "すぐにしらべます。注文番号を確認させてください。",
        "すぐにしらべます。ちゅうもんばんごうをかくにんさせてください。",
        "Tôi tra ngay. Xin xác nhận mã đơn."
      ),
      turn(partner, "どこにありますか。", "どこにありますか。", "Mã ở đâu?"),
      turn(
        junior,
        "メールのいちばん上にあります。",
        "メールのいちばんうえにあります。",
        "Ngay đầu thư ạ."
      ),
      turn(
        partner,
        "ありました。に、はち、よん、です。",
        "ありました。に、はち、よん、です。",
        "Đây rồi. Hai, tám, bốn."
      ),
      turn(junior, "に、はち、よん、ですね。", "に、はち、よん、ですね。", "Hai, tám, bốn nhỉ."),
      turn(partner, "はい、しろいいすです。", "はい、しろいいすです。", "Vâng, ghế trắng."),
      turn(
        junior,
        "はい、しろいいすのちゅうもんを確認できました。",
        "はい、しろいいすのちゅうもんをかくにんできました。",
        "Vâng, tôi đã tìm thấy đơn ghế trắng."
      )
    ],
    vocabulary: {
      到着: {
        collocationJa: "到着を待つ",
        collocationVi: "đợi hàng đến",
        exampleJa: "椅子の到着を受付で待っています。",
        exampleVi: "Tôi đợi ghế ở lễ tân."
      },
      遅延: {
        collocationJa: "配送の遅延",
        collocationVi: "giao trễ",
        exampleJa: "椅子の配送の遅延をお客様に伝えました。",
        exampleVi: "Tôi báo khách việc giao ghế trễ."
      },
      注文品: {
        collocationJa: "注文品の数",
        collocationVi: "số hàng đặt",
        exampleJa: "注文品の椅子は全部そろいましたか。",
        exampleVi: "Đã đủ ghế đặt mua chưa?"
      },
      状況: {
        collocationJa: "状況を調べる",
        collocationVi: "tra tình trạng",
        exampleJa: "椅子の発送状況を調べてください。",
        exampleVi: "Hãy tra tình trạng gửi ghế."
      },
      確認: {
        collocationJa: "確認を取る",
        collocationVi: "xác nhận",
        exampleJa: "椅子の色は店に確認を取ります。",
        exampleVi: "Tôi hỏi cửa hàng xác nhận màu ghế."
      },
      折り返し: {
        collocationJa: "折り返しの電話",
        collocationVi: "cuộc gọi lại",
        exampleJa: "椅子の件で折り返しの電話がありました。",
        exampleVi: "Đã có người gọi lại về ghế."
      }
    },
    grammar: {
      "～て申し訳ありません": {
        structureJa:
          "動詞て形＋申し訳ありません。まず相手が困っていることを具体的に挙げて謝ります。「待たせる」は「お待たせして」と言えます。",
        contrastJa: "お待たせして申し訳ありません。／お待ちください。",
        contrastVi: "Xin lỗi vì để đợi và yêu cầu đợi.",
        pitfallVi: "Người khiến khách đợi là mình, tránh 待って申し訳ありません。"
      },
      "～以内に": {
        structureJa:
          "時間の長さ＋以内に＋動作。今から数える長さを示します。時計の時刻を伝えるなら「三時までに」と言います。",
        contrastJa: "一時間以内に電話します。／一時間後に電話します。",
        contrastVi: "Trong vòng một giờ và một giờ sau.",
        pitfallVi: "Không dùng 三時以内に khi hẹn trước ba giờ."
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
      turn(
        partner,
        "たなだけとどいていません。",
        "たなだけとどいていません。",
        "Chỉ còn kệ chưa đến."
      ),
      turn(
        junior,
        "いちにち遅れていて申し訳ありません。",
        "いちにちおくれていてもうしわけありません。",
        "Xin lỗi vì trễ một ngày."
      ),
      turn(partner, "なぜ遅れたんですか。", "なぜおくれたんですか。", "Sao trễ thế?"),
      turn(
        junior,
        "まだりゆうが分かりません。現在の状況をしらべます。",
        "まだりゆうがわかりません。げんざいのじょうきょうをしらべます。",
        "Chưa rõ nguyên nhân. Tôi sẽ tra tình trạng hiện tại."
      ),
      turn(
        partner,
        "にもつはもう店をでましたか。",
        "にもつはもうみせをでましたか。",
        "Hàng rời cửa hàng chưa?"
      ),
      turn(
        junior,
        "はい、きのうの朝にでています。",
        "はい、きのうのあさにでています。",
        "Vâng, đã rời sáng qua."
      ),
      turn(
        partner,
        "では、どこでとまっていますか。",
        "では、どこでとまっていますか。",
        "Vậy đang kẹt ở đâu?"
      ),
      turn(
        junior,
        "いま、はいたつの会社に聞いてみます。",
        "いま、はいたつのかいしゃにきいてみます。",
        "Tôi hỏi bên giao ngay."
      ),
      turn(
        partner,
        "そのあいだ、電話はきってもいいですか。",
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
        exampleJa: "棚の到着を受付で待っています。",
        exampleVi: "Tôi đợi kệ ở lễ tân."
      },
      遅延: {
        collocationJa: "配送の遅延",
        collocationVi: "giao trễ",
        exampleJa: "棚の配送の遅延をお客様に伝えました。",
        exampleVi: "Tôi báo khách việc giao kệ trễ."
      },
      注文品: {
        collocationJa: "注文品の数",
        collocationVi: "số hàng đặt",
        exampleJa: "注文品の棚は全部そろいましたか。",
        exampleVi: "Đã đủ kệ đặt mua chưa?"
      },
      状況: {
        collocationJa: "状況を調べる",
        collocationVi: "tra tình trạng",
        exampleJa: "棚の発送状況を調べてください。",
        exampleVi: "Hãy tra tình trạng gửi kệ."
      },
      確認: {
        collocationJa: "確認を取る",
        collocationVi: "xác nhận",
        exampleJa: "棚の色は店に確認を取ります。",
        exampleVi: "Tôi hỏi cửa hàng xác nhận màu kệ."
      },
      折り返し: {
        collocationJa: "折り返しの電話",
        collocationVi: "cuộc gọi lại",
        exampleJa: "棚の件で折り返しの電話がありました。",
        exampleVi: "Đã có người gọi lại về kệ."
      }
    },
    grammar: {
      "～て申し訳ありません": {
        structureJa:
          "動詞て形＋申し訳ありません。まず相手が困っていることを具体的に挙げて謝ります。「待たせる」は「お待たせして」と言えます。",
        contrastJa: "お待たせして申し訳ありません。／お待ちください。",
        contrastVi: "Xin lỗi vì để đợi và yêu cầu đợi.",
        pitfallVi: "Người khiến khách đợi là mình, tránh 待って申し訳ありません。"
      },
      "～以内に": {
        structureJa:
          "時間の長さ＋以内に＋動作。今から数える長さを示します。時計の時刻を伝えるなら「三時までに」と言います。",
        contrastJa: "一時間以内に電話します。／一時間後に電話します。",
        contrastVi: "Trong vòng một giờ và một giờ sau.",
        pitfallVi: "Không dùng 三時以内に khi hẹn trước ba giờ."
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
        "かんばんはいつきますか。もういちにち遅れています。",
        "かんばんはいつきますか。もういちにちおくれています。",
        "Bao giờ biển hiệu đến? Trễ một ngày rồi."
      ),
      turn(
        junior,
        "申し訳ありません。いま確認しています。",
        "もうしわけありません。いまかくにんしています。",
        "Xin lỗi chị. Tôi đang kiểm tra."
      ),
      turn(
        partner,
        "あとどのくらいまてばいいですか。",
        "あとどのくらいまてばいいですか。",
        "Tôi còn phải chờ bao lâu?"
      ),
      turn(
        junior,
        "いちじかんいないにご連絡します。",
        "いちじかんいないにごれんらくします。",
        "Tôi sẽ liên hệ trong vòng một giờ."
      ),
      turn(
        partner,
        "いちじかんでとどくんですか。",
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
        "では、まだとどく時間は分からないんですね。",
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
        "店の電話におねがいします。",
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
        exampleJa: "看板の到着を受付で待っています。",
        exampleVi: "Tôi đợi biển hiệu ở lễ tân."
      },
      遅延: {
        collocationJa: "配送の遅延",
        collocationVi: "giao trễ",
        exampleJa: "看板の配送の遅延をお客様に伝えました。",
        exampleVi: "Tôi báo khách việc giao biển hiệu trễ."
      },
      注文品: {
        collocationJa: "注文品の数",
        collocationVi: "số hàng đặt",
        exampleJa: "注文品の看板は全部そろいましたか。",
        exampleVi: "Đã đủ biển hiệu đặt mua chưa?"
      },
      状況: {
        collocationJa: "状況を調べる",
        collocationVi: "tra tình trạng",
        exampleJa: "看板の発送状況を調べてください。",
        exampleVi: "Hãy tra tình trạng gửi biển hiệu."
      },
      確認: {
        collocationJa: "確認を取る",
        collocationVi: "xác nhận",
        exampleJa: "看板の色は店に確認を取ります。",
        exampleVi: "Tôi hỏi cửa hàng xác nhận màu biển hiệu."
      },
      折り返し: {
        collocationJa: "折り返しの電話",
        collocationVi: "cuộc gọi lại",
        exampleJa: "看板の件で折り返しの電話がありました。",
        exampleVi: "Đã có người gọi lại về biển hiệu."
      }
    },
    grammar: {
      "～て申し訳ありません": {
        structureJa:
          "動詞て形＋申し訳ありません。まず相手が困っていることを具体的に挙げて謝ります。「待たせる」は「お待たせして」と言えます。",
        contrastJa: "お待たせして申し訳ありません。／お待ちください。",
        contrastVi: "Xin lỗi vì để đợi và yêu cầu đợi.",
        pitfallVi: "Người khiến khách đợi là mình, tránh 待って申し訳ありません。"
      },
      "～以内に": {
        structureJa:
          "時間の長さ＋以内に＋動作。今から数える長さを示します。時計の時刻を伝えるなら「三時までに」と言います。",
        contrastJa: "一時間以内に電話します。／一時間後に電話します。",
        contrastVi: "Trong vòng một giờ và một giờ sau.",
        pitfallVi: "Không dùng 三時以内に khi hẹn trước ba giờ."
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
        "せいふくがきのうとどきませんでした。きょうは昼にうけとれません。",
        "せいふくがきのうとどきませんでした。きょうはひるにうけとれません。",
        "Đồng phục hôm qua không tới. Trưa nay tôi không nhận được."
      ),
      turn(
        junior,
        "ごふべんをおかけして申し訳ありません。ご希望の時間を伺います。",
        "ごふべんをおかけしてもうしわけありません。ごきぼうのじかんをうかがいます。",
        "Xin lỗi vì bất tiện. Xin hỏi giờ chị muốn nhận."
      ),
      turn(
        partner,
        "きょうのゆうがたがいいです。",
        "きょうのゆうがたがいいです。",
        "Chiều tối nay thì tốt."
      ),
      turn(
        junior,
        "ごじからろくじのあいだですか。",
        "ごじからろくじのあいだですか。",
        "Khoảng năm đến sáu giờ ạ?"
      ),
      turn(
        partner,
        "はい、ろくじには店をしめます。",
        "はい、ろくじにはみせをしめます。",
        "Vâng, sáu giờ tôi đóng cửa."
      ),
      turn(
        junior,
        "では、ごじごろで相談してみます。",
        "では、ごじごろでそうだんしてみます。",
        "Vậy tôi hỏi xem khoảng năm giờ được không."
      ),
      turn(
        partner,
        "むりなら、あすの朝でもいいです。",
        "むりなら、あすのあさでもいいです。",
        "Không được thì sáng mai cũng được."
      ),
      turn(
        junior,
        "あすなら、なんじからでしょうか。",
        "あすなら、なんじからでしょうか。",
        "Nếu mai thì từ mấy giờ ạ?"
      ),
      turn(partner, "くじからです。", "くじからです。", "Từ chín giờ."),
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
        exampleJa: "制服の到着を受付で待っています。",
        exampleVi: "Tôi đợi đồng phục ở lễ tân."
      },
      遅延: {
        collocationJa: "配送の遅延",
        collocationVi: "giao trễ",
        exampleJa: "制服の配送の遅延をお客様に伝えました。",
        exampleVi: "Tôi báo khách việc giao đồng phục trễ."
      },
      注文品: {
        collocationJa: "注文品の数",
        collocationVi: "số hàng đặt",
        exampleJa: "注文品の制服は全部そろいましたか。",
        exampleVi: "Đã đủ đồng phục đặt mua chưa?"
      },
      状況: {
        collocationJa: "状況を調べる",
        collocationVi: "tra tình trạng",
        exampleJa: "制服の発送状況を調べてください。",
        exampleVi: "Hãy tra tình trạng gửi đồng phục."
      },
      確認: {
        collocationJa: "確認を取る",
        collocationVi: "xác nhận",
        exampleJa: "制服の色は店に確認を取ります。",
        exampleVi: "Tôi hỏi cửa hàng xác nhận màu đồng phục."
      },
      折り返し: {
        collocationJa: "折り返しの電話",
        collocationVi: "cuộc gọi lại",
        exampleJa: "制服の件で折り返しの電話がありました。",
        exampleVi: "Đã có người gọi lại về đồng phục."
      }
    },
    grammar: {
      "～て申し訳ありません": {
        structureJa:
          "動詞て形＋申し訳ありません。まず相手が困っていることを具体的に挙げて謝ります。「待たせる」は「お待たせして」と言えます。",
        contrastJa: "お待たせして申し訳ありません。／お待ちください。",
        contrastVi: "Xin lỗi vì để đợi và yêu cầu đợi.",
        pitfallVi: "Người khiến khách đợi là mình, tránh 待って申し訳ありません。"
      },
      "～以内に": {
        structureJa:
          "時間の長さ＋以内に＋動作。今から数える長さを示します。時計の時刻を伝えるなら「三時までに」と言います。",
        contrastJa: "一時間以内に電話します。／一時間後に電話します。",
        contrastVi: "Trong vòng một giờ và một giờ sau.",
        pitfallVi: "Không dùng 三時以内に khi hẹn trước ba giờ."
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
        "とけいがまだです。きのうのやくそくでしたよね。",
        "とけいがまだです。きのうのやくそくでしたよね。",
        "Đồng hồ chưa tới. Đã hẹn hôm qua mà."
      ),
      turn(
        junior,
        "はい、おくれて申し訳ありません。ばんごうを伺えますか。",
        "はい、おくれてもうしわけありません。ばんごうをうかがえますか。",
        "Vâng, xin lỗi vì trễ. Xin hỏi mã đơn?"
      ),
      turn(partner, "さん、に、ご、です。", "さん、に、ご、です。", "Ba, hai, năm."),
      turn(
        junior,
        "さん、に、ご、ですね。すぐに状況をしらべます。",
        "さん、に、ご、ですね。すぐにじょうきょうをしらべます。",
        "Ba, hai, năm nhỉ. Tôi tra ngay."
      ),
      turn(partner, "午後には店をでます。", "ごごにはみせをでます。", "Chiều tôi rời cửa hàng."),
      turn(
        junior,
        "いつまでならうけとれますか。",
        "いつまでならうけとれますか。",
        "Chị nhận được đến mấy giờ?"
      ),
      turn(
        partner,
        "昼までです。まにあいますか。",
        "ひるまでです。まにあいますか。",
        "Đến trưa. Kịp không?"
      ),
      turn(
        junior,
        "いまはまだおやくそくできません。",
        "いまはまだおやくそくできません。",
        "Giờ tôi chưa thể hứa."
      ),
      turn(
        partner,
        "では、いつへんじをもらえますか。",
        "では、いつへんじをもらえますか。",
        "Thế bao giờ tôi nhận trả lời?"
      ),
      turn(
        junior,
        "いちじかんいないに私からお電話します。",
        "いちじかんいないにわたしからおでんわします。",
        "Tôi sẽ gọi trong một giờ."
      )
    ],
    vocabulary: {
      到着: {
        collocationJa: "到着を待つ",
        collocationVi: "đợi hàng đến",
        exampleJa: "時計の到着を受付で待っています。",
        exampleVi: "Tôi đợi đồng hồ ở lễ tân."
      },
      遅延: {
        collocationJa: "配送の遅延",
        collocationVi: "giao trễ",
        exampleJa: "時計の配送の遅延をお客様に伝えました。",
        exampleVi: "Tôi báo khách việc giao đồng hồ trễ."
      },
      注文品: {
        collocationJa: "注文品の数",
        collocationVi: "số hàng đặt",
        exampleJa: "注文品の時計は全部そろいましたか。",
        exampleVi: "Đã đủ đồng hồ đặt mua chưa?"
      },
      状況: {
        collocationJa: "状況を調べる",
        collocationVi: "tra tình trạng",
        exampleJa: "時計の発送状況を調べてください。",
        exampleVi: "Hãy tra tình trạng gửi đồng hồ."
      },
      確認: {
        collocationJa: "確認を取る",
        collocationVi: "xác nhận",
        exampleJa: "時計の色は店に確認を取ります。",
        exampleVi: "Tôi hỏi cửa hàng xác nhận màu đồng hồ."
      },
      折り返し: {
        collocationJa: "折り返しの電話",
        collocationVi: "cuộc gọi lại",
        exampleJa: "時計の件で折り返しの電話がありました。",
        exampleVi: "Đã có người gọi lại về đồng hồ."
      }
    },
    grammar: {
      "～て申し訳ありません": {
        structureJa:
          "動詞て形＋申し訳ありません。まず相手が困っていることを具体的に挙げて謝ります。「待たせる」は「お待たせして」と言えます。",
        contrastJa: "お待たせして申し訳ありません。／お待ちください。",
        contrastVi: "Xin lỗi vì để đợi và yêu cầu đợi.",
        pitfallVi: "Người khiến khách đợi là mình, tránh 待って申し訳ありません。"
      },
      "～以内に": {
        structureJa:
          "時間の長さ＋以内に＋動作。今から数える長さを示します。時計の時刻を伝えるなら「三時までに」と言います。",
        contrastJa: "一時間以内に電話します。／一時間後に電話します。",
        contrastVi: "Trong vòng một giờ và một giờ sau.",
        pitfallVi: "Không dùng 三時以内に khi hẹn trước ba giờ."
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
        "きのうのライトの件です。まだだれからも連絡がありません。",
        "きのうのライトのけんです。まだだれからもれんらくがありません。",
        "Về đèn hôm qua. Vẫn chưa ai báo tôi."
      ),
      turn(
        junior,
        "おまちいただいて申し訳ありません。あおいどうさまですね。",
        "おまちいただいてもうしわけありません。あおいどうさまですね。",
        "Xin lỗi đã để chị đợi. Aoi-do phải không ạ?"
      ),
      turn(
        partner,
        "はい、ちゅうもんはご、ご、いち、です。",
        "はい、ちゅうもんはご、ご、いち、です。",
        "Vâng, mã năm, năm, một."
      ),
      turn(
        junior,
        "確認しました。いま、はいそうの会社からへんじをまっています。",
        "かくにんしました。いま、はいそうのかいしゃからへんじをまっています。",
        "Đã xác nhận. Hiện đang chờ bên giao trả lời."
      ),
      turn(
        partner,
        "きょうのごごに使いたいんです。",
        "きょうのごごにつかいたいんです。",
        "Chiều nay tôi cần dùng."
      ),
      turn(
        junior,
        "ご希望はなんじでしょうか。",
        "ごきぼうはなんじでしょうか。",
        "Chị muốn mấy giờ ạ?"
      ),
      turn(
        partner,
        "にじです。だめならほかをさがします。",
        "にじです。だめならほかをさがします。",
        "Hai giờ. Không được tôi tìm chỗ khác."
      ),
      turn(
        junior,
        "では、じゅっぷんいないにとちゅうの状況もおしらせします。",
        "では、じゅっぷんいないにとちゅうのじょうきょうもおしらせします。",
        "Vậy trong mười phút tôi báo cả tiến độ."
      ),
      turn(
        partner,
        "へんじがなくても電話をくださいね。",
        "へんじがなくてもでんわをくださいね。",
        "Chưa có trả lời cũng gọi nhé."
      ),
      turn(
        junior,
        "はい、私がかならずおかけします。",
        "はい、わたしがかならずおかけします。",
        "Vâng, tôi nhất định sẽ gọi."
      )
    ],
    vocabulary: {
      到着: {
        collocationJa: "到着を待つ",
        collocationVi: "đợi hàng đến",
        exampleJa: "照明器具の到着を受付で待っています。",
        exampleVi: "Tôi đợi đèn ở lễ tân."
      },
      遅延: {
        collocationJa: "配送の遅延",
        collocationVi: "giao trễ",
        exampleJa: "照明器具の配送の遅延をお客様に伝えました。",
        exampleVi: "Tôi báo khách việc giao đèn trễ."
      },
      注文品: {
        collocationJa: "注文品の数",
        collocationVi: "số hàng đặt",
        exampleJa: "注文品の照明器具は全部そろいましたか。",
        exampleVi: "Đã đủ đèn đặt mua chưa?"
      },
      状況: {
        collocationJa: "状況を調べる",
        collocationVi: "tra tình trạng",
        exampleJa: "照明器具の発送状況を調べてください。",
        exampleVi: "Hãy tra tình trạng gửi đèn."
      },
      確認: {
        collocationJa: "確認を取る",
        collocationVi: "xác nhận",
        exampleJa: "照明器具の色は店に確認を取ります。",
        exampleVi: "Tôi hỏi cửa hàng xác nhận màu đèn."
      },
      折り返し: {
        collocationJa: "折り返しの電話",
        collocationVi: "cuộc gọi lại",
        exampleJa: "照明器具の件で折り返しの電話がありました。",
        exampleVi: "Đã có người gọi lại về đèn."
      }
    },
    grammar: {
      "～て申し訳ありません": {
        structureJa:
          "動詞て形＋申し訳ありません。まず相手が困っていることを具体的に挙げて謝ります。「待たせる」は「お待たせして」と言えます。",
        contrastJa: "お待たせして申し訳ありません。／お待ちください。",
        contrastVi: "Xin lỗi vì để đợi và yêu cầu đợi.",
        pitfallVi: "Người khiến khách đợi là mình, tránh 待って申し訳ありません。"
      },
      "～以内に": {
        structureJa:
          "時間の長さ＋以内に＋動作。今から数える長さを示します。時計の時刻を伝えるなら「三時までに」と言います。",
        contrastJa: "一時間以内に電話します。／一時間後に電話します。",
        contrastVi: "Trong vòng một giờ và một giờ sau.",
        pitfallVi: "Không dùng 三時以内に khi hẹn trước ba giờ."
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
