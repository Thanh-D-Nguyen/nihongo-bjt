import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";
const junior: PilotSpeaker = { speakerJa: "若手社員", speakerVi: "Nhân viên trẻ", voice: "male" };
const partner: PilotSpeaker = {
  speakerJa: "仕入先の担当者",
  speakerVi: "Đại diện nhà cung cấp",
  voice: "female"
};
export const J4_W05: Readonly<Record<string, PilotLesson>> = {
  "j4-w05-l01": {
    counterpart: { ja: "仕入先の担当者", vi: "Đại diện nhà cung cấp" },
    dialogue: [
      turn(
        junior,
        "営業部のホアンです。",
        "えいぎょうぶのホアンです。",
        "Hoàng phòng kinh doanh xin nghe."
      ),
      turn(
        partner,
        "やまとのさとうともうします。",
        "やまとのさとうともうします。",
        "Tôi là Sato bên Yamato ạ."
      ),
      turn(
        junior,
        "さとうさま、いつもおせわになっております。",
        "さとうさま、いつもおせわになっております。",
        "Chị Sato, cảm ơn chị luôn hỗ trợ."
      ),
      turn(
        partner,
        "田中さんはいらっしゃいますか。",
        "たなかさんはいらっしゃいますか。",
        "Anh Tanaka có đó không?"
      ),
      turn(
        junior,
        "あいにく、ただいまかいぎちゅうです。",
        "あいにく、ただいまかいぎちゅうです。",
        "Rất tiếc anh ấy đang họp."
      ),
      turn(
        partner,
        "のうきのことで、いそいでいます。",
        "のうきのことで、いそいでいます。",
        "Tôi cần hỏi gấp hạn giao."
      ),
      turn(
        junior,
        "昼までにこちらからお電話しましょうか。",
        "ひるまでにこちらからおでんわしましょうか。",
        "Bên tôi gọi lại trước trưa nhé?"
      ),
      turn(
        partner,
        "はい、いつものばんごうです。",
        "はい、いつものばんごうです。",
        "Vâng, số thường dùng."
      ),
      turn(
        junior,
        "では、田中につたえます。",
        "では、たなかにつたえます。",
        "Tôi sẽ nhắn anh Tanaka."
      ),
      turn(partner, "よろしくおねがいします。", "よろしくおねがいします。", "Nhờ anh nhé.")
    ],
    vocabulary: {
      取り次ぐ: {
        collocationJa: "電話を取り次ぐ",
        collocationVi: "chuyển máy",
        exampleJa: "封筒の担当に電話を取り次ぐ前に名前を聞きます。",
        exampleVi: "Tôi hỏi tên trước khi chuyển máy cho người lo phong bì."
      },
      仕入先: {
        collocationJa: "仕入先に聞く",
        collocationVi: "hỏi nhà cung cấp",
        exampleJa: "封筒の仕入先に色を聞きます。",
        exampleVi: "Tôi hỏi nhà cung cấp phong bì về màu."
      },
      納期: {
        collocationJa: "納期を早める",
        collocationVi: "giao sớm hơn",
        exampleJa: "封筒の納期を早められますか。",
        exampleVi: "Có thể giao phong bì sớm hơn không?"
      },
      会議中: {
        collocationJa: "会議中の担当者",
        collocationVi: "người đang họp",
        exampleJa: "封筒の担当は会議中なのでメモを残します。",
        exampleVi: "Người lo phong bì đang họp nên tôi để lời nhắn."
      },
      折り返す: {
        collocationJa: "すぐ折り返す",
        collocationVi: "gọi lại ngay",
        exampleJa: "封筒の件ですぐ折り返すと伝えました。",
        exampleVi: "Tôi đã hẹn gọi lại ngay về phong bì."
      },
      用件: {
        collocationJa: "用件を伝える",
        collocationVi: "nhắn nội dung",
        exampleJa: "封筒の用件を田中さんに伝えてください。",
        exampleVi: "Hãy nhắn anh Tanaka việc về phong bì."
      }
    },
    grammar: {
      "～中です": {
        structureJa:
          "動作を表す名詞＋中です。「中」は「ちゅう」と読みます。今その動作が続いているので電話に出られないと伝えます。",
        contrastJa: "会議中です。／会議の前です。",
        contrastVi: "Đang họp và trước cuộc họp.",
        pitfallVi: "Nối thẳng 中 vào 会議, tránh 会議の中です。"
      },
      "～たら、～ます": {
        structureJa:
          "動詞た形＋ら、動詞ます形＋ます。電話では「戻ったら」を「戻りましたら」にするとより丁寧です。",
        contrastJa: "戻りましたら電話します。／戻る前に電話します。",
        contrastVi: "Gọi sau khi về và trước khi về.",
        pitfallVi: "戻る thành 戻ったら, tránh 戻るたら。"
      }
    },
    productionTasks: [
      {
        promptJa: "取引先からの電話で名乗って挨拶してください。",
        promptVi: "Xưng tên và chào đối tác gọi đến.",
        modelJa: "経理のリンです。いつもお世話になっております。",
        modelVi: "Tôi là Linh kế toán. Cảm ơn luôn hỗ trợ."
      },
      {
        promptJa: "常連の店長に挨拶し、お礼を添えてください。",
        promptVi: "Chào quản lý quen và cảm ơn.",
        modelJa: "いつもお世話になっております。昨日はありがとうございました。",
        modelVi: "Cảm ơn anh luôn hỗ trợ và cả việc hôm qua."
      }
    ]
  },
  "j4-w05-l02": {
    counterpart: { ja: "仕入先の担当者", vi: "Đại diện nhà cung cấp" },
    dialogue: [
      turn(
        partner,
        "やまとのさとうです。田中さんをおねがいします。",
        "やまとのさとうです。たなかさんをおねがいします。",
        "Sato bên Yamato. Cho gặp anh Tanaka."
      ),
      turn(
        junior,
        "田中はただいまかいぎちゅうです。ごようけんを伺います。",
        "たなかはただいまかいぎちゅうです。ごようけんをうかがいます。",
        "Anh ấy đang họp. Xin chị cho biết nội dung."
      ),
      turn(partner, "ようしののうきの件です。", "ようしののうきのけんです。", "Về hạn giao giấy."),
      turn(junior, "しろいかみでしょうか。", "しろいかみでしょうか。", "Giấy trắng phải không ạ?"),
      turn(
        partner,
        "はい、明日でよろしいですか。",
        "はい、あしたでよろしいですか。",
        "Vâng, mai được chứ?"
      ),
      turn(
        junior,
        "確認してからおへんじします。",
        "かくにんしてからおへんじします。",
        "Tôi kiểm tra rồi trả lời."
      ),
      turn(
        partner,
        "朝のうちにおねがいできますか。",
        "あさのうちにおねがいできますか。",
        "Trong buổi sáng được không?"
      ),
      turn(
        junior,
        "はい、この電話でよろしいですか。",
        "はい、このでんわでよろしいですか。",
        "Vâng, gọi số này nhé?"
      ),
      turn(partner, "ええ、私がでます。", "ええ、わたしがでます。", "Vâng, tôi sẽ nghe."),
      turn(
        junior,
        "では、ごぜんちゅうにご連絡します。",
        "では、ごぜんちゅうにごれんらくします。",
        "Vậy tôi liên lạc trong buổi sáng."
      )
    ],
    vocabulary: {
      取り次ぐ: {
        collocationJa: "電話を取り次ぐ",
        collocationVi: "chuyển máy",
        exampleJa: "誰に取り次ぐか確認します。",
        exampleVi: "Tôi kiểm tra nên chuyển cho ai."
      },
      仕入先: {
        collocationJa: "仕入先に聞く",
        collocationVi: "hỏi nhà cung cấp",
        exampleJa: "仕入先の番号を教えてください。",
        exampleVi: "Cho tôi số nhà cung cấp."
      },
      納期: {
        collocationJa: "納期を早める",
        collocationVi: "giao sớm hơn",
        exampleJa: "納期は来週の月曜です。",
        exampleVi: "Hạn giao là thứ hai tuần sau."
      },
      会議中: {
        collocationJa: "会議中の担当者",
        collocationVi: "người đang họp",
        exampleJa: "部長も会議中ですか。",
        exampleVi: "Giám đốc cũng đang họp à?"
      },
      折り返す: {
        collocationJa: "すぐ折り返す",
        collocationVi: "gọi lại ngay",
        exampleJa: "昼に折り返す予定です。",
        exampleVi: "Tôi định gọi lại lúc trưa."
      },
      用件: {
        collocationJa: "用件を伝える",
        collocationVi: "nhắn nội dung",
        exampleJa: "ご用件は紙の追加ですね。",
        exampleVi: "Chị cần đặt thêm giấy nhỉ."
      }
    },
    grammar: {
      "～中です": {
        structureJa:
          "動作を表す名詞＋中です。「中」は「ちゅう」と読みます。今その動作が続いているので電話に出られないと伝えます。",
        contrastJa: "会議中です。／会議の前です。",
        contrastVi: "Đang họp và trước cuộc họp.",
        pitfallVi: "Nối thẳng 中 vào 会議, tránh 会議の中です。"
      },
      "～たら、～ます": {
        structureJa:
          "動詞た形＋ら、動詞ます形＋ます。電話では「戻ったら」を「戻りましたら」にするとより丁寧です。",
        contrastJa: "戻りましたら電話します。／戻る前に電話します。",
        contrastVi: "Gọi sau khi về và trước khi về.",
        pitfallVi: "戻る thành 戻ったら, tránh 戻るたら。"
      }
    },
    productionTasks: [
      {
        promptJa: "受付で訪問の目的を丁寧に聞いてください。",
        promptVi: "Hỏi lịch sự mục đích khách đến.",
        modelJa: "恐れ入りますが、ご用件を伺います。",
        modelVi: "Xin phép hỏi chị cần gặp về việc gì ạ?"
      },
      {
        promptJa: "伝言のために名前と用件を聞いてください。",
        promptVi: "Hỏi tên và nội dung để nhắn.",
        modelJa: "お名前とご用件を伺ってもよろしいですか。",
        modelVi: "Xin cho biết tên và nội dung ạ?"
      }
    ]
  },
  "j4-w05-l03": {
    counterpart: { ja: "仕入先の担当者", vi: "Đại diện nhà cung cấp" },
    dialogue: [
      turn(
        partner,
        "なふだの担当の方をおねがいします。",
        "なふだのたんとうのかたをおねがいします。",
        "Cho gặp người phụ trách thẻ tên."
      ),
      turn(
        junior,
        "もうしわけありません。たんとうしゃはかいぎちゅうです。",
        "もうしわけありません。たんとうしゃはかいぎちゅうです。",
        "Xin lỗi, người phụ trách đang họp."
      ),
      turn(partner, "どのくらいかかりますか。", "どのくらいかかりますか。", "Mất bao lâu nhỉ?"),
      turn(
        junior,
        "あとさんじゅっぷんほどです。",
        "あとさんじゅっぷんほどです。",
        "Khoảng ba mươi phút nữa."
      ),
      turn(partner, "それならまてません。", "それならまてません。", "Thế thì tôi không đợi được."),
      turn(
        junior,
        "よろしければ、私がうかがいます。",
        "よろしければ、わたしがうかがいます。",
        "Nếu tiện tôi xin nghe ạ."
      ),
      turn(
        partner,
        "のうきをきょうにかえたいのですが。",
        "のうきをきょうにかえたいのですが。",
        "Tôi muốn đổi hạn giao sang hôm nay."
      ),
      turn(
        junior,
        "おいそぎですね。会社のお名前をおねがいします。",
        "おいそぎですね。かいしゃのおなまえをおねがいします。",
        "Chị đang cần gấp. Xin tên công ty ạ."
      ),
      turn(partner, "やまとのさとうです。", "やまとのさとうです。", "Tôi là Sato bên Yamato."),
      turn(
        junior,
        "さとうさま、かいぎのあと、すぐお電話します。",
        "さとうさま、かいぎのあと、すぐおでんわします。",
        "Chị Sato, họp xong chúng tôi gọi ngay."
      )
    ],
    vocabulary: {
      取り次ぐ: {
        collocationJa: "電話を取り次ぐ",
        collocationVi: "chuyển máy",
        exampleJa: "内線に取り次ぐ方法を習います。",
        exampleVi: "Tôi học cách chuyển máy nội bộ."
      },
      仕入先: {
        collocationJa: "仕入先に聞く",
        collocationVi: "hỏi nhà cung cấp",
        exampleJa: "名札の仕入先が変わりました。",
        exampleVi: "Đã đổi nhà cung cấp thẻ tên."
      },
      納期: {
        collocationJa: "納期を早める",
        collocationVi: "giao sớm hơn",
        exampleJa: "納期を一日延ばせますか。",
        exampleVi: "Lùi hạn giao một ngày được không?"
      },
      会議中: {
        collocationJa: "会議中の担当者",
        collocationVi: "người đang họp",
        exampleJa: "会議中はメモで知らせます。",
        exampleVi: "Trong lúc họp tôi báo bằng giấy nhắn."
      },
      折り返す: {
        collocationJa: "すぐ折り返す",
        collocationVi: "gọi lại ngay",
        exampleJa: "折り返す時間を決めましょう。",
        exampleVi: "Cùng chốt giờ gọi lại nhé."
      },
      用件: {
        collocationJa: "用件を伝える",
        collocationVi: "nhắn nội dung",
        exampleJa: "用件を短くまとめます。",
        exampleVi: "Tôi tóm tắt nội dung cần nhắn."
      }
    },
    grammar: {
      "～中です": {
        structureJa:
          "動作を表す名詞＋中です。「中」は「ちゅう」と読みます。今その動作が続いているので電話に出られないと伝えます。",
        contrastJa: "会議中です。／会議の前です。",
        contrastVi: "Đang họp và trước cuộc họp.",
        pitfallVi: "Nối thẳng 中 vào 会議, tránh 会議の中です。"
      },
      "～たら、～ます": {
        structureJa:
          "動詞た形＋ら、動詞ます形＋ます。電話では「戻ったら」を「戻りましたら」にするとより丁寧です。",
        contrastJa: "戻りましたら電話します。／戻る前に電話します。",
        contrastVi: "Gọi sau khi về và trước khi về.",
        pitfallVi: "戻る thành 戻ったら, tránh 戻るたら。"
      }
    },
    productionTasks: [
      {
        promptJa: "部長が出張していると社外の人に伝えてください。",
        promptVi: "Báo với khách giám đốc đang đi công tác.",
        modelJa: "部長は出張中です。",
        modelVi: "Giám đốc đang công tác."
      },
      {
        promptJa: "担当者が接客中だと説明してください。",
        promptVi: "Giải thích người phụ trách đang tiếp khách.",
        modelJa: "ただいま担当者は接客中です。",
        modelVi: "Người phụ trách đang tiếp khách ạ."
      }
    ]
  },
  "j4-w05-l04": {
    counterpart: { ja: "仕入先の担当者", vi: "Đại diện nhà cung cấp" },
    dialogue: [
      turn(
        partner,
        "はんこののうきはきまりましたか。",
        "はんこののうきはきまりましたか。",
        "Đã chốt hạn giao con dấu chưa?"
      ),
      turn(
        junior,
        "田中が確認しています。",
        "たなかがかくにんしています。",
        "Anh Tanaka đang kiểm tra."
      ),
      turn(
        partner,
        "田中さんにかわってください。",
        "たなかさんにかわってください。",
        "Chuyển cho anh ấy nhé."
      ),
      turn(
        junior,
        "いまは会議で席をはずしています。",
        "いまはかいぎでせきをはずしています。",
        "Giờ anh ấy rời chỗ đi họp."
      ),
      turn(partner, "では、あとでかけます。", "では、あとでかけます。", "Vậy lát tôi gọi."),
      turn(
        junior,
        "こちらからでよろしいですか。戻りましたら、折り返します。",
        "こちらからでよろしいですか。もどりましたら、おりかえします。",
        "Nếu tiện, khi anh ấy về bên tôi gọi lại."
      ),
      turn(partner, "それはたすかります。", "それはたすかります。", "Thế thì tốt quá."),
      turn(
        junior,
        "ごごいちじでもよろしいですか。",
        "ごごいちじでもよろしいですか。",
        "Một giờ chiều được không?"
      ),
      turn(
        partner,
        "はい、さとうをよんでください。",
        "はい、さとうをよんでください。",
        "Vâng, cứ hỏi Sato."
      ),
      turn(
        junior,
        "いちじにさとうさまですね。",
        "いちじにさとうさまですね。",
        "Một giờ gặp chị Sato nhé."
      )
    ],
    vocabulary: {
      取り次ぐ: {
        collocationJa: "電話を取り次ぐ",
        collocationVi: "chuyển máy",
        exampleJa: "私が取り次ぐので少々お待ちください。",
        exampleVi: "Xin đợi chút để tôi chuyển máy."
      },
      仕入先: {
        collocationJa: "仕入先に聞く",
        collocationVi: "hỏi nhà cung cấp",
        exampleJa: "仕入先から返事が来ました。",
        exampleVi: "Nhà cung cấp đã trả lời."
      },
      納期: {
        collocationJa: "納期を早める",
        collocationVi: "giao sớm hơn",
        exampleJa: "納期に間に合いそうです。",
        exampleVi: "Có vẻ kịp hạn giao."
      },
      会議中: {
        collocationJa: "会議中の担当者",
        collocationVi: "người đang họp",
        exampleJa: "会議中に電話が三件ありました。",
        exampleVi: "Có ba cuộc gọi lúc họp."
      },
      折り返す: {
        collocationJa: "すぐ折り返す",
        collocationVi: "gọi lại ngay",
        exampleJa: "戻ってから折り返すそうです。",
        exampleVi: "Anh ấy bảo về sẽ gọi lại."
      },
      用件: {
        collocationJa: "用件を伝える",
        collocationVi: "nhắn nội dung",
        exampleJa: "急ぎの用件でしょうか。",
        exampleVi: "Có việc gấp phải không ạ?"
      }
    },
    grammar: {
      "～中です": {
        structureJa:
          "動作を表す名詞＋中です。「中」は「ちゅう」と読みます。今その動作が続いているので電話に出られないと伝えます。",
        contrastJa: "会議中です。／会議の前です。",
        contrastVi: "Đang họp và trước cuộc họp.",
        pitfallVi: "Nối thẳng 中 vào 会議, tránh 会議の中です。"
      },
      "～たら、～ます": {
        structureJa:
          "動詞た形＋ら、動詞ます形＋ます。電話では「戻ったら」を「戻りましたら」にするとより丁寧です。",
        contrastJa: "戻りましたら電話します。／戻る前に電話します。",
        contrastVi: "Gọi sau khi về và trước khi về.",
        pitfallVi: "戻る thành 戻ったら, tránh 戻るたら。"
      }
    },
    productionTasks: [
      {
        promptJa: "店長が帰り次第電話すると約束してください。",
        promptVi: "Hẹn gọi ngay khi quản lý về.",
        modelJa: "店長が戻りましたら、こちらからお電話します。",
        modelVi: "Quản lý về chúng tôi sẽ gọi."
      },
      {
        promptJa: "調査後に折り返すと伝えてください。",
        promptVi: "Hứa gọi lại sau khi kiểm tra.",
        modelJa: "調査が終わりましたら、折り返します。",
        modelVi: "Kiểm tra xong tôi sẽ gọi lại."
      }
    ]
  },
  "j4-w05-l05": {
    counterpart: { ja: "仕入先の担当者", vi: "Đại diện nhà cung cấp" },
    dialogue: [
      turn(
        partner,
        "はこののうきの件で、さとうです。",
        "はこののうきのけんで、さとうです。",
        "Tôi là Sato, gọi về hạn giao hộp."
      ),
      turn(
        junior,
        "田中はかいぎちゅうです。あとでお電話します。",
        "たなかはかいぎちゅうです。あとでおでんわします。",
        "Tanaka đang họp. Lát chúng tôi gọi."
      ),
      turn(partner, "きょうは店にいます。", "きょうはみせにいます。", "Hôm nay tôi ở cửa hàng."),
      turn(
        junior,
        "では、でんわばんごうを確認させてください。",
        "では、でんわばんごうをかくにんさせてください。",
        "Vậy xin cho tôi xác nhận số điện thoại."
      ),
      turn(
        partner,
        "まえにおしえた店のばんごうです。",
        "まえにおしえたみせのばんごうです。",
        "Số cửa hàng tôi đã báo."
      ),
      turn(
        junior,
        "さいごは、に、ろく、ですか。",
        "さいごは、に、ろく、ですか。",
        "Cuối là hai, sáu ạ?"
      ),
      turn(partner, "いいえ、ろく、に、です。", "いいえ、ろく、に、です。", "Không, sáu, hai."),
      turn(junior, "ろく、に、ですね。", "ろく、に、ですね。", "Sáu, hai nhé."),
      turn(
        partner,
        "はい、さんじまでにおねがいします。",
        "はい、さんじまでにおねがいします。",
        "Vâng, trước ba giờ nhé."
      ),
      turn(
        junior,
        "さんじまでに店におかけします。",
        "さんじまでにみせにおかけします。",
        "Tôi gọi cửa hàng trước ba giờ."
      )
    ],
    vocabulary: {
      取り次ぐ: {
        collocationJa: "電話を取り次ぐ",
        collocationVi: "chuyển máy",
        exampleJa: "電話を取り次ぐ人がいません。",
        exampleVi: "Không có ai chuyển máy."
      },
      仕入先: {
        collocationJa: "仕入先に聞く",
        collocationVi: "hỏi nhà cung cấp",
        exampleJa: "仕入先に箱を返します。",
        exampleVi: "Tôi trả hộp cho nhà cung cấp."
      },
      納期: {
        collocationJa: "納期を早める",
        collocationVi: "giao sớm hơn",
        exampleJa: "納期の変更をお願いしました。",
        exampleVi: "Tôi đã xin đổi hạn giao."
      },
      会議中: {
        collocationJa: "会議中の担当者",
        collocationVi: "người đang họp",
        exampleJa: "担当は何時まで会議中ですか。",
        exampleVi: "Người phụ trách họp đến mấy giờ?"
      },
      折り返す: {
        collocationJa: "すぐ折り返す",
        collocationVi: "gọi lại ngay",
        exampleJa: "この番号に折り返すのですね。",
        exampleVi: "Gọi lại số này nhỉ."
      },
      用件: {
        collocationJa: "用件を伝える",
        collocationVi: "nhắn nội dung",
        exampleJa: "用件と番号を復唱します。",
        exampleVi: "Tôi nhắc lại nội dung và số điện thoại."
      }
    },
    grammar: {
      "～中です": {
        structureJa:
          "動作を表す名詞＋中です。「中」は「ちゅう」と読みます。今その動作が続いているので電話に出られないと伝えます。",
        contrastJa: "会議中です。／会議の前です。",
        contrastVi: "Đang họp và trước cuộc họp.",
        pitfallVi: "Nối thẳng 中 vào 会議, tránh 会議の中です。"
      },
      "～たら、～ます": {
        structureJa:
          "動詞た形＋ら、動詞ます形＋ます。電話では「戻ったら」を「戻りましたら」にするとより丁寧です。",
        contrastJa: "戻りましたら電話します。／戻る前に電話します。",
        contrastVi: "Gọi sau khi về và trước khi về.",
        pitfallVi: "戻る thành 戻ったら, tránh 戻るたら。"
      }
    },
    productionTasks: [
      {
        promptJa: "配送先の番号を確認する許可を求めてください。",
        promptVi: "Xin kiểm số nơi giao.",
        modelJa: "配送先の電話番号を確認させてください。",
        modelVi: "Xin cho tôi kiểm số nơi giao."
      },
      {
        promptJa: "相手の内線を聞き直してください。",
        promptVi: "Hỏi lại số máy lẻ.",
        modelJa: "もう一度内線番号を伺ってもいいですか。",
        modelVi: "Xin hỏi lại số máy lẻ ạ?"
      }
    ]
  },
  "j4-w05-review": {
    counterpart: { ja: "仕入先の担当者", vi: "Đại diện nhà cung cấp" },
    dialogue: [
      turn(
        junior,
        "営業部です。ホアンがうけたまわります。",
        "えいぎょうぶです。ホアンがうけたまわります。",
        "Phòng kinh doanh, Hoàng xin nghe."
      ),
      turn(
        partner,
        "やまとのさとうです。でんぴょうの件です。",
        "やまとのさとうです。でんぴょうのけんです。",
        "Sato bên Yamato, về phiếu ạ."
      ),
      turn(
        junior,
        "いつもおせわになっております。田中でしょうか。",
        "いつもおせわになっております。たなかでしょうか。",
        "Cảm ơn luôn hỗ trợ. Chị cần gặp Tanaka ạ?"
      ),
      turn(
        partner,
        "はい、のうきを確認したいです。",
        "はい、のうきをかくにんしたいです。",
        "Vâng, tôi muốn kiểm hạn giao."
      ),
      turn(
        junior,
        "いま会議ですので、あとでお電話してもよろしいですか。",
        "いまかいぎですので、あとでおでんわしてもよろしいですか。",
        "Anh ấy đang họp, lát gọi lại được không?"
      ),
      turn(
        partner,
        "はい、でも昼からは店にいます。",
        "はい、でもひるからはみせにいます。",
        "Vâng, nhưng từ trưa tôi ở cửa hàng."
      ),
      turn(
        junior,
        "では、昼まえに会社のほうへおかけします。",
        "では、ひるまえにかいしゃのほうへおかけします。",
        "Vậy tôi gọi công ty trước trưa."
      ),
      turn(
        partner,
        "さいごがよんのばんごうです。",
        "さいごがよんのばんごうです。",
        "Số có đuôi bốn nhé."
      ),
      turn(
        junior,
        "よんですね。田中にもつたえます。",
        "よんですね。たなかにもつたえます。",
        "Đuôi bốn. Tôi nhắn cả Tanaka."
      ),
      turn(partner, "はい、おまちしています。", "はい、おまちしています。", "Vâng, tôi sẽ đợi.")
    ],
    vocabulary: {
      取り次ぐ: {
        collocationJa: "電話を取り次ぐ",
        collocationVi: "chuyển máy",
        exampleJa: "午前は私が取り次ぐ当番です。",
        exampleVi: "Sáng đến lượt tôi chuyển máy."
      },
      仕入先: {
        collocationJa: "仕入先に聞く",
        collocationVi: "hỏi nhà cung cấp",
        exampleJa: "仕入先一覧を開きます。",
        exampleVi: "Tôi mở danh sách nhà cung cấp."
      },
      納期: {
        collocationJa: "納期を早める",
        collocationVi: "giao sớm hơn",
        exampleJa: "納期がまだ決まりません。",
        exampleVi: "Vẫn chưa chốt hạn giao."
      },
      会議中: {
        collocationJa: "会議中の担当者",
        collocationVi: "người đang họp",
        exampleJa: "会議中なので後で伺います。",
        exampleVi: "Đang họp nên lát tôi hỏi."
      },
      折り返す: {
        collocationJa: "すぐ折り返す",
        collocationVi: "gọi lại ngay",
        exampleJa: "こちらから折り返す必要がありますか。",
        exampleVi: "Bên tôi cần gọi lại không?"
      },
      用件: {
        collocationJa: "用件を伝える",
        collocationVi: "nhắn nội dung",
        exampleJa: "用件は二つあります。",
        exampleVi: "Tôi có hai việc cần trao đổi."
      }
    },
    grammar: {
      "～中です": {
        structureJa:
          "動作を表す名詞＋中です。「中」は「ちゅう」と読みます。今その動作が続いているので電話に出られないと伝えます。",
        contrastJa: "会議中です。／会議の前です。",
        contrastVi: "Đang họp và trước cuộc họp.",
        pitfallVi: "Nối thẳng 中 vào 会議, tránh 会議の中です。"
      },
      "～たら、～ます": {
        structureJa:
          "動詞た形＋ら、動詞ます形＋ます。電話では「戻ったら」を「戻りましたら」にするとより丁寧です。",
        contrastJa: "戻りましたら電話します。／戻る前に電話します。",
        contrastVi: "Gọi sau khi về và trước khi về.",
        pitfallVi: "戻る thành 戻ったら, tránh 戻るたら。"
      }
    },
    productionTasks: [
      {
        promptJa: "在席していない上司への電話で用件を聞いてください。",
        promptVi: "Sếp vắng, hỏi khách cần gì.",
        modelJa: "課長は外出中です。ご用件を伺えますか。",
        modelVi: "Trưởng phòng ra ngoài. Xin hỏi nội dung ạ?"
      },
      {
        promptJa: "番号を確認して午後の電話を約束してください。",
        promptVi: "Xác nhận số và hẹn gọi chiều.",
        modelJa: "この番号ですね。午後に折り返します。",
        modelVi: "Số này nhỉ. Chiều tôi gọi lại."
      }
    ]
  },
  "j4-w05-checkpoint": {
    counterpart: { ja: "仕入先の担当者", vi: "Đại diện nhà cung cấp" },
    dialogue: [
      turn(
        partner,
        "すみません、さきほどのさとうです。",
        "すみません、さきほどのさとうです。",
        "Xin lỗi, tôi là Sato vừa gọi."
      ),
      turn(
        junior,
        "やまとのさとうさまですね。いつもおせわになっております。",
        "やまとのさとうさまですね。いつもおせわになっております。",
        "Chị Sato bên Yamato nhỉ. Cảm ơn chị luôn hỗ trợ."
      ),
      turn(
        partner,
        "ラベルも明日でいいか、田中さんに聞けますか。",
        "ラベルもあしたでいいか、たなかさんにきけますか。",
        "Hỏi anh Tanaka nhãn giao mai cũng được chứ?"
      ),
      turn(
        junior,
        "まだ会議ですが、のうきの確認ですね。",
        "まだかいぎですが、のうきのかくにんですね。",
        "Anh ấy vẫn họp. Chị muốn kiểm hạn giao nhỉ."
      ),
      turn(
        partner,
        "はい、もう店にいます。",
        "はい、もうみせにいます。",
        "Vâng, tôi đã đến cửa hàng."
      ),
      turn(
        junior,
        "それでは、店にかけなおします。",
        "それでは、みせにかけなおします。",
        "Vậy chúng tôi gọi lại cửa hàng."
      ),
      turn(partner, "ばんごうは分かりますか。", "ばんごうはわかりますか。", "Anh biết số chứ?"),
      turn(
        junior,
        "ろく、に、で終わるばんごうですね。",
        "ろく、に、でおわるばんごうですね。",
        "Số kết thúc bằng sáu, hai nhỉ."
      ),
      turn(
        partner,
        "はい、にじまでにおねがいします。",
        "はい、にじまでにおねがいします。",
        "Vâng, trước hai giờ nhé."
      ),
      turn(
        junior,
        "田中がもどりましたら、にじまでにお電話します。",
        "たなかがもどりましたら、にじまでにおでんわします。",
        "Tanaka về chúng tôi sẽ gọi trước hai giờ."
      )
    ],
    vocabulary: {
      取り次ぐ: {
        collocationJa: "電話を取り次ぐ",
        collocationVi: "chuyển máy",
        exampleJa: "取り次ぐ相手の名前を聞きました。",
        exampleVi: "Tôi đã hỏi tên người cần gặp."
      },
      仕入先: {
        collocationJa: "仕入先に聞く",
        collocationVi: "hỏi nhà cung cấp",
        exampleJa: "新しい仕入先を探しています。",
        exampleVi: "Tôi đang tìm nhà cung cấp mới."
      },
      納期: {
        collocationJa: "納期を早める",
        collocationVi: "giao sớm hơn",
        exampleJa: "納期の確認は済みましたか。",
        exampleVi: "Đã kiểm hạn giao chưa?"
      },
      会議中: {
        collocationJa: "会議中の担当者",
        collocationVi: "người đang họp",
        exampleJa: "会議中でも伝言は受け取れます。",
        exampleVi: "Đang họp vẫn nhận lời nhắn được."
      },
      折り返す: {
        collocationJa: "すぐ折り返す",
        collocationVi: "gọi lại ngay",
        exampleJa: "店に折り返す約束をしました。",
        exampleVi: "Tôi đã hứa gọi lại cửa hàng."
      },
      用件: {
        collocationJa: "用件を伝える",
        collocationVi: "nhắn nội dung",
        exampleJa: "用件を忘れないように書きます。",
        exampleVi: "Tôi ghi nội dung để khỏi quên."
      }
    },
    grammar: {
      "～中です": {
        structureJa:
          "動作を表す名詞＋中です。「中」は「ちゅう」と読みます。今その動作が続いているので電話に出られないと伝えます。",
        contrastJa: "会議中です。／会議の前です。",
        contrastVi: "Đang họp và trước cuộc họp.",
        pitfallVi: "Nối thẳng 中 vào 会議, tránh 会議の中です。"
      },
      "～たら、～ます": {
        structureJa:
          "動詞た形＋ら、動詞ます形＋ます。電話では「戻ったら」を「戻りましたら」にするとより丁寧です。",
        contrastJa: "戻りましたら電話します。／戻る前に電話します。",
        contrastVi: "Gọi sau khi về và trước khi về.",
        pitfallVi: "戻る thành 戻ったら, tránh 戻るたら。"
      }
    },
    productionTasks: [
      {
        promptJa: "担当者の状況を伝え、納期の伝言を確認してください。",
        promptVi: "Báo tình trạng người phụ trách và xác nhận lời nhắn.",
        modelJa: "担当者は会議中です。納期の変更ですね。",
        modelVi: "Người phụ trách đang họp. Đổi hạn giao nhỉ."
      },
      {
        promptJa: "相手の会社名を復唱し、昼までに折り返すと伝えてください。",
        promptVi: "Nhắc tên công ty và hẹn gọi trước trưa.",
        modelJa: "青木商店様ですね。昼までに折り返します。",
        modelVi: "Cửa hàng Aoki nhỉ. Tôi gọi trước trưa."
      }
    ]
  }
};
