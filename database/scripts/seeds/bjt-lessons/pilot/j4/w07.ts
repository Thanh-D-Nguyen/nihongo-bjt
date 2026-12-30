import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";
const junior: PilotSpeaker = { speakerJa: "若手社員", speakerVi: "Nhân viên trẻ", voice: "male" };
const chief: PilotSpeaker = { speakerJa: "主任", speakerVi: "Trưởng nhóm", voice: "female" };
export const J4_W07: Readonly<Record<string, PilotLesson>> = {
  "j4-w07-l01": {
    dialogue: [
      turn(
        chief,
        "チラシは店で配ることにしましょうか。",
        "チラシはみせでくばることにしましょうか。",
        "Chọn phát tờ rơi ở cửa hàng nhé?"
      ),
      turn(
        junior,
        "主任、少し発言してもいいですか。",
        "しゅにん、すこしはつげんしてもいいですか。",
        "Chị cho em phát biểu chút nhé?"
      ),
      turn(chief, "はい、ホアンさん、どうぞ。", "はい、ホアンさん、どうぞ。", "Mời Hoàng."),
      turn(
        junior,
        "店に来ない方にはどうやって届けますか。",
        "みせにこないかたにはどうやってとどけますか。",
        "Người không đến cửa hàng thì gửi sao ạ?"
      ),
      turn(chief, "例えば、どんな方ですか。", "たとえば、どんなかたですか。", "Chẳng hạn ai em?"),
      turn(
        junior,
        "電話で注文するお客様です。",
        "でんわでちゅうもんするおきゃくさまです。",
        "Khách đặt qua điện thoại."
      ),
      turn(
        chief,
        "確かに、店では渡せませんね。",
        "たしかに、みせではわたせませんね。",
        "Đúng là không đưa ở cửa hàng được."
      ),
      turn(
        junior,
        "荷物に入れてはどうでしょうか。",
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
        "では、箱の大きさを確認します。",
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
          "普通形＋と思います。入口を選ぶのは自分の意見だと示します。例：店の入口がいいと思います。",
        contrastJa: "店の入口がいいと思います。／店の入口に決まりました。",
        contrastVi: "Ý kiến chọn cửa vào và quyết định đã chốt.",
        pitfallVi: "いい đứng ngay trước と."
      },
      "～ですが": {
        structureJa:
          "な形容詞＋ですが。配りやすさを認めてから、届かない人の話をします。例：店頭なら簡単ですが、遠くの方には届きません。",
        contrastJa:
          "店頭なら簡単ですが、遠くの方には届きません。／店頭なら簡単なので、そこで配ります。",
        contrastVi: "Nêu hạn chế và dùng ưu điểm làm lý do.",
        pitfallVi: "簡単ですが bỏ な trước です."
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
        "遠いお客様にはどうしますか。",
        "とおいおきゃくさまにはどうしますか。",
        "Khách ở xa thì sao?"
      ),
      turn(
        junior,
        "私は郵送がいいと思います。",
        "わたしはゆうそうがいいとおもいます。",
        "Em nghĩ nên gửi bưu điện."
      ),
      turn(
        chief,
        "メールのほうが安いですよ。",
        "メールのほうがやすいですよ。",
        "Email rẻ hơn đấy."
      ),
      turn(
        junior,
        "はい、でもアドレスがない方もいます。",
        "はい、でもアドレスがないかたもいます。",
        "Dạ, nhưng có người không có email."
      ),
      turn(chief, "住所は分かりますか。", "じゅうしょはわかりますか。", "Có địa chỉ nhà chứ?"),
      turn(
        junior,
        "はい、案内を希望した方のリストがあります。",
        "はい、あんないをきぼうしたかたのリストがあります。",
        "Dạ, có danh sách người muốn nhận tin."
      ),
      turn(
        chief,
        "その方だけに送るんですね。",
        "そのかただけにおくるんですね。",
        "Chỉ gửi những người đó nhỉ."
      ),
      turn(
        junior,
        "はい、封筒は店にあります。",
        "はい、ふうとうはみせにあります。",
        "Dạ, cửa hàng có phong bì."
      ),
      turn(chief, "切手は足りそうですか。", "きってはたりそうですか。", "Có vẻ đủ tem không?"),
      turn(
        junior,
        "今日、数を調べます。",
        "きょう、かずをしらべます。",
        "Hôm nay em kiểm số lượng."
      )
    ],
    vocabulary: {
      発言: {
        collocationJa: "発言を求める",
        collocationVi: "mời phát biểu",
        exampleJa: "発言の前に手を上げます。",
        exampleVi: "Tôi giơ tay trước khi phát biểu."
      },
      意見: {
        collocationJa: "意見を集める",
        collocationVi: "thu ý kiến",
        exampleJa: "店長の意見を聞きたいです。",
        exampleVi: "Tôi muốn nghe ý kiến quản lý."
      },
      賛成: {
        collocationJa: "賛成が多い",
        collocationVi: "nhiều người đồng ý",
        exampleJa: "私は店頭配布に賛成です。",
        exampleVi: "Tôi ủng hộ phát tại cửa hàng."
      },
      反対: {
        collocationJa: "反対の理由",
        collocationVi: "lý do phản đối",
        exampleJa: "反対の人もいます。",
        exampleVi: "Cũng có người phản đối."
      },
      費用: {
        collocationJa: "費用を抑える",
        collocationVi: "hạn chế chi phí",
        exampleJa: "印刷費用はいくらですか。",
        exampleVi: "Chi phí in bao nhiêu?"
      },
      方法: {
        collocationJa: "別の方法",
        collocationVi: "cách khác",
        exampleJa: "安い方法を探します。",
        exampleVi: "Tôi tìm cách rẻ."
      }
    },
    grammar: {
      "～と思います": {
        structureJa:
          "普通形＋と思います。遠い人にとっての便利さを自分の考えとして話します。例：遠くの方には郵送が便利だと思います。",
        contrastJa: "遠くの方には郵送が便利だと思います。／遠くの方には郵送が便利です。",
        contrastVi: "Nêu nhận xét cá nhân và khẳng định sự tiện lợi.",
        pitfallVi: "便利 cần だ trước と."
      },
      "～ですが": {
        structureJa:
          "名詞・な形容詞＋ですが、い形容詞＋です＋が。安さだけでは送る相手を増やせないと伝えます。例：メールは安いですが、宛先が足りません。",
        contrastJa: "メールは安いですが、宛先が足りません。／メールは安くて速いです。",
        contrastVi: "Chi phí thấp nhưng thiếu địa chỉ và vừa rẻ vừa nhanh.",
        pitfallVi: "安い giữ い khi thêm ですが."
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
        "明日からセールですね。",
        "あしたからセールですね。",
        "Mai bắt đầu giảm giá nhỉ."
      ),
      turn(chief, "チラシは間に合いますか。", "チラシはまにあいますか。", "Tờ rơi kịp không?"),
      turn(
        junior,
        "速達なら、まだ間に合いそうです。",
        "そくたつなら、まだまにあいそうです。",
        "Chuyển nhanh có lẽ vẫn kịp."
      ),
      turn(
        chief,
        "普通の郵便とどう違いますか。",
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
        "全部、速達にできますか。",
        "ぜんぶ、そくたつにできますか。",
        "Chuyển nhanh hết được không?"
      ),
      turn(
        junior,
        "それだと予算を超えます。",
        "それだとよさんをこえます。",
        "Thế thì vượt ngân sách."
      ),
      turn(
        chief,
        "では、遠いところだけにしましょう。",
        "では、とおいところだけにしましょう。",
        "Vậy chỉ nơi xa nhé."
      ),
      turn(junior, "近くは私が回ります。", "ちかくはわたしがまわります。", "Gần thì em đi phát."),
      turn(chief, "では、地図を渡しますね。", "では、ちずをわたしますね。", "Để chị đưa bản đồ.")
    ],
    vocabulary: {
      発言: {
        collocationJa: "発言を求める",
        collocationVi: "mời phát biểu",
        exampleJa: "発言を記録してください。",
        exampleVi: "Hãy ghi lại lời phát biểu."
      },
      意見: {
        collocationJa: "意見を集める",
        collocationVi: "thu ý kiến",
        exampleJa: "意見が二つに分かれました。",
        exampleVi: "Có hai luồng ý kiến."
      },
      賛成: {
        collocationJa: "賛成が多い",
        collocationVi: "nhiều người đồng ý",
        exampleJa: "全員が賛成しました。",
        exampleVi: "Mọi người đều tán thành."
      },
      反対: {
        collocationJa: "反対の理由",
        collocationVi: "lý do phản đối",
        exampleJa: "費用の点で反対です。",
        exampleVi: "Tôi phản đối vì chi phí."
      },
      費用: {
        collocationJa: "費用を抑える",
        collocationVi: "hạn chế chi phí",
        exampleJa: "費用が予算を超えます。",
        exampleVi: "Chi phí vượt ngân sách."
      },
      方法: {
        collocationJa: "別の方法",
        collocationVi: "cách khác",
        exampleJa: "別の方法はありますか。",
        exampleVi: "Có cách khác không?"
      }
    },
    grammar: {
      "～と思います": {
        structureJa:
          "普通形＋と思います。明日に間に合わせる方法を提案します。例：明日のセールには速達が必要だと思います。",
        contrastJa: "明日のセールには速達が必要だと思います。／明日のセールには速達が必要ですか？",
        contrastVi: "Cho rằng cần gửi nhanh và hỏi có cần không.",
        pitfallVi: "必要だ mới nối được với と思います."
      },
      "～ですが": {
        structureJa:
          "名詞・な形容詞＋ですが、い形容詞＋です＋が。早く届ける利点と追加の費用を並べます。例：速達は便利ですが、料金が高くなります。",
        contrastJa: "速達は便利ですが、料金が高くなります。／速達は便利ですから、よく使います。",
        contrastVi: "Nêu phí cao dù tiện và lý do hay dùng.",
        pitfallVi: "が nối hai mặt của dịch vụ."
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
        "駅の前なら、たくさんの方に渡せます。",
        "えきのまえなら、たくさんのかたにわたせます。",
        "Trước ga phát được cho nhiều người."
      ),
      turn(junior, "その点には賛成です。", "そのてんにはさんせいです。", "Điểm đó em đồng ý."),
      turn(
        chief,
        "ほかに気になることがありますか。",
        "ほかにきになることがありますか。",
        "Em còn băn khoăn gì à?"
      ),
      turn(
        junior,
        "雨のときはチラシがぬれます。",
        "あめのときはチラシがぬれます。",
        "Mưa thì tờ rơi ướt."
      ),
      turn(
        chief,
        "屋根のあるところはどうですか。",
        "やねのあるところはどうですか。",
        "Chỗ có mái che thì sao?"
      ),
      turn(
        junior,
        "そこは狭いので、危ないです。",
        "そこはせまいので、あぶないです。",
        "Chỗ đó hẹp nên nguy hiểm."
      ),
      turn(
        chief,
        "では、雨なら店で配りますか。",
        "では、あめならみせでくばりますか。",
        "Vậy mưa thì phát ở cửa hàng nhé?"
      ),
      turn(
        junior,
        "はい、晴れたら駅がいいです。",
        "はい、はれたらえきがいいです。",
        "Dạ, nắng thì nên phát ở ga."
      ),
      turn(
        chief,
        "朝の天気で判断しましょう。",
        "あさのてんきではんだんしましょう。",
        "Quyết theo thời tiết buổi sáng nhé."
      ),
      turn(
        junior,
        "では、店にも置いておきます。",
        "では、みせにもおいておきます。",
        "Vậy em để sẵn ở cửa hàng nữa."
      )
    ],
    vocabulary: {
      発言: {
        collocationJa: "発言を求める",
        collocationVi: "mời phát biểu",
        exampleJa: "次は誰が発言しますか。",
        exampleVi: "Tiếp theo ai phát biểu?"
      },
      意見: {
        collocationJa: "意見を集める",
        collocationVi: "thu ý kiến",
        exampleJa: "意見を一つ出しました。",
        exampleVi: "Tôi đã góp một ý."
      },
      賛成: {
        collocationJa: "賛成が多い",
        collocationVi: "nhiều người đồng ý",
        exampleJa: "賛成なら手を上げてください。",
        exampleVi: "Đồng ý thì giơ tay nhé."
      },
      反対: {
        collocationJa: "反対の理由",
        collocationVi: "lý do phản đối",
        exampleJa: "駅前での配布には反対です。",
        exampleVi: "Tôi phản đối phát trước ga."
      },
      費用: {
        collocationJa: "費用を抑える",
        collocationVi: "hạn chế chi phí",
        exampleJa: "場所を借りる費用も必要です。",
        exampleVi: "Cần cả chi phí thuê chỗ."
      },
      方法: {
        collocationJa: "別の方法",
        collocationVi: "cách khác",
        exampleJa: "雨の日の配布方法を決めます。",
        exampleVi: "Tôi chốt cách phát ngày mưa."
      }
    },
    grammar: {
      "～と思います": {
        structureJa:
          "普通形＋と思います。雨のときに安全な場所を選んでいます。例：雨なら駅の中が安全だと思います。",
        contrastJa: "雨なら駅の中が安全だと思います。／駅の中なら雨にぬれません。",
        contrastVi: "Đánh giá an toàn và nêu việc tránh mưa.",
        pitfallVi: "安全 là tính từ đuôi な."
      },
      "～ですが": {
        structureJa:
          "名詞・な形容詞＋ですが、い形容詞＋です＋が。人の多さと雨を避ける場所の有無を比べます。例：駅前は人が多いですが、屋根がありません。",
        contrastJa: "駅前は人が多いですが、屋根がありません。／駅前は人が多いので、よく配れます。",
        contrastVi: "Đông nhưng thiếu mái và nhờ đông mà phát được nhiều.",
        pitfallVi: "多いですが không thêm だ."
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
        "今回は、今日のうちに配りたいです。",
        "こんかいは、きょうのうちにくばりたいです。",
        "Lần này chị muốn phát ngay hôm nay."
      ),
      turn(
        junior,
        "速さを優先するということですね。",
        "はやさをゆうせんするということですね。",
        "Tức là ưu tiên tốc độ nhỉ."
      ),
      turn(chief, "はい、明日では遅いです。", "はい、あしたではおそいです。", "Ừ, mai thì muộn."),
      turn(
        junior,
        "では、印刷を二つの店に頼みますか。",
        "では、いんさつをふたつのみせにたのみますか。",
        "Vậy nhờ hai cửa hàng in nhé?"
      ),
      turn(
        chief,
        "いくらぐらいになりますか。",
        "いくらぐらいになりますか。",
        "Khoảng bao nhiêu tiền?"
      ),
      turn(junior, "いつもの倍です。", "いつものばいです。", "Gấp đôi bình thường."),
      turn(chief, "それは難しいですね。", "それはむずかしいですね。", "Thế khó đấy."),
      turn(
        junior,
        "一枚を小さくすると、安くなります。",
        "いちまいをちいさくすると、やすくなります。",
        "Thu nhỏ mỗi tờ thì rẻ hơn."
      ),
      turn(
        chief,
        "それでお昼に間に合いますか。",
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
        exampleJa: "今の発言を取り消します。",
        exampleVi: "Tôi xin rút lời vừa nói."
      },
      意見: {
        collocationJa: "意見を集める",
        collocationVi: "thu ý kiến",
        exampleJa: "同じ意見です。",
        exampleVi: "Tôi cùng ý kiến."
      },
      賛成: {
        collocationJa: "賛成が多い",
        collocationVi: "nhiều người đồng ý",
        exampleJa: "速達には賛成できません。",
        exampleVi: "Tôi không thể tán thành chuyển nhanh."
      },
      反対: {
        collocationJa: "反対の理由",
        collocationVi: "lý do phản đối",
        exampleJa: "反対する理由が分かりました。",
        exampleVi: "Tôi đã hiểu lý do phản đối."
      },
      費用: {
        collocationJa: "費用を抑える",
        collocationVi: "hạn chế chi phí",
        exampleJa: "費用は会社が払います。",
        exampleVi: "Công ty trả chi phí."
      },
      方法: {
        collocationJa: "別の方法",
        collocationVi: "cách khác",
        exampleJa: "送る方法を変えました。",
        exampleVi: "Tôi đã đổi cách gửi."
      }
    },
    grammar: {
      "～と思います": {
        structureJa:
          "普通形＋と思います。二店で印刷することを条件に、間に合うと予想します。例：二店に分ければ今日中に間に合うと思います。",
        contrastJa: "二店に分ければ今日中に間に合うと思います。／今日中には間に合いません。",
        contrastVi: "Dự đoán kịp nếu chia và khẳng định không kịp.",
        pitfallVi: "間に合う là động từ nên không thêm だ."
      },
      "～ですが": {
        structureJa:
          "い形容詞＋のですが。印刷が早くても受け取りに手間がかかると伝えます。例：分けると早いのですが、受け取りが二回になります。",
        contrastJa:
          "分けると早いのですが、受け取りが二回になります。／分けると受け取りも楽になります。",
        contrastVi: "Nhanh nhưng phải nhận hai lần và nhận cũng dễ hơn.",
        pitfallVi: "早い nói về thời gian hoàn thành."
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
        "チラシの件で一言いいですか。",
        "チラシのけんでひとこといいですか。",
        "Em góp ý chút về tờ rơi nhé?"
      ),
      turn(chief, "はい、どんな案ですか。", "はい、どんなあんですか。", "Ừ, ý gì em?"),
      turn(
        junior,
        "新聞に入れると早いと思います。",
        "しんぶんにいれるとはやいとおもいます。",
        "Em nghĩ kẹp báo thì nhanh."
      ),
      turn(
        chief,
        "ただ、お金がかかりますよ。",
        "ただ、おかねがかかりますよ。",
        "Có điều tốn tiền đấy."
      ),
      turn(
        junior,
        "はい、でも朝には届きます。",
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
        "では、速さを一番に考えますか。",
        "では、はやさをいちばんにかんがえますか。",
        "Vậy đặt tốc độ lên đầu ạ?"
      ),
      turn(
        chief,
        "ええ、店の近くだけにしましょう。",
        "ええ、みせのちかくだけにしましょう。",
        "Ừ, chỉ khu gần cửa hàng thôi."
      ),
      turn(
        junior,
        "その範囲なら私も賛成です。",
        "そのはんいならわたしもさんせいです。",
        "Phạm vi đó em cũng tán thành."
      ),
      turn(
        chief,
        "では、新聞の会社に相談してください。",
        "では、しんぶんのかいしゃにそうだんしてください。",
        "Vậy trao đổi với bên báo nhé."
      )
    ],
    vocabulary: {
      発言: {
        collocationJa: "発言を求める",
        collocationVi: "mời phát biểu",
        exampleJa: "短い発言でも助かります。",
        exampleVi: "Góp lời ngắn cũng rất hữu ích."
      },
      意見: {
        collocationJa: "意見を集める",
        collocationVi: "thu ý kiến",
        exampleJa: "率直な意見をお願いします。",
        exampleVi: "Xin góp ý thẳng thắn."
      },
      賛成: {
        collocationJa: "賛成が多い",
        collocationVi: "nhiều người đồng ý",
        exampleJa: "半分以上が賛成です。",
        exampleVi: "Hơn nửa đồng ý."
      },
      反対: {
        collocationJa: "反対の理由",
        collocationVi: "lý do phản đối",
        exampleJa: "反対意見も聞きましょう。",
        exampleVi: "Cùng nghe cả ý kiến phản đối nhé."
      },
      費用: {
        collocationJa: "費用を抑える",
        collocationVi: "hạn chế chi phí",
        exampleJa: "費用を半分にできますか。",
        exampleVi: "Giảm nửa chi phí được không?"
      },
      方法: {
        collocationJa: "別の方法",
        collocationVi: "cách khác",
        exampleJa: "この方法なら早く届きます。",
        exampleVi: "Cách này giao nhanh."
      }
    },
    grammar: {
      "～と思います": {
        structureJa:
          "普通形＋と思います。送る人数から費用を予想しています。例：全員に送ると高くつくと思います。",
        contrastJa: "全員に送ると高くつくと思います。／全員に送るといくらですか？",
        contrastVi: "Dự đoán tốn kém và hỏi giá cụ thể.",
        pitfallVi: "高くつく nghĩa là tốn tiền."
      },
      "～ですが": {
        structureJa:
          "名詞・な形容詞＋ですが、い形容詞＋です＋が。相手の案を認めた後で、予算の話に移ります。例：いい案ですが、予算を確認しましょう。",
        contrastJa: "いい案ですが、予算を確認しましょう。／いい案ですから、すぐ始めましょう。",
        contrastVi: "Ý hay nhưng cần kiểm tra và vì hay nên làm ngay.",
        pitfallVi: "案 là danh từ đi trực tiếp với ですが."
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
        "あと少しで会議を終わります。",
        "あとすこしでかいぎをおわります。",
        "Cuộc họp sắp kết thúc."
      ),
      turn(
        junior,
        "最後に少しよろしいですか。",
        "さいごにすこしよろしいですか。",
        "Cho em nói đôi lời cuối nhé?"
      ),
      turn(chief, "はい、どうぞ、ホアンさん。", "はい、どうぞ、ホアンさん。", "Mời Hoàng."),
      turn(
        junior,
        "店で配るのは安いですが、時間がかかります。",
        "みせでくばるのはやすいですが、じかんがかかります。",
        "Phát tại cửa hàng rẻ nhưng mất thời gian."
      ),
      turn(
        chief,
        "ほかにいい方法がありますか。",
        "ほかにいいほうほうがありますか。",
        "Có cách nào hay hơn không?"
      ),
      turn(
        junior,
        "郵送と組み合わせるのがいいと思います。",
        "ゆうそうとくみあわせるのがいいとおもいます。",
        "Em nghĩ nên kết hợp gửi bưu điện."
      ),
      turn(chief, "早く届けるためですね。", "はやくとどけるためですね。", "Để đến sớm nhỉ."),
      turn(
        junior,
        "はい、速さを優先してもよろしいですか。",
        "はい、はやさをゆうせんしてもよろしいですか。",
        "Dạ, ưu tiên tốc độ được chứ?"
      ),
      turn(
        chief,
        "その点は賛成です。予算も守ってください。",
        "そのてんはさんせいです。よさんもまもってください。",
        "Chị đồng ý điểm đó. Nhớ giữ ngân sách."
      ),
      turn(
        junior,
        "では、切手の数から決めます。",
        "では、きってのかずからきめます。",
        "Vậy em chốt số tem trước."
      )
    ],
    vocabulary: {
      発言: {
        collocationJa: "発言を求める",
        collocationVi: "mời phát biểu",
        exampleJa: "発言の時間は一分です。",
        exampleVi: "Mỗi lượt phát biểu một phút."
      },
      意見: {
        collocationJa: "意見を集める",
        collocationVi: "thu ý kiến",
        exampleJa: "意見が変わりました。",
        exampleVi: "Tôi đã đổi ý."
      },
      賛成: {
        collocationJa: "賛成が多い",
        collocationVi: "nhiều người đồng ý",
        exampleJa: "賛成の人は何人ですか。",
        exampleVi: "Có mấy người đồng ý?"
      },
      反対: {
        collocationJa: "反対の理由",
        collocationVi: "lý do phản đối",
        exampleJa: "私はその案に反対しました。",
        exampleVi: "Tôi đã phản đối đề xuất đó."
      },
      費用: {
        collocationJa: "費用を抑える",
        collocationVi: "hạn chế chi phí",
        exampleJa: "追加の費用はかかりません。",
        exampleVi: "Không tốn thêm chi phí."
      },
      方法: {
        collocationJa: "別の方法",
        collocationVi: "cách khác",
        exampleJa: "二つの方法を比べます。",
        exampleVi: "Tôi so hai cách."
      }
    },
    grammar: {
      "～と思います": {
        structureJa:
          "普通形＋と思います。会議で一つに絞らず、二つ残すよう提案します。例：配り方を二つ用意したほうがいいと思います。",
        contrastJa: "配り方を二つ用意したほうがいいと思います。／配り方を二つ用意しました。",
        contrastVi: "Khuyên chuẩn bị hai cách và báo đã chuẩn bị.",
        pitfallVi: "たほうがいい diễn tả đề xuất."
      },
      "～ですが": {
        structureJa:
          "名詞・な形容詞＋ですが、い形容詞＋です＋が。お金がかからなくても人が必要な点に注意を向けます。例：店頭配布は無料ですが、人手が要ります。",
        contrastJa: "店頭配布は無料ですが、人手が要ります。／店頭配布は無料で手軽です。",
        contrastVi: "Miễn phí nhưng cần người và miễn phí lại đơn giản.",
        pitfallVi: "無料ですが dẫn vào một hạn chế."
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
