import type { PilotLesson } from "./index.js";
import { turn, type PilotSpeaker } from "./turn.js";

// J3 j3-w01-l01 職場の距離感：今月から本件を担当しております。
// A transferred staff member takes over a project from her predecessor and
// confirms her role with her new section chief. Humble keigo toward the chief
// and the partner; Vietnamese gives the gist only.

const owner: PilotSpeaker = { speakerJa: "担当者", speakerVi: "Người phụ trách", voice: "female" };
const chief: PilotSpeaker = { speakerJa: "課長", speakerVi: "Trưởng ban", voice: "male" };

export const J3_PILOT: PilotLesson = {
  dialogue: [
    turn(
      owner,
      "課長、失礼します。今月から本件を担当しております、ファムです。",
      "かちょう、しつれいします。こんげつからほんけんをたんとうしております、ファムです。",
      "Phạm, phụ trách từ tháng này."
    ),
    turn(
      chief,
      "ああ、ファムさん。経理部から異動してきたんですね。",
      "ああ、ファムさん。けいりぶからいどうしてきたんですね。",
      "Từ kế toán sang nhỉ."
    ),
    turn(
      owner,
      "はい。前任者の佐藤さんから、先週引き継ぎを受けました。",
      "はい。ぜんにんしゃのさとうさんから、せんしゅうひきつぎをうけました。",
      "Đã nhận bàn giao."
    ),
    turn(
      chief,
      "佐藤さんは大阪支社に移りましたが、メールなら連絡がつきますよ。",
      "さとうさんはおおさかししゃにうつりましたが、メールなられんらくがつきますよ。",
      "Vẫn mail được."
    ),
    turn(
      owner,
      "ありがとうございます。それで、私の役割を確認させていただきたいのですが。",
      "ありがとうございます。それで、わたしのやくわりをかくにんさせていただきたいのですが。",
      "Xin xác nhận vai trò."
    ),
    turn(
      chief,
      "協力会社との窓口をお願いします。仕様の変更は、必ず私に相談してください。",
      "きょうりょくがいしゃとのまどぐちをおねがいします。しようのへんこうは、かならずわたしにそうだんしてください。",
      "Hãy làm đầu mối với đối tác. Đổi thông số phải hỏi tôi trước."
    ),
    turn(
      owner,
      "承知しました。協力会社への定例の連絡は、週に一度まとめて行うことになっております。",
      "しょうちしました。きょうりょくがいしゃへのていれいのれんらくは、しゅうにいちどまとめておこなうことになっております。",
      "Theo quy định, mỗi tuần tổng hợp và báo đối tác một lần."
    ),
    turn(
      chief,
      "そうでしたね。急ぎの件だけは、その日のうちに連絡してください。",
      "そうでしたね。いそぎのけんだけは、そのひのうちにれんらくしてください。",
      "Gấp thì báo trong ngày."
    ),
    turn(
      owner,
      "かしこまりました。先方にも、私が新しい窓口になったとご連絡いたします。",
      "かしこまりました。せんぽうにも、わたしがあたらしいまどぐちになったとごれんらくいたします。",
      "Tôi sẽ báo đối tác rằng tôi là đầu mối mới."
    ),
    turn(
      chief,
      "よろしく頼みます。分からないことは遠慮なく聞いてください。",
      "よろしくたのみます。わからないことはえんりょなくきいてください。",
      "Cứ hỏi."
    )
  ],
  vocabulary: {
    異動: {
      collocationJa: "人事異動／～へ異動する",
      collocationVi: "điều chuyển nhân sự",
      exampleJa: "四月の人事異動で、経理部から企画部に移りました。",
      exampleVi: "sang phòng kế hoạch"
    },
    役割: {
      collocationJa: "役割を果たす／役割分担",
      collocationVi: "làm tròn vai trò / phân vai",
      exampleJa: "会議の前に、司会や記録など各自の役割分担を決めておきましょう。",
      exampleVi: "phân vai trước họp"
    },
    前任者: {
      collocationJa: "前任者から引き継ぐ",
      collocationVi: "nhận lại từ người tiền nhiệm",
      exampleJa: "これまでの詳しい経緯につきましては、前任者に確認のうえご連絡いたします。",
      exampleVi: "hỏi người trước"
    },
    引き継ぎ: {
      collocationJa: "引き継ぎ資料／引き継ぎを受ける",
      collocationVi: "tài liệu bàn giao",
      exampleJa: "引き継ぎ資料は共有フォルダにございますので、ご確認ください。",
      exampleVi: "ở thư mục chung"
    },
    窓口: {
      collocationJa: "窓口になる／問い合わせ窓口",
      collocationVi: "làm đầu mối",
      exampleJa: "今後は私が御社との窓口となりますので、何なりとお申し付けください。",
      exampleVi: "tôi là đầu mối"
    },
    協力会社: {
      collocationJa: "協力会社に依頼する",
      collocationVi: "nhờ đối tác",
      exampleJa: "部品の製造は、長年取引のある協力会社に依頼しております。",
      exampleVi: "đối tác sản xuất"
    }
  },
  grammar: {
    "～を担当しております": {
      structureJa:
        "［業務・案件］＋を担当しております。（「担当しています」の丁重な言い方）　例：営業部で東日本エリアを担当しております。",
      contrastJa: "本件を担当しております。／本件を担当していらっしゃいます。",
      contrastVi: "おります khiêm nhường (mình); いらっしゃる tôn kính (người khác).",
      pitfallVi:
        "Không dùng いらっしゃる cho bản thân. Khi lần đầu giới thiệu với đối tác, nên nói rõ 「本件を担当しております」."
    },
    "～ことになっております": {
      structureJa:
        "動詞辞書形＋ことになっております。（規則・取り決めを丁寧に伝える）　例：見積もりは三社から取ることになっております。",
      contrastJa: "週に一度連絡することになっております。／週に一度連絡することにしております。",
      contrastVi: "Quy định chung, khác thói quen tự chọn (ことにしている).",
      pitfallVi: "Lạm dụng để từ chối: như né trách nhiệm."
    }
  },
  productionTasks: [
    {
      promptJa: "協力会社に電話をかけ、自分が新しい担当者になったことを伝えてください。",
      promptVi: "Báo đối tác: bạn phụ trách mới.",
      modelJa:
        "いつもお世話になっております。今月から本件を担当しております、ファムと申します。前任の佐藤から引き継ぎを受けました。",
      modelVi: "Phạm phụ trách mới, nhận từ Sato."
    },
    {
      promptJa:
        "仕様変更の依頼はすべてあなたが受け付ける決まりです。協力会社から開発チームに直接依頼したいと言われました。社内の決まりを伝えてください。",
      promptVi:
        "Mọi yêu cầu đổi thông số đều qua bạn. Đối tác muốn nhờ thẳng đội kỹ thuật. Nêu quy định.",
      modelJa:
        "恐れ入りますが、仕様変更のご依頼は、すべて私どもが窓口となって承ることになっております。内容を伺ったうえで、上司に確認いたします。",
      modelVi: "Mọi yêu cầu đều qua chúng tôi; tôi sẽ hỏi cấp trên."
    }
  ]
};
