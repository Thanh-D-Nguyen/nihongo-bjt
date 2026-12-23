import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";
const junior: PilotSpeaker = { speakerJa: "若手社員", speakerVi: "Nhân viên trẻ", voice: "male" };
const partner: PilotSpeaker = { speakerJa: "倉庫係", speakerVi: "Nhân viên kho", voice: "female" };
export const J4_W06: Readonly<Record<string, PilotLesson>> = {
  "j4-w06-l01": {
    counterpart: { ja: "倉庫係", vi: "Nhân viên kho" },
    dialogue: [
      turn(
        junior,
        "営業部のホアンです。メールは届きましたか。",
        "えいぎょうぶのホアンです。メールはとどきましたか。",
        "Hoàng bên kinh doanh đây. Chị nhận thư chưa?"
      ),
      turn(partner, "はい、今、開きました。", "はい、いま、ひらきました。", "Rồi, tôi vừa mở."),
      turn(
        junior,
        "在庫表を添付しました。",
        "ざいこひょうをてんぷしました。",
        "Tôi đã đính kèm bảng tồn kho."
      ),
      turn(
        partner,
        "ファイルが二つありますね。",
        "ファイルがふたつありますね。",
        "Có hai tệp nhỉ."
      ),
      turn(
        junior,
        "はい、一つは写真です。",
        "はい、ひとつはしゃしんです。",
        "Vâng, một tệp là ảnh."
      ),
      turn(partner, "先に写真を見ますか。", "さきにしゃしんをみますか。", "Xem ảnh trước à?"),
      turn(
        junior,
        "はい、箱の色を見てください。",
        "はい、はこのいろをみてください。",
        "Vâng, xem màu hộp nhé."
      ),
      turn(partner, "青い箱ですね。", "あおいはこですね。", "Hộp xanh nhỉ."),
      turn(
        junior,
        "その箱を数えていただけますか。",
        "そのはこをかぞえていただけますか。",
        "Nhờ chị đếm hộp đó."
      ),
      turn(
        partner,
        "では、数えてお返事します。",
        "では、かぞえておへんじします。",
        "Tôi đếm rồi trả lời."
      )
    ],
    vocabulary: {
      依頼: {
        collocationJa: "確認を依頼する",
        collocationVi: "nhờ kiểm tra",
        exampleJa: "東倉庫に数量の確認を依頼します。",
        exampleVi: "Tôi nhờ kho Đông kiểm số lượng."
      },
      添付: {
        collocationJa: "添付を忘れる",
        collocationVi: "quên đính kèm",
        exampleJa: "東倉庫の写真の添付を忘れました。",
        exampleVi: "Tôi quên đính kèm ảnh kho Đông."
      },
      在庫: {
        collocationJa: "在庫を数える",
        collocationVi: "đếm hàng tồn",
        exampleJa: "東倉庫の在庫は誰が数えますか。",
        exampleVi: "Ai đếm hàng tồn ở kho Đông?"
      },
      返信: {
        collocationJa: "返信が届く",
        collocationVi: "nhận hồi âm",
        exampleJa: "東倉庫から返信が届きました。",
        exampleVi: "Đã có hồi âm từ kho Đông."
      },
      修正: {
        collocationJa: "修正を加える",
        collocationVi: "chỉnh sửa",
        exampleJa: "東倉庫の表に修正を加えます。",
        exampleVi: "Tôi chỉnh bảng của kho Đông."
      },
      明朝: {
        collocationJa: "明朝までに",
        collocationVi: "trước hạn sáng mai",
        exampleJa: "明朝までに東倉庫へ結果を知らせます。",
        exampleVi: "Tôi báo kết quả cho kho Đông chậm nhất sáng mai."
      }
    },
    grammar: {
      "～ていただけますか": {
        structureJa:
          "動詞て形＋いただけますか。二つのうち、開く順番を指定して頼みます。例：先に小さいファイルを開いていただけますか？",
        contrastJa:
          "先に小さいファイルを開いていただけますか？／先に小さいファイルを開きましょうか？",
        contrastVi: "Nhờ mở và đề nghị mình mở trước.",
        pitfallVi: "開く đổi thành 開いて."
      },
      "～までに": {
        structureJa:
          "期限を表す時刻や日付＋までに。受け取ったという返事の期限を示します。例：正午までに受信のご連絡をお願いします。",
        contrastJa: "正午までに受信のご連絡をお願いします。／正午にメールを送ります。",
        contrastVi: "Nhờ báo đã nhận chậm nhất buổi trưa và gửi đúng trưa.",
        pitfallVi: "正午までに cho phép trả lời sớm."
      }
    },
    productionTasks: [
      {
        promptJa: "地図をメールに付けたと知らせてください。",
        promptVi: "Báo đã đính kèm bản đồ.",
        modelJa: "会場の地図を添付しました。",
        modelVi: "Tôi đã đính kèm bản đồ hội trường."
      },
      {
        promptJa: "修正後の表を送ったと伝えてください。",
        promptVi: "Báo gửi bảng đã sửa.",
        modelJa: "修正した一覧表を添付しました。",
        modelVi: "Tôi đã đính kèm bảng đã sửa."
      }
    ]
  },
  "j4-w06-l02": {
    counterpart: { ja: "倉庫係", vi: "Nhân viên kho" },
    dialogue: [
      turn(
        partner,
        "リストのどこを見ましょうか。",
        "リストのどこをみましょうか。",
        "Tôi xem phần nào danh sách?"
      ),
      turn(
        junior,
        "右の列です。数字を確認していただけますか。",
        "みぎのれつです。すうじをかくにんしていただけますか。",
        "Cột bên phải. Chị kiểm số giúp được không?"
      ),
      turn(partner, "箱の数ですか。", "はこのかずですか。", "Số hộp à?"),
      turn(
        junior,
        "いいえ、中身の数です。",
        "いいえ、なかみのかずです。",
        "Không, số món bên trong."
      ),
      turn(
        partner,
        "一箱に、十個ですね。",
        "ひとはこに、じゅっこですね。",
        "Mỗi hộp mười cái nhỉ."
      ),
      turn(
        junior,
        "はい、全部でいくつありますか。",
        "はい、ぜんぶでいくつありますか。",
        "Vâng, tổng có bao nhiêu?"
      ),
      turn(
        partner,
        "箱を開けてもいいですか。",
        "はこをあけてもいいですか。",
        "Tôi mở hộp được chứ?"
      ),
      turn(
        junior,
        "はい、開いているものからお願いします。",
        "はい、あいているものからおねがいします。",
        "Vâng, bắt đầu từ hộp đang mở nhé."
      ),
      turn(
        partner,
        "分かりました。あとでメールします。",
        "わかりました。あとでメールします。",
        "Rõ rồi, lát tôi gửi thư."
      ),
      turn(junior, "では、お待ちしています。", "では、おまちしています。", "Vậy tôi đợi nhé.")
    ],
    vocabulary: {
      依頼: {
        collocationJa: "確認を依頼する",
        collocationVi: "nhờ kiểm tra",
        exampleJa: "依頼のメールを読みました。",
        exampleVi: "Tôi đã đọc thư yêu cầu."
      },
      添付: {
        collocationJa: "添付を忘れる",
        collocationVi: "quên đính kèm",
        exampleJa: "添付ファイルが開きません。",
        exampleVi: "Không mở được tệp kèm."
      },
      在庫: {
        collocationJa: "在庫を数える",
        collocationVi: "đếm hàng tồn",
        exampleJa: "在庫は残り二個です。",
        exampleVi: "Chỉ còn hai cái trong kho."
      },
      返信: {
        collocationJa: "返信が届く",
        collocationVi: "nhận hồi âm",
        exampleJa: "返信は不要です。",
        exampleVi: "Không cần trả lời."
      },
      修正: {
        collocationJa: "修正を加える",
        collocationVi: "chỉnh sửa",
        exampleJa: "数量の修正をお願いします。",
        exampleVi: "Nhờ sửa số lượng."
      },
      明朝: {
        collocationJa: "明朝までに",
        collocationVi: "trước hạn sáng mai",
        exampleJa: "明朝九時に伺います。",
        exampleVi: "Sáng mai chín giờ tôi tới."
      }
    },
    grammar: {
      "～ていただけますか": {
        structureJa:
          "動詞て形＋いただけますか。数字が正しいか、相手に見てもらいます。例：右端の合計を見ていただけますか？",
        contrastJa: "右端の合計を見ていただけますか？／右端の合計が見えますか？",
        contrastVi: "Nhờ kiểm tra và hỏi có thấy tổng không.",
        pitfallVi: "見る thành 見て khi nhờ xem."
      },
      "～までに": {
        structureJa:
          "期限を表す時刻や日付＋までに。三時には数が分かるように頼みます。例：三時までに箱の中の数を確かめてください。",
        contrastJa: "三時までに箱の中の数を確かめてください。／三時まで箱を数えます。",
        contrastVi: "Kiểm xong chậm nhất ba giờ và đếm đến ba giờ.",
        pitfallVi: "までに nhấn mốc hoàn tất kiểm đếm."
      }
    },
    productionTasks: [
      {
        promptJa: "経理に合計の確認を頼んでください。",
        promptVi: "Nhờ kế toán kiểm tổng.",
        modelJa: "合計を確認していただけますか。",
        modelVi: "Anh kiểm tổng giúp được không?"
      },
      {
        promptJa: "倉庫に箱の写真を頼んでください。",
        promptVi: "Nhờ kho gửi ảnh hộp.",
        modelJa: "箱の写真を送っていただけますか。",
        modelVi: "Chị gửi ảnh hộp giúp được không?"
      }
    ]
  },
  "j4-w06-l03": {
    counterpart: { ja: "倉庫係", vi: "Nhân viên kho" },
    dialogue: [
      turn(partner, "全部のセルを直しますか。", "ぜんぶのセルをなおしますか。", "Sửa mọi ô à?"),
      turn(
        junior,
        "いいえ。赤いセルが対象です。",
        "いいえ。あかいセルがたいしょうです。",
        "Không. Chỉ các ô đỏ."
      ),
      turn(partner, "黄色いセルもありますよ。", "きいろいセルもありますよ。", "Có cả ô vàng đấy."),
      turn(
        junior,
        "そこはもう確認しました。",
        "そこはもうかくにんしました。",
        "Chỗ đó tôi kiểm rồi."
      ),
      turn(
        partner,
        "一番上も赤いですね。",
        "いちばんうえもあかいですね。",
        "Trên cùng cũng đỏ nhỉ."
      ),
      turn(
        junior,
        "はい、そこは品物の名前です。",
        "はい、そこはしなもののなまえです。",
        "Vâng, đó là tên hàng."
      ),
      turn(partner, "名前も直すんですね。", "なまえもなおすんですね。", "Sửa cả tên nhỉ."),
      turn(
        junior,
        "はい、短い名前にしてください。",
        "はい、みじかいなまえにしてください。",
        "Vâng, đổi sang tên ngắn nhé."
      ),
      turn(
        partner,
        "ラベルと同じでいいですか。",
        "ラベルとおなじでいいですか。",
        "Giống nhãn được không?"
      ),
      turn(
        junior,
        "ええ、それでお願いします。",
        "ええ、それでおねがいします。",
        "Vâng, nhờ chị làm vậy."
      )
    ],
    vocabulary: {
      依頼: {
        collocationJa: "確認を依頼する",
        collocationVi: "nhờ kiểm tra",
        exampleJa: "先ほどの依頼を取り消します。",
        exampleVi: "Tôi xin hủy yêu cầu vừa rồi."
      },
      添付: {
        collocationJa: "添付を忘れる",
        collocationVi: "quên đính kèm",
        exampleJa: "写真も添付できますか。",
        exampleVi: "Đính kèm cả ảnh được không?"
      },
      在庫: {
        collocationJa: "在庫を数える",
        collocationVi: "đếm hàng tồn",
        exampleJa: "在庫表に色を付けます。",
        exampleVi: "Tôi tô màu bảng tồn."
      },
      返信: {
        collocationJa: "返信が届く",
        collocationVi: "nhận hồi âm",
        exampleJa: "全員に返信しました。",
        exampleVi: "Tôi đã trả lời tất cả."
      },
      修正: {
        collocationJa: "修正を加える",
        collocationVi: "chỉnh sửa",
        exampleJa: "修正箇所は赤いセルです。",
        exampleVi: "Ô đỏ là chỗ cần sửa."
      },
      明朝: {
        collocationJa: "明朝までに",
        collocationVi: "trước hạn sáng mai",
        exampleJa: "明朝の便で送ります。",
        exampleVi: "Tôi gửi chuyến sáng mai."
      }
    },
    grammar: {
      "～ていただけますか": {
        structureJa:
          "動詞て形＋いただけますか。ほかの色のセルはそのままにしてもらいます。例：赤いセルだけ直していただけますか？",
        contrastJa: "赤いセルだけ直していただけますか？／赤いセルも直していただけますか？",
        contrastVi: "Chỉ sửa ô đỏ và sửa cả ô đỏ.",
        pitfallVi: "だけ khác も về phạm vi."
      },
      "～までに": {
        structureJa:
          "期限を表す時刻や日付＋までに。会社を出る時を最後の期限にします。例：退社までに修正版をお送りください。",
        contrastJa: "退社までに修正版をお送りください。／退社した後で修正版を送ります。",
        contrastVi: "Gửi chậm nhất lúc tan làm và gửi sau khi về.",
        pitfallVi: "退社 là mốc kết thúc công việc."
      }
    },
    productionTasks: [
      {
        promptJa: "青い行だけ確認するよう伝えてください。",
        promptVi: "Nêu chỉ kiểm hàng màu xanh.",
        modelJa: "青い行だけが確認の対象です。",
        modelVi: "Chỉ kiểm các dòng xanh."
      },
      {
        promptJa: "今月届いた箱が対象だと説明してください。",
        promptVi: "Nêu phạm vi là hộp nhận tháng này.",
        modelJa: "今月届いた箱が対象です。",
        modelVi: "Chỉ tính hộp nhận tháng này."
      }
    ]
  },
  "j4-w06-l04": {
    counterpart: { ja: "倉庫係", vi: "Nhân viên kho" },
    dialogue: [
      turn(
        junior,
        "在庫のことでお電話しました。",
        "ざいこのことでおでんわしました。",
        "Tôi gọi về tồn kho."
      ),
      turn(
        partner,
        "いつまでに返事が要りますか。",
        "いつまでにへんじがいりますか。",
        "Cần trả lời khi nào?"
      ),
      turn(
        junior,
        "明日の十時までにお願いします。",
        "あしたのじゅうじまでにおねがいします。",
        "Chậm nhất mười giờ sáng mai nhé."
      ),
      turn(partner, "朝はトラックが来ます。", "あさはトラックがきます。", "Sáng có xe tải đến."),
      turn(
        junior,
        "では、今日はどうですか。",
        "では、きょうはどうですか。",
        "Vậy hôm nay thì sao?"
      ),
      turn(
        partner,
        "夕方なら時間があります。",
        "ゆうがたならじかんがあります。",
        "Chiều tối tôi rảnh."
      ),
      turn(
        junior,
        "今日のうちでも助かります。",
        "きょうのうちでもたすかります。",
        "Ngay hôm nay thì tốt quá."
      ),
      turn(
        partner,
        "では、五時に送りますね。",
        "では、ごじにおくりますね。",
        "Vậy năm giờ tôi gửi."
      ),
      turn(
        junior,
        "メールでお願いできますか。",
        "メールでおねがいできますか。",
        "Gửi qua thư được chứ?"
      ),
      turn(partner, "はい、メールにします。", "はい、メールにします。", "Được, qua thư nhé.")
    ],
    vocabulary: {
      依頼: {
        collocationJa: "確認を依頼する",
        collocationVi: "nhờ kiểm tra",
        exampleJa: "部長から依頼がありました。",
        exampleVi: "Giám đốc vừa có yêu cầu."
      },
      添付: {
        collocationJa: "添付を忘れる",
        collocationVi: "quên đính kèm",
        exampleJa: "見積書の添付を確認しました。",
        exampleVi: "Đã kiểm tra có kèm báo giá."
      },
      在庫: {
        collocationJa: "在庫を数える",
        collocationVi: "đếm hàng tồn",
        exampleJa: "在庫が足りません。",
        exampleVi: "Hàng tồn không đủ."
      },
      返信: {
        collocationJa: "返信が届く",
        collocationVi: "nhận hồi âm",
        exampleJa: "昼までに返信できますか。",
        exampleVi: "Trả lời trước trưa được không?"
      },
      修正: {
        collocationJa: "修正を加える",
        collocationVi: "chỉnh sửa",
        exampleJa: "修正後に保存します。",
        exampleVi: "Tôi lưu sau khi sửa."
      },
      明朝: {
        collocationJa: "明朝までに",
        collocationVi: "trước hạn sáng mai",
        exampleJa: "明朝は会議があります。",
        exampleVi: "Sáng mai có họp."
      }
    },
    grammar: {
      "～ていただけますか": {
        structureJa:
          "動詞て形＋いただけますか。数を知っている相手に電話での回答を頼みます。例：在庫数を電話で教えていただけますか？",
        contrastJa: "在庫数を電話で教えていただけますか？／在庫数を電話でお伝えします。",
        contrastVi: "Nhờ báo tồn kho và mình báo cho đối phương.",
        pitfallVi: "教えて là hành động của người nghe."
      },
      "～までに": {
        structureJa:
          "期限を表す時刻や日付＋までに。車が来る時が返事の期限です。例：トラックが来るまでに返事が必要です。",
        contrastJa: "トラックが来るまでに返事が必要です。／トラックが来るまで待てます。",
        contrastVi: "Cần trả lời trước lúc xe tới và có thể đợi xe.",
        pitfallVi: "来る dùng dạng từ điển trước までに."
      }
    },
    productionTasks: [
      {
        promptJa: "金曜正午を回答期限にしてください。",
        promptVi: "Đặt hạn trả lời trưa thứ sáu.",
        modelJa: "回答は金曜の正午までにお願いします。",
        modelVi: "Xin trả lời chậm nhất trưa thứ sáu."
      },
      {
        promptJa: "会議前の九時までに資料を頼んでください。",
        promptVi: "Nhờ gửi tài liệu trước họp, hạn chín giờ.",
        modelJa: "資料は会議前の九時までにお願いします。",
        modelVi: "Xin gửi tài liệu chậm nhất chín giờ trước họp."
      }
    ]
  },
  "j4-w06-l05": {
    counterpart: { ja: "倉庫係", vi: "Nhân viên kho" },
    dialogue: [
      turn(
        junior,
        "リストの最後にメモがあります。",
        "リストのさいごにメモがあります。",
        "Cuối danh sách có ghi chú."
      ),
      turn(
        partner,
        "読み方の説明ですね。",
        "よみかたのせつめいですね。",
        "Hướng dẫn cách đọc nhỉ."
      ),
      turn(
        junior,
        "はい。不明な点はご連絡ください。",
        "はい。ふめいなてんはごれんらくください。",
        "Vâng. Chưa rõ xin liên hệ."
      ),
      turn(partner, "では、一ついいですか。", "では、ひとついいですか。", "Vậy hỏi một điều nhé?"),
      turn(junior, "はい、どうぞ。", "はい、どうぞ。", "Vâng, xin mời."),
      turn(
        partner,
        "ばつは、在庫がないということですか。",
        "ばつは、ざいこがないということですか。",
        "Dấu chéo là hết hàng à?"
      ),
      turn(
        junior,
        "いいえ、まだ数えていないという意味です。",
        "いいえ、まだかぞえていないといういみです。",
        "Không, nghĩa là chưa đếm."
      ),
      turn(partner, "ないときはどう書きますか。", "ないときはどうかきますか。", "Hết thì ghi sao?"),
      turn(junior, "ゼロと書いてください。", "ゼロとかいてください。", "Ghi số không nhé."),
      turn(partner, "それならよく分かりました。", "それならよくわかりました。", "Thế thì rõ rồi.")
    ],
    vocabulary: {
      依頼: {
        collocationJa: "確認を依頼する",
        collocationVi: "nhờ kiểm tra",
        exampleJa: "誰に依頼すればいいですか。",
        exampleVi: "Nên nhờ ai ạ?"
      },
      添付: {
        collocationJa: "添付を忘れる",
        collocationVi: "quên đính kèm",
        exampleJa: "図を一枚添付します。",
        exampleVi: "Tôi đính kèm một sơ đồ."
      },
      在庫: {
        collocationJa: "在庫を数える",
        collocationVi: "đếm hàng tồn",
        exampleJa: "在庫の場所を教えてください。",
        exampleVi: "Chỉ tôi nơi để hàng tồn."
      },
      返信: {
        collocationJa: "返信が届く",
        collocationVi: "nhận hồi âm",
        exampleJa: "返信をお待ちしています。",
        exampleVi: "Tôi chờ hồi âm."
      },
      修正: {
        collocationJa: "修正を加える",
        collocationVi: "chỉnh sửa",
        exampleJa: "住所の修正は済みましたか。",
        exampleVi: "Sửa địa chỉ xong chưa?"
      },
      明朝: {
        collocationJa: "明朝までに",
        collocationVi: "trước hạn sáng mai",
        exampleJa: "明朝まで待ちましょう。",
        exampleVi: "Đợi đến sáng mai nhé."
      }
    },
    grammar: {
      "～ていただけますか": {
        structureJa:
          "動詞て形＋いただけますか。読んでほしい場所を「最後の」で絞ります。例：最後のメモを読んでいただけますか？",
        contrastJa: "最後のメモを読んでいただけますか？／最後のメモを読み上げましょうか？",
        contrastVi: "Nhờ đọc ghi chú và đề nghị đọc to giúp.",
        pitfallVi: "読む chuyển thành 読んで."
      },
      "～までに": {
        structureJa:
          "期限を表す時刻や日付＋までに。会議が始まる時には調べ終わるという意味です。例：次の会議までに読み方を調べます。",
        contrastJa: "次の会議までに読み方を調べます。／次の会議で読み方を聞きます。",
        contrastVi: "Tra trước cuộc họp tới và hỏi trong cuộc họp.",
        pitfallVi: "会議で nêu dịp hỏi."
      }
    },
    productionTasks: [
      {
        promptJa: "質問があれば担当に電話するよう案内してください。",
        promptVi: "Hướng dẫn gọi người phụ trách nếu có câu hỏi.",
        modelJa: "ご質問は担当までお電話ください。",
        modelVi: "Có câu hỏi xin gọi người phụ trách."
      },
      {
        promptJa: "入力方法が不明ならメールを頼んでください。",
        promptVi: "Nhờ gửi thư nếu chưa rõ cách nhập.",
        modelJa: "入力方法が不明な場合はメールでご連絡ください。",
        modelVi: "Chưa rõ cách nhập xin liên hệ qua thư."
      }
    ]
  },
  "j4-w06-review": {
    counterpart: { ja: "倉庫係", vi: "Nhân viên kho" },
    dialogue: [
      turn(
        partner,
        "メールのファイルが開きません。",
        "メールのファイルがひらきません。",
        "Tôi không mở được tệp trong thư."
      ),
      turn(
        junior,
        "では、在庫表をもう一度、送ります。",
        "では、ざいこひょうをもういちど、おくります。",
        "Vậy tôi gửi lại bảng tồn kho."
      ),
      turn(partner, "あ、今度は見えます。", "あ、こんどはみえます。", "À, lần này thấy rồi."),
      turn(
        junior,
        "赤いセルの数字を見ていただけますか。",
        "あかいセルのすうじをみていただけますか。",
        "Chị xem số trong ô đỏ giúp nhé?"
      ),
      turn(
        partner,
        "最後のページだけですね。",
        "さいごのページだけですね。",
        "Chỉ trang cuối nhỉ."
      ),
      turn(
        junior,
        "はい、明日の十時までにお願いします。",
        "はい、あしたのじゅうじまでにおねがいします。",
        "Vâng, chậm nhất mười giờ mai nhé."
      ),
      turn(partner, "違ったら直しますか。", "ちがったらなおしますか。", "Sai thì sửa à?"),
      turn(
        junior,
        "はい、前の数字もメモに残してください。",
        "はい、まえのすうじもメモにのこしてください。",
        "Vâng, ghi lại cả số cũ nhé."
      ),
      turn(
        partner,
        "では、朝に送り返します。",
        "では、あさにおくりかえします。",
        "Vậy sáng tôi gửi lại."
      ),
      turn(
        junior,
        "不明なところはお電話ください。",
        "ふめいなところはおでんわください。",
        "Chưa rõ xin gọi tôi."
      )
    ],
    vocabulary: {
      依頼: {
        collocationJa: "確認を依頼する",
        collocationVi: "nhờ kiểm tra",
        exampleJa: "依頼内容をメモします。",
        exampleVi: "Tôi ghi nội dung yêu cầu."
      },
      添付: {
        collocationJa: "添付を忘れる",
        collocationVi: "quên đính kèm",
        exampleJa: "添付の地図をご覧ください。",
        exampleVi: "Xin xem bản đồ đính kèm."
      },
      在庫: {
        collocationJa: "在庫を数える",
        collocationVi: "đếm hàng tồn",
        exampleJa: "月末に在庫を調べます。",
        exampleVi: "Cuối tháng tôi kiểm kho."
      },
      返信: {
        collocationJa: "返信が届く",
        collocationVi: "nhận hồi âm",
        exampleJa: "返信先が違います。",
        exampleVi: "Sai địa chỉ hồi âm."
      },
      修正: {
        collocationJa: "修正を加える",
        collocationVi: "chỉnh sửa",
        exampleJa: "二行だけ修正しました。",
        exampleVi: "Tôi chỉ sửa hai dòng."
      },
      明朝: {
        collocationJa: "明朝までに",
        collocationVi: "trước hạn sáng mai",
        exampleJa: "明朝、工場を見学します。",
        exampleVi: "Sáng mai tôi tham quan xưởng."
      }
    },
    grammar: {
      "～ていただけますか": {
        structureJa:
          "動詞て形＋いただけますか。今の形式では開けないので、形式を変えてほしいと頼みます。例：表を別の形式で送っていただけますか？",
        contrastJa: "表を別の形式で送っていただけますか？／表を別の形式で送りました。",
        contrastVi: "Nhờ gửi định dạng khác và báo đã gửi.",
        pitfallVi: "送る đổi thành 送って."
      },
      "～までに": {
        structureJa:
          "期限を表す時刻や日付＋までに。五時より早く確認が終わってもかまいません。例：今日の五時までに赤い欄を確認します。",
        contrastJa: "今日の五時までに赤い欄を確認します。／今日の五時から赤い欄を確認します。",
        contrastVi: "Kiểm tra xong chậm nhất năm giờ và bắt đầu lúc năm giờ.",
        pitfallVi: "から đánh dấu lúc bắt đầu kiểm tra."
      }
    },
    productionTasks: [
      {
        promptJa: "添付した図の赤い部分を見てもらってください。",
        promptVi: "Nhờ xem phần đỏ trong hình đính kèm.",
        modelJa: "図を添付しました。赤い部分を見ていただけますか。",
        modelVi: "Đã đính kèm hình. Chị xem phần đỏ giúp nhé?"
      },
      {
        promptJa: "昼までの返信と質問の連絡を頼んでください。",
        promptVi: "Nhờ hồi âm trước trưa và liên hệ nếu có câu hỏi.",
        modelJa: "昼までに返信をお願いします。質問があればご連絡ください。",
        modelVi: "Xin hồi âm trước trưa. Có câu hỏi xin liên hệ."
      }
    ]
  },
  "j4-w06-checkpoint": {
    counterpart: { ja: "倉庫係", vi: "Nhân viên kho" },
    dialogue: [
      turn(
        junior,
        "先ほど、二つの店の在庫表をつけました。",
        "さきほど、ふたつのみせのざいこひょうをつけました。",
        "Tôi vừa đính kèm bảng tồn của hai cửa hàng."
      ),
      turn(partner, "どちらを先に見ますか。", "どちらをさきにみますか。", "Xem bên nào trước?"),
      turn(
        junior,
        "駅の前の店からお願いします。",
        "えきのまえのみせからおねがいします。",
        "Cửa hàng trước ga trước nhé."
      ),
      turn(
        partner,
        "赤いところだけでいいですか。",
        "あかいところだけでいいですか。",
        "Chỉ phần đỏ thôi à?"
      ),
      turn(
        junior,
        "はい、残りの数を確認していただけますか。",
        "はい、のこりのかずをかくにんしていただけますか。",
        "Vâng, kiểm số còn lại giúp tôi nhé?"
      ),
      turn(
        partner,
        "もう一つの店は昼でもいいですか。",
        "もうひとつのみせはひるでもいいですか。",
        "Cửa hàng kia để trưa được chứ?"
      ),
      turn(
        junior,
        "会議があるので、どちらも明日の十時までにお願いします。",
        "かいぎがあるので、どちらもあしたのじゅうじまでにおねがいします。",
        "Vì có họp, cả hai chậm nhất mười giờ mai nhé."
      ),
      turn(
        partner,
        "では、もう一人に頼みます。",
        "では、もうひとりにたのみます。",
        "Vậy tôi nhờ thêm một người."
      ),
      turn(
        junior,
        "困ったら私に連絡してください。",
        "こまったらわたしにれんらくしてください。",
        "Có khó khăn cứ báo tôi."
      ),
      turn(
        partner,
        "はい、そろったらまとめて送ります。",
        "はい、そろったらまとめておくります。",
        "Vâng, đủ tôi gửi chung."
      )
    ],
    vocabulary: {
      依頼: {
        collocationJa: "確認を依頼する",
        collocationVi: "nhờ kiểm tra",
        exampleJa: "急な依頼で申し訳ありません。",
        exampleVi: "Xin lỗi vì nhờ gấp."
      },
      添付: {
        collocationJa: "添付を忘れる",
        collocationVi: "quên đính kèm",
        exampleJa: "添付した表は昨日の分です。",
        exampleVi: "Bảng kèm là của hôm qua."
      },
      在庫: {
        collocationJa: "在庫を数える",
        collocationVi: "đếm hàng tồn",
        exampleJa: "二つの倉庫に在庫があります。",
        exampleVi: "Cả hai kho đều còn hàng."
      },
      返信: {
        collocationJa: "返信が届く",
        collocationVi: "nhận hồi âm",
        exampleJa: "返信が遅れました。",
        exampleVi: "Tôi đã trả lời chậm."
      },
      修正: {
        collocationJa: "修正を加える",
        collocationVi: "chỉnh sửa",
        exampleJa: "この数字は修正できません。",
        exampleVi: "Không thể sửa số này."
      },
      明朝: {
        collocationJa: "明朝までに",
        collocationVi: "trước hạn sáng mai",
        exampleJa: "集計は明朝にします。",
        exampleVi: "Tôi để sáng mai tổng hợp."
      }
    },
    grammar: {
      "～ていただけますか": {
        structureJa:
          "動詞て形＋いただけますか。どの店とどの店かを先に示して頼みます。例：二つの店の数字を比べていただけますか？",
        contrastJa: "二つの店の数字を比べていただけますか？／二店の数字を比べています。",
        contrastVi: "Nhờ so số liệu và đang so số liệu.",
        pitfallVi: "比べる bỏ る rồi thêm て."
      },
      "～までに": {
        structureJa:
          "期限を表す時刻や日付＋までに。店が開く時には二店の数字がそろう予定です。例：明日の開店までに二店分の表を出します。",
        contrastJa: "明日の開店までに二店分の表を出します。／明日の開店後に表を出します。",
        contrastVi: "Nộp chậm nhất lúc mở cửa và nộp sau đó.",
        pitfallVi: "二店分 là phạm vi bảng, không phải hạn."
      }
    },
    productionTasks: [
      {
        promptJa: "二店舗の在庫を比較して朝九時までに報告するよう頼んでください。",
        promptVi: "Nhờ so kho hai cửa hàng và báo trước chín giờ sáng.",
        modelJa: "二店舗の在庫を比べて朝九時までに報告していただけますか。",
        modelVi: "Chị so tồn hai cửa hàng rồi báo trước chín giờ nhé?"
      },
      {
        promptJa: "添付資料の対象と質問先を伝えてください。",
        promptVi: "Nêu phạm vi tài liệu kèm và nơi hỏi.",
        modelJa: "添付資料の一ページ目が対象です。不明な点は営業部へお願いします。",
        modelVi: "Chỉ trang đầu tệp kèm. Chưa rõ xin hỏi phòng kinh doanh."
      }
    ]
  }
};
