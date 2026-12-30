import type { PilotLesson } from "../index.js";

export const J2_W03: Readonly<Record<string, PilotLesson>> = {
  "j2-w03-l01": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "今期の売上は目標のどこまで来ていますか。",
        reading: "こんきのうりあげはもくひょうのどこまできていますか。",
        vietnamese: "Doanh thu kỳ này đạt đến đâu rồi?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "現時点の達成率は八十二％です。",
        reading: "げんじてんのたっせいりつははちじゅうにパーセントです。",
        vietnamese: "Hiện tỷ lệ đạt là 82%."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "昨日の注文も入っていますか。",
        reading: "きのうのちゅうもんもはいっていますか。",
        vietnamese: "Gồm cả đơn hôm qua chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "納品が済んだ注文だけを計上しました。",
        reading: "のうひんがすんだちゅうもんだけをけいじょうしました。",
        vietnamese: "Chỉ tính đơn đã giao xong."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、注文の残りはいつ入りますか。",
        reading: "では、ちゅうもんののこりはいつはいりますか。",
        vietnamese: "Đơn còn lại khi nào tính?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "来週の納品後に加える予定です。",
        reading: "らいしゅうののうひんごにくわえるよていです。",
        vietnamese: "Cộng sau đợt giao tuần tới."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "前年の同じ時期と比べてどうですか。",
        reading: "ぜんねんのおなじじきとくらべてどうですか。",
        vietnamese: "So cùng kỳ năm trước thì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "金額は増えましたが、目標も高くなっています。",
        reading: "きんがくはふえましたが、もくひょうもたかくなっています。",
        vietnamese: "Số tiền tăng, nhưng chỉ tiêu cũng cao hơn."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "率だけでは判断できませんね。",
        reading: "りつだけでははんだんできませんね。",
        vietnamese: "Chỉ nhìn tỷ lệ thì chưa xét được."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "次の資料には実績の金額も併記します。",
        reading: "つぎのしりょうにはじっせきのきんがくもへいきします。",
        vietnamese: "Lần tới tôi ghi kèm số tiền thực."
      }
    ],
    vocabulary: {
      実績: {
        collocationJa: "実績を集計する／実績を上げる／前年度の実績と比較する",
        collocationVi: "tổng hợp / đạt kết quả / so năm trước",
        exampleJa: "返品を除いた実績を支店別に集計した。",
        exampleVi: "trừ trả hàng"
      },
      目標値: {
        collocationJa: "目標値を設定する／目標値に達する／目標値を下回る",
        collocationVi: "đặt / đạt / hụt mục tiêu",
        exampleJa: "年間の目標値を四半期に配分した。",
        exampleVi: "chia theo quý"
      },
      着地見込み: {
        collocationJa: "着地見込みを下げる／着地見込みを修正する／今期の着地見込み",
        collocationVi: "hạ / sửa / dự báo kỳ này",
        exampleJa: "週末の注文を含めて着地見込みを出した。",
        exampleVi: "tính cuối tuần"
      },
      達成率: {
        collocationJa: "達成率を算出する／達成率を高める／目標に対する達成率",
        collocationVi: "tính / nâng / tỷ lệ đạt đích",
        exampleJa: "月の途中で達成率が八割を超えた。",
        exampleVi: "vượt tám phần"
      },
      案件確度: {
        collocationJa: "案件確度を見直す／案件確度を引き上げる／案件確度の低下",
        collocationVi: "xét / nâng / giảm khả năng chốt",
        exampleJa: "見積書の提出だけでは案件確度を上げない。",
        exampleVi: "chưa đủ căn cứ"
      },
      下振れ: {
        collocationJa: "下振れに備える／業績の下振れを見込む／下振れの幅を抑える",
        collocationVi: "phòng hụt / lường kết quả hụt / giảm mức hụt",
        exampleJa: "返品による売上の下振れを月報に記した。",
        exampleVi: "hụt do trả hàng"
      }
    },
    grammar: {
      "～にとどまる見込みです": {
        structureJa:
          "数量を表す語に付けて、「期待した水準まで伸びない」という評価を込めた予測を述べる。期の途中でこれからの着地を言うときに使い、集計が済んだ後は「にとどまりました」と過去形に変える。今の実績を報告しているだけなら、評価を入れず「現時点では八十二％です」と言えばよい。例：目標が前年より高いため、金額が増えても達成率は九割弱にとどまる見込みです。",
        contrastJa:
          "期末の達成率は九割にとどまる見込みです。（これからの予測）／先月の達成率は九割にとどまりました。（確定した結果）",
        contrastVi: "dự báo / đã chốt",
        pitfallVi: "Số hiện tại dùng です"
      },
      "～を加味すると": {
        structureJa:
          "名詞に付けて、もとの数字に別の事情を足して考え直すことを表す。「来週の納品分を加味すると」なら、今の実績にまだ入っていない分を入れた見方になる。逆に、数字に入れていないことを断るときは「加味していません」と言う。どちらなのかを示さないと、同じ数字でも誤解を招く。例：昨日の注文を加味すると、実績はあと少し増える。",
        contrastJa:
          "来週の納品分を加味すると、達成率は上がります。（入れて考えた数字）／この達成率には、来週の納品分を加味していません。（まだ入れていない数字）",
        contrastVi: "đã tính / chưa tính",
        pitfallVi: "Nói rõ số gồm gì"
      }
    },
    productionTasks: [
      {
        promptJa:
          "採用目標は百人で、今日までに七十人が入社しました。対象を明示して進捗を報告してください",
        promptVi: "Báo tỷ lệ",
        modelJa: "本日までの入社人数で見ると、現時点の達成率は七十パーセントです。",
        modelVi: "đã vào làm 70%"
      },
      {
        promptJa: "研修の目標は五十人、修了者は四十人です。申込者を含めず達成度を伝えてください",
        promptVi: "Báo tỷ lệ",
        modelJa: "修了者に限ると、現時点の達成率は八十パーセントです。",
        modelVi: "hoàn thành 80%"
      }
    ]
  },
  "j2-w03-l02": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "このまま期末を迎えると、目標に届きますか。",
        reading: "このままきまつをむかえると、もくひょうにとどきますか。",
        vietnamese: "Cứ thế này cuối kỳ có đạt không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "着地は九十二％にとどまる見込みです。",
        reading: "ちゃくちはきゅうじゅうにパーセントにとどまるみこみです。",
        vietnamese: "Dự kiến chốt chỉ ở mức 92%."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "今の実績から十ポイント増えるのですね。",
        reading: "いまのじっせきからじゅうポイントふえるのですね。",
        vietnamese: "Tức là hơn hiện tại mười điểm."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、納品日が決まった注文を加えています。",
        reading: "はい、のうひんびがきまったちゅうもんをくわえています。",
        vietnamese: "Vâng, đã cộng đơn chốt ngày giao."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "契約前の案件も含めていますか。",
        reading: "けいやくまえのあんけんもふくめていますか。",
        vietnamese: "Gồm cả vụ chưa ký à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "いいえ、今回は確定分に限りました。",
        reading: "いいえ、こんかいはかくていぶんにかぎりました。",
        vietnamese: "Không, chỉ tính phần chắc chắn."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "それなら、まだ伸びる余地はありますね。",
        reading: "それなら、まだのびるよちはありますね。",
        vietnamese: "Vậy vẫn còn dư địa tăng."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "今週の商談がまとまれば、上積みが可能です。",
        reading: "こんしゅうのしょうだんがまとまれば、うわづみがかのうです。",
        vietnamese: "Tuần này chốt được đàm phán thì tăng thêm."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "いつ見直せますか。",
        reading: "いつみなおせますか。",
        vietnamese: "Khi nào xem lại được?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "金曜日の商談後に改めて試算します。",
        reading: "きんようびのしょうだんごにあらためてしさんします。",
        vietnamese: "Tôi tính lại sau đàm phán thứ sáu."
      }
    ],
    vocabulary: {
      実績: {
        collocationJa: "実績を集計する／実績を上げる／前年度の実績と比較する",
        collocationVi: "tổng hợp / đạt kết quả / so năm trước",
        exampleJa: "月末の実績が予測に近づいた。",
        exampleVi: "sát dự báo"
      },
      目標値: {
        collocationJa: "目標値を設定する／目標値に達する／目標値を下回る",
        collocationVi: "đặt / đạt / hụt mục tiêu",
        exampleJa: "予測が下がっても目標値は据え置いた。",
        exampleVi: "giữ mục tiêu"
      },
      着地見込み: {
        collocationJa: "着地見込みを下げる／着地見込みを修正する／今期の着地見込み",
        collocationVi: "hạ / sửa / dự báo kỳ này",
        exampleJa: "前回の着地見込みを二ポイント下げた。",
        exampleVi: "giảm hai điểm"
      },
      達成率: {
        collocationJa: "達成率を算出する／達成率を高める／目標に対する達成率",
        collocationVi: "tính / nâng / tỷ lệ đạt đích",
        exampleJa: "期末の達成率は九割台になりそうだ。",
        exampleVi: "dự trên chín phần"
      },
      案件確度: {
        collocationJa: "案件確度を見直す／案件確度を引き上げる／案件確度の低下",
        collocationVi: "xét / nâng / giảm khả năng chốt",
        exampleJa: "毎週の面談で案件確度を見直している。",
        exampleVi: "xét hằng tuần"
      },
      下振れ: {
        collocationJa: "下振れに備える／業績の下振れを見込む／下振れの幅を抑える",
        collocationVi: "phòng hụt / lường kết quả hụt / giảm mức hụt",
        exampleJa: "下振れが続き、予測の方法を改めた。",
        exampleVi: "đổi cách tính"
      }
    },
    grammar: {
      "～にとどまる見込みです": {
        structureJa:
          "目標に届かない予測にはこの形を、目標に届く予測には「に達する見込みです」を使う。同じ「九十二％」でも、目標が百なら「とどまる」、目標が九十なら「達する」となる。数字そのものではなく、期待と比べてどう評価するかで動詞が決まるので、比べる目標を先に示しておく。例：今週の商談がまとまらなければ、上積みは一ポイントにとどまる見込みです。",
        contrastJa:
          "着地は九十二％にとどまる見込みです。（目標に届かない）／着地は百二％に達する見込みです。（目標を超える）",
        contrastVi: "hụt / vượt chỉ tiêu",
        pitfallVi: "Đạt thì に達する"
      },
      "～を加味すると": {
        structureJa:
          "名詞の前では「確定分を加味した予測」のように「加味した」に変える。どんな数字なのかを一語で説明でき、表の見出しにも使いやすい。商談中の案件を入れるかどうかで予測は大きく変わるため、「商談中の案件は加味せず」と添えておけば、控えめに見た数字だと伝わる。例：金曜日の商談の結果を加味して、もう一度計算する。",
        contrastJa:
          "確定した注文を加味した予測です。（入れた材料を示す）／商談中の案件を加味せずに出した予測です。（除いた材料を示す）",
        contrastVi: "phần gồm / phần loại",
        pitfallVi: "Trước danh từ: 加味した"
      }
    },
    productionTasks: [
      {
        promptJa:
          "定員百人の講座で、申込者が八十人を超えそうにありません。期待との差を伝えてください",
        promptVi: "Dự báo",
        modelJa: "満席を見込んでいましたが、申込者は八十人にとどまる見込みです。",
        modelVi: "chỉ 80 người"
      },
      {
        promptJa:
          "十店舗の開店を予定していましたが、二店舗の工事が遅れています。今期の着地を述べてください",
        promptVi: "Dự báo",
        modelJa: "工事の遅れにより、今期の開店は八店舗にとどまる見込みです。",
        modelVi: "chỉ tám cửa hàng"
      }
    ]
  },
  "j2-w03-l03": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "売上が伸びているのに、なぜ予測を下げたのですか。",
        reading: "うりあげがのびているのに、なぜよそくをさげたのですか。",
        vietnamese: "Doanh thu tăng, sao hạ dự báo?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "大型案件の確度低下が主因です。",
        reading: "おおがたあんけんのかくどていかがしゅいんです。",
        vietnamese: "Chủ yếu vì đơn lớn khó chốt hơn."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "価格が合わなかったのですか。",
        reading: "かかくがあわなかったのですか。",
        vietnamese: "Do không khớp giá à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "いえ、先方の予算の承認が来期に延びました。",
        reading: "いえ、せんぽうのよさんのしょうにんがらいきにのびました。",
        vietnamese: "Không, họ dời duyệt ngân sách sang kỳ sau."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "注文そのものがなくなったわけではないのですね。",
        reading: "ちゅうもんそのものがなくなったわけではないのですね。",
        vietnamese: "Vậy chưa mất hẳn đơn nhỉ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、条件については合意しています。",
        reading: "はい、じょうけんについてはごういしています。",
        vietnamese: "Vâng, điều kiện đã thống nhất."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "ほかの案件にも同じ問題がありますか。",
        reading: "ほかのあんけんにもおなじもんだいがありますか。",
        vietnamese: "Vụ khác có bị vậy không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "ほかは予定どおりに進んでおります。",
        reading: "ほかはよていどおりにすすんでおります。",
        vietnamese: "Vụ khác vẫn đúng kế hoạch."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、その一件だけ分けて報告してください。",
        reading: "では、そのいっけんだけわけてほうこくしてください。",
        vietnamese: "Vậy báo riêng vụ đó nhé."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "承認の時期と金額を別の欄に記載します。",
        reading: "しょうにんのじきときんがくをべつのらんにきさいします。",
        vietnamese: "Tôi tách cột thời điểm duyệt và số tiền."
      }
    ],
    vocabulary: {
      実績: {
        collocationJa: "実績を集計する／実績を上げる／前年度の実績と比較する",
        collocationVi: "tổng hợp / đạt kết quả / so năm trước",
        exampleJa: "受注の延期は今期の実績に響いた。",
        exampleVi: "hoãn đơn"
      },
      目標値: {
        collocationJa: "目標値を設定する／目標値に達する／目標値を下回る",
        collocationVi: "đặt / đạt / hụt mục tiêu",
        exampleJa: "大型契約を見込んで目標値を高く設定した。",
        exampleVi: "kỳ vọng đơn lớn"
      },
      着地見込み: {
        collocationJa: "着地見込みを下げる／着地見込みを修正する／今期の着地見込み",
        collocationVi: "hạ / sửa / dự báo kỳ này",
        exampleJa: "契約日の変更で着地見込みを修正した。",
        exampleVi: "đổi ngày ký"
      },
      達成率: {
        collocationJa: "達成率を算出する／達成率を高める／目標に対する達成率",
        collocationVi: "tính / nâng / tỷ lệ đạt đích",
        exampleJa: "一件の失注で達成率が大きく下がった。",
        exampleVi: "mất đơn lớn"
      },
      案件確度: {
        collocationJa: "案件確度を見直す／案件確度を引き上げる／案件確度の低下",
        collocationVi: "xét / nâng / giảm khả năng chốt",
        exampleJa: "先方の予算が凍結されて案件確度が下がった。",
        exampleVi: "đóng băng vốn"
      },
      下振れ: {
        collocationJa: "下振れに備える／業績の下振れを見込む／下振れの幅を抑える",
        collocationVi: "phòng hụt / lường kết quả hụt / giảm mức hụt",
        exampleJa: "契約の持ち越しによる下振れが最も大きい。",
        exampleVi: "hụt do dời ký"
      }
    },
    grammar: {
      "～にとどまる見込みです": {
        structureJa:
          "予測の数字だけでは、なぜ届かないのかが伝わらない。そこで、「大型案件が来期に延びたため」と主な原因を前に置く。原因が一つなら「ため」、いくつかあるなら「などの影響で」とまとめる。原因が外にあっても、「残念ながら」のような感想より、いつ取り戻せるのかを続けるほうが役に立つ。例：先方の承認が遅れているため、今期の受注は二件にとどまる見込みです。",
        contrastJa:
          "大型案件が来期に延びたため、今期は九割にとどまる見込みです。（原因を示す）／残念ながら、今期は九割にとどまる見込みです。（感想だけを添える）",
        contrastVi: "nguyên nhân / than tiếc",
        pitfallVi: "Nguyên nhân đứng trước"
      },
      "～を加味すると": {
        structureJa:
          "「含めると」は、合計の中にそのまま入れることを表す。「加味すると」は、確度や時期といった数字になりにくい事情を、程度を考えて反映させるときにも使える。契約の金額は「含める」、契約が決まる見込みの高さは「加味する」と考えると選びやすい。例：承認が延びる可能性を加味すると、この案件は来期に入れるのが妥当だ。",
        contrastJa:
          "案件の確度を加味すると、予測は下がります。（程度を考えて反映する）／この案件の金額を含めると、合計は目標を超えます。（そのまま足す）",
        contrastVi: "cân nhắc / cộng thẳng",
        pitfallVi: "Cộng tiền: 含める"
      }
    },
    productionTasks: [
      {
        promptJa:
          "展示会の商談件数は増えましたが、成約予測が下がりました。大口の見通しから説明してください",
        promptVi: "Nêu nguyên nhân",
        modelJa: "大口案件の確度低下が主因です。先方が購入の時期を見直しています。",
        modelVi: "khách xét lại"
      },
      {
        promptJa: "更新の見込みが下がった理由を聞かれました。主要顧客の方針変更を挙げてください",
        promptVi: "Nêu nguyên nhân",
        modelJa: "主要顧客の方針変更に伴う更新案件の確度低下が主因です。",
        modelVi: "đổi chính sách"
      }
    ]
  },
  "j2-w03-l04": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "夏の注文が減る分は、どう計算しましたか。",
        reading: "なつのちゅうもんがへるぶんは、どうけいさんしましたか。",
        vietnamese: "Đơn giảm mùa hè tính thế nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "季節要因を加味すると下振れ幅は三％です。",
        reading: "きせつよういんをかみするとしたぶれはばはさんパーセントです。",
        vietnamese: "Tính yếu tố mùa vụ thì hụt 3%."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "何と比べた数字ですか。",
        reading: "なにとくらべたすうじですか。",
        vietnamese: "Con số đó so với gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "夏の影響を入れる前の予測と比較しました。",
        reading: "なつのえいきょうをいれるまえのよそくとひかくしました。",
        vietnamese: "So dự báo trước khi tính mùa hè."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "目標との差ではないのですね。",
        reading: "もくひょうとのさではないのですね。",
        vietnamese: "Không phải chênh với chỉ tiêu nhỉ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、前年の夏の注文を参考にしています。",
        reading: "はい、ぜんねんのなつのちゅうもんをさんこうにしています。",
        vietnamese: "Vâng, tôi dựa vào đơn hè năm trước."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "今年だけの事情もありませんか。",
        reading: "ことしだけのじじょうもありませんか。",
        vietnamese: "Năm nay có gì riêng không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "工場の休みが去年より一日ほど長くなります。",
        reading: "こうじょうのやすみがきょねんよりいちにちほどながくなります。",
        vietnamese: "Xưởng nghỉ dài hơn năm ngoái một ngày."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "その影響も分けて見せてください。",
        reading: "そのえいきょうもわけてみせてください。",
        vietnamese: "Tách cả phần đó cho tôi xem."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "休日の影響は別に計算してご報告します。",
        reading: "きゅうじつのえいきょうはべつにけいさんしてごほうこくします。",
        vietnamese: "Tôi tính riêng phần ngày nghỉ rồi báo."
      }
    ],
    vocabulary: {
      実績: {
        collocationJa: "実績を集計する／実績を上げる／前年度の実績と比較する",
        collocationVi: "tổng hợp / đạt kết quả / so năm trước",
        exampleJa: "前年の夏の実績を比較に使った。",
        exampleVi: "so hè trước"
      },
      目標値: {
        collocationJa: "目標値を設定する／目標値に達する／目標値を下回る",
        collocationVi: "đặt / đạt / hụt mục tiêu",
        exampleJa: "繁忙期だけ目標値を引き上げた。",
        exampleVi: "tăng mùa cao điểm"
      },
      着地見込み: {
        collocationJa: "着地見込みを下げる／着地見込みを修正する／今期の着地見込み",
        collocationVi: "hạ / sửa / dự báo kỳ này",
        exampleJa: "季節ごとの注文数から着地見込みを求めた。",
        exampleVi: "tính theo mùa"
      },
      達成率: {
        collocationJa: "達成率を算出する／達成率を高める／目標に対する達成率",
        collocationVi: "tính / nâng / tỷ lệ đạt đích",
        exampleJa: "夏と冬では同じ売上でも達成率が異なる。",
        exampleVi: "khác theo mùa"
      },
      案件確度: {
        collocationJa: "案件確度を見直す／案件確度を引き上げる／案件確度の低下",
        collocationVi: "xét / nâng / giảm khả năng chốt",
        exampleJa: "季節の変動と案件確度の変化を分けて分析した。",
        exampleVi: "tách mùa vụ"
      },
      下振れ: {
        collocationJa: "下振れに備える／業績の下振れを見込む／下振れの幅を抑える",
        collocationVi: "phòng hụt / lường kết quả hụt / giảm mức hụt",
        exampleJa: "雨の日が続く場合の下振れを試算した。",
        exampleVi: "tính khi mưa"
      }
    },
    grammar: {
      "～にとどまる見込みです": {
        structureJa:
          "悪い影響が思ったより小さいときにも使える。「減少は三％にとどまる見込みです」と言えば、もっと減ると心配していた相手を安心させる報告になる。売上のような増えてほしいものに付けば残念な知らせ、減少や損失に付けばよい知らせになる。何が主語なのかを省かないようにする。例：工場の休みは一日延びるだけなので、影響は小さい範囲にとどまる見込みです。",
        contrastJa:
          "売上の伸びは三％にとどまる見込みです。（期待より小さい）／売上の減少は三％にとどまる見込みです。（心配したより小さい）",
        contrastVi: "tin buồn / tin mừng",
        pitfallVi: "Nêu rõ cái gì dừng ở 3%"
      },
      "～を加味すると": {
        structureJa:
          "前には「季節要因」「休日の影響」のような、もとの計算に入っていない要素が来る。数字が下がる場合も上がる場合もあり、「足す」という意味に限らない。どれだけ変わったのかを言うときは、必ず要素を入れる前の数字と並べる。目標との差と取り違えられるのを防ぐためである。例：工場の休みも加味すると、七月の出荷はさらに少なくなる。",
        contrastJa:
          "季節要因を加味すると、予測は三％下がります。（要素を入れた前後の差）／目標と比べると、予測は八％低くなっています。（目標との差）",
        contrastVi: "so trước sau / so chỉ tiêu",
        pitfallVi: "加味 có thể làm giảm"
      }
    },
    productionTasks: [
      {
        promptJa:
          "雨が続けば来場者は当初の予想を五パーセント下回ります。天候を含めた結果を伝えてください",
        promptVi: "Tính mùa vụ",
        modelJa: "天候の影響を加味すると、当初の来場予測に対する下振れ幅は五パーセントです。",
        modelVi: "hụt 5%"
      },
      {
        promptJa:
          "休業日が増え、生産量が計画より二パーセント減ります。基準を示して報告してください",
        promptVi: "Tính mùa vụ",
        modelJa: "休業日の増加を加味すると、計画に対する下振れ幅は二パーセントです。",
        modelVi: "hụt 2%"
      }
    ]
  },
  "j2-w03-l05": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "目標までの八ポイントをどう補うつもりですか。",
        reading: "もくひょうまでのはちポイントをどうおぎなうつもりですか。",
        vietnamese: "Tám điểm còn thiếu định bù sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "既存顧客への追加提案で不足分を補います。",
        reading: "きそんこきゃくへのついかていあんでふそくぶんをおぎないます。",
        vietnamese: "Đề xuất thêm cho khách hiện có."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "今から新しい商品を勧めるのですか。",
        reading: "いまからあたらしいしょうひんをすすめるのですか。",
        vietnamese: "Giờ mới chào hàng mới à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "まず、利用中のサービスの更新を提案します。",
        reading: "まず、りようちゅうのサービスのこうしんをていあんします。",
        vietnamese: "Trước hết đề xuất gia hạn dịch vụ đang dùng."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "更新だけで足りますか。",
        reading: "こうしんだけでたりますか。",
        vietnamese: "Chỉ gia hạn có đủ không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "利用が増えたお客様には追加の契約もご案内します。",
        reading: "りようがふえたおきゃくさまにはついかのけいやくもごあんないします。",
        vietnamese: "Khách dùng nhiều hơn thì mời ký thêm."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "必要のない契約を勧めてはいけませんよ。",
        reading: "ひつようのないけいやくをすすめてはいけませんよ。",
        vietnamese: "Đừng mời hợp đồng họ không cần."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "利用の記録を見て、必要な内容だけご提案します。",
        reading: "りようのきろくをみて、ひつようなないようだけごていあんします。",
        vietnamese: "Tôi xem dữ liệu dùng, chỉ đề xuất thứ cần."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "最初の訪問はいつですか。",
        reading: "さいしょのほうもんはいつですか。",
        vietnamese: "Bao giờ đi thăm lần đầu?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "明日の午後、営業と一緒に伺います。",
        reading: "あしたのごご、えいぎょうといっしょにうかがいます。",
        vietnamese: "Chiều mai, cùng kinh doanh."
      }
    ],
    vocabulary: {
      実績: {
        collocationJa: "実績を集計する／実績を上げる／前年度の実績と比較する",
        collocationVi: "tổng hợp / đạt kết quả / so năm trước",
        exampleJa: "訪問後の実績を顧客別に追った。",
        exampleVi: "theo từng khách"
      },
      目標値: {
        collocationJa: "目標値を設定する／目標値に達する／目標値を下回る",
        collocationVi: "đặt / đạt / hụt mục tiêu",
        exampleJa: "一社当たりの提案数に目標値を設けた。",
        exampleVi: "chỉ tiêu đề xuất"
      },
      着地見込み: {
        collocationJa: "着地見込みを下げる／着地見込みを修正する／今期の着地見込み",
        collocationVi: "hạ / sửa / dự báo kỳ này",
        exampleJa: "追加提案が通れば着地見込みは改善する。",
        exampleVi: "tăng nếu chốt"
      },
      達成率: {
        collocationJa: "達成率を算出する／達成率を高める／目標に対する達成率",
        collocationVi: "tính / nâng / tỷ lệ đạt đích",
        exampleJa: "提案を増やしても達成率はすぐには上がらない。",
        exampleVi: "cần thời gian"
      },
      案件確度: {
        collocationJa: "案件確度を見直す／案件確度を引き上げる／案件確度の低下",
        collocationVi: "xét / nâng / giảm khả năng chốt",
        exampleJa: "担当者が更新の意向を示し、案件確度が上がった。",
        exampleVi: "muốn gia hạn"
      },
      下振れ: {
        collocationJa: "下振れに備える／業績の下振れを見込む／下振れの幅を抑える",
        collocationVi: "phòng hụt / lường kết quả hụt / giảm mức hụt",
        exampleJa: "更新の提案を早めて下振れに備えた。",
        exampleVi: "đề xuất sớm"
      }
    },
    grammar: {
      "～にとどまる見込みです": {
        structureJa:
          "「に」の前には、最後にたどり着く水準を置く。足りない分を置くと意味が変わり、「八ポイントにとどまる」では全体で八ポイントしかないことになってしまう。不足を言いたいなら「八ポイント不足する見込みです」とする。補う策を説明する前に、この二つをはっきり分けておきたい。例：更新の提案だけでは、補えるのは五ポイントにとどまる見込みです。",
        contrastJa:
          "このままでは九十二％にとどまる見込みです。（到達する水準）／このままでは八ポイント不足する見込みです。（足りない分）",
        contrastVi: "mức đạt / mức thiếu",
        pitfallVi: "Trước に là mức đạt"
      },
      "～を加味すると": {
        structureJa:
          "「踏まえると」は、事実や経緯を土台にして次の判断を導くときに使う。「加味すると」は、すでにある案に要素を足して調整する感じになる。利用の記録を見て提案の内容を決めるなら「記録を踏まえると」、決めた案に更新の時期も考えに入れるなら「時期も加味すると」が合う。判断の材料を増やすという意味なので、元になる書類が手元になくても、口頭の相談で使える。例：利用が増えたことを加味すると、上位の契約を案内してもよい。／契約の更新が近いお客様の数も加味すると、訪問の順番は変わってきます。",
        contrastJa:
          "利用の記録を踏まえると、この契約が合っています。（判断の土台）／更新の時期も加味すると、提案は来月がよさそうです。（追加の要素）",
        contrastVi: "nền tảng / yếu tố thêm",
        pitfallVi: "加味 là tính thêm một yếu tố khi cân nhắc."
      }
    },
    productionTasks: [
      {
        promptJa: "空室が残る貸し会議室で、以前の利用者に追加の利用を提案してください",
        promptVi: "Bù thiếu",
        modelJa: "以前ご利用いただいた企業への平日利用の追加提案で不足分を補います。",
        modelVi: "chào ngày thường"
      },
      {
        promptJa:
          "保守契約の売上が足りません。すでに機器を購入した顧客に何を勧めるか述べてください",
        promptVi: "Bù thiếu",
        modelJa: "機器をお使いのお客様への定期点検の追加提案で不足分を補います。",
        modelVi: "chào bảo dưỡng"
      }
    ]
  },
  "j2-w03-review": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "値引きで売上を増やす案はどうですか。",
        reading: "ねびきでうりあげをふやすあんはどうですか。",
        vietnamese: "Giảm giá để tăng doanh thu nhé?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "現状は目標の八十二パーセントで、期末でも九十二パーセントの見込みです。",
        reading:
          "げんじょうはもくひょうのはちじゅうにパーセントで、きまつでもきゅうじゅうにパーセントのみこみです。",
        vietnamese: "Hiện đạt 82%, cuối kỳ cũng chỉ dự kiến 92%."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "そこまで差がある理由は何ですか。",
        reading: "そこまでさがあるりゆうはなんですか。",
        vietnamese: "Vì sao hụt nhiều vậy?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "大型の契約が来期に延びそうなためです。",
        reading: "おおがたのけいやくがらいきにのびそうなためです。",
        vietnamese: "Vì hợp đồng lớn có vẻ dời sang kỳ sau."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "夏の影響も考えましたか。",
        reading: "なつのえいきょうもかんがえましたか。",
        vietnamese: "Đã tính mùa hè chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、季節による減少も含めた数字です。",
        reading: "はい、きせつによるげんしょうもふくめたすうじです。",
        vietnamese: "Rồi, gồm cả phần giảm theo mùa."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、価格を下げて注文を増やしましょうか。",
        reading: "では、かかくをさげてちゅうもんをふやしましょうか。",
        vietnamese: "Vậy hạ giá để tăng đơn nhé?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "利益が減りますので、まず今のお客様に追加の利用を提案させてください。",
        reading:
          "りえきがへりますので、まずいまのおきゃくさまについかのりようをていあんさせてください。",
        vietnamese: "Lãi sẽ giảm, xin mời khách hiện tại dùng thêm trước."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "利益を守れるなら、その案で進めてください。",
        reading: "りえきをまもれるなら、そのあんですすめてください。",
        vietnamese: "Giữ được lãi thì cứ làm."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "売上と利益の両方を週ごとに確認します。",
        reading: "うりあげとりえきのりょうほうをしゅうごとにかくにんします。",
        vietnamese: "Tôi theo dõi doanh thu và lãi hằng tuần."
      }
    ],
    vocabulary: {
      実績: {
        collocationJa: "実績を集計する／実績を上げる／前年度の実績と比較する",
        collocationVi: "tổng hợp / đạt kết quả / so năm trước",
        exampleJa: "値引き後の金額で実績を計算した。",
        exampleVi: "sau giảm giá"
      },
      目標値: {
        collocationJa: "目標値を設定する／目標値に達する／目標値を下回る",
        collocationVi: "đặt / đạt / hụt mục tiêu",
        exampleJa: "利益率の目標値を下回る注文は受けられない。",
        exampleVi: "giữ biên lãi"
      },
      着地見込み: {
        collocationJa: "着地見込みを下げる／着地見込みを修正する／今期の着地見込み",
        collocationVi: "hạ / sửa / dự báo kỳ này",
        exampleJa: "値引きの影響を着地見込みに反映した。",
        exampleVi: "tính giảm giá"
      },
      達成率: {
        collocationJa: "達成率を算出する／達成率を高める／目標に対する達成率",
        collocationVi: "tính / nâng / tỷ lệ đạt đích",
        exampleJa: "売上と利益の達成率を並べて示した。",
        exampleVi: "so doanh thu và lãi"
      },
      案件確度: {
        collocationJa: "案件確度を見直す／案件確度を引き上げる／案件確度の低下",
        collocationVi: "xét / nâng / giảm khả năng chốt",
        exampleJa: "価格に合意しても納期が未定なら案件確度は低い。",
        exampleVi: "chưa chốt hạn"
      },
      下振れ: {
        collocationJa: "下振れに備える／業績の下振れを見込む／下振れの幅を抑える",
        collocationVi: "phòng hụt / lường kết quả hụt / giảm mức hụt",
        exampleJa: "値引きによる利益の下振れを抑えた。",
        exampleVi: "hạn chế hụt lãi"
      }
    },
    grammar: {
      "～にとどまる見込みです": {
        structureJa:
          "「とどまらず」と否定にすると、「その範囲を超えて広がる」という別の意味になる。「影響は一部門にとどまらず、全社に及ぶ」のように使う。「とどまる見込みです」は小さく収まる予測、「とどまらず」は大きく広がる説明なので、報告書では形の違いに気をつけて読み分ける。例：値引きをしても、注文の増加はわずかにとどまる見込みです。",
        contrastJa:
          "値引きの影響は一部の商品にとどまる見込みです。（範囲が狭い）／値引きの影響は一部の商品にとどまらず、全体に及びます。（範囲が広がる）",
        contrastVi: "gói gọn / lan rộng",
        pitfallVi: "とどまらず nghĩa ngược"
      },
      "～を加味すると": {
        structureJa:
          "「加味しても」と「も」を使うと、要素を足しても結論が変わらないことを示せる。「追加の提案を加味しても、目標には届きません」と言えば、見落としではなく、入れたうえでの厳しい結論だと伝わる。結論が変わるときは「加味すると」、変わらないときは「加味しても」と使い分ける。例：利益の減少を加味すると、値引きの効果は見かけほど大きくない。",
        contrastJa:
          "追加の提案を加味すると、目標に届きます。（結論が変わる）／追加の提案を加味しても、目標には届きません。（結論は変わらない）",
        contrastVi: "đổi / không đổi kết luận",
        pitfallVi: "Không đổi thì dùng ても"
      }
    },
    productionTasks: [
      {
        promptJa:
          "客室の稼働率は今六割、月末予測は七割です。団体予約の延期と対策を報告してください",
        promptVi: "Cân nhắc lãi",
        modelJa:
          "現在の稼働率は六割で、団体予約の延期により月末でも七割にとどまる見込みです。常連のお客様に延泊をご提案します。",
        modelVi: "mời ở thêm"
      },
      {
        promptJa: "売上が伸びても利益が計画を下回ります。送料を考慮して改善策を提案してください",
        promptVi: "Cân nhắc lãi",
        modelJa:
          "送料を加味すると利益は計画の九割にとどまる見込みです。まとめて発送する方法を提案します。",
        modelVi: "gộp lô giao"
      }
    ]
  },
  "j2-w03-checkpoint": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "役員にはどの数字から説明しますか。",
        reading: "やくいんにはどのすうじからせつめいしますか。",
        vietnamese: "Trình ban lãnh đạo số nào trước?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "まず実績の八十二パーセントと着地の九十二パーセントを分けてお伝えします。",
        reading:
          "まずじっせきのはちじゅうにパーセントとちゃくちのきゅうじゅうにパーセントをわけておつたえします。",
        vietnamese: "Tôi tách riêng thực tế 82% và dự kiến 92%."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "前の予測から下がった理由も必要です。",
        reading: "まえのよそくからさがったりゆうもひつようです。",
        vietnamese: "Cần cả lý do hạ dự báo."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "大口の契約が遅れる可能性を説明します。",
        reading: "おおぐちのけいやくがおくれるかのうせいをせつめいします。",
        vietnamese: "Tôi nêu khả năng hợp đồng lớn bị chậm."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "季節の影響を二回も引いていませんか。",
        reading: "きせつのえいきょうをにかいもひいていませんか。",
        vietnamese: "Có trừ mùa vụ hai lần không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "三パーセントの下振れはすでに予測に含めています。",
        reading: "さんパーセントのしたぶれはすでによそくにふくめています。",
        vietnamese: "Mức hụt 3% đã nằm trong dự báo."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "追加の提案が通った分はどうしますか。",
        reading: "ついかのていあんがとおったぶんはどうしますか。",
        vietnamese: "Đề xuất thêm được duyệt thì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "納品が決まってから予測を更新します。",
        reading: "のうひんがきまってからよそくをこうしんします。",
        vietnamese: "Chốt giao hàng mới cập nhật dự báo."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、次の報告までに何ができますか。",
        reading: "では、つぎのほうこくまでになにができますか。",
        vietnamese: "Trước kỳ báo sau làm được gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "既存のお客様に連絡し、追加の注文を受けられるか確認いたします。",
        reading:
          "きそんのおきゃくさまにれんらくし、ついかのちゅうもんをうけられるかかくにんいたします。",
        vietnamese: "Tôi liên hệ khách cũ xem có thêm đơn không."
      }
    ],
    vocabulary: {
      実績: {
        collocationJa: "実績を集計する／実績を上げる／前年度の実績と比較する",
        collocationVi: "tổng hợp / đạt kết quả / so năm trước",
        exampleJa: "入金と売上の実績を分けて示した。",
        exampleVi: "tách thu tiền"
      },
      目標値: {
        collocationJa: "目標値を設定する／目標値に達する／目標値を下回る",
        collocationVi: "đặt / đạt / hụt mục tiêu",
        exampleJa: "会議の冒頭で各支店の目標値を読み上げた。",
        exampleVi: "đọc chỉ tiêu"
      },
      着地見込み: {
        collocationJa: "着地見込みを下げる／着地見込みを修正する／今期の着地見込み",
        collocationVi: "hạ / sửa / dự báo kỳ này",
        exampleJa: "経営会議の前日に着地見込みを更新した。",
        exampleVi: "cập nhật trước họp"
      },
      達成率: {
        collocationJa: "達成率を算出する／達成率を高める／目標に対する達成率",
        collocationVi: "tính / nâng / tỷ lệ đạt đích",
        exampleJa: "支店別の達成率を地図に色で示した。",
        exampleVi: "tô bản đồ"
      },
      案件確度: {
        collocationJa: "案件確度を見直す／案件確度を引き上げる／案件確度の低下",
        collocationVi: "xét / nâng / giảm khả năng chốt",
        exampleJa: "契約直前の確認で案件確度を再評価した。",
        exampleVi: "xét trước ký"
      },
      下振れ: {
        collocationJa: "下振れに備える／業績の下振れを見込む／下振れの幅を抑える",
        collocationVi: "phòng hụt / lường kết quả hụt / giảm mức hụt",
        exampleJa: "最悪の場合の下振れも役員に伝えた。",
        exampleVi: "báo mức xấu nhất"
      }
    },
    grammar: {
      "～にとどまる見込みです": {
        structureJa:
          "「見込み」は根拠のある予測、「予定」は自分たちで決めた計画を表す。売上の着地は相手のあることなので「予定」とは言わない。一方、次に報告する日は自分で決められるので「予定」が合う。役員への説明でこの二つを混ぜると、約束したことと読んでいることの区別がつかなくなる。例：大口の契約が遅れた場合、着地は前回の予測を下回る水準にとどまる見込みです。",
        contrastJa:
          "着地は九十二％にとどまる見込みです。（根拠のある予測）／予測の更新は来週の月曜日に行う予定です。（自分で決めた計画）",
        contrastVi: "dự báo / kế hoạch",
        pitfallVi: "Doanh thu không 予定"
      },
      "～を加味すると": {
        structureJa:
          "すでに入れた要素をもう一度入れると、影響を二重に数えてしまう。それを防ぐために「季節要因は加味済みです」と状態を示しておく。「済み」は名詞のように使い、「加味済みの数字」とも言える。質問されてから答えるより、表の注に書いておくほうが、役員の疑問を先に解ける。例：納品が決まった分だけを加味し、提案中の分は表の外に書く。",
        contrastJa:
          "季節要因はすでに加味済みです。（もう入っている）／季節要因はこれから加味します。（まだ入っていない）",
        contrastVi: "đã tính / sắp tính",
        pitfallVi: "加味済み thì đừng trừ nữa"
      }
    },
    productionTasks: [
      {
        promptJa:
          "新規会員は目標の七割です。春の需要を含めても八割です。原因とともに説明してください",
        promptVi: "Báo lãnh đạo",
        modelJa:
          "現時点の達成率は七割です。団体加入の延期が響き、春の需要を加味しても八割にとどまる見込みです。",
        modelVi: "hoãn đăng ký nhóm"
      },
      {
        promptJa: "受講者数が足りません。法人の申込確度と既存顧客を使った対策をまとめてください",
        promptVi: "Báo lãnh đạo",
        modelJa:
          "法人案件の確度低下が主因です。既存のお客様への上級講座の追加提案で不足分を補います。",
        modelVi: "chào lớp nâng cao"
      }
    ]
  }
};
