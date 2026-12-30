import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";

// J5 week 6, by slug.
// Lan writes short e-mails about tomorrow's training. The two talk about the mail
// on her screen, so the written sentences are read aloud inside 「」.

const newHire: PilotSpeaker = {
  speakerJa: "新入社員",
  speakerVi: "Nhân viên mới",
  voice: "female"
};
const senior: PilotSpeaker = { speakerJa: "先輩", speakerVi: "Tiền bối", voice: "male" };

export const J5_W06: Readonly<Record<string, PilotLesson>> = {
  // Choosing a subject. Nobody says the colon of 件名：, so the line is read as
  // 件名は「明日の研修について」です.
  "j5-w06-l01": {
    dialogue: [
      turn(
        senior,
        "ランさん、メールの件名がありませんよ。",
        "ランさん、メールのけんめいがありませんよ。",
        "Lan ơi, email của em chưa có tiêu đề kìa."
      ),
      turn(
        newHire,
        "あ、すみません。件名は「こんにちは」でいいですか。",
        "あ、すみません。けんめいは「こんにちは」でいいですか。",
        'Ôi, em xin lỗi. Tiêu đề là "Xin chào" có được không ạ?'
      ),
      turn(
        senior,
        "いいえ、何のメールですか。それを書いてください。",
        "いいえ、なんのメールですか。それをかいてください。",
        "Không, đây là email về việc gì? Em viết điều đó ra."
      ),
      turn(
        newHire,
        "明日の研修のメールです。時間を確認したいです。",
        "あしたのけんしゅうのメールです。じかんをかくにんしたいです。",
        "Email về buổi đào tạo ngày mai ạ. Em muốn xác nhận giờ."
      ),
      turn(
        senior,
        "では、「何々について」と書きましょう。",
        "では、「なになにについて」とかきましょう。",
        'Vậy em viết theo mẫu "Về việc gì đó" nhé.'
      ),
      turn(
        newHire,
        "はい。件名は「明日の研修について」です。",
        "はい。けんめいは「あしたのけんしゅうについて」です。",
        'Vâng. Tiêu đề là "Về buổi đào tạo ngày mai" ạ.'
      ),
      turn(
        senior,
        "いいですね。短くて、よくわかります。",
        "いいですね。みじかくて、よくわかります。",
        "Tốt. Ngắn gọn mà rất rõ."
      ),
      turn(
        newHire,
        "「研修」だけでは、だめですか。",
        "「けんしゅう」だけでは、だめですか。",
        'Chỉ ghi "Đào tạo" thì không được ạ?'
      ),
      turn(
        senior,
        "研修はたくさんあります。「明日の」が大切です。",
        "けんしゅうはたくさんあります。「あしたの」がたいせつです。",
        'Có rất nhiều buổi đào tạo. Chữ "ngày mai" mới quan trọng.'
      ),
      turn(
        newHire,
        "わかりました。では、この件名で送ります。",
        "わかりました。では、このけんめいでおくります。",
        "Em hiểu rồi. Vậy em gửi với tiêu đề này ạ."
      )
    ],
    vocabulary: {
      件名: {
        collocationJa: "件名を書く",
        collocationVi: "viết tiêu đề",
        exampleJa: "件名は短いほうがいいです。",
        exampleVi: "Tiêu đề nên ngắn."
      },
      研修: {
        collocationJa: "研修のメール",
        collocationVi: "email về buổi đào tạo",
        exampleJa: "明日の研修は三階です。",
        exampleVi: "Buổi đào tạo ngày mai ở tầng ba."
      },
      開始: {
        collocationJa: "開始のメール",
        collocationVi: "email báo bắt đầu",
        exampleJa: "件名に開始の日を書きました。",
        exampleVi: "Tôi đã ghi ngày bắt đầu vào tiêu đề."
      },
      確認: {
        collocationJa: "件名の確認",
        collocationVi: "kiểm tra tiêu đề",
        exampleJa: "送る前に、件名を確認してください。",
        exampleVi: "Trước khi gửi, hãy kiểm tra tiêu đề."
      },
      返信: {
        collocationJa: "返信が早い",
        collocationVi: "hồi âm nhanh",
        exampleJa: "件名がよかったですから、すぐ返信が来ました。",
        exampleVi: "Nhờ tiêu đề rõ nên có hồi âm ngay."
      },
      明日: {
        collocationJa: "明日の予定",
        collocationVi: "lịch ngày mai",
        exampleJa: "明日は九時に会社へ行きます。",
        exampleVi: "Ngày mai tôi đến công ty lúc 9 giờ."
      }
    },
    grammar: {
      "～について": {
        structureJa: "［名詞］＋について。　例：来週の会議について。",
        contrastJa: "明日の研修について／明日の研修です",
        contrastVi:
          "Tiêu đề email dừng ở について, không cần です. Trong câu nói thường mới thêm động từ phía sau.",
        pitfallVi:
          'Người Việt hay đặt "về" ở đầu nên viết 「について研修」. Trong tiếng Nhật, について luôn đứng sau danh từ.'
      },
      "～で合っていますか": {
        structureJa: "［名詞］＋で合っていますか。　例：件名はこれで合っていますか。",
        contrastJa: "これで合っていますか。／これでいいですか。",
        contrastVi: "Câu đầu hỏi có đúng không. Câu sau hỏi có được chấp nhận không.",
        pitfallVi:
          "Đừng dùng 合っていますか để xin phép. Muốn xin phép dùng thì nói 「これでいいですか」."
      }
    },
    productionTasks: [
      {
        promptJa: "来週の会議のメールを書きます。件名を考えて、先輩に言ってください。",
        promptVi: "Bạn viết email về cuộc họp tuần sau. Hãy nghĩ tiêu đề và nói với tiền bối.",
        modelJa: "件名は「来週の会議について」です。これでいいですか。",
        modelVi: 'Tiêu đề là "Về cuộc họp tuần sau" ạ. Như vậy có được không ạ?'
      },
      {
        promptJa: "先輩に、明日の研修のメールを送ります。件名を書いてください。",
        promptVi: "Bạn gửi cho tiền bối email về buổi đào tạo ngày mai. Hãy viết tiêu đề.",
        modelJa: "件名：明日の研修について",
        modelVi: "Tiêu đề: Về buổi đào tạo ngày mai"
      }
    ]
  },
  // The first sentence of the mail: say why you write.
  "j5-w06-l02": {
    dialogue: [
      turn(
        newHire,
        "田中さん、メールの最初は何を書きますか。",
        "たなかさん、メールのさいしょはなにをかきますか。",
        "Anh Tanaka ơi, đầu email thì viết gì ạ?"
      ),
      turn(
        senior,
        "名前と、メールの目的です。目的は何ですか。",
        "なまえと、メールのもくてきです。もくてきはなんですか。",
        "Tên và mục đích của email. Mục đích của em là gì?"
      ),
      turn(
        newHire,
        "明日の研修です。時間が二つあります。",
        "あしたのけんしゅうです。じかんがふたつあります。",
        "Về buổi đào tạo ngày mai ạ. Có hai mốc giờ."
      ),
      turn(
        senior,
        "二つですか。どういう意味ですか。",
        "ふたつですか。どういういみですか。",
        "Hai mốc à? Nghĩa là sao?"
      ),
      turn(
        newHire,
        "紙は九時、カレンダーは十時です。どちらかわかりません。",
        "かみはくじ、カレンダーはじゅうじです。どちらかわかりません。",
        "Trên giấy ghi 9 giờ, còn trên lịch ghi 10 giờ. Em không biết giờ nào đúng ạ."
      ),
      turn(
        senior,
        "それは大切な確認ですね。では、短く書いてください。",
        "それはたいせつなかくにんですね。では、みじかくかいてください。",
        "Việc này cần xác nhận thật. Vậy em viết ngắn thôi."
      ),
      turn(
        newHire,
        "「営業部のグエンです。研修の時間を確認します。」",
        "「えいぎょうぶのグエンです。けんしゅうのじかんをかくにんします。」",
        '"Tôi là Nguyễn ở phòng kinh doanh. Tôi xin xác nhận giờ đào tạo."'
      ),
      turn(
        senior,
        "いいですね。目的がすぐわかります。",
        "いいですね。もくてきがすぐわかります。",
        "Tốt. Đọc là hiểu ngay mục đích."
      ),
      turn(
        newHire,
        "昨日の話も書きますか。",
        "きのうのはなしもかきますか。",
        "Em có viết cả chuyện hôm qua không ạ?"
      ),
      turn(
        senior,
        "いいえ、書かなくていいです。次に、二つの時間を書きましょう。",
        "いいえ、かかなくていいです。つぎに、ふたつのじかんをかきましょう。",
        "Không cần đâu. Tiếp theo em ghi hai mốc giờ ra nhé."
      )
    ],
    vocabulary: {
      件名: {
        collocationJa: "件名と目的",
        collocationVi: "tiêu đề và mục đích",
        exampleJa: "件名の次に、メールの目的を書きます。",
        exampleVi: "Sau tiêu đề thì viết mục đích của email."
      },
      研修: {
        collocationJa: "研修の時間",
        collocationVi: "giờ đào tạo",
        exampleJa: "研修は何時からですか。",
        exampleVi: "Buổi đào tạo bắt đầu từ mấy giờ?"
      },
      開始: {
        collocationJa: "開始の時間",
        collocationVi: "giờ bắt đầu",
        exampleJa: "開始の時間が二つあります。",
        exampleVi: "Có hai mốc giờ bắt đầu."
      },
      確認: {
        collocationJa: "時間を確認する",
        collocationVi: "xác nhận giờ",
        exampleJa: "カレンダーをもう一度確認しました。",
        exampleVi: "Tôi đã kiểm tra lại lịch một lần nữa."
      },
      返信: {
        collocationJa: "短い返信",
        collocationVi: "hồi âm ngắn",
        exampleJa: "田中さんの返信は一行でした。",
        exampleVi: "Hồi âm của anh Tanaka chỉ có một dòng."
      },
      明日: {
        collocationJa: "明日の研修",
        collocationVi: "buổi đào tạo ngày mai",
        exampleJa: "明日、どの部屋に行きますか。",
        exampleVi: "Ngày mai tôi đến phòng nào ạ?"
      }
    },
    grammar: {
      "～について": {
        structureJa: "［名詞］＋について＋［動詞］。　例：研修について書きます。",
        contrastJa: "研修について確認します。／研修の時間を確認します。",
        contrastVi:
          "Câu đầu rộng: hỏi về buổi đào tạo nói chung. Câu sau cụ thể: chỉ xác nhận giờ.",
        pitfallVi:
          "Khi đã biết chính xác điều cần hỏi, đừng dùng について cho an toàn. Nêu thẳng 「時間を」 để người đọc trả lời được ngay."
      },
      "～で合っていますか": {
        structureJa:
          "［A］と［B］、どちらで合っていますか。　例：九時と十時、どちらで合っていますか。",
        contrastJa: "確認します。／確認してください。",
        contrastVi: "Câu đầu: tôi xác nhận. Câu sau: xin anh kiểm tra giúp. Người làm khác nhau.",
        pitfallVi:
          "Người học hay viết 「確認お願いします」 mà không nói xác nhận điều gì. Luôn kèm nội dung: giờ nào, phòng nào."
      }
    },
    productionTasks: [
      {
        promptJa:
          "研修の部屋がわかりません。先輩にメールを書きます。最初の二つの文を書いてください。",
        promptVi:
          "Bạn không biết phòng đào tạo. Bạn viết email cho tiền bối. Hãy viết hai câu đầu.",
        modelJa: "営業部のランです。研修の部屋を確認します。",
        modelVi: "Tôi là Lan ở phòng kinh doanh. Tôi xin xác nhận phòng đào tạo."
      },
      {
        promptJa: "紙は一時、カレンダーは二時です。研修の時間を確認するメールを書いてください。",
        promptVi: "Trên giấy ghi 1 giờ, trên lịch ghi 2 giờ. Hãy viết email xác nhận giờ đào tạo.",
        modelJa: "研修の時間を確認します。紙は一時、カレンダーは二時です。どちらですか。",
        modelVi:
          "Tôi xin xác nhận giờ đào tạo. Trên giấy ghi 1 giờ, trên lịch ghi 2 giờ. Giờ nào đúng ạ?"
      }
    ]
  },
  // Tanaka has read the mail; they settle nine o'clock by the coffee machine.
  "j5-w06-l03": {
    dialogue: [
      turn(
        senior,
        "ランさん、メールを読みました。研修の時間ですね。",
        "ランさん、メールをよみました。けんしゅうのじかんですね。",
        "Lan ơi, anh đọc email rồi. Em hỏi giờ đào tạo nhỉ."
      ),
      turn(
        newHire,
        "はい。九時開始で合っていますか。",
        "はい。くじかいしであっていますか。",
        "Vâng. Bắt đầu lúc 9 giờ có đúng không ạ?"
      ),
      turn(
        senior,
        "はい、九時開始で合っています。",
        "はい、くじかいしであっています。",
        "Đúng rồi, bắt đầu lúc 9 giờ."
      ),
      turn(
        newHire,
        "よかったです。カレンダーは十時でした。",
        "よかったです。カレンダーはじゅうじでした。",
        "May quá. Trên lịch lại ghi 10 giờ ạ."
      ),
      turn(
        senior,
        "それは古い時間です。先週、変わりました。",
        "それはふるいじかんです。せんしゅう、かわりました。",
        "Đó là giờ cũ. Tuần trước đã đổi rồi."
      ),
      turn(
        newHire,
        "わかりました。部屋は三階で合っていますか。",
        "わかりました。へやはさんがいであっていますか。",
        "Em hiểu rồi. Phòng ở tầng ba có đúng không ạ?"
      ),
      turn(
        senior,
        "いいえ、二階です。二階の大きい部屋です。",
        "いいえ、にかいです。にかいのおおきいへやです。",
        "Không, tầng hai. Phòng lớn ở tầng hai."
      ),
      turn(
        newHire,
        "二階ですね。確認して、よかったです。",
        "にかいですね。かくにんして、よかったです。",
        "Tầng hai ạ. May mà em đã xác nhận."
      ),
      turn(
        senior,
        "明日は、ノートとペンを持ってきてください。",
        "あしたは、ノートとペンをもってきてください。",
        "Ngày mai em mang theo vở và bút nhé."
      ),
      turn(
        newHire,
        "はい。カレンダーの時間も直します。",
        "はい。カレンダーのじかんもなおします。",
        "Vâng. Em sẽ sửa cả giờ trên lịch ạ."
      )
    ],
    vocabulary: {
      件名: {
        collocationJa: "件名の時間",
        collocationVi: "giờ ghi trong tiêu đề",
        exampleJa: "件名に「九時開始」と書きました。",
        exampleVi: 'Tôi đã ghi "bắt đầu lúc 9 giờ" vào tiêu đề.'
      },
      研修: {
        collocationJa: "研修の部屋",
        collocationVi: "phòng đào tạo",
        exampleJa: "研修は二階の部屋でします。",
        exampleVi: "Buổi đào tạo diễn ra ở phòng tầng hai."
      },
      開始: {
        collocationJa: "九時開始",
        collocationVi: "bắt đầu lúc 9 giờ",
        exampleJa: "会議は十時開始です。",
        exampleVi: "Cuộc họp bắt đầu lúc 10 giờ."
      },
      確認: {
        collocationJa: "部屋の確認",
        collocationVi: "xác nhận phòng",
        exampleJa: "時間と部屋を先に確認しましょう。",
        exampleVi: "Hãy xác nhận giờ và phòng trước."
      },
      返信: {
        collocationJa: "返信を読む",
        collocationVi: "đọc hồi âm",
        exampleJa: "返信に「二階です」とありました。",
        exampleVi: 'Trong hồi âm có ghi "Ở tầng hai".'
      },
      明日: {
        collocationJa: "明日の九時",
        collocationVi: "9 giờ ngày mai",
        exampleJa: "明日の開始は九時で合っています。",
        exampleVi: "Ngày mai bắt đầu lúc 9 giờ là đúng."
      }
    },
    grammar: {
      "～について": {
        structureJa: "［名詞］について＋［聞く・話す］。　例：部屋について聞きました。",
        contrastJa: "部屋について聞きます。／部屋を聞きます。",
        contrastVi: "Câu đầu hỏi nhiều điều về căn phòng. Câu sau chỉ hỏi là phòng nào.",
        pitfallVi:
          "「について」 đi với động từ nói, hỏi, viết, nghĩ. Không dùng với 会う hay 行く: 「先輩について会う」 là sai."
      },
      "～で合っていますか": {
        structureJa:
          "［時間］＋開始で合っていますか。　答え：はい、合っています。　例：十時開始で合っていますか。",
        contrastJa: "九時で合っていますか。／九時がいいですか。",
        contrastVi: "Câu đầu kiểm tra thông tin đã có. Câu sau hỏi sở thích, mong muốn.",
        pitfallVi:
          "「九時は合っていますか」 với は nghe như đang nghi ngờ con số 9. Mẫu chuẩn để xác nhận là で合っていますか."
      }
    },
    productionTasks: [
      {
        promptJa:
          "明日の会議は九時からだと思います。でも、確かではありません。先輩に確認してください。",
        promptVi:
          "Bạn nghĩ cuộc họp ngày mai từ 9 giờ nhưng không chắc. Hãy xác nhận với tiền bối.",
        modelJa: "明日の会議は、九時開始で合っていますか。",
        modelVi: "Cuộc họp ngày mai bắt đầu lúc 9 giờ có đúng không ạ?"
      },
      {
        promptJa:
          "後輩が「研修は九時開始で合っていますか」と聞きました。九時半が正しいです。答えてください。",
        promptVi:
          "Đàn em hỏi buổi đào tạo có đúng bắt đầu lúc 9 giờ không. Giờ đúng là 9 rưỡi. Hãy trả lời.",
        modelJa: "いいえ、九時半開始です。先週、変わりました。",
        modelVi: "Không, 9 rưỡi mới bắt đầu. Tuần trước đã đổi rồi."
      }
    ]
  },
  // When to ask for an answer, and when not.
  "j5-w06-l04": {
    dialogue: [
      turn(
        newHire,
        "田中さん、このメール、見てもらえますか。",
        "たなかさん、このメール、みてもらえますか。",
        "Anh Tanaka ơi, anh xem giúp em email này được không ạ?"
      ),
      turn(
        senior,
        "はい。だれに送りますか。",
        "はい。だれにおくりますか。",
        "Được. Em gửi cho ai?"
      ),
      turn(
        newHire,
        "研修の先生です。必要な資料の数を聞きます。",
        "けんしゅうのせんせいです。ひつようなしりょうのかずをききます。",
        "Giảng viên buổi đào tạo ạ. Em hỏi số tài liệu cần dùng."
      ),
      turn(
        senior,
        "返信が必要ですね。でも、お願いがありません。",
        "へんしんがひつようですね。でも、おねがいがありません。",
        "Vậy là cần hồi âm. Nhưng em chưa viết lời đề nghị."
      ),
      turn(
        newHire,
        "「ご返信をお願いします」ですか。",
        "「ごへんしんをおねがいします」ですか。",
        'Là "Xin vui lòng hồi âm" phải không ạ?'
      ),
      turn(
        senior,
        "はい。いつまでに必要ですか。",
        "はい。いつまでにひつようですか。",
        "Đúng rồi. Em cần trước khi nào?"
      ),
      turn(
        newHire,
        "今日の三時までです。コピーの時間が必要ですから。",
        "きょうのさんじまでです。コピーのじかんがひつようですから。",
        "Trước 3 giờ hôm nay ạ. Vì em còn cần thời gian photo."
      ),
      turn(
        senior,
        "では、時間も書いてください。先生も助かります。",
        "では、じかんもかいてください。せんせいもたすかります。",
        "Vậy em ghi cả giờ vào. Như thế cũng tiện cho giảng viên."
      ),
      turn(
        newHire,
        "「三時までに、ご返信をお願いします。」これでいいですか。",
        "「さんじまでに、ごへんしんをおねがいします。」これでいいですか。",
        '"Xin vui lòng hồi âm trước 3 giờ." Như vậy có được không ạ?'
      ),
      turn(
        senior,
        "はい、とてもいいです。すぐ送りましょう。",
        "はい、とてもいいです。すぐおくりましょう。",
        "Ừ, rất tốt. Gửi ngay đi em."
      )
    ],
    vocabulary: {
      件名: {
        collocationJa: "返信の件名",
        collocationVi: "tiêu đề của thư hồi âm",
        exampleJa: "返信の時は、件名を変えません。",
        exampleVi: "Khi hồi âm thì không đổi tiêu đề."
      },
      研修: {
        collocationJa: "研修の先生",
        collocationVi: "giảng viên đào tạo",
        exampleJa: "研修の資料は二十枚です。",
        exampleVi: "Tài liệu đào tạo có 20 tờ."
      },
      開始: {
        collocationJa: "開始の前",
        collocationVi: "trước khi bắt đầu",
        exampleJa: "開始の前に資料を置きます。",
        exampleVi: "Tôi đặt tài liệu trước khi bắt đầu."
      },
      確認: {
        collocationJa: "確認のお願い",
        collocationVi: "lời đề nghị xác nhận",
        exampleJa: "資料を確認して、返信してください。",
        exampleVi: "Hãy kiểm tra tài liệu rồi hồi âm."
      },
      返信: {
        collocationJa: "返信を待つ",
        collocationVi: "chờ hồi âm",
        exampleJa: "三時まで返信を待ちます。",
        exampleVi: "Tôi chờ hồi âm đến 3 giờ."
      },
      明日: {
        collocationJa: "明日まで",
        collocationVi: "đến ngày mai",
        exampleJa: "返信は明日でもいいです。",
        exampleVi: "Ngày mai hồi âm cũng được."
      }
    },
    grammar: {
      "～について": {
        structureJa: "［名詞］について＋［お願い］。　例：資料について、ご返信をお願いします。",
        contrastJa: "資料について返信します。／資料を返信します。",
        contrastVi:
          "Hồi âm về chủ đề gì dùng について. Câu sau sai, vì 返信する không đi với を chỉ tài liệu.",
        pitfallVi:
          "Gửi kèm tài liệu là 「資料を送ります」, còn trả lời về tài liệu là 「資料について返信します」. Đừng trộn hai câu."
      },
      "～で合っていますか": {
        structureJa: "［数］＋で合っていますか。　例：資料は二十枚で合っていますか。",
        contrastJa: "ご返信をお願いします。／返信してください。",
        contrastVi:
          "Câu đầu lịch sự, hợp với người ngoài hay người trên. Câu sau dùng với đồng nghiệp thân.",
        pitfallVi:
          "Đừng thêm 「ご返信をお願いします」 vào mọi email. Khi chỉ báo tin, câu này khiến người nhận thấy bị giục."
      }
    },
    productionTasks: [
      {
        promptJa:
          "先生に資料の数を聞くメールを書きました。返事は明日までに必要です。最後の文を書いてください。",
        promptVi:
          "Bạn viết email hỏi giảng viên số tài liệu và cần trả lời trước ngày mai. Hãy viết câu cuối.",
        modelJa: "すみませんが、明日までにご返信をお願いします。",
        modelVi: "Xin lỗi đã làm phiền, xin vui lòng hồi âm trước ngày mai ạ."
      },
      {
        promptJa:
          "先輩から「返信をお願いします」とメールが来ました。今日の五時までにできます。答えてください。",
        promptVi:
          "Tiền bối gửi email nhờ hồi âm. Bạn có thể hồi âm trước 5 giờ hôm nay. Hãy trả lời.",
        modelJa: "メール、確認しました。今日の五時までに返信します。",
        modelVi: "Em đã xem email rồi ạ. Em sẽ hồi âm trước 5 giờ hôm nay."
      }
    ]
  },
  // The last line, and a final look at the whole mail.
  "j5-w06-l05": {
    dialogue: [
      turn(
        newHire,
        "田中さん、メールの最後がわかりません。",
        "たなかさん、メールのさいごがわかりません。",
        "Anh Tanaka ơi, em không biết kết thúc email thế nào ạ."
      ),
      turn(
        senior,
        "今、最後の文は何ですか。",
        "いま、さいごのぶんはなんですか。",
        "Bây giờ câu cuối của em là gì?"
      ),
      turn(
        newHire,
        "「九時開始で合っていますか。グエン」です。",
        "「くじかいしであっていますか。グエン」です。",
        '"Bắt đầu lúc 9 giờ có đúng không ạ? Nguyễn" ạ.'
      ),
      turn(
        senior,
        "挨拶がありませんね。最後に挨拶を書きましょう。",
        "あいさつがありませんね。さいごにあいさつをかきましょう。",
        "Chưa có lời chào nhỉ. Cuối thư mình viết thêm lời chào nhé."
      ),
      turn(newHire, "「さようなら」ですか。", "「さようなら」ですか。", '"Tạm biệt" ạ?'),
      turn(
        senior,
        "いいえ。「どうぞよろしくお願いします」です。",
        "いいえ。「どうぞよろしくおねがいします」です。",
        'Không. Là "Rất mong anh/chị giúp đỡ".'
      ),
      turn(
        newHire,
        "「ご返信をお願いします。どうぞよろしくお願いします。」ですね。",
        "「ごへんしんをおねがいします。どうぞよろしくおねがいします。」ですね。",
        '"Xin vui lòng hồi âm. Rất mong anh/chị giúp đỡ." đúng không ạ.'
      ),
      turn(
        senior,
        "はい。その下に、部署と名前も書いてください。",
        "はい。そのしたに、ぶしょとなまえもかいてください。",
        "Đúng rồi. Bên dưới em ghi cả phòng ban và tên nhé."
      ),
      turn(
        newHire,
        "できました。送る前に、もう一度、読みます。",
        "できました。おくるまえに、もういちど、よみます。",
        "Xong rồi ạ. Trước khi gửi, em đọc lại một lần nữa."
      ),
      turn(
        senior,
        "いいですね。件名も忘れないでください。",
        "いいですね。けんめいもわすれないでください。",
        "Tốt. Đừng quên tiêu đề nhé."
      )
    ],
    vocabulary: {
      件名: {
        collocationJa: "件名を忘れる",
        collocationVi: "quên tiêu đề",
        exampleJa: "件名がないメールは、読まれません。",
        exampleVi: "Email không có tiêu đề thì không ai đọc."
      },
      研修: {
        collocationJa: "研修のお礼",
        collocationVi: "lời cảm ơn về buổi đào tạo",
        exampleJa: "研修の後で、先生にお礼のメールを書きます。",
        exampleVi: "Sau buổi đào tạo, tôi viết email cảm ơn giảng viên."
      },
      開始: {
        collocationJa: "仕事の開始",
        collocationVi: "bắt đầu công việc",
        exampleJa: "仕事の開始は毎日九時です。",
        exampleVi: "Ngày nào cũng bắt đầu làm việc lúc 9 giờ."
      },
      確認: {
        collocationJa: "最後の確認",
        collocationVi: "lần kiểm tra cuối",
        exampleJa: "名前と件名を確認してから送ります。",
        exampleVi: "Tôi kiểm tra tên và tiêu đề rồi mới gửi."
      },
      返信: {
        collocationJa: "お礼の返信",
        collocationVi: "thư hồi âm cảm ơn",
        exampleJa: "返信の最後にも挨拶を書きます。",
        exampleVi: "Cuối thư hồi âm cũng viết lời chào."
      },
      明日: {
        collocationJa: "明日の朝",
        collocationVi: "sáng mai",
        exampleJa: "明日もう一度メールを見ます。",
        exampleVi: "Ngày mai tôi sẽ xem lại email."
      }
    },
    grammar: {
      "～について": {
        structureJa:
          "［名詞］について、よろしくお願いします。　例：明日の件について、よろしくお願いします。",
        contrastJa: "明日について／明日の研修について",
        contrastVi: "「明日について」 mơ hồ. Thêm danh từ cụ thể như 研修 thì người đọc hiểu ngay.",
        pitfallVi:
          "Đừng dùng について hai lần trong một câu: 「研修について時間について」. Nói gọn 「研修の時間について」."
      },
      "～で合っていますか": {
        structureJa: "［名詞］は＋これで合っていますか。　例：メールの最後はこれで合っていますか。",
        contrastJa: "さようなら。／よろしくお願いします。",
        contrastVi:
          "さようなら không dùng trong email công việc. Kết thư luôn là よろしくお願いします.",
        pitfallVi:
          "Người Việt hay kết bằng 「ありがとうございました」 khi chưa được giúp gì. Khi đang nhờ, kết bằng 「よろしくお願いします」."
      }
    },
    productionTasks: [
      {
        promptJa: "先輩に会議の時間を聞くメールを書きました。最後の挨拶を書いてください。",
        promptVi: "Bạn viết email hỏi tiền bối giờ họp. Hãy viết lời kết.",
        modelJa: "お忙しいところすみません。どうぞよろしくお願いします。",
        modelVi: "Xin lỗi đã làm phiền lúc anh bận. Rất mong anh giúp đỡ ạ."
      },
      {
        promptJa: "友達がメールの最後に「さようなら」と書きました。教えてください。",
        promptVi: 'Bạn của bạn viết "Tạm biệt" ở cuối email công việc. Hãy chỉ cho bạn ấy.',
        modelJa: "会社のメールの最後は、「どうぞよろしくお願いします」と書きます。",
        modelVi: 'Cuối email công ty, ta viết "Rất mong anh/chị giúp đỡ".'
      }
    ]
  },
  // Reading one complete mail aloud from subject to closing.
  "j5-w06-review": {
    dialogue: [
      turn(
        senior,
        "ランさん、研修のメールはできましたか。読んでください。",
        "ランさん、けんしゅうのメールはできましたか。よんでください。",
        "Lan ơi, email về buổi đào tạo xong chưa? Em đọc anh nghe nào."
      ),
      turn(
        newHire,
        "はい。まず、件名は「明日の研修について」です。",
        "はい。まず、けんめいは「あしたのけんしゅうについて」です。",
        'Vâng. Trước hết, tiêu đề là "Về buổi đào tạo ngày mai" ạ.'
      ),
      turn(
        senior,
        "わかりやすいですね。最初の文は何ですか。",
        "わかりやすいですね。さいしょのぶんはなんですか。",
        "Dễ hiểu đấy. Câu đầu tiên là gì?"
      ),
      turn(
        newHire,
        "「営業部のグエンです。明日の研修の時間を確認します。」",
        "「えいぎょうぶのグエンです。あしたのけんしゅうのじかんをかくにんします。」",
        '"Tôi là Nguyễn ở phòng kinh doanh. Tôi xin xác nhận giờ đào tạo ngày mai."'
      ),
      turn(senior, "次は、時間ですね。", "つぎは、じかんですね。", "Tiếp theo là giờ nhỉ."),
      turn(
        newHire,
        "はい。「九時開始で合っていますか。ご返信をお願いします。」",
        "はい。「くじかいしであっていますか。ごへんしんをおねがいします。」",
        'Vâng. "Bắt đầu lúc 9 giờ có đúng không ạ? Xin vui lòng hồi âm."'
      ),
      turn(
        senior,
        "短くていいです。最後はどうですか。",
        "みじかくていいです。さいごはどうですか。",
        "Ngắn gọn thế là tốt. Phần cuối thì sao?"
      ),
      turn(
        newHire,
        "「どうぞよろしくお願いします。」その下は、部署と名前です。",
        "「どうぞよろしくおねがいします。」そのしたは、ぶしょとなまえです。",
        '"Rất mong anh/chị giúp đỡ." Bên dưới là phòng ban và tên ạ.'
      ),
      turn(
        senior,
        "よくできました。では、送ってください。わたしがすぐ返信します。",
        "よくできました。では、おくってください。わたしがすぐへんしんします。",
        "Làm tốt lắm. Vậy em gửi đi. Anh sẽ hồi âm ngay."
      ),
      turn(
        newHire,
        "はい、今、送りました。確認をお願いします。",
        "はい、いま、おくりました。かくにんをおねがいします。",
        "Vâng, em vừa gửi rồi ạ. Nhờ anh kiểm tra."
      )
    ],
    vocabulary: {
      件名: {
        collocationJa: "メールの件名",
        collocationVi: "tiêu đề email",
        exampleJa: "件名だけで、用事がわかります。",
        exampleVi: "Chỉ cần tiêu đề là hiểu việc gì."
      },
      研修: {
        collocationJa: "研修の案内",
        collocationVi: "thông báo đào tạo",
        exampleJa: "研修についての案内が来ました。",
        exampleVi: "Đã có thông báo về buổi đào tạo."
      },
      開始: {
        collocationJa: "開始と終わり",
        collocationVi: "lúc bắt đầu và kết thúc",
        exampleJa: "開始は九時、終わりは十二時です。",
        exampleVi: "Bắt đầu lúc 9 giờ, kết thúc lúc 12 giờ."
      },
      確認: {
        collocationJa: "確認のメール",
        collocationVi: "email xác nhận",
        exampleJa: "確認のメールは短く書きます。",
        exampleVi: "Email xác nhận thì viết ngắn."
      },
      返信: {
        collocationJa: "すぐ返信する",
        collocationVi: "hồi âm ngay",
        exampleJa: "田中さんは五分で返信しました。",
        exampleVi: "Anh Tanaka đã hồi âm trong 5 phút."
      },
      明日: {
        collocationJa: "明日の準備",
        collocationVi: "chuẩn bị cho ngày mai",
        exampleJa: "明日の研修について、質問が二つあります。",
        exampleVi: "Tôi có hai câu hỏi về buổi đào tạo ngày mai."
      }
    },
    grammar: {
      "～について": {
        structureJa:
          "件名：［名詞］について。本文：［名詞］について確認します。　例：来月の予定について確認します。",
        contrastJa: "研修について／研修についての案内",
        contrastVi:
          "について đi với động từ hoặc kết thúc tiêu đề. Khi bổ nghĩa cho danh từ thì thêm の: についての.",
        pitfallVi:
          "Người học hay bỏ の: 「研修について案内」. Trước danh từ phải là 「研修についての案内」."
      },
      "～で合っていますか": {
        structureJa: "［日］の［時間］で合っていますか。　例：金曜日の三時で合っていますか。",
        contrastJa: "合っていますか。／間違っていますか。",
        contrastVi:
          'Hỏi "có đúng không" nghe nhẹ nhàng. Hỏi "có sai không" nghe như bắt lỗi người khác.',
        pitfallVi:
          "「合っていますか」 đọc là あっていますか. Đừng đọc あいていますか, vì đó là 空いていますか, hỏi có trống không."
      }
    },
    productionTasks: [
      {
        promptJa:
          "来週の会議は火曜日の二時です。確かではありません。先輩にメールを書いてください。",
        promptVi:
          "Cuộc họp tuần sau hình như là 2 giờ thứ Ba. Hãy viết email xác nhận với tiền bối.",
        modelJa:
          "件名：来週の会議について　会議は火曜日の二時で合っていますか。ご返信をお願いします。",
        modelVi:
          "Tiêu đề: Về cuộc họp tuần sau. Cuộc họp lúc 2 giờ thứ Ba có đúng không ạ? Xin vui lòng hồi âm."
      },
      {
        promptJa:
          "田中さんから返信が来ました。「九時開始で合っています。」お礼の返信を書いてください。",
        promptVi: 'Anh Tanaka hồi âm: "Đúng là bắt đầu lúc 9 giờ". Hãy viết thư cảm ơn.',
        modelJa: "ご返信ありがとうございます。明日の九時に行きます。よろしくお願いします。",
        modelVi: "Cảm ơn anh đã hồi âm. Em sẽ đến lúc 9 giờ ngày mai. Mong anh giúp đỡ ạ."
      }
    ]
  },
  // No answer has come and the training is tomorrow: Lan fixes her first mail.
  "j5-w06-checkpoint": {
    dialogue: [
      turn(
        newHire,
        "田中さん、研修の先生から返信がありません。",
        "たなかさん、けんしゅうのせんせいからへんしんがありません。",
        "Anh Tanaka ơi, giảng viên đào tạo chưa hồi âm ạ."
      ),
      turn(
        senior,
        "いつ送りましたか。件名は何ですか。",
        "いつおくりましたか。けんめいはなんですか。",
        "Em gửi khi nào? Tiêu đề là gì?"
      ),
      turn(
        newHire,
        "昨日の朝です。件名は「質問」です。",
        "きのうのあさです。けんめいは「しつもん」です。",
        'Sáng hôm qua ạ. Tiêu đề là "Câu hỏi".'
      ),
      turn(
        senior,
        "それでは、わかりません。もう一度、短いメールを送りましょう。",
        "それでは、わかりません。もういちど、みじかいメールをおくりましょう。",
        "Như thế thì người ta không hiểu. Mình gửi lại một email ngắn nhé."
      ),
      turn(
        newHire,
        "はい。「明日の研修について」でいいですか。",
        "はい。「あしたのけんしゅうについて」でいいですか。",
        'Vâng. "Về buổi đào tạo ngày mai" có được không ạ?'
      ),
      turn(
        senior,
        "いいですね。何を確認しますか。",
        "いいですね。なにをかくにんしますか。",
        "Tốt. Em xác nhận điều gì?"
      ),
      turn(
        newHire,
        "開始の時間です。「九時開始で合っていますか」と書きます。",
        "かいしのじかんです。「くじかいしであっていますか」とかきます。",
        'Giờ bắt đầu ạ. Em viết "Bắt đầu lúc 9 giờ có đúng không ạ?".'
      ),
      turn(
        senior,
        "今日、返信が必要ですね。それも書いてください。",
        "きょう、へんしんがひつようですね。それもかいてください。",
        "Cần hồi âm trong hôm nay nhỉ. Em viết cả điều đó nữa."
      ),
      turn(
        newHire,
        "「今日の五時までに、ご返信をお願いします。どうぞよろしくお願いします。」",
        "「きょうのごじまでに、ごへんしんをおねがいします。どうぞよろしくおねがいします。」",
        '"Xin vui lòng hồi âm trước 5 giờ hôm nay. Rất mong anh/chị giúp đỡ."'
      ),
      turn(
        senior,
        "はい、これで大丈夫です。返信が来たら、教えてください。",
        "はい、これでだいじょうぶです。へんしんがきたら、おしえてください。",
        "Ừ, thế này là được. Có hồi âm thì báo anh nhé."
      )
    ],
    vocabulary: {
      件名: {
        collocationJa: "新しい件名",
        collocationVi: "tiêu đề mới",
        exampleJa: "件名が「質問」だけでは、わかりません。",
        exampleVi: 'Tiêu đề chỉ ghi "Câu hỏi" thì không hiểu được.'
      },
      研修: {
        collocationJa: "来月の研修",
        collocationVi: "buổi đào tạo tháng sau",
        exampleJa: "研修の先生は外の会社の人です。",
        exampleVi: "Giảng viên đào tạo là người công ty ngoài."
      },
      開始: {
        collocationJa: "開始を待つ",
        collocationVi: "chờ bắt đầu",
        exampleJa: "開始の五分前に部屋に入ります。",
        exampleVi: "Tôi vào phòng 5 phút trước khi bắt đầu."
      },
      確認: {
        collocationJa: "もう一度の確認",
        collocationVi: "xác nhận lại lần nữa",
        exampleJa: "返事がない時は、電話で確認します。",
        exampleVi: "Khi không có trả lời, tôi xác nhận qua điện thoại."
      },
      返信: {
        collocationJa: "返信がない",
        collocationVi: "không có hồi âm",
        exampleJa: "昨日のメールにまだ返信がありません。",
        exampleVi: "Email hôm qua vẫn chưa có hồi âm."
      },
      明日: {
        collocationJa: "明日の開始",
        collocationVi: "giờ bắt đầu ngày mai",
        exampleJa: "研修は明日ですから、今日返事が必要です。",
        exampleVi: "Buổi đào tạo là ngày mai nên hôm nay cần câu trả lời."
      }
    },
    grammar: {
      "～について": {
        structureJa: "［名詞］についての＋［名詞］。　例：研修についてのメール。",
        contrastJa: "明日の研修について／質問",
        contrastVi:
          "Cả hai đều là tiêu đề đúng ngữ pháp, nhưng chỉ cái đầu cho biết email nói về việc gì.",
        pitfallVi:
          "Tiêu đề kiểu 「お願い」, 「質問」, 「こんにちは」 rất hay bị bỏ qua. Thêm chủ đề cụ thể trước について."
      },
      "～で合っていますか": {
        structureJa:
          "［場所・時間］は［名詞］＋で合っていますか。　例：場所は二階で合っていますか。",
        contrastJa: "開始は九時ですね。／九時開始で合っていますか。",
        contrastVi:
          "Câu đầu xác nhận nhanh khi nói miệng. Câu sau rõ là câu hỏi nên hợp với email.",
        pitfallVi:
          "Trong email, viết 「九時ですね？」 dễ bị xem là chỉ nhắc lại và không được trả lời. Dùng で合っていますか."
      }
    },
    productionTasks: [
      {
        promptJa:
          "昨日のメールに返信がありません。場所を確認したいです。もう一度メールを書いてください。",
        promptVi: "Email hôm qua chưa có hồi âm. Bạn muốn xác nhận địa điểm. Hãy viết lại email.",
        modelJa:
          "明日の研修の場所を確認します。二階で合っていますか。今日中にご返信をお願いします。",
        modelVi:
          "Tôi xin xác nhận địa điểm đào tạo ngày mai. Ở tầng hai có đúng không ạ? Xin vui lòng hồi âm trong hôm nay."
      },
      {
        promptJa: "先生から返信が来ました。九時開始で合っています。先輩に報告してください。",
        promptVi: "Giảng viên đã hồi âm: đúng là bắt đầu lúc 9 giờ. Hãy báo cho tiền bối.",
        modelJa: "先生から返信が来ました。研修は九時開始で合っています。",
        modelVi: "Giảng viên đã hồi âm rồi ạ. Buổi đào tạo đúng là bắt đầu lúc 9 giờ."
      }
    ]
  }
};
