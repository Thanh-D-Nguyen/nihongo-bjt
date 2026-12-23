import type { PilotLesson } from "../index.js";

export const J3_W02: Readonly<Record<string, PilotLesson>> = {
  "j3-w02-l01": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "会議の資料、なるべく早くお願いします。",
        reading: "かいぎのしりょう、なるべくはやくおねがいします。",
        vietnamese: "Làm sớm tài liệu họp nhé."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "今日中という理解でよろしいですか。",
        reading: "きょうじゅうというりかいでよろしいですか。",
        vietnamese: "Trong hôm nay ạ?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "ええ、夕方には目を通したいんです。",
        reading: "ええ、ゆうがたにはめをとおしたいんです。",
        vietnamese: "Chiều tôi muốn xem."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、四時までにお持ちします。",
        reading: "では、よじまでにおもちします。",
        vietnamese: "Tôi mang đến trước bốn giờ."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "一覧表は間に合いそうですか。",
        reading: "いちらんひょうはまにあいそうですか。",
        vietnamese: "Bảng có kịp không?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "大阪のデータだけ、明日になります。",
        reading: "おおさかのデータだけ、あしたになります。",
        vietnamese: "Riêng Osaka mai mới có."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "そこはまだ空けておいてください。",
        reading: "そこはまだあけておいてください。",
        vietnamese: "Cứ để trống phần đó."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "理由を書いておきましょうか。",
        reading: "りゆうをかいておきましょうか。",
        vietnamese: "Tôi ghi lý do nhé?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "そうですね。いつ入るかもお願いします。",
        reading: "そうですね。いつはいるかもおねがいします。",
        vietnamese: "Ghi cả lúc có số liệu nhé."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、明日の午前と入れておきます。",
        reading: "では、あしたのごぜんといれておきます。",
        vietnamese: "Tôi sẽ ghi sáng mai."
      }
    ],
    vocabulary: {
      優先順位: {
        collocationJa: "優先順位を決める",
        collocationVi: "xếp ưu tiên",
        exampleJa: "締め切りが重なったら、課長と優先順位を決めましょう。",
        exampleVi: "Trùng hạn thì hỏi sếp."
      },
      完成基準: {
        collocationJa: "完成基準を示す",
        collocationVi: "nêu tiêu chí",
        exampleJa: "初稿の完成基準を例で示してもらいました。",
        exampleVi: "Có mẫu bản đầu."
      },
      対象者: {
        collocationJa: "対象者を絞る",
        collocationVi: "thu hẹp đối tượng",
        exampleJa: "時間がないので、調査の対象者を新入社員に絞ります。",
        exampleVi: "Chỉ hỏi nhân viên mới."
      },
      概要: {
        collocationJa: "概要を送る",
        collocationVi: "gửi tóm tắt",
        exampleJa: "会議が終わり次第、欠席者に概要を送ります。",
        exampleVi: "Gửi người vắng."
      },
      詳細: {
        collocationJa: "詳細を待つ",
        collocationVi: "đợi chi tiết",
        exampleJa: "日程の詳細を待たずに、先に会場を予約しました。",
        exampleVi: "Đặt chỗ trước."
      },
      裁量: {
        collocationJa: "現場の裁量",
        collocationVi: "quyền tại chỗ",
        exampleJa: "休憩の開始時刻は現場の裁量で変えられます。",
        exampleVi: "Được đổi giờ nghỉ."
      }
    },
    grammar: {
      "～という理解でよろしいですか": {
        structureJa:
          "普通形＋という理解でよろしいですか。相手の指示を自分の言葉に置き換えて、解釈が合っているか確かめます。締め切りを聞き返すときは、何をどこまで仕上げるかも添えます。",
        contrastJa: "今日中に下書きを出すという理解でよろしいですか。／今日中に下書きを出します。",
        contrastVi: "Hỏi hạn và cam kết.",
        pitfallVi: "今日中 là trong hôm nay, không phải từ hôm nay."
      },
      "～を優先して": {
        structureJa:
          "名詞＋を優先して＋動作。比べる対象には「より」を付けます。順番を相談するときは、後に回す仕事も具体的に示します。数字を先に見たい人には、写真が後になることも伝えましょう。",
        contrastJa:
          "写真の整理より一覧の作成を優先してください。／一覧の作成より写真の整理を優先してください。",
        contrastVi: "Bảng trước ảnh.",
        pitfallVi: "Đặt を sau việc làm trước."
      }
    },
    productionTasks: [
      {
        promptJa:
          "午前の便に間に合うように見本を用意するよう言われました。集荷は十時です。準備を終える時刻を少し早めに設定し、課長に確かめてください。集荷の時刻をそのまま答えると、箱に詰めたり伝票を貼ったりする時間がありません。どの作業を終える時刻なのか、主語を省いても伝わるようにしましょう。",
        promptVi: "Chốt giờ chuẩn bị mẫu.",
        modelJa: "九時半までに見本をそろえるという理解でよろしいですか。",
        modelVi: "Đủ mẫu trước chín rưỡi ạ?"
      },
      {
        promptJa:
          "週末までに返事が欲しいそうです。先方は土日が休みです。営業日のうちに答えるつもりで、具体的な曜日を挙げて確認してください。「週末」が金曜日の業務終了時を指すのか、日曜日の夜を指すのかで、返事を送る日が変わります。自分の解釈が正しいと決めつけないでください。",
        promptVi: "Hỏi hạn trả lời.",
        modelJa: "金曜日の夕方までにお返事するという理解でよろしいでしょうか。",
        modelVi: "Trả lời trước chiều thứ sáu ạ?"
      }
    ]
  },
  "j3-w02-l02": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "ファムさん、先にこの図を直せますか。",
        reading: "ファムさん、さきにこのずをなおせますか。",
        vietnamese: "Phạm sửa hình này trước được chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "現在の作業より優先しますか。",
        reading: "げんざいのさぎょうよりゆうせんしますか。",
        vietnamese: "Ưu tiên hơn việc đang làm ạ?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "今は何をしていますか。",
        reading: "いまはなにをしていますか。",
        vietnamese: "Đang làm gì thế?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "注文書を確認しているところです。",
        reading: "ちゅうもんしょをかくにんしているところです。",
        vietnamese: "Tôi đang kiểm đơn hàng."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "そちらの期限はいつでしたか。",
        reading: "そちらのきげんはいつでしたか。",
        vietnamese: "Đơn đó hạn khi nào nhỉ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "あさっての朝です。",
        reading: "あさってのあさです。",
        vietnamese: "Sáng ngày kia."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "それなら、図を優先してください。",
        reading: "それなら、ずをゆうせんしてください。",
        vietnamese: "Vậy ưu tiên hình nhé."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "赤い線の位置を変えるんですね。",
        reading: "あかいせんのいちをかえるんですね。",
        vietnamese: "Đổi vị trí vạch đỏ ạ?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "はい。もう少し右にお願いします。",
        reading: "はい。もうすこしみぎにおねがいします。",
        vietnamese: "Đúng, sang phải chút nữa."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "直したら、注文書の確認に戻ります。",
        reading: "なおしたら、ちゅうもんしょのかくにんにもどります。",
        vietnamese: "Sửa xong tôi kiểm đơn tiếp."
      }
    ],
    vocabulary: {
      優先順位: {
        collocationJa: "優先順位を変える",
        collocationVi: "đổi ưu tiên",
        exampleJa: "急な注文が入り、発送の優先順位を変えました。",
        exampleVi: "Đổi thứ tự gửi."
      },
      完成基準: {
        collocationJa: "完成基準を満たす",
        collocationVi: "đạt chuẩn",
        exampleJa: "急いでも、完成基準を満たすまでは提出できません。",
        exampleVi: "Đạt mới nộp."
      },
      対象者: {
        collocationJa: "対象者を分ける",
        collocationVi: "chia nhóm",
        exampleJa: "経験に応じて研修の対象者を二つに分けます。",
        exampleVi: "Chia theo kinh nghiệm."
      },
      概要: {
        collocationJa: "概要をつかむ",
        collocationVi: "nắm ý chính",
        exampleJa: "資料を全部読む前に、目次で概要をつかんでください。",
        exampleVi: "Xem mục lục trước."
      },
      詳細: {
        collocationJa: "詳細を省く",
        collocationVi: "lược chi tiết",
        exampleJa: "速報では調査方法の詳細を省きました。",
        exampleVi: "Tin nhanh lược cách khảo sát."
      },
      裁量: {
        collocationJa: "裁量を与える",
        collocationVi: "trao quyền",
        exampleJa: "急な依頼にも対応できるように担当者に裁量を与えます。",
        exampleVi: "Trao quyền xử lý gấp."
      }
    },
    grammar: {
      "～という理解でよろしいですか": {
        structureJa:
          "普通形＋という理解でよろしいですか。相手の指示を自分の言葉に置き換えて、解釈が合っているか確かめます。自分の希望を伝える前に、延期してよいか相手の判断を聞きます。",
        contrastJa:
          "注文書は明日確認するという理解でよろしいですか。／注文書は明日確認したいです。",
        contrastVi: "Hỏi lại và nêu ý muốn.",
        pitfallVi: "Bỏ ます trước という."
      },
      "～を優先して": {
        structureJa:
          "名詞＋を優先して＋動作。比べる対象には「より」を付けます。順番を相談するときは、後に回す仕事も具体的に示します。途中の作業に戻れるように、再開の時刻も決めておきます。",
        contrastJa:
          "注文書の確認より図の修正を優先してください。／図の修正より注文書の確認を優先してください。",
        contrastVi: "Sửa hình trước.",
        pitfallVi: "より đánh dấu việc xếp sau."
      }
    },
    productionTasks: [
      {
        promptJa:
          "会議室を予約している途中で、来客のお茶を頼まれました。どちらもすぐには終わりません。両方の仕事を挙げて順番を相談してください。お茶を出すまでにお客様を待たせることになります。一方、予約を中断すると希望の部屋が取れないかもしれません。自分で決めず、上司の判断を求めましょう。",
        promptVi: "Hỏi việc nào trước.",
        modelJa: "会議室の予約よりも、お茶の準備を優先してよろしいですか。",
        modelVi: "Pha trà trước khi đặt phòng ạ?"
      },
      {
        promptJa:
          "発送の準備中に電話の記録を頼まれました。集荷まで十分しかありません。理由を添えて、先に済ませたい仕事を申し出てください。電話の記録を断る必要はありません。集荷を逃すと次の便まで待つことになるので、急いでいる理由が先に相手に伝わるように話しましょう。",
        promptVi: "Xin gửi hàng trước.",
        modelJa: "もうすぐ集荷ですので、発送の準備を優先してもよろしいでしょうか。",
        modelVi: "Sắp lấy hàng, xin ưu tiên đóng gói."
      }
    ]
  },
  "j3-w02-l03": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "午後の説明に使う資料をまとめてください。",
        reading: "ごごのせつめいにつかうしりょうをまとめてください。",
        vietnamese: "Soạn tài liệu thuyết trình chiều nay."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "部長向けの概要でよろしいでしょうか。",
        reading: "ぶちょうむけのがいようでよろしいでしょうか。",
        vietnamese: "Bản tóm tắt cho trưởng phòng ạ?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "ええ、今回は営業部の部長も来ます。",
        reading: "ええ、こんかいはえいぎょうぶのぶちょうもきます。",
        vietnamese: "Vâng, có cả trưởng phòng kinh doanh."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、最初に商品の写真を入れますね。",
        reading: "では、さいしょにしょうひんのしゃしんをいれますね。",
        vietnamese: "Tôi để ảnh sản phẩm trước nhé."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "写真よりも価格が気になると思いますよ。",
        reading: "しゃしんよりもかかくがきになるとおもいますよ。",
        vietnamese: "Chắc họ quan tâm giá hơn."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "前の価格と並べてみましょうか。",
        reading: "まえのかかくとならべてみましょうか。",
        vietnamese: "Đặt cạnh giá cũ nhé?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "それなら違いがすぐ分かりますね。",
        reading: "それならちがいがすぐわかりますね。",
        vietnamese: "Thế sẽ thấy ngay chênh lệch."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "変更の理由も必要でしょうか。",
        reading: "へんこうのりゆうもひつようでしょうか。",
        vietnamese: "Cần cả lý do đổi giá chứ ạ?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "そこは私が口頭で説明します。",
        reading: "そこはわたしがこうとうでせつめいします。",
        vietnamese: "Tôi sẽ nói phần đó."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、一覧表の下に写真を入れます。",
        reading: "では、いちらんひょうのしたにしゃしんをいれます。",
        vietnamese: "Vậy tôi đặt ảnh dưới bảng."
      }
    ],
    vocabulary: {
      優先順位: {
        collocationJa: "優先順位が高い",
        collocationVi: "ưu tiên cao",
        exampleJa: "役員の質問の中では、費用に関するものの優先順位が高いです。",
        exampleVi: "Ưu tiên chi phí."
      },
      完成基準: {
        collocationJa: "完成基準をそろえる",
        collocationVi: "thống nhất chuẩn",
        exampleJa: "各部署の報告書の完成基準をそろえましょう。",
        exampleVi: "Chung chuẩn báo cáo."
      },
      対象者: {
        collocationJa: "対象者を明記する",
        collocationVi: "ghi rõ đối tượng",
        exampleJa: "案内には講座の対象者を明記してください。",
        exampleVi: "Ghi ai được học."
      },
      概要: {
        collocationJa: "概要を説明する",
        collocationVi: "nêu đại ý",
        exampleJa: "新しい制度の概要を図で説明すると分かりやすくなります。",
        exampleVi: "Dùng hình dễ hiểu."
      },
      詳細: {
        collocationJa: "詳細に触れる",
        collocationVi: "đề cập chi tiết",
        exampleJa: "社外の方には開発の詳細に触れないようにしています。",
        exampleVi: "Kín thông tin phát triển."
      },
      裁量: {
        collocationJa: "個人の裁量",
        collocationVi: "quyền cá nhân",
        exampleJa: "配布先を個人の裁量で増やすことはできません。",
        exampleVi: "Cấm tự gửi thêm."
      }
    },
    grammar: {
      "～という理解でよろしいですか": {
        structureJa:
          "普通形＋という理解でよろしいですか。相手の指示を自分の言葉に置き換えて、解釈が合っているか確かめます。資料を読む人と会場で説明を聞く人が同じとは限りません。",
        contrastJa: "読み手は営業部長だという理解でよろしいですか。／営業部長に説明します。",
        contrastVi: "Người đọc và người nghe.",
        pitfallVi: "Danh từ đi với だという."
      },
      "～を優先して": {
        structureJa:
          "名詞＋を優先して＋動作。比べる対象には「より」を付けます。順番を相談するときは、後に回す仕事も具体的に示します。相手が判断に使う情報を先に示すと、短い説明でも要点が伝わります。",
        contrastJa:
          "商品の紹介より価格の説明を優先してください。／価格の説明より商品の紹介を優先してください。",
        contrastVi: "Giá trước sản phẩm.",
        pitfallVi: "Đừng nhầm 優先 với 省略."
      }
    },
    productionTasks: [
      {
        promptJa:
          "工場見学の案内を作ります。参加するのは初めて工場に来る学生だと聞きました。読み手を明示して、内容の深さを相談してください。学生には製品名を並べるより、工場で何を作っているかを伝えるほうが役立ちます。社員が使う詳しい作業手順書まで必要か、作り始める前に確かめましょう。",
        promptVi: "Hỏi mức độ chi tiết.",
        modelJa: "学生向けに、工場の概要だけを紹介すればよろしいでしょうか。",
        modelVi: "Chỉ giới thiệu sơ cho sinh viên ạ?"
      },
      {
        promptJa:
          "支店から新制度の資料を頼まれました。店長だけが読むなら短い説明で足ります。想定している読者と分量を一度に確認してください。支店の全員に配る資料なら、実際の手続きも必要です。店長が会議で目を通すだけの場合を想定し、相手が分量を具体的に想像できるようにしてください。",
        promptVi: "Chốt người đọc và độ dài.",
        modelJa: "店長向けに一枚にまとめた概要でよろしいですか。",
        modelVi: "Một trang cho quản lý cửa hàng ạ?"
      }
    ]
  },
  "j3-w02-l04": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "この一覧表、先月のデータも入れてください。",
        reading: "このいちらんひょう、せんげつのデータもいれてください。",
        vietnamese: "Thêm tháng trước vào bảng nhé."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "数字は確定値だけを載せますか。",
        reading: "すうじはかくていちだけをのせますか。",
        vietnamese: "Chỉ ghi số đã chốt ạ?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "まだ決まっていないものがありますか。",
        reading: "まだきまっていないものがありますか。",
        vietnamese: "Còn số nào chưa chốt à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "送料が変わるかもしれません。",
        reading: "そうりょうがかわるかもしれません。",
        vietnamese: "Phí gửi có thể đổi."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "今の金額で合計を出すと困りますね。",
        reading: "いまのきんがくでごうけいをだすとこまりますね。",
        vietnamese: "Vậy cộng theo mức này thì khó nhỉ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "送料は別の欄に移しましょうか。",
        reading: "そうりょうはべつのらんにうつしましょうか。",
        vietnamese: "Tách phí gửi ra ô riêng nhé?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "ええ、合計には入れないでください。",
        reading: "ええ、ごうけいにはいれないでください。",
        vietnamese: "Được, đừng cộng vào tổng."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "一覧表の上にもその点を書きます。",
        reading: "いちらんひょうのうえにもそのてんをかきます。",
        vietnamese: "Tôi sẽ ghi chú trên bảng."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "金額が決まったらどうしますか。",
        reading: "きんがくがきまったらどうしますか。",
        vietnamese: "Chốt phí rồi làm sao?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "送料を入れて、改めて計算します。",
        reading: "そうりょうをいれて、あらためてけいさんします。",
        vietnamese: "Tôi tính lại cả phí gửi."
      }
    ],
    vocabulary: {
      優先順位: {
        collocationJa: "優先順位を付ける",
        collocationVi: "xếp ưu tiên",
        exampleJa: "金額の大きさで確認作業に優先順位を付けました。",
        exampleVi: "Xếp theo số tiền."
      },
      完成基準: {
        collocationJa: "完成基準を定める",
        collocationVi: "đặt chuẩn",
        exampleJa: "入力ミスを防ぐため、一覧の完成基準を定めました。",
        exampleVi: "Đặt chuẩn tránh lỗi."
      },
      対象者: {
        collocationJa: "対象者の人数",
        collocationVi: "số người",
        exampleJa: "手当の対象者の人数を月末に集計します。",
        exampleVi: "Đếm người hưởng phụ cấp."
      },
      概要: {
        collocationJa: "概要を記す",
        collocationVi: "ghi tóm tắt",
        exampleJa: "冒頭に計算方法の概要を記しました。",
        exampleVi: "Đầu bài nêu cách tính."
      },
      詳細: {
        collocationJa: "詳細を確認する",
        collocationVi: "kiểm chi tiết",
        exampleJa: "金額が合わず、経理に支払いの詳細を確認しました。",
        exampleVi: "Hỏi kế toán vì lệch."
      },
      裁量: {
        collocationJa: "裁量の範囲",
        collocationVi: "phạm vi tự quyết",
        exampleJa: "値引きは店長の裁量の範囲を超えています。",
        exampleVi: "Giảm giá vượt quyền."
      }
    },
    grammar: {
      "～という理解でよろしいですか": {
        structureJa:
          "普通形＋という理解でよろしいですか。相手の指示を自分の言葉に置き換えて、解釈が合っているか確かめます。合計を出す前の確認と、計算が終わった後の報告を区別します。",
        contrastJa: "送料を含めないという理解でよろしいですか。／送料を含めませんでした。",
        contrastVi: "Hỏi trước và báo sau.",
        pitfallVi: "Phủ định dùng ないという."
      },
      "～を優先して": {
        structureJa:
          "名詞＋を優先して＋動作。比べる対象には「より」を付けます。順番を相談するときは、後に回す仕事も具体的に示します。配布を急いでいるときも、間違いがあれば先に直します。",
        contrastJa:
          "資料の配布より金額の確認を優先してください。／金額の確認より資料の配布を優先してください。",
        contrastVi: "Kiểm rồi phát.",
        pitfallVi: "確認を優先して khác 確認してから về trọng tâm."
      }
    },
    productionTasks: [
      {
        promptJa:
          "展示会の参加者には返事を待っている方もいます。名簿を作る前に、出席が決まった方に限ってよいか確認してください。案内を送った人の数と、参加する人の数は違います。返事のない人を欠席と決めつけず、今の段階でどの人を名簿に入れるのかに絞って聞きましょう。",
        promptVi: "Hỏi ai được ghi tên.",
        modelJa: "名簿には出席が確定した方だけを載せればよろしいですか。",
        modelVi: "Chỉ ghi người chắc chắn dự ạ?"
      },
      {
        promptJa:
          "予算表に来月の費用を入れるよう頼まれました。見積もりの段階の金額もあります。確定分との区別がつく書き方を提案してください。二種類の金額を同じ欄に入れると、すべての支払いが決まったように見えます。見込みの数字を削らずに、読み手が違いを判断できるようにしましょう。",
        promptVi: "Đề xuất tách số dự tính.",
        modelJa: "確定した費用と見込みの費用を分けて記載してもよろしいですか。",
        modelVi: "Tách chi phí đã chốt và dự kiến nhé?"
      }
    ]
  },
  "j3-w02-l05": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "説明の順番が少し気になります。",
        reading: "せつめいのじゅんばんがすこしきになります。",
        vietnamese: "Tôi hơi băn khoăn về trình tự."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "構成はこちらで決めてもよろしいですか。",
        reading: "こうせいはこちらできめてもよろしいですか。",
        vietnamese: "Tôi tự chọn bố cục được chứ ạ?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "何か案があるんですか。",
        reading: "なにかあんがあるんですか。",
        vietnamese: "Có ý tưởng gì à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "結論を先に出したいと思います。",
        reading: "けつろんをさきにだしたいとおもいます。",
        vietnamese: "Tôi muốn nêu kết luận trước."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "今は最後のページにありますね。",
        reading: "いまはさいごのページにありますね。",
        vietnamese: "Giờ đang ở trang cuối nhỉ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。そこを最初に持ってきます。",
        reading: "はい。そこをさいしょにもってきます。",
        vietnamese: "Vâng, tôi chuyển lên đầu."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "詳しい説明はどこに入れますか。",
        reading: "くわしいせつめいはどこにいれますか。",
        vietnamese: "Phần chi tiết để đâu?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "図のあとに続けるのはどうでしょうか。",
        reading: "ずのあとにつづけるのはどうでしょうか。",
        vietnamese: "Để ngay sau hình thì sao ạ?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "いいですね。ただ、表紙はそのままで。",
        reading: "いいですね。ただ、ひょうしはそのままで。",
        vietnamese: "Được, giữ nguyên bìa nhé."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "表紙の次に結論を入れますね。",
        reading: "ひょうしのつぎにけつろんをいれますね。",
        vietnamese: "Vậy kết luận ngay sau bìa."
      }
    ],
    vocabulary: {
      優先順位: {
        collocationJa: "優先順位を見直す",
        collocationVi: "xem lại ưu tiên",
        exampleJa: "読者の意見を受けて、掲載記事の優先順位を見直しました。",
        exampleVi: "Xếp lại bài đăng."
      },
      完成基準: {
        collocationJa: "完成基準を共有する",
        collocationVi: "chia sẻ chuẩn",
        exampleJa: "編集を始める前にチームで完成基準を共有します。",
        exampleVi: "Thống nhất trước khi sửa."
      },
      対象者: {
        collocationJa: "対象者に合わせる",
        collocationVi: "theo đối tượng",
        exampleJa: "研修の対象者に合わせて、使う用語を変えます。",
        exampleVi: "Đổi từ theo lớp."
      },
      概要: {
        collocationJa: "概要をまとめる",
        collocationVi: "tóm lược",
        exampleJa: "新企画の概要を一枚にまとめてください。",
        exampleVi: "Gói trong một trang."
      },
      詳細: {
        collocationJa: "詳細を載せる",
        collocationVi: "đăng chi tiết",
        exampleJa: "申し込みの手順の詳細は裏面に載せました。",
        exampleVi: "Mặt sau ghi cách đăng ký."
      },
      裁量: {
        collocationJa: "裁量に任せる",
        collocationVi: "để tự quyết",
        exampleJa: "見出しの付け方は編集者の裁量に任せています。",
        exampleVi: "Biên tập viên đặt tít."
      }
    },
    grammar: {
      "～という理解でよろしいですか": {
        structureJa:
          "普通形＋という理解でよろしいですか。相手の指示を自分の言葉に置き換えて、解釈が合っているか確かめます。すでに聞いた条件を確かめる場合と、新たに許可を求める場合では聞き方が違います。",
        contrastJa: "表紙は変えないという理解でよろしいですか。／表紙を変えてもよろしいですか。",
        contrastVi: "Xác nhận và xin phép.",
        pitfallVi: "Xin phép dùng てもよろしいですか."
      },
      "～を優先して": {
        structureJa:
          "名詞＋を優先して＋動作。比べる対象には「より」を付けます。順番を相談するときは、後に回す仕事も具体的に示します。二つの方針を両立できないときは、どちらを大切にするか決めます。",
        contrastJa:
          "ページ数の削減より読みやすさを優先してください。／読みやすさよりページ数の削減を優先してください。",
        contrastVi: "Dễ đọc trước, rút gọn sau.",
        pitfallVi: "Dùng danh từ 読みやすさ trước を."
      }
    },
    productionTasks: [
      {
        promptJa:
          "研修の内容は決まりましたが、練習と説明の順番はまだです。講師として自分で決めてよい範囲を課長に確認してください。研修の内容を変える許可まで求めると、計画を一から見直す話になってしまいます。すでに決まった部分と、これから決める部分を分けて考えてください。",
        promptVi: "Xin tự xếp trình tự.",
        modelJa: "説明と練習の順番は私が決めてもよろしいでしょうか。",
        modelVi: "Tôi tự xếp phần giảng và luyện nhé?"
      },
      {
        promptJa:
          "案内状の文章は承認済みです。文章を変更せずに地図の場所だけを任せてほしいと、承認した人に伝えてください。地図を裏面に移せば、案内が読みやすくなりそうです。相手が文章まで書き直すのではないかと心配しないよう、何を変えずに残すかを先に伝えましょう。",
        promptVi: "Xin tự đặt bản đồ.",
        modelJa: "本文はそのままで、地図の位置はこちらで決めてもよろしいですか。",
        modelVi: "Giữ nội dung, tôi chọn chỗ bản đồ nhé?"
      }
    ]
  },
  "j3-w02-review": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "明日の会議ですが、時間が半分になりました。",
        reading: "あしたのかいぎですが、じかんがはんぶんになりました。",
        vietnamese: "Mai họp ngắn đi một nửa."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、資料も短くしますか。",
        reading: "では、しりょうもみじかくしますか。",
        vietnamese: "Rút cả tài liệu ạ?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "はい。部長には概要だけで大丈夫です。",
        reading: "はい。ぶちょうにはがいようだけでだいじょうぶです。",
        vietnamese: "Ừ, trưởng phòng chỉ cần tóm tắt."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "商品の説明と価格のどちらを優先しますか。",
        reading: "しょうひんのせつめいとかかくのどちらをゆうせんしますか。",
        vietnamese: "Ưu tiên sản phẩm hay giá ạ?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "今回は価格を先にお願いします。",
        reading: "こんかいはかかくをさきにおねがいします。",
        vietnamese: "Lần này giá trước nhé."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "まだ決まっていない送料はどうしましょう。",
        reading: "まだきまっていないそうりょうはどうしましょう。",
        vietnamese: "Phí gửi chưa chốt thì sao?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "そこは確認中としてください。",
        reading: "そこはかくにんちゅうとしてください。",
        vietnamese: "Ghi đang kiểm tra."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "残りの部分は私の判断でまとめてもいいですか。",
        reading: "のこりのぶぶんはわたしのはんだんでまとめてもいいですか。",
        vietnamese: "Phần còn lại tôi tự tóm tắt nhé?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "はい。今日のうちに見せてくださいね。",
        reading: "はい。きょうのうちにみせてくださいね。",
        vietnamese: "Ừ, cho tôi xem trong hôm nay."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "夕方までに短い版をお送りします。",
        reading: "ゆうがたまでにみじかいはんをおおくりします。",
        vietnamese: "Tôi gửi bản gọn trước chiều tối."
      }
    ],
    vocabulary: {
      優先順位: {
        collocationJa: "優先順位を伝える",
        collocationVi: "báo thứ tự",
        exampleJa: "交代する人に残った作業の優先順位を伝えます。",
        exampleVi: "Dặn ca sau."
      },
      完成基準: {
        collocationJa: "完成基準を確認する",
        collocationVi: "hỏi tiêu chí",
        exampleJa: "やり直しを避けるため、依頼の段階で完成基準を確認しました。",
        exampleVi: "Hỏi sớm tránh làm lại."
      },
      対象者: {
        collocationJa: "対象者を広げる",
        collocationVi: "mở rộng đối tượng",
        exampleJa: "説明会の対象者を販売店の方にも広げました。",
        exampleVi: "Mời cả đại lý."
      },
      概要: {
        collocationJa: "概要を読む",
        collocationVi: "đọc tóm tắt",
        exampleJa: "先に議案の概要を読んでおくと議論に参加しやすいです。",
        exampleVi: "Đọc trước dễ góp ý."
      },
      詳細: {
        collocationJa: "詳細を補う",
        collocationVi: "bổ sung chi tiết",
        exampleJa: "時間内に話せなかった詳細をメールで補いました。",
        exampleVi: "Gửi thêm qua mail."
      },
      裁量: {
        collocationJa: "裁量がある",
        collocationVi: "có quyền",
        exampleJa: "各支店には営業時間を決める裁量があります。",
        exampleVi: "Chi nhánh chọn giờ."
      }
    },
    grammar: {
      "～という理解でよろしいですか": {
        structureJa:
          "普通形＋という理解でよろしいですか。相手の指示を自分の言葉に置き換えて、解釈が合っているか確かめます。持ち時間が短くなったときは、説明と質問の時間を分けて確かめましょう。",
        contrastJa: "説明は五分で終えるという理解でよろしいですか。／説明は五分で終わります。",
        contrastVi: "Hỏi thời lượng và dự báo.",
        pitfallVi: "五分で chỉ thời gian cần để xong."
      },
      "～を優先して": {
        structureJa:
          "名詞＋を優先して＋動作。比べる対象には「より」を付けます。順番を相談するときは、後に回す仕事も具体的に示します。会議が短くなったので、聞き手に何を覚えてほしいかを先に考えます。",
        contrastJa:
          "図の追加より要点の整理を優先してください。／要点の整理より図の追加を優先してください。",
        contrastVi: "Ý chính trước hình.",
        pitfallVi: "優先して nối tiếp động từ."
      }
    },
    productionTasks: [
      {
        promptJa:
          "午前中に新人向けの説明を頼まれました。手順を全部紹介する時間はありません。対象者と説明の範囲を挙げて理解を確かめてください。経験者なら応用例を知りたいかもしれませんが、今回は初めて機械を使う人が相手です。限られた時間でどんな操作ができればよいかを考えて答えましょう。",
        promptVi: "Chốt nội dung cho người mới.",
        modelJa: "新人向けに基本の操作だけを説明するという理解でよろしいですか。",
        modelVi: "Chỉ dạy thao tác cơ bản ạ?"
      },
      {
        promptJa:
          "出張報告と旅費の精算が残っています。経理の受付が三時に終わることを伝え、どちらを先にするか上司に提案してください。上司は出張の結果も早く知りたいはずです。窓口が閉まる時刻だけでなく、後に回した仕事をいつ始めるつもりかも分かるようにしてください。",
        promptVi: "Ưu tiên thanh toán công tác phí.",
        modelJa: "経理の受付は三時までですので、精算を優先してから報告書を書いてもいいですか。",
        modelVi: "Kế toán đóng lúc ba giờ, tôi quyết toán trước nhé?"
      }
    ]
  },
  "j3-w02-checkpoint": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "急な話ですが、午後にお客様がいらっしゃいます。",
        reading: "きゅうなはなしですが、ごごにおきゃくさまがいらっしゃいます。",
        vietnamese: "Chiều có khách đột xuất."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "社内用の資料を直しておきましょうか。",
        reading: "しゃないようのしりょうをなおしておきましょうか。",
        vietnamese: "Tôi sửa tài liệu nội bộ nhé?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "お願いします。今の作業はあとで結構です。",
        reading: "おねがいします。いまのさぎょうはあとでけっこうです。",
        vietnamese: "Nhờ bạn, việc kia để sau."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "お客様には新しい価格だけをお見せしますか。",
        reading: "おきゃくさまにはあたらしいかかくだけをおみせしますか。",
        vietnamese: "Chỉ cho khách xem giá mới ạ?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "前の価格もないと、比べられませんよ。",
        reading: "まえのかかくもないと、くらべられませんよ。",
        vietnamese: "Phải có giá cũ mới so được."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、一覧表を先にして、写真は最後にします。",
        reading: "では、いちらんひょうをさきにして、しゃしんはさいごにします。",
        vietnamese: "Vậy bảng trước, ảnh cuối."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "社内のメモは必ず消してください。",
        reading: "しゃないのメモはかならずけしてください。",
        vietnamese: "Nhớ xóa ghi chú nội bộ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。午前中に一度ご覧になりますか。",
        reading: "はい。ごぜんちゅうにいちどごらんになりますか。",
        vietnamese: "Trước trưa anh xem qua chứ ạ?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "そうですね。印刷の前に呼んでください。",
        reading: "そうですね。いんさつのまえによんでください。",
        vietnamese: "Ừ, gọi tôi trước khi in."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、印刷は確認が終わってからにします。",
        reading: "では、いんさつはかくにんがおわってからにします。",
        vietnamese: "Tôi đợi kiểm xong mới in."
      }
    ],
    vocabulary: {
      優先順位: {
        collocationJa: "優先順位を下げる",
        collocationVi: "giảm ưu tiên",
        exampleJa: "来客の準備があるので、倉庫の整理は優先順位を下げます。",
        exampleVi: "Dọn kho sau."
      },
      完成基準: {
        collocationJa: "完成基準に達する",
        collocationVi: "đạt chuẩn",
        exampleJa: "写真の色を調整して、ようやく見本が完成基準に達しました。",
        exampleVi: "Chỉnh màu mới đạt."
      },
      対象者: {
        collocationJa: "対象者を限定する",
        collocationVi: "giới hạn đối tượng",
        exampleJa: "今回の割引は対象者を会員に限定しています。",
        exampleVi: "Chỉ giảm cho hội viên."
      },
      概要: {
        collocationJa: "概要を添える",
        collocationVi: "kèm tóm tắt",
        exampleJa: "長い提案書には、必ず日本語の概要を添えてください。",
        exampleVi: "Kèm tóm tắt tiếng Nhật."
      },
      詳細: {
        collocationJa: "詳細を詰める",
        collocationVi: "chốt chi tiết",
        exampleJa: "訪問の日が決まったら、当日の流れの詳細を詰めます。",
        exampleVi: "Chốt lịch đón khách."
      },
      裁量: {
        collocationJa: "裁量を認める",
        collocationVi: "cho tự quyết",
        exampleJa: "本社も店内の展示方法については各店の裁量を認めています。",
        exampleVi: "Cửa hàng tự trưng bày."
      }
    },
    grammar: {
      "～という理解でよろしいですか": {
        structureJa:
          "普通形＋という理解でよろしいですか。相手の指示を自分の言葉に置き換えて、解釈が合っているか確かめます。誰が確認するかで作業の流れが変わります。上司に見せるのか、自分で点検するのかを明らかにします。",
        contrastJa: "印刷前に確認を受けるという理解でよろしいですか。／印刷前に確認します。",
        contrastVi: "Nhờ duyệt và tự kiểm.",
        pitfallVi: "確認を受ける là được kiểm."
      },
      "～を優先して": {
        structureJa:
          "名詞＋を優先して＋動作。比べる対象には「より」を付けます。順番を相談するときは、後に回す仕事も具体的に示します。来客を待たせないため、どの資料を先に用意するかを具体的に伝えます。",
        contrastJa:
          "社内向けの印刷より社外向けの修正を優先してください。／社外向けの修正より社内向けの印刷を優先してください。",
        contrastVi: "Sửa bản cho khách trước.",
        pitfallVi: "向け chỉ đối tượng, không chỉ nơi gửi."
      }
    },
    productionTasks: [
      {
        promptJa:
          "取引先に新商品の案内を送ります。発売日は未定ですが、色と形は決まりました。何を載せるか、いつまでに仕上げるかを一度に確認してください。先方はすぐに販売の準備を始めたいそうです。決まっていない日付を約束しないように注意し、案内の原稿ができる時刻と商品の発売日を区別しましょう。",
        promptVi: "Chốt nội dung và hạn.",
        modelJa: "色と形だけを載せて、明日の朝までに仕上げるという理解でよろしいですか。",
        modelVi: "Chỉ ghi màu và hình dáng, xong trước sáng mai ạ?"
      },
      {
        promptJa:
          "社長の訪問に備えて売り場を整えます。入り口を先に整えたいと考えています。優先する場所を示し、商品の並べ方を任せてもらってください。訪問までに売り場全体を整える時間はありません。最初に目に入る場所から始めることと、どの部分を自分の判断で進めたいかの両方を盛り込んでください。",
        promptVi: "Xin tự bày hàng.",
        modelJa: "入り口を優先して、商品の並べ方は私が決めてもよろしいでしょうか。",
        modelVi: "Ưu tiên lối vào, tôi tự bày hàng nhé?"
      }
    ]
  }
};
