import type { PilotLesson } from "./index.js";
import { turn, type PilotSpeaker } from "./turn.js";

// J4 j4-w01-l01 配属後の関係づくり：営業部に配属されました。
// A young employee, newly assigned to sales, talks with his chief (主任) about
// his past work and who will train him. Plain polite form; short full Vietnamese.

const junior: PilotSpeaker = { speakerJa: "若手社員", speakerVi: "Nhân viên trẻ", voice: "male" };
const chief: PilotSpeaker = { speakerJa: "主任", speakerVi: "Trưởng nhóm", voice: "female" };

export const J4_PILOT: PilotLesson = {
  dialogue: [
    turn(
      junior,
      "主任、おはようございます。今日から営業部に配属されたホアンです。よろしくお願いします。",
      "しゅにん、おはようございます。きょうからえいぎょうぶにはいぞくされたホアンです。よろしくおねがいします。",
      "Chào chị buổi sáng. Em là Hoàng, từ hôm nay được phân về phòng kinh doanh. Mong chị giúp đỡ ạ."
    ),
    turn(
      chief,
      "ホアンさん、よろしく。主任の佐藤です。前はどんな業務をしていましたか。",
      "ホアンさん、よろしく。しゅにんのさとうです。まえはどんなぎょうむをしていましたか。",
      "Chào Hoàng, chị là Sato, trưởng nhóm. Trước đây em làm công việc gì?"
    ),
    turn(
      junior,
      "前の会社では事務を担当していました。営業の経験はあまりありません。",
      "まえのかいしゃではじむをたんとうしていました。えいぎょうのけいけんはあまりありません。",
      "Ở công ty cũ em làm hành chính, ít kinh nghiệm kinh doanh."
    ),
    turn(
      chief,
      "そうですか。お客様と話したことはありますか。",
      "そうですか。おきゃくさまとはなしたことはありますか。",
      "Em từng nói chuyện với khách chưa?"
    ),
    turn(
      junior,
      "はい、電話でお客様の質問に答えたことがあります。",
      "はい、でんわでおきゃくさまのしつもんにこたえたことがあります。",
      "Dạ, em từng trả lời khách qua điện thoại."
    ),
    turn(
      chief,
      "それはいい経験ですね。最初の一か月は、私が指導することになりました。",
      "それはいいけいけんですね。さいしょのいっかげつは、わたしがしどうすることになりました。",
      "Tốt đấy. Tháng đầu chị được giao hướng dẫn em."
    ),
    turn(
      junior,
      "ありがとうございます。早く仕事に慣れるように頑張ります。",
      "ありがとうございます。はやくしごとになれるようにがんばります。",
      "Cảm ơn chị. Em sẽ cố sớm quen việc."
    ),
    turn(
      chief,
      "来週からは、私と一緒に山田商事を担当してもらいます。",
      "らいしゅうからは、わたしといっしょにやまだしょうじをたんとうしてもらいます。",
      "Từ tuần sau em cùng chị phụ trách công ty Yamada."
    ),
    turn(
      junior,
      "分かりました。分からないことがあったら、質問してもいいですか。",
      "わかりました。わからないことがあったら、しつもんしてもいいですか。",
      "Em hiểu. Có gì chưa rõ em hỏi chị được không?"
    ),
    turn(
      chief,
      "もちろんです。何でも聞いてください。",
      "もちろんです。なんでもきいてください。",
      "Tất nhiên, cứ hỏi nhé."
    )
  ],
  vocabulary: {
    配属: {
      collocationJa: "営業部に配属される",
      collocationVi: "được phân về phòng kinh doanh",
      exampleJa: "四月に東京支社へ配属されました。",
      exampleVi: "Tháng tư tôi được phân về chi nhánh Tokyo."
    },
    経験: {
      collocationJa: "経験がある／経験を積む",
      collocationVi: "có / tích lũy kinh nghiệm",
      exampleJa: "海外で働いた経験があります。",
      exampleVi: "Tôi từng làm ở nước ngoài."
    },
    担当: {
      collocationJa: "～を担当する／担当者",
      collocationVi: "phụ trách / người phụ trách",
      exampleJa: "この地域は私が担当しています。",
      exampleVi: "Khu vực này do tôi phụ trách."
    },
    業務: {
      collocationJa: "業務内容／日常業務",
      collocationVi: "nội dung / việc hằng ngày",
      exampleJa: "まず業務の流れを覚えてください。",
      exampleVi: "Trước hết hãy nắm quy trình làm việc."
    },
    指導: {
      collocationJa: "指導を受ける",
      collocationVi: "được hướng dẫn",
      exampleJa: "先輩の指導を受けながら仕事を覚えます。",
      exampleVi: "Tôi học việc dưới sự hướng dẫn của tiền bối."
    },
    慣れる: {
      collocationJa: "仕事に慣れる",
      collocationVi: "quen việc",
      exampleJa: "新しい職場にはもう慣れましたか。",
      exampleVi: "Đã quen chỗ làm mới chưa?"
    }
  },
  grammar: {
    "～たことがあります": {
      structureJa:
        "動詞た形＋ことがあります。　否定：～たことがありません。　例：大阪に出張したことがあります。　昨日の出来事を伝えるときは「昨日、大阪に出張しました」。",
      contrastJa: "電話で答えたことがあります。／電話で答えることがあります。",
      contrastVi: "た形 + ことがある: đã từng; 辞書形 + ことがある: thỉnh thoảng có làm.",
      pitfallVi:
        "Khi kể việc cụ thể đã làm hôm qua, dùng 「昨日行きました」. Khi nói về trải nghiệm, dùng 「行ったことがあります」."
    },
    "～ことになりました": {
      structureJa:
        "動詞辞書形・ない形＋ことになりました。　例：来月から名古屋に転勤することになりました。　誰が決めたかよりも、決まった内容に焦点を当てる。",
      contrastJa: "私が指導することになりました。／私が指導することにしました。",
      contrastVi:
        "ことになった diễn tả việc đã được quyết định hoặc sắp xếp. ことにした nhấn mạnh quyết định của chính người nói.",
      pitfallVi: "Dùng ことにしました khi công ty phân công nghe như tự ý quyết định."
    }
  },
  productionTasks: [
    {
      promptJa: "配属初日です。主任に、前の仕事と経験を短く説明してください。",
      promptVi: "Ngày đầu về phòng: kể ngắn công việc cũ và kinh nghiệm.",
      modelJa: "前の会社では事務を担当していました。電話でお客様の質問に答えたことがあります。",
      modelVi: "Tôi từng làm hành chính, trả lời khách qua điện thoại."
    },
    {
      promptJa: "来月から新しいお客様を担当することが決まりました。チームに報告してください。",
      promptVi: "Đã quyết định tháng sau bạn phụ trách khách mới. Báo cho nhóm.",
      modelJa:
        "来月から山田商事を担当することになりました。慣れるまでご指導をよろしくお願いします。",
      modelVi: "Tháng sau tôi phụ trách Yamada, mong được chỉ bảo."
    }
  ]
};
