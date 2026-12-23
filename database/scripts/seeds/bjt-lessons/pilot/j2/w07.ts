import type { PilotLesson } from "../index.js";

export const J2_W07: Readonly<Record<string, PilotLesson>> = {
  "j2-w07-l01": {
    counterpart: {
      ja: "現場責任者",
      vi: "Quản lý hiện trường"
    },
    dialogue: [
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "月末の切り替えには賛成できません。",
        reading: "げつまつのきりかえにはさんせいできません。",
        vietnamese: "Phản đối cuối tháng."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "繁忙期を避けたいという点はもっともです。",
        reading: "はんぼうきをさけたいというてんはもっともです。",
        vietnamese: "Tránh cao điểm là hợp lý."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "注文が集中する上に、棚卸しもあります。",
        reading: "ちゅうもんがしゅうちゅうするうえに、たなおろしもあります。",
        vietnamese: "Nhiều đơn, còn kiểm kê."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "特に人手が必要なのはいつですか。",
        reading: "とくにひとでがひつようなのはいつですか。",
        vietnamese: "Khi nào cần người nhất?"
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "最後の三日間です。",
        reading: "さいごのみっかかんです。",
        vietnamese: "Ba ngày cuối."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "翌月の最初の週はいかがでしょう。",
        reading: "よくげつのさいしょのしゅうはいかがでしょう。",
        vietnamese: "Tuần đầu tháng sau?"
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "その週なら少し余裕があります。",
        reading: "そのしゅうならすこしよゆうがあります。",
        vietnamese: "Có dư chút."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "準備だけ今月中に進めてもよろしいですか。",
        reading: "じゅんびだけこんげつじゅうにすすめてもよろしいですか。",
        vietnamese: "Tháng này chuẩn bị nhé?"
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "通常の作業が止まらなければ結構です。",
        reading: "つうじょうのさぎょうがとまらなければけっこうです。",
        vietnamese: "Miễn không gián đoạn."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、作業に影響しない準備を先に進めます。",
        reading: "では、さぎょうにえいきょうしないじゅんびをさきにすすめます。",
        vietnamese: "Sẽ chuẩn bị riêng."
      }
    ],
    vocabulary: {
      反対意見: {
        collocationJa: "反対意見に耳を傾ける／反対意見を述べる／反対意見を踏まえて見直す",
        collocationVi: "nghe phản đối",
        exampleJa: "月末の導入に反対意見が相次いだ。",
        exampleVi: "nhiều người phản đối"
      },
      懸念: {
        collocationJa: "懸念を解消する／懸念を示す／懸念が払拭できない",
        collocationVi: "giải tỏa",
        exampleJa: "注文が重なる時期に混乱する懸念がある。",
        exampleVi: "lo quá tải"
      },
      繁忙期: {
        collocationJa: "繁忙期を避ける／繁忙期を迎える／繁忙期の人手不足",
        collocationVi: "tránh cao điểm",
        exampleJa: "繁忙期には応援を頼んでも人が足りない。",
        exampleVi: "vẫn thiếu người"
      },
      段階導入: {
        collocationJa: "段階導入に切り替える／段階導入を提案する／段階導入の利点を説明する",
        collocationVi: "chia đợt",
        exampleJa: "日程の衝突を避けるため段階導入を選んだ。",
        exampleVi: "tránh trùng"
      },
      移行負荷: {
        collocationJa: "移行負荷を抑える／移行負荷を軽減する／移行負荷を見積もる",
        collocationVi: "giảm tải",
        exampleJa: "月末は移行負荷が大きくなる。",
        exampleVi: "tăng cuối tháng"
      },
      譲歩: {
        collocationJa: "譲歩を引き出す／一定の譲歩を示す／双方が譲歩する",
        collocationVi: "xin nhượng bộ",
        exampleJa: "延期は開発側の大きな譲歩だった。",
        exampleVi: "chấp nhận hoãn"
      }
    },
    grammar: {
      "～という点はもっともです": {
        structureJa:
          "普通形＋という点はもっともです。相手が反対している理由を自分の言葉で具体的に取り上げ、その部分には道理があると認める表現。「は」で認める範囲を示すため、提案全体を取り下げずに話を続けられる。目上の人に対して相手の意見を採点するように響きそうなときは「ご懸念はごもっともです」と言い換える。すぐに反論する前に、何が解決すれば進められるのかを一緒に確認する。",
        contrastJa:
          "月末の移行では人手が足りないという点はもっともです。（理由を認める）／月末の移行を見送る案に賛成です。（結論まで支持する）",
        contrastVi: "hiểu lý do hay tán thành",
        pitfallVi: "もっとも ở đây không phải 最も"
      },
      "～という選択肢もあります": {
        structureJa:
          "動詞の辞書形やナイ形＋という選択肢もあります。すでに出ている案のほかにも実行できる方法があることを示す。「も」を使うことで、相手が挙げた方法を残したまま比較を促せる。候補を示した後に、実行に必要な人数や見直しの時期を述べ、相手が受け入れられるかを尋ねる。決定したことを通知する場面では「ことになりました」と区別する。",
        contrastJa:
          "月末の移行では対象を一部に限るという選択肢もあります。（検討の余地を残す）／月末の移行では対象を一部に限ることになりました。（決定を伝える）",
        contrastVi: "gợi ý hay đã chốt",
        pitfallVi: "Bỏ も dễ mất ý thêm phương án"
      }
    },
    productionTasks: [
      {
        promptJa:
          "工場から決算前の設備点検を避けてほしいと要望がありました。理由を認めて別の時期を提案してください",
        promptVi: "Ghi nhận",
        modelJa:
          "決算前の負担を減らしたいという点はもっともです。点検を翌月に移してはいかがでしょうか。",
        modelVi: "dời tháng sau"
      },
      {
        promptJa:
          "店舗から連休中の研修には人を出せないと言われました。結論を急がず、理由を認めて参加可能な日を尋ねてください",
        promptVi: "Ghi nhận",
        modelJa:
          "連休中は接客を優先したいという点はもっともです。連休明けでしたらいつご参加いただけますか。",
        modelVi: "hỏi sau lễ"
      }
    ]
  },
  "j2-w07-l02": {
    counterpart: {
      ja: "現場責任者",
      vi: "Quản lý hiện trường"
    },
    dialogue: [
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "時期をずらすだけでは解決しませんよ。",
        reading: "じきをずらすだけではかいけつしませんよ。",
        vietnamese: "Dời lịch chưa đủ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "最も懸念されているのは移行負荷でしょうか。",
        reading: "もっともけねんされているのはいこうふかでしょうか。",
        vietnamese: "Lo nhất tải chuyển đổi?"
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "ええ、特に新人が操作を覚える時間です。",
        reading: "ええ、とくにしんじんがそうさをおぼえるじかんです。",
        vietnamese: "Người mới cần tập."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一人で注文を受けるまでにどれくらい必要ですか。",
        reading: "ひとりでちゅうもんをうけるまでにどれくらいひつようですか。",
        vietnamese: "Bao lâu tự nhận đơn?"
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "少なくとも二日は練習したいですね。",
        reading: "すくなくともふつかはれんしゅうしたいですね。",
        vietnamese: "Ít nhất hai ngày."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "研修用の画面を先に用意することはできます。",
        reading: "けんしゅうようのがめんをさきによういすることはできます。",
        vietnamese: "Có thể chuẩn bị bản tập."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "実際の商品で試せますか。",
        reading: "じっさいのしょうひんでためせますか。",
        vietnamese: "Dùng hàng thật chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "商品は同じですが、注文の記録は別にします。",
        reading: "しょうひんはおなじですが、ちゅうもんのきろくはべつにします。",
        vietnamese: "Cùng hàng, tách đơn."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "それなら安心して練習できますね。",
        reading: "それならあんしんしてれんしゅうできますね。",
        vietnamese: "Vậy yên tâm."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "新人の方から順に試していただきましょう。",
        reading: "しんじんのかたからじゅんにためしていただきましょう。",
        vietnamese: "Mời người mới trước."
      }
    ],
    vocabulary: {
      反対意見: {
        collocationJa: "反対意見に耳を傾ける／反対意見を述べる／反対意見を踏まえて見直す",
        collocationVi: "nghe phản đối",
        exampleJa: "反対意見の背景には研修への不安があった。",
        exampleVi: "lo đào tạo"
      },
      懸念: {
        collocationJa: "懸念を解消する／懸念を示す／懸念が払拭できない",
        collocationVi: "giải tỏa",
        exampleJa: "練習の機会を増やして懸念を解消した。",
        exampleVi: "thêm buổi tập"
      },
      繁忙期: {
        collocationJa: "繁忙期を避ける／繁忙期を迎える／繁忙期の人手不足",
        collocationVi: "tránh cao điểm",
        exampleJa: "研修を繁忙期の前に済ませた。",
        exampleVi: "học trước"
      },
      段階導入: {
        collocationJa: "段階導入に切り替える／段階導入を提案する／段階導入の利点を説明する",
        collocationVi: "chia đợt",
        exampleJa: "研修の人数に合わせて段階導入を計画した。",
        exampleVi: "theo sĩ số"
      },
      移行負荷: {
        collocationJa: "移行負荷を抑える／移行負荷を軽減する／移行負荷を見積もる",
        collocationVi: "giảm tải",
        exampleJa: "事前の練習で移行負荷を抑えた。",
        exampleVi: "tập trước"
      },
      譲歩: {
        collocationJa: "譲歩を引き出す／一定の譲歩を示す／双方が譲歩する",
        collocationVi: "xin nhượng bộ",
        exampleJa: "研修の時期について双方が譲歩した。",
        exampleVi: "hai bên nhượng"
      }
    },
    grammar: {
      "～という点はもっともです": {
        structureJa:
          "普通形＋という点はもっともです。相手が反対している理由を自分の言葉で具体的に取り上げ、その部分には道理があると認める表現。「は」で認める範囲を示すため、提案全体を取り下げずに話を続けられる。目上の人に対して相手の意見を採点するように響きそうなときは「ご懸念はごもっともです」と言い換える。すぐに反論する前に、何が解決すれば進められるのかを一緒に確認する。",
        contrastJa:
          "新人の研修では人手が足りないという点はもっともです。（理由を認める）／新人の研修を見送る案に賛成です。（結論まで支持する）",
        contrastVi: "hiểu lý do hay tán thành",
        pitfallVi: "もっとも ở đây không phải 最も"
      },
      "～という選択肢もあります": {
        structureJa:
          "動詞の辞書形やナイ形＋という選択肢もあります。すでに出ている案のほかにも実行できる方法があることを示す。「も」を使うことで、相手が挙げた方法を残したまま比較を促せる。候補を示した後に、実行に必要な人数や見直しの時期を述べ、相手が受け入れられるかを尋ねる。決定したことを通知する場面では「ことになりました」と区別する。",
        contrastJa:
          "新人の研修では対象を一部に限るという選択肢もあります。（検討の余地を残す）／新人の研修では対象を一部に限ることになりました。（決定を伝える）",
        contrastVi: "gợi ý hay đã chốt",
        pitfallVi: "Bỏ も dễ mất ý thêm phương án"
      }
    },
    productionTasks: [
      {
        promptJa:
          "倉庫から新しい端末の導入に反対の声が出ました。操作を覚える時間が主な問題か確かめてください",
        promptVi: "Hỏi nỗi lo",
        modelJa: "最も懸念されているのは、新しい端末の操作に慣れるまでの時間でしょうか。",
        modelVi: "thời gian học"
      },
      {
        promptJa:
          "予約方法の変更に難色を示す受付担当者に、二重入力の負担が中心かどうか丁寧に尋ねてください",
        promptVi: "Hỏi nỗi lo",
        modelJa: "受付で最も懸念されているのは、移行中に同じ情報を二度入力する負担でしょうか。",
        modelVi: "nhập hai lần"
      }
    ]
  },
  "j2-w07-l03": {
    counterpart: {
      ja: "現場責任者",
      vi: "Quản lý hiện trường"
    },
    dialogue: [
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "全部の機能を同じ日に変えるのは危険です。",
        reading: "ぜんぶのきのうをおなじひにかえるのはきけんです。",
        vietnamese: "Đổi hết rất rủi ro."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "全面導入以外の選択肢も検討しましょう。",
        reading: "ぜんめんどうにゅういがいのせんたくしもけんとうしましょう。",
        vietnamese: "Xét cách khác nhé."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "先に変えられる部分はありますか。",
        reading: "さきにかえられるぶぶんはありますか。",
        vietnamese: "Đổi gì trước?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "在庫の検索だけを先に使う方法があります。",
        reading: "ざいこのけんさくだけをさきにつかうほうほうがあります。",
        vietnamese: "Thử tìm tồn kho."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "注文の入力は今までどおりですか。",
        reading: "ちゅうもんのにゅうりょくはいままでどおりですか。",
        vietnamese: "Nhập đơn như cũ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、当面は旧画面に限ります。",
        reading: "はい、とうめんはきゅうがめんにかぎります。",
        vietnamese: "Tạm chỉ màn cũ."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "両方に入力する必要はありませんね。",
        reading: "りょうほうににゅうりょくするひつようはありませんね。",
        vietnamese: "Không nhập đôi chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一度の入力で在庫に反映されます。",
        reading: "いちどのにゅうりょくでざいこにはんえいされます。",
        vietnamese: "Nhập một lần."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "そこを実際に見せてください。",
        reading: "そこをじっさいにみせてください。",
        vietnamese: "Cho xem thử."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "次の会議で注文から検索まで実演します。",
        reading: "つぎのかいぎでちゅうもんからけんさくまでじつえんします。",
        vietnamese: "Họp tới diễn thử."
      }
    ],
    vocabulary: {
      反対意見: {
        collocationJa: "反対意見に耳を傾ける／反対意見を述べる／反対意見を踏まえて見直す",
        collocationVi: "nghe phản đối",
        exampleJa: "一斉移行への反対意見を受けて案を修正した。",
        exampleVi: "sửa kế hoạch"
      },
      懸念: {
        collocationJa: "懸念を解消する／懸念を示す／懸念が払拭できない",
        collocationVi: "giải tỏa",
        exampleJa: "二重入力への懸念が残った。",
        exampleVi: "lo nhập đôi"
      },
      繁忙期: {
        collocationJa: "繁忙期を避ける／繁忙期を迎える／繁忙期の人手不足",
        collocationVi: "tránh cao điểm",
        exampleJa: "繁忙期に旧画面を残す案が出た。",
        exampleVi: "giữ màn cũ"
      },
      段階導入: {
        collocationJa: "段階導入に切り替える／段階導入を提案する／段階導入の利点を説明する",
        collocationVi: "chia đợt",
        exampleJa: "段階導入でも共通の台帳を使う。",
        exampleVi: "dùng sổ chung"
      },
      移行負荷: {
        collocationJa: "移行負荷を抑える／移行負荷を軽減する／移行負荷を見積もる",
        collocationVi: "giảm tải",
        exampleJa: "データの変換が移行負荷の大半を占める。",
        exampleVi: "chủ yếu chuyển dữ liệu"
      },
      譲歩: {
        collocationJa: "譲歩を引き出す／一定の譲歩を示す／双方が譲歩する",
        collocationVi: "xin nhượng bộ",
        exampleJa: "機能を絞るという譲歩を求めた。",
        exampleVi: "xin bớt mục"
      }
    },
    grammar: {
      "～という点はもっともです": {
        structureJa:
          "普通形＋という点はもっともです。相手が反対している理由を自分の言葉で具体的に取り上げ、その部分には道理があると認める表現。「は」で認める範囲を示すため、提案全体を取り下げずに話を続けられる。目上の人に対して相手の意見を採点するように響きそうなときは「ご懸念はごもっともです」と言い換える。すぐに反論する前に、何が解決すれば進められるのかを一緒に確認する。",
        contrastJa:
          "在庫管理の変更では人手が足りないという点はもっともです。（理由を認める）／在庫管理の変更を見送る案に賛成です。（結論まで支持する）",
        contrastVi: "hiểu lý do hay tán thành",
        pitfallVi: "もっとも ở đây không phải 最も"
      },
      "～という選択肢もあります": {
        structureJa:
          "動詞の辞書形やナイ形＋という選択肢もあります。すでに出ている案のほかにも実行できる方法があることを示す。「も」を使うことで、相手が挙げた方法を残したまま比較を促せる。候補を示した後に、実行に必要な人数や見直しの時期を述べ、相手が受け入れられるかを尋ねる。決定したことを通知する場面では「ことになりました」と区別する。",
        contrastJa:
          "在庫管理の変更では対象を一部に限るという選択肢もあります。（検討の余地を残す）／在庫管理の変更では対象を一部に限ることになりました。（決定を伝える）",
        contrastVi: "gợi ý hay đã chốt",
        pitfallVi: "Bỏ も dễ mất ý thêm phương án"
      }
    },
    productionTasks: [
      {
        promptJa:
          "全社員の端末を一度に交換することに反対が出ました。ほかの方法を一緒に考えるよう促してください",
        promptVi: "Mở phương án",
        modelJa: "一斉交換以外の選択肢も検討しましょう。外出の多い部署から始める方法もあります。",
        modelVi: "chia theo phòng"
      },
      {
        promptJa:
          "新しい予約方法への全面移行に不安があります。電話を残す方法も含めて比較を提案してください",
        promptVi: "Mở phương án",
        modelJa:
          "全面移行以外の選択肢も検討しましょう。電話予約を残した場合の負担も比べてみませんか。",
        modelVi: "giữ điện thoại"
      }
    ]
  },
  "j2-w07-l04": {
    counterpart: {
      ja: "現場責任者",
      vi: "Quản lý hiện trường"
    },
    dialogue: [
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "小さな店なら協力できるかもしれません。",
        reading: "ちいさなみせならきょうりょくできるかもしれません。",
        vietnamese: "Cửa hàng nhỏ thì được."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一拠点で先行運用する案はいかがでしょうか。",
        reading: "いちきょてんでせんこううんようするあんはいかがでしょうか。",
        vietnamese: "Thử một điểm nhé?"
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "どこを考えていますか。",
        reading: "どこをかんがえていますか。",
        vietnamese: "Ở đâu?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "駅前の店です。本社から応援に行けます。",
        reading: "えきまえのみせです。ほんしゃからおうえんにおこなけます。",
        vietnamese: "Gần ga, dễ hỗ trợ."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "あの店は朝から忙しいですよ。",
        reading: "あのみせはあさからいそがしいですよ。",
        vietnamese: "Sáng rất đông."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "午後の注文に限って試すことも可能です。",
        reading: "ごごのちゅうもんにかぎってためすこともかのうです。",
        vietnamese: "Chỉ thử chiều được."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "初日は誰か来てくれますか。",
        reading: "しょにちはだれかきてくれますか。",
        vietnamese: "Ngày đầu có ai tới?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "私が現場で操作をお手伝いします。",
        reading: "わたしがげんばでそうさをおてつだいします。",
        vietnamese: "Tôi hỗ trợ tại chỗ."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "では、店長に話してみます。",
        reading: "では、てんちょうにはなしてみます。",
        vietnamese: "Để hỏi quản lý."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "ご了解いただければ、日程を調整いたします。",
        reading: "ごりょうかいいただければ、にっていをちょうせいいたします。",
        vietnamese: "Đồng ý thì xếp lịch."
      }
    ],
    vocabulary: {
      反対意見: {
        collocationJa: "反対意見に耳を傾ける／反対意見を述べる／反対意見を踏まえて見直す",
        collocationVi: "nghe phản đối",
        exampleJa: "試験店の選び方にも反対意見が出た。",
        exampleVi: "lo chọn điểm"
      },
      懸念: {
        collocationJa: "懸念を解消する／懸念を示す／懸念が払拭できない",
        collocationVi: "giải tỏa",
        exampleJa: "小規模な店で試すことに懸念を示した。",
        exampleVi: "lo quy mô nhỏ"
      },
      繁忙期: {
        collocationJa: "繁忙期を避ける／繁忙期を迎える／繁忙期の人手不足",
        collocationVi: "tránh cao điểm",
        exampleJa: "繁忙期が異なる支店を二つ選んだ。",
        exampleVi: "chọn hai nơi"
      },
      段階導入: {
        collocationJa: "段階導入に切り替える／段階導入を提案する／段階導入の利点を説明する",
        collocationVi: "chia đợt",
        exampleJa: "段階導入の最初の拠点は駅前店だ。",
        exampleVi: "thử gần ga"
      },
      移行負荷: {
        collocationJa: "移行負荷を抑える／移行負荷を軽減する／移行負荷を見積もる",
        collocationVi: "giảm tải",
        exampleJa: "拠点ごとに移行負荷を見積もった。",
        exampleVi: "tính từng nơi"
      },
      譲歩: {
        collocationJa: "譲歩を引き出す／一定の譲歩を示す／双方が譲歩する",
        collocationVi: "xin nhượng bộ",
        exampleJa: "人員の派遣を条件に譲歩を得た。",
        exampleVi: "cử người"
      }
    },
    grammar: {
      "～という点はもっともです": {
        structureJa:
          "普通形＋という点はもっともです。相手が反対している理由を自分の言葉で具体的に取り上げ、その部分には道理があると認める表現。「は」で認める範囲を示すため、提案全体を取り下げずに話を続けられる。目上の人に対して相手の意見を採点するように響きそうなときは「ご懸念はごもっともです」と言い換える。すぐに反論する前に、何が解決すれば進められるのかを一緒に確認する。",
        contrastJa:
          "駅前店の試行では人手が足りないという点はもっともです。（理由を認める）／駅前店の試行を見送る案に賛成です。（結論まで支持する）",
        contrastVi: "hiểu lý do hay tán thành",
        pitfallVi: "もっとも ở đây không phải 最も"
      },
      "～という選択肢もあります": {
        structureJa:
          "動詞の辞書形やナイ形＋という選択肢もあります。すでに出ている案のほかにも実行できる方法があることを示す。「も」を使うことで、相手が挙げた方法を残したまま比較を促せる。候補を示した後に、実行に必要な人数や見直しの時期を述べ、相手が受け入れられるかを尋ねる。決定したことを通知する場面では「ことになりました」と区別する。",
        contrastJa:
          "駅前店の試行では対象を一部に限るという選択肢もあります。（検討の余地を残す）／駅前店の試行では対象を一部に限ることになりました。（決定を伝える）",
        contrastVi: "gợi ý hay đã chốt",
        pitfallVi: "Bỏ も dễ mất ý thêm phương án"
      }
    },
    productionTasks: [
      {
        promptJa:
          "全工場での検査端末の利用を求められました。保守担当が常駐する一か所から始める提案をしてください",
        promptVi: "Thử một điểm",
        modelJa:
          "保守担当がいる一工場で先行運用する案はいかがでしょうか。問題があればすぐに対応できます。",
        modelVi: "chọn nơi có bảo trì"
      },
      {
        promptJa:
          "新しい受付方法をすべての窓口で始める前に、利用者の少ない場所で試すよう提案してください",
        promptVi: "Thử một điểm",
        modelJa: "まず利用者の少ない一つの窓口で先行運用してはいかがでしょうか。",
        modelVi: "chọn quầy vắng"
      }
    ]
  },
  "j2-w07-l05": {
    counterpart: {
      ja: "現場責任者",
      vi: "Quản lý hiện trường"
    },
    dialogue: [
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "次の店も来週から始めるのですか。",
        reading: "つぎのみせもらいしゅうからはじめるのですか。",
        vietnamese: "Tuần tới mở tiếp?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "結果を見て次の展開時期を判断します。",
        reading: "けっかをみてつぎのてんかいじきをはんだんします。",
        vietnamese: "Xem kết quả rồi quyết."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "何を基準にしますか。",
        reading: "なにをきじゅんにしますか。",
        vietnamese: "Căn cứ gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "注文にかかる時間と入力の誤りを比べます。",
        reading: "ちゅうもんにかかるじかんとにゅうりょくのあやまりをくらべます。",
        vietnamese: "So thời gian và lỗi."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "慣れる前の数字だけでは困ります。",
        reading: "なれるまえのすうじだけではこまります。",
        vietnamese: "Đừng chỉ đo lúc đầu."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "最初の二日は練習の期間として分けましょう。",
        reading: "さいしょのふつかはれんしゅうのきかんとしてわけましょう。",
        vietnamese: "Tách hai ngày đầu."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "その後の一週間なら比較できますね。",
        reading: "そのあとのいっしゅうかんならひかくできますね。",
        vietnamese: "So tuần sau đó."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "同じ曜日の記録を使います。",
        reading: "おなじようびのきろくをつかいます。",
        vietnamese: "So cùng thứ."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "現場の意見も聞いてください。",
        reading: "げんばのいけんもきいてください。",
        vietnamese: "Hỏi nhân viên nữa."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、担当者の声も判断の材料にします。",
        reading: "はい、たんとうしゃのこえもはんだんのざいりょうにします。",
        vietnamese: "Sẽ tính ý kiến."
      }
    ],
    vocabulary: {
      反対意見: {
        collocationJa: "反対意見に耳を傾ける／反対意見を述べる／反対意見を踏まえて見直す",
        collocationVi: "nghe phản đối",
        exampleJa: "評価の方法に関する反対意見を記録した。",
        exampleVi: "ghi ý kiến"
      },
      懸念: {
        collocationJa: "懸念を解消する／懸念を示す／懸念が払拭できない",
        collocationVi: "giải tỏa",
        exampleJa: "時間の測り方に懸念を抱いた。",
        exampleVi: "lo cách đo"
      },
      繁忙期: {
        collocationJa: "繁忙期を避ける／繁忙期を迎える／繁忙期の人手不足",
        collocationVi: "tránh cao điểm",
        exampleJa: "繁忙期の処理時間を基準にした。",
        exampleVi: "đo lúc đông"
      },
      段階導入: {
        collocationJa: "段階導入に切り替える／段階導入を提案する／段階導入の利点を説明する",
        collocationVi: "chia đợt",
        exampleJa: "段階導入の効果を処理件数で測った。",
        exampleVi: "đo số đơn"
      },
      移行負荷: {
        collocationJa: "移行負荷を抑える／移行負荷を軽減する／移行負荷を見積もる",
        collocationVi: "giảm tải",
        exampleJa: "残業時間から移行負荷を推定した。",
        exampleVi: "tính từ tăng ca"
      },
      譲歩: {
        collocationJa: "譲歩を引き出す／一定の譲歩を示す／双方が譲歩する",
        collocationVi: "xin nhượng bộ",
        exampleJa: "判定基準に関する譲歩は避けた。",
        exampleVi: "giữ tiêu chí"
      }
    },
    grammar: {
      "～という点はもっともです": {
        structureJa:
          "普通形＋という点はもっともです。相手が反対している理由を自分の言葉で具体的に取り上げ、その部分には道理があると認める表現。「は」で認める範囲を示すため、提案全体を取り下げずに話を続けられる。目上の人に対して相手の意見を採点するように響きそうなときは「ご懸念はごもっともです」と言い換える。すぐに反論する前に、何が解決すれば進められるのかを一緒に確認する。",
        contrastJa:
          "試行の評価では人手が足りないという点はもっともです。（理由を認める）／試行の評価を見送る案に賛成です。（結論まで支持する）",
        contrastVi: "hiểu lý do hay tán thành",
        pitfallVi: "もっとも ở đây không phải 最も"
      },
      "～という選択肢もあります": {
        structureJa:
          "動詞の辞書形やナイ形＋という選択肢もあります。すでに出ている案のほかにも実行できる方法があることを示す。「も」を使うことで、相手が挙げた方法を残したまま比較を促せる。候補を示した後に、実行に必要な人数や見直しの時期を述べ、相手が受け入れられるかを尋ねる。決定したことを通知する場面では「ことになりました」と区別する。",
        contrastJa:
          "試行の評価では対象を一部に限るという選択肢もあります。（検討の余地を残す）／試行の評価では対象を一部に限ることになりました。（決定を伝える）",
        contrastVi: "gợi ý hay đã chốt",
        pitfallVi: "Bỏ も dễ mất ý thêm phương án"
      }
    },
    productionTasks: [
      {
        promptJa:
          "試験販売の直後に全国展開の日を聞かれました。返品率の確認を先に行うことを伝えてください",
        promptVi: "Chờ kết quả",
        modelJa: "試験販売の返品率を確認し、その結果を見て全国への展開時期を判断します。",
        modelVi: "xem tỷ lệ trả"
      },
      {
        promptJa:
          "試験運転を終えた設備を次の工場にも入れるか聞かれました。安全点検と判断の順序を述べてください",
        promptVi: "Chờ kết quả",
        modelJa: "追加の安全点検を行い、結果を見て次の工場への導入時期を判断いたします。",
        modelVi: "đợi kiểm tra"
      }
    ]
  },
  "j2-w07-review": {
    counterpart: {
      ja: "現場責任者",
      vi: "Quản lý hiện trường"
    },
    dialogue: [
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "夜の担当者からも反対意見が出ています。",
        reading: "よるのたんとうしゃからもはんたいいけんがでています。",
        vietnamese: "Ca đêm cũng phản đối."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "夜間は支援が少ないという点はもっともです。",
        reading: "やかんはしえんがすくないというてんはもっともです。",
        vietnamese: "Đêm ít hỗ trợ thật."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "交代のときに記録が消えないか心配です。",
        reading: "こうたいのときにきろくがきえないかしんぱいです。",
        vietnamese: "Lo mất dữ liệu giao ca."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "操作より引き継ぎがご心配なのですね。",
        reading: "そうさよりひきつぎがごしんぱいなのですね。",
        vietnamese: "Lo giao ca hơn nhỉ?"
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "はい、途中の注文が残りますから。",
        reading: "はい、とちゅうのちゅうもんがのこりますから。",
        vietnamese: "Còn đơn dở."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "駅前の店だけで交代の手順を試してはいかがですか。",
        reading: "えきまえのみせだけでこうたいのてじゅんをためしてはいかがですか。",
        vietnamese: "Thử ở điểm gần ga?"
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "夜にも応援を出せますか。",
        reading: "よるにもおうえんをだせますか。",
        vietnamese: "Có hỗ trợ đêm?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "初回は開発の担当者にも残ってもらいます。",
        reading: "しょかいはかいはつのたんとうしゃにものこってもらいます。",
        vietnamese: "Lần đầu có kỹ thuật."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "記録が残ることを確かめてから広げてください。",
        reading: "きろくがのこることをたしかめてからひろげてください。",
        vietnamese: "Lưu được mới mở rộng."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、試した結果を確認するまで次の店への導入は保留します。",
        reading: "では、ためしたけっかをかくにんするまでつぎのみせへのどうにゅうはほりゅうします。",
        vietnamese: "Chờ kết quả."
      }
    ],
    vocabulary: {
      反対意見: {
        collocationJa: "反対意見に耳を傾ける／反対意見を述べる／反対意見を踏まえて見直す",
        collocationVi: "nghe phản đối",
        exampleJa: "夜間の切り替えに対する反対意見を聞いた。",
        exampleVi: "hỏi ca đêm"
      },
      懸念: {
        collocationJa: "懸念を解消する／懸念を示す／懸念が払拭できない",
        collocationVi: "giải tỏa",
        exampleJa: "交代時の引き継ぎに懸念がある。",
        exampleVi: "lo bàn giao"
      },
      繁忙期: {
        collocationJa: "繁忙期を避ける／繁忙期を迎える／繁忙期の人手不足",
        collocationVi: "tránh cao điểm",
        exampleJa: "夜間も繁忙期には注文が入る。",
        exampleVi: "đêm vẫn có đơn"
      },
      段階導入: {
        collocationJa: "段階導入に切り替える／段階導入を提案する／段階導入の利点を説明する",
        collocationVi: "chia đợt",
        exampleJa: "勤務時間ごとの段階導入は難しい。",
        exampleVi: "khó chia ca"
      },
      移行負荷: {
        collocationJa: "移行負荷を抑える／移行負荷を軽減する／移行負荷を見積もる",
        collocationVi: "giảm tải",
        exampleJa: "夜勤の移行負荷を日勤と比較した。",
        exampleVi: "so hai ca"
      },
      譲歩: {
        collocationJa: "譲歩を引き出す／一定の譲歩を示す／双方が譲歩する",
        collocationVi: "xin nhượng bộ",
        exampleJa: "夜勤の開始時刻で譲歩した。",
        exampleVi: "đổi giờ"
      }
    },
    grammar: {
      "～という点はもっともです": {
        structureJa:
          "普通形＋という点はもっともです。相手が反対している理由を自分の言葉で具体的に取り上げ、その部分には道理があると認める表現。「は」で認める範囲を示すため、提案全体を取り下げずに話を続けられる。目上の人に対して相手の意見を採点するように響きそうなときは「ご懸念はごもっともです」と言い換える。すぐに反論する前に、何が解決すれば進められるのかを一緒に確認する。",
        contrastJa:
          "夜間の交代では人手が足りないという点はもっともです。（理由を認める）／夜間の交代を見送る案に賛成です。（結論まで支持する）",
        contrastVi: "hiểu lý do hay tán thành",
        pitfallVi: "もっとも ở đây không phải 最も"
      },
      "～という選択肢もあります": {
        structureJa:
          "動詞の辞書形やナイ形＋という選択肢もあります。すでに出ている案のほかにも実行できる方法があることを示す。「も」を使うことで、相手が挙げた方法を残したまま比較を促せる。候補を示した後に、実行に必要な人数や見直しの時期を述べ、相手が受け入れられるかを尋ねる。決定したことを通知する場面では「ことになりました」と区別する。",
        contrastJa:
          "夜間の交代では対象を一部に限るという選択肢もあります。（検討の余地を残す）／夜間の交代では対象を一部に限ることになりました。（決定を伝える）",
        contrastVi: "gợi ý hay đã chốt",
        pitfallVi: "Bỏ も dễ mất ý thêm phương án"
      }
    },
    productionTasks: [
      {
        promptJa:
          "病院の受付で交代時の記入漏れが心配されています。心配の理由を認め、一つの窓口での試行を提案してください",
        promptVi: "Bàn giao",
        modelJa:
          "交代時に記入が漏れやすいという点はもっともです。一つの窓口で先行運用してはいかがでしょうか。",
        modelVi: "thử một quầy"
      },
      {
        promptJa:
          "引き継ぎの仕組みを全営業所に導入する前に、担当者の負担を確かめてから決めたいと伝えてください",
        promptVi: "Bàn giao",
        modelJa:
          "一斉に導入する以外の選択肢もあります。負担を測った結果を見て次の展開時期を判断します。",
        modelVi: "đánh giá tải"
      }
    ]
  },
  "j2-w07-checkpoint": {
    counterpart: {
      ja: "現場責任者",
      vi: "Quản lý hiện trường"
    },
    dialogue: [
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "本社の応援が終わると、また忙しくなります。",
        reading: "ほんしゃのおうえんがおわると、またいそがしくなります。",
        vietnamese: "Hết hỗ trợ lại bận."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一番の懸念は応援がなくなった後の負担でしょうか。",
        reading: "いちばんのけねんはおうえんがなくなったあとのふたんでしょうか。",
        vietnamese: "Lo nhất sau hỗ trợ?"
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "ええ、来月は注文が増えます。",
        reading: "ええ、らいげつはちゅうもんがふえます。",
        vietnamese: "Tháng tới tăng đơn."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "その時期を避けたいというご意見はよくわかります。",
        reading: "そのじきをさけたいというごいけんはよくわかります。",
        vietnamese: "Tôi hiểu."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "ほかの店は待てないそうですよ。",
        reading: "ほかのみせはまてないそうですよ。",
        vietnamese: "Nơi khác không đợi được."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一斉に始めず、駅前の店だけ期間を延ばすという選択肢もあります。",
        reading: "いっせいにはじめず、えきまえのみせだけきかんをのばすというせんたくしもあります。",
        vietnamese: "Kéo dài thử gần ga."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "その間に何を調べますか。",
        reading: "そのあいだになにをしらべますか。",
        vietnamese: "Đo gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "応援なしで処理できる件数を確認します。",
        reading: "おうえんなしでしょりできるけんすうをかくにんします。",
        vietnamese: "Đơn tự xử lý."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "無理があれば、予定を変えてください。",
        reading: "むりがあれば、よていをかえてください。",
        vietnamese: "Quá tải thì đổi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "結果を踏まえて、次の店の開始日を改めてご相談します。",
        reading: "けっかをふまえて、つぎのみせのかいしびをあらためてごそうだんします。",
        vietnamese: "Sẽ bàn ngày mở tiếp."
      }
    ],
    vocabulary: {
      反対意見: {
        collocationJa: "反対意見に耳を傾ける／反対意見を述べる／反対意見を踏まえて見直す",
        collocationVi: "nghe phản đối",
        exampleJa: "反対意見を議事録から省かなかった。",
        exampleVi: "ghi đầy đủ"
      },
      懸念: {
        collocationJa: "懸念を解消する／懸念を示す／懸念が払拭できない",
        collocationVi: "giải tỏa",
        exampleJa: "支援の延長で現場の懸念が薄れた。",
        exampleVi: "thêm hỗ trợ"
      },
      繁忙期: {
        collocationJa: "繁忙期を避ける／繁忙期を迎える／繁忙期の人手不足",
        collocationVi: "tránh cao điểm",
        exampleJa: "繁忙期の終了を待って再開した。",
        exampleVi: "đợi qua đợt"
      },
      段階導入: {
        collocationJa: "段階導入に切り替える／段階導入を提案する／段階導入の利点を説明する",
        collocationVi: "chia đợt",
        exampleJa: "段階導入の最終日を改めて決めた。",
        exampleVi: "ấn định lại"
      },
      移行負荷: {
        collocationJa: "移行負荷を抑える／移行負荷を軽減する／移行負荷を見積もる",
        collocationVi: "giảm tải",
        exampleJa: "支援の終了後に移行負荷が増した。",
        exampleVi: "hết hỗ trợ"
      },
      譲歩: {
        collocationJa: "譲歩を引き出す／一定の譲歩を示す／双方が譲歩する",
        collocationVi: "xin nhượng bộ",
        exampleJa: "最後の譲歩で合意に至った。",
        exampleVi: "đạt thỏa thuận"
      }
    },
    grammar: {
      "～という点はもっともです": {
        structureJa:
          "普通形＋という点はもっともです。相手が反対している理由を自分の言葉で具体的に取り上げ、その部分には道理があると認める表現。「は」で認める範囲を示すため、提案全体を取り下げずに話を続けられる。目上の人に対して相手の意見を採点するように響きそうなときは「ご懸念はごもっともです」と言い換える。すぐに反論する前に、何が解決すれば進められるのかを一緒に確認する。",
        contrastJa:
          "支援の終了では人手が足りないという点はもっともです。（理由を認める）／支援の終了を見送る案に賛成です。（結論まで支持する）",
        contrastVi: "hiểu lý do hay tán thành",
        pitfallVi: "もっとも ở đây không phải 最も"
      },
      "～という選択肢もあります": {
        structureJa:
          "動詞の辞書形やナイ形＋という選択肢もあります。すでに出ている案のほかにも実行できる方法があることを示す。「も」を使うことで、相手が挙げた方法を残したまま比較を促せる。候補を示した後に、実行に必要な人数や見直しの時期を述べ、相手が受け入れられるかを尋ねる。決定したことを通知する場面では「ことになりました」と区別する。",
        contrastJa:
          "支援の終了では対象を一部に限るという選択肢もあります。（検討の余地を残す）／支援の終了では対象を一部に限ることになりました。（決定を伝える）",
        contrastVi: "gợi ý hay đã chốt",
        pitfallVi: "Bỏ も dễ mất ý thêm phương án"
      }
    },
    productionTasks: [
      {
        promptJa:
          "年末に支援を終える計画に現場が反対しています。理由を聞き、時期をずらす案も示してください",
        promptVi: "Rút hỗ trợ",
        modelJa:
          "最も懸念されているのは繁忙期の人手不足でしょうか。支援の終了を年明けに延ばすという選択肢もあります。",
        modelVi: "dời qua năm"
      },
      {
        promptJa:
          "新しいレジを試した店から負担が大きいとの報告です。全面導入の代案と判断材料をまとめてください",
        promptVi: "Rút hỗ trợ",
        modelJa:
          "全面導入は急がず、一店舗での試行を延長してはいかがでしょうか。待ち時間を調べた結果を見て展開時期を判断します。",
        modelVi: "đo thời gian chờ"
      }
    ]
  }
};
