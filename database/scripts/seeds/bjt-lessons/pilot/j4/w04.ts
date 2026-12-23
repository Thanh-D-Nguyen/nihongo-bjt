import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";
const junior: PilotSpeaker = { speakerJa: "若手社員", speakerVi: "Nhân viên trẻ", voice: "male" };
const chief: PilotSpeaker = { speakerJa: "主任", speakerVi: "Trưởng nhóm", voice: "female" };
export const J4_W04: Readonly<Record<string, PilotLesson>> = {
  "j4-w04-l01": {
    dialogue: [
      turn(
        junior,
        "主任、相談したいことがあります。",
        "しゅにん、そうだんしたいことがあります。",
        "Chị ơi, em có chuyện muốn hỏi."
      ),
      turn(chief, "いまならいいですよ。", "いまならいいですよ。", "Giờ chị rảnh đấy."),
      turn(
        junior,
        "このリストを見ていただけますか。",
        "このリストをみていただけますか。",
        "Chị xem danh sách này nhé?"
      ),
      turn(chief, "このお客様ですか。", "このおきゃくさまですか。", "Khách này à?"),
      turn(
        junior,
        "はい、したにも同じ名前があります。",
        "はい、したにもおなじなまえがあります。",
        "Dạ, dưới cũng có tên này."
      ),
      turn(chief, "もうけしましたか。", "もうけしましたか。", "Em xóa chưa?"),
      turn(
        junior,
        "いいえ、まだそのままです。",
        "いいえ、まだそのままです。",
        "Chưa, em vẫn để nguyên."
      ),
      turn(
        chief,
        "では、まず電話をくらべましょう。",
        "では、まずでんわをくらべましょう。",
        "Vậy so số điện thoại trước nhé."
      ),
      turn(junior, "ここにあります。", "ここにあります。", "Ở đây ạ."),
      turn(
        chief,
        "あれ、さいごが違いますね。",
        "あれ、さいごがちがいますね。",
        "Ồ, số cuối khác nhỉ."
      )
    ],
    vocabulary: {
      重複: {
        collocationJa: "重複を探す",
        collocationVi: "tìm mục trùng",
        exampleJa: "顧客名簿で名前の重複を探します。",
        exampleVi: "Tôi tìm tên trùng trong danh bạ khách."
      },
      削除: {
        collocationJa: "削除を取り消す",
        collocationVi: "hủy thao tác xóa",
        exampleJa: "顧客名簿の削除を取り消しました。",
        exampleVi: "Đã hủy xóa danh bạ khách."
      },
      履歴: {
        collocationJa: "変更履歴",
        collocationVi: "lịch sử sửa",
        exampleJa: "顧客名簿の変更履歴を見せてください。",
        exampleVi: "Cho tôi xem lịch sử sửa danh bạ khách."
      },
      判断: {
        collocationJa: "判断を仰ぐ",
        collocationVi: "xin ý kiến quyết định",
        exampleJa: "顧客名簿の修正は主任の判断を仰ぎます。",
        exampleVi: "Tôi xin ý kiến trưởng nhóm về việc sửa danh bạ khách."
      },
      念のため: {
        collocationJa: "念のために控える",
        collocationVi: "ghi lại cho chắc",
        exampleJa: "念のため顧客名簿の番号を控えました。",
        exampleVi: "Tôi ghi số trên danh bạ khách cho chắc."
      },
      対応: {
        collocationJa: "対応を記録する",
        collocationVi: "ghi cách xử lý",
        exampleJa: "顧客名簿の誤りへの対応を記録します。",
        exampleVi: "Tôi ghi cách xử lý lỗi trong danh bạ khách."
      }
    },
    grammar: {
      "～前に": {
        structureJa:
          "動詞辞書形＋前に。後の動作を先にします。過去の出来事でも「調べた前に」とは言いません。名詞なら「作業の前に」。",
        contrastJa: "消す前に保存しました。／消してから保存しました。",
        contrastVi: "Lưu trước và lưu sau khi xóa.",
        pitfallVi: "Dù đã xóa vẫn dùng 消す trước 前に。"
      },
      "～ほうがいいですか": {
        structureJa:
          "動詞た形＋ほうがいいですか。二つの選択肢で迷っているとき、相手に助言を求めます。否定なら「消さないほうがいいですか」。",
        contrastJa: "残したほうがいいですか。／残してもいいですか。",
        contrastVi: "Hỏi nên giữ và xin phép giữ.",
        pitfallVi: "Tránh dùng 残します ngay trước ほう。"
      }
    },
    productionTasks: [
      {
        promptJa: "シフトの件で相談を切り出してください。",
        promptVi: "Mở lời xin bàn về ca trực.",
        modelJa: "シフトについて相談したいことがあります。",
        modelVi: "Em muốn bàn về ca trực."
      },
      {
        promptJa: "出張前に費用の相談を申し出てください。",
        promptVi: "Xin bàn chi phí trước chuyến đi.",
        modelJa: "出張費のことでご相談があります。",
        modelVi: "Em muốn hỏi về công tác phí."
      }
    ]
  },
  "j4-w04-l02": {
    dialogue: [
      turn(
        chief,
        "このページだけながいですね。",
        "このページだけながいですね。",
        "Riêng trang này dài nhỉ."
      ),
      turn(
        junior,
        "はい。同じデータがにけんあります。",
        "はい。おなじデータがにけんあります。",
        "Dạ. Có hai bản ghi giống nhau."
      ),
      turn(chief, "どことどこですか。", "どことどこですか。", "Chỗ nào với chỗ nào?"),
      turn(junior, "さいしょとさいごです。", "さいしょとさいごです。", "Đầu và cuối ạ."),
      turn(chief, "会社も同じですか。", "かいしゃもおなじですか。", "Cùng công ty à?"),
      turn(
        junior,
        "はい、どちらも山田商事です。",
        "はい、どちらもやまだしょうじです。",
        "Dạ, đều là Yamada."
      ),
      turn(
        chief,
        "担当の名前はどうですか。",
        "たんとうのなまえはどうですか。",
        "Tên người phụ trách thì sao?"
      ),
      turn(junior, "どちらも田中さんです。", "どちらもたなかさんです。", "Đều là anh Tanaka."),
      turn(
        chief,
        "では、ひづけを見てください。",
        "では、ひづけをみてください。",
        "Vậy xem ngày nhé."
      ),
      turn(junior, "きのうと今日です。", "きのうときょうです。", "Hôm qua và hôm nay ạ.")
    ],
    vocabulary: {
      重複: {
        collocationJa: "重複を探す",
        collocationVi: "tìm mục trùng",
        exampleJa: "予約表で名前の重複を探します。",
        exampleVi: "Tôi tìm tên trùng trong bảng đặt chỗ."
      },
      削除: {
        collocationJa: "削除を取り消す",
        collocationVi: "hủy thao tác xóa",
        exampleJa: "予約表の削除を取り消しました。",
        exampleVi: "Đã hủy xóa bảng đặt chỗ."
      },
      履歴: {
        collocationJa: "変更履歴",
        collocationVi: "lịch sử sửa",
        exampleJa: "予約表の変更履歴を見せてください。",
        exampleVi: "Cho tôi xem lịch sử sửa bảng đặt chỗ."
      },
      判断: {
        collocationJa: "判断を仰ぐ",
        collocationVi: "xin ý kiến quyết định",
        exampleJa: "予約表の修正は主任の判断を仰ぎます。",
        exampleVi: "Tôi xin ý kiến trưởng nhóm về việc sửa bảng đặt chỗ."
      },
      念のため: {
        collocationJa: "念のために控える",
        collocationVi: "ghi lại cho chắc",
        exampleJa: "念のため予約表の番号を控えました。",
        exampleVi: "Tôi ghi số trên bảng đặt chỗ cho chắc."
      },
      対応: {
        collocationJa: "対応を記録する",
        collocationVi: "ghi cách xử lý",
        exampleJa: "予約表の誤りへの対応を記録します。",
        exampleVi: "Tôi ghi cách xử lý lỗi trong bảng đặt chỗ."
      }
    },
    grammar: {
      "～前に": {
        structureJa:
          "動詞辞書形＋前に。後の動作を先にします。過去の出来事でも「調べた前に」とは言いません。名詞なら「作業の前に」。",
        contrastJa: "消す前に保存しました。／消してから保存しました。",
        contrastVi: "Lưu trước và lưu sau khi xóa.",
        pitfallVi: "Dù đã xóa vẫn dùng 消す trước 前に。"
      },
      "～ほうがいいですか": {
        structureJa:
          "動詞た形＋ほうがいいですか。二つの選択肢で迷っているとき、相手に助言を求めます。否定なら「消さないほうがいいですか」。",
        contrastJa: "残したほうがいいですか。／残してもいいですか。",
        contrastVi: "Hỏi nên giữ và xin phép giữ.",
        pitfallVi: "Tránh dùng 残します ngay trước ほう。"
      }
    },
    productionTasks: [
      {
        promptJa: "同じ注文が三件あると伝えてください。",
        promptVi: "Báo có ba đơn giống nhau.",
        modelJa: "同じ注文が三件あります。",
        modelVi: "Có ba đơn giống nhau."
      },
      {
        promptJa: "別の日に同じ予約が入ったと報告してください。",
        promptVi: "Báo hai đặt chỗ giống nhau khác ngày.",
        modelJa: "日付の違う同じ予約が二件あります。",
        modelVi: "Có hai đặt chỗ giống nhau khác ngày."
      }
    ]
  },
  "j4-w04-l03": {
    dialogue: [
      turn(
        chief,
        "ふるいデータがありませんね。",
        "ふるいデータがありませんね。",
        "Không thấy dữ liệu cũ nhỉ."
      ),
      turn(junior, "はい、けしました。", "はい、けしました。", "Dạ, em đã xóa."),
      turn(chief, "りれきは見ましたか。", "りれきはみましたか。", "Đã xem lịch sử chưa?"),
      turn(
        junior,
        "削除する前に確認しました。",
        "さくじょするまえにかくにんしました。",
        "Em đã kiểm tra trước khi xóa."
      ),
      turn(chief, "だれがいれたものですか。", "だれがいれたものですか。", "Ai nhập vậy?"),
      turn(
        junior,
        "きのう私がにどいれました。",
        "きのうわたしがにどいれました。",
        "Hôm qua em nhập hai lần."
      ),
      turn(chief, "コピーはありますか。", "コピーはありますか。", "Có bản sao không?"),
      turn(
        junior,
        "はい、このフォルダーにあります。",
        "はい、このフォルダーにあります。",
        "Dạ, trong thư mục này."
      ),
      turn(
        chief,
        "では、りゆうもメモしてください。",
        "では、りゆうもメモしてください。",
        "Vậy ghi cả lý do nhé."
      ),
      turn(
        junior,
        "はい、にゅうりょくミスとかきます。",
        "はい、にゅうりょくミスとかきます。",
        "Dạ, em sẽ ghi là lỗi nhập."
      )
    ],
    vocabulary: {
      重複: {
        collocationJa: "重複を探す",
        collocationVi: "tìm mục trùng",
        exampleJa: "注文一覧で名前の重複を探します。",
        exampleVi: "Tôi tìm tên trùng trong danh sách đơn."
      },
      削除: {
        collocationJa: "削除を取り消す",
        collocationVi: "hủy thao tác xóa",
        exampleJa: "注文一覧の削除を取り消しました。",
        exampleVi: "Đã hủy xóa danh sách đơn."
      },
      履歴: {
        collocationJa: "変更履歴",
        collocationVi: "lịch sử sửa",
        exampleJa: "注文一覧の変更履歴を見せてください。",
        exampleVi: "Cho tôi xem lịch sử sửa danh sách đơn."
      },
      判断: {
        collocationJa: "判断を仰ぐ",
        collocationVi: "xin ý kiến quyết định",
        exampleJa: "注文一覧の修正は主任の判断を仰ぎます。",
        exampleVi: "Tôi xin ý kiến trưởng nhóm về việc sửa danh sách đơn."
      },
      念のため: {
        collocationJa: "念のために控える",
        collocationVi: "ghi lại cho chắc",
        exampleJa: "念のため注文一覧の番号を控えました。",
        exampleVi: "Tôi ghi số trên danh sách đơn cho chắc."
      },
      対応: {
        collocationJa: "対応を記録する",
        collocationVi: "ghi cách xử lý",
        exampleJa: "注文一覧の誤りへの対応を記録します。",
        exampleVi: "Tôi ghi cách xử lý lỗi trong danh sách đơn."
      }
    },
    grammar: {
      "～前に": {
        structureJa:
          "動詞辞書形＋前に。後の動作を先にします。過去の出来事でも「調べた前に」とは言いません。名詞なら「作業の前に」。",
        contrastJa: "消す前に保存しました。／消してから保存しました。",
        contrastVi: "Lưu trước và lưu sau khi xóa.",
        pitfallVi: "Dù đã xóa vẫn dùng 消す trước 前に。"
      },
      "～ほうがいいですか": {
        structureJa:
          "動詞た形＋ほうがいいですか。二つの選択肢で迷っているとき、相手に助言を求めます。否定なら「消さないほうがいいですか」。",
        contrastJa: "残したほうがいいですか。／残してもいいですか。",
        contrastVi: "Hỏi nên giữ và xin phép giữ.",
        pitfallVi: "Tránh dùng 残します ngay trước ほう。"
      }
    },
    productionTasks: [
      {
        promptJa: "発送前に住所を確かめたと報告してください。",
        promptVi: "Báo đã kiểm địa chỉ trước khi gửi.",
        modelJa: "発送する前に住所を確認しました。",
        modelVi: "Tôi đã kiểm địa chỉ trước khi gửi."
      },
      {
        promptJa: "印刷前に部数を聞いたと伝えてください。",
        promptVi: "Nói đã hỏi số bản trước khi in.",
        modelJa: "印刷する前に部数を聞きました。",
        modelVi: "Tôi đã hỏi số bản trước khi in."
      }
    ]
  },
  "j4-w04-l04": {
    dialogue: [
      turn(junior, "こちらはメールだけです。", "こちらはメールだけです。", "Bản này chỉ có email."),
      turn(chief, "もうひとつはどうですか。", "もうひとつはどうですか。", "Bản kia thì sao?"),
      turn(
        junior,
        "電話だけです。どちらを残したほうがいいですか。",
        "でんわだけです。どちらをのこしたほうがいいですか。",
        "Chỉ có số điện thoại. Nên giữ bản nào?"
      ),
      turn(chief, "どちらもひつようですね。", "どちらもひつようですね。", "Cần cả hai đấy."),
      turn(junior, "ひとつにまとめますか。", "ひとつにまとめますか。", "Gộp thành một ạ?"),
      turn(
        chief,
        "その前に、同じ方か確認しましょう。",
        "そのまえに、おなじかたかかくにんしましょう。",
        "Trước hết kiểm tra có cùng người không."
      ),
      turn(
        junior,
        "営業の田中さんに聞きますか。",
        "えいぎょうのたなかさんにききますか。",
        "Hỏi anh Tanaka bên kinh doanh ạ?"
      ),
      turn(chief, "はい、私から聞きます。", "はい、わたしからききます。", "Ừ, để chị hỏi."),
      turn(
        junior,
        "では、おへんじをまちます。",
        "では、おへんじをまちます。",
        "Vậy em đợi trả lời."
      ),
      turn(
        chief,
        "それまでけさないでくださいね。",
        "それまでけさないでくださいね。",
        "Trước đó đừng xóa nhé."
      )
    ],
    vocabulary: {
      重複: {
        collocationJa: "重複を探す",
        collocationVi: "tìm mục trùng",
        exampleJa: "配送記録で名前の重複を探します。",
        exampleVi: "Tôi tìm tên trùng trong sổ giao hàng."
      },
      削除: {
        collocationJa: "削除を取り消す",
        collocationVi: "hủy thao tác xóa",
        exampleJa: "配送記録の削除を取り消しました。",
        exampleVi: "Đã hủy xóa sổ giao hàng."
      },
      履歴: {
        collocationJa: "変更履歴",
        collocationVi: "lịch sử sửa",
        exampleJa: "配送記録の変更履歴を見せてください。",
        exampleVi: "Cho tôi xem lịch sử sửa sổ giao hàng."
      },
      判断: {
        collocationJa: "判断を仰ぐ",
        collocationVi: "xin ý kiến quyết định",
        exampleJa: "配送記録の修正は主任の判断を仰ぎます。",
        exampleVi: "Tôi xin ý kiến trưởng nhóm về việc sửa sổ giao hàng."
      },
      念のため: {
        collocationJa: "念のために控える",
        collocationVi: "ghi lại cho chắc",
        exampleJa: "念のため配送記録の番号を控えました。",
        exampleVi: "Tôi ghi số trên sổ giao hàng cho chắc."
      },
      対応: {
        collocationJa: "対応を記録する",
        collocationVi: "ghi cách xử lý",
        exampleJa: "配送記録の誤りへの対応を記録します。",
        exampleVi: "Tôi ghi cách xử lý lỗi trong sổ giao hàng."
      }
    },
    grammar: {
      "～前に": {
        structureJa:
          "動詞辞書形＋前に。後の動作を先にします。過去の出来事でも「調べた前に」とは言いません。名詞なら「作業の前に」。",
        contrastJa: "消す前に保存しました。／消してから保存しました。",
        contrastVi: "Lưu trước và lưu sau khi xóa.",
        pitfallVi: "Dù đã xóa vẫn dùng 消す trước 前に。"
      },
      "～ほうがいいですか": {
        structureJa:
          "動詞た形＋ほうがいいですか。二つの選択肢で迷っているとき、相手に助言を求めます。否定なら「消さないほうがいいですか」。",
        contrastJa: "残したほうがいいですか。／残してもいいですか。",
        contrastVi: "Hỏi nên giữ và xin phép giữ.",
        pitfallVi: "Tránh dùng 残します ngay trước ほう。"
      }
    },
    productionTasks: [
      {
        promptJa: "二枚の写真のどちらを使うか相談してください。",
        promptVi: "Hỏi nên dùng ảnh nào trong hai ảnh.",
        modelJa: "どちらの写真を使ったほうがいいですか。",
        modelVi: "Nên dùng ảnh nào ạ?"
      },
      {
        promptJa: "二つの番号を両方残すべきか聞いてください。",
        promptVi: "Hỏi nên giữ cả hai số không.",
        modelJa: "番号は両方残したほうがいいですか。",
        modelVi: "Nên giữ cả hai số ạ?"
      }
    ]
  },
  "j4-w04-l05": {
    dialogue: [
      turn(
        chief,
        "このデータは課長に相談します。",
        "このデータはかちょうにそうだんします。",
        "Chị sẽ hỏi trưởng phòng về dữ liệu này."
      ),
      turn(
        junior,
        "それまではほりゅうですね。",
        "それまではほりゅうですね。",
        "Trong lúc đó tạm gác nhỉ."
      ),
      turn(
        chief,
        "はい、あとで私から連絡します。",
        "はい、あとでわたしかられんらくします。",
        "Ừ, lát chị báo."
      ),
      turn(
        junior,
        "判断がきまったらたいおうします。",
        "はんだんがきまったらたいおうします。",
        "Khi có quyết định em sẽ xử lý."
      ),
      turn(
        chief,
        "まつあいだに、ほかの会社も見てください。",
        "まつあいだに、ほかのかいしゃもみてください。",
        "Trong khi chờ, xem cả công ty khác nhé."
      ),
      turn(
        junior,
        "同じ名前をさがせばいいですか。",
        "おなじなまえをさがせばいいですか。",
        "Tìm tên giống nhau ạ?"
      ),
      turn(
        chief,
        "はい、しるしだけつけてください。",
        "はい、しるしだけつけてください。",
        "Ừ, chỉ đánh dấu thôi."
      ),
      turn(junior, "まるでいいですか。", "まるでいいですか。", "Khoanh tròn nhé?"),
      turn(
        chief,
        "ええ、あとで分かるようにしてください。",
        "ええ、あとでわかるようにしてください。",
        "Ừ, sao cho sau nhận ra được."
      ),
      turn(
        junior,
        "では、まるをつけておきます。",
        "では、まるをつけておきます。",
        "Vậy em khoanh tròn sẵn."
      )
    ],
    vocabulary: {
      重複: {
        collocationJa: "重複を探す",
        collocationVi: "tìm mục trùng",
        exampleJa: "会員リストで名前の重複を探します。",
        exampleVi: "Tôi tìm tên trùng trong danh sách hội viên."
      },
      削除: {
        collocationJa: "削除を取り消す",
        collocationVi: "hủy thao tác xóa",
        exampleJa: "会員リストの削除を取り消しました。",
        exampleVi: "Đã hủy xóa danh sách hội viên."
      },
      履歴: {
        collocationJa: "変更履歴",
        collocationVi: "lịch sử sửa",
        exampleJa: "会員リストの変更履歴を見せてください。",
        exampleVi: "Cho tôi xem lịch sử sửa danh sách hội viên."
      },
      判断: {
        collocationJa: "判断を仰ぐ",
        collocationVi: "xin ý kiến quyết định",
        exampleJa: "会員リストの修正は主任の判断を仰ぎます。",
        exampleVi: "Tôi xin ý kiến trưởng nhóm về việc sửa danh sách hội viên."
      },
      念のため: {
        collocationJa: "念のために控える",
        collocationVi: "ghi lại cho chắc",
        exampleJa: "念のため会員リストの番号を控えました。",
        exampleVi: "Tôi ghi số trên danh sách hội viên cho chắc."
      },
      対応: {
        collocationJa: "対応を記録する",
        collocationVi: "ghi cách xử lý",
        exampleJa: "会員リストの誤りへの対応を記録します。",
        exampleVi: "Tôi ghi cách xử lý lỗi trong danh sách hội viên."
      }
    },
    grammar: {
      "～前に": {
        structureJa:
          "動詞辞書形＋前に。後の動作を先にします。過去の出来事でも「調べた前に」とは言いません。名詞なら「作業の前に」。",
        contrastJa: "消す前に保存しました。／消してから保存しました。",
        contrastVi: "Lưu trước và lưu sau khi xóa.",
        pitfallVi: "Dù đã xóa vẫn dùng 消す trước 前に。"
      },
      "～ほうがいいですか": {
        structureJa:
          "動詞た形＋ほうがいいですか。二つの選択肢で迷っているとき、相手に助言を求めます。否定なら「消さないほうがいいですか」。",
        contrastJa: "残したほうがいいですか。／残してもいいですか。",
        contrastVi: "Hỏi nên giữ và xin phép giữ.",
        pitfallVi: "Tránh dùng 残します ngay trước ほう。"
      }
    },
    productionTasks: [
      {
        promptJa: "予算が決まった後に注文すると伝えてください。",
        promptVi: "Hứa đặt hàng khi chốt ngân sách.",
        modelJa: "予算が決まったら注文します。",
        modelVi: "Chốt ngân sách xong tôi sẽ đặt hàng."
      },
      {
        promptJa: "許可を待って修正すると報告してください。",
        promptVi: "Báo đợi phép rồi sửa.",
        modelJa: "許可が出たら修正します。",
        modelVi: "Có phép tôi sẽ sửa."
      }
    ]
  },
  "j4-w04-review": {
    dialogue: [
      turn(
        junior,
        "主任、リストのことで相談です。",
        "しゅにん、リストのことでそうだんです。",
        "Em muốn hỏi về danh sách."
      ),
      turn(chief, "また同じ名前ですか。", "またおなじなまえですか。", "Lại trùng tên à?"),
      turn(junior, "はい、にけんあります。", "はい、にけんあります。", "Dạ, hai mục."),
      turn(
        chief,
        "けす前になにを見ましたか。",
        "けすまえになにをみましたか。",
        "Trước khi xóa em xem gì?"
      ),
      turn(
        junior,
        "まだけしていません。りれきを見ました。",
        "まだけしていません。りれきをみました。",
        "Em chưa xóa. Em đã xem lịch sử."
      ),
      turn(chief, "どちらがあたらしいですか。", "どちらがあたらしいですか。", "Bản nào mới hơn?"),
      turn(
        junior,
        "したです。したをのこしたほうがいいですか。",
        "したです。したをのこしたほうがいいですか。",
        "Bản dưới. Nên giữ bản dưới ạ?"
      ),
      turn(
        chief,
        "はい、でもさきにコピーをとってください。",
        "はい、でもさきにコピーをとってください。",
        "Ừ, nhưng sao lưu trước nhé."
      ),
      turn(
        junior,
        "では、コピーのあとで上をけします。",
        "では、コピーのあとでうえをけします。",
        "Vậy sao lưu rồi em xóa bản trên."
      ),
      turn(
        chief,
        "はい、結果をしらせてください。",
        "はい、けっかをしらせてください。",
        "Ừ, báo kết quả nhé."
      )
    ],
    vocabulary: {
      重複: {
        collocationJa: "重複を探す",
        collocationVi: "tìm mục trùng",
        exampleJa: "申込書で名前の重複を探します。",
        exampleVi: "Tôi tìm tên trùng trong đơn đăng ký."
      },
      削除: {
        collocationJa: "削除を取り消す",
        collocationVi: "hủy thao tác xóa",
        exampleJa: "申込書の削除を取り消しました。",
        exampleVi: "Đã hủy xóa đơn đăng ký."
      },
      履歴: {
        collocationJa: "変更履歴",
        collocationVi: "lịch sử sửa",
        exampleJa: "申込書の変更履歴を見せてください。",
        exampleVi: "Cho tôi xem lịch sử sửa đơn đăng ký."
      },
      判断: {
        collocationJa: "判断を仰ぐ",
        collocationVi: "xin ý kiến quyết định",
        exampleJa: "申込書の修正は主任の判断を仰ぎます。",
        exampleVi: "Tôi xin ý kiến trưởng nhóm về việc sửa đơn đăng ký."
      },
      念のため: {
        collocationJa: "念のために控える",
        collocationVi: "ghi lại cho chắc",
        exampleJa: "念のため申込書の番号を控えました。",
        exampleVi: "Tôi ghi số trên đơn đăng ký cho chắc."
      },
      対応: {
        collocationJa: "対応を記録する",
        collocationVi: "ghi cách xử lý",
        exampleJa: "申込書の誤りへの対応を記録します。",
        exampleVi: "Tôi ghi cách xử lý lỗi trong đơn đăng ký."
      }
    },
    grammar: {
      "～前に": {
        structureJa:
          "動詞辞書形＋前に。後の動作を先にします。過去の出来事でも「調べた前に」とは言いません。名詞なら「作業の前に」。",
        contrastJa: "消す前に保存しました。／消してから保存しました。",
        contrastVi: "Lưu trước và lưu sau khi xóa.",
        pitfallVi: "Dù đã xóa vẫn dùng 消す trước 前に。"
      },
      "～ほうがいいですか": {
        structureJa:
          "動詞た形＋ほうがいいですか。二つの選択肢で迷っているとき、相手に助言を求めます。否定なら「消さないほうがいいですか」。",
        contrastJa: "残したほうがいいですか。／残してもいいですか。",
        contrastVi: "Hỏi nên giữ và xin phép giữ.",
        pitfallVi: "Tránh dùng 残します ngay trước ほう。"
      }
    },
    productionTasks: [
      {
        promptJa: "同名の客が二人います。確認方法を相談してください。",
        promptVi: "Có hai khách trùng tên, hỏi cách kiểm tra.",
        modelJa: "同じ名前の方が二人います。住所を確認したほうがいいですか。",
        modelVi: "Có hai người trùng tên. Nên kiểm địa chỉ ạ?"
      },
      {
        promptJa: "削除前の準備と許可後の行動を伝えてください。",
        promptVi: "Nêu chuẩn bị trước khi xóa và việc sau khi được phép.",
        modelJa: "削除前に控えを取り、許可が出たら消します。",
        modelVi: "Tôi sao lưu trước và xóa khi được phép."
      }
    ]
  },
  "j4-w04-checkpoint": {
    dialogue: [
      turn(
        chief,
        "お客様からメールがきました。",
        "おきゃくさまからメールがきました。",
        "Khách vừa gửi email."
      ),
      turn(junior, "どんなメールですか。", "どんなメールですか。", "Nội dung gì ạ?"),
      turn(
        chief,
        "案内がにかいとどいたそうです。",
        "あんないがにかいとどいたそうです。",
        "Họ nói nhận thông báo hai lần."
      ),
      turn(
        junior,
        "相談ですが、メールのリストを見てもいいですか。",
        "そうだんですが、メールのリストをみてもいいですか。",
        "Cho em xin xem danh sách email nhé?"
      ),
      turn(chief, "はい、ここです。", "はい、ここです。", "Đây em."),
      turn(
        junior,
        "同じアドレスがにけんありますね。",
        "おなじアドレスがにけんありますね。",
        "Có hai mục cùng địa chỉ nhỉ."
      ),
      turn(chief, "ひとつけせますか。", "ひとつけせますか。", "Xóa một mục được không?"),
      turn(
        junior,
        "その前に担当を確認しました。部署が違います。",
        "そのまえにたんとうをかくにんしました。ぶしょがちがいます。",
        "Em đã kiểm người phụ trách trước. Khác phòng ạ."
      ),
      turn(
        chief,
        "では、どちらをのこすか私が聞きます。",
        "では、どちらをのこすかわたしがききます。",
        "Vậy chị hỏi xem giữ bên nào."
      ),
      turn(
        junior,
        "はい、きまったらリストをなおします。",
        "はい、きまったらリストをなおします。",
        "Dạ, chốt xong em sửa danh sách."
      )
    ],
    vocabulary: {
      重複: {
        collocationJa: "重複を探す",
        collocationVi: "tìm mục trùng",
        exampleJa: "請求書で名前の重複を探します。",
        exampleVi: "Tôi tìm tên trùng trong hóa đơn."
      },
      削除: {
        collocationJa: "削除を取り消す",
        collocationVi: "hủy thao tác xóa",
        exampleJa: "請求書の削除を取り消しました。",
        exampleVi: "Đã hủy xóa hóa đơn."
      },
      履歴: {
        collocationJa: "変更履歴",
        collocationVi: "lịch sử sửa",
        exampleJa: "請求書の変更履歴を見せてください。",
        exampleVi: "Cho tôi xem lịch sử sửa hóa đơn."
      },
      判断: {
        collocationJa: "判断を仰ぐ",
        collocationVi: "xin ý kiến quyết định",
        exampleJa: "請求書の修正は主任の判断を仰ぎます。",
        exampleVi: "Tôi xin ý kiến trưởng nhóm về việc sửa hóa đơn."
      },
      念のため: {
        collocationJa: "念のために控える",
        collocationVi: "ghi lại cho chắc",
        exampleJa: "念のため請求書の番号を控えました。",
        exampleVi: "Tôi ghi số trên hóa đơn cho chắc."
      },
      対応: {
        collocationJa: "対応を記録する",
        collocationVi: "ghi cách xử lý",
        exampleJa: "請求書の誤りへの対応を記録します。",
        exampleVi: "Tôi ghi cách xử lý lỗi trong hóa đơn."
      }
    },
    grammar: {
      "～前に": {
        structureJa:
          "動詞辞書形＋前に。後の動作を先にします。過去の出来事でも「調べた前に」とは言いません。名詞なら「作業の前に」。",
        contrastJa: "消す前に保存しました。／消してから保存しました。",
        contrastVi: "Lưu trước và lưu sau khi xóa.",
        pitfallVi: "Dù đã xóa vẫn dùng 消す trước 前に。"
      },
      "～ほうがいいですか": {
        structureJa:
          "動詞た形＋ほうがいいですか。二つの選択肢で迷っているとき、相手に助言を求めます。否定なら「消さないほうがいいですか」。",
        contrastJa: "残したほうがいいですか。／残してもいいですか。",
        contrastVi: "Hỏi nên giữ và xin phép giữ.",
        pitfallVi: "Tránh dùng 残します ngay trước ほう。"
      }
    },
    productionTasks: [
      {
        promptJa: "重複した請求について相談を始めてください。",
        promptVi: "Mở lời hỏi về yêu cầu thanh toán trùng.",
        modelJa: "請求が二件あります。確認の前に相談してもいいですか。",
        modelVi: "Có hai yêu cầu. Cho em hỏi trước khi kiểm tra nhé?"
      },
      {
        promptJa: "連絡先を残すか聞き、次の行動を伝えてください。",
        promptVi: "Hỏi có giữ liên hệ và nêu bước tiếp.",
        modelJa: "古い連絡先も残したほうがいいですか。決まったら更新します。",
        modelVi: "Nên giữ cả liên hệ cũ ạ? Chốt xong em cập nhật."
      }
    ]
  }
};
