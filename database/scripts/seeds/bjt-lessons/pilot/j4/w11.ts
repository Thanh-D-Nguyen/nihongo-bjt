import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";
const junior: PilotSpeaker = { speakerJa: "若手社員", speakerVi: "Nhân viên trẻ", voice: "male" };
const chief: PilotSpeaker = { speakerJa: "主任", speakerVi: "Trưởng nhóm", voice: "female" };
export const J4_W11: Readonly<Record<string, PilotLesson>> = {
  "j4-w11-l01": {
    dialogue: [
      turn(
        junior,
        "主任、申請書のことでかいぜんあんがあります。",
        "しゅにん、しんせいしょのことでかいぜんあんがあります。",
        "Chị ơi, em có đề xuất cải tiến đơn."
      ),
      turn(
        chief,
        "どんなところをかえたいですか。",
        "どんなところをかえたいですか。",
        "Em muốn đổi phần nào?"
      ),
      turn(
        junior,
        "かみからの転記をやめたいです。",
        "かみからのてんきをやめたいです。",
        "Em muốn bỏ chép từ giấy."
      ),
      turn(
        chief,
        "まいにち時間がかかりますね。",
        "まいにちじかんがかかりますね。",
        "Ngày nào cũng tốn thời gian nhỉ."
      ),
      turn(
        junior,
        "はい、きのうも名前をまちがえました。",
        "はい、きのうもなまえをまちがえました。",
        "Dạ, hôm qua em còn ghi sai tên."
      ),
      turn(
        chief,
        "どうすればいいでしょうか。",
        "どうすればいいでしょうか。",
        "Theo em nên làm sao?"
      ),
      turn(
        junior,
        "さいしょからフォームに入力してもらいます。",
        "さいしょからフォームににゅうりょくしてもらいます。",
        "Nhờ mọi người nhập vào biểu mẫu ngay."
      ),
      turn(
        chief,
        "かみがひつような方はどうしますか。",
        "かみがひつようなかたはどうしますか。",
        "Người cần giấy thì sao?"
      ),
      turn(
        junior,
        "入力のあとで印刷できます。",
        "にゅうりょくのあとでいんさつできます。",
        "Nhập xong in được ạ."
      ),
      turn(
        chief,
        "それなら、いちど見せてください。",
        "それなら、いちどみせてください。",
        "Vậy cho chị xem thử nhé."
      )
    ],
    vocabulary: {
      改善: {
        collocationJa: "手順を改善する",
        collocationVi: "cải tiến quy trình",
        exampleJa: "休暇の申請手順を改善したいです。",
        exampleVi: "Tôi muốn cải tiến quy trình xin nghỉ phép."
      },
      申請書: {
        collocationJa: "申請書を提出する",
        collocationVi: "nộp đơn",
        exampleJa: "休暇の申請書をオンラインで提出します。",
        exampleVi: "Tôi nộp đơn nghỉ phép trực tuyến."
      },
      転記: {
        collocationJa: "転記を省く",
        collocationVi: "bỏ bước chép lại",
        exampleJa: "休暇の申請では名前の転記を省きます。",
        exampleVi: "Khi đăng ký nghỉ phép tôi bỏ bước chép tên."
      },
      入力ミス: {
        collocationJa: "入力ミスを防ぐ",
        collocationVi: "ngăn lỗi nhập",
        exampleJa: "休暇の入力ミスを防ぐために例を載せました。",
        exampleVi: "Tôi thêm ví dụ để tránh nhập sai khi đăng ký nghỉ phép."
      },
      試す: {
        collocationJa: "新しい機能を試す",
        collocationVi: "thử chức năng mới",
        exampleJa: "休暇の申請で新しい機能を試す予定です。",
        exampleVi: "Dự định thử chức năng mới khi đăng ký nghỉ phép."
      },
      効率: {
        collocationJa: "効率を上げる",
        collocationVi: "tăng hiệu suất",
        exampleJa: "休暇の処理の効率を上げる方法を考えます。",
        exampleVi: "Tôi tìm cách xử lý yêu cầu nghỉ phép hiệu quả hơn."
      }
    },
    grammar: {
      "～ようにする": {
        structureJa:
          "動詞辞書形・ない形＋ようにします。毎日の作業で続けたいことを伝えます。「忘れないようにします」は忘れないために努力するという意味です。",
        contrastJa: "確認するようにします。／確認することにしました。",
        contrastVi: "Tập thói quen kiểm và quyết định kiểm.",
        pitfallVi: "Không dùng 確認しますようにします, cần thể từ điển."
      },
      "～たらどうですか": {
        structureJa:
          "動詞た形＋らどうですか。相手の考えを聞きながら一つの方法を提案します。上司には「いかがでしょうか」も使えます。",
        contrastJa: "試したらどうですか。／試したら楽でした。",
        contrastVi: "Đề xuất thử và kể kết quả đã thử.",
        pitfallVi: "Dù dùng た, câu đề nghị hướng tới việc chưa làm."
      }
    },
    productionTasks: [
      {
        promptJa: "受付の待ち時間を短くする提案をはじめてください。",
        promptVi: "Mở lời đề xuất giảm chờ ở quầy.",
        modelJa: "受付の待ち時間について改善案があります。",
        modelVi: "Em có đề xuất về thời gian đợi ở quầy."
      },
      {
        promptJa: "会議の記録を変える提案をしてください。",
        promptVi: "Đề xuất đổi cách ghi họp.",
        modelJa: "議事録の改善案があります。全員で一つのファイルを使いませんか。",
        modelVi: "Em có đề xuất về biên bản. Cùng dùng một tệp nhé?"
      }
    ]
  },
  "j4-w11-l02": {
    dialogue: [
      turn(
        chief,
        "この名前はどうしてにかいかくんですか。",
        "このなまえはどうしてにかいかくんですか。",
        "Sao tên này ghi hai lần?"
      ),
      turn(
        junior,
        "うえは申請書で、したはひかえです。",
        "うえはしんせいしょで、したはひかえです。",
        "Trên là đơn, dưới là bản lưu."
      ),
      turn(
        chief,
        "それで数字もにかいですか。",
        "それですうじもにかいですか。",
        "Thế số cũng hai lần à?"
      ),
      turn(
        junior,
        "はい。入力を一回にしたらどうですか。",
        "はい。にゅうりょくをいっかいにしたらどうですか。",
        "Dạ. Chỉ nhập một lần thì sao?"
      ),
      turn(
        chief,
        "ひかえはどうやってつくりますか。",
        "ひかえはどうやってつくりますか。",
        "Bản lưu tạo sao?"
      ),
      turn(
        junior,
        "同じデータからつくれます。",
        "おなじデータからつくれます。",
        "Tạo từ cùng dữ liệu được ạ."
      ),
      turn(
        chief,
        "あとからなおしたときはどうなりますか。",
        "あとからなおしたときはどうなりますか。",
        "Sau sửa thì sao?"
      ),
      turn(
        junior,
        "ひかえもつくりなおします。",
        "ひかえもつくりなおします。",
        "Tạo lại cả bản lưu."
      ),
      turn(
        chief,
        "では、ひづけもいれましょう。",
        "では、ひづけもいれましょう。",
        "Vậy thêm cả ngày nhé."
      ),
      turn(
        junior,
        "はい、いつのものか分かりますね。",
        "はい、いつのものかわかりますね。",
        "Dạ, thế nhìn ra của ngày nào."
      )
    ],
    vocabulary: {
      改善: {
        collocationJa: "手順を改善する",
        collocationVi: "cải tiến quy trình",
        exampleJa: "改善したい点が二つあります。",
        exampleVi: "Có hai điểm muốn cải tiến."
      },
      申請書: {
        collocationJa: "申請書を提出する",
        collocationVi: "nộp đơn",
        exampleJa: "出張の申請書はどこですか。",
        exampleVi: "Đơn công tác ở đâu?"
      },
      転記: {
        collocationJa: "転記を省く",
        collocationVi: "bỏ bước chép lại",
        exampleJa: "転記は一度で済みます。",
        exampleVi: "Chỉ cần chép lại một lần."
      },
      入力ミス: {
        collocationJa: "入力ミスを防ぐ",
        collocationVi: "ngăn lỗi nhập",
        exampleJa: "金額に入力ミスがありました。",
        exampleVi: "Có lỗi nhập số tiền."
      },
      試す: {
        collocationJa: "新しい機能を試す",
        collocationVi: "thử chức năng mới",
        exampleJa: "別のやり方を試す時間があります。",
        exampleVi: "Còn thời gian thử cách khác."
      },
      効率: {
        collocationJa: "効率を上げる",
        collocationVi: "tăng hiệu suất",
        exampleJa: "仕事の効率が上がりました。",
        exampleVi: "Hiệu suất làm việc đã tăng."
      }
    },
    grammar: {
      "～ようにする": {
        structureJa:
          "動詞辞書形・ない形＋ようにします。毎日の作業で続けたいことを伝えます。「忘れないようにします」は忘れないために努力するという意味です。",
        contrastJa: "確認するようにします。／確認することにしました。",
        contrastVi: "Tập thói quen kiểm và quyết định kiểm.",
        pitfallVi: "Không dùng 確認しますようにします, cần thể từ điển."
      },
      "～たらどうですか": {
        structureJa:
          "動詞た形＋らどうですか。相手の考えを聞きながら一つの方法を提案します。上司には「いかがでしょうか」も使えます。",
        contrastJa: "試したらどうですか。／試したら楽でした。",
        contrastVi: "Đề xuất thử và kể kết quả đã thử.",
        pitfallVi: "Dù dùng た, câu đề nghị hướng tới việc chưa làm."
      }
    },
    productionTasks: [
      {
        promptJa: "朝夕の報告を一回にする提案をしてください。",
        promptVi: "Đề xuất gộp báo cáo sáng chiều.",
        modelJa: "報告を一日一回にしたらどうですか。",
        modelVi: "Mỗi ngày báo cáo một lần thì sao?"
      },
      {
        promptJa: "名前を一覧から選ぶ案を出してください。",
        promptVi: "Đề xuất chọn tên từ danh sách.",
        modelJa: "名前を一覧から選んだらどうですか。",
        modelVi: "Chọn tên từ danh sách thì sao?"
      }
    ]
  },
  "j4-w11-l03": {
    dialogue: [
      turn(
        junior,
        "このフォームには部署の一覧があります。",
        "このフォームにはぶしょのいちらんがあります。",
        "Biểu mẫu có danh sách phòng ban."
      ),
      turn(
        chief,
        "名前をかかなくてもいいんですか。",
        "なまえをかかなくてもいいんですか。",
        "Không phải ghi tên phòng à?"
      ),
      turn(
        junior,
        "はい、えらぶだけです。ミスを減らすことができます。",
        "はい、えらぶだけです。ミスをへらすことができます。",
        "Dạ, chỉ cần chọn. Có thể giảm lỗi."
      ),
      turn(
        chief,
        "にた名前の部署もありますよ。",
        "にたなまえのぶしょもありますよ。",
        "Có phòng tên gần giống nhau đấy."
      ),
      turn(
        junior,
        "では、ばんごうもつけましょうか。",
        "では、ばんごうもつけましょうか。",
        "Vậy thêm cả mã nhé?"
      ),
      turn(
        chief,
        "それならえらびやすいですね。",
        "それならえらびやすいですね。",
        "Thế dễ chọn hơn."
      ),
      turn(
        junior,
        "えらんだあとに確認もできます。",
        "えらんだあとにかくにんもできます。",
        "Chọn xong cũng kiểm lại được."
      ),
      turn(chief, "どこで見ますか。", "どこでみますか。", "Xem ở đâu?"),
      turn(
        junior,
        "送る前にここにでます。",
        "おくるまえにここにでます。",
        "Trước khi gửi hiện ở đây ạ."
      ),
      turn(
        chief,
        "では、そのがめんも使いましょう。",
        "では、そのがめんもつかいましょう。",
        "Vậy dùng cả màn hình đó."
      )
    ],
    vocabulary: {
      改善: {
        collocationJa: "手順を改善する",
        collocationVi: "cải tiến quy trình",
        exampleJa: "小さな改善から始めましょう。",
        exampleVi: "Bắt đầu từ cải tiến nhỏ nhé."
      },
      申請書: {
        collocationJa: "申請書を提出する",
        collocationVi: "nộp đơn",
        exampleJa: "申請書に時間を記入します。",
        exampleVi: "Tôi điền giờ vào đơn."
      },
      転記: {
        collocationJa: "転記を省く",
        collocationVi: "bỏ bước chép lại",
        exampleJa: "転記の回数を減らします。",
        exampleVi: "Tôi giảm số lần chép lại."
      },
      入力ミス: {
        collocationJa: "入力ミスを防ぐ",
        collocationVi: "ngăn lỗi nhập",
        exampleJa: "入力ミスが半分になりました。",
        exampleVi: "Lỗi nhập giảm còn một nửa."
      },
      試す: {
        collocationJa: "新しい機能を試す",
        collocationVi: "thử chức năng mới",
        exampleJa: "試す前に説明を読みます。",
        exampleVi: "Tôi đọc hướng dẫn trước khi thử."
      },
      効率: {
        collocationJa: "効率を上げる",
        collocationVi: "tăng hiệu suất",
        exampleJa: "効率のいい順番を教えてください。",
        exampleVi: "Xin chỉ thứ tự hiệu quả."
      }
    },
    grammar: {
      "～ようにする": {
        structureJa:
          "動詞辞書形・ない形＋ようにします。毎日の作業で続けたいことを伝えます。「忘れないようにします」は忘れないために努力するという意味です。",
        contrastJa: "確認するようにします。／確認することにしました。",
        contrastVi: "Tập thói quen kiểm và quyết định kiểm.",
        pitfallVi: "Không dùng 確認しますようにします, cần thể từ điển."
      },
      "～たらどうですか": {
        structureJa:
          "動詞た形＋らどうですか。相手の考えを聞きながら一つの方法を提案します。上司には「いかがでしょうか」も使えます。",
        contrastJa: "試したらどうですか。／試したら楽でした。",
        contrastVi: "Đề xuất thử và kể kết quả đã thử.",
        pitfallVi: "Dù dùng た, câu đề nghị hướng tới việc chưa làm."
      }
    },
    productionTasks: [
      {
        promptJa: "自動計算の利点を一つ伝えてください。",
        promptVi: "Nêu một lợi ích tự tính.",
        modelJa: "自動計算で計算ミスを減らすことができます。",
        modelVi: "Tính tự động giúp giảm lỗi tính."
      },
      {
        promptJa: "入力例で質問が減ると説明してください。",
        promptVi: "Giải thích ví dụ giúp giảm câu hỏi.",
        modelJa: "例を載せると質問を減らすことができます。",
        modelVi: "Đăng ví dụ có thể giảm câu hỏi."
      }
    ]
  },
  "j4-w11-l04": {
    dialogue: [
      turn(
        chief,
        "いきなり会社ぜんたいで使うのはしんぱいです。",
        "いきなりかいしゃぜんたいでつかうのはしんぱいです。",
        "Dùng ngay toàn công ty thì chị lo."
      ),
      turn(
        junior,
        "では、営業部だけではじめませんか。",
        "では、えいぎょうぶだけではじめませんか。",
        "Vậy bắt đầu riêng phòng kinh doanh nhé?"
      ),
      turn(chief, "どのくらい試しますか。", "どのくらいためしますか。", "Thử bao lâu?"),
      turn(
        junior,
        "まずいっしゅうかん試しましょう。",
        "まずいっしゅうかんためしましょう。",
        "Trước hết thử một tuần nhé."
      ),
      turn(
        chief,
        "来週のげつようからですか。",
        "らいしゅうのげつようからですか。",
        "Từ thứ hai tuần sau à?"
      ),
      turn(
        junior,
        "はい、朝に私が説明します。",
        "はい、あさにわたしがせつめいします。",
        "Dạ, sáng em hướng dẫn."
      ),
      turn(
        chief,
        "これまでの申請書はどうしますか。",
        "これまでのしんせいしょはどうしますか。",
        "Đơn cũ xử lý sao?"
      ),
      turn(
        junior,
        "まえのぶんはそのまま残します。",
        "まえのぶんはそのままのこします。",
        "Phần cũ cứ giữ nguyên."
      ),
      turn(
        chief,
        "こまったときはだれに聞けばいいですか。",
        "こまったときはだれにきけばいいですか。",
        "Gặp khó hỏi ai?"
      ),
      turn(junior, "私がまどぐちになります。", "わたしがまどぐちになります。", "Em làm đầu mối ạ.")
    ],
    vocabulary: {
      改善: {
        collocationJa: "手順を改善する",
        collocationVi: "cải tiến quy trình",
        exampleJa: "改善の効果を調べます。",
        exampleVi: "Tôi kiểm hiệu quả cải tiến."
      },
      申請書: {
        collocationJa: "申請書を提出する",
        collocationVi: "nộp đơn",
        exampleJa: "交通費の申請書を印刷しました。",
        exampleVi: "Tôi đã in đơn chi phí đi lại."
      },
      転記: {
        collocationJa: "転記を省く",
        collocationVi: "bỏ bước chép lại",
        exampleJa: "領収書から金額を転記します。",
        exampleVi: "Tôi chép số tiền từ biên lai."
      },
      入力ミス: {
        collocationJa: "入力ミスを防ぐ",
        collocationVi: "ngăn lỗi nhập",
        exampleJa: "入力ミスを見つけましたか。",
        exampleVi: "Đã thấy lỗi nhập chưa?"
      },
      試す: {
        collocationJa: "新しい機能を試す",
        collocationVi: "thử chức năng mới",
        exampleJa: "まず私が試すことになりました。",
        exampleVi: "Tôi được giao thử trước."
      },
      効率: {
        collocationJa: "効率を上げる",
        collocationVi: "tăng hiệu suất",
        exampleJa: "電車のほうが効率的です。",
        exampleVi: "Đi tàu hiệu quả hơn."
      }
    },
    grammar: {
      "～ようにする": {
        structureJa:
          "動詞辞書形・ない形＋ようにします。毎日の作業で続けたいことを伝えます。「忘れないようにします」は忘れないために努力するという意味です。",
        contrastJa: "確認するようにします。／確認することにしました。",
        contrastVi: "Tập thói quen kiểm và quyết định kiểm.",
        pitfallVi: "Không dùng 確認しますようにします, cần thể từ điển."
      },
      "～たらどうですか": {
        structureJa:
          "動詞た形＋らどうですか。相手の考えを聞きながら一つの方法を提案します。上司には「いかがでしょうか」も使えます。",
        contrastJa: "試したらどうですか。／試したら楽でした。",
        contrastVi: "Đề xuất thử và kể kết quả đã thử.",
        pitfallVi: "Dù dùng た, câu đề nghị hướng tới việc chưa làm."
      }
    },
    productionTasks: [
      {
        promptJa: "二日間だけ新しい手順を試す提案をしてください。",
        promptVi: "Đề xuất thử quy trình mới hai ngày.",
        modelJa: "まず二日間だけ新しい手順を試しましょう。",
        modelVi: "Trước tiên thử quy trình mới hai ngày nhé."
      },
      {
        promptJa: "試す部署と期間を決めてください。",
        promptVi: "Chọn phòng và thời gian thử.",
        modelJa: "来月、経理部で一週間試しませんか。",
        modelVi: "Tháng sau thử một tuần ở phòng kế toán nhé?"
      }
    ]
  },
  "j4-w11-l05": {
    dialogue: [
      turn(
        chief,
        "フォームのほうが早いですか。",
        "フォームのほうがはやいですか。",
        "Dùng biểu mẫu nhanh hơn không?"
      ),
      turn(junior, "まだはっきり分かりません。", "まだはっきりわかりません。", "Vẫn chưa rõ ạ."),
      turn(chief, "このままつづけますか。", "このままつづけますか。", "Tiếp tục thế này chứ?"),
      turn(
        junior,
        "結果を比べてからきめます。",
        "けっかをくらべてからきめます。",
        "So sánh kết quả xong em sẽ quyết định."
      ),
      turn(chief, "なにとくらべますか。", "なにとくらべますか。", "So với gì?"),
      turn(
        junior,
        "せんしゅうのかみの申請書です。",
        "せんしゅうのかみのしんせいしょです。",
        "Với đơn giấy tuần trước."
      ),
      turn(chief, "時間だけでいいですか。", "じかんだけでいいですか。", "Chỉ thời gian thôi à?"),
      turn(
        junior,
        "いいえ、入力ミスもかぞえます。",
        "いいえ、にゅうりょくミスもかぞえます。",
        "Không, em đếm cả lỗi nhập."
      ),
      turn(
        chief,
        "では、きんように報告してください。",
        "では、きんようにほうこくしてください。",
        "Vậy thứ sáu báo chị nhé."
      ),
      turn(
        junior,
        "はい、ふたつの数字をならべて見せます。",
        "はい、ふたつのすうじをならべてみせます。",
        "Dạ, em trình hai số cạnh nhau."
      )
    ],
    vocabulary: {
      改善: {
        collocationJa: "手順を改善する",
        collocationVi: "cải tiến quy trình",
        exampleJa: "画面を改善しました。",
        exampleVi: "Đã cải tiến màn hình."
      },
      申請書: {
        collocationJa: "申請書を提出する",
        collocationVi: "nộp đơn",
        exampleJa: "申請書を一枚ください。",
        exampleVi: "Cho tôi một tờ đơn."
      },
      転記: {
        collocationJa: "転記を省く",
        collocationVi: "bỏ bước chép lại",
        exampleJa: "品名の転記に時間がかかります。",
        exampleVi: "Chép tên hàng mất thời gian."
      },
      入力ミス: {
        collocationJa: "入力ミスを防ぐ",
        collocationVi: "ngăn lỗi nhập",
        exampleJa: "入力ミスはどの欄ですか。",
        exampleVi: "Lỗi nhập ở ô nào?"
      },
      試す: {
        collocationJa: "新しい機能を試す",
        collocationVi: "thử chức năng mới",
        exampleJa: "新しい表を試す人を募集します。",
        exampleVi: "Tôi tìm người thử bảng mới."
      },
      効率: {
        collocationJa: "効率を上げる",
        collocationVi: "tăng hiệu suất",
        exampleJa: "作業効率を比べています。",
        exampleVi: "Tôi đang so hiệu suất làm việc."
      }
    },
    grammar: {
      "～ようにする": {
        structureJa:
          "動詞辞書形・ない形＋ようにします。毎日の作業で続けたいことを伝えます。「忘れないようにします」は忘れないために努力するという意味です。",
        contrastJa: "確認するようにします。／確認することにしました。",
        contrastVi: "Tập thói quen kiểm và quyết định kiểm.",
        pitfallVi: "Không dùng 確認しますようにします, cần thể từ điển."
      },
      "～たらどうですか": {
        structureJa:
          "動詞た形＋らどうですか。相手の考えを聞きながら一つの方法を提案します。上司には「いかがでしょうか」も使えます。",
        contrastJa: "試したらどうですか。／試したら楽でした。",
        contrastVi: "Đề xuất thử và kể kết quả đã thử.",
        pitfallVi: "Dù dùng た, câu đề nghị hướng tới việc chưa làm."
      }
    },
    productionTasks: [
      {
        promptJa: "費用を比較してから選ぶと伝えてください。",
        promptVi: "Nói sẽ chọn sau khi so chi phí.",
        modelJa: "費用を比べてから選びます。",
        modelVi: "Em so chi phí rồi chọn."
      },
      {
        promptJa: "感想を聞いてから継続を決めると話してください。",
        promptVi: "Nêu sẽ hỏi cảm nhận rồi quyết định tiếp tục.",
        modelJa: "みんなの感想を聞いてから続けるか決めます。",
        modelVi: "Em hỏi cảm nhận rồi quyết định có tiếp tục không."
      }
    ]
  },
  "j4-w11-review": {
    dialogue: [
      turn(
        junior,
        "主任、転記のミスがまたありました。",
        "しゅにん、てんきのミスがまたありました。",
        "Chị ơi, lại có lỗi chép."
      ),
      turn(chief, "きょうはどこですか。", "きょうはどこですか。", "Hôm nay chỗ nào?"),
      turn(
        junior,
        "ひづけです。ひとつあんがあります。",
        "ひづけです。ひとつあんがあります。",
        "Ngày tháng ạ. Em có đề xuất."
      ),
      turn(chief, "きかせてください。", "きかせてください。", "Em nói đi."),
      turn(
        junior,
        "カレンダーからえらぶようにしたらどうですか。",
        "カレンダーからえらぶようにしたらどうですか。",
        "Đặt chế độ chọn từ lịch thì sao?"
      ),
      turn(
        chief,
        "それならいちどの入力ですみますね。",
        "それならいちどのにゅうりょくですみますね。",
        "Vậy chỉ nhập một lần nhỉ."
      ),
      turn(junior, "はい、ミスもへらせます。", "はい、ミスもへらせます。", "Dạ, cũng giảm lỗi."),
      turn(
        chief,
        "では、いっしゅうかんだけやってみましょう。",
        "では、いっしゅうかんだけやってみましょう。",
        "Vậy thử một tuần thôi nhé."
      ),
      turn(
        junior,
        "そのあとでまえの結果と比べます。",
        "そのあとでまえのけっかとくらべます。",
        "Sau đó em so với kết quả trước."
      ),
      turn(
        chief,
        "はい、それからきめましょう。",
        "はい、それからきめましょう。",
        "Ừ, rồi mình quyết định."
      )
    ],
    vocabulary: {
      改善: {
        collocationJa: "手順を改善する",
        collocationVi: "cải tiến quy trình",
        exampleJa: "改善案に賛成です。",
        exampleVi: "Tôi đồng ý đề xuất cải tiến."
      },
      申請書: {
        collocationJa: "申請書を提出する",
        collocationVi: "nộp đơn",
        exampleJa: "研修の申請書が届きました。",
        exampleVi: "Đã nhận đơn tập huấn."
      },
      転記: {
        collocationJa: "転記を省く",
        collocationVi: "bỏ bước chép lại",
        exampleJa: "名簿への転記は不要です。",
        exampleVi: "Không cần chép sang danh sách."
      },
      入力ミス: {
        collocationJa: "入力ミスを防ぐ",
        collocationVi: "ngăn lỗi nhập",
        exampleJa: "入力ミスがないか確認します。",
        exampleVi: "Tôi kiểm xem có lỗi nhập không."
      },
      試す: {
        collocationJa: "新しい機能を試す",
        collocationVi: "thử chức năng mới",
        exampleJa: "全員で試すのは来週です。",
        exampleVi: "Tuần sau cả nhóm thử."
      },
      効率: {
        collocationJa: "効率を上げる",
        collocationVi: "tăng hiệu suất",
        exampleJa: "この方法なら効率が上がります。",
        exampleVi: "Cách này sẽ tăng hiệu suất."
      }
    },
    grammar: {
      "～ようにする": {
        structureJa:
          "動詞辞書形・ない形＋ようにします。毎日の作業で続けたいことを伝えます。「忘れないようにします」は忘れないために努力するという意味です。",
        contrastJa: "確認するようにします。／確認することにしました。",
        contrastVi: "Tập thói quen kiểm và quyết định kiểm.",
        pitfallVi: "Không dùng 確認しますようにします, cần thể từ điển."
      },
      "～たらどうですか": {
        structureJa:
          "動詞た形＋らどうですか。相手の考えを聞きながら一つの方法を提案します。上司には「いかがでしょうか」も使えます。",
        contrastJa: "試したらどうですか。／試したら楽でした。",
        contrastVi: "Đề xuất thử và kể kết quả đã thử.",
        pitfallVi: "Dù dùng た, câu đề nghị hướng tới việc chưa làm."
      }
    },
    productionTasks: [
      {
        promptJa: "日付の転記を減らす案と効果を述べてください。",
        promptVi: "Đề xuất giảm chép ngày và nêu hiệu quả.",
        modelJa: "日付を自動で入れたらどうですか。転記の手間が減ります。",
        modelVi: "Tự điền ngày thì sao? Sẽ đỡ chép."
      },
      {
        promptJa: "試す期間と比較する項目を伝えてください。",
        promptVi: "Nêu thời gian thử và mục so sánh.",
        modelJa: "一週間試して、作業時間を比べます。",
        modelVi: "Em thử một tuần rồi so thời gian làm."
      }
    ]
  },
  "j4-w11-checkpoint": {
    dialogue: [
      turn(
        chief,
        "かみの申請書はどこまで入力しましたか。",
        "かみのしんせいしょはどこまでにゅうりょくしましたか。",
        "Nhập đơn giấy tới đâu rồi?"
      ),
      turn(
        junior,
        "まだ七割です。にかいも同じ数字をうっています。",
        "まだななわりです。にかいもおなじすうじをうっています。",
        "Mới 70%. Em gõ cùng số hai lần."
      ),
      turn(
        chief,
        "もっと早くできませんか。",
        "もっとはやくできませんか。",
        "Làm nhanh hơn được không?"
      ),
      turn(
        junior,
        "入力をいっかいにして、データを共有するのはどうですか。",
        "にゅうりょくをいっかいにして、データをきょうゆうするのはどうですか。",
        "Nhập một lần rồi chia sẻ dữ liệu thì sao?"
      ),
      turn(chief, "だれが見られますか。", "だれがみられますか。", "Ai xem được?"),
      turn(
        junior,
        "担当だけです。転記のミスもへります。",
        "たんとうだけです。てんきのミスもへります。",
        "Chỉ người phụ trách. Lỗi chép cũng giảm."
      ),
      turn(
        chief,
        "では、来週から試してください。",
        "では、らいしゅうからためしてください。",
        "Vậy thử từ tuần sau nhé."
      ),
      turn(
        junior,
        "いっしゅうかんでよろしいですか。",
        "いっしゅうかんでよろしいですか。",
        "Một tuần được không ạ?"
      ),
      turn(
        chief,
        "はい、時間とミスのかずを見たいです。",
        "はい、じかんとミスのかずをみたいです。",
        "Ừ, chị muốn xem thời gian và số lỗi."
      ),
      turn(
        junior,
        "では、こんしゅうの数字と比べてから報告します。",
        "では、こんしゅうのすうじとくらべてからほうこくします。",
        "Vậy em so với số tuần này rồi báo."
      )
    ],
    vocabulary: {
      改善: {
        collocationJa: "手順を改善する",
        collocationVi: "cải tiến quy trình",
        exampleJa: "改善の結果を発表します。",
        exampleVi: "Tôi trình bày kết quả cải tiến."
      },
      申請書: {
        collocationJa: "申請書を提出する",
        collocationVi: "nộp đơn",
        exampleJa: "申請書の住所を直しました。",
        exampleVi: "Tôi sửa địa chỉ trên đơn."
      },
      転記: {
        collocationJa: "転記を省く",
        collocationVi: "bỏ bước chép lại",
        exampleJa: "転記の後で見直してください。",
        exampleVi: "Chép xong hãy soát lại."
      },
      入力ミス: {
        collocationJa: "入力ミスを防ぐ",
        collocationVi: "ngăn lỗi nhập",
        exampleJa: "入力ミスの原因は何ですか。",
        exampleVi: "Lý do nhập sai là gì?"
      },
      試す: {
        collocationJa: "新しい機能を試す",
        collocationVi: "thử chức năng mới",
        exampleJa: "一週間試す予定です。",
        exampleVi: "Dự định thử một tuần."
      },
      効率: {
        collocationJa: "効率を上げる",
        collocationVi: "tăng hiệu suất",
        exampleJa: "効率だけで決めないでください。",
        exampleVi: "Đừng chỉ dựa vào hiệu suất để quyết định."
      }
    },
    grammar: {
      "～ようにする": {
        structureJa:
          "動詞辞書形・ない形＋ようにします。毎日の作業で続けたいことを伝えます。「忘れないようにします」は忘れないために努力するという意味です。",
        contrastJa: "確認するようにします。／確認することにしました。",
        contrastVi: "Tập thói quen kiểm và quyết định kiểm.",
        pitfallVi: "Không dùng 確認しますようにします, cần thể từ điển."
      },
      "～たらどうですか": {
        structureJa:
          "動詞た形＋らどうですか。相手の考えを聞きながら一つの方法を提案します。上司には「いかがでしょうか」も使えます。",
        contrastJa: "試したらどうですか。／試したら楽でした。",
        contrastVi: "Đề xuất thử và kể kết quả đã thử.",
        pitfallVi: "Dù dùng た, câu đề nghị hướng tới việc chưa làm."
      }
    },
    productionTasks: [
      {
        promptJa: "入力ミスの原因と対策を提案してください。",
        promptVi: "Nêu nguyên nhân lỗi nhập và giải pháp.",
        modelJa: "転記でミスが出ます。元のデータを使ったらどうですか。",
        modelVi: "Chép lại dễ sai. Dùng dữ liệu gốc thì sao?"
      },
      {
        promptJa: "小さく試してから広げる条件を伝えてください。",
        promptVi: "Nêu điều kiện mở rộng sau khi thử nhỏ.",
        modelJa: "一つの班で試して、効果があれば全員で使います。",
        modelVi: "Thử một nhóm, hiệu quả thì tất cả cùng dùng."
      }
    ]
  }
};
