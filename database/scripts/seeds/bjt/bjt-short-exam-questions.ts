/**
 * Short BJT exams for J5 and J4 ("Đề luyện BJT chuẩn BJT-J5" / "BJT-J4").
 *
 * Reports #85 and #86 (2026-12-19): these two short exams used the same business-keigo
 * questions as J1, and the correct option was usually the longest. These questions use
 * J5 / J4 language, and their wrong options are as long and as polite as the answer.
 * Original content written for kiokoto.com (not official BJT material), reviewed by
 * Claude, not by a native speaker. Production got the same questions from migration
 * 20261219130000_bjt_exam_option_balance.
 */

export interface ShortExamOption {
  key: "A" | "B" | "C" | "D";
  text: string;
  isCorrect: boolean;
}

export interface ShortExamQuestion {
  section: string;
  prompt: string;
  scenario: string;
  explanationVi: string;
  skillTag: string;
  difficulty: "easy" | "standard";
  options: ShortExamOption[];
}

export const J5_SHORT_EXAM: ShortExamQuestion[] = [
  {
    section: "LC_SCENE",
    prompt: "朝、事務所で田中さんが「おはようございます」と言って、入ってきました。時計は8時50分です。どんな場面ですか。",
    scenario: "朝の事務所で、田中さんがかばんを持ってドアを開けている。",
    explanationVi: "「おはようございます」 là lời chào buổi sáng khi vừa đến nơi làm việc. Lúc 8 giờ 50 sáng, Tanaka mang cặp bước vào văn phòng, nên Tanaka vừa đến công ty (B). A sai vì lúc về sẽ không chào 「おはようございます」; C và D sai vì Tanaka không ăn trưa hay gọi điện mà chỉ vừa bước vào.",
    skillTag: "greeting-recognition",
    difficulty: "easy",
    options: [
      { key: "A", text: "田中さんは仕事が終わって、今から帰ります。", isCorrect: false },
      { key: "B", text: "田中さんは今、会社に来ました。", isCorrect: true },
      { key: "C", text: "田中さんは食堂で昼ご飯を食べています。", isCorrect: false },
      { key: "D", text: "田中さんはお客さんに電話をかけています。", isCorrect: false }
    ]
  },
  {
    section: "LC_SCENE",
    prompt: "工場の入り口で、班長が新しい作業員に「工場の中では、このヘルメットをかぶってください」と言っています。新しい作業員はどうしますか。",
    scenario: "工場の入り口の棚に、白いヘルメットがたくさん置いてある。",
    explanationVi: "「かぶってください」 nghĩa là hãy đội (mũ) lên đầu, nên người công nhân mới sẽ đội mũ bảo hộ lên đầu (C). A (cho vào hộp), B (trả lại trưởng nhóm) và D (mang về nhà) đều không phải điều trưởng nhóm yêu cầu.",
    skillTag: "instruction-comprehension",
    difficulty: "easy",
    options: [
      { key: "A", text: "ヘルメットを箱に入れます。", isCorrect: false },
      { key: "B", text: "ヘルメットを班長に返します。", isCorrect: false },
      { key: "C", text: "ヘルメットを頭にかぶります。", isCorrect: true },
      { key: "D", text: "ヘルメットを家に持って帰ります。", isCorrect: false }
    ]
  },
  {
    section: "LC_SCENE",
    prompt: "夜、店の前で、店員がお客さんに「すみません、今日はもう閉店です」と言っています。店はどうなっていますか。",
    scenario: "夜9時、店のシャッターが半分閉まっている。",
    explanationVi: "「閉店です」 nghĩa là cửa hàng đã đóng cửa; 「今日はもう」 cho biết hôm nay đã hết giờ bán (D). A sai vì cửa hàng không mở thêm; B sai vì nhân viên không nói gì về việc nghỉ 3 ngày; C sai vì cửa hàng không mở đến sáng.",
    skillTag: "shop-announcement",
    difficulty: "easy",
    options: [
      { key: "A", text: "店はこれから開きます。", isCorrect: false },
      { key: "B", text: "店は明日から3日間休みです。", isCorrect: false },
      { key: "C", text: "店は朝まで開いています。", isCorrect: false },
      { key: "D", text: "店は今日はもう終わりです。", isCorrect: true }
    ]
  },
  {
    section: "LC_STATEMENT",
    prompt: "仕事が終わって、先に帰ります。まだ仕事をしている同僚に何と言いますか。",
    scenario: "夕方6時の事務所で、同僚はまだパソコンで仕事をしている。",
    explanationVi: "Khi về trước trong lúc đồng nghiệp còn làm việc, câu chào cố định là 「お先に失礼します」 (A) – \"tôi xin phép về trước\". B là lời chào buổi sáng; C 「いってきます」 dùng khi ra ngoài rồi sẽ quay lại; D 「いただきます」 nói trước khi ăn.",
    skillTag: "leaving-work-greeting",
    difficulty: "easy",
    options: [
      { key: "A", text: "お先に失礼します。", isCorrect: true },
      { key: "B", text: "おはようございます。", isCorrect: false },
      { key: "C", text: "いってきます。", isCorrect: false },
      { key: "D", text: "いただきます。", isCorrect: false }
    ]
  },
  {
    section: "LC_STATEMENT",
    prompt: "上司に「この箱を2階に運んでください」と言われました。すぐに運びます。何と答えますか。",
    scenario: "倉庫で、上司が小さい箱を3つ指さしている。",
    explanationVi: "Khi nhận chỉ thị và sẽ làm ngay, trả lời 「はい、わかりました」 (C) – \"vâng, tôi hiểu rồi\". A 「どういたしまして」 là đáp lại lời cảm ơn; B 「いいえ、けっこうです」 là từ chối; D 「いただきます」 dùng khi ăn hoặc nhận đồ, không hợp với việc nhận chỉ thị.",
    skillTag: "responding-to-instructions",
    difficulty: "easy",
    options: [
      { key: "A", text: "はい、どういたしまして。", isCorrect: false },
      { key: "B", text: "いいえ、けっこうです。", isCorrect: false },
      { key: "C", text: "はい、わかりました。", isCorrect: true },
      { key: "D", text: "はい、いただきます。", isCorrect: false }
    ]
  },
  {
    section: "LC_STATEMENT",
    prompt: "お客さんに「エレベーターはどこですか」と聞かれました。エレベーターは受付の左にあります。何と答えますか。",
    scenario: "ビルの1階で、お客さんが大きい荷物を持って立っている。",
    explanationVi: "Thang máy ở bên trái quầy lễ tân, nên câu đúng là 「受付の左です。どうぞ。」 (B). A sai vì nói thang máy ở tầng 2; C 「使いません」 không trả lời câu hỏi; D sai hướng (右 = bên phải).",
    skillTag: "giving-directions",
    difficulty: "easy",
    options: [
      { key: "A", text: "エレベーターは2階にあります。", isCorrect: false },
      { key: "B", text: "受付の左です。どうぞ。", isCorrect: true },
      { key: "C", text: "エレベーターは使いません。", isCorrect: false },
      { key: "D", text: "受付の右にあります。", isCorrect: false }
    ]
  },
  {
    section: "LC_INTEGRATED",
    prompt: "パン屋の店長が新しい店員に話しています。「朝は9時に来てください。まず、エプロンをつけて、それから店の前をそうじしてください。」新しい店員は、エプロンをつけたあと、何をしますか。",
    scenario: "開店前のパン屋で、店長が新しい店員に仕事を説明している。",
    explanationVi: "Thứ tự là: đeo tạp dề (まず) → sau đó (それから) quét dọn trước cửa hàng, nên đáp án là (D). Cửa hàng trưởng không nói đến việc làm bánh (A), đếm tiền ở quầy (B) hay chào khách (C).",
    skillTag: "sequence-comprehension",
    difficulty: "easy",
    options: [
      { key: "A", text: "店長と一緒にパンを作ります。", isCorrect: false },
      { key: "B", text: "レジでお金を数えます。", isCorrect: false },
      { key: "C", text: "お客さんにあいさつをします。", isCorrect: false },
      { key: "D", text: "店の前をそうじします。", isCorrect: true }
    ]
  },
  {
    section: "LC_INTEGRATED",
    prompt: "会社で2人が話しています。女の人：「山田さん、会議は何時からですか。」男の人：「2時からです。3階の会議室です。」女の人：「何時に終わりますか。」男の人：「3時です。」会議は何時から何時までですか。",
    scenario: "昼休みのあと、事務所で2人が午後の予定を確認している。",
    explanationVi: "Yamada nói họp bắt đầu lúc 2 giờ và kết thúc lúc 3 giờ, nên cuộc họp từ 2 giờ đến 3 giờ (C). Số 3 trong 「3階」 là tầng, không phải giờ, nên A sai; B và D sai giờ bắt đầu hoặc giờ kết thúc.",
    skillTag: "time-comprehension",
    difficulty: "easy",
    options: [
      { key: "A", text: "3時から4時までです。", isCorrect: false },
      { key: "B", text: "1時から3時までです。", isCorrect: false },
      { key: "C", text: "2時から3時までです。", isCorrect: true },
      { key: "D", text: "2時から4時までです。", isCorrect: false }
    ]
  },
  {
    section: "LR_SITUATION",
    prompt: "1階のトイレのドアに「故障中　2階のトイレを使ってください」と書いてあります。どうしますか。",
    scenario: "会社の1階で、トイレのドアに紙がはってある。",
    explanationVi: "「故障中」 nghĩa là đang hỏng, và tờ giấy yêu cầu dùng nhà vệ sinh tầng 2, nên lên tầng 2 (A). B sai vì nhà vệ sinh tầng 1 đang hỏng; C sửa chữa không phải việc của người đọc; D đứng chờ trước cửa cũng không đúng với hướng dẫn.",
    skillTag: "sign-reading",
    difficulty: "easy",
    options: [
      { key: "A", text: "2階のトイレに行きます。", isCorrect: true },
      { key: "B", text: "1階のトイレを使います。", isCorrect: false },
      { key: "C", text: "1階のトイレを修理します。", isCorrect: false },
      { key: "D", text: "1階のトイレの前で待ちます。", isCorrect: false }
    ]
  },
  {
    section: "LR_SITUATION",
    prompt: "店の入り口に「営業時間　10:00～19:00　毎週火曜日 休み」と書いてあります。水曜日の夜8時に行きます。買い物ができますか。",
    scenario: "店の入り口に、営業時間を書いた紙がはってある。",
    explanationVi: "Cửa hàng mở từ 10:00 đến 19:00, tức là đóng lúc 7 giờ tối. Đến lúc 8 giờ tối thì đã đóng cửa, nên không mua được (C). A và D sai vì 8 giờ tối đã quá giờ mở cửa; B sai vì ngày nghỉ là thứ Ba, không phải thứ Tư.",
    skillTag: "opening-hours",
    difficulty: "easy",
    options: [
      { key: "A", text: "はい、できます。", isCorrect: false },
      { key: "B", text: "いいえ、水曜日は休みだからできません。", isCorrect: false },
      { key: "C", text: "いいえ、夜7時に終わるからできません。", isCorrect: true },
      { key: "D", text: "はい、夜8時まで開いているからできます。", isCorrect: false }
    ]
  },
  {
    section: "LR_DOCUMENT",
    prompt: "コンビニのシフト表を見ています。「月：リン　火：アン　水：リン　木：ナム　金：アン」。リンさんは何曜日に働きますか。",
    scenario: "コンビニの事務室のかべに、今週のシフト表がはってある。",
    explanationVi: "Trên bảng ca, tên リン có ở thứ Hai (月) và thứ Tư (水), nên đáp án là (A). B (thứ Ba, thứ Sáu) là ca của アン; C có thứ Năm là ca của ナム; D có thứ Sáu là ca của アン.",
    skillTag: "shift-schedule",
    difficulty: "easy",
    options: [
      { key: "A", text: "月曜日と水曜日です。", isCorrect: true },
      { key: "B", text: "火曜日と金曜日です。", isCorrect: false },
      { key: "C", text: "水曜日と木曜日です。", isCorrect: false },
      { key: "D", text: "月曜日と金曜日です。", isCorrect: false }
    ]
  },
  {
    section: "LR_DOCUMENT",
    prompt: "社員食堂のメニューを見ています。「カレー 400円　ラーメン 450円　サラダ 150円」。カレーとサラダを1つずつ買います。全部でいくらですか。",
    scenario: "昼12時、社員食堂の入り口にメニューがはってある。",
    explanationVi: "Cà ri 400 yên + salad 150 yên = 550 yên (D). A 600 yên là mì ramen + salad; B 850 yên là cà ri + ramen; C 400 yên chỉ là giá cà ri.",
    skillTag: "price-calculation",
    difficulty: "easy",
    options: [
      { key: "A", text: "600円です。", isCorrect: false },
      { key: "B", text: "850円です。", isCorrect: false },
      { key: "C", text: "400円です。", isCorrect: false },
      { key: "D", text: "550円です。", isCorrect: true }
    ]
  },
  {
    section: "LR_INTEGRATED",
    prompt: "ビルの案内を見ながら、受付の人の話を聞いています。案内：「1階 受付　2階 営業部　3階 会議室　4階 食堂」。受付の人：「今日の会議は3階ではありません。食堂のとなりの部屋です。」今日の会議は何階ですか。",
    scenario: "朝、ビルの1階で、お客さんが受付の人と話している。",
    explanationVi: "Lễ tân nói hôm nay họp không phải ở tầng 3 mà ở phòng bên cạnh nhà ăn. Theo bảng chỉ dẫn, nhà ăn ở tầng 4, nên cuộc họp ở tầng 4 (D). C là tầng phòng họp thường ngày, nhưng hôm nay không dùng; A và B là tầng lễ tân và phòng kinh doanh.",
    skillTag: "floor-guide",
    difficulty: "easy",
    options: [
      { key: "A", text: "1階です。", isCorrect: false },
      { key: "B", text: "2階です。", isCorrect: false },
      { key: "C", text: "3階です。", isCorrect: false },
      { key: "D", text: "4階です。", isCorrect: true }
    ]
  },
  {
    section: "LR_INTEGRATED",
    prompt: "工場の休けい時間の表を見ながら、班長の話を聞いています。表：「休けい 10:00～10:10　昼休み 12:00～13:00　休けい 15:00～15:10」。班長：「今日は、昼休みを30分早く始めます。」今日の昼休みは何時からですか。",
    scenario: "朝の工場で、班長が作業員に今日の予定を話している。",
    explanationVi: "Bình thường nghỉ trưa bắt đầu lúc 12:00; hôm nay bắt đầu sớm 30 phút nên là 11 giờ 30 (B). A là giờ thường ngày; C là muộn hơn 30 phút (ngược lại); D sớm hơn 1 tiếng 30 phút.",
    skillTag: "schedule-change",
    difficulty: "easy",
    options: [
      { key: "A", text: "12時からです。", isCorrect: false },
      { key: "B", text: "11時半からです。", isCorrect: true },
      { key: "C", text: "12時半からです。", isCorrect: false },
      { key: "D", text: "10時半からです。", isCorrect: false }
    ]
  },
  {
    section: "RC_VOCAB_GRAMMAR",
    prompt: "毎朝8時半＿＿会社に来ます。",
    scenario: "新しい社員が、自分の毎日の予定を話している。",
    explanationVi: "Chỉ thời điểm cụ thể (8 giờ 30) dùng trợ từ 「に」 (A): 「8時半に来ます」. 「を」 chỉ tân ngữ, 「で」 chỉ nơi chốn/phương tiện, 「が」 chỉ chủ ngữ, nên đều không hợp với giờ giấc ở đây.",
    skillTag: "time-particle",
    difficulty: "easy",
    options: [
      { key: "A", text: "に", isCorrect: true },
      { key: "B", text: "を", isCorrect: false },
      { key: "C", text: "で", isCorrect: false },
      { key: "D", text: "が", isCorrect: false }
    ]
  },
  {
    section: "RC_VOCAB_GRAMMAR",
    prompt: "この書類を田中さんに＿＿ください。",
    scenario: "上司が、部下に書類を1枚渡している。",
    explanationVi: "Mẫu nhờ vả 「〜てください」 cần thể て của động từ, nên 「わたしてください」 (B) – \"hãy đưa cho\". A là thể từ điển, C là thể quá khứ, D là thể phủ định; không dạng nào ghép trực tiếp với 「ください」 (phủ định phải là 「わたさないでください」).",
    skillTag: "te-form-request",
    difficulty: "easy",
    options: [
      { key: "A", text: "わたす", isCorrect: false },
      { key: "B", text: "わたして", isCorrect: true },
      { key: "C", text: "わたした", isCorrect: false },
      { key: "D", text: "わたさない", isCorrect: false }
    ]
  },
  {
    section: "RC_VOCAB_GRAMMAR",
    prompt: "コピー機の紙が＿＿ので、新しい紙を入れてください。",
    scenario: "事務所で、コピー機が止まって、赤いランプがついている。",
    explanationVi: "Phải cho giấy mới vào vì giấy đã hết: 「なくなった」 (C). A 「ふえた」 (tăng lên) và B 「あつまった」 (tập trung lại) mâu thuẫn với việc phải thêm giấy; D 「できた」 (làm xong/được tạo ra) không hợp nghĩa.",
    skillTag: "basic-vocabulary",
    difficulty: "easy",
    options: [
      { key: "A", text: "ふえた", isCorrect: false },
      { key: "B", text: "あつまった", isCorrect: false },
      { key: "C", text: "なくなった", isCorrect: true },
      { key: "D", text: "できた", isCorrect: false }
    ]
  },
  {
    section: "RC_EXPRESSION",
    prompt: "初めて会社に来た日、みんなの前で自己紹介をします。「グエンです。ベトナムから来ました。＿＿」",
    scenario: "朝礼で、新しい社員がみんなの前に立っている。",
    explanationVi: "Cuối phần tự giới thiệu ở chỗ làm mới, câu cố định là 「よろしくお願いします」 (C) – \"rất mong được giúp đỡ\". A 「お疲れ様でした」 dùng khi kết thúc công việc; B 「おめでとうございます」 là lời chúc mừng người khác; D 「ごちそうさまでした」 nói sau khi ăn.",
    skillTag: "self-introduction",
    difficulty: "easy",
    options: [
      { key: "A", text: "お疲れ様でした。", isCorrect: false },
      { key: "B", text: "おめでとうございます。", isCorrect: false },
      { key: "C", text: "よろしくお願いします。", isCorrect: true },
      { key: "D", text: "ごちそうさまでした。", isCorrect: false }
    ]
  },
  {
    section: "RC_EXPRESSION",
    prompt: "会議室に入るとき、ドアをノックして「＿＿」と言います。",
    scenario: "会議室の中で、上司とお客さんが話している。",
    explanationVi: "Khi gõ cửa và bước vào phòng có người, nói 「失礼します」 (A) – \"xin phép\". B 「いただきます」 nói trước khi ăn; C 「ただいま」 là \"tôi đã về\" khi trở về; D 「おかえりなさい」 là câu đáp lại người vừa trở về.",
    skillTag: "entering-room",
    difficulty: "easy",
    options: [
      { key: "A", text: "失礼します。", isCorrect: true },
      { key: "B", text: "いただきます。", isCorrect: false },
      { key: "C", text: "ただいま。", isCorrect: false },
      { key: "D", text: "おかえりなさい。", isCorrect: false }
    ]
  },
  {
    section: "RC_INTEGRATED",
    prompt: "次のメモを読んでください。\n\n「リンさんへ\n12時に、さくら銀行の木村さんから電話がありました。\n3時にもう一度電話するそうです。\n田中」\n\n木村さんは何時にまた電話をしますか。",
    scenario: "昼休みのあと、リンさんの机の上にメモが置いてある。",
    explanationVi: "Mẩu ghi chú viết 「3時にもう一度電話するそうです」 – nghe nói ông/bà Kimura sẽ gọi lại lúc 3 giờ (D). A 12 giờ là lúc Kimura đã gọi lần đầu; B và C không có trong ghi chú.",
    skillTag: "memo-comprehension",
    difficulty: "easy",
    options: [
      { key: "A", text: "12時です。", isCorrect: false },
      { key: "B", text: "2時です。", isCorrect: false },
      { key: "C", text: "1時です。", isCorrect: false },
      { key: "D", text: "3時です。", isCorrect: true }
    ]
  },
  {
    section: "RC_INTEGRATED",
    prompt: "次のお知らせを読んでください。\n\n「お知らせ\n来週の月曜日は、工場は休みです。\n火曜日は、いつもより1時間早く、朝7時に来てください。\n工場長」\n\nいつもは、朝何時に工場に来ますか。",
    scenario: "工場の休けい室のかべに、お知らせがはってある。",
    explanationVi: "Thứ Ba phải đến lúc 7 giờ, sớm hơn thường ngày 1 tiếng, nên thường ngày đến lúc 8 giờ (B). C 7 giờ là giờ riêng của thứ Ba tuần sau; A 6 giờ là sớm 2 tiếng; D 9 giờ không có cơ sở trong thông báo.",
    skillTag: "notice-inference",
    difficulty: "easy",
    options: [
      { key: "A", text: "6時です。", isCorrect: false },
      { key: "B", text: "8時です。", isCorrect: true },
      { key: "C", text: "7時です。", isCorrect: false },
      { key: "D", text: "9時です。", isCorrect: false }
    ]
  },
];

export const J4_SHORT_EXAM: ShortExamQuestion[] = [
  {
    section: "LC_SCENE",
    prompt: "事務所で、山本さんが同僚に「すみません、このペン、ちょっと借りてもいいですか」と聞いています。山本さんは何をしたいですか。",
    scenario: "会議の前、山本さんのペンのインクがなくなっている。",
    explanationVi: "「借りてもいいですか」 là xin phép mượn, tức là muốn dùng bút của đồng nghiệp một chút (B). A 「あげたい」 là muốn cho; C mua bút mới không được nhắc đến; D 「返したい」 là muốn trả lại, trong khi Yamamoto chưa mượn.",
    skillTag: "permission-request",
    difficulty: "easy",
    options: [
      { key: "A", text: "同僚にペンをあげたいです。", isCorrect: false },
      { key: "B", text: "同僚のペンを少し使いたいです。", isCorrect: true },
      { key: "C", text: "コンビニで新しいペンを買いたいです。", isCorrect: false },
      { key: "D", text: "同僚にペンを返したいです。", isCorrect: false }
    ]
  },
  {
    section: "LC_SCENE",
    prompt: "会社の受付で、社員が客に「少々お待ちください。担当の者を呼んでまいります」と言っています。社員はこれから何をしますか。",
    scenario: "午前10時、約束のある客が会社の受付に来ている。",
    explanationVi: "「担当の者を呼んでまいります」 là cách nói khiêm nhường của 「担当の人を呼んで来ます」 – tôi đi gọi người phụ trách, nên nhân viên sẽ đi gọi người phụ trách (C). Nhân viên nhờ khách chờ (少々お待ちください), nên không dẫn khách đi phòng họp (A); việc đưa danh thiếp (B) hay mời trà (D) không được nhắc đến.",
    skillTag: "reception-humble-phrase",
    difficulty: "standard",
    options: [
      { key: "A", text: "客と一緒に会議室へ行きます。", isCorrect: false },
      { key: "B", text: "客に名刺を渡します。", isCorrect: false },
      { key: "C", text: "担当の人を呼びに行きます。", isCorrect: true },
      { key: "D", text: "客にお茶を出します。", isCorrect: false }
    ]
  },
  {
    section: "LC_SCENE",
    prompt: "工場で、班長が「機械を止めてから、そうじしてください」と言っています。作業員は、はじめに何をしますか。",
    scenario: "作業が終わった夕方、工場の機械はまだ動いている。",
    explanationVi: "「〜てから」 cho biết việc trước: dừng máy trước, rồi mới vệ sinh, nên việc đầu tiên là dừng máy (A). B là việc làm sau; C gọi trưởng nhóm không được yêu cầu; D cho máy chạy là ngược lại với chỉ thị.",
    skillTag: "sequence-te-kara",
    difficulty: "easy",
    options: [
      { key: "A", text: "機械を止めます。", isCorrect: true },
      { key: "B", text: "機械をそうじします。", isCorrect: false },
      { key: "C", text: "班長を呼びます。", isCorrect: false },
      { key: "D", text: "機械を動かします。", isCorrect: false }
    ]
  },
  {
    section: "LC_STATEMENT",
    prompt: "取引先から電話がありました。「田中さんはいらっしゃいますか」と聞かれました。同じ課の田中さんは今、会議中です。何と言いますか。",
    scenario: "午後、事務所の電話が鳴って、社員が電話に出た。",
    explanationVi: "Khi nói với người ngoài công ty về đồng nghiệp của mình, không dùng 「さん」 và không dùng kính ngữ: 「すみません、田中は今、会議中です」 (D). A nghe lịch sự nhưng sai vì dùng 「さん」 và kính ngữ 「いらっしゃいます」 cho người trong công ty; B sai vì người nghe máy không phải Tanaka; C dùng 「さん」 và chỉ nói \"không có\" một cách cộc lốc.",
    skillTag: "uchi-soto-phone",
    difficulty: "standard",
    options: [
      { key: "A", text: "田中さんは今、会議をしていらっしゃいます。", isCorrect: false },
      { key: "B", text: "はい、私が田中さんです。", isCorrect: false },
      { key: "C", text: "いいえ、田中さんはいません。", isCorrect: false },
      { key: "D", text: "すみません、田中は今、会議中です。", isCorrect: true }
    ]
  },
  {
    section: "LC_STATEMENT",
    prompt: "上司に「この資料、明日の朝までにできますか」と聞かれました。今日の5時までにできます。何と答えますか。",
    scenario: "午後2時、上司が部下の机に資料を持ってきた。",
    explanationVi: "Có thể xong trước 5 giờ hôm nay, tức là kịp trước sáng mai, nên trả lời 「はい、今日の5時までにできます」 (B). A sai vì nói không kịp; C sai vì nói đến 5 giờ ngày mai mới bắt đầu; D không trả lời câu hỏi về thời hạn.",
    skillTag: "deadline-response",
    difficulty: "easy",
    options: [
      { key: "A", text: "いいえ、明日の朝まではできません。", isCorrect: false },
      { key: "B", text: "はい、今日の5時までにできます。", isCorrect: true },
      { key: "C", text: "はい、明日の5時から始めます。", isCorrect: false },
      { key: "D", text: "はい、5時からコピーしてもいいですか。", isCorrect: false }
    ]
  },
  {
    section: "LC_STATEMENT",
    prompt: "3時から会議室を使いたいです。課長に聞きます。何と言いますか。",
    scenario: "午後2時、会議室にはだれもいない。",
    explanationVi: "Xin phép dùng mẫu 「〜てもいいですか」: 「課長、3時から会議室を使ってもいいですか」 (A). B 「使ってください」 là nhờ trưởng nhóm dùng phòng; C 「使ってはいけません」 là cấm đoán; D 「使いましたか」 là hỏi việc trong quá khứ.",
    skillTag: "asking-permission",
    difficulty: "easy",
    options: [
      { key: "A", text: "課長、3時から会議室を使ってもいいですか。", isCorrect: true },
      { key: "B", text: "課長、3時から会議室を使ってください。", isCorrect: false },
      { key: "C", text: "課長、3時から会議室を使ってはいけません。", isCorrect: false },
      { key: "D", text: "課長、3時から会議室を使いましたか。", isCorrect: false }
    ]
  },
  {
    section: "LC_INTEGRATED",
    prompt: "男の人と女の人が話しています。男：「明日の打ち合わせ、10時からでしたよね。」女：「それが、お客様の都合で11時からになりました。場所は同じです。」男：「わかりました。じゃ、10時半に会議室の準備をします。」打ち合わせは何時に始まりますか。",
    scenario: "夕方の事務所で、2人が明日の予定を確認している。",
    explanationVi: "Người nữ nói vì lịch của khách nên buổi họp đổi thành từ 11 giờ (C). A 10 giờ là giờ cũ đã bị thay đổi; B 10 giờ rưỡi là lúc người nam chuẩn bị phòng họp; D 11 giờ rưỡi không được nhắc đến.",
    skillTag: "schedule-change",
    difficulty: "standard",
    options: [
      { key: "A", text: "10時です。", isCorrect: false },
      { key: "B", text: "10時半です。", isCorrect: false },
      { key: "C", text: "11時です。", isCorrect: true },
      { key: "D", text: "11時半です。", isCorrect: false }
    ]
  },
  {
    section: "LC_INTEGRATED",
    prompt: "先輩が新しい社員に説明しています。「朝、会社に来たら、まずタイムカードを押してください。それから、メールを見て、9時半の朝礼に出てください。」新しい社員は、メールを見たあと、何をしますか。",
    scenario: "入社した日の朝、先輩が新しい社員に一日の始め方を教えている。",
    explanationVi: "Thứ tự: đến công ty → bấm thẻ chấm công → xem email → dự buổi họp sáng 9 giờ 30. Sau khi xem email là dự họp sáng (B). A và D là việc làm trước khi xem email; C gửi email cho đàn anh không được nhắc đến.",
    skillTag: "sequence-comprehension",
    difficulty: "easy",
    options: [
      { key: "A", text: "タイムカードを押します。", isCorrect: false },
      { key: "B", text: "朝礼に出ます。", isCorrect: true },
      { key: "C", text: "先輩にメールを送ります。", isCorrect: false },
      { key: "D", text: "会社に来ます。", isCorrect: false }
    ]
  },
  {
    section: "LR_SITUATION",
    prompt: "コピー機に「使ったあとも、電源を切らないでください」と書いてあります。コピーが終わりました。どうしますか。",
    scenario: "夕方、事務所のコピー機の前に社員が立っている。",
    explanationVi: "「切らないでください」 là yêu cầu đừng tắt nguồn, kể cả sau khi dùng xong, nên để máy bật nguyên (D). A tắt nguồn là làm ngược lại; B lấy hết giấy ra và C đi gọi người tiếp theo không được yêu cầu.",
    skillTag: "notice-prohibition",
    difficulty: "easy",
    options: [
      { key: "A", text: "電源を切ります。", isCorrect: false },
      { key: "B", text: "コピー機の紙をぜんぶ出します。", isCorrect: false },
      { key: "C", text: "次の人を呼びに行きます。", isCorrect: false },
      { key: "D", text: "電源を入れたままにします。", isCorrect: true }
    ]
  },
  {
    section: "LR_SITUATION",
    prompt: "会議室のドアに「15:00～16:00　営業部 使用中」と書いてあります。今は3時半です。この会議室を使いたいです。どうしますか。",
    scenario: "午後、会議室のドアに紙がはってある。",
    explanationVi: "Phòng họp do phòng kinh doanh dùng từ 15:00 đến 16:00. Bây giờ là 3 giờ 30 nên phải đợi đến 4 giờ mới dùng được (B). A vào ngay là làm phiền cuộc họp đang diễn ra; C 3 giờ đã qua và lúc đó phòng cũng đang có người dùng; D tham gia cuộc họp của phòng khác là không hợp lý.",
    skillTag: "room-availability",
    difficulty: "easy",
    options: [
      { key: "A", text: "今すぐ会議室に入ります。", isCorrect: false },
      { key: "B", text: "4時になってから使います。", isCorrect: true },
      { key: "C", text: "3時になってから使います。", isCorrect: false },
      { key: "D", text: "営業部の会議に出ます。", isCorrect: false }
    ]
  },
  {
    section: "LR_DOCUMENT",
    prompt: "予定表を見ています。「6月10日（月）9:00 朝礼　10:00 A社と打ち合わせ　13:00 新人研修　16:00 部長に報告」。新人研修のすぐ前の予定は何ですか。",
    scenario: "月曜日の朝、社員が手帳で一日の予定を見ている。",
    explanationVi: "Đào tạo nhân viên mới lúc 13:00; lịch ngay trước đó là buổi trao đổi với công ty A lúc 10:00 (C). A họp sáng 9:00 cũng ở trước nhưng không phải \"ngay trước\"; B báo cáo trưởng phòng là sau đó; D chính là buổi đào tạo.",
    skillTag: "schedule-reading",
    difficulty: "easy",
    options: [
      { key: "A", text: "朝礼です。", isCorrect: false },
      { key: "B", text: "部長への報告です。", isCorrect: false },
      { key: "C", text: "A社との打ち合わせです。", isCorrect: true },
      { key: "D", text: "新人研修です。", isCorrect: false }
    ]
  },
  {
    section: "LR_DOCUMENT",
    prompt: "文房具の注文表を見ています。「ボールペン 1本 100円　ノート 1冊 150円　ファイル 1枚 80円」。ボールペンを5本とノートを2冊注文します。全部でいくらですか。",
    scenario: "総務部の社員が、事務所で使う文房具を注文している。",
    explanationVi: "Bút bi 100 yên × 5 = 500 yên, vở 150 yên × 2 = 300 yên, tổng cộng 800 yên (D). A 650 yên là chỉ tính 1 quyển vở; B 750 yên và C 1.000 yên tính sai số lượng hoặc đơn giá.",
    skillTag: "order-calculation",
    difficulty: "standard",
    options: [
      { key: "A", text: "650円です。", isCorrect: false },
      { key: "B", text: "750円です。", isCorrect: false },
      { key: "C", text: "1,000円です。", isCorrect: false },
      { key: "D", text: "800円です。", isCorrect: true }
    ]
  },
  {
    section: "LR_INTEGRATED",
    prompt: "会議の案内メールを見ながら、課長の話を聞いています。メール：「会議　5月8日（水）14:00～15:00　5階 会議室A」。課長：「会議室Aが使えなくなったので、同じ5階の会議室Cに変わりました。時間は同じです。」会議はどこで、何時からですか。",
    scenario: "会議の日の朝、課長が部下にメールの内容を説明している。",
    explanationVi: "Trưởng nhóm nói phòng đổi sang phòng họp C cùng tầng 5, còn giờ giữ nguyên 14:00 (2 giờ chiều), nên đáp án là (A). B là phòng cũ đã không dùng được; C sai giờ (3 giờ là giờ kết thúc); D sai tầng.",
    skillTag: "information-update",
    difficulty: "standard",
    options: [
      { key: "A", text: "5階の会議室Cで、2時からです。", isCorrect: true },
      { key: "B", text: "5階の会議室Aで、2時からです。", isCorrect: false },
      { key: "C", text: "5階の会議室Cで、3時からです。", isCorrect: false },
      { key: "D", text: "4階の会議室Cで、2時からです。", isCorrect: false }
    ]
  },
  {
    section: "LR_INTEGRATED",
    prompt: "シフト表を見ながら、店長の話を聞いています。シフト表：「土：グエン・佐藤　日：佐藤・木村」。店長：「グエンさん、すみませんが、日曜日、木村さんの代わりに入ってもらえますか。」グエンさん：「はい、大丈夫です。」グエンさんは、今週、いつ働きますか。",
    scenario: "金曜日の夜、店長がアルバイトの人とシフト表を見ている。",
    explanationVi: "Nguyễn vốn làm thứ Bảy, và đã đồng ý làm thay Kimura vào Chủ nhật, nên làm cả thứ Bảy và Chủ nhật (C). A bỏ sót ca Chủ nhật mới nhận; B sai vì ca thứ Bảy không bị hủy; D sai vì Nguyễn có đi làm.",
    skillTag: "shift-substitution",
    difficulty: "standard",
    options: [
      { key: "A", text: "土曜日だけ働きます。", isCorrect: false },
      { key: "B", text: "日曜日だけ働きます。", isCorrect: false },
      { key: "C", text: "土曜日と日曜日に働きます。", isCorrect: true },
      { key: "D", text: "土曜日も日曜日も休みます。", isCorrect: false }
    ]
  },
  {
    section: "RC_VOCAB_GRAMMAR",
    prompt: "すみません、ここで写真を＿＿もいいですか。",
    scenario: "工場の見学で、客が案内の社員に聞いている。",
    explanationVi: "Mẫu xin phép 「〜てもいいですか」 cần thể て: 「とってもいいですか」 (A). B thể từ điển, C thể quá khứ và D thể phủ định đều không ghép trực tiếp với 「もいいですか」 (phủ định phải là 「とらなくてもいいですか」 và mang nghĩa khác).",
    skillTag: "te-mo-ii",
    difficulty: "easy",
    options: [
      { key: "A", text: "とって", isCorrect: true },
      { key: "B", text: "とる", isCorrect: false },
      { key: "C", text: "とった", isCorrect: false },
      { key: "D", text: "とらない", isCorrect: false }
    ]
  },
  {
    section: "RC_VOCAB_GRAMMAR",
    prompt: "はじめまして。さくら商事の田中と＿＿。",
    scenario: "取引先の会社で、田中さんが初めて会う人に名刺を渡している。",
    explanationVi: "Khi tự giới thiệu tên mình trong công việc, dùng khiêm nhường ngữ 「〜と申します」 (D). A 「おっしゃいます」 là kính ngữ dùng cho người khác, không dùng cho bản thân; B 「申し上げます」 dùng khi nói ra một lời (お礼を申し上げます), không dùng để giới thiệu tên; C 「言いました」 là thì quá khứ, sai nghĩa.",
    skillTag: "humble-self-introduction",
    difficulty: "standard",
    options: [
      { key: "A", text: "おっしゃいます", isCorrect: false },
      { key: "B", text: "申し上げます", isCorrect: false },
      { key: "C", text: "言いました", isCorrect: false },
      { key: "D", text: "申します", isCorrect: true }
    ]
  },
  {
    section: "RC_VOCAB_GRAMMAR",
    prompt: "電車が遅れている＿＿、会議に少し遅れます。",
    scenario: "朝、駅のホームで、社員が会社に電話をしている。",
    explanationVi: "Vế trước là lý do (tàu bị trễ) và vế sau là kết quả (đến họp muộn một chút), nên dùng 「ので」 (B). A 「のに」 và C 「ても」 diễn tả ý trái ngược, không hợp; D 「まで」 chỉ giới hạn, không nối được hai vế này.",
    skillTag: "reason-conjunction",
    difficulty: "easy",
    options: [
      { key: "A", text: "のに", isCorrect: false },
      { key: "B", text: "ので", isCorrect: true },
      { key: "C", text: "ても", isCorrect: false },
      { key: "D", text: "まで", isCorrect: false }
    ]
  },
  {
    section: "RC_EXPRESSION",
    prompt: "お客様を5分ぐらい待たせました。お客様の前に戻ったとき「＿＿」と言います。",
    scenario: "店のカウンターで、お客様が商品を待っている。",
    explanationVi: "Sau khi để khách chờ, câu cố định là 「お待たせしました」 (A) – \"xin lỗi đã để quý khách chờ\". B 「お待ちしております」 dùng trước khi khách đến (\"chúng tôi đang chờ quý khách\"); C 「いらっしゃいませ」 là lời chào khi khách vừa vào; D 「お疲れ様でした」 nói với đồng nghiệp khi xong việc.",
    skillTag: "service-set-phrase",
    difficulty: "easy",
    options: [
      { key: "A", text: "お待たせしました。", isCorrect: true },
      { key: "B", text: "お待ちしております。", isCorrect: false },
      { key: "C", text: "いらっしゃいませ。", isCorrect: false },
      { key: "D", text: "お疲れ様でした。", isCorrect: false }
    ]
  },
  {
    section: "RC_EXPRESSION",
    prompt: "上司が重い荷物を運んでいます。手伝いたいです。「＿＿」",
    scenario: "会社の廊下で、上司が大きい段ボール箱を持っている。",
    explanationVi: "Đề nghị giúp cấp trên mang đồ dùng khiêm nhường ngữ 「お持ちしましょうか」 (C) – \"để tôi mang giúp nhé\". A 「持ってください」 là bảo cấp trên mang; B 「お持ちになりますか」 là kính ngữ hỏi cấp trên có tự mang không, không phải lời đề nghị giúp; D 「持たなくてもいいです」 là nói cấp trên không cần mang, không phải lời đề nghị giúp.",
    skillTag: "humble-offer",
    difficulty: "standard",
    options: [
      { key: "A", text: "持ってください。", isCorrect: false },
      { key: "B", text: "お持ちになりますか。", isCorrect: false },
      { key: "C", text: "お持ちしましょうか。", isCorrect: true },
      { key: "D", text: "持たなくてもいいです。", isCorrect: false }
    ]
  },
  {
    section: "RC_INTEGRATED",
    prompt: "次のメールを読んでください。\n\n「件名：新人研修の場所について\n新入社員のみなさん\n4月7日（月）の研修は、本社ではなく、駅前のABCビル3階で行います。\n9時までに来てください。パソコンは持ってこなくてもいいです。\n人事部　木村」\n\nメールの内容と合っているものはどれですか。",
    scenario: "研修の前の週、新入社員がこのメールを読んでいる。",
    explanationVi: "Email nói buổi đào tạo diễn ra ở tầng 3 tòa ABC trước ga, và phải đến trước 9 giờ, nên đáp án đúng là (D). A sai vì không tổ chức ở trụ sở chính (本社ではなく); B sai tầng (tầng 3, không phải tầng 5); C sai vì 「持ってこなくてもいいです」 nghĩa là không cần mang máy tính.",
    skillTag: "email-comprehension",
    difficulty: "standard",
    options: [
      { key: "A", text: "研修は本社で行います。", isCorrect: false },
      { key: "B", text: "研修はABCビルの5階です。", isCorrect: false },
      { key: "C", text: "パソコンを持っていかなければなりません。", isCorrect: false },
      { key: "D", text: "9時までにABCビルに行きます。", isCorrect: true }
    ]
  },
  {
    section: "RC_INTEGRATED",
    prompt: "次のお知らせを読んでください。\n\n「エアコン工事のお知らせ\n7月20日（土）は、2階でエアコンの工事をします。\nこの日は、2階の部屋は使えません。\n土曜日に仕事をする人は、3階の会議室を使ってください。\n総務部」\n\n7月20日に会社で仕事をする人は、どこを使いますか。",
    scenario: "総務部が、社内の掲示板にお知らせをはった。",
    explanationVi: "Ngày 20/7 tầng 2 sửa điều hòa nên không dùng được; người làm việc hôm thứ Bảy đó dùng phòng họp tầng 3 (B). A và D sai vì các phòng ở tầng 2 không dùng được; C quầy lễ tân tầng 1 không được nhắc đến.",
    skillTag: "notice-comprehension",
    difficulty: "easy",
    options: [
      { key: "A", text: "2階の会議室です。", isCorrect: false },
      { key: "B", text: "3階の会議室です。", isCorrect: true },
      { key: "C", text: "1階の受付です。", isCorrect: false },
      { key: "D", text: "2階の自分の席です。", isCorrect: false }
    ]
  },
];

/** The level's own short-exam questions for one section, or null when the level uses the shared set. */
export function shortExamQuestionsFor(level: string, sectionCode: string): ShortExamQuestion[] | null {
  const pool = level === "BJT-J5" ? J5_SHORT_EXAM : level === "BJT-J4" ? J4_SHORT_EXAM : null;
  if (!pool) return null;
  return pool.filter((q) => q.section === sectionCode);
}
