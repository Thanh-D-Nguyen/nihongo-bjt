import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";
const junior: PilotSpeaker = { speakerJa: "若手社員", speakerVi: "Nhân viên trẻ", voice: "male" };
const chief: PilotSpeaker = { speakerJa: "主任", speakerVi: "Trưởng nhóm", voice: "female" };
export const J4_W03: Readonly<Record<string, PilotLesson>> = {
  "j4-w03-l01": {
    dialogue: [
      turn(
        chief,
        "ホアンさん、にゅうりょくはどうですか。",
        "ホアンさん、にゅうりょくはどうですか。",
        "Hoàng nhập liệu sao rồi?"
      ),
      turn(
        junior,
        "さぎょうは七割まで進みました。",
        "さぎょうはななわりまですすみました。",
        "Việc đã được bảy phần mười."
      ),
      turn(
        chief,
        "もうそんなに進みましたか。",
        "もうそんなにすすみましたか。",
        "Được nhiều thế rồi à?"
      ),
      turn(
        junior,
        "はい、名前は終わりました。",
        "はい、なまえはおわりました。",
        "Dạ, tên xong rồi."
      ),
      turn(chief, "のこりはじゅうしょですね。", "のこりはじゅうしょですね。", "Còn địa chỉ nhỉ."),
      turn(
        junior,
        "ええ、ながいものがのこっています。",
        "ええ、ながいものがのこっています。",
        "Dạ, còn những địa chỉ dài."
      ),
      turn(chief, "てつだいましょうか。", "てつだいましょうか。", "Chị giúp nhé?"),
      turn(
        junior,
        "では、こちらを読んでください。",
        "では、こちらをよんでください。",
        "Vậy chị đọc phần này giúp em."
      ),
      turn(chief, "上からですか。", "うえからですか。", "Từ trên xuống à?"),
      turn(junior, "はい、私がうちます。", "はい、わたしがうちます。", "Dạ, em sẽ gõ.")
    ],
    vocabulary: {
      進捗: {
        collocationJa: "進捗を報告する",
        collocationVi: "báo tiến độ",
        exampleJa: "入力作業の進捗を毎朝報告します。",
        exampleVi: "Mỗi sáng tôi báo tiến độ việc nhập liệu."
      },
      予定: {
        collocationJa: "予定を立てる",
        collocationVi: "lên kế hoạch",
        exampleJa: "入力作業の予定を一緒に立てませんか。",
        exampleVi: "Cùng lên kế hoạch cho việc nhập liệu nhé?"
      },
      遅れる: {
        collocationJa: "一日遅れる",
        collocationVi: "chậm một ngày",
        exampleJa: "入力作業が一日遅れると次の班も困ります。",
        exampleVi: "Nếu việc nhập liệu chậm một ngày, nhóm sau cũng gặp khó."
      },
      原因: {
        collocationJa: "原因を調べる",
        collocationVi: "tìm nguyên nhân",
        exampleJa: "入力作業が止まった原因を調べています。",
        exampleVi: "Tôi đang tìm lý do việc nhập liệu bị ngưng."
      },
      七割: {
        collocationJa: "七割を超える",
        collocationVi: "vượt 70%",
        exampleJa: "入力作業の進み具合は七割を超えました。",
        exampleVi: "Tiến độ việc nhập liệu đã vượt 70%."
      },
      見込み: {
        collocationJa: "完了の見込み",
        collocationVi: "dự kiến hoàn tất",
        exampleJa: "入力作業は今夜完了の見込みです。",
        exampleVi: "Dự kiến tối nay xong việc nhập liệu."
      }
    },
    grammar: {
      "～より": {
        structureJa:
          "比較の基準となる名詞＋より。差を表す時間はその後に置きます。「予定より十分早い」なら予定が基準です。",
        contrastJa: "入力作業は昨日より早く進みました。／昨日のほうが今日より早く進みました。",
        contrastVi: "Đổi vị trí sẽ đổi mốc so sánh.",
        pitfallVi: "Mốc đứng trước より, tránh dịch xuôi từ “hơn”."
      },
      "～そうです": {
        structureJa:
          "動詞ます形からますを取って＋そうです。今見えている様子から、この後どうなるかを予想します。",
        contrastJa: "終わりそうです。／終わるそうです。",
        contrastVi: "Có vẻ sắp xong và nghe nói sẽ xong.",
        pitfallVi: "Dự đoán dùng 終わりそう, tránh 終わるそう。"
      }
    },
    productionTasks: [
      {
        promptJa: "箱詰めが半分です。進捗を報告してください。",
        promptVi: "Báo đóng hộp được một nửa.",
        modelJa: "箱詰めは半分まで進みました。",
        modelVi: "Đã đóng hộp được một nửa."
      },
      {
        promptJa: "百件中七十件の確認が済みました。割合で言ってください。",
        promptVi: "Đã kiểm 70 trên 100, báo tỷ lệ.",
        modelJa: "確認は七割まで進みました。",
        modelVi: "Đã kiểm được 70%."
      }
    ]
  },
  "j4-w03-l02": {
    dialogue: [
      turn(
        junior,
        "主任、進捗の報告です。",
        "しゅにん、しんちょくのほうこくです。",
        "Chị ơi, em báo tiến độ."
      ),
      turn(chief, "もう印刷できますか。", "もういんさつできますか。", "In được chưa?"),
      turn(
        junior,
        "すみません。よていよりいちじかん遅れています。",
        "すみません。よていよりいちじかんおくれています。",
        "Xin lỗi, chậm một giờ so với kế hoạch."
      ),
      turn(chief, "どうしましたか。", "どうしましたか。", "Có chuyện gì vậy?"),
      turn(
        junior,
        "データがひらきませんでした。",
        "データがひらきませんでした。",
        "Em không mở được dữ liệu."
      ),
      turn(chief, "いまはどうですか。", "いまはどうですか。", "Giờ thế nào?"),
      turn(junior, "いまは使えます。", "いまはつかえます。", "Giờ dùng được rồi."),
      turn(chief, "では、印刷はあとにします。", "では、いんさつはあとにします。", "Vậy để in sau."),
      turn(junior, "おまちいただけますか。", "おまちいただけますか。", "Chị đợi giúp em nhé?"),
      turn(
        chief,
        "はい、ほかの仕事をします。",
        "はい、ほかのしごとをします。",
        "Ừ, chị làm việc khác."
      )
    ],
    vocabulary: {
      進捗: {
        collocationJa: "進捗を報告する",
        collocationVi: "báo tiến độ",
        exampleJa: "進捗は表で確認できます。",
        exampleVi: "Xem tiến độ trên bảng được."
      },
      予定: {
        collocationJa: "予定を立てる",
        collocationVi: "lên kế hoạch",
        exampleJa: "予定通りに始まりました。",
        exampleVi: "Đã bắt đầu đúng lịch."
      },
      遅れる: {
        collocationJa: "一日遅れる",
        collocationVi: "chậm một ngày",
        exampleJa: "遅れる前に相談してください。",
        exampleVi: "Hãy trao đổi trước khi trễ."
      },
      原因: {
        collocationJa: "原因を調べる",
        collocationVi: "tìm nguyên nhân",
        exampleJa: "原因は住所の間違いです。",
        exampleVi: "Nguyên nhân là sai địa chỉ."
      },
      七割: {
        collocationJa: "七割を超える",
        collocationVi: "vượt 70%",
        exampleJa: "住所の七割が正しいです。",
        exampleVi: "70% địa chỉ đúng."
      },
      見込み: {
        collocationJa: "完了の見込み",
        collocationVi: "dự kiến hoàn tất",
        exampleJa: "昼に届く見込みです。",
        exampleVi: "Dự kiến trưa nhận được."
      }
    },
    grammar: {
      "～より": {
        structureJa:
          "比較の基準となる名詞＋より。差を表す時間はその後に置きます。「予定より十分早い」なら予定が基準です。",
        contrastJa: "住所の確認は昨日より早く進みました。／昨日のほうが今日より早く進みました。",
        contrastVi: "Đổi vị trí sẽ đổi mốc so sánh.",
        pitfallVi: "Mốc đứng trước より, tránh dịch xuôi từ “hơn”."
      },
      "～そうです": {
        structureJa:
          "動詞ます形からますを取って＋そうです。今見えている様子から、この後どうなるかを予想します。",
        contrastJa: "終わりそうです。／終わるそうです。",
        contrastVi: "Có vẻ sắp xong và nghe nói sẽ xong.",
        pitfallVi: "Dự đoán dùng 終わりそう, tránh 終わるそう。"
      }
    },
    productionTasks: [
      {
        promptJa: "配達が予定より三十分遅れています。店に知らせてください。",
        promptVi: "Báo cửa hàng giao trễ nửa giờ.",
        modelJa: "配達は予定より三十分遅れています。",
        modelVi: "Giao hàng trễ nửa giờ."
      },
      {
        promptJa: "準備が一時間早いと伝えてください。",
        promptVi: "Báo chuẩn bị sớm một giờ.",
        modelJa: "準備は予定より一時間早く進んでいます。",
        modelVi: "Chuẩn bị sớm hơn kế hoạch một giờ."
      }
    ]
  },
  "j4-w03-l03": {
    dialogue: [
      turn(
        chief,
        "じゅうしょのところでとまっていますね。",
        "じゅうしょのところでとまっていますね。",
        "Em dừng ở phần địa chỉ nhỉ."
      ),
      turn(
        junior,
        "はい。確認に時間がかかっています。",
        "はい。かくにんにじかんがかかっています。",
        "Dạ. Kiểm tra mất khá nhiều thời gian."
      ),
      turn(
        chief,
        "よめないところがありますか。",
        "よめないところがありますか。",
        "Có chỗ không đọc được à?"
      ),
      turn(
        junior,
        "ここがいちか、ななか、分かりません。",
        "ここがいちか、ななか、わかりません。",
        "Em không rõ đây là một hay bảy."
      ),
      turn(
        chief,
        "前の資料を見ましたか。",
        "まえのしりょうをみましたか。",
        "Đã xem tài liệu trước chưa?"
      ),
      turn(junior, "はい、こちらはななです。", "はい、こちらはななです。", "Dạ, bên này là bảy."),
      turn(
        chief,
        "でも、いまも同じでしょうか。",
        "でも、いまもおなじでしょうか。",
        "Nhưng giờ còn vậy không nhỉ?"
      ),
      turn(
        junior,
        "担当に聞いてみます。",
        "たんとうにきいてみます。",
        "Em sẽ hỏi người phụ trách."
      ),
      turn(
        chief,
        "では、そこはあとにしましょう。",
        "では、そこはあとにしましょう。",
        "Vậy để chỗ đó sau nhé."
      ),
      turn(
        junior,
        "はい、つぎのページに進みます。",
        "はい、つぎのページにすすみます。",
        "Dạ, em sang trang tiếp."
      )
    ],
    vocabulary: {
      進捗: {
        collocationJa: "進捗を報告する",
        collocationVi: "báo tiến độ",
        exampleJa: "午後の進捗はいかがですか。",
        exampleVi: "Chiều nay tiến độ thế nào?"
      },
      予定: {
        collocationJa: "予定を立てる",
        collocationVi: "lên kế hoạch",
        exampleJa: "午後は伝票を整理する予定です。",
        exampleVi: "Chiều tôi định xếp phiếu."
      },
      遅れる: {
        collocationJa: "一日遅れる",
        collocationVi: "chậm một ngày",
        exampleJa: "伝票が遅れると困ります。",
        exampleVi: "Phiếu tới trễ thì khó xử."
      },
      原因: {
        collocationJa: "原因を調べる",
        collocationVi: "tìm nguyên nhân",
        exampleJa: "原因が分かりましたか。",
        exampleVi: "Đã rõ nguyên nhân chưa?"
      },
      七割: {
        collocationJa: "七割を超える",
        collocationVi: "vượt 70%",
        exampleJa: "七割まで来たら休みましょう。",
        exampleVi: "Đạt 70% thì nghỉ nhé."
      },
      見込み: {
        collocationJa: "完了の見込み",
        collocationVi: "dự kiến hoàn tất",
        exampleJa: "今日中に終わる見込みはありますか。",
        exampleVi: "Liệu hôm nay có xong không?"
      }
    },
    grammar: {
      "～より": {
        structureJa:
          "比較の基準となる名詞＋より。差を表す時間はその後に置きます。「予定より十分早い」なら予定が基準です。",
        contrastJa: "伝票整理は昨日より早く進みました。／昨日のほうが今日より早く進みました。",
        contrastVi: "Đổi vị trí sẽ đổi mốc so sánh.",
        pitfallVi: "Mốc đứng trước より, tránh dịch xuôi từ “hơn”."
      },
      "～そうです": {
        structureJa:
          "動詞ます形からますを取って＋そうです。今見えている様子から、この後どうなるかを予想します。",
        contrastJa: "終わりそうです。／終わるそうです。",
        contrastVi: "Có vẻ sắp xong và nghe nói sẽ xong.",
        pitfallVi: "Dự đoán dùng 終わりそう, tránh 終わるそう。"
      }
    },
    productionTasks: [
      {
        promptJa: "写真の整理が遅い原因を説明してください。",
        promptVi: "Giải thích vì sao xếp ảnh chậm.",
        modelJa: "日付の確認に時間がかかっています。",
        modelVi: "Kiểm tra ngày mất nhiều thời gian."
      },
      {
        promptJa: "翻訳で手間のかかる部分を報告してください。",
        promptVi: "Báo phần tốn thời gian khi dịch.",
        modelJa: "専門用語の検索に時間がかかっています。",
        modelVi: "Tra thuật ngữ tốn nhiều thời gian."
      }
    ]
  },
  "j4-w03-l04": {
    dialogue: [
      turn(
        junior,
        "主任、のこりはこのページだけです。",
        "しゅにん、のこりはこのページだけです。",
        "Chị ơi, chỉ còn trang này."
      ),
      turn(chief, "いつごろ終わりますか。", "いつごろおわりますか。", "Khoảng bao giờ xong?"),
      turn(
        junior,
        "ごじには終わりそうです。",
        "ごじにはおわりそうです。",
        "Có vẻ đến năm giờ sẽ xong."
      ),
      turn(chief, "確認もいれてですか。", "かくにんもいれてですか。", "Tính cả kiểm tra à?"),
      turn(
        junior,
        "いいえ、にゅうりょくだけです。",
        "いいえ、にゅうりょくだけです。",
        "Dạ không, chỉ nhập liệu."
      ),
      turn(
        chief,
        "確認にどれくらいかかりますか。",
        "かくにんにどれくらいかかりますか。",
        "Kiểm tra mất bao lâu?"
      ),
      turn(
        junior,
        "あとじゅっぷんほどです。",
        "あとじゅっぷんほどです。",
        "Thêm khoảng mười phút."
      ),
      turn(
        chief,
        "では、あとで私も見ます。",
        "では、あとでわたしもみます。",
        "Vậy lát chị cũng xem."
      ),
      turn(junior, "こちらの席でどうですか。", "こちらのせきでどうですか。", "Ở chỗ này được chứ?"),
      turn(chief, "はい、ここで見ましょう。", "はい、ここでみましょう。", "Ừ, xem ở đây nhé.")
    ],
    vocabulary: {
      進捗: {
        collocationJa: "進捗を報告する",
        collocationVi: "báo tiến độ",
        exampleJa: "進捗を色で示します。",
        exampleVi: "Tôi dùng màu thể hiện tiến độ."
      },
      予定: {
        collocationJa: "予定を立てる",
        collocationVi: "lên kế hoạch",
        exampleJa: "予定を一時間早めました。",
        exampleVi: "Đã đẩy lịch sớm một giờ."
      },
      遅れる: {
        collocationJa: "一日遅れる",
        collocationVi: "chậm một ngày",
        exampleJa: "集計は少し遅れるそうです。",
        exampleVi: "Nghe nói tổng hợp sẽ hơi trễ."
      },
      原因: {
        collocationJa: "原因を調べる",
        collocationVi: "tìm nguyên nhân",
        exampleJa: "遅れの原因を説明します。",
        exampleVi: "Tôi giải thích lý do chậm."
      },
      七割: {
        collocationJa: "七割を超える",
        collocationVi: "vượt 70%",
        exampleJa: "合計の七割は送料です。",
        exampleVi: "Phí gửi chiếm 70% tổng số."
      },
      見込み: {
        collocationJa: "完了の見込み",
        collocationVi: "dự kiến hoàn tất",
        exampleJa: "明朝には結果が出る見込みです。",
        exampleVi: "Dự kiến sáng mai có kết quả."
      }
    },
    grammar: {
      "～より": {
        structureJa:
          "比較の基準となる名詞＋より。差を表す時間はその後に置きます。「予定より十分早い」なら予定が基準です。",
        contrastJa: "集計は昨日より早く進みました。／昨日のほうが今日より早く進みました。",
        contrastVi: "Đổi vị trí sẽ đổi mốc so sánh.",
        pitfallVi: "Mốc đứng trước より, tránh dịch xuôi từ “hơn”."
      },
      "～そうです": {
        structureJa:
          "動詞ます形からますを取って＋そうです。今見えている様子から、この後どうなるかを予想します。",
        contrastJa: "終わりそうです。／終わるそうです。",
        contrastVi: "Có vẻ sắp xong và nghe nói sẽ xong.",
        pitfallVi: "Dự đoán dùng 終わりそう, tránh 終わるそう。"
      }
    },
    productionTasks: [
      {
        promptJa: "会議の終了を四時と予想してください。",
        promptVi: "Dự đoán họp xong lúc bốn giờ.",
        modelJa: "会議は四時には終わりそうです。",
        modelVi: "Có vẻ bốn giờ họp xong."
      },
      {
        promptJa: "午前中に届く見込みを伝えてください。",
        promptVi: "Báo dự kiến nhận trong buổi sáng.",
        modelJa: "午前中には届きそうです。",
        modelVi: "Có vẻ sẽ đến trong buổi sáng."
      }
    ]
  },
  "j4-w03-l05": {
    dialogue: [
      turn(chief, "このあと、私は会議です。", "このあと、わたしはかいぎです。", "Lát chị họp."),
      turn(
        junior,
        "進捗はだれに報告しますか。",
        "しんちょくはだれにほうこくしますか。",
        "Em báo tiến độ cho ai?"
      ),
      turn(chief, "私にメールをください。", "わたしにメールをください。", "Gửi email cho chị."),
      turn(
        junior,
        "じゅんちょうなときもですか。",
        "じゅんちょうなときもですか。",
        "Thuận lợi cũng báo ạ?"
      ),
      turn(
        chief,
        "いいえ、まにあわないときだけです。",
        "いいえ、まにあわないときだけです。",
        "Không, chỉ khi không kịp."
      ),
      turn(
        junior,
        "分かりました。遅れる場合は連絡します。",
        "わかりました。おくれるばあいはれんらくします。",
        "Dạ rõ. Nếu trễ em sẽ liên lạc."
      ),
      turn(chief, "いつごろ分かりますか。", "いつごろわかりますか。", "Khoảng lúc nào biết?"),
      turn(junior, "昼には分かります。", "ひるにはわかります。", "Đến trưa sẽ biết."),
      turn(
        chief,
        "メールにりゆうもかいてください。",
        "メールにりゆうもかいてください。",
        "Ghi cả lý do vào thư nhé."
      ),
      turn(
        junior,
        "はい、のこりのりょうもかきます。",
        "はい、のこりのりょうもかきます。",
        "Dạ, em ghi cả lượng còn lại."
      )
    ],
    vocabulary: {
      進捗: {
        collocationJa: "進捗を報告する",
        collocationVi: "báo tiến độ",
        exampleJa: "毎週進捗を聞かれます。",
        exampleVi: "Tuần nào tôi cũng được hỏi tiến độ."
      },
      予定: {
        collocationJa: "予定を立てる",
        collocationVi: "lên kế hoạch",
        exampleJa: "予定より二人増えました。",
        exampleVi: "Tăng hai người so với dự kiến."
      },
      遅れる: {
        collocationJa: "一日遅れる",
        collocationVi: "chậm một ngày",
        exampleJa: "開始が遅れる場合もあります。",
        exampleVi: "Cũng có lúc bắt đầu trễ."
      },
      原因: {
        collocationJa: "原因を調べる",
        collocationVi: "tìm nguyên nhân",
        exampleJa: "同じミスの原因を探します。",
        exampleVi: "Tôi tìm nguyên nhân lỗi lặp lại."
      },
      七割: {
        collocationJa: "七割を超える",
        collocationVi: "vượt 70%",
        exampleJa: "名簿の七割を入力しました。",
        exampleVi: "Tôi đã nhập 70% danh sách."
      },
      見込み: {
        collocationJa: "完了の見込み",
        collocationVi: "dự kiến hoàn tất",
        exampleJa: "見込みより早く集まりました。",
        exampleVi: "Đã tập hợp sớm hơn dự kiến."
      }
    },
    grammar: {
      "～より": {
        structureJa:
          "比較の基準となる名詞＋より。差を表す時間はその後に置きます。「予定より十分早い」なら予定が基準です。",
        contrastJa: "名簿作成は昨日より早く進みました。／昨日のほうが今日より早く進みました。",
        contrastVi: "Đổi vị trí sẽ đổi mốc so sánh.",
        pitfallVi: "Mốc đứng trước より, tránh dịch xuôi từ “hơn”."
      },
      "～そうです": {
        structureJa:
          "動詞ます形からますを取って＋そうです。今見えている様子から、この後どうなるかを予想します。",
        contrastJa: "終わりそうです。／終わるそうです。",
        contrastVi: "Có vẻ sắp xong và nghe nói sẽ xong.",
        pitfallVi: "Dự đoán dùng 終わりそう, tránh 終わるそう。"
      }
    },
    productionTasks: [
      {
        promptJa: "電車が遅れたときの連絡を約束してください。",
        promptVi: "Hứa báo nếu tàu trễ.",
        modelJa: "電車が遅れる場合は電話します。",
        modelVi: "Nếu tàu trễ tôi sẽ gọi."
      },
      {
        promptJa: "納品が遅れそうなら誰に知らせるか伝えてください。",
        promptVi: "Nói sẽ báo ai nếu sắp trễ giao hàng.",
        modelJa: "納品が遅れそうな場合は店長に連絡します。",
        modelVi: "Nếu có vẻ giao trễ tôi báo quản lý."
      }
    ]
  },
  "j4-w03-review": {
    dialogue: [
      turn(
        junior,
        "主任、昼の報告です。",
        "しゅにん、ひるのほうこくです。",
        "Chị ơi, em báo lúc trưa."
      ),
      turn(
        chief,
        "リストはどこまで進みましたか。",
        "リストはどこまですすみましたか。",
        "Danh sách tới đâu rồi?"
      ),
      turn(
        junior,
        "ななわりです。よていよりすこしおそいです。",
        "ななわりです。よていよりすこしおそいです。",
        "Được 70%, chậm chút so với kế hoạch."
      ),
      turn(chief, "りゆうは何ですか。", "りゆうはなんですか。", "Lý do là gì?"),
      turn(
        junior,
        "名前の確認に時間がかかりました。",
        "なまえのかくにんにじかんがかかりました。",
        "Kiểm tên mất thời gian."
      ),
      turn(chief, "ごじに使えますか。", "ごじにつかえますか。", "Năm giờ dùng được chứ?"),
      turn(
        junior,
        "はい、そのまえには終わりそうです。",
        "はい、そのまえにはおわりそうです。",
        "Dạ, có vẻ trước đó sẽ xong."
      ),
      turn(
        chief,
        "もしむりなら、早めにおしえてください。",
        "もしむりなら、はやめにおしえてください。",
        "Nếu không kịp báo sớm nhé."
      ),
      turn(
        junior,
        "はい、おくれそうなら電話します。",
        "はい、おくれそうならでんわします。",
        "Dạ, có vẻ trễ em gọi."
      ),
      turn(
        chief,
        "では、ごじに印刷しますね。",
        "では、ごじにいんさつしますね。",
        "Vậy năm giờ chị in nhé."
      )
    ],
    vocabulary: {
      進捗: {
        collocationJa: "進捗を報告する",
        collocationVi: "báo tiến độ",
        exampleJa: "進捗に問題はありません。",
        exampleVi: "Tiến độ ổn."
      },
      予定: {
        collocationJa: "予定を立てる",
        collocationVi: "lên kế hoạch",
        exampleJa: "検品の予定が変わりました。",
        exampleVi: "Lịch kiểm hàng đã đổi."
      },
      遅れる: {
        collocationJa: "一日遅れる",
        collocationVi: "chậm một ngày",
        exampleJa: "一時間遅れるかもしれません。",
        exampleVi: "Có thể trễ một giờ."
      },
      原因: {
        collocationJa: "原因を調べる",
        collocationVi: "tìm nguyên nhân",
        exampleJa: "機械の故障が原因でした。",
        exampleVi: "Nguyên nhân là máy hỏng."
      },
      七割: {
        collocationJa: "七割を超える",
        collocationVi: "vượt 70%",
        exampleJa: "七割は検品済みです。",
        exampleVi: "70% đã kiểm xong."
      },
      見込み: {
        collocationJa: "完了の見込み",
        collocationVi: "dự kiến hoàn tất",
        exampleJa: "夕方には直る見込みです。",
        exampleVi: "Dự kiến chiều tối sửa xong."
      }
    },
    grammar: {
      "～より": {
        structureJa:
          "比較の基準となる名詞＋より。差を表す時間はその後に置きます。「予定より十分早い」なら予定が基準です。",
        contrastJa: "検品は昨日より早く進みました。／昨日のほうが今日より早く進みました。",
        contrastVi: "Đổi vị trí sẽ đổi mốc so sánh.",
        pitfallVi: "Mốc đứng trước より, tránh dịch xuôi từ “hơn”."
      },
      "～そうです": {
        structureJa:
          "動詞ます形からますを取って＋そうです。今見えている様子から、この後どうなるかを予想します。",
        contrastJa: "終わりそうです。／終わるそうです。",
        contrastVi: "Có vẻ sắp xong và nghe nói sẽ xong.",
        pitfallVi: "Dự đoán dùng 終わりそう, tránh 終わるそう。"
      }
    },
    productionTasks: [
      {
        promptJa: "清掃の進み具合と遅れの原因を伝えてください。",
        promptVi: "Nêu tiến độ và lý do dọn chậm.",
        modelJa: "清掃は七割です。床に時間がかかっています。",
        modelVi: "Đã dọn 70%. Lau sàn mất thời gian."
      },
      {
        promptJa: "検査の終了予想と遅れる場合の対応を伝えてください。",
        promptVi: "Dự kiến lúc kiểm xong và cách xử lý nếu trễ.",
        modelJa: "三時に終わりそうです。遅れる場合は先にメールします。",
        modelVi: "Có vẻ ba giờ xong. Nếu trễ tôi báo trước qua thư."
      }
    ]
  },
  "j4-w03-checkpoint": {
    dialogue: [
      turn(
        chief,
        "田中さんがリストをまっています。",
        "たなかさんがリストをまっています。",
        "Anh Tanaka đang chờ danh sách."
      ),
      turn(junior, "まだななわりです。", "まだななわりです。", "Mới được 70% ạ."),
      turn(
        chief,
        "よていとくらべてどうですか。",
        "よていとくらべてどうですか。",
        "So với kế hoạch thế nào?"
      ),
      turn(
        junior,
        "いちじかんのおくれです。電話の確認でとまりました。",
        "いちじかんのおくれです。でんわのかくにんでとまりました。",
        "Trễ một giờ do phải kiểm số điện thoại."
      ),
      turn(
        chief,
        "名前だけなら、すぐにわたせますか。",
        "なまえだけなら、すぐにわたせますか。",
        "Chỉ tên thì giao ngay được không?"
      ),
      turn(
        junior,
        "はい、あとで電話をたしてもいいですか。",
        "はい、あとででんわをたしてもいいですか。",
        "Dạ, bổ sung số sau được không?"
      ),
      turn(
        chief,
        "ええ、ぜんぶそろうのはいつですか。",
        "ええ、ぜんぶそろうのはいつですか。",
        "Ừ, khi nào đủ hết?"
      ),
      turn(
        junior,
        "ごじごろにそろいそうです。",
        "ごじごろにそろいそうです。",
        "Có vẻ khoảng năm giờ sẽ đủ."
      ),
      turn(
        chief,
        "それよりおくれたら私にも連絡してください。",
        "それよりおくれたらわたしにもれんらくしてください。",
        "Nếu trễ hơn báo cả chị nhé."
      ),
      turn(
        junior,
        "はい、まず田中さんに名前をおくります。",
        "はい、まずたなかさんになまえをおくります。",
        "Dạ, trước hết em gửi tên cho anh Tanaka."
      )
    ],
    vocabulary: {
      進捗: {
        collocationJa: "進捗を報告する",
        collocationVi: "báo tiến độ",
        exampleJa: "進捗をメールで共有しました。",
        exampleVi: "Tôi chia sẻ tiến độ qua thư."
      },
      予定: {
        collocationJa: "予定を立てる",
        collocationVi: "lên kế hoạch",
        exampleJa: "作業は予定を過ぎています。",
        exampleVi: "Việc đã quá giờ dự kiến."
      },
      遅れる: {
        collocationJa: "一日遅れる",
        collocationVi: "chậm một ngày",
        exampleJa: "移行が遅れる理由を教えてください。",
        exampleVi: "Xin cho biết vì sao chuyển dữ liệu chậm."
      },
      原因: {
        collocationJa: "原因を調べる",
        collocationVi: "tìm nguyên nhân",
        exampleJa: "原因はまだ不明です。",
        exampleVi: "Chưa rõ nguyên nhân."
      },
      七割: {
        collocationJa: "七割を超える",
        collocationVi: "vượt 70%",
        exampleJa: "もう七割も終わったのですか。",
        exampleVi: "Đã xong tới 70% rồi à?"
      },
      見込み: {
        collocationJa: "完了の見込み",
        collocationVi: "dự kiến hoàn tất",
        exampleJa: "復旧の見込みを聞きます。",
        exampleVi: "Tôi hỏi dự kiến khi nào khôi phục."
      }
    },
    grammar: {
      "～より": {
        structureJa:
          "比較の基準となる名詞＋より。差を表す時間はその後に置きます。「予定より十分早い」なら予定が基準です。",
        contrastJa: "データ移行は昨日より早く進みました。／昨日のほうが今日より早く進みました。",
        contrastVi: "Đổi vị trí sẽ đổi mốc so sánh.",
        pitfallVi: "Mốc đứng trước より, tránh dịch xuôi từ “hơn”."
      },
      "～そうです": {
        structureJa:
          "動詞ます形からますを取って＋そうです。今見えている様子から、この後どうなるかを予想します。",
        contrastJa: "終わりそうです。／終わるそうです。",
        contrastVi: "Có vẻ sắp xong và nghe nói sẽ xong.",
        pitfallVi: "Dự đoán dùng 終わりそう, tránh 終わるそう。"
      }
    },
    productionTasks: [
      {
        promptJa: "印刷の遅れと先に渡せる物を伝えてください。",
        promptVi: "Báo in chậm và thứ giao trước được.",
        modelJa: "印刷は予定より遅れていますが、表紙は渡せます。",
        modelVi: "In chậm nhưng có thể giao bìa."
      },
      {
        promptJa: "荷造りの進捗と見込みを伝えてください。",
        promptVi: "Báo tiến độ và dự kiến đóng hàng.",
        modelJa: "荷造りは七割まで進み、昼には終わりそうです。",
        modelVi: "Đóng hàng được 70%, có vẻ trưa xong."
      }
    ]
  }
};
