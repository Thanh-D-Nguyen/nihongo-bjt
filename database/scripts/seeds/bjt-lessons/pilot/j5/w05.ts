import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";

// J5 week 5, by slug.
// Lan answers the phone at ABC会社. The dialogues write エービーシー会社, as it is
// said, because a kana reading cannot hold Latin letters. Every call is another
// caller or another reason. Tanaka is her own colleague, so she says 田中.

const newHire: PilotSpeaker = {
  speakerJa: "新入社員",
  speakerVi: "Nhân viên mới",
  voice: "female"
};
const caller: PilotSpeaker = { speakerJa: "相手", speakerVi: "Người gọi", voice: "male" };

export const J5_W05: Readonly<Record<string, PilotLesson>> = {
  // A call for Tanaka, who is at his desk.
  "j5-w05-l01": {
    dialogue: [
      turn(
        newHire,
        "はい、エービーシー会社です。",
        "はい、エービーシーかいしゃです。",
        "Vâng, công ty ABC xin nghe."
      ),
      turn(
        caller,
        "おはようございます。さくら商事の山田です。",
        "おはようございます。さくらしょうじのやまだです。",
        "Chào buổi sáng. Tôi là Yamada ở công ty Sakura."
      ),
      turn(
        newHire,
        "さくら商事の山田様ですね。おはようございます。",
        "さくらしょうじのやまださまですね。おはようございます。",
        "Anh Yamada ở công ty Sakura ạ. Chào buổi sáng anh."
      ),
      turn(
        caller,
        "営業部の田中さんをお願いします。",
        "えいぎょうぶのたなかさんをおねがいします。",
        "Cho tôi gặp anh Tanaka ở phòng kinh doanh."
      ),
      turn(
        newHire,
        "田中ですね。少々お待ちください。",
        "たなかですね。しょうしょうおまちください。",
        "Gặp Tanaka ạ. Xin anh chờ một chút."
      ),
      turn(caller, "はい。", "はい。", "Vâng."),
      turn(
        newHire,
        "お待たせしました。田中は今、席にいます。電話を代わります。",
        "おまたせしました。たなかはいま、せきにいます。でんわをかわります。",
        "Cảm ơn anh đã chờ. Tanaka đang ở chỗ ngồi. Tôi chuyển máy ạ."
      ),
      turn(
        caller,
        "ありがとうございます。新しい方ですか。",
        "ありがとうございます。あたらしいかたですか。",
        "Cảm ơn bạn. Bạn là người mới à?"
      ),
      turn(
        newHire,
        "はい、新入社員のグエンです。よろしくお願いします。",
        "はい、しんにゅうしゃいんのグエンです。よろしくおねがいします。",
        "Vâng, tôi là Nguyễn, nhân viên mới. Rất mong được anh giúp đỡ."
      ),
      turn(
        caller,
        "山田です。こちらこそ、よろしくお願いします。",
        "やまだです。こちらこそ、よろしくおねがいします。",
        "Tôi là Yamada. Tôi cũng mong được làm việc cùng bạn."
      )
    ],
    vocabulary: {
      電話: {
        collocationJa: "電話に出る",
        collocationVi: "nghe điện thoại",
        exampleJa: "電話が三回鳴る前に出ます。",
        exampleVi: "Tôi nghe máy trước khi chuông reo ba lần."
      },
      担当者: {
        collocationJa: "担当者に代わる",
        collocationVi: "chuyển máy cho người phụ trách",
        exampleJa: "担当者に電話を代わります。",
        exampleVi: "Tôi chuyển máy cho người phụ trách."
      },
      席: {
        collocationJa: "席にいる",
        collocationVi: "đang ở chỗ ngồi",
        exampleJa: "田中の席は電話の隣です。",
        exampleVi: "Chỗ của Tanaka ở cạnh điện thoại."
      },
      名前: {
        collocationJa: "会社の名前",
        collocationVi: "tên công ty",
        exampleJa: "電話では、最初に会社の名前を言います。",
        exampleVi: "Khi nghe điện thoại, nói tên công ty trước."
      },
      番号: {
        collocationJa: "会社の番号",
        collocationVi: "số của công ty",
        exampleJa: "これは営業部の番号です。",
        exampleVi: "Đây là số của phòng kinh doanh."
      },
      伝言: {
        collocationJa: "伝言のメモ",
        collocationVi: "giấy ghi lời nhắn",
        exampleJa: "電話の横に伝言の紙があります。",
        exampleVi: "Bên cạnh điện thoại có giấy ghi lời nhắn."
      }
    },
    grammar: {
      "～をお願いします": {
        structureJa: "［部署］の［人］＋をお願いします。　例：経理部の佐藤さんをお願いします。",
        contrastJa: "田中さんをお願いします。／田中さんはいますか。",
        contrastVi:
          "Câu đầu là cách xin gặp thông dụng trong công việc. Câu sau thân mật hơn, hợp với người quen.",
        pitfallVi:
          'Người Việt hay dịch "cho tôi nói chuyện với" thành câu dài. Trên điện thoại chỉ cần tên người và をお願いします.'
      },
      "～ています": {
        structureJa:
          "［人］は［場所］に＋います。　［人］は＋［動詞て形］＋います。　例：田中は電話で話しています。",
        contrastJa: "田中は席にいます。／田中は席を外しています。",
        contrastVi: "Câu đầu: đang ở chỗ ngồi. Câu sau: đang không ở chỗ.",
        pitfallVi:
          "Đừng mở máy bằng 「もしもし」 khi nghe cuộc gọi đến công ty. Hãy nói 「はい」 rồi tên công ty."
      }
    },
    productionTasks: [
      {
        promptJa: "会社の電話が鳴りました。あなたの会社はABC会社です。電話に出てください。",
        promptVi: "Điện thoại công ty reo. Công ty bạn là ABC. Hãy nghe máy.",
        modelJa: "はい、ABC会社です。営業部のグエンです。",
        modelVi: "Vâng, công ty ABC xin nghe. Tôi là Nguyễn ở phòng kinh doanh."
      },
      {
        promptJa: "あなたはXYZ商事に電話しました。営業部の山田さんと話したいです。",
        promptVi: "Bạn gọi đến công ty XYZ và muốn nói chuyện với anh Yamada ở phòng kinh doanh.",
        modelJa: "ABC会社のグエンです。営業部の山田さんをお願いします。",
        modelVi: "Tôi là Nguyễn ở công ty ABC. Cho tôi gặp anh Yamada ở phòng kinh doanh ạ."
      }
    ]
  },
  // The caller forgets to give a name.
  "j5-w05-l02": {
    dialogue: [
      turn(
        newHire,
        "はい、エービーシー会社、営業部です。",
        "はい、エービーシーかいしゃ、えいぎょうぶです。",
        "Vâng, phòng kinh doanh công ty ABC xin nghe."
      ),
      turn(
        caller,
        "もしもし、いすの注文の電話です。担当の方をお願いします。",
        "もしもし、いすのちゅうもんのでんわです。たんとうのかたをおねがいします。",
        "A lô, tôi gọi về việc đặt ghế. Cho tôi gặp người phụ trách."
      ),
      turn(
        newHire,
        "ご注文ですね。ありがとうございます。お名前をお願いします。",
        "ごちゅうもんですね。ありがとうございます。おなまえをおねがいします。",
        "Anh đặt hàng ạ. Xin cảm ơn anh. Xin anh cho biết tên ạ."
      ),
      turn(
        caller,
        "あ、すみません。石川です。",
        "あ、すみません。いしかわです。",
        "À, xin lỗi. Tôi là Ishikawa."
      ),
      turn(
        newHire,
        "石川様ですね。会社のお名前もお願いします。",
        "いしかわさまですね。かいしゃのおなまえもおねがいします。",
        "Anh Ishikawa ạ. Xin anh cho biết cả tên công ty ạ."
      ),
      turn(caller, "みどり電気です。", "みどりでんきです。", "Công ty điện Midori."),
      turn(
        newHire,
        "みどり電気の石川様ですね。ありがとうございます。",
        "みどりでんきのいしかわさまですね。ありがとうございます。",
        "Anh Ishikawa ở công ty điện Midori ạ. Xin cảm ơn anh."
      ),
      turn(
        caller,
        "はい。担当の方の名前は何ですか。",
        "はい。たんとうのかたのなまえはなんですか。",
        "Vâng. Người phụ trách tên là gì vậy?"
      ),
      turn(
        newHire,
        "担当は佐藤です。今、佐藤を呼びます。",
        "たんとうはさとうです。いま、さとうをよびます。",
        "Người phụ trách là Sato. Tôi gọi Sato ngay ạ."
      ),
      turn(
        caller,
        "佐藤さんですね。お願いします。",
        "さとうさんですね。おねがいします。",
        "Anh Sato nhỉ. Nhờ bạn."
      )
    ],
    vocabulary: {
      電話: {
        collocationJa: "注文の電話",
        collocationVi: "cuộc gọi đặt hàng",
        exampleJa: "知らない人から電話が来ました。",
        exampleVi: "Có người lạ gọi điện đến."
      },
      担当者: {
        collocationJa: "注文の担当者",
        collocationVi: "người phụ trách đơn hàng",
        exampleJa: "担当者の名前は佐藤です。",
        exampleVi: "Người phụ trách tên là Sato."
      },
      席: {
        collocationJa: "佐藤の席",
        collocationVi: "chỗ ngồi của Sato",
        exampleJa: "佐藤の席は、わたしの席の前です。",
        exampleVi: "Chỗ của Sato ở trước chỗ tôi."
      },
      名前: {
        collocationJa: "名前を確認する",
        collocationVi: "xác nhận tên",
        exampleJa: "お名前は「石川様」ですね。",
        exampleVi: "Tên anh là Ishikawa đúng không ạ."
      },
      番号: {
        collocationJa: "注文の番号",
        collocationVi: "số đơn hàng",
        exampleJa: "注文の番号をお願いします。",
        exampleVi: "Xin cho biết số đơn hàng."
      },
      伝言: {
        collocationJa: "石川様の伝言",
        collocationVi: "lời nhắn của anh Ishikawa",
        exampleJa: "伝言には、必ず名前を書きます。",
        exampleVi: "Trong lời nhắn nhất định phải ghi tên."
      }
    },
    grammar: {
      "～をお願いします": {
        structureJa: "お＋［名詞］＋をお願いします。　例：ご住所をお願いします。",
        contrastJa: "お名前をお願いします。／お名前は何ですか。",
        contrastVi: "Câu đầu lịch sự, hợp với khách. Câu sau hỏi thẳng, nghe như hỏi trẻ em.",
        pitfallVi:
          "Hỏi tên khách phải thêm お: 「お名前」. Nhưng nói về tên mình thì không thêm: 「わたしのお名前」 là sai."
      },
      "～ています": {
        structureJa: "［名詞］を＋［動詞て形］＋います。　例：今、名前を書いています。",
        contrastJa: "今、呼んでいます。／今、呼びます。",
        contrastVi: "Câu đầu: đang gọi. Câu sau: sẽ gọi ngay bây giờ.",
        pitfallVi:
          'Đừng bỏ います và nói cụt 「今、書いて」 với khách. Nghe như đang ra lệnh "viết đi".'
      }
    },
    productionTasks: [
      {
        promptJa: "電話の人が名前を言いません。会社の名前も知りたいです。聞いてください。",
        promptVi: "Người gọi không nói tên. Bạn cũng muốn biết tên công ty. Hãy hỏi.",
        modelJa: "すみません、お名前をお願いします。会社のお名前もお願いします。",
        modelVi: "Xin lỗi, xin anh cho biết tên ạ. Xin anh cho biết cả tên công ty ạ."
      },
      {
        promptJa: "相手が「みどり電気の石川です」と言いました。名前を確認してください。",
        promptVi: 'Người gọi nói: "Tôi là Ishikawa ở công ty điện Midori". Hãy xác nhận lại tên.',
        modelJa: "みどり電気の石川様ですね。お電話ありがとうございます。",
        modelVi: "Anh Ishikawa ở công ty điện Midori đúng không ạ. Cảm ơn anh đã gọi."
      }
    ]
  },
  // The caller asks for a delivery time; Lan keeps him on the line and looks it up.
  "j5-w05-l03": {
    dialogue: [
      turn(
        caller,
        "みどり電気の石川です。納品の時間を教えてください。",
        "みどりでんきのいしかわです。のうひんのじかんをおしえてください。",
        "Tôi là Ishikawa ở công ty điện Midori. Cho tôi hỏi giờ giao hàng."
      ),
      turn(
        newHire,
        "石川様、おはようございます。注文の番号をお願いします。",
        "いしかわさま、おはようございます。ちゅうもんのばんごうをおねがいします。",
        "Chào buổi sáng anh Ishikawa. Xin anh cho biết số đơn hàng."
      ),
      turn(caller, "番号は二十五です。", "ばんごうはにじゅうごです。", "Số 25."),
      turn(
        newHire,
        "二十五番ですね。今、確認します。少々お待ちください。",
        "にじゅうごばんですね。いま、かくにんします。しょうしょうおまちください。",
        "Số 25 ạ. Tôi kiểm tra ngay. Xin anh chờ một chút."
      ),
      turn(caller, "はい、待っています。", "はい、まっています。", "Vâng, tôi chờ."),
      turn(
        newHire,
        "お待たせしました。納品は木曜日の午後です。",
        "おまたせしました。のうひんはもくようびのごごです。",
        "Cảm ơn anh đã chờ. Hàng sẽ được giao vào chiều thứ Năm ạ."
      ),
      turn(caller, "午後何時ですか。", "ごごなんじですか。", "Mấy giờ chiều vậy?"),
      turn(
        newHire,
        "すみません、もう一度、確認します。少々お待ちください。",
        "すみません、もういちど、かくにんします。しょうしょうおまちください。",
        "Xin lỗi anh, tôi kiểm tra lại. Xin anh chờ một chút ạ."
      ),
      turn(caller, "はい、お願いします。", "はい、おねがいします。", "Vâng, nhờ bạn."),
      turn(
        newHire,
        "お待たせしました。午後二時です。担当は佐藤です。",
        "おまたせしました。ごごにじです。たんとうはさとうです。",
        "Cảm ơn anh đã chờ. 2 giờ chiều ạ. Người phụ trách là Sato."
      )
    ],
    vocabulary: {
      電話: {
        collocationJa: "電話で待つ",
        collocationVi: "giữ máy chờ",
        exampleJa: "お客様が電話で待っています。",
        exampleVi: "Khách đang giữ máy chờ."
      },
      担当者: {
        collocationJa: "担当者に聞く",
        collocationVi: "hỏi người phụ trách",
        exampleJa: "わかりませんから、担当者に聞きます。",
        exampleVi: "Tôi không rõ nên sẽ hỏi người phụ trách."
      },
      席: {
        collocationJa: "席に戻る",
        collocationVi: "quay lại chỗ ngồi",
        exampleJa: "担当者はすぐ席に戻ります。",
        exampleVi: "Người phụ trách sẽ quay lại chỗ ngay."
      },
      名前: {
        collocationJa: "物の名前",
        collocationVi: "tên món hàng",
        exampleJa: "番号と物の名前を確認しました。",
        exampleVi: "Tôi đã xác nhận số và tên món hàng."
      },
      番号: {
        collocationJa: "番号で調べる",
        collocationVi: "tra theo số",
        exampleJa: "番号がわかりますから、すぐ調べます。",
        exampleVi: "Có số rồi nên tôi tra ngay."
      },
      伝言: {
        collocationJa: "短い伝言",
        collocationVi: "lời nhắn ngắn",
        exampleJa: "お客様を待たせないで、伝言を聞きましょう。",
        exampleVi: "Đừng để khách chờ, hãy ghi lời nhắn."
      }
    },
    grammar: {
      "～をお願いします": {
        structureJa: "［番号・時間］＋をお願いします。　例：電話番号をお願いします。",
        contrastJa: "少々お待ちください。／ちょっと待ってください。",
        contrastVi:
          "少々お待ちください lịch sự hơn, dùng với khách. ちょっと待ってください dùng với đồng nghiệp.",
        pitfallVi:
          "「少々待ってください」 trộn hai kiểu nên nghe gượng. Đi với 少々 hãy dùng cả cụm 「お待ちください」."
      },
      "～ています": {
        structureJa: "［人］は＋［動詞て形］＋います。　例：お客様は電話で待っています。",
        contrastJa: "待っています。／待ちます。",
        contrastVi: "Câu đầu: đang chờ. Câu sau: sẽ chờ, là lời quyết định.",
        pitfallVi:
          "Khi quay lại máy, đừng nói ngay nội dung. Câu 「お待たせしました」 báo cho khách biết bạn đã trở lại."
      }
    },
    productionTasks: [
      {
        promptJa: "お客様が番号を言いました。パソコンで確認します。お客様に何と言いますか。",
        promptVi: "Khách đã cho số. Bạn cần kiểm tra trên máy tính. Bạn nói gì với khách?",
        modelJa: "今、確認します。少々お待ちください。",
        modelVi: "Tôi kiểm tra ngay ạ. Xin anh chờ một chút."
      },
      {
        promptJa: "確認が終わりました。納品は金曜日の朝です。お客様に言ってください。",
        promptVi: "Bạn đã kiểm tra xong: hàng giao sáng thứ Sáu. Hãy nói với khách.",
        modelJa: "お待たせしました。納品は金曜日の朝です。",
        modelVi: "Cảm ơn anh đã chờ. Hàng sẽ được giao vào sáng thứ Sáu ạ."
      }
    ]
  },
  // Tanaka is away from his desk; the caller decides to call back.
  "j5-w05-l04": {
    dialogue: [
      turn(
        caller,
        "さくら商事の山田です。いつもお世話になっています。",
        "さくらしょうじのやまだです。いつもおせわになっています。",
        "Tôi là Yamada ở công ty Sakura. Cảm ơn công ty bạn luôn giúp đỡ."
      ),
      turn(
        newHire,
        "山田様、お世話になっています。グエンです。",
        "やまださま、おせわになっています。グエンです。",
        "Chào anh Yamada, cảm ơn anh luôn giúp đỡ. Tôi là Nguyễn ạ."
      ),
      turn(
        caller,
        "田中さんをお願いします。",
        "たなかさんをおねがいします。",
        "Cho tôi gặp anh Tanaka."
      ),
      turn(
        newHire,
        "すみません。田中は席を外しています。",
        "すみません。たなかはせきをはずしています。",
        "Xin lỗi anh. Tanaka hiện rời chỗ ạ."
      ),
      turn(
        caller,
        "そうですか。会議ですか。",
        "そうですか。かいぎですか。",
        "Vậy à. Anh ấy đang họp à?"
      ),
      turn(
        newHire,
        "はい、会議に出ています。十一時に戻ります。",
        "はい、かいぎにでています。じゅういちじにもどります。",
        "Vâng, Tanaka đang dự họp. 11 giờ sẽ quay lại ạ."
      ),
      turn(
        caller,
        "わかりました。また後で電話します。",
        "わかりました。またあとででんわします。",
        "Tôi hiểu rồi. Tôi sẽ gọi lại sau."
      ),
      turn(
        newHire,
        "ありがとうございます。山田様のお電話、田中に伝えます。",
        "ありがとうございます。やまださまのおでんわ、たなかにつたえます。",
        "Xin cảm ơn anh. Tôi sẽ báo Tanaka là anh đã gọi."
      ),
      turn(
        caller,
        "お願いします。では、失礼します。",
        "おねがいします。では、しつれいします。",
        "Nhờ bạn. Vậy tôi xin phép."
      ),
      turn(
        newHire,
        "お電話ありがとうございました。失礼します。",
        "おでんわありがとうございました。しつれいします。",
        "Cảm ơn anh đã gọi. Xin chào anh ạ."
      )
    ],
    vocabulary: {
      電話: {
        collocationJa: "また電話する",
        collocationVi: "gọi lại",
        exampleJa: "十一時にもう一度電話してください。",
        exampleVi: "Xin anh gọi lại lúc 11 giờ."
      },
      担当者: {
        collocationJa: "担当者がいない",
        collocationVi: "người phụ trách không có mặt",
        exampleJa: "担当者は今、会議に出ています。",
        exampleVi: "Người phụ trách hiện đang dự họp."
      },
      席: {
        collocationJa: "席を外す",
        collocationVi: "rời chỗ",
        exampleJa: "佐藤は今、席を外しています。",
        exampleVi: "Sato hiện rời chỗ ạ."
      },
      名前: {
        collocationJa: "名前にさんを付けない",
        collocationVi: "không thêm さん vào tên",
        exampleJa: "外の人には、田中の名前だけ言います。",
        exampleVi: "Với người ngoài, ta chỉ nói tên Tanaka."
      },
      番号: {
        collocationJa: "山田様の番号",
        collocationVi: "số của anh Yamada",
        exampleJa: "田中は山田様の番号を知っています。",
        exampleVi: "Tanaka có số của anh Yamada."
      },
      伝言: {
        collocationJa: "伝言はない",
        collocationVi: "không có lời nhắn",
        exampleJa: "伝言はありませんでした。また電話が来ます。",
        exampleVi: "Không có lời nhắn. Họ sẽ gọi lại."
      }
    },
    grammar: {
      "～をお願いします": {
        structureJa:
          "［人］＋をお願いします。　答え：［人］は席を外しています。　例：木村さんをお願いします。",
        contrastJa: "田中は席を外しています。／田中さんは席を外しています。",
        contrastVi:
          "Nói với người ngoài về người cùng công ty thì bỏ さん. Trong nội bộ thì giữ さん.",
        pitfallVi:
          "Người Việt thấy bỏ さん là thiếu lễ phép nên hay giữ lại. Với người ngoài, giữ さん cho đồng nghiệp mới là sai."
      },
      "～ています": {
        structureJa: "［人］は＋［会議］に出ています。　例：佐藤は会議に出ています。",
        contrastJa: "会議に出ています。／会議に出ました。",
        contrastVi: "Câu đầu: đang ở trong cuộc họp. Câu sau: đã dự họp, việc đã qua.",
        pitfallVi:
          "Đừng nói 「田中はいません」. Câu đó đúng ngữ pháp nhưng cộc lốc; 「席を外しています」 lịch sự hơn nhiều."
      }
    },
    productionTasks: [
      {
        promptJa: "お客様が田中さんと話したいです。田中さんは席にいません。電話で答えてください。",
        promptVi: "Khách muốn nói chuyện với anh Tanaka nhưng anh ấy không ở chỗ. Hãy trả lời.",
        modelJa: "すみません。田中は席を外しています。三時に戻ります。",
        modelVi: "Xin lỗi anh. Tanaka hiện rời chỗ ạ. 3 giờ sẽ quay lại."
      },
      {
        promptJa:
          "お客様に「田中は席を外しています」と言いました。お客様は後で電話します。電話を終わってください。",
        promptVi: "Bạn đã báo Tanaka rời chỗ, khách sẽ gọi lại sau. Hãy kết thúc cuộc gọi.",
        modelJa: "わかりました。田中に伝えます。お電話ありがとうございました。",
        modelVi: "Vâng ạ. Tôi sẽ báo lại với Tanaka. Cảm ơn anh đã gọi."
      }
    ]
  },
  // The caller leaves a message; Lan repeats it.
  "j5-w05-l05": {
    dialogue: [
      turn(
        caller,
        "佐藤さんは、いつ戻りますか。",
        "さとうさんは、いつもどりますか。",
        "Khi nào anh Sato quay lại?"
      ),
      turn(
        newHire,
        "すみません。佐藤は外出しています。夕方に戻ります。",
        "すみません。さとうはがいしゅつしています。ゆうがたにもどります。",
        "Xin lỗi anh. Sato đang ra ngoài. Chiều tối sẽ quay lại ạ."
      ),
      turn(
        caller,
        "そうですか。では、伝言をお願いします。",
        "そうですか。では、でんごんをおねがいします。",
        "Vậy à. Vậy cho tôi để lại lời nhắn."
      ),
      turn(
        newHire,
        "はい。お名前とご用件をどうぞ。",
        "はい。おなまえとごようけんをどうぞ。",
        "Vâng. Xin anh cho biết tên và nội dung ạ."
      ),
      turn(
        caller,
        "みどり電気の石川です。いすの数を十に変更したいです。",
        "みどりでんきのいしかわです。いすのかずをじゅうにへんこうしたいです。",
        "Tôi là Ishikawa ở công ty điện Midori. Tôi muốn đổi số ghế thành 10 cái."
      ),
      turn(
        newHire,
        "いすの数を、十に変更ですね。",
        "いすのかずを、じゅうにへんこうですね。",
        "Đổi số ghế thành 10 cái ạ."
      ),
      turn(
        caller,
        "はい。明日の朝、電話をください。",
        "はい。あしたのあさ、でんわをください。",
        "Vâng. Sáng mai gọi lại cho tôi nhé."
      ),
      turn(
        newHire,
        "わかりました。石川様のお電話の番号をお願いします。",
        "わかりました。いしかわさまのおでんわのばんごうをおねがいします。",
        "Vâng ạ. Xin anh Ishikawa cho biết số điện thoại ạ."
      ),
      turn(
        caller,
        "佐藤さんが知っています。いつもの番号です。",
        "さとうさんがしっています。いつものばんごうです。",
        "Anh Sato biết rồi. Vẫn số như mọi khi."
      ),
      turn(
        newHire,
        "わかりました。伝言を佐藤に伝えます。グエンです。",
        "わかりました。でんごんをさとうにつたえます。グエンです。",
        "Vâng ạ. Tôi sẽ chuyển lời nhắn cho Sato. Tôi là Nguyễn."
      )
    ],
    vocabulary: {
      電話: {
        collocationJa: "電話をもらう",
        collocationVi: "nhận được cuộc gọi",
        exampleJa: "明日の朝、石川様に電話してください。",
        exampleVi: "Sáng mai anh gọi cho anh Ishikawa nhé."
      },
      担当者: {
        collocationJa: "担当者に伝える",
        collocationVi: "chuyển lời cho người phụ trách",
        exampleJa: "伝言は担当者に伝えました。",
        exampleVi: "Tôi đã chuyển lời nhắn cho người phụ trách."
      },
      席: {
        collocationJa: "席に置く",
        collocationVi: "đặt ở chỗ ngồi",
        exampleJa: "メモを佐藤さんの席に置きました。",
        exampleVi: "Tôi đã đặt tờ ghi chú ở chỗ anh Sato."
      },
      名前: {
        collocationJa: "名前と用件",
        collocationVi: "tên và nội dung",
        exampleJa: "メモに相手の名前と時間を書きます。",
        exampleVi: "Tôi ghi tên người gọi và giờ vào giấy."
      },
      番号: {
        collocationJa: "いつもの番号",
        collocationVi: "số như mọi khi",
        exampleJa: "番号をもう一度言ってください。",
        exampleVi: "Xin anh đọc lại số ạ."
      },
      伝言: {
        collocationJa: "伝言を聞く",
        collocationVi: "ghi nhận lời nhắn",
        exampleJa: "佐藤さん、石川様から伝言があります。",
        exampleVi: "Anh Sato ơi, có lời nhắn từ anh Ishikawa ạ."
      }
    },
    grammar: {
      "～をお願いします": {
        structureJa: "［名詞］＋と＋［名詞］＋をお願いします。　例：お名前と番号をお願いします。",
        contrastJa: "伝言をお願いします。／伝言はありますか。",
        contrastVi:
          "Câu đầu là người gọi nhờ nhắn lại. Câu sau là người nghe máy hỏi có nhắn gì không.",
        pitfallVi:
          "Người học hay đảo vai: nhân viên nghe máy mà nói 「伝言をお願いします」 thì khách tưởng bạn nhờ khách nhắn hộ."
      },
      "～ています": {
        structureJa: "［人］は＋外出しています。　例：佐藤は外出しています。",
        contrastJa: "知っています。／知ります。",
        contrastVi: 'Muốn nói "tôi biết", luôn dùng 知っています. 知ります hầu như không dùng.',
        pitfallVi:
          "Phủ định của 知っています là 「知りません」, không phải 「知っていません」. Lỗi này rất hay gặp."
      }
    },
    productionTasks: [
      {
        promptJa: "あなたは電話をかけました。田中さんはいません。伝言を頼んでください。",
        promptVi: "Bạn gọi điện nhưng anh Tanaka không có ở đó. Hãy nhờ nhắn lại.",
        modelJa: "では、伝言をお願いします。明日の会議は三時です。",
        modelVi: "Vậy cho tôi để lại lời nhắn. Cuộc họp ngày mai lúc 3 giờ ạ."
      },
      {
        promptJa: "相手の伝言は「納品は金曜日です」です。もう一度言って、確認してください。",
        promptVi: 'Lời nhắn là "giao hàng vào thứ Sáu". Hãy nhắc lại để xác nhận.',
        modelJa: "納品は金曜日ですね。わかりました。担当者に伝えます。",
        modelVi: "Giao hàng vào thứ Sáu đúng không ạ. Vâng, tôi sẽ chuyển lời cho người phụ trách."
      }
    ]
  },
  // All five steps in one call: company, name, hold, absent, message.
  "j5-w05-review": {
    dialogue: [
      turn(
        newHire,
        "はい、エービーシー会社、営業部のグエンです。",
        "はい、エービーシーかいしゃ、えいぎょうぶのグエンです。",
        "Vâng, tôi là Nguyễn, phòng kinh doanh công ty ABC."
      ),
      turn(
        caller,
        "おはようございます。田中さんをお願いします。",
        "おはようございます。たなかさんをおねがいします。",
        "Chào buổi sáng. Cho tôi gặp anh Tanaka."
      ),
      turn(
        newHire,
        "すみません、お名前をお願いします。",
        "すみません、おなまえをおねがいします。",
        "Xin lỗi, xin anh cho biết tên ạ."
      ),
      turn(
        caller,
        "あおい銀行の中村です。",
        "あおいぎんこうのなかむらです。",
        "Tôi là Nakamura ở ngân hàng Aoi."
      ),
      turn(
        newHire,
        "あおい銀行の中村様ですね。少々お待ちください。",
        "あおいぎんこうのなかむらさまですね。しょうしょうおまちください。",
        "Anh Nakamura ở ngân hàng Aoi ạ. Xin anh chờ một chút."
      ),
      turn(caller, "はい。", "はい。", "Vâng."),
      turn(
        newHire,
        "お待たせしました。すみません、田中は席を外しています。",
        "おまたせしました。すみません、たなかはせきをはずしています。",
        "Cảm ơn anh đã chờ. Xin lỗi anh, Tanaka hiện rời chỗ ạ."
      ),
      turn(
        caller,
        "では、伝言をお願いします。会議は水曜日になりました。",
        "では、でんごんをおねがいします。かいぎはすいようびになりました。",
        "Vậy cho tôi để lại lời nhắn. Cuộc họp đổi sang thứ Tư."
      ),
      turn(
        newHire,
        "会議は水曜日ですね。田中に伝えます。お電話の番号もお願いします。",
        "かいぎはすいようびですね。たなかにつたえます。おでんわのばんごうもおねがいします。",
        "Cuộc họp vào thứ Tư ạ. Tôi sẽ báo Tanaka. Xin anh cho cả số điện thoại ạ."
      ),
      turn(
        caller,
        "番号は、昨日のメールにあります。よろしくお願いします。",
        "ばんごうは、きのうのメールにあります。よろしくおねがいします。",
        "Số có trong email hôm qua. Nhờ bạn nhé."
      )
    ],
    vocabulary: {
      電話: {
        collocationJa: "電話を切る",
        collocationVi: "gác máy",
        exampleJa: "相手が切ってから、電話を切ります。",
        exampleVi: "Đợi người kia gác máy rồi tôi mới gác máy."
      },
      担当者: {
        collocationJa: "担当者と話す",
        collocationVi: "nói chuyện với người phụ trách",
        exampleJa: "中村様は担当者と話したいです。",
        exampleVi: "Anh Nakamura muốn nói chuyện với người phụ trách."
      },
      席: {
        collocationJa: "席にいない",
        collocationVi: "không có ở chỗ",
        exampleJa: "田中さんは席にいませんでした。",
        exampleVi: "Anh Tanaka đã không có ở chỗ."
      },
      名前: {
        collocationJa: "銀行の名前",
        collocationVi: "tên ngân hàng",
        exampleJa: "会社の名前と人の名前を書いてください。",
        exampleVi: "Hãy ghi tên công ty và tên người."
      },
      番号: {
        collocationJa: "番号を書く",
        collocationVi: "ghi số",
        exampleJa: "番号は最後にもう一度確認します。",
        exampleVi: "Cuối cùng tôi xác nhận lại số một lần nữa."
      },
      伝言: {
        collocationJa: "田中への伝言",
        collocationVi: "lời nhắn cho Tanaka",
        exampleJa: "伝言は一つです。会議の日が変わりました。",
        exampleVi: "Có một lời nhắn: ngày họp đã thay đổi."
      }
    },
    grammar: {
      "～をお願いします": {
        structureJa:
          "かける人：［人］をお願いします。受ける人：お名前をお願いします。　例：課長をお願いします。",
        contrastJa: "田中さんをお願いします。／田中さんにお願いします。",
        contrastVi: "を: xin gặp anh Tanaka. に: nhờ anh Tanaka làm việc gì đó.",
        pitfallVi: "Đổi を thành に là đổi nghĩa. Muốn gặp ai trên điện thoại, luôn dùng を."
      },
      "～ています": {
        structureJa: "［人］は今＋［動詞て形］＋います。　例：田中は今、昼ご飯を食べています。",
        contrastJa: "席を外しています。／帰りました。",
        contrastVi:
          "Câu đầu: sẽ quay lại. Câu sau: hôm nay đã về hẳn. Khách cần biết khác biệt này.",
        pitfallVi:
          "Đừng kể quá chi tiết lý do vắng mặt, như đi vệ sinh. Chỉ cần 「席を外しています」 là đủ."
      }
    },
    productionTasks: [
      {
        promptJa: "電話が鳴りました。会社の名前を言って、相手の名前を聞いてください。",
        promptVi: "Điện thoại reo. Hãy nói tên công ty và hỏi tên người gọi.",
        modelJa: "はい、ABC会社です。すみません、お名前をお願いします。",
        modelVi: "Vâng, công ty ABC xin nghe. Xin lỗi, xin anh cho biết tên ạ."
      },
      {
        promptJa: "田中さんは席にいません。相手に言って、「伝えます」と言ってください。",
        promptVi: "Anh Tanaka không có ở chỗ. Hãy báo người gọi và nói sẽ chuyển lời.",
        modelJa: "田中は席を外しています。お電話のこと、田中に伝えます。",
        modelVi: "Tanaka hiện rời chỗ ạ. Tôi sẽ báo Tanaka là anh đã gọi."
      }
    ]
  },
  // A bad line, a new name and a number: everything has to be checked.
  "j5-w05-checkpoint": {
    dialogue: [
      turn(
        caller,
        "もしもし、ひかり工業の森です。佐藤さんをお願いします。",
        "もしもし、ひかりこうぎょうのもりです。さとうさんをおねがいします。",
        "A lô, tôi là Mori ở công ty công nghiệp Hikari. Cho tôi gặp anh Sato."
      ),
      turn(
        newHire,
        "すみません、お電話が少し遠いです。もう一度お名前をお願いします。",
        "すみません、おでんわがすこしとおいです。もういちどおなまえをおねがいします。",
        "Xin lỗi anh, tôi nghe hơi nhỏ. Xin anh nói lại tên ạ."
      ),
      turn(
        caller,
        "ひかり工業の、も、り、です。",
        "ひかりこうぎょうの、も、り、です。",
        "Mo-ri, ở công ty công nghiệp Hikari."
      ),
      turn(
        newHire,
        "森様ですね。少々お待ちください。佐藤を呼びます。",
        "もりさまですね。しょうしょうおまちください。さとうをよびます。",
        "Anh Mori ạ. Xin anh chờ một chút. Tôi gọi Sato ạ."
      ),
      turn(caller, "はい、お願いします。", "はい、おねがいします。", "Vâng, nhờ bạn."),
      turn(
        newHire,
        "お待たせしました。佐藤は今、別の電話に出ています。",
        "おまたせしました。さとうはいま、べつのでんわにでています。",
        "Cảm ơn anh đã chờ. Sato đang nghe một cuộc gọi khác ạ."
      ),
      turn(
        caller,
        "では、伝言をお願いします。電話をください。番号は五五五の一二三四です。",
        "では、でんごんをおねがいします。でんわをください。ばんごうはごごごのいちにさんよんです。",
        "Vậy cho tôi để lại lời nhắn: gọi lại cho tôi. Số là 555-1234."
      ),
      turn(
        newHire,
        "五五五の一二三四、ひかり工業の森様ですね。",
        "ごごごのいちにさんよん、ひかりこうぎょうのもりさまですね。",
        "555-1234, anh Mori ở công ty công nghiệp Hikari ạ."
      ),
      turn(
        caller,
        "はい、そうです。席に戻ったら、すぐお願いします。",
        "はい、そうです。せきにもどったら、すぐおねがいします。",
        "Đúng rồi. Anh ấy quay lại chỗ thì gọi ngay giúp tôi."
      ),
      turn(
        newHire,
        "わかりました。佐藤に伝えます。お電話ありがとうございました。",
        "わかりました。さとうにつたえます。おでんわありがとうございました。",
        "Vâng ạ. Tôi sẽ báo Sato. Cảm ơn anh đã gọi."
      )
    ],
    vocabulary: {
      電話: {
        collocationJa: "別の電話",
        collocationVi: "cuộc gọi khác",
        exampleJa: "電話の声が小さくて、聞こえません。",
        exampleVi: "Tiếng trong điện thoại nhỏ quá, tôi không nghe thấy."
      },
      担当者: {
        collocationJa: "別の担当者",
        collocationVi: "người phụ trách khác",
        exampleJa: "担当者が電話中ですから、伝言を聞きます。",
        exampleVi: "Người phụ trách đang nghe máy nên tôi ghi lời nhắn."
      },
      席: {
        collocationJa: "自分の席",
        collocationVi: "chỗ của mình",
        exampleJa: "佐藤さんが席に戻ったら、言います。",
        exampleVi: "Anh Sato quay lại chỗ thì tôi sẽ nói."
      },
      名前: {
        collocationJa: "名前を間違える",
        collocationVi: "nhầm tên",
        exampleJa: "お客様の名前を間違えました。すみません。",
        exampleVi: "Tôi đã nhầm tên khách. Xin lỗi."
      },
      番号: {
        collocationJa: "番号を読む",
        collocationVi: "đọc số",
        exampleJa: "番号は一つずつ、ゆっくり言います。",
        exampleVi: "Đọc số thì nói chậm từng chữ số."
      },
      伝言: {
        collocationJa: "急ぎの伝言",
        collocationVi: "lời nhắn gấp",
        exampleJa: "急ぎの伝言ですから、すぐ渡します。",
        exampleVi: "Lời nhắn gấp nên tôi đưa ngay."
      }
    },
    grammar: {
      "～をお願いします": {
        structureJa: "もう一度＋［名詞］＋をお願いします。　例：もう一度番号をお願いします。",
        contrastJa: "もう一度お願いします。／もう一度お名前をお願いします。",
        contrastVi: "Câu đầu xin nói lại tất cả. Câu sau xin nói lại đúng phần chưa rõ.",
        pitfallVi:
          "Khi không nghe rõ, đừng nói 「何ですか」 hay 「え？」 với khách. Hãy nói 「もう一度お願いします」."
      },
      "～ています": {
        structureJa: "［人］は＋［電話］に出ています。　例：田中は別の電話に出ています。",
        contrastJa: "電話に出ています。／電話をしています。",
        contrastVi:
          "Câu đầu: đang nghe máy vì có người gọi đến. Câu sau: đang nói chuyện điện thoại nói chung.",
        pitfallVi:
          "Trong tiếng Nhật, nghe điện thoại là 電話に出る, không phải 「電話を聞く」 như dịch từng chữ."
      }
    },
    productionTasks: [
      {
        promptJa: "電話の声が小さいです。名前が聞こえませんでした。もう一度聞いてください。",
        promptVi: "Tiếng trong điện thoại nhỏ nên bạn không nghe được tên. Hãy hỏi lại.",
        modelJa: "すみません、よく聞こえません。もう一度お名前をお願いします。",
        modelVi: "Xin lỗi anh, tôi không nghe rõ. Xin anh nói lại tên ạ."
      },
      {
        promptJa:
          "伝言のメモを読んで、佐藤さんに伝えてください。森様、五五五の一二三四、急ぎです。",
        promptVi: "Hãy đọc giấy nhắn và báo cho anh Sato: anh Mori, số 555-1234, gấp.",
        modelJa: "佐藤さん、森様から電話がありました。番号は五五五の一二三四です。急ぎです。",
        modelVi: "Anh Sato ơi, anh Mori đã gọi ạ. Số là 555-1234. Việc gấp ạ."
      }
    ]
  }
};
