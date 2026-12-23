import type { PilotLesson } from "../index.js";

export const J2_W08: Readonly<Record<string, PilotLesson>> = {
  "j2-w08-l01": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "図面の確認が止まっているそうですね。",
        reading: "ずめんのかくにんがとまっているそうですね。",
        vietnamese: "Đang tắc duyệt bản vẽ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "設計作業が一名に集中しています。",
        reading: "せっけいさぎょうがいちめいにしゅうちゅうしています。",
        vietnamese: "Dồn vào một người."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "三件とも同じ人なのですか。",
        reading: "さんけんともおなじひとなのですか。",
        vietnamese: "Cả ba việc?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、田中さんがすべて担当しています。",
        reading: "はい、たなかさんがすべてたんとうしています。",
        vietnamese: "Đều do Tanaka."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "ほかの人が入れない理由は何ですか。",
        reading: "ほかのひとがはいれないりゆうはなんですか。",
        vietnamese: "Sao không chia?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "最後の判断には資格が必要です。",
        reading: "さいごのはんだんにはしかくがひつようです。",
        vietnamese: "Duyệt cần chứng chỉ."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "準備まで一人でしていますか。",
        reading: "じゅんびまでひとりでしていますか。",
        vietnamese: "Chuẩn bị cũng vậy?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "資料の整理から本人が行っています。",
        reading: "しりょうのせいりからほんにんがおこなっています。",
        vietnamese: "Tự sắp tài liệu."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "そこは分けられそうですね。",
        reading: "そこはわけられそうですね。",
        vietnamese: "Phần đó chia được."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "まず作業ごとの時間を調べてご報告します。",
        reading: "まずさぎょうごとのじかんをしらべてごほうこくします。",
        vietnamese: "Sẽ đo từng việc."
      }
    ],
    vocabulary: {
      要員計画: {
        collocationJa: "要員計画を組み直す／要員計画を立てる／要員計画に余裕を持たせる",
        collocationVi: "xếp lại người",
        exampleJa: "設計者の休暇を要員計画に反映した。",
        exampleVi: "tính ngày nghỉ"
      },
      稼働率: {
        collocationJa: "稼働率を把握する／稼働率を上げる／設備の稼働率を算出する",
        collocationVi: "đo tải",
        exampleJa: "一人だけ稼働率が上限に達した。",
        exampleVi: "chạm trần"
      },
      クリティカルパス: {
        collocationJa:
          "クリティカルパスを特定する／クリティカルパスを短縮する／クリティカルパス上の工程",
        collocationVi: "xác định đường găng",
        exampleJa: "設計がクリティカルパスに含まれる。",
        exampleVi: "khâu thiết kế"
      },
      競合: {
        collocationJa: "納期の競合を避ける／納期が競合する／他の案件との競合を解消する",
        collocationVi: "tránh trùng hạn",
        exampleJa: "設計者の取り合いで作業が競合した。",
        exampleVi: "tranh người"
      },
      ボトルネック: {
        collocationJa: "ボトルネックを解消する／ボトルネックを特定する／承認がボトルネックになる",
        collocationVi: "gỡ nút thắt",
        exampleJa: "図面の承認がボトルネックになった。",
        exampleVi: "tắc duyệt"
      },
      再配分: {
        collocationJa: "作業の再配分を行う／人員を再配分する／予算の再配分を検討する",
        collocationVi: "chia lại việc",
        exampleJa: "負担を調べてから再配分を提案した。",
        exampleVi: "đo tải trước"
      }
    },
    grammar: {
      "～に集中しています": {
        structureJa:
          "負担や仕事を表す名詞＋が＋人、部署、時期を表す名詞＋に集中しています。複数の仕事が一か所に集まった結果、現在もその状態が続いていることを述べる。主語を仕事にすると、担当者の能力を責めずに配分の問題を取り上げられる。「設計者が作業に集中しています」では人が主語になり、注意を向けているという別の意味になる。会議では集中の程度や、そこが遅れると何が止まるかを具体的に補う。",
        contrastJa:
          "図面の作成では確認作業が主任に集中しています。（配分の偏り）／図面の作成では主任が確認作業に集中しています。（注意を向けている）",
        contrastVi: "dồn việc hay tập trung",
        pitfallVi: "Đảo が và に sẽ đổi nghĩa"
      },
      "～を優先せざるを得ません": {
        structureJa:
          "優先する対象＋を優先せざるを得ません。「優先する」の「する」を「せざるを得ない」に変えて丁寧に述べる。すべてを同時に進めたいが、限られた人数や動かせない日程のために一つを先にする必要があることを示す。どの制約が判断を左右したかを先に説明し、後回しになる仕事への対応を続けると、単に自分の好みで順番を決めたという印象を避けられる。",
        contrastJa:
          "図面の作成では検査を優先せざるを得ません。（別の順序では間に合わない）／図面の作成では検査を優先したいです。（話し手の希望）",
        contrastVi: "bắt buộc hay mong muốn",
        pitfallVi: "する đổi thành せざる"
      }
    },
    productionTasks: [
      {
        promptJa:
          "経理の締め日に三部署の伝票を同じ社員が処理していることが分かりました。個人を責めず配分の問題として報告してください",
        promptVi: "Nêu chỗ dồn",
        modelJa:
          "三部署の伝票処理が経理の一名に集中しています。まず入力と承認を分けて負担を確認します。",
        modelVi: "dồn chứng từ"
      },
      {
        promptJa:
          "複数の店舗からの問い合わせが本社に偏っています。集中する時間と窓口を具体的に説明してください",
        promptVi: "Nêu chỗ dồn",
        modelJa:
          "開店直後の問い合わせが本社の一つの窓口に集中しています。店舗で回答できる内容も含まれています。",
        modelVi: "dồn đầu giờ"
      }
    ]
  },
  "j2-w08-l02": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "今週の予定を重ねて見ると何がわかりますか。",
        reading: "こんしゅうのよていをかさねてみるとなにがわかりますか。",
        vietnamese: "Lịch tuần này thế nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "三案件の納期が競合しています。",
        reading: "さんあんけんののうきがきょうごうしています。",
        vietnamese: "Ba hạn trùng nhau."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "全部が金曜日ですか。",
        reading: "ぜんぶがきんようびですか。",
        vietnamese: "Đều thứ sáu?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一件は木曜日ですが、残りの二件は金曜日です。",
        reading: "いっけんはもくようびですが、のこりのにけんはきんようびです。",
        vietnamese: "Một thứ năm, hai thứ sáu."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "一日ずれるなら間に合いませんか。",
        reading: "いちにちずれるならまにあいませんか。",
        vietnamese: "Cách một ngày vẫn kịp chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "どの案件も水曜日に設計の確認が必要です。",
        reading: "どのあんけんもすいようびにせっけいのかくにんがひつようです。",
        vietnamese: "Đều cần duyệt thứ tư."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "確認の時間は動かせますか。",
        reading: "かくにんのじかんはうごかせますか。",
        vietnamese: "Dời giờ duyệt được chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "工場が待っていますので、一件は動かせません。",
        reading: "こうじょうがまっていますので、いっけんはうごかせません。",
        vietnamese: "Một việc xưởng đang chờ."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、残りの予定を見直してください。",
        reading: "では、のこりのよていをみなおしてください。",
        vietnamese: "Rà hai việc còn lại."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、工場の開始時刻も合わせて確認します。",
        reading: "はい、こうじょうのかいしじこくもあわせてかくにんします。",
        vietnamese: "Xem cả giờ xưởng."
      }
    ],
    vocabulary: {
      要員計画: {
        collocationJa: "要員計画を組み直す／要員計画を立てる／要員計画に余裕を持たせる",
        collocationVi: "xếp lại người",
        exampleJa: "三件の受注後に要員計画を組み直した。",
        exampleVi: "xếp lại"
      },
      稼働率: {
        collocationJa: "稼働率を把握する／稼働率を上げる／設備の稼働率を算出する",
        collocationVi: "đo tải",
        exampleJa: "週の後半に稼働率が上がる。",
        exampleVi: "tăng cuối tuần"
      },
      クリティカルパス: {
        collocationJa:
          "クリティカルパスを特定する／クリティカルパスを短縮する／クリティカルパス上の工程",
        collocationVi: "xác định đường găng",
        exampleJa: "三件それぞれのクリティカルパスを図にした。",
        exampleVi: "vẽ sơ đồ"
      },
      競合: {
        collocationJa: "納期の競合を避ける／納期が競合する／他の案件との競合を解消する",
        collocationVi: "tránh trùng hạn",
        exampleJa: "提出日の競合に早く気づいた。",
        exampleVi: "phát hiện sớm"
      },
      ボトルネック: {
        collocationJa: "ボトルネックを解消する／ボトルネックを特定する／承認がボトルネックになる",
        collocationVi: "gỡ nút thắt",
        exampleJa: "期限が重なると検査がボトルネックになる。",
        exampleVi: "tắc kiểm tra"
      },
      再配分: {
        collocationJa: "作業の再配分を行う／人員を再配分する／予算の再配分を検討する",
        collocationVi: "chia lại việc",
        exampleJa: "期限順の再配分では間に合わない。",
        exampleVi: "không kịp"
      }
    },
    grammar: {
      "～に集中しています": {
        structureJa:
          "負担や仕事を表す名詞＋が＋人、部署、時期を表す名詞＋に集中しています。複数の仕事が一か所に集まった結果、現在もその状態が続いていることを述べる。主語を仕事にすると、担当者の能力を責めずに配分の問題を取り上げられる。「設計者が作業に集中しています」では人が主語になり、注意を向けているという別の意味になる。会議では集中の程度や、そこが遅れると何が止まるかを具体的に補う。",
        contrastJa:
          "提出日の調整では確認作業が主任に集中しています。（配分の偏り）／提出日の調整では主任が確認作業に集中しています。（注意を向けている）",
        contrastVi: "dồn việc hay tập trung",
        pitfallVi: "Đảo が và に sẽ đổi nghĩa"
      },
      "～を優先せざるを得ません": {
        structureJa:
          "優先する対象＋を優先せざるを得ません。「優先する」の「する」を「せざるを得ない」に変えて丁寧に述べる。すべてを同時に進めたいが、限られた人数や動かせない日程のために一つを先にする必要があることを示す。どの制約が判断を左右したかを先に説明し、後回しになる仕事への対応を続けると、単に自分の好みで順番を決めたという印象を避けられる。",
        contrastJa:
          "提出日の調整では検査を優先せざるを得ません。（別の順序では間に合わない）／提出日の調整では検査を優先したいです。（話し手の希望）",
        contrastVi: "bắt buộc hay mong muốn",
        pitfallVi: "する đổi thành せざる"
      }
    },
    productionTasks: [
      {
        promptJa:
          "二店舗の改装で同じ施工班が必要になりました。開店日は別でも途中の作業が重なる理由を伝えてください",
        promptVi: "Nêu xung đột",
        modelJa: "開店日は異なりますが、同じ班が担当する内装工事の日程が競合しています。",
        modelVi: "trùng đội thi công"
      },
      {
        promptJa:
          "三社への報告が月末に集まりました。必要な承認と納期の競合を関連づけて説明してください",
        promptVi: "Nêu xung đột",
        modelJa:
          "三社向けの報告書の提出期限が競合しています。いずれも前日に同じ部長の承認が必要です。",
        modelVi: "trùng ngày duyệt"
      }
    ]
  },
  "j2-w08-l03": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "金額が大きい案件から進めますか。",
        reading: "きんがくがおおきいあんけんからすすめますか。",
        vietnamese: "Ưu tiên đơn lớn?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "後工程への影響が大きい案件を優先します。",
        reading: "あとこうていへのえいきょうがおおきいあんけんをゆうせんします。",
        vietnamese: "Ưu tiên khâu sau."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "今回はどの案件ですか。",
        reading: "こんかいはどのあんけんですか。",
        vietnamese: "Việc nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "木曜日に納める工場向けの案件です。",
        reading: "もくようびにおさめるこうじょうむけのあんけんです。",
        vietnamese: "Đơn xưởng thứ năm."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "その理由を聞かせてください。",
        reading: "そのりゆうをきかせてください。",
        vietnamese: "Vì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "図面が遅れると加工の予定が一週間ほど延びます。",
        reading: "ずめんがおくれるとかこうのよていがいっしゅうかんほどのびます。",
        vietnamese: "Gia công lùi một tuần."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "設備の予約が取れないのですね。",
        reading: "せつびのよやくがとれないのですね。",
        vietnamese: "Không đặt được máy?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、次に使えるのは来週です。",
        reading: "はい、つぎにつかえるのはらいしゅうです。",
        vietnamese: "Tuần sau mới có."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "それなら先に図面を確定しましょう。",
        reading: "それならさきにずめんをかくていしましょう。",
        vietnamese: "Chốt bản vẽ trước."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "本日中に田中さんに確認を依頼します。",
        reading: "ほんじつじゅうにたなかさんにかくにんをいらいします。",
        vietnamese: "Hôm nay nhờ Tanaka."
      }
    ],
    vocabulary: {
      要員計画: {
        collocationJa: "要員計画を組み直す／要員計画を立てる／要員計画に余裕を持たせる",
        collocationVi: "xếp lại người",
        exampleJa: "加工の開始日から逆算して要員計画を立てた。",
        exampleVi: "tính lùi"
      },
      稼働率: {
        collocationJa: "稼働率を把握する／稼働率を上げる／設備の稼働率を算出する",
        collocationVi: "đo tải",
        exampleJa: "加工設備の稼働率も確認した。",
        exampleVi: "xem máy"
      },
      クリティカルパス: {
        collocationJa:
          "クリティカルパスを特定する／クリティカルパスを短縮する／クリティカルパス上の工程",
        collocationVi: "xác định đường găng",
        exampleJa: "加工の遅れでクリティカルパスが変わった。",
        exampleVi: "đổi đường găng"
      },
      競合: {
        collocationJa: "納期の競合を避ける／納期が競合する／他の案件との競合を解消する",
        collocationVi: "tránh trùng hạn",
        exampleJa: "設備の利用時間が競合している。",
        exampleVi: "trùng giờ"
      },
      ボトルネック: {
        collocationJa: "ボトルネックを解消する／ボトルネックを特定する／承認がボトルネックになる",
        collocationVi: "gỡ nút thắt",
        exampleJa: "加工前の準備がボトルネックだ。",
        exampleVi: "tắc chuẩn bị"
      },
      再配分: {
        collocationJa: "作業の再配分を行う／人員を再配分する／予算の再配分を検討する",
        collocationVi: "chia lại việc",
        exampleJa: "加工に必要な人数を確保してから再配分を行った。",
        exampleVi: "giữ người gia công"
      }
    },
    grammar: {
      "～に集中しています": {
        structureJa:
          "負担や仕事を表す名詞＋が＋人、部署、時期を表す名詞＋に集中しています。複数の仕事が一か所に集まった結果、現在もその状態が続いていることを述べる。主語を仕事にすると、担当者の能力を責めずに配分の問題を取り上げられる。「設計者が作業に集中しています」では人が主語になり、注意を向けているという別の意味になる。会議では集中の程度や、そこが遅れると何が止まるかを具体的に補う。",
        contrastJa:
          "工場への納品では確認作業が主任に集中しています。（配分の偏り）／工場への納品では主任が確認作業に集中しています。（注意を向けている）",
        contrastVi: "dồn việc hay tập trung",
        pitfallVi: "Đảo が và に sẽ đổi nghĩa"
      },
      "～を優先せざるを得ません": {
        structureJa:
          "優先する対象＋を優先せざるを得ません。「優先する」の「する」を「せざるを得ない」に変えて丁寧に述べる。すべてを同時に進めたいが、限られた人数や動かせない日程のために一つを先にする必要があることを示す。どの制約が判断を左右したかを先に説明し、後回しになる仕事への対応を続けると、単に自分の好みで順番を決めたという印象を避けられる。",
        contrastJa:
          "工場への納品では検査を優先せざるを得ません。（別の順序では間に合わない）／工場への納品では検査を優先したいです。（話し手の希望）",
        contrastVi: "bắt buộc hay mong muốn",
        pitfallVi: "する đổi thành せざる"
      }
    },
    productionTasks: [
      {
        promptJa:
          "翻訳の依頼が重なりました。印刷所の予約を変えられない冊子を先にする理由を説明してください",
        promptVi: "Chọn ưu tiên",
        modelJa:
          "後工程への影響が大きい冊子の翻訳を優先します。遅れると印刷の予約を取り直す必要があります。",
        modelVi: "giữ lịch in"
      },
      {
        promptJa:
          "採用と研修で同じ会場が必要です。外部講師が来る研修を先にする判断を制約とともに伝えてください",
        promptVi: "Chọn ưu tiên",
        modelJa: "講師の日程が動かせないため、後の実習にも影響する研修を優先せざるを得ません。",
        modelVi: "giữ lịch giảng"
      }
    ]
  },
  "j2-w08-l04": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "田中さんの時間をどう確保しますか。",
        reading: "たなかさんのじかんをどうかくほしますか。",
        vietnamese: "Làm sao giải phóng giờ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "定型部分は別の担当へ再配分します。",
        reading: "ていけいぶぶんはべつのたんとうへさいはいぶんします。",
        vietnamese: "Chia lại phần lặp."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "例えばどの作業ですか。",
        reading: "たとえばどのさぎょうですか。",
        vietnamese: "Ví dụ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "品番の入力と図面の整理です。",
        reading: "ひんばんのにゅうりょくとずめんのせいりです。",
        vietnamese: "Nhập mã, xếp bản vẽ."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "設計の経験がなくてもできますか。",
        reading: "せっけいのけいけんがなくてもできますか。",
        vietnamese: "Không có kinh nghiệm được?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "見本に沿って入力できる部分に限ります。",
        reading: "みほんにそってにゅうりょくできるぶぶんにかぎります。",
        vietnamese: "Chỉ nhập theo mẫu."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "誰に頼む予定ですか。",
        reading: "だれにたのむよていですか。",
        vietnamese: "Nhờ ai?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "入力の経験がある佐藤さんにお願いしました。",
        reading: "にゅうりょくのけいけんがあるさとうさんにおねがいしました。",
        vietnamese: "Đã nhờ Sato."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "最後の確認は田中さんですね。",
        reading: "さいごのかくにんはたなかさんですね。",
        vietnamese: "Tanaka duyệt cuối nhỉ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、判断が必要な部分は田中さんに残します。",
        reading: "はい、はんだんがひつようなぶぶんはたなかさんにのこします。",
        vietnamese: "Vâng, giữ phần xét."
      }
    ],
    vocabulary: {
      要員計画: {
        collocationJa: "要員計画を組み直す／要員計画を立てる／要員計画に余裕を持たせる",
        collocationVi: "xếp lại người",
        exampleJa: "補助者を加えた要員計画を提出した。",
        exampleVi: "thêm trợ lý"
      },
      稼働率: {
        collocationJa: "稼働率を把握する／稼働率を上げる／設備の稼働率を算出する",
        collocationVi: "đo tải",
        exampleJa: "転記を任せて主任の稼働率を下げた。",
        exampleVi: "giảm tải"
      },
      クリティカルパス: {
        collocationJa:
          "クリティカルパスを特定する／クリティカルパスを短縮する／クリティカルパス上の工程",
        collocationVi: "xác định đường găng",
        exampleJa: "クリティカルパス上の確認は主任に残した。",
        exampleVi: "giữ khâu chính"
      },
      競合: {
        collocationJa: "納期の競合を避ける／納期が競合する／他の案件との競合を解消する",
        collocationVi: "tránh trùng hạn",
        exampleJa: "担当を分けて作業の競合を解消した。",
        exampleVi: "chia người"
      },
      ボトルネック: {
        collocationJa: "ボトルネックを解消する／ボトルネックを特定する／承認がボトルネックになる",
        collocationVi: "gỡ nút thắt",
        exampleJa: "転記の自動化でボトルネックを解消した。",
        exampleVi: "tự động nhập"
      },
      再配分: {
        collocationJa: "作業の再配分を行う／人員を再配分する／予算の再配分を検討する",
        collocationVi: "chia lại việc",
        exampleJa: "定型作業の再配分で時間が空いた。",
        exampleVi: "trống giờ"
      }
    },
    grammar: {
      "～に集中しています": {
        structureJa:
          "負担や仕事を表す名詞＋が＋人、部署、時期を表す名詞＋に集中しています。複数の仕事が一か所に集まった結果、現在もその状態が続いていることを述べる。主語を仕事にすると、担当者の能力を責めずに配分の問題を取り上げられる。「設計者が作業に集中しています」では人が主語になり、注意を向けているという別の意味になる。会議では集中の程度や、そこが遅れると何が止まるかを具体的に補う。",
        contrastJa:
          "入力作業の分担では確認作業が主任に集中しています。（配分の偏り）／入力作業の分担では主任が確認作業に集中しています。（注意を向けている）",
        contrastVi: "dồn việc hay tập trung",
        pitfallVi: "Đảo が và に sẽ đổi nghĩa"
      },
      "～を優先せざるを得ません": {
        structureJa:
          "優先する対象＋を優先せざるを得ません。「優先する」の「する」を「せざるを得ない」に変えて丁寧に述べる。すべてを同時に進めたいが、限られた人数や動かせない日程のために一つを先にする必要があることを示す。どの制約が判断を左右したかを先に説明し、後回しになる仕事への対応を続けると、単に自分の好みで順番を決めたという印象を避けられる。",
        contrastJa:
          "入力作業の分担では検査を優先せざるを得ません。（別の順序では間に合わない）／入力作業の分担では検査を優先したいです。（話し手の希望）",
        contrastVi: "bắt buộc hay mong muốn",
        pitfallVi: "する đổi thành せざる"
      }
    },
    productionTasks: [
      {
        promptJa:
          "通訳担当が会議の準備まで引き受けています。誰でも手順に従ってできる作業だけを移す案を述べてください",
        promptVi: "Chia việc",
        modelJa:
          "配布資料の印刷など定型部分は別の担当へ再配分し、通訳者には用語の確認をお願いします。",
        modelVi: "chuyển việc in"
      },
      {
        promptJa:
          "技術者が点検記録の作成で手いっぱいです。判断が必要な作業を残して役割を分けてください",
        promptVi: "Chia việc",
        modelJa: "記録の転記は事務担当へ再配分します。異常の判断は引き続き技術者にお願いします。",
        modelVi: "chuyển ghi chép"
      }
    ]
  },
  "j2-w08-l05": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "工場の案件を先にすると、ほかは間に合いますか。",
        reading: "こうじょうのあんけんをさきにすると、ほかはまにあいますか。",
        vietnamese: "Ưu tiên xưởng có kịp hết?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "残る二案件は範囲か納期の調整が必要です。",
        reading: "のこるにあんけんははんいかのうきのちょうせいがひつようです。",
        vietnamese: "Hai việc cần chỉnh."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "どちらも延期するのですか。",
        reading: "どちらもえんきするのですか。",
        vietnamese: "Hoãn cả hai?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一件は図面だけを先に納めれば間に合います。",
        reading: "いっけんはずめんだけをさきにおさめればまにあいます。",
        vietnamese: "Một việc giao bản vẽ trước."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "説明書は後でいいのですね。",
        reading: "せつめいしょはあとでいいのですね。",
        vietnamese: "Hướng dẫn để sau?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "お客様の同意が条件です。",
        reading: "おきゃくさまのどういがじょうけんです。",
        vietnamese: "Cần khách đồng ý."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "もう一件のほうはどうですか。",
        reading: "もういっけんのほうはどうですか。",
        vietnamese: "Việc còn lại?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "月曜日まで待っていただけるか相談します。",
        reading: "げつようびまでまっていただけるかそうだんします。",
        vietnamese: "Xin đến thứ hai."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "返事が来るまでは予定を変えないでください。",
        reading: "へんじがくるまではよていをかえないでください。",
        vietnamese: "Chờ trả lời rồi đổi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "合意を得た分から計画を更新いたします。",
        reading: "ごういをえたぶんからけいかくをこうしんいたします。",
        vietnamese: "Chốt đâu cập nhật đó."
      }
    ],
    vocabulary: {
      要員計画: {
        collocationJa: "要員計画を組み直す／要員計画を立てる／要員計画に余裕を持たせる",
        collocationVi: "xếp lại người",
        exampleJa: "延期の合意を受けて要員計画を更新した。",
        exampleVi: "cập nhật"
      },
      稼働率: {
        collocationJa: "稼働率を把握する／稼働率を上げる／設備の稼働率を算出する",
        collocationVi: "đo tải",
        exampleJa: "延期後の稼働率を計算し直した。",
        exampleVi: "tính lại"
      },
      クリティカルパス: {
        collocationJa:
          "クリティカルパスを特定する／クリティカルパスを短縮する／クリティカルパス上の工程",
        collocationVi: "xác định đường găng",
        exampleJa: "範囲を絞った後にクリティカルパスを見直した。",
        exampleVi: "rà lại"
      },
      競合: {
        collocationJa: "納期の競合を避ける／納期が競合する／他の案件との競合を解消する",
        collocationVi: "tránh trùng hạn",
        exampleJa: "日程の競合を避けて一件を翌週に移した。",
        exampleVi: "dời một việc"
      },
      ボトルネック: {
        collocationJa: "ボトルネックを解消する／ボトルネックを特定する／承認がボトルネックになる",
        collocationVi: "gỡ nút thắt",
        exampleJa: "納期を変えてもボトルネックは残った。",
        exampleVi: "vẫn tắc"
      },
      再配分: {
        collocationJa: "作業の再配分を行う／人員を再配分する／予算の再配分を検討する",
        collocationVi: "chia lại việc",
        exampleJa: "二件の間で予算の再配分を行った。",
        exampleVi: "chia lại vốn"
      }
    },
    grammar: {
      "～に集中しています": {
        structureJa:
          "負担や仕事を表す名詞＋が＋人、部署、時期を表す名詞＋に集中しています。複数の仕事が一か所に集まった結果、現在もその状態が続いていることを述べる。主語を仕事にすると、担当者の能力を責めずに配分の問題を取り上げられる。「設計者が作業に集中しています」では人が主語になり、注意を向けているという別の意味になる。会議では集中の程度や、そこが遅れると何が止まるかを具体的に補う。",
        contrastJa:
          "納品範囲の変更では確認作業が主任に集中しています。（配分の偏り）／納品範囲の変更では主任が確認作業に集中しています。（注意を向けている）",
        contrastVi: "dồn việc hay tập trung",
        pitfallVi: "Đảo が và に sẽ đổi nghĩa"
      },
      "～を優先せざるを得ません": {
        structureJa:
          "優先する対象＋を優先せざるを得ません。「優先する」の「する」を「せざるを得ない」に変えて丁寧に述べる。すべてを同時に進めたいが、限られた人数や動かせない日程のために一つを先にする必要があることを示す。どの制約が判断を左右したかを先に説明し、後回しになる仕事への対応を続けると、単に自分の好みで順番を決めたという印象を避けられる。",
        contrastJa:
          "納品範囲の変更では検査を優先せざるを得ません。（別の順序では間に合わない）／納品範囲の変更では検査を優先したいです。（話し手の希望）",
        contrastVi: "bắt buộc hay mong muốn",
        pitfallVi: "する đổi thành せざる"
      }
    },
    productionTasks: [
      {
        promptJa:
          "撮影の依頼が重なり、一件を先に受けました。残りの二社に撮影枚数か納品日の調整を求めてください",
        promptVi: "Chỉnh phạm vi",
        modelJa:
          "残る二社については撮影枚数か納品日の調整が必要です。ご希望を確認してから予定を組み直します。",
        modelVi: "số ảnh hoặc hạn"
      },
      {
        promptJa:
          "三つの研修のうち一つだけ講師が決まりました。残りについて主催者に選択を求めてください",
        promptVi: "Chỉnh phạm vi",
        modelJa:
          "残る二講座は内容を絞るか開催日を変更する必要があります。どちらをご希望かお聞かせください。",
        modelVi: "nội dung hoặc ngày"
      }
    ]
  },
  "j2-w08-review": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "佐藤さんが今日は休みだそうです。",
        reading: "さとうさんがきょうはやすみだそうです。",
        vietnamese: "Sato nghỉ hôm nay."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "このままでは入力まで田中さんに集中してしまいます。",
        reading: "このままではにゅうりょくまでたなかさんにしゅうちゅうしてしまいます。",
        vietnamese: "Tanaka lại phải nhập."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "三件の納期は変わっていませんね。",
        reading: "さんけんののうきはかわっていませんね。",
        vietnamese: "Ba hạn vẫn thế?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、工場の加工を止めないことが最優先です。",
        reading: "はい、こうじょうのかこうをとめないことがさいゆうせんです。",
        vietnamese: "Ưu tiên giữ gia công."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "入力は私の部門で引き受けましょうか。",
        reading: "にゅうりょくはわたしのぶもんでひきうけましょうか。",
        vietnamese: "Bên tôi nhập nhé?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "助かります。見本をすぐにお届けします。",
        reading: "たすかります。みほんをすぐにおとどけします。",
        vietnamese: "Cảm ơn, tôi gửi mẫu."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "それで金曜日の案件も終わりますか。",
        reading: "それできんようびのあんけんもおわりますか。",
        vietnamese: "Thế kịp thứ sáu?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一件は説明書を後に回せますが、もう一件は延期の交渉が必要です。",
        reading:
          "いっけんはせつめいしょをあとにまわせますが、もういっけんはえんきのこうしょうがひつようです。",
        vietnamese: "Một tách, một xin hoãn."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "交渉の結果はいつわかりますか。",
        reading: "こうしょうのけっかはいつわかりますか。",
        vietnamese: "Khi nào rõ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "午後の電話の後で状況をお伝えします。",
        reading: "ごごのでんわのあとでじょうきょうをおつたえします。",
        vietnamese: "Sau cuộc gọi chiều."
      }
    ],
    vocabulary: {
      要員計画: {
        collocationJa: "要員計画を組み直す／要員計画を立てる／要員計画に余裕を持たせる",
        collocationVi: "xếp lại người",
        exampleJa: "急な欠勤で要員計画に余裕がなくなった。",
        exampleVi: "vắng đột xuất"
      },
      稼働率: {
        collocationJa: "稼働率を把握する／稼働率を上げる／設備の稼働率を算出する",
        collocationVi: "đo tải",
        exampleJa: "欠勤者を除いて稼働率を求めた。",
        exampleVi: "trừ người vắng"
      },
      クリティカルパス: {
        collocationJa:
          "クリティカルパスを特定する／クリティカルパスを短縮する／クリティカルパス上の工程",
        collocationVi: "xác định đường găng",
        exampleJa: "急な修正がクリティカルパスに加わった。",
        exampleVi: "thêm việc sửa"
      },
      競合: {
        collocationJa: "納期の競合を避ける／納期が競合する／他の案件との競合を解消する",
        collocationVi: "tránh trùng hạn",
        exampleJa: "応援の依頼が別の部署と競合した。",
        exampleVi: "trùng yêu cầu"
      },
      ボトルネック: {
        collocationJa: "ボトルネックを解消する／ボトルネックを特定する／承認がボトルネックになる",
        collocationVi: "gỡ nút thắt",
        exampleJa: "急ぎの追加注文で配送がボトルネックになった。",
        exampleVi: "tắc giao"
      },
      再配分: {
        collocationJa: "作業の再配分を行う／人員を再配分する／予算の再配分を検討する",
        collocationVi: "chia lại việc",
        exampleJa: "再配分の後で担当者が欠勤した。",
        exampleVi: "vắng sau chia"
      }
    },
    grammar: {
      "～に集中しています": {
        structureJa:
          "負担や仕事を表す名詞＋が＋人、部署、時期を表す名詞＋に集中しています。複数の仕事が一か所に集まった結果、現在もその状態が続いていることを述べる。主語を仕事にすると、担当者の能力を責めずに配分の問題を取り上げられる。「設計者が作業に集中しています」では人が主語になり、注意を向けているという別の意味になる。会議では集中の程度や、そこが遅れると何が止まるかを具体的に補う。",
        contrastJa:
          "欠勤時の対応では確認作業が主任に集中しています。（配分の偏り）／欠勤時の対応では主任が確認作業に集中しています。（注意を向けている）",
        contrastVi: "dồn việc hay tập trung",
        pitfallVi: "Đảo が và に sẽ đổi nghĩa"
      },
      "～を優先せざるを得ません": {
        structureJa:
          "優先する対象＋を優先せざるを得ません。「優先する」の「する」を「せざるを得ない」に変えて丁寧に述べる。すべてを同時に進めたいが、限られた人数や動かせない日程のために一つを先にする必要があることを示す。どの制約が判断を左右したかを先に説明し、後回しになる仕事への対応を続けると、単に自分の好みで順番を決めたという印象を避けられる。",
        contrastJa:
          "欠勤時の対応では検査を優先せざるを得ません。（別の順序では間に合わない）／欠勤時の対応では検査を優先したいです。（話し手の希望）",
        contrastVi: "bắt buộc hay mong muốn",
        pitfallVi: "する đổi thành せざる"
      }
    },
    productionTasks: [
      {
        promptJa:
          "検査員の欠勤で二つの製造ラインに影響が出ます。止められない工程を優先し、補助作業を移す提案をしてください",
        promptVi: "Thiếu người",
        modelJa:
          "検査が一名に集中するため、止められない連続運転の工程を優先します。記録は別の担当へ再配分します。",
        modelVi: "chuyển ghi chép"
      },
      {
        promptJa:
          "配送担当が休み、三件の集荷が重なりました。先に行く場所と残りの調整方法を説明してください",
        promptVi: "Thiếu người",
        modelJa:
          "三件の集荷時刻が競合しています。船の出発に関わる港を優先し、残る二件は集荷時刻を調整します。",
        modelVi: "đến cảng trước"
      }
    ]
  },
  "j2-w08-checkpoint": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "来月も同じ問題が起きませんか。",
        reading: "らいげつもおなじもんだいがおきませんか。",
        vietnamese: "Tháng sau có lặp lại?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "三案件の予定を一つにまとめ、重なる作業を先に確認します。",
        reading: "さんあんけんのよていをひとつにまとめ、かさなるさぎょうをさきにかくにんします。",
        vietnamese: "Gộp lịch tìm chỗ trùng."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "田中さんの負担はどう減らしますか。",
        reading: "たなかさんのふたんはどうへらしますか。",
        vietnamese: "Giảm tải Tanaka thế nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "定型の入力は佐藤さんに任せ、設計の確認に時間を確保します。",
        reading:
          "ていけいのにゅうりょくはさとうさんにまかせ、せっけいのかくにんにじかんをかくほします。",
        vietnamese: "Sato nhập, Tanaka duyệt."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "それでも納期が重なったらどうしますか。",
        reading: "それでものうきがかさなったらどうしますか。",
        vietnamese: "Vẫn trùng thì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "次の工程が止まる案件を先に進めます。",
        reading: "つぎのこうていがとまるあんけんをさきにすすめます。",
        vietnamese: "Ưu tiên việc gây tắc."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "残りを後に回すだけですか。",
        reading: "のこりをあとにまわすだけですか。",
        vietnamese: "Còn lại cứ dời?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "いいえ、納品する範囲を分ける案もお客様にお示しします。",
        reading: "いいえ、のうひんするはんいをわけるあんもおきゃくさまにおしめしします。",
        vietnamese: "Đề xuất tách giao."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "いつの段階で私に報告しますか。",
        reading: "いつのだんかいでわたしにほうこくしますか。",
        vietnamese: "Khi nào báo tôi?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一人に作業が集中するとわかった時点でご相談いたします。",
        reading: "ひとりにさぎょうがしゅうちゅうするとわかったじてんでごそうだんいたします。",
        vietnamese: "Ngay khi thấy dồn việc."
      }
    ],
    vocabulary: {
      要員計画: {
        collocationJa: "要員計画を組み直す／要員計画を立てる／要員計画に余裕を持たせる",
        collocationVi: "xếp lại người",
        exampleJa: "来月の要員計画には予備の担当者を入れた。",
        exampleVi: "có dự phòng"
      },
      稼働率: {
        collocationJa: "稼働率を把握する／稼働率を上げる／設備の稼働率を算出する",
        collocationVi: "đo tải",
        exampleJa: "平均の稼働率だけでは偏りが見えない。",
        exampleVi: "ẩn chênh lệch"
      },
      クリティカルパス: {
        collocationJa:
          "クリティカルパスを特定する／クリティカルパスを短縮する／クリティカルパス上の工程",
        collocationVi: "xác định đường găng",
        exampleJa: "クリティカルパスの短縮には承認の迅速化が必要だ。",
        exampleVi: "cần duyệt nhanh"
      },
      競合: {
        collocationJa: "納期の競合を避ける／納期が競合する／他の案件との競合を解消する",
        collocationVi: "tránh trùng hạn",
        exampleJa: "競合する予定を一覧にまとめた。",
        exampleVi: "liệt kê lịch"
      },
      ボトルネック: {
        collocationJa: "ボトルネックを解消する／ボトルネックを特定する／承認がボトルネックになる",
        collocationVi: "gỡ nút thắt",
        exampleJa: "新しいボトルネックがないか毎朝調べる。",
        exampleVi: "rà hằng ngày"
      },
      再配分: {
        collocationJa: "作業の再配分を行う／人員を再配分する／予算の再配分を検討する",
        collocationVi: "chia lại việc",
        exampleJa: "再配分の効果を残業時間で測った。",
        exampleVi: "đo tăng ca"
      }
    },
    grammar: {
      "～に集中しています": {
        structureJa:
          "負担や仕事を表す名詞＋が＋人、部署、時期を表す名詞＋に集中しています。複数の仕事が一か所に集まった結果、現在もその状態が続いていることを述べる。主語を仕事にすると、担当者の能力を責めずに配分の問題を取り上げられる。「設計者が作業に集中しています」では人が主語になり、注意を向けているという別の意味になる。会議では集中の程度や、そこが遅れると何が止まるかを具体的に補う。",
        contrastJa:
          "翌月の計画では確認作業が主任に集中しています。（配分の偏り）／翌月の計画では主任が確認作業に集中しています。（注意を向けている）",
        contrastVi: "dồn việc hay tập trung",
        pitfallVi: "Đảo が và に sẽ đổi nghĩa"
      },
      "～を優先せざるを得ません": {
        structureJa:
          "優先する対象＋を優先せざるを得ません。「優先する」の「する」を「せざるを得ない」に変えて丁寧に述べる。すべてを同時に進めたいが、限られた人数や動かせない日程のために一つを先にする必要があることを示す。どの制約が判断を左右したかを先に説明し、後回しになる仕事への対応を続けると、単に自分の好みで順番を決めたという印象を避けられる。",
        contrastJa:
          "翌月の計画では検査を優先せざるを得ません。（別の順序では間に合わない）／翌月の計画では検査を優先したいです。（話し手の希望）",
        contrastVi: "bắt buộc hay mong muốn",
        pitfallVi: "する đổi thành せざる"
      }
    },
    productionTasks: [
      {
        promptJa:
          "月末の請求処理が一人に偏っています。翌月に備え、集中する仕事と分けられる部分を説明してください",
        promptVi: "Phòng tái diễn",
        modelJa:
          "三部門の請求処理が一名に集中しています。来月から金額の転記は各部門へ再配分します。",
        modelVi: "chia nhập tiền"
      },
      {
        promptJa:
          "複数の検査日が重なる見込みです。次の工程を考慮した判断基準と他の案件への対応を述べてください",
        promptVi: "Phòng tái diễn",
        modelJa:
          "後工程への影響が大きい検査を優先します。残る案件については対象範囲か実施日の調整をお願いします。",
        modelVi: "điều chỉnh lịch"
      }
    ]
  }
};
