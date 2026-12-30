import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";

// J5 week 7, by slug.
// Short morning meetings of the sales section. Tanaka leads, Lan has few words but
// joins in: she agrees, asks, proposes an order. Each lesson is another meeting.

const newHire: PilotSpeaker = {
  speakerJa: "新入社員",
  speakerVi: "Nhân viên mới",
  voice: "female"
};
const senior: PilotSpeaker = { speakerJa: "先輩", speakerVi: "Tiền bối", voice: "male" };

export const J5_W07: Readonly<Record<string, PilotLesson>> = {
  // Lan's first morning meeting: how it opens.
  "j5-w07-l01": {
    dialogue: [
      turn(
        senior,
        "ランさん、朝の会議は初めてですね。",
        "ランさん、あさのかいぎははじめてですね。",
        "Lan ơi, đây là lần đầu em dự họp sáng nhỉ."
      ),
      turn(
        newHire,
        "はい。何を持っていきますか。",
        "はい。なにをもっていきますか。",
        "Vâng. Em cần mang theo gì ạ?"
      ),
      turn(
        senior,
        "ノートとペンです。席はわたしの隣です。",
        "ノートとペンです。せきはわたしのとなりです。",
        "Vở và bút. Em ngồi cạnh anh."
      ),
      turn(
        newHire,
        "はい。説明がわからない時は、どうしますか。",
        "はい。せつめいがわからないときは、どうしますか。",
        "Vâng. Khi không hiểu phần giải thích thì em làm thế nào ạ?"
      ),
      turn(
        senior,
        "会議の中で質問してください。では、時間です。会議を始めます。",
        "かいぎのなかでしつもんしてください。では、じかんです。かいぎをはじめます。",
        "Em cứ hỏi ngay trong cuộc họp. Rồi, đến giờ rồi. Chúng ta bắt đầu cuộc họp."
      ),
      turn(
        newHire,
        "よろしくお願いします。",
        "よろしくおねがいします。",
        "Vâng, xin nhờ mọi người ạ."
      ),
      turn(
        senior,
        "今日の話は二つです。最初に、新しい棚の場所です。",
        "きょうのはなしはふたつです。さいしょに、あたらしいたなのばしょです。",
        "Hôm nay có hai việc. Đầu tiên là chỗ đặt kệ mới."
      ),
      turn(
        newHire,
        "はい。資料の一枚目ですね。",
        "はい。しりょうのいちまいめですね。",
        "Vâng. Tờ đầu tiên của tài liệu ạ."
      ),
      turn(
        senior,
        "そうです。ランさんの意見も聞きたいです。窓の隣はどうですか。",
        "そうです。ランさんのいけんもききたいです。まどのとなりはどうですか。",
        "Đúng rồi. Anh cũng muốn nghe ý kiến của Lan. Cạnh cửa sổ thì sao?"
      ),
      turn(
        newHire,
        "いいと思います。広いですから。",
        "いいとおもいます。ひろいですから。",
        "Em thấy được ạ. Vì chỗ đó rộng."
      )
    ],
    vocabulary: {
      会議: {
        collocationJa: "会議を始める",
        collocationVi: "bắt đầu cuộc họp",
        exampleJa: "会議は九時に始まります。",
        exampleVi: "Cuộc họp bắt đầu lúc 9 giờ."
      },
      意見: {
        collocationJa: "皆の意見",
        collocationVi: "ý kiến của mọi người",
        exampleJa: "会議で初めて意見を言いました。",
        exampleVi: "Lần đầu tiên tôi nêu ý kiến trong cuộc họp."
      },
      賛成: {
        collocationJa: "賛成の人",
        collocationVi: "người tán thành",
        exampleJa: "賛成の人は手を上げてください。",
        exampleVi: "Ai tán thành thì xin giơ tay."
      },
      質問: {
        collocationJa: "会議の質問",
        collocationVi: "câu hỏi trong cuộc họp",
        exampleJa: "質問は会議の最後にします。",
        exampleVi: "Câu hỏi để đến cuối cuộc họp."
      },
      順番: {
        collocationJa: "話の順番",
        collocationVi: "thứ tự các nội dung",
        exampleJa: "順番に名前を言います。",
        exampleVi: "Mọi người lần lượt nói tên."
      },
      説明: {
        collocationJa: "棚の説明",
        collocationVi: "giải thích về cái kệ",
        exampleJa: "最初に課長の説明があります。",
        exampleVi: "Đầu tiên có phần giải thích của trưởng ban."
      }
    },
    grammar: {
      "～と思います": {
        structureJa: "［い形容詞］＋と思います。　例：この部屋は広いと思います。",
        contrastJa: "いいです。／いいと思います。",
        contrastVi: "Câu đầu khẳng định. Câu sau mềm hơn vì là ý kiến cá nhân, hợp với cuộc họp.",
        pitfallVi: "Trước と không giữ です: 「いいですと思います」 là sai. Nói 「いいと思います」."
      },
      "～はどうですか": {
        structureJa: "［場所］＋はどうですか。　例：ドアの前はどうですか。",
        contrastJa: "窓の隣はどうですか。／窓の隣はどこですか。",
        contrastVi: "Câu đầu xin ý kiến. Câu sau hỏi vị trí. Chỉ khác どう và どこ.",
        pitfallVi:
          "Nghe どうですか đừng đáp mỗi 「はい」. Hãy cho ý kiến: 「いいと思います」 hoặc 「少し狭いと思います」."
      }
    },
    productionTasks: [
      {
        promptJa: "今日はあなたが朝の会議を始めます。最初の言葉を言ってください。",
        promptVi: "Hôm nay bạn mở đầu cuộc họp sáng. Hãy nói câu mở đầu.",
        modelJa: "皆さん、おはようございます。では、会議を始めます。よろしくお願いします。",
        modelVi: "Chào buổi sáng mọi người. Chúng ta bắt đầu cuộc họp. Xin nhờ mọi người."
      },
      {
        promptJa: "先輩が「この部屋はどうですか」と聞きました。あなたの意見を言ってください。",
        promptVi: "Tiền bối hỏi phòng này thế nào. Hãy nói ý kiến của bạn.",
        modelJa: "広くて、いいと思います。",
        modelVi: "Em thấy phòng rộng và tốt ạ."
      }
    ]
  },
  // Which job comes first today? Lan agrees and adds one reason.
  "j5-w07-l02": {
    dialogue: [
      turn(
        senior,
        "今日は仕事が三つあります。何からしますか。",
        "きょうはしごとがみっつあります。なにからしますか。",
        "Hôm nay có ba việc. Mình bắt đầu từ việc nào?"
      ),
      turn(
        newHire,
        "すみません、三つ目は何ですか。",
        "すみません、みっつめはなんですか。",
        "Xin lỗi anh, việc thứ ba là gì ạ?"
      ),
      turn(
        senior,
        "倉庫の片付けです。わたしは、注文の確認が一番大切だと思います。",
        "そうこのかたづけです。わたしは、ちゅうもんのかくにんがいちばんたいせつだとおもいます。",
        "Dọn kho. Anh nghĩ việc kiểm tra đơn hàng là quan trọng nhất."
      ),
      turn(
        newHire,
        "私もそう思います。お客様が待っていますから。",
        "わたしもそうおもいます。おきゃくさまがまっていますから。",
        "Em cũng nghĩ vậy ạ. Vì khách đang chờ."
      ),
      turn(
        senior,
        "そうですね。では、最初は注文です。",
        "そうですね。では、さいしょはちゅうもんです。",
        "Đúng thế. Vậy đầu tiên là đơn hàng."
      ),
      turn(
        newHire,
        "はい。倉庫は午後でいいと思います。",
        "はい。そうこはごごでいいとおもいます。",
        "Vâng. Kho thì em nghĩ buổi chiều làm cũng được ạ."
      ),
      turn(senior, "どうしてですか。", "どうしてですか。", "Vì sao vậy?"),
      turn(
        newHire,
        "朝は、倉庫に車がたくさん来ます。",
        "あさは、そうこにくるまがたくさんきます。",
        "Buổi sáng có nhiều xe đến kho ạ."
      ),
      turn(
        senior,
        "なるほど。その意見に賛成です。では、この方向で進めましょう。",
        "なるほど。そのいけんにさんせいです。では、このほうこうですすめましょう。",
        "Ra vậy. Anh tán thành ý kiến đó. Vậy ta làm theo hướng này nhé."
      ),
      turn(
        newHire,
        "はい。わたしは注文を確認します。",
        "はい。わたしはちゅうもんをかくにんします。",
        "Vâng. Em sẽ kiểm tra đơn hàng ạ."
      )
    ],
    vocabulary: {
      会議: {
        collocationJa: "会議で決める",
        collocationVi: "quyết định trong cuộc họp",
        exampleJa: "会議で今日の仕事を決めました。",
        exampleVi: "Chúng tôi đã quyết định việc hôm nay trong cuộc họp."
      },
      意見: {
        collocationJa: "同じ意見",
        collocationVi: "cùng ý kiến",
        exampleJa: "わたしも田中さんと同じ意見です。",
        exampleVi: "Tôi cũng cùng ý kiến với anh Tanaka."
      },
      賛成: {
        collocationJa: "意見に賛成する",
        collocationVi: "tán thành ý kiến",
        exampleJa: "わたしはその意見に賛成です。",
        exampleVi: "Tôi tán thành ý kiến đó."
      },
      質問: {
        collocationJa: "質問に答える",
        collocationVi: "trả lời câu hỏi",
        exampleJa: "田中さんの質問にすぐ答えました。",
        exampleVi: "Tôi đã trả lời ngay câu hỏi của anh Tanaka."
      },
      順番: {
        collocationJa: "仕事の順番",
        collocationVi: "thứ tự công việc",
        exampleJa: "順番は、注文、電話、倉庫です。",
        exampleVi: "Thứ tự là đơn hàng, điện thoại, kho."
      },
      説明: {
        collocationJa: "理由の説明",
        collocationVi: "giải thích lý do",
        exampleJa: "どうしてですか。説明をお願いします。",
        exampleVi: "Vì sao vậy? Xin hãy giải thích."
      }
    },
    grammar: {
      "～と思います": {
        structureJa:
          "私もそう思います。　［名詞・な形容詞］だ＋と思います。　例：とても大切だと思います。",
        contrastJa: "私もそう思います。／私もです。",
        contrastVi:
          "Câu đầu dùng khi đồng ý với một ý kiến. Câu sau dùng khi mình cũng giống như vậy.",
        pitfallVi:
          "Danh từ và tính từ な phải có だ trước と: 「大切と思います」 thiếu だ. Nói 「大切だと思います」."
      },
      "～はどうですか": {
        structureJa: "［時間］＋はどうですか。　例：明日の朝はどうですか。",
        contrastJa: "午後はどうですか。／午後がいいです。",
        contrastVi: "Câu đầu đề nghị và chờ ý kiến. Câu sau nói thẳng mong muốn của mình.",
        pitfallVi:
          "Khi đồng ý, người Việt hay nói 「はい、はい」 liên tục, nghe như sốt ruột. Một câu 「私もそう思います」 lịch sự hơn."
      }
    },
    productionTasks: [
      {
        promptJa: "先輩が「電話が一番大切だと思います」と言いました。あなたも同じ意見です。",
        promptVi: "Tiền bối nói điện thoại là quan trọng nhất. Bạn cùng ý kiến.",
        modelJa: "私もそう思います。お客様からの電話ですから。",
        modelVi: "Em cũng nghĩ vậy ạ. Vì đó là điện thoại của khách."
      },
      {
        promptJa:
          "先輩が「コピーは午後でいいですか」と聞きました。賛成して、理由を一つ言ってください。",
        promptVi: "Tiền bối hỏi photo để buổi chiều được không. Hãy tán thành và nêu một lý do.",
        modelJa: "はい、午後でいいと思います。会議は四時ですから。",
        modelVi: "Vâng, em nghĩ buổi chiều được ạ. Vì 4 giờ mới họp."
      }
    ]
  },
  // Lan writes the order of the day on the board and asks what Tanaka thinks.
  "j5-w07-l03": {
    dialogue: [
      turn(
        senior,
        "ランさん、今日の仕事の順番を決めてください。",
        "ランさん、きょうのしごとのじゅんばんをきめてください。",
        "Lan ơi, em sắp xếp thứ tự công việc hôm nay nhé."
      ),
      turn(
        newHire,
        "はい。ホワイトボードに書きます。この順番はどうですか。",
        "はい。ホワイトボードにかきます。このじゅんばんはどうですか。",
        "Vâng. Em viết lên bảng trắng ạ. Thứ tự này thế nào ạ?"
      ),
      turn(
        senior,
        "一番が電話、二番がメール、三番が封筒ですね。",
        "いちばんがでんわ、にばんがメール、さんばんがふうとうですね。",
        "Thứ nhất điện thoại, thứ hai email, thứ ba phong bì nhỉ."
      ),
      turn(
        newHire,
        "はい。電話は早いほうがいいと思います。",
        "はい。でんわははやいほうがいいとおもいます。",
        "Vâng. Em nghĩ điện thoại nên gọi sớm ạ."
      ),
      turn(
        senior,
        "いいと思います。でも、封筒は何時に出しますか。",
        "いいとおもいます。でも、ふうとうはなんじにだしますか。",
        "Anh thấy được đấy. Nhưng phong bì thì mấy giờ gửi?"
      ),
      turn(newHire, "十二時です。", "じゅうにじです。", "12 giờ ạ."),
      turn(
        senior,
        "メールは午後でも大丈夫ですね。",
        "メールはごごでもだいじょうぶですね。",
        "Email thì buổi chiều cũng được nhỉ."
      ),
      turn(
        newHire,
        "そうですね。では、封筒が二番、メールが三番はどうですか。",
        "そうですね。では、ふうとうがにばん、メールがさんばんはどうですか。",
        "Đúng ạ. Vậy phong bì thứ hai, email thứ ba thì thế nào ạ?"
      ),
      turn(
        senior,
        "はい、賛成です。とてもいい順番です。",
        "はい、さんせいです。とてもいいじゅんばんです。",
        "Ừ, anh tán thành. Thứ tự rất hợp lý."
      ),
      turn(
        newHire,
        "ありがとうございます。では、電話から始めます。",
        "ありがとうございます。では、でんわからはじめます。",
        "Em cảm ơn anh. Vậy em bắt đầu từ điện thoại ạ."
      )
    ],
    vocabulary: {
      会議: {
        collocationJa: "会議の前",
        collocationVi: "trước cuộc họp",
        exampleJa: "会議の前に、ボードをきれいにします。",
        exampleVi: "Trước cuộc họp, tôi lau sạch bảng."
      },
      意見: {
        collocationJa: "意見を聞く",
        collocationVi: "hỏi ý kiến",
        exampleJa: "順番について、意見を聞きました。",
        exampleVi: "Tôi đã hỏi ý kiến về thứ tự."
      },
      賛成: {
        collocationJa: "全員賛成",
        collocationVi: "mọi người đều tán thành",
        exampleJa: "田中さんも賛成しました。",
        exampleVi: "Anh Tanaka cũng đã tán thành."
      },
      質問: {
        collocationJa: "順番の質問",
        collocationVi: "câu hỏi về thứ tự",
        exampleJa: "順番について、質問はありますか。",
        exampleVi: "Có câu hỏi nào về thứ tự không?"
      },
      順番: {
        collocationJa: "順番を決める",
        collocationVi: "quyết định thứ tự",
        exampleJa: "仕事の順番をボードに書きました。",
        exampleVi: "Tôi đã viết thứ tự công việc lên bảng."
      },
      説明: {
        collocationJa: "順番を説明する",
        collocationVi: "giải thích thứ tự",
        exampleJa: "どうしてこの順番か、説明します。",
        exampleVi: "Tôi sẽ giải thích vì sao có thứ tự này."
      }
    },
    grammar: {
      "～と思います": {
        structureJa:
          "［動詞・形容詞］＋ほうがいいと思います。　例：先に電話したほうがいいと思います。",
        contrastJa: "早いほうがいいです。／早いほうがいいと思います。",
        contrastVi: "Với tiền bối, câu sau an toàn hơn vì không ép người nghe.",
        pitfallVi:
          "Đừng thêm 「わたしは」 vào mọi câu ý kiến. と思います đã cho biết đó là ý của bạn."
      },
      "～はどうですか": {
        structureJa: "この［名詞］＋はどうですか。　例：この色はどうですか。",
        contrastJa: "この順番はどうですか。／この順番でいいですか。",
        contrastVi: "Câu đầu mời góp ý thoải mái. Câu sau chỉ chờ đồng ý hay không.",
        pitfallVi:
          "「どうですか」 với cấp cao hơn có thể hơi suồng sã. Với khách hay giám đốc, về sau bạn sẽ học 「いかがですか」."
      }
    },
    productionTasks: [
      {
        promptJa:
          "仕事は三つです。コピー、電話、メール。順番を決めて、先輩の意見を聞いてください。",
        promptVi: "Có ba việc: photo, điện thoại, email. Hãy sắp thứ tự và hỏi ý kiến tiền bối.",
        modelJa: "一番が電話、二番がコピー、三番がメールです。この順番はどうですか。",
        modelVi: "Thứ nhất điện thoại, thứ hai photo, thứ ba email ạ. Thứ tự này thế nào ạ?"
      },
      {
        promptJa: "先輩が「コピーは急ぎです」と言いました。順番を変えて、もう一度聞いてください。",
        promptVi: "Tiền bối nói photo là việc gấp. Hãy đổi thứ tự và hỏi lại.",
        modelJa: "では、コピーが一番、電話が二番はどうですか。",
        modelVi: "Vậy photo thứ nhất, điện thoại thứ hai thì thế nào ạ?"
      }
    ]
  },
  // Tanaka presents next week's plan; Lan asks for her turn.
  "j5-w07-l04": {
    dialogue: [
      turn(
        senior,
        "来週、お客様が会社に来ます。皆で準備しましょう。",
        "らいしゅう、おきゃくさまがかいしゃにきます。みんなでじゅんびしましょう。",
        "Tuần sau có khách đến công ty. Mọi người cùng chuẩn bị nhé."
      ),
      turn(
        newHire,
        "すみません、質問があります。",
        "すみません、しつもんがあります。",
        "Xin lỗi, em có câu hỏi ạ."
      ),
      turn(senior, "はい、何でしょうか。", "はい、なんでしょうか。", "Ừ, câu hỏi gì vậy?"),
      turn(
        newHire,
        "お客様は何人ですか。",
        "おきゃくさまはなんにんですか。",
        "Có bao nhiêu khách ạ?"
      ),
      turn(
        senior,
        "四人です。月曜日の十時に来ます。",
        "よにんです。げつようびのじゅうじにきます。",
        "Bốn người. Họ đến lúc 10 giờ thứ Hai."
      ),
      turn(
        newHire,
        "ありがとうございます。もう一つ、いいですか。",
        "ありがとうございます。もうひとつ、いいですか。",
        "Em cảm ơn anh. Em hỏi thêm một câu được không ạ?"
      ),
      turn(
        senior,
        "どうぞ。質問は大切です。",
        "どうぞ。しつもんはたいせつです。",
        "Em hỏi đi. Đặt câu hỏi là việc quan trọng."
      ),
      turn(
        newHire,
        "わたしは何をしますか。お茶の準備ですか。",
        "わたしはなにをしますか。おちゃのじゅんびですか。",
        "Em sẽ làm gì ạ? Chuẩn bị trà phải không ạ?"
      ),
      turn(
        senior,
        "お茶と資料をお願いします。後で詳しく説明します。",
        "おちゃとしりょうをおねがいします。あとでくわしくせつめいします。",
        "Em lo trà và tài liệu nhé. Lát nữa anh giải thích kỹ hơn."
      ),
      turn(
        newHire,
        "わかりました。会議の後で、また聞きます。",
        "わかりました。かいぎのあとで、またききます。",
        "Em hiểu rồi. Sau cuộc họp em sẽ hỏi thêm ạ."
      )
    ],
    vocabulary: {
      会議: {
        collocationJa: "会議の後",
        collocationVi: "sau cuộc họp",
        exampleJa: "会議の後で、先輩と話しました。",
        exampleVi: "Sau cuộc họp, tôi đã nói chuyện với tiền bối."
      },
      意見: {
        collocationJa: "意見と質問",
        collocationVi: "ý kiến và câu hỏi",
        exampleJa: "意見がある人は、どうぞ話してください。",
        exampleVi: "Ai có ý kiến thì xin mời phát biểu."
      },
      賛成: {
        collocationJa: "準備に賛成する",
        collocationVi: "tán thành việc chuẩn bị",
        exampleJa: "賛成ですが、質問が一つあります。",
        exampleVi: "Tôi tán thành nhưng có một câu hỏi."
      },
      質問: {
        collocationJa: "質問がある",
        collocationVi: "có câu hỏi",
        exampleJa: "すみません、もう一つ質問があります。",
        exampleVi: "Xin lỗi, tôi còn một câu hỏi nữa."
      },
      順番: {
        collocationJa: "質問の順番",
        collocationVi: "thứ tự đặt câu hỏi",
        exampleJa: "順番に聞きますから、少し待ってください。",
        exampleVi: "Tôi sẽ hỏi lần lượt, xin chờ một chút."
      },
      説明: {
        collocationJa: "詳しい説明",
        collocationVi: "giải thích kỹ",
        exampleJa: "説明の後で、質問の時間があります。",
        exampleVi: "Sau phần giải thích có thời gian hỏi đáp."
      }
    },
    grammar: {
      "～と思います": {
        structureJa: "［動詞の普通形］＋と思います。　例：お客様は十時に来ると思います。",
        contrastJa: "来ると思います。／来ます。",
        contrastVi: "Câu đầu: tôi nghĩ là sẽ đến, chưa chắc hẳn. Câu sau: chắc chắn đến.",
        pitfallVi:
          "Trước と phải dùng thể thường: 「来ますと思います」 là sai, nói 「来ると思います」."
      },
      "～はどうですか": {
        structureJa: "［仕事］＋はどうですか。　例：お茶の準備はどうですか。",
        contrastJa: "準備はどうですか。／質問はありますか。",
        contrastVi: "Câu đầu hỏi tình hình chuẩn bị. Câu sau hỏi có ai muốn hỏi gì không.",
        pitfallVi:
          "Đừng ngắt lời bằng 「先輩、先輩！」. Chờ hết câu rồi nói 「すみません、質問があります」."
      }
    },
    productionTasks: [
      {
        promptJa: "会議で先輩が話しています。お客様が来る時間がわかりません。質問してください。",
        promptVi: "Tiền bối đang nói trong cuộc họp. Bạn không rõ giờ khách đến. Hãy đặt câu hỏi.",
        modelJa: "すみません、質問があります。お客様は何時に来ますか。",
        modelVi: "Xin lỗi, em có câu hỏi ạ. Mấy giờ khách đến ạ?"
      },
      {
        promptJa: "質問が二つあります。一つ目は場所、二つ目は人数です。順番に聞いてください。",
        promptVi: "Bạn có hai câu hỏi: địa điểm và số người. Hãy hỏi lần lượt.",
        modelJa: "質問が二つあります。場所はどこですか。それから、何人ですか。",
        modelVi: "Em có hai câu hỏi ạ. Địa điểm ở đâu ạ? Và có bao nhiêu người ạ?"
      }
    ]
  },
  // A new rule for paper: Lan understands half and asks for the rest.
  "j5-w07-l05": {
    dialogue: [
      turn(
        senior,
        "来月から、コピーの紙は一人、百枚までにします。",
        "らいげつから、コピーのかみはひとり、ひゃくまいまでにします。",
        "Từ tháng sau, giấy photo mỗi người chỉ được dùng tối đa 100 tờ."
      ),
      turn(
        newHire,
        "すみません、もう少し説明してください。",
        "すみません、もうすこしせつめいしてください。",
        "Xin lỗi, xin anh giải thích thêm một chút ạ."
      ),
      turn(
        senior,
        "はい。今、紙をたくさん使っています。お金もかかります。",
        "はい。いま、かみをたくさんつかっています。おかねもかかります。",
        "Ừ. Hiện giờ mình dùng rất nhiều giấy, tốn cả tiền nữa."
      ),
      turn(
        newHire,
        "百枚は、一日ですか、一か月ですか。",
        "ひゃくまいは、いちにちですか、いっかげつですか。",
        "100 tờ là một ngày hay một tháng ạ?"
      ),
      turn(
        senior,
        "一か月です。いい質問ですね。",
        "いっかげつです。いいしつもんですね。",
        "Một tháng. Câu hỏi hay đấy."
      ),
      turn(
        newHire,
        "わかりました。でも、会議の資料は枚数が多いです。",
        "わかりました。でも、かいぎのしりょうはまいすうがおおいです。",
        "Em hiểu rồi. Nhưng tài liệu họp nhiều tờ lắm ạ."
      ),
      turn(
        senior,
        "会議では、パソコンで見ましょう。両面コピーもいいですね。",
        "かいぎでは、パソコンでみましょう。りょうめんコピーもいいですね。",
        "Khi họp, mình xem trên máy tính nhé. Photo hai mặt cũng tốt."
      ),
      turn(
        newHire,
        "それはいいと思います。いつから始めますか。",
        "それはいいとおもいます。いつからはじめますか。",
        "Em thấy thế hay ạ. Bao giờ bắt đầu ạ?"
      ),
      turn(
        senior,
        "四月一日からです。もう一度、説明しましょうか。",
        "しがつついたちからです。もういちど、せつめいしましょうか。",
        "Từ ngày 1 tháng 4. Anh giải thích lại nhé?"
      ),
      turn(
        newHire,
        "いいえ、大丈夫です。よくわかりました。",
        "いいえ、だいじょうぶです。よくわかりました。",
        "Không cần đâu ạ. Em hiểu rõ rồi ạ."
      )
    ],
    vocabulary: {
      会議: {
        collocationJa: "会議の資料",
        collocationVi: "tài liệu họp",
        exampleJa: "会議で新しいルールを決めました。",
        exampleVi: "Trong cuộc họp, chúng tôi đã quyết định quy tắc mới."
      },
      意見: {
        collocationJa: "ほかの意見",
        collocationVi: "ý kiến khác",
        exampleJa: "ほかに意見はありませんか。",
        exampleVi: "Còn ý kiến nào khác không ạ?"
      },
      賛成: {
        collocationJa: "ルールに賛成",
        collocationVi: "tán thành quy tắc",
        exampleJa: "紙を使わないことに賛成です。",
        exampleVi: "Tôi tán thành việc không dùng giấy."
      },
      質問: {
        collocationJa: "いい質問",
        collocationVi: "câu hỏi hay",
        exampleJa: "質問をしたら、よくわかりました。",
        exampleVi: "Hỏi rồi tôi mới hiểu rõ."
      },
      順番: {
        collocationJa: "順番が違う",
        collocationVi: "sai thứ tự",
        exampleJa: "説明の順番がわかりやすかったです。",
        exampleVi: "Trình tự giải thích rất dễ hiểu."
      },
      説明: {
        collocationJa: "もう少し説明する",
        collocationVi: "giải thích thêm một chút",
        exampleJa: "新しいルールを説明してください。",
        exampleVi: "Hãy giải thích quy tắc mới."
      }
    },
    grammar: {
      "～と思います": {
        structureJa: "それは＋［意見］＋と思います。　例：それは難しいと思います。",
        contrastJa: "難しいと思います。／わかりません。",
        contrastVi: 'Câu đầu nêu nhận xét, cuộc họp đi tiếp được. Câu sau dừng lại ở "không hiểu".',
        pitfallVi:
          "Khi hiểu một nửa, đừng nói cụt 「わかりません」. 「もう少し説明してください」 cho biết bạn đang cố hiểu."
      },
      "～はどうですか": {
        structureJa: "［動詞の辞書形］の＋はどうですか。　例：パソコンで見るのはどうですか。",
        contrastJa: "両面コピーはどうですか。／両面コピーはどうしますか。",
        contrastVi: "Câu đầu gợi ý in hai mặt. Câu sau hỏi cách thực hiện.",
        pitfallVi:
          "Động từ không đứng thẳng trước は: 「見るはどうですか」 là sai. Thêm の: 「見るのはどうですか」."
      }
    },
    productionTasks: [
      {
        promptJa:
          "会議で新しいルールの話がありました。半分しかわかりませんでした。聞いてください。",
        promptVi: "Cuộc họp nói về quy tắc mới, bạn chỉ hiểu một nửa. Hãy hỏi.",
        modelJa: "すみません、新しいルールについて、もう少し説明してください。",
        modelVi: "Xin lỗi, xin anh giải thích thêm một chút về quy tắc mới ạ."
      },
      {
        promptJa:
          "先輩が「コピーは五十枚までです」と言いました。わからないことを一つ質問してください。",
        promptVi: "Tiền bối nói photo tối đa 50 tờ. Hãy hỏi một điều bạn chưa rõ.",
        modelJa: "五十枚は、一人ですか、部署全部ですか。",
        modelVi: "50 tờ là mỗi người hay cả phòng ạ?"
      }
    ]
  },
  // A complete ten-minute meeting: opening, proposal, question, explanation, consent.
  "j5-w07-review": {
    dialogue: [
      turn(
        senior,
        "時間ですね。会議を始めます。今日は掃除の日を決めます。",
        "じかんですね。かいぎをはじめます。きょうはそうじのひをきめます。",
        "Đến giờ rồi. Chúng ta bắt đầu cuộc họp. Hôm nay mình quyết định ngày dọn dẹp."
      ),
      turn(
        newHire,
        "よろしくお願いします。すみません、質問があります。",
        "よろしくおねがいします。すみません、しつもんがあります。",
        "Vâng, xin nhờ mọi người ạ. Xin lỗi, em có câu hỏi ạ."
      ),
      turn(senior, "はい、どうぞ。", "はい、どうぞ。", "Ừ, em nói đi."),
      turn(
        newHire,
        "「掃除の日」は何ですか。もう少し説明してください。",
        "「そうじのひ」はなんですか。もうすこしせつめいしてください。",
        '"Ngày dọn dẹp" là gì ạ? Xin anh giải thích thêm một chút ạ.'
      ),
      turn(
        senior,
        "皆で机と棚をきれいにする日です。一か月に一回です。",
        "みんなでつくえとたなをきれいにするひです。いっかげつにいっかいです。",
        "Là ngày mọi người cùng dọn bàn và kệ. Mỗi tháng một lần."
      ),
      turn(
        newHire,
        "わかりました。金曜日の夕方がいいと思います。",
        "わかりました。きんようびのゆうがたがいいとおもいます。",
        "Em hiểu rồi. Em nghĩ chiều tối thứ Sáu là tốt ạ."
      ),
      turn(
        senior,
        "私もそう思います。順番はどうしますか。",
        "わたしもそうおもいます。じゅんばんはどうしますか。",
        "Anh cũng nghĩ vậy. Thứ tự thì thế nào?"
      ),
      turn(
        newHire,
        "最初に棚、次に机、最後に窓です。この順番はどうですか。",
        "さいしょにたな、つぎにつくえ、さいごにまどです。このじゅんばんはどうですか。",
        "Đầu tiên là kệ, tiếp theo là bàn, cuối cùng là cửa sổ ạ. Thứ tự này thế nào ạ?"
      ),
      turn(
        senior,
        "賛成です。ほかに意見はありますか。",
        "さんせいです。ほかにいけんはありますか。",
        "Anh tán thành. Còn ý kiến nào khác không?"
      ),
      turn(
        newHire,
        "いいえ、ありません。ありがとうございました。",
        "いいえ、ありません。ありがとうございました。",
        "Không ạ. Em cảm ơn anh."
      )
    ],
    vocabulary: {
      会議: {
        collocationJa: "短い会議",
        collocationVi: "cuộc họp ngắn",
        exampleJa: "今日の会議は十分で終わりました。",
        exampleVi: "Cuộc họp hôm nay kết thúc sau 10 phút."
      },
      意見: {
        collocationJa: "意見を言う",
        collocationVi: "nêu ý kiến",
        exampleJa: "掃除の日について、意見を言いました。",
        exampleVi: "Tôi đã nêu ý kiến về ngày dọn dẹp."
      },
      賛成: {
        collocationJa: "金曜日に賛成する",
        collocationVi: "tán thành thứ Sáu",
        exampleJa: "金曜日に賛成の人は五人です。",
        exampleVi: "Có năm người tán thành thứ Sáu."
      },
      質問: {
        collocationJa: "質問する",
        collocationVi: "đặt câu hỏi",
        exampleJa: "会議で二回質問しました。",
        exampleVi: "Tôi đã đặt câu hỏi hai lần trong cuộc họp."
      },
      順番: {
        collocationJa: "掃除の順番",
        collocationVi: "thứ tự dọn dẹp",
        exampleJa: "棚、机、窓の順番で掃除します。",
        exampleVi: "Tôi dọn theo thứ tự kệ, bàn, cửa sổ."
      },
      説明: {
        collocationJa: "説明を聞く",
        collocationVi: "nghe giải thích",
        exampleJa: "説明を聞いて、すぐ賛成しました。",
        exampleVi: "Nghe giải thích xong, tôi tán thành ngay."
      }
    },
    grammar: {
      "～と思います": {
        structureJa:
          "［意見］と思います。［理由］から。　例：水曜日がいいと思います。皆、時間がありますから。",
        contrastJa: "そう思います。／そうです。",
        contrastVi:
          "Câu đầu: tôi cũng nghĩ thế, nói về ý kiến. Câu sau: đúng vậy, xác nhận sự thật.",
        pitfallVi:
          "Khi không đồng ý, đừng nói 「そう思いません」 ngay. Mềm hơn: 「わたしは木曜日がいいと思います」."
      },
      "～はどうですか": {
        structureJa: "［A］はどうですか。→ いいと思います。　例：木曜日はどうですか。",
        contrastJa: "どうですか。／どうしますか。",
        contrastVi:
          "どうですか hỏi đánh giá về một phương án. どうしますか hỏi sẽ làm gì, chưa có phương án.",
        pitfallVi:
          "Người học hay hỏi trống 「どうですか」 mà không nói rõ cái gì. Luôn nêu đối tượng: 「この順番はどうですか」."
      }
    },
    productionTasks: [
      {
        promptJa:
          "会議です。先輩は「金曜日がいいと思います」と言いました。賛成して、時間を提案してください。",
        promptVi: "Trong cuộc họp, tiền bối nghĩ thứ Sáu là tốt. Hãy tán thành và đề xuất giờ.",
        modelJa: "私もそう思います。時間は、四時はどうですか。",
        modelVi: "Em cũng nghĩ vậy ạ. Về giờ thì 4 giờ thế nào ạ?"
      },
      {
        promptJa: "「ノー残業デー」という言葉がわかりません。会議で質問してください。",
        promptVi: 'Bạn không hiểu cụm "ngày không làm thêm giờ". Hãy hỏi trong cuộc họp.',
        modelJa: "質問があります。「ノー残業デー」は何ですか。もう少し説明してください。",
        modelVi:
          'Em có câu hỏi ạ. "Ngày không làm thêm giờ" là gì ạ? Xin anh giải thích thêm một chút ạ.'
      }
    ]
  },
  // The first plan does not work, so the order of the day has to change.
  "j5-w07-checkpoint": {
    dialogue: [
      turn(
        senior,
        "おはようございます。会議を始めます。今日はお客様が二時に来ます。",
        "おはようございます。かいぎをはじめます。きょうはおきゃくさまがにじにきます。",
        "Chào buổi sáng. Chúng ta bắt đầu cuộc họp. Hôm nay 2 giờ khách đến."
      ),
      turn(
        newHire,
        "はい。資料のコピーは、わたしがします。",
        "はい。しりょうのコピーは、わたしがします。",
        "Vâng. Tài liệu để em photo ạ."
      ),
      turn(
        senior,
        "お願いします。順番は、部屋の掃除、コピー、お茶でいいですか。",
        "おねがいします。じゅんばんは、へやのそうじ、コピー、おちゃでいいですか。",
        "Nhờ em. Thứ tự là dọn phòng, photo, trà có được không?"
      ),
      turn(
        newHire,
        "すみません、質問があります。コピー機は午後も使えますか。",
        "すみません、しつもんがあります。コピーきはごごもつかえますか。",
        "Xin lỗi, em có câu hỏi ạ. Buổi chiều máy photo cũng dùng được chứ ạ?"
      ),
      turn(
        senior,
        "あ、午後は点検です。使えるのは十二時までです。",
        "あ、ごごはてんけんです。つかえるのはじゅうにじまでです。",
        "À, buổi chiều bảo dưỡng máy. Chỉ dùng được đến 12 giờ."
      ),
      turn(
        newHire,
        "では、コピーを最初にしたほうがいいと思います。",
        "では、コピーをさいしょにしたほうがいいとおもいます。",
        "Vậy em nghĩ nên photo trước ạ."
      ),
      turn(
        senior,
        "私もそう思います。その後はどうですか。",
        "わたしもそうおもいます。そのあとはどうですか。",
        "Anh cũng nghĩ vậy. Sau đó thì thế nào?"
      ),
      turn(
        newHire,
        "コピー、掃除、お茶。この順番はどうですか。",
        "コピー、そうじ、おちゃ。このじゅんばんはどうですか。",
        "Photo, dọn phòng, trà. Thứ tự này thế nào ạ?"
      ),
      turn(
        senior,
        "賛成です。いい意見ですね。説明もわかりやすかったです。",
        "さんせいです。いいいけんですね。せつめいもわかりやすかったです。",
        "Anh tán thành. Ý kiến hay đấy. Giải thích cũng dễ hiểu."
      ),
      turn(
        newHire,
        "ありがとうございます。では、今からコピーします。",
        "ありがとうございます。では、いまからコピーします。",
        "Em cảm ơn anh. Vậy em đi photo ngay ạ."
      )
    ],
    vocabulary: {
      会議: {
        collocationJa: "毎朝の会議",
        collocationVi: "cuộc họp mỗi sáng",
        exampleJa: "会議で、今日の順番が変わりました。",
        exampleVi: "Trong cuộc họp, thứ tự hôm nay đã thay đổi."
      },
      意見: {
        collocationJa: "いい意見",
        collocationVi: "ý kiến hay",
        exampleJa: "ランさんの意見で、仕事が早くなりました。",
        exampleVi: "Nhờ ý kiến của Lan mà công việc nhanh hơn."
      },
      賛成: {
        collocationJa: "賛成です",
        collocationVi: "tôi tán thành",
        exampleJa: "三人が賛成、一人が反対でした。",
        exampleVi: "Ba người tán thành, một người phản đối."
      },
      質問: {
        collocationJa: "短い質問",
        collocationVi: "câu hỏi ngắn",
        exampleJa: "小さい質問でも、大丈夫です。",
        exampleVi: "Câu hỏi nhỏ cũng không sao."
      },
      順番: {
        collocationJa: "順番を変える",
        collocationVi: "đổi thứ tự",
        exampleJa: "順番を変えたら、間に合いました。",
        exampleVi: "Đổi thứ tự xong thì kịp giờ."
      },
      説明: {
        collocationJa: "わかりやすい説明",
        collocationVi: "giải thích dễ hiểu",
        exampleJa: "順番を変えた理由を説明しました。",
        exampleVi: "Tôi đã giải thích lý do đổi thứ tự."
      }
    },
    grammar: {
      "～と思います": {
        structureJa: "［動詞た形］ほうがいいと思います。　例：今日したほうがいいと思います。",
        contrastJa: "コピーが先だと思います。／コピーを先にしてください。",
        contrastVi: "Câu đầu góp ý, hợp với nhân viên mới. Câu sau là chỉ thị của người điều hành.",
        pitfallVi:
          "Đừng nói 「それは違います」 với người chủ trì. Đưa lý do rồi nói 「～ほうがいいと思います」."
      },
      "～はどうですか": {
        structureJa:
          "［順番・方法］は、［A］、［B］はどうですか。　例：最初は電話、次はメールはどうですか。",
        contrastJa: "その後はどうですか。／その後はどうでしたか。",
        contrastVi: "Câu đầu hỏi về kế hoạch. Câu sau hỏi việc đã diễn ra thế nào.",
        pitfallVi:
          "Khi đề nghị đổi, nêu lại cả phương án mới. Chỉ nói 「変えるのはどうですか」 thì người nghe không biết đổi ra sao."
      }
    },
    productionTasks: [
      {
        promptJa:
          "今日の順番は、掃除、電話、コピーです。でも、電話は十時までに必要です。意見を言ってください。",
        promptVi:
          "Thứ tự hôm nay là dọn dẹp, điện thoại, photo. Nhưng phải gọi điện trước 10 giờ. Hãy nêu ý kiến.",
        modelJa: "電話は十時までですから、最初にしたほうがいいと思います。",
        modelVi: "Điện thoại phải gọi trước 10 giờ nên em nghĩ nên làm trước ạ."
      },
      {
        promptJa: "新しい順番を、会議で皆に説明してください。最後に意見を聞いてください。",
        promptVi: "Hãy trình bày thứ tự mới trong cuộc họp rồi hỏi ý kiến mọi người.",
        modelJa: "最初は電話、次は掃除、最後はコピーです。この順番はどうですか。",
        modelVi:
          "Đầu tiên là điện thoại, tiếp theo dọn dẹp, cuối cùng photo ạ. Thứ tự này thế nào ạ?"
      }
    ]
  }
};
