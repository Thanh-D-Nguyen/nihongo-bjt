import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";
const junior: PilotSpeaker = { speakerJa: "若手社員", speakerVi: "Nhân viên trẻ", voice: "male" };
const chief: PilotSpeaker = { speakerJa: "主任", speakerVi: "Trưởng nhóm", voice: "female" };
export const J4_W12: Readonly<Record<string, PilotLesson>> = {
  "j4-w12-l01": {
    dialogue: [
      turn(
        chief,
        "ホアンさん、山田商事からちゅうもんです。",
        "ホアンさん、やまだしょうじからちゅうもんです。",
        "Hoàng, Yamada đặt hàng này."
      ),
      turn(
        junior,
        "あおいはこですね。いくつですか。",
        "あおいはこですね。いくつですか。",
        "Hộp xanh nhỉ. Bao nhiêu ạ?"
      ),
      turn(
        chief,
        "にじゅっこです。きょう送れますか。",
        "にじゅっこです。きょうおくれますか。",
        "Hai mươi. Hôm nay gửi được không?"
      ),
      turn(
        junior,
        "まず、二つのざいこひょうをしょうごうします。",
        "まず、ふたつのざいこひょうをしょうごうします。",
        "Trước hết em đối chiếu hai bảng tồn kho."
      ),
      turn(
        chief,
        "ひがしとにしのそうこですね。",
        "ひがしとにしのそうこですね。",
        "Kho Đông và Tây nhỉ."
      ),
      turn(
        junior,
        "はい、どちらもきのうのメールにあります。",
        "はい、どちらもきのうのメールにあります。",
        "Dạ, cả hai trong thư hôm qua."
      ),
      turn(
        chief,
        "あさのぶんもとどいていますよ。",
        "あさのぶんもとどいていますよ。",
        "Có cả bản sáng rồi đấy."
      ),
      turn(
        junior,
        "では、あさの数字で確認します。",
        "では、あさのすうじでかくにんします。",
        "Vậy em kiểm theo số sáng."
      ),
      turn(
        chief,
        "お昼までにおねがいできますか。",
        "おひるまでにおねがいできますか。",
        "Trước trưa được chứ?"
      ),
      turn(
        junior,
        "はい、合計もあわせて報告します。",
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
          "動詞て形＋から、次の動作。先の動作が終わるまで次に進まないことを明確にします。「する」は「してから」です。",
        contrastJa: "調べてから答えます。／答えてから調べます。",
        contrastVi: "Kiểm rồi trả lời và trả lời rồi mới kiểm.",
        pitfallVi: "Đặt việc cần hoàn thành trước ở ngay trước てから。"
      },
      "～場合は": {
        structureJa:
          "動詞普通形＋場合は、名詞＋の場合は。起こるかもしれないことを先に言い、そのときの対応を後に続けます。",
        contrastJa: "遅れる場合は電話します。／遅れたので電話しました。",
        contrastVi: "Dự phòng khi trễ và lý do đã gọi.",
        pitfallVi: "Tránh nối です trực tiếp với 場合は。"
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
        "はこのかずは分かりましたか。",
        "はこのかずはわかりましたか。",
        "Biết số hộp chưa em?"
      ),
      turn(
        junior,
        "数字があわないため、かくにんちゅうです。",
        "すうじがあわないため、かくにんちゅうです。",
        "Vì số không khớp nên em đang kiểm tra."
      ),
      turn(chief, "どのくらい違いますか。", "どのくらいちがいますか。", "Lệch bao nhiêu?"),
      turn(junior, "にこのさがあります。", "にこのさがあります。", "Lệch hai cái ạ."),
      turn(
        chief,
        "そうこのほうがおおいんですか。",
        "そうこのほうがおおいんですか。",
        "Bên kho nhiều hơn à?"
      ),
      turn(
        junior,
        "いいえ、営業部のほうがおおいです。",
        "いいえ、えいぎょうぶのほうがおおいです。",
        "Không, phòng kinh doanh nhiều hơn."
      ),
      turn(
        chief,
        "きのう送ったぶんはひきましたか。",
        "きのうおくったぶんはひきましたか。",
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
        "はい、にしのそうこに電話します。",
        "はい、にしのそうこにでんわします。",
        "Dạ, em gọi kho Tây."
      )
    ],
    vocabulary: {
      在庫差異: {
        collocationJa: "在庫差異を調べる",
        collocationVi: "tìm chênh lệch tồn",
        exampleJa: "西倉庫の在庫差異を朝から調べています。",
        exampleVi: "Tôi tra chênh lệch tồn ở kho Tây từ sáng."
      },
      回答: {
        collocationJa: "回答を待つ",
        collocationVi: "chờ trả lời",
        exampleJa: "西倉庫からの回答を何時まで待ちますか。",
        exampleVi: "Chờ kho Tây trả lời tới mấy giờ?"
      },
      照合: {
        collocationJa: "伝票と照合する",
        collocationVi: "đối chiếu phiếu",
        exampleJa: "西倉庫の記録を伝票と照合します。",
        exampleVi: "Tôi đối chiếu sổ của kho Tây với phiếu."
      },
      保留: {
        collocationJa: "出荷を保留する",
        collocationVi: "tạm hoãn xuất",
        exampleJa: "西倉庫への出荷を一時保留しました。",
        exampleVi: "Tạm hoãn xuất hàng tới kho Tây."
      },
      確定: {
        collocationJa: "数量を確定する",
        collocationVi: "chốt số lượng",
        exampleJa: "西倉庫の数量を確定してから発注します。",
        exampleVi: "Tôi chốt số lượng của kho Tây rồi đặt hàng."
      },
      引き継ぐ: {
        collocationJa: "仕事を引き継ぐ",
        collocationVi: "tiếp quản việc",
        exampleJa: "西倉庫の仕事を引き継ぐ人に資料を渡します。",
        exampleVi: "Tôi giao tài liệu cho người tiếp quản việc ở kho Tây."
      }
    },
    grammar: {
      "～てから、～": {
        structureJa:
          "動詞て形＋から、次の動作。先の動作が終わるまで次に進まないことを明確にします。「する」は「してから」です。",
        contrastJa: "調べてから答えます。／答えてから調べます。",
        contrastVi: "Kiểm rồi trả lời và trả lời rồi mới kiểm.",
        pitfallVi: "Đặt việc cần hoàn thành trước ở ngay trước てから。"
      },
      "～場合は": {
        structureJa:
          "動詞普通形＋場合は、名詞＋の場合は。起こるかもしれないことを先に言い、そのときの対応を後に続けます。",
        contrastJa: "遅れる場合は電話します。／遅れたので電話しました。",
        contrastVi: "Dự phòng khi trễ và lý do đã gọi.",
        pitfallVi: "Tránh nối です trực tiếp với 場合は。"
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
        "きょうのはっそうの件ですね。",
        "きょうのはっそうのけんですね。",
        "Về việc gửi hôm nay nhỉ."
      ),
      turn(
        junior,
        "はい、まだにしのそうこから連絡がありません。",
        "はい、まだにしのそうこかられんらくがありません。",
        "Dạ, kho Tây vẫn chưa báo."
      ),
      turn(
        chief,
        "それなら、いまやくそくはできませんね。",
        "それなら、いまやくそくはできませんね。",
        "Thế giờ không hứa được nhỉ."
      ),
      turn(
        junior,
        "はい、かいとうはいちどほりゅうにします。",
        "はい、かいとうはいちどほりゅうにします。",
        "Dạ, em tạm hoãn trả lời chính thức."
      ),
      turn(
        chief,
        "先方にはなにとつたえますか。",
        "せんぽうにはなにとつたえますか。",
        "Em nói gì với khách?"
      ),
      turn(
        junior,
        "かずを確認しているとつたえます。",
        "かずをかくにんしているとつたえます。",
        "Em nói đang kiểm số lượng."
      ),
      turn(
        chief,
        "つぎの連絡の時間もおねがいします。",
        "つぎのれんらくのじかんもおねがいします。",
        "Nhớ hẹn giờ báo tiếp nhé."
      ),
      turn(
        junior,
        "では、いちじにいちどお電話します。",
        "では、いちじにいちどおでんわします。",
        "Vậy một giờ em gọi cập nhật."
      ),
      turn(
        chief,
        "ええ、結果がでなくてもおねがいします。",
        "ええ、けっかがでなくてもおねがいします。",
        "Ừ, chưa có kết quả cũng gọi nhé."
      )
    ],
    vocabulary: {
      在庫差異: {
        collocationJa: "在庫差異を調べる",
        collocationVi: "tìm chênh lệch tồn",
        exampleJa: "本店の在庫差異を朝から調べています。",
        exampleVi: "Tôi tra chênh lệch tồn ở cửa hàng chính từ sáng."
      },
      回答: {
        collocationJa: "回答を待つ",
        collocationVi: "chờ trả lời",
        exampleJa: "本店からの回答を何時まで待ちますか。",
        exampleVi: "Chờ cửa hàng chính trả lời tới mấy giờ?"
      },
      照合: {
        collocationJa: "伝票と照合する",
        collocationVi: "đối chiếu phiếu",
        exampleJa: "本店の記録を伝票と照合します。",
        exampleVi: "Tôi đối chiếu sổ của cửa hàng chính với phiếu."
      },
      保留: {
        collocationJa: "出荷を保留する",
        collocationVi: "tạm hoãn xuất",
        exampleJa: "本店への出荷を一時保留しました。",
        exampleVi: "Tạm hoãn xuất hàng tới cửa hàng chính."
      },
      確定: {
        collocationJa: "数量を確定する",
        collocationVi: "chốt số lượng",
        exampleJa: "本店の数量を確定してから発注します。",
        exampleVi: "Tôi chốt số lượng của cửa hàng chính rồi đặt hàng."
      },
      引き継ぐ: {
        collocationJa: "仕事を引き継ぐ",
        collocationVi: "tiếp quản việc",
        exampleJa: "本店の仕事を引き継ぐ人に資料を渡します。",
        exampleVi: "Tôi giao tài liệu cho người tiếp quản việc ở cửa hàng chính."
      }
    },
    grammar: {
      "～てから、～": {
        structureJa:
          "動詞て形＋から、次の動作。先の動作が終わるまで次に進まないことを明確にします。「する」は「してから」です。",
        contrastJa: "調べてから答えます。／答えてから調べます。",
        contrastVi: "Kiểm rồi trả lời và trả lời rồi mới kiểm.",
        pitfallVi: "Đặt việc cần hoàn thành trước ở ngay trước てから。"
      },
      "～場合は": {
        structureJa:
          "動詞普通形＋場合は、名詞＋の場合は。起こるかもしれないことを先に言い、そのときの対応を後に続けます。",
        contrastJa: "遅れる場合は電話します。／遅れたので電話しました。",
        contrastVi: "Dự phòng khi trễ và lý do đã gọi.",
        pitfallVi: "Tránh nối です trực tiếp với 場合は。"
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
        "にしのそうこからへんじがありましたよ。",
        "にしのそうこからへんじがありましたよ。",
        "Kho Tây trả lời rồi đấy."
      ),
      turn(junior, "にこはどうなりましたか。", "にこはどうなりましたか。", "Hai hộp thế nào ạ?"),
      turn(
        chief,
        "いま、もういちどかぞえています。",
        "いま、もういちどかぞえています。",
        "Giờ họ đang đếm lại."
      ),
      turn(
        junior,
        "では、かくていしたらお客様へ連絡します。",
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
        "きょうのトラックにのるかどうかですね。",
        "きょうのトラックにのるかどうかですね。",
        "Xem có kịp xe hôm nay nhỉ."
      ),
      turn(
        chief,
        "はい、まにあわない場合はどうしますか。",
        "はい、まにあわないばあいはどうしますか。",
        "Ừ, nếu không kịp thì sao?"
      ),
      turn(
        junior,
        "あすの朝でもいいか、お客様に伺います。",
        "あすのあさでもいいか、おきゃくさまにうかがいます。",
        "Em hỏi khách sáng mai được không."
      ),
      turn(
        chief,
        "では、りょうほうの時間をメモしてください。",
        "では、りょうほうのじかんをメモしてください。",
        "Vậy ghi cả hai giờ nhé."
      ),
      turn(
        junior,
        "はい、かずと時間をそろえてから電話します。",
        "はい、かずとじかんをそろえてからでんわします。",
        "Dạ, đủ số và giờ em mới gọi."
      )
    ],
    vocabulary: {
      在庫差異: {
        collocationJa: "在庫差異を調べる",
        collocationVi: "tìm chênh lệch tồn",
        exampleJa: "駅前店の在庫差異を朝から調べています。",
        exampleVi: "Tôi tra chênh lệch tồn ở cửa hàng trước ga từ sáng."
      },
      回答: {
        collocationJa: "回答を待つ",
        collocationVi: "chờ trả lời",
        exampleJa: "駅前店からの回答を何時まで待ちますか。",
        exampleVi: "Chờ cửa hàng trước ga trả lời tới mấy giờ?"
      },
      照合: {
        collocationJa: "伝票と照合する",
        collocationVi: "đối chiếu phiếu",
        exampleJa: "駅前店の記録を伝票と照合します。",
        exampleVi: "Tôi đối chiếu sổ của cửa hàng trước ga với phiếu."
      },
      保留: {
        collocationJa: "出荷を保留する",
        collocationVi: "tạm hoãn xuất",
        exampleJa: "駅前店への出荷を一時保留しました。",
        exampleVi: "Tạm hoãn xuất hàng tới cửa hàng trước ga."
      },
      確定: {
        collocationJa: "数量を確定する",
        collocationVi: "chốt số lượng",
        exampleJa: "駅前店の数量を確定してから発注します。",
        exampleVi: "Tôi chốt số lượng của cửa hàng trước ga rồi đặt hàng."
      },
      引き継ぐ: {
        collocationJa: "仕事を引き継ぐ",
        collocationVi: "tiếp quản việc",
        exampleJa: "駅前店の仕事を引き継ぐ人に資料を渡します。",
        exampleVi: "Tôi giao tài liệu cho người tiếp quản việc ở cửa hàng trước ga."
      }
    },
    grammar: {
      "～てから、～": {
        structureJa:
          "動詞て形＋から、次の動作。先の動作が終わるまで次に進まないことを明確にします。「する」は「してから」です。",
        contrastJa: "調べてから答えます。／答えてから調べます。",
        contrastVi: "Kiểm rồi trả lời và trả lời rồi mới kiểm.",
        pitfallVi: "Đặt việc cần hoàn thành trước ở ngay trước てから。"
      },
      "～場合は": {
        structureJa:
          "動詞普通形＋場合は、名詞＋の場合は。起こるかもしれないことを先に言い、そのときの対応を後に続けます。",
        contrastJa: "遅れる場合は電話します。／遅れたので電話しました。",
        contrastVi: "Dự phòng khi trễ và lý do đã gọi.",
        pitfallVi: "Tránh nối です trực tiếp với 場合は。"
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
        "主任、午後は私が店にいきます。",
        "しゅにん、ごごはわたしがみせにいきます。",
        "Chị ơi, chiều em đi cửa hàng."
      ),
      turn(
        chief,
        "では、山田商事は田中さんにおねがいしましょう。",
        "では、やまだしょうじはたなかさんにおねがいしましょう。",
        "Vậy giao Yamada cho Tanaka nhé."
      ),
      turn(
        junior,
        "はい。経緯をまとめてひき継ぎます。",
        "はい。けいいをまとめてひきつぎます。",
        "Dạ, em sẽ tóm tắt diễn biến rồi bàn giao."
      ),
      turn(chief, "どこまでかきますか。", "どこまでかきますか。", "Em ghi tới đâu?"),
      turn(
        junior,
        "朝のちゅうもんから、そうこへの確認までです。",
        "あさのちゅうもんから、そうこへのかくにんまでです。",
        "Từ đơn sáng tới lúc hỏi kho."
      ),
      turn(
        chief,
        "まだ分からないこともかいてください。",
        "まだわからないこともかいてください。",
        "Ghi cả điều chưa rõ nhé."
      ),
      turn(
        junior,
        "にこのさと、トラックの時間ですね。",
        "にこのさと、トラックのじかんですね。",
        "Chênh hai hộp và giờ xe nhỉ."
      ),
      turn(
        chief,
        "はい、つぎの電話はいつですか。",
        "はい、つぎのでんわはいつですか。",
        "Ừ, lần gọi tiếp khi nào?"
      ),
      turn(
        junior,
        "いちじです。そこは赤くしておきます。",
        "いちじです。そこはあかくしておきます。",
        "Một giờ. Em đánh dấu đỏ chỗ đó."
      ),
      turn(
        chief,
        "では、でかける前に田中さんと読んでください。",
        "では、でかけるまえにたなかさんとよんでください。",
        "Vậy đọc cùng Tanaka trước khi đi nhé."
      )
    ],
    vocabulary: {
      在庫差異: {
        collocationJa: "在庫差異を調べる",
        collocationVi: "tìm chênh lệch tồn",
        exampleJa: "北支店の在庫差異を朝から調べています。",
        exampleVi: "Tôi tra chênh lệch tồn ở chi nhánh Bắc từ sáng."
      },
      回答: {
        collocationJa: "回答を待つ",
        collocationVi: "chờ trả lời",
        exampleJa: "北支店からの回答を何時まで待ちますか。",
        exampleVi: "Chờ chi nhánh Bắc trả lời tới mấy giờ?"
      },
      照合: {
        collocationJa: "伝票と照合する",
        collocationVi: "đối chiếu phiếu",
        exampleJa: "北支店の記録を伝票と照合します。",
        exampleVi: "Tôi đối chiếu sổ của chi nhánh Bắc với phiếu."
      },
      保留: {
        collocationJa: "出荷を保留する",
        collocationVi: "tạm hoãn xuất",
        exampleJa: "北支店への出荷を一時保留しました。",
        exampleVi: "Tạm hoãn xuất hàng tới chi nhánh Bắc."
      },
      確定: {
        collocationJa: "数量を確定する",
        collocationVi: "chốt số lượng",
        exampleJa: "北支店の数量を確定してから発注します。",
        exampleVi: "Tôi chốt số lượng của chi nhánh Bắc rồi đặt hàng."
      },
      引き継ぐ: {
        collocationJa: "仕事を引き継ぐ",
        collocationVi: "tiếp quản việc",
        exampleJa: "北支店の仕事を引き継ぐ人に資料を渡します。",
        exampleVi: "Tôi giao tài liệu cho người tiếp quản việc ở chi nhánh Bắc."
      }
    },
    grammar: {
      "～てから、～": {
        structureJa:
          "動詞て形＋から、次の動作。先の動作が終わるまで次に進まないことを明確にします。「する」は「してから」です。",
        contrastJa: "調べてから答えます。／答えてから調べます。",
        contrastVi: "Kiểm rồi trả lời và trả lời rồi mới kiểm.",
        pitfallVi: "Đặt việc cần hoàn thành trước ở ngay trước てから。"
      },
      "～場合は": {
        structureJa:
          "動詞普通形＋場合は、名詞＋の場合は。起こるかもしれないことを先に言い、そのときの対応を後に続けます。",
        contrastJa: "遅れる場合は電話します。／遅れたので電話しました。",
        contrastVi: "Dự phòng khi trễ và lý do đã gọi.",
        pitfallVi: "Tránh nối です trực tiếp với 場合は。"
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
        "はい。ひきつぎの準備でもういちどしょうごうしました。",
        "はい。ひきつぎのじゅんびでもういちどしょうごうしました。",
        "Dạ, trước khi bàn giao em đối chiếu lại."
      ),
      turn(chief, "まだ数字が違いますか。", "まだすうじがちがいますか。", "Số vẫn khác à?"),
      turn(
        junior,
        "はい、にこたりません。かいとうはほりゅうです。",
        "はい、にこたりません。かいとうはほりゅうです。",
        "Dạ, thiếu hai cái. Vẫn chờ trả lời chính thức."
      ),
      turn(
        chief,
        "いちじの電話はどうしますか。",
        "いちじのでんわはどうしますか。",
        "Cuộc gọi một giờ thì sao?"
      ),
      turn(
        junior,
        "私が状況をつたえてから店にいきます。",
        "わたしがじょうきょうをつたえてからみせにいきます。",
        "Em báo tình hình rồi mới đi cửa hàng."
      ),
      turn(
        chief,
        "そのあとでかずがきまったらどうしますか。",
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
        "はい、これまでのけいいとつぎの仕事をまとめます。",
        "はい、これまでのけいいとつぎのしごとをまとめます。",
        "Dạ, em tóm tắt diễn biến và việc tiếp theo."
      )
    ],
    vocabulary: {
      在庫差異: {
        collocationJa: "在庫差異を調べる",
        collocationVi: "tìm chênh lệch tồn",
        exampleJa: "南支店の在庫差異を朝から調べています。",
        exampleVi: "Tôi tra chênh lệch tồn ở chi nhánh Nam từ sáng."
      },
      回答: {
        collocationJa: "回答を待つ",
        collocationVi: "chờ trả lời",
        exampleJa: "南支店からの回答を何時まで待ちますか。",
        exampleVi: "Chờ chi nhánh Nam trả lời tới mấy giờ?"
      },
      照合: {
        collocationJa: "伝票と照合する",
        collocationVi: "đối chiếu phiếu",
        exampleJa: "南支店の記録を伝票と照合します。",
        exampleVi: "Tôi đối chiếu sổ của chi nhánh Nam với phiếu."
      },
      保留: {
        collocationJa: "出荷を保留する",
        collocationVi: "tạm hoãn xuất",
        exampleJa: "南支店への出荷を一時保留しました。",
        exampleVi: "Tạm hoãn xuất hàng tới chi nhánh Nam."
      },
      確定: {
        collocationJa: "数量を確定する",
        collocationVi: "chốt số lượng",
        exampleJa: "南支店の数量を確定してから発注します。",
        exampleVi: "Tôi chốt số lượng của chi nhánh Nam rồi đặt hàng."
      },
      引き継ぐ: {
        collocationJa: "仕事を引き継ぐ",
        collocationVi: "tiếp quản việc",
        exampleJa: "南支店の仕事を引き継ぐ人に資料を渡します。",
        exampleVi: "Tôi giao tài liệu cho người tiếp quản việc ở chi nhánh Nam."
      }
    },
    grammar: {
      "～てから、～": {
        structureJa:
          "動詞て形＋から、次の動作。先の動作が終わるまで次に進まないことを明確にします。「する」は「してから」です。",
        contrastJa: "調べてから答えます。／答えてから調べます。",
        contrastVi: "Kiểm rồi trả lời và trả lời rồi mới kiểm.",
        pitfallVi: "Đặt việc cần hoàn thành trước ở ngay trước てから。"
      },
      "～場合は": {
        structureJa:
          "動詞普通形＋場合は、名詞＋の場合は。起こるかもしれないことを先に言い、そのときの対応を後に続けます。",
        contrastJa: "遅れる場合は電話します。／遅れたので電話しました。",
        contrastVi: "Dự phòng khi trễ và lý do đã gọi.",
        pitfallVi: "Tránh nối です trực tiếp với 場合は。"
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
        "主任、にしのそうこからさいごのメールがきました。",
        "しゅにん、にしのそうこからさいごのメールがきました。",
        "Chị ơi, kho Tây vừa gửi thư cuối."
      ),
      turn(chief, "にこのさはなんでしたか。", "にこのさはなんでしたか。", "Vì sao lệch hai hộp?"),
      turn(
        junior,
        "店にうつしたぶんです。いまは数字があっています。",
        "みせにうつしたぶんです。いまはすうじがあっています。",
        "Do chuyển sang cửa hàng. Giờ số khớp rồi."
      ),
      turn(
        chief,
        "ふたつのひょうで確認したんですね。",
        "ふたつのひょうでかくにんしたんですね。",
        "Em kiểm cả hai bảng nhỉ."
      ),
      turn(
        junior,
        "はい、店のにこをいれるとにじゅっこです。",
        "はい、みせのにこをいれるとにじゅっこです。",
        "Dạ, tính cả hai ở cửa hàng là hai mươi."
      ),
      turn(
        chief,
        "トラックはまだまにあいますか。",
        "トラックはまだまにあいますか。",
        "Còn kịp xe chứ?"
      ),
      turn(
        junior,
        "にこだけあすになります。ほりゅうにしていた件でお客様に電話します。",
        "にこだけあすになります。ほりゅうにしていたけんでおきゃくさまにでんわします。",
        "Riêng hai hộp phải để mai. Em gọi khách về việc đang chờ."
      ),
      turn(
        chief,
        "べつべつに送っていいか聞いてください。",
        "べつべつにおくっていいかきいてください。",
        "Hỏi có gửi riêng được không nhé."
      ),
      turn(
        junior,
        "はい、へんじを聞いてから田中さんにひきつぎます。",
        "はい、へんじをきいてからたなかさんにひきつぎます。",
        "Dạ, em nghe trả lời rồi bàn giao Tanaka."
      ),
      turn(
        chief,
        "では、きょう送るかずもかならず残してください。",
        "では、きょうおくるかずもかならずのこしてください。",
        "Vậy nhớ ghi cả số gửi hôm nay nhé."
      )
    ],
    vocabulary: {
      在庫差異: {
        collocationJa: "在庫差異を調べる",
        collocationVi: "tìm chênh lệch tồn",
        exampleJa: "大阪支店の在庫差異を朝から調べています。",
        exampleVi: "Tôi tra chênh lệch tồn ở chi nhánh Osaka từ sáng."
      },
      回答: {
        collocationJa: "回答を待つ",
        collocationVi: "chờ trả lời",
        exampleJa: "大阪支店からの回答を何時まで待ちますか。",
        exampleVi: "Chờ chi nhánh Osaka trả lời tới mấy giờ?"
      },
      照合: {
        collocationJa: "伝票と照合する",
        collocationVi: "đối chiếu phiếu",
        exampleJa: "大阪支店の記録を伝票と照合します。",
        exampleVi: "Tôi đối chiếu sổ của chi nhánh Osaka với phiếu."
      },
      保留: {
        collocationJa: "出荷を保留する",
        collocationVi: "tạm hoãn xuất",
        exampleJa: "大阪支店への出荷を一時保留しました。",
        exampleVi: "Tạm hoãn xuất hàng tới chi nhánh Osaka."
      },
      確定: {
        collocationJa: "数量を確定する",
        collocationVi: "chốt số lượng",
        exampleJa: "大阪支店の数量を確定してから発注します。",
        exampleVi: "Tôi chốt số lượng của chi nhánh Osaka rồi đặt hàng."
      },
      引き継ぐ: {
        collocationJa: "仕事を引き継ぐ",
        collocationVi: "tiếp quản việc",
        exampleJa: "大阪支店の仕事を引き継ぐ人に資料を渡します。",
        exampleVi: "Tôi giao tài liệu cho người tiếp quản việc ở chi nhánh Osaka."
      }
    },
    grammar: {
      "～てから、～": {
        structureJa:
          "動詞て形＋から、次の動作。先の動作が終わるまで次に進まないことを明確にします。「する」は「してから」です。",
        contrastJa: "調べてから答えます。／答えてから調べます。",
        contrastVi: "Kiểm rồi trả lời và trả lời rồi mới kiểm.",
        pitfallVi: "Đặt việc cần hoàn thành trước ở ngay trước てから。"
      },
      "～場合は": {
        structureJa:
          "動詞普通形＋場合は、名詞＋の場合は。起こるかもしれないことを先に言い、そのときの対応を後に続けます。",
        contrastJa: "遅れる場合は電話します。／遅れたので電話しました。",
        contrastVi: "Dự phòng khi trễ và lý do đã gọi.",
        pitfallVi: "Tránh nối です trực tiếp với 場合は。"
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
