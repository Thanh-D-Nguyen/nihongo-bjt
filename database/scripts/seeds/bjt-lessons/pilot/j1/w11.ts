import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";

// J1 week 11, by slug.

const deputy: PilotSpeaker = { speakerJa: "部長代理", speakerVi: "Phó phòng", voice: "female" };
const officer: PilotSpeaker = {
  speakerJa: "執行役員",
  speakerVi: "Giám đốc điều hành",
  voice: "male"
};

const grammar = {
  "～に見合う": {
    structureJa:
      "基準を表す名詞＋に見合う＋名詞。「作業量に見合う料金」のように、二つのものの間につり合いが取れていることを表す。文末に置くときは「この料金は作業量に見合っています」と言える。何を基準として何を調整するのかによって、助詞の前後に置く名詞を選ぶ。例えば料金を据え置くなら「現在の料金に見合う対応範囲を提案します」、範囲を据え置くなら「対応範囲に見合う料金をご相談します」となる。否定形の後に修正の方向を添えると、相手も次の提案を出しやすい。",
    contrastJa:
      "「ご希望に合う案」は希望を満たすことに焦点がある。「負担に見合う案」は負担と得られるものの均衡に焦点がある。「費用に応じて調整する」では費用の変化に合わせて対応を変えることを述べるが、調整した結果が妥当だとまでは言っていない。交渉で「見合わない」とだけ述べると、どちらが大きすぎるのかが曖昧に残る。「現在の料金では夜間の人件費を賄えません」と具体的に補うと伝わりやすい。",
    contrastVi: "Tương xứng.",
    pitfallVi: "Đặt mốc so trước に."
  },
  "～を上限とする": {
    structureJa:
      "金額や回数などの名詞＋を上限とする。許容する最大の値を取り決める表現で、名詞の前では「月三回を上限とする訪問」、文末では「訪問は月三回を上限とします」となる。どの期間に何を合算するのかも書く。「一件につき十万円を上限とする」と「一年間の合計で十万円を上限とする」では、複数の請求が届いた場合の扱いが異なる。数字だけを復唱せず、何件分をどの期間に数えるかまで声に出して確認すると、両者の理解の差に気付きやすい。",
    contrastJa:
      "「三回を上限とする」は三回までを認めるが、必ず三回実施するという約束ではない。「三回を目安とする」なら事情によっては超える余地がある。「三回を限度とする」も上の境界を示す表現で、数量を厳しく区切る響きがある。枠を使い切った後にも対応できる場合は、「四回目以降は別途お見積もりします」のように、上限が何に適用されるかを明確にする。",
    contrastVi: "Tối đa, kể cả mốc.",
    pitfallVi: "Đừng hiểu là mức cố định."
  }
};
export const J1_W11: Readonly<Record<string, PilotLesson>> = {
  "j1-w11-l01": {
    dialogue: [
      turn(
        officer,
        "年間で一億円の契約だ。先方の条件をそのままのめないか。",
        "ねんかんでいちおくえんのけいやくだ。せんぽうのじょうけんをそのままのめないか。",
        "Hợp đồng trăm triệu yên, nhận luôn?"
      ),
      turn(
        deputy,
        "気になるのは、損害が出た場合の負担です。",
        "きになるのは、そんがいがでたばあいのふたんです。",
        "Tôi lo khoản thiệt hại."
      ),
      turn(
        officer,
        "それだけの売上があっても、まだ足りないのか。",
        "それだけのうりあげがあっても、まだたりないのか。",
        "Doanh thu vậy chưa đủ?"
      ),
      turn(
        deputy,
        "無制限責任は契約対価に見合わないと考えます。",
        "むせいげんせきにんはけいやくたいかにみあわないとかんがえます。",
        "Trách nhiệm vô hạn không tương xứng."
      ),
      turn(
        officer,
        "保険でどこまで対応できるんだ。",
        "ほけんでどこまでたいおうできるんだ。",
        "Bảo hiểm chịu bao nhiêu?"
      ),
      turn(
        deputy,
        "今回の契約では、一億円を超えた分は当社に残ります。",
        "こんかいのけいやくでは、いちおくえんをこえたぶんはとうしゃにのこります。",
        "Phần vượt trăm triệu ta chịu."
      ),
      turn(
        officer,
        "先方はそこまでの損害を考えているのか。",
        "せんぽうはそこまでのそんがいをかんがえているのか。",
        "Họ tính thiệt hại lớn vậy?"
      ),
      turn(
        deputy,
        "はい。工場が止まった間の利益も含めたいそうです。",
        "はい。こうじょうがとまったあいだのりえきもふくめたいそうです。",
        "Họ tính cả lãi lúc dừng xưởng."
      ),
      turn(
        officer,
        "それなら、金額だけを交渉しても難しいね。",
        "それなら、きんがくだけをこうしょうしてもむずかしいね。",
        "Chỉ bàn tiền thì khó."
      ),
      turn(
        deputy,
        "まず、何を対象とするかを先方と確認させてください。",
        "まず、なにをたいしょうとするかをせんぽうとかくにんさせてください。",
        "Xin làm rõ phạm vi trước."
      )
    ],
    vocabulary: {
      補償条項: {
        collocationJa: "補償条項を修正する",
        collocationVi: "sửa bồi thường",
        exampleJa: "補償条項の負担が契約額を超える恐れがある。",
        exampleVi: "vượt giá trị"
      },
      責任上限: {
        collocationJa: "責任上限を設ける",
        collocationVi: "đặt trần",
        exampleJa: "保険で賄える額を参考に責任上限を決める。",
        exampleVi: "xét bảo hiểm"
      },
      不可抗力: {
        collocationJa: "不可抗力に該当する",
        collocationVi: "bất khả kháng",
        exampleJa: "不可抗力の範囲が両社で一致しない。",
        exampleVi: "hiểu khác"
      },
      変更管理: {
        collocationJa: "変更管理の手順",
        collocationVi: "thủ tục sửa",
        exampleJa: "変更管理の手間も料金に織り込んだ。",
        exampleVi: "tính công"
      },
      解除条項: {
        collocationJa: "解除条項を盛り込む",
        collocationVi: "thêm điều khoản hủy",
        exampleJa: "解除条項を含めた契約全体の負担を調べた。",
        exampleVi: "xét toàn bộ"
      },
      リスク配分: {
        collocationJa: "リスク配分を見直す",
        collocationVi: "chia lại rủi ro",
        exampleJa: "一方だけが負担するリスク配分では合意が難しい。",
        exampleVi: "lệch bên"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "月額料金のままで夜間も常駐するよう求められました。大口の取引先との交渉に先立ち、あなたの提案を執行役員に説明してください。受け入れにくいという感想だけでは、交渉を任せてもらえません。相手の求めている条件とこちらの負担を比べ、どの部分をどう書き換えれば合意できるのかを、具体的な金額、期間、対象範囲のいずれかを使って述べてください。金額を挙げる場合は何の金額か、期間を挙げる場合はいつから数えるか、例外を設ける場合はどのように確認するかを明らかにしましょう。",
        promptVi: "Trực đêm",
        modelJa:
          "夜間の常駐は現行料金に見合いません。今の料金なら夜間は電話対応に限る案を出します。",
        modelVi: "Chỉ trực máy."
      },
      {
        promptJa:
          "休日の配送も平日と同じ料金にしてほしいと言われました。今回は取引先の担当者を前にしています。先方の目的を尊重しながら、原案に代わる具体的な条件を丁寧な日本語で提案してください。社内での検討段階と、すでに双方で合意した事項を混同しないようにします。自社の事情を一方的に並べるのではなく、相手にも判断の根拠が分かるよう、対象となる作業や、条件を超えた場合の手順などを一つ加えてください。最後に、先方がその場で可否を答えられる形で提案をまとめてください。",
        promptVi: "Giao ngày nghỉ",
        modelJa:
          "ご希望の納期を守るには休日の人員が必要です。負担に見合う追加料金を設定し、休日もお届けする形でいかがでしょうか。",
        modelVi: "Đề nghị phụ phí."
      }
    ]
  },
  "j1-w11-l02": {
    dialogue: [
      turn(
        officer,
        "先方から、こちらの案を文章でほしいと連絡があったよ。",
        "せんぽうから、こちらのあんをぶんしょうでほしいとれんらくがあったよ。",
        "Họ xin phương án viết."
      ),
      turn(
        deputy,
        "はい。対象と金額を一つの文にまとめました。",
        "はい。たいしょうときんがくをひとつのぶんにまとめました。",
        "Gộp phạm vi và số tiền."
      ),
      turn(
        officer,
        "では、交渉の方針を聞かせてくれ。",
        "では、こうしょうのほうしんをきかせてくれ。",
        "Định thương lượng sao?"
      ),
      turn(
        deputy,
        "直接損害に限定し、年間契約額を上限とする案を提示します。",
        "ちょくせつそんがいにげんていし、ねんかんけいやくがくをじょうげんとするあんをていじします。",
        "Chỉ thiệt hại trực tiếp, trần bằng phí năm."
      ),
      turn(
        officer,
        "年に二回、損害が出たら二億円になるのか。",
        "ねんににかい、そんがいがでたらにおくえんになるのか。",
        "Hai lần thành hai trăm triệu?"
      ),
      turn(
        deputy,
        "いいえ。一年間の合計で一億円までという趣旨です。",
        "いいえ。いちねんかんのごうけいでいちおくえんまでというしゅしです。",
        "Tổng cả năm tối đa trăm triệu."
      ),
      turn(
        officer,
        "今の文では一回ごとにも読めるな。",
        "いまのぶんではいっかいごとにもよめるな。",
        "Dễ hiểu là mỗi lần."
      ),
      turn(
        deputy,
        "ご指摘の通りです。合計という言葉を加えます。",
        "ごしてきのとおりです。ごうけいということばをくわえます。",
        "Sẽ thêm chữ tổng."
      ),
      turn(
        officer,
        "その一年はいつから始まるんだ。",
        "そのいちねんはいつからはじまるんだ。",
        "Năm tính từ đâu?"
      ),
      turn(
        deputy,
        "契約が始まる四月から、翌年の三月末までと明記します。",
        "けいやくがはじまるしがつから、よくねんのさんがつまつまでとめいきします。",
        "Tháng tư đến hết tháng ba sau."
      )
    ],
    vocabulary: {
      補償条項: {
        collocationJa: "補償条項を修正する",
        collocationVi: "sửa bồi thường",
        exampleJa: "補償条項の対象を一覧にした。",
        exampleVi: "liệt kê"
      },
      責任上限: {
        collocationJa: "責任上限を設ける",
        collocationVi: "đặt trần",
        exampleJa: "責任上限が一件ごとか年間かで差が出る。",
        exampleVi: "đơn hay năm"
      },
      不可抗力: {
        collocationJa: "不可抗力に該当する",
        collocationVi: "bất khả kháng",
        exampleJa: "不可抗力の扱いは金額の議論と切り離す。",
        exampleVi: "xét riêng"
      },
      変更管理: {
        collocationJa: "変更管理の手順",
        collocationVi: "thủ tục sửa",
        exampleJa: "上限の変更にも変更管理の記録が要る。",
        exampleVi: "lưu sửa đổi"
      },
      解除条項: {
        collocationJa: "解除条項を盛り込む",
        collocationVi: "thêm điều khoản hủy",
        exampleJa: "解除条項の通知期間を数字で示す。",
        exampleVi: "hạn báo"
      },
      リスク配分: {
        collocationJa: "リスク配分を見直す",
        collocationVi: "chia lại rủi ro",
        exampleJa: "金額だけではリスク配分の実態は見えない。",
        exampleVi: "xét hơn tiền"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "訪問修理の無料回数を四半期単位で区切ります。大口の取引先との交渉に先立ち、あなたの提案を執行役員に説明してください。受け入れにくいという感想だけでは、交渉を任せてもらえません。相手の求めている条件とこちらの負担を比べ、どの部分をどう書き換えれば合意できるのかを、具体的な金額、期間、対象範囲のいずれかを使って述べてください。金額を挙げる場合は何の金額か、期間を挙げる場合はいつから数えるか、例外を設ける場合はどのように確認するかを明らかにしましょう。",
        promptVi: "Sửa miễn phí",
        modelJa: "無料の訪問修理は四半期ごとに二回を上限とします。三回目からは出張費を頂く案です。",
        modelVi: "Hai lần mỗi quý."
      },
      {
        promptJa:
          "研修費に含む交通費について条件を提示します。今回は取引先の担当者を前にしています。先方の目的を尊重しながら、原案に代わる具体的な条件を丁寧な日本語で提案してください。社内での検討段階と、すでに双方で合意した事項を混同しないようにします。自社の事情を一方的に並べるのではなく、相手にも判断の根拠が分かるよう、対象となる作業や、条件を超えた場合の手順などを一つ加えてください。最後に、先方がその場で可否を答えられる形で提案をまとめてください。",
        promptVi: "Phí đi lại",
        modelJa:
          "実費をお支払いする形で、一人につき往復二万円を上限とする案はいかがでしょうか。超える場合は事前にご相談ください。",
        modelVi: "Tối đa hai vạn."
      }
    ]
  },
  "j1-w11-l03": {
    dialogue: [
      turn(
        officer,
        "先方の機械が止まっても、うちの停止時間に入るのか。",
        "せんぽうのきかいがとまっても、うちのていしじかんにはいるのか。",
        "Máy khách hỏng cũng tính ta?"
      ),
      turn(
        deputy,
        "今の書き方ですと、原因を問わず入ります。",
        "いまのかきかたですと、げんいんをとわずはいります。",
        "Bản hiện tại tính hết."
      ),
      turn(
        officer,
        "どこまでなら、こちらで責任を持てる。",
        "どこまでなら、こちらでせきにんをもてる。",
        "Ta chịu đến đâu?"
      ),
      turn(
        deputy,
        "不可抗力と顧客起因事象はエスエルエー対象外とします。",
        "ふかこうりょくとこきゃくきいんじしょうはエスエルエーたいしょうがいとします。",
        "Loại bất khả kháng và lỗi khách khỏi SLA."
      ),
      turn(
        officer,
        "先方のせいだと、誰が判断するんだ。",
        "せんぽうのせいだと、だれがはんだんするんだ。",
        "Ai quyết do khách?"
      ),
      turn(
        deputy,
        "当社だけでは決めません。双方の記録を比較します。",
        "とうしゃだけではきめません。そうほうのきろくをひかくします。",
        "Hai bên so nhật ký."
      ),
      turn(
        officer,
        "原因が二つ重なった場合はどうする。",
        "げんいんがふたつかさなったばあいはどうする。",
        "Nếu hai nguyên nhân cùng lúc?"
      ),
      turn(
        deputy,
        "当社にも原因があれば、自動的には外しません。",
        "とうしゃにもげんいんがあれば、じどうてきにははずしません。",
        "Ta góp phần thì không tự loại."
      ),
      turn(
        officer,
        "では、その間の数字は仮のものになるね。",
        "では、そのあいだのすうじはかりのものになるね。",
        "Số liệu tạm thời nhỉ?"
      ),
      turn(
        deputy,
        "はい。合意するまでは、確定した時間と分けておきます。",
        "はい。ごういするまでは、かくていしたじかんとわけておきます。",
        "Tách riêng cho tới khi thống nhất."
      )
    ],
    vocabulary: {
      補償条項: {
        collocationJa: "補償条項を修正する",
        collocationVi: "sửa bồi thường",
        exampleJa: "補償条項と稼働率の規定を読み合わせた。",
        exampleVi: "so điều khoản"
      },
      責任上限: {
        collocationJa: "責任上限を設ける",
        collocationVi: "đặt trần",
        exampleJa: "責任上限の例外を別紙に移した。",
        exampleVi: "ghi riêng"
      },
      不可抗力: {
        collocationJa: "不可抗力に該当する",
        collocationVi: "bất khả kháng",
        exampleJa: "地震が不可抗力に当たる場合の連絡先を決めた。",
        exampleVi: "nơi báo"
      },
      変更管理: {
        collocationJa: "変更管理の手順",
        collocationVi: "thủ tục sửa",
        exampleJa: "対象機器を増やす前に変更管理を行った。",
        exampleVi: "thêm máy"
      },
      解除条項: {
        collocationJa: "解除条項を盛り込む",
        collocationVi: "thêm điều khoản hủy",
        exampleJa: "解除条項と免責の関係を整理した。",
        exampleVi: "xét miễn trừ"
      },
      リスク配分: {
        collocationJa: "リスク配分を見直す",
        collocationVi: "chia lại rủi ro",
        exampleJa: "原因別にリスク配分を図示した。",
        exampleVi: "theo nguyên nhân"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "先方が指定した保守時間を稼働率の計算から除きます。大口の取引先との交渉に先立ち、あなたの提案を執行役員に説明してください。受け入れにくいという感想だけでは、交渉を任せてもらえません。相手の求めている条件とこちらの負担を比べ、どの部分をどう書き換えれば合意できるのかを、具体的な金額、期間、対象範囲のいずれかを使って述べてください。金額を挙げる場合は何の金額か、期間を挙げる場合はいつから数えるか、例外を設ける場合はどのように確認するかを明らかにしましょう。",
        promptVi: "Giờ bảo trì",
        modelJa:
          "事前に双方で合意した保守時間だけをSLA対象外とします。作業記録と予定表で照合します。",
        modelVi: "Đối chiếu lịch."
      },
      {
        promptJa:
          "港の閉鎖で配送が遅れる場合の取り決めを提案します。今回は取引先の担当者を前にしています。先方の目的を尊重しながら、原案に代わる具体的な条件を丁寧な日本語で提案してください。社内での検討段階と、すでに双方で合意した事項を混同しないようにします。自社の事情を一方的に並べるのではなく、相手にも判断の根拠が分かるよう、対象となる作業や、条件を超えた場合の手順などを一つ加えてください。最後に、先方がその場で可否を答えられる形で提案をまとめてください。",
        promptVi: "Đóng cảng",
        modelJa:
          "港の閉鎖を示す通知を共有したうえで、閉鎖中に限り納期の計算から外す形ではいかがでしょうか。",
        modelVi: "Trừ giờ đóng."
      }
    ]
  },
  "j1-w11-l04": {
    dialogue: [
      turn(
        officer,
        "昨日の面談で、先方から画面を一つ増やしてほしいと言われた。",
        "きのうのめんだんで、せんぽうからがめんをひとつふやしてほしいといわれた。",
        "Khách muốn thêm màn hình."
      ),
      turn(
        deputy,
        "見積もりに入っていない画面ですね。",
        "みつもりにはいっていないがめんですね。",
        "Chưa tính vào báo giá?"
      ),
      turn(
        officer,
        "そうだ。営業はすぐにできると答えたらしい。",
        "そうだ。えいぎょうはすぐにできるとこたえたらしい。",
        "Kinh doanh hứa làm ngay."
      ),
      turn(
        deputy,
        "追加要件は変更管理手続きの対象とします。",
        "ついかようけんはへんこうかんりてつづきのたいしょうとします。",
        "Yêu cầu thêm phải qua quản lý thay đổi."
      ),
      turn(
        officer,
        "画面を一つ増やすのに、そこまで必要なのか。",
        "がめんをひとつふやすのに、そこまでひつようなのか。",
        "Một màn hình cũng cần?"
      ),
      turn(
        deputy,
        "表示する数字が増えれば、試験の範囲も変わります。",
        "ひょうじするすうじがふえれば、しけんのはんいもかわります。",
        "Thêm số liệu đổi phạm vi thử."
      ),
      turn(
        officer,
        "では、営業には何を頼む。",
        "では、えいぎょうにはなにをたのむ。",
        "Nhờ kinh doanh gì?"
      ),
      turn(
        deputy,
        "先方の要望を文書にして、開発に渡してもらいます。",
        "せんぽうのようぼうをぶんしょにして、かいはつにわたしてもらいます。",
        "Ghi yêu cầu gửi phát triển."
      ),
      turn(
        officer,
        "開発が費用を出したら、すぐに始めていいか。",
        "かいはつがひようをだしたら、すぐにはじめていいか。",
        "Tính xong phí là làm?"
      ),
      turn(
        deputy,
        "いえ。費用と納期について、双方の承認を得てからです。",
        "いえ。ひようとのうきについて、そうほうのしょうにんをえてからです。",
        "Chờ hai bên duyệt phí và hạn."
      )
    ],
    vocabulary: {
      補償条項: {
        collocationJa: "補償条項を修正する",
        collocationVi: "sửa bồi thường",
        exampleJa: "追加作業にも補償条項が及ぶかを尋ねた。",
        exampleVi: "hỏi phạm vi"
      },
      責任上限: {
        collocationJa: "責任上限を設ける",
        collocationVi: "đặt trần",
        exampleJa: "価格を変えたら責任上限も再検討する。",
        exampleVi: "xét lại"
      },
      不可抗力: {
        collocationJa: "不可抗力に該当する",
        collocationVi: "bất khả kháng",
        exampleJa: "不可抗力による日程変更を申請した。",
        exampleVi: "đổi lịch"
      },
      変更管理: {
        collocationJa: "変更管理の手順",
        collocationVi: "thủ tục sửa",
        exampleJa: "変更管理の申請者は顧客側の部長だ。",
        exampleVi: "bên yêu cầu"
      },
      解除条項: {
        collocationJa: "解除条項を盛り込む",
        collocationVi: "thêm điều khoản hủy",
        exampleJa: "追加発注にも同じ解除条項を使う。",
        exampleVi: "cả đơn mới"
      },
      リスク配分: {
        collocationJa: "リスク配分を見直す",
        collocationVi: "chia lại rủi ro",
        exampleJa: "作業の追加でリスク配分が変わった。",
        exampleVi: "đổi phạm vi"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "納品先を一か所から三か所に増やす依頼が届きました。大口の取引先との交渉に先立ち、あなたの提案を執行役員に説明してください。受け入れにくいという感想だけでは、交渉を任せてもらえません。相手の求めている条件とこちらの負担を比べ、どの部分をどう書き換えれば合意できるのかを、具体的な金額、期間、対象範囲のいずれかを使って述べてください。金額を挙げる場合は何の金額か、期間を挙げる場合はいつから数えるか、例外を設ける場合はどのように確認するかを明らかにしましょう。",
        promptVi: "Thêm điểm giao",
        modelJa:
          "納品先の追加を変更管理の対象とします。増える運賃と所要日数を示し、承認後に手配します。",
        modelVi: "Duyệt phí và ngày."
      },
      {
        promptJa:
          "契約後に報告書の英訳も頼まれました。今回は取引先の担当者を前にしています。先方の目的を尊重しながら、原案に代わる具体的な条件を丁寧な日本語で提案してください。社内での検討段階と、すでに双方で合意した事項を混同しないようにします。自社の事情を一方的に並べるのではなく、相手にも判断の根拠が分かるよう、対象となる作業や、条件を超えた場合の手順などを一つ加えてください。最後に、先方がその場で可否を答えられる形で提案をまとめてください。",
        promptVi: "Dịch báo cáo",
        modelJa:
          "英訳もお引き受けできます。追加分の納期と費用を変更申請書でご確認いただいてから着手する形でよろしいでしょうか。",
        modelVi: "Duyệt rồi dịch."
      }
    ]
  },
  "j1-w11-l05": {
    dialogue: [
      turn(
        officer,
        "一度でも納期に遅れたら、すぐ契約を切れるようにしたいそうだ。",
        "いちどでものうきにおくれたら、すぐけいやくをきれるようにしたいそうだ。",
        "Trễ một lần được hủy ngay."
      ),
      turn(
        deputy,
        "一日の遅れと、仕事がすべて止まる場合を分けたいと思います。",
        "いちにちのおくれと、しごとがすべてとまるばあいをわけたいとおもいます。",
        "Phân biệt trễ ngày và dừng hẳn."
      ),
      turn(
        officer,
        "重大な場合は、どんな条件を出す。",
        "じゅうだいなばあいは、どんなじょうけんをだす。",
        "Vi phạm nặng thì sao?"
      ),
      turn(
        deputy,
        "重大違反には是正期間を設けたうえで解除可能とします。",
        "じゅうだいいはんにはぜせいきかんをもうけたうえでかいじょかのうとします。",
        "Cho thời hạn sửa trước khi hủy."
      ),
      turn(
        officer,
        "期間はいつから数えるつもりだ。",
        "きかんはいつからかぞえるつもりだ。",
        "Tính từ khi nào?"
      ),
      turn(
        deputy,
        "書面で通知を受けた日から二週間です。",
        "しょめんでつうちをうけたひからにしゅうかんです。",
        "Hai tuần từ khi nhận văn bản."
      ),
      turn(
        officer,
        "その間に直せば、契約は続くのか。",
        "そのあいだになおせば、けいやくはつづくのか。",
        "Sửa kịp thì tiếp?"
      ),
      turn(
        deputy,
        "はい。双方で改善を確認できれば、継続する案です。",
        "はい。そうほうでかいぜんをかくにんできれば、けいぞくするあんです。",
        "Đề xuất tiếp nếu cả hai xác nhận."
      ),
      turn(
        officer,
        "確認の方法でもめそうだね。",
        "かくにんのほうほうでもめそうだね。",
        "Dễ cãi cách kiểm."
      ),
      turn(
        deputy,
        "通知の際に、何をもって改善とするかも書いてもらいます。",
        "つうちのさいに、なにをもってかいぜんとするかもかいてもらいます。",
        "Ghi tiêu chí ngay khi báo."
      )
    ],
    vocabulary: {
      補償条項: {
        collocationJa: "補償条項を修正する",
        collocationVi: "sửa bồi thường",
        exampleJa: "解除後に残す補償条項を協議した。",
        exampleVi: "sau chấm dứt"
      },
      責任上限: {
        collocationJa: "責任上限を設ける",
        collocationVi: "đặt trần",
        exampleJa: "解約時の費用を責任上限に含める案が出た。",
        exampleVi: "gộp phí"
      },
      不可抗力: {
        collocationJa: "不可抗力に該当する",
        collocationVi: "bất khả kháng",
        exampleJa: "不可抗力が長引く場合の協議日を設けた。",
        exampleVi: "hẹn bàn"
      },
      変更管理: {
        collocationJa: "変更管理の手順",
        collocationVi: "thủ tục sửa",
        exampleJa: "変更管理を経ずに作業した経緯を調べた。",
        exampleVi: "sót thủ tục"
      },
      解除条項: {
        collocationJa: "解除条項を盛り込む",
        collocationVi: "thêm điều khoản hủy",
        exampleJa: "解除条項に改善の機会を書き込んだ。",
        exampleVi: "cho sửa"
      },
      リスク配分: {
        collocationJa: "リスク配分を見直す",
        collocationVi: "chia lại rủi ro",
        exampleJa: "中途解約を想定してリスク配分を比べた。",
        exampleVi: "hủy sớm"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "品質の基準を下回った場合に再検査の機会を設けます。大口の取引先との交渉に先立ち、あなたの提案を執行役員に説明してください。受け入れにくいという感想だけでは、交渉を任せてもらえません。相手の求めている条件とこちらの負担を比べ、どの部分をどう書き換えれば合意できるのかを、具体的な金額、期間、対象範囲のいずれかを使って述べてください。金額を挙げる場合は何の金額か、期間を挙げる場合はいつから数えるか、例外を設ける場合はどのように確認するかを明らかにしましょう。",
        promptVi: "Kiểm lại",
        modelJa:
          "通知から十日間の是正期間を設けます。再検査でも基準に届かなければ解除できる案です。",
        modelVi: "Mười ngày sửa."
      },
      {
        promptJa:
          "月次報告の遅れだけで即時解除できる案を修正します。今回は取引先の担当者を前にしています。先方の目的を尊重しながら、原案に代わる具体的な条件を丁寧な日本語で提案してください。社内での検討段階と、すでに双方で合意した事項を混同しないようにします。自社の事情を一方的に並べるのではなく、相手にも判断の根拠が分かるよう、対象となる作業や、条件を超えた場合の手順などを一つ加えてください。最後に、先方がその場で可否を答えられる形で提案をまとめてください。",
        promptVi: "Báo muộn",
        modelJa:
          "ご報告の遅れにはまず書面でご通知いただき、その後五営業日以内に提出がない場合に限り解除できる形でいかがでしょうか。",
        modelVi: "Cho năm ngày làm việc."
      }
    ]
  },
  "j1-w11-review": {
    dialogue: [
      turn(
        officer,
        "先方は上限を認める代わりに、夜も対応してほしいと言っている。",
        "せんぽうはじょうげんをみとめるかわりに、よるもたいおうしてほしいといっている。",
        "Chấp nhận trần nếu trực đêm."
      ),
      turn(
        deputy,
        "電話を受けるだけか、復旧まで求めるのかで負担が違います。",
        "でんわをうけるだけか、ふっきゅうまでもとめるのかでふたんがちがいます。",
        "Nghe máy khác khôi phục."
      ),
      turn(
        officer,
        "二時間で必ず元に戻すという条件だ。",
        "にじかんでかならずもとにもどすというじょうけんだ。",
        "Phải khôi phục trong hai giờ."
      ),
      turn(
        deputy,
        "今の価格に見合うのは、二時間以内に調査を始めるところまでです。",
        "いまのかかくにみあうのは、にじかんいないにちょうさをはじめるところまでです。",
        "Giá này chỉ đủ bắt đầu kiểm tra."
      ),
      turn(
        officer,
        "先方の機械に原因がある場合もか。",
        "せんぽうのきかいにげんいんがあるばあいもか。",
        "Kể cả do máy khách?"
      ),
      turn(
        deputy,
        "原因を調べるところまでは引き受けます。修理は別です。",
        "げんいんをしらべるところまではひきうけます。しゅうりはべつです。",
        "Tìm nguyên nhân, sửa tính riêng."
      ),
      turn(
        officer,
        "それなら、まず電話を受けた時刻を残さないとね。",
        "それなら、まずでんわをうけたじこくをのこさないとね。",
        "Cần ghi giờ gọi."
      ),
      turn(
        deputy,
        "はい。調査を始めた時刻も記録し、毎月、共有します。",
        "はい。ちょうさをはじめたじこくもきろくし、まいつき、きょうゆうします。",
        "Ghi cả giờ bắt đầu, gửi hàng tháng."
      ),
      turn(
        officer,
        "この変更で金額の上限まで変わるのか。",
        "このへんこうできんがくのじょうげんまでかわるのか。",
        "Trần cũng đổi?"
      ),
      turn(
        deputy,
        "年間の合計はそのままとし、対応の範囲だけを変更します。",
        "ねんかんのごうけいはそのままとし、たいおうのはんいだけをへんこうします。",
        "Giữ trần, chỉ đổi phạm vi."
      )
    ],
    vocabulary: {
      補償条項: {
        collocationJa: "補償条項を修正する",
        collocationVi: "sửa bồi thường",
        exampleJa: "補償条項の修正理由を先方に送った。",
        exampleVi: "gửi lý do"
      },
      責任上限: {
        collocationJa: "責任上限を設ける",
        collocationVi: "đặt trần",
        exampleJa: "責任上限を引き上げる代わりに範囲を絞った。",
        exampleVi: "thu hẹp"
      },
      不可抗力: {
        collocationJa: "不可抗力に該当する",
        collocationVi: "bất khả kháng",
        exampleJa: "不可抗力を理由とする除外には記録を添える。",
        exampleVi: "kèm hồ sơ"
      },
      変更管理: {
        collocationJa: "変更管理の手順",
        collocationVi: "thủ tục sửa",
        exampleJa: "緊急時の変更管理に限り例外を設けた。",
        exampleVi: "khẩn cấp"
      },
      解除条項: {
        collocationJa: "解除条項を盛り込む",
        collocationVi: "thêm điều khoản hủy",
        exampleJa: "解除条項の発動を避けるため両社が面談した。",
        exampleVi: "gặp trước"
      },
      リスク配分: {
        collocationJa: "リスク配分を見直す",
        collocationVi: "chia lại rủi ro",
        exampleJa: "リスク配分の偏りを価格で調整した。",
        exampleVi: "điều chỉnh giá"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "問い合わせ対応を増やす代わりに毎週の訪問を減らします。大口の取引先との交渉に先立ち、あなたの提案を執行役員に説明してください。受け入れにくいという感想だけでは、交渉を任せてもらえません。相手の求めている条件とこちらの負担を比べ、どの部分をどう書き換えれば合意できるのかを、具体的な金額、期間、対象範囲のいずれかを使って述べてください。金額を挙げる場合は何の金額か、期間を挙げる場合はいつから数えるか、例外を設ける場合はどのように確認するかを明らかにしましょう。",
        promptVi: "Đổi cách hỗ trợ",
        modelJa:
          "今の料金に見合うよう、訪問は月二回を上限とし、空いた時間を電話相談に振り向けます。",
        modelVi: "Giới hạn hai lượt."
      },
      {
        promptJa:
          "当日修理の保証を当日受付に変更したい場面です。今回は取引先の担当者を前にしています。先方の目的を尊重しながら、原案に代わる具体的な条件を丁寧な日本語で提案してください。社内での検討段階と、すでに双方で合意した事項を混同しないようにします。自社の事情を一方的に並べるのではなく、相手にも判断の根拠が分かるよう、対象となる作業や、条件を超えた場合の手順などを一つ加えてください。最後に、先方がその場で可否を答えられる形で提案をまとめてください。",
        promptVi: "Nhận trong ngày",
        modelJa:
          "必要な部品が異なりますので、当日中に受付と初期調査を済ませ、その時点で修理日をご相談する形ではいかがでしょうか。",
        modelVi: "Kiểm trước, hẹn sau."
      }
    ]
  },
  "j1-w11-checkpoint": {
    dialogue: [
      turn(
        officer,
        "契約の前に確認したい。停電で工場が止まり、注文が消えたらどうなる。",
        "けいやくのまえにかくにんしたい。ていでんでこうじょうがとまり、ちゅうもんがきえたらどうなる。",
        "Mất điện làm mất đơn thì sao?"
      ),
      turn(
        deputy,
        "まず原因を確認します。停電だけで対象外とは決めません。",
        "まずげんいんをかくにんします。ていでんだけでたいしょうがいとはきめません。",
        "Không tự loại do mất điện."
      ),
      turn(
        officer,
        "当社の対応も遅れた場合はどうだ。",
        "とうしゃのたいおうもおくれたばあいはどうだ。",
        "Nếu ta cũng chậm?"
      ),
      turn(
        deputy,
        "直接の損害を確認し、年間の上限に照らして交渉します。",
        "ちょくせつのそんがいをかくにんし、ねんかんのじょうげんにてらしてこうしょうします。",
        "Xét thiệt hại trực tiếp và trần năm."
      ),
      turn(
        officer,
        "先方から、再発を防ぐために機械を追加しろと言われたら。",
        "せんぽうから、さいはつをふせぐためにきかいをついかしろといわれたら。",
        "Khách đòi thêm máy phòng tái diễn?"
      ),
      turn(
        deputy,
        "費用と納期を出し、変更の手続きをお願いします。",
        "ひようとのうきをだし、へんこうのてつづきをおねがいします。",
        "Báo phí, hạn và xin làm thủ tục."
      ),
      turn(
        officer,
        "その間に契約を切られる心配はないのか。",
        "そのあいだにけいやくをきられるしんぱいはないのか。",
        "Trong lúc đó có bị hủy?"
      ),
      turn(
        deputy,
        "重大な違反でも、通知から二週間は改善の機会を求めます。",
        "じゅうだいないはんでも、つうちからにしゅうかんはかいぜんのきかいをもとめます。",
        "Dù nặng vẫn xin hai tuần sửa."
      ),
      turn(
        officer,
        "そこは、まだ合意できていないんだね。",
        "そこは、まだごういできていないんだね。",
        "Điểm ấy chưa chốt?"
      ),
      turn(
        deputy,
        "はい。期間だけが残っています。合意するまでは契約を結びません。",
        "はい。きかんだけがのこっています。ごういするまではけいやくをむすびません。",
        "Còn thời hạn, chốt rồi mới ký."
      )
    ],
    vocabulary: {
      補償条項: {
        collocationJa: "補償条項を修正する",
        collocationVi: "sửa bồi thường",
        exampleJa: "補償条項だけが最後まで未合意だった。",
        exampleVi: "chưa chốt"
      },
      責任上限: {
        collocationJa: "責任上限を設ける",
        collocationVi: "đặt trần",
        exampleJa: "責任上限の合算方法を例で確かめた。",
        exampleVi: "thử cộng"
      },
      不可抗力: {
        collocationJa: "不可抗力に該当する",
        collocationVi: "bất khả kháng",
        exampleJa: "不可抗力の説明を求める窓口を残した。",
        exampleVi: "giữ đầu mối"
      },
      変更管理: {
        collocationJa: "変更管理の手順",
        collocationVi: "thủ tục sửa",
        exampleJa: "変更管理の承認日と着手日を照合した。",
        exampleVi: "so ngày"
      },
      解除条項: {
        collocationJa: "解除条項を盛り込む",
        collocationVi: "thêm điều khoản hủy",
        exampleJa: "解除条項の適用日を双方で確認した。",
        exampleVi: "ngày áp dụng"
      },
      リスク配分: {
        collocationJa: "リスク配分を見直す",
        collocationVi: "chia lại rủi ro",
        exampleJa: "最終案のリスク配分を役員会に報告した。",
        exampleVi: "trình cuối"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "委託先が上限を受け入れましたが、対象となる費用が曖昧です。大口の取引先との交渉に先立ち、あなたの提案を執行役員に説明してください。受け入れにくいという感想だけでは、交渉を任せてもらえません。相手の求めている条件とこちらの負担を比べ、どの部分をどう書き換えれば合意できるのかを、具体的な金額、期間、対象範囲のいずれかを使って述べてください。金額を挙げる場合は何の金額か、期間を挙げる場合はいつから数えるか、例外を設ける場合はどのように確認するかを明らかにしましょう。",
        promptVi: "Chưa rõ phí",
        modelJa:
          "年間の上限は合意済みですが、対象は再作業の実費に絞る案です。明細を双方で確認してから精算します。",
        modelVi: "Chỉ phí làm lại."
      },
      {
        promptJa:
          "仕様追加の承認待ちの間も納期が変わらない案を再交渉します。今回は取引先の担当者を前にしています。先方の目的を尊重しながら、原案に代わる具体的な条件を丁寧な日本語で提案してください。社内での検討段階と、すでに双方で合意した事項を混同しないようにします。自社の事情を一方的に並べるのではなく、相手にも判断の根拠が分かるよう、対象となる作業や、条件を超えた場合の手順などを一つ加えてください。最後に、先方がその場で可否を答えられる形で提案をまとめてください。",
        promptVi: "Chờ duyệt",
        modelJa:
          "追加分を変更管理の対象とし、承認に要した日数だけ納期を延ばす案はいかがでしょうか。申請日と承認日は双方で記録します。",
        modelVi: "Lùi theo ngày chờ."
      }
    ]
  }
};
