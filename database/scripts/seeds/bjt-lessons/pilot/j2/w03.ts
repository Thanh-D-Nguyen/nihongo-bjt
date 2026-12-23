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
        vietnamese: "Đạt bao nhiêu rồi?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "現時点の達成率は八十二パーセントです。",
        reading: "げんじてんのたっせいりつははちじゅうにパーセントです。",
        vietnamese: "Hiện đạt 82%."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "昨日の注文も入っていますか。",
        reading: "きのうのちゅうもんもはいっていますか。",
        vietnamese: "Gồm đơn hôm qua?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "納品が済んだ注文だけを計上しました。",
        reading: "のうひんがすんだちゅうもんだけをけいじょうしました。",
        vietnamese: "Chỉ hàng đã giao."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、注文の残りはいつ入りますか。",
        reading: "では、ちゅうもんののこりはいつはいりますか。",
        vietnamese: "Phần còn lại khi nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "来週の納品後に加える予定です。",
        reading: "らいしゅうののうひんごにくわえるよていです。",
        vietnamese: "Sau giao tuần tới."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "前年の同じ時期と比べてどうですか。",
        reading: "ぜんねんのおなじじきとくらべてどうですか。",
        vietnamese: "So cùng kỳ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "金額は増えましたが、目標も高くなっています。",
        reading: "きんがくはふえましたが、もくひょうもたかくなっています。",
        vietnamese: "Cả hai đều tăng."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "率だけでは判断できませんね。",
        reading: "りつだけでははんだんできませんね。",
        vietnamese: "Cần thêm số tiền."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "次の資料には実績の金額も併記します。",
        reading: "つぎのしりょうにはじっせきのきんがくもへいきします。",
        vietnamese: "Sẽ ghi kèm số tiền."
      }
    ],
    vocabulary: {
      実績: {
        collocationJa: "実績を集計する／実績を上げる／前年度の実績と比較する",
        collocationVi: "tổng hợp",
        exampleJa: "返品を除いた実績を支店別に集計した。",
        exampleVi: "trừ trả hàng"
      },
      目標値: {
        collocationJa: "目標値を設定する／目標値に達する／目標値を下回る",
        collocationVi: "đặt đích",
        exampleJa: "年間の目標値を四半期に配分した。",
        exampleVi: "chia theo quý"
      },
      着地見込み: {
        collocationJa: "着地見込みを下げる／着地見込みを修正する／今期の着地見込み",
        collocationVi: "hạ dự báo",
        exampleJa: "週末の注文を含めて着地見込みを出した。",
        exampleVi: "tính cuối tuần"
      },
      達成率: {
        collocationJa: "達成率を算出する／達成率を高める／目標に対する達成率",
        collocationVi: "tính tỷ lệ",
        exampleJa: "月の途中で達成率が八割を超えた。",
        exampleVi: "vượt tám phần"
      },
      案件確度: {
        collocationJa: "案件確度を見直す／案件確度を引き上げる／案件確度の低下",
        collocationVi: "xét khả năng chốt",
        exampleJa: "見積書の提出だけでは案件確度を上げない。",
        exampleVi: "chưa đủ căn cứ"
      },
      下振れ: {
        collocationJa: "下振れに備える／業績の下振れを見込む／下振れの幅を抑える",
        collocationVi: "phòng hụt",
        exampleJa: "返品による売上の下振れを月報に記した。",
        exampleVi: "hụt do trả hàng"
      }
    },
    grammar: {
      "～にとどまる見込みです": {
        structureJa:
          "数量や割合を表す名詞＋にとどまる見込みです。目標や前回の予想に届かないという評価を含めて、期間の終わりにどこまで到達するかを述べる。「に」の前には到達する水準を置き、そこまでの不足分とは区別する。まだ確定していない見通しを伝える表現なので、集計が終わった時点の報告では「にとどまりました」に切り替える。増収でも伸びが予想より小さい場合に使える。",
        contrastJa:
          "今期の集計では前期比二割増にとどまる見込みです。（三割増を期待していた）／今期の集計では前期比二割増の見込みです。（増加の予想だけを述べる）",
        contrastVi: "thấp hơn kỳ vọng",
        pitfallVi: "に chỉ mức đạt, không chỉ phần thiếu"
      },
      "～を加味すると": {
        structureJa:
          "判断に加える材料を表す名詞＋を加味すると。すでに出した数値や判断に別の要素を織り込んだ結果を述べる。何を基準にして何を追加したかが分かるよう、元の試算を示してから用いる。影響が小さい場合にも大きい場合にも使え、必ずしも数字が増えるとは限らない。すでに含めた要素をもう一度加えることのないよう、集計の範囲を先に確認する。",
        contrastJa:
          "今期の集計では解約を加味すると純増は十件です。（解約分を差し引いて判断）／今期の集計では新規契約が十件です。（新規だけの集計）",
        contrastVi: "tính cả hủy",
        pitfallVi: "加味 không hẳn là cộng số"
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
        vietnamese: "Cuối quý đạt không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "着地は九十二パーセントにとどまる見込みです。",
        reading: "ちゃくちはきゅうじゅうにパーセントにとどまるみこみです。",
        vietnamese: "Dự chỉ đạt 92%."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "今の実績から十ポイント増えるのですね。",
        reading: "いまのじっせきからじゅうポイントふえるのですね。",
        vietnamese: "Tăng mười điểm nhỉ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、納品日が決まった注文を加えています。",
        reading: "はい、のうひんびがきまったちゅうもんをくわえています。",
        vietnamese: "Gồm đơn đã hẹn giao."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "契約前の案件も含めていますか。",
        reading: "けいやくまえのあんけんもふくめていますか。",
        vietnamese: "Kể cả chưa ký?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "いいえ、今回は確定分に限りました。",
        reading: "いいえ、こんかいはかくていぶんにかぎりました。",
        vietnamese: "Chỉ đơn chắc chắn."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "それなら、まだ伸びる余地はありますね。",
        reading: "それなら、まだのびるよちはありますね。",
        vietnamese: "Vẫn có thể tăng."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "今週の商談がまとまれば、上積みが可能です。",
        reading: "こんしゅうのしょうだんがまとまれば、うわづみがかのうです。",
        vietnamese: "Nếu chốt tuần này."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "いつ見直せますか。",
        reading: "いつみなおせますか。",
        vietnamese: "Khi nào cập nhật?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "金曜日の商談後に改めて試算します。",
        reading: "きんようびのしょうだんごにあらためてしさんします。",
        vietnamese: "Sau đàm phán thứ sáu."
      }
    ],
    vocabulary: {
      実績: {
        collocationJa: "実績を集計する／実績を上げる／前年度の実績と比較する",
        collocationVi: "tổng hợp",
        exampleJa: "月末の実績が予測に近づいた。",
        exampleVi: "sát dự báo"
      },
      目標値: {
        collocationJa: "目標値を設定する／目標値に達する／目標値を下回る",
        collocationVi: "đặt đích",
        exampleJa: "予測が下がっても目標値は据え置いた。",
        exampleVi: "giữ mục tiêu"
      },
      着地見込み: {
        collocationJa: "着地見込みを下げる／着地見込みを修正する／今期の着地見込み",
        collocationVi: "hạ dự báo",
        exampleJa: "前回の着地見込みを二ポイント下げた。",
        exampleVi: "giảm hai điểm"
      },
      達成率: {
        collocationJa: "達成率を算出する／達成率を高める／目標に対する達成率",
        collocationVi: "tính tỷ lệ",
        exampleJa: "期末の達成率は九割台になりそうだ。",
        exampleVi: "dự trên chín phần"
      },
      案件確度: {
        collocationJa: "案件確度を見直す／案件確度を引き上げる／案件確度の低下",
        collocationVi: "xét khả năng chốt",
        exampleJa: "毎週の面談で案件確度を見直している。",
        exampleVi: "xét hằng tuần"
      },
      下振れ: {
        collocationJa: "下振れに備える／業績の下振れを見込む／下振れの幅を抑える",
        collocationVi: "phòng hụt",
        exampleJa: "下振れが続き、予測の方法を改めた。",
        exampleVi: "đổi cách tính"
      }
    },
    grammar: {
      "～にとどまる見込みです": {
        structureJa:
          "数量や割合を表す名詞＋にとどまる見込みです。目標や前回の予想に届かないという評価を含めて、期間の終わりにどこまで到達するかを述べる。「に」の前には到達する水準を置き、そこまでの不足分とは区別する。まだ確定していない見通しを伝える表現なので、集計が終わった時点の報告では「にとどまりました」に切り替える。増収でも伸びが予想より小さい場合に使える。",
        contrastJa:
          "期末の予測では前期比二割増にとどまる見込みです。（三割増を期待していた）／期末の予測では前期比二割増の見込みです。（増加の予想だけを述べる）",
        contrastVi: "thấp hơn kỳ vọng",
        pitfallVi: "に chỉ mức đạt, không chỉ phần thiếu"
      },
      "～を加味すると": {
        structureJa:
          "判断に加える材料を表す名詞＋を加味すると。すでに出した数値や判断に別の要素を織り込んだ結果を述べる。何を基準にして何を追加したかが分かるよう、元の試算を示してから用いる。影響が小さい場合にも大きい場合にも使え、必ずしも数字が増えるとは限らない。すでに含めた要素をもう一度加えることのないよう、集計の範囲を先に確認する。",
        contrastJa:
          "期末の予測では解約を加味すると純増は十件です。（解約分を差し引いて判断）／期末の予測では新規契約が十件です。（新規だけの集計）",
        contrastVi: "tính cả hủy",
        pitfallVi: "加味 không hẳn là cộng số"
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
        vietnamese: "Sao hạ dự báo?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "大型案件の確度低下が主因です。",
        reading: "おおがたあんけんのかくどていかがしゅいんです。",
        vietnamese: "Đơn lớn khó chốt."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "価格が合わなかったのですか。",
        reading: "かかくがあわなかったのですか。",
        vietnamese: "Do giá à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "いえ、先方の予算の承認が来期に延びました。",
        reading: "いえ、せんぽうのよさんのしょうにんがらいきにのびました。",
        vietnamese: "Họ dời duyệt vốn."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "注文そのものがなくなったわけではないのですね。",
        reading: "ちゅうもんそのものがなくなったわけではないのですね。",
        vietnamese: "Chưa mất đơn nhỉ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、条件については合意しています。",
        reading: "はい、じょうけんについてはごういしています。",
        vietnamese: "Đã thống nhất điều kiện."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "ほかの案件にも同じ問題がありますか。",
        reading: "ほかのあんけんにもおなじもんだいがありますか。",
        vietnamese: "Đơn khác cũng vậy?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "ほかは予定どおりに進んでおります。",
        reading: "ほかはよていどおりにすすんでおります。",
        vietnamese: "Vẫn đúng lịch."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、その一件だけ分けて報告してください。",
        reading: "では、そのいっけんだけわけてほうこくしてください。",
        vietnamese: "Báo riêng đơn đó."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "承認の時期と金額を別の欄に記載します。",
        reading: "しょうにんのじきときんがくをべつのらんにきさいします。",
        vietnamese: "Tách thời điểm và tiền."
      }
    ],
    vocabulary: {
      実績: {
        collocationJa: "実績を集計する／実績を上げる／前年度の実績と比較する",
        collocationVi: "tổng hợp",
        exampleJa: "受注の延期は今期の実績に響いた。",
        exampleVi: "hoãn đơn"
      },
      目標値: {
        collocationJa: "目標値を設定する／目標値に達する／目標値を下回る",
        collocationVi: "đặt đích",
        exampleJa: "大型契約を見込んで目標値を高く設定した。",
        exampleVi: "kỳ vọng đơn lớn"
      },
      着地見込み: {
        collocationJa: "着地見込みを下げる／着地見込みを修正する／今期の着地見込み",
        collocationVi: "hạ dự báo",
        exampleJa: "契約日の変更で着地見込みを修正した。",
        exampleVi: "đổi ngày ký"
      },
      達成率: {
        collocationJa: "達成率を算出する／達成率を高める／目標に対する達成率",
        collocationVi: "tính tỷ lệ",
        exampleJa: "一件の失注で達成率が大きく下がった。",
        exampleVi: "mất đơn lớn"
      },
      案件確度: {
        collocationJa: "案件確度を見直す／案件確度を引き上げる／案件確度の低下",
        collocationVi: "xét khả năng chốt",
        exampleJa: "先方の予算が凍結されて案件確度が下がった。",
        exampleVi: "đóng băng vốn"
      },
      下振れ: {
        collocationJa: "下振れに備える／業績の下振れを見込む／下振れの幅を抑える",
        collocationVi: "phòng hụt",
        exampleJa: "契約の持ち越しによる下振れが最も大きい。",
        exampleVi: "hụt do dời ký"
      }
    },
    grammar: {
      "～にとどまる見込みです": {
        structureJa:
          "数量や割合を表す名詞＋にとどまる見込みです。目標や前回の予想に届かないという評価を含めて、期間の終わりにどこまで到達するかを述べる。「に」の前には到達する水準を置き、そこまでの不足分とは区別する。まだ確定していない見通しを伝える表現なので、集計が終わった時点の報告では「にとどまりました」に切り替える。増収でも伸びが予想より小さい場合に使える。",
        contrastJa:
          "受注の分析では前期比二割増にとどまる見込みです。（三割増を期待していた）／受注の分析では前期比二割増の見込みです。（増加の予想だけを述べる）",
        contrastVi: "thấp hơn kỳ vọng",
        pitfallVi: "に chỉ mức đạt, không chỉ phần thiếu"
      },
      "～を加味すると": {
        structureJa:
          "判断に加える材料を表す名詞＋を加味すると。すでに出した数値や判断に別の要素を織り込んだ結果を述べる。何を基準にして何を追加したかが分かるよう、元の試算を示してから用いる。影響が小さい場合にも大きい場合にも使え、必ずしも数字が増えるとは限らない。すでに含めた要素をもう一度加えることのないよう、集計の範囲を先に確認する。",
        contrastJa:
          "受注の分析では解約を加味すると純増は十件です。（解約分を差し引いて判断）／受注の分析では新規契約が十件です。（新規だけの集計）",
        contrastVi: "tính cả hủy",
        pitfallVi: "加味 không hẳn là cộng số"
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
        vietnamese: "Đã tính mùa hè?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "季節要因を加味すると下振れ幅は三パーセントです。",
        reading: "きせつよういんをかみするとしたぶれはばはさんパーセントです。",
        vietnamese: "Tính mùa, hụt 3%."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "何と比べた数字ですか。",
        reading: "なにとくらべたすうじですか。",
        vietnamese: "So với đâu?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "夏の影響を入れる前の予測と比較しました。",
        reading: "なつのえいきょうをいれるまえのよそくとひかくしました。",
        vietnamese: "So dự báo ban đầu."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "目標との差ではないのですね。",
        reading: "もくひょうとのさではないのですね。",
        vietnamese: "Không so chỉ tiêu nhỉ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、前年の夏の注文を参考にしています。",
        reading: "はい、ぜんねんのなつのちゅうもんをさんこうにしています。",
        vietnamese: "Dựa hè trước."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "今年だけの事情もありませんか。",
        reading: "ことしだけのじじょうもありませんか。",
        vietnamese: "Năm nay có gì khác?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "工場の休みが去年より一日ほど長くなります。",
        reading: "こうじょうのやすみがきょねんよりいちにちほどながくなります。",
        vietnamese: "Nghỉ thêm một ngày."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "その影響も分けて見せてください。",
        reading: "そのえいきょうもわけてみせてください。",
        vietnamese: "Tách phần đó nhé."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "休日の影響は別に計算してご報告します。",
        reading: "きゅうじつのえいきょうはべつにけいさんしてごほうこくします。",
        vietnamese: "Sẽ tính riêng."
      }
    ],
    vocabulary: {
      実績: {
        collocationJa: "実績を集計する／実績を上げる／前年度の実績と比較する",
        collocationVi: "tổng hợp",
        exampleJa: "前年の夏の実績を比較に使った。",
        exampleVi: "so hè trước"
      },
      目標値: {
        collocationJa: "目標値を設定する／目標値に達する／目標値を下回る",
        collocationVi: "đặt đích",
        exampleJa: "繁忙期だけ目標値を引き上げた。",
        exampleVi: "tăng mùa cao điểm"
      },
      着地見込み: {
        collocationJa: "着地見込みを下げる／着地見込みを修正する／今期の着地見込み",
        collocationVi: "hạ dự báo",
        exampleJa: "季節ごとの注文数から着地見込みを求めた。",
        exampleVi: "tính theo mùa"
      },
      達成率: {
        collocationJa: "達成率を算出する／達成率を高める／目標に対する達成率",
        collocationVi: "tính tỷ lệ",
        exampleJa: "夏と冬では同じ売上でも達成率が異なる。",
        exampleVi: "khác theo mùa"
      },
      案件確度: {
        collocationJa: "案件確度を見直す／案件確度を引き上げる／案件確度の低下",
        collocationVi: "xét khả năng chốt",
        exampleJa: "季節の変動と案件確度の変化を分けて分析した。",
        exampleVi: "tách mùa vụ"
      },
      下振れ: {
        collocationJa: "下振れに備える／業績の下振れを見込む／下振れの幅を抑える",
        collocationVi: "phòng hụt",
        exampleJa: "雨の日が続く場合の下振れを試算した。",
        exampleVi: "tính khi mưa"
      }
    },
    grammar: {
      "～にとどまる見込みです": {
        structureJa:
          "数量や割合を表す名詞＋にとどまる見込みです。目標や前回の予想に届かないという評価を含めて、期間の終わりにどこまで到達するかを述べる。「に」の前には到達する水準を置き、そこまでの不足分とは区別する。まだ確定していない見通しを伝える表現なので、集計が終わった時点の報告では「にとどまりました」に切り替える。増収でも伸びが予想より小さい場合に使える。",
        contrastJa:
          "夏の試算では前期比二割増にとどまる見込みです。（三割増を期待していた）／夏の試算では前期比二割増の見込みです。（増加の予想だけを述べる）",
        contrastVi: "thấp hơn kỳ vọng",
        pitfallVi: "に chỉ mức đạt, không chỉ phần thiếu"
      },
      "～を加味すると": {
        structureJa:
          "判断に加える材料を表す名詞＋を加味すると。すでに出した数値や判断に別の要素を織り込んだ結果を述べる。何を基準にして何を追加したかが分かるよう、元の試算を示してから用いる。影響が小さい場合にも大きい場合にも使え、必ずしも数字が増えるとは限らない。すでに含めた要素をもう一度加えることのないよう、集計の範囲を先に確認する。",
        contrastJa:
          "夏の試算では解約を加味すると純増は十件です。（解約分を差し引いて判断）／夏の試算では新規契約が十件です。（新規だけの集計）",
        contrastVi: "tính cả hủy",
        pitfallVi: "加味 không hẳn là cộng số"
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
        vietnamese: "Bù tám điểm thế nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "既存顧客への追加提案で不足分を補います。",
        reading: "きそんこきゃくへのついかていあんでふそくぶんをおぎないます。",
        vietnamese: "Chào thêm khách cũ."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "今から新しい商品を勧めるのですか。",
        reading: "いまからあたらしいしょうひんをすすめるのですか。",
        vietnamese: "Chào hàng mới à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "まず、利用中のサービスの更新を提案します。",
        reading: "まず、りようちゅうのサービスのこうしんをていあんします。",
        vietnamese: "Đề xuất gia hạn."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "更新だけで足りますか。",
        reading: "こうしんだけでたりますか。",
        vietnamese: "Gia hạn đủ sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "利用が増えたお客様には追加の契約もご案内します。",
        reading: "りようがふえたおきゃくさまにはついかのけいやくもごあんないします。",
        vietnamese: "Mời mua thêm."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "必要のない契約を勧めてはいけませんよ。",
        reading: "ひつようのないけいやくをすすめてはいけませんよ。",
        vietnamese: "Đừng ép mua."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "利用の記録を見て、必要な内容だけご提案します。",
        reading: "りようのきろくをみて、ひつようなないようだけごていあんします。",
        vietnamese: "Theo nhu cầu thực."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "最初の訪問はいつですか。",
        reading: "さいしょのほうもんはいつですか。",
        vietnamese: "Bao giờ gặp?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "明日の午後、営業と一緒に伺います。",
        reading: "あしたのごご、えいぎょうといっしょにうかがいます。",
        vietnamese: "Chiều mai cùng kinh doanh."
      }
    ],
    vocabulary: {
      実績: {
        collocationJa: "実績を集計する／実績を上げる／前年度の実績と比較する",
        collocationVi: "tổng hợp",
        exampleJa: "訪問後の実績を顧客別に追った。",
        exampleVi: "theo từng khách"
      },
      目標値: {
        collocationJa: "目標値を設定する／目標値に達する／目標値を下回る",
        collocationVi: "đặt đích",
        exampleJa: "一社当たりの提案数に目標値を設けた。",
        exampleVi: "chỉ tiêu đề xuất"
      },
      着地見込み: {
        collocationJa: "着地見込みを下げる／着地見込みを修正する／今期の着地見込み",
        collocationVi: "hạ dự báo",
        exampleJa: "追加提案が通れば着地見込みは改善する。",
        exampleVi: "tăng nếu chốt"
      },
      達成率: {
        collocationJa: "達成率を算出する／達成率を高める／目標に対する達成率",
        collocationVi: "tính tỷ lệ",
        exampleJa: "提案を増やしても達成率はすぐには上がらない。",
        exampleVi: "cần thời gian"
      },
      案件確度: {
        collocationJa: "案件確度を見直す／案件確度を引き上げる／案件確度の低下",
        collocationVi: "xét khả năng chốt",
        exampleJa: "担当者が更新の意向を示し、案件確度が上がった。",
        exampleVi: "muốn gia hạn"
      },
      下振れ: {
        collocationJa: "下振れに備える／業績の下振れを見込む／下振れの幅を抑える",
        collocationVi: "phòng hụt",
        exampleJa: "更新の提案を早めて下振れに備えた。",
        exampleVi: "đề xuất sớm"
      }
    },
    grammar: {
      "～にとどまる見込みです": {
        structureJa:
          "数量や割合を表す名詞＋にとどまる見込みです。目標や前回の予想に届かないという評価を含めて、期間の終わりにどこまで到達するかを述べる。「に」の前には到達する水準を置き、そこまでの不足分とは区別する。まだ確定していない見通しを伝える表現なので、集計が終わった時点の報告では「にとどまりました」に切り替える。増収でも伸びが予想より小さい場合に使える。",
        contrastJa:
          "更新の提案では前期比二割増にとどまる見込みです。（三割増を期待していた）／更新の提案では前期比二割増の見込みです。（増加の予想だけを述べる）",
        contrastVi: "thấp hơn kỳ vọng",
        pitfallVi: "に chỉ mức đạt, không chỉ phần thiếu"
      },
      "～を加味すると": {
        structureJa:
          "判断に加える材料を表す名詞＋を加味すると。すでに出した数値や判断に別の要素を織り込んだ結果を述べる。何を基準にして何を追加したかが分かるよう、元の試算を示してから用いる。影響が小さい場合にも大きい場合にも使え、必ずしも数字が増えるとは限らない。すでに含めた要素をもう一度加えることのないよう、集計の範囲を先に確認する。",
        contrastJa:
          "更新の提案では解約を加味すると純増は十件です。（解約分を差し引いて判断）／更新の提案では新規契約が十件です。（新規だけの集計）",
        contrastVi: "tính cả hủy",
        pitfallVi: "加味 không hẳn là cộng số"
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
        vietnamese: "Giảm giá thì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "現状は目標の八十二パーセントで、期末でも九十二パーセントの見込みです。",
        reading:
          "げんじょうはもくひょうのはちじゅうにパーセントで、きまつでもきゅうじゅうにパーセントのみこみです。",
        vietnamese: "82%, dự 92%."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "そこまで差がある理由は何ですか。",
        reading: "そこまでさがあるりゆうはなんですか。",
        vietnamese: "Sao hụt nhiều?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "大型の契約が来期に延びそうなためです。",
        reading: "おおがたのけいやくがらいきにのびそうなためです。",
        vietnamese: "Đơn lớn có thể dời."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "夏の影響も考えましたか。",
        reading: "なつのえいきょうもかんがえましたか。",
        vietnamese: "Đã tính hè?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、季節による減少も含めた数字です。",
        reading: "はい、きせつによるげんしょうもふくめたすうじです。",
        vietnamese: "Đã tính rồi."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、価格を下げて注文を増やしましょうか。",
        reading: "では、かかくをさげてちゅうもんをふやしましょうか。",
        vietnamese: "Hạ giá tăng đơn nhé?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "利益が減りますので、まず今のお客様に追加の利用を提案させてください。",
        reading:
          "りえきがへりますので、まずいまのおきゃくさまについかのりようをていあんさせてください。",
        vietnamese: "Xin chào thêm trước."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "利益を守れるなら、その案で進めてください。",
        reading: "りえきをまもれるなら、そのあんですすめてください。",
        vietnamese: "Miễn giữ lãi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "売上と利益の両方を週ごとに確認します。",
        reading: "うりあげとりえきのりょうほうをしゅうごとにかくにんします。",
        vietnamese: "Theo dõi cả hai."
      }
    ],
    vocabulary: {
      実績: {
        collocationJa: "実績を集計する／実績を上げる／前年度の実績と比較する",
        collocationVi: "tổng hợp",
        exampleJa: "値引き後の金額で実績を計算した。",
        exampleVi: "sau giảm giá"
      },
      目標値: {
        collocationJa: "目標値を設定する／目標値に達する／目標値を下回る",
        collocationVi: "đặt đích",
        exampleJa: "利益率の目標値を下回る注文は受けられない。",
        exampleVi: "giữ biên lãi"
      },
      着地見込み: {
        collocationJa: "着地見込みを下げる／着地見込みを修正する／今期の着地見込み",
        collocationVi: "hạ dự báo",
        exampleJa: "値引きの影響を着地見込みに反映した。",
        exampleVi: "tính giảm giá"
      },
      達成率: {
        collocationJa: "達成率を算出する／達成率を高める／目標に対する達成率",
        collocationVi: "tính tỷ lệ",
        exampleJa: "売上と利益の達成率を並べて示した。",
        exampleVi: "so doanh thu và lãi"
      },
      案件確度: {
        collocationJa: "案件確度を見直す／案件確度を引き上げる／案件確度の低下",
        collocationVi: "xét khả năng chốt",
        exampleJa: "価格に合意しても納期が未定なら案件確度は低い。",
        exampleVi: "chưa chốt hạn"
      },
      下振れ: {
        collocationJa: "下振れに備える／業績の下振れを見込む／下振れの幅を抑える",
        collocationVi: "phòng hụt",
        exampleJa: "値引きによる利益の下振れを抑えた。",
        exampleVi: "hạn chế hụt lãi"
      }
    },
    grammar: {
      "～にとどまる見込みです": {
        structureJa:
          "数量や割合を表す名詞＋にとどまる見込みです。目標や前回の予想に届かないという評価を含めて、期間の終わりにどこまで到達するかを述べる。「に」の前には到達する水準を置き、そこまでの不足分とは区別する。まだ確定していない見通しを伝える表現なので、集計が終わった時点の報告では「にとどまりました」に切り替える。増収でも伸びが予想より小さい場合に使える。",
        contrastJa:
          "値引きの検討では前期比二割増にとどまる見込みです。（三割増を期待していた）／値引きの検討では前期比二割増の見込みです。（増加の予想だけを述べる）",
        contrastVi: "thấp hơn kỳ vọng",
        pitfallVi: "に chỉ mức đạt, không chỉ phần thiếu"
      },
      "～を加味すると": {
        structureJa:
          "判断に加える材料を表す名詞＋を加味すると。すでに出した数値や判断に別の要素を織り込んだ結果を述べる。何を基準にして何を追加したかが分かるよう、元の試算を示してから用いる。影響が小さい場合にも大きい場合にも使え、必ずしも数字が増えるとは限らない。すでに含めた要素をもう一度加えることのないよう、集計の範囲を先に確認する。",
        contrastJa:
          "値引きの検討では解約を加味すると純増は十件です。（解約分を差し引いて判断）／値引きの検討では新規契約が十件です。（新規だけの集計）",
        contrastVi: "tính cả hủy",
        pitfallVi: "加味 không hẳn là cộng số"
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
        vietnamese: "Báo số nào trước?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "まず実績の八十二パーセントと着地の九十二パーセントを分けてお伝えします。",
        reading:
          "まずじっせきのはちじゅうにパーセントとちゃくちのきゅうじゅうにパーセントをわけておつたえします。",
        vietnamese: "Tách thực và dự."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "前の予測から下がった理由も必要です。",
        reading: "まえのよそくからさがったりゆうもひつようです。",
        vietnamese: "Cần lý do giảm."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "大口の契約が遅れる可能性を説明します。",
        reading: "おおぐちのけいやくがおくれるかのうせいをせつめいします。",
        vietnamese: "Nêu nguy cơ dời ký."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "季節の影響を二回も引いていませんか。",
        reading: "きせつのえいきょうをにかいもひいていませんか。",
        vietnamese: "Có trừ mùa hai lần?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "三パーセントの下振れはすでに予測に含めています。",
        reading: "さんパーセントのしたぶれはすでによそくにふくめています。",
        vietnamese: "Đã tính hụt 3%."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "追加の提案が通った分はどうしますか。",
        reading: "ついかのていあんがとおったぶんはどうしますか。",
        vietnamese: "Đề xuất được duyệt thì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "納品が決まってから予測を更新します。",
        reading: "のうひんがきまってからよそくをこうしんします。",
        vietnamese: "Chờ chốt giao."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、次の報告までに何ができますか。",
        reading: "では、つぎのほうこくまでになにができますか。",
        vietnamese: "Trước kỳ tới làm gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "既存のお客様に連絡し、追加の注文を受けられるか確認いたします。",
        reading:
          "きそんのおきゃくさまにれんらくし、ついかのちゅうもんをうけられるかかくにんいたします。",
        vietnamese: "Hỏi đơn bổ sung."
      }
    ],
    vocabulary: {
      実績: {
        collocationJa: "実績を集計する／実績を上げる／前年度の実績と比較する",
        collocationVi: "tổng hợp",
        exampleJa: "入金と売上の実績を分けて示した。",
        exampleVi: "tách thu tiền"
      },
      目標値: {
        collocationJa: "目標値を設定する／目標値に達する／目標値を下回る",
        collocationVi: "đặt đích",
        exampleJa: "会議の冒頭で各支店の目標値を読み上げた。",
        exampleVi: "đọc chỉ tiêu"
      },
      着地見込み: {
        collocationJa: "着地見込みを下げる／着地見込みを修正する／今期の着地見込み",
        collocationVi: "hạ dự báo",
        exampleJa: "経営会議の前日に着地見込みを更新した。",
        exampleVi: "cập nhật trước họp"
      },
      達成率: {
        collocationJa: "達成率を算出する／達成率を高める／目標に対する達成率",
        collocationVi: "tính tỷ lệ",
        exampleJa: "支店別の達成率を地図に色で示した。",
        exampleVi: "tô bản đồ"
      },
      案件確度: {
        collocationJa: "案件確度を見直す／案件確度を引き上げる／案件確度の低下",
        collocationVi: "xét khả năng chốt",
        exampleJa: "契約直前の確認で案件確度を再評価した。",
        exampleVi: "xét trước ký"
      },
      下振れ: {
        collocationJa: "下振れに備える／業績の下振れを見込む／下振れの幅を抑える",
        collocationVi: "phòng hụt",
        exampleJa: "最悪の場合の下振れも役員に伝えた。",
        exampleVi: "báo mức xấu nhất"
      }
    },
    grammar: {
      "～にとどまる見込みです": {
        structureJa:
          "数量や割合を表す名詞＋にとどまる見込みです。目標や前回の予想に届かないという評価を含めて、期間の終わりにどこまで到達するかを述べる。「に」の前には到達する水準を置き、そこまでの不足分とは区別する。まだ確定していない見通しを伝える表現なので、集計が終わった時点の報告では「にとどまりました」に切り替える。増収でも伸びが予想より小さい場合に使える。",
        contrastJa:
          "役員への報告では前期比二割増にとどまる見込みです。（三割増を期待していた）／役員への報告では前期比二割増の見込みです。（増加の予想だけを述べる）",
        contrastVi: "thấp hơn kỳ vọng",
        pitfallVi: "に chỉ mức đạt, không chỉ phần thiếu"
      },
      "～を加味すると": {
        structureJa:
          "判断に加える材料を表す名詞＋を加味すると。すでに出した数値や判断に別の要素を織り込んだ結果を述べる。何を基準にして何を追加したかが分かるよう、元の試算を示してから用いる。影響が小さい場合にも大きい場合にも使え、必ずしも数字が増えるとは限らない。すでに含めた要素をもう一度加えることのないよう、集計の範囲を先に確認する。",
        contrastJa:
          "役員への報告では解約を加味すると純増は十件です。（解約分を差し引いて判断）／役員への報告では新規契約が十件です。（新規だけの集計）",
        contrastVi: "tính cả hủy",
        pitfallVi: "加味 không hẳn là cộng số"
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
