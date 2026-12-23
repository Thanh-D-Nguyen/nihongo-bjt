import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";
const junior: PilotSpeaker = { speakerJa: "若手社員", speakerVi: "Nhân viên trẻ", voice: "male" };
const chief: PilotSpeaker = { speakerJa: "主任", speakerVi: "Trưởng nhóm", voice: "female" };
export const J4_W01: Readonly<Record<string, PilotLesson>> = {
  "j4-w01-l02": {
    dialogue: [
      turn(
        chief,
        "ホアンさん、うけつけをおねがいできますか。",
        "ホアンさん、うけつけをおねがいできますか。",
        "Hoàng trực lễ tân được không?"
      ),
      turn(
        junior,
        "はい、店でせっきゃくをしたことがあります。",
        "はい、みせでせっきゃくをしたことがあります。",
        "Dạ, em từng tiếp khách ở cửa hàng."
      ),
      turn(chief, "どんな店ですか。", "どんなみせですか。", "Cửa hàng gì thế?"),
      turn(junior, "くつの店です。", "くつのみせです。", "Cửa hàng giày ạ."),
      turn(
        chief,
        "お客様の案内もしましたか。",
        "おきゃくさまのあんないもしましたか。",
        "Em có dẫn khách không?"
      ),
      turn(
        junior,
        "はい、席までご案内しました。",
        "はい、せきまでごあんないしました。",
        "Dạ, em dẫn khách đến ghế."
      ),
      turn(
        chief,
        "では、今日も席までおねがいします。",
        "では、きょうもせきまでおねがいします。",
        "Vậy hôm nay cũng dẫn khách đến chỗ nhé."
      ),
      turn(junior, "この席でいいですか。", "このせきでいいですか。", "Ghế này được không chị?"),
      turn(chief, "ええ、まどのそばです。", "ええ、まどのそばです。", "Ừ, bên cửa sổ."),
      turn(
        junior,
        "では、ここでおまちします。",
        "では、ここでおまちします。",
        "Vậy em đợi ở đây ạ."
      )
    ],
    vocabulary: {
      配属: {
        collocationJa: "配属先",
        collocationVi: "nơi nhận việc",
        exampleJa: "配属先は受付です。",
        exampleVi: "Nơi tôi về là quầy lễ tân."
      },
      経験: {
        collocationJa: "経験を生かす",
        collocationVi: "vận dụng kinh nghiệm",
        exampleJa: "受付で接客の経験を生かします。",
        exampleVi: "Tôi vận dụng kinh nghiệm tiếp khách ở quầy lễ tân."
      },
      担当: {
        collocationJa: "担当を決める",
        collocationVi: "phân công",
        exampleJa: "受付の担当を二人決めます。",
        exampleVi: "Chọn hai người phụ trách quầy lễ tân."
      },
      業務: {
        collocationJa: "業務を学ぶ",
        collocationVi: "học việc",
        exampleJa: "受付の業務を朝から学びます。",
        exampleVi: "Tôi học việc ở quầy lễ tân từ sáng."
      },
      指導: {
        collocationJa: "指導をお願いする",
        collocationVi: "nhờ hướng dẫn",
        exampleJa: "受付では誰に指導をお願いできますか。",
        exampleVi: "Ở quầy lễ tân tôi có thể nhờ ai hướng dẫn?"
      },
      慣れる: {
        collocationJa: "環境に慣れる",
        collocationVi: "quen môi trường",
        exampleJa: "受付の環境に慣れるまで先輩と組みます。",
        exampleVi: "Tôi làm cùng đàn anh đến khi quen môi trường ở quầy lễ tân."
      }
    },
    grammar: {
      "～たことがあります": {
        structureJa:
          "動詞た形＋ことがあります。過去の経験を一つ取り上げます。時を限定して報告するなら「昨日、受付に立ちました」。経験を聞くなら「受付に立ったことがありますか」。",
        contrastJa: "案内したことがあります。／案内することがあります。",
        contrastVi: "Đã từng dẫn khách và đôi khi dẫn khách.",
        pitfallVi: "Kể kinh nghiệm dùng した, tránh する。"
      },
      "～ことになりました": {
        structureJa:
          "動詞辞書形＋ことになりました。決まった役割を伝えます。否定は「今月は受付に立たないことになりました」のように、動詞をない形にします。",
        contrastJa: "受付に立つことになりました。／受付に立つことにしました。",
        contrastVi: "Được phân công và tự quyết định.",
        pitfallVi: "Tránh にしました khi cấp trên phân công."
      }
    },
    productionTasks: [
      {
        promptJa: "ホテルの面接で受付の経験を伝えてください。",
        promptVi: "Phỏng vấn ở khách sạn, kể kinh nghiệm lễ tân.",
        modelJa: "旅館で受付をしたことがあります。",
        modelVi: "Tôi từng trực lễ tân ở nhà trọ Nhật."
      },
      {
        promptJa: "展示会で外国のお客様を案内した経験をはなしてください。",
        promptVi: "Kể lần dẫn khách nước ngoài ở triển lãm.",
        modelJa: "展示会で外国のお客様をご案内したことがあります。",
        modelVi: "Tôi từng dẫn khách nước ngoài ở triển lãm."
      }
    ]
  },
  "j4-w01-l03": {
    dialogue: [
      turn(
        junior,
        "主任、朝のとうばんはなにをしますか。",
        "しゅにん、あさのとうばんはなにをしますか。",
        "Chị ơi, ca sáng làm gì ạ?"
      ),
      turn(
        chief,
        "まず、うけつけのメモを見ます。",
        "まず、うけつけのメモをみます。",
        "Trước hết xem ghi chú lễ tân."
      ),
      turn(junior, "それから電話をしますか。", "それからでんわをしますか。", "Rồi gọi điện ạ?"),
      turn(
        chief,
        "いいえ、名前を一覧にします。",
        "いいえ、なまえをいちらんにします。",
        "Không, lập danh sách tên."
      ),
      turn(
        junior,
        "では、私がこの業務を担当します。",
        "では、わたしがこのぎょうむをたんとうします。",
        "Vậy em phụ trách việc này."
      ),
      turn(chief, "電話は私がしますね。", "でんわはわたしがしますね。", "Chị sẽ gọi điện nhé."),
      turn(
        junior,
        "一覧はいつまでですか。",
        "いちらんはいつまでですか。",
        "Khi nào cần danh sách ạ?"
      ),
      turn(chief, "昼までにおねがいします。", "ひるまでにおねがいします。", "Trước trưa nhé."),
      turn(
        junior,
        "できたら主任に見せます。",
        "できたらしゅにんにみせます。",
        "Xong em đưa chị xem."
      ),
      turn(
        chief,
        "はい、一緒に確認しましょう。",
        "はい、いっしょにかくにんしましょう。",
        "Ừ, cùng kiểm tra nhé."
      )
    ],
    vocabulary: {
      配属: {
        collocationJa: "配属先",
        collocationVi: "nơi nhận việc",
        exampleJa: "配属先は販売課です。",
        exampleVi: "Nơi tôi về là tổ bán hàng."
      },
      経験: {
        collocationJa: "経験を生かす",
        collocationVi: "vận dụng kinh nghiệm",
        exampleJa: "販売課で接客の経験を生かします。",
        exampleVi: "Tôi vận dụng kinh nghiệm tiếp khách ở tổ bán hàng."
      },
      担当: {
        collocationJa: "担当を決める",
        collocationVi: "phân công",
        exampleJa: "販売課の担当を二人決めます。",
        exampleVi: "Chọn hai người phụ trách tổ bán hàng."
      },
      業務: {
        collocationJa: "業務を学ぶ",
        collocationVi: "học việc",
        exampleJa: "販売課の業務を朝から学びます。",
        exampleVi: "Tôi học việc ở tổ bán hàng từ sáng."
      },
      指導: {
        collocationJa: "指導をお願いする",
        collocationVi: "nhờ hướng dẫn",
        exampleJa: "販売課では誰に指導をお願いできますか。",
        exampleVi: "Ở tổ bán hàng tôi có thể nhờ ai hướng dẫn?"
      },
      慣れる: {
        collocationJa: "環境に慣れる",
        collocationVi: "quen môi trường",
        exampleJa: "販売課の環境に慣れるまで先輩と組みます。",
        exampleVi: "Tôi làm cùng đàn anh đến khi quen môi trường ở tổ bán hàng."
      }
    },
    grammar: {
      "～たことがあります": {
        structureJa:
          "動詞た形＋ことがあります。過去の経験を一つ取り上げます。時を限定して報告するなら「昨日、受付に立ちました」。経験を聞くなら「受付に立ったことがありますか」。",
        contrastJa: "案内したことがあります。／案内することがあります。",
        contrastVi: "Đã từng dẫn khách và đôi khi dẫn khách.",
        pitfallVi: "Kể kinh nghiệm dùng した, tránh する。"
      },
      "～ことになりました": {
        structureJa:
          "動詞辞書形＋ことになりました。決まった役割を伝えます。否定は「今月は受付に立たないことになりました」のように、動詞をない形にします。",
        contrastJa: "受付に立つことになりました。／受付に立つことにしました。",
        contrastVi: "Được phân công và tự quyết định.",
        pitfallVi: "Tránh にしました khi cấp trên phân công."
      }
    },
    productionTasks: [
      {
        promptJa: "倉庫で検品を引き受けてください。",
        promptVi: "Nhận kiểm hàng ở kho.",
        modelJa: "私が検品を担当します。",
        modelVi: "Tôi phụ trách kiểm hàng."
      },
      {
        promptJa: "研修で出席を取る役を申し出てください。",
        promptVi: "Nhận điểm danh ở buổi tập huấn.",
        modelJa: "出席の確認は私が担当します。",
        modelVi: "Tôi phụ trách điểm danh."
      }
    ]
  },
  "j4-w01-l04": {
    dialogue: [
      turn(
        junior,
        "この名前はどう読みますか。",
        "このなまえはどうよみますか。",
        "Tên này đọc sao ạ?"
      ),
      turn(
        chief,
        "さとうです。私と同じです。",
        "さとうです。わたしとおなじです。",
        "Sato, giống chị."
      ),
      turn(junior, "こちらもさとうですか。", "こちらもさとうですか。", "Bên này cũng là Sato ạ?"),
      turn(chief, "こちらはさどうさんです。", "こちらはさどうさんです。", "Đây là anh Sado."),
      turn(junior, "よくにていますね。", "よくにていますね。", "Giống nhau quá nhỉ."),
      turn(
        chief,
        "ええ、まようときは聞いてください。",
        "ええ、まようときはきいてください。",
        "Ừ, phân vân thì cứ hỏi."
      ),
      turn(
        junior,
        "はい、わからないときは伺います。",
        "はい、わからないときはうかがいます。",
        "Dạ, chưa rõ em sẽ hỏi chị."
      ),
      turn(
        chief,
        "よみかたもかきましょうか。",
        "よみかたもかきましょうか。",
        "Chị ghi cả cách đọc nhé?"
      ),
      turn(
        junior,
        "はい、名前の上におねがいします。",
        "はい、なまえのうえにおねがいします。",
        "Dạ, ngay trên tên giúp em."
      ),
      turn(chief, "では、ここにかきますね。", "では、ここにかきますね。", "Chị ghi vào đây nhé.")
    ],
    vocabulary: {
      配属: {
        collocationJa: "配属先",
        collocationVi: "nơi nhận việc",
        exampleJa: "配属先は総務課です。",
        exampleVi: "Nơi tôi về là tổ hành chính."
      },
      経験: {
        collocationJa: "経験を生かす",
        collocationVi: "vận dụng kinh nghiệm",
        exampleJa: "総務課で接客の経験を生かします。",
        exampleVi: "Tôi vận dụng kinh nghiệm tiếp khách ở tổ hành chính."
      },
      担当: {
        collocationJa: "担当を決める",
        collocationVi: "phân công",
        exampleJa: "総務課の担当を二人決めます。",
        exampleVi: "Chọn hai người phụ trách tổ hành chính."
      },
      業務: {
        collocationJa: "業務を学ぶ",
        collocationVi: "học việc",
        exampleJa: "総務課の業務を朝から学びます。",
        exampleVi: "Tôi học việc ở tổ hành chính từ sáng."
      },
      指導: {
        collocationJa: "指導をお願いする",
        collocationVi: "nhờ hướng dẫn",
        exampleJa: "総務課では誰に指導をお願いできますか。",
        exampleVi: "Ở tổ hành chính tôi có thể nhờ ai hướng dẫn?"
      },
      慣れる: {
        collocationJa: "環境に慣れる",
        collocationVi: "quen môi trường",
        exampleJa: "総務課の環境に慣れるまで先輩と組みます。",
        exampleVi: "Tôi làm cùng đàn anh đến khi quen môi trường ở tổ hành chính."
      }
    },
    grammar: {
      "～たことがあります": {
        structureJa:
          "動詞た形＋ことがあります。過去の経験を一つ取り上げます。時を限定して報告するなら「昨日、受付に立ちました」。経験を聞くなら「受付に立ったことがありますか」。",
        contrastJa: "案内したことがあります。／案内することがあります。",
        contrastVi: "Đã từng dẫn khách và đôi khi dẫn khách.",
        pitfallVi: "Kể kinh nghiệm dùng した, tránh する。"
      },
      "～ことになりました": {
        structureJa:
          "動詞辞書形＋ことになりました。決まった役割を伝えます。否定は「今月は受付に立たないことになりました」のように、動詞をない形にします。",
        contrastJa: "受付に立つことになりました。／受付に立つことにしました。",
        contrastVi: "Được phân công và tự quyết định.",
        pitfallVi: "Tránh にしました khi cấp trên phân công."
      }
    },
    productionTasks: [
      {
        promptJa: "機械の操作で迷ったらどうするか先輩に伝えてください。",
        promptVi: "Nói với đàn anh khi lúng túng dùng máy bạn sẽ làm gì.",
        modelJa: "操作がわからないときは先輩に伺います。",
        modelVi: "Chưa rõ thao tác em sẽ hỏi anh."
      },
      {
        promptJa: "値段が読めないときの対応を店長に伝えてください。",
        promptVi: "Nói với quản lý cách xử lý khi không đọc được giá.",
        modelJa: "値段が読めないときは店長に伺います。",
        modelVi: "Không đọc được giá em sẽ hỏi quản lý."
      }
    ]
  },
  "j4-w01-l05": {
    dialogue: [
      turn(chief, "もうひるやすみですよ。", "もうひるやすみですよ。", "Đến giờ nghỉ trưa rồi đấy."),
      turn(
        junior,
        "あとすこしだけ練習してもいいですか。",
        "あとすこしだけれんしゅうしてもいいですか。",
        "Cho em tập thêm chút nhé?"
      ),
      turn(chief, "電話の練習ですか。", "でんわのれんしゅうですか。", "Tập nghe điện thoại à?"),
      turn(
        junior,
        "はい。早く仕事に慣れたいです。",
        "はい。はやくしごとになれたいです。",
        "Dạ. Em muốn sớm quen việc."
      ),
      turn(chief, "どこがむずかしいですか。", "どこがむずかしいですか。", "Chỗ nào khó em?"),
      turn(
        junior,
        "会社の名前がよく聞こえません。",
        "かいしゃのなまえがよくきこえません。",
        "Em nghe không rõ tên công ty."
      ),
      turn(
        chief,
        "もう一度おねがいします、といってみてください。",
        "もういちどおねがいします、といってみてください。",
        "Thử nói xin nhắc lại xem."
      ),
      turn(
        junior,
        "もう一度おねがいします。",
        "もういちどおねがいします。",
        "Xin nhắc lại giúp tôi."
      ),
      turn(
        chief,
        "いいですね。つづきはひるやすみのあとにしましょう。",
        "いいですね。つづきはひるやすみのあとにしましょう。",
        "Tốt rồi. Nghỉ xong tập tiếp nhé."
      ),
      turn(
        junior,
        "はい、あとでまたおねがいします。",
        "はい、あとでまたおねがいします。",
        "Dạ, lát nữa nhờ chị tiếp ạ."
      )
    ],
    vocabulary: {
      配属: {
        collocationJa: "配属先",
        collocationVi: "nơi nhận việc",
        exampleJa: "配属先は広報課です。",
        exampleVi: "Nơi tôi về là tổ truyền thông."
      },
      経験: {
        collocationJa: "経験を生かす",
        collocationVi: "vận dụng kinh nghiệm",
        exampleJa: "広報課で接客の経験を生かします。",
        exampleVi: "Tôi vận dụng kinh nghiệm tiếp khách ở tổ truyền thông."
      },
      担当: {
        collocationJa: "担当を決める",
        collocationVi: "phân công",
        exampleJa: "広報課の担当を二人決めます。",
        exampleVi: "Chọn hai người phụ trách tổ truyền thông."
      },
      業務: {
        collocationJa: "業務を学ぶ",
        collocationVi: "học việc",
        exampleJa: "広報課の業務を朝から学びます。",
        exampleVi: "Tôi học việc ở tổ truyền thông từ sáng."
      },
      指導: {
        collocationJa: "指導をお願いする",
        collocationVi: "nhờ hướng dẫn",
        exampleJa: "広報課では誰に指導をお願いできますか。",
        exampleVi: "Ở tổ truyền thông tôi có thể nhờ ai hướng dẫn?"
      },
      慣れる: {
        collocationJa: "環境に慣れる",
        collocationVi: "quen môi trường",
        exampleJa: "広報課の環境に慣れるまで先輩と組みます。",
        exampleVi: "Tôi làm cùng đàn anh đến khi quen môi trường ở tổ truyền thông."
      }
    },
    grammar: {
      "～たことがあります": {
        structureJa:
          "動詞た形＋ことがあります。過去の経験を一つ取り上げます。時を限定して報告するなら「昨日、受付に立ちました」。経験を聞くなら「受付に立ったことがありますか」。",
        contrastJa: "案内したことがあります。／案内することがあります。",
        contrastVi: "Đã từng dẫn khách và đôi khi dẫn khách.",
        pitfallVi: "Kể kinh nghiệm dùng した, tránh する。"
      },
      "～ことになりました": {
        structureJa:
          "動詞辞書形＋ことになりました。決まった役割を伝えます。否定は「今月は受付に立たないことになりました」のように、動詞をない形にします。",
        contrastJa: "受付に立つことになりました。／受付に立つことにしました。",
        contrastVi: "Được phân công và tự quyết định.",
        pitfallVi: "Tránh にしました khi cấp trên phân công."
      }
    },
    productionTasks: [
      {
        promptJa: "工場の初日に目標を伝えてください。",
        promptVi: "Nêu mục tiêu ngày đầu ở xưởng.",
        modelJa: "早く機械の操作に慣れたいです。",
        modelVi: "Em muốn sớm quen vận hành máy."
      },
      {
        promptJa: "夜勤を始めます。希望をはなしてください。",
        promptVi: "Nói mong muốn khi bắt đầu ca đêm.",
        modelJa: "早く夜の仕事に慣れたいです。",
        modelVi: "Em muốn sớm quen việc ban đêm."
      }
    ]
  },
  "j4-w01-review": {
    dialogue: [
      turn(
        junior,
        "主任、あいさつの練習をおねがいします。",
        "しゅにん、あいさつのれんしゅうをおねがいします。",
        "Chị tập chào hỏi với em nhé."
      ),
      turn(
        chief,
        "では、みんなの前だとおもってどうぞ。",
        "では、みんなのまえだとおもってどうぞ。",
        "Coi như đang trước cả nhóm nhé."
      ),
      turn(
        junior,
        "営業部に配属されたホアンです。",
        "えいぎょうぶにはいぞくされたホアンです。",
        "Tôi là Hoàng, mới về phòng kinh doanh."
      ),
      turn(
        chief,
        "経験もすこしはなしてください。",
        "けいけんもすこしはなしてください。",
        "Kể thêm chút kinh nghiệm đi."
      ),
      turn(
        junior,
        "店でお客様を案内したことがあります。",
        "みせでおきゃくさまをあんないしたことがあります。",
        "Tôi từng dẫn khách ở cửa hàng."
      ),
      turn(
        chief,
        "ここでの役割はどうですか。",
        "ここでのやくわりはどうですか。",
        "Còn vai trò ở đây?"
      ),
      turn(
        junior,
        "朝のうけつけを担当します。",
        "あさのうけつけをたんとうします。",
        "Tôi phụ trách lễ tân buổi sáng."
      ),
      turn(
        chief,
        "さいごに、ひとことどうぞ。",
        "さいごに、ひとことどうぞ。",
        "Nói một câu kết nhé."
      ),
      turn(
        junior,
        "早く慣れたいので、まよったらすぐ伺います。",
        "はやくなれたいので、まよったらすぐうかがいます。",
        "Tôi muốn sớm quen nên sẽ hỏi ngay khi phân vân."
      ),
      turn(
        chief,
        "ええ、それなら安心です。",
        "ええ、それならあんしんです。",
        "Ừ, vậy thì yên tâm rồi."
      )
    ],
    vocabulary: {
      配属: {
        collocationJa: "配属先",
        collocationVi: "nơi nhận việc",
        exampleJa: "配属先は輸出課です。",
        exampleVi: "Nơi tôi về là tổ xuất khẩu."
      },
      経験: {
        collocationJa: "経験を生かす",
        collocationVi: "vận dụng kinh nghiệm",
        exampleJa: "輸出課で接客の経験を生かします。",
        exampleVi: "Tôi vận dụng kinh nghiệm tiếp khách ở tổ xuất khẩu."
      },
      担当: {
        collocationJa: "担当を決める",
        collocationVi: "phân công",
        exampleJa: "輸出課の担当を二人決めます。",
        exampleVi: "Chọn hai người phụ trách tổ xuất khẩu."
      },
      業務: {
        collocationJa: "業務を学ぶ",
        collocationVi: "học việc",
        exampleJa: "輸出課の業務を朝から学びます。",
        exampleVi: "Tôi học việc ở tổ xuất khẩu từ sáng."
      },
      指導: {
        collocationJa: "指導をお願いする",
        collocationVi: "nhờ hướng dẫn",
        exampleJa: "輸出課では誰に指導をお願いできますか。",
        exampleVi: "Ở tổ xuất khẩu tôi có thể nhờ ai hướng dẫn?"
      },
      慣れる: {
        collocationJa: "環境に慣れる",
        collocationVi: "quen môi trường",
        exampleJa: "輸出課の環境に慣れるまで先輩と組みます。",
        exampleVi: "Tôi làm cùng đàn anh đến khi quen môi trường ở tổ xuất khẩu."
      }
    },
    grammar: {
      "～たことがあります": {
        structureJa:
          "動詞た形＋ことがあります。過去の経験を一つ取り上げます。時を限定して報告するなら「昨日、受付に立ちました」。経験を聞くなら「受付に立ったことがありますか」。",
        contrastJa: "案内したことがあります。／案内することがあります。",
        contrastVi: "Đã từng dẫn khách và đôi khi dẫn khách.",
        pitfallVi: "Kể kinh nghiệm dùng した, tránh する。"
      },
      "～ことになりました": {
        structureJa:
          "動詞辞書形＋ことになりました。決まった役割を伝えます。否定は「今月は受付に立たないことになりました」のように、動詞をない形にします。",
        contrastJa: "受付に立つことになりました。／受付に立つことにしました。",
        contrastVi: "Được phân công và tự quyết định.",
        pitfallVi: "Tránh にしました khi cấp trên phân công."
      }
    },
    productionTasks: [
      {
        promptJa: "経理部で前職と新しい担当を紹介してください。",
        promptVi: "Giới thiệu việc cũ và mới ở phòng kế toán.",
        modelJa: "前は販売をしていました。今度は経費を担当します。",
        modelVi: "Trước tôi bán hàng, nay phụ trách chi phí."
      },
      {
        promptJa: "異動先で希望と質問の仕方を伝えてください。",
        promptVi: "Nêu mong muốn và cách hỏi ở nơi mới.",
        modelJa: "早く職場に慣れたいです。不明な点は先輩に伺います。",
        modelVi: "Tôi muốn sớm quen nơi mới. Chưa rõ tôi sẽ hỏi tiền bối."
      }
    ]
  },
  "j4-w01-checkpoint": {
    dialogue: [
      turn(
        chief,
        "明日、山田商事の方が来ます。",
        "あした、やまだしょうじのかたがきます。",
        "Mai bên Yamada đến."
      ),
      turn(
        junior,
        "私もごあいさつしていいですか。",
        "わたしもごあいさつしていいですか。",
        "Em chào khách được không?"
      ),
      turn(
        chief,
        "はい、どうなのりますか。",
        "はい、どうなのりますか。",
        "Được, em sẽ xưng tên thế nào?"
      ),
      turn(
        junior,
        "今月、営業部に配属されました、ホアンです。",
        "こんげつ、えいぎょうぶにはいぞくされました、ホアンです。",
        "Tôi là Hoàng, tháng này được phân về phòng kinh doanh."
      ),
      turn(
        chief,
        "いいですね。おちゃをだしたことはありますか。",
        "いいですね。おちゃをだしたことはありますか。",
        "Tốt. Em từng mời trà chưa?"
      ),
      turn(
        junior,
        "はい、前の会社でよくだしました。",
        "はい、まえのかいしゃでよくだしました。",
        "Dạ, ở công ty cũ em hay mời trà."
      ),
      turn(
        chief,
        "では、おちゃもおねがいします。",
        "では、おちゃもおねがいします。",
        "Vậy nhờ em cả trà nhé."
      ),
      turn(
        junior,
        "はい、私がおちゃを担当します。カップはどれですか。",
        "はい、わたしがおちゃをたんとうします。カップはどれですか。",
        "Dạ, em lo trà. Dùng tách nào ạ?"
      ),
      turn(chief, "このしろいカップです。", "このしろいカップです。", "Tách trắng này."),
      turn(
        junior,
        "ありがとうございます。早くここのやりかたに慣れたいです。",
        "ありがとうございます。はやくここのやりかたになれたいです。",
        "Cảm ơn chị. Em muốn sớm quen cách làm ở đây."
      )
    ],
    vocabulary: {
      配属: {
        collocationJa: "配属先",
        collocationVi: "nơi nhận việc",
        exampleJa: "配属先は企画課です。",
        exampleVi: "Nơi tôi về là tổ kế hoạch."
      },
      経験: {
        collocationJa: "経験を生かす",
        collocationVi: "vận dụng kinh nghiệm",
        exampleJa: "企画課で接客の経験を生かします。",
        exampleVi: "Tôi vận dụng kinh nghiệm tiếp khách ở tổ kế hoạch."
      },
      担当: {
        collocationJa: "担当を決める",
        collocationVi: "phân công",
        exampleJa: "企画課の担当を二人決めます。",
        exampleVi: "Chọn hai người phụ trách tổ kế hoạch."
      },
      業務: {
        collocationJa: "業務を学ぶ",
        collocationVi: "học việc",
        exampleJa: "企画課の業務を朝から学びます。",
        exampleVi: "Tôi học việc ở tổ kế hoạch từ sáng."
      },
      指導: {
        collocationJa: "指導をお願いする",
        collocationVi: "nhờ hướng dẫn",
        exampleJa: "企画課では誰に指導をお願いできますか。",
        exampleVi: "Ở tổ kế hoạch tôi có thể nhờ ai hướng dẫn?"
      },
      慣れる: {
        collocationJa: "環境に慣れる",
        collocationVi: "quen môi trường",
        exampleJa: "企画課の環境に慣れるまで先輩と組みます。",
        exampleVi: "Tôi làm cùng đàn anh đến khi quen môi trường ở tổ kế hoạch."
      }
    },
    grammar: {
      "～たことがあります": {
        structureJa:
          "動詞た形＋ことがあります。過去の経験を一つ取り上げます。時を限定して報告するなら「昨日、受付に立ちました」。経験を聞くなら「受付に立ったことがありますか」。",
        contrastJa: "案内したことがあります。／案内することがあります。",
        contrastVi: "Đã từng dẫn khách và đôi khi dẫn khách.",
        pitfallVi: "Kể kinh nghiệm dùng した, tránh する。"
      },
      "～ことになりました": {
        structureJa:
          "動詞辞書形＋ことになりました。決まった役割を伝えます。否定は「今月は受付に立たないことになりました」のように、動詞をない形にします。",
        contrastJa: "受付に立つことになりました。／受付に立つことにしました。",
        contrastVi: "Được phân công và tự quyết định.",
        pitfallVi: "Tránh にしました khi cấp trên phân công."
      }
    },
    productionTasks: [
      {
        promptJa: "支店に配属されました。経験を一つ添えて挨拶してください。",
        promptVi: "Chào chi nhánh mới, nêu một kinh nghiệm.",
        modelJa: "こちらに配属されたリンです。通訳をしたことがあります。",
        modelVi: "Tôi là Linh mới về đây, từng làm phiên dịch."
      },
      {
        promptJa: "初めての発送です。担当と相談相手を伝えてください。",
        promptVi: "Lần đầu gửi hàng, nêu việc nhận và người sẽ hỏi.",
        modelJa: "梱包を担当します。迷ったら主任に伺います。",
        modelVi: "Em phụ trách đóng gói, phân vân sẽ hỏi trưởng nhóm."
      }
    ]
  }
};
