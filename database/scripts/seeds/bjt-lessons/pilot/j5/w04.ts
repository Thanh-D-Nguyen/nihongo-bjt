import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";

// J5 week 4, by slug.
// A delivery changes and Lan learns the three parts of hōrensō: report, contact,
// consult. Every lesson is another small change on the same sales floor.

const newHire: PilotSpeaker = {
  speakerJa: "新入社員",
  speakerVi: "Nhân viên mới",
  voice: "female"
};
const senior: PilotSpeaker = { speakerJa: "先輩", speakerVi: "Tiền bối", voice: "male" };

export const J5_W04: Readonly<Record<string, PilotLesson>> = {
  // An order got bigger: Lan opens with ご報告があります.
  "j5-w04-l01": {
    dialogue: [
      turn(
        newHire,
        "田中さん、今、いいですか。ご報告があります。",
        "たなかさん、いま、いいですか。ごほうこくがあります。",
        "Anh Tanaka, bây giờ anh có rảnh không ạ? Em có việc cần báo cáo."
      ),
      turn(senior, "はい、どうぞ。", "はい、どうぞ。", "Ừ, em nói đi."),
      turn(
        newHire,
        "さくら商事から電話がありました。",
        "さくらしょうじからでんわがありました。",
        "Công ty Sakura vừa gọi điện ạ."
      ),
      turn(senior, "注文の話ですか。", "ちゅうもんのはなしですか。", "Chuyện đơn hàng à?"),
      turn(
        newHire,
        "はい。注文に変更がありました。いすが二十になりました。",
        "はい。ちゅうもんにへんこうがありました。いすがにじゅうになりました。",
        "Vâng. Đơn hàng có thay đổi. Số ghế tăng thành 20 cái ạ."
      ),
      turn(
        senior,
        "前は十でしたね。机も変わりましたか。",
        "まえはじゅうでしたね。つくえもかわりましたか。",
        "Trước là 10 nhỉ. Bàn cũng thay đổi à?"
      ),
      turn(
        newHire,
        "いいえ、机は同じです。五つです。",
        "いいえ、つくえはおなじです。いつつです。",
        "Không ạ, bàn vẫn giữ nguyên. 5 cái ạ."
      ),
      turn(
        senior,
        "わかりました。メモはありますか。",
        "わかりました。メモはありますか。",
        "Anh hiểu rồi. Em có ghi lại không?"
      ),
      turn(
        newHire,
        "はい、ここに書きました。電話の時間は十時です。",
        "はい、ここにかきました。でんわのじかんはじゅうじです。",
        "Vâng, em ghi ở đây ạ. Họ gọi lúc 10 giờ."
      ),
      turn(
        senior,
        "いい報告ですね。早く聞いて、よかったです。",
        "いいほうこくですね。はやくきいて、よかったです。",
        "Báo cáo tốt lắm. Được nghe sớm thế này thì hay quá."
      )
    ],
    vocabulary: {
      報告: {
        collocationJa: "先輩に報告する",
        collocationVi: "báo cáo với tiền bối",
        exampleJa: "電話の後で、すぐ報告しました。",
        exampleVi: "Sau cuộc gọi, tôi đã báo cáo ngay."
      },
      連絡: {
        collocationJa: "会社から連絡がある",
        collocationVi: "có liên lạc từ công ty",
        exampleJa: "さくら商事から連絡がありました。",
        exampleVi: "Công ty Sakura đã liên lạc."
      },
      相談: {
        collocationJa: "注文の相談",
        collocationVi: "trao đổi về đơn hàng",
        exampleJa: "注文の数を先輩に相談します。",
        exampleVi: "Tôi hỏi ý kiến tiền bối về số lượng đặt."
      },
      変更: {
        collocationJa: "注文の変更",
        collocationVi: "thay đổi đơn hàng",
        exampleJa: "数の変更をメモに書きました。",
        exampleVi: "Tôi đã ghi thay đổi số lượng vào giấy."
      },
      納品: {
        collocationJa: "いすの納品",
        collocationVi: "giao ghế",
        exampleJa: "いすの納品は来週です。",
        exampleVi: "Ghế sẽ được giao vào tuần sau."
      },
      時間: {
        collocationJa: "電話の時間",
        collocationVi: "thời gian gọi điện",
        exampleJa: "報告の時間は五分で大丈夫です。",
        exampleVi: "Báo cáo chỉ cần 5 phút là đủ."
      }
    },
    grammar: {
      "～になりました": {
        structureJa: "［数］＋になりました。　例：注文は三十になりました。",
        contrastJa: "二十になりました。／二十です。",
        contrastVi:
          "になりました cho biết con số đã thay đổi so với trước. です chỉ nói con số hiện tại.",
        pitfallVi:
          'Đừng dịch "đã thay đổi thành 20" thành 「二十に変更しました」 nếu người đổi là khách. 変更しました nghe như chính bạn đã đổi.'
      },
      "～てもいいですか": {
        structureJa: "［動詞て形］＋もいいですか。　例：今、報告してもいいですか。",
        contrastJa: "報告してもいいですか。／報告があります。",
        contrastVi:
          "Câu đầu xin phép. Câu sau báo rằng có việc. Cả hai đều mở đầu được cho báo cáo.",
        pitfallVi:
          "Đừng xông vào kể chuyện ngay. Người Nhật cần một câu mở như 「今、いいですか」 rồi mới đến nội dung."
      }
    },
    productionTasks: [
      {
        promptJa: "お客様から電話がありました。先輩に報告したいです。最初に何と言いますか。",
        promptVi: "Khách vừa gọi điện và bạn muốn báo cho tiền bối. Bạn mở lời thế nào?",
        modelJa: "すみません、ご報告があります。今、いいですか。",
        modelVi: "Xin lỗi anh, em có việc cần báo cáo ạ. Bây giờ anh có rảnh không ạ?"
      },
      {
        promptJa: "本の注文が五冊から八冊になりました。先輩に報告してください。",
        promptVi: "Đơn đặt sách tăng từ 5 lên 8 quyển. Hãy báo cho tiền bối.",
        modelJa: "注文に変更がありました。本は八冊になりました。",
        modelVi: "Đơn hàng có thay đổi ạ. Số sách thành 8 quyển."
      }
    ]
  },
  // Today's delivery moves from two to four o'clock.
  "j5-w04-l02": {
    dialogue: [
      turn(
        newHire,
        "田中さん、納品の時間に変更がありました。",
        "たなかさん、のうひんのじかんにへんこうがありました。",
        "Anh Tanaka ơi, giờ giao hàng có thay đổi ạ."
      ),
      turn(
        senior,
        "今日の納品ですね。何時になりましたか。",
        "きょうののうひんですね。なんじになりましたか。",
        "Đợt giao hôm nay nhỉ. Đổi thành mấy giờ?"
      ),
      turn(
        newHire,
        "納品は四時になりました。前は二時でした。",
        "のうひんはよじになりました。まえはにじでした。",
        "Giờ giao hàng đổi thành 4 giờ ạ. Trước đó là 2 giờ."
      ),
      turn(
        senior,
        "四時ですね。なぜ遅くなりましたか。",
        "よじですね。なぜおそくなりましたか。",
        "4 giờ nhỉ. Sao lại muộn hơn?"
      ),
      turn(
        newHire,
        "雨で、道がこんでいます。車が遅いです。",
        "あめで、みちがこんでいます。くるまがおそいです。",
        "Vì trời mưa nên đường đông, xe đi chậm ạ."
      ),
      turn(
        senior,
        "そうですか。連絡はいつ来ましたか。",
        "そうですか。れんらくはいつきましたか。",
        "Vậy à. Họ liên lạc lúc nào?"
      ),
      turn(
        newHire,
        "十分前です。電話で聞きました。",
        "じゅっぷんまえです。でんわでききました。",
        "10 phút trước ạ. Em nghe qua điện thoại."
      ),
      turn(
        senior,
        "わかりました。わたしの会議は三時までです。",
        "わかりました。わたしのかいぎはさんじまでです。",
        "Anh hiểu rồi. Cuộc họp của anh đến 3 giờ."
      ),
      turn(
        newHire,
        "では、四時は大丈夫ですね。",
        "では、よじはだいじょうぶですね。",
        "Vậy 4 giờ thì được ạ."
      ),
      turn(
        senior,
        "はい、大丈夫です。早い連絡、ありがとうございます。",
        "はい、だいじょうぶです。はやいれんらく、ありがとうございます。",
        "Ừ, được. Cảm ơn em đã báo sớm."
      )
    ],
    vocabulary: {
      報告: {
        collocationJa: "変更の報告",
        collocationVi: "báo cáo về thay đổi",
        exampleJa: "時間が変わったら、報告してください。",
        exampleVi: "Nếu giờ thay đổi thì hãy báo cáo."
      },
      連絡: {
        collocationJa: "早い連絡",
        collocationVi: "báo tin sớm",
        exampleJa: "十分前に連絡が来ました。",
        exampleVi: "Có tin báo cách đây 10 phút."
      },
      相談: {
        collocationJa: "時間の相談",
        collocationVi: "trao đổi về thời gian",
        exampleJa: "会議の時間は課長と相談します。",
        exampleVi: "Tôi sẽ trao đổi với trưởng ban về giờ họp."
      },
      変更: {
        collocationJa: "時間の変更",
        collocationVi: "thay đổi giờ",
        exampleJa: "四時への変更は大丈夫ですか。",
        exampleVi: "Đổi sang 4 giờ có được không ạ?"
      },
      納品: {
        collocationJa: "今日の納品",
        collocationVi: "đợt giao hàng hôm nay",
        exampleJa: "雨で納品が遅くなりました。",
        exampleVi: "Vì mưa nên hàng giao muộn."
      },
      時間: {
        collocationJa: "納品の時間",
        collocationVi: "giờ giao hàng",
        exampleJa: "時間は二時から四時になりました。",
        exampleVi: "Giờ đã đổi từ 2 giờ thành 4 giờ."
      }
    },
    grammar: {
      "～になりました": {
        structureJa: "［A］は＋［時間］＋になりました。　例：会議は五時になりました。",
        contrastJa: "四時になりました。／四時に来ました。",
        contrastVi: "Câu đầu: giờ đã đổi thành 4 giờ. Câu sau: đã đến lúc 4 giờ.",
        pitfallVi:
          '「四時になりました」 còn có nghĩa "đã 4 giờ rồi". Hãy nêu chủ đề 「納品は」 để người nghe không hiểu nhầm.'
      },
      "～てもいいですか": {
        structureJa: "［時間］に＋［動詞て形］＋もいいですか。　例：四時に始めてもいいですか。",
        contrastJa: "四時に来てもいいですか。／四時に来てください。",
        contrastVi: "Câu đầu xin phép mình đến. Câu sau yêu cầu người kia đến.",
        pitfallVi:
          "Hay nhầm ai làm hành động. ～てもいいですか luôn là việc của người nói, không dùng để nhờ người khác."
      }
    },
    productionTasks: [
      {
        promptJa: "会議は一時から二時になりました。先輩に知らせてください。",
        promptVi: "Cuộc họp dời từ 1 giờ sang 2 giờ. Hãy báo cho tiền bối.",
        modelJa: "会議の時間に変更がありました。会議は二時になりました。",
        modelVi: "Giờ họp có thay đổi ạ. Cuộc họp đổi thành 2 giờ."
      },
      {
        promptJa: "先輩が「納品は何時になりましたか」と聞きました。前は二時、今は四時です。",
        promptVi: "Tiền bối hỏi giờ giao hàng mới. Trước là 2 giờ, giờ là 4 giờ.",
        modelJa: "納品は四時になりました。二時ではありません。",
        modelVi: "Giờ giao hàng đổi thành 4 giờ ạ. Không phải 2 giờ nữa."
      }
    ]
  },
  // Lan passes the new time on to the warehouse. 担当の人 stands in the dialogue for
  // 担当者, which has no shared reading yet; the target sentence is in a model answer.
  "j5-w04-l03": {
    dialogue: [
      turn(
        senior,
        "ランさん、納品の時間は倉庫に言いましたか。",
        "ランさん、のうひんのじかんはそうこにいいましたか。",
        "Lan ơi, em đã báo giờ giao hàng cho kho chưa?"
      ),
      turn(
        newHire,
        "はい。担当の人に連絡しました。",
        "はい。たんとうのひとにれんらくしました。",
        "Rồi ạ. Em đã liên lạc với người phụ trách."
      ),
      turn(
        senior,
        "早いですね。担当は木村さんですか。",
        "はやいですね。たんとうはきむらさんですか。",
        "Nhanh nhỉ. Người phụ trách là anh Kimura à?"
      ),
      turn(
        newHire,
        "いいえ、今日は高橋さんです。木村さんは休みです。",
        "いいえ、きょうはたかはしさんです。きむらさんはやすみです。",
        "Không ạ, hôm nay là anh Takahashi. Anh Kimura nghỉ ạ."
      ),
      turn(
        senior,
        "そうですか。電話で話しましたか。",
        "そうですか。でんわではなしましたか。",
        "Vậy à. Em nói qua điện thoại à?"
      ),
      turn(
        newHire,
        "電話に出ませんでしたから、メールを送りました。",
        "でんわにでませんでしたから、メールをおくりました。",
        "Anh ấy không nghe máy nên em đã gửi email ạ."
      ),
      turn(senior, "返事は来ましたか。", "へんじはきましたか。", "Có trả lời chưa?"),
      turn(
        newHire,
        "いいえ、まだです。もう一度、電話してもいいですか。",
        "いいえ、まだです。もういちど、でんわしてもいいですか。",
        "Chưa ạ. Em gọi lại một lần nữa có được không ạ?"
      ),
      turn(
        senior,
        "はい、お願いします。返事が来たら教えてください。",
        "はい、おねがいします。へんじがきたらおしえてください。",
        "Ừ, nhờ em. Có trả lời thì báo anh nhé."
      ),
      turn(
        newHire,
        "わかりました。すぐ電話します。",
        "わかりました。すぐでんわします。",
        "Vâng ạ. Em gọi ngay đây ạ."
      )
    ],
    vocabulary: {
      報告: {
        collocationJa: "連絡の後の報告",
        collocationVi: "báo cáo sau khi liên lạc",
        exampleJa: "返事が来ましたから、先輩に報告します。",
        exampleVi: "Có trả lời rồi nên tôi báo cáo với tiền bối."
      },
      連絡: {
        collocationJa: "倉庫に連絡する",
        collocationVi: "liên lạc với kho",
        exampleJa: "高橋さんにメールで連絡しました。",
        exampleVi: "Tôi đã liên lạc với anh Takahashi qua email."
      },
      相談: {
        collocationJa: "担当の人に相談する",
        collocationVi: "hỏi ý kiến người phụ trách",
        exampleJa: "倉庫の人と納品の場所を相談しました。",
        exampleVi: "Tôi đã trao đổi với người ở kho về chỗ nhận hàng."
      },
      変更: {
        collocationJa: "変更を伝える",
        collocationVi: "báo lại thay đổi",
        exampleJa: "変更は全員に知らせましょう。",
        exampleVi: "Hãy báo thay đổi cho tất cả mọi người."
      },
      納品: {
        collocationJa: "倉庫への納品",
        collocationVi: "giao hàng đến kho",
        exampleJa: "納品の車は倉庫の前に止まります。",
        exampleVi: "Xe giao hàng dừng trước nhà kho."
      },
      時間: {
        collocationJa: "返事を待つ時間",
        collocationVi: "thời gian chờ trả lời",
        exampleJa: "時間がありませんから、電話しましょう。",
        exampleVi: "Không có thời gian nên hãy gọi điện đi."
      }
    },
    grammar: {
      "～になりました": {
        structureJa: "［人］が＋［担当］＋になりました。　例：高橋さんが担当になりました。",
        contrastJa: "担当は高橋さんになりました。／担当は高橋さんです。",
        contrastVi: "Câu đầu cho biết người phụ trách vừa đổi. Câu sau chỉ nói ai phụ trách.",
        pitfallVi:
          "Với tính từ đuôi い, bỏ い rồi thêm く: 「遅くなりました」. Nói 「遅いになりました」 là sai."
      },
      "～てもいいですか": {
        structureJa: "もう一度＋［動詞て形］＋もいいですか。　例：もう一度聞いてもいいですか。",
        contrastJa: "電話してもいいですか。／電話しましょうか。",
        contrastVi: "Câu đầu xin phép làm. Câu sau đề nghị làm giúp người nghe.",
        pitfallVi:
          "Người được liên lạc đi với に, không phải を: 「担当者を連絡しました」 là lỗi rất hay gặp của người Việt."
      }
    },
    productionTasks: [
      {
        promptJa: "会議の部屋が変わりました。担当者に連絡しました。先輩に報告してください。",
        promptVi: "Phòng họp thay đổi và bạn đã báo cho người phụ trách. Hãy báo lại với tiền bối.",
        modelJa: "会議の部屋が変わりましたから、担当者に連絡しました。",
        modelVi: "Phòng họp đã thay đổi nên em đã liên lạc với người phụ trách rồi ạ."
      },
      {
        promptJa:
          "メールを送りました。でも、返事がありません。電話したいです。先輩に聞いてください。",
        promptVi: "Bạn đã gửi email nhưng chưa có trả lời. Bạn muốn gọi điện. Hãy hỏi tiền bối.",
        modelJa: "まだ返事がありません。電話してもいいですか。",
        modelVi: "Vẫn chưa có trả lời ạ. Em gọi điện có được không ạ?"
      }
    ]
  },
  // The customer asks for an earlier delivery: Lan does not answer alone.
  "j5-w04-l04": {
    dialogue: [
      turn(
        newHire,
        "田中さん、少し相談してもいいですか。",
        "たなかさん、すこしそうだんしてもいいですか。",
        "Anh Tanaka ơi, em có thể trao đổi một chút không ạ?"
      ),
      turn(
        senior,
        "はい、いいですよ。どうしましたか。",
        "はい、いいですよ。どうしましたか。",
        "Ừ, được. Có chuyện gì vậy?"
      ),
      turn(
        newHire,
        "お客様から連絡がありました。納品を早くしたいです。",
        "おきゃくさまかられんらくがありました。のうひんをはやくしたいです。",
        "Khách vừa liên lạc ạ. Họ muốn nhận hàng sớm hơn."
      ),
      turn(senior, "いつがいいですか。", "いつがいいですか。", "Họ muốn khi nào?"),
      turn(
        newHire,
        "水曜日です。今の予定は金曜日です。",
        "すいようびです。いまのよていはきんようびです。",
        "Thứ Tư ạ. Lịch hiện tại là thứ Sáu."
      ),
      turn(
        senior,
        "水曜日は車がありません。木曜日はどうですか。",
        "すいようびはくるまがありません。もくようびはどうですか。",
        "Thứ Tư không có xe. Thứ Năm thì sao?"
      ),
      turn(
        newHire,
        "木曜日ですね。お客様に聞いてもいいですか。",
        "もくようびですね。おきゃくさまにきいてもいいですか。",
        "Thứ Năm ạ. Em hỏi khách có được không ạ?"
      ),
      turn(
        senior,
        "はい。時間は午前でも午後でも大丈夫です。",
        "はい。じかんはごぜんでもごごでもだいじょうぶです。",
        "Ừ. Buổi sáng hay buổi chiều đều được."
      ),
      turn(
        newHire,
        "わかりました。相談して、よかったです。",
        "わかりました。そうだんして、よかったです。",
        "Em hiểu rồi. May mà em đã hỏi anh ạ."
      ),
      turn(
        senior,
        "はい。変更の前に、いつも相談してください。",
        "はい。へんこうのまえに、いつもそうだんしてください。",
        "Ừ. Trước khi thay đổi gì, em luôn hỏi ý kiến nhé."
      )
    ],
    vocabulary: {
      報告: {
        collocationJa: "相談と報告",
        collocationVi: "hỏi ý kiến và báo cáo",
        exampleJa: "お客様の返事を、後で報告します。",
        exampleVi: "Lát nữa tôi sẽ báo cáo câu trả lời của khách."
      },
      連絡: {
        collocationJa: "お客様への連絡",
        collocationVi: "liên lạc với khách",
        exampleJa: "お客様への連絡は、相談の後にします。",
        exampleVi: "Tôi liên lạc với khách sau khi hỏi ý kiến."
      },
      相談: {
        collocationJa: "先輩に相談する",
        collocationVi: "hỏi ý kiến tiền bối",
        exampleJa: "一人で決めないで、相談しましょう。",
        exampleVi: "Đừng quyết định một mình, hãy hỏi ý kiến."
      },
      変更: {
        collocationJa: "日にちの変更",
        collocationVi: "đổi ngày",
        exampleJa: "木曜日への変更は難しいですか。",
        exampleVi: "Đổi sang thứ Năm có khó không ạ?"
      },
      納品: {
        collocationJa: "早い納品",
        collocationVi: "giao hàng sớm",
        exampleJa: "お客様は早い納品がいいです。",
        exampleVi: "Khách muốn giao hàng sớm."
      },
      時間: {
        collocationJa: "相談の時間",
        collocationVi: "thời gian trao đổi",
        exampleJa: "三分だけ、時間をください。",
        exampleVi: "Xin anh cho em 3 phút thôi ạ."
      }
    },
    grammar: {
      "～になりました": {
        structureJa: "［曜日］＋になりました。　例：納品は木曜日になりました。",
        contrastJa: "木曜日になりました。／木曜日にしました。",
        contrastVi:
          "になりました: kết quả đã được chốt. にしました: chính mình đã quyết định chọn.",
        pitfallVi:
          "Khi chưa chốt với khách, đừng nói 「木曜日になりました」. Hãy nói 「木曜日はどうですか」 vì đây mới là đề nghị."
      },
      "～てもいいですか": {
        structureJa: "少し＋［動詞て形］＋もいいですか。　例：少し話してもいいですか。",
        contrastJa: "相談してもいいですか。／相談してください。",
        contrastVi: "Câu đầu: tôi xin hỏi ý kiến. Câu sau: hãy hỏi ý kiến (người khác đi).",
        pitfallVi:
          "Câu trả lời từ chối không phải là 「いいえ、いけません」 với đồng nghiệp. Tự nhiên hơn là 「すみません、今はちょっと…」."
      }
    },
    productionTasks: [
      {
        promptJa: "仕事で問題があります。先輩の意見を聞きたいです。最初に何と言いますか。",
        promptVi:
          "Bạn gặp vấn đề trong công việc và muốn nghe ý kiến tiền bối. Bạn mở lời thế nào?",
        modelJa: "すみません、少し相談してもいいですか。五分で終わります。",
        modelVi: "Xin lỗi anh, em có thể trao đổi một chút không ạ? Chỉ 5 phút thôi ạ."
      },
      {
        promptJa: "お客様は納品を午前にしたいです。今の予定は午後です。先輩に相談してください。",
        promptVi:
          "Khách muốn nhận hàng buổi sáng, lịch hiện tại là buổi chiều. Hãy hỏi ý kiến tiền bối.",
        modelJa: "お客様は午前の納品がいいです。午前に変更してもいいですか。",
        modelVi: "Khách muốn nhận hàng buổi sáng ạ. Em đổi sang buổi sáng có được không ạ?"
      }
    ]
  },
  // The goods are here. Lan does not guess the next step, she asks.
  "j5-w04-l05": {
    dialogue: [
      turn(
        newHire,
        "田中さん、納品が終わりました。箱は八つです。",
        "たなかさん、のうひんがおわりました。はこはやっつです。",
        "Anh Tanaka ơi, hàng đã giao xong ạ. Có 8 thùng."
      ),
      turn(
        senior,
        "お疲れ様です。数は合っていますか。",
        "おつかれさまです。かずはあっていますか。",
        "Em vất vả rồi. Số lượng có khớp không?"
      ),
      turn(
        newHire,
        "はい、紙と同じです。次はどうしますか。",
        "はい、かみとおなじです。つぎはどうしますか。",
        "Có ạ, giống trên giấy. Tiếp theo làm thế nào ạ?"
      ),
      turn(
        senior,
        "次は在庫を数えてください。",
        "つぎはざいこをかぞえてください。",
        "Tiếp theo em đếm hàng tồn kho nhé."
      ),
      turn(
        newHire,
        "在庫ですね。箱を開けてもいいですか。",
        "ざいこですね。はこをあけてもいいですか。",
        "Hàng tồn kho ạ. Em mở thùng có được không ạ?"
      ),
      turn(
        senior,
        "はい、二つだけ開けてください。中を見て、写真を撮ります。",
        "はい、ふたつだけあけてください。なかをみて、しゃしんをとります。",
        "Ừ, em chỉ mở 2 thùng thôi. Xem bên trong rồi chụp ảnh nhé."
      ),
      turn(
        newHire,
        "わかりました。写真は田中さんに送りますか。",
        "わかりました。しゃしんはたなかさんにおくりますか。",
        "Vâng ạ. Ảnh em gửi cho anh ạ?"
      ),
      turn(
        senior,
        "はい。それから、倉庫に連絡してください。",
        "はい。それから、そうこにれんらくしてください。",
        "Ừ. Sau đó em liên lạc với kho nhé."
      ),
      turn(
        newHire,
        "はい。在庫、写真、連絡ですね。",
        "はい。ざいこ、しゃしん、れんらくですね。",
        "Vâng. Tồn kho, chụp ảnh, liên lạc ạ."
      ),
      turn(
        senior,
        "はい。終わったら、報告をお願いします。",
        "はい。おわったら、ほうこくをおねがいします。",
        "Đúng rồi. Xong thì em báo cáo nhé."
      )
    ],
    vocabulary: {
      報告: {
        collocationJa: "仕事の後の報告",
        collocationVi: "báo cáo sau công việc",
        exampleJa: "在庫の数を報告してください。",
        exampleVi: "Hãy báo cáo số lượng tồn kho."
      },
      連絡: {
        collocationJa: "写真で連絡する",
        collocationVi: "báo bằng hình ảnh",
        exampleJa: "数が違う時は、すぐ連絡します。",
        exampleVi: "Khi số lượng sai, tôi báo ngay."
      },
      相談: {
        collocationJa: "次の仕事の相談",
        collocationVi: "trao đổi về việc tiếp theo",
        exampleJa: "わからない時は、先に相談します。",
        exampleVi: "Khi không biết, tôi hỏi ý kiến trước."
      },
      変更: {
        collocationJa: "数の変更",
        collocationVi: "thay đổi số lượng",
        exampleJa: "在庫の場所に変更はありません。",
        exampleVi: "Chỗ để hàng tồn kho không thay đổi."
      },
      納品: {
        collocationJa: "納品の箱",
        collocationVi: "thùng hàng giao đến",
        exampleJa: "納品が終わったら、紙に名前を書きます。",
        exampleVi: "Giao hàng xong thì ký tên vào giấy."
      },
      時間: {
        collocationJa: "数える時間",
        collocationVi: "thời gian đếm",
        exampleJa: "在庫を数えますから、時間がかかります。",
        exampleVi: "Phải đếm hàng tồn nên mất thời gian."
      }
    },
    grammar: {
      "～になりました": {
        structureJa: "［名詞］が＋［数］＋になりました。　例：箱が八つになりました。",
        contrastJa: "八つになりました。／八つあります。",
        contrastVi: "Câu đầu nói số lượng thay đổi thành 8. Câu sau chỉ nói đang có 8.",
        pitfallVi:
          "Khi đếm đồ vật chung chung dùng 一つ, 二つ… Đừng dùng 「八箱になりました」 lẫn với 「八つになりました」 trong cùng một báo cáo."
      },
      "～てもいいですか": {
        structureJa: "［物］を＋［動詞て形］＋もいいですか。　例：写真を撮ってもいいですか。",
        contrastJa: "開けてもいいですか。／開けましたか。",
        contrastVi: "Câu đầu xin phép trước khi làm. Câu sau hỏi việc đã làm chưa.",
        pitfallVi:
          "Đừng mở trước rồi mới hỏi. Ở công ty Nhật, xin phép bằng ～てもいいですか trước khi chạm vào hàng là an toàn nhất."
      }
    },
    productionTasks: [
      {
        promptJa: "コピーが全部終わりました。次の仕事がわかりません。先輩に聞いてください。",
        promptVi: "Bạn đã photo xong hết và không biết làm gì tiếp. Hãy hỏi tiền bối.",
        modelJa: "コピーは終わりました。次はどうしますか。",
        modelVi: "Em photo xong rồi ạ. Tiếp theo làm thế nào ạ?"
      },
      {
        promptJa: "箱の中を見たいです。でも、まだ開けていません。先輩に聞いてください。",
        promptVi: "Bạn muốn xem bên trong thùng nhưng chưa mở. Hãy xin phép tiền bối.",
        modelJa: "中を確認したいです。この箱を開けてもいいですか。",
        modelVi: "Em muốn kiểm tra bên trong. Em mở thùng này có được không ạ?"
      }
    ]
  },
  // One change, handled with all three: report, contact, consult, next step.
  "j5-w04-review": {
    dialogue: [
      turn(
        newHire,
        "田中さん、ご報告があります。明日の納品に変更がありました。",
        "たなかさん、ごほうこくがあります。あしたののうひんにへんこうがありました。",
        "Anh Tanaka ơi, em có việc cần báo cáo ạ. Đợt giao hàng ngày mai có thay đổi."
      ),
      turn(
        senior,
        "はい。何が変わりましたか。",
        "はい。なにがかわりましたか。",
        "Ừ. Cái gì thay đổi?"
      ),
      turn(
        newHire,
        "時間です。納品は四時になりました。",
        "じかんです。のうひんはよじになりました。",
        "Giờ giấc ạ. Giờ giao hàng đổi thành 4 giờ."
      ),
      turn(
        senior,
        "そうですか。倉庫は知っていますか。",
        "そうですか。そうこはしっていますか。",
        "Vậy à. Bên kho biết chưa?"
      ),
      turn(
        newHire,
        "はい。担当の高橋さんに、もう連絡しました。",
        "はい。たんとうのたかはしさんに、もうれんらくしました。",
        "Rồi ạ. Em đã liên lạc với anh Takahashi phụ trách."
      ),
      turn(
        senior,
        "いいですね。ほかに何かありますか。",
        "いいですね。ほかになにかありますか。",
        "Tốt. Còn gì nữa không?"
      ),
      turn(
        newHire,
        "はい。少し相談してもいいですか。四時に会議があります。",
        "はい。すこしそうだんしてもいいですか。よじにかいぎがあります。",
        "Có ạ. Em trao đổi một chút được không ạ? 4 giờ em có cuộc họp."
      ),
      turn(
        senior,
        "会議はわたしが出ます。ランさんは倉庫に行ってください。",
        "かいぎはわたしがでます。ランさんはそうこにいってください。",
        "Cuộc họp để anh dự. Lan xuống kho nhé."
      ),
      turn(
        newHire,
        "ありがとうございます。納品の後、次はどうしますか。",
        "ありがとうございます。のうひんのあと、つぎはどうしますか。",
        "Em cảm ơn anh. Sau khi nhận hàng thì tiếp theo làm thế nào ạ?"
      ),
      turn(
        senior,
        "箱の数を数えて、わたしに報告してください。",
        "はこのかずをかぞえて、わたしにほうこくしてください。",
        "Em đếm số thùng rồi báo cáo cho anh."
      )
    ],
    vocabulary: {
      報告: {
        collocationJa: "短い報告",
        collocationVi: "báo cáo ngắn gọn",
        exampleJa: "報告は最初に大切なことを言います。",
        exampleVi: "Khi báo cáo, nói điều quan trọng trước."
      },
      連絡: {
        collocationJa: "全員に連絡する",
        collocationVi: "báo cho tất cả mọi người",
        exampleJa: "時間の変更を全員に連絡しました。",
        exampleVi: "Tôi đã báo việc đổi giờ cho tất cả mọi người."
      },
      相談: {
        collocationJa: "早い相談",
        collocationVi: "hỏi ý kiến sớm",
        exampleJa: "会議と納品が同じ時間です。相談しましょう。",
        exampleVi: "Cuộc họp trùng giờ giao hàng. Hãy cùng trao đổi."
      },
      変更: {
        collocationJa: "明日の変更",
        collocationVi: "thay đổi của ngày mai",
        exampleJa: "変更は二つあります。時間と場所です。",
        exampleVi: "Có hai thay đổi: giờ và địa điểm."
      },
      納品: {
        collocationJa: "明日の納品",
        collocationVi: "đợt giao hàng ngày mai",
        exampleJa: "明日の納品は箱が十二あります。",
        exampleVi: "Đợt giao hàng ngày mai có 12 thùng."
      },
      時間: {
        collocationJa: "同じ時間",
        collocationVi: "cùng giờ",
        exampleJa: "時間が変わりましたから、注意してください。",
        exampleVi: "Giờ đã đổi, xin hãy chú ý."
      }
    },
    grammar: {
      "～になりました": {
        structureJa: "［A］から＋［B］＋になりました。　例：二時から四時になりました。",
        contrastJa: "二時から四時になりました。／二時から四時までです。",
        contrastVi: "Câu đầu: đổi từ 2 giờ thành 4 giờ. Câu sau: kéo dài từ 2 giờ đến 4 giờ.",
        pitfallVi:
          'Thấy 「二時から」 đừng vội hiểu là "bắt đầu từ 2 giờ". Nghe hết câu: có になりました thì đó là giờ cũ.'
      },
      "～てもいいですか": {
        structureJa: "［動詞て形］＋もいいですか。　はい、どうぞ。　例：ここに座ってもいいですか。",
        contrastJa: "はい、いいですよ。／はい、いいです。",
        contrastVi:
          'Khi cho phép, thêm よ hoặc nói どうぞ nghe thân thiện. いいです một mình có thể bị hiểu là "thôi, không cần".',
        pitfallVi:
          "Khi được phép, nhớ đáp lại 「ありがとうございます」. Im lặng rồi làm luôn dễ bị xem là thiếu lễ phép."
      }
    },
    productionTasks: [
      {
        promptJa:
          "明日の会議が十時から一時になりました。担当者にも知らせました。先輩に報告してください。",
        promptVi:
          "Cuộc họp ngày mai dời từ 10 giờ sang 1 giờ và bạn đã báo người phụ trách. Hãy báo cáo.",
        modelJa: "ご報告があります。明日の会議は一時になりました。担当者に連絡しました。",
        modelVi:
          "Em có việc cần báo cáo ạ. Cuộc họp ngày mai đổi thành 1 giờ. Em đã liên lạc với người phụ trách rồi ạ."
      },
      {
        promptJa: "一時に別の仕事があります。どうするか、先輩に相談してください。",
        promptVi: "Lúc 1 giờ bạn có việc khác. Hãy hỏi ý kiến tiền bối nên làm thế nào.",
        modelJa: "少し相談してもいいですか。一時に別の仕事があります。どうしますか。",
        modelVi:
          "Em trao đổi một chút được không ạ? Lúc 1 giờ em có việc khác. Em nên làm thế nào ạ?"
      }
    ]
  },
  // The delivery slips to tomorrow, but the guest needs a sample today.
  "j5-w04-checkpoint": {
    dialogue: [
      turn(
        newHire,
        "田中さん、急ぎのご報告があります。",
        "たなかさん、いそぎのごほうこくがあります。",
        "Anh Tanaka ơi, em có việc gấp cần báo cáo ạ."
      ),
      turn(senior, "どうぞ。何ですか。", "どうぞ。なんですか。", "Em nói đi. Việc gì vậy?"),
      turn(
        newHire,
        "今日の納品が、明日の朝になりました。車の故障です。",
        "きょうののうひんが、あしたのあさになりました。くるまのこしょうです。",
        "Đợt giao hàng hôm nay dời sang sáng mai rồi ạ. Do xe bị hỏng."
      ),
      turn(
        senior,
        "明日ですか。今日、三時にお客様が来ます。見本が必要です。",
        "あしたですか。きょう、さんじにおきゃくさまがきます。みほんがひつようです。",
        "Ngày mai à? Hôm nay 3 giờ khách đến. Mình cần hàng mẫu."
      ),
      turn(
        newHire,
        "はい。それで相談です。倉庫に古い見本が一つあります。",
        "はい。それでそうだんです。そうこにふるいみほんがひとつあります。",
        "Vâng. Vì vậy em muốn hỏi ý kiến ạ. Trong kho có một mẫu cũ."
      ),
      turn(senior, "色は同じですか。", "いろはおなじですか。", "Màu có giống không?"),
      turn(
        newHire,
        "はい、同じです。その見本を使ってもいいですか。",
        "はい、おなじです。そのみほんをつかってもいいですか。",
        "Giống ạ. Mình dùng mẫu đó có được không ạ?"
      ),
      turn(
        senior,
        "いいですよ。お客様にはわたしが説明します。",
        "いいですよ。おきゃくさまにはわたしがせつめいします。",
        "Được. Để anh giải thích với khách."
      ),
      turn(
        newHire,
        "ありがとうございます。倉庫の担当に連絡します。その次はどうしますか。",
        "ありがとうございます。そうこのたんとうにれんらくします。そのつぎはどうしますか。",
        "Em cảm ơn anh. Em sẽ liên lạc với người phụ trách kho. Sau đó làm thế nào ạ?"
      ),
      turn(
        senior,
        "見本を持ってきてください。時間はまだあります。",
        "みほんをもってきてください。じかんはまだあります。",
        "Em mang mẫu đến đây nhé. Vẫn còn thời gian."
      )
    ],
    vocabulary: {
      報告: {
        collocationJa: "急ぎの報告",
        collocationVi: "báo cáo gấp",
        exampleJa: "悪い話も早く報告します。",
        exampleVi: "Chuyện không hay cũng phải báo cáo sớm."
      },
      連絡: {
        collocationJa: "朝の連絡",
        collocationVi: "tin báo buổi sáng",
        exampleJa: "車の会社から連絡を待っています。",
        exampleVi: "Tôi đang chờ tin từ công ty xe."
      },
      相談: {
        collocationJa: "見本の相談",
        collocationVi: "trao đổi về hàng mẫu",
        exampleJa: "先輩に相談したら、すぐ決まりました。",
        exampleVi: "Hỏi tiền bối xong là quyết được ngay."
      },
      変更: {
        collocationJa: "急な変更",
        collocationVi: "thay đổi gấp",
        exampleJa: "急な変更でしたが、大丈夫でした。",
        exampleVi: "Thay đổi gấp nhưng mọi việc vẫn ổn."
      },
      納品: {
        collocationJa: "納品の日",
        collocationVi: "ngày giao hàng",
        exampleJa: "納品は明日の朝八時です。",
        exampleVi: "Hàng sẽ được giao lúc 8 giờ sáng mai."
      },
      時間: {
        collocationJa: "お客様が来る時間",
        collocationVi: "giờ khách đến",
        exampleJa: "まだ時間がありますから、大丈夫です。",
        exampleVi: "Vẫn còn thời gian nên không sao."
      }
    },
    grammar: {
      "～になりました": {
        structureJa: "［日］の［朝・午後］＋になりました。　例：会議は明日の朝になりました。",
        contrastJa: "明日になりました。／明日です。",
        contrastVi:
          "になりました nhấn mạnh rằng kế hoạch đã khác trước, người nghe cần chỉnh lịch.",
        pitfallVi:
          "Báo tin dời lịch mà chỉ nói 「納品は明日です」 thì người nghe không biết là có thay đổi. Dùng になりました."
      },
      "～てもいいですか": {
        structureJa:
          "その＋［名詞］を＋［動詞て形］＋もいいですか。　例：そのペンを借りてもいいですか。",
        contrastJa: "使ってもいいですか。／使えますか。",
        contrastVi:
          "Câu đầu xin phép. Câu sau hỏi có dùng được không, ví dụ máy có hoạt động không.",
        pitfallVi:
          "Sau khi xin phép và được đồng ý, đừng hỏi lại lần nữa. Hãy nói mình sẽ làm: 「では、使います」."
      }
    },
    productionTasks: [
      {
        promptJa: "今日の会議が明日になりました。理由は課長の出張です。先輩に報告してください。",
        promptVi: "Cuộc họp hôm nay dời sang ngày mai vì trưởng ban đi công tác. Hãy báo cáo.",
        modelJa: "ご報告があります。今日の会議は明日になりました。課長が出張ですから。",
        modelVi:
          "Em có việc cần báo cáo ạ. Cuộc họp hôm nay dời sang ngày mai, vì trưởng ban đi công tác ạ."
      },
      {
        promptJa:
          "会議の部屋にプロジェクターがありません。隣の部屋のを使いたいです。相談してください。",
        promptVi:
          "Phòng họp không có máy chiếu. Bạn muốn dùng cái ở phòng bên. Hãy hỏi ý kiến tiền bối.",
        modelJa: "相談があります。隣の部屋のプロジェクターを使ってもいいですか。",
        modelVi: "Em muốn hỏi ý kiến ạ. Em dùng máy chiếu của phòng bên cạnh có được không ạ?"
      }
    ]
  }
};
