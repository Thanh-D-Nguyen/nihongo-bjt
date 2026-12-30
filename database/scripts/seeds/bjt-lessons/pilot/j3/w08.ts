import type { PilotLesson } from "../index.js";

export const J3_W08: Readonly<Record<string, PilotLesson>> = {
  "j3-w08-l01": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "金曜日に新しいページを出せそうですか。",
        reading: "きんようびにあたらしいページをだせそうですか。",
        vietnamese: "Thứ sáu đăng trang mới được chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "原稿が承認されない限り、公開できません。",
        reading: "げんこうがしょうにんされないかぎり、こうかいできません。",
        vietnamese: "Chưa duyệt nội dung thì chưa đăng được."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "写真はもうできていますよね。",
        reading: "しゃしんはもうできていますよね。",
        vietnamese: "Ảnh xong rồi mà?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。ただ、説明の一部を法務が確認しています。",
        reading: "はい。ただ、せつめいのいちぶをほうむがかくにんしています。",
        vietnamese: "Vâng, nhưng pháp chế đang kiểm phần mô tả."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "どの部分で止まっているんですか。",
        reading: "どのぶぶんでとまっているんですか。",
        vietnamese: "Vướng chỗ nào?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "返品できる期間の書き方です。",
        reading: "へんぴんできるきかんのかきかたです。",
        vietnamese: "Cách ghi thời hạn trả hàng."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "そこだけ消して出すのはどうでしょう。",
        reading: "そこだけけしてだすのはどうでしょう。",
        vietnamese: "Xóa riêng chỗ đó rồi đăng nhé?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "注文の前に必要な情報ですから、残したいです。",
        reading: "ちゅうもんのまえにひつようなじょうほうですから、のこしたいです。",
        vietnamese: "Khách cần biết trước khi đặt, nên giữ ạ."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "では、いつ返事がもらえるか聞いてください。",
        reading: "では、いつへんじがもらえるかきいてください。",
        vietnamese: "Vậy hỏi lúc nào có phản hồi."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "今日の午後、法務に確認します。",
        reading: "きょうのごご、ほうむにかくにんします。",
        vietnamese: "Chiều nay tôi hỏi pháp chế."
      }
    ],
    vocabulary: {
      依存関係: {
        collocationJa: "依存関係を整理する",
        collocationVi: "xét quan hệ phụ thuộc",
        exampleJa: "翻訳と原稿の依存関係を整理すると、先に決めるべき文章が分かります。",
        exampleVi: "Chốt câu trước khi dịch."
      },
      承認: {
        collocationJa: "承認を待つ",
        collocationVi: "chờ duyệt",
        exampleJa: "社外に出す文章は必ず法務の承認を受けます。",
        exampleVi: "Pháp chế duyệt."
      },
      公開日: {
        collocationJa: "公開日を決める",
        collocationVi: "chốt ngày đăng",
        exampleJa: "仮の公開日をお客様に伝えるのは避けてください。",
        exampleVi: "Chưa báo ngày tạm."
      },
      前倒し: {
        collocationJa: "作業の前倒し",
        collocationVi: "làm sớm",
        exampleJa: "承認の前倒しが可能か、担当の方に聞きました。",
        exampleVi: "Hỏi duyệt sớm."
      },
      後ろ倒し: {
        collocationJa: "日程の後ろ倒し",
        collocationVi: "lùi lịch",
        exampleJa: "撮影の後ろ倒しは今回はできません。",
        exampleVi: "Không lùi chụp ảnh."
      },
      担当: {
        collocationJa: "担当を分ける",
        collocationVi: "phân công",
        exampleJa: "確認と公開の担当を分けて事故を防ぎます。",
        exampleVi: "Tách người kiểm và đăng."
      }
    },
    grammar: {
      "～ない限り": {
        structureJa:
          "動詞のない形＋限り、実現しないこと。先に満たす必要がある条件を示します。その条件が整っても、ほかに必要な作業があれば、すぐに次の段階に進めるとは限りません。画像の用意ができていても、原稿を掲載する許可が別に必要な場合です。",
        contrastJa:
          "許可が下りない限り、掲載できません。／許可が下りなければ、掲載できません。前者は条件が満たされていない間は状況が変わらないことを強調します。後者は一般的な条件を示す場合にも使えます。",
        contrastVi: "Nhấn mạnh điều kiện tiên quyết.",
        pitfallVi: "下りない, không phải 下らない."
      },
      "～に合わせて": {
        structureJa:
          "基準となる日時や予定を表す名詞＋に合わせて、調整する内容。どの予定が先に決まっているのか考え、動かせない予定のほうに「に」を付けます。日程の変更を依頼するときは、元の予定と新しい予定を並べて示しましょう。特に「前倒し」と「後ろ倒し」は、何日動かすかだけでなく、変更後の曜日まで伝えると行き違いを防げます。許可が出る日に確認の時間を取るのか、その日までに準備を済ませるのかを区別します。",
        contrastJa:
          "原稿の承認日に合わせて予定を組みます。／原稿の承認日に間に合うように予定を組みます。前者ではほかの作業との調整が中心です。後者ではその時点までに必要な準備を終えることが目的です。",
        contrastVi: "Điều chỉnh theo và làm cho kịp.",
        pitfallVi: "Đặt に sau mốc 原稿の承認日."
      }
    },
    productionTasks: [
      {
        promptJa:
          "広告に使う写真はそろいましたが、撮影した人から掲載の許可がまだ出ていません。すぐに公開するよう求められました。できない理由と次に取る行動を説明してください。",
        promptVi: "Nêu điều kiện dùng ảnh.",
        modelJa:
          "撮影者の許可が出ない限り、写真は掲載できません。今日中に許可が下りるか確認します。",
        modelVi: "Cần phép người chụp, hôm nay tôi hỏi."
      },
      {
        promptJa:
          "新しい注文画面の準備は済みました。決済のテストが残っています。見た目は完成していても利用を開始できないことを、営業の人に説明してください。",
        promptVi: "Giải thích vì sao chưa mở.",
        modelJa:
          "画面は完成していますが、決済のテストに合格しない限り、お客様にはお使いいただけません。",
        modelVi: "Giao diện xong nhưng phải qua thử thanh toán."
      }
    ]
  },
  "j3-w08-l02": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "原稿を待つ間に、何か進められますか。",
        reading: "げんこうをまつあいだに、なにかすすめられますか。",
        vietnamese: "Chờ nội dung thì làm gì trước được?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "画像制作を二日前倒しします。",
        reading: "がぞうせいさくをふつかまえだおしします。",
        vietnamese: "Tôi đẩy việc làm ảnh sớm hai ngày."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "木曜日の予定を火曜日にするんですね。",
        reading: "もくようびのよていをかようびにするんですね。",
        vietnamese: "Từ thứ năm lên thứ ba nhỉ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。商品の写真はもう届いています。",
        reading: "はい。しょうひんのしゃしんはもうとどいています。",
        vietnamese: "Vâng, đã nhận ảnh sản phẩm."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "写真の上に入れる文字はどうしますか。",
        reading: "しゃしんのうえにいれるもじはどうしますか。",
        vietnamese: "Còn chữ trên ảnh?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "そこは原稿が決まるまで空けておきます。",
        reading: "そこはげんこうがきまるまであけておきます。",
        vietnamese: "Chờ chốt nội dung, giờ để trống."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "あとで入れても間に合いますか。",
        reading: "あとでいれてもまにあいますか。",
        vietnamese: "Thêm sau kịp chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "大きさと位置を先に決めておけば大丈夫です。",
        reading: "おおきさといちをさきにきめておけばだいじょうぶです。",
        vietnamese: "Chốt sẵn cỡ và vị trí thì kịp."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "では、今日のうちに位置を決めましょう。",
        reading: "では、きょうのうちにいちをきめましょう。",
        vietnamese: "Vậy hôm nay chốt vị trí."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "午後の会議に見本をお持ちします。",
        reading: "ごごのかいぎにみほんをおもちします。",
        vietnamese: "Tôi mang mẫu đến họp chiều."
      }
    ],
    vocabulary: {
      依存関係: {
        collocationJa: "依存関係を整理する",
        collocationVi: "xét quan hệ phụ thuộc",
        exampleJa: "写真の選択と文字の入力には直接の依存関係がありません。",
        exampleVi: "Hai việc độc lập."
      },
      承認: {
        collocationJa: "承認を待つ",
        collocationVi: "chờ duyệt",
        exampleJa: "見本を作る間にロゴの使用承認を申請します。",
        exampleVi: "Xin phép lúc làm mẫu."
      },
      公開日: {
        collocationJa: "公開日を決める",
        collocationVi: "chốt ngày đăng",
        exampleJa: "公開日が早まっても写真は間に合います。",
        exampleVi: "Ảnh vẫn kịp."
      },
      前倒し: {
        collocationJa: "作業の前倒し",
        collocationVi: "làm sớm",
        exampleJa: "作業の前倒しで確認の時間が一日増えました。",
        exampleVi: "Thêm ngày kiểm."
      },
      後ろ倒し: {
        collocationJa: "日程の後ろ倒し",
        collocationVi: "lùi lịch",
        exampleJa: "別の案件を後ろ倒しにする必要はありません。",
        exampleVi: "Không cần dời việc khác."
      },
      担当: {
        collocationJa: "担当を分ける",
        collocationVi: "phân công",
        exampleJa: "撮影の担当が決まり、会場も予約できました。",
        exampleVi: "Đã đặt nơi chụp."
      }
    },
    grammar: {
      "～ない限り": {
        structureJa:
          "動詞のない形＋限り、実現しないこと。先に満たす必要がある条件を示します。その条件が整っても、ほかに必要な作業があれば、すぐに次の段階に進めるとは限りません。写真がない間も、文字を入れる場所を決めるなど、別に進められることがあります。",
        contrastJa:
          "写真が届かない限り、編集を始められません。／写真が届かなければ、編集を始められません。前者は条件が満たされていない間は状況が変わらないことを強調します。後者は一般的な条件を示す場合にも使えます。",
        contrastVi: "Nhấn mạnh điều kiện tiên quyết.",
        pitfallVi: "届く đổi thành 届かない."
      },
      "～に合わせて": {
        structureJa:
          "基準となる日時や予定を表す名詞＋に合わせて、調整する内容。どの予定が先に決まっているのか考え、動かせない予定のほうに「に」を付けます。日程の変更を依頼するときは、元の予定と新しい予定を並べて示しましょう。特に「前倒し」と「後ろ倒し」は、何日動かすかだけでなく、変更後の曜日まで伝えると行き違いを防げます。当日しかできない作業を先に確認し、それ以外の作業を前に移します。",
        contrastJa:
          "撮影日に合わせて予定を組みます。／撮影日に間に合うように予定を組みます。前者ではほかの作業との調整が中心です。後者ではその時点までに必要な準備を終えることが目的です。",
        contrastVi: "Điều chỉnh theo và làm cho kịp.",
        pitfallVi: "Đặt に sau mốc 撮影日."
      }
    },
    productionTasks: [
      {
        promptJa:
          "金曜日に予定していた商品の撮影を水曜日に変更できます。変更する日数と、新しく空いた時間を何に使うかをチームに提案してください。",
        promptVi: "Đề xuất chụp sớm.",
        modelJa:
          "撮影を二日前倒しして、水曜日に行います。空いた時間は写真の選択と修正に使いましょう。",
        modelVi: "Chụp sớm hai ngày để chọn và sửa ảnh."
      },
      {
        promptJa:
          "来週の説明会で使う資料を早く仕上げたいです。本文はまだですが、表紙は作れます。ほかの作業を待たずに進める部分と理由を述べてください。",
        promptVi: "Chọn phần làm trước.",
        modelJa:
          "題名は決まっていますので、表紙の制作だけ前倒しします。本文は原稿が届いてから入れます。",
        modelVi: "Đã có tên, làm bìa trước rồi thêm nội dung."
      }
    ]
  },
  "j3-w08-l03": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "法務から木曜日になると連絡がありました。",
        reading: "ほうむからもくようびになるとれんらくがありました。",
        vietnamese: "Pháp chế báo phải thứ năm."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "分かりました。法務確認に合わせて日程を組み直します。",
        reading: "わかりました。ほうむかくにんにあわせてにっていをくみなおします。",
        vietnamese: "Tôi xếp lại lịch theo pháp chế."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "水曜日の打ち合わせは取り消しますか。",
        reading: "すいようびのうちあわせはとりけしますか。",
        vietnamese: "Hủy họp thứ tư à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "いえ、画像だけ先に確認したいです。",
        reading: "いえ、がぞうだけさきにかくにんしたいです。",
        vietnamese: "Không, tôi muốn kiểm ảnh trước."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "原稿を確認する時間はいつにしますか。",
        reading: "げんこうをかくにんするじかんはいつにしますか。",
        vietnamese: "Đọc nội dung khi nào?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "木曜日の午後を考えています。",
        reading: "もくようびのごごをかんがえています。",
        vietnamese: "Tôi tính chiều thứ năm."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "返事が夕方になったら厳しいですね。",
        reading: "へんじがゆうがたになったらきびしいですね。",
        vietnamese: "Nếu chiều tối mới trả lời thì khó."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "その場合は金曜日の朝に回します。",
        reading: "そのばあいはきんようびのあさにまわします。",
        vietnamese: "Khi đó chuyển sang sáng thứ sáu."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "公開日はまだ知らせないほうがいいですね。",
        reading: "こうかいびはまだしらせないほうがいいですね。",
        vietnamese: "Vậy khoan báo ngày đăng."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。まず社内の予定だけを更新します。",
        reading: "はい。まずしゃないのよていだけをこうしんします。",
        vietnamese: "Vâng, trước hết chỉ cập nhật lịch nội bộ."
      }
    ],
    vocabulary: {
      依存関係: {
        collocationJa: "依存関係を整理する",
        collocationVi: "xét quan hệ phụ thuộc",
        exampleJa: "工程の依存関係を矢印で示した表を配りました。",
        exampleVi: "Vẽ mũi tên."
      },
      承認: {
        collocationJa: "承認を待つ",
        collocationVi: "chờ duyệt",
        exampleJa: "承認を待つ時間も予定に入れてあります。",
        exampleVi: "Tính cả giờ chờ."
      },
      公開日: {
        collocationJa: "公開日を決める",
        collocationVi: "chốt ngày đăng",
        exampleJa: "広告の開始は公開日に合わせて調整します。",
        exampleVi: "Đồng bộ quảng cáo."
      },
      前倒し: {
        collocationJa: "作業の前倒し",
        collocationVi: "làm sớm",
        exampleJa: "翻訳の前倒しには原文の確定が必要です。",
        exampleVi: "Chốt gốc mới dịch sớm."
      },
      後ろ倒し: {
        collocationJa: "日程の後ろ倒し",
        collocationVi: "lùi lịch",
        exampleJa: "日程の後ろ倒しに伴う追加費用を確認します。",
        exampleVi: "Kiểm phí lùi lịch."
      },
      担当: {
        collocationJa: "担当を分ける",
        collocationVi: "phân công",
        exampleJa: "法務の担当に修正の理由を聞きました。",
        exampleVi: "Hỏi lý do sửa."
      }
    },
    grammar: {
      "～ない限り": {
        structureJa:
          "動詞のない形＋限り、実現しないこと。先に満たす必要がある条件を示します。その条件が整っても、ほかに必要な作業があれば、すぐに次の段階に進めるとは限りません。返事の予定日を聞いた段階では、まだ内容の承認は得られていません。",
        contrastJa:
          "法務から返事が来ない限り、日程を確定できません。／法務から返事が来なければ、日程を確定できません。前者は条件が満たされていない間は状況が変わらないことを強調します。後者は一般的な条件を示す場合にも使えます。",
        contrastVi: "Nhấn mạnh điều kiện tiên quyết.",
        pitfallVi: "来ない đọc こない."
      },
      "～に合わせて": {
        structureJa:
          "基準となる日時や予定を表す名詞＋に合わせて、調整する内容。どの予定が先に決まっているのか考え、動かせない予定のほうに「に」を付けます。日程の変更を依頼するときは、元の予定と新しい予定を並べて示しましょう。特に「前倒し」と「後ろ倒し」は、何日動かすかだけでなく、変更後の曜日まで伝えると行き違いを防げます。確認の結果によって修正にかかる時間が変わるため、予備の時間も必要です。",
        contrastJa:
          "法務の確認日に合わせて予定を組みます。／法務の確認日に間に合うように予定を組みます。前者ではほかの作業との調整が中心です。後者ではその時点までに必要な準備を終えることが目的です。",
        contrastVi: "Điều chỉnh theo và làm cho kịp.",
        pitfallVi: "Đặt に sau mốc 法務の確認日."
      }
    },
    productionTasks: [
      {
        promptJa:
          "新しい機械の到着が水曜日から金曜日に変わりました。機械を使う研修と、説明だけで済む研修を分け、どちらの日程を変えるか伝えてください。",
        promptVi: "Đổi lịch thực hành.",
        modelJa: "機械の到着に合わせて実習を金曜日に移します。説明は予定どおり水曜日に行います。",
        modelVi: "Máy về thứ sáu mới thực hành, thứ tư vẫn học lý thuyết."
      },
      {
        promptJa:
          "会場の工事が延びて、開場時刻が一時間遅くなりました。受付の担当者に集合時間を調整することと、新しい案内をいつ出すか伝えてください。",
        promptVi: "Dời giờ tập trung.",
        modelJa: "開場時刻に合わせて、集合も一時間遅らせます。本日中に新しい予定をお送りします。",
        modelVi: "Lùi một giờ, hôm nay gửi lịch mới."
      }
    ]
  },
  "j3-w08-l04": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "原稿の修正を二人に頼んでしまいました。",
        reading: "げんこうのしゅうせいをふたりにたのんでしまいました。",
        vietnamese: "Tôi lỡ nhờ hai người sửa nội dung."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "今後は各作業の担当者を明確にします。",
        reading: "こんごはかくさぎょうのたんとうしゃをめいかくにします。",
        vietnamese: "Từ giờ tôi sẽ làm rõ ai phụ trách từng việc."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "原稿はだれに任せますか。",
        reading: "げんこうはだれにまかせますか。",
        vietnamese: "Giao nội dung cho ai?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "最初に書いた佐藤さんにお願いします。",
        reading: "さいしょにかいたさとうさんにおねがいします。",
        vietnamese: "Nhờ anh Sato, người viết ban đầu."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "では、もう一人には私から話します。",
        reading: "では、もうひとりにはわたしからはなします。",
        vietnamese: "Để tôi nói với người kia."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "ありがとうございます。画像は私が担当します。",
        reading: "ありがとうございます。がぞうはわたしがたんとうします。",
        vietnamese: "Cảm ơn anh. Tôi lo ảnh."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "法務への連絡も佐藤さんですか。",
        reading: "ほうむへのれんらくもさとうさんですか。",
        vietnamese: "Sato liên hệ pháp chế luôn à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "そこは私が窓口になって、返事を佐藤さんに回します。",
        reading: "そこはわたしがまどぐちになって、へんじをさとうさんにまわします。",
        vietnamese: "Tôi làm đầu mối, chuyển phản hồi cho Sato."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "その流れを一覧にしてもらえますか。",
        reading: "そのながれをいちらんにしてもらえますか。",
        vietnamese: "Liệt kê quy trình giúp tôi nhé?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。担当者の名前と期限を並べて書きます。",
        reading: "はい。たんとうしゃのなまえときげんをならべてかきます。",
        vietnamese: "Tôi ghi tên cạnh hạn chót."
      }
    ],
    vocabulary: {
      依存関係: {
        collocationJa: "依存関係を整理する",
        collocationVi: "xét quan hệ phụ thuộc",
        exampleJa: "部署間の依存関係が分からず、依頼が重なりました。",
        exampleVi: "Trùng yêu cầu."
      },
      承認: {
        collocationJa: "承認を待つ",
        collocationVi: "chờ duyệt",
        exampleJa: "代理で承認できる人を一覧にしました。",
        exampleVi: "Liệt kê người duyệt thay."
      },
      公開日: {
        collocationJa: "公開日を決める",
        collocationVi: "chốt ngày đăng",
        exampleJa: "公開日を決める人と作業する人は別です。",
        exampleVi: "Tách quyền chốt lịch."
      },
      前倒し: {
        collocationJa: "作業の前倒し",
        collocationVi: "làm sớm",
        exampleJa: "前倒しの相談は制作の窓口にお願いします。",
        exampleVi: "Hỏi bên sản xuất."
      },
      後ろ倒し: {
        collocationJa: "日程の後ろ倒し",
        collocationVi: "lùi lịch",
        exampleJa: "確認の後ろ倒しを全員に知らせました。",
        exampleVi: "Báo dời buổi kiểm."
      },
      担当: {
        collocationJa: "担当を分ける",
        collocationVi: "phân công",
        exampleJa: "担当が変わったら連絡先も更新してください。",
        exampleVi: "Sửa cả liên hệ."
      }
    },
    grammar: {
      "～ない限り": {
        structureJa:
          "動詞のない形＋限り、実現しないこと。先に満たす必要がある条件を示します。その条件が整っても、ほかに必要な作業があれば、すぐに次の段階に進めるとは限りません。同じ依頼が別々の人に届かないように、連絡の窓口も決めます。",
        contrastJa:
          "担当が決まらない限り、依頼を出せません。／担当が決まらなければ、依頼を出せません。前者は条件が満たされていない間は状況が変わらないことを強調します。後者は一般的な条件を示す場合にも使えます。",
        contrastVi: "Nhấn mạnh điều kiện tiên quyết.",
        pitfallVi: "決まらない là chưa được chốt."
      },
      "～に合わせて": {
        structureJa:
          "基準となる日時や予定を表す名詞＋に合わせて、調整する内容。どの予定が先に決まっているのか考え、動かせない予定のほうに「に」を付けます。日程の変更を依頼するときは、元の予定と新しい予定を並べて示しましょう。特に「前倒し」と「後ろ倒し」は、何日動かすかだけでなく、変更後の曜日まで伝えると行き違いを防げます。作業する人が不在の場合は、引き継ぎが必要か先に確認しましょう。",
        contrastJa:
          "担当者の出勤日に合わせて予定を組みます。／担当者の出勤日に間に合うように予定を組みます。前者ではほかの作業との調整が中心です。後者ではその時点までに必要な準備を終えることが目的です。",
        contrastVi: "Điều chỉnh theo và làm cho kịp.",
        pitfallVi: "Đặt に sau mốc 担当者の出勤日."
      }
    },
    productionTasks: [
      {
        promptJa:
          "一つの案内を二人が別々に翻訳してしまいました。次回から重複を避けるために、翻訳と確認をどのように分担するか提案してください。",
        promptVi: "Chia việc dịch và kiểm.",
        modelJa:
          "次回は作業ごとに担当を決めましょう。翻訳は私が行い、確認は田中さんにお願いします。",
        modelVi: "Tôi dịch, nhờ Tanaka kiểm."
      },
      {
        promptJa:
          "展示会の準備で、会場の予約をだれもしていないと分かりました。自分が引き受けることと、予約が取れた後で同僚に頼みたいことを述べてください。",
        promptVi: "Nhận đặt chỗ và giao việc.",
        modelJa:
          "会場の予約は私が担当します。予約が取れ次第お知らせしますので、案内の作成をお願いします。",
        modelVi: "Tôi đặt rồi báo, nhờ soạn thư mời."
      }
    ]
  },
  "j3-w08-l05": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "公開の直前に全部を確認するのは大変ですね。",
        reading: "こうかいのちょくぜんにぜんぶをかくにんするのはたいへんですね。",
        vietnamese: "Sát lúc đăng kiểm hết thì vất vả."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "水曜日に中間確認を設定します。",
        reading: "すいようびにちゅうかんかくにんをせっていします。",
        vietnamese: "Tôi đặt buổi kiểm giữa kỳ vào thứ tư."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "その時点で何が見られますか。",
        reading: "そのじてんでなにがみられますか。",
        vietnamese: "Lúc đó xem được gì?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "画像と、今ある原稿を入れた画面です。",
        reading: "がぞうと、いまあるげんこうをいれたがめんです。",
        vietnamese: "Màn hình có ảnh và nội dung hiện tại."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "まだ変わる場所は分かりますか。",
        reading: "まだかわるばしょはわかりますか。",
        vietnamese: "Biết chỗ nào còn thay đổi chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい、確認中の文字には線を引きます。",
        reading: "はい、かくにんちゅうのもじにはせんをひきます。",
        vietnamese: "Vâng, tôi gạch dưới chữ đang kiểm."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "営業にも見てもらいたいですね。",
        reading: "えいぎょうにもみてもらいたいですね。",
        vietnamese: "Muốn kinh doanh cũng xem."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、水曜日の午前中に集まりましょうか。",
        reading: "では、すいようびのごぜんちゅうにあつまりましょうか。",
        vietnamese: "Vậy sáng thứ tư họp nhé?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "午後のほうが営業は出やすいと思います。",
        reading: "ごごのほうがえいぎょうはでやすいとおもいます。",
        vietnamese: "Kinh doanh dự buổi chiều dễ hơn."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "それでは、午後に変更して案内を出します。",
        reading: "それでは、ごごにへんこうしてあんないをだします。",
        vietnamese: "Vậy tôi chuyển sang chiều rồi gửi lịch."
      }
    ],
    vocabulary: {
      依存関係: {
        collocationJa: "依存関係を整理する",
        collocationVi: "xét quan hệ phụ thuộc",
        exampleJa: "中間報告では作業の依存関係に変更がないか確かめます。",
        exampleVi: "Rà lại quan hệ."
      },
      承認: {
        collocationJa: "承認を待つ",
        collocationVi: "chờ duyệt",
        exampleJa: "一部の承認だけでは公開に進めません。",
        exampleVi: "Duyệt một phần chưa đủ."
      },
      公開日: {
        collocationJa: "公開日を決める",
        collocationVi: "chốt ngày đăng",
        exampleJa: "公開日から逆に数えて点検の日を決めました。",
        exampleVi: "Tính lùi ngày kiểm."
      },
      前倒し: {
        collocationJa: "作業の前倒し",
        collocationVi: "làm sớm",
        exampleJa: "確認を前倒しにした結果、誤字に早く気づきました。",
        exampleVi: "Phát hiện lỗi sớm."
      },
      後ろ倒し: {
        collocationJa: "日程の後ろ倒し",
        collocationVi: "lùi lịch",
        exampleJa: "打ち合わせの後ろ倒しを希望する人が二人います。",
        exampleVi: "Hai người xin lùi."
      },
      担当: {
        collocationJa: "担当を分ける",
        collocationVi: "phân công",
        exampleJa: "点検の担当は毎回交代します。",
        exampleVi: "Luân phiên kiểm."
      }
    },
    grammar: {
      "～ない限り": {
        structureJa:
          "動詞のない形＋限り、実現しないこと。先に満たす必要がある条件を示します。その条件が整っても、ほかに必要な作業があれば、すぐに次の段階に進めるとは限りません。中間の確認で何を見せるのか決めておけば、必要な資料を絞れます。",
        contrastJa:
          "画面が見られない限り、配置を確認できません。／画面が見られなければ、配置を確認できません。前者は条件が満たされていない間は状況が変わらないことを強調します。後者は一般的な条件を示す場合にも使えます。",
        contrastVi: "Nhấn mạnh điều kiện tiên quyết.",
        pitfallVi: "見られない là không xem được."
      },
      "～に合わせて": {
        structureJa:
          "基準となる日時や予定を表す名詞＋に合わせて、調整する内容。どの予定が先に決まっているのか考え、動かせない予定のほうに「に」を付けます。日程の変更を依頼するときは、元の予定と新しい予定を並べて示しましょう。特に「前倒し」と「後ろ倒し」は、何日動かすかだけでなく、変更後の曜日まで伝えると行き違いを防げます。全体が完成していない段階でも、今の状況を見せる準備は必要です。",
        contrastJa:
          "中間報告の日に合わせて予定を組みます。／中間報告の日に間に合うように予定を組みます。前者ではほかの作業との調整が中心です。後者ではその時点までに必要な準備を終えることが目的です。",
        contrastVi: "Điều chỉnh theo và làm cho kịp.",
        pitfallVi: "Đặt に sau mốc 中間報告の日."
      }
    },
    productionTasks: [
      {
        promptJa:
          "月末に提出する報告書の作成が始まりました。最後に全部を直さずに済むように、月の半ばに何を確認するか決めて会議を提案してください。",
        promptVi: "Hẹn kiểm giữa tháng.",
        modelJa:
          "月の半ばに中間確認の時間を設けませんか。その時点で構成と数字の出所を確認したいです。",
        modelVi: "Giữa tháng kiểm bố cục và nguồn số liệu nhé?"
      },
      {
        promptJa:
          "新しい動画は金曜日に完成します。水曜日には音声だけを聞けます。全部ができる前に、まず何をどのように確認するか関係者に説明してください。",
        promptVi: "Kiểm âm thanh trước.",
        modelJa:
          "水曜日に音声の中間確認を行います。原稿を見ながら、読み方に間違いがないか聞いてください。",
        modelVi: "Thứ tư nghe và đối chiếu cách đọc với bản thảo."
      }
    ]
  },
  "j3-w08-review": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "画像は予定より早くできたそうですね。",
        reading: "がぞうはよていよりはやくできたそうですね。",
        vietnamese: "Nghe nói ảnh xong sớm nhỉ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。ところが、原稿に修正が入りました。",
        reading: "はい。ところが、げんこうにしゅうせいがはいりました。",
        vietnamese: "Vâng, nhưng nội dung phải sửa."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "画像も作り直す必要がありますか。",
        reading: "がぞうもつくりなおすひつようがありますか。",
        vietnamese: "Cần làm lại ảnh không?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "写真は使えます。文字の位置だけ変えます。",
        reading: "しゃしんはつかえます。もじのいちだけかえます。",
        vietnamese: "Dùng lại ảnh, chỉ đổi vị trí chữ."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "原稿のほうは佐藤さんが直すんですね。",
        reading: "げんこうのほうはさとうさんがなおすんですね。",
        vietnamese: "Sato sửa nội dung nhỉ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。私は新しい文に合わせて画像を直します。",
        reading: "はい。わたしはあたらしいぶんにあわせてがぞうをなおします。",
        vietnamese: "Vâng, tôi sửa ảnh theo câu mới."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "では、どちらが先に終わりますか。",
        reading: "では、どちらがさきにおわりますか。",
        vietnamese: "Vậy bên nào xong trước?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "佐藤さんから文をもらわないと、位置が決まりません。",
        reading: "さとうさんからぶんをもらわないと、いちがきまりません。",
        vietnamese: "Chưa nhận câu của Sato thì chưa đặt chữ được."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "必要な文だけ先にもらいましょう。",
        reading: "ひつようなぶんだけさきにもらいましょう。",
        vietnamese: "Xin riêng câu đó trước nhé."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "すぐに佐藤さんに相談してみます。",
        reading: "すぐにさとうさんにそうだんしてみます。",
        vietnamese: "Tôi trao đổi ngay với Sato."
      }
    ],
    vocabulary: {
      依存関係: {
        collocationJa: "依存関係を整理する",
        collocationVi: "xét quan hệ phụ thuộc",
        exampleJa: "図と説明文の依存関係を考えて修正の順番を決めます。",
        exampleVi: "Xếp thứ tự sửa."
      },
      承認: {
        collocationJa: "承認を待つ",
        collocationVi: "chờ duyệt",
        exampleJa: "一度承認された資料でも、変更すれば再確認が必要です。",
        exampleVi: "Đổi phải duyệt lại."
      },
      公開日: {
        collocationJa: "公開日を決める",
        collocationVi: "chốt ngày đăng",
        exampleJa: "予定していた公開日を守るために人数を増やしました。",
        exampleVi: "Thêm người giữ lịch."
      },
      前倒し: {
        collocationJa: "作業の前倒し",
        collocationVi: "làm sớm",
        exampleJa: "印刷の前倒しは紙が届いてから判断します。",
        exampleVi: "Chờ giấy về."
      },
      後ろ倒し: {
        collocationJa: "日程の後ろ倒し",
        collocationVi: "lùi lịch",
        exampleJa: "原稿の遅れで配布も後ろ倒しになりました。",
        exampleVi: "Chậm cả phát tài liệu."
      },
      担当: {
        collocationJa: "担当を分ける",
        collocationVi: "phân công",
        exampleJa: "前の担当から確認項目を引き継ぎました。",
        exampleVi: "Nhận danh mục kiểm."
      }
    },
    grammar: {
      "～ない限り": {
        structureJa:
          "動詞のない形＋限り、実現しないこと。先に満たす必要がある条件を示します。その条件が整っても、ほかに必要な作業があれば、すぐに次の段階に進めるとは限りません。全体の完成を待つ必要があるか、使う文章だけ先にもらえるかを考えます。",
        contrastJa:
          "文章が決まらない限り、文字の位置を直せません。／文章が決まらなければ、文字の位置を直せません。前者は条件が満たされていない間は状況が変わらないことを強調します。後者は一般的な条件を示す場合にも使えます。",
        contrastVi: "Nhấn mạnh điều kiện tiên quyết.",
        pitfallVi: "Không bỏ ない trước 限り."
      },
      "～に合わせて": {
        structureJa:
          "基準となる日時や予定を表す名詞＋に合わせて、調整する内容。どの予定が先に決まっているのか考え、動かせない予定のほうに「に」を付けます。日程の変更を依頼するときは、元の予定と新しい予定を並べて示しましょう。特に「前倒し」と「後ろ倒し」は、何日動かすかだけでなく、変更後の曜日まで伝えると行き違いを防げます。修正があると、すでに終わった作業をやり直す場合もあります。",
        contrastJa:
          "修正版の提出日に合わせて予定を組みます。／修正版の提出日に間に合うように予定を組みます。前者ではほかの作業との調整が中心です。後者ではその時点までに必要な準備を終えることが目的です。",
        contrastVi: "Điều chỉnh theo và làm cho kịp.",
        pitfallVi: "Đặt に sau mốc 修正版の提出日."
      }
    },
    productionTasks: [
      {
        promptJa:
          "パンフレットの地図に変更が入りました。印刷はまだ始められませんが、配布先の一覧は先に作れます。止まる作業と進める作業を分けて報告してください。",
        promptVi: "Phân việc chờ và làm ngay.",
        modelJa:
          "地図が確定しない限り、印刷には進めません。待っている間に配布先の一覧を仕上げます。",
        modelVi: "Chờ chốt bản đồ mới in, trước mắt lập danh sách."
      },
      {
        promptJa:
          "商品名が変わり、箱の印刷も修正が必要です。先に新しい名前を確認する人と、確認後にデザインを調整する人を決めて説明してください。",
        promptVi: "Phân công khi đổi tên.",
        modelJa:
          "新しい商品名は営業に確認してもらいます。確定した名前に合わせて、私が箱のデザインを調整します。",
        modelVi: "Kinh doanh kiểm tên, tôi sửa thiết kế theo tên đã chốt."
      }
    ]
  },
  "j3-w08-checkpoint": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "営業が公開日を知りたいそうです。今日のうちに決められますか。",
        reading: "えいぎょうがこうかいびをしりたいそうです。きょうのうちにきめられますか。",
        vietnamese: "Kinh doanh hỏi ngày đăng. Hôm nay chốt được không?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "法務から返事があり、原稿は承認されました。",
        reading: "ほうむからへんじがあり、げんこうはしょうにんされました。",
        vietnamese: "Pháp chế đã trả lời, nội dung được duyệt."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "それなら、もう公開できますね。",
        reading: "それなら、もうこうかいできますね。",
        vietnamese: "Vậy đăng được rồi nhỉ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "いえ、最後に画面の確認が残っています。",
        reading: "いえ、さいごにがめんのかくにんがのこっています。",
        vietnamese: "Chưa, còn kiểm màn hình lần cuối."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "水曜日にも確認しましたよね。",
        reading: "すいようびにもかくにんしましたよね。",
        vietnamese: "Thứ tư đã kiểm rồi mà?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "あのあと、返品の説明を変えたんです。",
        reading: "あのあと、へんぴんのせつめいをかえたんです。",
        vietnamese: "Sau đó có đổi mô tả trả hàng."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "では、今日の午後に私が見ます。",
        reading: "では、きょうのごごにわたしがみます。",
        vietnamese: "Vậy chiều nay tôi xem."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "ありがとうございます。佐藤さんにも声をかけます。",
        reading: "ありがとうございます。さとうさんにもこえをかけます。",
        vietnamese: "Cảm ơn anh, tôi gọi cả Sato."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "問題がなければ、金曜日の朝に出しましょう。",
        reading: "もんだいがなければ、きんようびのあさにだしましょう。",
        vietnamese: "Ổn thì sáng thứ sáu đăng nhé."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。確認が済み次第、営業に日程を伝えます。",
        reading: "はい。かくにんがすみしだい、えいぎょうににっていをつたえます。",
        vietnamese: "Vâng, kiểm xong tôi báo lịch cho kinh doanh."
      }
    ],
    vocabulary: {
      依存関係: {
        collocationJa: "依存関係を整理する",
        collocationVi: "xét quan hệ phụ thuộc",
        exampleJa: "依存関係のある作業を同時に始めてしまいました。",
        exampleVi: "Lỡ làm song song."
      },
      承認: {
        collocationJa: "承認を待つ",
        collocationVi: "chờ duyệt",
        exampleJa: "承認の記録は最終版と一緒に保存します。",
        exampleVi: "Lưu cùng bản cuối."
      },
      公開日: {
        collocationJa: "公開日を決める",
        collocationVi: "chốt ngày đăng",
        exampleJa: "正式な公開日が決まり次第、関係者に通知します。",
        exampleVi: "Chốt xong báo ngay."
      },
      前倒し: {
        collocationJa: "作業の前倒し",
        collocationVi: "làm sớm",
        exampleJa: "公開の前倒しを見送った理由を説明しました。",
        exampleVi: "Nêu lý do giữ lịch."
      },
      後ろ倒し: {
        collocationJa: "日程の後ろ倒し",
        collocationVi: "lùi lịch",
        exampleJa: "後ろ倒しにできない工程を赤で囲みました。",
        exampleVi: "Khoanh việc cố định."
      },
      担当: {
        collocationJa: "担当を分ける",
        collocationVi: "phân công",
        exampleJa: "公開後の問い合わせは営業が担当します。",
        exampleVi: "Kinh doanh nhận câu hỏi."
      }
    },
    grammar: {
      "～ない限り": {
        structureJa:
          "動詞のない形＋限り、実現しないこと。先に満たす必要がある条件を示します。その条件が整っても、ほかに必要な作業があれば、すぐに次の段階に進めるとは限りません。原稿の承認と、画面に正しく表示されるかの確認は別の工程です。",
        contrastJa:
          "最終確認が終わらない限り、予約を入れられません。／最終確認が終わらなければ、予約を入れられません。前者は条件が満たされていない間は状況が変わらないことを強調します。後者は一般的な条件を示す場合にも使えます。",
        contrastVi: "Nhấn mạnh điều kiện tiên quyết.",
        pitfallVi: "終わらない, không dùng 終わりない."
      },
      "～に合わせて": {
        structureJa:
          "基準となる日時や予定を表す名詞＋に合わせて、調整する内容。どの予定が先に決まっているのか考え、動かせない予定のほうに「に」を付けます。日程の変更を依頼するときは、元の予定と新しい予定を並べて示しましょう。特に「前倒し」と「後ろ倒し」は、何日動かすかだけでなく、変更後の曜日まで伝えると行き違いを防げます。同じ日に案内を出す場合でも、実際にページが開く時刻を確認しておきます。",
        contrastJa:
          "公開の時刻に合わせて予定を組みます。／公開の時刻に間に合うように予定を組みます。前者ではほかの作業との調整が中心です。後者ではその時点までに必要な準備を終えることが目的です。",
        contrastVi: "Điều chỉnh theo và làm cho kịp.",
        pitfallVi: "Đặt に sau mốc 公開の時刻."
      }
    },
    productionTasks: [
      {
        promptJa:
          "海外向けのページは翻訳が済みましたが、現地の担当者がまだ読んでいません。現地の休日を考慮し、公開の条件と新しい日程の決め方を提案してください。",
        promptVi: "Xếp lịch theo nơi nhận.",
        modelJa:
          "現地の確認が済まない限り、公開できません。休日明けの担当者の予定に合わせて公開日を決めましょう。",
        modelVi: "Chờ bên sở tại kiểm, xếp lịch theo ngày làm lại."
      },
      {
        promptJa:
          "来週の金曜日に新しい予約機能を公開する予定です。途中で操作を確認する日、担当者、問題があった場合の判断を含めて会議を締めくくってください。",
        promptVi: "Chốt lịch và phương án dự phòng.",
        modelJa:
          "水曜日に私が操作を確認します。問題が解決しない限り、金曜日の公開は見送り、改めて日程を相談します。",
        modelVi: "Thứ tư tôi kiểm, còn lỗi thì hoãn thứ sáu và bàn lại."
      }
    ]
  }
};
