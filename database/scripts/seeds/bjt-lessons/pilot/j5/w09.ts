import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";

// J5 week 9, by slug.
// Small troubles before a meeting. Lan says what she sees, what it stops, and asks
// for help early. Every lesson is another trouble or another step of the repair.

const newHire: PilotSpeaker = {
  speakerJa: "新入社員",
  speakerVi: "Nhân viên mới",
  voice: "female"
};
const senior: PilotSpeaker = { speakerJa: "先輩", speakerVi: "Tiền bối", voice: "male" };

export const J5_W09: Readonly<Record<string, PilotLesson>> = {
  // The meeting file does not open: how to open the subject.
  "j5-w09-l01": {
    dialogue: [
      turn(
        newHire,
        "田中さん、すみません。問題があります。",
        "たなかさん、すみません。もんだいがあります。",
        "Anh Tanaka ơi, em xin lỗi. Có một vấn đề ạ."
      ),
      turn(senior, "どうしましたか。", "どうしましたか。", "Có chuyện gì vậy?"),
      turn(
        newHire,
        "会議の資料が開きません。",
        "かいぎのしりょうがひらきません。",
        "Tài liệu họp không mở được ạ."
      ),
      turn(senior, "パソコンの故障ですか。", "パソコンのこしょうですか。", "Máy tính hỏng à?"),
      turn(
        newHire,
        "いいえ、ほかの資料は大丈夫です。これだけ使えません。",
        "いいえ、ほかのしりょうはだいじょうぶです。これだけつかえません。",
        "Không ạ, các tài liệu khác vẫn mở được. Chỉ cái này không dùng được ạ."
      ),
      turn(
        senior,
        "会議は何時からですか。",
        "かいぎはなんじからですか。",
        "Cuộc họp mấy giờ bắt đầu?"
      ),
      turn(
        newHire,
        "十時からです。あと五十分です。",
        "じゅうじからです。あとごじゅっぷんです。",
        "Từ 10 giờ ạ. Còn 50 phút nữa."
      ),
      turn(
        senior,
        "わかりました。メールに同じ資料がありますか。",
        "わかりました。メールにおなじしりょうがありますか。",
        "Anh hiểu rồi. Trong email có tài liệu đó không?"
      ),
      turn(
        newHire,
        "はい、昨日のメールにあります。見てみます。あ、開きました。",
        "はい、きのうのメールにあります。みてみます。あ、ひらきました。",
        "Có ạ, trong email hôm qua. Em mở thử. A, mở được rồi ạ."
      ),
      turn(
        senior,
        "よかったです。早く言ってくれて、ありがとう。",
        "よかったです。はやくいってくれて、ありがとう。",
        "Tốt quá. Cảm ơn em đã báo sớm."
      )
    ],
    vocabulary: {
      問題: {
        collocationJa: "小さい問題",
        collocationVi: "vấn đề nhỏ",
        exampleJa: "問題がある時は、すぐ言ってください。",
        exampleVi: "Khi có vấn đề, hãy nói ngay."
      },
      故障: {
        collocationJa: "パソコンの故障",
        collocationVi: "máy tính hỏng",
        exampleJa: "故障ではありません。電源が入っていません。",
        exampleVi: "Không phải hỏng. Chưa bật nguồn thôi."
      },
      印刷: {
        collocationJa: "メールの印刷",
        collocationVi: "in email",
        exampleJa: "資料を開いてから、印刷します。",
        exampleVi: "Mở tài liệu rồi mới in."
      },
      止まる: {
        collocationJa: "画面が止まる",
        collocationVi: "màn hình bị đứng",
        exampleJa: "パソコンの画面が止まっています。",
        exampleVi: "Màn hình máy tính đang bị đứng."
      },
      使えない: {
        collocationJa: "使えない資料",
        collocationVi: "tài liệu không dùng được",
        exampleJa: "古い資料は、もう使えません。",
        exampleVi: "Tài liệu cũ không dùng được nữa."
      },
      手伝う: {
        collocationJa: "準備を手伝う",
        collocationVi: "giúp chuẩn bị",
        exampleJa: "十時までに、準備を手伝ってください。",
        exampleVi: "Hãy giúp tôi chuẩn bị trước 10 giờ."
      }
    },
    grammar: {
      "～できません": {
        structureJa: "［名詞］が＋できません。　例：準備ができません。",
        contrastJa: "開きません。／開けません。",
        contrastVi:
          "Câu đầu: tài liệu không mở ra. Câu sau: tôi không mở được. Báo lỗi máy thì dùng câu đầu.",
        pitfallVi:
          '「問題です」 nghe như "đây là chuyện lớn đấy". Để báo tin, dùng 「問題があります」.'
      },
      "～てもらえますか": {
        structureJa: "［動詞て形］＋もらえますか。　例：メールを送ってもらえますか。",
        contrastJa: "送ってもらえますか。／送ってもいいですか。",
        contrastVi: "Câu đầu nhờ người kia gửi. Câu sau xin phép mình gửi.",
        pitfallVi:
          "Đừng vừa báo lỗi vừa xin lỗi quá dài. Một 「すみません」 là đủ, rồi nói ngay vấn đề."
      }
    },
    productionTasks: [
      {
        promptJa: "会議の部屋のかぎがありません。会議はもうすぐです。先輩に知らせてください。",
        promptVi: "Không thấy chìa khóa phòng họp mà sắp đến giờ họp. Hãy báo tiền bối.",
        modelJa: "すみません、問題があります。会議の部屋のかぎがありません。",
        modelVi: "Em xin lỗi, có một vấn đề ạ. Không thấy chìa khóa phòng họp."
      },
      {
        promptJa:
          "先輩が「どうしましたか」と聞きました。パソコンが動きません。会議は二時からです。",
        promptVi: "Tiền bối hỏi có chuyện gì. Máy tính không chạy, 2 giờ họp. Hãy trả lời.",
        modelJa: "パソコンが動きません。二時から会議ですから、困っています。",
        modelVi: "Máy tính không chạy ạ. 2 giờ em có họp nên em đang lo ạ."
      }
    ]
  },
  // The printer stops in the middle: say what you see, do not guess.
  "j5-w09-l02": {
    dialogue: [
      turn(
        newHire,
        "田中さん、プリンターが止まりました。",
        "たなかさん、プリンターがとまりました。",
        "Anh Tanaka ơi, máy in dừng rồi ạ."
      ),
      turn(
        senior,
        "そうですか。紙は入っていますか。",
        "そうですか。かみははいっていますか。",
        "Vậy à. Trong máy còn giấy không?"
      ),
      turn(
        newHire,
        "はい、紙はあります。でも、赤いランプがついています。",
        "はい、かみはあります。でも、あかいランプがついています。",
        "Vâng, còn giấy ạ. Nhưng đèn đỏ đang sáng."
      ),
      turn(
        senior,
        "何枚、印刷しましたか。",
        "なんまい、いんさつしましたか。",
        "Em in được mấy tờ rồi?"
      ),
      turn(
        newHire,
        "三枚です。四枚目で止まりました。",
        "さんまいです。よんまいめでとまりました。",
        "3 tờ ạ. Đến tờ thứ tư thì dừng."
      ),
      turn(
        senior,
        "中に紙が残っていますか。",
        "なかにかみがのこっていますか。",
        "Bên trong có kẹt giấy không?"
      ),
      turn(
        newHire,
        "見ます。あ、小さい紙が一枚あります。",
        "みます。あ、ちいさいかみがいちまいあります。",
        "Để em xem. A, có một mẩu giấy nhỏ ạ."
      ),
      turn(
        senior,
        "ゆっくり取ってください。それから、もう一度、印刷しましょう。",
        "ゆっくりとってください。それから、もういちど、いんさつしましょう。",
        "Em lấy ra từ từ nhé. Sau đó mình in lại."
      ),
      turn(
        newHire,
        "取りました。あ、動きました。故障ではありませんでした。",
        "とりました。あ、うごきました。こしょうではありませんでした。",
        "Em lấy ra rồi. A, máy chạy rồi ạ. Không phải hỏng."
      ),
      turn(
        senior,
        "よかったですね。紙の問題はよくあります。",
        "よかったですね。かみのもんだいはよくあります。",
        "Tốt rồi. Lỗi kẹt giấy hay gặp lắm."
      )
    ],
    vocabulary: {
      問題: {
        collocationJa: "紙の問題",
        collocationVi: "vấn đề về giấy",
        exampleJa: "問題は紙でした。もう取りました。",
        exampleVi: "Vấn đề là ở giấy. Tôi đã lấy ra rồi."
      },
      故障: {
        collocationJa: "故障のランプ",
        collocationVi: "đèn báo hỏng",
        exampleJa: "赤いランプは故障のサインですか。",
        exampleVi: "Đèn đỏ là dấu hiệu hỏng à?"
      },
      印刷: {
        collocationJa: "三枚印刷する",
        collocationVi: "in ba tờ",
        exampleJa: "印刷の途中で、音がしました。",
        exampleVi: "Đang in dở thì có tiếng kêu."
      },
      止まる: {
        collocationJa: "四枚目で止まる",
        collocationVi: "dừng ở tờ thứ tư",
        exampleJa: "プリンターが急に止まりました。",
        exampleVi: "Máy in đột ngột dừng."
      },
      使えない: {
        collocationJa: "今は使えない",
        collocationVi: "bây giờ không dùng được",
        exampleJa: "このプリンターは今、使えません。",
        exampleVi: "Máy in này bây giờ không dùng được."
      },
      手伝う: {
        collocationJa: "紙を入れるのを手伝う",
        collocationVi: "giúp cho giấy vào",
        exampleJa: "紙を入れますから、手伝ってください。",
        exampleVi: "Tôi cho giấy vào, giúp tôi một tay nhé."
      }
    },
    grammar: {
      "～できません": {
        structureJa: "［場所］で＋［名詞］が＋できません。　例：ここでコピーができません。",
        contrastJa: "止まりました。／止めました。",
        contrastVi:
          "Câu đầu: máy tự dừng. Câu sau: tôi đã tắt nó. Nhầm hai động từ là đổi người chịu trách nhiệm.",
        pitfallVi:
          "Người Việt hay nói 「プリンターが止めました」. Khi máy tự dừng, dùng tự động từ: が止まりました."
      },
      "～てもらえますか": {
        structureJa: "ちょっと＋［動詞て形］＋もらえますか。　例：ちょっと待ってもらえますか。",
        contrastJa: "紙を取ってもらえますか。／紙を取ってください。",
        contrastVi: "Câu đầu là lời nhờ. Câu sau là chỉ dẫn, như khi tiền bối hướng dẫn bạn.",
        pitfallVi:
          "Đừng đoán nguyên nhân: 「プリンターが故障しました」 khi chưa kiểm tra. Hãy nói điều mình thấy: dừng, đèn đỏ."
      }
    },
    productionTasks: [
      {
        promptJa: "コピー機から音がしません。動きません。先輩に、見たことを言ってください。",
        promptVi: "Máy photo không kêu, không chạy. Hãy nói cho tiền bối điều bạn thấy.",
        modelJa: "コピー機が止まりました。音がしません。",
        modelVi: "Máy photo dừng rồi ạ. Không có tiếng gì cả."
      },
      {
        promptJa:
          "プリンターが止まりました。紙はあります。青いランプがついています。先輩に説明してください。",
        promptVi: "Máy in dừng. Vẫn còn giấy, đèn xanh đang sáng. Hãy mô tả cho tiền bối.",
        modelJa: "プリンターが止まりました。紙は入っています。青いランプがついています。",
        modelVi: "Máy in dừng rồi ạ. Vẫn có giấy. Đèn xanh đang sáng ạ."
      }
    ]
  },
  // What the trouble stops: the meeting papers.
  "j5-w09-l03": {
    dialogue: [
      turn(
        senior,
        "ランさん、会議の資料はできましたか。",
        "ランさん、かいぎのしりょうはできましたか。",
        "Lan ơi, tài liệu họp xong chưa?"
      ),
      turn(
        newHire,
        "すみません。資料を印刷できません。",
        "すみません。しりょうをいんさつできません。",
        "Em xin lỗi. Em không in được tài liệu ạ."
      ),
      turn(
        senior,
        "それは困りましたね。故障ですか。",
        "それはこまりましたね。こしょうですか。",
        "Thế thì phiền nhỉ. Máy hỏng à?"
      ),
      turn(
        newHire,
        "いいえ、インクがありません。黒が終わりました。",
        "いいえ、インクがありません。くろがおわりました。",
        "Không ạ, hết mực ạ. Hết mực đen rồi."
      ),
      turn(
        senior,
        "新しいインクは棚にありませんか。",
        "あたらしいインクはたなにありませんか。",
        "Trên kệ không có mực mới à?"
      ),
      turn(
        newHire,
        "見ました。でも、青と赤だけです。黒はありません。",
        "みました。でも、あおとあかだけです。くろはありません。",
        "Em xem rồi ạ. Nhưng chỉ có xanh và đỏ, không có đen."
      ),
      turn(
        senior,
        "会議は一時からですね。何部、必要ですか。",
        "かいぎはいちじからですね。なんぶ、ひつようですか。",
        "1 giờ họp nhỉ. Cần mấy bản?"
      ),
      turn(
        newHire,
        "五部です。まだ一部も印刷できていません。",
        "ごぶです。まだいちぶもいんさつできていません。",
        "5 bản ạ. Em chưa in được bản nào."
      ),
      turn(
        senior,
        "わたしも手伝います。総務部にインクがありますから、電話しますね。",
        "わたしもてつだいます。そうむぶにインクがありますから、でんわしますね。",
        "Anh cũng giúp em. Phòng hành chính có mực, để anh gọi điện nhé."
      ),
      turn(
        newHire,
        "ありがとうございます。わたしがすぐ取りに行きます。",
        "ありがとうございます。わたしがすぐとりにいきます。",
        "Em cảm ơn anh. Em đi lấy ngay ạ."
      )
    ],
    vocabulary: {
      問題: {
        collocationJa: "インクの問題",
        collocationVi: "vấn đề về mực",
        exampleJa: "問題は二つです。インクと時間です。",
        exampleVi: "Có hai vấn đề: mực và thời gian."
      },
      故障: {
        collocationJa: "故障と違う",
        collocationVi: "khác với hỏng hóc",
        exampleJa: "インクがないだけです。故障ではありません。",
        exampleVi: "Chỉ hết mực thôi, không phải hỏng."
      },
      印刷: {
        collocationJa: "資料を印刷する",
        collocationVi: "in tài liệu",
        exampleJa: "会議の前に、五部印刷したいです。",
        exampleVi: "Tôi muốn in 5 bản trước cuộc họp."
      },
      止まる: {
        collocationJa: "印刷が止まる",
        collocationVi: "việc in bị dừng",
        exampleJa: "インクがなくて、印刷が止まっています。",
        exampleVi: "Hết mực nên việc in đang bị dừng."
      },
      使えない: {
        collocationJa: "黒が使えない",
        collocationVi: "không dùng được màu đen",
        exampleJa: "黒のインクが使えませんから、青で印刷します。",
        exampleVi: "Không dùng được mực đen nên tôi in màu xanh."
      },
      手伝う: {
        collocationJa: "電話で手伝う",
        collocationVi: "giúp bằng cách gọi điện",
        exampleJa: "田中さんが手伝ってくれました。",
        exampleVi: "Anh Tanaka đã giúp tôi."
      }
    },
    grammar: {
      "～できません": {
        structureJa: "［物］を＋［する動詞の名詞］＋できません。　例：この写真をコピーできません。",
        contrastJa: "印刷できません。／印刷しません。",
        contrastVi: "Câu đầu: muốn in nhưng không in được. Câu sau: quyết định không in.",
        pitfallVi:
          "Nói mỗi 「印刷できません」 thì người nghe chưa đánh giá được. Thêm ảnh hưởng: họp lúc mấy giờ, cần mấy bản."
      },
      "～てもらえますか": {
        structureJa: "［人］に＋電話して＋もらえますか。　例：木村さんに電話してもらえますか。",
        contrastJa: "電話してもらえますか。／電話しましょうか。",
        contrastVi: "Câu đầu nhờ người kia gọi. Câu sau đề nghị mình gọi giúp.",
        pitfallVi:
          "Đừng dùng もらいますか thay cho もらえますか. 「見てもらいますか」 không còn là lời nhờ lịch sự."
      }
    },
    productionTasks: [
      {
        promptJa:
          "写真を印刷できません。写真の紙がありません。お客様は三時に来ます。先輩に言ってください。",
        promptVi: "Bạn không in được ảnh vì hết giấy ảnh, 3 giờ khách đến. Hãy báo tiền bối.",
        modelJa: "写真を印刷できません。紙がありません。お客様は三時に来ます。",
        modelVi: "Em không in được ảnh ạ. Hết giấy rồi. 3 giờ khách đến ạ."
      },
      {
        promptJa:
          "会議の資料を印刷できません。先輩が「何部必要ですか」と聞きました。八部です。まだ三部だけです。",
        promptVi:
          "Bạn không in được hết tài liệu họp. Tiền bối hỏi cần mấy bản: cần 8, mới được 3. Hãy trả lời.",
        modelJa: "八部必要です。まだ三部です。残りの資料を印刷できません。",
        modelVi: "Cần 8 bản ạ. Mới được 3 bản. Em không in được phần còn lại ạ."
      }
    ]
  },
  // A message in English on the screen: Lan asks Tanaka to come and look.
  "j5-w09-l04": {
    dialogue: [
      turn(
        newHire,
        "田中さん、今、少し時間がありますか。",
        "たなかさん、いま、すこしじかんがありますか。",
        "Anh Tanaka ơi, bây giờ anh có chút thời gian không ạ?"
      ),
      turn(senior, "はい。何かありましたか。", "はい。なにかありましたか。", "Có. Có chuyện gì à?"),
      turn(
        newHire,
        "プリンターの画面に、知らない言葉が出ました。見てもらえますか。",
        "プリンターのがめんに、しらないことばがでました。みてもらえますか。",
        "Trên màn hình máy in hiện chữ em không biết. Anh xem giúp em được không ạ?"
      ),
      turn(
        senior,
        "いいですよ。すぐ行きます。",
        "いいですよ。すぐいきます。",
        "Được. Anh qua ngay."
      ),
      turn(newHire, "ここです。英語です。", "ここです。えいごです。", "Ở đây ạ. Tiếng Anh ạ."),
      turn(
        senior,
        "ああ、これは「ドアが開いています」です。",
        "ああ、これは「ドアがあいています」です。",
        'À, cái này nghĩa là "Nắp đang mở".'
      ),
      turn(
        newHire,
        "ドアですか。閉めました。でも、まだ使えません。",
        "ドアですか。しめました。でも、まだつかえません。",
        "Nắp ạ? Em đóng rồi. Nhưng vẫn không dùng được ạ."
      ),
      turn(
        senior,
        "後ろにもドアがあります。そこも見てください。",
        "うしろにもドアがあります。そこもみてください。",
        "Phía sau cũng có nắp. Em xem cả chỗ đó nữa."
      ),
      turn(
        newHire,
        "あ、開いていました。閉めます。田中さん、もう一度、見てもらえますか。",
        "あ、あいていました。しめます。たなかさん、もういちど、みてもらえますか。",
        "A, nó đang mở. Em đóng lại. Anh Tanaka xem lại giúp em được không ạ?"
      ),
      turn(
        senior,
        "はい。もう大丈夫です。手伝いが必要な時は、また呼んでください。",
        "はい。もうだいじょうぶです。てつだいがひつようなときは、またよんでください。",
        "Rồi, ổn rồi. Khi nào cần giúp em cứ gọi anh nhé."
      )
    ],
    vocabulary: {
      問題: {
        collocationJa: "画面の問題",
        collocationVi: "vấn đề trên màn hình",
        exampleJa: "どんな問題か、画面に書いてあります。",
        exampleVi: "Trên màn hình có ghi là vấn đề gì."
      },
      故障: {
        collocationJa: "本当の故障",
        collocationVi: "hỏng thật",
        exampleJa: "本当の故障の時は、会社に電話します。",
        exampleVi: "Khi hỏng thật thì gọi cho hãng."
      },
      印刷: {
        collocationJa: "印刷の前",
        collocationVi: "trước khi in",
        exampleJa: "ドアを閉めたら、印刷できました。",
        exampleVi: "Đóng nắp xong thì in được."
      },
      止まる: {
        collocationJa: "機械が止まる",
        collocationVi: "máy dừng",
        exampleJa: "ドアが開くと、機械は止まります。",
        exampleVi: "Khi mở nắp thì máy dừng."
      },
      使えない: {
        collocationJa: "まだ使えない",
        collocationVi: "vẫn chưa dùng được",
        exampleJa: "画面が暗くて、使えません。",
        exampleVi: "Màn hình tối nên không dùng được."
      },
      手伝う: {
        collocationJa: "先輩が手伝う",
        collocationVi: "tiền bối giúp",
        exampleJa: "一人でできない時は、手伝ってもらいます。",
        exampleVi: "Khi không làm được một mình thì nhờ người giúp."
      }
    },
    grammar: {
      "～できません": {
        structureJa: "［名詞］が＋［可能動詞］ません。　例：この言葉が読めません。",
        contrastJa: "読めません。／わかりません。",
        contrastVi: "Câu đầu: không đọc được chữ. Câu sau: không hiểu nghĩa.",
        pitfallVi:
          "する動詞 mới dùng できません. Động từ khác đổi thể: 読む→読めません, 使う→使えません, không nói 「読むできません」."
      },
      "～てもらえますか": {
        structureJa: "［物］を＋見て＋もらえますか。　例：この文を見てもらえますか。",
        contrastJa: "見てもらえますか。／見てもらえませんか。",
        contrastVi: "Hai câu đều là lời nhờ. Dạng ませんか mềm hơn một chút.",
        pitfallVi:
          'Trong câu nhờ, đừng thêm 「わたしに」: 「わたしに見てもらえますか」 làm đổi nghĩa thành "nhờ tôi xem". Chỉ cần 「見てもらえますか」.'
      }
    },
    productionTasks: [
      {
        promptJa: "日本語のメールを書きました。間違いがないか心配です。先輩に頼んでください。",
        promptVi: "Bạn viết email tiếng Nhật và lo có lỗi sai. Hãy nhờ tiền bối.",
        modelJa: "このメールの日本語を、見てもらえますか。",
        modelVi: "Anh xem giúp em tiếng Nhật trong email này được không ạ?"
      },
      {
        promptJa: "重い箱があります。一人で持てません。先輩に手伝いを頼んでください。",
        promptVi: "Có thùng nặng, bạn không nhấc nổi một mình. Hãy nhờ tiền bối giúp.",
        modelJa: "この箱は重くて、一人で持てません。手伝ってもらえますか。",
        modelVi: "Thùng này nặng quá, em không nhấc một mình được. Anh giúp em được không ạ?"
      }
    ]
  },
  // No repair before the meeting: Lan chooses another way and says so.
  "j5-w09-l05": {
    dialogue: [
      turn(
        senior,
        "ランさん、プリンターは直りましたか。",
        "ランさん、プリンターはなおりましたか。",
        "Lan ơi, máy in sửa được chưa?"
      ),
      turn(
        newHire,
        "いいえ、故障です。今日は使えません。",
        "いいえ、こしょうです。きょうはつかえません。",
        "Chưa ạ, máy hỏng rồi. Hôm nay không dùng được."
      ),
      turn(
        senior,
        "会議まであと三十分です。どうしますか。",
        "かいぎまであとさんじゅっぷんです。どうしますか。",
        "Còn 30 phút nữa là họp. Em tính sao?"
      ),
      turn(
        newHire,
        "別のプリンターを使います。三階にあります。",
        "べつのプリンターをつかいます。さんがいにあります。",
        "Em sẽ dùng máy in khác ạ. Ở tầng ba có."
      ),
      turn(
        senior,
        "はい、そうしてください。三階の人に言いましたか。",
        "はい、そうしてください。さんがいのひとにいいましたか。",
        "Ừ, em cứ làm vậy nhé. Em báo người ở tầng ba chưa?"
      ),
      turn(
        newHire,
        "はい。高橋さんに電話しました。使ってもいいです。",
        "はい。たかはしさんにでんわしました。つかってもいいです。",
        "Rồi ạ. Em đã gọi anh Takahashi. Dùng được ạ."
      ),
      turn(
        senior,
        "早いですね。わたしも手伝いましょうか。",
        "はやいですね。わたしもてつだいましょうか。",
        "Nhanh đấy. Anh giúp một tay nhé?"
      ),
      turn(
        newHire,
        "ありがとうございます。では、部屋の準備を手伝ってもらえますか。",
        "ありがとうございます。では、へやのじゅんびをてつだってもらえますか。",
        "Em cảm ơn anh. Vậy anh giúp em chuẩn bị phòng được không ạ?"
      ),
      turn(
        senior,
        "いいですよ。印刷は何分かかりますか。",
        "いいですよ。いんさつはなんぷんかかりますか。",
        "Được. In mất bao nhiêu phút?"
      ),
      turn(
        newHire,
        "十分です。間に合います。",
        "じゅっぷんです。まにあいます。",
        "10 phút ạ. Kịp ạ."
      )
    ],
    vocabulary: {
      問題: {
        collocationJa: "問題がなくなる",
        collocationVi: "hết vấn đề",
        exampleJa: "別の方法がありますから、問題ありません。",
        exampleVi: "Đã có cách khác nên không vấn đề gì."
      },
      故障: {
        collocationJa: "故障の紙を貼る",
        collocationVi: "dán giấy báo hỏng",
        exampleJa: "「故障」と書いた紙を貼りました。",
        exampleVi: 'Tôi đã dán tờ giấy ghi "Hỏng".'
      },
      印刷: {
        collocationJa: "三階で印刷する",
        collocationVi: "in ở tầng ba",
        exampleJa: "別の部屋で印刷してきます。",
        exampleVi: "Tôi đi in ở phòng khác rồi quay lại."
      },
      止まる: {
        collocationJa: "仕事が止まる",
        collocationVi: "công việc bị ngưng",
        exampleJa: "プリンターが故障しても、仕事は止まりません。",
        exampleVi: "Dù máy in hỏng, công việc vẫn không ngưng."
      },
      使えない: {
        collocationJa: "今日は使えない",
        collocationVi: "hôm nay không dùng được",
        exampleJa: "二階のプリンターは明日まで使えません。",
        exampleVi: "Máy in tầng hai không dùng được đến ngày mai."
      },
      手伝う: {
        collocationJa: "部屋の準備を手伝う",
        collocationVi: "giúp chuẩn bị phòng",
        exampleJa: "時間がない時は、皆で手伝います。",
        exampleVi: "Khi không có thời gian, mọi người cùng giúp."
      }
    },
    grammar: {
      "～できません": {
        structureJa: "［場所］では＋［動詞］できません。　例：二階では印刷できません。",
        contrastJa: "二階では印刷できません。／二階で印刷できません。",
        contrastVi: "Thêm は sau で để so sánh: tầng hai thì không, nhưng tầng khác thì được.",
        pitfallVi:
          "Đừng dừng ở 「できません」. Người Nhật chờ câu tiếp theo: bạn sẽ làm gì thay thế."
      },
      "～てもらえますか": {
        structureJa: "［A］を＋手伝って＋もらえますか。　例：掃除を手伝ってもらえますか。",
        contrastJa: "手伝ってもらえますか。／手伝いましょうか。",
        contrastVi: "Câu đầu nhờ người khác giúp mình. Câu sau đề nghị mình giúp người khác.",
        pitfallVi:
          '"Giúp tôi" không dịch thành 「わたしを手伝ってもらえますか」. Tiếng Nhật nói giúp việc gì: 「準備を手伝って」.'
      }
    },
    productionTasks: [
      {
        promptJa:
          "いつもの会議の部屋が使えません。二階に別の部屋があります。先輩に言ってください。",
        promptVi:
          "Phòng họp thường dùng không sử dụng được, tầng hai có phòng khác. Hãy báo tiền bối.",
        modelJa: "いつもの部屋は使えません。二階の別の部屋を使います。",
        modelVi: "Phòng mọi khi không dùng được ạ. Em sẽ dùng phòng khác ở tầng hai."
      },
      {
        promptJa: "プリンターが故障しました。会議は二十分後です。あなたの考えを言ってください。",
        promptVi: "Máy in hỏng, 20 phút nữa họp. Hãy nói cách xử lý của bạn.",
        modelJa: "プリンターは故障です。別のプリンターを使います。十分で終わります。",
        modelVi: "Máy in hỏng rồi ạ. Em sẽ dùng máy in khác. 10 phút là xong ạ."
      }
    ]
  },
  // The whole chain in one talk: signal, fact, effect, request, other way.
  "j5-w09-review": {
    dialogue: [
      turn(
        newHire,
        "田中さん、問題があります。プリンターが止まりました。",
        "たなかさん、もんだいがあります。プリンターがとまりました。",
        "Anh Tanaka ơi, có vấn đề ạ. Máy in dừng rồi."
      ),
      turn(senior, "いつからですか。", "いつからですか。", "Từ lúc nào?"),
      turn(
        newHire,
        "五分前です。会議の資料を印刷できません。",
        "ごふんまえです。かいぎのしりょうをいんさつできません。",
        "5 phút trước ạ. Em không in được tài liệu họp."
      ),
      turn(senior, "会議は何時ですか。", "かいぎはなんじですか。", "Mấy giờ họp?"),
      turn(
        newHire,
        "二時です。すみませんが、見てもらえますか。",
        "にじです。すみませんが、みてもらえますか。",
        "2 giờ ạ. Phiền anh xem giúp em được không ạ?"
      ),
      turn(
        senior,
        "はい。うーん、これは故障ですね。わたしも直せません。",
        "はい。うーん、これはこしょうですね。わたしもなおせません。",
        "Được. Ừm, cái này hỏng rồi. Anh cũng không sửa được."
      ),
      turn(
        newHire,
        "では、別のプリンターを使います。総務部で印刷します。",
        "では、べつのプリンターをつかいます。そうむぶでいんさつします。",
        "Vậy em sẽ dùng máy in khác ạ. Em in ở phòng hành chính."
      ),
      turn(
        senior,
        "いいですね。わたしは修理の人に電話します。",
        "いいですね。わたしはしゅうりのひとにでんわします。",
        "Hay đấy. Để anh gọi thợ sửa."
      ),
      turn(
        newHire,
        "ありがとうございます。十五分で戻ります。",
        "ありがとうございます。じゅうごふんでもどります。",
        "Em cảm ơn anh. 15 phút nữa em quay lại ạ."
      ),
      turn(
        senior,
        "わかりました。部屋の準備は、わたしが手伝います。",
        "わかりました。へやのじゅんびは、わたしがてつだいます。",
        "Được. Phần chuẩn bị phòng để anh giúp."
      )
    ],
    vocabulary: {
      問題: {
        collocationJa: "問題を報告する",
        collocationVi: "báo cáo vấn đề",
        exampleJa: "問題を見つけたら、一人で待たないでください。",
        exampleVi: "Khi phát hiện vấn đề, đừng chờ một mình."
      },
      故障: {
        collocationJa: "故障を直す",
        collocationVi: "sửa chỗ hỏng",
        exampleJa: "故障したプリンターは明日直ります。",
        exampleVi: "Máy in hỏng ngày mai sẽ sửa xong."
      },
      印刷: {
        collocationJa: "総務部で印刷する",
        collocationVi: "in ở phòng hành chính",
        exampleJa: "印刷が終わったら、すぐ戻ります。",
        exampleVi: "In xong tôi quay lại ngay."
      },
      止まる: {
        collocationJa: "五分前に止まる",
        collocationVi: "dừng 5 phút trước",
        exampleJa: "いつ止まりましたか。教えてください。",
        exampleVi: "Máy dừng lúc nào? Cho tôi biết nhé."
      },
      使えない: {
        collocationJa: "使えない機械",
        collocationVi: "máy không dùng được",
        exampleJa: "使えない時は、紙を貼ります。",
        exampleVi: "Khi không dùng được thì dán giấy báo."
      },
      手伝う: {
        collocationJa: "手伝いを頼む",
        collocationVi: "nhờ giúp",
        exampleJa: "忙しい時、いつも手伝ってもらいます。",
        exampleVi: "Lúc bận tôi luôn được mọi người giúp."
      }
    },
    grammar: {
      "～できません": {
        structureJa: "［原因］で、［名詞］が＋できません。　例：故障で、コピーができません。",
        contrastJa: "できません。／まだできていません。",
        contrastVi: "Câu đầu: không làm được. Câu sau: chưa xong, nhưng vẫn làm được.",
        pitfallVi:
          "Nói 「できません」 khi thực ra chỉ chưa xong sẽ làm người nghe hoảng. Phân biệt rõ hai tình huống."
      },
      "～てもらえますか": {
        structureJa:
          "すみませんが、［動詞て形］もらえますか。　例：すみませんが、窓を閉めてもらえますか。",
        contrastJa: "来てもらえますか。／来てもらえますね。",
        contrastVi: "Câu đầu là lời nhờ. Câu sau với ね nghe như ép buộc.",
        pitfallVi:
          "Sau khi được giúp, đừng quên báo kết quả: 「おかげさまで、直りました」. Nhiều người chỉ cảm ơn lúc nhờ."
      }
    },
    productionTasks: [
      {
        promptJa:
          "会議の前です。プロジェクターが止まりました。先輩に、問題を言って、頼んでください。",
        promptVi: "Trước giờ họp, máy chiếu dừng. Hãy báo vấn đề và nhờ tiền bối.",
        modelJa: "問題があります。プロジェクターが止まりました。見てもらえますか。",
        modelVi: "Có vấn đề ạ. Máy chiếu dừng rồi. Anh xem giúp em được không ạ?"
      },
      {
        promptJa: "先輩もプロジェクターを直せません。別の部屋にもう一つあります。どうしますか。",
        promptVi:
          "Tiền bối cũng không sửa được máy chiếu. Phòng khác còn một cái. Bạn làm thế nào?",
        modelJa: "では、別のプロジェクターを使います。すぐ持ってきます。",
        modelVi: "Vậy em sẽ dùng máy chiếu khác ạ. Em mang đến ngay."
      }
    ]
  },
  // Every printer is down, so the paper itself has to be replaced.
  "j5-w09-checkpoint": {
    dialogue: [
      turn(
        newHire,
        "田中さん、すみません。二階も三階もプリンターが使えません。",
        "たなかさん、すみません。にかいもさんがいもプリンターがつかえません。",
        "Anh Tanaka ơi, em xin lỗi. Cả tầng hai lẫn tầng ba đều không dùng được máy in ạ."
      ),
      turn(
        senior,
        "え、二つとも故障ですか。",
        "え、ふたつともこしょうですか。",
        "Hả, hỏng cả hai à?"
      ),
      turn(
        newHire,
        "わかりません。九時に、二つとも止まりました。",
        "わかりません。くじに、ふたつともとまりました。",
        "Em không rõ ạ. Lúc 9 giờ thì cả hai cùng dừng."
      ),
      turn(
        senior,
        "そうですか。会議は九時半ですね。",
        "そうですか。かいぎはくじはんですね。",
        "Vậy à. 9 rưỡi họp nhỉ."
      ),
      turn(
        newHire,
        "はい。お客様の資料を印刷できません。六部、必要です。",
        "はい。おきゃくさまのしりょうをいんさつできません。ろくぶ、ひつようです。",
        "Vâng. Em không in được tài liệu cho khách. Cần 6 bản ạ."
      ),
      turn(
        senior,
        "近くの店で印刷できますよ。行ってもらえますか。",
        "ちかくのみせでいんさつできますよ。いってもらえますか。",
        "Cửa hàng gần đây in được đấy. Em đi giúp anh được không?"
      ),
      turn(
        newHire,
        "はい、行きます。でも、十五分かかります。会議の部屋の準備を手伝ってもらえますか。",
        "はい、いきます。でも、じゅうごふんかかります。かいぎのへやのじゅんびをてつだってもらえますか。",
        "Vâng, em đi ạ. Nhưng mất 15 phút. Anh giúp em chuẩn bị phòng họp được không ạ?"
      ),
      turn(
        senior,
        "いいですよ。間に合わない時は、パソコンの画面で見せます。",
        "いいですよ。まにあわないときは、パソコンのがめんでみせます。",
        "Được. Nếu không kịp thì anh cho khách xem trên màn hình máy tính."
      ),
      turn(
        newHire,
        "ありがとうございます。終わったら、すぐ電話します。",
        "ありがとうございます。おわったら、すぐでんわします。",
        "Em cảm ơn anh. Xong là em gọi ngay ạ."
      ),
      turn(
        senior,
        "お願いします。気をつけて行ってください。",
        "おねがいします。きをつけていってください。",
        "Nhờ em. Đi cẩn thận nhé."
      )
    ],
    vocabulary: {
      問題: {
        collocationJa: "大きい問題",
        collocationVi: "vấn đề lớn",
        exampleJa: "会議の前に、大きい問題がありました。",
        exampleVi: "Trước cuộc họp đã xảy ra vấn đề lớn."
      },
      故障: {
        collocationJa: "二つとも故障",
        collocationVi: "hỏng cả hai",
        exampleJa: "故障の理由はまだわかりません。",
        exampleVi: "Vẫn chưa biết lý do hỏng."
      },
      印刷: {
        collocationJa: "店で印刷する",
        collocationVi: "in ở cửa hàng",
        exampleJa: "近くの店で六部印刷しました。",
        exampleVi: "Tôi đã in 6 bản ở cửa hàng gần đây."
      },
      止まる: {
        collocationJa: "電気が止まる",
        collocationVi: "mất điện",
        exampleJa: "九時に電気が止まりました。",
        exampleVi: "Lúc 9 giờ bị mất điện."
      },
      使えない: {
        collocationJa: "使えない時の方法",
        collocationVi: "cách khi không dùng được",
        exampleJa: "紙が使えない時は、画面で見せます。",
        exampleVi: "Khi không dùng giấy được thì cho xem trên màn hình."
      },
      手伝う: {
        collocationJa: "お互いに手伝う",
        collocationVi: "giúp đỡ lẫn nhau",
        exampleJa: "田中さんを手伝って、机を並べました。",
        exampleVi: "Tôi giúp anh Tanaka xếp bàn."
      }
    },
    grammar: {
      "～できません": {
        structureJa: "［時間］までに＋できません。　例：九時半までにできません。",
        contrastJa: "印刷できません。／印刷できませんでした。",
        contrastVi: "Câu đầu nói tình trạng lúc này. Câu sau báo kết quả đã qua.",
        pitfallVi:
          "Khi không biết nguyên nhân, nói 「わかりません」 kèm điều bạn biết. Đừng đoán bừa cho có câu trả lời."
      },
      "～てもらえますか": {
        structureJa: "［場所］に＋行って＋もらえますか。　例：銀行に行ってもらえますか。",
        contrastJa: "行ってもらえますか。／一緒に行きませんか。",
        contrastVi: "Câu đầu nhờ người kia đi thay. Câu sau rủ cùng đi.",
        pitfallVi:
          "Được nhờ bằng ～てもらえますか thì đáp 「はい、行きます」. Đáp 「はい、もらえます」 là sai."
      }
    },
    productionTasks: [
      {
        promptJa:
          "電気が止まって、パソコンが使えません。会議は十五分後です。先輩に報告して、頼んでください。",
        promptVi: "Mất điện, máy tính không dùng được, 15 phút nữa họp. Hãy báo và nhờ tiền bối.",
        modelJa: "電気が止まって、パソコンが使えません。お客様に電話してもらえますか。",
        modelVi:
          "Mất điện nên máy tính không dùng được ạ. Anh gọi điện cho khách giúp em được không ạ?"
      },
      {
        promptJa: "店で印刷が終わりました。会議まであと五分です。先輩に電話してください。",
        promptVi: "Bạn đã in xong ở cửa hàng, còn 5 phút nữa họp. Hãy gọi cho tiền bối.",
        modelJa: "田中さん、六部印刷できました。五分で戻ります。",
        modelVi: "Anh Tanaka ơi, em in được 6 bản rồi ạ. 5 phút nữa em về đến nơi."
      }
    ]
  }
};
