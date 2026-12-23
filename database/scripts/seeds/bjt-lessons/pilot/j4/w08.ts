import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";
const junior: PilotSpeaker = { speakerJa: "若手社員", speakerVi: "Nhân viên trẻ", voice: "male" };
const chief: PilotSpeaker = { speakerJa: "主任", speakerVi: "Trưởng nhóm", voice: "female" };
export const J4_W08: Readonly<Record<string, PilotLesson>> = {
  "j4-w08-l01": {
    dialogue: [
      turn(
        junior,
        "主任、山田商事から電話です。",
        "しゅにん、やまだしょうじからでんわです。",
        "Chị ơi, Yamada vừa gọi."
      ),
      turn(
        chief,
        "いつきてほしいそうですか。",
        "いつきてほしいそうですか。",
        "Họ muốn em tới khi nào?"
      ),
      turn(
        junior,
        "あしたの朝です。よていが重なってしまいました。",
        "あしたのあさです。よていがかさなってしまいました。",
        "Sáng mai. Em bị trùng lịch rồi."
      ),
      turn(chief, "朝はなにがありましたか。", "あさはなにがありましたか。", "Sáng có gì nhỉ?"),
      turn(
        junior,
        "店でせつめいかいがあります。",
        "みせでせつめいかいがあります。",
        "Có buổi giới thiệu ở cửa hàng."
      ),
      turn(
        chief,
        "かわりに私が店へいきましょうか。",
        "かわりにわたしがみせへいきましょうか。",
        "Chị đi cửa hàng thay nhé?"
      ),
      turn(
        junior,
        "よろしいですか。資料はあります。",
        "よろしいですか。しりょうはあります。",
        "Được ạ? Tài liệu có rồi."
      ),
      turn(
        chief,
        "では、きょうのうちに見せてください。",
        "では、きょうのうちにみせてください。",
        "Vậy hôm nay cho chị xem nhé."
      ),
      turn(
        junior,
        "はい、すぐにもってきます。",
        "はい、すぐにもってきます。",
        "Dạ, em mang tới ngay."
      ),
      turn(
        chief,
        "それなら朝のほうもんもできますね。",
        "それならあさのほうもんもできますね。",
        "Thế sáng đi gặp khách được rồi."
      )
    ],
    vocabulary: {
      重なる: {
        collocationJa: "時間が重なる",
        collocationVi: "trùng giờ",
        exampleJa: "月曜の面談と会議の時間が重なるかもしれません。",
        exampleVi: "Phỏng vấn và họp thứ hai có thể trùng giờ."
      },
      調整: {
        collocationJa: "日程を調整する",
        collocationVi: "chỉnh lịch",
        exampleJa: "月曜の研修の日程を調整しました。",
        exampleVi: "Tôi đã chỉnh lịch tập huấn thứ hai."
      },
      入れ替える: {
        collocationJa: "順番を入れ替える",
        collocationVi: "đổi thứ tự",
        exampleJa: "月曜の発表の順番を入れ替える案です。",
        exampleVi: "Đề xuất đổi thứ tự thuyết trình thứ hai."
      },
      訪問: {
        collocationJa: "訪問を延期する",
        collocationVi: "hoãn chuyến thăm",
        exampleJa: "月曜の訪問を延期してもいいですか。",
        exampleVi: "Hoãn chuyến thăm thứ hai được không?"
      },
      都合: {
        collocationJa: "都合を聞く",
        collocationVi: "hỏi lịch rảnh",
        exampleJa: "月曜の都合を先方に聞きます。",
        exampleVi: "Tôi hỏi đối tác có rảnh thứ hai không."
      },
      影響: {
        collocationJa: "納期への影響",
        collocationVi: "ảnh hưởng hạn giao",
        exampleJa: "月曜の変更は納期に影響しません。",
        exampleVi: "Thay đổi thứ hai không ảnh hưởng hạn giao."
      }
    },
    grammar: {
      "～ので": {
        structureJa:
          "動詞・い形容詞の普通形＋ので。名詞・な形容詞の現在肯定は「なので」です。先に理由を添えて、次にお願いを伝えます。",
        contrastJa: "会議なので遅れます。／会議があるので遅れます。",
        contrastVi: "Sau danh từ dùng なので, sau động từ dùng ので。",
        pitfallVi: "Tránh nối thẳng 会議 với ので。"
      },
      "～てもらえませんか": {
        structureJa:
          "動詞て形＋もらえませんか。相手に何かをしてほしいとき、都合を聞きながら頼みます。「替える」は「替えて」です。",
        contrastJa: "替えてもらえませんか。／替えましょうか。",
        contrastVi: "Nhờ đổi và đề nghị đổi giúp.",
        pitfallVi: "Không dùng 替えるもらえませんか, cần thể て。"
      }
    },
    productionTasks: [
      {
        promptJa: "研修と面談が同じ日だと報告してください。",
        promptVi: "Báo tập huấn trùng phỏng vấn.",
        modelJa: "研修と面談の日が重なってしまいました。",
        modelVi: "Tập huấn trùng ngày phỏng vấn rồi."
      },
      {
        promptJa: "出張のため当番に入れないと伝えてください。",
        promptVi: "Báo không trực được vì công tác.",
        modelJa: "出張と当番が重なったのでこうたいをお願いします。",
        modelVi: "Công tác trùng ca trực nên xin đổi."
      }
    ]
  },
  "j4-w08-l02": {
    dialogue: [
      turn(
        chief,
        "山田商事にはにじにいきますよ。",
        "やまだしょうじにはにじにいきますよ。",
        "Hai giờ mình tới Yamada nhé."
      ),
      turn(
        junior,
        "そのまえに会議があります。時間をちょうせいできませんか。",
        "そのまえにかいぎがあります。じかんをちょうせいできませんか。",
        "Trước đó có họp. Điều chỉnh giờ được không ạ?"
      ),
      turn(
        chief,
        "なんじならつごうがいいですか。",
        "なんじならつごうがいいですか。",
        "Mấy giờ em tiện?"
      ),
      turn(junior, "さんじならまにあいます。", "さんじならまにあいます。", "Ba giờ thì kịp."),
      turn(
        chief,
        "先方はさんじから会議です。",
        "せんぽうはさんじからかいぎです。",
        "Đối tác họp từ ba giờ."
      ),
      turn(
        junior,
        "では、こちらの会議を早くしますか。",
        "では、こちらのかいぎをはやくしますか。",
        "Vậy họp bên mình sớm hơn nhé?"
      ),
      turn(
        chief,
        "ひるまえならあいています。",
        "ひるまえならあいています。",
        "Trước trưa còn trống."
      ),
      turn(
        junior,
        "じゅういちじにしてもいいですか。",
        "じゅういちじにしてもいいですか。",
        "Chuyển sang mười một giờ được không?"
      ),
      turn(
        chief,
        "はい、いちじかんで終わりましょう。",
        "はい、いちじかんでおわりましょう。",
        "Được, họp trong một giờ nhé."
      ),
      turn(
        junior,
        "では、みんなに連絡します。",
        "では、みんなにれんらくします。",
        "Vậy em báo mọi người."
      )
    ],
    vocabulary: {
      重なる: {
        collocationJa: "時間が重なる",
        collocationVi: "trùng giờ",
        exampleJa: "火曜の面談と会議の時間が重なるかもしれません。",
        exampleVi: "Phỏng vấn và họp thứ ba có thể trùng giờ."
      },
      調整: {
        collocationJa: "日程を調整する",
        collocationVi: "chỉnh lịch",
        exampleJa: "火曜の研修の日程を調整しました。",
        exampleVi: "Tôi đã chỉnh lịch tập huấn thứ ba."
      },
      入れ替える: {
        collocationJa: "順番を入れ替える",
        collocationVi: "đổi thứ tự",
        exampleJa: "火曜の発表の順番を入れ替える案です。",
        exampleVi: "Đề xuất đổi thứ tự thuyết trình thứ ba."
      },
      訪問: {
        collocationJa: "訪問を延期する",
        collocationVi: "hoãn chuyến thăm",
        exampleJa: "火曜の訪問を延期してもいいですか。",
        exampleVi: "Hoãn chuyến thăm thứ ba được không?"
      },
      都合: {
        collocationJa: "都合を聞く",
        collocationVi: "hỏi lịch rảnh",
        exampleJa: "火曜の都合を先方に聞きます。",
        exampleVi: "Tôi hỏi đối tác có rảnh thứ ba không."
      },
      影響: {
        collocationJa: "納期への影響",
        collocationVi: "ảnh hưởng hạn giao",
        exampleJa: "火曜の変更は納期に影響しません。",
        exampleVi: "Thay đổi thứ ba không ảnh hưởng hạn giao."
      }
    },
    grammar: {
      "～ので": {
        structureJa:
          "動詞・い形容詞の普通形＋ので。名詞・な形容詞の現在肯定は「なので」です。先に理由を添えて、次にお願いを伝えます。",
        contrastJa: "会議なので遅れます。／会議があるので遅れます。",
        contrastVi: "Sau danh từ dùng なので, sau động từ dùng ので。",
        pitfallVi: "Tránh nối thẳng 会議 với ので。"
      },
      "～てもらえませんか": {
        structureJa:
          "動詞て形＋もらえませんか。相手に何かをしてほしいとき、都合を聞きながら頼みます。「替える」は「替えて」です。",
        contrastJa: "替えてもらえませんか。／替えましょうか。",
        contrastVi: "Nhờ đổi và đề nghị đổi giúp.",
        pitfallVi: "Không dùng 替えるもらえませんか, cần thể て。"
      }
    },
    productionTasks: [
      {
        promptJa: "配送の時間を相談してください。",
        promptVi: "Xin điều chỉnh giờ giao.",
        modelJa: "配送の時間を調整できませんか。",
        modelVi: "Điều chỉnh giờ giao được không?"
      },
      {
        promptJa: "来客があるので打ち合わせを早めるよう頼んでください。",
        promptVi: "Nhờ họp sớm vì có khách.",
        modelJa: "来客があるので打ち合わせを早めてもらえませんか。",
        modelVi: "Có khách nên họp sớm hơn được không?"
      }
    ]
  },
  "j4-w08-l03": {
    dialogue: [
      turn(
        junior,
        "あさのうけつけですが、おねがいがあります。",
        "あさのうけつけですが、おねがいがあります。",
        "Em muốn nhờ việc trực sáng."
      ),
      turn(
        chief,
        "お客様のところへいくんですね。",
        "おきゃくさまのところへいくんですね。",
        "Em đi gặp khách nhỉ."
      ),
      turn(
        junior,
        "はい。午後といれ替えてもらえませんか。",
        "はい。ごごといれかえてもらえませんか。",
        "Dạ. Đổi với ca chiều được không?"
      ),
      turn(
        chief,
        "私の午後のうけつけとですか。",
        "わたしのごごのうけつけとですか。",
        "Với ca chiều của chị à?"
      ),
      turn(junior, "はい、昼には戻れます。", "はい、ひるにはもどれます。", "Dạ, trưa em về kịp."),
      turn(
        chief,
        "午後は印刷もありますよ。",
        "ごごはいんさつもありますよ。",
        "Chiều còn in nữa đấy."
      ),
      turn(
        junior,
        "うけつけのとなりでできますね。",
        "うけつけのとなりでできますね。",
        "Có thể in cạnh quầy nhỉ."
      ),
      turn(
        chief,
        "ええ、それならこうたいしましょう。",
        "ええ、それならこうたいしましょう。",
        "Ừ, vậy đổi nhé."
      ),
      turn(
        junior,
        "では、朝のメモをおわたしします。",
        "では、あさのメモをおわたしします。",
        "Em gửi chị ghi chú ca sáng."
      ),
      turn(
        chief,
        "午後のぶんは席におきますね。",
        "ごごのぶんはせきにおきますね。",
        "Chị để phần chiều ở chỗ em nhé."
      )
    ],
    vocabulary: {
      重なる: {
        collocationJa: "時間が重なる",
        collocationVi: "trùng giờ",
        exampleJa: "水曜の面談と会議の時間が重なるかもしれません。",
        exampleVi: "Phỏng vấn và họp thứ tư có thể trùng giờ."
      },
      調整: {
        collocationJa: "日程を調整する",
        collocationVi: "chỉnh lịch",
        exampleJa: "水曜の研修の日程を調整しました。",
        exampleVi: "Tôi đã chỉnh lịch tập huấn thứ tư."
      },
      入れ替える: {
        collocationJa: "順番を入れ替える",
        collocationVi: "đổi thứ tự",
        exampleJa: "水曜の発表の順番を入れ替える案です。",
        exampleVi: "Đề xuất đổi thứ tự thuyết trình thứ tư."
      },
      訪問: {
        collocationJa: "訪問を延期する",
        collocationVi: "hoãn chuyến thăm",
        exampleJa: "水曜の訪問を延期してもいいですか。",
        exampleVi: "Hoãn chuyến thăm thứ tư được không?"
      },
      都合: {
        collocationJa: "都合を聞く",
        collocationVi: "hỏi lịch rảnh",
        exampleJa: "水曜の都合を先方に聞きます。",
        exampleVi: "Tôi hỏi đối tác có rảnh thứ tư không."
      },
      影響: {
        collocationJa: "納期への影響",
        collocationVi: "ảnh hưởng hạn giao",
        exampleJa: "水曜の変更は納期に影響しません。",
        exampleVi: "Thay đổi thứ tư không ảnh hưởng hạn giao."
      }
    },
    grammar: {
      "～ので": {
        structureJa:
          "動詞・い形容詞の普通形＋ので。名詞・な形容詞の現在肯定は「なので」です。先に理由を添えて、次にお願いを伝えます。",
        contrastJa: "会議なので遅れます。／会議があるので遅れます。",
        contrastVi: "Sau danh từ dùng なので, sau động từ dùng ので。",
        pitfallVi: "Tránh nối thẳng 会議 với ので。"
      },
      "～てもらえませんか": {
        structureJa:
          "動詞て形＋もらえませんか。相手に何かをしてほしいとき、都合を聞きながら頼みます。「替える」は「替えて」です。",
        contrastJa: "替えてもらえませんか。／替えましょうか。",
        contrastVi: "Nhờ đổi và đề nghị đổi giúp.",
        pitfallVi: "Không dùng 替えるもらえませんか, cần thể て。"
      }
    },
    productionTasks: [
      {
        promptJa: "木曜の当番を金曜と交換してください。",
        promptVi: "Xin đổi ca thứ năm sang thứ sáu.",
        modelJa: "木曜の当番を金曜と入れ替えてもらえませんか。",
        modelVi: "Đổi ca thứ năm với thứ sáu được không?"
      },
      {
        promptJa: "発表順を隣の人と替える許可を求めてください。",
        promptVi: "Xin phép đổi lượt trình bày với người bên cạnh.",
        modelJa: "隣の方と発表順を入れ替えてもいいですか。",
        modelVi: "Đổi lượt với người bên cạnh được không?"
      }
    ]
  },
  "j4-w08-l04": {
    dialogue: [
      turn(
        chief,
        "ほうもんが早くなりました。印刷はどうしますか。",
        "ほうもんがはやくなりました。いんさつはどうしますか。",
        "Đi gặp khách sớm hơn rồi. In sao đây?"
      ),
      turn(
        junior,
        "資料はさきに準備します。",
        "しりょうはさきにじゅんびします。",
        "Em sẽ chuẩn bị tài liệu trước."
      ),
      turn(
        chief,
        "まだ数字がそろっていませんよ。",
        "まだすうじがそろっていませんよ。",
        "Chưa đủ số liệu đâu."
      ),
      turn(
        junior,
        "では、案内だけ印刷します。",
        "では、あんないだけいんさつします。",
        "Vậy em chỉ in tờ giới thiệu."
      ),
      turn(
        chief,
        "数字のページは私がつくりますね。",
        "すうじのページはわたしがつくりますね。",
        "Trang số liệu chị làm nhé."
      ),
      turn(
        junior,
        "いつごろいただけますか。",
        "いつごろいただけますか。",
        "Khoảng bao giờ em nhận được?"
      ),
      turn(
        chief,
        "あすの朝、メールでおくります。",
        "あすのあさ、メールでおくります。",
        "Sáng mai chị gửi thư."
      ),
      turn(
        junior,
        "では、そこだけ朝に印刷します。",
        "では、そこだけあさにいんさつします。",
        "Vậy sáng em chỉ in trang đó."
      ),
      turn(chief, "はやめにこられますか。", "はやめにこられますか。", "Em đến sớm được chứ?"),
      turn(junior, "はい、はちじにきます。", "はい、はちじにきます。", "Dạ, tám giờ em tới.")
    ],
    vocabulary: {
      重なる: {
        collocationJa: "時間が重なる",
        collocationVi: "trùng giờ",
        exampleJa: "木曜の面談と会議の時間が重なるかもしれません。",
        exampleVi: "Phỏng vấn và họp thứ năm có thể trùng giờ."
      },
      調整: {
        collocationJa: "日程を調整する",
        collocationVi: "chỉnh lịch",
        exampleJa: "木曜の研修の日程を調整しました。",
        exampleVi: "Tôi đã chỉnh lịch tập huấn thứ năm."
      },
      入れ替える: {
        collocationJa: "順番を入れ替える",
        collocationVi: "đổi thứ tự",
        exampleJa: "木曜の発表の順番を入れ替える案です。",
        exampleVi: "Đề xuất đổi thứ tự thuyết trình thứ năm."
      },
      訪問: {
        collocationJa: "訪問を延期する",
        collocationVi: "hoãn chuyến thăm",
        exampleJa: "木曜の訪問を延期してもいいですか。",
        exampleVi: "Hoãn chuyến thăm thứ năm được không?"
      },
      都合: {
        collocationJa: "都合を聞く",
        collocationVi: "hỏi lịch rảnh",
        exampleJa: "木曜の都合を先方に聞きます。",
        exampleVi: "Tôi hỏi đối tác có rảnh thứ năm không."
      },
      影響: {
        collocationJa: "納期への影響",
        collocationVi: "ảnh hưởng hạn giao",
        exampleJa: "木曜の変更は納期に影響しません。",
        exampleVi: "Thay đổi thứ năm không ảnh hưởng hạn giao."
      }
    },
    grammar: {
      "～ので": {
        structureJa:
          "動詞・い形容詞の普通形＋ので。名詞・な形容詞の現在肯定は「なので」です。先に理由を添えて、次にお願いを伝えます。",
        contrastJa: "会議なので遅れます。／会議があるので遅れます。",
        contrastVi: "Sau danh từ dùng なので, sau động từ dùng ので。",
        pitfallVi: "Tránh nối thẳng 会議 với ので。"
      },
      "～てもらえませんか": {
        structureJa:
          "動詞て形＋もらえませんか。相手に何かをしてほしいとき、都合を聞きながら頼みます。「替える」は「替えて」です。",
        contrastJa: "替えてもらえませんか。／替えましょうか。",
        contrastVi: "Nhờ đổi và đề nghị đổi giúp.",
        pitfallVi: "Không dùng 替えるもらえませんか, cần thể て。"
      }
    },
    productionTasks: [
      {
        promptJa: "出発前に名札を先に作ると申し出てください。",
        promptVi: "Nhận làm thẻ tên trước khi đi.",
        modelJa: "名札は私が先に作ります。",
        modelVi: "Em làm thẻ tên trước."
      },
      {
        promptJa: "会場の準備と機材の確認の順を伝えてください。",
        promptVi: "Nêu thứ tự chuẩn bị phòng và kiểm máy.",
        modelJa: "会場を先に準備して、機材は後で確認します。",
        modelVi: "Em chuẩn bị phòng trước, kiểm máy sau."
      }
    ]
  },
  "j4-w08-l05": {
    dialogue: [
      turn(
        junior,
        "主任、先方からおへんじがありました。",
        "しゅにん、せんぽうからおへんじがありました。",
        "Chị ơi, đối tác trả lời rồi."
      ),
      turn(
        chief,
        "あしたの午後でいいそうですか。",
        "あしたのごごでいいそうですか。",
        "Họ đồng ý chiều mai chứ?"
      ),
      turn(
        junior,
        "はい、さんじです。へんこうごのよていを共有します。",
        "はい、さんじです。へんこうごのよていをきょうゆうします。",
        "Dạ, ba giờ. Em sẽ chia sẻ lịch mới."
      ),
      turn(chief, "だれにしらせますか。", "だれにしらせますか。", "Em báo cho ai?"),
      turn(
        junior,
        "営業部とうけつけです。",
        "えいぎょうぶとうけつけです。",
        "Phòng kinh doanh và lễ tân."
      ),
      turn(
        chief,
        "くるまの担当にもおねがいします。",
        "くるまのたんとうにもおねがいします。",
        "Nhớ báo cả người lo xe."
      ),
      turn(
        junior,
        "では、しゅっぱつの時間もかきます。",
        "では、しゅっぱつのじかんもかきます。",
        "Em ghi cả giờ khởi hành."
      ),
      turn(chief, "にじでよかったですね。", "にじでよかったですね。", "Hai giờ đúng không?"),
      turn(
        junior,
        "はい、にじに会社をでます。",
        "はい、にじにかいしゃをでます。",
        "Dạ, hai giờ rời công ty."
      ),
      turn(
        chief,
        "では、私もその時間にいきます。",
        "では、わたしもそのじかんにいきます。",
        "Vậy chị cũng tới lúc đó."
      )
    ],
    vocabulary: {
      重なる: {
        collocationJa: "時間が重なる",
        collocationVi: "trùng giờ",
        exampleJa: "金曜の面談と会議の時間が重なるかもしれません。",
        exampleVi: "Phỏng vấn và họp thứ sáu có thể trùng giờ."
      },
      調整: {
        collocationJa: "日程を調整する",
        collocationVi: "chỉnh lịch",
        exampleJa: "金曜の研修の日程を調整しました。",
        exampleVi: "Tôi đã chỉnh lịch tập huấn thứ sáu."
      },
      入れ替える: {
        collocationJa: "順番を入れ替える",
        collocationVi: "đổi thứ tự",
        exampleJa: "金曜の発表の順番を入れ替える案です。",
        exampleVi: "Đề xuất đổi thứ tự thuyết trình thứ sáu."
      },
      訪問: {
        collocationJa: "訪問を延期する",
        collocationVi: "hoãn chuyến thăm",
        exampleJa: "金曜の訪問を延期してもいいですか。",
        exampleVi: "Hoãn chuyến thăm thứ sáu được không?"
      },
      都合: {
        collocationJa: "都合を聞く",
        collocationVi: "hỏi lịch rảnh",
        exampleJa: "金曜の都合を先方に聞きます。",
        exampleVi: "Tôi hỏi đối tác có rảnh thứ sáu không."
      },
      影響: {
        collocationJa: "納期への影響",
        collocationVi: "ảnh hưởng hạn giao",
        exampleJa: "金曜の変更は納期に影響しません。",
        exampleVi: "Thay đổi thứ sáu không ảnh hưởng hạn giao."
      }
    },
    grammar: {
      "～ので": {
        structureJa:
          "動詞・い形容詞の普通形＋ので。名詞・な形容詞の現在肯定は「なので」です。先に理由を添えて、次にお願いを伝えます。",
        contrastJa: "会議なので遅れます。／会議があるので遅れます。",
        contrastVi: "Sau danh từ dùng なので, sau động từ dùng ので。",
        pitfallVi: "Tránh nối thẳng 会議 với ので。"
      },
      "～てもらえませんか": {
        structureJa:
          "動詞て形＋もらえませんか。相手に何かをしてほしいとき、都合を聞きながら頼みます。「替える」は「替えて」です。",
        contrastJa: "替えてもらえませんか。／替えましょうか。",
        contrastVi: "Nhờ đổi và đề nghị đổi giúp.",
        pitfallVi: "Không dùng 替えるもらえませんか, cần thể て。"
      }
    },
    productionTasks: [
      {
        promptJa: "変更した会場を全員に知らせると伝えてください。",
        promptVi: "Hứa báo địa điểm mới cho cả nhóm.",
        modelJa: "変更後の会場を全員に知らせます。",
        modelVi: "Em báo cả nhóm địa điểm mới."
      },
      {
        promptJa: "決定後に新しい当番表を配ると伝えてください。",
        promptVi: "Hứa gửi lịch trực mới sau khi chốt.",
        modelJa: "決まったら新しい当番表を共有します。",
        modelVi: "Chốt xong em chia sẻ lịch trực mới."
      }
    ]
  },
  "j4-w08-review": {
    dialogue: [
      turn(
        chief,
        "あしたのほうもん、ごぜんにできませんか。",
        "あしたのほうもん、ごぜんにできませんか。",
        "Mai đi gặp khách buổi sáng được không?"
      ),
      turn(
        junior,
        "そうすると会議と重なります。",
        "そうするとかいぎとかさなります。",
        "Thế thì trùng họp."
      ),
      turn(
        chief,
        "会議は午後でもいいですよ。",
        "かいぎはごごでもいいですよ。",
        "Họp chiều cũng được."
      ),
      turn(
        junior,
        "では、ほうもんと会議をいれ替えてもらえませんか。",
        "では、ほうもんとかいぎをいれかえてもらえませんか。",
        "Vậy đổi giờ gặp khách với họp nhé?"
      ),
      turn(
        chief,
        "はい、資料はだいじょうぶですか。",
        "はい、しりょうはだいじょうぶですか。",
        "Ừ, tài liệu ổn chứ?"
      ),
      turn(
        junior,
        "きょう私がさきにつくります。",
        "きょうわたしがさきにつくります。",
        "Hôm nay em làm trước."
      ),
      turn(
        chief,
        "時間がなければ私が印刷しますよ。",
        "じかんがなければわたしがいんさつしますよ。",
        "Thiếu thời gian chị in cho."
      ),
      turn(
        junior,
        "それなら印刷をおねがいします。",
        "それならいんさつをおねがいします。",
        "Vậy nhờ chị in ạ."
      ),
      turn(
        chief,
        "では、よていの変更をしらせてください。",
        "では、よていのへんこうをしらせてください。",
        "Vậy báo thay đổi lịch nhé."
      ),
      turn(
        junior,
        "はい、会議のメンバーに共有します。",
        "はい、かいぎのメンバーにきょうゆうします。",
        "Dạ, em chia sẻ với nhóm họp."
      )
    ],
    vocabulary: {
      重なる: {
        collocationJa: "時間が重なる",
        collocationVi: "trùng giờ",
        exampleJa: "来週初めの面談と会議の時間が重なるかもしれません。",
        exampleVi: "Phỏng vấn và họp đầu tuần sau có thể trùng giờ."
      },
      調整: {
        collocationJa: "日程を調整する",
        collocationVi: "chỉnh lịch",
        exampleJa: "来週初めの研修の日程を調整しました。",
        exampleVi: "Tôi đã chỉnh lịch tập huấn đầu tuần sau."
      },
      入れ替える: {
        collocationJa: "順番を入れ替える",
        collocationVi: "đổi thứ tự",
        exampleJa: "来週初めの発表の順番を入れ替える案です。",
        exampleVi: "Đề xuất đổi thứ tự thuyết trình đầu tuần sau."
      },
      訪問: {
        collocationJa: "訪問を延期する",
        collocationVi: "hoãn chuyến thăm",
        exampleJa: "来週初めの訪問を延期してもいいですか。",
        exampleVi: "Hoãn chuyến thăm đầu tuần sau được không?"
      },
      都合: {
        collocationJa: "都合を聞く",
        collocationVi: "hỏi lịch rảnh",
        exampleJa: "来週初めの都合を先方に聞きます。",
        exampleVi: "Tôi hỏi đối tác có rảnh đầu tuần sau không."
      },
      影響: {
        collocationJa: "納期への影響",
        collocationVi: "ảnh hưởng hạn giao",
        exampleJa: "来週初めの変更は納期に影響しません。",
        exampleVi: "Thay đổi đầu tuần sau không ảnh hưởng hạn giao."
      }
    },
    grammar: {
      "～ので": {
        structureJa:
          "動詞・い形容詞の普通形＋ので。名詞・な形容詞の現在肯定は「なので」です。先に理由を添えて、次にお願いを伝えます。",
        contrastJa: "会議なので遅れます。／会議があるので遅れます。",
        contrastVi: "Sau danh từ dùng なので, sau động từ dùng ので。",
        pitfallVi: "Tránh nối thẳng 会議 với ので。"
      },
      "～てもらえませんか": {
        structureJa:
          "動詞て形＋もらえませんか。相手に何かをしてほしいとき、都合を聞きながら頼みます。「替える」は「替えて」です。",
        contrastJa: "替えてもらえませんか。／替えましょうか。",
        contrastVi: "Nhờ đổi và đề nghị đổi giúp.",
        pitfallVi: "Không dùng 替えるもらえませんか, cần thể て。"
      }
    },
    productionTasks: [
      {
        promptJa: "重なった研修の時間を変えるよう頼んでください。",
        promptVi: "Xin đổi giờ tập huấn bị trùng.",
        modelJa: "訪問と重なったので研修の時間を調整できませんか。",
        modelVi: "Trùng gặp khách nên đổi giờ tập huấn được không?"
      },
      {
        promptJa: "先に用意する物と後で送る物を伝えてください。",
        promptVi: "Nêu thứ chuẩn bị trước và gửi sau.",
        modelJa: "地図は先に用意し、時刻表は後で送ります。",
        modelVi: "Em chuẩn bị bản đồ trước, gửi lịch tàu sau."
      }
    ]
  },
  "j4-w08-checkpoint": {
    dialogue: [
      turn(
        junior,
        "主任、あしたのくるまが使えません。",
        "しゅにん、あしたのくるまがつかえません。",
        "Chị ơi, mai không dùng xe được."
      ),
      turn(
        chief,
        "ほかの部署と重なりましたか。",
        "ほかのぶしょとかさなりましたか。",
        "Trùng phòng khác à?"
      ),
      turn(
        junior,
        "はい、朝だけです。午後にかえられませんか。",
        "はい、あさだけです。ごごにかえられませんか。",
        "Dạ, chỉ buổi sáng. Đổi sang chiều được không?"
      ),
      turn(
        chief,
        "先方は朝しかあいていません。",
        "せんぽうはあさしかあいていません。",
        "Khách chỉ rảnh buổi sáng."
      ),
      turn(junior, "では、でんしゃでいきます。", "では、でんしゃでいきます。", "Vậy em đi tàu."),
      turn(
        chief,
        "それだと資料がおもいですよ。",
        "それだとしりょうがおもいですよ。",
        "Thế thì tài liệu nặng đấy."
      ),
      turn(
        junior,
        "さきにメールでおくってもいいですか。",
        "さきにメールでおくってもいいですか。",
        "Em gửi thư trước được không?"
      ),
      turn(
        chief,
        "はい、かみはひとつだけもっていきましょう。",
        "はい、かみはひとつだけもっていきましょう。",
        "Ừ, mang một bản giấy thôi."
      ),
      turn(
        junior,
        "では、でんしゃの時間をしらべて共有します。",
        "では、でんしゃのじかんをしらべてきょうゆうします。",
        "Em tra giờ tàu rồi báo."
      ),
      turn(chief, "はい、えきであいましょう。", "はい、えきであいましょう。", "Ừ, gặp ở ga nhé.")
    ],
    vocabulary: {
      重なる: {
        collocationJa: "時間が重なる",
        collocationVi: "trùng giờ",
        exampleJa: "月末の面談と会議の時間が重なるかもしれません。",
        exampleVi: "Phỏng vấn và họp cuối tháng có thể trùng giờ."
      },
      調整: {
        collocationJa: "日程を調整する",
        collocationVi: "chỉnh lịch",
        exampleJa: "月末の研修の日程を調整しました。",
        exampleVi: "Tôi đã chỉnh lịch tập huấn cuối tháng."
      },
      入れ替える: {
        collocationJa: "順番を入れ替える",
        collocationVi: "đổi thứ tự",
        exampleJa: "月末の発表の順番を入れ替える案です。",
        exampleVi: "Đề xuất đổi thứ tự thuyết trình cuối tháng."
      },
      訪問: {
        collocationJa: "訪問を延期する",
        collocationVi: "hoãn chuyến thăm",
        exampleJa: "月末の訪問を延期してもいいですか。",
        exampleVi: "Hoãn chuyến thăm cuối tháng được không?"
      },
      都合: {
        collocationJa: "都合を聞く",
        collocationVi: "hỏi lịch rảnh",
        exampleJa: "月末の都合を先方に聞きます。",
        exampleVi: "Tôi hỏi đối tác có rảnh cuối tháng không."
      },
      影響: {
        collocationJa: "納期への影響",
        collocationVi: "ảnh hưởng hạn giao",
        exampleJa: "月末の変更は納期に影響しません。",
        exampleVi: "Thay đổi cuối tháng không ảnh hưởng hạn giao."
      }
    },
    grammar: {
      "～ので": {
        structureJa:
          "動詞・い形容詞の普通形＋ので。名詞・な形容詞の現在肯定は「なので」です。先に理由を添えて、次にお願いを伝えます。",
        contrastJa: "会議なので遅れます。／会議があるので遅れます。",
        contrastVi: "Sau danh từ dùng なので, sau động từ dùng ので。",
        pitfallVi: "Tránh nối thẳng 会議 với ので。"
      },
      "～てもらえませんか": {
        structureJa:
          "動詞て形＋もらえませんか。相手に何かをしてほしいとき、都合を聞きながら頼みます。「替える」は「替えて」です。",
        contrastJa: "替えてもらえませんか。／替えましょうか。",
        contrastVi: "Nhờ đổi và đề nghị đổi giúp.",
        pitfallVi: "Không dùng 替えるもらえませんか, cần thể て。"
      }
    },
    productionTasks: [
      {
        promptJa: "車が使えないので集合場所の変更を頼んでください。",
        promptVi: "Xin đổi điểm hẹn vì không có xe.",
        modelJa: "車が使えないので集合場所を駅に変えてもらえませんか。",
        modelVi: "Không có xe nên đổi điểm hẹn sang ga nhé?"
      },
      {
        promptJa: "予定変更が期限に響かない理由を述べてください。",
        promptVi: "Giải thích vì sao đổi lịch không ảnh hưởng hạn.",
        modelJa: "資料は先に送るので、変更しても期限に間に合います。",
        modelVi: "Em gửi tài liệu trước nên đổi lịch vẫn kịp."
      }
    ]
  }
};
