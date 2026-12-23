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
        vietnamese: "Tôi phản đối chuyển vào cuối tháng."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "繁忙期を避けたいという点はもっともです。",
        reading: "はんぼうきをさけたいというてんはもっともです。",
        vietnamese: "Muốn tránh cao điểm là có lý."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "注文が集中する上に、棚卸しもあります。",
        reading: "ちゅうもんがしゅうちゅうするうえに、たなおろしもあります。",
        vietnamese: "Đơn dồn lại, còn kiểm kê nữa."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "特に人手が必要なのはいつですか。",
        reading: "とくにひとでがひつようなのはいつですか。",
        vietnamese: "Cần người nhất là khi nào?"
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
        vietnamese: "Tuần đầu tháng sau thì sao ạ?"
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "その週なら少し余裕があります。",
        reading: "そのしゅうならすこしよゆうがあります。",
        vietnamese: "Tuần đó dư sức một chút."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "準備だけ今月中に進めてもよろしいですか。",
        reading: "じゅんびだけこんげつちゅうにすすめてもよろしいですか。",
        vietnamese: "Tháng này chuẩn bị trước được không?"
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "通常の作業が止まらなければ結構です。",
        reading: "つうじょうのさぎょうがとまらなければけっこうです。",
        vietnamese: "Không đình trệ việc thường là được."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、作業に影響しない準備を先に進めます。",
        reading: "では、さぎょうにえいきょうしないじゅんびをさきにすすめます。",
        vietnamese: "Vậy tôi làm trước phần không ảnh hưởng."
      }
    ],
    vocabulary: {
      反対意見: {
        collocationJa: "反対意見に耳を傾ける／反対意見を述べる／反対意見を踏まえて見直す",
        collocationVi: "nghe / nêu / sửa theo phản đối",
        exampleJa: "月末の導入に反対意見が相次いだ。",
        exampleVi: "nhiều người phản đối"
      },
      懸念: {
        collocationJa: "懸念を解消する／懸念を示す／懸念が払拭できない",
        collocationVi: "gỡ / nêu / chưa hết lo ngại",
        exampleJa: "注文が重なる時期に混乱する懸念がある。",
        exampleVi: "lo quá tải"
      },
      繁忙期: {
        collocationJa: "繁忙期を避ける／繁忙期を迎える／繁忙期の人手不足",
        collocationVi: "tránh / vào / thiếu người cao điểm",
        exampleJa: "繁忙期には応援を頼んでも人が足りない。",
        exampleVi: "vẫn thiếu người"
      },
      段階導入: {
        collocationJa: "段階導入に切り替える／段階導入を提案する／段階導入の利点を説明する",
        collocationVi: "chuyển / đề xuất / nêu lợi chia đợt",
        exampleJa: "日程の衝突を避けるため段階導入を選んだ。",
        exampleVi: "tránh trùng"
      },
      移行負荷: {
        collocationJa: "移行負荷を抑える／移行負荷を軽減する／移行負荷を見積もる",
        collocationVi: "kìm / giảm / ước tải chuyển đổi",
        exampleJa: "月末は移行負荷が大きくなる。",
        exampleVi: "tăng cuối tháng"
      },
      譲歩: {
        collocationJa: "譲歩を引き出す／一定の譲歩を示す／双方が譲歩する",
        collocationVi: "xin được / có phần / cùng nhượng bộ",
        exampleJa: "延期は開発側の大きな譲歩だった。",
        exampleVi: "chấp nhận hoãn"
      }
    },
    grammar: {
      "～という点はもっともです": {
        structureJa:
          "相手の言い分の中から一つを取り上げ、そこには道理があると認める。「繁忙期を避けたい」のように、相手の言葉をできるだけそのまま「という点は」の前に入れると、きちんと聞いていたことが伝わる。「は」には「ほかの点は別として」という含みがあり、提案全体を取り下げたことにはならない。認めた後は、反論を急がず、どうすれば解決するかを質問でつなぐとよい。例：棚卸しと重なるのは困るという点はもっともです。",
        contrastJa:
          "繁忙期を避けたいという点はもっともです。（一つの理由を認める）／切り替えの中止に賛成します。（結論まで受け入れる）",
        contrastVi: "nhận lý do / đồng ý hết",
        pitfallVi: "は chỉ giới hạn ở điểm đó"
      },
      "～という選択肢もあります": {
        structureJa:
          "今ある案を消さずに、もう一つの道を並べる言い方である。動詞の普通形に「という」を付けて「選択肢」を説明する。「も」があるので、相手の案も残っていることが伝わり、押し付けにならない。候補を出した後は「いかがでしょうか」と相手に返し、選ぶ権利が相手にあることを示す。時期をめぐる対立では、日付を一つ示すだけで話が具体的になる。例：翌月の最初の週に切り替えるという選択肢もあります。",
        contrastJa:
          "来月に延ばすという選択肢もあります。（候補を足す）／来月に延ばすことになりました。（決定を知らせる）",
        contrastVi: "gợi ý / đã quyết",
        pitfallVi: "Bỏ も thì mất ý “thêm”"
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
        vietnamese: "Chỉ dời ngày thì chưa giải quyết được."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "最も懸念されているのは移行負荷でしょうか。",
        reading: "もっともけねんされているのはいこうふかでしょうか。",
        vietnamese: "Lo nhất là gánh nặng chuyển đổi ạ?"
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "ええ、特に新人が操作を覚える時間です。",
        reading: "ええ、とくにしんじんがそうさをおぼえるじかんです。",
        vietnamese: "Vâng, nhất là lúc người mới học thao tác."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一人で注文を受けるまでにどれくらい必要ですか。",
        reading: "ひとりでちゅうもんをうけるまでにどれくらいひつようですか。",
        vietnamese: "Bao lâu thì họ tự nhận đơn được?"
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "少なくとも二日は練習したいですね。",
        reading: "すくなくともふつかはれんしゅうしたいですね。",
        vietnamese: "Ít nhất cần tập hai ngày."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "研修用の画面を先に用意することはできます。",
        reading: "けんしゅうようのがめんをさきによういすることはできます。",
        vietnamese: "Tôi chuẩn bị trước được màn hình tập."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "実際の商品で試せますか。",
        reading: "じっさいのしょうひんでためせますか。",
        vietnamese: "Thử với hàng thật được chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "商品は同じですが、注文の記録は別にします。",
        reading: "しょうひんはおなじですが、ちゅうもんのきろくはべつにします。",
        vietnamese: "Hàng như thật, dữ liệu đơn để riêng."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "それなら安心して練習できますね。",
        reading: "それならあんしんしてれんしゅうできますね。",
        vietnamese: "Vậy yên tâm mà tập."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "新人の方から順に試していただきましょう。",
        reading: "しんじんのかたからじゅんにためしていただきましょう。",
        vietnamese: "Ta cho người mới thử trước nhé."
      }
    ],
    vocabulary: {
      反対意見: {
        collocationJa: "反対意見に耳を傾ける／反対意見を述べる／反対意見を踏まえて見直す",
        collocationVi: "nghe / nêu / sửa theo phản đối",
        exampleJa: "反対意見の背景には研修への不安があった。",
        exampleVi: "lo đào tạo"
      },
      懸念: {
        collocationJa: "懸念を解消する／懸念を示す／懸念が払拭できない",
        collocationVi: "gỡ / nêu / chưa hết lo ngại",
        exampleJa: "練習の機会を増やして懸念を解消した。",
        exampleVi: "thêm buổi tập"
      },
      繁忙期: {
        collocationJa: "繁忙期を避ける／繁忙期を迎える／繁忙期の人手不足",
        collocationVi: "tránh / vào / thiếu người cao điểm",
        exampleJa: "研修を繁忙期の前に済ませた。",
        exampleVi: "học trước"
      },
      段階導入: {
        collocationJa: "段階導入に切り替える／段階導入を提案する／段階導入の利点を説明する",
        collocationVi: "chuyển / đề xuất / nêu lợi chia đợt",
        exampleJa: "研修の人数に合わせて段階導入を計画した。",
        exampleVi: "theo sĩ số"
      },
      移行負荷: {
        collocationJa: "移行負荷を抑える／移行負荷を軽減する／移行負荷を見積もる",
        collocationVi: "kìm / giảm / ước tải chuyển đổi",
        exampleJa: "事前の練習で移行負荷を抑えた。",
        exampleVi: "tập trước"
      },
      譲歩: {
        collocationJa: "譲歩を引き出す／一定の譲歩を示す／双方が譲歩する",
        collocationVi: "xin được / có phần / cùng nhượng bộ",
        exampleJa: "研修の時期について双方が譲歩した。",
        exampleVi: "hai bên nhượng"
      }
    },
    grammar: {
      "～という点はもっともです": {
        structureJa:
          "目上の人や社外の人には、「ご懸念はごもっともです」「おっしゃることはごもっともです」と、敬語の「ご」を付けた形が合う。「もっともです」だけだと、相手の意見に点数を付けているように響くことがある。相手の本当の心配がどこにあるのかがまだ分からないうちは、もっともだと言わずに「最も心配されているのは何でしょうか」と先に尋ねる。例：新人が操作を覚える時間が必要だという点はもっともです。",
        contrastJa:
          "ご懸念はごもっともです。（目上の人に丁寧に）／その心配はもっともだね。（同僚や部下に）",
        contrastVi: "với cấp trên / đồng nghiệp",
        pitfallVi: "Với khách dùng ごもっとも"
      },
      "～という選択肢もあります": {
        structureJa:
          "「練習してみたらどうですか」は親しい相手への助言で、相手に行動を求める。「練習の期間を設けるという選択肢もあります」は、方法を机の上に置くだけなので、反対している相手も受け取りやすい。会議のように立場の違う人が集まる場では、助言よりも選択肢として示すほうが、面目を傷つけずに済む。例：研修用の画面で先に練習するという選択肢もあります。",
        contrastJa:
          "新人から順に試すという選択肢もあります。（会議で示す）／新人から順に試したらどうですか。（親しい人への助言）",
        contrastVi: "nêu phương án / khuyên",
        pitfallVi: "Họp thì tránh たらどう"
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
        vietnamese: "Đổi hết chức năng cùng ngày thì nguy hiểm."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "全面導入以外の選択肢も検討しましょう。",
        reading: "ぜんめんどうにゅういがいのせんたくしもけんとうしましょう。",
        vietnamese: "Xét cách khác ngoài làm toàn bộ nhé."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "先に変えられる部分はありますか。",
        reading: "さきにかえられるぶぶんはありますか。",
        vietnamese: "Có phần nào đổi trước được?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "在庫の検索だけを先に使う方法があります。",
        reading: "ざいこのけんさくだけをさきにつかうほうほうがあります。",
        vietnamese: "Có cách dùng trước phần tra tồn kho."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "注文の入力は今までどおりですか。",
        reading: "ちゅうもんのにゅうりょくはいままでどおりですか。",
        vietnamese: "Nhập đơn vẫn như cũ chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、当面は旧画面に限ります。",
        reading: "はい、とうめんはきゅうがめんにかぎります。",
        vietnamese: "Vâng, tạm chỉ dùng màn cũ."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "両方に入力する必要はありませんね。",
        reading: "りょうほうににゅうりょくするひつようはありませんね。",
        vietnamese: "Không phải nhập hai nơi nhỉ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一度の入力で在庫に反映されます。",
        reading: "いちどのにゅうりょくでざいこにはんえいされます。",
        vietnamese: "Nhập một lần là tồn kho cập nhật."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "そこを実際に見せてください。",
        reading: "そこをじっさいにみせてください。",
        vietnamese: "Cho tôi xem tận mắt."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "次の会議で注文から検索まで実演します。",
        reading: "つぎのかいぎでちゅうもんからけんさくまでじつえんします。",
        vietnamese: "Họp tới tôi diễn thử từ đặt đến tra."
      }
    ],
    vocabulary: {
      反対意見: {
        collocationJa: "反対意見に耳を傾ける／反対意見を述べる／反対意見を踏まえて見直す",
        collocationVi: "nghe / nêu / sửa theo phản đối",
        exampleJa: "一斉移行への反対意見を受けて案を修正した。",
        exampleVi: "sửa kế hoạch"
      },
      懸念: {
        collocationJa: "懸念を解消する／懸念を示す／懸念が払拭できない",
        collocationVi: "gỡ / nêu / chưa hết lo ngại",
        exampleJa: "二重入力への懸念が残った。",
        exampleVi: "lo nhập đôi"
      },
      繁忙期: {
        collocationJa: "繁忙期を避ける／繁忙期を迎える／繁忙期の人手不足",
        collocationVi: "tránh / vào / thiếu người cao điểm",
        exampleJa: "繁忙期に旧画面を残す案が出た。",
        exampleVi: "giữ màn cũ"
      },
      段階導入: {
        collocationJa: "段階導入に切り替える／段階導入を提案する／段階導入の利点を説明する",
        collocationVi: "chuyển / đề xuất / nêu lợi chia đợt",
        exampleJa: "段階導入でも共通の台帳を使う。",
        exampleVi: "dùng sổ chung"
      },
      移行負荷: {
        collocationJa: "移行負荷を抑える／移行負荷を軽減する／移行負荷を見積もる",
        collocationVi: "kìm / giảm / ước tải chuyển đổi",
        exampleJa: "データの変換が移行負荷の大半を占める。",
        exampleVi: "chủ yếu chuyển dữ liệu"
      },
      譲歩: {
        collocationJa: "譲歩を引き出す／一定の譲歩を示す／双方が譲歩する",
        collocationVi: "xin được / có phần / cùng nhượng bộ",
        exampleJa: "機能を絞るという譲歩を求めた。",
        exampleVi: "xin bớt mục"
      }
    },
    grammar: {
      "～という点はもっともです": {
        structureJa:
          "「という点は理解できますが」は、認めているようでも、すぐに「が」で反論が続くため、相手は身構える。「という点はもっともです」で一度文を切り、間を置いてから次の提案に移ると、同意の部分が相手の耳に残る。部分的に認めるだけでも、相手が次の話を聞く余裕は大きく変わる。例：全部を同じ日に変えるのは危険だという点はもっともです。では、先に変えられる部分を探しましょう。／一度に全部を変えると混乱するという点はもっともです。まずは在庫の検索だけを試しましょう。",
        contrastJa:
          "危険だという点はもっともです。一部から始めましょう。（文を切って提案へ）／危険だという点は分かりますが、予定は変えられません。（すぐに反論する）",
        contrastVi: "nhận rồi đề xuất / phản bác",
        pitfallVi: "Ngắt câu, đừng nối ngay が"
      },
      "～という選択肢もあります": {
        structureJa:
          "「しない」ことも立派な選択肢になる。ナイ形に続けて「今回は全部を変えないという選択肢もあります」と言えば、進めるか中止かの二者択一から抜け出せる。何をしないのかを示したら、その間はどうするのかも必ず添える。そうしないと、問題を先送りにしているだけだと思われてしまう。例：注文の入力は当面変えないという選択肢もあります。／当面は新しい画面を使わないという選択肢もあります。",
        contrastJa:
          "注文の画面は変えないという選択肢もあります。（一部を残す案）／注文の画面は変えないでください。（相手への依頼）",
        contrastVi: "phương án / yêu cầu",
        pitfallVi: "Nêu luôn cách làm tạm thời"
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
        vietnamese: "Cửa hàng nhỏ thì có thể hợp tác."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一拠点で先行運用する案はいかがでしょうか。",
        reading: "いちきょてんでせんこううんようするあんはいかがでしょうか。",
        vietnamese: "Chạy thử trước một cơ sở nhé?"
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "どこを考えていますか。",
        reading: "どこをかんがえていますか。",
        vietnamese: "Anh định chỗ nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "駅前の店です。本社から応援に行けます。",
        reading: "えきまえのみせです。ほんしゃからおうえんにいけます。",
        vietnamese: "Cửa hàng trước ga. Trụ sở tới hỗ trợ được."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "あの店は朝から忙しいですよ。",
        reading: "あのみせはあさからいそがしいですよ。",
        vietnamese: "Chỗ đó bận từ sáng đấy."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "午後の注文に限って試すことも可能です。",
        reading: "ごごのちゅうもんにかぎってためすこともかのうです。",
        vietnamese: "Có thể chỉ thử đơn buổi chiều."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "初日は誰か来てくれますか。",
        reading: "しょにちはだれかきてくれますか。",
        vietnamese: "Ngày đầu có ai tới không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "私が現場で操作をお手伝いします。",
        reading: "わたしがげんばでそうさをおてつだいします。",
        vietnamese: "Tôi tới tận nơi hỗ trợ thao tác."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "では、店長に話してみます。",
        reading: "では、てんちょうにはなしてみます。",
        vietnamese: "Vậy để tôi nói với cửa hàng trưởng."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "ご了解いただければ、日程を調整いたします。",
        reading: "ごりょうかいいただければ、にっていをちょうせいいたします。",
        vietnamese: "Được đồng ý thì tôi xếp lịch."
      }
    ],
    vocabulary: {
      反対意見: {
        collocationJa: "反対意見に耳を傾ける／反対意見を述べる／反対意見を踏まえて見直す",
        collocationVi: "nghe / nêu / sửa theo phản đối",
        exampleJa: "試験店の選び方にも反対意見が出た。",
        exampleVi: "lo chọn điểm"
      },
      懸念: {
        collocationJa: "懸念を解消する／懸念を示す／懸念が払拭できない",
        collocationVi: "gỡ / nêu / chưa hết lo ngại",
        exampleJa: "小規模な店で試すことに懸念を示した。",
        exampleVi: "lo quy mô nhỏ"
      },
      繁忙期: {
        collocationJa: "繁忙期を避ける／繁忙期を迎える／繁忙期の人手不足",
        collocationVi: "tránh / vào / thiếu người cao điểm",
        exampleJa: "繁忙期が異なる支店を二つ選んだ。",
        exampleVi: "chọn hai nơi"
      },
      段階導入: {
        collocationJa: "段階導入に切り替える／段階導入を提案する／段階導入の利点を説明する",
        collocationVi: "chuyển / đề xuất / nêu lợi chia đợt",
        exampleJa: "段階導入の最初の拠点は駅前店だ。",
        exampleVi: "thử gần ga"
      },
      移行負荷: {
        collocationJa: "移行負荷を抑える／移行負荷を軽減する／移行負荷を見積もる",
        collocationVi: "kìm / giảm / ước tải chuyển đổi",
        exampleJa: "拠点ごとに移行負荷を見積もった。",
        exampleVi: "tính từng nơi"
      },
      譲歩: {
        collocationJa: "譲歩を引き出す／一定の譲歩を示す／双方が譲歩する",
        collocationVi: "xin được / có phần / cùng nhượng bộ",
        exampleJa: "人員の派遣を条件に譲歩を得た。",
        exampleVi: "cử người"
      }
    },
    grammar: {
      "～という点はもっともです": {
        structureJa:
          "具体的な事実で反対されたときは、その事実をまず受け止める。「あの店は朝から忙しい」と言われたら、「朝の負担が大きいという点はもっともです」と、相手が言った内容を少し整理して返すとよい。言い換えることで、対象が朝に限られることがはっきりし、「では午後なら」という案が自然に出てくる。例：店の人手に余裕がないという点はもっともですので、初日は私が伺います。／午後も配達の準備があるという点はもっともですので、試す時間を二時間に限ります。",
        contrastJa:
          "朝は忙しいという点はもっともです。（事実を受け止める）／朝は確かに忙しいですね。（軽く相づちを打つ）",
        contrastVi: "tiếp nhận / hùa theo",
        pitfallVi: "Nhắc lại đúng nội dung họ nói"
      },
      "～という選択肢もあります": {
        structureJa:
          "二つ以上の候補を並べるときは、「午後だけ試す、または週末だけ試すという選択肢があります」と「も」を取って一度に示す。一つずつ「もあります」で足していくと、どれが中心の案か分からなくなる。先に自分の勧める案を言い、相手が難色を示したら「という選択肢もあります」で次を出すと、流れが整う。例：午後の注文に限って試すという選択肢もあります。／店長のご都合に合わせて、来週から始めるという選択肢もあります。",
        contrastJa:
          "駅前の店で試す案はいかがでしょうか。（勧める案を出す）／別の店で試すという選択肢もあります。（二番目の案を足す）",
        contrastVi: "đề xuất chính / phương án phụ",
        pitfallVi: "Nêu phương án chính trước"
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
        vietnamese: "Tuần tới cửa hàng kế cũng bắt đầu à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "結果を見て次の展開時期を判断します。",
        reading: "けっかをみてつぎのてんかいじきをはんだんします。",
        vietnamese: "Xem kết quả rồi quyết lúc mở rộng."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "何を基準にしますか。",
        reading: "なにをきじゅんにしますか。",
        vietnamese: "Lấy gì làm chuẩn?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "注文にかかる時間と入力の誤りを比べます。",
        reading: "ちゅうもんにかかるじかんとにゅうりょくのあやまりをくらべます。",
        vietnamese: "So thời gian nhận đơn và lỗi nhập."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "慣れる前の数字だけでは困ります。",
        reading: "なれるまえのすうじだけではこまります。",
        vietnamese: "Chỉ số liệu lúc chưa quen thì không ổn."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "最初の二日は練習の期間として分けましょう。",
        reading: "さいしょのふつかはれんしゅうのきかんとしてわけましょう。",
        vietnamese: "Tách hai ngày đầu làm ngày tập."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "その後の一週間なら比較できますね。",
        reading: "そのあとのいっしゅうかんならひかくできますね。",
        vietnamese: "Một tuần sau đó thì so được."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "同じ曜日の記録を使います。",
        reading: "おなじようびのきろくをつかいます。",
        vietnamese: "Tôi dùng số cùng thứ trong tuần."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "現場の意見も聞いてください。",
        reading: "げんばのいけんもきいてください。",
        vietnamese: "Nghe cả hiện trường nhé."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、担当者の声も判断の材料にします。",
        reading: "はい、たんとうしゃのこえもはんだんのざいりょうにします。",
        vietnamese: "Vâng, ý kiến họ cũng là căn cứ."
      }
    ],
    vocabulary: {
      反対意見: {
        collocationJa: "反対意見に耳を傾ける／反対意見を述べる／反対意見を踏まえて見直す",
        collocationVi: "nghe / nêu / sửa theo phản đối",
        exampleJa: "評価の方法に関する反対意見を記録した。",
        exampleVi: "ghi ý kiến"
      },
      懸念: {
        collocationJa: "懸念を解消する／懸念を示す／懸念が払拭できない",
        collocationVi: "gỡ / nêu / chưa hết lo ngại",
        exampleJa: "時間の測り方に懸念を抱いた。",
        exampleVi: "lo cách đo"
      },
      繁忙期: {
        collocationJa: "繁忙期を避ける／繁忙期を迎える／繁忙期の人手不足",
        collocationVi: "tránh / vào / thiếu người cao điểm",
        exampleJa: "繁忙期の処理時間を基準にした。",
        exampleVi: "đo lúc đông"
      },
      段階導入: {
        collocationJa: "段階導入に切り替える／段階導入を提案する／段階導入の利点を説明する",
        collocationVi: "chuyển / đề xuất / nêu lợi chia đợt",
        exampleJa: "段階導入の効果を処理件数で測った。",
        exampleVi: "đo số đơn"
      },
      移行負荷: {
        collocationJa: "移行負荷を抑える／移行負荷を軽減する／移行負荷を見積もる",
        collocationVi: "kìm / giảm / ước tải chuyển đổi",
        exampleJa: "残業時間から移行負荷を推定した。",
        exampleVi: "tính từ tăng ca"
      },
      譲歩: {
        collocationJa: "譲歩を引き出す／一定の譲歩を示す／双方が譲歩する",
        collocationVi: "xin được / có phần / cùng nhượng bộ",
        exampleJa: "判定基準に関する譲歩は避けた。",
        exampleVi: "giữ tiêu chí"
      }
    },
    grammar: {
      "～という点はもっともです": {
        structureJa:
          "「という点」は、全体の中の一部分を切り取る言葉である。指摘の中から一つを取り上げるときは、「ということ」よりも「という点」が合う。「点」を使うことで、評価の対象を「慣れる前の数字だけでは判断できない」という一か所に絞れる。いくつも認めるときは「一点目は」「二点目は」と数えると、どの指摘に答えたのかが記録にも残る。例：慣れる前の数字だけでは困るという点はもっともです。最初の二日は分けて集計します。",
        contrastJa:
          "練習の期間を分けるべきだという点はもっともです。（一か所を認める）／ご指摘ありがとうございます。（全体への礼）",
        contrastVi: "nhận một điểm / cảm ơn chung",
        pitfallVi: "Chọn một ý: という点"
      },
      "～という選択肢もあります": {
        structureJa:
          "「しかありません」は残りの道が一つしかないと言い切るので、相手の考える余地がなくなる。「という選択肢もあります」は、複数の道があることを前提にする。次の店の時期を決める場では、早く始める案と結果を待つ案の両方を並べ、それぞれの利点と負担を示してから選んでもらうのが公平である。例：一週間分の記録を見てから次の店に進むという選択肢もあります。",
        contrastJa:
          "結果を待つという選択肢もあります。（複数の道がある）／結果を待つしかありません。（道は一つしかない）",
        contrastVi: "nhiều đường / chỉ một đường",
        pitfallVi: "しかない dồn ép người nghe"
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
        vietnamese: "Ca đêm cũng có ý phản đối."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "夜間は支援が少ないという点はもっともです。",
        reading: "やかんはしえんがすくないというてんはもっともです。",
        vietnamese: "Đêm ít hỗ trợ, lo vậy là có lý."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "交代のときに記録が消えないか心配です。",
        reading: "こうたいのときにきろくがきえないかしんぱいです。",
        vietnamese: "Tôi lo đổi ca mất dữ liệu."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "操作より引き継ぎがご心配なのですね。",
        reading: "そうさよりひきつぎがごしんぱいなのですね。",
        vietnamese: "Vậy là lo bàn giao hơn thao tác."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "はい、途中の注文が残りますから。",
        reading: "はい、とちゅうのちゅうもんがのこりますから。",
        vietnamese: "Vâng, vì còn đơn dở dang."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "駅前の店だけで交代の手順を試してはいかがですか。",
        reading: "えきまえのみせだけでこうたいのてじゅんをためしてはいかがですか。",
        vietnamese: "Thử cách đổi ca riêng ở cửa hàng trước ga nhé?"
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "夜にも応援を出せますか。",
        reading: "よるにもおうえんをだせますか。",
        vietnamese: "Đêm cũng có người hỗ trợ chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "初回は開発の担当者にも残ってもらいます。",
        reading: "しょかいはかいはつのたんとうしゃにものこってもらいます。",
        vietnamese: "Lần đầu tôi nhờ cả bên phát triển ở lại."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "記録が残ることを確かめてから広げてください。",
        reading: "きろくがのこることをたしかめてからひろげてください。",
        vietnamese: "Chắc dữ liệu còn rồi hãy mở rộng."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、試した結果を確認するまで次の店への導入は保留します。",
        reading: "では、ためしたけっかをかくにんするまでつぎのみせへのどうにゅうはほりゅうします。",
        vietnamese: "Vậy tạm hoãn đưa sang nơi khác tới khi rõ kết quả thử."
      }
    ],
    vocabulary: {
      反対意見: {
        collocationJa: "反対意見に耳を傾ける／反対意見を述べる／反対意見を踏まえて見直す",
        collocationVi: "nghe / nêu / sửa theo phản đối",
        exampleJa: "夜間の切り替えに対する反対意見を聞いた。",
        exampleVi: "hỏi ca đêm"
      },
      懸念: {
        collocationJa: "懸念を解消する／懸念を示す／懸念が払拭できない",
        collocationVi: "gỡ / nêu / chưa hết lo ngại",
        exampleJa: "交代時の引き継ぎに懸念がある。",
        exampleVi: "lo bàn giao"
      },
      繁忙期: {
        collocationJa: "繁忙期を避ける／繁忙期を迎える／繁忙期の人手不足",
        collocationVi: "tránh / vào / thiếu người cao điểm",
        exampleJa: "夜間も繁忙期には注文が入る。",
        exampleVi: "đêm vẫn có đơn"
      },
      段階導入: {
        collocationJa: "段階導入に切り替える／段階導入を提案する／段階導入の利点を説明する",
        collocationVi: "chuyển / đề xuất / nêu lợi chia đợt",
        exampleJa: "勤務時間ごとの段階導入は難しい。",
        exampleVi: "khó chia ca"
      },
      移行負荷: {
        collocationJa: "移行負荷を抑える／移行負荷を軽減する／移行負荷を見積もる",
        collocationVi: "kìm / giảm / ước tải chuyển đổi",
        exampleJa: "夜勤の移行負荷を日勤と比較した。",
        exampleVi: "so hai ca"
      },
      譲歩: {
        collocationJa: "譲歩を引き出す／一定の譲歩を示す／双方が譲歩する",
        collocationVi: "xin được / có phần / cùng nhượng bộ",
        exampleJa: "夜勤の開始時刻で譲歩した。",
        exampleVi: "đổi giờ"
      }
    },
    grammar: {
      "～という点はもっともです": {
        structureJa:
          "「もっとも」には、道理があるという意味のほかに、「最も」と同じ音の「いちばん」、そして「ただし」に近い接続の使い方がある。「もっとも、夜は別ですが」と文の初めに来たら、前の内容に条件を加えている。会議で聞き取るときは、「〜はもっともです」と文の終わりにあるのか、文の初めにあるのかで見分ける。例：夜は聞ける人がいないという点はもっともです。／交代のときに途中の注文が消えると困るという点はもっともです。",
        contrastJa:
          "不安だという点はもっともです。（道理がある）／手順は決まりました。もっとも、夜の分はこれからです。（ただし）",
        contrastVi: "hợp lý / tuy nhiên",
        pitfallVi: "Phân biệt với 最も (nhất)"
      },
      "～という選択肢もあります": {
        structureJa:
          "今すぐ選ばなくてもよいと伝えたいときは「という選択肢も残しておきます」とする。可能性を閉じないので、不安の強い相手も安心して次の話に進める。ただし、残した案をいつ決めるのかを言わないと、約束があいまいになる。確認する日か条件を一緒に示しておく。例：夜は当面、今の手順を続けるという選択肢も残しておきます。",
        contrastJa:
          "導入を延ばすという選択肢も残しておきます。（まだ決めない）／導入を保留します。（今の決定）",
        contrastVi: "để ngỏ / đã quyết hoãn",
        pitfallVi: "Kèm ngày hoặc điều kiện chốt"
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
        vietnamese: "Hết hỗ trợ từ trụ sở lại bận thôi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一番の懸念は応援がなくなった後の負担でしょうか。",
        reading: "いちばんのけねんはおうえんがなくなったあとのふたんでしょうか。",
        vietnamese: "Lo nhất là gánh nặng sau khi hết hỗ trợ ạ?"
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "ええ、来月は注文が増えます。",
        reading: "ええ、らいげつはちゅうもんがふえます。",
        vietnamese: "Vâng, tháng tới đơn tăng."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "その時期を避けたいというご意見はよくわかります。",
        reading: "そのじきをさけたいというごいけんはよくわかります。",
        vietnamese: "Tôi rất hiểu ý muốn tránh lúc đó."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "ほかの店は待てないそうですよ。",
        reading: "ほかのみせはまてないそうですよ。",
        vietnamese: "Nhưng nơi khác không chờ được."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一斉に始めず、駅前の店だけ期間を延ばすという選択肢もあります。",
        reading: "いっせいにはじめず、えきまえのみせだけきかんをのばすというせんたくしもあります。",
        vietnamese: "Không làm đồng loạt, cũng có cách kéo dài riêng ở cửa hàng trước ga."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "その間に何を調べますか。",
        reading: "そのあいだになにをしらべますか。",
        vietnamese: "Lúc đó xem xét gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "応援なしで処理できる件数を確認します。",
        reading: "おうえんなしでしょりできるけんすうをかくにんします。",
        vietnamese: "Xem tự xử lý được mấy đơn."
      },
      {
        speakerJa: "現場責任者",
        speakerVi: "Quản lý hiện trường",
        voice: "female",
        japanese: "無理があれば、予定を変えてください。",
        reading: "むりがあれば、よていをかえてください。",
        vietnamese: "Quá sức thì đổi kế hoạch nhé."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "結果を踏まえて、次の店の開始日を改めてご相談します。",
        reading: "けっかをふまえて、つぎのみせのかいしびをあらためてごそうだんします。",
        vietnamese: "Có kết quả, tôi bàn lại ngày bắt đầu ở cửa hàng tiếp."
      }
    ],
    vocabulary: {
      反対意見: {
        collocationJa: "反対意見に耳を傾ける／反対意見を述べる／反対意見を踏まえて見直す",
        collocationVi: "nghe / nêu / sửa theo phản đối",
        exampleJa: "反対意見を議事録から省かなかった。",
        exampleVi: "ghi đầy đủ"
      },
      懸念: {
        collocationJa: "懸念を解消する／懸念を示す／懸念が払拭できない",
        collocationVi: "gỡ / nêu / chưa hết lo ngại",
        exampleJa: "支援の延長で現場の懸念が薄れた。",
        exampleVi: "thêm hỗ trợ"
      },
      繁忙期: {
        collocationJa: "繁忙期を避ける／繁忙期を迎える／繁忙期の人手不足",
        collocationVi: "tránh / vào / thiếu người cao điểm",
        exampleJa: "繁忙期の終了を待って再開した。",
        exampleVi: "đợi qua đợt"
      },
      段階導入: {
        collocationJa: "段階導入に切り替える／段階導入を提案する／段階導入の利点を説明する",
        collocationVi: "chuyển / đề xuất / nêu lợi chia đợt",
        exampleJa: "段階導入の最終日を改めて決めた。",
        exampleVi: "ấn định lại"
      },
      移行負荷: {
        collocationJa: "移行負荷を抑える／移行負荷を軽減する／移行負荷を見積もる",
        collocationVi: "kìm / giảm / ước tải chuyển đổi",
        exampleJa: "支援の終了後に移行負荷が増した。",
        exampleVi: "hết hỗ trợ"
      },
      譲歩: {
        collocationJa: "譲歩を引き出す／一定の譲歩を示す／双方が譲歩する",
        collocationVi: "xin được / có phần / cùng nhượng bộ",
        exampleJa: "最後の譲歩で合意に至った。",
        exampleVi: "đạt thỏa thuận"
      }
    },
    grammar: {
      "～という点はもっともです": {
        structureJa:
          "名詞の前では「もっともな」となり、「もっともなご意見です」「もっともな理由がある」のように使う。議事録で「反対意見にはもっともな点がある」と書けば、発言した人の名前を出さなくても、検討する価値があることを示せる。口頭で一人の意見を認めるときは文の終わりに置く形、書いてまとめるときは名詞の前に置く形と使い分ける。例：応援が終わった後が不安だという点はもっともです。",
        contrastJa:
          "負担が増えるという点はもっともです。（相手に直接言う）／反対には、もっともな理由があります。（第三者に説明する）",
        contrastVi: "nói trực tiếp / thuật lại",
        pitfallVi: "Trước danh từ: もっともな"
      },
      "～という選択肢もあります": {
        structureJa:
          "名詞を使って短く「試行期間の延長という選択肢もあります」とも言える。「という」が名詞と名詞をつなぎ、案の名前を付ける働きをする。名前が付くと、その後の話し合いで「延長案」と呼べるので便利である。長い説明を先にするより、案の名前、内容、確かめたいことの順に話すと、忙しい相手にも伝わりやすい。例：駅前の店だけ期間を延ばすという選択肢もあります。",
        contrastJa:
          "期間の延長という選択肢もあります。（案に名前を付ける）／期間を延長するという選択肢もあります。（動作で説明する）",
        contrastVi: "gọi tên / tả hành động",
        pitfallVi: "Danh từ + という cũng được"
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
