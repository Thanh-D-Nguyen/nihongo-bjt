import type { PilotLesson } from "./index.js";
import { turn, type PilotSpeaker } from "./turn.js";

// J1 j1-w01-l01 権限と心理的安全性：悪い情報ほど早く共有してください。
// A newly appointed deputy department head sets a bad-news-first rule with an
// experienced section chief and delegates authority to him. Abstract
// management Japanese; the Vietnamese only names the nuance of each turn.

const deputy: PilotSpeaker = { speakerJa: "部長代理", speakerVi: "Phó phòng", voice: "female" };
const chief: PilotSpeaker = { speakerJa: "課長", speakerVi: "Trưởng ban", voice: "male" };

export const J1_PILOT: PilotLesson = {
  // The dialogue is between 部長代理 and 課長, so the generated examples and
  // assessment prompts of this lesson address 課長, not the level default
  // 執行役員 (review WEB-648 P2-09). Other J1 lessons keep 執行役員.
  counterpart: { ja: "課長", vi: "Trưởng ban" },
  dialogue: [
    turn(
      deputy,
      "着任早々ですが、皆さんに一つだけお願いがあります。悪い情報ほど、できるだけ早く共有してください。",
      "ちゃくにんそうそうですが、みなさんにひとつだけおねがいがあります。わるいじょうほうほど、できるだけはやくきょうゆうしてください。",
      "Tin càng xấu càng phải báo sớm."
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
      "Thiếu an toàn tâm lý, cấp dưới khó phản biện."
    ),
    turn(
      deputy,
      "ええ。ですから、私の方針に対しても、建設的な異論であれば遠慮なく出してください。次に、権限委譲の話に移りましょう。",
      "ええ。ですから、わたしのほうしんにたいしても、けんせつてきないろんであればえんりょなくだしてください。つぎに、けんげんいじょうのはなしにうつりましょう。",
      "Mời phản biện."
    ),
    turn(
      chief,
      "ありがたいお言葉です。では、日々の業務について、どこまで現場の判断に委ねていただけるのでしょうか。",
      "ありがたいおことばです。では、ひびのぎょうむについて、どこまでげんばのはんだんにゆだねていただけるのでしょうか。",
      "Được tự quyết đến đâu?"
    ),
    turn(
      deputy,
      "五百万円以下の案件については、課長に決裁権限を委譲します。その代わり、結果については課長に説明責任を負っていただきます。",
      "ごひゃくまんえんいかのあんけんについては、かちょうにけっさいけんげんをいじょうします。そのかわり、けっかについてはかちょうにせつめいせきにんをおっていただきます。",
      "Ủy quyền đến 5 triệu yên, kèm trách nhiệm giải trình."
    ),
    turn(
      chief,
      "承知いたしました。部下が失敗した場合には、私自身も責任を負うことを厭いません。",
      "しょうちいたしました。ぶかがしっぱいしたばあいには、わたしじしんもせきにんをおうことをいといません。",
      "Cùng chịu trách nhiệm."
    ),
    turn(
      deputy,
      "心強いですね。もちろん、問題は起きないに越したことはありませんが、隠して事態を悪化させるより、早く報告してもらうほうがずっといいんです。",
      "こころづよいですね。もちろん、もんだいはおきないにこしたことはありませんが、かくしてじたいをあっかさせるより、はやくほうこくしてもらうほうがずっといいんです。",
      "Thà báo sớm còn hơn giấu."
    ),
    turn(
      chief,
      "では、来週の定例会議から、悪い知らせを最初に報告する形に改めます。",
      "では、らいしゅうのていれいかいぎから、わるいしらせをさいしょにほうこくするかたちにあらためます。",
      "Khi họp, báo tin xấu trước."
    )
  ],
  vocabulary: {
    心理的安全性: {
      collocationJa: "心理的安全性を高める／心理的安全性が損なわれる",
      collocationVi: "tăng / suy giảm an toàn tâm lý",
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
      collocationVi: "nêu ý kiến khác / không có ý kiến phản đối",
      exampleJa: "この方針に異論のある方は、会議の場で遠慮なくおっしゃってください。",
      exampleVi: "cứ nói"
    },
    説明責任: {
      collocationJa: "説明責任を果たす／説明責任を問われる",
      collocationVi: "giải trình",
      exampleJa: "予算を預かる以上、株主に対する説明責任を果たさなければならない。",
      exampleVi: "phải giải trình với cổ đông"
    },
    萎縮: {
      collocationJa: "萎縮してしまう／萎縮させる",
      collocationVi: "rụt rè",
      exampleJa: "頭ごなしに叱ってばかりいると、若手が萎縮して意見を言わなくなる。",
      exampleVi: "bị mắng khiến người trẻ không dám góp ý"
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
        "［名詞／動詞辞書形＋こと］＋を厭わない（書き言葉・決意の表明）　意味：負担や苦労を嫌がらずに引き受ける。ささいな事柄に使うと大げさに聞こえる。　丁寧形は「厭いません」。　例：原因を究明するためなら、現場に何度でも足を運ぶことを厭わない。／部下の成長のためなら、指導に時間を割くことを厭わない。",
      contrastJa:
        "苦労を厭わない。（苦労を嫌がらずに引き受ける）／苦労を気にしない。（苦労を問題にしない）／苦労を惜しまない。（努力を出し惜しみしない）",
      contrastVi: "Không ngại chịu khó hoặc gánh trách nhiệm.",
      pitfallVi: "Dùng cho việc quá nhỏ dễ nghe khoa trương."
    },
    "～に越したことはない": {
      structureJa:
        "［動詞辞書形・ない形／い形容詞／名詞］＋に越したことはない　意味：そうであれば一番望ましいが、絶対に必要というわけではない。命令や義務を表す言い方ではない。　例：準備は早いに越したことはない。／費用は安いに越したことはないが、品質が最優先だ。／念のため、確認は二重にするに越したことはない。",
      contrastJa:
        "早いに越したことはない。（望ましい）／早くなければならない。（義務）／早いほうがいい。（話し言葉での希望）",
      contrastVi: "không bắt buộc",
      pitfallVi: "không phải lệnh"
    }
  },
  productionTasks: [
    {
      promptJa:
        "あなたは着任したばかりの部長代理です。先週、不具合の報告が遅れ、顧客への連絡も遅れてしまいました。最初の部内会議で、悪い情報ほど早く共有してほしいという方針とその理由を述べてください。報告した人を責めないことも伝え、原因がまだ分からない段階で何を伝えればよいか、具体的に示してください。",
      promptVi: "Nêu quy tắc báo tin xấu",
      modelJa:
        "悪い情報ほど早く共有してください。報告した人を責めることはしません。問題が起きないに越したことはありませんが、隠されて対応が遅れることのほうが、はるかに大きな損失です。原因が分かるまで待つ必要はありません。まずは、いつ何が起きたか、どのお客様に影響が及びそうか、分かっている範囲で知らせてください。原因や対策は、その後で一緒に考えましょう。",
      modelVi: "không trách"
    },
    {
      promptJa:
        "部下の課長に、五百万円以下の案件の決裁権限を委譲することにしました。任せる範囲と、その代わりに求める説明責任を本人に伝えてください。上限を超える場合の対応と、決裁後の報告の時期にも触れてください。",
      promptVi: "giao quyền",
      modelJa:
        "今後、五百万円以下の案件はあなたの判断で進めてください。五百万円を超える場合には、契約を結ぶ前に必ず私に相談してください。お任せする以上、結果についての説明責任も負っていただきます。どのような選択肢を検討し、何を根拠に判断したのか、記録に残しておいてください。結果は月に一度、定例会議で報告をお願いします。必要であれば、私も責任を負うことを厭いません。",
      modelVi: "Khi cần, tôi cũng sẵn sàng chịu trách nhiệm."
    }
  ]
};
