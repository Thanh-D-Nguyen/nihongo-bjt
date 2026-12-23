import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";

// J5 week 1, by slug. j5-w01-l01 is the pilot lesson, in ../j5.ts.
// Lan (sales, from Hanoi) spends her first day greeting people. Every lesson has
// another scene: a different senior or a different time of the same day.

const newHire: PilotSpeaker = {
  speakerJa: "新入社員",
  speakerVi: "Nhân viên mới",
  voice: "female"
};
const senior: PilotSpeaker = { speakerJa: "先輩", speakerVi: "Tiền bối", voice: "male" };

export const J5_W01: Readonly<Record<string, PilotLesson>> = {
  // Lan meets Sato of accounting, who does not know her yet.
  "j5-w01-l02": {
    dialogue: [
      turn(
        senior,
        "あれ、新入社員の方ですか。",
        "あれ、しんにゅうしゃいんのかたですか。",
        "Ơ, bạn là nhân viên mới à?"
      ),
      turn(
        newHire,
        "はい。初めまして、グエンです。",
        "はい。はじめまして、グエンです。",
        "Vâng. Rất hân hạnh, em là Nguyễn."
      ),
      turn(
        senior,
        "初めまして、佐藤です。経理部です。",
        "はじめまして、さとうです。けいりぶです。",
        "Rất hân hạnh, anh là Sato. Anh ở phòng kế toán."
      ),
      turn(
        newHire,
        "佐藤さんですね。わたしは営業部です。",
        "さとうさんですね。わたしはえいぎょうぶです。",
        "Anh Sato ạ. Còn em ở phòng kinh doanh."
      ),
      turn(
        senior,
        "営業部は三階ですね。経理部は隣の部署です。",
        "えいぎょうぶはさんがいですね。けいりぶはとなりのぶしょです。",
        "Phòng kinh doanh ở tầng ba nhỉ. Phòng kế toán là phòng ngay bên cạnh."
      ),
      turn(
        newHire,
        "そうですか。隣ですね。",
        "そうですか。となりですね。",
        "Vậy ạ. Ngay bên cạnh ạ."
      ),
      turn(
        senior,
        "グエンさん、名前はカタカナですか。",
        "グエンさん、なまえはカタカナですか。",
        "Nguyễn này, tên em viết bằng katakana à?"
      ),
      turn(
        newHire,
        "はい、カタカナです。グ、エ、ンです。",
        "はい、カタカナです。グ、エ、ンです。",
        "Vâng, bằng katakana ạ. Là gu, e, n."
      ),
      turn(
        senior,
        "わかりました。グエンさん、よろしくお願いします。",
        "わかりました。グエンさん、よろしくおねがいします。",
        "Anh hiểu rồi. Mong được làm việc cùng em nhé, Nguyễn."
      ),
      turn(
        newHire,
        "よろしくお願いします、佐藤さん。",
        "よろしくおねがいします、さとうさん。",
        "Em cũng mong anh giúp đỡ ạ, anh Sato."
      )
    ],
    vocabulary: {
      初めまして: {
        collocationJa: "初めまして、佐藤です",
        collocationVi: "Rất hân hạnh, tôi là Sato",
        exampleJa: "初めまして。経理部の佐藤です。",
        exampleVi: "Rất hân hạnh. Tôi là Sato ở phòng kế toán."
      },
      新入社員: {
        collocationJa: "新入社員の席",
        collocationVi: "chỗ ngồi của nhân viên mới",
        exampleJa: "あの人は新入社員ですか。",
        exampleVi: "Người kia là nhân viên mới à?"
      },
      部署: {
        collocationJa: "隣の部署",
        collocationVi: "phòng ban bên cạnh",
        exampleJa: "佐藤さんの部署は経理部です。",
        exampleVi: "Phòng của anh Sato là phòng kế toán."
      },
      名前: {
        collocationJa: "名前を言う",
        collocationVi: "nói tên",
        exampleJa: "もう一度名前を言ってください。",
        exampleVi: "Hãy nói lại tên một lần nữa."
      },
      今日: {
        collocationJa: "今日の予定",
        collocationVi: "lịch hôm nay",
        exampleJa: "今日はわたしの初日です。",
        exampleVi: "Hôm nay là ngày đầu đi làm của tôi."
      },
      よろしく: {
        collocationJa: "どうぞよろしく",
        collocationVi: "rất mong được giúp đỡ",
        exampleJa: "営業部のグエンです。どうぞよろしくお願いします。",
        exampleVi: "Tôi là Nguyễn ở phòng kinh doanh. Rất mong được giúp đỡ."
      }
    },
    grammar: {
      "～です": {
        structureJa: "［部署］＋です。　質問：［部署］ですか。　例：わたしは営業部です。",
        contrastJa: "佐藤です。／佐藤さんです。",
        contrastVi:
          "Nói về mình thì dùng 佐藤です. Khi giới thiệu người khác mới thêm さん: 佐藤さんです.",
        pitfallVi:
          'Người Việt hay dịch từng chữ câu "tôi tên là" thành 「わたしの名前はグエンです」. Câu này đúng nhưng dài; ở công ty chỉ cần 「グエンです。」.'
      },
      "～から来ました": {
        structureJa: "［部署・会社］＋から来ました。　例：経理部から来ました。",
        contrastJa: "経理部から来ました。／経理部です。",
        contrastVi:
          "～から来ました nhấn mạnh nơi mình vừa đến hoặc xuất thân. ～です chỉ nói mình thuộc phòng nào.",
        pitfallVi:
          "Đừng bỏ から: 「経理部来ました」 thiếu trợ từ nên người nghe không rõ bạn đến từ phòng đó hay đến phòng đó."
      }
    },
    productionTasks: [
      {
        promptJa:
          "エレベーターで経理部の人に会いました。初めて会う人です。名前と部署を言ってください。",
        promptVi:
          "Trong thang máy, bạn gặp một người ở phòng kế toán mà bạn chưa quen. Hãy nói tên và phòng ban của mình.",
        modelJa: "初めまして、グエンです。営業部です。よろしくお願いします。",
        modelVi: "Rất hân hạnh, em là Nguyễn. Em ở phòng kinh doanh. Mong anh chị giúp đỡ ạ."
      },
      {
        promptJa: "「名前はカタカナですか」と聞かれました。答えてください。",
        promptVi: "Có người hỏi tên bạn có viết bằng katakana không. Hãy trả lời.",
        modelJa: "はい、カタカナです。グエン・ティ・ランです。",
        modelVi: "Vâng, viết bằng katakana ạ. Em là Nguyễn Thị Lan."
      }
    ]
  },
  // Lunch with Takahashi: where Lan comes from.
  "j5-w01-l03": {
    dialogue: [
      turn(
        senior,
        "新入社員のグエンさんですね。高橋です。隣の席、いいですか。",
        "しんにゅうしゃいんのグエンさんですね。たかはしです。となりのせき、いいですか。",
        "Em là Nguyễn, nhân viên mới phải không? Anh là Takahashi. Anh ngồi cạnh được không?"
      ),
      turn(
        newHire,
        "はい、どうぞ。初めまして、高橋さん。",
        "はい、どうぞ。はじめまして、たかはしさん。",
        "Vâng, mời anh. Rất hân hạnh, anh Takahashi."
      ),
      turn(
        senior,
        "グエンさんは、どこから来ましたか。",
        "グエンさんは、どこからきましたか。",
        "Nguyễn đến từ đâu vậy?"
      ),
      turn(newHire, "ベトナムから来ました。", "ベトナムからきました。", "Em đến từ Việt Nam."),
      turn(
        senior,
        "そうですか。ベトナムのどちらからですか。",
        "そうですか。ベトナムのどちらからですか。",
        "Vậy à. Em ở vùng nào của Việt Nam?"
      ),
      turn(
        newHire,
        "ハノイです。北の大きい町です。",
        "ハノイです。きたのおおきいまちです。",
        "Hà Nội ạ. Đó là một thành phố lớn ở miền Bắc."
      ),
      turn(
        senior,
        "ハノイは今日も暑いですか。",
        "ハノイはきょうもあついですか。",
        "Hôm nay Hà Nội cũng nóng chứ?"
      ),
      turn(
        newHire,
        "いいえ。北ですから、冬は少し寒いです。",
        "いいえ。きたですから、ふゆはすこしさむいです。",
        "Không ạ. Ở miền Bắc nên mùa đông hơi lạnh."
      ),
      turn(
        senior,
        "そうですか。わたしは大阪から来ました。食べ物の町です。",
        "そうですか。わたしはおおさかからきました。たべもののまちです。",
        "Vậy à. Anh đến từ Osaka. Đó là thành phố của ẩm thực."
      ),
      turn(
        newHire,
        "いいですね。大阪の話も聞きたいです。",
        "いいですね。おおさかのはなしもききたいです。",
        "Hay quá. Em cũng muốn nghe chuyện về Osaka ạ."
      )
    ],
    vocabulary: {
      初めまして: {
        collocationJa: "皆さん、初めまして",
        collocationVi: "rất hân hạnh được gặp mọi người",
        exampleJa: "初めまして。大阪から来た高橋です。",
        exampleVi: "Rất hân hạnh. Tôi là Takahashi, đến từ Osaka."
      },
      新入社員: {
        collocationJa: "ベトナム人の新入社員",
        collocationVi: "nhân viên mới người Việt",
        exampleJa: "新入社員と一緒に昼ご飯を食べます。",
        exampleVi: "Tôi ăn trưa cùng nhân viên mới."
      },
      部署: {
        collocationJa: "部署の先輩",
        collocationVi: "tiền bối trong phòng",
        exampleJa: "この部署には外国人が二人います。",
        exampleVi: "Phòng này có hai người nước ngoài."
      },
      名前: {
        collocationJa: "町の名前",
        collocationVi: "tên thành phố",
        exampleJa: "わたしの町の名前はダナンです。",
        exampleVi: "Thành phố của tôi tên là Đà Nẵng."
      },
      今日: {
        collocationJa: "今日の昼ご飯",
        collocationVi: "bữa trưa hôm nay",
        exampleJa: "今日はとても寒いです。",
        exampleVi: "Hôm nay trời rất lạnh."
      },
      よろしく: {
        collocationJa: "これからもよろしく",
        collocationVi: "từ nay về sau cũng mong giúp đỡ",
        exampleJa: "高橋さん、明日もよろしくお願いします。",
        exampleVi: "Anh Takahashi, ngày mai cũng mong anh giúp đỡ ạ."
      }
    },
    grammar: {
      "～です": {
        structureJa: "［場所］は＋［い形容詞・名詞］＋です。　例：ハノイの冬は寒いです。",
        contrastJa: "寒いです。／寒いだ。",
        contrastVi: "Tính từ đuôi い đi thẳng với です cho lịch sự. Không bao giờ nói 寒いだ.",
        pitfallVi:
          "Hay thêm でした sau tính từ khi nói về quá khứ: 「寒いでした」 là sai, phải nói 「寒かったです」."
      },
      "～から来ました": {
        structureJa: "［国］の［町］＋から来ました。　例：ベトナムのフエから来ました。",
        contrastJa: "ベトナムから来ました。／ベトナムへ帰ります。",
        contrastVi: "から chỉ nơi xuất phát, へ chỉ nơi sẽ đến.",
        pitfallVi:
          'Tiếng Việt nói "Hà Nội, Việt Nam" từ nhỏ đến lớn. Tiếng Nhật nói ngược lại, từ lớn đến nhỏ: ベトナムのハノイ.'
      }
    },
    productionTasks: [
      {
        promptJa: "昼休みです。先輩が「どこから来ましたか」と聞きました。国と町を言ってください。",
        promptVi: "Giờ nghỉ trưa, tiền bối hỏi bạn đến từ đâu. Hãy nói tên nước và thành phố.",
        modelJa: "ベトナムから来ました。ハノイです。北の大きい町です。",
        modelVi: "Em đến từ Việt Nam. Em ở Hà Nội, một thành phố lớn ở miền Bắc."
      },
      {
        promptJa: "今度はあなたが先輩に聞いてください。先輩はどこの人ですか。",
        promptVi: "Bây giờ đến lượt bạn hỏi xem tiền bối là người ở đâu.",
        modelJa: "高橋さんは、どちらから来ましたか。",
        modelVi: "Anh Takahashi đến từ đâu ạ?"
      }
    ]
  },
  // After the morning meeting: Tanaka helps Lan with her greeting to the department.
  "j5-w01-l04": {
    dialogue: [
      turn(
        senior,
        "ランさん、朝会で挨拶をお願いします。",
        "ランさん、ちょうかいであいさつをおねがいします。",
        "Lan ơi, em chào mọi người ở buổi họp sáng nhé."
      ),
      turn(
        newHire,
        "はい。今、ここでですか。",
        "はい。いま、ここでですか。",
        "Vâng. Ngay bây giờ, ở đây ạ?"
      ),
      turn(
        senior,
        "はい。皆さんの前に立ってください。",
        "はい。みなさんのまえにたってください。",
        "Ừ. Em đứng trước mọi người nhé."
      ),
      turn(
        newHire,
        "皆さん、おはようございます。新入社員のグエン・ティ・ランです。",
        "みなさん、おはようございます。しんにゅうしゃいんのグエン・ティ・ランです。",
        "Chào buổi sáng mọi người ạ. Em là Nguyễn Thị Lan, nhân viên mới."
      ),
      turn(
        senior,
        "すみません、もう少し大きい声でお願いします。",
        "すみません、もうすこしおおきいこえでおねがいします。",
        "Xin lỗi, em nói to hơn một chút nhé."
      ),
      turn(
        newHire,
        "はい。グエン・ティ・ランです。ベトナムから来ました。",
        "はい。グエン・ティ・ランです。ベトナムからきました。",
        "Vâng. Em là Nguyễn Thị Lan. Em đến từ Việt Nam."
      ),
      turn(
        senior,
        "いいですね。最後の挨拶もお願いします。",
        "いいですね。さいごのあいさつもおねがいします。",
        "Tốt lắm. Em nói cả lời chào cuối nhé."
      ),
      turn(
        newHire,
        "今日からよろしくお願いします。",
        "きょうからよろしくおねがいします。",
        "Từ hôm nay mong mọi người giúp đỡ ạ."
      ),
      turn(
        senior,
        "こちらこそ、よろしくお願いします。とてもいい挨拶です。",
        "こちらこそ、よろしくおねがいします。とてもいいあいさつです。",
        "Mọi người cũng mong được làm việc cùng em. Lời chào rất tốt."
      ),
      turn(
        newHire,
        "ありがとうございます。頑張ります。",
        "ありがとうございます。がんばります。",
        "Em cảm ơn anh. Em sẽ cố gắng ạ."
      )
    ],
    vocabulary: {
      初めまして: {
        collocationJa: "初めまして、と挨拶する",
        collocationVi: 'chào "rất hân hạnh"',
        exampleJa: "皆さん、初めまして。ランと呼んでください。",
        exampleVi: "Rất hân hạnh được gặp mọi người. Hãy gọi tôi là Lan."
      },
      新入社員: {
        collocationJa: "新入社員の挨拶",
        collocationVi: "lời chào của nhân viên mới",
        exampleJa: "新入社員が皆さんの前に立ちます。",
        exampleVi: "Nhân viên mới đứng trước mọi người."
      },
      部署: {
        collocationJa: "部署の朝会",
        collocationVi: "họp sáng của phòng",
        exampleJa: "朝、部署の皆さんに挨拶します。",
        exampleVi: "Buổi sáng, tôi chào mọi người trong phòng."
      },
      名前: {
        collocationJa: "大きい声で名前を言う",
        collocationVi: "nói to tên mình",
        exampleJa: "名前と国を言ってください。",
        exampleVi: "Hãy nói tên và nước của bạn."
      },
      今日: {
        collocationJa: "今日から",
        collocationVi: "từ hôm nay",
        exampleJa: "今日から営業部で働きます。",
        exampleVi: "Từ hôm nay tôi làm việc ở phòng kinh doanh."
      },
      よろしく: {
        collocationJa: "今日からよろしく",
        collocationVi: "từ hôm nay mong giúp đỡ",
        exampleJa: "新入社員のランです。よろしくお願いします。",
        exampleVi: "Tôi là Lan, nhân viên mới. Mong mọi người giúp đỡ."
      }
    },
    grammar: {
      "～です": {
        structureJa: "［所属］の［名前］＋です。　例：営業部のランです。",
        contrastJa: "ランです。／ランと呼んでください。",
        contrastVi:
          "ランです cho biết tên. ランと呼んでください cho biết bạn muốn được gọi thế nào.",
        pitfallVi:
          "Khi có の, thứ tự ngược với tiếng Việt: nói 「営業部のラン」, không nói 「ランの営業部」."
      },
      "～から来ました": {
        structureJa: "［名前］です。［国］＋から来ました。　例：ランです。ベトナムから来ました。",
        contrastJa: "ベトナムから来ました。／今日から働きます。",
        contrastVi: 'から sau địa điểm nghĩa là "từ (nơi)", sau thời gian nghĩa là "từ (lúc)".',
        pitfallVi:
          "Không cần lặp 「わたしは」 ở mỗi câu. Nói một lần, hoặc bỏ hẳn, nghe tự nhiên hơn."
      }
    },
    productionTasks: [
      {
        promptJa: "朝会です。部署の皆さんの前で、短く挨拶してください。",
        promptVi: "Ở buổi họp sáng, hãy chào ngắn gọn trước cả phòng.",
        modelJa: "おはようございます。グエン・ティ・ランです。今日からよろしくお願いします。",
        modelVi:
          "Chào buổi sáng mọi người ạ. Em là Nguyễn Thị Lan. Từ hôm nay mong mọi người giúp đỡ ạ."
      },
      {
        promptJa: "先輩が「もう少し大きい声で」と言いました。名前と国をもう一度言ってください。",
        promptVi: "Tiền bối bảo bạn nói to hơn. Hãy nói lại tên và nước của bạn.",
        modelJa: "はい。ランです。ベトナムから来ました。",
        modelVi: "Vâng. Em là Lan. Em đến từ Việt Nam."
      }
    ]
  },
  // End of the first day: Lan's work is done, Tanaka stays.
  "j5-w01-l05": {
    dialogue: [
      turn(
        newHire,
        "田中さん、今日の仕事は終わりました。",
        "たなかさん、きょうのしごとはおわりました。",
        "Anh Tanaka ơi, em xong việc hôm nay rồi ạ."
      ),
      turn(
        senior,
        "お疲れ様です。机の上は大丈夫ですか。",
        "おつかれさまです。つくえのうえはだいじょうぶですか。",
        "Em vất vả rồi. Trên bàn đã gọn chưa?"
      ),
      turn(
        newHire,
        "はい。書類は机の中です。",
        "はい。しょるいはつくえのなかです。",
        "Rồi ạ. Tài liệu em để trong bàn ạ."
      ),
      turn(
        senior,
        "いいですね。初日はどうでしたか。",
        "いいですね。しょにちはどうでしたか。",
        "Tốt. Ngày đầu của em thế nào?"
      ),
      turn(
        newHire,
        "楽しかったです。でも、皆さんの名前がまだわかりません。",
        "たのしかったです。でも、みなさんのなまえがまだわかりません。",
        "Vui ạ. Nhưng em vẫn chưa nhớ hết tên mọi người."
      ),
      turn(
        senior,
        "大丈夫です。新入社員は皆、同じです。明日も九時からですよ。",
        "だいじょうぶです。しんにゅうしゃいんはみんな、おなじです。あしたもくじからですよ。",
        "Không sao đâu. Nhân viên mới ai cũng vậy. Ngày mai cũng bắt đầu từ 9 giờ nhé."
      ),
      turn(
        newHire,
        "はい、九時ですね。田中さんはまだ仕事ですか。",
        "はい、くじですね。たなかさんはまだしごとですか。",
        "Vâng, 9 giờ ạ. Anh Tanaka vẫn còn việc ạ?"
      ),
      turn(
        senior,
        "はい、もう少しです。どうぞ、先に帰ってください。",
        "はい、もうすこしです。どうぞ、さきにかえってください。",
        "Ừ, còn một chút nữa. Em cứ về trước đi."
      ),
      turn(
        newHire,
        "ありがとうございます。では、お先に失礼します。",
        "ありがとうございます。では、おさきにしつれいします。",
        "Em cảm ơn anh. Vậy em xin phép về trước ạ."
      ),
      turn(
        senior,
        "お疲れ様でした。気をつけて。",
        "おつかれさまでした。きをつけて。",
        "Hôm nay em vất vả rồi. Về cẩn thận nhé."
      )
    ],
    vocabulary: {
      初めまして: {
        collocationJa: "「初めまして」と言う",
        collocationVi: 'nói "rất hân hạnh"',
        exampleJa: "「初めまして」は最初の日だけ言います。",
        exampleVi: "Câu 初めまして chỉ nói vào ngày đầu gặp nhau."
      },
      新入社員: {
        collocationJa: "新入社員の初日",
        collocationVi: "ngày đầu của nhân viên mới",
        exampleJa: "新入社員は六時に帰りました。",
        exampleVi: "Nhân viên mới đã về lúc 6 giờ."
      },
      部署: {
        collocationJa: "部署の人に挨拶する",
        collocationVi: "chào người trong phòng",
        exampleJa: "部署の人はまだ仕事をしています。",
        exampleVi: "Mọi người trong phòng vẫn đang làm việc."
      },
      名前: {
        collocationJa: "先輩の名前",
        collocationVi: "tên của tiền bối",
        exampleJa: "今日、先輩の名前を五人覚えました。",
        exampleVi: "Hôm nay tôi đã nhớ tên năm tiền bối."
      },
      今日: {
        collocationJa: "今日の仕事",
        collocationVi: "công việc hôm nay",
        exampleJa: "今日は六時に帰ります。",
        exampleVi: "Hôm nay tôi về lúc 6 giờ."
      },
      よろしく: {
        collocationJa: "明日もよろしく",
        collocationVi: "mai cũng mong giúp đỡ",
        exampleJa: "お先に失礼します。明日もよろしくお願いします。",
        exampleVi: "Tôi xin phép về trước. Ngày mai cũng mong anh chị giúp đỡ."
      }
    },
    grammar: {
      "～です": {
        structureJa: "［時間］＋からです。　例：仕事は九時からです。",
        contrastJa: "楽しいです。／楽しかったです。",
        contrastVi:
          "楽しいです nói về hiện tại hay nói chung. 楽しかったです nói về việc đã qua, như ngày hôm nay.",
        pitfallVi:
          "Khi được hỏi 「どうでしたか」, đừng trả lời bằng hiện tại 「楽しいです」. Câu hỏi ở quá khứ thì đáp ở quá khứ."
      },
      "～から来ました": {
        structureJa: "［交通］で＋［場所］＋から来ました。　例：電車で横浜から来ました。",
        contrastJa: "うちから来ました。／うちに帰ります。",
        contrastVi: "から dùng cho nơi xuất phát, に dùng cho nơi về đến.",
        pitfallVi:
          "Hay lẫn 来ました với 帰りました: về nhà mình thì dùng 帰ります, không nói 「うちに来ます」 khi đang ở công ty."
      }
    },
    productionTasks: [
      {
        promptJa:
          "六時です。仕事は終わりました。先輩はまだ仕事をしています。挨拶して帰ってください。",
        promptVi: "6 giờ, bạn đã xong việc còn tiền bối vẫn đang làm. Hãy chào rồi ra về.",
        modelJa: "今日の仕事は終わりました。お先に失礼します。",
        modelVi: "Em xong việc hôm nay rồi ạ. Em xin phép về trước."
      },
      {
        promptJa: "今度は先輩が先に帰ります。先輩に挨拶してください。",
        promptVi: "Lần này tiền bối về trước. Hãy chào tiền bối.",
        modelJa: "お疲れ様でした。明日もよろしくお願いします。",
        modelVi: "Anh vất vả rồi ạ. Ngày mai cũng mong anh giúp đỡ."
      }
    ]
  },
  // Tanaka and Lan rehearse the five greetings of the week.
  "j5-w01-review": {
    dialogue: [
      turn(
        senior,
        "ランさん、挨拶の練習をしましょう。朝は何と言いますか。",
        "ランさん、あいさつのれんしゅうをしましょう。あさはなんといいますか。",
        "Lan này, mình luyện chào hỏi nhé. Buổi sáng thì nói gì?"
      ),
      turn(
        newHire,
        "「おはようございます」です。",
        "「おはようございます」です。",
        'Dạ, nói "Chào buổi sáng" ạ.'
      ),
      turn(
        senior,
        "はい。初めて会う人には、何と言いますか。",
        "はい。はじめてあうひとには、なんといいますか。",
        "Đúng rồi. Với người mới gặp lần đầu thì nói gì?"
      ),
      turn(
        newHire,
        "「初めまして、グエンです」と言います。",
        "「はじめまして、グエンです」といいます。",
        'Em nói "Rất hân hạnh, tôi là Nguyễn" ạ.'
      ),
      turn(
        senior,
        "いいですね。次に、国と部署を言ってください。",
        "いいですね。つぎに、くにとぶしょをいってください。",
        "Tốt. Tiếp theo, em nói tên nước và phòng ban đi."
      ),
      turn(
        newHire,
        "ベトナムから来ました。営業部の新入社員です。",
        "ベトナムからきました。えいぎょうぶのしんにゅうしゃいんです。",
        "Em đến từ Việt Nam. Em là nhân viên mới của phòng kinh doanh."
      ),
      turn(
        senior,
        "名前も部署もよくわかります。最後は何ですか。",
        "なまえもぶしょもよくわかります。さいごはなんですか。",
        "Tên và phòng ban đều rất rõ. Cuối cùng là gì?"
      ),
      turn(
        newHire,
        "「今日からよろしくお願いします」です。",
        "「きょうからよろしくおねがいします」です。",
        'Dạ, "Từ hôm nay mong mọi người giúp đỡ" ạ.'
      ),
      turn(
        senior,
        "上手ですね。では、帰る時は。",
        "じょうずですね。では、かえるときは。",
        "Giỏi lắm. Vậy khi ra về thì sao?"
      ),
      turn(
        newHire,
        "「お先に失礼します」です。田中さん、ありがとうございました。",
        "「おさきにしつれいします」です。たなかさん、ありがとうございました。",
        'Dạ, "Tôi xin phép về trước" ạ. Em cảm ơn anh Tanaka.'
      )
    ],
    vocabulary: {
      初めまして: {
        collocationJa: "初めましての挨拶",
        collocationVi: "lời chào khi mới gặp",
        exampleJa: "知らない人に「初めまして」と言いました。",
        exampleVi: 'Tôi đã nói "rất hân hạnh" với người chưa quen.'
      },
      新入社員: {
        collocationJa: "新入社員の練習",
        collocationVi: "buổi luyện tập của nhân viên mới",
        exampleJa: "新入社員は毎朝、挨拶の練習をします。",
        exampleVi: "Mỗi sáng, nhân viên mới luyện chào hỏi."
      },
      部署: {
        collocationJa: "部署と名前",
        collocationVi: "phòng ban và tên",
        exampleJa: "最初に部署、次に名前を言います。",
        exampleVi: "Đầu tiên nói phòng ban, sau đó nói tên."
      },
      名前: {
        collocationJa: "名前を覚える",
        collocationVi: "nhớ tên",
        exampleJa: "新しい人の名前を早く覚えたいです。",
        exampleVi: "Tôi muốn nhớ nhanh tên người mới."
      },
      今日: {
        collocationJa: "今日の練習",
        collocationVi: "buổi luyện tập hôm nay",
        exampleJa: "今日の練習は三十分です。",
        exampleVi: "Buổi luyện tập hôm nay kéo dài 30 phút."
      },
      よろしく: {
        collocationJa: "「よろしく」の使い方",
        collocationVi: "cách dùng よろしく",
        exampleJa: "挨拶の最後に「よろしくお願いします」と言います。",
        exampleVi: 'Cuối lời chào, ta nói "よろしくお願いします".'
      }
    },
    grammar: {
      "～です": {
        structureJa: "［A］は［B］です。　質問：［A］は何ですか。　例：わたしの部署は営業部です。",
        contrastJa: "「おはよう」です。／「おはよう」と言います。",
        contrastVi: "「…」です trả lời đó là câu gì. 「…」と言います mô tả mình sẽ nói câu gì.",
        pitfallVi:
          "Khi trả lời câu hỏi 「何ですか」, đừng chỉ nói mỗi từ khóa. Thêm です ở cuối thì câu mới lịch sự."
      },
      "～から来ました": {
        structureJa: "どこから来ましたか。→［国］＋から来ました。　例：フエから来ました。",
        contrastJa: "どこから来ましたか。／どこへ行きますか。",
        contrastVi: "Câu trước hỏi xuất thân. Câu sau hỏi nơi sắp đến.",
        pitfallVi:
          "Người Việt hay trả lời 「ベトナム人から来ました」. 人 chỉ người, còn から cần một nơi chốn: ベトナムから来ました."
      }
    },
    productionTasks: [
      {
        promptJa:
          "新しい部署の初日です。朝の挨拶から「よろしくお願いします」まで、全部言ってください。",
        promptVi:
          "Ngày đầu ở phòng mới, hãy nói trọn vẹn từ lời chào buổi sáng đến câu mong được giúp đỡ.",
        modelJa:
          "おはようございます。初めまして、ランです。ベトナムから来ました。どうぞよろしくお願いします。",
        modelVi:
          "Chào buổi sáng ạ. Rất hân hạnh, em là Lan. Em đến từ Việt Nam. Rất mong anh chị giúp đỡ ạ."
      },
      {
        promptJa: "友達も新入社員です。「帰る時、何と言いますか」と聞きました。教えてください。",
        promptVi:
          "Bạn của bạn cũng là nhân viên mới và hỏi khi ra về thì nói gì. Hãy chỉ cho bạn ấy.",
        modelJa: "先に帰る時は、「お先に失礼します」と言います。",
        modelVi: 'Khi về trước thì nói "Tôi xin phép về trước".'
      }
    ]
  },
  // In the break room before work: a whole first meeting, and Lan leaves first.
  "j5-w01-checkpoint": {
    dialogue: [
      turn(
        newHire,
        "おはようございます。ここ、いいですか。",
        "おはようございます。ここ、いいですか。",
        "Chào buổi sáng ạ. Em ngồi đây được không ạ?"
      ),
      turn(
        senior,
        "おはようございます。どうぞ。新しい方ですね。",
        "おはようございます。どうぞ。あたらしいかたですね。",
        "Chào buổi sáng. Mời em. Em là người mới nhỉ."
      ),
      turn(
        newHire,
        "はい。初めまして、グエンです。営業部の新入社員です。",
        "はい。はじめまして、グエンです。えいぎょうぶのしんにゅうしゃいんです。",
        "Vâng. Rất hân hạnh, em là Nguyễn, nhân viên mới của phòng kinh doanh."
      ),
      turn(
        senior,
        "総務部の木村です。日本語が上手ですね。お国はどちらですか。",
        "そうむぶのきむらです。にほんごがじょうずですね。おくにはどちらですか。",
        "Anh là Kimura ở phòng hành chính. Em giỏi tiếng Nhật nhỉ. Em là người nước nào?"
      ),
      turn(
        newHire,
        "ありがとうございます。ベトナムから来ました。",
        "ありがとうございます。ベトナムからきました。",
        "Em cảm ơn anh. Em đến từ Việt Nam."
      ),
      turn(
        senior,
        "そうですか。総務部にもベトナムの人がいます。名前はミンさんです。",
        "そうですか。そうむぶにもベトナムのひとがいます。なまえはミンさんです。",
        "Vậy à. Phòng hành chính cũng có một người Việt, tên là Minh."
      ),
      turn(
        newHire,
        "本当ですか。ミンさんにも挨拶したいです。",
        "ほんとうですか。ミンさんにもあいさつしたいです。",
        "Thật ạ? Em cũng muốn chào anh Minh."
      ),
      turn(
        senior,
        "いいですね。後で総務部に来てください。",
        "いいですね。あとでそうむぶにきてください。",
        "Hay đấy. Lát nữa em ghé phòng hành chính nhé."
      ),
      turn(
        newHire,
        "はい。今日からよろしくお願いします。九時から研修ですから、お先に失礼します。",
        "はい。きょうからよろしくおねがいします。くじからけんしゅうですから、おさきにしつれいします。",
        "Vâng. Từ hôm nay mong anh giúp đỡ ạ. 9 giờ em có buổi đào tạo nên em xin phép đi trước."
      ),
      turn(senior, "はい、頑張ってください。", "はい、がんばってください。", "Ừ, cố gắng nhé.")
    ],
    vocabulary: {
      初めまして: {
        collocationJa: "初めまして、総務部の木村です",
        collocationVi: "Rất hân hạnh, tôi là Kimura phòng hành chính",
        exampleJa: "休憩室で「初めまして」と挨拶しました。",
        exampleVi: "Tôi đã chào làm quen ở phòng nghỉ."
      },
      新入社員: {
        collocationJa: "営業部の新入社員",
        collocationVi: "nhân viên mới của phòng kinh doanh",
        exampleJa: "ミンさんは去年の新入社員です。",
        exampleVi: "Minh là nhân viên mới của năm ngoái."
      },
      部署: {
        collocationJa: "ほかの部署",
        collocationVi: "phòng ban khác",
        exampleJa: "木村さんとは部署が違います。",
        exampleVi: "Tôi và anh Kimura khác phòng."
      },
      名前: {
        collocationJa: "名前を聞く",
        collocationVi: "hỏi tên",
        exampleJa: "すみません、お名前は何ですか。",
        exampleVi: "Xin lỗi, anh tên là gì ạ?"
      },
      今日: {
        collocationJa: "今日の朝",
        collocationVi: "sáng nay",
        exampleJa: "今日、木村さんに初めて会いました。",
        exampleVi: "Hôm nay tôi gặp anh Kimura lần đầu."
      },
      よろしく: {
        collocationJa: "よろしくと伝える",
        collocationVi: "gửi lời chào",
        exampleJa: "ミンさんにもよろしく伝えてください。",
        exampleVi: "Nhờ anh gửi lời chào đến cả Minh nhé."
      }
    },
    grammar: {
      "～です": {
        structureJa: "［理由］ですから、～。　例：初日ですから、少し早く来ました。",
        contrastJa: "木村さんは総務部です。／木村さんは総務部にいます。",
        contrastVi:
          "Câu đầu nói anh Kimura thuộc phòng hành chính. Câu sau nói lúc này anh ấy đang ở đó.",
        pitfallVi:
          "Để phủ định, đừng nói 「営業部ですない」. Dạng đúng là 「営業部ではありません」."
      },
      "～から来ました": {
        structureJa: "［国］＋から来た＋［人］。　例：ベトナムから来た人です。",
        contrastJa: "ハノイから来ました。／ハノイで生まれました。",
        contrastVi: "Câu đầu nói từ đâu đến. Câu sau nói rõ nơi sinh, dùng で.",
        pitfallVi:
          "Người Việt hay dùng 「から」 cho cả nơi làm việc hiện tại. Nói phòng mình đang làm thì dùng 「総務部です」."
      }
    },
    productionTasks: [
      {
        promptJa: "休憩室で知らない先輩に会いました。挨拶して、名前、部署、国を言ってください。",
        promptVi:
          "Ở phòng nghỉ, bạn gặp một tiền bối chưa quen. Hãy chào, nói tên, phòng ban và nước của bạn.",
        modelJa:
          "おはようございます。初めまして、営業部のグエンです。ベトナムから来ました。よろしくお願いします。",
        modelVi:
          "Chào buổi sáng ạ. Rất hân hạnh, em là Nguyễn ở phòng kinh doanh. Em đến từ Việt Nam. Mong anh giúp đỡ ạ."
      },
      {
        promptJa: "九時から研修があります。先輩より先に休憩室を出ます。何と言いますか。",
        promptVi: "9 giờ bạn có buổi đào tạo nên rời phòng nghỉ trước tiền bối. Bạn nói gì?",
        modelJa: "九時から研修ですから、お先に失礼します。",
        modelVi: "9 giờ em có buổi đào tạo nên em xin phép đi trước ạ."
      }
    ]
  }
};
