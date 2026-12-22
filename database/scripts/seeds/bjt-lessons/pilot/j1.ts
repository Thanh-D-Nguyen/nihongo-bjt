import type { PilotLesson } from "./index.js";
import { turn, type PilotSpeaker } from "./turn.js";

// J1 j1-w01-l01 権限と心理的安全性：悪い情報ほど早く共有してください。
// A newly appointed deputy department head sets a bad-news-first rule with an
// experienced section chief and delegates authority to him. Abstract
// management Japanese; the Vietnamese only names the nuance of each turn.

const deputy: PilotSpeaker = { speakerJa: "部長代理", speakerVi: "Phó phòng", voice: "female" };
const chief: PilotSpeaker = { speakerJa: "課長", speakerVi: "Trưởng ban", voice: "male" };

export const J1_PILOT: PilotLesson = {
  dialogue: [
    turn(
      deputy,
      "着任早々ですが、皆さんに一つだけお願いがあります。悪い情報ほど、できるだけ早く共有してください。",
      "ちゃくにんそうそうですが、みなさんにひとつだけおねがいがあります。わるいじょうほうほど、できるだけはやくきょうゆうしてください。",
      "Báo sớm."
    ),
    turn(
      chief,
      "承知しました。ただ、これまでは結論が固まるまで上には報告しない、という雰囲気がありまして。",
      "しょうちしました。ただ、これまではけつろんがかたまるまでうえにはほうこくしない、というふんいきがありまして。",
      "Chờ kết luận."
    ),
    turn(
      deputy,
      "まさにそこを変えたいんです。報告した人が責められる職場では、皆が萎縮して、問題が表に出なくなりますから。",
      "まさにそこをかえたいんです。ほうこくしたひとがせめられるしょくばでは、みんながいしゅくして、もんだいがおもてにでなくなりますから。",
      "Sợ bị trách."
    ),
    turn(
      chief,
      "おっしゃる通りです。心理的安全性が確保されていなければ、現場からの異論も上がってこないでしょう。",
      "おっしゃるとおりです。しんりてきあんぜんせいがかくほされていなければ、げんばからのいろんもあがってこないでしょう。",
      "Đồng tình."
    ),
    turn(
      deputy,
      "ええ。ですから、私の方針に対しても、建設的な異論であれば遠慮なく出してください。",
      "ええ。ですから、わたしのほうしんにたいしても、けんせつてきないろんであればえんりょなくだしてください。",
      "Mời phản biện."
    ),
    turn(
      chief,
      "ありがたいお言葉です。では、日々の判断の権限は、どこまで現場に委ねていただけるのでしょうか。",
      "ありがたいおことばです。では、ひびのはんだんのけんげんは、どこまでげんばにゆだねていただけるのでしょうか。",
      "Hỏi quyền."
    ),
    turn(
      deputy,
      "五百万円までの案件は、課長に権限委譲します。その代わり、結果についての説明責任は課長に持っていただきます。",
      "ごひゃくまんえんまでのあんけんは、かちょうにけんげんいじょうします。そのかわり、けっかについてのせつめいせきにんはかちょうにもっていただきます。",
      "Giao quyền."
    ),
    turn(
      chief,
      "承知いたしました。私自身も、部下の失敗を一緒に背負うことを厭わない覚悟で臨みます。",
      "しょうちいたしました。わたしじしんも、ぶかのしっぱいをいっしょにせおうことをいとわないかくごでのぞみます。",
      "Gánh cùng."
    ),
    turn(
      deputy,
      "心強いです。もちろん、問題が起きないに越したことはないけれど、隠されて後で大きくなるよりはずっといいんです。",
      "こころづよいです。もちろん、もんだいがおきないにこしたことはないけれど、かくされてあとでおおきくなるよりはずっといいんです。",
      "Giấu mới tệ."
    ),
    turn(
      chief,
      "では、来週の定例会議から、悪い知らせを最初に報告する形に改めます。",
      "では、らいしゅうのていれいかいぎから、わるいしらせをさいしょにほうこくするかたちにあらためます。",
      "Đổi cách họp."
    )
  ],
  vocabulary: {
    心理的安全性: {
      collocationJa: "心理的安全性を高める／心理的安全性が損なわれる",
      collocationVi: "tăng an toàn",
      exampleJa: "心理的安全性の高いチームほど、失敗の報告が早く上がってくる。",
      exampleVi: "báo lỗi sớm"
    },
    権限委譲: {
      collocationJa: "現場への権限委譲を進める",
      collocationVi: "giao quyền",
      exampleJa: "権限委譲を進めた結果、承認待ちの時間がほぼ半分になった。",
      exampleVi: "duyệt nhanh"
    },
    異論: {
      collocationJa: "異論を唱える／異論はない",
      collocationVi: "phản đối",
      exampleJa: "この方針に異論のある方は、会議の場で遠慮なくおっしゃってください。",
      exampleVi: "cứ nói"
    },
    説明責任: {
      collocationJa: "説明責任を果たす／説明責任を問われる",
      collocationVi: "giải trình",
      exampleJa: "予算を預かる以上、株主に対する説明責任を果たさなければならない。",
      exampleVi: "cổ đông"
    },
    萎縮: {
      collocationJa: "萎縮してしまう／萎縮させる",
      collocationVi: "rụt rè",
      exampleJa: "頭ごなしに叱ってばかりいると、若手が萎縮して意見を言わなくなる。",
      exampleVi: "bị mắng"
    },
    建設的: {
      collocationJa: "建設的な意見／建設的な議論を重ねる",
      collocationVi: "xây dựng",
      exampleJa: "批判するだけでなく、建設的な代案もあわせて示してほしい。",
      exampleVi: "có phương án"
    }
  },
  grammar: {
    "～を厭わない": {
      structureJa:
        "［名詞／動詞辞書形＋こと］＋を厭わない（書き言葉・決意の表明）　例：顧客のためなら、休日の対応も厭わない。／成功のためには、多少の回り道も厭わない。",
      contrastJa:
        "苦労を厭わない。（自ら進んで引き受ける）／苦労を気にしない。（そもそも意に介さない）",
      contrastVi: "chủ động gánh",
      pitfallVi: "việc dễ: sai"
    },
    "～に越したことはない": {
      structureJa:
        "［動詞辞書形・ない形／い形容詞／名詞］＋に越したことはない　例：準備は早いに越したことはない。／費用は安いに越したことはないが、品質が最優先だ。",
      contrastJa: "早いに越したことはない。（望ましい）／早くなければならない。（義務）",
      contrastVi: "không bắt buộc",
      pitfallVi: "không phải lệnh"
    }
  },
  productionTasks: [
    {
      promptJa:
        "着任した部署の会議で、悪い情報を早く共有してほしいという方針と、その理由を述べてください。",
      promptVi: "chính sách",
      modelJa:
        "悪い情報ほど早く共有してください。報告した人を責めることはしません。問題が起きないに越したことはありませんが、隠されて対応が遅れることのほうが、はるかに大きな損失です。",
      modelVi: "không trách"
    },
    {
      promptJa: "部下に権限を委譲する際、任せる範囲と求める責任を伝えてください。",
      promptVi: "giao quyền",
      modelJa:
        "今後、五百万円以下の案件はあなたの判断で進めてください。その代わり、判断の根拠は説明できるようにしておいてください。必要であれば、私も責任を負うことを厭いません。",
      modelVi: "có giải trình"
    }
  ]
};
