import type { PilotLesson } from "./index.js";
import { turn, type PilotSpeaker } from "./turn.js";

// J2 j2-w01-l01 部門間の立場調整：全体調整は私が担います。
// A new project leader explains the cross-department set-up to the head of
// development: who coordinates, who decides on technology, how changes are
// approved. Formal business register; the Vietnamese is a short gist.

const leader: PilotSpeaker = {
  speakerJa: "プロジェクトリーダー",
  speakerVi: "Trưởng dự án",
  voice: "male"
};
const head: PilotSpeaker = { speakerJa: "開発部長", speakerVi: "Trưởng phòng", voice: "female" };

export const J2_PILOT: PilotLesson = {
  dialogue: [
    turn(
      leader,
      "部長、本日はお時間をいただきありがとうございます。新プロジェクトの推進体制についてご説明いたします。",
      "ぶちょう、ほんじつはおじかんをいただきありがとうございます。しんプロジェクトのすいしんたいせいについてごせつめいいたします。",
      "Trình bày cơ cấu."
    ),
    turn(
      head,
      "ええ、お願いします。今回は部門横断の案件ですから、役割をはっきりさせておきたいですね。",
      "ええ、おねがいします。こんかいはぶもんおうだんのあんけんですから、やくわりをはっきりさせておきたいですね。",
      "Cần rõ vai."
    ),
    turn(
      leader,
      "はい。私が全体の調整役を担います。各部門の進捗とリスクは、私が一元的に管理いたします。",
      "はい。わたしがぜんたいのちょうせいやくをにないます。かくぶもんのしんちょくとリスクは、わたしがいちげんてきにかんりいたします。",
      "Tôi điều phối."
    ),
    turn(
      head,
      "技術面の意思決定は、どの部門が行うことになりますか。",
      "ぎじゅつめんのいしけっていは、どのぶもんがおこなうことになりますか。",
      "Ai quyết kỹ thuật?"
    ),
    turn(
      leader,
      "技術面の意思決定の権限は、開発部にお任せしたいと考えております。",
      "ぎじゅつめんのいしけっていのけんげんは、かいはつぶにおまかせしたいとかんがえております。",
      "Tôi đề xuất giao quyền quyết định kỹ thuật cho phòng phát triển."
    ),
    turn(
      head,
      "それなら安心です。ただ、仕様変更の承認はどのように進めますか。",
      "それならあんしんです。ただ、しようへんこうのしょうにんはどのようにすすめますか。",
      "Còn duyệt thay đổi?"
    ),
    turn(
      leader,
      "週次の定例会議において、各部門の責任者と合意したうえで承認する形を想定しております。",
      "しゅうじのていれいかいぎにおいて、かくぶもんのせきにんしゃとごういしたうえでしょうにんするかたちをそうていしております。",
      "Dự kiến duyệt tại cuộc họp hằng tuần, sau khi các trưởng bộ phận thống nhất."
    ),
    turn(
      head,
      "責任範囲が重なる部分については、あらかじめ文書で明確にしておいてください。",
      "せきにんはんいがかさなるぶぶんについては、あらかじめぶんしょでめいかくにしておいてください。",
      "Hãy ghi rõ trước phần trách nhiệm chồng chéo."
    ),
    turn(
      leader,
      "承知いたしました。来週までに責任範囲の一覧を作成し、ご確認いただけるようにいたします。",
      "しょうちいたしました。らいしゅうまでにせきにんはんいのいちらんをさくせいし、ごかくにんいただけるようにいたします。",
      "Tuần sau có bảng."
    ),
    turn(
      head,
      "わかりました。開発部としても、全面的に協力します。",
      "わかりました。かいはつぶとしても、ぜんめんてきにきょうりょくします。",
      "Sẽ hợp tác."
    )
  ],
  vocabulary: {
    推進体制: {
      collocationJa: "推進体制を整える／推進体制を見直す",
      collocationVi: "dựng cơ cấu",
      exampleJa: "全社でデジタル化を進めるため、各部門の代表を集めた推進体制を整えた。",
      exampleVi: "cơ cấu số hóa"
    },
    権限: {
      collocationJa: "権限を与える／権限の範囲内で判断する",
      collocationVi: "trao quyền",
      exampleJa: "この金額であれば、課長の権限で決裁できることになっている。",
      exampleVi: "Mức này thuộc thẩm quyền phê duyệt của trưởng ban."
    },
    責任範囲: {
      collocationJa: "責任範囲を明確にする",
      collocationVi: "rõ trách nhiệm",
      exampleJa: "契約書には、障害が起きた場合の双方の責任範囲が明記されている。",
      exampleVi: "hợp đồng ghi rõ"
    },
    部門横断: {
      collocationJa: "部門横断のプロジェクト／部門横断で取り組む",
      collocationVi: "liên phòng",
      exampleJa: "部門横断のチームを作り、顧客対応の流れを一から見直した。",
      exampleVi: "rà quy trình"
    },
    意思決定: {
      collocationJa: "意思決定を早める／意思決定の過程",
      collocationVi: "quyết nhanh",
      exampleJa: "現場に権限を移したことで、意思決定にかかる時間が大幅に短くなった。",
      exampleVi: "quyết nhanh hơn"
    },
    調整役: {
      collocationJa: "調整役を務める／調整役に徹する",
      collocationVi: "điều phối",
      exampleJa: "営業部と開発部の間に立ち、要望をまとめる調整役を務めている。",
      exampleVi: "điều phối hai phòng"
    }
  },
  grammar: {
    "～を担う": {
      structureJa:
        "［役割・責任］＋を担う（書き言葉・改まった話し言葉）　意味：重要な役割や責任を自分の仕事として引き受ける。　例：次世代の育成を担う。",
      contrastJa: "調整役を担います。（責任を負う）／調整を手伝います。（補助する）",
      contrastVi: "gánh chính, khác phụ giúp",
      pitfallVi: "việc nhỏ: phóng đại"
    },
    "～において": {
      structureJa:
        "［場所・場面・分野］＋において／～における＋名詞（「で」の改まった形）　意味：会議・文書・式典など改まった場面で、場所や分野を示す。　例：本会議における決定事項。",
      contrastJa: "定例会議において承認する。（文書・式辞）／定例会議で承認する。（会話）",
      contrastVi: "văn viết, trang trọng",
      pitfallVi: "chuyện thường: cứng"
    }
  },
  productionTasks: [
    {
      promptJa:
        "他部門の部長に、新プロジェクトでの自分の役割と、各部門に任せる判断を説明してください。",
      promptVi: "vai trò, quyền giao",
      modelJa:
        "私が全体の調整役を担います。技術面の意思決定は開発部に、価格の判断は営業部にお任せし、その結果を私が一元的に管理いたします。",
      modelVi: "tôi điều phối, giao quyền"
    },
    {
      promptJa:
        "責任範囲が重なり、二つの部門が同じ作業をしていました。定例会議で改善策を提案してください。",
      promptVi: "đề xuất sửa",
      modelJa:
        "本プロジェクトにおいて、二つの部門が同じ作業を行っていることが確認されました。来週までに責任範囲の一覧を作成し、各部門の合意を得たうえで運用したいと考えております。",
      modelVi: "lập bảng, xin đồng thuận"
    }
  ]
};
