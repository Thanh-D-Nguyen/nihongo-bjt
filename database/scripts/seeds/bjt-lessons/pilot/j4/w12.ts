import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";
const junior: PilotSpeaker = { speakerJa: "若手社員", speakerVi: "Nhân viên trẻ", voice: "male" };
const chief: PilotSpeaker = { speakerJa: "主任", speakerVi: "Trưởng nhóm", voice: "female" };
export const J4_W12: Readonly<Record<string, PilotLesson>> = {
  "j4-w12-l01": {
    dialogue: [
      turn(
        chief,
        "ホアンさん、山田商事から注文です。",
        "ホアンさん、やまだしょうじからちゅうもんです。",
        "Hoàng, Yamada đặt hàng này."
      ),
      turn(
        junior,
        "青い箱ですね。いくつですか。",
        "あおいはこですね。いくつですか。",
        "Hộp xanh nhỉ. Bao nhiêu ạ?"
      ),
      turn(
        chief,
        "二十個です。今日、送れますか。",
        "にじゅっこです。きょう、おくれますか。",
        "Hai mươi. Hôm nay gửi được không?"
      ),
      turn(
        junior,
        "まず、二つの在庫表を照合します。",
        "まず、ふたつのざいこひょうをしょうごうします。",
        "Trước hết em đối chiếu hai bảng tồn kho."
      ),
      turn(chief, "東と西の倉庫ですね。", "ひがしとにしのそうこですね。", "Kho Đông và Tây nhỉ."),
      turn(
        junior,
        "はい、どちらも昨日のメールにあります。",
        "はい、どちらもきのうのメールにあります。",
        "Dạ, cả hai trong thư hôm qua."
      ),
      turn(
        chief,
        "朝の分も届いていますよ。",
        "あさのぶんもとどいていますよ。",
        "Có cả bản sáng rồi đấy."
      ),
      turn(
        junior,
        "では、朝の数字で確認します。",
        "では、あさのすうじでかくにんします。",
        "Vậy em kiểm theo số sáng."
      ),
      turn(
        chief,
        "お昼までにお願いできますか。",
        "おひるまでにおねがいできますか。",
        "Trước trưa được chứ?"
      ),
      turn(
        junior,
        "はい、合計も合わせて報告します。",
        "はい、ごうけいもあわせてほうこくします。",
        "Dạ, em báo cả tổng."
      )
    ],
    vocabulary: {
      在庫差異: {
        collocationJa: "在庫差異を調べる",
        collocationVi: "tìm chênh lệch tồn",
        exampleJa: "東倉庫の在庫差異を朝から調べています。",
        exampleVi: "Tôi tra chênh lệch tồn ở kho Đông từ sáng."
      },
      回答: {
        collocationJa: "回答を待つ",
        collocationVi: "chờ trả lời",
        exampleJa: "東倉庫からの回答を何時まで待ちますか。",
        exampleVi: "Chờ kho Đông trả lời tới mấy giờ?"
      },
      照合: {
        collocationJa: "伝票と照合する",
        collocationVi: "đối chiếu phiếu",
        exampleJa: "東倉庫の記録を伝票と照合します。",
        exampleVi: "Tôi đối chiếu sổ của kho Đông với phiếu."
      },
      保留: {
        collocationJa: "出荷を保留する",
        collocationVi: "tạm hoãn xuất",
        exampleJa: "東倉庫への出荷を一時保留しました。",
        exampleVi: "Tạm hoãn xuất hàng tới kho Đông."
      },
      確定: {
        collocationJa: "数量を確定する",
        collocationVi: "chốt số lượng",
        exampleJa: "東倉庫の数量を確定してから発注します。",
        exampleVi: "Tôi chốt số lượng của kho Đông rồi đặt hàng."
      },
      引き継ぐ: {
        collocationJa: "仕事を引き継ぐ",
        collocationVi: "tiếp quản việc",
        exampleJa: "東倉庫の仕事を引き継ぐ人に資料を渡します。",
        exampleVi: "Tôi giao tài liệu cho người tiếp quản việc ở kho Đông."
      }
    },
    grammar: {
      "～てから、～": {
        structureJa:
          "動詞て形＋から、次の動作。数が分かるまで出荷の準備を待ちます。例：青い箱を数えてから、出荷の準備をします。",
        contrastJa: "青い箱を数えてから、出荷の準備をします。／準備しながら箱を数えます。",
        contrastVi: "Đếm xong mới chuẩn bị và vừa chuẩn bị vừa đếm.",
        pitfallVi: "数えてから quy định thứ tự."
      },
      "～場合は": {
        structureJa:
          "動詞普通形＋場合は、名詞＋の場合は。不足が分かったときの連絡先を示します。例：箱が足りない場合は、倉庫に電話します。",
        contrastJa: "箱が足りない場合は、倉庫に電話します。／箱が足りないので、倉庫に電話します。",
        contrastVi: "Nếu thiếu và vì đang thiếu thùng.",
        pitfallVi: "場合は chưa khẳng định có thiếu."
      }
    },
    productionTasks: [
      {
        promptJa: "倉庫の記録とちゅうもん書を比べると伝えてください。",
        promptVi: "Nói sẽ so sổ kho với đơn đặt hàng.",
        modelJa: "倉庫の記録とちゅうもん書を照合します。",
        modelVi: "Em đối chiếu sổ kho và đơn hàng."
      },
      {
        promptJa: "朝と夕方の数を確認してから報告すると伝えてください。",
        promptVi: "Hứa kiểm số sáng chiều rồi báo.",
        modelJa: "朝と夕方の数を比べてから報告します。",
        modelVi: "Em so số sáng chiều rồi báo."
      }
    ]
  },
  "j4-w12-l02": {
    dialogue: [
      turn(
        chief,
        "箱の数は分かりましたか。",
        "はこのかずはわかりましたか。",
        "Biết số hộp chưa em?"
      ),
      turn(
        junior,
        "数字が合わないため、確認中です。",
        "すうじがあわないため、かくにんちゅうです。",
        "Vì số không khớp nên em đang kiểm tra."
      ),
      turn(chief, "どのくらい違いますか。", "どのくらいちがいますか。", "Lệch bao nhiêu?"),
      turn(junior, "二個の差があります。", "にこのさがあります。", "Lệch hai cái ạ."),
      turn(
        chief,
        "倉庫のほうが多いんですか。",
        "そうこのほうがおおいんですか。",
        "Bên kho nhiều hơn à?"
      ),
      turn(
        junior,
        "いいえ、営業部のほうが多いです。",
        "いいえ、えいぎょうぶのほうがおおいです。",
        "Không, phòng kinh doanh nhiều hơn."
      ),
      turn(
        chief,
        "昨日、送った分は引きましたか。",
        "きのう、おくったぶんはひきましたか。",
        "Trừ phần gửi hôm qua chưa?"
      ),
      turn(junior, "それがまだ分かりません。", "それがまだわかりません。", "Chỗ đó em chưa rõ."),
      turn(
        chief,
        "では、送った時間も聞いてください。",
        "では、おくったじかんもきいてください。",
        "Vậy hỏi cả giờ gửi nhé."
      ),
      turn(
        junior,
        "はい、西の倉庫に電話します。",
        "はい、にしのそうこにでんわします。",
        "Dạ, em gọi kho Tây."
      )
    ],
    vocabulary: {
      在庫差異: {
        collocationJa: "在庫差異を調べる",
        collocationVi: "tìm chênh lệch tồn",
        exampleJa: "在庫差異は二個です。",
        exampleVi: "Tồn kho lệch hai món."
      },
      回答: {
        collocationJa: "回答を待つ",
        collocationVi: "chờ trả lời",
        exampleJa: "回答が遅れています。",
        exampleVi: "Trả lời đang bị trễ."
      },
      照合: {
        collocationJa: "伝票と照合する",
        collocationVi: "đối chiếu phiếu",
        exampleJa: "数字の照合は終わりましたか。",
        exampleVi: "Đã đối chiếu số xong chưa?"
      },
      保留: {
        collocationJa: "出荷を保留する",
        collocationVi: "tạm hoãn xuất",
        exampleJa: "予約は保留中です。",
        exampleVi: "Đặt chỗ đang tạm hoãn."
      },
      確定: {
        collocationJa: "数量を確定する",
        collocationVi: "chốt số lượng",
        exampleJa: "確定した数を入力します。",
        exampleVi: "Tôi nhập số đã chốt."
      },
      引き継ぐ: {
        collocationJa: "仕事を引き継ぐ",
        collocationVi: "tiếp quản việc",
        exampleJa: "次に引き継ぐのは誰ですか。",
        exampleVi: "Tiếp theo ai nhận bàn giao?"
      }
    },
    grammar: {
      "～てから、～": {
        structureJa:
          "動詞て形＋から、次の動作。報告は二枚の確認が終わった後です。例：二枚の表を比べてから、数を報告します。",
        contrastJa: "二枚の表を比べてから、数を報告します。／表を比べる前に数を報告します。",
        contrastVi: "So xong mới báo và báo trước khi so.",
        pitfallVi: "比べてから đặt bước so trước."
      },
      "～場合は": {
        structureJa:
          "動詞普通形＋場合は、名詞＋の場合は。数え直す条件を差の大きさで決めます。例：二個の差がある場合は、もう一度数えます。",
        contrastJa: "二個の差がある場合は、もう一度数えます。／二個の差があっても発送します。",
        contrastVi: "Nếu lệch thì đếm lại và dù lệch vẫn gửi.",
        pitfallVi: "ある場合 chỉ tình huống có chênh lệch."
      }
    },
    productionTasks: [
      {
        promptJa: "入金額が違うため照合していると報告してください。",
        promptVi: "Báo đang đối chiếu vì số tiền khác.",
        modelJa: "入金額が違うため、照合中です。",
        modelVi: "Số tiền nhận khác nên đang đối chiếu."
      },
      {
        promptJa: "返事が遅れている理由を述べてください。",
        promptVi: "Nêu lý do trả lời chậm.",
        modelJa: "記録が合わないため、倉庫に確認しています。",
        modelVi: "Sổ không khớp nên em đang hỏi kho."
      }
    ]
  },
  "j4-w12-l03": {
    dialogue: [
      turn(
        junior,
        "主任、山田商事からまた電話がありました。",
        "しゅにん、やまだしょうじからまたでんわがありました。",
        "Chị ơi, Yamada lại gọi."
      ),
      turn(
        chief,
        "今日の発送の件ですね。",
        "きょうのはっそうのけんですね。",
        "Về việc gửi hôm nay nhỉ."
      ),
      turn(
        junior,
        "はい、まだ西の倉庫から連絡がありません。",
        "はい、まだにしのそうこかられんらくがありません。",
        "Dạ, kho Tây vẫn chưa báo."
      ),
      turn(
        chief,
        "それなら、今、約束はできませんね。",
        "それなら、いま、やくそくはできませんね。",
        "Thế giờ không hứa được nhỉ."
      ),
      turn(
        junior,
        "はい、回答は一度保留にします。",
        "はい、かいとうはいちどほりゅうにします。",
        "Dạ, em tạm hoãn trả lời chính thức."
      ),
      turn(
        chief,
        "先方には何と伝えますか。",
        "せんぽうにはなんとつたえますか。",
        "Em nói gì với khách?"
      ),
      turn(
        junior,
        "数を確認していると伝えます。",
        "かずをかくにんしているとつたえます。",
        "Em nói đang kiểm số lượng."
      ),
      turn(
        chief,
        "次の連絡の時間もお願いします。",
        "つぎのれんらくのじかんもおねがいします。",
        "Nhớ hẹn giờ báo tiếp nhé."
      ),
      turn(
        junior,
        "では、一時に一度お電話します。",
        "では、いちじにいちどおでんわします。",
        "Vậy một giờ em gọi cập nhật."
      ),
      turn(
        chief,
        "ええ、結果が出なくてもお願いします。",
        "ええ、けっかがでなくてもおねがいします。",
        "Ừ, chưa có kết quả cũng gọi nhé."
      )
    ],
    vocabulary: {
      在庫差異: {
        collocationJa: "在庫差異を調べる",
        collocationVi: "tìm chênh lệch tồn",
        exampleJa: "在庫差異の原因が分かりました。",
        exampleVi: "Đã rõ lý do lệch tồn."
      },
      回答: {
        collocationJa: "回答を待つ",
        collocationVi: "chờ trả lời",
        exampleJa: "回答は明日になります。",
        exampleVi: "Ngày mai mới có trả lời."
      },
      照合: {
        collocationJa: "伝票と照合する",
        collocationVi: "đối chiếu phiếu",
        exampleJa: "注文番号を照合してください。",
        exampleVi: "Hãy đối chiếu mã đơn."
      },
      保留: {
        collocationJa: "出荷を保留する",
        collocationVi: "tạm hoãn xuất",
        exampleJa: "判断を保留しました。",
        exampleVi: "Tôi tạm hoãn quyết định."
      },
      確定: {
        collocationJa: "数量を確定する",
        collocationVi: "chốt số lượng",
        exampleJa: "まだ予定は確定していません。",
        exampleVi: "Lịch vẫn chưa chốt."
      },
      引き継ぐ: {
        collocationJa: "仕事を引き継ぐ",
        collocationVi: "tiếp quản việc",
        exampleJa: "引き継ぐ前にメモを読みます。",
        exampleVi: "Tôi đọc ghi chú trước khi tiếp quản."
      }
    },
    grammar: {
      "～てから、～": {
        structureJa:
          "動詞て形＋から、次の動作。倉庫の答えを待って発送日を知らせます。例：倉庫に聞いてから、発送日をお答えします。",
        contrastJa: "倉庫に聞いてから、発送日をお答えします。／発送日を答えてから倉庫に聞きます。",
        contrastVi: "Hỏi kho rồi trả lời và làm theo thứ tự ngược lại.",
        pitfallVi: "聞く chuyển thành 聞いて."
      },
      "～場合は": {
        structureJa:
          "動詞普通形＋場合は、名詞＋の場合は。今日送れないときの代わりの便を示します。例：今日の発送が難しい場合は、明日の便にします。",
        contrastJa: "今日の発送が難しい場合は、明日の便にします。／今日の発送は難しいです。",
        contrastVi: "Nêu phương án dự phòng và báo hôm nay khó gửi.",
        pitfallVi: "難しい đi thẳng với 場合."
      }
    },
    productionTasks: [
      {
        promptJa: "金額が決まらないので請求を保留してください。",
        promptVi: "Nêu tạm hoãn thu vì chưa chốt tiền.",
        modelJa: "金額が決まらないので請求は保留にします。",
        modelVi: "Chưa chốt tiền nên em tạm hoãn thu."
      },
      {
        promptJa: "納期は保留し次の連絡時刻を案内してください。",
        promptVi: "Tạm hoãn chốt hạn và hẹn báo tiếp.",
        modelJa: "納期の回答は一度保留にします。二時にご連絡します。",
        modelVi: "Xin tạm hoãn trả lời hạn giao. Hai giờ tôi báo lại."
      }
    ]
  },
  "j4-w12-l04": {
    dialogue: [
      turn(
        chief,
        "西の倉庫から返事がありましたよ。",
        "にしのそうこからへんじがありましたよ。",
        "Kho Tây trả lời rồi đấy."
      ),
      turn(junior, "二個はどうなりましたか。", "にこはどうなりましたか。", "Hai hộp thế nào ạ?"),
      turn(
        chief,
        "今、もう一度、数えています。",
        "いま、もういちど、かぞえています。",
        "Giờ họ đang đếm lại."
      ),
      turn(
        junior,
        "では、確定したらお客様へ連絡します。",
        "では、かくていしたらおきゃくさまへれんらくします。",
        "Vậy chốt xong em liên hệ khách."
      ),
      turn(
        chief,
        "その前に、送れる時間も聞いてください。",
        "そのまえに、おくれるじかんもきいてください。",
        "Trước đó hỏi cả giờ gửi được nhé."
      ),
      turn(
        junior,
        "今日のトラックに載るかどうかですね。",
        "きょうのトラックにのるかどうかですね。",
        "Xem có kịp xe hôm nay nhỉ."
      ),
      turn(
        chief,
        "はい、間に合わない場合はどうしますか。",
        "はい、まにあわないばあいはどうしますか。",
        "Ừ, nếu không kịp thì sao?"
      ),
      turn(
        junior,
        "明日の朝でもいいか、お客様に伺います。",
        "あしたのあさでもいいか、おきゃくさまにうかがいます。",
        "Em hỏi khách sáng mai được không."
      ),
      turn(
        chief,
        "では、両方の時間をメモしてください。",
        "では、りょうほうのじかんをメモしてください。",
        "Vậy ghi cả hai giờ nhé."
      ),
      turn(
        junior,
        "はい、数と時間をそろえてから電話します。",
        "はい、かずとじかんをそろえてからでんわします。",
        "Dạ, đủ số và giờ em mới gọi."
      )
    ],
    vocabulary: {
      在庫差異: {
        collocationJa: "在庫差異を調べる",
        collocationVi: "tìm chênh lệch tồn",
        exampleJa: "本店に在庫差異を報告します。",
        exampleVi: "Tôi báo lệch tồn cho cửa hàng chính."
      },
      回答: {
        collocationJa: "回答を待つ",
        collocationVi: "chờ trả lời",
        exampleJa: "メールで回答できますか。",
        exampleVi: "Trả lời qua thư được không?"
      },
      照合: {
        collocationJa: "伝票と照合する",
        collocationVi: "đối chiếu phiếu",
        exampleJa: "二人で照合しました。",
        exampleVi: "Hai người cùng đối chiếu."
      },
      保留: {
        collocationJa: "出荷を保留する",
        collocationVi: "tạm hoãn xuất",
        exampleJa: "保留の理由を教えてください。",
        exampleVi: "Xin cho biết lý do tạm hoãn."
      },
      確定: {
        collocationJa: "数量を確定する",
        collocationVi: "chốt số lượng",
        exampleJa: "納期の確定を待っています。",
        exampleVi: "Tôi đang chờ chốt hạn giao."
      },
      引き継ぐ: {
        collocationJa: "仕事を引き継ぐ",
        collocationVi: "tiếp quản việc",
        exampleJa: "午後の班に引き継ぐ予定です。",
        exampleVi: "Dự kiến bàn giao cho ca chiều."
      }
    },
    grammar: {
      "～てから、～": {
        structureJa:
          "動詞て形＋から、次の動作。返事を受け取ることが連絡の条件です。例：西の倉庫から返事をもらってから、連絡します。",
        contrastJa:
          "西の倉庫から返事をもらってから、連絡します。／西の倉庫に連絡して返事を待ちます。",
        contrastVi: "Nhận phản hồi rồi liên lạc và liên lạc để chờ phản hồi.",
        pitfallVi: "もらう đổi thành もらって."
      },
      "～場合は": {
        structureJa:
          "動詞普通形＋場合は、名詞＋の場合は。在庫が確かになったときにできることを述べます。例：在庫が確定した場合は、すぐに出荷できます。",
        contrastJa: "在庫が確定した場合は、すぐに出荷できます。／在庫はすでに確定しています。",
        contrastVi: "Nếu đã chốt và hiện đã chốt tồn kho.",
        pitfallVi: "た trước 場合 không bảo đảm việc đã xảy ra."
      }
    },
    productionTasks: [
      {
        promptJa: "納品日が決まったら店に知らせると伝えてください。",
        promptVi: "Hứa chốt ngày giao xong báo cửa hàng.",
        modelJa: "納品日が確定したら店に連絡します。",
        modelVi: "Chốt ngày giao xong em báo cửa hàng."
      },
      {
        promptJa: "数量を確認してから運送会社に頼むと伝えてください。",
        promptVi: "Nói sẽ kiểm số rồi nhờ bên vận chuyển.",
        modelJa: "数量を確認してから運送会社に依頼します。",
        modelVi: "Em kiểm số rồi nhờ bên vận chuyển."
      }
    ]
  },
  "j4-w12-l05": {
    dialogue: [
      turn(
        junior,
        "主任、午後は私が店に行きます。",
        "しゅにん、ごごはわたしがみせにいきます。",
        "Chị ơi, chiều em đi cửa hàng."
      ),
      turn(
        chief,
        "では、山田商事は田中さんにお願いしましょう。",
        "では、やまだしょうじはたなかさんにおねがいしましょう。",
        "Vậy giao Yamada cho Tanaka nhé."
      ),
      turn(
        junior,
        "はい。経緯をまとめて引き継ぎます。",
        "はい。けいいをまとめてひきつぎます。",
        "Dạ, em sẽ tóm tắt diễn biến rồi bàn giao."
      ),
      turn(chief, "どこまで書きますか。", "どこまでかきますか。", "Em ghi tới đâu?"),
      turn(
        junior,
        "朝の注文から、倉庫への確認までです。",
        "あさのちゅうもんから、そうこへのかくにんまでです。",
        "Từ đơn sáng tới lúc hỏi kho."
      ),
      turn(
        chief,
        "まだ分からないことも書いてください。",
        "まだわからないこともかいてください。",
        "Ghi cả điều chưa rõ nhé."
      ),
      turn(
        junior,
        "二個の差と、トラックの時間ですね。",
        "にこのさと、トラックのじかんですね。",
        "Chênh hai hộp và giờ xe nhỉ."
      ),
      turn(
        chief,
        "はい、次の電話はいつですか。",
        "はい、つぎのでんわはいつですか。",
        "Ừ, lần gọi tiếp khi nào?"
      ),
      turn(
        junior,
        "一時です。そこは赤くしておきます。",
        "いちじです。そこはあかくしておきます。",
        "Một giờ. Em đánh dấu đỏ chỗ đó."
      ),
      turn(
        chief,
        "では、出かける前に田中さんと読んでください。",
        "では、でかけるまえにたなかさんとよんでください。",
        "Vậy đọc cùng Tanaka trước khi đi nhé."
      )
    ],
    vocabulary: {
      在庫差異: {
        collocationJa: "在庫差異を調べる",
        collocationVi: "tìm chênh lệch tồn",
        exampleJa: "在庫差異を表にまとめます。",
        exampleVi: "Tôi tổng hợp chênh lệch tồn vào bảng."
      },
      回答: {
        collocationJa: "回答を待つ",
        collocationVi: "chờ trả lời",
        exampleJa: "回答の内容を記録します。",
        exampleVi: "Tôi ghi nội dung trả lời."
      },
      照合: {
        collocationJa: "伝票と照合する",
        collocationVi: "đối chiếu phiếu",
        exampleJa: "住所も照合しますか。",
        exampleVi: "Đối chiếu cả địa chỉ à?"
      },
      保留: {
        collocationJa: "出荷を保留する",
        collocationVi: "tạm hoãn xuất",
        exampleJa: "保留のまま交代しました。",
        exampleVi: "Đã đổi ca khi việc vẫn đang chờ."
      },
      確定: {
        collocationJa: "数量を確定する",
        collocationVi: "chốt số lượng",
        exampleJa: "金額が確定しました。",
        exampleVi: "Đã chốt số tiền."
      },
      引き継ぐ: {
        collocationJa: "仕事を引き継ぐ",
        collocationVi: "tiếp quản việc",
        exampleJa: "先輩の担当を引き継ぐことになりました。",
        exampleVi: "Tôi được giao tiếp quản phần việc của tiền bối."
      }
    },
    grammar: {
      "～てから、～": {
        structureJa:
          "動詞て形＋から、次の動作。店に出る時にはメモが残っています。例：引き継ぎのメモを残してから、店に行きます。",
        contrastJa: "引き継ぎのメモを残してから、店に行きます。／店に着いてからメモを書きます。",
        contrastVi: "Để lời nhắn trước khi đi và tới cửa hàng mới viết.",
        pitfallVi: "残す đổi thành 残して."
      },
      "～場合は": {
        structureJa:
          "動詞普通形＋場合は、名詞＋の場合は。田中さんがいないときの渡し先を決めます。例：田中さんが不在の場合は、主任に渡します。",
        contrastJa:
          "田中さんが不在の場合は、主任に渡します。／田中さんが不在でも戻るまで待ちます。",
        contrastVi: "Nếu vắng thì giao người khác và dù vắng vẫn chờ.",
        pitfallVi: "不在 là danh từ nên thêm の."
      }
    },
    productionTasks: [
      {
        promptJa: "夜勤の人に修理の経緯を渡すと伝えてください。",
        promptVi: "Nói sẽ bàn giao diễn biến sửa cho ca đêm.",
        modelJa: "修理の経緯をまとめて夜勤の人に引き継ぎます。",
        modelVi: "Em tóm tắt việc sửa rồi bàn giao ca đêm."
      },
      {
        promptJa: "未確定の点を残してから交代すると伝えてください。",
        promptVi: "Nói sẽ ghi điều chưa chốt rồi đổi ca.",
        modelJa: "未確定の点をメモしてから交代します。",
        modelVi: "Em ghi điều chưa chốt rồi đổi ca."
      }
    ]
  },
  "j4-w12-review": {
    dialogue: [
      turn(
        chief,
        "田中さんはまだ戻りませんか。",
        "たなかさんはまだもどりませんか。",
        "Tanaka chưa về à?"
      ),
      turn(
        junior,
        "はい。引き継ぎの準備でもう一度、照合しました。",
        "はい。ひきつぎのじゅんびでもういちど、しょうごうしました。",
        "Dạ, trước khi bàn giao em đối chiếu lại."
      ),
      turn(chief, "まだ数字が違いますか。", "まだすうじがちがいますか。", "Số vẫn khác à?"),
      turn(
        junior,
        "はい、二個、足りません。回答は保留です。",
        "はい、にこ、たりません。かいとうはほりゅうです。",
        "Dạ, thiếu hai cái. Vẫn chờ trả lời chính thức."
      ),
      turn(
        chief,
        "一時の電話はどうしますか。",
        "いちじのでんわはどうしますか。",
        "Cuộc gọi một giờ thì sao?"
      ),
      turn(
        junior,
        "私が状況を伝えてから店に行きます。",
        "わたしがじょうきょうをつたえてからみせにいきます。",
        "Em báo tình hình rồi mới đi cửa hàng."
      ),
      turn(
        chief,
        "そのあとで数が決まったらどうしますか。",
        "そのあとでかずがきまったらどうしますか。",
        "Sau đó chốt số thì sao?"
      ),
      turn(
        junior,
        "田中さんからお客様に連絡してもらいます。",
        "たなかさんからおきゃくさまにれんらくしてもらいます。",
        "Em nhờ Tanaka báo khách."
      ),
      turn(
        chief,
        "では、私にもメモを送ってください。",
        "では、わたしにもメモをおくってください。",
        "Vậy gửi chị cả ghi chú nhé."
      ),
      turn(
        junior,
        "はい、これまでの経緯と次の仕事をまとめます。",
        "はい、これまでのけいいとつぎのしごとをまとめます。",
        "Dạ, em tóm tắt diễn biến và việc tiếp theo."
      )
    ],
    vocabulary: {
      在庫差異: {
        collocationJa: "在庫差異を調べる",
        collocationVi: "tìm chênh lệch tồn",
        exampleJa: "今月は在庫差異がありません。",
        exampleVi: "Tháng này tồn kho không lệch."
      },
      回答: {
        collocationJa: "回答を待つ",
        collocationVi: "chờ trả lời",
        exampleJa: "回答期限はいつですか。",
        exampleVi: "Hạn trả lời khi nào?"
      },
      照合: {
        collocationJa: "伝票と照合する",
        collocationVi: "đối chiếu phiếu",
        exampleJa: "照合に十分かかります。",
        exampleVi: "Đối chiếu mất mười phút."
      },
      保留: {
        collocationJa: "出荷を保留する",
        collocationVi: "tạm hoãn xuất",
        exampleJa: "注文を保留にできますか。",
        exampleVi: "Có thể tạm giữ đơn không?"
      },
      確定: {
        collocationJa: "数量を確定する",
        collocationVi: "chốt số lượng",
        exampleJa: "確定後に発送します。",
        exampleVi: "Chốt xong tôi gửi hàng."
      },
      引き継ぐ: {
        collocationJa: "仕事を引き継ぐ",
        collocationVi: "tiếp quản việc",
        exampleJa: "どこまで引き継ぐか相談します。",
        exampleVi: "Tôi trao đổi phạm vi bàn giao."
      }
    },
    grammar: {
      "～てから、～": {
        structureJa:
          "動詞て形＋から、次の動作。不足の理由が分かるまで回答を待ちます。例：不足分を調べてから、山田商事に返答します。",
        contrastJa: "不足分を調べてから、山田商事に返答します。／山田商事に返答しながら調べます。",
        contrastVi: "Tra phần thiếu xong mới trả lời và vừa trả lời vừa tra.",
        pitfallVi: "調べてから yêu cầu tra xong."
      },
      "～場合は": {
        structureJa:
          "動詞普通形＋場合は、名詞＋の場合は。保留する注文の種類を示します。例：追加の注文の場合は、回答を保留します。",
        contrastJa: "追加の注文の場合は、回答を保留します。／追加の注文もすぐに受けます。",
        contrastVi: "Tạm hoãn trả lời đơn bổ sung và nhận ngay cả đơn bổ sung.",
        pitfallVi: "注文の場合 cần の sau 注文."
      }
    },
    productionTasks: [
      {
        promptJa: "記録に差がある場合の対応を説明してください。",
        promptVi: "Nêu cách xử lý khi sổ lệch.",
        modelJa: "記録に差がある場合は回答を保留して倉庫に確認します。",
        modelVi: "Sổ lệch thì tạm hoãn trả lời và hỏi kho."
      },
      {
        promptJa: "引き継ぐ内容と連絡の条件を伝えてください。",
        promptVi: "Nêu nội dung bàn giao và điều kiện liên hệ.",
        modelJa: "経緯を引き継ぎます。数が確定したら連絡してください。",
        modelVi: "Em bàn giao diễn biến. Chốt số xong xin báo."
      }
    ]
  },
  "j4-w12-checkpoint": {
    dialogue: [
      turn(
        junior,
        "主任、西の倉庫から最後のメールが来ました。",
        "しゅにん、にしのそうこからさいごのメールがきました。",
        "Chị ơi, kho Tây vừa gửi thư cuối."
      ),
      turn(chief, "二個の差は何でしたか。", "にこのさはなんでしたか。", "Vì sao lệch hai hộp?"),
      turn(
        junior,
        "店に移した分です。今は数字が合っています。",
        "みせにうつしたぶんです。いまはすうじがあっています。",
        "Do chuyển sang cửa hàng. Giờ số khớp rồi."
      ),
      turn(
        chief,
        "二つの表で確認したんですね。",
        "ふたつのひょうでかくにんしたんですね。",
        "Em kiểm cả hai bảng nhỉ."
      ),
      turn(
        junior,
        "はい、店の二個を入れると二十個です。",
        "はい、みせのにこをいれるとにじゅっこです。",
        "Dạ, tính cả hai ở cửa hàng là hai mươi."
      ),
      turn(
        chief,
        "トラックはまだ間に合いますか。",
        "トラックはまだまにあいますか。",
        "Còn kịp xe chứ?"
      ),
      turn(
        junior,
        "二個だけ明日になります。保留にしていた件でお客様に電話します。",
        "にこだけあしたになります。ほりゅうにしていたけんでおきゃくさまにでんわします。",
        "Riêng hai hộp phải để mai. Em gọi khách về việc đang chờ."
      ),
      turn(
        chief,
        "別々に送っていいか聞いてください。",
        "べつべつにおくっていいかきいてください。",
        "Hỏi có gửi riêng được không nhé."
      ),
      turn(
        junior,
        "はい、返事を聞いてから田中さんに引き継ぎます。",
        "はい、へんじをきいてからたなかさんにひきつぎます。",
        "Dạ, em nghe trả lời rồi bàn giao Tanaka."
      ),
      turn(
        chief,
        "では、今日、送る数も必ず残してください。",
        "では、きょう、おくるかずもかならずのこしてください。",
        "Vậy nhớ ghi cả số gửi hôm nay nhé."
      )
    ],
    vocabulary: {
      在庫差異: {
        collocationJa: "在庫差異を調べる",
        collocationVi: "tìm chênh lệch tồn",
        exampleJa: "在庫差異が小さくなりました。",
        exampleVi: "Chênh lệch tồn đã giảm."
      },
      回答: {
        collocationJa: "回答を待つ",
        collocationVi: "chờ trả lời",
        exampleJa: "先方から回答が来ました。",
        exampleVi: "Đối tác đã trả lời."
      },
      照合: {
        collocationJa: "伝票と照合する",
        collocationVi: "đối chiếu phiếu",
        exampleJa: "照合の結果は同じでした。",
        exampleVi: "Kết quả đối chiếu trùng khớp."
      },
      保留: {
        collocationJa: "出荷を保留する",
        collocationVi: "tạm hoãn xuất",
        exampleJa: "保留した件を再確認します。",
        exampleVi: "Tôi kiểm lại việc tạm hoãn."
      },
      確定: {
        collocationJa: "数量を確定する",
        collocationVi: "chốt số lượng",
        exampleJa: "出荷日を今日中に確定します。",
        exampleVi: "Tôi chốt ngày xuất trong hôm nay."
      },
      引き継ぐ: {
        collocationJa: "仕事を引き継ぐ",
        collocationVi: "tiếp quản việc",
        exampleJa: "残りは私が引き継ぐので安心してください。",
        exampleVi: "Tôi tiếp quản phần còn lại nên cứ yên tâm."
      }
    },
    grammar: {
      "～てから、～": {
        structureJa:
          "動詞て形＋から、次の動作。更新には最後のメールの情報も使います。例：最後のメールを読んでから、表を更新します。",
        contrastJa:
          "最後のメールを読んでから、表を更新します。／表を更新する前にメールを読みます。",
        contrastVi: "Cùng thứ tự đọc rồi cập nhật, khác cách diễn đạt.",
        pitfallVi: "読んでから đặt việc đọc ở đầu câu."
      },
      "～場合は": {
        structureJa:
          "動詞普通形＋場合は、名詞＋の場合は。差の原因によって直す表を決めます。例：入力ミスだった場合は、二枚とも直します。",
        contrastJa: "入力ミスだった場合は、二枚とも直します。／入力ミスがなければ直しません。",
        contrastVi: "Nếu là lỗi nhập thì sửa và nếu không có lỗi thì thôi.",
        pitfallVi: "だった nối danh từ với giả định về nguyên nhân."
      }
    },
    productionTasks: [
      {
        promptJa: "不足が判明した場合に何を確認するか伝えてください。",
        promptVi: "Nói sẽ hỏi gì nếu phát hiện thiếu.",
        modelJa: "不足する場合は二回に分けて送ってもいいか確認します。",
        modelVi: "Nếu thiếu em hỏi có thể gửi hai đợt không."
      },
      {
        promptJa: "照合後の報告と交代の順序を説明してください。",
        promptVi: "Nêu thứ tự báo cáo và đổi ca sau đối chiếu.",
        modelJa: "照合してから結果を報告し、次の担当に引き継ぎます。",
        modelVi: "Đối chiếu xong em báo kết quả rồi bàn giao người tiếp."
      }
    ]
  }
};
