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
        vietnamese: "Nghe nói khâu duyệt bản vẽ đang tắc."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "設計作業が一名に集中しています。",
        reading: "せっけいさぎょうがいちめいにしゅうちゅうしています。",
        vietnamese: "Việc thiết kế dồn vào một người."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "三件とも同じ人なのですか。",
        reading: "さんけんともおなじひとなのですか。",
        vietnamese: "Cả ba vụ cùng một người?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、田中さんがすべて担当しています。",
        reading: "はい、たなかさんがすべてたんとうしています。",
        vietnamese: "Vâng, Tanaka phụ trách hết."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "ほかの人が入れない理由は何ですか。",
        reading: "ほかのひとがはいれないりゆうはなんですか。",
        vietnamese: "Sao người khác không vào được?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "最後の判断には資格が必要です。",
        reading: "さいごのはんだんにはしかくがひつようです。",
        vietnamese: "Quyết định cuối cần chứng chỉ."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "準備まで一人でしていますか。",
        reading: "じゅんびまでひとりでしていますか。",
        vietnamese: "Chuẩn bị cũng một mình à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "資料の整理から本人が行っています。",
        reading: "しりょうのせいりからほんにんがおこなっています。",
        vietnamese: "Tự làm từ khâu xếp tài liệu ạ."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "そこは分けられそうですね。",
        reading: "そこはわけられそうですね。",
        vietnamese: "Chỗ đó chia được nhỉ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "まず作業ごとの時間を調べてご報告します。",
        reading: "まずさぎょうごとのじかんをしらべてごほうこくします。",
        vietnamese: "Tôi đo thời gian từng việc rồi báo."
      }
    ],
    vocabulary: {
      要員計画: {
        collocationJa: "要員計画を組み直す／要員計画を立てる／要員計画に余裕を持たせる",
        collocationVi: "xếp lại / lập / nới kế hoạch người",
        exampleJa: "設計者の休暇を要員計画に反映した。",
        exampleVi: "tính ngày nghỉ"
      },
      稼働率: {
        collocationJa: "稼働率を把握する／稼働率を上げる／設備の稼働率を算出する",
        collocationVi: "nắm / nâng / tính tỷ lệ chạy máy",
        exampleJa: "一人だけ稼働率が上限に達した。",
        exampleVi: "chạm trần"
      },
      クリティカルパス: {
        collocationJa:
          "クリティカルパスを特定する／クリティカルパスを短縮する／クリティカルパス上の工程",
        collocationVi: "tìm / rút / việc trên đường găng",
        exampleJa: "設計がクリティカルパスに含まれる。",
        exampleVi: "khâu thiết kế"
      },
      競合: {
        collocationJa: "納期の競合を避ける／納期が競合する／他の案件との競合を解消する",
        collocationVi: "tránh / bị trùng hạn / gỡ trùng việc khác",
        exampleJa: "設計者の取り合いで作業が競合した。",
        exampleVi: "tranh người"
      },
      ボトルネック: {
        collocationJa: "ボトルネックを解消する／ボトルネックを特定する／承認がボトルネックになる",
        collocationVi: "gỡ / tìm nút thắt / nghẽn vì duyệt",
        exampleJa: "図面の承認がボトルネックになった。",
        exampleVi: "tắc duyệt"
      },
      再配分: {
        collocationJa: "作業の再配分を行う／人員を再配分する／予算の再配分を検討する",
        collocationVi: "chia lại việc / điều phối lại nhân sự / cân nhắc phân bổ lại ngân sách",
        exampleJa: "負担を調べてから再配分を提案した。",
        exampleVi: "đo tải trước"
      }
    },
    grammar: {
      "～に集中しています": {
        structureJa:
          "「仕事が人に集中しています」と、仕事を主語にして、集まる先を「に」で示す。担当者を主語にして「田中さんが仕事を抱えています」と言うと、本人のやり方に問題があるように聞こえかねない。仕事の側から述べれば、配分の話として落ち着いて議論できる。「ています」は、その状態が今も続いていることを表す。数や割合を添えると、偏りの程度まで伝わる。例：三件の図面の確認が、田中さん一人に集中しています。",
        contrastJa:
          "確認作業が一人に集中しています。（配分の問題として）／担当者が確認作業に集中しています。（熱心に取り組んでいる）",
        contrastVi: "việc dồn / chú tâm",
        pitfallVi: "Đảo が và に là đổi nghĩa"
      },
      "～を優先せざるを得ません": {
        structureJa:
          "先にするものを「を」で示し、「優先する」を「優先せざるを得ません」に変える。どれも大切だが、条件のために順番を付けるしかないという判断を伝える。好みで選んだのではないと分かってもらうには、制約を先に言うことが欠かせない。資格を持つ人が一人しかいない場合、その人にしかできない作業がまず優先の対象になる。例：資格が必要なので、田中さんには最後の判断を優先してもらわざるを得ません。",
        contrastJa:
          "最後の判断を優先せざるを得ません。（条件からの結論）／最後の判断を優先してください。（相手への指示）",
        contrastVi: "kết luận / chỉ thị",
        pitfallVi: "Nêu ràng buộc trước"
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
        vietnamese: "Xếp chồng lịch tuần này thì thấy gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "三案件の納期が競合しています。",
        reading: "さんあんけんののうきがきょうごうしています。",
        vietnamese: "Hạn ba vụ trùng nhau."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "全部が金曜日ですか。",
        reading: "ぜんぶがきんようびですか。",
        vietnamese: "Đều thứ sáu à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一件は木曜日ですが、残りの二件は金曜日です。",
        reading: "いっけんはもくようびですが、のこりのにけんはきんようびです。",
        vietnamese: "Một vụ thứ năm, hai vụ kia thứ sáu."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "一日ずれるなら間に合いませんか。",
        reading: "いちにちずれるならまにあいませんか。",
        vietnamese: "Lệch một ngày không kịp sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "どの案件も水曜日に設計の確認が必要です。",
        reading: "どのあんけんもすいようびにせっけいのかくにんがひつようです。",
        vietnamese: "Vụ nào cũng cần duyệt thứ tư."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "確認の時間は動かせますか。",
        reading: "かくにんのじかんはうごかせますか。",
        vietnamese: "Dời giờ duyệt được không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "工場が待っていますので、一件は動かせません。",
        reading: "こうじょうがまっていますので、いっけんはうごかせません。",
        vietnamese: "Xưởng đang chờ, một vụ không dời được."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、残りの予定を見直してください。",
        reading: "では、のこりのよていをみなおしてください。",
        vietnamese: "Vậy xem lại lịch vụ còn lại."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、工場の開始時刻も合わせて確認します。",
        reading: "はい、こうじょうのかいしじこくもあわせてかくにんします。",
        vietnamese: "Vâng, tôi rà cả giờ xưởng bắt đầu."
      }
    ],
    vocabulary: {
      要員計画: {
        collocationJa: "要員計画を組み直す／要員計画を立てる／要員計画に余裕を持たせる",
        collocationVi: "xếp lại / lập / nới kế hoạch người",
        exampleJa: "三件の受注後に要員計画を組み直した。",
        exampleVi: "xếp lại"
      },
      稼働率: {
        collocationJa: "稼働率を把握する／稼働率を上げる／設備の稼働率を算出する",
        collocationVi: "nắm / nâng / tính tỷ lệ chạy máy",
        exampleJa: "週の後半に稼働率が上がる。",
        exampleVi: "tăng cuối tuần"
      },
      クリティカルパス: {
        collocationJa:
          "クリティカルパスを特定する／クリティカルパスを短縮する／クリティカルパス上の工程",
        collocationVi: "tìm / rút / việc trên đường găng",
        exampleJa: "三件それぞれのクリティカルパスを図にした。",
        exampleVi: "vẽ sơ đồ"
      },
      競合: {
        collocationJa: "納期の競合を避ける／納期が競合する／他の案件との競合を解消する",
        collocationVi: "tránh / bị trùng hạn / gỡ trùng việc khác",
        exampleJa: "提出日の競合に早く気づいた。",
        exampleVi: "phát hiện sớm"
      },
      ボトルネック: {
        collocationJa: "ボトルネックを解消する／ボトルネックを特定する／承認がボトルネックになる",
        collocationVi: "gỡ / tìm nút thắt / nghẽn vì duyệt",
        exampleJa: "期限が重なると検査がボトルネックになる。",
        exampleVi: "tắc kiểm tra"
      },
      再配分: {
        collocationJa: "作業の再配分を行う／人員を再配分する／予算の再配分を検討する",
        collocationVi: "chia lại việc / điều phối lại nhân sự / cân nhắc phân bổ lại ngân sách",
        exampleJa: "期限順の再配分では間に合わない。",
        exampleVi: "không kịp"
      }
    },
    grammar: {
      "～に集中しています": {
        structureJa:
          "集まる先は人だけでなく、日や時間帯でもよい。「納期が金曜日に集中しています」「確認が水曜日の午後に集中しています」のように使う。どの日に重なるのかが分かれば、人を増やすのではなく日をずらすという解決も見えてくる。「競合する」は同じ人や設備を取り合うこと、「集中する」は一か所に集まることなので、原因を分けて説明できる。「水曜日に確認が集中しているため、人員の再配分を検討します」なら、「ため」が現状と対策を結び付ける。例：三件とも、設計の確認が水曜日に集中しています。／工場への問い合わせは、朝の一時間に集中しています。",
        contrastJa:
          "確認が水曜日に集中しています。（時間の偏り）／三件が同じ設備を取り合い、競合しています。（取り合い）",
        contrastVi: "dồn một ngày / tranh nhau",
        pitfallVi: "Trước に có thể là thời điểm"
      },
      "～を優先せざるを得ません": {
        structureJa:
          "「優先します」と言い切れば、話し手が自分の権限で決めたことになる。「優先せざるを得ません」なら、事情を知れば誰でも同じ結論になるはずだという響きがある。自分に決める権限がないときや、後回しになる案件の担当者が同席しているときは、後者のほうが角が立たない。例：工場が待っているので、木曜日の案件を優先せざるを得ません。",
        contrastJa:
          "木曜日の案件を優先せざるを得ません。（事情を理解してもらう）／木曜日の案件を優先します。（決定を伝える）",
        contrastVi: "giải thích / quyết định",
        pitfallVi: "Đủ quyền quyết thì dùng 優先します"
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
        vietnamese: "Làm từ vụ giá trị lớn à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "後工程への影響が大きい案件を優先します。",
        reading: "あとこうていへのえいきょうがおおきいあんけんをゆうせんします。",
        vietnamese: "Ưu tiên vụ ảnh hưởng lớn tới khâu sau."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "今回はどの案件ですか。",
        reading: "こんかいはどのあんけんですか。",
        vietnamese: "Lần này là vụ nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "木曜日に納める工場向けの案件です。",
        reading: "もくようびにおさめるこうじょうむけのあんけんです。",
        vietnamese: "Vụ cho xưởng, giao thứ năm."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "その理由を聞かせてください。",
        reading: "そのりゆうをきかせてください。",
        vietnamese: "Cho tôi biết lý do."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "図面が遅れると加工の予定が一週間ほど延びます。",
        reading: "ずめんがおくれるとかこうのよていがいっしゅうかんほどのびます。",
        vietnamese: "Bản vẽ trễ thì gia công lùi cả tuần."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "設備の予約が取れないのですね。",
        reading: "せつびのよやくがとれないのですね。",
        vietnamese: "Vì không đặt được máy nhỉ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、次に使えるのは来週です。",
        reading: "はい、つぎにつかえるのはらいしゅうです。",
        vietnamese: "Vâng, tuần sau mới có lượt."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "それなら先に図面を確定しましょう。",
        reading: "それならさきにずめんをかくていしましょう。",
        vietnamese: "Vậy chốt bản vẽ trước."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "本日中に田中さんに確認を依頼します。",
        reading: "ほんじつちゅうにたなかさんにかくにんをいらいします。",
        vietnamese: "Hôm nay tôi nhờ Tanaka duyệt."
      }
    ],
    vocabulary: {
      要員計画: {
        collocationJa: "要員計画を組み直す／要員計画を立てる／要員計画に余裕を持たせる",
        collocationVi: "xếp lại / lập / nới kế hoạch người",
        exampleJa: "加工の開始日から逆算して要員計画を立てた。",
        exampleVi: "tính lùi"
      },
      稼働率: {
        collocationJa: "稼働率を把握する／稼働率を上げる／設備の稼働率を算出する",
        collocationVi: "nắm / nâng / tính tỷ lệ chạy máy",
        exampleJa: "加工設備の稼働率も確認した。",
        exampleVi: "xem máy"
      },
      クリティカルパス: {
        collocationJa:
          "クリティカルパスを特定する／クリティカルパスを短縮する／クリティカルパス上の工程",
        collocationVi: "tìm / rút / việc trên đường găng",
        exampleJa: "加工の遅れでクリティカルパスが変わった。",
        exampleVi: "đổi đường găng"
      },
      競合: {
        collocationJa: "納期の競合を避ける／納期が競合する／他の案件との競合を解消する",
        collocationVi: "tránh / bị trùng hạn / gỡ trùng việc khác",
        exampleJa: "設備の利用時間が競合している。",
        exampleVi: "trùng giờ"
      },
      ボトルネック: {
        collocationJa: "ボトルネックを解消する／ボトルネックを特定する／承認がボトルネックになる",
        collocationVi: "gỡ / tìm nút thắt / nghẽn vì duyệt",
        exampleJa: "加工前の準備がボトルネックだ。",
        exampleVi: "tắc chuẩn bị"
      },
      再配分: {
        collocationJa: "作業の再配分を行う／人員を再配分する／予算の再配分を検討する",
        collocationVi: "chia lại việc / điều phối lại nhân sự / cân nhắc phân bổ lại ngân sách",
        exampleJa: "加工に必要な人数を確保してから再配分を行った。",
        exampleVi: "giữ người gia công"
      }
    },
    grammar: {
      "～に集中しています": {
        structureJa:
          "自然に集まった状態は「集中しています」、わざと集めるときは「集中させます」と言う。「今日は田中さんの時間をこの図面に集中させます」なら、計画して力を集めるよい意味になる。問題の報告と対策の提案とで、同じ言葉の自動詞と他動詞を使い分けるとよい。例：加工の予約が来週に集中していて、今週を逃すと一週間待つことになります。",
        contrastJa:
          "作業が一日に集中しています。（困った状態）／今日は人手を図面に集中させます。（意図した対策）",
        contrastVi: "bị dồn / chủ động dồn",
        pitfallVi: "させる là cố ý tập trung"
      },
      "～を優先せざるを得ません": {
        structureJa:
          "理由を述べるときは「金額が小さくても、後の工程が止まるため」のように、相手が予想している基準を先に打ち消すと納得されやすい。「ため」と一緒に使えば、客観的な説明になる。「から」でもよいが、少し個人的な主張に聞こえる。金額、影響、期限のうち、どの基準で選んだのかを一言で示す。例：設備の予約が動かせないため、工場向けの案件を優先せざるを得ません。",
        contrastJa:
          "後の工程が止まるため、この案件を優先せざるを得ません。（影響で選ぶ）／金額が大きいので、この案件を優先したいです。（希望で選ぶ）",
        contrastVi: "theo ảnh hưởng / theo ý muốn",
        pitfallVi: "ため khách quan hơn から"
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
        vietnamese: "Làm sao để Tanaka có thời gian?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "定型部分は別の担当へ再配分します。",
        reading: "ていけいぶぶんはべつのたんとうへさいはいぶんします。",
        vietnamese: "Phần lặp lại chia cho người khác."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "例えばどの作業ですか。",
        reading: "たとえばどのさぎょうですか。",
        vietnamese: "Ví dụ việc nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "品番の入力と図面の整理です。",
        reading: "ひんばんのにゅうりょくとずめんのせいりです。",
        vietnamese: "Nhập mã hàng và xếp bản vẽ."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "設計の経験がなくてもできますか。",
        reading: "せっけいのけいけんがなくてもできますか。",
        vietnamese: "Chưa biết thiết kế làm được chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "見本に沿って入力できる部分に限ります。",
        reading: "みほんにそってにゅうりょくできるぶぶんにかぎります。",
        vietnamese: "Chỉ giao phần nhập theo mẫu."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "誰に頼む予定ですか。",
        reading: "だれにたのむよていですか。",
        vietnamese: "Định nhờ ai?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "入力の経験がある佐藤さんにお願いしました。",
        reading: "にゅうりょくのけいけんがあるさとうさんにおねがいしました。",
        vietnamese: "Đã nhờ Sato, người quen nhập liệu."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "最後の確認は田中さんですね。",
        reading: "さいごのかくにんはたなかさんですね。",
        vietnamese: "Duyệt cuối vẫn là Tanaka nhỉ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、判断が必要な部分は田中さんに残します。",
        reading: "はい、はんだんがひつようなぶぶんはたなかさんにのこします。",
        vietnamese: "Vâng, phần cần phán đoán để Tanaka."
      }
    ],
    vocabulary: {
      要員計画: {
        collocationJa: "要員計画を組み直す／要員計画を立てる／要員計画に余裕を持たせる",
        collocationVi: "xếp lại / lập / nới kế hoạch người",
        exampleJa: "補助者を加えた要員計画を提出した。",
        exampleVi: "thêm trợ lý"
      },
      稼働率: {
        collocationJa: "稼働率を把握する／稼働率を上げる／設備の稼働率を算出する",
        collocationVi: "nắm / nâng / tính tỷ lệ chạy máy",
        exampleJa: "転記を任せて主任の稼働率を下げた。",
        exampleVi: "giảm tải"
      },
      クリティカルパス: {
        collocationJa:
          "クリティカルパスを特定する／クリティカルパスを短縮する／クリティカルパス上の工程",
        collocationVi: "tìm / rút / việc trên đường găng",
        exampleJa: "クリティカルパス上の確認は主任に残した。",
        exampleVi: "giữ khâu chính"
      },
      競合: {
        collocationJa: "納期の競合を避ける／納期が競合する／他の案件との競合を解消する",
        collocationVi: "tránh / bị trùng hạn / gỡ trùng việc khác",
        exampleJa: "担当を分けて作業の競合を解消した。",
        exampleVi: "chia người"
      },
      ボトルネック: {
        collocationJa: "ボトルネックを解消する／ボトルネックを特定する／承認がボトルネックになる",
        collocationVi: "gỡ / tìm nút thắt / nghẽn vì duyệt",
        exampleJa: "転記の自動化でボトルネックを解消した。",
        exampleVi: "tự động nhập"
      },
      再配分: {
        collocationJa: "作業の再配分を行う／人員を再配分する／予算の再配分を検討する",
        collocationVi: "chia lại việc / điều phối lại nhân sự / cân nhắc phân bổ lại ngân sách",
        exampleJa: "定型作業の再配分で時間が空いた。",
        exampleVi: "trống giờ"
      }
    },
    grammar: {
      "～に集中しています": {
        structureJa:
          "偏りを直す話では、反対の「分散する」と組にして使う。「集中しています」で現状を、「分散させます」で対策を述べると、前後の変化が一目で分かる。ただ人数で割ればよいわけではないので、「判断は残し、定型の作業を分散させる」のように、何を動かすのかを名詞で限る。「入力を佐藤さんに再配分する」の「を」は移す作業、「に」は新たに引き受ける人を示す。例：品番の入力まで設計の担当に集中しています。",
        contrastJa:
          "入力まで一人に集中しています。（今の状態）／入力を二人に分散させます。（これからの対策）",
        contrastVi: "hiện trạng / biện pháp",
        pitfallVi: "Trái nghĩa là 分散"
      },
      "～を優先せざるを得ません": {
        structureJa:
          "後に回すものがあることを隠さず言うには、「そのため〜は後になります」と続ける。「設計の確認を優先せざるを得ません。図面の整理は佐藤さんが引き受けます」とすれば、後回しではなく、別の人が進めると分かる。優先という言葉を聞いた人は、自分の仕事がどうなるのかを一番気にしている。例：確認の時間を確保するため、田中さんには判断が必要な仕事を優先してもらわざるを得ません。",
        contrastJa:
          "確認を優先せざるを得ません。入力は佐藤さんが進めます。（ほかの仕事も動く）／確認を優先し、入力は中止します。（ほかの仕事は止まる）",
        contrastVi: "vẫn chạy / dừng hẳn",
        pitfallVi: "Nói rõ phần còn lại ai làm"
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
        vietnamese: "Làm vụ của xưởng trước, vụ kia kịp chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "残る二案件は範囲か納期の調整が必要です。",
        reading: "のこるにあんけんははんいかのうきのちょうせいがひつようです。",
        vietnamese: "Hai vụ kia phải chỉnh phạm vi hoặc hạn."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "どちらも延期するのですか。",
        reading: "どちらもえんきするのですか。",
        vietnamese: "Hoãn cả hai à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一件は図面だけを先に納めれば間に合います。",
        reading: "いっけんはずめんだけをさきにおさめればまにあいます。",
        vietnamese: "Một vụ giao trước bản vẽ là kịp."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "説明書は後でいいのですね。",
        reading: "せつめいしょはあとでいいのですね。",
        vietnamese: "Hướng dẫn để sau được nhỉ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "お客様の同意が条件です。",
        reading: "おきゃくさまのどういがじょうけんです。",
        vietnamese: "Với điều kiện khách đồng ý."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "もう一件のほうはどうですか。",
        reading: "もういっけんのほうはどうですか。",
        vietnamese: "Còn vụ kia?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "月曜日まで待っていただけるか相談します。",
        reading: "げつようびまでまっていただけるかそうだんします。",
        vietnamese: "Tôi hỏi khách chờ tới thứ hai được không."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "返事が来るまでは予定を変えないでください。",
        reading: "へんじがくるまではよていをかえないでください。",
        vietnamese: "Chưa có trả lời thì đừng đổi lịch."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "合意を得た分から計画を更新いたします。",
        reading: "ごういをえたぶんからけいかくをこうしんいたします。",
        vietnamese: "Vụ nào thống nhất thì cập nhật vụ đó."
      }
    ],
    vocabulary: {
      要員計画: {
        collocationJa: "要員計画を組み直す／要員計画を立てる／要員計画に余裕を持たせる",
        collocationVi: "xếp lại / lập / nới kế hoạch người",
        exampleJa: "延期の合意を受けて要員計画を更新した。",
        exampleVi: "cập nhật"
      },
      稼働率: {
        collocationJa: "稼働率を把握する／稼働率を上げる／設備の稼働率を算出する",
        collocationVi: "nắm / nâng / tính tỷ lệ chạy máy",
        exampleJa: "延期後の稼働率を計算し直した。",
        exampleVi: "tính lại"
      },
      クリティカルパス: {
        collocationJa:
          "クリティカルパスを特定する／クリティカルパスを短縮する／クリティカルパス上の工程",
        collocationVi: "tìm / rút / việc trên đường găng",
        exampleJa: "範囲を絞った後にクリティカルパスを見直した。",
        exampleVi: "rà lại"
      },
      競合: {
        collocationJa: "納期の競合を避ける／納期が競合する／他の案件との競合を解消する",
        collocationVi: "tránh / bị trùng hạn / gỡ trùng việc khác",
        exampleJa: "日程の競合を避けて一件を翌週に移した。",
        exampleVi: "dời một việc"
      },
      ボトルネック: {
        collocationJa: "ボトルネックを解消する／ボトルネックを特定する／承認がボトルネックになる",
        collocationVi: "gỡ / tìm nút thắt / nghẽn vì duyệt",
        exampleJa: "納期を変えてもボトルネックは残った。",
        exampleVi: "vẫn tắc"
      },
      再配分: {
        collocationJa: "作業の再配分を行う／人員を再配分する／予算の再配分を検討する",
        collocationVi: "chia lại việc / điều phối lại nhân sự / cân nhắc phân bổ lại ngân sách",
        exampleJa: "二件の間で予算の再配分を行った。",
        exampleVi: "chia lại vốn"
      }
    },
    grammar: {
      "～に集中しています": {
        structureJa:
          "「偏っています」もよく似ているが、バランスが悪いという評価がはっきり入る。「集中しています」は集まっている事実を述べるだけなので、よい悪いは文脈で決まる。お客様に納期の相談をするときは、社内の偏りを細かく話す必要はない。「作業が重なっております」くらいにとどめ、いつなら納められるかを伝える。例：金曜日に二件の納品が集中しています。",
        contrastJa:
          "納品が金曜日に集中しています。（事実を述べる）／仕事の配分が偏っています。（よくないと評価する）",
        contrastVi: "nêu sự thật / đánh giá xấu",
        pitfallVi: "Với khách đừng kể việc nội bộ"
      },
      "～を優先せざるを得ません": {
        structureJa:
          "「範囲より納期を優先せざるを得ません」のように「より」を使うと、何と比べて選んだのかが明確になる。範囲か納期かという選択では、比べる相手を言わないと、どちらを譲るのかが伝わらない。「人員の再配分より納期の調整を優先する」なら、優先するのは「より」の前の人員の再配分ではなく、「を」の前の納期の調整である。お客様に示すときは「優先せざるを得ない」と結論を押し付けず、「図面だけ先にお納めする形ではいかがでしょうか」と案に変えて伝える。例：一件は、説明書より図面を優先せざるを得ません。",
        contrastJa:
          "説明書より図面を優先せざるを得ません。（社内の判断）／図面を先にお納めしてもよろしいですか。（お客様への相談）",
        contrastVi: "nội bộ / hỏi khách",
        pitfallVi: "より nêu thứ bị nhường"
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
        vietnamese: "Nghe nói Sato hôm nay nghỉ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "このままでは入力まで田中さんに集中してしまいます。",
        reading: "このままではにゅうりょくまでたなかさんにしゅうちゅうしてしまいます。",
        vietnamese: "Thế này thì nhập liệu cũng dồn cho Tanaka."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "三件の納期は変わっていませんね。",
        reading: "さんけんののうきはかわっていませんね。",
        vietnamese: "Hạn ba vụ không đổi chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、工場の加工を止めないことが最優先です。",
        reading: "はい、こうじょうのかこうをとめないことがさいゆうせんです。",
        vietnamese: "Vâng, trước hết không để xưởng ngừng gia công."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "入力は私の部門で引き受けましょうか。",
        reading: "にゅうりょくはわたしのぶもんでひきうけましょうか。",
        vietnamese: "Phần nhập để bên tôi nhận nhé?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "助かります。見本をすぐにお届けします。",
        reading: "たすかります。みほんをすぐにおとどけします。",
        vietnamese: "Tốt quá. Tôi gửi mẫu ngay."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "それで金曜日の案件も終わりますか。",
        reading: "それできんようびのあんけんもおわりますか。",
        vietnamese: "Vậy vụ thứ sáu cũng xong chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一件は説明書を後に回せますが、もう一件は延期の交渉が必要です。",
        reading:
          "いっけんはせつめいしょをあとにまわせますが、もういっけんはえんきのこうしょうがひつようです。",
        vietnamese: "Một vụ dời được phần hướng dẫn, vụ kia phải xin hoãn."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "交渉の結果はいつわかりますか。",
        reading: "こうしょうのけっかはいつわかりますか。",
        vietnamese: "Khi nào biết kết quả?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "午後の電話の後で状況をお伝えします。",
        reading: "ごごのでんわのあとでじょうきょうをおつたえします。",
        vietnamese: "Sau cuộc gọi chiều tôi báo."
      }
    ],
    vocabulary: {
      要員計画: {
        collocationJa: "要員計画を組み直す／要員計画を立てる／要員計画に余裕を持たせる",
        collocationVi: "xếp lại / lập / nới kế hoạch người",
        exampleJa: "急な欠勤で要員計画に余裕がなくなった。",
        exampleVi: "vắng đột xuất"
      },
      稼働率: {
        collocationJa: "稼働率を把握する／稼働率を上げる／設備の稼働率を算出する",
        collocationVi: "nắm / nâng / tính tỷ lệ chạy máy",
        exampleJa: "欠勤者を除いて稼働率を求めた。",
        exampleVi: "trừ người vắng"
      },
      クリティカルパス: {
        collocationJa:
          "クリティカルパスを特定する／クリティカルパスを短縮する／クリティカルパス上の工程",
        collocationVi: "tìm / rút / việc trên đường găng",
        exampleJa: "急な修正がクリティカルパスに加わった。",
        exampleVi: "thêm việc sửa"
      },
      競合: {
        collocationJa: "納期の競合を避ける／納期が競合する／他の案件との競合を解消する",
        collocationVi: "tránh / bị trùng hạn / gỡ trùng việc khác",
        exampleJa: "応援の依頼が別の部署と競合した。",
        exampleVi: "trùng yêu cầu"
      },
      ボトルネック: {
        collocationJa: "ボトルネックを解消する／ボトルネックを特定する／承認がボトルネックになる",
        collocationVi: "gỡ / tìm nút thắt / nghẽn vì duyệt",
        exampleJa: "急ぎの追加注文で配送がボトルネックになった。",
        exampleVi: "tắc giao"
      },
      再配分: {
        collocationJa: "作業の再配分を行う／人員を再配分する／予算の再配分を検討する",
        collocationVi: "chia lại việc / điều phối lại nhân sự / cân nhắc phân bổ lại ngân sách",
        exampleJa: "再配分の後で担当者が欠勤した。",
        exampleVi: "vắng sau chia"
      }
    },
    grammar: {
      "～に集中しています": {
        structureJa:
          "「てしまう」を付けた「集中してしまいます」は、望まない結果になりそうだという心配を表す。「このままでは」と一緒に使うと、今なら防げるという呼びかけになり、助けを申し出てもらいやすい。「作業を再配分しないと、一人に集中してしまいます」と言えば、避けるための手段も示せる。すでに起きた事実を冷静に報告するときは「集中しています」のままにして、感情を加えない。例：佐藤さんが休むと、入力も確認も田中さんに集中してしまいます。",
        contrastJa:
          "このままでは一人に集中してしまいます。（まだ防げる心配）／今、一人に集中しています。（起きている事実）",
        contrastVi: "lo ngại / sự thật",
        pitfallVi: "てしまう thêm ý tiếc, lo"
      },
      "～を優先せざるを得ません": {
        structureJa:
          "事情が変わって新しくそうなったときは「優先せざるを得なくなりました」と言う。朝の計画と違う順番になった理由を説明するのに役立つ。「なりました」があることで、最初の計画が間違っていたのではなく、状況が動いたのだと伝わる。変わった事情、変わった順番、影響を受ける人の順に話す。例：佐藤さんの欠席で、工場の案件を優先せざるを得なくなりました。",
        contrastJa:
          "工場の案件を優先せざるを得なくなりました。（事情が変わった）／工場の案件を優先せざるを得ません。（初めからの条件）",
        contrastVi: "mới phát sinh / vốn vậy",
        pitfallVi: "なくなりました là thay đổi"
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
        vietnamese: "Tháng tới có lặp lại không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "三案件の予定を一つにまとめ、重なる作業を先に確認します。",
        reading: "さんあんけんのよていをひとつにまとめ、かさなるさぎょうをさきにかくにんします。",
        vietnamese: "Gộp lịch ba vụ, rà trước việc trùng."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "田中さんの負担はどう減らしますか。",
        reading: "たなかさんのふたんはどうへらしますか。",
        vietnamese: "Giảm tải cho Tanaka thế nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "定型の入力は佐藤さんに任せ、設計の確認に時間を確保します。",
        reading:
          "ていけいのにゅうりょくはさとうさんにまかせ、せっけいのかくにんにじかんをかくほします。",
        vietnamese: "Nhập liệu giao Sato, giữ giờ cho Tanaka duyệt thiết kế."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "それでも納期が重なったらどうしますか。",
        reading: "それでものうきがかさなったらどうしますか。",
        vietnamese: "Hạn vẫn trùng thì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "次の工程が止まる案件を先に進めます。",
        reading: "つぎのこうていがとまるあんけんをさきにすすめます。",
        vietnamese: "Làm trước vụ khiến khâu sau dừng."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "残りを後に回すだけですか。",
        reading: "のこりをあとにまわすだけですか。",
        vietnamese: "Phần còn lại chỉ dời thôi à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "いいえ、納品する範囲を分ける案もお客様にお示しします。",
        reading: "いいえ、のうひんするはんいをわけるあんもおきゃくさまにおしめしします。",
        vietnamese: "Không, cũng đề xuất khách chia phạm vi giao."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "いつの段階で私に報告しますか。",
        reading: "いつのだんかいでわたしにほうこくしますか。",
        vietnamese: "Khi nào thì báo tôi?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一人に作業が集中するとわかった時点でご相談いたします。",
        reading: "ひとりにさぎょうがしゅうちゅうするとわかったじてんでごそうだんいたします。",
        vietnamese: "Ngay khi biết việc dồn vào một người."
      }
    ],
    vocabulary: {
      要員計画: {
        collocationJa: "要員計画を組み直す／要員計画を立てる／要員計画に余裕を持たせる",
        collocationVi: "xếp lại / lập / nới kế hoạch người",
        exampleJa: "来月の要員計画には予備の担当者を入れた。",
        exampleVi: "có dự phòng"
      },
      稼働率: {
        collocationJa: "稼働率を把握する／稼働率を上げる／設備の稼働率を算出する",
        collocationVi: "nắm / nâng / tính tỷ lệ chạy máy",
        exampleJa: "平均の稼働率だけでは偏りが見えない。",
        exampleVi: "ẩn chênh lệch"
      },
      クリティカルパス: {
        collocationJa:
          "クリティカルパスを特定する／クリティカルパスを短縮する／クリティカルパス上の工程",
        collocationVi: "tìm / rút / việc trên đường găng",
        exampleJa: "クリティカルパスの短縮には承認の迅速化が必要だ。",
        exampleVi: "cần duyệt nhanh"
      },
      競合: {
        collocationJa: "納期の競合を避ける／納期が競合する／他の案件との競合を解消する",
        collocationVi: "tránh / bị trùng hạn / gỡ trùng việc khác",
        exampleJa: "競合する予定を一覧にまとめた。",
        exampleVi: "liệt kê lịch"
      },
      ボトルネック: {
        collocationJa: "ボトルネックを解消する／ボトルネックを特定する／承認がボトルネックになる",
        collocationVi: "gỡ / tìm nút thắt / nghẽn vì duyệt",
        exampleJa: "新しいボトルネックがないか毎朝調べる。",
        exampleVi: "rà hằng ngày"
      },
      再配分: {
        collocationJa: "作業の再配分を行う／人員を再配分する／予算の再配分を検討する",
        collocationVi: "chia lại việc / điều phối lại nhân sự / cân nhắc phân bổ lại ngân sách",
        exampleJa: "再配分の効果を残業時間で測った。",
        exampleVi: "đo tăng ca"
      }
    },
    grammar: {
      "～に集中しています": {
        structureJa:
          "変化の途中を言うときは「集中しつつあります」を使う。まだ問題になっていない段階で気づいたことを示せるので、予防の相談に向く。「集中しつつあるので、作業の再配分を提案します」のように、兆しを提案の根拠にできる。「集中しています」と言う時点では、すでに誰かが困っている。来月の予定表を見て「第二週に集中しつつあります」と早めに報告できれば、納期を動かさずに済むことも多い。例：来月も、設計の確認が第二週に集中しています。早めに分担を相談させてください。",
        contrastJa:
          "作業が一人に集中しつつあります。（今なら防げる）／作業が一人に集中しています。（すでに起きている）",
        contrastVi: "đang dần / đã xảy ra",
        pitfallVi: "つつある là đang tiến tới"
      },
      "～を優先せざるを得ません": {
        structureJa:
          "同じ問題を繰り返さないためには、その場の判断を基準に変えておく。「せざるを得ません」は一回ごとの事情を述べる言葉なので、決まりを作るときは「優先することとします」と書く。毎月のように「せざるを得ない」と報告しているなら、計画そのものに無理があるという合図である。例：予定が重なった場合は、次の工程が止まる案件を優先せざるを得ません。",
        contrastJa:
          "今回は工場の案件を優先せざるを得ません。（一回の事情）／今後は、工程が止まる案件を優先することとします。（決まりにする）",
        contrastVi: "lần này / quy tắc",
        pitfallVi: "Đặt quy tắc: こととします"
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
