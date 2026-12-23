import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";
const junior: PilotSpeaker = { speakerJa: "若手社員", speakerVi: "Nhân viên trẻ", voice: "male" };
const chief: PilotSpeaker = { speakerJa: "主任", speakerVi: "Trưởng nhóm", voice: "female" };
export const J4_W07: Readonly<Record<string, PilotLesson>> = {
  "j4-w07-l01": {
    dialogue: [
      turn(
        chief,
        "チラシは店でくばることにしましょうか。",
        "チラシはみせでくばることにしましょうか。",
        "Chọn phát tờ rơi ở cửa hàng nhé?"
      ),
      turn(
        junior,
        "主任、少しはつげんしてもいいですか。",
        "しゅにん、すこしはつげんしてもいいですか。",
        "Chị cho em phát biểu chút nhé?"
      ),
      turn(chief, "はい、ホアンさん、どうぞ。", "はい、ホアンさん、どうぞ。", "Mời Hoàng."),
      turn(
        junior,
        "店にこない方にはどうやってとどけますか。",
        "みせにこないかたにはどうやってとどけますか。",
        "Người không đến cửa hàng thì gửi sao ạ?"
      ),
      turn(chief, "たとえば、どんな方ですか。", "たとえば、どんなかたですか。", "Chẳng hạn ai em?"),
      turn(
        junior,
        "電話でちゅうもんするお客様です。",
        "でんわでちゅうもんするおきゃくさまです。",
        "Khách đặt qua điện thoại."
      ),
      turn(
        chief,
        "たしかに、店ではわたせませんね。",
        "たしかに、みせではわたせませんね。",
        "Đúng là không đưa ở cửa hàng được."
      ),
      turn(
        junior,
        "にもつにいれてはどうでしょうか。",
        "にもつにいれてはどうでしょうか。",
        "Cho vào gói hàng thì sao?"
      ),
      turn(
        chief,
        "それならすぐにできますね。",
        "それならすぐにできますね。",
        "Thế thì làm ngay được."
      ),
      turn(
        junior,
        "では、はこのおおきさを確認します。",
        "では、はこのおおきさをかくにんします。",
        "Em kiểm kích thước hộp nhé."
      )
    ],
    vocabulary: {
      発言: {
        collocationJa: "発言を求める",
        collocationVi: "mời phát biểu",
        exampleJa: "郵送について担当者に発言を求めました。",
        exampleVi: "Tôi mời người phụ trách nói về việc gửi bưu điện."
      },
      意見: {
        collocationJa: "意見を集める",
        collocationVi: "thu ý kiến",
        exampleJa: "郵送に関する意見を集めています。",
        exampleVi: "Tôi đang lấy ý kiến về việc gửi bưu điện."
      },
      賛成: {
        collocationJa: "賛成が多い",
        collocationVi: "nhiều người đồng ý",
        exampleJa: "郵送には賛成が多いですね。",
        exampleVi: "Nhiều người ủng hộ việc gửi bưu điện nhỉ."
      },
      反対: {
        collocationJa: "反対の理由",
        collocationVi: "lý do phản đối",
        exampleJa: "郵送に反対の理由を聞かせてください。",
        exampleVi: "Cho biết vì sao anh phản đối việc gửi bưu điện."
      },
      費用: {
        collocationJa: "費用を抑える",
        collocationVi: "hạn chế chi phí",
        exampleJa: "郵送の費用を抑えるにはどうしますか。",
        exampleVi: "Làm sao giảm chi phí gửi bưu điện?"
      },
      方法: {
        collocationJa: "別の方法",
        collocationVi: "cách khác",
        exampleJa: "郵送以外の方法も考えましょう。",
        exampleVi: "Cùng nghĩ cách khác ngoài việc gửi bưu điện."
      }
    },
    grammar: {
      "～と思います": {
        structureJa:
          "普通形＋と思います。名詞とな形容詞の現在肯定には「だ」が必要です。い形容詞には「だ」を付けません。",
        contrastJa: "便利だと思います。／安いと思います。",
        contrastVi: "便利 cần だ, 安い nối trực tiếp.",
        pitfallVi: "Tránh 便利ですと思います khi nêu ý kiến."
      },
      "～ですが": {
        structureJa:
          "名詞・な形容詞＋ですが、い形容詞＋です＋が。良い点ときになる点を一つずつ述べます。後ろに一番伝えたいことを置きます。",
        contrastJa: "安いですが、遅いです。／遅いですが、安いです。",
        contrastVi: "Nhấn vào chậm và nhấn vào rẻ.",
        pitfallVi: "が nối hai vế, tránh thêm でも ngay sau が。"
      }
    },
    productionTasks: [
      {
        promptJa: "予算会議で発言の許可を求めてください。",
        promptVi: "Xin phát biểu ở buổi họp ngân sách.",
        modelJa: "予算について少し発言してもいいですか。",
        modelVi: "Em phát biểu chút về ngân sách nhé?"
      },
      {
        promptJa: "説明の途中で一つ質問する許可を求めてください。",
        promptVi: "Xin hỏi giữa lúc nghe giải thích.",
        modelJa: "途中ですが、一つ質問してもいいですか。",
        modelVi: "Em xin hỏi một câu lúc này được không?"
      }
    ]
  },
  "j4-w07-l02": {
    dialogue: [
      turn(
        chief,
        "とおいお客様にはどうしますか。",
        "とおいおきゃくさまにはどうしますか。",
        "Khách ở xa thì sao?"
      ),
      turn(
        junior,
        "私は郵送がいいとおもいます。",
        "わたしはゆうそうがいいとおもいます。",
        "Em nghĩ nên gửi bưu điện."
      ),
      turn(
        chief,
        "メールのほうがやすいですよ。",
        "メールのほうがやすいですよ。",
        "Email rẻ hơn đấy."
      ),
      turn(
        junior,
        "はい、でもアドレスがない方もいます。",
        "はい、でもアドレスがないかたもいます。",
        "Dạ, nhưng có người không có email."
      ),
      turn(
        chief,
        "じゅうしょは分かりますか。",
        "じゅうしょはわかりますか。",
        "Có địa chỉ nhà chứ?"
      ),
      turn(
        junior,
        "はい、案内をきぼうした方のリストがあります。",
        "はい、あんないをきぼうしたかたのリストがあります。",
        "Dạ, có danh sách người muốn nhận tin."
      ),
      turn(
        chief,
        "その方だけにおくるんですね。",
        "そのかただけにおくるんですね。",
        "Chỉ gửi những người đó nhỉ."
      ),
      turn(
        junior,
        "はい、ふうとうは店にあります。",
        "はい、ふうとうはみせにあります。",
        "Dạ, cửa hàng có phong bì."
      ),
      turn(chief, "きってはたりそうですか。", "きってはたりそうですか。", "Có vẻ đủ tem không?"),
      turn(
        junior,
        "きょう、かずをしらべます。",
        "きょう、かずをしらべます。",
        "Hôm nay em kiểm số lượng."
      )
    ],
    vocabulary: {
      発言: {
        collocationJa: "発言を求める",
        collocationVi: "mời phát biểu",
        exampleJa: "店頭配布について担当者に発言を求めました。",
        exampleVi: "Tôi mời người phụ trách nói về việc phát tại cửa hàng."
      },
      意見: {
        collocationJa: "意見を集める",
        collocationVi: "thu ý kiến",
        exampleJa: "店頭配布に関する意見を集めています。",
        exampleVi: "Tôi đang lấy ý kiến về việc phát tại cửa hàng."
      },
      賛成: {
        collocationJa: "賛成が多い",
        collocationVi: "nhiều người đồng ý",
        exampleJa: "店頭配布には賛成が多いですね。",
        exampleVi: "Nhiều người ủng hộ việc phát tại cửa hàng nhỉ."
      },
      反対: {
        collocationJa: "反対の理由",
        collocationVi: "lý do phản đối",
        exampleJa: "店頭配布に反対の理由を聞かせてください。",
        exampleVi: "Cho biết vì sao anh phản đối việc phát tại cửa hàng."
      },
      費用: {
        collocationJa: "費用を抑える",
        collocationVi: "hạn chế chi phí",
        exampleJa: "店頭配布の費用を抑えるにはどうしますか。",
        exampleVi: "Làm sao giảm chi phí phát tại cửa hàng?"
      },
      方法: {
        collocationJa: "別の方法",
        collocationVi: "cách khác",
        exampleJa: "店頭配布以外の方法も考えましょう。",
        exampleVi: "Cùng nghĩ cách khác ngoài việc phát tại cửa hàng."
      }
    },
    grammar: {
      "～と思います": {
        structureJa:
          "普通形＋と思います。名詞とな形容詞の現在肯定には「だ」が必要です。い形容詞には「だ」を付けません。",
        contrastJa: "便利だと思います。／安いと思います。",
        contrastVi: "便利 cần だ, 安い nối trực tiếp.",
        pitfallVi: "Tránh 便利ですと思います khi nêu ý kiến."
      },
      "～ですが": {
        structureJa:
          "名詞・な形容詞＋ですが、い形容詞＋です＋が。良い点ときになる点を一つずつ述べます。後ろに一番伝えたいことを置きます。",
        contrastJa: "安いですが、遅いです。／遅いですが、安いです。",
        contrastVi: "Nhấn vào chậm và nhấn vào rẻ.",
        pitfallVi: "が nối hai vế, tránh thêm でも ngay sau が。"
      }
    },
    productionTasks: [
      {
        promptJa: "雨の日の配布場所を提案してください。",
        promptVi: "Đề xuất nơi phát ngày mưa.",
        modelJa: "雨の日は店内がいいと思います。",
        modelVi: "Trời mưa em nghĩ nên phát trong cửa hàng."
      },
      {
        promptJa: "遠方への案内にメールを勧めてください。",
        promptVi: "Đề xuất email cho khách xa.",
        modelJa: "遠くの方にはメールが便利だと思います。",
        modelVi: "Em nghĩ email tiện cho khách xa."
      }
    ]
  },
  "j4-w07-l03": {
    dialogue: [
      turn(
        junior,
        "あしたからセールですね。",
        "あしたからセールですね。",
        "Mai bắt đầu giảm giá nhỉ."
      ),
      turn(chief, "チラシはまにあいますか。", "チラシはまにあいますか。", "Tờ rơi kịp không?"),
      turn(
        junior,
        "そくたつなら、まだまにあいそうです。",
        "そくたつなら、まだまにあいそうです。",
        "Chuyển nhanh có lẽ vẫn kịp."
      ),
      turn(
        chief,
        "ふつうのゆうびんとどう違いますか。",
        "ふつうのゆうびんとどうちがいますか。",
        "Khác gửi thường thế nào?"
      ),
      turn(
        junior,
        "費用は高いですが、早いです。",
        "ひようはたかいですが、はやいです。",
        "Chi phí cao nhưng nhanh."
      ),
      turn(
        chief,
        "ぜんぶそくたつにできますか。",
        "ぜんぶそくたつにできますか。",
        "Chuyển nhanh hết được không?"
      ),
      turn(
        junior,
        "それだとよさんをこえます。",
        "それだとよさんをこえます。",
        "Thế thì vượt ngân sách."
      ),
      turn(
        chief,
        "では、とおいところだけにしましょう。",
        "では、とおいところだけにしましょう。",
        "Vậy chỉ nơi xa nhé."
      ),
      turn(
        junior,
        "ちかくは私がまわります。",
        "ちかくはわたしがまわります。",
        "Gần thì em đi phát."
      ),
      turn(chief, "では、ちずをわたしますね。", "では、ちずをわたしますね。", "Để chị đưa bản đồ.")
    ],
    vocabulary: {
      発言: {
        collocationJa: "発言を求める",
        collocationVi: "mời phát biểu",
        exampleJa: "新聞折り込みについて担当者に発言を求めました。",
        exampleVi: "Tôi mời người phụ trách nói về việc kẹp báo."
      },
      意見: {
        collocationJa: "意見を集める",
        collocationVi: "thu ý kiến",
        exampleJa: "新聞折り込みに関する意見を集めています。",
        exampleVi: "Tôi đang lấy ý kiến về việc kẹp báo."
      },
      賛成: {
        collocationJa: "賛成が多い",
        collocationVi: "nhiều người đồng ý",
        exampleJa: "新聞折り込みには賛成が多いですね。",
        exampleVi: "Nhiều người ủng hộ việc kẹp báo nhỉ."
      },
      反対: {
        collocationJa: "反対の理由",
        collocationVi: "lý do phản đối",
        exampleJa: "新聞折り込みに反対の理由を聞かせてください。",
        exampleVi: "Cho biết vì sao anh phản đối việc kẹp báo."
      },
      費用: {
        collocationJa: "費用を抑える",
        collocationVi: "hạn chế chi phí",
        exampleJa: "新聞折り込みの費用を抑えるにはどうしますか。",
        exampleVi: "Làm sao giảm chi phí kẹp báo?"
      },
      方法: {
        collocationJa: "別の方法",
        collocationVi: "cách khác",
        exampleJa: "新聞折り込み以外の方法も考えましょう。",
        exampleVi: "Cùng nghĩ cách khác ngoài việc kẹp báo."
      }
    },
    grammar: {
      "～と思います": {
        structureJa:
          "普通形＋と思います。名詞とな形容詞の現在肯定には「だ」が必要です。い形容詞には「だ」を付けません。",
        contrastJa: "便利だと思います。／安いと思います。",
        contrastVi: "便利 cần だ, 安い nối trực tiếp.",
        pitfallVi: "Tránh 便利ですと思います khi nêu ý kiến."
      },
      "～ですが": {
        structureJa:
          "名詞・な形容詞＋ですが、い形容詞＋です＋が。良い点ときになる点を一つずつ述べます。後ろに一番伝えたいことを置きます。",
        contrastJa: "安いですが、遅いです。／遅いですが、安いです。",
        contrastVi: "Nhấn vào chậm và nhấn vào rẻ.",
        pitfallVi: "が nối hai vế, tránh thêm でも ngay sau が。"
      }
    },
    productionTasks: [
      {
        promptJa: "外注の長所と短所を述べてください。",
        promptVi: "Nêu ưu nhược điểm thuê ngoài.",
        modelJa: "外注は高いですが、手間が省けます。",
        modelVi: "Thuê ngoài đắt nhưng đỡ công."
      },
      {
        promptJa: "手書きの良さと時間の問題を伝えてください。",
        promptVi: "Nêu cái hay và hạn chế thời gian khi viết tay.",
        modelJa: "手書きは温かいですが、時間がかかります。",
        modelVi: "Viết tay ấm áp nhưng tốn thời gian."
      }
    ]
  },
  "j4-w07-l04": {
    dialogue: [
      turn(
        chief,
        "えきのまえなら、たくさんの方にわたせます。",
        "えきのまえなら、たくさんのかたにわたせます。",
        "Trước ga phát được cho nhiều người."
      ),
      turn(junior, "その点には賛成です。", "そのてんにはさんせいです。", "Điểm đó em đồng ý."),
      turn(
        chief,
        "ほかにきになることがありますか。",
        "ほかにきになることがありますか。",
        "Em còn băn khoăn gì à?"
      ),
      turn(
        junior,
        "あめのときはチラシがぬれます。",
        "あめのときはチラシがぬれます。",
        "Mưa thì tờ rơi ướt."
      ),
      turn(
        chief,
        "やねのあるところはどうですか。",
        "やねのあるところはどうですか。",
        "Chỗ có mái che thì sao?"
      ),
      turn(
        junior,
        "そこはせまいので、あぶないです。",
        "そこはせまいので、あぶないです。",
        "Chỗ đó hẹp nên nguy hiểm."
      ),
      turn(
        chief,
        "では、あめなら店でくばりますか。",
        "では、あめならみせでくばりますか。",
        "Vậy mưa thì phát ở cửa hàng nhé?"
      ),
      turn(
        junior,
        "はい、はれたらえきがいいです。",
        "はい、はれたらえきがいいです。",
        "Dạ, nắng thì nên phát ở ga."
      ),
      turn(
        chief,
        "あさのてんきで判断しましょう。",
        "あさのてんきではんだんしましょう。",
        "Quyết theo thời tiết buổi sáng nhé."
      ),
      turn(
        junior,
        "では、店にもおいておきます。",
        "では、みせにもおいておきます。",
        "Vậy em để sẵn ở cửa hàng nữa."
      )
    ],
    vocabulary: {
      発言: {
        collocationJa: "発言を求める",
        collocationVi: "mời phát biểu",
        exampleJa: "駅前配布について担当者に発言を求めました。",
        exampleVi: "Tôi mời người phụ trách nói về việc phát trước ga."
      },
      意見: {
        collocationJa: "意見を集める",
        collocationVi: "thu ý kiến",
        exampleJa: "駅前配布に関する意見を集めています。",
        exampleVi: "Tôi đang lấy ý kiến về việc phát trước ga."
      },
      賛成: {
        collocationJa: "賛成が多い",
        collocationVi: "nhiều người đồng ý",
        exampleJa: "駅前配布には賛成が多いですね。",
        exampleVi: "Nhiều người ủng hộ việc phát trước ga nhỉ."
      },
      反対: {
        collocationJa: "反対の理由",
        collocationVi: "lý do phản đối",
        exampleJa: "駅前配布に反対の理由を聞かせてください。",
        exampleVi: "Cho biết vì sao anh phản đối việc phát trước ga."
      },
      費用: {
        collocationJa: "費用を抑える",
        collocationVi: "hạn chế chi phí",
        exampleJa: "駅前配布の費用を抑えるにはどうしますか。",
        exampleVi: "Làm sao giảm chi phí phát trước ga?"
      },
      方法: {
        collocationJa: "別の方法",
        collocationVi: "cách khác",
        exampleJa: "駅前配布以外の方法も考えましょう。",
        exampleVi: "Cùng nghĩ cách khác ngoài việc phát trước ga."
      }
    },
    grammar: {
      "～と思います": {
        structureJa:
          "普通形＋と思います。名詞とな形容詞の現在肯定には「だ」が必要です。い形容詞には「だ」を付けません。",
        contrastJa: "便利だと思います。／安いと思います。",
        contrastVi: "便利 cần だ, 安い nối trực tiếp.",
        pitfallVi: "Tránh 便利ですと思います khi nêu ý kiến."
      },
      "～ですが": {
        structureJa:
          "名詞・な形容詞＋ですが、い形容詞＋です＋が。良い点ときになる点を一つずつ述べます。後ろに一番伝えたいことを置きます。",
        contrastJa: "安いですが、遅いです。／遅いですが、安いです。",
        contrastVi: "Nhấn vào chậm và nhấn vào rẻ.",
        pitfallVi: "が nối hai vế, tránh thêm でも ngay sau が。"
      }
    },
    productionTasks: [
      {
        promptJa: "日程だけに賛成して理由を述べてください。",
        promptVi: "Chỉ tán thành lịch và nêu lý do.",
        modelJa: "日程には賛成です。全員が来られます。",
        modelVi: "Em đồng ý lịch vì mọi người đều tới được."
      },
      {
        promptJa: "色に賛成し大きさに意見を添えてください。",
        promptVi: "Đồng ý màu và góp ý kích thước.",
        modelJa: "色には賛成ですが、文字はもっと大きくしたいです。",
        modelVi: "Em đồng ý màu nhưng muốn chữ to hơn."
      }
    ]
  },
  "j4-w07-l05": {
    dialogue: [
      turn(
        chief,
        "こんかいは、きょうのうちにくばりたいです。",
        "こんかいは、きょうのうちにくばりたいです。",
        "Lần này chị muốn phát ngay hôm nay."
      ),
      turn(
        junior,
        "速さをゆうせんするということですね。",
        "はやさをゆうせんするということですね。",
        "Tức là ưu tiên tốc độ nhỉ."
      ),
      turn(
        chief,
        "はい、あしたではおそいです。",
        "はい、あしたではおそいです。",
        "Ừ, mai thì muộn."
      ),
      turn(
        junior,
        "では、印刷をふたつの店にたのみますか。",
        "では、いんさつをふたつのみせにたのみますか。",
        "Vậy nhờ hai cửa hàng in nhé?"
      ),
      turn(
        chief,
        "いくらぐらいになりますか。",
        "いくらぐらいになりますか。",
        "Khoảng bao nhiêu tiền?"
      ),
      turn(junior, "いつものばいです。", "いつものばいです。", "Gấp đôi bình thường."),
      turn(chief, "それはむずかしいですね。", "それはむずかしいですね。", "Thế khó đấy."),
      turn(
        junior,
        "いちまいをちいさくすると、やすくなります。",
        "いちまいをちいさくすると、やすくなります。",
        "Thu nhỏ mỗi tờ thì rẻ hơn."
      ),
      turn(
        chief,
        "それでお昼にまにあいますか。",
        "それでおひるにまにあいますか。",
        "Thế kịp trưa chứ?"
      ),
      turn(
        junior,
        "すぐに店に聞いてみます。",
        "すぐにみせにきいてみます。",
        "Em hỏi cửa hàng ngay."
      )
    ],
    vocabulary: {
      発言: {
        collocationJa: "発言を求める",
        collocationVi: "mời phát biểu",
        exampleJa: "速達について担当者に発言を求めました。",
        exampleVi: "Tôi mời người phụ trách nói về việc chuyển phát nhanh."
      },
      意見: {
        collocationJa: "意見を集める",
        collocationVi: "thu ý kiến",
        exampleJa: "速達に関する意見を集めています。",
        exampleVi: "Tôi đang lấy ý kiến về việc chuyển phát nhanh."
      },
      賛成: {
        collocationJa: "賛成が多い",
        collocationVi: "nhiều người đồng ý",
        exampleJa: "速達には賛成が多いですね。",
        exampleVi: "Nhiều người ủng hộ việc chuyển phát nhanh nhỉ."
      },
      反対: {
        collocationJa: "反対の理由",
        collocationVi: "lý do phản đối",
        exampleJa: "速達に反対の理由を聞かせてください。",
        exampleVi: "Cho biết vì sao anh phản đối việc chuyển phát nhanh."
      },
      費用: {
        collocationJa: "費用を抑える",
        collocationVi: "hạn chế chi phí",
        exampleJa: "速達の費用を抑えるにはどうしますか。",
        exampleVi: "Làm sao giảm chi phí chuyển phát nhanh?"
      },
      方法: {
        collocationJa: "別の方法",
        collocationVi: "cách khác",
        exampleJa: "速達以外の方法も考えましょう。",
        exampleVi: "Cùng nghĩ cách khác ngoài việc chuyển phát nhanh."
      }
    },
    grammar: {
      "～と思います": {
        structureJa:
          "普通形＋と思います。名詞とな形容詞の現在肯定には「だ」が必要です。い形容詞には「だ」を付けません。",
        contrastJa: "便利だと思います。／安いと思います。",
        contrastVi: "便利 cần だ, 安い nối trực tiếp.",
        pitfallVi: "Tránh 便利ですと思います khi nêu ý kiến."
      },
      "～ですが": {
        structureJa:
          "名詞・な形容詞＋ですが、い形容詞＋です＋が。良い点ときになる点を一つずつ述べます。後ろに一番伝えたいことを置きます。",
        contrastJa: "安いですが、遅いです。／遅いですが、安いです。",
        contrastVi: "Nhấn vào chậm và nhấn vào rẻ.",
        pitfallVi: "が nối hai vế, tránh thêm でも ngay sau が。"
      }
    },
    productionTasks: [
      {
        promptJa: "会議で品質を優先すると聞き返してください。",
        promptVi: "Xác nhận cuộc họp ưu tiên chất lượng.",
        modelJa: "品質を優先するということですね。",
        modelVi: "Tức là ưu tiên chất lượng nhỉ."
      },
      {
        promptJa: "値段より安全を重視するか確認してください。",
        promptVi: "Xác nhận coi trọng an toàn hơn giá.",
        modelJa: "価格より安全を重視するということですね。",
        modelVi: "Tức là coi trọng an toàn hơn giá nhỉ."
      }
    ]
  },
  "j4-w07-review": {
    dialogue: [
      turn(
        junior,
        "チラシの件でひとこといいですか。",
        "チラシのけんでひとこといいですか。",
        "Em góp ý chút về tờ rơi nhé?"
      ),
      turn(chief, "はい、どんなあんですか。", "はい、どんなあんですか。", "Ừ, ý gì em?"),
      turn(
        junior,
        "しんぶんにいれると早いとおもいます。",
        "しんぶんにいれるとはやいとおもいます。",
        "Em nghĩ kẹp báo thì nhanh."
      ),
      turn(
        chief,
        "ただ、おかねがかかりますよ。",
        "ただ、おかねがかかりますよ。",
        "Có điều tốn tiền đấy."
      ),
      turn(
        junior,
        "はい、でも朝にはとどきます。",
        "はい、でもあさにはとどきます。",
        "Dạ, nhưng sáng đã tới."
      ),
      turn(
        chief,
        "朝という点はいいですね。",
        "あさというてんはいいですね。",
        "Đến buổi sáng thì hay."
      ),
      turn(
        junior,
        "では、はやさをいちばんに考えますか。",
        "では、はやさをいちばんにかんがえますか。",
        "Vậy đặt tốc độ lên đầu ạ?"
      ),
      turn(
        chief,
        "ええ、店のちかくだけにしましょう。",
        "ええ、みせのちかくだけにしましょう。",
        "Ừ, chỉ khu gần cửa hàng thôi."
      ),
      turn(
        junior,
        "そのはんいなら私もさんせいです。",
        "そのはんいならわたしもさんせいです。",
        "Phạm vi đó em cũng tán thành."
      ),
      turn(
        chief,
        "では、しんぶんの会社に相談してください。",
        "では、しんぶんのかいしゃにそうだんしてください。",
        "Vậy trao đổi với bên báo nhé."
      )
    ],
    vocabulary: {
      発言: {
        collocationJa: "発言を求める",
        collocationVi: "mời phát biểu",
        exampleJa: "宅配便について担当者に発言を求めました。",
        exampleVi: "Tôi mời người phụ trách nói về việc chuyển tận nhà."
      },
      意見: {
        collocationJa: "意見を集める",
        collocationVi: "thu ý kiến",
        exampleJa: "宅配便に関する意見を集めています。",
        exampleVi: "Tôi đang lấy ý kiến về việc chuyển tận nhà."
      },
      賛成: {
        collocationJa: "賛成が多い",
        collocationVi: "nhiều người đồng ý",
        exampleJa: "宅配便には賛成が多いですね。",
        exampleVi: "Nhiều người ủng hộ việc chuyển tận nhà nhỉ."
      },
      反対: {
        collocationJa: "反対の理由",
        collocationVi: "lý do phản đối",
        exampleJa: "宅配便に反対の理由を聞かせてください。",
        exampleVi: "Cho biết vì sao anh phản đối việc chuyển tận nhà."
      },
      費用: {
        collocationJa: "費用を抑える",
        collocationVi: "hạn chế chi phí",
        exampleJa: "宅配便の費用を抑えるにはどうしますか。",
        exampleVi: "Làm sao giảm chi phí chuyển tận nhà?"
      },
      方法: {
        collocationJa: "別の方法",
        collocationVi: "cách khác",
        exampleJa: "宅配便以外の方法も考えましょう。",
        exampleVi: "Cùng nghĩ cách khác ngoài việc chuyển tận nhà."
      }
    },
    grammar: {
      "～と思います": {
        structureJa:
          "普通形＋と思います。名詞とな形容詞の現在肯定には「だ」が必要です。い形容詞には「だ」を付けません。",
        contrastJa: "便利だと思います。／安いと思います。",
        contrastVi: "便利 cần だ, 安い nối trực tiếp.",
        pitfallVi: "Tránh 便利ですと思います khi nêu ý kiến."
      },
      "～ですが": {
        structureJa:
          "名詞・な形容詞＋ですが、い形容詞＋です＋が。良い点ときになる点を一つずつ述べます。後ろに一番伝えたいことを置きます。",
        contrastJa: "安いですが、遅いです。／遅いですが、安いです。",
        contrastVi: "Nhấn vào chậm và nhấn vào rẻ.",
        pitfallVi: "が nối hai vế, tránh thêm でも ngay sau が。"
      }
    },
    productionTasks: [
      {
        promptJa: "朝の配布に賛成して難点も言ってください。",
        promptVi: "Đồng ý phát sáng và nêu khó khăn.",
        modelJa: "朝の配布に賛成ですが、人が足りません。",
        modelVi: "Em ủng hộ phát sáng nhưng thiếu người."
      },
      {
        promptJa: "折り込みを勧めて優先点を確認してください。",
        promptVi: "Đề xuất kẹp báo và xác nhận ưu tiên.",
        modelJa: "折り込みがいいと思います。人数を優先するのですね。",
        modelVi: "Em nghĩ nên kẹp báo. Ưu tiên số người nhận nhỉ."
      }
    ]
  },
  "j4-w07-checkpoint": {
    dialogue: [
      turn(
        chief,
        "あとすこしで会議を終わります。",
        "あとすこしでかいぎをおわります。",
        "Cuộc họp sắp kết thúc."
      ),
      turn(
        junior,
        "さいごにすこしよろしいですか。",
        "さいごにすこしよろしいですか。",
        "Cho em nói đôi lời cuối nhé?"
      ),
      turn(chief, "はい、どうぞ、ホアンさん。", "はい、どうぞ、ホアンさん。", "Mời Hoàng."),
      turn(
        junior,
        "店でくばるのはやすいですが、時間がかかります。",
        "みせでくばるのはやすいですが、じかんがかかります。",
        "Phát tại cửa hàng rẻ nhưng mất thời gian."
      ),
      turn(
        chief,
        "ほかにいいほうほうがありますか。",
        "ほかにいいほうほうがありますか。",
        "Có cách nào hay hơn không?"
      ),
      turn(
        junior,
        "ゆうそうとくみあわせるのがいいとおもいます。",
        "ゆうそうとくみあわせるのがいいとおもいます。",
        "Em nghĩ nên kết hợp gửi bưu điện."
      ),
      turn(chief, "早くとどけるためですね。", "はやくとどけるためですね。", "Để đến sớm nhỉ."),
      turn(
        junior,
        "はい、はやさをゆうせんしてもよろしいですか。",
        "はい、はやさをゆうせんしてもよろしいですか。",
        "Dạ, ưu tiên tốc độ được chứ?"
      ),
      turn(
        chief,
        "その点はさんせいです。よさんもまもってください。",
        "そのてんはさんせいです。よさんもまもってください。",
        "Chị đồng ý điểm đó. Nhớ giữ ngân sách."
      ),
      turn(
        junior,
        "では、きってのかずからきめます。",
        "では、きってのかずからきめます。",
        "Vậy em chốt số tem trước."
      )
    ],
    vocabulary: {
      発言: {
        collocationJa: "発言を求める",
        collocationVi: "mời phát biểu",
        exampleJa: "ポスティングについて担当者に発言を求めました。",
        exampleVi: "Tôi mời người phụ trách nói về việc bỏ hòm thư."
      },
      意見: {
        collocationJa: "意見を集める",
        collocationVi: "thu ý kiến",
        exampleJa: "ポスティングに関する意見を集めています。",
        exampleVi: "Tôi đang lấy ý kiến về việc bỏ hòm thư."
      },
      賛成: {
        collocationJa: "賛成が多い",
        collocationVi: "nhiều người đồng ý",
        exampleJa: "ポスティングには賛成が多いですね。",
        exampleVi: "Nhiều người ủng hộ việc bỏ hòm thư nhỉ."
      },
      反対: {
        collocationJa: "反対の理由",
        collocationVi: "lý do phản đối",
        exampleJa: "ポスティングに反対の理由を聞かせてください。",
        exampleVi: "Cho biết vì sao anh phản đối việc bỏ hòm thư."
      },
      費用: {
        collocationJa: "費用を抑える",
        collocationVi: "hạn chế chi phí",
        exampleJa: "ポスティングの費用を抑えるにはどうしますか。",
        exampleVi: "Làm sao giảm chi phí bỏ hòm thư?"
      },
      方法: {
        collocationJa: "別の方法",
        collocationVi: "cách khác",
        exampleJa: "ポスティング以外の方法も考えましょう。",
        exampleVi: "Cùng nghĩ cách khác ngoài việc bỏ hòm thư."
      }
    },
    grammar: {
      "～と思います": {
        structureJa:
          "普通形＋と思います。名詞とな形容詞の現在肯定には「だ」が必要です。い形容詞には「だ」を付けません。",
        contrastJa: "便利だと思います。／安いと思います。",
        contrastVi: "便利 cần だ, 安い nối trực tiếp.",
        pitfallVi: "Tránh 便利ですと思います khi nêu ý kiến."
      },
      "～ですが": {
        structureJa:
          "名詞・な形容詞＋ですが、い形容詞＋です＋が。良い点ときになる点を一つずつ述べます。後ろに一番伝えたいことを置きます。",
        contrastJa: "安いですが、遅いです。／遅いですが、安いです。",
        contrastVi: "Nhấn vào chậm và nhấn vào rẻ.",
        pitfallVi: "が nối hai vế, tránh thêm でも ngay sau が。"
      }
    },
    productionTasks: [
      {
        promptJa: "展示会の案について発言を求め、意見を述べてください。",
        promptVi: "Xin phát biểu và nêu ý kiến về hội chợ.",
        modelJa: "少しよろしいですか。展示会では動画がいいと思います。",
        modelVi: "Cho em góp ý nhé? Em nghĩ hội chợ nên dùng video."
      },
      {
        promptJa: "安さに賛成し、結論を確かめてください。",
        promptVi: "Đồng ý về giá rẻ và xác nhận kết luận.",
        modelJa: "費用の点には賛成です。今回は価格を優先するのですね。",
        modelVi: "Em đồng ý về chi phí. Lần này ưu tiên giá nhỉ."
      }
    ]
  }
};
