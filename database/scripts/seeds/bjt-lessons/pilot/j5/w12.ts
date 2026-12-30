import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";

// J5 week 12, by slug. Lan reports to her manager and checks the originals with her senior.
const newHire: PilotSpeaker = {
  speakerJa: "新入社員",
  speakerVi: "Nhân viên mới",
  voice: "female"
};
const manager: PilotSpeaker = { speakerJa: "課長", speakerVi: "Trưởng ban", voice: "male" };
export const J5_W12: Readonly<Record<string, PilotLesson>> = {
  "j5-w12-l01": {
    counterpart: { ja: "課長", vi: "Trưởng ban" },
    dialogue: [
      turn(
        manager,
        "おはようございます。ランさん、今、いいですか。",
        "おはようございます。ランさん、いま、いいですか。",
        "Chào buổi sáng. Lan có rảnh một lát không?"
      ),
      turn(
        newHire,
        "おはようございます。はい、課長。",
        "おはようございます。はい、かちょう。",
        "Em chào anh. Vâng, thưa trưởng ban."
      ),
      turn(
        manager,
        "十時にお客様が来ます。資料をお願いできますか。",
        "じゅうじにおきゃくさまがきます。しりょうをおねがいできますか。",
        "Mười giờ có khách đến. Anh nhờ em lo tài liệu được không?"
      ),
      turn(
        newHire,
        "はい。らいきゃく用の資料を準備します。",
        "はい。らいきゃくようのしりょうをじゅんびします。",
        "Vâng. Em sẽ chuẩn bị tài liệu cho khách ạ."
      ),
      turn(
        manager,
        "お願いします。十セット必要です。",
        "おねがいします。じゅうセットひつようです。",
        "Nhờ em nhé. Cần mười bộ."
      ),
      turn(
        newHire,
        "青いファイルの資料ですね。",
        "あおいファイルのしりょうですね。",
        "Tài liệu trong bìa xanh dương phải không ạ?"
      ),
      turn(
        manager,
        "ええ。白いファイルは研修用です。",
        "ええ。しろいファイルはけんしゅうようです。",
        "Đúng rồi. Bìa trắng dùng cho tập huấn."
      ),
      turn(
        newHire,
        "分かりました。数を確認してから、うけつけへ届けます。",
        "わかりました。かずをかくにんしてから、うけつけへとどけます。",
        "Em hiểu rồi. Em sẽ kiểm tra số lượng rồi mang đến quầy lễ tân."
      ),
      turn(
        manager,
        "九時半までにお願いしますね。",
        "くじはんまでにおねがいしますね。",
        "Chậm nhất là chín giờ rưỡi nhé."
      ),
      turn(
        newHire,
        "はい、九時半ですね。すぐ始めます。",
        "はい、くじはんですね。すぐはじめます。",
        "Vâng, chín giờ rưỡi ạ. Em bắt đầu ngay."
      )
    ],
    vocabulary: {
      準備: {
        collocationJa: "資料の準備",
        collocationVi: "việc chuẩn bị tài liệu",
        exampleJa: "資料の準備は私がします。",
        exampleVi: "Tôi sẽ lo việc chuẩn bị tài liệu."
      },
      来客: {
        collocationJa: "来客用のファイル",
        collocationVi: "bìa hồ sơ dành cho khách",
        exampleJa: "来客用のファイルは青です。",
        exampleVi: "Bìa hồ sơ dành cho khách có màu xanh dương."
      },
      不足: {
        collocationJa: "紙の不足",
        collocationVi: "tình trạng thiếu giấy",
        exampleJa: "紙の不足に気がつきました。",
        exampleVi: "Tôi đã nhận ra là thiếu giấy."
      },
      確認: {
        collocationJa: "部数を確認する",
        collocationVi: "kiểm tra số bộ",
        exampleJa: "必要な部数を課長に確認しました。",
        exampleVi: "Tôi đã hỏi lại trưởng ban về số bộ cần dùng."
      },
      届ける: {
        collocationJa: "受付へ届ける",
        collocationVi: "mang đến quầy lễ tân",
        exampleJa: "青いファイルを受付へ届けました。",
        exampleVi: "Tôi đã mang bìa hồ sơ xanh đến quầy lễ tân."
      },
      完了: {
        collocationJa: "準備の完了",
        collocationVi: "việc chuẩn bị xong",
        exampleJa: "準備の完了を課長に報告します。",
        exampleVi: "Tôi sẽ báo trưởng ban là đã chuẩn bị xong."
      }
    },
    grammar: {
      "～てから": {
        structureJa: "［動詞のて形］＋から、［次の動作］。例：数えてから、届けます。",
        contrastJa: "数えてから、届けます。／届けてから、数えます。",
        contrastVi: "Câu đầu đếm trước khi giao. Câu sau giao xong mới đếm.",
        pitfallVi:
          "Tiếng Việt có thể nói “giao sau khi đếm”. Khi dùng てから, hãy đưa việc đếm lên trước."
      },
      "～までに": {
        structureJa: "［時刻］＋までに＋動詞。例：九時半までに届けます。",
        contrastJa: "九時半までに届けます。／九時半に届けます。",
        contrastVi: "までに đặt hạn chót, giao sớm cũng được. に hẹn đúng giờ đó.",
        pitfallVi: "Đừng bỏ に trong 「九時半までに」 khi hứa giao xong chậm nhất lúc chín rưỡi."
      }
    },
    productionTasks: [
      {
        promptJa: "午後にお客様が来ます。資料の準備を引き受けて、部数を聞いてください。",
        promptVi: "Chiều nay có khách. Hãy nhận việc chuẩn bị tài liệu và hỏi cần mấy bộ.",
        modelJa: "来客用の資料を準備します。何部必要ですか。",
        modelVi: "Em sẽ chuẩn bị tài liệu cho khách. Cần bao nhiêu bộ ạ?"
      },
      {
        promptJa: "研修の資料は白いファイルです。色を確認し、八時の期限を復唱してください。",
        promptVi: "Tài liệu tập huấn dùng bìa trắng. Hãy xác nhận màu và nhắc lại hạn tám giờ.",
        modelJa: "白いファイルですね。八時までに研修用の資料を準備します。",
        modelVi: "Bìa trắng phải không ạ? Em sẽ chuẩn bị tài liệu tập huấn chậm nhất lúc tám giờ."
      }
    ]
  },

  "j5-w12-l02": {
    counterpart: { ja: "課長", vi: "Trưởng ban" },
    dialogue: [
      turn(
        newHire,
        "課長、資料のことで、ちょっといいですか。",
        "かちょう、しりょうのことで、ちょっといいですか。",
        "Thưa trưởng ban, em xin phép trao đổi một chút về tài liệu ạ."
      ),
      turn(
        manager,
        "はい。もう印刷しましたか。",
        "はい。もういんさつしましたか。",
        "Ừ. Em in rồi à?"
      ),
      turn(
        newHire,
        "いいえ。一ページ足りません。",
        "いいえ。いちページたりません。",
        "Chưa ạ. Thiếu một trang."
      ),
      turn(manager, "どのページですか。", "どのページですか。", "Trang nào vậy?"),
      turn(
        newHire,
        "二ページの次が四ページです。",
        "にページのつぎがよんページです。",
        "Sau trang hai là trang bốn ạ."
      ),
      turn(
        manager,
        "三ページですね。すみません、すぐ送ります。",
        "さんページですね。すみません、すぐおくります。",
        "Vậy là trang ba. Anh xin lỗi, anh gửi ngay."
      ),
      turn(
        newHire,
        "ありがとうございます。印刷が少し遅れます。",
        "ありがとうございます。いんさつがすこしおくれます。",
        "Em cảm ơn anh. Việc in sẽ chậm một chút ạ."
      ),
      turn(
        manager,
        "では、先に封筒を準備してください。",
        "では、さきにふうとうをじゅんびしてください。",
        "Vậy em chuẩn bị phong bì trước nhé."
      ),
      turn(
        newHire,
        "はい。三ページが来てから印刷します。",
        "はい。さんページがきてからいんさつします。",
        "Vâng. Khi nhận được trang ba em mới in ạ."
      ),
      turn(
        manager,
        "それでお願いします。うけつけにはわたしが連絡します。",
        "それでおねがいします。うけつけにはわたしがれんらくします。",
        "Cứ làm thế nhé. Anh sẽ báo cho lễ tân."
      )
    ],
    vocabulary: {
      準備: {
        collocationJa: "封筒を準備する",
        collocationVi: "chuẩn bị phong bì",
        exampleJa: "大きい封筒を十枚準備しました。",
        exampleVi: "Tôi đã chuẩn bị mười phong bì lớn."
      },
      来客: {
        collocationJa: "来客の予定",
        collocationVi: "lịch khách đến",
        exampleJa: "午後は来客の予定があります。",
        exampleVi: "Chiều nay có lịch tiếp khách."
      },
      不足: {
        collocationJa: "一枚不足する",
        collocationVi: "thiếu một tờ",
        exampleJa: "封筒が一枚不足しています。",
        exampleVi: "Đang thiếu một phong bì."
      },
      確認: {
        collocationJa: "ページを確認する",
        collocationVi: "kiểm tra trang",
        exampleJa: "最後のページを確認してください。",
        exampleVi: "Hãy kiểm tra trang cuối."
      },
      届ける: {
        collocationJa: "不足分を届ける",
        collocationVi: "giao phần còn thiếu",
        exampleJa: "不足分は後で届けます。",
        exampleVi: "Tôi sẽ mang phần còn thiếu đến sau."
      },
      完了: {
        collocationJa: "印刷が完了する",
        collocationVi: "in xong",
        exampleJa: "十時に印刷が完了しました。",
        exampleVi: "Việc in đã xong lúc mười giờ."
      }
    },
    grammar: {
      "～てから": {
        structureJa: "［受け取って］＋から、～。例：メールを受け取ってから、開きます。",
        contrastJa: "届いてから、印刷します。／届く前に、印刷します。",
        contrastVi: "届いてから là sau khi nhận được. 届く前に là trước khi nhận được.",
        pitfallVi: "届く đổi thành 届いて. Đừng giữ nguyên thể từ điển trong 「届くてから」."
      },
      "～までに": {
        structureJa: "［予定の時刻］＋までに＋お願いします。例：九時までにお願いします。",
        contrastJa: "九時までにお願いします。／九時からお願いします。",
        contrastVi:
          "Câu đầu nhờ hoàn thành chậm nhất lúc chín giờ. Câu sau nhờ bắt đầu lúc chín giờ.",
        pitfallVi:
          "Khi nghe một mốc giờ, hãy nghe hết phần sau. Nhầm までに với から sẽ làm trễ công việc."
      }
    },
    productionTasks: [
      {
        promptJa: "カタログの最後がありません。何が足りないか伝え、送るように頼んでください。",
        promptVi: "Thiếu trang cuối của ca-ta-lô. Hãy báo rõ thiếu gì và nhờ gửi lại.",
        modelJa: "最後の一ページが足りません。送ってもらえますか。",
        modelVi: "Em thiếu trang cuối. Anh gửi cho em được không ạ?"
      },
      {
        promptJa: "会議の資料が一枚だけありません。状況を報告し、印刷の順番を言ってください。",
        promptVi: "Tài liệu họp thiếu đúng một trang. Hãy báo tình hình và nói khi nào bạn sẽ in.",
        modelJa: "一ページ足りません。資料が全部そろってから印刷します。",
        modelVi: "Thiếu một trang ạ. Khi đủ tài liệu em mới in."
      }
    ]
  },

  "j5-w12-l03": {
    counterpart: { ja: "課長", vi: "Trưởng ban" },
    dialogue: [
      turn(
        manager,
        "ランさん、三ページは届きましたか。",
        "ランさん、さんページはとどきましたか。",
        "Lan nhận được trang ba chưa?"
      ),
      turn(
        newHire,
        "はい。でも、同じ名前のファイルが二つあります。",
        "はい。でも、おなじなまえのファイルがふたつあります。",
        "Rồi ạ. Nhưng có hai tệp trùng tên."
      ),
      turn(manager, "中は同じですか。", "なかはおなじですか。", "Nội dung có giống nhau không?"),
      turn(
        newHire,
        "いいえ。写真が違います。",
        "いいえ。しゃしんがちがいます。",
        "Không ạ. Ảnh khác nhau."
      ),
      turn(
        manager,
        "写真を選んだのは田中さんです。",
        "しゃしんをえらんだのはたなかさんです。",
        "Tanaka là người chọn ảnh đấy."
      ),
      turn(
        newHire,
        "では、先輩に確認してから印刷します。",
        "では、せんぱいにかくにんしてからいんさつします。",
        "Vậy em sẽ hỏi lại tiền bối rồi mới in ạ."
      ),
      turn(
        manager,
        "いいですね。そうしてください。",
        "いいですね。そうしてください。",
        "Được đấy. Em làm vậy nhé."
      ),
      turn(
        newHire,
        "田中さんは今、席にいますか。",
        "たなかさんはいま、せきにいますか。",
        "Bây giờ anh Tanaka có ở chỗ ngồi không ạ?"
      ),
      turn(
        manager,
        "いいえ。二階で研修の準備をしています。",
        "いいえ。にかいでけんしゅうのじゅんびをしています。",
        "Không. Tanaka đang chuẩn bị tập huấn ở tầng hai."
      ),
      turn(
        newHire,
        "では、二つとも持って行きます。",
        "では、ふたつとももっていきます。",
        "Vậy em mang cả hai bản lên ạ."
      )
    ],
    vocabulary: {
      準備: {
        collocationJa: "印刷の準備をする",
        collocationVi: "chuẩn bị in",
        exampleJa: "印刷の準備ができました。",
        exampleVi: "Tôi đã sẵn sàng in."
      },
      来客: {
        collocationJa: "来客用の写真",
        collocationVi: "ảnh dùng để giới thiệu với khách",
        exampleJa: "先輩が来客用の写真を選びました。",
        exampleVi: "Tiền bối đã chọn ảnh để giới thiệu với khách."
      },
      不足: {
        collocationJa: "説明が不足する",
        collocationVi: "giải thích chưa đủ",
        exampleJa: "この写真は説明が不足しています。",
        exampleVi: "Phần giải thích cho ảnh này chưa đầy đủ."
      },
      確認: {
        collocationJa: "先輩に確認する",
        collocationVi: "hỏi lại tiền bối",
        exampleJa: "どちらが新しいか先輩に確認します。",
        exampleVi: "Tôi sẽ hỏi tiền bối xem bản nào mới hơn."
      },
      届ける: {
        collocationJa: "二階に届ける",
        collocationVi: "mang lên tầng hai",
        exampleJa: "二階に見本を届けてください。",
        exampleVi: "Hãy mang mẫu lên tầng hai."
      },
      完了: {
        collocationJa: "確認が完了する",
        collocationVi: "kiểm tra xong",
        exampleJa: "写真の確認が完了しました。",
        exampleVi: "Đã kiểm tra ảnh xong."
      }
    },
    grammar: {
      "～てから": {
        structureJa: "［人］に＋確認してから、～。例：田中さんに確認してから、使います。",
        contrastJa: "先輩に確認してから印刷します。／先輩が確認してから印刷します。",
        contrastVi: "に chỉ người mình hỏi. が cho biết chính tiền bối là người kiểm tra.",
        pitfallVi:
          "Đừng dịch “xác nhận với anh ấy” thành 「先輩を確認する」. を dùng cho nội dung cần kiểm tra."
      },
      "～までに": {
        structureJa: "［期限］＋までに＋確認します。例：昼休みまでに確認します。",
        contrastJa: "昼休みまでに確認します。／昼休みに確認します。",
        contrastVi:
          "Câu đầu lấy giờ nghỉ trưa làm hạn chót. Câu sau dành giờ nghỉ trưa để kiểm tra.",
        pitfallVi: "Không thêm の giữa danh từ thời gian và までに. Nói 「昼休みまでに」."
      }
    },
    productionTasks: [
      {
        promptJa: "メニューに古い値段があります。印刷の前に誰に聞くか、課長に伝えてください。",
        promptVi: "Thực đơn có giá cũ. Hãy báo trưởng ban rằng bạn sẽ hỏi tiền bối trước khi in.",
        modelJa: "値段が古いです。先輩に確認してから印刷します。",
        modelVi: "Giá này cũ rồi ạ. Em sẽ hỏi lại tiền bối rồi mới in."
      },
      {
        promptJa: "招待状の時間が二つあります。担当者への確認と発送の順番を伝えてください。",
        promptVi:
          "Thiệp mời có hai giờ khác nhau. Hãy nói rõ thứ tự hỏi người phụ trách và gửi thiệp.",
        modelJa: "担当者に時間を確認してから、招待状を送ります。",
        modelVi: "Em sẽ xác nhận giờ với người phụ trách rồi mới gửi thiệp mời."
      }
    ]
  },

  "j5-w12-l04": {
    counterpart: { ja: "課長", vi: "Trưởng ban" },
    dialogue: [
      turn(
        manager,
        "印刷はどこまでできましたか。",
        "いんさつはどこまでできましたか。",
        "Em in đến đâu rồi?"
      ),
      turn(
        newHire,
        "半分が終わりました。あと五部です。",
        "はんぶんがおわりました。あとごぶです。",
        "Em in được một nửa rồi. Còn năm bộ ạ."
      ),
      turn(
        manager,
        "九時半に間に合いますか。",
        "くじはんにまにあいますか。",
        "Có kịp chín giờ rưỡi không?"
      ),
      turn(
        newHire,
        "すみません。プリンターが止まりました。",
        "すみません。プリンターがとまりました。",
        "Em xin lỗi. Máy in dừng rồi ạ."
      ),
      turn(
        manager,
        "そうですか。二階のプリンターは使えますよ。",
        "そうですか。にかいのプリンターはつかえますよ。",
        "Vậy à. Máy in ở tầng hai dùng được đấy."
      ),
      turn(
        newHire,
        "ありがとうございます。十時までにうけつけへ届けます。",
        "ありがとうございます。じゅうじまでにうけつけへとどけます。",
        "Em cảm ơn anh. Em sẽ giao đến lễ tân chậm nhất lúc mười giờ."
      ),
      turn(
        manager,
        "お客様が早く来たら、どうしますか。",
        "おきゃくさまがはやくきたら、どうしますか。",
        "Nếu khách đến sớm thì sao?"
      ),
      turn(
        newHire,
        "先に、この五部を持って行きます。",
        "さきに、このごぶをもっていきます。",
        "Em sẽ mang năm bộ này xuống trước."
      ),
      turn(
        manager,
        "では、残りはわたしが印刷します。",
        "では、のこりはわたしがいんさつします。",
        "Vậy anh sẽ in phần còn lại."
      ),
      turn(
        newHire,
        "助かります。すぐ二階にファイルを送ります。",
        "たすかります。すぐにかいにファイルをおくります。",
        "May quá, em cảm ơn anh. Em gửi tệp lên tầng hai ngay ạ."
      )
    ],
    vocabulary: {
      準備: {
        collocationJa: "残りの準備",
        collocationVi: "việc chuẩn bị phần còn lại",
        exampleJa: "残りの準備を手伝ってください。",
        exampleVi: "Anh giúp tôi chuẩn bị nốt phần còn lại nhé."
      },
      来客: {
        collocationJa: "来客の時間",
        collocationVi: "giờ khách đến",
        exampleJa: "来客の時間は十時です。",
        exampleVi: "Mười giờ khách sẽ đến."
      },
      不足: {
        collocationJa: "五部不足している",
        collocationVi: "đang thiếu năm bộ",
        exampleJa: "資料がまだ五部不足しています。",
        exampleVi: "Hiện vẫn còn thiếu năm bộ tài liệu."
      },
      確認: {
        collocationJa: "来客の時間を確認する",
        collocationVi: "xác nhận giờ khách đến",
        exampleJa: "受付に来客の時間を確認しました。",
        exampleVi: "Tôi đã hỏi lễ tân về giờ khách đến."
      },
      届ける: {
        collocationJa: "先に届ける",
        collocationVi: "giao trước",
        exampleJa: "できた分だけ先に届けましょう。",
        exampleVi: "Mình giao trước phần đã làm xong nhé."
      },
      完了: {
        collocationJa: "完了の予定",
        collocationVi: "dự kiến hoàn thành",
        exampleJa: "印刷は九時に完了の予定です。",
        exampleVi: "Dự kiến in xong lúc chín giờ."
      }
    },
    grammar: {
      "～てから": {
        structureJa: "［移動して］＋から、～。例：二階に行ってから、印刷します。",
        contrastJa: "二階に行ってから印刷します。／印刷してから二階に行きます。",
        contrastVi: "Câu đầu in ở tầng hai. Câu sau in xong mới lên tầng hai.",
        pitfallVi: "Thể て của 行く là 行って. Đừng chia thành 「行いて」."
      },
      "～までに": {
        structureJa: "［時刻］までに＋［場所］へ＋届けます。例：十時までに受付へ届けます。",
        contrastJa: "十時までに届けます。／十時まで待ちます。",
        contrastVi:
          "届けます có điểm hoàn tất nên dùng までに cho hạn giao. 待ちます kéo dài tới mười giờ nên dùng まで.",
        pitfallVi: "Nơi giao đi với へ hoặc に. Đừng gắn までに vào 受付 để nói hạn giờ."
      }
    },
    productionTasks: [
      {
        promptJa:
          "受付で名札が必要です。十時が期限です。どこへ何時までに届けるか約束してください。",
        promptVi:
          "Lễ tân cần thẻ tên, hạn là mười giờ. Hãy cam kết nơi giao và giờ giao muộn nhất.",
        modelJa: "名札ですね。十時までに受付へ届けます。",
        modelVi: "Thẻ tên phải không ạ? Em sẽ giao đến lễ tân chậm nhất lúc mười giờ."
      },
      {
        promptJa: "会議は二時です。資料を二回に分けて届ける予定を伝えてください。",
        promptVi: "Cuộc họp lúc hai giờ. Hãy báo kế hoạch giao tài liệu làm hai đợt.",
        modelJa: "先に三部届けます。残りは二時までに会議室へ届けます。",
        modelVi: "Em giao trước ba bộ. Số còn lại em sẽ giao đến phòng họp chậm nhất lúc hai giờ."
      }
    ]
  },

  "j5-w12-l05": {
    counterpart: { ja: "課長", vi: "Trưởng ban" },
    dialogue: [
      turn(
        newHire,
        "課長、準備が終わりました。",
        "かちょう、じゅんびがおわりました。",
        "Thưa trưởng ban, em chuẩn bị xong rồi ạ."
      ),
      turn(
        manager,
        "お疲れ様でした。ありがとうございます。",
        "おつかれさまでした。ありがとうございます。",
        "Em vất vả rồi. Cảm ơn em nhé."
      ),
      turn(
        newHire,
        "全部、うけつけに届けました。",
        "ぜんぶ、うけつけにとどけました。",
        "Em đã giao đủ cho lễ tân rồi ạ."
      ),
      turn(
        manager,
        "残りの五部も間に合いましたか。",
        "のこりのごぶもまにあいましたか。",
        "Cả năm bộ còn lại cũng kịp à?"
      ),
      turn(
        newHire,
        "はい。9時50分に渡しました。",
        "はい。くじごじゅっぷんにわたしました。",
        "Vâng. Em đã giao lúc chín giờ năm mươi."
      ),
      turn(
        manager,
        "よかったです。三ページの写真は大丈夫でしたか。",
        "よかったです。さんページのしゃしんはだいじょうぶでしたか。",
        "Tốt quá. Ảnh ở trang ba ổn cả chứ?"
      ),
      turn(
        newHire,
        "はい。田中さんと一緒に確認しました。",
        "はい。たなかさんといっしょにかくにんしました。",
        "Vâng. Em đã kiểm tra cùng anh Tanaka."
      ),
      turn(
        manager,
        "では、お客様を待ちましょう。",
        "では、おきゃくさまをまちましょう。",
        "Vậy mình chờ khách nhé."
      ),
      turn(
        newHire,
        "わたしも下に行きましょうか。",
        "わたしもしたにいきましょうか。",
        "Em cũng xuống dưới nhé anh?"
      ),
      turn(
        manager,
        "お願いします。入口で案内してください。",
        "おねがいします。いりぐちであんないしてください。",
        "Nhờ em nhé. Hãy hướng dẫn khách ở lối vào."
      )
    ],
    vocabulary: {
      準備: {
        collocationJa: "準備を終える",
        collocationVi: "hoàn tất khâu chuẩn bị",
        exampleJa: "九時に会議の準備を終えました。",
        exampleVi: "Tôi đã chuẩn bị xong cho cuộc họp lúc chín giờ."
      },
      来客: {
        collocationJa: "来客を待つ",
        collocationVi: "chờ khách đến",
        exampleJa: "入口で来客を待っています。",
        exampleVi: "Tôi đang chờ khách ở lối vào."
      },
      不足: {
        collocationJa: "不足がない",
        collocationVi: "không thiếu gì",
        exampleJa: "資料に不足はありません。",
        exampleVi: "Tài liệu không thiếu gì cả."
      },
      確認: {
        collocationJa: "二人で確認する",
        collocationVi: "hai người cùng kiểm tra",
        exampleJa: "二人で最後の確認をしました。",
        exampleVi: "Hai chúng tôi đã cùng kiểm tra lần cuối."
      },
      届ける: {
        collocationJa: "全部届ける",
        collocationVi: "giao toàn bộ",
        exampleJa: "名札は全部届けましたか。",
        exampleVi: "Bạn đã giao hết thẻ tên chưa?"
      },
      完了: {
        collocationJa: "完了を知らせる",
        collocationVi: "thông báo đã xong",
        exampleJa: "作業の完了をメールで知らせました。",
        exampleVi: "Tôi đã báo qua email là xong việc."
      }
    },
    grammar: {
      "～てから": {
        structureJa: "［完了した動作のて形］＋から、～ました。例：届けてから、報告しました。",
        contrastJa: "届けてから報告しました。／届けたと報告しました。",
        contrastVi: "Câu đầu nêu thứ tự giao rồi báo. Câu sau nêu nội dung báo cáo là đã giao.",
        pitfallVi: "Khi kể việc đã làm, giữ 届けて trước から. Chỉ chia quá khứ ở động từ cuối."
      },
      "～までに": {
        structureJa: "［時刻］までに＋終わりました。例：十時までに終わりました。",
        contrastJa: "十時までに終わりました。／十時に終わりました。",
        contrastVi: "Câu đầu xác nhận kịp hạn. Câu sau cho biết giờ thực tế kết thúc.",
        pitfallVi:
          "Khi được hỏi chính xác mấy giờ đã giao, hãy trả lời bằng に thay vì chỉ lặp lại hạn với までに."
      }
    },
    productionTasks: [
      {
        promptJa: "会議室に椅子を並べました。課長に準備の完了を報告してください。",
        promptVi: "Bạn đã xếp ghế trong phòng họp. Hãy báo trưởng ban là đã chuẩn bị xong.",
        modelJa: "椅子を並べました。会議室の準備が終わりました。",
        modelVi: "Em đã xếp ghế. Phòng họp đã sẵn sàng rồi ạ."
      },
      {
        promptJa: "受付に十枚の名札を渡しました。準備が終わったことと枚数を伝えてください。",
        promptVi:
          "Bạn đã giao mười thẻ tên cho lễ tân. Hãy báo đã chuẩn bị xong và nói rõ số lượng.",
        modelJa: "準備が終わりました。名札を十枚、受付に渡しました。",
        modelVi: "Em đã chuẩn bị xong. Em giao mười thẻ tên cho lễ tân rồi ạ."
      }
    ]
  },

  "j5-w12-review": {
    counterpart: { ja: "課長", vi: "Trưởng ban" },
    dialogue: [
      turn(
        manager,
        "おはようございます。今日は午後にお客様が来ます。",
        "おはようございます。きょうはごごにおきゃくさまがきます。",
        "Chào buổi sáng. Chiều nay có khách đến đấy."
      ),
      turn(
        newHire,
        "おはようございます。らいきゃく用の資料を準備します。",
        "おはようございます。らいきゃくようのしりょうをじゅんびします。",
        "Em chào anh. Em sẽ chuẩn bị tài liệu cho khách ạ."
      ),
      turn(
        manager,
        "お願いします。昨日の見本を使ってください。",
        "おねがいします。きのうのみほんをつかってください。",
        "Nhờ em nhé. Em dùng bản mẫu hôm qua đi."
      ),
      turn(
        newHire,
        "あれ、一ページ足りません。最後のちずがありません。",
        "あれ、いちページたりません。さいごのちずがありません。",
        "Ơ, thiếu một trang ạ. Không có bản đồ ở cuối."
      ),
      turn(
        manager,
        "ちずは別のファイルです。田中さんが持っています。",
        "ちずはべつのファイルです。たなかさんがもっています。",
        "Bản đồ ở tệp khác. Tanaka đang giữ đấy."
      ),
      turn(
        newHire,
        "分かりました。先輩に確認してから印刷します。",
        "わかりました。せんぱいにかくにんしてからいんさつします。",
        "Em hiểu rồi. Em sẽ hỏi tiền bối rồi mới in."
      ),
      turn(
        manager,
        "では、わたしは会議に行きます。何時にできますか。",
        "では、わたしはかいぎにいきます。なんじにできますか。",
        "Vậy anh đi họp đây. Mấy giờ em làm xong được?"
      ),
      turn(
        newHire,
        "十時までにうけつけへ届けます。",
        "じゅうじまでにうけつけへとどけます。",
        "Em sẽ giao đến lễ tân chậm nhất lúc mười giờ."
      ),
      turn(
        manager,
        "終わったら、メールで知らせてください。",
        "おわったら、メールでしらせてください。",
        "Xong thì báo anh qua email nhé."
      ),
      turn(
        newHire,
        "はい。届けてから、すぐに完了のメールを送ります。",
        "はい。とどけてから、すぐにかんりょうのメールをおくります。",
        "Vâng. Giao xong em sẽ gửi email báo hoàn tất ngay."
      )
    ],
    vocabulary: {
      準備: {
        collocationJa: "地図を準備する",
        collocationVi: "chuẩn bị bản đồ",
        exampleJa: "駅からの地図を準備しましょう。",
        exampleVi: "Mình chuẩn bị bản đồ chỉ đường từ ga nhé."
      },
      来客: {
        collocationJa: "午後の来客",
        collocationVi: "khách đến buổi chiều",
        exampleJa: "午後の来客は三人です。",
        exampleVi: "Chiều nay có ba vị khách đến."
      },
      不足: {
        collocationJa: "資料の不足",
        collocationVi: "việc thiếu tài liệu",
        exampleJa: "資料の不足をすぐ課長に伝えました。",
        exampleVi: "Tôi đã báo ngay cho trưởng ban việc thiếu tài liệu."
      },
      確認: {
        collocationJa: "ページの順番を確認する",
        collocationVi: "kiểm tra thứ tự trang",
        exampleJa: "見本を見てページの順番を確認します。",
        exampleVi: "Tôi xem mẫu để kiểm tra thứ tự trang."
      },
      届ける: {
        collocationJa: "地図を届ける",
        collocationVi: "mang bản đồ đến",
        exampleJa: "地図を一枚、入口まで届けます。",
        exampleVi: "Tôi sẽ mang một bản đồ ra lối vào."
      },
      完了: {
        collocationJa: "完了のメール",
        collocationVi: "email báo hoàn tất",
        exampleJa: "完了のメールが届きました。",
        exampleVi: "Đã nhận được email báo hoàn tất."
      }
    },
    grammar: {
      "～てから": {
        structureJa: "［動作１］てから、すぐに［動作２］。例：渡してから、すぐに連絡します。",
        contrastJa: "渡してから連絡します。／渡してからすぐに連絡します。",
        contrastVi: "Cả hai đều giao trước rồi báo. すぐに nhấn mạnh sẽ báo ngay sau đó.",
        pitfallVi: "てから tự nó chỉ thứ tự. Nếu đã hứa báo ngay, nhớ thêm すぐに."
      },
      "～までに": {
        structureJa: "［行事］までに＋準備します。例：会議までに準備します。",
        contrastJa: "会議までに準備します。／会議が始まってから準備します。",
        contrastVi:
          "Câu đầu yêu cầu sẵn sàng khi cuộc họp bắt đầu. Câu sau đợi họp bắt đầu mới chuẩn bị.",
        pitfallVi: "Không cần thêm 時 sau 会議 để dùng làm mốc. Nói 「会議までに」."
      }
    },
    productionTasks: [
      {
        promptJa: "見学用の資料に地図がありません。先輩への確認と配布の順番を説明してください。",
        promptVi:
          "Tài liệu tham quan thiếu bản đồ. Hãy báo thiếu và nói thứ tự hỏi tiền bối rồi phát tài liệu.",
        modelJa: "地図が一枚足りません。先輩に確認してから配ります。",
        modelVi: "Thiếu một tờ bản đồ. Em sẽ hỏi lại tiền bối rồi mới phát."
      },
      {
        promptJa: "昼の説明会です。受付に届ける時刻と、終わった後の連絡方法を伝えてください。",
        promptVi:
          "Buổi giới thiệu diễn ra vào trưa nay. Hãy báo hạn giao cho lễ tân và cách báo khi xong.",
        modelJa: "十一時までに受付へ届けます。届けてから電話します。",
        modelVi: "Em sẽ giao đến lễ tân chậm nhất lúc mười một giờ. Giao xong em sẽ gọi điện."
      }
    ]
  },

  "j5-w12-checkpoint": {
    counterpart: { ja: "課長", vi: "Trưởng ban" },
    dialogue: [
      turn(
        newHire,
        "課長、らいきゃく用の資料ですが、一ページ足りません。",
        "かちょう、らいきゃくようのしりょうですが、いちページたりません。",
        "Thưa trưởng ban, tài liệu cho khách thiếu một trang ạ."
      ),
      turn(
        manager,
        "また写真のページですか。",
        "またしゃしんのページですか。",
        "Lại là trang có ảnh à?"
      ),
      turn(
        newHire,
        "いいえ。今回は値段のページです。",
        "いいえ。こんかいはねだんのページです。",
        "Không ạ. Lần này là trang ghi giá."
      ),
      turn(
        manager,
        "値段は昨日、変わりました。新しいものは田中さんが持っています。",
        "ねだんはきのう、かわりました。あたらしいものはたなかさんがもっています。",
        "Hôm qua giá thay đổi rồi. Tanaka giữ bản mới đấy."
      ),
      turn(
        newHire,
        "では、先輩に確認してから印刷します。少し遅れます。",
        "では、せんぱいにかくにんしてからいんさつします。すこしおくれます。",
        "Vậy em sẽ hỏi lại tiền bối rồi mới in. Sẽ chậm một chút ạ."
      ),
      turn(
        manager,
        "わたしも手伝います。何をしましょうか。",
        "わたしもてつだいます。なにをしましょうか。",
        "Anh cũng sẽ giúp. Anh làm gì được nhỉ?"
      ),
      turn(
        newHire,
        "封筒に名前を書いてもらえますか。",
        "ふうとうになまえをかいてもらえますか。",
        "Anh viết tên lên phong bì giúp em được không ạ?"
      ),
      turn(
        manager,
        "はい、書きました。印刷もできましたね。",
        "はい、かきました。いんさつもできましたね。",
        "Đây, anh viết xong rồi. Em cũng in xong rồi nhỉ?"
      ),
      turn(
        newHire,
        "はい。これで準備が終わりました。十時までにうけつけへ届けます。",
        "はい。これでじゅんびがおわりました。じゅうじまでにうけつけへとどけます。",
        "Vâng. Vậy là chuẩn bị xong rồi. Em sẽ giao đến lễ tân chậm nhất lúc mười giờ."
      ),
      turn(
        manager,
        "ありがとう。届けたら、わたしにも知らせてください。",
        "ありがとう。とどけたら、わたしにもしらせてください。",
        "Cảm ơn em. Giao xong nhớ báo cho anh biết nhé."
      )
    ],
    vocabulary: {
      準備: {
        collocationJa: "二人で準備する",
        collocationVi: "hai người cùng chuẩn bị",
        exampleJa: "お客様の分を二人で準備しました。",
        exampleVi: "Hai chúng tôi đã cùng chuẩn bị phần dành cho khách."
      },
      来客: {
        collocationJa: "来客の名前",
        collocationVi: "tên khách đến",
        exampleJa: "来客の名前を封筒に書きます。",
        exampleVi: "Tôi sẽ viết tên khách lên phong bì."
      },
      不足: {
        collocationJa: "不足分を印刷する",
        collocationVi: "in phần còn thiếu",
        exampleJa: "不足分を印刷して封筒に入れました。",
        exampleVi: "Tôi đã in phần còn thiếu và cho vào phong bì."
      },
      確認: {
        collocationJa: "新しい値段を確認する",
        collocationVi: "kiểm tra giá mới",
        exampleJa: "電話で新しい値段を確認しました。",
        exampleVi: "Tôi đã xác nhận giá mới qua điện thoại."
      },
      届ける: {
        collocationJa: "封筒を届ける",
        collocationVi: "mang phong bì đến",
        exampleJa: "名前を書いた封筒を担当者に届けます。",
        exampleVi: "Tôi sẽ giao phong bì đã ghi tên cho người phụ trách."
      },
      完了: {
        collocationJa: "作業の完了を報告する",
        collocationVi: "báo đã xong việc",
        exampleJa: "担当者が作業の完了を報告しました。",
        exampleVi: "Người phụ trách đã báo xong việc."
      }
    },
    grammar: {
      "～てから": {
        structureJa: "［確認の動作］てから、［次の動作］。例：名前を見てから、渡します。",
        contrastJa: "名前を見てから渡します。／名前を見ながら渡します。",
        contrastVi:
          "てから tách hai bước, kiểm tra xong mới giao. ながら diễn tả vừa xem vừa giao.",
        pitfallVi:
          "Đừng dịch “sau khi xem” thành 「見ますから」. Cụm đó có thể hiểu là “vì sẽ xem”."
      },
      "～までに": {
        structureJa: "［期限］までに＋［完了を表す動詞］。例：十時までに準備を終えます。",
        contrastJa: "十時までに始めます。／十時までに終えます。",
        contrastVi: "Ở câu đầu, mười giờ là hạn bắt đầu. Ở câu sau, đó là hạn hoàn tất.",
        pitfallVi:
          "Hứa giao kịp thì dùng 届けます. Chỉ nói 「十時までに出ます」 mới cam kết giờ xuất phát."
      }
    },
    productionTasks: [
      {
        promptJa: "お客様の名札が一枚足りません。助けを頼み、受付への配達時刻を伝えてください。",
        promptVi: "Thiếu một thẻ tên của khách. Hãy nhờ giúp và báo hạn giao đến quầy lễ tân.",
        modelJa: "名札が一枚足りません。印刷をお願いできますか。十時までに受付へ届けます。",
        modelVi:
          "Thiếu một thẻ tên ạ. Anh in giúp em được không? Em sẽ giao đến lễ tân chậm nhất lúc mười giờ."
      },
      {
        promptJa: "値段を確認し、新しい資料を渡しました。終わった仕事を順番に報告してください。",
        promptVi: "Bạn đã kiểm tra giá và giao tài liệu mới. Hãy báo các việc đã xong theo thứ tự.",
        modelJa: "値段を確認してから、新しい資料を渡しました。これで作業は完了です。",
        modelVi: "Em đã kiểm tra giá rồi giao tài liệu mới. Như vậy là xong việc ạ."
      }
    ]
  }
};
