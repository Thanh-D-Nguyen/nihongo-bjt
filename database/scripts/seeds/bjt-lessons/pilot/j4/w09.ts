import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";
const junior: PilotSpeaker = { speakerJa: "若手社員", speakerVi: "Nhân viên trẻ", voice: "male" };
const chief: PilotSpeaker = { speakerJa: "主任", speakerVi: "Trưởng nhóm", voice: "female" };
export const J4_W09: Readonly<Record<string, PilotLesson>> = {
  "j4-w09-l01": {
    dialogue: [
      turn(
        junior,
        "主任、見積書の件です。入力に誤りがありました。",
        "しゅにん、みつもりしょのけんです。にゅうりょくにあやまりがありました。",
        "Chị ơi, báo giá có lỗi nhập liệu."
      ),
      turn(chief, "どの数字ですか。", "どのすうじですか。", "Số nào thế?"),
      turn(
        junior,
        "ここです。ゼロがひとつおおいです。",
        "ここです。ゼロがひとつおおいです。",
        "Đây ạ. Thừa một số không."
      ),
      turn(
        chief,
        "かずですか、たんかですか。",
        "かずですか、たんかですか。",
        "Số lượng hay đơn giá?"
      ),
      turn(
        junior,
        "たんかです。すみません。",
        "たんかです。すみません。",
        "Đơn giá ạ. Em xin lỗi."
      ),
      turn(chief, "合計も違いますね。", "ごうけいもちがいますね。", "Tổng cũng sai nhỉ."),
      turn(
        junior,
        "はい、すぐにりょうほうなおします。",
        "はい、すぐにりょうほうなおします。",
        "Dạ, em sửa ngay cả hai."
      ),
      turn(
        chief,
        "お客様にはもう送りましたか。",
        "おきゃくさまにはもうおくりましたか。",
        "Đã gửi khách chưa?"
      ),
      turn(
        junior,
        "いいえ、まだ私のところにあります。",
        "いいえ、まだわたしのところにあります。",
        "Chưa, vẫn ở chỗ em."
      ),
      turn(
        chief,
        "では、なおしたら私に数字をよんでください。",
        "では、なおしたらわたしにすうじをよんでください。",
        "Vậy sửa xong đọc cho chị nhé."
      )
    ],
    vocabulary: {
      誤り: {
        collocationJa: "誤りに気づく",
        collocationVi: "phát hiện sai",
        exampleJa: "封筒の数量の誤りに気づきました。",
        exampleVi: "Tôi phát hiện sai số lượng phong bì."
      },
      単価: {
        collocationJa: "単価を調べる",
        collocationVi: "tra đơn giá",
        exampleJa: "封筒の単価を今月の表で調べます。",
        exampleVi: "Tôi tra đơn giá phong bì trong bảng tháng này."
      },
      見積書: {
        collocationJa: "見積書を作り直す",
        collocationVi: "làm lại báo giá",
        exampleJa: "封筒の見積書を作り直してください。",
        exampleVi: "Xin làm lại báo giá phong bì."
      },
      影響: {
        collocationJa: "影響が出る",
        collocationVi: "bị ảnh hưởng",
        exampleJa: "封筒の値上げで予算に影響が出ます。",
        exampleVi: "Giá phong bì tăng sẽ ảnh hưởng ngân sách."
      },
      差し替える: {
        collocationJa: "資料を差し替える",
        collocationVi: "thay tài liệu",
        exampleJa: "封筒の資料を差し替える前に連絡します。",
        exampleVi: "Tôi báo trước khi thay tài liệu về phong bì."
      },
      再確認: {
        collocationJa: "合計を再確認する",
        collocationVi: "kiểm lại tổng",
        exampleJa: "封筒の代金を二人で再確認しました。",
        exampleVi: "Hai người đã kiểm lại tiền phong bì."
      }
    },
    grammar: {
      "～てしまいました": {
        structureJa:
          "動詞て形＋しまいました。意図しなかった結果や残念な気持ちを伝えます。仕事の報告では何を間違えたかを具体的に言います。",
        contrastJa: "消しました。／消してしまいました。",
        contrastVi: "Báo đã xóa và tiếc vì lỡ xóa.",
        pitfallVi: "Báo cấp trên dùng てしまいました thay cho ちゃった。"
      },
      "～前です": {
        structureJa:
          "名詞＋前です。動詞なら辞書形＋前です。まだその作業をしていないので、今なら直せると伝えるときに使います。",
        contrastJa: "送信前です。／送信済みです。",
        contrastVi: "Chưa gửi và đã gửi.",
        pitfallVi: "Trước 前 dùng 送る, tránh 送った。"
      }
    },
    productionTasks: [
      {
        promptJa: "日付を間違えたことを報告してください。",
        promptVi: "Báo nhập sai ngày.",
        modelJa: "日付の入力に誤りがありました。",
        modelVi: "Có lỗi nhập ngày."
      },
      {
        promptJa: "数量の欄で見つけた誤りを説明してください。",
        promptVi: "Giải thích lỗi thấy ở ô số lượng.",
        modelJa: "数量の欄にゼロが一つ足りませんでした。",
        modelVi: "Ô số lượng thiếu một số không."
      }
    ]
  },
  "j4-w09-l02": {
    dialogue: [
      turn(
        chief,
        "このたんかはどこで見ましたか。",
        "このたんかはどこでみましたか。",
        "Em xem đơn giá này ở đâu?"
      ),
      turn(
        junior,
        "せんげつのメールです。古い単価を使ってしまいました。",
        "せんげつのメールです。ふるいたんかをつかってしまいました。",
        "Thư tháng trước. Em lỡ dùng đơn giá cũ."
      ),
      turn(
        chief,
        "こんげつからかわりましたよ。",
        "こんげつからかわりましたよ。",
        "Tháng này đổi rồi đấy."
      ),
      turn(
        junior,
        "すみません。メールのひづけを見ませんでした。",
        "すみません。メールのひづけをみませんでした。",
        "Xin lỗi chị. Em không xem ngày thư."
      ),
      turn(
        chief,
        "ほかにも同じものを使いましたか。",
        "ほかにもおなじものをつかいましたか。",
        "Còn dùng chỗ nào khác không?"
      ),
      turn(
        junior,
        "いいえ、この見積書だけです。",
        "いいえ、このみつもりしょだけです。",
        "Không, chỉ báo giá này."
      ),
      turn(
        chief,
        "では、こんげつのひょうをひらきましょう。",
        "では、こんげつのひょうをひらきましょう。",
        "Vậy mở bảng tháng này nhé."
      ),
      turn(junior, "こちらの赤い数字ですね。", "こちらのあかいすうじですね。", "Số đỏ này nhỉ."),
      turn(chief, "はい、それが正しいです。", "はい、それがただしいです。", "Ừ, đúng số đó."),
      turn(
        junior,
        "いま、こちらになおします。",
        "いま、こちらになおします。",
        "Em sửa theo số này ngay."
      )
    ],
    vocabulary: {
      誤り: {
        collocationJa: "誤りに気づく",
        collocationVi: "phát hiện sai",
        exampleJa: "名刺の数量の誤りに気づきました。",
        exampleVi: "Tôi phát hiện sai số lượng danh thiếp."
      },
      単価: {
        collocationJa: "単価を調べる",
        collocationVi: "tra đơn giá",
        exampleJa: "名刺の単価を今月の表で調べます。",
        exampleVi: "Tôi tra đơn giá danh thiếp trong bảng tháng này."
      },
      見積書: {
        collocationJa: "見積書を作り直す",
        collocationVi: "làm lại báo giá",
        exampleJa: "名刺の見積書を作り直してください。",
        exampleVi: "Xin làm lại báo giá danh thiếp."
      },
      影響: {
        collocationJa: "影響が出る",
        collocationVi: "bị ảnh hưởng",
        exampleJa: "名刺の値上げで予算に影響が出ます。",
        exampleVi: "Giá danh thiếp tăng sẽ ảnh hưởng ngân sách."
      },
      差し替える: {
        collocationJa: "資料を差し替える",
        collocationVi: "thay tài liệu",
        exampleJa: "名刺の資料を差し替える前に連絡します。",
        exampleVi: "Tôi báo trước khi thay tài liệu về danh thiếp."
      },
      再確認: {
        collocationJa: "合計を再確認する",
        collocationVi: "kiểm lại tổng",
        exampleJa: "名刺の代金を二人で再確認しました。",
        exampleVi: "Hai người đã kiểm lại tiền danh thiếp."
      }
    },
    grammar: {
      "～てしまいました": {
        structureJa:
          "動詞て形＋しまいました。意図しなかった結果や残念な気持ちを伝えます。仕事の報告では何を間違えたかを具体的に言います。",
        contrastJa: "消しました。／消してしまいました。",
        contrastVi: "Báo đã xóa và tiếc vì lỡ xóa.",
        pitfallVi: "Báo cấp trên dùng てしまいました thay cho ちゃった。"
      },
      "～前です": {
        structureJa:
          "名詞＋前です。動詞なら辞書形＋前です。まだその作業をしていないので、今なら直せると伝えるときに使います。",
        contrastJa: "送信前です。／送信済みです。",
        contrastVi: "Chưa gửi và đã gửi.",
        pitfallVi: "Trước 前 dùng 送る, tránh 送った。"
      }
    },
    productionTasks: [
      {
        promptJa: "古い住所を使ったと謝ってください。",
        promptVi: "Xin lỗi vì dùng địa chỉ cũ.",
        modelJa: "申し訳ありません。古い住所を使ってしまいました。",
        modelVi: "Xin lỗi, em đã lỡ dùng địa chỉ cũ."
      },
      {
        promptJa: "昨年の表を添えたと報告してください。",
        promptVi: "Báo lỡ đính bảng năm ngoái.",
        modelJa: "昨年の表を添付してしまいました。",
        modelVi: "Em lỡ đính kèm bảng năm ngoái."
      }
    ]
  },
  "j4-w09-l03": {
    dialogue: [
      turn(
        chief,
        "山田商事のメールをとめてください。",
        "やまだしょうじのメールをとめてください。",
        "Dừng thư gửi Yamada nhé."
      ),
      turn(
        junior,
        "はい。まだそうしんまえです。",
        "はい。まだそうしんまえです。",
        "Dạ. Vẫn chưa gửi."
      ),
      turn(
        chief,
        "よかったです。数字がひとつかわりました。",
        "よかったです。すうじがひとつかわりました。",
        "May quá. Có một số vừa đổi."
      ),
      turn(junior, "どこの数字でしょうか。", "どこのすうじでしょうか。", "Số ở đâu ạ?"),
      turn(
        chief,
        "さいごのページのたんかです。",
        "さいごのページのたんかです。",
        "Đơn giá ở trang cuối."
      ),
      turn(
        junior,
        "メールにも合計をかいています。",
        "メールにもごうけいをかいています。",
        "Trong thư em cũng ghi tổng."
      ),
      turn(chief, "そちらもなおしてください。", "そちらもなおしてください。", "Sửa cả chỗ đó nhé."),
      turn(
        junior,
        "では、さきに添付をはずします。",
        "では、さきにてんぷをはずします。",
        "Vậy em gỡ tệp đính kèm trước."
      ),
      turn(chief, "そのほうが安心ですね。", "そのほうがあんしんですね。", "Thế yên tâm hơn."),
      turn(
        junior,
        "なおすまでメールは送りません。",
        "なおすまでメールはおくりません。",
        "Sửa xong em mới gửi."
      )
    ],
    vocabulary: {
      誤り: {
        collocationJa: "誤りに気づく",
        collocationVi: "phát hiện sai",
        exampleJa: "手帳の数量の誤りに気づきました。",
        exampleVi: "Tôi phát hiện sai số lượng sổ tay."
      },
      単価: {
        collocationJa: "単価を調べる",
        collocationVi: "tra đơn giá",
        exampleJa: "手帳の単価を今月の表で調べます。",
        exampleVi: "Tôi tra đơn giá sổ tay trong bảng tháng này."
      },
      見積書: {
        collocationJa: "見積書を作り直す",
        collocationVi: "làm lại báo giá",
        exampleJa: "手帳の見積書を作り直してください。",
        exampleVi: "Xin làm lại báo giá sổ tay."
      },
      影響: {
        collocationJa: "影響が出る",
        collocationVi: "bị ảnh hưởng",
        exampleJa: "手帳の値上げで予算に影響が出ます。",
        exampleVi: "Giá sổ tay tăng sẽ ảnh hưởng ngân sách."
      },
      差し替える: {
        collocationJa: "資料を差し替える",
        collocationVi: "thay tài liệu",
        exampleJa: "手帳の資料を差し替える前に連絡します。",
        exampleVi: "Tôi báo trước khi thay tài liệu về sổ tay."
      },
      再確認: {
        collocationJa: "合計を再確認する",
        collocationVi: "kiểm lại tổng",
        exampleJa: "手帳の代金を二人で再確認しました。",
        exampleVi: "Hai người đã kiểm lại tiền sổ tay."
      }
    },
    grammar: {
      "～てしまいました": {
        structureJa:
          "動詞て形＋しまいました。意図しなかった結果や残念な気持ちを伝えます。仕事の報告では何を間違えたかを具体的に言います。",
        contrastJa: "消しました。／消してしまいました。",
        contrastVi: "Báo đã xóa và tiếc vì lỡ xóa.",
        pitfallVi: "Báo cấp trên dùng てしまいました thay cho ちゃった。"
      },
      "～前です": {
        structureJa:
          "名詞＋前です。動詞なら辞書形＋前です。まだその作業をしていないので、今なら直せると伝えるときに使います。",
        contrastJa: "送信前です。／送信済みです。",
        contrastVi: "Chưa gửi và đã gửi.",
        pitfallVi: "Trước 前 dùng 送る, tránh 送った。"
      }
    },
    productionTasks: [
      {
        promptJa: "発送前なので変更できると伝えてください。",
        promptVi: "Báo chưa gửi hàng nên còn đổi được.",
        modelJa: "まだ発送前なので変更できます。",
        modelVi: "Chưa gửi hàng nên còn đổi được."
      },
      {
        promptJa: "印刷前に気づいたと報告してください。",
        promptVi: "Báo phát hiện trước khi in.",
        modelJa: "誤りに気づきました。まだ印刷前です。",
        modelVi: "Em thấy lỗi rồi. Vẫn chưa in."
      }
    ]
  },
  "j4-w09-l04": {
    dialogue: [
      turn(
        junior,
        "主任、見積書に古いひょうがついています。",
        "しゅにん、みつもりしょにふるいひょうがついています。",
        "Chị ơi, báo giá kèm bảng cũ."
      ),
      turn(
        chief,
        "ほんぶんの数字はどうですか。",
        "ほんぶんのすうじはどうですか。",
        "Số trong nội dung chính thì sao?"
      ),
      turn(
        junior,
        "あっています。正しいひょうに差し替えます。",
        "あっています。ただしいひょうにさしかえます。",
        "Đúng ạ. Em sẽ thay bằng bảng đúng."
      ),
      turn(
        chief,
        "古いほうはどこにありますか。",
        "ふるいほうはどこにありますか。",
        "Bản cũ ở đâu?"
      ),
      turn(
        junior,
        "同じフォルダーにあります。",
        "おなじフォルダーにあります。",
        "Trong cùng thư mục ạ."
      ),
      turn(chief, "またまちがえそうですね。", "またまちがえそうですね。", "Dễ nhầm lần nữa nhỉ."),
      turn(
        junior,
        "では、古いほうをべつのところにうつします。",
        "では、ふるいほうをべつのところにうつします。",
        "Vậy em chuyển bản cũ ra chỗ khác."
      ),
      turn(chief, "ひづけもつけてください。", "ひづけもつけてください。", "Thêm ngày nữa nhé."),
      turn(
        junior,
        "はい、ファイルの名前にいれます。",
        "はい、ファイルのなまえにいれます。",
        "Dạ, em thêm vào tên tệp."
      ),
      turn(
        chief,
        "それならすぐに分かりますね。",
        "それならすぐにわかりますね。",
        "Thế nhìn là biết ngay."
      )
    ],
    vocabulary: {
      誤り: {
        collocationJa: "誤りに気づく",
        collocationVi: "phát hiện sai",
        exampleJa: "紙袋の数量の誤りに気づきました。",
        exampleVi: "Tôi phát hiện sai số lượng túi giấy."
      },
      単価: {
        collocationJa: "単価を調べる",
        collocationVi: "tra đơn giá",
        exampleJa: "紙袋の単価を今月の表で調べます。",
        exampleVi: "Tôi tra đơn giá túi giấy trong bảng tháng này."
      },
      見積書: {
        collocationJa: "見積書を作り直す",
        collocationVi: "làm lại báo giá",
        exampleJa: "紙袋の見積書を作り直してください。",
        exampleVi: "Xin làm lại báo giá túi giấy."
      },
      影響: {
        collocationJa: "影響が出る",
        collocationVi: "bị ảnh hưởng",
        exampleJa: "紙袋の値上げで予算に影響が出ます。",
        exampleVi: "Giá túi giấy tăng sẽ ảnh hưởng ngân sách."
      },
      差し替える: {
        collocationJa: "資料を差し替える",
        collocationVi: "thay tài liệu",
        exampleJa: "紙袋の資料を差し替える前に連絡します。",
        exampleVi: "Tôi báo trước khi thay tài liệu về túi giấy."
      },
      再確認: {
        collocationJa: "合計を再確認する",
        collocationVi: "kiểm lại tổng",
        exampleJa: "紙袋の代金を二人で再確認しました。",
        exampleVi: "Hai người đã kiểm lại tiền túi giấy."
      }
    },
    grammar: {
      "～てしまいました": {
        structureJa:
          "動詞て形＋しまいました。意図しなかった結果や残念な気持ちを伝えます。仕事の報告では何を間違えたかを具体的に言います。",
        contrastJa: "消しました。／消してしまいました。",
        contrastVi: "Báo đã xóa và tiếc vì lỡ xóa.",
        pitfallVi: "Báo cấp trên dùng てしまいました thay cho ちゃった。"
      },
      "～前です": {
        structureJa:
          "名詞＋前です。動詞なら辞書形＋前です。まだその作業をしていないので、今なら直せると伝えるときに使います。",
        contrastJa: "送信前です。／送信済みです。",
        contrastVi: "Chưa gửi và đã gửi.",
        pitfallVi: "Trước 前 dùng 送る, tránh 送った。"
      }
    },
    productionTasks: [
      {
        promptJa: "案内の地図を新しい物に替えると申し出てください。",
        promptVi: "Nhận thay bản đồ mới trong thư mời.",
        modelJa: "地図は新しいものに差し替えます。",
        modelVi: "Em thay bản đồ mới."
      },
      {
        promptJa: "誤った写真をどうするか説明してください。",
        promptVi: "Nói cách xử lý ảnh sai.",
        modelJa: "間違った写真を正しい写真に差し替えます。",
        modelVi: "Em thay ảnh sai bằng ảnh đúng."
      }
    ]
  },
  "j4-w09-l05": {
    dialogue: [
      turn(
        junior,
        "たんかと合計をなおしました。",
        "たんかとごうけいをなおしました。",
        "Em sửa đơn giá và tổng rồi."
      ),
      turn(chief, "いそぎの見積書ですね。", "いそぎのみつもりしょですね。", "Báo giá gấp nhỉ."),
      turn(
        junior,
        "はい。送る前にさいかくにんをお願いします。",
        "はい。おくるまえにさいかくにんをおねがいします。",
        "Dạ. Nhờ chị kiểm lại trước khi gửi."
      ),
      turn(chief, "あとどのくらいありますか。", "あとどのくらいありますか。", "Còn bao lâu?"),
      turn(junior, "じゅっぷんです。", "じゅっぷんです。", "Mười phút ạ."),
      turn(
        chief,
        "では、私が数字を読みます。",
        "では、わたしがすうじをよみます。",
        "Vậy chị đọc số."
      ),
      turn(
        junior,
        "私がもとのひょうとくらべますね。",
        "わたしがもとのひょうとくらべますね。",
        "Em đối chiếu bảng gốc nhé."
      ),
      turn(chief, "たんかはひゃくえんです。", "たんかはひゃくえんです。", "Đơn giá một trăm yên."),
      turn(
        junior,
        "はい、ひゃくえんであっています。",
        "はい、ひゃくえんであっています。",
        "Dạ, đúng một trăm yên."
      ),
      turn(chief, "つぎは合計を見ましょう。", "つぎはごうけいをみましょう。", "Tiếp xem tổng nhé.")
    ],
    vocabulary: {
      誤り: {
        collocationJa: "誤りに気づく",
        collocationVi: "phát hiện sai",
        exampleJa: "鉛筆の数量の誤りに気づきました。",
        exampleVi: "Tôi phát hiện sai số lượng bút chì."
      },
      単価: {
        collocationJa: "単価を調べる",
        collocationVi: "tra đơn giá",
        exampleJa: "鉛筆の単価を今月の表で調べます。",
        exampleVi: "Tôi tra đơn giá bút chì trong bảng tháng này."
      },
      見積書: {
        collocationJa: "見積書を作り直す",
        collocationVi: "làm lại báo giá",
        exampleJa: "鉛筆の見積書を作り直してください。",
        exampleVi: "Xin làm lại báo giá bút chì."
      },
      影響: {
        collocationJa: "影響が出る",
        collocationVi: "bị ảnh hưởng",
        exampleJa: "鉛筆の値上げで予算に影響が出ます。",
        exampleVi: "Giá bút chì tăng sẽ ảnh hưởng ngân sách."
      },
      差し替える: {
        collocationJa: "資料を差し替える",
        collocationVi: "thay tài liệu",
        exampleJa: "鉛筆の資料を差し替える前に連絡します。",
        exampleVi: "Tôi báo trước khi thay tài liệu về bút chì."
      },
      再確認: {
        collocationJa: "合計を再確認する",
        collocationVi: "kiểm lại tổng",
        exampleJa: "鉛筆の代金を二人で再確認しました。",
        exampleVi: "Hai người đã kiểm lại tiền bút chì."
      }
    },
    grammar: {
      "～てしまいました": {
        structureJa:
          "動詞て形＋しまいました。意図しなかった結果や残念な気持ちを伝えます。仕事の報告では何を間違えたかを具体的に言います。",
        contrastJa: "消しました。／消してしまいました。",
        contrastVi: "Báo đã xóa và tiếc vì lỡ xóa.",
        pitfallVi: "Báo cấp trên dùng てしまいました thay cho ちゃった。"
      },
      "～前です": {
        structureJa:
          "名詞＋前です。動詞なら辞書形＋前です。まだその作業をしていないので、今なら直せると伝えるときに使います。",
        contrastJa: "送信前です。／送信済みです。",
        contrastVi: "Chưa gửi và đã gửi.",
        pitfallVi: "Trước 前 dùng 送る, tránh 送った。"
      }
    },
    productionTasks: [
      {
        promptJa: "契約前に名前をもう一度見てもらってください。",
        promptVi: "Nhờ kiểm lại tên trước khi ký.",
        modelJa: "契約の前に名前の再確認をお願いします。",
        modelVi: "Nhờ kiểm lại tên trước khi ký."
      },
      {
        promptJa: "公開前にリンクの確認を頼んでください。",
        promptVi: "Nhờ kiểm đường dẫn trước khi đăng.",
        modelJa: "公開する前にリンクを再確認していただけますか。",
        modelVi: "Kiểm lại đường dẫn trước khi đăng nhé?"
      }
    ]
  },
  "j4-w09-review": {
    dialogue: [
      turn(
        chief,
        "この見積書はずいぶんやすいですね。",
        "このみつもりしょはずいぶんやすいですね。",
        "Báo giá này rẻ quá nhỉ."
      ),
      turn(
        junior,
        "すみません、古いたんかがはいっています。",
        "すみません、ふるいたんかがはいっています。",
        "Em xin lỗi, có đơn giá cũ."
      ),
      turn(
        chief,
        "もう先方にとどきましたか。",
        "もうせんぽうにとどきましたか。",
        "Đến tay đối tác chưa?"
      ),
      turn(
        junior,
        "いいえ、まだそうしんまえです。",
        "いいえ、まだそうしんまえです。",
        "Chưa ạ, vẫn chưa gửi."
      ),
      turn(chief, "どのページをなおしますか。", "どのページをなおしますか。", "Em sửa trang nào?"),
      turn(
        junior,
        "にページめのひょうです。合計もかわります。",
        "にページめのひょうです。ごうけいもかわります。",
        "Bảng trang hai. Tổng cũng đổi."
      ),
      turn(
        chief,
        "では、差し替えたらおしえてください。",
        "では、さしかえたらおしえてください。",
        "Vậy thay xong báo chị."
      ),
      turn(
        junior,
        "はい、メールも見ていただけますか。",
        "はい、メールもみていただけますか。",
        "Dạ, chị xem cả thư giúp nhé?"
      ),
      turn(
        chief,
        "もちろんです。いっしょに確認しましょう。",
        "もちろんです。いっしょにかくにんしましょう。",
        "Được, cùng kiểm tra nhé."
      ),
      turn(
        junior,
        "では、まずひょうをなおします。",
        "では、まずひょうをなおします。",
        "Vậy em sửa bảng trước."
      )
    ],
    vocabulary: {
      誤り: {
        collocationJa: "誤りに気づく",
        collocationVi: "phát hiện sai",
        exampleJa: "用紙の数量の誤りに気づきました。",
        exampleVi: "Tôi phát hiện sai số lượng giấy in."
      },
      単価: {
        collocationJa: "単価を調べる",
        collocationVi: "tra đơn giá",
        exampleJa: "用紙の単価を今月の表で調べます。",
        exampleVi: "Tôi tra đơn giá giấy in trong bảng tháng này."
      },
      見積書: {
        collocationJa: "見積書を作り直す",
        collocationVi: "làm lại báo giá",
        exampleJa: "用紙の見積書を作り直してください。",
        exampleVi: "Xin làm lại báo giá giấy in."
      },
      影響: {
        collocationJa: "影響が出る",
        collocationVi: "bị ảnh hưởng",
        exampleJa: "用紙の値上げで予算に影響が出ます。",
        exampleVi: "Giá giấy in tăng sẽ ảnh hưởng ngân sách."
      },
      差し替える: {
        collocationJa: "資料を差し替える",
        collocationVi: "thay tài liệu",
        exampleJa: "用紙の資料を差し替える前に連絡します。",
        exampleVi: "Tôi báo trước khi thay tài liệu về giấy in."
      },
      再確認: {
        collocationJa: "合計を再確認する",
        collocationVi: "kiểm lại tổng",
        exampleJa: "用紙の代金を二人で再確認しました。",
        exampleVi: "Hai người đã kiểm lại tiền giấy in."
      }
    },
    grammar: {
      "～てしまいました": {
        structureJa:
          "動詞て形＋しまいました。意図しなかった結果や残念な気持ちを伝えます。仕事の報告では何を間違えたかを具体的に言います。",
        contrastJa: "消しました。／消してしまいました。",
        contrastVi: "Báo đã xóa và tiếc vì lỡ xóa.",
        pitfallVi: "Báo cấp trên dùng てしまいました thay cho ちゃった。"
      },
      "～前です": {
        structureJa:
          "名詞＋前です。動詞なら辞書形＋前です。まだその作業をしていないので、今なら直せると伝えるときに使います。",
        contrastJa: "送信前です。／送信済みです。",
        contrastVi: "Chưa gửi và đã gửi.",
        pitfallVi: "Trước 前 dùng 送る, tránh 送った。"
      }
    },
    productionTasks: [
      {
        promptJa: "見積書のミスと送付状況を報告してください。",
        promptVi: "Báo lỗi báo giá và tình trạng gửi.",
        modelJa: "見積書の単価に誤りがあります。まだ送っていません。",
        modelVi: "Báo giá sai đơn giá. Em chưa gửi."
      },
      {
        promptJa: "差し替え後の確認を頼んでください。",
        promptVi: "Nhờ kiểm sau khi thay.",
        modelJa: "資料を差し替えました。再確認をお願いします。",
        modelVi: "Em thay tài liệu rồi, nhờ kiểm lại."
      }
    ]
  },
  "j4-w09-checkpoint": {
    dialogue: [
      turn(
        junior,
        "主任、メールを送る前に相談です。",
        "しゅにん、メールをおくるまえにそうだんです。",
        "Chị ơi, em xin hỏi trước khi gửi thư."
      ),
      turn(
        chief,
        "見積書になにかありましたか。",
        "みつもりしょになにかありましたか。",
        "Báo giá có gì à?"
      ),
      turn(
        junior,
        "古いひょうから数字をうつしてしまいました。",
        "ふるいひょうからすうじをうつしてしまいました。",
        "Em lỡ chép số từ bảng cũ."
      ),
      turn(
        chief,
        "ぜんぶのたんかが違いますか。",
        "ぜんぶのたんかがちがいますか。",
        "Sai hết đơn giá à?"
      ),
      turn(junior, "いいえ、ひとつだけです。", "いいえ、ひとつだけです。", "Không, chỉ một thôi."),
      turn(
        chief,
        "のこりの時間でなおせますか。",
        "のこりのじかんでなおせますか。",
        "Thời gian còn lại sửa kịp chứ?"
      ),
      turn(
        junior,
        "はい、あとごふんで差し替えます。",
        "はい、あとごふんでさしかえます。",
        "Dạ, năm phút nữa em thay xong."
      ),
      turn(
        chief,
        "そのあと私が確認しますね。",
        "そのあとわたしがかくにんしますね。",
        "Sau đó chị sẽ kiểm tra."
      ),
      turn(
        junior,
        "では、合計もあわせておねがいします。",
        "では、ごうけいもあわせておねがいします。",
        "Vậy nhờ chị kiểm cả tổng."
      ),
      turn(
        chief,
        "はい、それまでは送らないでください。",
        "はい、それまではおくらないでください。",
        "Ừ, trước đó đừng gửi nhé."
      )
    ],
    vocabulary: {
      誤り: {
        collocationJa: "誤りに気づく",
        collocationVi: "phát hiện sai",
        exampleJa: "切手の数量の誤りに気づきました。",
        exampleVi: "Tôi phát hiện sai số lượng tem."
      },
      単価: {
        collocationJa: "単価を調べる",
        collocationVi: "tra đơn giá",
        exampleJa: "切手の単価を今月の表で調べます。",
        exampleVi: "Tôi tra đơn giá tem trong bảng tháng này."
      },
      見積書: {
        collocationJa: "見積書を作り直す",
        collocationVi: "làm lại báo giá",
        exampleJa: "切手の見積書を作り直してください。",
        exampleVi: "Xin làm lại báo giá tem."
      },
      影響: {
        collocationJa: "影響が出る",
        collocationVi: "bị ảnh hưởng",
        exampleJa: "切手の値上げで予算に影響が出ます。",
        exampleVi: "Giá tem tăng sẽ ảnh hưởng ngân sách."
      },
      差し替える: {
        collocationJa: "資料を差し替える",
        collocationVi: "thay tài liệu",
        exampleJa: "切手の資料を差し替える前に連絡します。",
        exampleVi: "Tôi báo trước khi thay tài liệu về tem."
      },
      再確認: {
        collocationJa: "合計を再確認する",
        collocationVi: "kiểm lại tổng",
        exampleJa: "切手の代金を二人で再確認しました。",
        exampleVi: "Hai người đã kiểm lại tiền tem."
      }
    },
    grammar: {
      "～てしまいました": {
        structureJa:
          "動詞て形＋しまいました。意図しなかった結果や残念な気持ちを伝えます。仕事の報告では何を間違えたかを具体的に言います。",
        contrastJa: "消しました。／消してしまいました。",
        contrastVi: "Báo đã xóa và tiếc vì lỡ xóa.",
        pitfallVi: "Báo cấp trên dùng てしまいました thay cho ちゃった。"
      },
      "～前です": {
        structureJa:
          "名詞＋前です。動詞なら辞書形＋前です。まだその作業をしていないので、今なら直せると伝えるときに使います。",
        contrastJa: "送信前です。／送信済みです。",
        contrastVi: "Chưa gửi và đã gửi.",
        pitfallVi: "Trước 前 dùng 送る, tránh 送った。"
      }
    },
    productionTasks: [
      {
        promptJa: "誤りの原因と影響範囲を説明してください。",
        promptVi: "Nêu nguyên nhân và phạm vi lỗi.",
        modelJa: "古い表を見てしまいました。影響は一社だけです。",
        modelVi: "Em lỡ xem bảng cũ. Chỉ ảnh hưởng một công ty."
      },
      {
        promptJa: "締切までの対応と確認の順序を伝えてください。",
        promptVi: "Nêu thứ tự xử lý và kiểm trước hạn.",
        modelJa: "先に単価を直します。送信前に合計の確認をお願いします。",
        modelVi: "Em sửa đơn giá trước. Nhờ kiểm tổng trước khi gửi."
      }
    ]
  }
};
