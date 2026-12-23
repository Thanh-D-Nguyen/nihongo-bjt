import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";

// J5 week 2, by slug.
// Tanaka gives Lan short tasks: what to copy, how many, where it goes. She repeats
// or asks before she starts. Every lesson is another task of the week.

const newHire: PilotSpeaker = {
  speakerJa: "新入社員",
  speakerVi: "Nhân viên mới",
  voice: "female"
};
const senior: PilotSpeaker = { speakerJa: "先輩", speakerVi: "Tiền bối", voice: "male" };

export const J5_W02: Readonly<Record<string, PilotLesson>> = {
  // Before the ten o'clock meeting: the first copy job.
  "j5-w02-l01": {
    dialogue: [
      turn(
        senior,
        "ランさん、今、時間はありますか。",
        "ランさん、いま、じかんはありますか。",
        "Lan ơi, bây giờ em có thời gian không?"
      ),
      turn(newHire, "はい、大丈夫です。", "はい、だいじょうぶです。", "Vâng, được ạ."),
      turn(
        senior,
        "この書類をコピーしてください。",
        "このしょるいをコピーしてください。",
        "Em photo tài liệu này giúp anh nhé."
      ),
      turn(
        newHire,
        "はい、わかりました。何部コピーしますか。",
        "はい、わかりました。なんぶコピーしますか。",
        "Vâng, em hiểu rồi. Em photo mấy bản ạ?"
      ),
      turn(
        senior,
        "三部お願いします。十時の会議で使います。",
        "さんぶおねがいします。じゅうじのかいぎでつかいます。",
        "Ba bản nhé. Anh dùng cho cuộc họp lúc 10 giờ."
      ),
      turn(
        newHire,
        "三部、十時の会議ですね。コピー機はどこですか。",
        "さんぶ、じゅうじのかいぎですね。コピーきはどこですか。",
        "Ba bản, cho cuộc họp 10 giờ ạ. Máy photo ở đâu ạ?"
      ),
      turn(
        senior,
        "あの部屋の中です。使い方はわかりますか。",
        "あのへやのなかです。つかいかたはわかりますか。",
        "Ở trong phòng kia. Em biết cách dùng không?"
      ),
      turn(
        newHire,
        "はい、昨日、見ました。",
        "はい、きのう、みました。",
        "Vâng, hôm qua em đã xem rồi ạ."
      ),
      turn(
        senior,
        "よかったです。では、お願いします。",
        "よかったです。では、おねがいします。",
        "Tốt quá. Vậy nhờ em nhé."
      ),
      turn(
        newHire,
        "はい、すぐコピーします。",
        "はい、すぐコピーします。",
        "Vâng, em photo ngay ạ."
      )
    ],
    vocabulary: {
      書類: {
        collocationJa: "書類を読む",
        collocationVi: "đọc tài liệu",
        exampleJa: "この書類は会議で使います。",
        exampleVi: "Tài liệu này dùng trong cuộc họp."
      },
      コピー: {
        collocationJa: "書類のコピー",
        collocationVi: "bản sao của tài liệu",
        exampleJa: "昨日、地図をコピーしました。",
        exampleVi: "Hôm qua tôi đã photo bản đồ."
      },
      三部: {
        collocationJa: "三部コピーする",
        collocationVi: "photo ba bản",
        exampleJa: "会議の前に三部コピーしました。",
        exampleVi: "Tôi đã photo ba bản trước cuộc họp."
      },
      机: {
        collocationJa: "机の上",
        collocationVi: "trên bàn",
        exampleJa: "書類は机の上にあります。",
        exampleVi: "Tài liệu ở trên bàn."
      },
      置く: {
        collocationJa: "本を置く",
        collocationVi: "đặt quyển sách",
        exampleJa: "ここにかばんを置いてください。",
        exampleVi: "Hãy đặt túi ở đây."
      },
      提出: {
        collocationJa: "書類の提出",
        collocationVi: "việc nộp tài liệu",
        exampleJa: "書類を課長に提出してください。",
        exampleVi: "Hãy nộp tài liệu cho trưởng ban."
      }
    },
    grammar: {
      "～てください": {
        structureJa: "［動詞て形］＋ください。　例：この書類を読んでください。",
        contrastJa: "コピーしてください。／コピーします。",
        contrastVi: "～てください nhờ người khác làm. ～します là chính mình sẽ làm.",
        pitfallVi:
          "Người Việt hay quên chia thể て: 「コピーするください」 là sai, phải nói 「コピーしてください」."
      },
      "～でいいですか": {
        structureJa: "［数］＋でいいですか。　例：三部でいいですか。",
        contrastJa: "三部でいいですか。／三部ですか。",
        contrastVi:
          'Câu đầu hỏi "ba bản có đủ, có ổn không". Câu sau chỉ hỏi "có phải ba bản không".',
        pitfallVi:
          'Tiếng Việt nói "ba bản được không ạ" nên hay bỏ で: 「三部いいですか」 nghe cụt và dễ bị hiểu nhầm thành xin ba bản.'
      }
    },
    productionTasks: [
      {
        promptJa: "あなたは先輩です。新入社員に書類のコピーを頼んでください。",
        promptVi: "Bạn là tiền bối. Hãy nhờ nhân viên mới photo tài liệu.",
        modelJa: "すみません、この書類をコピーしてください。三部お願いします。",
        modelVi: "Xin lỗi, em photo tài liệu này giúp anh nhé. Ba bản."
      },
      {
        promptJa:
          "先輩が「コピーしてください」と言いました。でも、数がわかりません。聞いてください。",
        promptVi: "Tiền bối bảo bạn photo nhưng không nói số lượng. Hãy hỏi lại.",
        modelJa: "はい、この書類ですね。何部コピーしますか。",
        modelVi: "Vâng, tài liệu này ạ. Em photo mấy bản ạ?"
      }
    ]
  },
  // Lan repeats the numbers: copies, pages, black and white.
  "j5-w02-l02": {
    dialogue: [
      turn(
        senior,
        "ランさん、この案内もコピーしてください。",
        "ランさん、このあんないもコピーしてください。",
        "Lan ơi, em photo cả tờ thông báo này nhé."
      ),
      turn(newHire, "はい。何部ですか。", "はい。なんぶですか。", "Vâng. Mấy bản ạ?"),
      turn(senior, "三部です。", "さんぶです。", "Ba bản."),
      turn(
        newHire,
        "三部ですね。カラーですか。",
        "さんぶですね。カラーですか。",
        "Ba bản đúng không ạ. In màu ạ?"
      ),
      turn(
        senior,
        "いいえ、白黒でいいです。両面でお願いします。",
        "いいえ、しろくろでいいです。りょうめんでおねがいします。",
        "Không, đen trắng là được. Em in hai mặt nhé."
      ),
      turn(
        newHire,
        "白黒、両面ですね。全部で何枚ですか。",
        "しろくろ、りょうめんですね。ぜんぶでなんまいですか。",
        "Đen trắng, hai mặt ạ. Tất cả là mấy tờ ạ?"
      ),
      turn(senior, "一部は五枚です。", "いちぶはごまいです。", "Mỗi bản năm tờ."),
      turn(
        newHire,
        "わかりました。五枚の書類を三部、白黒ですね。",
        "わかりました。ごまいのしょるいをさんぶ、しろくろですね。",
        "Em hiểu rồi. Tài liệu năm tờ, ba bản, đen trắng ạ."
      ),
      turn(
        senior,
        "はい、そうです。よくできました。",
        "はい、そうです。よくできました。",
        "Ừ, đúng rồi. Em làm tốt lắm."
      ),
      turn(
        newHire,
        "ありがとうございます。では、コピーします。",
        "ありがとうございます。では、コピーします。",
        "Em cảm ơn anh. Vậy em đi photo ạ."
      )
    ],
    vocabulary: {
      書類: {
        collocationJa: "五枚の書類",
        collocationVi: "tài liệu năm tờ",
        exampleJa: "この書類は全部で五枚です。",
        exampleVi: "Tài liệu này có tất cả năm tờ."
      },
      コピー: {
        collocationJa: "白黒でコピーする",
        collocationVi: "photo đen trắng",
        exampleJa: "カラーのコピーは高いです。",
        exampleVi: "Bản photo màu thì đắt."
      },
      三部: {
        collocationJa: "案内を三部",
        collocationVi: "ba bản thông báo",
        exampleJa: "書類は三部ありますか。",
        exampleVi: "Tài liệu có đủ ba bản không?"
      },
      机: {
        collocationJa: "会議の机",
        collocationVi: "bàn họp",
        exampleJa: "机は全部で六つです。",
        exampleVi: "Có tất cả sáu cái bàn."
      },
      置く: {
        collocationJa: "三部置く",
        collocationVi: "đặt ba bản",
        exampleJa: "コピーした紙を、ここに三枚置きます。",
        exampleVi: "Tôi đặt ba tờ đã photo ở đây."
      },
      提出: {
        collocationJa: "二枚提出する",
        collocationVi: "nộp hai tờ",
        exampleJa: "全部で何枚提出しますか。",
        exampleVi: "Tôi nộp tất cả mấy tờ ạ?"
      }
    },
    grammar: {
      "～てください": {
        structureJa: "［数］＋［動詞て形］＋ください。　例：二枚書いてください。",
        contrastJa: "三部コピーしてください。／コピーを三部お願いします。",
        contrastVi: "Hai câu cùng ý. お願いします ngắn hơn và hay dùng khi việc cần làm đã rõ.",
        pitfallVi:
          "Số lượng đứng ngay trước động từ, không có の: 「三部のコピーしてください」 là sai."
      },
      "～でいいですか": {
        structureJa: "［方法］＋でいいですか。　答え：はい、～でいいです。　例：白黒でいいですか。",
        contrastJa: "白黒でいいです。／白黒がいいです。",
        contrastVi:
          'でいいです nghĩa là "đen trắng là được rồi". がいいです nghĩa là "tôi thích đen trắng hơn".',
        pitfallVi:
          'Khi đồng ý với lựa chọn của người khác, người Việt hay dùng がいいです. Nếu chỉ muốn nói "thế là được" thì dùng でいいです.'
      }
    },
    productionTasks: [
      {
        promptJa: "先輩が「三部コピーしてください」と言いました。数を確認してください。",
        promptVi: "Tiền bối bảo photo ba bản. Hãy xác nhận lại số lượng.",
        modelJa: "はい、三部ですね。わかりました。",
        modelVi: "Vâng, ba bản đúng không ạ. Em hiểu rồi."
      },
      {
        promptJa: "先輩が「カラーで二枚お願いします」と言いました。大切なことを確認してください。",
        promptVi: 'Tiền bối nói: "Nhờ em hai tờ, in màu". Hãy nhắc lại những điểm quan trọng.',
        modelJa: "カラーで二枚ですね。片面でいいですか。",
        modelVi: "In màu, hai tờ đúng không ạ. In một mặt có được không ạ?"
      }
    ]
  },
  // Boxes of documents have arrived: where does each one go?
  "j5-w02-l03": {
    dialogue: [
      turn(
        senior,
        "ランさん、この箱を三階に持っていってください。",
        "ランさん、このはこをさんがいにもっていってください。",
        "Lan ơi, em mang thùng này lên tầng ba giúp anh nhé."
      ),
      turn(newHire, "はい。中は何ですか。", "はい。なかはなんですか。", "Vâng. Bên trong là gì ạ?"),
      turn(
        senior,
        "古い書類です。少し重いですよ。",
        "ふるいしょるいです。すこしおもいですよ。",
        "Là tài liệu cũ. Hơi nặng đấy."
      ),
      turn(
        newHire,
        "大丈夫です。どこに置きますか。",
        "だいじょうぶです。どこにおきますか。",
        "Không sao ạ. Em đặt ở đâu ạ?"
      ),
      turn(
        senior,
        "窓の隣の棚に置いてください。",
        "まどのとなりのたなにおいてください。",
        "Em đặt lên cái kệ cạnh cửa sổ nhé."
      ),
      turn(
        newHire,
        "棚の上ですか、下ですか。",
        "たなのうえですか、したですか。",
        "Trên kệ hay dưới kệ ạ?"
      ),
      turn(
        senior,
        "重いですから、下に置いてください。",
        "おもいですから、したにおいてください。",
        "Nặng nên em để ở dưới nhé."
      ),
      turn(
        newHire,
        "はい、棚の下ですね。このコピーもですか。",
        "はい、たなのしたですね。このコピーもですか。",
        "Vâng, dưới kệ ạ. Cả bản photo này nữa ạ?"
      ),
      turn(
        senior,
        "それは違います。わたしの机に置いてください。",
        "それはちがいます。わたしのつくえにおいてください。",
        "Cái đó thì không. Em đặt lên bàn anh nhé."
      ),
      turn(
        newHire,
        "わかりました。箱は棚の下、コピーは机の上ですね。",
        "わかりました。はこはたなのした、コピーはつくえのうえですね。",
        "Em hiểu rồi. Thùng để dưới kệ, bản photo để trên bàn ạ."
      )
    ],
    vocabulary: {
      書類: {
        collocationJa: "古い書類",
        collocationVi: "tài liệu cũ",
        exampleJa: "古い書類は箱の中です。",
        exampleVi: "Tài liệu cũ ở trong thùng."
      },
      コピー: {
        collocationJa: "コピーを置く",
        collocationVi: "đặt bản photo",
        exampleJa: "コピーは先輩の机に置きました。",
        exampleVi: "Tôi đã đặt bản photo lên bàn tiền bối."
      },
      三部: {
        collocationJa: "三部ずつ置く",
        collocationVi: "đặt mỗi nơi ba bản",
        exampleJa: "棚に三部、机に一部あります。",
        exampleVi: "Trên kệ có ba bản, trên bàn có một bản."
      },
      机: {
        collocationJa: "窓の隣の机",
        collocationVi: "cái bàn cạnh cửa sổ",
        exampleJa: "田中さんの机はどこですか。",
        exampleVi: "Bàn của anh Tanaka ở đâu ạ?"
      },
      置く: {
        collocationJa: "棚に置く",
        collocationVi: "đặt lên kệ",
        exampleJa: "重い箱は下に置きます。",
        exampleVi: "Thùng nặng thì đặt ở dưới."
      },
      提出: {
        collocationJa: "三階で提出する",
        collocationVi: "nộp ở tầng ba",
        exampleJa: "この書類はどこに提出しますか。",
        exampleVi: "Tài liệu này nộp ở đâu ạ?"
      }
    },
    grammar: {
      "～てください": {
        structureJa: "［場所］に＋［動詞て形］＋ください。　例：棚に置いてください。",
        contrastJa: "机に置いてください。／机で書いてください。",
        contrastVi: "に chỉ nơi đồ vật được đặt vào. で chỉ nơi diễn ra hành động.",
        pitfallVi: "Hay nhầm 「机で置いてください」. Với động từ 置く, nơi đặt luôn đi với に."
      },
      "～でいいですか": {
        structureJa: "［場所］＋でいいですか。　例：棚の下でいいですか。",
        contrastJa: "棚の下でいいですか。／棚の下に置きますか。",
        contrastVi: "Câu đầu xin xác nhận chỗ mình đã chọn. Câu sau hỏi thông tin về chỗ cần đặt.",
        pitfallVi:
          "Đừng nói 「下にいいですか」. Trước いいですか trong mẫu này luôn là で, dù động từ là 置く."
      }
    },
    productionTasks: [
      {
        promptJa: "先輩から大きい箱をもらいました。置く場所がわかりません。聞いてください。",
        promptVi: "Tiền bối đưa bạn một thùng lớn, bạn không biết đặt chỗ nào. Hãy hỏi.",
        modelJa: "この箱はどこに置きますか。棚の上ですか。",
        modelVi: "Thùng này em đặt ở đâu ạ? Trên kệ ạ?"
      },
      {
        promptJa: "今度はあなたが場所を教えます。古い本を窓の下に置いてほしいです。",
        promptVi: "Lần này bạn là người chỉ chỗ. Bạn muốn người kia đặt sách cũ dưới cửa sổ.",
        modelJa: "古い本は、窓の下に置いてください。",
        modelVi: "Sách cũ thì đặt dưới cửa sổ giúp tôi nhé."
      }
    ]
  },
  // The section chief is out; Lan checks which desk is his.
  "j5-w02-l04": {
    dialogue: [
      turn(
        senior,
        "ランさん、この封筒を課長の机に置いてください。",
        "ランさん、このふうとうをかちょうのつくえにおいてください。",
        "Lan ơi, em đặt phong bì này lên bàn trưởng ban nhé."
      ),
      turn(
        newHire,
        "はい。この机でいいですか。",
        "はい。このつくえでいいですか。",
        "Vâng. Bàn này có được không ạ?"
      ),
      turn(
        senior,
        "いいえ、それは佐藤さんの机です。課長の机は窓の前です。",
        "いいえ、それはさとうさんのつくえです。かちょうのつくえはまどのまえです。",
        "Không, đó là bàn của anh Sato. Bàn của trưởng ban ở trước cửa sổ."
      ),
      turn(
        newHire,
        "すみません。窓の前の、大きい机ですね。",
        "すみません。まどのまえの、おおきいつくえですね。",
        "Em xin lỗi. Cái bàn lớn trước cửa sổ đúng không ạ?"
      ),
      turn(
        senior,
        "はい、そこでいいです。課長は今、外出中です。",
        "はい、そこでいいです。かちょうはいま、がいしゅつちゅうです。",
        "Ừ, chỗ đó được. Trưởng ban đang ra ngoài."
      ),
      turn(
        newHire,
        "何時に戻りますか。",
        "なんじにもどりますか。",
        "Mấy giờ trưởng ban quay lại ạ?"
      ),
      turn(
        senior,
        "三時です。封筒の上に名前を書いてください。",
        "さんじです。ふうとうのうえになまえをかいてください。",
        "3 giờ. Em viết tên lên trên phong bì nhé."
      ),
      turn(
        newHire,
        "課長の名前ですね。ひらがなでいいですか。",
        "かちょうのなまえですね。ひらがなでいいですか。",
        "Tên trưởng ban ạ. Em viết hiragana được không ạ?"
      ),
      turn(
        senior,
        "はい、いいですよ。中は会議の書類です。",
        "はい、いいですよ。なかはかいぎのしょるいです。",
        "Ừ, được. Bên trong là tài liệu họp."
      ),
      turn(
        newHire,
        "わかりました。書いてから、机に置きます。",
        "わかりました。かいてから、つくえにおきます。",
        "Em hiểu rồi. Em viết xong rồi đặt lên bàn ạ."
      )
    ],
    vocabulary: {
      書類: {
        collocationJa: "封筒の中の書類",
        collocationVi: "tài liệu trong phong bì",
        exampleJa: "封筒に書類を三枚入れました。",
        exampleVi: "Tôi đã cho ba tờ tài liệu vào phong bì."
      },
      コピー: {
        collocationJa: "課長のコピー",
        collocationVi: "bản sao của trưởng ban",
        exampleJa: "課長には、カラーのコピーを渡してください。",
        exampleVi: "Hãy đưa cho trưởng ban bản photo màu."
      },
      三部: {
        collocationJa: "三部でいい",
        collocationVi: "ba bản là được",
        exampleJa: "課長の書類は三部でいいですか。",
        exampleVi: "Tài liệu cho trưởng ban ba bản có được không ạ?"
      },
      机: {
        collocationJa: "課長の机",
        collocationVi: "bàn của trưởng ban",
        exampleJa: "この大きい机は課長の机です。",
        exampleVi: "Cái bàn lớn này là bàn của trưởng ban."
      },
      置く: {
        collocationJa: "封筒を置く",
        collocationVi: "đặt phong bì",
        exampleJa: "課長の机に手紙を置きました。",
        exampleVi: "Tôi đã đặt lá thư lên bàn trưởng ban."
      },
      提出: {
        collocationJa: "課長に提出する",
        collocationVi: "nộp cho trưởng ban",
        exampleJa: "三時に課長へ提出します。",
        exampleVi: "3 giờ tôi sẽ nộp cho trưởng ban."
      }
    },
    grammar: {
      "～てください": {
        structureJa:
          "［物］に［内容］を＋［動詞て形］＋ください。　例：封筒に名前を書いてください。",
        contrastJa: "名前を書いてください。／名前を書いてくださいませんか。",
        contrastVi: "Câu sau mềm hơn, hợp khi nhờ cấp trên. Câu đầu dùng khi hướng dẫn việc.",
        pitfallVi:
          "Đừng dùng ～てください để ra lệnh cho trưởng ban. Với cấp trên, hãy nói 「お願いします」 hoặc 「～てくださいませんか」."
      },
      "～でいいですか": {
        structureJa: "この［名詞］＋でいいですか。　例：この封筒でいいですか。",
        contrastJa: "この机でいいですか。／これは課長の机ですか。",
        contrastVi: "Câu đầu xin duyệt lựa chọn trước khi làm. Câu sau chỉ hỏi chủ của cái bàn.",
        pitfallVi:
          "Khi câu trả lời là không, tiếng Nhật thường nói 「いいえ、それは～です」 rồi chỉ chỗ đúng, đừng chỉ nói mỗi 「だめ」."
      }
    },
    productionTasks: [
      {
        promptJa: "課長の机に書類を置きます。でも、机が二つあります。先輩に確認してください。",
        promptVi:
          "Bạn cần đặt tài liệu lên bàn trưởng ban nhưng có hai cái bàn. Hãy xác nhận với tiền bối.",
        modelJa: "課長の机は、この机でいいですか。",
        modelVi: "Bàn của trưởng ban là bàn này đúng không ạ?"
      },
      {
        promptJa: "先輩に頼まれて名前を書きます。青いペンしかありません。聞いてください。",
        promptVi: "Tiền bối nhờ bạn viết tên nhưng bạn chỉ có bút xanh. Hãy hỏi.",
        modelJa: "すみません、青いペンでいいですか。",
        modelVi: "Xin lỗi anh, em viết bằng bút xanh có được không ạ?"
      }
    ]
  },
  // Next to a noisy copier Lan does not catch a two-step instruction.
  "j5-w02-l05": {
    dialogue: [
      turn(
        senior,
        "ランさん、これ、三部コピーして、二階に提出してください。",
        "ランさん、これ、さんぶコピーして、にかいにていしゅつしてください。",
        "Lan ơi, cái này em photo ba bản rồi nộp ở tầng hai nhé."
      ),
      turn(
        newHire,
        "すみません、コピー機の音で、よく聞こえません。",
        "すみません、コピーきのおとで、よくきこえません。",
        "Xin lỗi anh, máy photo ồn quá nên em không nghe rõ."
      ),
      turn(
        senior,
        "ああ、うるさいですね。こちらで話しましょう。",
        "ああ、うるさいですね。こちらではなしましょう。",
        "À, ồn thật. Mình ra đây nói nhé."
      ),
      turn(
        newHire,
        "はい。もう一度お願いします。",
        "はい。もういちどおねがいします。",
        "Vâng. Anh nói lại một lần nữa giúp em ạ."
      ),
      turn(
        senior,
        "この書類を三部コピーしてください。",
        "このしょるいをさんぶコピーしてください。",
        "Em photo tài liệu này ba bản."
      ),
      turn(
        newHire,
        "三部コピーですね。それから、何をしますか。",
        "さんぶコピーですね。それから、なにをしますか。",
        "Photo ba bản ạ. Sau đó em làm gì ạ?"
      ),
      turn(
        senior,
        "二階の経理部に提出してください。",
        "にかいのけいりぶにていしゅつしてください。",
        "Em nộp cho phòng kế toán ở tầng hai."
      ),
      turn(
        newHire,
        "すみません、「ていしゅつ」は何ですか。",
        "すみません、「ていしゅつ」はなんですか。",
        'Xin lỗi anh, "teishutsu" là gì ạ?'
      ),
      turn(
        senior,
        "書類を出すことです。経理部の人に渡してください。",
        "しょるいをだすことです。けいりぶのひとにわたしてください。",
        "Là nộp tài liệu. Em đưa cho người của phòng kế toán nhé."
      ),
      turn(
        newHire,
        "わかりました。三部コピーして、経理部の人に渡します。",
        "わかりました。さんぶコピーして、けいりぶのひとにわたします。",
        "Em hiểu rồi. Em photo ba bản rồi đưa cho người của phòng kế toán ạ."
      )
    ],
    vocabulary: {
      書類: {
        collocationJa: "経理部の書類",
        collocationVi: "tài liệu của phòng kế toán",
        exampleJa: "どの書類ですか。もう一度教えてください。",
        exampleVi: "Tài liệu nào ạ? Anh chỉ lại giúp em với."
      },
      コピー: {
        collocationJa: "コピー機の音",
        collocationVi: "tiếng máy photo",
        exampleJa: "コピー機は二階にもあります。",
        exampleVi: "Tầng hai cũng có máy photo."
      },
      三部: {
        collocationJa: "三部か四部",
        collocationVi: "ba hay bốn bản",
        exampleJa: "「さんぶ」ですか、「よんぶ」ですか。三部ですね。",
        exampleVi: '"Ba bản" hay "bốn bản" ạ? Ba bản đúng không ạ.'
      },
      机: {
        collocationJa: "隣の机",
        collocationVi: "bàn bên cạnh",
        exampleJa: "隣の机の人に、もう一度聞きました。",
        exampleVi: "Tôi đã hỏi lại người ngồi bàn bên cạnh."
      },
      置く: {
        collocationJa: "置かないで渡す",
        collocationVi: "đưa tận tay, không đặt xuống",
        exampleJa: "机に置かないで、人に渡してください。",
        exampleVi: "Đừng đặt lên bàn, hãy đưa tận tay."
      },
      提出: {
        collocationJa: "経理部に提出する",
        collocationVi: "nộp cho phòng kế toán",
        exampleJa: "提出は今日ですか、明日ですか。",
        exampleVi: "Nộp hôm nay hay ngày mai ạ?"
      }
    },
    grammar: {
      "～てください": {
        structureJa: "［動詞て形］、［動詞て形］＋ください。　例：コピーして、渡してください。",
        contrastJa: "もう一度言ってください。／もう一度お願いします。",
        contrastVi:
          'Hai câu cùng ý "nói lại giúp". Câu có お願いします mềm hơn, hợp khi nói với tiền bối.',
        pitfallVi:
          "Với hai việc, chỉ thêm ください ở động từ cuối: không nói 「コピーしてください、渡してください」 liền một hơi."
      },
      "～でいいですか": {
        structureJa: "［人・場所］＋でいいですか。　例：二階の経理部でいいですか。",
        contrastJa: "経理部でいいですか。／経理部はどこですか。",
        contrastVi:
          "Câu đầu dùng khi đã nghe được một phần và muốn chắc chắn. Câu sau dùng khi không biết chỗ.",
        pitfallVi:
          "Nghe không rõ mà vẫn nói 「はい」 là lỗi rất hay gặp. Nói phần đã nghe được rồi thêm でいいですか sẽ an toàn hơn."
      }
    },
    productionTasks: [
      {
        promptJa: "先輩の話が速いです。わかりませんでした。もう一度言ってほしいです。",
        promptVi: "Tiền bối nói nhanh nên bạn không hiểu. Bạn muốn nghe lại.",
        modelJa: "すみません、もう一度お願いします。少しゆっくりお願いします。",
        modelVi: "Xin lỗi anh, anh nói lại một lần nữa giúp em ạ. Anh nói chậm một chút ạ."
      },
      {
        promptJa: "「三部」はわかりました。でも、出す場所がわかりません。先輩に聞いてください。",
        promptVi: 'Bạn nghe được "ba bản" nhưng không rõ nộp ở đâu. Hãy hỏi tiền bối.',
        modelJa: "三部ですね。すみません、どこに提出しますか。",
        modelVi: "Ba bản ạ. Xin lỗi anh, em nộp ở đâu ạ?"
      }
    ]
  },
  // One job from start to finish: copy, count, place, and a second question.
  "j5-w02-review": {
    dialogue: [
      turn(
        senior,
        "ランさん、十時の会議の準備を手伝ってください。",
        "ランさん、じゅうじのかいぎのじゅんびをてつだってください。",
        "Lan ơi, giúp anh chuẩn bị cuộc họp lúc 10 giờ nhé."
      ),
      turn(newHire, "はい。何をしますか。", "はい。なにをしますか。", "Vâng. Em làm gì ạ?"),
      turn(
        senior,
        "まず、この書類をコピーしてください。三部です。",
        "まず、このしょるいをコピーしてください。さんぶです。",
        "Trước hết, em photo tài liệu này nhé. Ba bản."
      ),
      turn(
        newHire,
        "三部ですね。白黒でいいですか。",
        "さんぶですね。しろくろでいいですか。",
        "Ba bản đúng không ạ. Đen trắng có được không ạ?"
      ),
      turn(
        senior,
        "はい。それから、会議の部屋に置いてください。",
        "はい。それから、かいぎのへやにおいてください。",
        "Ừ. Sau đó em đặt ở phòng họp nhé."
      ),
      turn(
        newHire,
        "わかりました。部屋の、どこに置きますか。",
        "わかりました。へやの、どこにおきますか。",
        "Em hiểu rồi. Em đặt chỗ nào trong phòng ạ?"
      ),
      turn(
        senior,
        "前の机に置いてください。名前の紙も三枚お願いします。",
        "まえのつくえにおいてください。なまえのかみもさんまいおねがいします。",
        "Em đặt lên bàn phía trước nhé. Cả ba tờ ghi tên nữa."
      ),
      turn(
        newHire,
        "すみません、もう一度お願いします。何の紙ですか。",
        "すみません、もういちどおねがいします。なんのかみですか。",
        "Xin lỗi anh, anh nói lại giúp em ạ. Giấy gì ạ?"
      ),
      turn(
        senior,
        "名前の紙です。佐藤さん、高橋さん、木村さんの名前を書いてください。",
        "なまえのかみです。さとうさん、たかはしさん、きむらさんのなまえをかいてください。",
        "Giấy ghi tên. Em viết tên anh Sato, anh Takahashi và anh Kimura nhé."
      ),
      turn(
        newHire,
        "はい。コピーと名前の紙を、前の机に置きます。",
        "はい。コピーとなまえのかみを、まえのつくえにおきます。",
        "Vâng. Em sẽ đặt bản photo và giấy ghi tên lên bàn phía trước ạ."
      )
    ],
    vocabulary: {
      書類: {
        collocationJa: "書類を確認する",
        collocationVi: "kiểm tra tài liệu",
        exampleJa: "会議の前に、書類をもう一度見てください。",
        exampleVi: "Trước cuộc họp, hãy xem lại tài liệu một lần nữa."
      },
      コピー: {
        collocationJa: "コピーを頼む",
        collocationVi: "nhờ photo",
        exampleJa: "先輩にコピーを頼まれました。",
        exampleVi: "Tôi được tiền bối nhờ photo."
      },
      三部: {
        collocationJa: "三部用意する",
        collocationVi: "chuẩn bị ba bản",
        exampleJa: "会議は三人ですから、三部でいいです。",
        exampleVi: "Cuộc họp có ba người nên ba bản là đủ."
      },
      机: {
        collocationJa: "前の机",
        collocationVi: "bàn phía trước",
        exampleJa: "名前の紙を机の上に並べました。",
        exampleVi: "Tôi đã xếp các tờ ghi tên lên bàn."
      },
      置く: {
        collocationJa: "部屋に置く",
        collocationVi: "đặt trong phòng",
        exampleJa: "ペンも三本置いてください。",
        exampleVi: "Hãy đặt cả ba cây bút nữa."
      },
      提出: {
        collocationJa: "会議の後で提出する",
        collocationVi: "nộp sau cuộc họp",
        exampleJa: "会議のメモを提出しました。",
        exampleVi: "Tôi đã nộp bản ghi chép cuộc họp."
      }
    },
    grammar: {
      "～てください": {
        structureJa:
          "まず［て形］ください。それから［て形］ください。　例：まず、名前を書いてください。",
        contrastJa: "書いてください。／書いてくださいね。",
        contrastVi:
          "Thêm ね ở cuối nghe thân mật và nhẹ hơn, thường do người trên nói với người dưới.",
        pitfallVi:
          "Đừng nhầm 「待ってください」 với 「持ってください」. Âm ま và も khác nhau làm đổi hẳn nghĩa: chờ và cầm."
      },
      "～でいいですか": {
        structureJa: "［数・方法・場所］＋でいいですか。　例：三枚でいいですか。白黒でいいですか。",
        contrastJa: "白黒でいいですか。／白黒にしますか。",
        contrastVi: "Câu đầu là đề nghị của mình và xin đồng ý. Câu sau để người kia chọn.",
        pitfallVi:
          "Đừng hỏi ～でいいですか liên tục cho việc đã được chỉ rõ. Chỉ hỏi điểm chưa rõ, còn điểm đã rõ thì nhắc lại bằng 「～ですね」."
      }
    },
    productionTasks: [
      {
        promptJa:
          "先輩に頼まれました。「書類を三部コピーして、前の机に置いてください。」確認してください。",
        promptVi:
          'Tiền bối nhờ: "Photo ba bản tài liệu rồi đặt lên bàn phía trước". Hãy nhắc lại để xác nhận.',
        modelJa: "三部コピーして、前の机に置きます。白黒でいいですか。",
        modelVi: "Em photo ba bản rồi đặt lên bàn phía trước ạ. Đen trắng có được không ạ?"
      },
      {
        promptJa: "あなたの仕事を友達に頼みます。コピーの数と置く場所を言ってください。",
        promptVi: "Bạn nhờ một người bạn làm giúp. Hãy nói số bản cần photo và chỗ đặt.",
        modelJa: "この紙を二枚コピーして、わたしの机に置いてください。",
        modelVi: "Bạn photo tờ này hai bản rồi đặt lên bàn mình nhé."
      }
    ]
  },
  // The original and the copies go to different places before noon.
  "j5-w02-checkpoint": {
    dialogue: [
      turn(
        senior,
        "ランさん、急ぎの仕事です。この書類、午前中に提出です。",
        "ランさん、いそぎのしごとです。このしょるい、ごぜんちゅうにていしゅつです。",
        "Lan ơi, có việc gấp. Tài liệu này phải nộp trong buổi sáng."
      ),
      turn(
        newHire,
        "はい。どこに提出しますか。",
        "はい。どこにていしゅつしますか。",
        "Vâng. Em nộp ở đâu ạ?"
      ),
      turn(
        senior,
        "総務部です。でも、先に三部コピーしてください。",
        "そうむぶです。でも、さきにさんぶコピーしてください。",
        "Phòng hành chính. Nhưng em photo ba bản trước nhé."
      ),
      turn(
        newHire,
        "三部ですね。コピーを提出しますか。",
        "さんぶですね。コピーをていしゅつしますか。",
        "Ba bản đúng không ạ. Em nộp bản photo ạ?"
      ),
      turn(
        senior,
        "いいえ、コピーはわたしの机に置いてください。これを提出してください。",
        "いいえ、コピーはわたしのつくえにおいてください。これをていしゅつしてください。",
        "Không, bản photo em đặt lên bàn anh. Còn bản này thì đem nộp."
      ),
      turn(
        newHire,
        "すみません、もう一度お願いします。これは総務部、コピーは……。",
        "すみません、もういちどおねがいします。これはそうむぶ、コピーは……。",
        "Xin lỗi anh, anh nói lại giúp em ạ. Bản này là phòng hành chính, còn bản photo…"
      ),
      turn(
        senior,
        "コピー三部は、わたしの机です。",
        "コピーさんぶは、わたしのつくえです。",
        "Ba bản photo để trên bàn anh."
      ),
      turn(
        newHire,
        "わかりました。総務部は、木村さんでいいですか。",
        "わかりました。そうむぶは、きむらさんでいいですか。",
        "Em hiểu rồi. Ở phòng hành chính, em đưa anh Kimura có được không ạ?"
      ),
      turn(
        senior,
        "はい、木村さんに渡してください。十二時までですよ。",
        "はい、きむらさんにわたしてください。じゅうにじまでですよ。",
        "Ừ, em đưa cho anh Kimura. Trước 12 giờ nhé."
      ),
      turn(
        newHire,
        "はい。コピーして、机に置いて、総務部に行きます。",
        "はい。コピーして、つくえにおいて、そうむぶにいきます。",
        "Vâng. Em photo, đặt lên bàn anh rồi đi đến phòng hành chính ạ."
      )
    ],
    vocabulary: {
      書類: {
        collocationJa: "急ぎの書類",
        collocationVi: "tài liệu gấp",
        exampleJa: "急ぎの書類は赤い箱に入れてください。",
        exampleVi: "Tài liệu gấp thì hãy cho vào hộp đỏ."
      },
      コピー: {
        collocationJa: "コピーと元の紙",
        collocationVi: "bản photo và bản gốc",
        exampleJa: "元の紙は総務部、コピーはここです。",
        exampleVi: "Bản gốc ở phòng hành chính, bản photo ở đây."
      },
      三部: {
        collocationJa: "残りの三部",
        collocationVi: "ba bản còn lại",
        exampleJa: "三部のうち、一部は先輩が持っています。",
        exampleVi: "Trong ba bản, tiền bối giữ một bản."
      },
      机: {
        collocationJa: "自分の机",
        collocationVi: "bàn của mình",
        exampleJa: "仕事の後で、机をきれいにします。",
        exampleVi: "Sau giờ làm, tôi dọn sạch bàn."
      },
      置く: {
        collocationJa: "かぎを置く",
        collocationVi: "đặt chìa khóa",
        exampleJa: "部屋のかぎは、いつもここに置きます。",
        exampleVi: "Chìa khóa phòng luôn được đặt ở đây."
      },
      提出: {
        collocationJa: "午前中の提出",
        collocationVi: "việc nộp trong buổi sáng",
        exampleJa: "十二時までに提出してください。",
        exampleVi: "Hãy nộp trước 12 giờ."
      }
    },
    grammar: {
      "～てください": {
        structureJa:
          "［人］に＋［物］を＋［動詞て形］＋ください。　例：木村さんにこれを渡してください。",
        contrastJa: "渡してください。／渡さないでください。",
        contrastVi: 'Câu sau là dạng phủ định: "xin đừng đưa". Dùng ～ないでください.',
        pitfallVi:
          'Phủ định không phải là 「渡してくださいません」. Muốn nói "xin đừng", dùng 「渡さないでください」.'
      },
      "～でいいですか": {
        structureJa: "［人の名前］＋でいいですか。　例：高橋さんでいいですか。",
        contrastJa: "木村さんでいいですか。／木村さんがいいですか。",
        contrastVi:
          "Câu đầu hỏi đưa cho anh Kimura có được không. Câu sau hỏi người nghe có thích anh Kimura hơn không.",
        pitfallVi:
          'Khi nói về người, đừng dùng ～でいいですか trước mặt chính người đó vì nghe như "anh cũng tạm được".'
      }
    },
    productionTasks: [
      {
        promptJa:
          "先輩の指示は三つです。コピー三部、机に置く、総務部に提出。全部確認してください。",
        promptVi:
          "Tiền bối giao ba việc: photo ba bản, đặt lên bàn, nộp cho phòng hành chính. Hãy nhắc lại đủ cả ba.",
        modelJa: "三部コピーして、机に置いて、総務部に提出します。これでいいですか。",
        modelVi:
          "Em photo ba bản, đặt lên bàn rồi nộp cho phòng hành chính. Như vậy có được không ạ?"
      },
      {
        promptJa: "総務部に来ました。木村さんに書類を渡してください。",
        promptVi: "Bạn đã đến phòng hành chính. Hãy đưa tài liệu cho anh Kimura.",
        modelJa: "木村さん、田中さんの書類です。確認をお願いします。",
        modelVi: "Anh Kimura ơi, đây là tài liệu của anh Tanaka ạ. Nhờ anh kiểm tra giúp."
      }
    ]
  }
};
