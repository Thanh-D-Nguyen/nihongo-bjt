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
      turn(chief, "今ならいいですよ。", "いまならいいですよ。", "Giờ chị rảnh đấy."),
      turn(
        junior,
        "このリストを見ていただけますか。",
        "このリストをみていただけますか。",
        "Chị xem danh sách này nhé?"
      ),
      turn(chief, "このお客様ですか。", "このおきゃくさまですか。", "Khách này à?"),
      turn(
        junior,
        "はい、下にも同じ名前があります。",
        "はい、したにもおなじなまえがあります。",
        "Dạ, dưới cũng có tên này."
      ),
      turn(chief, "もう消しましたか。", "もうけしましたか。", "Em xóa chưa?"),
      turn(
        junior,
        "いいえ、まだそのままです。",
        "いいえ、まだそのままです。",
        "Chưa, em vẫn để nguyên."
      ),
      turn(
        chief,
        "では、まず電話を比べましょう。",
        "では、まずでんわをくらべましょう。",
        "Vậy so số điện thoại trước nhé."
      ),
      turn(junior, "ここにあります。", "ここにあります。", "Ở đây ạ."),
      turn(
        chief,
        "あれ、最後が違いますね。",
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
          "動詞辞書形＋前に。先に調べたのは送り先です。例：返信する前に宛先を調べました。",
        contrastJa: "返信する前に宛先を調べました。／返信した後で宛先を調べました。",
        contrastVi: "Tra địa chỉ trước và sau khi trả lời.",
        pitfallVi: "Dù đã tra vẫn dùng 返信する."
      },
      "～ほうがいいですか": {
        structureJa:
          "動詞た形＋ほうがいいですか。上司にも見せる必要があるか相談します。例：このメールは課長にも見せたほうがいいですか？",
        contrastJa:
          "このメールは課長にも見せたほうがいいですか？／このメールを課長に見せてもいいですか？",
        contrastVi: "Xin lời khuyên và xin phép cho trưởng phòng xem.",
        pitfallVi: "見せた chưa có nghĩa là đã cho xem."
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
        "このページだけ長いですね。",
        "このページだけながいですね。",
        "Riêng trang này dài nhỉ."
      ),
      turn(
        junior,
        "はい。同じデータが二件あります。",
        "はい。おなじデータがにけんあります。",
        "Dạ. Có hai bản ghi giống nhau."
      ),
      turn(chief, "どことどこですか。", "どことどこですか。", "Chỗ nào với chỗ nào?"),
      turn(junior, "最初と最後です。", "さいしょとさいごです。", "Đầu và cuối ạ."),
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
        "では、日付を見てください。",
        "では、ひづけをみてください。",
        "Vậy xem ngày nhé."
      ),
      turn(junior, "昨日と今日です。", "きのうときょうです。", "Hôm qua và hôm nay ạ.")
    ],
    vocabulary: {
      重複: {
        collocationJa: "重複を探す",
        collocationVi: "tìm mục trùng",
        exampleJa: "予約が重複しています。",
        exampleVi: "Đặt chỗ bị trùng."
      },
      削除: {
        collocationJa: "削除を取り消す",
        collocationVi: "hủy thao tác xóa",
        exampleJa: "この行は削除できますか。",
        exampleVi: "Xóa dòng này được không?"
      },
      履歴: {
        collocationJa: "変更履歴",
        collocationVi: "lịch sử sửa",
        exampleJa: "予約の履歴が残っています。",
        exampleVi: "Vẫn còn lịch sử đặt chỗ."
      },
      判断: {
        collocationJa: "判断を仰ぐ",
        collocationVi: "xin ý kiến quyết định",
        exampleJa: "名前だけでは判断できません。",
        exampleVi: "Chỉ tên thì không kết luận được."
      },
      念のため: {
        collocationJa: "念のために控える",
        collocationVi: "ghi lại cho chắc",
        exampleJa: "念のため人数も聞きました。",
        exampleVi: "Tôi hỏi cả số người cho chắc."
      },
      対応: {
        collocationJa: "対応を記録する",
        collocationVi: "ghi cách xử lý",
        exampleJa: "急な変更にも対応します。",
        exampleVi: "Chúng tôi xử lý cả thay đổi gấp."
      }
    },
    grammar: {
      "～前に": {
        structureJa:
          "動詞辞書形＋前に。両端を先に見ると、同じ名前に気づきやすくなります。例：表を直す前に両端の名前を比べます。",
        contrastJa: "表を直す前に両端の名前を比べます。／表を直しながら名前を比べます。",
        contrastVi: "So trước khi sửa và vừa sửa vừa so.",
        pitfallVi: "両端 chỉ hai đầu bảng."
      },
      "～ほうがいいですか": {
        structureJa:
          "動詞た形＋ほうがいいですか。二行のうち、どちらを残すか迷っています。例：最後の行を残したほうがいいですか？",
        contrastJa: "最後の行を残したほうがいいですか？／最後の行を残せますか？",
        contrastVi: "Nên giữ dòng cuối hay có thể giữ được không.",
        pitfallVi: "残す đổi thành 残した."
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
        "古いデータがありませんね。",
        "ふるいデータがありませんね。",
        "Không thấy dữ liệu cũ nhỉ."
      ),
      turn(junior, "はい、消しました。", "はい、けしました。", "Dạ, em đã xóa."),
      turn(chief, "履歴は見ましたか。", "りれきはみましたか。", "Đã xem lịch sử chưa?"),
      turn(
        junior,
        "削除する前に確認しました。",
        "さくじょするまえにかくにんしました。",
        "Em đã kiểm tra trước khi xóa."
      ),
      turn(chief, "誰が入れたものですか。", "だれがいれたものですか。", "Ai nhập vậy?"),
      turn(
        junior,
        "昨日、私が二度、入れました。",
        "きのう、わたしがにど、いれました。",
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
        "では、理由もメモしてください。",
        "では、りゆうもメモしてください。",
        "Vậy ghi cả lý do nhé."
      ),
      turn(
        junior,
        "はい、入力ミスと書きます。",
        "はい、にゅうりょくミスとかきます。",
        "Dạ, em sẽ ghi là lỗi nhập."
      )
    ],
    vocabulary: {
      重複: {
        collocationJa: "重複を探す",
        collocationVi: "tìm mục trùng",
        exampleJa: "注文の重複に気づきました。",
        exampleVi: "Tôi nhận ra đơn trùng."
      },
      削除: {
        collocationJa: "削除を取り消す",
        collocationVi: "hủy thao tác xóa",
        exampleJa: "削除する理由を入力します。",
        exampleVi: "Tôi nhập lý do xóa."
      },
      履歴: {
        collocationJa: "変更履歴",
        collocationVi: "lịch sử sửa",
        exampleJa: "購入履歴を開いてください。",
        exampleVi: "Hãy mở lịch sử mua hàng."
      },
      判断: {
        collocationJa: "判断を仰ぐ",
        collocationVi: "xin ý kiến quyết định",
        exampleJa: "正しいかどうか判断してください。",
        exampleVi: "Hãy xem có đúng không."
      },
      念のため: {
        collocationJa: "念のために控える",
        collocationVi: "ghi lại cho chắc",
        exampleJa: "念のため注文を読み上げます。",
        exampleVi: "Tôi đọc lại đơn cho chắc."
      },
      対応: {
        collocationJa: "対応を記録する",
        collocationVi: "ghi cách xử lý",
        exampleJa: "対応が早くて助かりました。",
        exampleVi: "May nhờ anh xử lý nhanh."
      }
    },
    grammar: {
      "～前に": {
        structureJa:
          "動詞辞書形＋前に。コピーを取った後で記録を消しました。例：古い記録を消す前にコピーを取りました。",
        contrastJa:
          "古い記録を消す前にコピーを取りました。／古い記録を消してからコピーを探しました。",
        contrastVi: "Sao lưu trước khi xóa và tìm bản sao sau khi xóa.",
        pitfallVi: "消す đứng trước 前に kể cả khi đã xóa."
      },
      "～ほうがいいですか": {
        structureJa:
          "動詞た形＋ほうがいいですか。削除は済み、報告が必要かを聞いています。例：削除した件も報告したほうがいいですか？",
        contrastJa: "削除した件も報告したほうがいいですか？／削除した件は報告済みですか？",
        contrastVi: "Hỏi nên báo và hỏi đã báo chưa.",
        pitfallVi: "済み diễn tả việc hoàn tất."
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
      turn(chief, "もう一つはどうですか。", "もうひとつはどうですか。", "Bản kia thì sao?"),
      turn(
        junior,
        "電話だけです。どちらを残したほうがいいですか。",
        "でんわだけです。どちらをのこしたほうがいいですか。",
        "Chỉ có số điện thoại. Nên giữ bản nào?"
      ),
      turn(chief, "どちらも必要ですね。", "どちらもひつようですね。", "Cần cả hai đấy."),
      turn(junior, "一つにまとめますか。", "ひとつにまとめますか。", "Gộp thành một ạ?"),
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
      turn(junior, "では、お返事を待ちます。", "では、おへんじをまちます。", "Vậy em đợi trả lời."),
      turn(
        chief,
        "それまで消さないでくださいね。",
        "それまでけさないでくださいね。",
        "Trước đó đừng xóa nhé."
      )
    ],
    vocabulary: {
      重複: {
        collocationJa: "重複を探す",
        collocationVi: "tìm mục trùng",
        exampleJa: "番号の重複はありません。",
        exampleVi: "Không có mã trùng."
      },
      削除: {
        collocationJa: "削除を取り消す",
        collocationVi: "hủy thao tác xóa",
        exampleJa: "古い住所を削除しました。",
        exampleVi: "Tôi đã xóa địa chỉ cũ."
      },
      履歴: {
        collocationJa: "変更履歴",
        collocationVi: "lịch sử sửa",
        exampleJa: "配送履歴はどこですか。",
        exampleVi: "Lịch sử giao hàng ở đâu?"
      },
      判断: {
        collocationJa: "判断を仰ぐ",
        collocationVi: "xin ý kiến quyết định",
        exampleJa: "一人で判断しないでください。",
        exampleVi: "Đừng tự quyết một mình."
      },
      念のため: {
        collocationJa: "念のために控える",
        collocationVi: "ghi lại cho chắc",
        exampleJa: "念のため地図を持ちます。",
        exampleVi: "Tôi mang bản đồ cho chắc."
      },
      対応: {
        collocationJa: "対応を記録する",
        collocationVi: "ghi cách xử lý",
        exampleJa: "再配達は明日対応します。",
        exampleVi: "Mai tôi xử lý việc giao lại."
      }
    },
    grammar: {
      "～前に": {
        structureJa:
          "動詞辞書形＋前に。番号が消えないように先に書いておきます。例：二件をまとめる前に電話番号を控えます。",
        contrastJa: "二件をまとめる前に電話番号を控えます。／二件をまとめた後で番号を控えます。",
        contrastVi: "Ghi số trước và sau khi gộp.",
        pitfallVi: "まとめる ở dạng từ điển."
      },
      "～ほうがいいですか": {
        structureJa:
          "動詞た形＋ほうがいいですか。電話番号のほかに何を残すか聞きます。例：メールのアドレスも残したほうがいいですか？",
        contrastJa: "メールのアドレスも残したほうがいいですか？／アドレスも残しましょうか？",
        contrastVi: "Xin ý kiến giữ địa chỉ và đề nghị giữ giúp.",
        pitfallVi: "も thêm địa chỉ vào thông tin cần giữ."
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
        "それまでは保留ですね。",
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
        "判断が決まったら対応します。",
        "はんだんがきまったらたいおうします。",
        "Khi có quyết định em sẽ xử lý."
      ),
      turn(
        chief,
        "待つ間に、ほかの会社も見てください。",
        "まつあいだに、ほかのかいしゃもみてください。",
        "Trong khi chờ, xem cả công ty khác nhé."
      ),
      turn(
        junior,
        "同じ名前を探せばいいですか。",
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
        exampleJa: "重複した会員番号を調べます。",
        exampleVi: "Tôi kiểm mã hội viên trùng."
      },
      削除: {
        collocationJa: "削除を取り消す",
        collocationVi: "hủy thao tác xóa",
        exampleJa: "削除の許可を待っています。",
        exampleVi: "Tôi đang chờ phép xóa."
      },
      履歴: {
        collocationJa: "変更履歴",
        collocationVi: "lịch sử sửa",
        exampleJa: "利用履歴も消えますか。",
        exampleVi: "Lịch sử sử dụng cũng mất à?"
      },
      判断: {
        collocationJa: "判断を仰ぐ",
        collocationVi: "xin ý kiến quyết định",
        exampleJa: "最後の判断は店長に任せます。",
        exampleVi: "Tôi để quản lý quyết định cuối."
      },
      念のため: {
        collocationJa: "念のために控える",
        collocationVi: "ghi lại cho chắc",
        exampleJa: "念のため本人に確認しましょう。",
        exampleVi: "Cứ hỏi chính chủ cho chắc."
      },
      対応: {
        collocationJa: "対応を記録する",
        collocationVi: "ghi cách xử lý",
        exampleJa: "電話での対応は五時までです。",
        exampleVi: "Chúng tôi tiếp điện thoại đến năm giờ."
      }
    },
    grammar: {
      "～前に": {
        structureJa:
          "動詞辞書形＋前に。判断する人と資料をそろえる人が違います。例：課長が判断する前に資料をそろえます。",
        contrastJa:
          "課長が判断する前に資料をそろえます。／課長の判断を待ってから資料をそろえます。",
        contrastVi: "Chuẩn bị trước quyết định và đợi quyết định rồi làm.",
        pitfallVi: "課長が là chủ thể của 判断する."
      },
      "～ほうがいいですか": {
        structureJa:
          "動詞た形＋ほうがいいですか。いつまで保留するかも一緒に相談します。例：返事が来るまで保留にしたほうがいいですか？",
        contrastJa: "返事が来るまで保留にしたほうがいいですか？／返事が来るまで保留にします。",
        contrastVi: "Hỏi có nên tạm gác và thông báo sẽ tạm gác.",
        pitfallVi: "保留にした đi với ほう."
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
      turn(junior, "はい、二件あります。", "はい、にけんあります。", "Dạ, hai mục."),
      turn(
        chief,
        "消す前に何を見ましたか。",
        "けすまえになにをみましたか。",
        "Trước khi xóa em xem gì?"
      ),
      turn(
        junior,
        "まだ消していません。履歴を見ました。",
        "まだけしていません。りれきをみました。",
        "Em chưa xóa. Em đã xem lịch sử."
      ),
      turn(chief, "どちらが新しいですか。", "どちらがあたらしいですか。", "Bản nào mới hơn?"),
      turn(
        junior,
        "下です。下を残したほうがいいですか。",
        "したです。したをのこしたほうがいいですか。",
        "Bản dưới. Nên giữ bản dưới ạ?"
      ),
      turn(
        chief,
        "はい、でも先にコピーを取ってください。",
        "はい、でもさきにコピーをとってください。",
        "Ừ, nhưng sao lưu trước nhé."
      ),
      turn(
        junior,
        "では、コピーのあとで上を消します。",
        "では、コピーのあとでうえをけします。",
        "Vậy sao lưu rồi em xóa bản trên."
      ),
      turn(
        chief,
        "はい、結果を知らせてください。",
        "はい、けっかをしらせてください。",
        "Ừ, báo kết quả nhé."
      )
    ],
    vocabulary: {
      重複: {
        collocationJa: "重複を探す",
        collocationVi: "tìm mục trùng",
        exampleJa: "重複を防ぐ方法があります。",
        exampleVi: "Có cách ngăn trùng lặp."
      },
      削除: {
        collocationJa: "削除を取り消す",
        collocationVi: "hủy thao tác xóa",
        exampleJa: "添付した写真だけ削除します。",
        exampleVi: "Tôi chỉ xóa ảnh đính kèm."
      },
      履歴: {
        collocationJa: "変更履歴",
        collocationVi: "lịch sử sửa",
        exampleJa: "送信履歴を見直しました。",
        exampleVi: "Tôi đã xem lại lịch sử gửi."
      },
      判断: {
        collocationJa: "判断を仰ぐ",
        collocationVi: "xin ý kiến quyết định",
        exampleJa: "判断に迷ったら聞いてください。",
        exampleVi: "Phân vân thì cứ hỏi."
      },
      念のため: {
        collocationJa: "念のために控える",
        collocationVi: "ghi lại cho chắc",
        exampleJa: "念のため控えを残します。",
        exampleVi: "Tôi giữ bản sao cho chắc."
      },
      対応: {
        collocationJa: "対応を記録する",
        collocationVi: "ghi cách xử lý",
        exampleJa: "担当が順番に対応します。",
        exampleVi: "Người phụ trách xử lý lần lượt."
      }
    },
    grammar: {
      "～前に": {
        structureJa:
          "動詞辞書形＋前に。名前だけで同じ人だと決めず、会社名を調べます。例：名前を消す前に会社名も見てください。",
        contrastJa: "名前を消す前に会社名も見てください。／名前を消して会社名だけ残してください。",
        contrastVi: "Xem cả tên công ty trước và chỉ giữ tên công ty.",
        pitfallVi: "消して không diễn tả bước kiểm tra trước."
      },
      "～ほうがいいですか": {
        structureJa:
          "動詞た形＋ほうがいいですか。名前が同じ二人をどう登録するかの相談です。例：同じ名前でも別々に登録したほうがいいですか？",
        contrastJa: "同じ名前でも別々に登録したほうがいいですか？／同じ名前でも登録できますか？",
        contrastVi: "Hỏi nên tách hai mục và hỏi hệ thống cho phép không.",
        pitfallVi: "別々に nghĩa là riêng từng người."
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
        "お客様からメールが来ました。",
        "おきゃくさまからメールがきました。",
        "Khách vừa gửi email."
      ),
      turn(junior, "どんなメールですか。", "どんなメールですか。", "Nội dung gì ạ?"),
      turn(
        chief,
        "案内が二回、届いたそうです。",
        "あんないがにかい、とどいたそうです。",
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
        "同じアドレスが二件ありますね。",
        "おなじアドレスがにけんありますね。",
        "Có hai mục cùng địa chỉ nhỉ."
      ),
      turn(chief, "一つ消せますか。", "ひとつけせますか。", "Xóa một mục được không?"),
      turn(
        junior,
        "その前に担当を確認しました。部署が違います。",
        "そのまえにたんとうをかくにんしました。ぶしょがちがいます。",
        "Em đã kiểm người phụ trách trước. Khác phòng ạ."
      ),
      turn(
        chief,
        "では、どちらを残すか私が聞きます。",
        "では、どちらをのこすかわたしがききます。",
        "Vậy chị hỏi xem giữ bên nào."
      ),
      turn(
        junior,
        "はい、決まったらリストを直します。",
        "はい、きまったらリストをなおします。",
        "Dạ, chốt xong em sửa danh sách."
      )
    ],
    vocabulary: {
      重複: {
        collocationJa: "重複を探す",
        collocationVi: "tìm mục trùng",
        exampleJa: "請求が重複していませんか。",
        exampleVi: "Có tính tiền trùng không?"
      },
      削除: {
        collocationJa: "削除を取り消す",
        collocationVi: "hủy thao tác xóa",
        exampleJa: "削除した日を記録します。",
        exampleVi: "Tôi ghi lại ngày xóa."
      },
      履歴: {
        collocationJa: "変更履歴",
        collocationVi: "lịch sử sửa",
        exampleJa: "履歴に昨日の分がありません。",
        exampleVi: "Lịch sử thiếu phần hôm qua."
      },
      判断: {
        collocationJa: "判断を仰ぐ",
        collocationVi: "xin ý kiến quyết định",
        exampleJa: "金額を見てから判断します。",
        exampleVi: "Tôi xem số tiền rồi quyết định."
      },
      念のため: {
        collocationJa: "念のために控える",
        collocationVi: "ghi lại cho chắc",
        exampleJa: "念のため合計を比べました。",
        exampleVi: "Tôi so tổng cho chắc."
      },
      対応: {
        collocationJa: "対応を記録する",
        collocationVi: "ghi cách xử lý",
        exampleJa: "対応の結果を報告してください。",
        exampleVi: "Hãy báo kết quả xử lý."
      }
    },
    grammar: {
      "～前に": {
        structureJa:
          "動詞辞書形＋前に。社内で分からないときに初めてお客様に聞きます。例：お客様に聞く前に社内の一覧を見ます。",
        contrastJa: "お客様に聞く前に社内の一覧を見ます。／お客様に聞いてから一覧を見ます。",
        contrastVi: "Tra nội bộ trước và sau khi hỏi khách.",
        pitfallVi: "聞く前に đặt việc tra lên trước."
      },
      "～ほうがいいですか": {
        structureJa:
          "動詞た形＋ほうがいいですか。ほかの作業より転送を先にするか尋ねます。例：先にこのメールを転送したほうがいいですか？",
        contrastJa: "先にこのメールを転送したほうがいいですか？／このメールを転送してください。",
        contrastVi: "Xin lời khuyên về chuyển tiếp và yêu cầu chuyển tiếp.",
        pitfallVi: "転送した không phải lời báo đã gửi."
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
