import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";

// J5 week 8, by slug.
// Finding a time for a talk with Tanaka and a date for documents. The first
// proposal often does not fit, so every lesson ends with a day and an hour.

const newHire: PilotSpeaker = {
  speakerJa: "新入社員",
  speakerVi: "Nhân viên mới",
  voice: "female"
};
const senior: PilotSpeaker = { speakerJa: "先輩", speakerVi: "Tiền bối", voice: "male" };

export const J5_W08: Readonly<Record<string, PilotLesson>> = {
  // Lan wants a talk about her first month and asks for a day.
  "j5-w08-l01": {
    dialogue: [
      turn(
        newHire,
        "田中さん、今週、面談の時間をもらえますか。",
        "たなかさん、こんしゅう、めんだんのじかんをもらえますか。",
        "Anh Tanaka ơi, tuần này anh cho em xin thời gian nói chuyện riêng được không ạ?"
      ),
      turn(
        senior,
        "はい、いいですよ。何の話ですか。",
        "はい、いいですよ。なんのはなしですか。",
        "Được chứ. Em muốn nói chuyện gì?"
      ),
      turn(
        newHire,
        "一か月の仕事の話です。火曜日は空いていますか。",
        "いっかげつのしごとのはなしです。かようびはあいていますか。",
        "Về công việc một tháng qua ạ. Thứ Ba anh có trống không ạ?"
      ),
      turn(
        senior,
        "火曜日ですね。予定を見ます。",
        "かようびですね。よていをみます。",
        "Thứ Ba nhỉ. Để anh xem lịch."
      ),
      turn(newHire, "はい、お願いします。", "はい、おねがいします。", "Vâng, nhờ anh ạ."),
      turn(
        senior,
        "火曜日は午後なら空いています。",
        "かようびはごごならあいています。",
        "Thứ Ba thì buổi chiều anh rảnh."
      ),
      turn(
        newHire,
        "ありがとうございます。わたしも午後は都合がいいです。",
        "ありがとうございます。わたしもごごはつごうがいいです。",
        "Em cảm ơn anh. Buổi chiều em cũng tiện ạ."
      ),
      turn(
        senior,
        "三十分で大丈夫ですか。",
        "さんじゅっぷんでだいじょうぶですか。",
        "30 phút có đủ không?"
      ),
      turn(
        newHire,
        "はい、三十分で大丈夫です。部屋はわたしが予約します。",
        "はい、さんじゅっぷんでだいじょうぶです。へやはわたしがよやくします。",
        "Vâng, 30 phút là đủ ạ. Em sẽ đặt phòng."
      ),
      turn(
        senior,
        "では、火曜日の午後に話しましょう。",
        "では、かようびのごごにはなしましょう。",
        "Vậy chiều thứ Ba mình nói chuyện nhé."
      )
    ],
    vocabulary: {
      予定: {
        collocationJa: "予定を見る",
        collocationVi: "xem lịch",
        exampleJa: "田中さんの予定をカレンダーで見ました。",
        exampleVi: "Tôi đã xem lịch của anh Tanaka."
      },
      締切: {
        collocationJa: "予約の締切",
        collocationVi: "hạn đặt chỗ",
        exampleJa: "部屋の予約の締切は月曜日です。",
        exampleVi: "Hạn đặt phòng là thứ Hai."
      },
      都合: {
        collocationJa: "都合がいい",
        collocationVi: "tiện, thuận lợi",
        exampleJa: "火曜日は都合がいいですか。",
        exampleVi: "Thứ Ba anh có tiện không?"
      },
      変更: {
        collocationJa: "予定の変更",
        collocationVi: "thay đổi lịch",
        exampleJa: "面談の日を変更しました。",
        exampleVi: "Tôi đã đổi ngày nói chuyện."
      },
      今週: {
        collocationJa: "今週の火曜日",
        collocationVi: "thứ Ba tuần này",
        exampleJa: "今週は会議が多いです。",
        exampleVi: "Tuần này có nhiều cuộc họp."
      },
      間に合う: {
        collocationJa: "面談に間に合う",
        collocationVi: "kịp buổi nói chuyện",
        exampleJa: "二時の面談に間に合いました。",
        exampleVi: "Tôi đã kịp buổi nói chuyện lúc 2 giờ."
      }
    },
    grammar: {
      "～は空いていますか": {
        structureJa:
          "［曜日］＋は空いていますか。　答え：［時間］なら空いています。　例：木曜日は空いていますか。",
        contrastJa: "空いていますか。／暇ですか。",
        contrastVi:
          'Câu đầu hỏi lịch trong công việc. Câu sau nghĩa là "rảnh rỗi à", nghe thiếu lịch sự với tiền bối.',
        pitfallVi:
          'Người Việt hay dịch "anh có rảnh không" thành 「暇ですか」. Với người trên, hãy hỏi ngày đó có trống không.'
      },
      "～までに": {
        structureJa: "［曜日］までに＋［動詞］。　例：月曜日までに予約します。",
        contrastJa: "火曜日までに話します。／火曜日に話します。",
        contrastVi: "Câu đầu: muộn nhất là thứ Ba. Câu sau: đúng vào thứ Ba.",
        pitfallVi:
          '「までに」 không dùng cho việc kéo dài như 待つ. "Chờ đến thứ Ba" là 「火曜日まで待ちます」.'
      }
    },
    productionTasks: [
      {
        promptJa: "来週、先輩と三十分話したいです。火曜日がいいです。聞いてください。",
        promptVi: "Tuần sau bạn muốn nói chuyện với tiền bối 30 phút, tốt nhất là thứ Ba. Hãy hỏi.",
        modelJa: "来週の火曜日は空いていますか。三十分お願いしたいです。",
        modelVi: "Thứ Ba tuần sau anh có trống không ạ? Em xin anh 30 phút ạ."
      },
      {
        promptJa: "友達が「火曜日は空いていますか」と聞きました。午前は会議、午後は大丈夫です。",
        promptVi: "Bạn đồng nghiệp hỏi thứ Ba bạn có trống không. Sáng bạn họp, chiều thì được.",
        modelJa: "火曜日は午前に会議があります。午後なら空いています。",
        modelVi: "Thứ Ba buổi sáng mình có họp. Buổi chiều thì mình trống."
      }
    ]
  },
  // The day is fixed; now the hour, in between two other jobs.
  "j5-w08-l02": {
    dialogue: [
      turn(
        senior,
        "ランさん、面談の時間を決めましょう。何時がいいですか。",
        "ランさん、めんだんのじかんをきめましょう。なんじがいいですか。",
        "Lan ơi, mình chốt giờ nói chuyện nhé. Em muốn mấy giờ?"
      ),
      turn(newHire, "三時はどうですか。", "さんじはどうですか。", "3 giờ thì thế nào ạ?"),
      turn(
        senior,
        "三時は大丈夫です。その前に電話が一つありますけど。",
        "さんじはだいじょうぶです。そのまえにでんわがひとつありますけど。",
        "3 giờ thì được. Nhưng trước đó anh có một cuộc gọi."
      ),
      turn(
        newHire,
        "電話は何時に終わりますか。",
        "でんわはなんじにおわりますか。",
        "Cuộc gọi mấy giờ xong ạ?"
      ),
      turn(
        senior,
        "二時五十分ごろです。間に合います。",
        "にじごじゅっぷんごろです。まにあいます。",
        "Khoảng 2 giờ 50. Kịp mà."
      ),
      turn(
        newHire,
        "よかったです。場所は二階の部屋です。",
        "よかったです。ばしょはにかいのへやです。",
        "Tốt quá ạ. Địa điểm là phòng ở tầng hai."
      ),
      turn(
        senior,
        "二階ですね。資料は必要ですか。",
        "にかいですね。しりょうはひつようですか。",
        "Tầng hai nhỉ. Có cần tài liệu không?"
      ),
      turn(
        newHire,
        "はい。月曜日までに、一枚、作ります。",
        "はい。げつようびまでに、いちまい、つくります。",
        "Có ạ. Em sẽ làm một tờ trước thứ Hai."
      ),
      turn(
        senior,
        "いいですね。では、火曜日の三時、二階ですね。",
        "いいですね。では、かようびのさんじ、にかいですね。",
        "Tốt. Vậy 3 giờ thứ Ba, tầng hai nhé."
      ),
      turn(
        newHire,
        "はい。カレンダーに予定を入れます。",
        "はい。カレンダーによていをいれます。",
        "Vâng. Em sẽ đưa lịch vào ạ."
      )
    ],
    vocabulary: {
      予定: {
        collocationJa: "予定を入れる",
        collocationVi: "đưa vào lịch",
        exampleJa: "三時の予定をカレンダーに入れました。",
        exampleVi: "Tôi đã đưa lịch 3 giờ vào."
      },
      締切: {
        collocationJa: "月曜日の締切",
        collocationVi: "hạn thứ Hai",
        exampleJa: "一枚だけですから、締切は大丈夫です。",
        exampleVi: "Chỉ có một tờ nên hạn chót không thành vấn đề."
      },
      都合: {
        collocationJa: "都合を聞く",
        collocationVi: "hỏi xem có tiện không",
        exampleJa: "相手の都合を先に聞きます。",
        exampleVi: "Tôi hỏi người kia có tiện không trước."
      },
      変更: {
        collocationJa: "場所の変更",
        collocationVi: "thay đổi địa điểm",
        exampleJa: "場所を二階に変更しました。",
        exampleVi: "Tôi đã đổi địa điểm sang tầng hai."
      },
      今週: {
        collocationJa: "今週の面談",
        collocationVi: "buổi nói chuyện tuần này",
        exampleJa: "今週の面談は三十分です。",
        exampleVi: "Buổi nói chuyện tuần này dài 30 phút."
      },
      間に合う: {
        collocationJa: "三時に間に合う",
        collocationVi: "kịp lúc 3 giờ",
        exampleJa: "電話が長くて、間に合いませんでした。",
        exampleVi: "Cuộc gọi dài quá nên tôi không kịp."
      }
    },
    grammar: {
      "～は空いていますか": {
        structureJa: "［時間］＋は空いていますか。　例：四時は空いていますか。",
        contrastJa: "三時は空いていますか。／三時はどうですか。",
        contrastVi: "Câu đầu hỏi lịch trống. Câu sau đề nghị luôn 3 giờ.",
        pitfallVi:
          '空いています là trạng thái nên phải có ています. 「三時は空きますか」 nghĩa là "3 giờ sẽ trống ra à", khác ý.'
      },
      "～までに": {
        structureJa: "［時間］までに＋［来る・着く］。　例：三時までに来てください。",
        contrastJa: "三時までに来てください。／三時に来てください。",
        contrastVi: "Câu đầu: đến trước 3 giờ cũng được. Câu sau: đến đúng 3 giờ.",
        pitfallVi:
          "Khi hẹn gặp một giờ chính xác, dùng に. Nói 「三時までに会いましょう」 nghe rất lạ."
      }
    },
    productionTasks: [
      {
        promptJa: "先輩と会議の時間を決めます。あなたは三時がいいです。聞いてください。",
        promptVi: "Bạn và tiền bối chốt giờ họp. Bạn muốn 3 giờ. Hãy đề xuất.",
        modelJa: "会議の時間ですが、三時はどうですか。",
        modelVi: "Về giờ họp, 3 giờ thì thế nào ạ?"
      },
      {
        promptJa:
          "先輩が「四時はどうですか」と聞きました。大丈夫です。日と時間をもう一度確認してください。",
        promptVi: "Tiền bối đề nghị 4 giờ và bạn thấy được. Hãy xác nhận lại ngày giờ.",
        modelJa: "はい、四時は大丈夫です。木曜日の四時ですね。",
        modelVi: "Vâng, 4 giờ được ạ. 4 giờ thứ Năm đúng không ạ."
      }
    ]
  },
  // This time Tanaka proposes and Lan is not free: fact first, then another time.
  "j5-w08-l03": {
    dialogue: [
      turn(
        senior,
        "ランさん、水曜日の二時に、少し話せますか。",
        "ランさん、すいようびのにじに、すこしはなせますか。",
        "Lan ơi, 2 giờ thứ Tư mình nói chuyện một chút được không?"
      ),
      turn(
        newHire,
        "すみません、その時間は予定があります。",
        "すみません、そのじかんはよていがあります。",
        "Em xin lỗi, giờ đó em có lịch rồi ạ."
      ),
      turn(senior, "会議ですか。", "かいぎですか。", "Em họp à?"),
      turn(
        newHire,
        "いいえ、総務部で研修です。一時から三時までです。",
        "いいえ、そうむぶでけんしゅうです。いちじからさんじまでです。",
        "Không ạ, em có buổi đào tạo ở phòng hành chính. Từ 1 giờ đến 3 giờ ạ."
      ),
      turn(
        senior,
        "そうですか。では、別の時間にしましょう。",
        "そうですか。では、べつのじかんにしましょう。",
        "Vậy à. Vậy mình hẹn giờ khác nhé."
      ),
      turn(
        newHire,
        "ありがとうございます。三時半は空いていますか。",
        "ありがとうございます。さんじはんはあいていますか。",
        "Em cảm ơn anh. 3 rưỡi anh có trống không ạ?"
      ),
      turn(
        senior,
        "三時半は、わたしの都合が悪いです。お客様が来ます。",
        "さんじはんは、わたしのつごうがわるいです。おきゃくさまがきます。",
        "3 rưỡi thì anh không tiện. Anh có khách."
      ),
      turn(
        newHire,
        "では、木曜日の朝はどうですか。",
        "では、もくようびのあさはどうですか。",
        "Vậy sáng thứ Năm thì thế nào ạ?"
      ),
      turn(
        senior,
        "木曜日の朝は大丈夫です。九時からにしましょう。",
        "もくようびのあさはだいじょうぶです。くじからにしましょう。",
        "Sáng thứ Năm thì được. Mình bắt đầu từ 9 giờ nhé."
      ),
      turn(
        newHire,
        "はい、木曜日の九時ですね。わかりました。",
        "はい、もくようびのくじですね。わかりました。",
        "Vâng, 9 giờ thứ Năm ạ. Em hiểu rồi ạ."
      )
    ],
    vocabulary: {
      予定: {
        collocationJa: "予定がある",
        collocationVi: "có lịch rồi",
        exampleJa: "水曜日は予定が三つあります。",
        exampleVi: "Thứ Tư tôi có ba việc trong lịch."
      },
      締切: {
        collocationJa: "今日の締切",
        collocationVi: "hạn hôm nay",
        exampleJa: "今日が締切ですから、今は話せません。",
        exampleVi: "Hôm nay là hạn chót nên bây giờ tôi chưa nói chuyện được."
      },
      都合: {
        collocationJa: "都合が悪い",
        collocationVi: "không tiện",
        exampleJa: "すみません、その日は都合が悪いです。",
        exampleVi: "Xin lỗi, hôm đó tôi không tiện."
      },
      変更: {
        collocationJa: "別の日に変更する",
        collocationVi: "đổi sang ngày khác",
        exampleJa: "水曜日から木曜日に変更しました。",
        exampleVi: "Tôi đã đổi từ thứ Tư sang thứ Năm."
      },
      今週: {
        collocationJa: "今週の予定",
        collocationVi: "lịch tuần này",
        exampleJa: "今週はもう予定がたくさんあります。",
        exampleVi: "Tuần này tôi đã có rất nhiều lịch."
      },
      間に合う: {
        collocationJa: "研修に間に合う",
        collocationVi: "kịp buổi đào tạo",
        exampleJa: "一時の研修に間に合うように、早く食べます。",
        exampleVi: "Tôi ăn sớm để kịp buổi đào tạo lúc 1 giờ."
      }
    },
    grammar: {
      "～は空いていますか": {
        structureJa:
          "その日＋は空いていますか。→ すみません、予定があります。　例：その日は空いていますか。",
        contrastJa: "予定があります。／だめです。",
        contrastVi:
          "Câu đầu từ chối lịch sự có lý do. Câu sau cộc lốc, tránh dùng với đồng nghiệp.",
        pitfallVi:
          "Đừng chỉ nói 「空いていません」 rồi dừng. Người Nhật chờ bạn đưa một giờ khác ngay sau đó."
      },
      "～までに": {
        structureJa: "［会議・研修］までに＋［動詞］。　例：研修までに昼ご飯を食べます。",
        contrastJa: "三時までです。／三時までに終わります。",
        contrastVi: "Câu đầu: kéo dài đến 3 giờ. Câu sau: xong trước 3 giờ.",
        pitfallVi:
          "Nghe 「三時まで研修です」 thì trước 3 giờ người đó bận. Nhầm với までに sẽ hẹn sai giờ."
      }
    },
    productionTasks: [
      {
        promptJa:
          "先輩が「金曜日の三時はどうですか」と聞きました。あなたは会議があります。別の時間も言ってください。",
        promptVi: "Tiền bối đề nghị 3 giờ thứ Sáu nhưng bạn có họp. Hãy trả lời và đưa giờ khác.",
        modelJa: "すみません、その時間は予定があります。四時半はどうですか。",
        modelVi: "Em xin lỗi, giờ đó em có lịch rồi ạ. 4 rưỡi thì thế nào ạ?"
      },
      {
        promptJa:
          "お昼に銀行へ行きます。友達が「十二時に話せますか」と聞きました。答えてください。",
        promptVi:
          "Buổi trưa bạn đi ngân hàng. Đồng nghiệp hỏi 12 giờ nói chuyện được không. Hãy trả lời.",
        modelJa: "すみません、十二時は銀行へ行きます。一時なら空いています。",
        modelVi: "Xin lỗi, 12 giờ mình đi ngân hàng. 1 giờ thì mình trống."
      }
    ]
  },
  // An hour before the talk a customer calls: Lan has to move it.
  "j5-w08-l04": {
    dialogue: [
      turn(
        newHire,
        "田中さん、すみません。今日の三時の面談ですが。",
        "たなかさん、すみません。きょうのさんじのめんだんですが。",
        "Anh Tanaka ơi, em xin lỗi. Về buổi nói chuyện 3 giờ hôm nay ạ."
      ),
      turn(senior, "はい、どうしましたか。", "はい、どうしましたか。", "Ừ, có chuyện gì vậy?"),
      turn(
        newHire,
        "三時にお客様から電話があります。四時に変更できますか。",
        "さんじにおきゃくさまからでんわがあります。よじにへんこうできますか。",
        "3 giờ khách sẽ gọi cho em. Có thể đổi sang 4 giờ không ạ?"
      ),
      turn(
        senior,
        "四時ですね。ちょっと待ってください。予定を見ます。",
        "よじですね。ちょっとまってください。よていをみます。",
        "4 giờ à. Chờ anh chút. Anh xem lịch."
      ),
      turn(
        newHire,
        "はい。都合が悪い時は、明日でもいいです。",
        "はい。つごうがわるいときは、あしたでもいいです。",
        "Vâng. Nếu anh không tiện thì ngày mai cũng được ạ."
      ),
      turn(
        senior,
        "はい、四時なら大丈夫です。五時までに終わりますか。",
        "はい、よじならだいじょうぶです。ごじまでにおわりますか。",
        "Được, 4 giờ thì ổn. Có xong trước 5 giờ không?"
      ),
      turn(
        newHire,
        "はい、三十分だけです。変更、ありがとうございます。",
        "はい、さんじゅっぷんだけです。へんこう、ありがとうございます。",
        "Vâng, chỉ 30 phút thôi ạ. Cảm ơn anh đã đổi giờ giúp em."
      ),
      turn(senior, "部屋は同じですか。", "へやはおなじですか。", "Phòng vẫn như cũ à?"),
      turn(
        newHire,
        "はい、二階です。予約の時間も四時に直します。",
        "はい、にかいです。よやくのじかんもよじになおします。",
        "Vâng, tầng hai ạ. Em sẽ sửa cả giờ đặt phòng sang 4 giờ."
      ),
      turn(
        senior,
        "お願いします。早く言ってくれて、助かりました。",
        "おねがいします。はやくいってくれて、たすかりました。",
        "Nhờ em. Em báo sớm nên tiện cho anh lắm."
      )
    ],
    vocabulary: {
      予定: {
        collocationJa: "予定を変える",
        collocationVi: "đổi lịch",
        exampleJa: "急な電話で、予定が変わりました。",
        exampleVi: "Vì cuộc gọi đột xuất nên lịch đã thay đổi."
      },
      締切: {
        collocationJa: "締切の変更",
        collocationVi: "thay đổi hạn chót",
        exampleJa: "締切は変更できません。",
        exampleVi: "Hạn chót không thay đổi được."
      },
      都合: {
        collocationJa: "都合が変わる",
        collocationVi: "điều kiện thay đổi",
        exampleJa: "お客様の都合で、時間が変わりました。",
        exampleVi: "Do khách không tiện nên giờ đã thay đổi."
      },
      変更: {
        collocationJa: "四時に変更する",
        collocationVi: "đổi sang 4 giờ",
        exampleJa: "変更は早く言ったほうがいいです。",
        exampleVi: "Thay đổi thì nên báo sớm."
      },
      今週: {
        collocationJa: "今週の変更",
        collocationVi: "thay đổi trong tuần này",
        exampleJa: "今週、時間の変更が二回ありました。",
        exampleVi: "Tuần này đã đổi giờ hai lần."
      },
      間に合う: {
        collocationJa: "変更が間に合う",
        collocationVi: "đổi kịp",
        exampleJa: "今なら、まだ変更に間に合います。",
        exampleVi: "Bây giờ vẫn còn kịp để thay đổi."
      }
    },
    grammar: {
      "～は空いていますか": {
        structureJa:
          "［時間］から［時間］まで＋空いていますか。　例：四時から五時まで空いていますか。",
        contrastJa: "四時は空いていますか。／四時に変更できますか。",
        contrastVi: "Câu đầu hỏi lịch. Câu sau vừa nêu mong muốn vừa hỏi có thể đổi không.",
        pitfallVi:
          "Đừng nói 「四時に変更してください」 với tiền bối. Vì bạn là người gây thay đổi, hãy hỏi bằng できますか."
      },
      "～までに": {
        structureJa: "［時間］までに＋終わります。　例：四時半までに終わります。",
        contrastJa: "五時までに終わりますか。／五時まで話しますか。",
        contrastVi:
          "Câu đầu hỏi có xong trước 5 giờ không. Câu sau hỏi có nói chuyện đến tận 5 giờ không.",
        pitfallVi:
          "Đừng ghép までに với でいい: 「五時までにでいい」 là sai. Nói 「五時まででいいです」 hoặc 「五時までに終わればいいです」."
      }
    },
    productionTasks: [
      {
        promptJa:
          "明日の二時に先輩と会います。でも、急に会議が入りました。四時がいいです。頼んでください。",
        promptVi:
          "Bạn hẹn gặp tiền bối 2 giờ ngày mai nhưng bất ngờ có họp. Bạn muốn 4 giờ. Hãy nhờ đổi.",
        modelJa: "すみません、二時に会議が入りました。四時に変更できますか。",
        modelVi: "Em xin lỗi, 2 giờ em bất ngờ có họp. Có thể đổi sang 4 giờ không ạ?"
      },
      {
        promptJa:
          "先輩が「四時に変更できますか」と聞きました。四時は予定がありません。答えてください。",
        promptVi:
          "Tiền bối hỏi có đổi sang 4 giờ được không. 4 giờ bạn không có lịch. Hãy trả lời.",
        modelJa: "はい、四時なら空いています。部屋も変更します。",
        modelVi: "Vâng, 4 giờ thì em trống ạ. Em đổi cả giờ đặt phòng."
      }
    ]
  },
  // After the talk: a document with a date Lan can keep.
  "j5-w08-l05": {
    dialogue: [
      turn(
        senior,
        "面談の資料、とてもよかったです。来月の予定も作ってください。",
        "めんだんのしりょう、とてもよかったです。らいげつのよていもつくってください。",
        "Tài liệu buổi nói chuyện rất tốt. Em làm cả kế hoạch tháng sau nhé."
      ),
      turn(
        newHire,
        "はい。締切はいつですか。",
        "はい。しめきりはいつですか。",
        "Vâng. Hạn chót là khi nào ạ?"
      ),
      turn(
        senior,
        "来週の月曜日に使います。いつまでにできますか。",
        "らいしゅうのげつようびにつかいます。いつまでにできますか。",
        "Thứ Hai tuần sau anh dùng. Em làm xong trước khi nào được?"
      ),
      turn(
        newHire,
        "金曜日までに出します。今週は木曜日が空いていますから。",
        "きんようびまでにだします。こんしゅうはもくようびがあいていますから。",
        "Em sẽ nộp trước thứ Sáu ạ. Vì tuần này thứ Năm em trống."
      ),
      turn(
        senior,
        "金曜日の何時までですか。",
        "きんようびのなんじまでですか。",
        "Thứ Sáu, trước mấy giờ?"
      ),
      turn(
        newHire,
        "午後三時までに、メールで送ります。",
        "ごごさんじまでに、メールでおくります。",
        "Trước 3 giờ chiều, em sẽ gửi qua email ạ."
      ),
      turn(
        senior,
        "ありがとうございます。間に合いますか。",
        "ありがとうございます。まにあいますか。",
        "Cảm ơn em. Có kịp không đấy?"
      ),
      turn(
        newHire,
        "はい、間に合います。木曜日までに、半分は作ります。",
        "はい、まにあいます。もくようびまでに、はんぶんはつくります。",
        "Vâng, kịp ạ. Đến thứ Năm em sẽ làm xong một nửa."
      ),
      turn(
        senior,
        "いい予定ですね。わからない時は聞いてください。",
        "いいよていですね。わからないときはきいてください。",
        "Kế hoạch tốt đấy. Khi nào không rõ thì hỏi anh nhé."
      ),
      turn(
        newHire,
        "ありがとうございます。では、金曜日に出します。",
        "ありがとうございます。では、きんようびにだします。",
        "Em cảm ơn anh. Vậy thứ Sáu em nộp ạ."
      )
    ],
    vocabulary: {
      予定: {
        collocationJa: "来月の予定",
        collocationVi: "kế hoạch tháng sau",
        exampleJa: "予定では、金曜日に終わります。",
        exampleVi: "Theo kế hoạch thì thứ Sáu sẽ xong."
      },
      締切: {
        collocationJa: "資料の締切",
        collocationVi: "hạn nộp tài liệu",
        exampleJa: "締切は金曜日の三時です。",
        exampleVi: "Hạn chót là 3 giờ thứ Sáu."
      },
      都合: {
        collocationJa: "仕事の都合",
        collocationVi: "điều kiện công việc",
        exampleJa: "仕事の都合で、木曜日に書きます。",
        exampleVi: "Do công việc nên tôi sẽ viết vào thứ Năm."
      },
      変更: {
        collocationJa: "内容の変更",
        collocationVi: "thay đổi nội dung",
        exampleJa: "締切の前なら、変更できます。",
        exampleVi: "Trước hạn chót thì vẫn thay đổi được."
      },
      今週: {
        collocationJa: "今週の金曜日",
        collocationVi: "thứ Sáu tuần này",
        exampleJa: "今週中に資料を出します。",
        exampleVi: "Tôi sẽ nộp tài liệu trong tuần này."
      },
      間に合う: {
        collocationJa: "締切に間に合う",
        collocationVi: "kịp hạn chót",
        exampleJa: "今日始めたら、締切に間に合います。",
        exampleVi: "Bắt đầu hôm nay thì kịp hạn chót."
      }
    },
    grammar: {
      "～は空いていますか": {
        structureJa: "［曜日］が空いていますから、～。　例：水曜日が空いていますから、手伝います。",
        contrastJa: "木曜日は空いていますか。／木曜日が空いています。",
        contrastVi: "Khi hỏi dùng は. Khi cho biết chính thứ Năm là ngày trống, dùng が.",
        pitfallVi:
          "「空く」 (trống lịch) và 「開く」 (mở cửa) đều đọc là あく. Xem kanji để hiểu đúng khi đọc email."
      },
      "～までに": {
        structureJa: "［日］までに＋出します。　例：十日までに出します。",
        contrastJa: "金曜日までに出します。／金曜日まで出します。",
        contrastVi:
          "Câu đầu đúng: nộp muộn nhất thứ Sáu. Câu sau sai, vì 出す là hành động một lần.",
        pitfallVi:
          "Thứ Sáu có tính không? 「金曜日までに」 bao gồm cả thứ Sáu. Để chắc chắn, hãy nói thêm giờ."
      }
    },
    productionTasks: [
      {
        promptJa:
          "先輩が「この資料はいつできますか」と聞きました。金曜日に終わります。約束してください。",
        promptVi: "Tiền bối hỏi khi nào xong tài liệu. Bạn sẽ xong vào thứ Sáu. Hãy cam kết.",
        modelJa: "金曜日までに出します。よろしくお願いします。",
        modelVi: "Em sẽ nộp trước thứ Sáu ạ. Mong anh xem giúp em."
      },
      {
        promptJa:
          "締切は水曜日です。でも、間に合いません。早く先輩に言って、新しい日を聞いてください。",
        promptVi: "Hạn là thứ Tư nhưng bạn không kịp. Hãy báo sớm và xin ngày mới.",
        modelJa: "すみません、水曜日の締切に間に合いません。木曜日に変更できますか。",
        modelVi: "Em xin lỗi, em không kịp hạn thứ Tư ạ. Có thể đổi sang thứ Năm không ạ?"
      }
    ]
  },
  // One appointment and one deadline, with a clash in between.
  "j5-w08-review": {
    dialogue: [
      turn(
        newHire,
        "田中さん、今週の都合を聞いてもいいですか。火曜日は空いていますか。",
        "たなかさん、こんしゅうのつごうをきいてもいいですか。かようびはあいていますか。",
        "Anh Tanaka ơi, em hỏi lịch tuần này của anh được không ạ? Thứ Ba anh có trống không ạ?"
      ),
      turn(
        senior,
        "火曜日ですね。何時ですか。",
        "かようびですね。なんじですか。",
        "Thứ Ba à. Mấy giờ?"
      ),
      turn(
        newHire,
        "三時はどうですか。資料を見てほしいです。",
        "さんじはどうですか。しりょうをみてほしいです。",
        "3 giờ thì thế nào ạ? Em muốn nhờ anh xem tài liệu."
      ),
      turn(
        senior,
        "すみません、その時間は予定があります。会議です。",
        "すみません、そのじかんはよていがあります。かいぎです。",
        "Xin lỗi, giờ đó anh có lịch rồi. Anh họp."
      ),
      turn(
        newHire,
        "では、四時に変更できますか。",
        "では、よじにへんこうできますか。",
        "Vậy có thể đổi sang 4 giờ không ạ?"
      ),
      turn(
        senior,
        "四時なら大丈夫です。資料はいつまでに必要ですか。",
        "よじならだいじょうぶです。しりょうはいつまでにひつようですか。",
        "4 giờ thì được. Tài liệu cần xong trước khi nào?"
      ),
      turn(
        newHire,
        "締切は来週の月曜日です。",
        "しめきりはらいしゅうのげつようびです。",
        "Hạn chót là thứ Hai tuần sau ạ."
      ),
      turn(
        senior,
        "では、火曜日に見て、その後で直しますね。間に合いますか。",
        "では、かようびにみて、そのあとでなおしますね。まにあいますか。",
        "Vậy thứ Ba xem, sau đó em sửa nhỉ. Có kịp không?"
      ),
      turn(
        newHire,
        "はい。直して、金曜日までに出します。",
        "はい。なおして、きんようびまでにだします。",
        "Vâng. Em sửa rồi nộp trước thứ Sáu ạ."
      ),
      turn(
        senior,
        "わかりました。火曜日の四時に会いましょう。",
        "わかりました。かようびのよじにあいましょう。",
        "Được. Hẹn em 4 giờ thứ Ba nhé."
      )
    ],
    vocabulary: {
      予定: {
        collocationJa: "予定が同じ",
        collocationVi: "trùng lịch",
        exampleJa: "会議と面談の予定が同じ時間です。",
        exampleVi: "Lịch họp và buổi nói chuyện trùng giờ."
      },
      締切: {
        collocationJa: "締切を聞く",
        collocationVi: "hỏi hạn chót",
        exampleJa: "最初に締切を聞きましょう。",
        exampleVi: "Trước tiên hãy hỏi hạn chót."
      },
      都合: {
        collocationJa: "今週の都合",
        collocationVi: "tình hình lịch tuần này",
        exampleJa: "来週の都合を教えてください。",
        exampleVi: "Hãy cho tôi biết tuần sau anh tiện lúc nào."
      },
      変更: {
        collocationJa: "三時から四時への変更",
        collocationVi: "đổi từ 3 giờ sang 4 giờ",
        exampleJa: "変更した時間をメールで送ります。",
        exampleVi: "Tôi gửi giờ đã đổi qua email."
      },
      今週: {
        collocationJa: "今週だけ",
        collocationVi: "chỉ tuần này",
        exampleJa: "今週だけ、面談は水曜日です。",
        exampleVi: "Chỉ riêng tuần này, buổi nói chuyện vào thứ Tư."
      },
      間に合う: {
        collocationJa: "月曜日に間に合う",
        collocationVi: "kịp vào thứ Hai",
        exampleJa: "早く直しましたから、間に合いました。",
        exampleVi: "Tôi sửa sớm nên đã kịp."
      }
    },
    grammar: {
      "～は空いていますか": {
        structureJa: "来週の［曜日］＋は空いていますか。　例：来週の月曜日は空いていますか。",
        contrastJa: "空いていますか。／いつが空いていますか。",
        contrastVi: "Câu đầu hỏi một ngày cụ thể. Câu sau để người kia chọn ngày.",
        pitfallVi:
          "Hỏi mỗi 「いつでもいいですか」 dễ làm người kia khó trả lời. Đưa một ngày cụ thể trước."
      },
      "～までに": {
        structureJa: "いつまでに＋［動詞］か。　例：いつまでに返事をしますか。",
        contrastJa: "いつまでに必要ですか。／いつ必要ですか。",
        contrastVi: "Câu đầu hỏi hạn chót. Câu sau hỏi thời điểm dùng đến.",
        pitfallVi:
          'Đừng dịch "trước thứ Sáu" thành 「金曜日の前に」 khi nói hạn chót. Câu đó loại hẳn thứ Sáu ra.'
      }
    },
    productionTasks: [
      {
        promptJa: "先輩に資料を見てほしいです。月曜日の十時がいいです。日と時間を聞いてください。",
        promptVi: "Bạn muốn tiền bối xem tài liệu, tốt nhất 10 giờ thứ Hai. Hãy hỏi ngày giờ.",
        modelJa: "月曜日は空いていますか。十時はどうですか。資料を見てほしいです。",
        modelVi: "Thứ Hai anh có trống không ạ? 10 giờ thì thế nào ạ? Em muốn nhờ anh xem tài liệu."
      },
      {
        promptJa: "十時は先輩の都合が悪いです。午後一時に変えて、資料を出す日も言ってください。",
        promptVi: "10 giờ tiền bối không tiện. Hãy đổi sang 1 giờ chiều và nói ngày nộp tài liệu.",
        modelJa: "では、午後一時に変更できますか。資料は水曜日までに出します。",
        modelVi: "Vậy có thể đổi sang 1 giờ chiều không ạ? Tài liệu em sẽ nộp trước thứ Tư."
      }
    ]
  },
  // A holiday shortens the week: the meeting and the deadline both have to move.
  "j5-w08-checkpoint": {
    dialogue: [
      turn(
        senior,
        "ランさん、今週の金曜日は会社が休みです。",
        "ランさん、こんしゅうのきんようびはかいしゃがやすみです。",
        "Lan ơi, thứ Sáu tuần này công ty nghỉ đấy."
      ),
      turn(
        newHire,
        "え、金曜日ですか。資料の締切は金曜日です。",
        "え、きんようびですか。しりょうのしめきりはきんようびです。",
        "Ơ, thứ Sáu ạ? Hạn nộp tài liệu là thứ Sáu ạ."
      ),
      turn(
        senior,
        "はい。だから、締切を木曜日に変更しましょう。間に合いますか。",
        "はい。だから、しめきりをもくようびにへんこうしましょう。まにあいますか。",
        "Ừ. Vì vậy mình đổi hạn sang thứ Năm nhé. Có kịp không?"
      ),
      turn(
        newHire,
        "はい。木曜日の五時までに出します。",
        "はい。もくようびのごじまでにだします。",
        "Kịp ạ. Em sẽ nộp trước 5 giờ thứ Năm."
      ),
      turn(
        senior,
        "ありがとうございます。それから、金曜日の面談ですね。",
        "ありがとうございます。それから、きんようびのめんだんですね。",
        "Cảm ơn em. Còn buổi nói chuyện thứ Sáu nữa nhỉ."
      ),
      turn(
        newHire,
        "そうですね。田中さん、水曜日は空いていますか。",
        "そうですね。たなかさん、すいようびはあいていますか。",
        "Đúng ạ. Anh Tanaka, thứ Tư anh có trống không ạ?"
      ),
      turn(
        senior,
        "水曜日は一日、都合が悪いです。来週はどうですか。",
        "すいようびはいちにち、つごうがわるいです。らいしゅうはどうですか。",
        "Thứ Tư anh bận cả ngày. Tuần sau thì sao?"
      ),
      turn(
        newHire,
        "来週の火曜日、三時はどうですか。",
        "らいしゅうのかようび、さんじはどうですか。",
        "Thứ Ba tuần sau, 3 giờ thì thế nào ạ?"
      ),
      turn(
        senior,
        "その時間は予定がありません。大丈夫です。",
        "そのじかんはよていがありません。だいじょうぶです。",
        "Giờ đó anh không có lịch. Được đấy."
      ),
      turn(
        newHire,
        "では、締切は木曜日、面談は来週の火曜日ですね。",
        "では、しめきりはもくようび、めんだんはらいしゅうのかようびですね。",
        "Vậy hạn chót là thứ Năm, còn buổi nói chuyện là thứ Ba tuần sau ạ."
      )
    ],
    vocabulary: {
      予定: {
        collocationJa: "予定がない",
        collocationVi: "không có lịch",
        exampleJa: "休みの日は、仕事の予定がありません。",
        exampleVi: "Ngày nghỉ không có lịch làm việc."
      },
      締切: {
        collocationJa: "締切が早くなる",
        collocationVi: "hạn chót sớm hơn",
        exampleJa: "休みがありますから、締切が一日早いです。",
        exampleVi: "Vì có ngày nghỉ nên hạn chót sớm hơn một ngày."
      },
      都合: {
        collocationJa: "会社の都合",
        collocationVi: "lý do của công ty",
        exampleJa: "会社の都合で、金曜日は休みです。",
        exampleVi: "Vì lý do của công ty nên thứ Sáu nghỉ."
      },
      変更: {
        collocationJa: "締切を変更する",
        collocationVi: "đổi hạn chót",
        exampleJa: "二つの変更をメモしました。",
        exampleVi: "Tôi đã ghi lại hai thay đổi."
      },
      今週: {
        collocationJa: "今週は四日",
        collocationVi: "tuần này bốn ngày",
        exampleJa: "今週は、仕事の日が四日だけです。",
        exampleVi: "Tuần này chỉ có bốn ngày làm việc."
      },
      間に合う: {
        collocationJa: "木曜日に間に合う",
        collocationVi: "kịp vào thứ Năm",
        exampleJa: "一日早くても、間に合います。",
        exampleVi: "Dù sớm hơn một ngày vẫn kịp."
      }
    },
    grammar: {
      "～は空いていますか": {
        structureJa: "［曜日］は一日＋空いていますか。　例：土曜日は一日空いていますか。",
        contrastJa: "空いていますか。／休みですか。",
        contrastVi: "Câu đầu hỏi có trống lịch không. Câu sau hỏi có phải ngày nghỉ không.",
        pitfallVi:
          "「一日」 ở đây đọc là いちにち, nghĩa là cả ngày. Nếu là ngày mùng 1 thì đọc ついたち."
      },
      "～までに": {
        structureJa: "［曜日］の［時間］までに＋［動詞］。　例：木曜日の五時までに終わります。",
        contrastJa: "木曜日の五時までに出します。／木曜日中に出します。",
        contrastVi: "Câu đầu hạn là 5 giờ. Câu sau là bất cứ lúc nào trong ngày thứ Năm.",
        pitfallVi:
          "Khi hạn chót thay đổi, hãy nhắc lại cả ngày lẫn giờ. Chỉ nói 「わかりました」 dễ dẫn đến nhớ nhầm hạn cũ."
      }
    },
    productionTasks: [
      {
        promptJa:
          "水曜日は休みになりました。水曜日の締切を火曜日に変えます。先輩に約束してください。",
        promptVi:
          "Thứ Tư thành ngày nghỉ nên hạn chót thứ Tư dời lên thứ Ba. Hãy cam kết với tiền bối.",
        modelJa: "わかりました。間に合います。火曜日の三時までに出します。",
        modelVi: "Em hiểu rồi ạ. Kịp ạ. Em sẽ nộp trước 3 giờ thứ Ba."
      },
      {
        promptJa: "面談の日も変えます。来週の木曜日の午前がいいです。先輩に聞いてください。",
        promptVi: "Bạn cần đổi cả ngày nói chuyện, tốt nhất là sáng thứ Năm tuần sau. Hãy hỏi.",
        modelJa: "面談ですが、来週の木曜日は空いていますか。十時はどうですか。",
        modelVi: "Về buổi nói chuyện, thứ Năm tuần sau anh có trống không ạ? 10 giờ thì thế nào ạ?"
      }
    ]
  }
};
