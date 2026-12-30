import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";
const junior: PilotSpeaker = { speakerJa: "若手社員", speakerVi: "Nhân viên trẻ", voice: "male" };
const chief: PilotSpeaker = { speakerJa: "主任", speakerVi: "Trưởng nhóm", voice: "female" };
export const J4_W02: Readonly<Record<string, PilotLesson>> = {
  "j4-w02-l01": {
    dialogue: [
      turn(
        junior,
        "主任、リストが二つあります。",
        "しゅにん、リストがふたつあります。",
        "Chị ơi, có hai danh sách."
      ),
      turn(chief, "色はどうですか。", "いろはどうですか。", "Màu gì thế?"),
      turn(
        junior,
        "青と赤です。最新版を使えばいいですか。",
        "あおとあかです。さいしんばんをつかえばいいですか。",
        "Xanh và đỏ. Dùng bản mới nhất ạ?"
      ),
      turn(chief, "はい、青いほうです。", "はい、あおいほうです。", "Ừ, bản xanh."),
      turn(
        junior,
        "赤いほうは古いんですね。",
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
        "青いほうに名前を足しますか。",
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
        "では、更新をお願いします。",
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
          "動詞のば形＋いいですか。二つのリストを色で区別して尋ねます。例：何色のリストを開けばいいですか？",
        contrastJa: "何色のリストを開けばいいですか？／青いリストを開いてもいいですか？",
        contrastVi: "Hỏi nên mở màu nào và xin phép mở bản xanh.",
        pitfallVi: "開く thành 開けば."
      },
      "～ということですか": {
        structureJa:
          "普通形＋ということですか。青を選ぶ理由を自分の言葉で確かめます。例：青が最新版だということですか？",
        contrastJa: "青が最新版だということですか？／青が最新版ですか？",
        contrastVi: "Xác nhận cách hiểu lời dặn và hỏi bản nào mới.",
        pitfallVi: "だ nối 最新版 với という."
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
        "会議のリストは読むだけですよ。",
        "かいぎのリストはよむだけですよ。",
        "Danh sách họp chỉ để đọc nhé."
      ),
      turn(
        junior,
        "PDFで保存するということですか。",
        "ピーディーエフでほぞんするということですか。",
        "Ý chị là lưu dạng PDF ạ?"
      ),
      turn(chief, "はい、そうです。", "はい、そうです。", "Đúng rồi."),
      turn(
        junior,
        "更新するファイルはどうしますか。",
        "こうしんするファイルはどうしますか。",
        "Còn tệp dùng để cập nhật?"
      ),
      turn(chief, "元のままにしてください。", "もとのままにしてください。", "Giữ nguyên nhé."),
      turn(junior, "では、コピーを作ります。", "では、コピーをつくります。", "Em sẽ tạo bản sao."),
      turn(
        chief,
        "名前に会議と入れてください。",
        "なまえにかいぎといれてください。",
        "Thêm chữ họp vào tên nhé."
      ),
      turn(
        junior,
        "会議のあとに今日の日付ですね。",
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
        "では、その形式で保存します。",
        "では、そのけいしきでほぞんします。",
        "Em lưu định dạng đó ạ."
      )
    ],
    vocabulary: {
      最新版: {
        collocationJa: "最新版を開く",
        collocationVi: "mở bản mới nhất",
        exampleJa: "これが価格表の最新版ですか。",
        exampleVi: "Đây là bảng giá mới nhất ạ?"
      },
      形式: {
        collocationJa: "形式を指定する",
        collocationVi: "chỉ định định dạng",
        exampleJa: "保存形式はPDFです。",
        exampleVi: "Lưu dạng PDF."
      },
      部数: {
        collocationJa: "部数を減らす",
        collocationVi: "giảm số bản",
        exampleJa: "配布する部数を教えてください。",
        exampleVi: "Cho biết số bản cần phát."
      },
      期限: {
        collocationJa: "期限を延ばす",
        collocationVi: "gia hạn",
        exampleJa: "更新の期限は明日です。",
        exampleVi: "Hạn cập nhật là ngày mai."
      },
      更新: {
        collocationJa: "情報を更新する",
        collocationVi: "cập nhật thông tin",
        exampleJa: "金額だけ更新してください。",
        exampleVi: "Chỉ cập nhật số tiền nhé."
      },
      共有: {
        collocationJa: "共有を止める",
        collocationVi: "ngừng chia sẻ",
        exampleJa: "画面を共有してもいいですか。",
        exampleVi: "Tôi chia sẻ màn hình nhé?"
      }
    },
    grammar: {
      "～ばいいですか": {
        structureJa:
          "動詞のば形＋いいですか。保存する場所が分からないので「どこに」と聞きます。例：更新した表はどこに保存すればいいですか？",
        contrastJa: "更新した表はどこに保存すればいいですか？／ここに表を保存できますか？",
        contrastVi: "Hỏi nơi nên lưu và khả năng lưu ở đây.",
        pitfallVi: "する chuyển thành すれば."
      },
      "～ということですか": {
        structureJa:
          "普通形＋ということですか。修正も必要か、見るだけで十分かを確認します。例：会議用の表は見るだけでいいということですか？",
        contrastJa: "会議用の表は見るだけでいいということですか？／会議用の表も直しましょうか？",
        contrastVi: "Xác nhận chỉ xem và đề nghị sửa luôn.",
        pitfallVi: "だけ giới hạn việc cần làm."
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
        "会議の資料ですが、何部印刷しますか。",
        "かいぎのしりょうですが、なんぶいんさつしますか。",
        "Tài liệu họp in mấy bản ạ?"
      ),
      turn(chief, "三部お願いします。", "さんぶおねがいします。", "Ba bản nhé."),
      turn(
        junior,
        "主任の分も入っていますか。",
        "しゅにんのぶんもはいっていますか。",
        "Có tính cả chị chưa?"
      ),
      turn(
        chief,
        "はい、私と田中さんとホアンさんです。",
        "はい、わたしとたなかさんとホアンさんです。",
        "Có chị, Tanaka và em."
      ),
      turn(junior, "予備も要りますか。", "よびもいりますか。", "Cần bản dự phòng không?"),
      turn(
        chief,
        "いいえ、名前があるので、予備はなしです。",
        "いいえ、なまえがあるので、よびはなしです。",
        "Không, có tên khách nên khỏi in dư."
      ),
      turn(
        junior,
        "紙はこの白いのでいいですか。",
        "かみはこのしろいのでいいですか。",
        "Dùng giấy trắng này ạ?"
      ),
      turn(
        chief,
        "ええ、片側だけにしてください。",
        "ええ、かたがわだけにしてください。",
        "Ừ, chỉ in một mặt."
      ),
      turn(
        junior,
        "では、三部だけ印刷します。",
        "では、さんぶだけいんさつします。",
        "Em chỉ in ba bản."
      ),
      turn(
        chief,
        "終わったら、私にください。",
        "おわったら、わたしにください。",
        "Xong đưa chị nhé."
      )
    ],
    vocabulary: {
      最新版: {
        collocationJa: "最新版を開く",
        collocationVi: "mở bản mới nhất",
        exampleJa: "最新版には席の番号があります。",
        exampleVi: "Bản mới nhất có số ghế."
      },
      形式: {
        collocationJa: "形式を指定する",
        collocationVi: "chỉ định định dạng",
        exampleJa: "同じ形式で二枚作ります。",
        exampleVi: "Tôi làm hai tờ cùng định dạng."
      },
      部数: {
        collocationJa: "部数を減らす",
        collocationVi: "giảm số bản",
        exampleJa: "部数は参加者の数と同じです。",
        exampleVi: "Số bản bằng số người tham dự."
      },
      期限: {
        collocationJa: "期限を延ばす",
        collocationVi: "gia hạn",
        exampleJa: "期限に間に合いました。",
        exampleVi: "Đã kịp hạn."
      },
      更新: {
        collocationJa: "情報を更新する",
        collocationVi: "cập nhật thông tin",
        exampleJa: "座席を替えたら表も更新します。",
        exampleVi: "Đổi ghế thì tôi cập nhật cả sơ đồ."
      },
      共有: {
        collocationJa: "共有を止める",
        collocationVi: "ngừng chia sẻ",
        exampleJa: "座席表を共有しましたか。",
        exampleVi: "Anh chia sẻ sơ đồ chỗ ngồi chưa?"
      }
    },
    grammar: {
      "～ばいいですか": {
        structureJa:
          "動詞のば形＋いいですか。人数が分かっていても、一人分の部数は別に聞けます。例：三人分なら何部ずつ刷ればいいですか？",
        contrastJa: "三人分なら何部ずつ刷ればいいですか？／三部ずつ刷りましょうか？",
        contrastVi: "Hỏi số bản mỗi người và đề xuất ba bản.",
        pitfallVi: "刷る thành 刷れば."
      },
      "～ということですか": {
        structureJa:
          "普通形＋ということですか。配る数を一人ずつに分けて言い直します。例：一人に一部ずつ渡すということですか？",
        contrastJa: "一人に一部ずつ渡すということですか？／一人に二部ずつ渡しました。",
        contrastVi: "Xác nhận mỗi người một bản và báo đã phát hai bản.",
        pitfallVi: "ずつ chỉ số lượng cho từng người."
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
        "更新はどこまでできましたか。",
        "こうしんはどこまでできましたか。",
        "Cập nhật đến đâu rồi?"
      ),
      turn(
        junior,
        "名前は全部、確認しました。",
        "なまえはぜんぶ、かくにんしました。",
        "Em đã kiểm tra hết tên."
      ),
      turn(chief, "電話はまだですか。", "でんわはまだですか。", "Số điện thoại thì sao?"),
      turn(
        junior,
        "あと少しです。今日中に終わらせます。",
        "あとすこしです。きょうじゅうにおわらせます。",
        "Còn chút nữa. Em sẽ xong trong hôm nay."
      ),
      turn(
        chief,
        "明日の朝に間に合いますね。",
        "あしたのあさにまにあいますね。",
        "Kịp sáng mai nhỉ."
      ),
      turn(
        junior,
        "はい、でも一つ質問があります。",
        "はい、でもひとつしつもんがあります。",
        "Dạ, nhưng em có một câu hỏi."
      ),
      turn(chief, "どの会社ですか。", "どのかいしゃですか。", "Công ty nào thế?"),
      turn(
        junior,
        "この会社に電話が二つあります。",
        "このかいしゃにでんわがふたつあります。",
        "Công ty này có hai số."
      ),
      turn(
        chief,
        "上のほうが受付です。それを使ってください。",
        "うえのほうがうけつけです。それをつかってください。",
        "Số trên là lễ tân. Dùng số đó nhé."
      ),
      turn(junior, "はい、上のほうにします。", "はい、うえのほうにします。", "Dạ, em chọn số trên.")
    ],
    vocabulary: {
      最新版: {
        collocationJa: "最新版を開く",
        collocationVi: "mở bản mới nhất",
        exampleJa: "最新版を壁に貼ります。",
        exampleVi: "Tôi dán bản mới nhất lên tường."
      },
      形式: {
        collocationJa: "形式を指定する",
        collocationVi: "chỉ định định dạng",
        exampleJa: "形式を変える必要はありません。",
        exampleVi: "Không cần đổi định dạng."
      },
      部数: {
        collocationJa: "部数を減らす",
        collocationVi: "giảm số bản",
        exampleJa: "必要な部数だけ印刷します。",
        exampleVi: "Tôi chỉ in đủ số cần dùng."
      },
      期限: {
        collocationJa: "期限を延ばす",
        collocationVi: "gia hạn",
        exampleJa: "期限の前日に連絡します。",
        exampleVi: "Tôi báo một ngày trước hạn."
      },
      更新: {
        collocationJa: "情報を更新する",
        collocationVi: "cập nhật thông tin",
        exampleJa: "当番表は更新中です。",
        exampleVi: "Đang cập nhật lịch trực."
      },
      共有: {
        collocationJa: "共有を止める",
        collocationVi: "ngừng chia sẻ",
        exampleJa: "全員で予定を共有しましょう。",
        exampleVi: "Cùng chia sẻ lịch với mọi người nhé."
      }
    },
    grammar: {
      "～ばいいですか": {
        structureJa:
          "動詞のば形＋いいですか。名前の確認が済んだので、次に見る項目を尋ねます。例：名前の次は何を確認すればいいですか？",
        contrastJa: "名前の次は何を確認すればいいですか？／名前はもう確認しましたか？",
        contrastVi: "Hỏi việc tiếp theo và hỏi đã kiểm tra chưa.",
        pitfallVi: "次は chuyển sang bước sau."
      },
      "～ということですか": {
        structureJa:
          "普通形＋ということですか。全員の分をいつまでに直すか、期限を確かめます。例：今日中に全員分を直すということですか？",
        contrastJa: "今日中に全員分を直すということですか？／今日から全員分を直すのですか？",
        contrastVi: "Phải sửa xong trong ngày hay bắt đầu hôm nay.",
        pitfallVi: "今日中に khác 今日から."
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
        "ええ、確認は済みましたか。",
        "ええ、かくにんはすみましたか。",
        "Ừ, kiểm tra xong chưa?"
      ),
      turn(
        junior,
        "今、最後のページです。終わったら共有します。",
        "いま、さいごのページです。おわったらきょうゆうします。",
        "Em đang ở trang cuối. Xong em chia sẻ."
      ),
      turn(chief, "リンクをお願いします。", "リンクをおねがいします。", "Gửi đường dẫn nhé."),
      turn(junior, "メールでいいですか。", "メールでいいですか。", "Qua email được không?"),
      turn(
        chief,
        "はい、チャットには載せないでください。",
        "はい、チャットにはのせないでください。",
        "Ừ, đừng đăng lên nhóm chat."
      ),
      turn(
        junior,
        "では、メールでお知らせします。",
        "では、メールでおしらせします。",
        "Vậy em báo qua email."
      ),
      turn(chief, "私もあとで見ますね。", "わたしもあとでみますね。", "Lát chị cũng xem nhé.")
    ],
    vocabulary: {
      最新版: {
        collocationJa: "最新版を開く",
        collocationVi: "mở bản mới nhất",
        exampleJa: "最新版以外は使わないでください。",
        exampleVi: "Xin chỉ dùng bản mới nhất."
      },
      形式: {
        collocationJa: "形式を指定する",
        collocationVi: "chỉ định định dạng",
        exampleJa: "電話番号の形式をそろえます。",
        exampleVi: "Tôi thống nhất cách ghi số điện thoại."
      },
      部数: {
        collocationJa: "部数を減らす",
        collocationVi: "giảm số bản",
        exampleJa: "部数が足りないので追加します。",
        exampleVi: "Thiếu bản nên tôi in thêm."
      },
      期限: {
        collocationJa: "期限を延ばす",
        collocationVi: "gia hạn",
        exampleJa: "期限を過ぎたリンクは開けません。",
        exampleVi: "Không mở được liên kết hết hạn."
      },
      更新: {
        collocationJa: "情報を更新する",
        collocationVi: "cập nhật thông tin",
        exampleJa: "住所の更新を忘れました。",
        exampleVi: "Tôi quên cập nhật địa chỉ."
      },
      共有: {
        collocationJa: "共有を止める",
        collocationVi: "ngừng chia sẻ",
        exampleJa: "共有する相手を確認します。",
        exampleVi: "Tôi kiểm tra người nhận chia sẻ."
      }
    },
    grammar: {
      "～ばいいですか": {
        structureJa:
          "動詞のば形＋いいですか。送り先を人の名前で答えてほしいときの聞き方です。例：誰にリストを送ればいいですか？",
        contrastJa: "誰にリストを送ればいいですか？／私がリストを送りましょうか？",
        contrastVi: "Hỏi người nhận và đề nghị gửi giúp.",
        pitfallVi: "誰に chỉ người nhận."
      },
      "～ということですか": {
        structureJa:
          "普通形＋ということですか。ほかの人には見せないという理解で合っているか聞きます。例：担当の方にだけ見せるということですか？",
        contrastJa: "担当の方にだけ見せるということですか？／担当の方にも見せますか？",
        contrastVi: "Chỉ cho người phụ trách xem hay cho họ xem thêm.",
        pitfallVi: "にだけ giới hạn đối tượng."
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
        "青いファイルを直せばいいですか。",
        "あおいファイルをなおせばいいですか。",
        "Sửa tệp xanh ạ?"
      ),
      turn(chief, "はい、最新版です。", "はい、さいしんばんです。", "Ừ, bản mới nhất."),
      turn(junior, "保存はPDFですね。", "ほぞんはピーディーエフですね。", "Lưu PDF nhỉ."),
      turn(chief, "はい、紙も要ります。", "はい、かみもいります。", "Ừ, cần cả bản giấy."),
      turn(junior, "今度は何部ですか。", "こんどはなんぶですか。", "Lần này mấy bản ạ?"),
      turn(chief, "私の分だけです。", "わたしのぶんだけです。", "Chỉ phần chị."),
      turn(
        junior,
        "今日中でいいですか。",
        "きょうじゅうでいいですか。",
        "Trong hôm nay được không?"
      ),
      turn(
        chief,
        "ええ、田中さんにもリンクをお願いします。",
        "ええ、たなかさんにもリンクをおねがいします。",
        "Ừ, gửi cả Tanaka đường dẫn nhé."
      ),
      turn(
        junior,
        "直したら担当に共有します。",
        "なおしたらたんとうにきょうゆうします。",
        "Sửa xong em chia sẻ với người phụ trách."
      )
    ],
    vocabulary: {
      最新版: {
        collocationJa: "最新版を開く",
        collocationVi: "mở bản mới nhất",
        exampleJa: "最新版にも名前がありません。",
        exampleVi: "Bản mới nhất vẫn thiếu tên."
      },
      形式: {
        collocationJa: "形式を指定する",
        collocationVi: "chỉ định định dạng",
        exampleJa: "一覧形式で見られますか。",
        exampleVi: "Xem dạng danh sách được không?"
      },
      部数: {
        collocationJa: "部数を減らす",
        collocationVi: "giảm số bản",
        exampleJa: "欠席者の分だけ部数を減らします。",
        exampleVi: "Tôi giảm số bản theo số người vắng."
      },
      期限: {
        collocationJa: "期限を延ばす",
        collocationVi: "gia hạn",
        exampleJa: "返信期限を件名に入れます。",
        exampleVi: "Tôi ghi hạn trả lời vào tiêu đề."
      },
      更新: {
        collocationJa: "情報を更新する",
        collocationVi: "cập nhật thông tin",
        exampleJa: "出席簿の更新は終わりましたか。",
        exampleVi: "Đã cập nhật xong sổ điểm danh chưa?"
      },
      共有: {
        collocationJa: "共有を止める",
        collocationVi: "ngừng chia sẻ",
        exampleJa: "共有の前に名前を見直しました。",
        exampleVi: "Tôi soát tên trước khi chia sẻ."
      }
    },
    grammar: {
      "～ばいいですか": {
        structureJa:
          "動詞のば形＋いいですか。間違いがある場所を欄の名前で教えてもらいます。例：どの欄を書き直せばいいですか？",
        contrastJa: "どの欄を書き直せばいいですか？／この欄は書き直しましたか？",
        contrastVi: "Hỏi cột cần sửa và hỏi đã sửa chưa.",
        pitfallVi: "書き直す thành 書き直せば."
      },
      "～ということですか": {
        structureJa:
          "普通形＋ということですか。直した後のファイルの種類を確かめます。例：修正後はPDFにするということですか？",
        contrastJa: "修正後はPDFにするということですか？／修正前のPDFですか？",
        contrastVi: "Xác nhận định dạng sau khi sửa và hỏi về bản cũ.",
        pitfallVi: "後 là sau khi sửa."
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
      turn(chief, "はい、紙は要りません。", "はい、かみはいりません。", "Ừ, khỏi cần giấy."),
      turn(
        junior,
        "では、印刷はしないということですか。",
        "では、いんさつはしないということですか。",
        "Tức là không in ạ?"
      ),
      turn(
        chief,
        "そうです。代わりに最新版を見せてください。",
        "そうです。かわりにさいしんばんをみせてください。",
        "Đúng. Thay vào đó cho xem bản mới nhất."
      ),
      turn(
        junior,
        "画面で共有すればいいですか。",
        "がめんできょうゆうすればいいですか。",
        "Em chia sẻ màn hình nhé?"
      ),
      turn(
        chief,
        "はい、電話のところは隠してください。",
        "はい、でんわのところはかくしてください。",
        "Ừ, che phần số điện thoại nhé."
      ),
      turn(
        junior,
        "名前だけのファイルを作ります。",
        "なまえだけのファイルをつくります。",
        "Em tạo tệp chỉ có tên."
      ),
      turn(
        chief,
        "形式はPDFでお願いします。",
        "けいしきはピーディーエフでおねがいします。",
        "Dạng PDF nhé."
      ),
      turn(
        junior,
        "今日中に準備して、主任に送ります。",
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
        exampleJa: "最新版を添付し直します。",
        exampleVi: "Tôi đính lại bản mới nhất."
      },
      形式: {
        collocationJa: "形式を指定する",
        collocationVi: "chỉ định định dạng",
        exampleJa: "この形式なら携帯でも読めます。",
        exampleVi: "Dạng này đọc được cả trên điện thoại."
      },
      部数: {
        collocationJa: "部数を減らす",
        collocationVi: "giảm số bản",
        exampleJa: "部数を二倍にできますか。",
        exampleVi: "Tăng gấp đôi số bản được không?"
      },
      期限: {
        collocationJa: "期限を延ばす",
        collocationVi: "gia hạn",
        exampleJa: "提出期限は昼までです。",
        exampleVi: "Hạn nộp là buổi trưa."
      },
      更新: {
        collocationJa: "情報を更新する",
        collocationVi: "cập nhật thông tin",
        exampleJa: "最後に更新したのは誰ですか。",
        exampleVi: "Ai cập nhật lần cuối?"
      },
      共有: {
        collocationJa: "共有を止める",
        collocationVi: "ngừng chia sẻ",
        exampleJa: "先方にも変更を共有します。",
        exampleVi: "Tôi báo thay đổi cho cả đối tác."
      }
    },
    grammar: {
      "～ばいいですか": {
        structureJa:
          "動詞のば形＋いいですか。見せる側が、画面の選び方を相手に聞きます。例：会議ではどの画面を見せればいいですか？",
        contrastJa: "会議ではどの画面を見せればいいですか？／この画面が見えますか？",
        contrastVi: "Hỏi nên cho xem gì và hỏi có nhìn thấy không.",
        pitfallVi: "見せる thành 見せれば."
      },
      "～ということですか": {
        structureJa:
          "普通形＋ということですか。紙が要らないと聞いて、印刷を省いてよいか確かめます。例：明日は印刷しないということですか？",
        contrastJa: "明日は印刷しないということですか？／明日は印刷できないのですか？",
        contrastVi: "Xác nhận không in và hỏi có phải không in được.",
        pitfallVi: "しない khác できない."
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
