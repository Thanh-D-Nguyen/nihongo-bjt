import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";
const junior: PilotSpeaker = { speakerJa: "若手社員", speakerVi: "Nhân viên trẻ", voice: "male" };
const chief: PilotSpeaker = { speakerJa: "主任", speakerVi: "Trưởng nhóm", voice: "female" };
export const J4_W02: Readonly<Record<string, PilotLesson>> = {
  "j4-w02-l01": {
    dialogue: [
      turn(
        junior,
        "主任、リストがふたつあります。",
        "しゅにん、リストがふたつあります。",
        "Chị ơi, có hai danh sách."
      ),
      turn(chief, "いろはどうですか。", "いろはどうですか。", "Màu gì thế?"),
      turn(
        junior,
        "あおとあかです。さいしんばんを使えばいいですか。",
        "あおとあかです。さいしんばんをつかえばいいですか。",
        "Xanh và đỏ. Dùng bản mới nhất ạ?"
      ),
      turn(chief, "はい、あおいほうです。", "はい、あおいほうです。", "Ừ, bản xanh."),
      turn(
        junior,
        "あかいほうはふるいんですね。",
        "あかいほうはふるいんですね。",
        "Bản đỏ cũ rồi nhỉ."
      ),
      turn(
        chief,
        "ええ、前の会議のものです。",
        "ええ、まえのかいぎのものです。",
        "Ừ, của buổi họp trước."
      ),
      turn(
        junior,
        "あおいほうに名前をたしますか。",
        "あおいほうになまえをたしますか。",
        "Em thêm tên vào bản xanh nhé?"
      ),
      turn(
        chief,
        "はい、山田商事の方です。",
        "はい、やまだしょうじのかたです。",
        "Ừ, người bên Yamada."
      ),
      turn(
        junior,
        "電話も確認しますね。",
        "でんわもかくにんしますね。",
        "Em kiểm tra cả số điện thoại nhé."
      ),
      turn(
        chief,
        "では、こうしんをおねがいします。",
        "では、こうしんをおねがいします。",
        "Vậy nhờ em cập nhật."
      )
    ],
    vocabulary: {
      最新版: {
        collocationJa: "最新版を開く",
        collocationVi: "mở bản mới nhất",
        exampleJa: "顧客名簿の最新版を開いてください。",
        exampleVi: "Hãy mở bản mới nhất của danh bạ khách."
      },
      形式: {
        collocationJa: "形式を指定する",
        collocationVi: "chỉ định định dạng",
        exampleJa: "顧客名簿の形式は主任が指定します。",
        exampleVi: "Trưởng nhóm chọn định dạng cho danh bạ khách."
      },
      部数: {
        collocationJa: "部数を減らす",
        collocationVi: "giảm số bản",
        exampleJa: "顧客名簿の印刷部数を減らしました。",
        exampleVi: "Đã giảm số bản in danh bạ khách."
      },
      期限: {
        collocationJa: "期限を延ばす",
        collocationVi: "gia hạn",
        exampleJa: "顧客名簿の提出期限を一日延ばせますか。",
        exampleVi: "Gia hạn nộp danh bạ khách một ngày được không?"
      },
      更新: {
        collocationJa: "情報を更新する",
        collocationVi: "cập nhật thông tin",
        exampleJa: "顧客名簿を毎週月曜に更新します。",
        exampleVi: "Tôi cập nhật danh bạ khách mỗi thứ hai."
      },
      共有: {
        collocationJa: "共有を止める",
        collocationVi: "ngừng chia sẻ",
        exampleJa: "会議が終わったら顧客名簿の共有を止めます。",
        exampleVi: "Họp xong tôi ngừng chia sẻ danh bạ khách."
      }
    },
    grammar: {
      "～ばいいですか": {
        structureJa:
          "動詞のば形＋いいですか。選び方や手順を相手に聞きます。使う→使えば、見る→見れば、する→すれば。",
        contrastJa: "どれを使えばいいですか。／これを使ってもいいですか。",
        contrastVi: "Hỏi nên chọn gì và xin phép dùng.",
        pitfallVi: "使う chuyển thành 使えば, tránh 使うば。"
      },
      "～ということですか": {
        structureJa:
          "普通形＋ということですか。指示を自分の言葉で確かめます。名詞なら「期限は金曜ということですか」。",
        contrastJa: "印刷するということですか。／印刷しましょうか。",
        contrastVi: "Xác nhận chỉ thị và đề nghị làm.",
        pitfallVi: "Không dùng します trước ということですか。"
      }
    },
    productionTasks: [
      {
        promptJa: "地図が三枚あります。どれを持つか聞いてください。",
        promptVi: "Có ba bản đồ, hỏi nên mang bản nào.",
        modelJa: "どの地図を持っていけばいいですか。",
        modelVi: "Nên mang bản đồ nào ạ?"
      },
      {
        promptJa: "ふるい手順書もあります。使う版を確かめてください。",
        promptVi: "Có cả hướng dẫn cũ, hỏi dùng bản nào.",
        modelJa: "手順書は最新版を使えばいいですか。",
        modelVi: "Dùng hướng dẫn mới nhất ạ?"
      }
    ]
  },
  "j4-w02-l02": {
    dialogue: [
      turn(
        chief,
        "会議のリストはよむだけですよ。",
        "かいぎのリストはよむだけですよ。",
        "Danh sách họp chỉ để đọc nhé."
      ),
      turn(
        junior,
        "ピーディーエフでほぞんするということですか。",
        "ピーディーエフでほぞんするということですか。",
        "Ý chị là lưu dạng PDF ạ?"
      ),
      turn(chief, "はい、そうです。", "はい、そうです。", "Đúng rồi."),
      turn(
        junior,
        "こうしんするファイルはどうしますか。",
        "こうしんするファイルはどうしますか。",
        "Còn tệp dùng để cập nhật?"
      ),
      turn(chief, "もとのままにしてください。", "もとのままにしてください。", "Giữ nguyên nhé."),
      turn(
        junior,
        "では、コピーをつくります。",
        "では、コピーをつくります。",
        "Em sẽ tạo bản sao."
      ),
      turn(
        chief,
        "名前に会議といれてください。",
        "なまえにかいぎといれてください。",
        "Thêm chữ họp vào tên nhé."
      ),
      turn(
        junior,
        "会議のあとに今日のひづけですね。",
        "かいぎのあとにきょうのひづけですね。",
        "Sau chữ họp là ngày hôm nay nhỉ."
      ),
      turn(
        chief,
        "ええ、それなら分かりやすいです。",
        "ええ、それならわかりやすいです。",
        "Ừ, thế dễ nhận ra."
      ),
      turn(
        junior,
        "では、そのけいしきでほぞんします。",
        "では、そのけいしきでほぞんします。",
        "Em lưu định dạng đó ạ."
      )
    ],
    vocabulary: {
      最新版: {
        collocationJa: "最新版を開く",
        collocationVi: "mở bản mới nhất",
        exampleJa: "価格表の最新版を開いてください。",
        exampleVi: "Hãy mở bản mới nhất của bảng giá."
      },
      形式: {
        collocationJa: "形式を指定する",
        collocationVi: "chỉ định định dạng",
        exampleJa: "価格表の形式は主任が指定します。",
        exampleVi: "Trưởng nhóm chọn định dạng cho bảng giá."
      },
      部数: {
        collocationJa: "部数を減らす",
        collocationVi: "giảm số bản",
        exampleJa: "価格表の印刷部数を減らしました。",
        exampleVi: "Đã giảm số bản in bảng giá."
      },
      期限: {
        collocationJa: "期限を延ばす",
        collocationVi: "gia hạn",
        exampleJa: "価格表の提出期限を一日延ばせますか。",
        exampleVi: "Gia hạn nộp bảng giá một ngày được không?"
      },
      更新: {
        collocationJa: "情報を更新する",
        collocationVi: "cập nhật thông tin",
        exampleJa: "価格表を毎週月曜に更新します。",
        exampleVi: "Tôi cập nhật bảng giá mỗi thứ hai."
      },
      共有: {
        collocationJa: "共有を止める",
        collocationVi: "ngừng chia sẻ",
        exampleJa: "会議が終わったら価格表の共有を止めます。",
        exampleVi: "Họp xong tôi ngừng chia sẻ bảng giá."
      }
    },
    grammar: {
      "～ばいいですか": {
        structureJa:
          "動詞のば形＋いいですか。選び方や手順を相手に聞きます。使う→使えば、見る→見れば、する→すれば。",
        contrastJa: "どれを使えばいいですか。／これを使ってもいいですか。",
        contrastVi: "Hỏi nên chọn gì và xin phép dùng.",
        pitfallVi: "使う chuyển thành 使えば, tránh 使うば。"
      },
      "～ということですか": {
        structureJa:
          "普通形＋ということですか。指示を自分の言葉で確かめます。名詞なら「期限は金曜ということですか」。",
        contrastJa: "印刷するということですか。／印刷しましょうか。",
        contrastVi: "Xác nhận chỉ thị và đề nghị làm.",
        pitfallVi: "Không dùng します trước ということですか。"
      }
    },
    productionTasks: [
      {
        promptJa: "写真を別に送る指示を確認してください。",
        promptVi: "Xác nhận yêu cầu gửi ảnh riêng.",
        modelJa: "写真だけ別に送るということですか。",
        modelVi: "Tức là chỉ gửi ảnh riêng ạ?"
      },
      {
        promptJa: "申請書の保存形式を聞き返してください。",
        promptVi: "Hỏi lại định dạng lưu đơn.",
        modelJa: "申請書もPDFで保存するということですか。",
        modelVi: "Đơn cũng lưu dạng PDF ạ?"
      }
    ]
  },
  "j4-w02-l03": {
    dialogue: [
      turn(
        junior,
        "会議の資料ですが、なんぶ印刷しますか。",
        "かいぎのしりょうですが、なんぶいんさつしますか。",
        "Tài liệu họp in mấy bản ạ?"
      ),
      turn(chief, "さんぶおねがいします。", "さんぶおねがいします。", "Ba bản nhé."),
      turn(
        junior,
        "主任のぶんもはいっていますか。",
        "しゅにんのぶんもはいっていますか。",
        "Có tính cả chị chưa?"
      ),
      turn(
        chief,
        "はい、私と田中さんとホアンさんです。",
        "はい、わたしとたなかさんとホアンさんです。",
        "Có chị, Tanaka và em."
      ),
      turn(junior, "よびもいりますか。", "よびもいりますか。", "Cần bản dự phòng không?"),
      turn(
        chief,
        "いいえ、名前があるので、よびはなしです。",
        "いいえ、なまえがあるので、よびはなしです。",
        "Không, có tên khách nên khỏi in dư."
      ),
      turn(
        junior,
        "かみはこのしろいのでいいですか。",
        "かみはこのしろいのでいいですか。",
        "Dùng giấy trắng này ạ?"
      ),
      turn(
        chief,
        "ええ、かたがわだけにしてください。",
        "ええ、かたがわだけにしてください。",
        "Ừ, chỉ in một mặt."
      ),
      turn(
        junior,
        "では、さんぶだけ印刷します。",
        "では、さんぶだけいんさつします。",
        "Em chỉ in ba bản."
      ),
      turn(
        chief,
        "おわったら、私にください。",
        "おわったら、わたしにください。",
        "Xong đưa chị nhé."
      )
    ],
    vocabulary: {
      最新版: {
        collocationJa: "最新版を開く",
        collocationVi: "mở bản mới nhất",
        exampleJa: "座席表の最新版を開いてください。",
        exampleVi: "Hãy mở bản mới nhất của sơ đồ chỗ ngồi."
      },
      形式: {
        collocationJa: "形式を指定する",
        collocationVi: "chỉ định định dạng",
        exampleJa: "座席表の形式は主任が指定します。",
        exampleVi: "Trưởng nhóm chọn định dạng cho sơ đồ chỗ ngồi."
      },
      部数: {
        collocationJa: "部数を減らす",
        collocationVi: "giảm số bản",
        exampleJa: "座席表の印刷部数を減らしました。",
        exampleVi: "Đã giảm số bản in sơ đồ chỗ ngồi."
      },
      期限: {
        collocationJa: "期限を延ばす",
        collocationVi: "gia hạn",
        exampleJa: "座席表の提出期限を一日延ばせますか。",
        exampleVi: "Gia hạn nộp sơ đồ chỗ ngồi một ngày được không?"
      },
      更新: {
        collocationJa: "情報を更新する",
        collocationVi: "cập nhật thông tin",
        exampleJa: "座席表を毎週月曜に更新します。",
        exampleVi: "Tôi cập nhật sơ đồ chỗ ngồi mỗi thứ hai."
      },
      共有: {
        collocationJa: "共有を止める",
        collocationVi: "ngừng chia sẻ",
        exampleJa: "会議が終わったら座席表の共有を止めます。",
        exampleVi: "Họp xong tôi ngừng chia sẻ sơ đồ chỗ ngồi."
      }
    },
    grammar: {
      "～ばいいですか": {
        structureJa:
          "動詞のば形＋いいですか。選び方や手順を相手に聞きます。使う→使えば、見る→見れば、する→すれば。",
        contrastJa: "どれを使えばいいですか。／これを使ってもいいですか。",
        contrastVi: "Hỏi nên chọn gì và xin phép dùng.",
        pitfallVi: "使う chuyển thành 使えば, tránh 使うば。"
      },
      "～ということですか": {
        structureJa:
          "普通形＋ということですか。指示を自分の言葉で確かめます。名詞なら「期限は金曜ということですか」。",
        contrastJa: "印刷するということですか。／印刷しましょうか。",
        contrastVi: "Xác nhận chỉ thị và đề nghị làm.",
        pitfallVi: "Không dùng します trước ということですか。"
      }
    },
    productionTasks: [
      {
        promptJa: "説明会で配る地図の部数を聞いてください。",
        promptVi: "Hỏi số bản đồ phát ở buổi giới thiệu.",
        modelJa: "地図は何部印刷しますか。",
        modelVi: "In mấy bản đồ ạ?"
      },
      {
        promptJa: "予備の封筒をいくつ用意するか相談してください。",
        promptVi: "Hỏi nên chuẩn bị mấy phong bì dự phòng.",
        modelJa: "予備の封筒は何枚用意すればいいですか。",
        modelVi: "Nên chuẩn bị mấy phong bì dự phòng?"
      }
    ]
  },
  "j4-w02-l04": {
    dialogue: [
      turn(
        chief,
        "こうしんはどこまでできましたか。",
        "こうしんはどこまでできましたか。",
        "Cập nhật đến đâu rồi?"
      ),
      turn(
        junior,
        "名前はぜんぶ確認しました。",
        "なまえはぜんぶかくにんしました。",
        "Em đã kiểm tra hết tên."
      ),
      turn(chief, "電話はまだですか。", "でんわはまだですか。", "Số điện thoại thì sao?"),
      turn(
        junior,
        "あとすこしです。きょうじゅうに終わらせます。",
        "あとすこしです。きょうじゅうにおわらせます。",
        "Còn chút nữa. Em sẽ xong trong hôm nay."
      ),
      turn(
        chief,
        "明日の朝にまにあいますね。",
        "あしたのあさにまにあいますね。",
        "Kịp sáng mai nhỉ."
      ),
      turn(
        junior,
        "はい、でもひとつ質問があります。",
        "はい、でもひとつしつもんがあります。",
        "Dạ, nhưng em có một câu hỏi."
      ),
      turn(chief, "どの会社ですか。", "どのかいしゃですか。", "Công ty nào thế?"),
      turn(
        junior,
        "この会社に電話がふたつあります。",
        "このかいしゃにでんわがふたつあります。",
        "Công ty này có hai số."
      ),
      turn(
        chief,
        "上のほうがうけつけです。それをつかってください。",
        "うえのほうがうけつけです。それをつかってください。",
        "Số trên là lễ tân. Dùng số đó nhé."
      ),
      turn(junior, "はい、上のほうにします。", "はい、うえのほうにします。", "Dạ, em chọn số trên.")
    ],
    vocabulary: {
      最新版: {
        collocationJa: "最新版を開く",
        collocationVi: "mở bản mới nhất",
        exampleJa: "当番表の最新版を開いてください。",
        exampleVi: "Hãy mở bản mới nhất của lịch trực."
      },
      形式: {
        collocationJa: "形式を指定する",
        collocationVi: "chỉ định định dạng",
        exampleJa: "当番表の形式は主任が指定します。",
        exampleVi: "Trưởng nhóm chọn định dạng cho lịch trực."
      },
      部数: {
        collocationJa: "部数を減らす",
        collocationVi: "giảm số bản",
        exampleJa: "当番表の印刷部数を減らしました。",
        exampleVi: "Đã giảm số bản in lịch trực."
      },
      期限: {
        collocationJa: "期限を延ばす",
        collocationVi: "gia hạn",
        exampleJa: "当番表の提出期限を一日延ばせますか。",
        exampleVi: "Gia hạn nộp lịch trực một ngày được không?"
      },
      更新: {
        collocationJa: "情報を更新する",
        collocationVi: "cập nhật thông tin",
        exampleJa: "当番表を毎週月曜に更新します。",
        exampleVi: "Tôi cập nhật lịch trực mỗi thứ hai."
      },
      共有: {
        collocationJa: "共有を止める",
        collocationVi: "ngừng chia sẻ",
        exampleJa: "会議が終わったら当番表の共有を止めます。",
        exampleVi: "Họp xong tôi ngừng chia sẻ lịch trực."
      }
    },
    grammar: {
      "～ばいいですか": {
        structureJa:
          "動詞のば形＋いいですか。選び方や手順を相手に聞きます。使う→使えば、見る→見れば、する→すれば。",
        contrastJa: "どれを使えばいいですか。／これを使ってもいいですか。",
        contrastVi: "Hỏi nên chọn gì và xin phép dùng.",
        pitfallVi: "使う chuyển thành 使えば, tránh 使うば。"
      },
      "～ということですか": {
        structureJa:
          "普通形＋ということですか。指示を自分の言葉で確かめます。名詞なら「期限は金曜ということですか」。",
        contrastJa: "印刷するということですか。／印刷しましょうか。",
        contrastVi: "Xác nhận chỉ thị và đề nghị làm.",
        pitfallVi: "Không dùng します trước ということですか。"
      }
    },
    productionTasks: [
      {
        promptJa: "棚卸しを金曜までに終えると約束してください。",
        promptVi: "Hứa kiểm kho xong trước hạn thứ sáu.",
        modelJa: "金曜までに棚卸しを終わらせます。",
        modelVi: "Tôi sẽ kiểm kho xong chậm nhất thứ sáu."
      },
      {
        promptJa: "残りの翻訳をいつ終えるか伝えてください。",
        promptVi: "Báo khi nào dịch xong phần còn lại.",
        modelJa: "残りの翻訳は今日中に終わらせます。",
        modelVi: "Tôi sẽ dịch xong trong hôm nay."
      }
    ]
  },
  "j4-w02-l05": {
    dialogue: [
      turn(
        junior,
        "リストの共有は営業部だけですか。",
        "リストのきょうゆうはえいぎょうぶだけですか。",
        "Chỉ chia sẻ danh sách trong phòng kinh doanh ạ?"
      ),
      turn(
        chief,
        "いいえ、担当だけです。",
        "いいえ、たんとうだけです。",
        "Không, chỉ người phụ trách."
      ),
      turn(
        junior,
        "田中さんと主任ですね。",
        "たなかさんとしゅにんですね。",
        "Anh Tanaka và chị nhỉ."
      ),
      turn(
        chief,
        "ええ、確認はすみましたか。",
        "ええ、かくにんはすみましたか。",
        "Ừ, kiểm tra xong chưa?"
      ),
      turn(
        junior,
        "いま、さいごのページです。終わったら共有します。",
        "いま、さいごのページです。おわったらきょうゆうします。",
        "Em đang ở trang cuối. Xong em chia sẻ."
      ),
      turn(chief, "リンクをおねがいします。", "リンクをおねがいします。", "Gửi đường dẫn nhé."),
      turn(junior, "メールでいいですか。", "メールでいいですか。", "Qua email được không?"),
      turn(
        chief,
        "はい、チャットにはのせないでください。",
        "はい、チャットにはのせないでください。",
        "Ừ, đừng đăng lên nhóm chat."
      ),
      turn(
        junior,
        "では、メールでおしらせします。",
        "では、メールでおしらせします。",
        "Vậy em báo qua email."
      ),
      turn(chief, "私もあとで見ますね。", "わたしもあとでみますね。", "Lát chị cũng xem nhé.")
    ],
    vocabulary: {
      最新版: {
        collocationJa: "最新版を開く",
        collocationVi: "mở bản mới nhất",
        exampleJa: "連絡網の最新版を開いてください。",
        exampleVi: "Hãy mở bản mới nhất của danh sách liên lạc."
      },
      形式: {
        collocationJa: "形式を指定する",
        collocationVi: "chỉ định định dạng",
        exampleJa: "連絡網の形式は主任が指定します。",
        exampleVi: "Trưởng nhóm chọn định dạng cho danh sách liên lạc."
      },
      部数: {
        collocationJa: "部数を減らす",
        collocationVi: "giảm số bản",
        exampleJa: "連絡網の印刷部数を減らしました。",
        exampleVi: "Đã giảm số bản in danh sách liên lạc."
      },
      期限: {
        collocationJa: "期限を延ばす",
        collocationVi: "gia hạn",
        exampleJa: "連絡網の提出期限を一日延ばせますか。",
        exampleVi: "Gia hạn nộp danh sách liên lạc một ngày được không?"
      },
      更新: {
        collocationJa: "情報を更新する",
        collocationVi: "cập nhật thông tin",
        exampleJa: "連絡網を毎週月曜に更新します。",
        exampleVi: "Tôi cập nhật danh sách liên lạc mỗi thứ hai."
      },
      共有: {
        collocationJa: "共有を止める",
        collocationVi: "ngừng chia sẻ",
        exampleJa: "会議が終わったら連絡網の共有を止めます。",
        exampleVi: "Họp xong tôi ngừng chia sẻ danh sách liên lạc."
      }
    },
    grammar: {
      "～ばいいですか": {
        structureJa:
          "動詞のば形＋いいですか。選び方や手順を相手に聞きます。使う→使えば、見る→見れば、する→すれば。",
        contrastJa: "どれを使えばいいですか。／これを使ってもいいですか。",
        contrastVi: "Hỏi nên chọn gì và xin phép dùng.",
        pitfallVi: "使う chuyển thành 使えば, tránh 使うば。"
      },
      "～ということですか": {
        structureJa:
          "普通形＋ということですか。指示を自分の言葉で確かめます。名詞なら「期限は金曜ということですか」。",
        contrastJa: "印刷するということですか。／印刷しましょうか。",
        contrastVi: "Xác nhận chỉ thị và đề nghị làm.",
        pitfallVi: "Không dùng します trước ということですか。"
      }
    },
    productionTasks: [
      {
        promptJa: "集計後に結果を知らせると伝えてください。",
        promptVi: "Hứa báo kết quả sau khi tổng hợp.",
        modelJa: "集計が終わったら結果を共有します。",
        modelVi: "Tổng hợp xong tôi chia sẻ kết quả."
      },
      {
        promptJa: "研修後にメモを送ると約束してください。",
        promptVi: "Hứa gửi ghi chú sau tập huấn.",
        modelJa: "研修が終わったらメモを送ります。",
        modelVi: "Học xong tôi gửi ghi chú."
      }
    ]
  },
  "j4-w02-review": {
    dialogue: [
      turn(
        chief,
        "リストの名前にミスがあります。",
        "リストのなまえにミスがあります。",
        "Tên trong danh sách có lỗi."
      ),
      turn(
        junior,
        "あおいファイルをなおせばいいですか。",
        "あおいファイルをなおせばいいですか。",
        "Sửa tệp xanh ạ?"
      ),
      turn(chief, "はい、さいしんばんです。", "はい、さいしんばんです。", "Ừ, bản mới nhất."),
      turn(
        junior,
        "ほぞんはピーディーエフですね。",
        "ほぞんはピーディーエフですね。",
        "Lưu PDF nhỉ."
      ),
      turn(chief, "はい、かみもいります。", "はい、かみもいります。", "Ừ, cần cả bản giấy."),
      turn(junior, "こんどはなんぶですか。", "こんどはなんぶですか。", "Lần này mấy bản ạ?"),
      turn(chief, "私のぶんだけです。", "わたしのぶんだけです。", "Chỉ phần chị."),
      turn(
        junior,
        "きょうじゅうでいいですか。",
        "きょうじゅうでいいですか。",
        "Trong hôm nay được không?"
      ),
      turn(
        chief,
        "ええ、田中さんにもリンクをおねがいします。",
        "ええ、たなかさんにもリンクをおねがいします。",
        "Ừ, gửi cả Tanaka đường dẫn nhé."
      ),
      turn(
        junior,
        "なおしたら担当に共有します。",
        "なおしたらたんとうにきょうゆうします。",
        "Sửa xong em chia sẻ với người phụ trách."
      )
    ],
    vocabulary: {
      最新版: {
        collocationJa: "最新版を開く",
        collocationVi: "mở bản mới nhất",
        exampleJa: "出席簿の最新版を開いてください。",
        exampleVi: "Hãy mở bản mới nhất của sổ điểm danh."
      },
      形式: {
        collocationJa: "形式を指定する",
        collocationVi: "chỉ định định dạng",
        exampleJa: "出席簿の形式は主任が指定します。",
        exampleVi: "Trưởng nhóm chọn định dạng cho sổ điểm danh."
      },
      部数: {
        collocationJa: "部数を減らす",
        collocationVi: "giảm số bản",
        exampleJa: "出席簿の印刷部数を減らしました。",
        exampleVi: "Đã giảm số bản in sổ điểm danh."
      },
      期限: {
        collocationJa: "期限を延ばす",
        collocationVi: "gia hạn",
        exampleJa: "出席簿の提出期限を一日延ばせますか。",
        exampleVi: "Gia hạn nộp sổ điểm danh một ngày được không?"
      },
      更新: {
        collocationJa: "情報を更新する",
        collocationVi: "cập nhật thông tin",
        exampleJa: "出席簿を毎週月曜に更新します。",
        exampleVi: "Tôi cập nhật sổ điểm danh mỗi thứ hai."
      },
      共有: {
        collocationJa: "共有を止める",
        collocationVi: "ngừng chia sẻ",
        exampleJa: "会議が終わったら出席簿の共有を止めます。",
        exampleVi: "Họp xong tôi ngừng chia sẻ sổ điểm danh."
      }
    },
    grammar: {
      "～ばいいですか": {
        structureJa:
          "動詞のば形＋いいですか。選び方や手順を相手に聞きます。使う→使えば、見る→見れば、する→すれば。",
        contrastJa: "どれを使えばいいですか。／これを使ってもいいですか。",
        contrastVi: "Hỏi nên chọn gì và xin phép dùng.",
        pitfallVi: "使う chuyển thành 使えば, tránh 使うば。"
      },
      "～ということですか": {
        structureJa:
          "普通形＋ということですか。指示を自分の言葉で確かめます。名詞なら「期限は金曜ということですか」。",
        contrastJa: "印刷するということですか。／印刷しましょうか。",
        contrastVi: "Xác nhận chỉ thị và đề nghị làm.",
        pitfallVi: "Không dùng します trước ということですか。"
      }
    },
    productionTasks: [
      {
        promptJa: "献立表の版と枚数を確認してください。",
        promptVi: "Hỏi phiên bản và số thực đơn.",
        modelJa: "最新版の献立表を何部印刷すればいいですか。",
        modelVi: "Nên in mấy bản thực đơn mới nhất?"
      },
      {
        promptJa: "議事録をいつどんな形式で配るか伝えてください。",
        promptVi: "Báo thời điểm và định dạng gửi biên bản.",
        modelJa: "今日中に議事録をPDFで共有します。",
        modelVi: "Hôm nay tôi chia sẻ biên bản dạng PDF."
      }
    ]
  },
  "j4-w02-checkpoint": {
    dialogue: [
      turn(
        junior,
        "主任、明日の会議はオンラインですか。",
        "しゅにん、あしたのかいぎはオンラインですか。",
        "Chị ơi, mai họp trực tuyến ạ?"
      ),
      turn(chief, "はい、かみはいりません。", "はい、かみはいりません。", "Ừ, khỏi cần giấy."),
      turn(
        junior,
        "では、印刷はしないということですか。",
        "では、いんさつはしないということですか。",
        "Tức là không in ạ?"
      ),
      turn(
        chief,
        "そうです。かわりにさいしんばんを見せてください。",
        "そうです。かわりにさいしんばんをみせてください。",
        "Đúng. Thay vào đó cho xem bản mới nhất."
      ),
      turn(
        junior,
        "がめんで共有すればいいですか。",
        "がめんできょうゆうすればいいですか。",
        "Em chia sẻ màn hình nhé?"
      ),
      turn(
        chief,
        "はい、電話のところはかくしてください。",
        "はい、でんわのところはかくしてください。",
        "Ừ, che phần số điện thoại nhé."
      ),
      turn(
        junior,
        "名前だけのファイルをつくります。",
        "なまえだけのファイルをつくります。",
        "Em tạo tệp chỉ có tên."
      ),
      turn(
        chief,
        "けいしきはピーディーエフでおねがいします。",
        "けいしきはピーディーエフでおねがいします。",
        "Dạng PDF nhé."
      ),
      turn(
        junior,
        "きょうじゅうにじゅんびして、主任におくります。",
        "きょうじゅうにじゅんびして、しゅにんにおくります。",
        "Hôm nay em chuẩn bị rồi gửi chị."
      ),
      turn(
        chief,
        "では、朝に一緒に確認しましょう。",
        "では、あさにいっしょにかくにんしましょう。",
        "Vậy sáng cùng kiểm tra nhé."
      )
    ],
    vocabulary: {
      最新版: {
        collocationJa: "最新版を開く",
        collocationVi: "mở bản mới nhất",
        exampleJa: "訪問予定表の最新版を開いてください。",
        exampleVi: "Hãy mở bản mới nhất của lịch thăm khách."
      },
      形式: {
        collocationJa: "形式を指定する",
        collocationVi: "chỉ định định dạng",
        exampleJa: "訪問予定表の形式は主任が指定します。",
        exampleVi: "Trưởng nhóm chọn định dạng cho lịch thăm khách."
      },
      部数: {
        collocationJa: "部数を減らす",
        collocationVi: "giảm số bản",
        exampleJa: "訪問予定表の印刷部数を減らしました。",
        exampleVi: "Đã giảm số bản in lịch thăm khách."
      },
      期限: {
        collocationJa: "期限を延ばす",
        collocationVi: "gia hạn",
        exampleJa: "訪問予定表の提出期限を一日延ばせますか。",
        exampleVi: "Gia hạn nộp lịch thăm khách một ngày được không?"
      },
      更新: {
        collocationJa: "情報を更新する",
        collocationVi: "cập nhật thông tin",
        exampleJa: "訪問予定表を毎週月曜に更新します。",
        exampleVi: "Tôi cập nhật lịch thăm khách mỗi thứ hai."
      },
      共有: {
        collocationJa: "共有を止める",
        collocationVi: "ngừng chia sẻ",
        exampleJa: "会議が終わったら訪問予定表の共有を止めます。",
        exampleVi: "Họp xong tôi ngừng chia sẻ lịch thăm khách."
      }
    },
    grammar: {
      "～ばいいですか": {
        structureJa:
          "動詞のば形＋いいですか。選び方や手順を相手に聞きます。使う→使えば、見る→見れば、する→すれば。",
        contrastJa: "どれを使えばいいですか。／これを使ってもいいですか。",
        contrastVi: "Hỏi nên chọn gì và xin phép dùng.",
        pitfallVi: "使う chuyển thành 使えば, tránh 使うば。"
      },
      "～ということですか": {
        structureJa:
          "普通形＋ということですか。指示を自分の言葉で確かめます。名詞なら「期限は金曜ということですか」。",
        contrastJa: "印刷するということですか。／印刷しましょうか。",
        contrastVi: "Xác nhận chỉ thị và đề nghị làm.",
        pitfallVi: "Không dùng します trước ということですか。"
      }
    },
    productionTasks: [
      {
        promptJa: "新しい案内状の保存先と期限を聞いてください。",
        promptVi: "Hỏi nơi lưu và hạn của thư mời mới.",
        modelJa: "案内状はいつまでにどこに保存すればいいですか。",
        modelVi: "Nên lưu thư mời ở đâu, hạn khi nào?"
      },
      {
        promptJa: "紙は不要という指示を確認し代案を出してください。",
        promptVi: "Xác nhận khỏi in và đề xuất cách khác.",
        modelJa: "かみは不要ということですか。ではメールで共有します。",
        modelVi: "Không cần giấy ạ? Vậy tôi gửi qua email."
      }
    ]
  }
};
