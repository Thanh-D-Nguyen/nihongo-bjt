import type { PilotLesson } from "./index.js";
import { turn, type PilotSpeaker } from "./turn.js";

// J5 j5-w01-l01 職場の挨拶：おはようございます。
// A new employee greets a senior colleague of the same department on her first
// morning. Short です・ます sentences; full Vietnamese translation.

const newHire: PilotSpeaker = {
  speakerJa: "新入社員",
  speakerVi: "Nhân viên mới",
  voice: "female"
};
const senior: PilotSpeaker = { speakerJa: "先輩", speakerVi: "Tiền bối", voice: "male" };

export const J5_PILOT: PilotLesson = {
  dialogue: [
    turn(newHire, "おはようございます。", "おはようございます。", "Chào buổi sáng ạ."),
    turn(
      senior,
      "おはようございます。新入社員の方ですか。",
      "おはようございます。しんにゅうしゃいんのかたですか。",
      "Chào buổi sáng. Bạn là nhân viên mới à?"
    ),
    turn(
      newHire,
      "はい、今日からこの部署で働きます。初めまして。グエンです。",
      "はい、きょうからこのぶしょではたらきます。はじめまして。グエンです。",
      "Vâng, từ hôm nay em làm ở phòng này. Rất hân hạnh, em là Nguyễn."
    ),
    turn(
      senior,
      "初めまして。田中です。すみません、お名前をもう一度お願いします。",
      "はじめまして。たなかです。すみません、おなまえをもういちどおねがいします。",
      "Rất hân hạnh, anh là Tanaka. Xin lỗi, em nói lại tên giúp anh nhé."
    ),
    turn(
      newHire,
      "グエン・ティ・ランです。ランと呼んでください。",
      "グエン・ティ・ランです。ランとよんでください。",
      "Em là Nguyễn Thị Lan. Anh cứ gọi em là Lan ạ."
    ),
    turn(
      senior,
      "ランさんですね。どこから来ましたか。",
      "ランさんですね。どこからきましたか。",
      "Tên em là Lan nhỉ. Em đến từ đâu vậy?"
    ),
    turn(
      newHire,
      "ベトナムのハノイから来ました。",
      "ベトナムのハノイからきました。",
      "Em đến từ Hà Nội, Việt Nam."
    ),
    turn(
      senior,
      "そうですか。わたしも営業部です。同じ部署ですね。",
      "そうですか。わたしもえいぎょうぶです。おなじぶしょですね。",
      "Vậy à. Anh cũng ở phòng kinh doanh. Chúng ta cùng phòng nhỉ."
    ),
    turn(
      newHire,
      "はい。今日からよろしくお願いします。",
      "はい。きょうからよろしくおねがいします。",
      "Vâng. Từ hôm nay mong anh giúp đỡ ạ."
    ),
    turn(
      senior,
      "こちらこそ、よろしくお願いします。",
      "こちらこそ、よろしくおねがいします。",
      "Anh cũng vậy, mong được làm việc cùng em."
    )
  ],
  vocabulary: {
    初めまして: {
      collocationJa: "初めまして、グエンです",
      collocationVi: "Rất hân hạnh, tôi là Nguyễn",
      exampleJa: "初めまして。新入社員のグエンです。",
      exampleVi: "Rất hân hạnh. Tôi là Nguyễn, nhân viên mới."
    },
    新入社員: {
      collocationJa: "新入社員の研修",
      collocationVi: "khóa đào tạo nhân viên mới",
      exampleJa: "今年の新入社員は三人です。",
      exampleVi: "Năm nay có ba nhân viên mới."
    },
    部署: {
      collocationJa: "同じ部署の人",
      collocationVi: "người cùng phòng ban",
      exampleJa: "わたしの部署は三階です。",
      exampleVi: "Phòng của tôi ở tầng ba."
    },
    名前: {
      collocationJa: "名前を書く",
      collocationVi: "viết tên",
      exampleJa: "ここに名前を書いてください。",
      exampleVi: "Hãy viết tên vào đây."
    },
    今日: {
      collocationJa: "今日の会議",
      collocationVi: "cuộc họp hôm nay",
      exampleJa: "今日は月曜日です。",
      exampleVi: "Hôm nay là thứ Hai."
    },
    よろしく: {
      collocationJa: "よろしくお願いします",
      collocationVi: "mong được giúp đỡ",
      exampleJa: "これからよろしくお願いします。",
      exampleVi: "Từ nay mong anh chị giúp đỡ."
    }
  },
  grammar: {
    "～です": {
      structureJa: "［名前・名詞］＋です。　否定：［名詞］＋ではありません。　例：田中です。",
      contrastJa: "グエンです。／グエンだ。",
      contrastVi:
        "です là thể lịch sự, dùng khi tự giới thiệu ở công ty; だ là thể thường, không dùng với người mới gặp.",
      pitfallVi:
        "Người Việt hay bỏ です (chỉ nói 「グエン。」) hoặc thêm さん cho chính mình: 「グエンさんです」 là sai."
    },
    "～から来ました": {
      structureJa:
        "［国・町］＋から来ました。　質問：どこから来ましたか。　例：ハノイから来ました。",
      contrastJa: "ベトナムから来ました。／ベトナム人です。",
      contrastVi: "～から来ました cho biết mình đến từ đâu. ～人です cho biết quốc tịch.",
      pitfallVi: "Hay nhầm trợ từ: 「ベトナムに来ました」 nghĩa là đã đến Việt Nam, ngược hẳn ý."
    }
  },
  productionTasks: [
    {
      promptJa: "初日の朝です。部署の先輩に挨拶して、名前と出身を言ってください。",
      promptVi:
        "Sáng ngày đầu đi làm, hãy chào tiền bối cùng phòng, giới thiệu tên và cho biết bạn đến từ đâu.",
      modelJa:
        "おはようございます。初めまして、グエンです。ベトナムから来ました。今日からよろしくお願いします。",
      modelVi:
        "Chào buổi sáng ạ. Rất hân hạnh được làm quen, em là Nguyễn. Em đến từ Việt Nam. Từ hôm nay mong anh chị giúp đỡ ạ."
    },
    {
      promptJa: "先輩が「もう一度お願いします」と言いました。ゆっくり名前を言ってください。",
      promptVi: "Tiền bối nhờ bạn nói lại. Hãy nói chậm tên của bạn.",
      modelJa: "すみません。グエン・ティ・ランです。ランと呼んでください。",
      modelVi: "Em xin lỗi anh. Em là Nguyễn Thị Lan. Anh cứ gọi em là Lan ạ."
    }
  ]
};
