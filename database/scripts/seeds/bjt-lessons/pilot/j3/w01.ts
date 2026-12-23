import type { PilotLesson } from "../index.js";

export const J3_W01: Readonly<Record<string, PilotLesson>> = {
  "j3-w01-l02": {
    counterpart: {
      ja: "協力会社の担当者",
      vi: "Đại diện đối tác"
    },
    dialogue: [
      {
        speakerJa: "協力会社の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "佐藤さんにお願いした件ですが。",
        reading: "さとうさんにおねがいしたけんですが。",
        vietnamese: "Việc nhờ anh Sato ấy ạ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "見積もりの件ですね。前任の佐藤から引き継ぎました。",
        reading: "みつもりのけんですね。ぜんにんのさとうからひきつぎました。",
        vietnamese: "Vâng, tôi tiếp quản từ anh Sato."
      },
      {
        speakerJa: "協力会社の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "では、もう一度メールを送りましょうか。",
        reading: "では、もういちどメールをおくりましょうか。",
        vietnamese: "Tôi gửi lại nhé?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "先週のメールでしたら、こちらにございます。",
        reading: "せんしゅうのメールでしたら、こちらにございます。",
        vietnamese: "Tôi có thư tuần trước rồi."
      },
      {
        speakerJa: "協力会社の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "添付の図もそちらにありますか。",
        reading: "てんぷのずもそちらにありますか。",
        vietnamese: "Có cả sơ đồ chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい、赤い線が入った図ですね。",
        reading: "はい、あかいせんがはいったずですね。",
        vietnamese: "Bản có nét đỏ ạ?"
      },
      {
        speakerJa: "協力会社の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "ええ、その線までが今回の範囲です。",
        reading: "ええ、そのせんまでがこんかいのはんいです。",
        vietnamese: "Đúng, đến vạch đó."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、その範囲で見積もりをお出しします。",
        reading: "では、そのはんいでみつもりをおだしします。",
        vietnamese: "Tôi sẽ báo giá phần đó."
      },
      {
        speakerJa: "協力会社の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "金曜日までにお願いできますか。",
        reading: "きんようびまでにおねがいできますか。",
        vietnamese: "Mong nhận trước cuối thứ sáu."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "木曜日の午後にお送りします。",
        reading: "もくようびのごごにおおくりします。",
        vietnamese: "Chiều thứ năm tôi sẽ gửi."
      }
    ],
    vocabulary: {
      異動: {
        collocationJa: "異動の知らせ",
        collocationVi: "tin điều chuyển",
        exampleJa: "異動の知らせを受けて、まず取引先の一覧を作りました。",
        exampleVi: "Lập danh sách khách."
      },
      役割: {
        collocationJa: "役割を決める",
        collocationVi: "phân vai",
        exampleJa: "見積もりを作る人と確認する人の役割を決めましょう。",
        exampleVi: "Phân vai báo giá."
      },
      前任者: {
        collocationJa: "前任者の記録",
        collocationVi: "hồ sơ cũ",
        exampleJa: "前任者の記録には、図面を変更した理由も残っています。",
        exampleVi: "Hồ sơ ghi lý do."
      },
      引き継ぎ: {
        collocationJa: "引き継ぎを終える",
        collocationVi: "bàn giao xong",
        exampleJa: "月末までに見積もりの引き継ぎを終える予定です。",
        exampleVi: "Cuối tháng bàn giao."
      },
      窓口: {
        collocationJa: "窓口を設ける",
        collocationVi: "lập đầu mối",
        exampleJa: "図面について質問できる窓口を設けました。",
        exampleVi: "Kênh hỏi bản vẽ."
      },
      協力会社: {
        collocationJa: "協力会社と組む",
        collocationVi: "hợp tác",
        exampleJa: "今回は地元の協力会社と組んで部品を作ります。",
        exampleVi: "Cùng làm linh kiện."
      }
    },
    grammar: {
      "～を担当しております": {
        structureJa:
          "業務を表す名詞＋を担当しております。取引先に自分の仕事を紹介するとき、部署名だけでは分からない範囲を具体的に示します。例：見積もりの作成を担当しております。",
        contrastJa:
          "見積もりの作成を担当しております。／見積もりの作成を担当していらっしゃいます。　見積もりを担当しているのは自分です。相手の会社の担当者を尋ねるときは「どなたが見積もりを担当していらっしゃいますか」と聞きます。",
        contrastVi: "Khiêm mình, kính người.",
        pitfallVi: "Đừng dùng いらっしゃる cho mình."
      },
      "～ことになっております": {
        structureJa:
          "動詞の辞書形＋ことになっております。会社やチームですでに決まった手順を相手に説明するときに使います。自分だけの判断とは区別します。例：図面はメールで送ることになっております。",
        contrastJa:
          "図面はメールで送ることになっております。／図面はメールで送ることにしております。　図面を送る方法はもう決まっています。今回だけ自分の判断でメールを選ぶなら「今回はメールでお送りします」と伝えましょう。",
        contrastVi: "Quy định và lựa chọn riêng.",
        pitfallVi: "Dùng thể từ điển, bỏ ます."
      }
    },
    productionTasks: [
      {
        promptJa:
          "退職した田中さんに代わって修理を受け付けています。以前のお客様に電話で事情を説明してください。前の担当者を社外の方に紹介するつもりで、敬称を付けるかどうかを考えましょう。修理の窓口が変わったことを最初に伝えてください。",
        promptVi: "Báo đổi người sửa.",
        modelJa: "修理の受付は前任の田中から引き継ぎました。今は私が担当しております。",
        modelVi: "Tôi nhận sửa thay Tanaka."
      },
      {
        promptJa:
          "取引先から前の担当者に送った資料を再送したほうがいいか聞かれました。安心してもらえるように答えてください。資料がすでに手元にあることを先に伝え、相手にもう一度同じ作業をお願いしなくても済むようにしましょう。",
        promptVi: "Khách cần gửi lại hồ sơ?",
        modelJa: "資料は前任の山本からすべて引き継いでおりますので、再送は不要です。",
        modelVi: "Tôi nhận đủ từ Yamamoto rồi."
      }
    ]
  },
  "j3-w01-l03": {
    dialogue: [
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "注文のメールがまた佐藤さんに届いたそうです。",
        reading: "ちゅうもんのメールがまたさとうさんにとどいたそうです。",
        vietnamese: "Thư đặt hàng lại tới anh Sato."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng ban",
        voice: "male",
        japanese: "先方には異動のことを伝えましたか。",
        reading: "せんぽうにはいどうのことをつたえましたか。",
        vietnamese: "Đã báo chuyển bộ phận chưa?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。ただ、送り先はまだ前のままです。",
        reading: "はい。ただ、おくりさきはまだまえのままです。",
        vietnamese: "Rồi, họ vẫn gửi chỗ cũ."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng ban",
        voice: "male",
        japanese: "電話でどう案内しますか。",
        reading: "でんわでどうあんないしますか。",
        vietnamese: "Gọi thì nói sao?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "今後は私が窓口になります。",
        reading: "こんごはわたしがまどぐちになります。",
        vietnamese: "Từ nay tôi là đầu mối."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng ban",
        voice: "male",
        japanese: "それなら、メールのあて先も伝えてください。",
        reading: "それなら、メールのあてさきもつたえてください。",
        vietnamese: "Nhớ cho cả địa chỉ thư."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "私のアドレスでよろしいでしょうか。",
        reading: "わたしのアドレスでよろしいでしょうか。",
        vietnamese: "Dùng địa chỉ của tôi ạ?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng ban",
        voice: "male",
        japanese: "休みの日もあるので、チームのアドレスにしましょう。",
        reading: "やすみのひもあるので、チームのアドレスにしましょう。",
        vietnamese: "Dùng thư nhóm phòng khi nghỉ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、電話のあとでテストのメールを送ります。",
        reading: "では、でんわのあとでテストのメールをおくります。",
        vietnamese: "Gọi xong tôi gửi thư thử."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng ban",
        voice: "male",
        japanese: "ええ、それに返信してもらえば安心ですね。",
        reading: "ええ、それにへんしんしてもらえばあんしんですね。",
        vietnamese: "Nhờ họ trả lời cho chắc."
      }
    ],
    vocabulary: {
      異動: {
        collocationJa: "異動の知らせ",
        collocationVi: "tin điều chuyển",
        exampleJa: "異動の前に、注文用のアドレスを登録しておきました。",
        exampleVi: "Đăng ký trước."
      },
      役割: {
        collocationJa: "役割を決める",
        collocationVi: "phân vai",
        exampleJa: "休みの人の代わりにメールを読むのも私の役割です。",
        exampleVi: "Đọc thư thay."
      },
      前任者: {
        collocationJa: "前任者の記録",
        collocationVi: "hồ sơ cũ",
        exampleJa: "前任者に届いた注文をこちらに転送してください。",
        exampleVi: "Chuyển tiếp đơn."
      },
      引き継ぎ: {
        collocationJa: "引き継ぎを終える",
        collocationVi: "bàn giao xong",
        exampleJa: "引き継ぎの際に、古い連絡先を削除しました。",
        exampleVi: "Xóa liên hệ cũ."
      },
      窓口: {
        collocationJa: "窓口を設ける",
        collocationVi: "lập đầu mối",
        exampleJa: "注文の窓口をチームで一つにまとめました。",
        exampleVi: "Gom một mối."
      },
      協力会社: {
        collocationJa: "協力会社と組む",
        collocationVi: "hợp tác",
        exampleJa: "協力会社ごとに連絡先を分けて管理しています。",
        exampleVi: "Tách liên hệ."
      }
    },
    grammar: {
      "～を担当しております": {
        structureJa:
          "業務を表す名詞＋を担当しております。取引先に自分の仕事を紹介するとき、部署名だけでは分からない範囲を具体的に示します。例：注文の受付を担当しております。",
        contrastJa:
          "注文の受付を担当しております。／注文の受付を担当していらっしゃいます。　注文を受ける人と、メールを受け取る場所は別です。自己紹介のあとに「ご注文はチームのアドレスにお願いします」と続けると親切です。",
        contrastVi: "Khiêm mình, kính người.",
        pitfallVi: "Đừng dùng いらっしゃる cho mình."
      },
      "～ことになっております": {
        structureJa:
          "動詞の辞書形＋ことになっております。会社やチームですでに決まった手順を相手に説明するときに使います。自分だけの判断とは区別します。例：チームで注文を受けることになっております。",
        contrastJa:
          "チームで注文を受けることになっております。／チームで注文を受けることにしております。　個人のアドレスに注文が届いたら、チームで受ける理由も伝えましょう。「休みの者がいても、すぐに確認できるようにするためです」。",
        contrastVi: "Quy định và lựa chọn riêng.",
        pitfallVi: "Dùng thể từ điển, bỏ ます."
      }
    },
    productionTasks: [
      {
        promptJa:
          "展示会への参加を希望する会社から、申し込みは誰にすればいいか聞かれました。自分の役割を伝えてください。参加を希望する方は初めて連絡してきました。誰が受け付けるかを説明してから、書類をどこに送ればよいか案内しましょう。",
        promptVi: "Ai nhận đăng ký hội chợ?",
        modelJa: "今回の展示会は私が窓口になります。申込書をこちらにお送りください。",
        modelVi: "Tôi nhận đơn hội chợ."
      },
      {
        promptJa:
          "支店から本社に返品の受付が移ります。来月からどこに連絡すればいいか、取引先に案内してください。これまで支店に直接品物を送っていた方です。切り替わる時期をはっきり示し、新しい連絡方法も伝えましょう。",
        promptVi: "Báo nơi nhận trả hàng.",
        modelJa: "来月からは本社が返品の窓口となります。こちらの番号にお電話ください。",
        modelVi: "Tháng tới gọi trụ sở."
      }
    ]
  },
  "j3-w01-l04": {
    counterpart: {
      ja: "協力会社の担当者",
      vi: "Đại diện đối tác"
    },
    dialogue: [
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "先日のご注文について、お電話しました。",
        reading: "せんじつのごちゅうもんについて、おでんわしました。",
        vietnamese: "Tôi gọi về đơn hôm trước."
      },
      {
        speakerJa: "協力会社の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "数を変えたいのですが、営業にも電話が必要ですか。",
        reading: "かずをかえたいのですが、えいぎょうにもでんわがひつようですか。",
        vietnamese: "Đổi số lượng phải gọi kinh doanh nữa à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "いいえ。社内では営業部と連携します。",
        reading: "いいえ。しゃないではえいぎょうぶとれんけいします。",
        vietnamese: "Tôi phối hợp kinh doanh."
      },
      {
        speakerJa: "協力会社の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "では、ここでお願いしてもいいですか。",
        reading: "では、ここでおねがいしてもいいですか。",
        vietnamese: "Vậy nhờ chị nhé?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい、どの商品の数を変更なさいますか。",
        reading: "はい、どのしょうひんのかずをへんこうなさいますか。",
        vietnamese: "Đổi hàng nào?"
      },
      {
        speakerJa: "協力会社の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "青いケースだけ、半分にしてください。",
        reading: "あおいケースだけ、はんぶんにしてください。",
        vietnamese: "Giảm nửa số hộp xanh."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "白いケースは元の数でよろしいですね。",
        reading: "しろいケースはもとのかずでよろしいですね。",
        vietnamese: "Hộp trắng giữ nguyên ạ?"
      },
      {
        speakerJa: "協力会社の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "ええ、金額も変わりますよね。",
        reading: "ええ、きんがくもかわりますよね。",
        vietnamese: "Vâng, tiền cũng đổi nhỉ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "営業部に確認して、改めて金額をご案内します。",
        reading: "えいぎょうぶにかくにんして、あらためてきんがくをごあんないします。",
        vietnamese: "Tôi hỏi kinh doanh rồi báo giá lại."
      },
      {
        speakerJa: "協力会社の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "では、ご連絡をお待ちしています。",
        reading: "では、ごれんらくをおまちしています。",
        vietnamese: "Vậy tôi đợi tin."
      }
    ],
    vocabulary: {
      異動: {
        collocationJa: "異動の知らせ",
        collocationVi: "tin điều chuyển",
        exampleJa: "営業部への異動が決まり、商品について勉強しています。",
        exampleVi: "Học sản phẩm."
      },
      役割: {
        collocationJa: "役割を決める",
        collocationVi: "phân vai",
        exampleJa: "数量の変更を工場に伝える役割は誰が担いますか。",
        exampleVi: "Ai báo xưởng?"
      },
      前任者: {
        collocationJa: "前任者の記録",
        collocationVi: "hồ sơ cũ",
        exampleJa: "値引きの条件は前任者が表にまとめてくれました。",
        exampleVi: "Bảng chiết khấu."
      },
      引き継ぎ: {
        collocationJa: "引き継ぎを終える",
        collocationVi: "bàn giao xong",
        exampleJa: "営業との打ち合わせも引き継ぎに含まれています。",
        exampleVi: "Bàn giao cả họp."
      },
      窓口: {
        collocationJa: "窓口を設ける",
        collocationVi: "lập đầu mối",
        exampleJa: "返品については別の窓口をご案内いたします。",
        exampleVi: "Kênh trả hàng."
      },
      協力会社: {
        collocationJa: "協力会社と組む",
        collocationVi: "hợp tác",
        exampleJa: "協力会社にも変更後の数量を伝えました。",
        exampleVi: "Báo lượng mới."
      }
    },
    grammar: {
      "～を担当しております": {
        structureJa:
          "業務を表す名詞＋を担当しております。取引先に自分の仕事を紹介するとき、部署名だけでは分からない範囲を具体的に示します。例：数量の調整を担当しております。",
        contrastJa:
          "数量の調整を担当しております。／数量の調整を担当していらっしゃいます。　相手が知りたいのは、誰に変更を頼めばよいかです。「営業部です」と部署だけを答えず、自分がどこまで対応するかを伝えましょう。",
        contrastVi: "Khiêm mình, kính người.",
        pitfallVi: "Đừng dùng いらっしゃる cho mình."
      },
      "～ことになっております": {
        structureJa:
          "動詞の辞書形＋ことになっております。会社やチームですでに決まった手順を相手に説明するときに使います。自分だけの判断とは区別します。例：営業部に金額を確認することになっております。",
        contrastJa:
          "営業部に金額を確認することになっております。／営業部に金額を確認することにしております。　金額の確認が必要な理由を伝えてから、「本日中に私からご連絡します」と続けると、相手は次の連絡を待つことができます。",
        contrastVi: "Quy định và lựa chọn riêng.",
        pitfallVi: "Dùng thể từ điển, bỏ ます."
      }
    },
    productionTasks: [
      {
        promptJa:
          "納期の変更について工場にも連絡する必要があるかと聞かれました。自分が調整すると伝えてください。お客様は同じ内容を何度も説明するのは大変だと感じています。社内での調整とお客様にお願いしたいことを分けて伝えましょう。",
        promptVi: "Khách phải gọi xưởng?",
        modelJa: "社内では工場と連携しますので、変更のご希望は私にお伝えください。",
        modelVi: "Tôi sẽ bàn với xưởng."
      },
      {
        promptJa:
          "新しい包装を提案されました。どの部署と一緒に費用を調べるか、課長に報告してください。課長は新しい包装にいくらかかるのかを心配しています。相談する部署の名前に加え、いつまでに何を用意できるかを答えてください。",
        promptVi: "Báo ai cùng tính phí.",
        modelJa: "費用については購買部と連携して、来週までに見積もりを用意します。",
        modelVi: "Cùng thu mua lập dự toán."
      }
    ]
  },
  "j3-w01-l05": {
    counterpart: {
      ja: "協力会社の担当者",
      vi: "Đại diện đối tác"
    },
    dialogue: [
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "新しい注文書をご覧いただけましたか。",
        reading: "あたらしいちゅうもんしょをごらんいただけましたか。",
        vietnamese: "Anh xem đơn mới chưa?"
      },
      {
        speakerJa: "協力会社の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "はい。前のものと少し違いますね。",
        reading: "はい。まえのものとすこしちがいますね。",
        vietnamese: "Hơi khác bản cũ nhỉ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "記入例もございます。不明点があればお知らせください。",
        reading: "きにゅうれいもございます。ふめいてんがあればおしらせください。",
        vietnamese: "Có mẫu điền, chưa rõ cứ hỏi."
      },
      {
        speakerJa: "協力会社の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "では、右の欄には何を書けばいいですか。",
        reading: "では、みぎのらんにはなにをかけばいいですか。",
        vietnamese: "Cột phải điền gì?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "そちらは当社で記入することになっております。",
        reading: "そちらはとうしゃできにゅうすることになっております。",
        vietnamese: "Bên tôi sẽ điền."
      },
      {
        speakerJa: "協力会社の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "何も書かずに送っていいんですね。",
        reading: "なにもかかずにおくっていいんですね。",
        vietnamese: "Để trống gửi được nhỉ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい、左の欄にお名前だけお願いします。",
        reading: "はい、ひだりのらんにおなまえだけおねがいします。",
        vietnamese: "Vâng, chỉ ghi tên bên trái."
      },
      {
        speakerJa: "協力会社の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "会社名も入れたほうがいいですか。",
        reading: "かいしゃめいもいれたほうがいいですか。",
        vietnamese: "Cần cả tên công ty chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "会社名は上にありますので、お名前だけで結構です。",
        reading: "かいしゃめいはうえにありますので、おなまえだけでけっこうです。",
        vietnamese: "Trên có công ty rồi, chỉ cần tên."
      },
      {
        speakerJa: "協力会社の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "よく分かりました。すぐに送ります。",
        reading: "よくわかりました。すぐにおくります。",
        vietnamese: "Rõ rồi, tôi gửi ngay."
      }
    ],
    vocabulary: {
      異動: {
        collocationJa: "異動の知らせ",
        collocationVi: "tin điều chuyển",
        exampleJa: "異動したばかりの方にも分かるように記入例を付けます。",
        exampleVi: "Mẫu cho người mới."
      },
      役割: {
        collocationJa: "役割を決める",
        collocationVi: "phân vai",
        exampleJa: "注文書には納品先を確認する役割もあります。",
        exampleVi: "Kiểm nơi giao."
      },
      前任者: {
        collocationJa: "前任者の記録",
        collocationVi: "hồ sơ cũ",
        exampleJa: "前任者が使っていた書式を少し変えました。",
        exampleVi: "Sửa mẫu cũ."
      },
      引き継ぎ: {
        collocationJa: "引き継ぎを終える",
        collocationVi: "bàn giao xong",
        exampleJa: "引き継ぎの資料に書き方の説明を加えました。",
        exampleVi: "Thêm hướng dẫn."
      },
      窓口: {
        collocationJa: "窓口を設ける",
        collocationVi: "lập đầu mối",
        exampleJa: "用紙の下に相談窓口の番号が書いてあります。",
        exampleVi: "Số ở cuối."
      },
      協力会社: {
        collocationJa: "協力会社と組む",
        collocationVi: "hợp tác",
        exampleJa: "協力会社から届いた用紙には社名がありません。",
        exampleVi: "Thiếu tên công ty."
      }
    },
    grammar: {
      "～を担当しております": {
        structureJa:
          "業務を表す名詞＋を担当しております。取引先に自分の仕事を紹介するとき、部署名だけでは分からない範囲を具体的に示します。例：書類の確認を担当しております。",
        contrastJa:
          "書類の確認を担当しております。／書類の確認を担当していらっしゃいます。　書類を確認するのが自分なら「私が」と言えます。「お客様が担当しております」と言うと、お客様の動作に自分側の表現を使うことになります。",
        contrastVi: "Khiêm mình, kính người.",
        pitfallVi: "Đừng dùng いらっしゃる cho mình."
      },
      "～ことになっております": {
        structureJa:
          "動詞の辞書形＋ことになっております。会社やチームですでに決まった手順を相手に説明するときに使います。自分だけの判断とは区別します。例：右の欄は当社で記入することになっております。",
        contrastJa:
          "右の欄は当社で記入することになっております。／右の欄は当社で記入することにしております。　「書かないでください」だけでは理由が分かりません。誰が記入する欄なのかを先に説明してから、空けておくように頼むと自然です。",
        contrastVi: "Quy định và lựa chọn riêng.",
        pitfallVi: "Dùng thể từ điển, bỏ ます."
      }
    },
    productionTasks: [
      {
        promptJa:
          "初めて機械を使う方に説明書を渡します。操作に迷ったときに連絡できるよう、一言添えてください。使い方をまだ知らないと決めつけず、必要な場合にはいつでも相談できると伝えましょう。相手は取引先の担当者です。",
        promptVi: "Mời hỏi cách dùng máy.",
        modelJa: "操作について不明点がございましたら、いつでも私にお知らせください。",
        modelVi: "Chưa rõ cứ hỏi tôi."
      },
      {
        promptJa:
          "会場までの地図を送りました。道が分からない場合は電話で質問できると伝えてください。最寄りの駅から会場までの道が少し複雑です。相手が困った場合に、何をどのような方法で手伝えるかも伝えてください。",
        promptVi: "Mời gọi hỏi đường.",
        modelJa: "道順に不明な点があれば、お電話ください。駅からの道をご案内します。",
        modelVi: "Cứ gọi, tôi chỉ từ ga."
      }
    ]
  },
  "j3-w01-review": {
    dialogue: [
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "課長、協力会社へのあいさつの件でご相談があります。",
        reading: "かちょう、きょうりょくがいしゃへのあいさつのけんでごそうだんがあります。",
        vietnamese: "Xin bàn cách chào."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng ban",
        voice: "male",
        japanese: "どんなことが気になっていますか。",
        reading: "どんなことがきになっていますか。",
        vietnamese: "Có gì băn khoăn?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "佐藤さんの名前を出してもいいでしょうか。",
        reading: "さとうさんのなまえをだしてもいいでしょうか。",
        vietnamese: "Có nên nhắc anh Sato?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng ban",
        voice: "male",
        japanese: "ええ、先方は長くお世話になっていますからね。",
        reading: "ええ、せんぽうはながくおせわになっていますからね。",
        vietnamese: "Nên, họ giúp ta lâu rồi."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "前任の佐藤から、注文の受付を引き継ぎました。",
        reading: "ぜんにんのさとうから、ちゅうもんのうけつけをひきつぎました。",
        vietnamese: "Tôi nhận việc tiếp nhận đơn từ Sato."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng ban",
        voice: "male",
        japanese: "いいですね。価格の相談も受けるんですか。",
        reading: "いいですね。かかくのそうだんもうけるんですか。",
        vietnamese: "Được đấy. Có nhận hỏi giá?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。私が窓口になり、営業部に確認します。",
        reading: "はい。わたしがまどぐちになり、えいぎょうぶにかくにんします。",
        vietnamese: "Tôi nhận rồi hỏi kinh doanh."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng ban",
        voice: "male",
        japanese: "そこまで話せば、先方も安心するでしょう。",
        reading: "そこまではなせば、せんぽうもあんしんするでしょう。",
        vietnamese: "Nói vậy họ sẽ yên tâm."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "最後に、質問がないか伺ってみます。",
        reading: "さいごに、しつもんがないかうかがってみます。",
        vietnamese: "Cuối cùng tôi sẽ mời hỏi."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng ban",
        voice: "male",
        japanese: "では、午後の打ち合わせでお願いします。",
        reading: "では、ごごのうちあわせでおねがいします。",
        vietnamese: "Vậy nhờ cô trong buổi họp chiều."
      }
    ],
    vocabulary: {
      異動: {
        collocationJa: "異動の知らせ",
        collocationVi: "tin điều chuyển",
        exampleJa: "来月の異動については、朝の会議で発表します。",
        exampleVi: "Báo lúc họp sáng."
      },
      役割: {
        collocationJa: "役割を決める",
        collocationVi: "phân vai",
        exampleJa: "最初の訪問では、二人の役割を説明しました。",
        exampleVi: "Giải thích vai trò."
      },
      前任者: {
        collocationJa: "前任者の記録",
        collocationVi: "hồ sơ cũ",
        exampleJa: "前任者と一緒に工場を訪ねることになりました。",
        exampleVi: "Cùng thăm xưởng."
      },
      引き継ぎ: {
        collocationJa: "引き継ぎを終える",
        collocationVi: "bàn giao xong",
        exampleJa: "引き継ぎが済んだ案件から順にご紹介します。",
        exampleVi: "Giới thiệu lần lượt."
      },
      窓口: {
        collocationJa: "窓口を設ける",
        collocationVi: "lập đầu mối",
        exampleJa: "価格交渉の窓口は営業部に残ります。",
        exampleVi: "Kinh doanh lo giá."
      },
      協力会社: {
        collocationJa: "協力会社と組む",
        collocationVi: "hợp tác",
        exampleJa: "協力会社の担当者にも自己紹介をお願いしました。",
        exampleVi: "Mời tự giới thiệu."
      }
    },
    grammar: {
      "～を担当しております": {
        structureJa:
          "業務を表す名詞＋を担当しております。取引先に自分の仕事を紹介するとき、部署名だけでは分からない範囲を具体的に示します。例：取引先への連絡を担当しております。",
        contrastJa:
          "取引先への連絡を担当しております。／取引先への連絡を担当していらっしゃいます。　社内では「佐藤さんから引き継ぎました」と言えます。協力会社には「前任の佐藤から」と伝え、名前のあとに「さん」を付けません。",
        contrastVi: "Khiêm mình, kính người.",
        pitfallVi: "Đừng dùng いらっしゃる cho mình."
      },
      "～ことになっております": {
        structureJa:
          "動詞の辞書形＋ことになっております。会社やチームですでに決まった手順を相手に説明するときに使います。自分だけの判断とは区別します。例：訪問の前に電話をかけることになっております。",
        contrastJa:
          "訪問の前に電話をかけることになっております。／訪問の前に電話をかけることにしております。　訪問のたびに守る手順なら、決まりとして伝えます。今度の訪問だけ相手の都合を聞きたい場合は「お電話してもよろしいですか」と尋ねます。",
        contrastVi: "Quy định và lựa chọn riêng.",
        pitfallVi: "Dùng thể từ điển, bỏ ます."
      }
    },
    productionTasks: [
      {
        promptJa:
          "新しく研修の担当になりました。前の担当者の名前を挙げ、参加者からの質問を受け付けてください。前の担当者は森さんです。参加者は社外の方で、日程の変更があるかもしれないと心配しています。質問の例を一つ挙げ、遠慮せずに問い合わせてもらえるように話しましょう。",
        promptVi: "Nhận bàn giao đào tạo.",
        modelJa: "前任の森から研修を引き継ぎました。日程などに不明点があればお知らせください。",
        modelVi: "Tôi thay Mori, cứ hỏi lịch."
      },
      {
        promptJa:
          "会場の予約と設備の手配をまとめて依頼されました。自分の役割と社内の協力先を説明してください。会場はあなたが予約しますが、設備は総務部の協力が必要です。相手がそれぞれの部署に連絡する必要があるのかどうか、迷わないように案内してください。",
        promptVi: "Ai lo phòng và thiết bị?",
        modelJa: "私が予約の窓口になります。設備については総務部と連携して手配します。",
        modelVi: "Tôi nhận đặt, hành chính lo thiết bị."
      }
    ]
  },
  "j3-w01-checkpoint": {
    counterpart: {
      ja: "協力会社の担当者",
      vi: "Đại diện đối tác"
    },
    dialogue: [
      {
        speakerJa: "協力会社の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "大阪に移った佐藤さんから、こちらの番号を聞きました。",
        reading: "おおさかにうつったさとうさんから、こちらのばんごうをききました。",
        vietnamese: "Sato ở Osaka cho số này."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "お電話ありがとうございます。今月から注文を担当しております、ファムです。",
        reading:
          "おでんわありがとうございます。こんげつからちゅうもんをたんとうしております、ファムです。",
        vietnamese: "Cảm ơn anh. Tôi là Phạm, mới nhận đơn tháng này."
      },
      {
        speakerJa: "協力会社の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "前にお願いしたサンプルの件も分かりますか。",
        reading: "まえにおねがいしたサンプルのけんもわかりますか。",
        vietnamese: "Chị biết vụ hàng mẫu chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい、佐藤から引き継いでおります。白いケースですね。",
        reading: "はい、さとうからひきついでおります。しろいケースですね。",
        vietnamese: "Vâng, Sato bàn giao hộp trắng."
      },
      {
        speakerJa: "協力会社の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "そうです。今後もこちらに電話すればいいですか。",
        reading: "そうです。こんごもこちらにでんわすればいいですか。",
        vietnamese: "Sau này vẫn gọi đây à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい、サンプルも私が窓口です。",
        reading: "はい、サンプルもわたしがまどぐちです。",
        vietnamese: "Vâng, tôi nhận cả hàng mẫu."
      },
      {
        speakerJa: "協力会社の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "価格については、どなたに伺えばいいでしょう。",
        reading: "かかくについては、どなたにうかがえばいいでしょう。",
        vietnamese: "Hỏi giá thì gặp ai?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "私にお知らせください。営業部と相談のうえ、お答えします。",
        reading: "わたしにおしらせください。えいぎょうぶとそうだんのうえ、おこたえします。",
        vietnamese: "Cứ hỏi tôi, tôi sẽ bàn với kinh doanh."
      },
      {
        speakerJa: "協力会社の担当者",
        speakerVi: "Đại diện đối tác",
        voice: "male",
        japanese: "それなら、まとめてメールで質問してもいいですか。",
        reading: "それなら、まとめてメールでしつもんしてもいいですか。",
        vietnamese: "Vậy tôi gửi chung câu hỏi nhé?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "もちろんです。ほかにも気になる点があれば、お書きください。",
        reading: "もちろんです。ほかにもきになるてんがあれば、おかきください。",
        vietnamese: "Vâng, anh cứ ghi thêm điều cần hỏi."
      }
    ],
    vocabulary: {
      異動: {
        collocationJa: "異動の知らせ",
        collocationVi: "tin điều chuyển",
        exampleJa: "異動先の大阪から新しい名刺が届きました。",
        exampleVi: "Thẻ từ Osaka."
      },
      役割: {
        collocationJa: "役割を決める",
        collocationVi: "phân vai",
        exampleJa: "試作品の色を選ぶのは企画部の役割です。",
        exampleVi: "Chọn màu mẫu."
      },
      前任者: {
        collocationJa: "前任者の記録",
        collocationVi: "hồ sơ cũ",
        exampleJa: "前任者への質問は今週中にまとめてください。",
        exampleVi: "Gom câu hỏi."
      },
      引き継ぎ: {
        collocationJa: "引き継ぎを終える",
        collocationVi: "bàn giao xong",
        exampleJa: "サンプルを見ながら引き継ぎを進めています。",
        exampleVi: "Xem mẫu bàn giao."
      },
      窓口: {
        collocationJa: "窓口を設ける",
        collocationVi: "lập đầu mối",
        exampleJa: "海外の窓口でも日本語でご相談いただけます。",
        exampleVi: "Nhận tiếng Nhật."
      },
      協力会社: {
        collocationJa: "協力会社と組む",
        collocationVi: "hợp tác",
        exampleJa: "協力会社に送る箱には見本と書いてください。",
        exampleVi: "Ghi hàng mẫu."
      }
    },
    grammar: {
      "～を担当しております": {
        structureJa:
          "業務を表す名詞＋を担当しております。取引先に自分の仕事を紹介するとき、部署名だけでは分からない範囲を具体的に示します。例：サンプルの発送を担当しております。",
        contrastJa:
          "サンプルの発送を担当しております。／サンプルの発送を担当していらっしゃいます。　「発送を担当しております」は仕事の範囲を示します。「発送しております」だけでは、すでに荷物を送っているという意味にも取れます。",
        contrastVi: "Khiêm mình, kính người.",
        pitfallVi: "Đừng dùng いらっしゃる cho mình."
      },
      "～ことになっております": {
        structureJa:
          "動詞の辞書形＋ことになっております。会社やチームですでに決まった手順を相手に説明するときに使います。自分だけの判断とは区別します。例：質問にはまとめて答えることになっております。",
        contrastJa:
          "質問にはまとめて答えることになっております。／質問にはまとめて答えることにしております。　回答をまとめるのが会社の方針か、自分の工夫かを考えましょう。相手を待たせる場合は、いつまでに答えるかも一緒に伝えます。",
        contrastVi: "Quy định và lựa chọn riêng.",
        pitfallVi: "Dùng thể từ điển, bỏ ます."
      }
    },
    productionTasks: [
      {
        promptJa:
          "新しい取引先に名刺を渡す場面です。今週から輸出の手続きを受け持っていることと連絡先を伝えてください。相手は急ぎの相談があるときに、誰に電話すればよいか知りたがっています。いつから何を担当しているかを述べ、名刺のどこを見ればよいかも示してください。",
        promptVi: "Giới thiệu đầu mối xuất khẩu.",
        modelJa:
          "今週から輸出の手続きを担当しております。お問い合わせは名刺の番号にお願いいたします。",
        modelVi: "Tôi lo xuất khẩu, gọi số trên thẻ."
      },
      {
        promptJa:
          "以前の担当者に相談した検査の件を心配しているお客様に、引き継ぎと今後の対応を説明してください。林さんの異動後も検査が予定どおり進むのかと聞かれました。まだ結果は出ていません。確認できている事実と、これからどの部署と相談して何をするのかを分けて伝えましょう。",
        promptVi: "Trấn an khách về kiểm tra.",
        modelJa: "検査の件は前任の林から引き継ぎました。品質管理部と連携して結果をご報告します。",
        modelVi: "Tôi nhận từ Hayashi, sẽ báo kết quả."
      }
    ]
  }
};
