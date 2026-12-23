import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";

// J5 week 10, by slug.
// Lan stands at the reception desk. Every visitor is another person with another
// wish; the last ones wait because Tanaka is late. To a visitor she says 田中.

const newHire: PilotSpeaker = {
  speakerJa: "新入社員",
  speakerVi: "Nhân viên mới",
  voice: "female"
};
const customer: PilotSpeaker = { speakerJa: "お客様", speakerVi: "Khách hàng", voice: "male" };

export const J5_W10: Readonly<Record<string, PilotLesson>> = {
  // Mr Suzuki comes for three o'clock.
  "j5-w10-l01": {
    dialogue: [
      turn(
        newHire,
        "いらっしゃいませ。こんにちは。",
        "いらっしゃいませ。こんにちは。",
        "Xin chào quý khách."
      ),
      turn(
        customer,
        "こんにちは。三時に予約した鈴木です。",
        "こんにちは。さんじによやくしたすずきです。",
        "Xin chào. Tôi là Suzuki, đã đặt hẹn lúc 3 giờ."
      ),
      turn(
        newHire,
        "鈴木様ですね。お待ちしていました。",
        "すずきさまですね。おまちしていました。",
        "Anh Suzuki ạ. Chúng tôi đang chờ anh."
      ),
      turn(
        customer,
        "田中さんと約束があります。",
        "たなかさんとやくそくがあります。",
        "Tôi có hẹn với anh Tanaka."
      ),
      turn(
        newHire,
        "はい。田中を呼びます。こちらの席へどうぞ。",
        "はい。たなかをよびます。こちらのせきへどうぞ。",
        "Vâng. Tôi sẽ gọi Tanaka. Mời anh ngồi ở đây ạ."
      ),
      turn(
        customer,
        "ありがとうございます。新しいうけつけですね。",
        "ありがとうございます。あたらしいうけつけですね。",
        "Cảm ơn bạn. Quầy lễ tân mới nhỉ."
      ),
      turn(
        newHire,
        "はい、先月からあたらしくなりました。お茶はいかがですか。",
        "はい、せんげつからあたらしくなりました。おちゃはいかがですか。",
        "Vâng, quầy mới từ tháng trước ạ. Anh dùng trà không ạ?"
      ),
      turn(
        customer,
        "お願いします。外は寒いですね。",
        "おねがいします。そとはさむいですね。",
        "Cho tôi xin. Ngoài trời lạnh nhỉ."
      ),
      turn(
        newHire,
        "本当に寒いですね。どうぞ、温かいお茶です。",
        "ほんとうにさむいですね。どうぞ、あたたかいおちゃです。",
        "Đúng là lạnh thật ạ. Mời anh, trà nóng ạ."
      ),
      turn(
        customer,
        "ああ、ありがとうございます。",
        "ああ、ありがとうございます。",
        "À, cảm ơn bạn."
      )
    ],
    vocabulary: {
      お客様: {
        collocationJa: "お客様を迎える",
        collocationVi: "đón khách",
        exampleJa: "三時にお客様が来ました。",
        exampleVi: "Khách đã đến lúc 3 giờ."
      },
      受付: {
        collocationJa: "受付に立つ",
        collocationVi: "đứng ở quầy lễ tân",
        exampleJa: "受付は一階にあります。",
        exampleVi: "Quầy lễ tân ở tầng một."
      },
      約束: {
        collocationJa: "三時の約束",
        collocationVi: "cuộc hẹn lúc 3 giờ",
        exampleJa: "鈴木様は田中と約束があります。",
        exampleVi: "Anh Suzuki có hẹn với Tanaka."
      },
      担当: {
        collocationJa: "受付の担当",
        collocationVi: "người phụ trách lễ tân",
        exampleJa: "今日の受付の担当はわたしです。",
        exampleVi: "Hôm nay tôi phụ trách lễ tân."
      },
      待つ: {
        collocationJa: "お客様を待つ",
        collocationVi: "chờ khách",
        exampleJa: "受付でお客様を待っています。",
        exampleVi: "Tôi đang chờ khách ở quầy lễ tân."
      },
      申し訳ありません: {
        collocationJa: "本当に申し訳ありません",
        collocationVi: "thành thật xin lỗi",
        exampleJa: "申し訳ありません。今、席がいっぱいです。",
        exampleVi: "Thành thật xin lỗi. Hiện đã hết chỗ ngồi."
      }
    },
    grammar: {
      "～でございます": {
        structureJa: "［名詞］＋でございます。　例：こちらが受付でございます。",
        contrastJa: "受付です。／受付でございます。",
        contrastVi: "Hai câu cùng nghĩa. Câu sau trang trọng hơn, nói với khách.",
        pitfallVi:
          "「いらっしゃいませ」 không cần khách đáp lại. Đừng chờ khách trả lời rồi mới nói tiếp."
      },
      "～を呼びます": {
        structureJa: "［人］＋を呼びます。　例：受付の人を呼びます。",
        contrastJa: "田中を呼びます。／田中さんを呼びます。",
        contrastVi: "Trước mặt khách, gọi đồng nghiệp là 田中, không có さん.",
        pitfallVi: "呼びます dùng を cho người được gọi: 「田中に呼びます」 là sai."
      }
    },
    productionTasks: [
      {
        promptJa: "お客様が受付に来ました。最初の挨拶をして、席をすすめてください。",
        promptVi: "Khách đến quầy lễ tân. Hãy chào và mời ngồi.",
        modelJa: "いらっしゃいませ。どうぞ、こちらの席へ。",
        modelVi: "Xin chào quý khách. Mời quý khách ngồi ở đây ạ."
      },
      {
        promptJa: "お客様が「二時に予約した山本です」と言いました。答えてください。",
        promptVi: 'Khách nói: "Tôi là Yamamoto, đã đặt hẹn lúc 2 giờ". Hãy đáp lại.',
        modelJa: "山本様ですね。お待ちしていました。",
        modelVi: "Anh Yamamoto ạ. Chúng tôi đang chờ anh."
      }
    ]
  },
  // A visitor does not say who he is.
  "j5-w10-l02": {
    dialogue: [
      turn(
        customer,
        "すみません。営業部はこちらですか。",
        "すみません。えいぎょうぶはこちらですか。",
        "Xin lỗi. Phòng kinh doanh ở đây phải không?"
      ),
      turn(
        newHire,
        "いらっしゃいませ。はい、営業部のうけつけでございます。",
        "いらっしゃいませ。はい、えいぎょうぶのうけつけでございます。",
        "Xin chào quý khách. Vâng, đây là quầy lễ tân của phòng kinh doanh ạ."
      ),
      turn(
        customer,
        "佐藤さんに会いたいです。",
        "さとうさんにあいたいです。",
        "Tôi muốn gặp anh Sato."
      ),
      turn(
        newHire,
        "佐藤ですね。お名前をお願いします。",
        "さとうですね。おなまえをおねがいします。",
        "Gặp Sato ạ. Xin anh cho biết tên ạ."
      ),
      turn(
        customer,
        "みどり電気の石川です。",
        "みどりでんきのいしかわです。",
        "Tôi là Ishikawa ở công ty điện Midori."
      ),
      turn(
        newHire,
        "みどり電気の石川様ですね。お約束は何時ですか。",
        "みどりでんきのいしかわさまですね。おやくそくはなんじですか。",
        "Anh Ishikawa ở công ty điện Midori ạ. Anh hẹn lúc mấy giờ ạ?"
      ),
      turn(
        customer,
        "約束はありません。近くに来ましたから、挨拶だけです。",
        "やくそくはありません。ちかくにきましたから、あいさつだけです。",
        "Tôi không có hẹn. Tôi có việc gần đây nên ghé chào thôi."
      ),
      turn(
        newHire,
        "ありがとうございます。佐藤に電話します。",
        "ありがとうございます。さとうにでんわします。",
        "Xin cảm ơn anh. Tôi sẽ gọi điện cho Sato."
      ),
      turn(
        customer,
        "忙しい時は、大丈夫です。",
        "いそがしいときは、だいじょうぶです。",
        "Nếu anh ấy bận thì thôi cũng được."
      ),
      turn(
        newHire,
        "今、席にいます。すぐ来ますから、こちらへどうぞ。",
        "いま、せきにいます。すぐきますから、こちらへどうぞ。",
        "Sato đang ở chỗ ạ. Sato sẽ ra ngay, mời anh vào đây ạ."
      )
    ],
    vocabulary: {
      お客様: {
        collocationJa: "お客様の名前",
        collocationVi: "tên khách",
        exampleJa: "お客様のお名前をもう一度確認しました。",
        exampleVi: "Tôi đã xác nhận lại tên khách một lần nữa."
      },
      受付: {
        collocationJa: "営業部の受付",
        collocationVi: "lễ tân phòng kinh doanh",
        exampleJa: "受付でお客様の名前を聞きます。",
        exampleVi: "Ở quầy lễ tân, tôi hỏi tên khách."
      },
      約束: {
        collocationJa: "約束がない",
        collocationVi: "không có hẹn",
        exampleJa: "約束がないお客様も来ます。",
        exampleVi: "Cũng có khách đến mà không hẹn trước."
      },
      担当: {
        collocationJa: "注文の担当",
        collocationVi: "phụ trách đơn hàng",
        exampleJa: "石川様の担当は佐藤です。",
        exampleVi: "Người phụ trách anh Ishikawa là Sato."
      },
      待つ: {
        collocationJa: "席で待つ",
        collocationVi: "chờ ở chỗ ngồi",
        exampleJa: "佐藤が来るまで、こちらで待ってください。",
        exampleVi: "Xin anh chờ ở đây đến khi Sato ra."
      },
      申し訳ありません: {
        collocationJa: "申し訳ありませんが、～",
        collocationVi: "xin lỗi, nhưng…",
        exampleJa: "申し訳ありませんが、お名前をお願いします。",
        exampleVi: "Xin lỗi, xin anh cho biết tên ạ."
      }
    },
    grammar: {
      "～でございます": {
        structureJa: "はい、［名詞］＋でございます。　例：はい、三階でございます。",
        contrastJa: "三階でございます。／三階にございます。",
        contrastVi:
          'Câu đầu thay cho です: "là tầng ba". Câu sau thay cho あります: "có ở tầng ba".',
        pitfallVi:
          "Không dùng でございます cho tên khách: 「石川様でございますか」 nghe sai kính ngữ. Nói 「石川様ですね」."
      },
      "～を呼びます": {
        structureJa: "［人］＋を呼びます。すぐ来ます。　例：木村を呼びます。すぐ来ます。",
        contrastJa: "佐藤を呼びます。／佐藤に電話します。",
        contrastVi: "Câu đầu dùng を, câu sau dùng に. Cả hai đều cho khách biết bạn đang làm gì.",
        pitfallVi: "Đừng nói 「佐藤さんが来ます」 với khách. Bỏ さん khi nhắc người công ty mình."
      }
    },
    productionTasks: [
      {
        promptJa:
          "お客様が「田中さんに会いたいです」と言いました。名前がわかりません。聞いてください。",
        promptVi: "Khách muốn gặp anh Tanaka nhưng chưa nói tên. Hãy hỏi.",
        modelJa: "はい、田中ですね。申し訳ありませんが、お名前をお願いします。",
        modelVi: "Vâng, gặp Tanaka ạ. Xin lỗi, xin anh cho biết tên ạ."
      },
      {
        promptJa:
          "お客様が「さくら商事の山田です」と言いました。名前を確認して、約束の時間を聞いてください。",
        promptVi: 'Khách nói: "Tôi là Yamada ở công ty Sakura". Hãy xác nhận tên và hỏi giờ hẹn.',
        modelJa: "さくら商事の山田様ですね。お約束は何時ですか。",
        modelVi: "Anh Yamada ở công ty Sakura ạ. Anh hẹn lúc mấy giờ ạ?"
      }
    ]
  },
  // A visitor has come for a sample; Lan has to look for it.
  "j5-w10-l03": {
    dialogue: [
      turn(
        customer,
        "こんにちは。見本を取りに来ました。中村です。",
        "こんにちは。みほんをとりにきました。なかむらです。",
        "Xin chào. Tôi đến lấy hàng mẫu. Tôi là Nakamura."
      ),
      turn(
        newHire,
        "いらっしゃいませ、中村様。見本でございますね。",
        "いらっしゃいませ、なかむらさま。みほんでございますね。",
        "Xin chào anh Nakamura. Hàng mẫu ạ."
      ),
      turn(
        customer,
        "はい。昨日、電話で約束しました。",
        "はい。きのう、でんわでやくそくしました。",
        "Vâng. Hôm qua tôi đã hẹn qua điện thoại."
      ),
      turn(
        newHire,
        "ありがとうございます。確認します。少々お待ちください。",
        "ありがとうございます。かくにんします。しょうしょうおまちください。",
        "Xin cảm ơn anh. Tôi kiểm tra ngay. Xin anh chờ một chút."
      ),
      turn(
        customer,
        "はい、わかりました。ここで待ちます。",
        "はい、わかりました。ここでまちます。",
        "Vâng, được. Tôi chờ ở đây."
      ),
      turn(
        newHire,
        "お待たせしました。こちらの箱でございます。",
        "おまたせしました。こちらのはこでございます。",
        "Cảm ơn anh đã chờ. Là hộp này ạ."
      ),
      turn(
        customer,
        "中を見てもいいですか。",
        "なかをみてもいいですか。",
        "Tôi xem bên trong được không?"
      ),
      turn(
        newHire,
        "はい、どうぞ。三つ入っています。",
        "はい、どうぞ。みっつはいっています。",
        "Vâng, mời anh. Bên trong có ba cái ạ."
      ),
      turn(
        customer,
        "三つですね。ありがとうございます。",
        "みっつですね。ありがとうございます。",
        "Ba cái nhỉ. Cảm ơn bạn."
      ),
      turn(
        newHire,
        "袋を持ってきます。もう少しお待ちください。",
        "ふくろをもってきます。もうすこしおまちください。",
        "Tôi đi lấy túi ạ. Xin anh chờ thêm một chút."
      )
    ],
    vocabulary: {
      お客様: {
        collocationJa: "お客様の見本",
        collocationVi: "hàng mẫu của khách",
        exampleJa: "お客様に箱を渡しました。",
        exampleVi: "Tôi đã đưa hộp cho khách."
      },
      受付: {
        collocationJa: "受付で渡す",
        collocationVi: "đưa ở quầy lễ tân",
        exampleJa: "見本は受付の棚にあります。",
        exampleVi: "Hàng mẫu ở trên kệ của quầy lễ tân."
      },
      約束: {
        collocationJa: "電話の約束",
        collocationVi: "hẹn qua điện thoại",
        exampleJa: "昨日の約束をノートで確認しました。",
        exampleVi: "Tôi đã kiểm tra cuộc hẹn hôm qua trong sổ."
      },
      担当: {
        collocationJa: "見本の担当",
        collocationVi: "phụ trách hàng mẫu",
        exampleJa: "見本の担当は木村です。",
        exampleVi: "Kimura phụ trách hàng mẫu."
      },
      待つ: {
        collocationJa: "少し待つ",
        collocationVi: "chờ một chút",
        exampleJa: "お客様は二分だけ待ちました。",
        exampleVi: "Khách chỉ chờ 2 phút."
      },
      申し訳ありません: {
        collocationJa: "箱がなくて申し訳ありません",
        collocationVi: "xin lỗi vì không có hộp",
        exampleJa: "申し訳ありません。見本は明日来ます。",
        exampleVi: "Thành thật xin lỗi. Ngày mai mới có hàng mẫu."
      }
    },
    grammar: {
      "～でございます": {
        structureJa: "こちらの［名詞］＋でございます。　例：こちらの部屋でございます。",
        contrastJa: "こちらでございます。／これです。",
        contrastVi: "Câu đầu dùng khi đưa hay chỉ cho khách. Câu sau dùng với đồng nghiệp.",
        pitfallVi:
          "「少々お待ちください」 chỉ nói khi bạn sẽ làm gì đó. Nói rồi đứng yên sẽ làm khách khó chịu."
      },
      "～を呼びます": {
        structureJa: "［名詞］の人＋を呼びます。　例：倉庫の人を呼びます。",
        contrastJa: "係の人を呼びます。／見本を持ってきます。",
        contrastVi: "呼びます chỉ dùng cho người (hoặc xe). Với đồ vật dùng 持ってきます.",
        pitfallVi:
          'Người Việt hay nói 「見本を呼びます」 theo nghĩa "gọi hàng". Sai, hãy dùng 持ってきます.'
      }
    },
    productionTasks: [
      {
        promptJa: "お客様がカタログをほしいです。後ろの部屋にあります。お客様に言ってください。",
        promptVi: "Khách muốn lấy catalogue, nó ở phòng phía sau. Hãy nói với khách.",
        modelJa: "カタログでございますね。持ってきます。少々お待ちください。",
        modelVi: "Catalogue ạ. Tôi đi lấy ngay. Xin quý khách chờ một chút."
      },
      {
        promptJa: "カタログを持って、お客様の所に戻りました。何と言いますか。",
        promptVi: "Bạn mang catalogue quay lại chỗ khách. Bạn nói gì?",
        modelJa: "お待たせしました。こちらのカタログでございます。",
        modelVi: "Cảm ơn quý khách đã chờ. Catalogue đây ạ."
      }
    ]
  },
  // A question Lan cannot answer. The dialogue spells 担当者 in kana because it
  // has no shared reading yet; the target sentence is in a model answer.
  "j5-w10-l04": {
    dialogue: [
      turn(
        customer,
        "すみません、この机の値段を知りたいです。",
        "すみません、このつくえのねだんをしりたいです。",
        "Xin lỗi, tôi muốn biết giá cái bàn này."
      ),
      turn(
        newHire,
        "いらっしゃいませ。こちらの机でございますね。",
        "いらっしゃいませ。こちらのつくえでございますね。",
        "Xin chào quý khách. Cái bàn này ạ."
      ),
      turn(
        customer,
        "はい。二十台、買いたいです。やすくなりますか。",
        "はい。にじゅうだい、かいたいです。やすくなりますか。",
        "Vâng. Tôi muốn mua 20 cái. Có giảm giá không?"
      ),
      turn(
        newHire,
        "二十台ですね。ありがとうございます。たんとうしゃを呼びます。",
        "にじゅうだいですね。ありがとうございます。たんとうしゃをよびます。",
        "20 cái ạ. Xin cảm ơn quý khách. Tôi sẽ gọi người phụ trách."
      ),
      turn(
        customer,
        "ありがとうございます。時間がかかりますか。",
        "ありがとうございます。じかんがかかりますか。",
        "Cảm ơn bạn. Có lâu không?"
      ),
      turn(
        newHire,
        "いいえ、5分で来ます。お名前をお願いします。",
        "いいえ、ごふんできます。おなまえをおねがいします。",
        "Không ạ, 5 phút nữa sẽ đến. Xin quý khách cho biết tên ạ."
      ),
      turn(
        customer,
        "小川です。昨日、メールも送りました。",
        "おがわです。きのう、メールもおくりました。",
        "Tôi là Ogawa. Hôm qua tôi cũng đã gửi email."
      ),
      turn(
        newHire,
        "小川様ですね。担当は高橋でございます。すぐ呼びます。",
        "おがわさまですね。たんとうはたかはしでございます。すぐよびます。",
        "Anh Ogawa ạ. Người phụ trách là Takahashi. Tôi gọi ngay ạ."
      ),
      turn(
        customer,
        "では、ここで机を見ています。",
        "では、ここでつくえをみています。",
        "Vậy tôi xem bàn ở đây."
      ),
      turn(
        newHire,
        "はい、どうぞ。小川様のことを、高橋に伝えます。",
        "はい、どうぞ。おがわさまのことを、たかはしにつたえます。",
        "Vâng, mời anh. Tôi sẽ báo với Takahashi về anh Ogawa ạ."
      )
    ],
    vocabulary: {
      お客様: {
        collocationJa: "お客様の質問",
        collocationVi: "câu hỏi của khách",
        exampleJa: "お客様の質問は値段についてです。",
        exampleVi: "Câu hỏi của khách là về giá."
      },
      受付: {
        collocationJa: "受付の電話",
        collocationVi: "điện thoại ở quầy lễ tân",
        exampleJa: "受付から高橋さんに電話しました。",
        exampleVi: "Từ quầy lễ tân, tôi đã gọi cho anh Takahashi."
      },
      約束: {
        collocationJa: "五分の約束",
        collocationVi: "hẹn 5 phút",
        exampleJa: "「五分で来ます」と約束しました。",
        exampleVi: 'Tôi đã hẹn "5 phút nữa sẽ đến".'
      },
      担当: {
        collocationJa: "値段の担当",
        collocationVi: "phụ trách giá cả",
        exampleJa: "値段は担当の人が説明します。",
        exampleVi: "Giá cả thì người phụ trách sẽ giải thích."
      },
      待つ: {
        collocationJa: "担当の人を待つ",
        collocationVi: "chờ người phụ trách",
        exampleJa: "お客様は机を見て待っています。",
        exampleVi: "Khách vừa xem bàn vừa chờ."
      },
      申し訳ありません: {
        collocationJa: "わからなくて申し訳ありません",
        collocationVi: "xin lỗi vì không rõ",
        exampleJa: "申し訳ありません。値段はわたしにはわかりません。",
        exampleVi: "Thành thật xin lỗi. Tôi không rõ giá ạ."
      }
    },
    grammar: {
      "～でございます": {
        structureJa: "［担当］は［名前］＋でございます。　例：担当は佐藤でございます。",
        contrastJa: "高橋でございます。／高橋様でございます。",
        contrastVi: "Nói về người công ty mình không thêm 様. 様 chỉ dành cho khách.",
        pitfallVi:
          "でございます đã là dạng trang trọng của です. Đừng ghép cả hai thành 「高橋ですでございます」."
      },
      "～を呼びます": {
        structureJa: "担当者を呼びます。　［役割］＋を呼びます。　例：係の者を呼びます。",
        contrastJa: "担当者を呼びます。／担当者が呼びます。",
        contrastVi:
          "を: tôi gọi người phụ trách. が: người phụ trách gọi (ai đó). Một trợ từ đổi hẳn nghĩa.",
        pitfallVi:
          "Đừng nói 「わかりません」 rồi thôi. Nói tiếp 「担当者を呼びます」 để khách biết yêu cầu đang được xử lý."
      }
    },
    productionTasks: [
      {
        promptJa: "お客様がコピー機について質問しました。あなたはわかりません。何と言いますか。",
        promptVi: "Khách hỏi về máy photo mà bạn không rõ. Bạn nói gì?",
        modelJa: "申し訳ありません。担当者を呼びます。少々お待ちください。",
        modelVi: "Thành thật xin lỗi. Tôi sẽ gọi người phụ trách. Xin quý khách chờ một chút."
      },
      {
        promptJa: "担当の佐藤さんに電話してください。お客様は小川様、質問は値段です。",
        promptVi: "Hãy gọi cho anh Sato phụ trách: khách là anh Ogawa, câu hỏi về giá.",
        modelJa: "佐藤さん、受付です。小川様から値段について質問があります。来てもらえますか。",
        modelVi:
          "Anh Sato ơi, quầy lễ tân đây ạ. Anh Ogawa có câu hỏi về giá. Anh ra giúp em được không ạ?"
      }
    ]
  },
  // Ten minutes late: Lan apologises for the wait and gives a time.
  "j5-w10-l05": {
    dialogue: [
      turn(
        customer,
        "あの、田中さんはまだですか。",
        "あの、たなかさんはまだですか。",
        "Xin hỏi, anh Tanaka chưa đến à?"
      ),
      turn(
        newHire,
        "お待たせして、申し訳ありません。",
        "おまたせして、もうしわけありません。",
        "Xin lỗi vì đã để quý khách chờ."
      ),
      turn(
        customer,
        "約束は二時です。もう2時10分ですね。",
        "やくそくはにじです。もうにじじゅっぷんですね。",
        "Tôi hẹn lúc 2 giờ. Giờ đã 2 giờ 10 rồi."
      ),
      turn(
        newHire,
        "はい。田中の前の会議がまだ終わりません。あと5分で来ます。",
        "はい。たなかのまえのかいぎがまだおわりません。あとごふんできます。",
        "Vâng. Cuộc họp trước của Tanaka vẫn chưa kết thúc. 5 phút nữa sẽ đến ạ."
      ),
      turn(
        customer,
        "そうですか。5分なら大丈夫です。",
        "そうですか。ごふんならだいじょうぶです。",
        "Vậy à. 5 phút thì không sao."
      ),
      turn(
        newHire,
        "ありがとうございます。温かいお茶でございます。どうぞ。",
        "ありがとうございます。あたたかいおちゃでございます。どうぞ。",
        "Xin cảm ơn quý khách. Trà nóng đây ạ. Mời quý khách."
      ),
      turn(
        customer,
        "ありがとうございます。次の約束は三時ですから、しんぱいしました。",
        "ありがとうございます。つぎのやくそくはさんじですから、しんぱいしました。",
        "Cảm ơn bạn. Tôi có hẹn tiếp theo lúc 3 giờ nên hơi lo."
      ),
      turn(
        newHire,
        "三時ですね。田中に伝えます。もう一度、電話で呼びます。",
        "さんじですね。たなかにつたえます。もういちど、でんわでよびます。",
        "3 giờ ạ. Tôi sẽ báo Tanaka. Tôi gọi điện lại một lần nữa ạ."
      ),
      turn(
        customer,
        "すみません、お願いします。",
        "すみません、おねがいします。",
        "Phiền bạn nhé."
      ),
      turn(
        newHire,
        "今、田中が来ました。お待たせして、本当に申し訳ありません。",
        "いま、たなかがきました。おまたせして、ほんとうにもうしわけありません。",
        "Tanaka đến rồi ạ. Thành thật xin lỗi vì đã để quý khách chờ."
      )
    ],
    vocabulary: {
      お客様: {
        collocationJa: "待っているお客様",
        collocationVi: "khách đang chờ",
        exampleJa: "お客様を長く待たせないでください。",
        exampleVi: "Đừng để khách chờ lâu."
      },
      受付: {
        collocationJa: "受付の椅子",
        collocationVi: "ghế ở quầy lễ tân",
        exampleJa: "受付でお客様にお茶を出しました。",
        exampleVi: "Tôi đã mời trà khách ở quầy lễ tân."
      },
      約束: {
        collocationJa: "約束の時間",
        collocationVi: "giờ hẹn",
        exampleJa: "約束の時間に遅れてはいけません。",
        exampleVi: "Không được trễ giờ hẹn."
      },
      担当: {
        collocationJa: "お客様の担当",
        collocationVi: "người phụ trách khách",
        exampleJa: "担当の田中は会議で遅くなりました。",
        exampleVi: "Tanaka phụ trách bị trễ vì họp."
      },
      待つ: {
        collocationJa: "十分待つ",
        collocationVi: "chờ 10 phút",
        exampleJa: "お客様はもう十分待ちました。",
        exampleVi: "Khách đã chờ 10 phút rồi."
      },
      申し訳ありません: {
        collocationJa: "遅れて申し訳ありません",
        collocationVi: "xin lỗi vì đến muộn",
        exampleJa: "お待たせして申し訳ありません。田中でございます。",
        exampleVi: "Xin lỗi vì đã để anh chờ. Tôi là Tanaka."
      }
    },
    grammar: {
      "～でございます": {
        structureJa:
          "お待たせしました。［名詞］＋でございます。　例：お待たせしました。コーヒーでございます。",
        contrastJa: "お茶でございます。／お茶をどうぞ。",
        contrastVi: "Câu đầu giới thiệu đồ mang ra. Câu sau mời dùng. Có thể nói cả hai liền nhau.",
        pitfallVi:
          "Đừng thay 申し訳ありません bằng 「ごめんなさい」 với khách. ごめんなさい chỉ dùng với người thân quen."
      },
      "～を呼びます": {
        structureJa: "もう一度＋［人］＋を呼びます。　例：もう一度木村を呼びます。",
        contrastJa: "もう一度呼びます。／もうすぐ来ます。",
        contrastVi:
          "Câu đầu cho biết việc bạn làm. Câu sau cho khách biết thời gian. Nên nói cả hai.",
        pitfallVi:
          '「お待たせして」 là "vì đã để chờ". Nói 「待って、申し訳ありません」 thành ra xin lỗi vì chính mình chờ.'
      }
    },
    productionTasks: [
      {
        promptJa:
          "お客様は十五分待っています。担当の佐藤さんはあと三分で来ます。お客様に言ってください。",
        promptVi: "Khách đã chờ 15 phút, anh Sato phụ trách 3 phút nữa mới đến. Hãy nói với khách.",
        modelJa: "お待たせして、申し訳ありません。佐藤はあと三分で来ます。",
        modelVi: "Xin lỗi vì đã để quý khách chờ. 3 phút nữa Sato sẽ đến ạ."
      },
      {
        promptJa: "お客様が「次の約束があります」と言いました。答えて、担当の人を呼んでください。",
        promptVi: "Khách nói có hẹn tiếp theo. Hãy đáp lại và gọi người phụ trách.",
        modelJa: "申し訳ありません。すぐ担当を呼びます。",
        modelVi: "Thành thật xin lỗi. Tôi gọi người phụ trách ngay ạ."
      }
    ]
  },
  // One visitor from the door to the seat, a little wait included.
  "j5-w10-review": {
    dialogue: [
      turn(
        newHire,
        "いらっしゃいませ。うけつけでございます。",
        "いらっしゃいませ。うけつけでございます。",
        "Xin chào quý khách. Đây là quầy lễ tân ạ."
      ),
      turn(
        customer,
        "こんにちは。佐藤さんと約束があります。",
        "こんにちは。さとうさんとやくそくがあります。",
        "Xin chào. Tôi có hẹn với anh Sato."
      ),
      turn(
        newHire,
        "ありがとうございます。お名前をお願いします。",
        "ありがとうございます。おなまえをおねがいします。",
        "Xin cảm ơn anh. Xin anh cho biết tên ạ."
      ),
      turn(
        customer,
        "ひかり工業の森です。十一時の約束です。",
        "ひかりこうぎょうのもりです。じゅういちじのやくそくです。",
        "Tôi là Mori ở công ty công nghiệp Hikari. Tôi hẹn lúc 11 giờ."
      ),
      turn(
        newHire,
        "森様ですね。担当の佐藤を呼びます。少々お待ちください。",
        "もりさまですね。たんとうのさとうをよびます。しょうしょうおまちください。",
        "Anh Mori ạ. Tôi sẽ gọi Sato phụ trách. Xin anh chờ một chút."
      ),
      turn(
        customer,
        "はい。ここで待ってもいいですか。",
        "はい。ここでまってもいいですか。",
        "Vâng. Tôi chờ ở đây được không?"
      ),
      turn(
        newHire,
        "はい、こちらの席へどうぞ。佐藤は今、電話に出ています。",
        "はい、こちらのせきへどうぞ。さとうはいま、でんわにでています。",
        "Vâng, mời anh ngồi ở đây ạ. Sato đang nghe điện thoại ạ."
      ),
      turn(
        customer,
        "大丈夫です。少し早く来ましたから。",
        "だいじょうぶです。すこしはやくきましたから。",
        "Không sao. Tôi đến hơi sớm mà."
      ),
      turn(
        newHire,
        "お待たせして、申し訳ありません。佐藤が来ました。",
        "おまたせして、もうしわけありません。さとうがきました。",
        "Xin lỗi vì đã để anh chờ. Sato đến rồi ạ."
      ),
      turn(
        customer,
        "ありがとうございました。とても親切ですね。",
        "ありがとうございました。とてもしんせつですね。",
        "Cảm ơn bạn. Bạn thật chu đáo."
      )
    ],
    vocabulary: {
      お客様: {
        collocationJa: "お客様を案内する",
        collocationVi: "hướng dẫn khách",
        exampleJa: "お客様を席に案内しました。",
        exampleVi: "Tôi đã đưa khách đến chỗ ngồi."
      },
      受付: {
        collocationJa: "受付の仕事",
        collocationVi: "công việc lễ tân",
        exampleJa: "受付の仕事は挨拶から始まります。",
        exampleVi: "Công việc lễ tân bắt đầu từ lời chào."
      },
      約束: {
        collocationJa: "十一時の約束",
        collocationVi: "cuộc hẹn lúc 11 giờ",
        exampleJa: "約束より十分早く来るお客様もいます。",
        exampleVi: "Cũng có khách đến sớm hơn giờ hẹn 10 phút."
      },
      担当: {
        collocationJa: "担当の佐藤",
        collocationVi: "Sato, người phụ trách",
        exampleJa: "お客様に担当の名前を言いました。",
        exampleVi: "Tôi đã nói tên người phụ trách cho khách."
      },
      待つ: {
        collocationJa: "受付で待つ",
        collocationVi: "chờ ở quầy lễ tân",
        exampleJa: "待っている間、カタログを見てもらいます。",
        exampleVi: "Trong lúc chờ, tôi mời khách xem catalogue."
      },
      申し訳ありません: {
        collocationJa: "「申し訳ありません」と言う",
        collocationVi: "nói lời xin lỗi",
        exampleJa: "申し訳ありません。もう少しで来ます。",
        exampleVi: "Thành thật xin lỗi. Sắp đến rồi ạ."
      }
    },
    grammar: {
      "～でございます": {
        structureJa: "電話・受付で：［会社・部署］＋でございます。　例：営業部でございます。",
        contrastJa: "受付でございます。／受付におります。",
        contrastVi: "Câu đầu: đây là lễ tân. Câu sau: tôi đang ở quầy lễ tân.",
        pitfallVi:
          "Phát âm đủ 「で・ご・ざ・い・ま・す」. Nhiều người nuốt âm thành 「でござます」."
      },
      "～を呼びます": {
        structureJa:
          "［人］＋を呼びます。少々お待ちください。　例：田中を呼びます。少々お待ちください。",
        contrastJa: "呼びます。／お呼びします。",
        contrastVi: "Câu sau là dạng khiêm nhường, lịch sự hơn. Ở J5 chỉ cần dùng đúng câu đầu.",
        pitfallVi:
          "Đúng thứ tự: nói sẽ làm gì, rồi mới xin chờ. Chỉ nói 「お待ちください」 làm khách không biết chờ gì."
      }
    },
    productionTasks: [
      {
        promptJa: "お客様が来ました。挨拶をして、名前を聞いて、「呼びます」と言ってください。",
        promptVi: "Khách đến. Hãy chào, hỏi tên và nói sẽ gọi người phụ trách.",
        modelJa: "いらっしゃいませ。お名前をお願いします。担当者を呼びます。少々お待ちください。",
        modelVi:
          "Xin chào quý khách. Xin quý khách cho biết tên ạ. Tôi sẽ gọi người phụ trách. Xin chờ một chút."
      },
      {
        promptJa: "担当の人が来るまで八分かかりました。お客様に何と言いますか。",
        promptVi: "Mất 8 phút người phụ trách mới đến. Bạn nói gì với khách?",
        modelJa: "お待たせして、申し訳ありません。田中が来ました。",
        modelVi: "Xin lỗi vì đã để quý khách chờ. Tanaka đến rồi ạ."
      }
    ]
  },
  // Two visitors' names are alike and Tanaka is stuck in the rain.
  "j5-w10-checkpoint": {
    dialogue: [
      turn(
        newHire,
        "いらっしゃいませ。お約束でございますか。",
        "いらっしゃいませ。おやくそくでございますか。",
        "Xin chào quý khách. Quý khách có hẹn trước ạ?"
      ),
      turn(
        customer,
        "はい。四時に田中さんと約束した小林です。",
        "はい。よじにたなかさんとやくそくしたこばやしです。",
        "Vâng. Tôi là Kobayashi, có hẹn với anh Tanaka lúc 4 giờ."
      ),
      turn(
        newHire,
        "小林様ですね。すみません、会社のお名前もお願いします。",
        "こばやしさまですね。すみません、かいしゃのおなまえもおねがいします。",
        "Anh Kobayashi ạ. Xin lỗi, xin anh cho biết cả tên công ty ạ."
      ),
      turn(
        customer,
        "みなと印刷です。ほかにも小林がいますか。",
        "みなといんさつです。ほかにもこばやしがいますか。",
        "Công ty in Minato. Còn ai khác tên Kobayashi à?"
      ),
      turn(
        newHire,
        "はい、今日は2人いらっしゃいます。確認しますから、少々お待ちください。",
        "はい、きょうはふたりいらっしゃいます。かくにんしますから、しょうしょうおまちください。",
        "Vâng, hôm nay có hai vị ạ. Tôi kiểm tra ngay, xin anh chờ một chút."
      ),
      turn(customer, "わかりました。", "わかりました。", "Vâng, được."),
      turn(
        newHire,
        "お待たせして、申し訳ありません。雨で田中の電車が遅れています。",
        "おまたせして、もうしわけありません。あめでたなかのでんしゃがおくれています。",
        "Xin lỗi vì đã để anh chờ. Tanaka bị trễ vì tàu chậm do mưa ạ."
      ),
      turn(
        customer,
        "そうですか。どのくらい待ちますか。",
        "そうですか。どのくらいまちますか。",
        "Vậy à. Tôi phải chờ khoảng bao lâu?"
      ),
      turn(
        newHire,
        "十五分くらいです。同じ担当の佐藤を呼びますが、いかがですか。",
        "じゅうごふんくらいです。おなじたんとうのさとうをよびますが、いかがですか。",
        "Khoảng 15 phút ạ. Tôi gọi Sato, người cùng phụ trách, có được không ạ?"
      ),
      turn(
        customer,
        "ありがとうございます。では、佐藤さんと先に話します。",
        "ありがとうございます。では、さとうさんとさきにはなします。",
        "Cảm ơn bạn. Vậy tôi nói chuyện với anh Sato trước."
      )
    ],
    vocabulary: {
      お客様: {
        collocationJa: "二人のお客様",
        collocationVi: "hai vị khách",
        exampleJa: "同じ名前のお客様が二人来ました。",
        exampleVi: "Có hai vị khách trùng tên đã đến."
      },
      受付: {
        collocationJa: "受付のノート",
        collocationVi: "sổ của quầy lễ tân",
        exampleJa: "受付のノートに名前と時間を書きます。",
        exampleVi: "Tôi ghi tên và giờ vào sổ lễ tân."
      },
      約束: {
        collocationJa: "田中との約束",
        collocationVi: "cuộc hẹn với Tanaka",
        exampleJa: "約束の時間は四時でした。",
        exampleVi: "Giờ hẹn là 4 giờ."
      },
      担当: {
        collocationJa: "同じ担当",
        collocationVi: "cùng phụ trách",
        exampleJa: "佐藤さんも小林様の担当です。",
        exampleVi: "Anh Sato cũng phụ trách anh Kobayashi."
      },
      待つ: {
        collocationJa: "十五分待つ",
        collocationVi: "chờ 15 phút",
        exampleJa: "どのくらい待つか、必ず言います。",
        exampleVi: "Tôi luôn nói rõ phải chờ bao lâu."
      },
      申し訳ありません: {
        collocationJa: "電車が遅れて申し訳ありません",
        collocationVi: "xin lỗi vì tàu chậm",
        exampleJa: "申し訳ありません。先に佐藤が話を聞きます。",
        exampleVi: "Thành thật xin lỗi. Sato sẽ tiếp chuyện anh trước."
      }
    },
    grammar: {
      "～でございます": {
        structureJa: "［名詞］＋でございますか。　例：ご予約でございますか。",
        contrastJa: "お約束でございますか。／約束ですか。",
        contrastVi: "Câu đầu lịch sự với khách nhờ お và でございますか. Câu sau nghe trống không.",
        pitfallVi:
          "「約束」 về phía khách thì thêm お: 「お約束」. Nói về mình thì không: 「わたしの約束」."
      },
      "～を呼びます": {
        structureJa:
          "［別の人］＋を呼びますが、いかがですか。　例：高橋を呼びますが、いかがですか。",
        contrastJa: "佐藤を呼びます。／佐藤を呼びましょうか。",
        contrastVi: "Câu đầu báo việc sẽ làm. Câu sau đề nghị và chờ khách đồng ý.",
        pitfallVi:
          "Khi đổi người tiếp khách, đừng tự quyết. Hỏi 「いかがですか」 để khách được chọn."
      }
    },
    productionTasks: [
      {
        promptJa: "担当の高橋さんは三十分遅れます。お客様に謝って、時間を言ってください。",
        promptVi: "Anh Takahashi phụ trách sẽ trễ 30 phút. Hãy xin lỗi khách và nói rõ thời gian.",
        modelJa: "申し訳ありません。高橋は三十分くらい遅れています。",
        modelVi: "Thành thật xin lỗi. Takahashi bị trễ khoảng 30 phút ạ."
      },
      {
        promptJa: "お客様は三十分待てません。別の担当の人を呼びたいです。お客様に聞いてください。",
        promptVi: "Khách không chờ được 30 phút. Bạn muốn gọi người phụ trách khác. Hãy hỏi khách.",
        modelJa: "同じ担当の木村を呼びますが、いかがですか。すぐ来ます。",
        modelVi: "Tôi gọi Kimura, người cùng phụ trách, có được không ạ? Kimura đến ngay ạ."
      }
    ]
  }
};
