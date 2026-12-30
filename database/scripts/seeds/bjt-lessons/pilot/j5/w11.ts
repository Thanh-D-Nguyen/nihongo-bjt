import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";

// J5 week 11, by slug. Lan and Tanaka compare two ways to present each document.
const newHire: PilotSpeaker = {
  speakerJa: "新入社員",
  speakerVi: "Nhân viên mới",
  voice: "female"
};
const senior: PilotSpeaker = { speakerJa: "先輩", speakerVi: "Tiền bối", voice: "male" };
export const J5_W11: Readonly<Record<string, PilotLesson>> = {
  "j5-w11-l01": {
    dialogue: [
      turn(
        senior,
        "ランさん、研修の資料を見てください。",
        "ランさん、けんしゅうのしりょうをみてください。",
        "Lan xem giúp anh tài liệu tập huấn nhé."
      ),
      turn(
        newHire,
        "はい。写真がたくさんありますね。",
        "はい。しゃしんがたくさんありますね。",
        "Vâng. Nhiều ảnh quá anh nhỉ."
      ),
      turn(
        senior,
        "一枚目は、どちらがいいですか。",
        "いちまいめは、どちらがいいですか。",
        "Trang đầu thì em thích bản nào hơn?"
      ),
      turn(
        newHire,
        "一つていあんがあります。",
        "ひとつていあんがあります。",
        "Em có một đề xuất ạ."
      ),
      turn(senior, "どんなていあんですか。", "どんなていあんですか。", "Đề xuất gì thế?"),
      turn(
        newHire,
        "この大きい写真を使いませんか。",
        "このおおきいしゃしんをつかいませんか。",
        "Mình dùng tấm ảnh lớn này nhé anh?"
      ),
      turn(
        senior,
        "小さい写真を三つ並べるより、いいですか。",
        "ちいさいしゃしんをみっつならべるより、いいですか。",
        "Như vậy tốt hơn xếp ba ảnh nhỏ cạnh nhau à?"
      ),
      turn(
        newHire,
        "はい。入口がよく分かりますから。",
        "はい。いりぐちがよくわかりますから。",
        "Vâng, vì nhìn rõ lối vào ạ."
      ),
      turn(
        senior,
        "そうですね。では、大きい写真のほうにしましょう。",
        "そうですね。では、おおきいしゃしんのほうにしましょう。",
        "Đúng rồi. Vậy mình chọn bản có ảnh lớn nhé."
      ),
      turn(
        newHire,
        "はい。下に会社の名前を入れます。",
        "はい。したにかいしゃのなまえをいれます。",
        "Vâng. Em sẽ thêm tên công ty bên dưới."
      )
    ],
    vocabulary: {
      提案: {
        collocationJa: "写真についての提案",
        collocationVi: "đề xuất về ảnh",
        exampleJa: "ランさんの提案を聞きましょう。",
        exampleVi: "Mình cùng nghe đề xuất của Lan nhé."
      },
      案: {
        collocationJa: "二つの案",
        collocationVi: "hai phương án",
        exampleJa: "机に案が二つあります。",
        exampleVi: "Trên bàn có hai phương án."
      },
      簡単: {
        collocationJa: "簡単な説明",
        collocationVi: "lời giải thích đơn giản",
        exampleJa: "写真に簡単な説明をつけます。",
        exampleVi: "Tôi sẽ thêm lời giải thích ngắn gọn vào ảnh."
      },
      見やすい: {
        collocationJa: "見やすい写真",
        collocationVi: "ảnh dễ nhìn",
        exampleJa: "この写真は明るくて見やすいです。",
        exampleVi: "Ảnh này sáng nên dễ nhìn."
      },
      選ぶ: {
        collocationJa: "写真を選ぶ",
        collocationVi: "chọn ảnh",
        exampleJa: "入口の写真を一枚選びました。",
        exampleVi: "Tôi đã chọn một ảnh chụp lối vào."
      },
      決める: {
        collocationJa: "大きさを決める",
        collocationVi: "quyết định kích thước",
        exampleJa: "紙の大きさを先に決めます。",
        exampleVi: "Tôi sẽ quyết định khổ giấy trước."
      }
    },
    grammar: {
      "～のほうがいいです": {
        structureJa: "［名詞］＋のほうがいいです。例：写真のほうがいいです。",
        contrastJa: "写真がいいです。／写真のほうがいいです。",
        contrastVi: "Câu đầu nêu lựa chọn. Câu sau so sánh ảnh với một cách trình bày khác.",
        pitfallVi: "Sau danh từ 写真 cần có の. Đừng nói 「写真ほうがいいです」."
      },
      "～から": {
        structureJa: "［動詞の丁寧形］＋から。例：入口が分かりますから。",
        contrastJa: "入口が分かります。／入口が分かりますから。",
        contrastVi: "Thêm から để giải thích vì sao mình chọn ảnh này.",
        pitfallVi: "Khi dịch “vì nhìn rõ”, hãy đặt から sau cả cụm 「よく見えます」."
      }
    },
    productionTasks: [
      {
        promptJa: "会社の紹介です。絵の代わりに写真を使うように提案してください。",
        promptVi: "Khi giới thiệu công ty, hãy xin góp ý rồi đề nghị dùng ảnh thay tranh.",
        modelJa: "一つ提案があります。絵の代わりに写真を使いませんか。",
        modelVi: "Em có một đề xuất. Mình dùng ảnh thay tranh được không ạ?"
      },
      {
        promptJa: "駅の写真と地図があります。道が分かるものを勧めてください。",
        promptVi: "Có ảnh nhà ga và bản đồ. Hãy đề xuất cách giúp người xem biết đường.",
        modelJa: "一つ提案があります。道が分かりますから、地図のほうがいいです。",
        modelVi: "Em có một đề xuất. Dùng bản đồ sẽ tốt hơn vì dễ tìm đường ạ."
      }
    ]
  },

  "j5-w11-l02": {
    dialogue: [
      turn(
        newHire,
        "田中さん、グラフの色を決めてもいいですか。",
        "たなかさん、グラフのいろをきめてもいいですか。",
        "Anh Tanaka, mình chọn màu biểu đồ được chưa ạ?"
      ),
      turn(senior, "ええ。赤と青ですね。", "ええ。あかとあおですね。", "Ừ. Đỏ và xanh dương nhỉ."),
      turn(
        newHire,
        "青いあんはどうですか。",
        "あおいあんはどうですか。",
        "Anh thấy phương án màu xanh dương thế nào?"
      ),
      turn(
        senior,
        "いいですね。どうして青ですか。",
        "いいですね。どうしてあおですか。",
        "Hay đấy. Vì sao em chọn màu xanh?"
      ),
      turn(
        newHire,
        "赤は、間違いを直す時に使いますから。",
        "あかは、まちがいをなおすときにつかいますから。",
        "Vì mình dùng màu đỏ khi sửa lỗi ạ."
      ),
      turn(
        senior,
        "なるほど。では、数字も青にしますか。",
        "なるほど。では、すうじもあおにしますか。",
        "Ra vậy. Thế mình để cả số màu xanh à?"
      ),
      turn(
        newHire,
        "数字は黒のほうがいいです。",
        "すうじはくろのほうがいいです。",
        "Còn các con số thì để màu đen sẽ tốt hơn ạ."
      ),
      turn(
        senior,
        "この黒い数字ですか。",
        "このくろいすうじですか。",
        "Như mấy con số màu đen này à?"
      ),
      turn(
        newHire,
        "はい。白い紙でも見やすいです。",
        "はい。しろいかみでもみやすいです。",
        "Vâng. In trên giấy trắng cũng dễ nhìn ạ."
      ),
      turn(
        senior,
        "では、青いグラフに黒い数字で決まりですね。",
        "では、あおいグラフにくろいすうじできまりですね。",
        "Vậy chốt biểu đồ màu xanh và số màu đen nhé."
      )
    ],
    vocabulary: {
      提案: {
        collocationJa: "色の提案",
        collocationVi: "đề xuất về màu sắc",
        exampleJa: "色の提案をメールで送りました。",
        exampleVi: "Tôi đã gửi đề xuất về màu sắc qua email."
      },
      案: {
        collocationJa: "青い案",
        collocationVi: "phương án màu xanh dương",
        exampleJa: "青い案を画面に出してください。",
        exampleVi: "Hãy cho hiện phương án màu xanh dương lên màn hình."
      },
      簡単: {
        collocationJa: "簡単なグラフ",
        collocationVi: "biểu đồ đơn giản",
        exampleJa: "簡単なグラフを一つ作りました。",
        exampleVi: "Tôi đã làm một biểu đồ đơn giản."
      },
      見やすい: {
        collocationJa: "見やすい色",
        collocationVi: "màu dễ nhìn",
        exampleJa: "白い紙ではどの色が見やすいですか。",
        exampleVi: "Trên giấy trắng thì màu nào dễ nhìn?"
      },
      選ぶ: {
        collocationJa: "色を選ぶ",
        collocationVi: "chọn màu",
        exampleJa: "好きな色を二つ選んでください。",
        exampleVi: "Hãy chọn hai màu bạn thích."
      },
      決める: {
        collocationJa: "色を決める",
        collocationVi: "chốt màu",
        exampleJa: "明日、チームで色を決めます。",
        exampleVi: "Ngày mai cả nhóm sẽ chốt màu."
      }
    },
    grammar: {
      "～のほうがいいです": {
        structureJa: "［色の名前］＋のほうがいいです。例：黒のほうがいいです。",
        contrastJa: "青のほうがいいです。／青い案のほうがいいです。",
        contrastVi: "青 là tên màu. 青い bổ nghĩa cho danh từ 案 để chỉ bản màu xanh.",
        pitfallVi: "Khi bổ nghĩa cho 案, dùng 青い. Đừng bỏ い rồi ghép thành 「青案」."
      },
      "～から": {
        structureJa: "［い形容詞］＋ですから、～。例：明るいですから、青にします。",
        contrastJa: "明るいですから、選びます。／明るいですが、選びません。",
        contrastVi: "から nêu lý do chọn, が báo hiệu ý trái với dự đoán.",
        pitfallVi: "Dù trong tiếng Việt hay nói “vì… nên…”, ở đây chỉ cần một từ nối から."
      }
    },
    productionTasks: [
      {
        promptJa: "名札の見本が赤と青です。青を見せて、意見を聞いてください。",
        promptVi: "Có mẫu thẻ tên đỏ và xanh dương. Hãy đưa mẫu xanh ra và hỏi ý kiến.",
        modelJa: "名札ですが、青い案はどうですか。",
        modelVi: "Về thẻ tên, anh thấy phương án màu xanh thế nào ạ?"
      },
      {
        promptJa: "白い封筒に使う文字の色を一つ提案し、理由も言ってください。",
        promptVi: "Hãy gợi ý một màu chữ cho phong bì trắng và nêu lý do.",
        modelJa: "黒はどうですか。白い封筒でよく見えますから。",
        modelVi: "Màu đen thì sao ạ? Vì trên phong bì trắng sẽ nhìn rõ."
      }
    ]
  },

  "j5-w11-l03": {
    dialogue: [
      turn(
        senior,
        "この部屋で資料を見せます。",
        "このへやでしりょうをみせます。",
        "Mình sẽ trình chiếu tài liệu ở phòng này."
      ),
      turn(
        newHire,
        "後ろの席から見てもいいですか。",
        "うしろのせきからみてもいいですか。",
        "Em xuống cuối phòng xem thử được không ạ?"
      ),
      turn(
        senior,
        "どうぞ。今、左のあんを出します。",
        "どうぞ。いま、ひだりのあんをだします。",
        "Được chứ. Giờ anh cho hiện bản bên trái nhé."
      ),
      turn(
        newHire,
        "すみません。下の字が小さいです。",
        "すみません。したのじがちいさいです。",
        "Anh ơi, chữ bên dưới hơi nhỏ ạ."
      ),
      turn(
        senior,
        "では、右のあんはどうですか。",
        "では、みぎのあんはどうですか。",
        "Thế còn bản bên phải thì sao?"
      ),
      turn(
        newHire,
        "こちらのほうが見やすいです。",
        "こちらのほうがみやすいです。",
        "Bản này dễ nhìn hơn ạ."
      ),
      turn(senior, "どこが違いますか。", "どこがちがいますか。", "Khác ở điểm nào vậy?"),
      turn(
        newHire,
        "字が太いですから、番号まで読めます。",
        "じがふといですから、ばんごうまでよめます。",
        "Vì chữ nét đậm nên em đọc được cả số ạ."
      ),
      turn(
        senior,
        "よかった。右のあんを選びましょう。",
        "よかった。みぎのあんをえらびましょう。",
        "Tốt quá. Mình chọn bản bên phải nhé."
      ),
      turn(
        newHire,
        "はい。次のページも同じ字にします。",
        "はい。つぎのページもおなじじにします。",
        "Vâng. Em sẽ dùng cùng kiểu chữ cho cả trang sau."
      )
    ],
    vocabulary: {
      提案: {
        collocationJa: "字を大きくする提案",
        collocationVi: "đề xuất phóng to chữ",
        exampleJa: "その提案に賛成です。",
        exampleVi: "Tôi đồng ý với đề xuất đó."
      },
      案: {
        collocationJa: "右の案",
        collocationVi: "phương án bên phải",
        exampleJa: "右の案は字が太いです。",
        exampleVi: "Bản bên phải có chữ nét đậm."
      },
      簡単: {
        collocationJa: "簡単なテスト",
        collocationVi: "phép thử đơn giản",
        exampleJa: "会議の前に簡単なテストをします。",
        exampleVi: "Trước cuộc họp tôi sẽ thử nhanh một lượt."
      },
      見やすい: {
        collocationJa: "後ろからも見やすい字",
        collocationVi: "chữ dễ nhìn cả từ phía sau",
        exampleJa: "この字は遠くからも見やすいです。",
        exampleVi: "Chữ này nhìn từ xa cũng rõ."
      },
      選ぶ: {
        collocationJa: "太い字を選ぶ",
        collocationVi: "chọn chữ nét đậm",
        exampleJa: "タイトルには太い字を選びます。",
        exampleVi: "Tôi sẽ chọn chữ đậm cho tiêu đề."
      },
      決める: {
        collocationJa: "席を決める",
        collocationVi: "quyết định chỗ ngồi",
        exampleJa: "お客様の席はもう決めましたか。",
        exampleVi: "Anh đã quyết định chỗ ngồi của khách chưa?"
      }
    },
    grammar: {
      "～のほうがいいです": {
        structureJa: "［指示語］＋のほうが＋い形容詞です。例：こちらのほうが大きいです。",
        contrastJa: "こちらのほうがいいです。／こちらのほうが見やすいです。",
        contrastVi: "いい nêu đánh giá chung. 見やすい cho biết bản này hơn ở độ dễ nhìn.",
        pitfallVi:
          "Đừng dịch “hơn” bằng もっと rồi bỏ đối tượng so sánh. Khi chỉ vào hai bản, dùng 「こちらのほうが」."
      },
      "～から": {
        structureJa: "［特徴］＋から、［結果］。例：字が太いですから、読めます。",
        contrastJa: "太いですから、読めます。／太い字を読みます。",
        contrastVi: "Câu đầu giải thích vì sao đọc được. Câu sau chỉ nói đọc chữ đậm.",
        pitfallVi: "“Đọc được” là 読めます. Dùng 読みます sẽ mất ý chỉ khả năng."
      }
    },
    productionTasks: [
      {
        promptJa: "二枚の地図を比べて、手元の地図のよい点を言ってください。",
        promptVi: "So sánh hai bản đồ và cho biết bản bạn đang cầm dễ nhìn hơn.",
        modelJa: "こちらのほうが見やすいです。道が太いです。",
        modelVi: "Bản này dễ nhìn hơn ạ. Đường được vẽ nét đậm."
      },
      {
        promptJa: "二つの時計のうち、数字が大きい時計を勧めてください。",
        promptVi: "Trong hai chiếc đồng hồ, hãy đề xuất chiếc có số lớn và nói vì sao.",
        modelJa: "数字が大きいですから、こちらのほうが見やすいです。",
        modelVi: "Vì số lớn nên chiếc này dễ nhìn hơn ạ."
      }
    ]
  },

  "j5-w11-l04": {
    dialogue: [
      turn(
        senior,
        "会議まで、あと十五分です。",
        "かいぎまで、あとじゅうごふんです。",
        "Còn 15 phút nữa là họp rồi."
      ),
      turn(
        newHire,
        "では、このリストを使いませんか。",
        "では、このリストをつかいませんか。",
        "Vậy mình dùng danh sách này nhé anh?"
      ),
      turn(
        senior,
        "グラフは作りませんか。",
        "グラフはつくりませんか。",
        "Mình không làm biểu đồ à?"
      ),
      turn(
        newHire,
        "はい。今日の数字をここに入れるだけです。",
        "はい。きょうのすうじをここにいれるだけです。",
        "Vâng. Chỉ cần điền số liệu hôm nay vào đây thôi ạ."
      ),
      turn(
        senior,
        "リストなら、すぐできますか。",
        "リストなら、すぐできますか。",
        "Nếu làm danh sách thì xong ngay được không?"
      ),
      turn(
        newHire,
        "簡単ですから、早くできます。",
        "かんたんですから、はやくできます。",
        "Vì đơn giản nên làm nhanh được ạ."
      ),
      turn(
        senior,
        "でも、大切な数字が分かりますか。",
        "でも、たいせつなすうじがわかりますか。",
        "Nhưng nhìn vào có biết số nào quan trọng không?"
      ),
      turn(
        newHire,
        "はい。その数字に丸をつけます。",
        "はい。そのすうじにまるをつけます。",
        "Có ạ. Em sẽ khoanh tròn số đó."
      ),
      turn(
        senior,
        "それはいいですね。リストにしましょう。",
        "それはいいですね。リストにしましょう。",
        "Ý hay đấy. Mình dùng danh sách nhé."
      ),
      turn(
        newHire,
        "では、十分で準備します。",
        "では、じゅっぷんでじゅんびします。",
        "Vậy em sẽ chuẩn bị trong 10 phút ạ."
      )
    ],
    vocabulary: {
      提案: {
        collocationJa: "時間を短くする提案",
        collocationVi: "đề xuất rút ngắn thời gian",
        exampleJa: "会議で一つ提案をしました。",
        exampleVi: "Tôi đã đưa ra một đề xuất trong cuộc họp."
      },
      案: {
        collocationJa: "時間がかかる案",
        collocationVi: "phương án mất thời gian",
        exampleJa: "この案は時間がかかります。",
        exampleVi: "Phương án này mất nhiều thời gian."
      },
      簡単: {
        collocationJa: "作り方が簡単だ",
        collocationVi: "cách làm đơn giản",
        exampleJa: "このリストは作り方が簡単です。",
        exampleVi: "Danh sách này có cách làm đơn giản."
      },
      見やすい: {
        collocationJa: "見やすいリスト",
        collocationVi: "danh sách dễ nhìn",
        exampleJa: "番号をつけると見やすいです。",
        exampleVi: "Đánh số vào thì dễ nhìn."
      },
      選ぶ: {
        collocationJa: "早くできるものを選ぶ",
        collocationVi: "chọn thứ làm được nhanh",
        exampleJa: "今日は早くできるものを選びましょう。",
        exampleVi: "Hôm nay mình chọn thứ làm nhanh được nhé."
      },
      決める: {
        collocationJa: "作業の順番を決める",
        collocationVi: "chốt thứ tự công việc",
        exampleJa: "二人で作業の順番を決めました。",
        exampleVi: "Hai chúng tôi đã thống nhất thứ tự làm việc."
      }
    },
    grammar: {
      "～のほうがいいです": {
        structureJa:
          "［比較の基準］より［名詞］のほうがいいです。例：グラフよりリストのほうがいいです。",
        contrastJa: "リストのほうがいいです。／グラフのほうがいいです。",
        contrastVi: "Phương án được ủng hộ đứng ngay trước のほうが.",
        pitfallVi:
          "Trong 「グラフよりリストのほうがいいです」, đừng chọn nhầm biểu đồ chỉ vì nghe thấy từ này trước."
      },
      "～から": {
        structureJa: "［な形容詞］＋ですから、～。例：簡単ですから、すぐできます。",
        contrastJa: "簡単ですから、作ります。／簡単なリストを作ります。",
        contrastVi: "ですから nối lý do với hành động. な nối 簡単 với danh từ リスト.",
        pitfallVi:
          "Đừng mang な trong 「簡単なリスト」 sang 「簡単なですから」. Nói 「簡単ですから」."
      }
    },
    productionTasks: [
      {
        promptJa: "あと十分です。短いメモなら間に合う理由を言ってください。",
        promptVi: "Chỉ còn 10 phút. Hãy giải thích vì sao viết ghi chú ngắn vẫn kịp.",
        modelJa: "短いメモなら簡単ですから、早くできます。",
        modelVi: "Ghi chú ngắn thì đơn giản nên làm nhanh được ạ."
      },
      {
        promptJa: "明日の案内です。手紙よりメールを勧めて、時間のことを伝えてください。",
        promptVi:
          "Cần gửi thông báo cho ngày mai. Hãy đề xuất dùng email thay thư và giải thích về thời gian.",
        modelJa: "すぐ送れますから、手紙よりメールのほうがいいです。",
        modelVi: "Vì gửi được ngay nên email sẽ tốt hơn thư giấy ạ."
      }
    ]
  },

  "j5-w11-l05": {
    dialogue: [
      turn(
        newHire,
        "写真と値段を一枚にまとめました。",
        "しゃしんとねだんをいちまいにまとめました。",
        "Em đã gộp ảnh và giá vào một trang ạ."
      ),
      turn(
        senior,
        "ああ、二つのあんがありますね。",
        "ああ、ふたつのあんがありますね。",
        "À, có hai phương án nhỉ."
      ),
      turn(
        newHire,
        "上に値段があるのは、左です。",
        "うえにねだんがあるのは、ひだりです。",
        "Bản có giá ở trên là bản bên trái ạ."
      ),
      turn(
        senior,
        "右は写真の下に値段がありますね。",
        "みぎはしゃしんのしたにねだんがありますね。",
        "Bản bên phải thì giá nằm dưới ảnh nhỉ."
      ),
      turn(
        newHire,
        "ええ。どちらを選びますか。",
        "ええ。どちらをえらびますか。",
        "Vâng. Anh chọn bản nào ạ?"
      ),
      turn(
        senior,
        "右のほうがいいです。写真を先に見たいですから。",
        "みぎのほうがいいです。しゃしんをさきにみたいですから。",
        "Anh thích bản bên phải hơn vì muốn xem ảnh trước."
      ),
      turn(
        newHire,
        "わたしも右がいいです。",
        "わたしもみぎがいいです。",
        "Em cũng thích bản bên phải ạ."
      ),
      turn(
        senior,
        "では、右でいいですね。",
        "では、みぎでいいですね。",
        "Vậy lấy bản bên phải nhé?"
      ),
      turn(
        newHire,
        "では、このあんに決めます。",
        "では、このあんにきめます。",
        "Vậy em chốt phương án này ạ."
      ),
      turn(
        senior,
        "はい。ほかの写真もそれでお願いします。",
        "はい。ほかのしゃしんもそれでおねがいします。",
        "Ừ. Các ảnh khác cũng làm như vậy nhé."
      )
    ],
    vocabulary: {
      提案: {
        collocationJa: "提案に賛成する",
        collocationVi: "tán thành đề xuất",
        exampleJa: "みんながランさんの提案に賛成しました。",
        exampleVi: "Mọi người đều tán thành đề xuất của Lan."
      },
      案: {
        collocationJa: "写真が上にある案",
        collocationVi: "phương án có ảnh ở trên",
        exampleJa: "私は写真が上にある案が好きです。",
        exampleVi: "Tôi thích phương án có ảnh ở trên."
      },
      簡単: {
        collocationJa: "簡単な紹介",
        collocationVi: "lời giới thiệu ngắn gọn",
        exampleJa: "商品に簡単な紹介をつけてください。",
        exampleVi: "Hãy thêm lời giới thiệu ngắn cho sản phẩm."
      },
      見やすい: {
        collocationJa: "値段が見やすい",
        collocationVi: "giá dễ thấy",
        exampleJa: "この紙は値段が見やすいですね。",
        exampleVi: "Trên tờ này giá dễ thấy nhỉ."
      },
      選ぶ: {
        collocationJa: "一つだけ選ぶ",
        collocationVi: "chỉ chọn một",
        exampleJa: "ここから一つだけ選べます。",
        exampleVi: "Ở đây chỉ được chọn một."
      },
      決める: {
        collocationJa: "右の案に決める",
        collocationVi: "chốt phương án bên phải",
        exampleJa: "相談して右の案に決めました。",
        exampleVi: "Sau khi trao đổi, chúng tôi đã chọn phương án bên phải."
      }
    },
    grammar: {
      "～のほうがいいです": {
        structureJa: "［位置］＋のほうがいいです。例：右のほうがいいです。",
        contrastJa: "右のほうがいいです。／右に決めます。",
        contrastVi: "Câu đầu nghiêng về bản bên phải. Câu sau chốt lựa chọn đó.",
        pitfallVi:
          "Khi chuyển từ so sánh sang quyết định, đổi 「右のほうが」 thành 「右に」 trước 決めます."
      },
      "～から": {
        structureJa: "［動詞のます形の語幹］＋たいですから。例：先に見たいですから。",
        contrastJa: "見たいですから、上に置きます。／見えますから、安心です。",
        contrastVi: "見たい diễn tả mong muốn xem, 見える cho biết vật nằm trong tầm mắt.",
        pitfallVi: "Bỏ ます trước たい. Muốn nói “vì muốn xem”, dùng 「見たいですから」."
      }
    },
    productionTasks: [
      {
        promptJa: "表紙の見本を二つ見せました。全員が同じ案を選びました。話をまとめてください。",
        promptVi: "Bạn đã đưa hai mẫu bìa. Mọi người cùng chọn một mẫu. Hãy chốt lại.",
        modelJa: "皆さん、ありがとうございます。では、この案に決めます。",
        modelVi: "Cảm ơn mọi người. Vậy tôi chốt phương án này."
      },
      {
        promptJa: "先輩と相談して、白い箱を選びました。色と決定を伝えてください。",
        promptVi:
          "Sau khi bàn với tiền bối, bạn chọn hộp trắng. Hãy nói rõ màu và xác nhận quyết định.",
        modelJa: "では、白い箱に決めます。",
        modelVi: "Vậy em chốt hộp màu trắng ạ."
      }
    ]
  },

  "j5-w11-review": {
    dialogue: [
      turn(
        newHire,
        "田中さん、一つていあんがあります。",
        "たなかさん、ひとつていあんがあります。",
        "Anh Tanaka, em có một đề xuất ạ."
      ),
      turn(
        senior,
        "研修のスケジュールですか。",
        "けんしゅうのスケジュールですか。",
        "Về lịch tập huấn à?"
      ),
      turn(
        newHire,
        "はい。午前と午後で色を変えませんか。",
        "はい。ごぜんとごごでいろをかえませんか。",
        "Vâng. Mình dùng hai màu khác nhau cho sáng và chiều nhé?"
      ),
      turn(
        senior,
        "いいですね。午後はなに色にしますか。",
        "いいですね。ごごはなにいろにしますか。",
        "Hay đấy. Buổi chiều dùng màu gì nhỉ?"
      ),
      turn(
        newHire,
        "この青いあんはどうですか。",
        "このあおいあんはどうですか。",
        "Phương án màu xanh dương này thế nào ạ?"
      ),
      turn(
        senior,
        "こちらのほうが見やすいです。時間もすぐ分かります。",
        "こちらのほうがみやすいです。じかんもすぐわかります。",
        "Bản này dễ nhìn hơn. Nhìn là biết giờ ngay."
      ),
      turn(
        newHire,
        "色を変えるだけですから、簡単です。",
        "いろをかえるだけですから、かんたんです。",
        "Chỉ đổi màu thôi nên đơn giản lắm ạ."
      ),
      turn(
        senior,
        "それなら、午後は青にしましょう。",
        "それなら、ごごはあおにしましょう。",
        "Vậy buổi chiều mình dùng màu xanh nhé."
      ),
      turn(
        newHire,
        "では、このあんに決めます。今、直しますね。",
        "では、このあんにきめます。いま、なおしますね。",
        "Vậy em chốt phương án này. Em sửa ngay nhé."
      ),
      turn(
        senior,
        "ありがとう。できたら、見せてください。",
        "ありがとう。できたら、みせてください。",
        "Cảm ơn em. Xong cho anh xem nhé."
      )
    ],
    vocabulary: {
      提案: {
        collocationJa: "提案をまとめる",
        collocationVi: "tổng hợp đề xuất",
        exampleJa: "二人の提案を一枚にまとめました。",
        exampleVi: "Tôi đã tổng hợp đề xuất của hai người vào một trang."
      },
      案: {
        collocationJa: "色を変える案",
        collocationVi: "phương án đổi màu",
        exampleJa: "色を変える案はどうですか。",
        exampleVi: "Anh thấy phương án đổi màu thế nào?"
      },
      簡単: {
        collocationJa: "簡単な方法",
        collocationVi: "cách đơn giản",
        exampleJa: "もっと簡単な方法がありますよ。",
        exampleVi: "Có cách đơn giản hơn đấy."
      },
      見やすい: {
        collocationJa: "見やすい予定表",
        collocationVi: "bảng lịch dễ nhìn",
        exampleJa: "見やすい予定表を作りたいです。",
        exampleVi: "Tôi muốn làm bảng lịch dễ nhìn."
      },
      選ぶ: {
        collocationJa: "午前の色を選ぶ",
        collocationVi: "chọn màu cho buổi sáng",
        exampleJa: "午前の色は田中さんが選びます。",
        exampleVi: "Anh Tanaka sẽ chọn màu cho buổi sáng."
      },
      決める: {
        collocationJa: "チームで決める",
        collocationVi: "cả nhóm cùng quyết định",
        exampleJa: "次の研修の日をチームで決めました。",
        exampleVi: "Cả nhóm đã chốt ngày tập huấn tiếp theo."
      }
    },
    grammar: {
      "～のほうがいいです": {
        structureJa: "［名詞］＋のほうがいいですか。例：青のほうがいいですか。",
        contrastJa: "青い案はどうですか。／青い案のほうがいいですか。",
        contrastVi: "Câu đầu mời nhận xét. Câu sau hỏi bản xanh có tốt hơn bản kia không.",
        pitfallVi:
          "Muốn hỏi đồng nghiệp, nhớ thêm か. Hạ giọng ở 「いいです」 dễ thành lời khẳng định."
      },
      "～から": {
        structureJa: "［動詞の辞書形］＋だけですから。例：書くだけですから、簡単です。",
        contrastJa: "色を変えますから。／色を変えるだけですから。",
        contrastVi: "だけ giới hạn việc cần làm nên giúp giải thích vì sao sửa nhanh.",
        pitfallVi: "Dùng thể từ điển 変える trước だけ. Đừng ghép 「変えますだけ」."
      }
    },
    productionTasks: [
      {
        promptJa: "休みの日を赤で書く案です。提案して、相手の意見を聞いてください。",
        promptVi: "Bạn muốn ghi ngày nghỉ bằng màu đỏ. Hãy xin góp ý rồi hỏi người nghe thấy sao.",
        modelJa: "一つ提案があります。休みの日は赤で書きませんか。どうですか。",
        modelVi: "Em có một đề xuất. Mình ghi ngày nghỉ bằng màu đỏ nhé? Anh thấy sao ạ?"
      },
      {
        promptJa: "二枚の予定表があります。時間が読みやすいほうを選び、理由を言ってください。",
        promptVi: "Có hai bảng lịch. Hãy chọn bản dễ đọc giờ hơn và giải thích.",
        modelJa: "時間が大きく書いてありますから、こちらの案に決めます。",
        modelVi: "Vì giờ được ghi bằng chữ lớn nên em chọn phương án này."
      }
    ]
  },

  "j5-w11-checkpoint": {
    dialogue: [
      turn(
        senior,
        "この案内、白黒でコピーしますよ。",
        "このあんない、しろくろでコピーしますよ。",
        "Tờ hướng dẫn này sẽ được sao đen trắng đấy."
      ),
      turn(
        newHire,
        "では、一つていあんがあります。",
        "では、ひとつていあんがあります。",
        "Vậy em có một đề xuất ạ."
      ),
      turn(
        senior,
        "青い線を変えますか。",
        "あおいせんをかえますか。",
        "Em định đổi đường màu xanh à?"
      ),
      turn(
        newHire,
        "はい。こちらの太い線はどうですか。",
        "はい。こちらのふといせんはどうですか。",
        "Vâng. Anh thấy đường nét đậm này thế nào?"
      ),
      turn(
        senior,
        "コピーを見せてください。",
        "コピーをみせてください。",
        "Cho anh xem bản sao nhé."
      ),
      turn(
        newHire,
        "どうぞ。こちらのほうが見やすいです。",
        "どうぞ。こちらのほうがみやすいです。",
        "Đây ạ. Bản này dễ nhìn hơn."
      ),
      turn(
        senior,
        "駅から会社まで、よく分かりますね。すぐ直せますか。",
        "えきからかいしゃまで、よくわかりますね。すぐなおせますか。",
        "Thấy rõ đường từ ga tới công ty nhỉ. Sửa ngay được không?"
      ),
      turn(
        newHire,
        "簡単ですから、早くできます。十分でどうですか。",
        "かんたんですから、はやくできます。じゅっぷんでどうですか。",
        "Vì đơn giản nên làm nhanh được ạ. 10 phút được không anh?"
      ),
      turn(
        senior,
        "ええ、太い線のあんに賛成です。",
        "ええ、ふといせんのあんにさんせいです。",
        "Được, anh đồng ý với phương án dùng nét đậm."
      ),
      turn(
        newHire,
        "では、このあんに決めます。白黒で印刷します。",
        "では、このあんにきめます。しろくろでいんさつします。",
        "Vậy em chốt phương án này. Em sẽ in đen trắng ạ."
      )
    ],
    vocabulary: {
      提案: {
        collocationJa: "地図の提案",
        collocationVi: "đề xuất về bản đồ",
        exampleJa: "地図について別の提案があります。",
        exampleVi: "Tôi có đề xuất khác về bản đồ."
      },
      案: {
        collocationJa: "太い線の案",
        collocationVi: "phương án dùng nét đậm",
        exampleJa: "太い線の案をコピーしました。",
        exampleVi: "Tôi đã sao bản dùng nét đậm."
      },
      簡単: {
        collocationJa: "簡単な地図",
        collocationVi: "bản đồ đơn giản",
        exampleJa: "駅から店までの簡単な地図です。",
        exampleVi: "Đây là bản đồ đơn giản chỉ đường từ ga đến cửa hàng."
      },
      見やすい: {
        collocationJa: "白黒でも見やすい",
        collocationVi: "dễ nhìn cả khi in đen trắng",
        exampleJa: "この地図は白黒でも見やすいですよ。",
        exampleVi: "Bản đồ này in đen trắng vẫn dễ nhìn đấy."
      },
      選ぶ: {
        collocationJa: "線の太さを選ぶ",
        collocationVi: "chọn độ dày của nét",
        exampleJa: "画面で線の太さを選んでください。",
        exampleVi: "Hãy chọn độ dày của nét trên màn hình."
      },
      決める: {
        collocationJa: "印刷の方法を決める",
        collocationVi: "chọn cách in",
        exampleJa: "まだ印刷の方法を決めていません。",
        exampleVi: "Tôi vẫn chưa quyết định cách in."
      }
    },
    grammar: {
      "～のほうがいいです": {
        structureJa: "［修飾語＋名詞］＋のほうがいいです。例：太い線のほうがいいです。",
        contrastJa: "太い線のほうがいいです。／線は太いほうがいいです。",
        contrastVi: "Câu đầu chọn đường nét đậm. Câu sau nói về độ đậm mong muốn của đường kẻ.",
        pitfallVi:
          "Sau tính từ 太い đi thẳng tới ほう. Chỉ thêm の khi phía trước là danh từ như 線."
      },
      "～から": {
        structureJa: "［理由］ですから、［提案］。例：白黒ですから、線を太くしませんか。",
        contrastJa: "白黒ですから、太くします。／白黒でも、よく見えます。",
        contrastVi: "から nêu lý do tăng độ đậm. でも cho biết in đen trắng mà vẫn rõ.",
        pitfallVi:
          "“Vì in đen trắng” có thể nói 「白黒ですから」. Bỏ です dễ khiến 白黒から nghe như điểm bắt đầu."
      }
    },
    productionTasks: [
      {
        promptJa: "コピーで写真が暗くなります。絵を使う案を出して、理由を言ってください。",
        promptVi: "Ảnh bị tối khi sao. Hãy đề xuất dùng hình vẽ và cho biết lý do.",
        modelJa: "一つ提案があります。写真は暗くなりますから、絵はどうですか。",
        modelVi: "Em có một đề xuất. Vì ảnh bị tối nên dùng hình vẽ thì sao ạ?"
      },
      {
        promptJa:
          "二つの案内図を比べました。入口がよく見える案に決め、いつ渡せるか伝えてください。",
        promptVi:
          "Bạn vừa so sánh hai sơ đồ. Hãy chọn bản thấy rõ lối vào và báo khi nào giao được.",
        modelJa: "入口がよく見えますから、この案に決めます。三時に渡せます。",
        modelVi: "Vì thấy rõ lối vào nên em chốt bản này. Ba giờ em giao được ạ."
      }
    ]
  }
};
