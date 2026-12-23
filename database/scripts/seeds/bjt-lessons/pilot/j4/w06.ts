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
        "営業部のホアンです。メールはとどきましたか。",
        "えいぎょうぶのホアンです。メールはとどきましたか。",
        "Hoàng bên kinh doanh đây. Chị nhận thư chưa?"
      ),
      turn(partner, "はい、いまひらきました。", "はい、いまひらきました。", "Rồi, tôi vừa mở."),
      turn(
        junior,
        "ざいこひょうを添付しました。",
        "ざいこひょうをてんぷしました。",
        "Tôi đã đính kèm bảng tồn kho."
      ),
      turn(
        partner,
        "ファイルがふたつありますね。",
        "ファイルがふたつありますね。",
        "Có hai tệp nhỉ."
      ),
      turn(
        junior,
        "はい、ひとつはしゃしんです。",
        "はい、ひとつはしゃしんです。",
        "Vâng, một tệp là ảnh."
      ),
      turn(partner, "さきにしゃしんを見ますか。", "さきにしゃしんをみますか。", "Xem ảnh trước à?"),
      turn(
        junior,
        "はい、はこのいろを見てください。",
        "はい、はこのいろをみてください。",
        "Vâng, xem màu hộp nhé."
      ),
      turn(partner, "あおいはこですね。", "あおいはこですね。", "Hộp xanh nhỉ."),
      turn(
        junior,
        "そのはこのかずをおねがいします。",
        "そのはこのかずをおねがいします。",
        "Nhờ chị đếm hộp đó."
      ),
      turn(
        partner,
        "では、かぞえておへんじします。",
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
          "動詞て形＋いただけますか。相手に作業を頼む形です。「見る」は「見て」、「送る」は「送って」になります。",
        contrastJa: "見ていただけますか。／見てもいいですか。",
        contrastVi: "Nhờ người khác xem và xin phép tự xem.",
        pitfallVi: "Người làm là đối phương, tránh nhầm với てもいいですか。"
      },
      "～までに": {
        structureJa:
          "期限を表す時刻や日付＋までに。その時刻を含みます。一回の提出や返信には「までに」、続く作業には「まで」を使います。",
        contrastJa: "十時までに調べます。／十時まで調べます。",
        contrastVi: "Kiểm xong chậm nhất lúc mười giờ và kiểm đến mười giờ.",
        pitfallVi: "Đừng bỏ に khi hẹn hạn nộp."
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
        "みぎのれつです。数字を確認していただけますか。",
        "みぎのれつです。すうじをかくにんしていただけますか。",
        "Chị kiểm số bên phải giúp được không?"
      ),
      turn(partner, "はこのかずですか。", "はこのかずですか。", "Số hộp à?"),
      turn(
        junior,
        "いいえ、なかみのかずです。",
        "いいえ、なかみのかずです。",
        "Không, số món bên trong."
      ),
      turn(
        partner,
        "ひとはこに、じゅっこですね。",
        "ひとはこに、じゅっこですね。",
        "Mỗi hộp mười cái nhỉ."
      ),
      turn(
        junior,
        "はい、ぜんぶでいくつありますか。",
        "はい、ぜんぶでいくつありますか。",
        "Vâng, tổng có bao nhiêu?"
      ),
      turn(
        partner,
        "はこをあけてもいいですか。",
        "はこをあけてもいいですか。",
        "Tôi mở hộp được chứ?"
      ),
      turn(
        junior,
        "はい、あいているものからおねがいします。",
        "はい、あいているものからおねがいします。",
        "Vâng, bắt đầu từ hộp đang mở nhé."
      ),
      turn(
        partner,
        "わかりました。あとでメールします。",
        "わかりました。あとでメールします。",
        "Rõ rồi, lát tôi gửi thư."
      ),
      turn(junior, "では、おまちしています。", "では、おまちしています。", "Vậy tôi đợi nhé.")
    ],
    vocabulary: {
      依頼: {
        collocationJa: "確認を依頼する",
        collocationVi: "nhờ kiểm tra",
        exampleJa: "西倉庫に数量の確認を依頼します。",
        exampleVi: "Tôi nhờ kho Tây kiểm số lượng."
      },
      添付: {
        collocationJa: "添付を忘れる",
        collocationVi: "quên đính kèm",
        exampleJa: "西倉庫の写真の添付を忘れました。",
        exampleVi: "Tôi quên đính kèm ảnh kho Tây."
      },
      在庫: {
        collocationJa: "在庫を数える",
        collocationVi: "đếm hàng tồn",
        exampleJa: "西倉庫の在庫は誰が数えますか。",
        exampleVi: "Ai đếm hàng tồn ở kho Tây?"
      },
      返信: {
        collocationJa: "返信が届く",
        collocationVi: "nhận hồi âm",
        exampleJa: "西倉庫から返信が届きました。",
        exampleVi: "Đã có hồi âm từ kho Tây."
      },
      修正: {
        collocationJa: "修正を加える",
        collocationVi: "chỉnh sửa",
        exampleJa: "西倉庫の表に修正を加えます。",
        exampleVi: "Tôi chỉnh bảng của kho Tây."
      },
      明朝: {
        collocationJa: "明朝までに",
        collocationVi: "trước hạn sáng mai",
        exampleJa: "明朝までに西倉庫へ結果を知らせます。",
        exampleVi: "Tôi báo kết quả cho kho Tây chậm nhất sáng mai."
      }
    },
    grammar: {
      "～ていただけますか": {
        structureJa:
          "動詞て形＋いただけますか。相手に作業を頼む形です。「見る」は「見て」、「送る」は「送って」になります。",
        contrastJa: "見ていただけますか。／見てもいいですか。",
        contrastVi: "Nhờ người khác xem và xin phép tự xem.",
        pitfallVi: "Người làm là đối phương, tránh nhầm với てもいいですか。"
      },
      "～までに": {
        structureJa:
          "期限を表す時刻や日付＋までに。その時刻を含みます。一回の提出や返信には「までに」、続く作業には「まで」を使います。",
        contrastJa: "十時までに調べます。／十時まで調べます。",
        contrastVi: "Kiểm xong chậm nhất lúc mười giờ và kiểm đến mười giờ.",
        pitfallVi: "Đừng bỏ に khi hẹn hạn nộp."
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
      turn(partner, "ぜんぶのセルをなおしますか。", "ぜんぶのセルをなおしますか。", "Sửa mọi ô à?"),
      turn(
        junior,
        "いいえ。赤いセルがたいしょうです。",
        "いいえ。あかいセルがたいしょうです。",
        "Không. Chỉ các ô đỏ."
      ),
      turn(
        partner,
        "きいろいセルもありますよ。",
        "きいろいセルもありますよ。",
        "Có cả ô vàng đấy."
      ),
      turn(
        junior,
        "そこはもう確認しました。",
        "そこはもうかくにんしました。",
        "Chỗ đó tôi kiểm rồi."
      ),
      turn(
        partner,
        "いちばん上もあかいですね。",
        "いちばんうえもあかいですね。",
        "Trên cùng cũng đỏ nhỉ."
      ),
      turn(
        junior,
        "はい、そこはしなものの名前です。",
        "はい、そこはしなもののなまえです。",
        "Vâng, đó là tên hàng."
      ),
      turn(partner, "名前もなおすんですね。", "なまえもなおすんですね。", "Sửa cả tên nhỉ."),
      turn(
        junior,
        "はい、みじかい名前にしてください。",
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
        "ええ、それでおねがいします。",
        "ええ、それでおねがいします。",
        "Vâng, nhờ chị làm vậy."
      )
    ],
    vocabulary: {
      依頼: {
        collocationJa: "確認を依頼する",
        collocationVi: "nhờ kiểm tra",
        exampleJa: "中央倉庫に数量の確認を依頼します。",
        exampleVi: "Tôi nhờ kho trung tâm kiểm số lượng."
      },
      添付: {
        collocationJa: "添付を忘れる",
        collocationVi: "quên đính kèm",
        exampleJa: "中央倉庫の写真の添付を忘れました。",
        exampleVi: "Tôi quên đính kèm ảnh kho trung tâm."
      },
      在庫: {
        collocationJa: "在庫を数える",
        collocationVi: "đếm hàng tồn",
        exampleJa: "中央倉庫の在庫は誰が数えますか。",
        exampleVi: "Ai đếm hàng tồn ở kho trung tâm?"
      },
      返信: {
        collocationJa: "返信が届く",
        collocationVi: "nhận hồi âm",
        exampleJa: "中央倉庫から返信が届きました。",
        exampleVi: "Đã có hồi âm từ kho trung tâm."
      },
      修正: {
        collocationJa: "修正を加える",
        collocationVi: "chỉnh sửa",
        exampleJa: "中央倉庫の表に修正を加えます。",
        exampleVi: "Tôi chỉnh bảng của kho trung tâm."
      },
      明朝: {
        collocationJa: "明朝までに",
        collocationVi: "trước hạn sáng mai",
        exampleJa: "明朝までに中央倉庫へ結果を知らせます。",
        exampleVi: "Tôi báo kết quả cho kho trung tâm chậm nhất sáng mai."
      }
    },
    grammar: {
      "～ていただけますか": {
        structureJa:
          "動詞て形＋いただけますか。相手に作業を頼む形です。「見る」は「見て」、「送る」は「送って」になります。",
        contrastJa: "見ていただけますか。／見てもいいですか。",
        contrastVi: "Nhờ người khác xem và xin phép tự xem.",
        pitfallVi: "Người làm là đối phương, tránh nhầm với てもいいですか。"
      },
      "～までに": {
        structureJa:
          "期限を表す時刻や日付＋までに。その時刻を含みます。一回の提出や返信には「までに」、続く作業には「まで」を使います。",
        contrastJa: "十時までに調べます。／十時まで調べます。",
        contrastVi: "Kiểm xong chậm nhất lúc mười giờ và kiểm đến mười giờ.",
        pitfallVi: "Đừng bỏ に khi hẹn hạn nộp."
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
        "ざいこのことでお電話しました。",
        "ざいこのことでおでんわしました。",
        "Tôi gọi về tồn kho."
      ),
      turn(
        partner,
        "いつまでにへんじがいりますか。",
        "いつまでにへんじがいりますか。",
        "Cần trả lời khi nào?"
      ),
      turn(
        junior,
        "明日のじゅうじまでにお願いします。",
        "あしたのじゅうじまでにおねがいします。",
        "Chậm nhất mười giờ sáng mai nhé."
      ),
      turn(partner, "朝はトラックがきます。", "あさはトラックがきます。", "Sáng có xe tải đến."),
      turn(
        junior,
        "では、きょうはどうですか。",
        "では、きょうはどうですか。",
        "Vậy hôm nay thì sao?"
      ),
      turn(
        partner,
        "ゆうがたなら時間があります。",
        "ゆうがたならじかんがあります。",
        "Chiều tối tôi rảnh."
      ),
      turn(
        junior,
        "きょうのうちでもたすかります。",
        "きょうのうちでもたすかります。",
        "Ngay hôm nay thì tốt quá."
      ),
      turn(
        partner,
        "では、ごじにおくりますね。",
        "では、ごじにおくりますね。",
        "Vậy năm giờ tôi gửi."
      ),
      turn(
        junior,
        "メールでおねがいできますか。",
        "メールでおねがいできますか。",
        "Gửi qua thư được chứ?"
      ),
      turn(partner, "はい、メールにします。", "はい、メールにします。", "Được, qua thư nhé.")
    ],
    vocabulary: {
      依頼: {
        collocationJa: "確認を依頼する",
        collocationVi: "nhờ kiểm tra",
        exampleJa: "東京支店に数量の確認を依頼します。",
        exampleVi: "Tôi nhờ chi nhánh Tokyo kiểm số lượng."
      },
      添付: {
        collocationJa: "添付を忘れる",
        collocationVi: "quên đính kèm",
        exampleJa: "東京支店の写真の添付を忘れました。",
        exampleVi: "Tôi quên đính kèm ảnh chi nhánh Tokyo."
      },
      在庫: {
        collocationJa: "在庫を数える",
        collocationVi: "đếm hàng tồn",
        exampleJa: "東京支店の在庫は誰が数えますか。",
        exampleVi: "Ai đếm hàng tồn ở chi nhánh Tokyo?"
      },
      返信: {
        collocationJa: "返信が届く",
        collocationVi: "nhận hồi âm",
        exampleJa: "東京支店から返信が届きました。",
        exampleVi: "Đã có hồi âm từ chi nhánh Tokyo."
      },
      修正: {
        collocationJa: "修正を加える",
        collocationVi: "chỉnh sửa",
        exampleJa: "東京支店の表に修正を加えます。",
        exampleVi: "Tôi chỉnh bảng của chi nhánh Tokyo."
      },
      明朝: {
        collocationJa: "明朝までに",
        collocationVi: "trước hạn sáng mai",
        exampleJa: "明朝までに東京支店へ結果を知らせます。",
        exampleVi: "Tôi báo kết quả cho chi nhánh Tokyo chậm nhất sáng mai."
      }
    },
    grammar: {
      "～ていただけますか": {
        structureJa:
          "動詞て形＋いただけますか。相手に作業を頼む形です。「見る」は「見て」、「送る」は「送って」になります。",
        contrastJa: "見ていただけますか。／見てもいいですか。",
        contrastVi: "Nhờ người khác xem và xin phép tự xem.",
        pitfallVi: "Người làm là đối phương, tránh nhầm với てもいいですか。"
      },
      "～までに": {
        structureJa:
          "期限を表す時刻や日付＋までに。その時刻を含みます。一回の提出や返信には「までに」、続く作業には「まで」を使います。",
        contrastJa: "十時までに調べます。／十時まで調べます。",
        contrastVi: "Kiểm xong chậm nhất lúc mười giờ và kiểm đến mười giờ.",
        pitfallVi: "Đừng bỏ に khi hẹn hạn nộp."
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
        "リストのさいごにメモがあります。",
        "リストのさいごにメモがあります。",
        "Cuối danh sách có ghi chú."
      ),
      turn(
        partner,
        "よみかたの説明ですね。",
        "よみかたのせつめいですね。",
        "Hướng dẫn cách đọc nhỉ."
      ),
      turn(
        junior,
        "はい。ふめいな点はご連絡ください。",
        "はい。ふめいなてんはごれんらくください。",
        "Vâng. Chưa rõ xin liên hệ."
      ),
      turn(
        partner,
        "では、ひとついいですか。",
        "では、ひとついいですか。",
        "Vậy hỏi một điều nhé?"
      ),
      turn(junior, "はい、どうぞ。", "はい、どうぞ。", "Vâng, xin mời."),
      turn(
        partner,
        "ばつは、ざいこがないということですか。",
        "ばつは、ざいこがないということですか。",
        "Dấu chéo là hết hàng à?"
      ),
      turn(
        junior,
        "いいえ、まだかぞえていないといういみです。",
        "いいえ、まだかぞえていないといういみです。",
        "Không, nghĩa là chưa đếm."
      ),
      turn(partner, "ないときはどうかきますか。", "ないときはどうかきますか。", "Hết thì ghi sao?"),
      turn(junior, "ゼロとかいてください。", "ゼロとかいてください。", "Ghi số không nhé."),
      turn(partner, "それならよく分かりました。", "それならよくわかりました。", "Thế thì rõ rồi.")
    ],
    vocabulary: {
      依頼: {
        collocationJa: "確認を依頼する",
        collocationVi: "nhờ kiểm tra",
        exampleJa: "大阪支店に数量の確認を依頼します。",
        exampleVi: "Tôi nhờ chi nhánh Osaka kiểm số lượng."
      },
      添付: {
        collocationJa: "添付を忘れる",
        collocationVi: "quên đính kèm",
        exampleJa: "大阪支店の写真の添付を忘れました。",
        exampleVi: "Tôi quên đính kèm ảnh chi nhánh Osaka."
      },
      在庫: {
        collocationJa: "在庫を数える",
        collocationVi: "đếm hàng tồn",
        exampleJa: "大阪支店の在庫は誰が数えますか。",
        exampleVi: "Ai đếm hàng tồn ở chi nhánh Osaka?"
      },
      返信: {
        collocationJa: "返信が届く",
        collocationVi: "nhận hồi âm",
        exampleJa: "大阪支店から返信が届きました。",
        exampleVi: "Đã có hồi âm từ chi nhánh Osaka."
      },
      修正: {
        collocationJa: "修正を加える",
        collocationVi: "chỉnh sửa",
        exampleJa: "大阪支店の表に修正を加えます。",
        exampleVi: "Tôi chỉnh bảng của chi nhánh Osaka."
      },
      明朝: {
        collocationJa: "明朝までに",
        collocationVi: "trước hạn sáng mai",
        exampleJa: "明朝までに大阪支店へ結果を知らせます。",
        exampleVi: "Tôi báo kết quả cho chi nhánh Osaka chậm nhất sáng mai."
      }
    },
    grammar: {
      "～ていただけますか": {
        structureJa:
          "動詞て形＋いただけますか。相手に作業を頼む形です。「見る」は「見て」、「送る」は「送って」になります。",
        contrastJa: "見ていただけますか。／見てもいいですか。",
        contrastVi: "Nhờ người khác xem và xin phép tự xem.",
        pitfallVi: "Người làm là đối phương, tránh nhầm với てもいいですか。"
      },
      "～までに": {
        structureJa:
          "期限を表す時刻や日付＋までに。その時刻を含みます。一回の提出や返信には「までに」、続く作業には「まで」を使います。",
        contrastJa: "十時までに調べます。／十時まで調べます。",
        contrastVi: "Kiểm xong chậm nhất lúc mười giờ và kiểm đến mười giờ.",
        pitfallVi: "Đừng bỏ に khi hẹn hạn nộp."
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
        "メールのファイルがひらきません。",
        "メールのファイルがひらきません。",
        "Tôi không mở được tệp trong thư."
      ),
      turn(
        junior,
        "では、ざいこひょうをもう一度おくります。",
        "では、ざいこひょうをもういちどおくります。",
        "Vậy tôi gửi lại bảng tồn kho."
      ),
      turn(partner, "あ、こんどは見えます。", "あ、こんどはみえます。", "À, lần này thấy rồi."),
      turn(
        junior,
        "あかいセルのすうじを見ていただけますか。",
        "あかいセルのすうじをみていただけますか。",
        "Chị xem số trong ô đỏ giúp nhé?"
      ),
      turn(
        partner,
        "さいごのページだけですね。",
        "さいごのページだけですね。",
        "Chỉ trang cuối nhỉ."
      ),
      turn(
        junior,
        "はい、明日のじゅうじまでにおねがいします。",
        "はい、あしたのじゅうじまでにおねがいします。",
        "Vâng, chậm nhất mười giờ mai nhé."
      ),
      turn(partner, "ちがったらなおしますか。", "ちがったらなおしますか。", "Sai thì sửa à?"),
      turn(
        junior,
        "はい、まえのすうじもメモに残してください。",
        "はい、まえのすうじもメモにのこしてください。",
        "Vâng, ghi lại cả số cũ nhé."
      ),
      turn(
        partner,
        "では、朝におくりかえします。",
        "では、あさにおくりかえします。",
        "Vậy sáng tôi gửi lại."
      ),
      turn(
        junior,
        "ふめいなところはお電話ください。",
        "ふめいなところはおでんわください。",
        "Chưa rõ xin gọi tôi."
      )
    ],
    vocabulary: {
      依頼: {
        collocationJa: "確認を依頼する",
        collocationVi: "nhờ kiểm tra",
        exampleJa: "北工場に数量の確認を依頼します。",
        exampleVi: "Tôi nhờ xưởng Bắc kiểm số lượng."
      },
      添付: {
        collocationJa: "添付を忘れる",
        collocationVi: "quên đính kèm",
        exampleJa: "北工場の写真の添付を忘れました。",
        exampleVi: "Tôi quên đính kèm ảnh xưởng Bắc."
      },
      在庫: {
        collocationJa: "在庫を数える",
        collocationVi: "đếm hàng tồn",
        exampleJa: "北工場の在庫は誰が数えますか。",
        exampleVi: "Ai đếm hàng tồn ở xưởng Bắc?"
      },
      返信: {
        collocationJa: "返信が届く",
        collocationVi: "nhận hồi âm",
        exampleJa: "北工場から返信が届きました。",
        exampleVi: "Đã có hồi âm từ xưởng Bắc."
      },
      修正: {
        collocationJa: "修正を加える",
        collocationVi: "chỉnh sửa",
        exampleJa: "北工場の表に修正を加えます。",
        exampleVi: "Tôi chỉnh bảng của xưởng Bắc."
      },
      明朝: {
        collocationJa: "明朝までに",
        collocationVi: "trước hạn sáng mai",
        exampleJa: "明朝までに北工場へ結果を知らせます。",
        exampleVi: "Tôi báo kết quả cho xưởng Bắc chậm nhất sáng mai."
      }
    },
    grammar: {
      "～ていただけますか": {
        structureJa:
          "動詞て形＋いただけますか。相手に作業を頼む形です。「見る」は「見て」、「送る」は「送って」になります。",
        contrastJa: "見ていただけますか。／見てもいいですか。",
        contrastVi: "Nhờ người khác xem và xin phép tự xem.",
        pitfallVi: "Người làm là đối phương, tránh nhầm với てもいいですか。"
      },
      "～までに": {
        structureJa:
          "期限を表す時刻や日付＋までに。その時刻を含みます。一回の提出や返信には「までに」、続く作業には「まで」を使います。",
        contrastJa: "十時までに調べます。／十時まで調べます。",
        contrastVi: "Kiểm xong chậm nhất lúc mười giờ và kiểm đến mười giờ.",
        pitfallVi: "Đừng bỏ に khi hẹn hạn nộp."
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
        "さきほど、ふたつの店のざいこひょうをつけました。",
        "さきほど、ふたつのみせのざいこひょうをつけました。",
        "Tôi vừa đính kèm bảng tồn của hai cửa hàng."
      ),
      turn(partner, "どちらをさきに見ますか。", "どちらをさきにみますか。", "Xem bên nào trước?"),
      turn(
        junior,
        "えきのまえの店からおねがいします。",
        "えきのまえのみせからおねがいします。",
        "Cửa hàng trước ga trước nhé."
      ),
      turn(
        partner,
        "あかいところだけでいいですか。",
        "あかいところだけでいいですか。",
        "Chỉ phần đỏ thôi à?"
      ),
      turn(
        junior,
        "はい、のこりのかずを確認していただけますか。",
        "はい、のこりのかずをかくにんしていただけますか。",
        "Vâng, kiểm số còn lại giúp tôi nhé?"
      ),
      turn(
        partner,
        "もうひとつの店は昼でもいいですか。",
        "もうひとつのみせはひるでもいいですか。",
        "Cửa hàng kia để trưa được chứ?"
      ),
      turn(
        junior,
        "会議があるので、どちらも明日のじゅうじまでにおねがいします。",
        "かいぎがあるので、どちらもあしたのじゅうじまでにおねがいします。",
        "Vì có họp, cả hai chậm nhất mười giờ mai nhé."
      ),
      turn(
        partner,
        "では、もうひとりにたのみます。",
        "では、もうひとりにたのみます。",
        "Vậy tôi nhờ thêm một người."
      ),
      turn(
        junior,
        "こまったら私に連絡してください。",
        "こまったらわたしにれんらくしてください。",
        "Có khó khăn cứ báo tôi."
      ),
      turn(
        partner,
        "はい、そろったらまとめておくります。",
        "はい、そろったらまとめておくります。",
        "Vâng, đủ tôi gửi chung."
      )
    ],
    vocabulary: {
      依頼: {
        collocationJa: "確認を依頼する",
        collocationVi: "nhờ kiểm tra",
        exampleJa: "南工場に数量の確認を依頼します。",
        exampleVi: "Tôi nhờ xưởng Nam kiểm số lượng."
      },
      添付: {
        collocationJa: "添付を忘れる",
        collocationVi: "quên đính kèm",
        exampleJa: "南工場の写真の添付を忘れました。",
        exampleVi: "Tôi quên đính kèm ảnh xưởng Nam."
      },
      在庫: {
        collocationJa: "在庫を数える",
        collocationVi: "đếm hàng tồn",
        exampleJa: "南工場の在庫は誰が数えますか。",
        exampleVi: "Ai đếm hàng tồn ở xưởng Nam?"
      },
      返信: {
        collocationJa: "返信が届く",
        collocationVi: "nhận hồi âm",
        exampleJa: "南工場から返信が届きました。",
        exampleVi: "Đã có hồi âm từ xưởng Nam."
      },
      修正: {
        collocationJa: "修正を加える",
        collocationVi: "chỉnh sửa",
        exampleJa: "南工場の表に修正を加えます。",
        exampleVi: "Tôi chỉnh bảng của xưởng Nam."
      },
      明朝: {
        collocationJa: "明朝までに",
        collocationVi: "trước hạn sáng mai",
        exampleJa: "明朝までに南工場へ結果を知らせます。",
        exampleVi: "Tôi báo kết quả cho xưởng Nam chậm nhất sáng mai."
      }
    },
    grammar: {
      "～ていただけますか": {
        structureJa:
          "動詞て形＋いただけますか。相手に作業を頼む形です。「見る」は「見て」、「送る」は「送って」になります。",
        contrastJa: "見ていただけますか。／見てもいいですか。",
        contrastVi: "Nhờ người khác xem và xin phép tự xem.",
        pitfallVi: "Người làm là đối phương, tránh nhầm với てもいいですか。"
      },
      "～までに": {
        structureJa:
          "期限を表す時刻や日付＋までに。その時刻を含みます。一回の提出や返信には「までに」、続く作業には「まで」を使います。",
        contrastJa: "十時までに調べます。／十時まで調べます。",
        contrastVi: "Kiểm xong chậm nhất lúc mười giờ và kiểm đến mười giờ.",
        pitfallVi: "Đừng bỏ に khi hẹn hạn nộp."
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
