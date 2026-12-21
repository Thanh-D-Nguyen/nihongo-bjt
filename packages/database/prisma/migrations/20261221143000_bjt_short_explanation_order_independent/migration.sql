-- Remove positional answer letters from the 42 original J5/J4 short-form explanations.
-- Exact previous-copy matching protects editorial changes and makes replay a no-op.
-- Only explanation_vi is written; no question, option, session, answer, or scoring identity changes.
DO $migration$
DECLARE
  v record;
  matches integer;
BEGIN
  FOR v IN SELECT * FROM (VALUES
  ('bjt-production-bjt-j5', 'LC_SCENE', '朝、事務所で田中さんが「おはようございます」と言って、入ってきました。時計は8時50分です。どんな場面ですか。', '「おはようございます」 là lời chào buổi sáng khi vừa đến nơi làm việc. Lúc 8 giờ 50 sáng, Tanaka mang cặp bước vào văn phòng, nên Tanaka vừa đến công ty (B). A sai vì lúc về sẽ không chào 「おはようございます」; C và D sai vì Tanaka không ăn trưa hay gọi điện mà chỉ vừa bước vào.', '「おはようございます」 là lời chào buổi sáng. Tanaka mang cặp bước vào văn phòng lúc 8 giờ 50, nên anh ấy vừa đến công ty, không phải đang ra về, ăn trưa hay gọi điện.'),
  ('bjt-production-bjt-j5', 'LC_SCENE', '工場の入り口で、班長が新しい作業員に「工場の中では、このヘルメットをかぶってください」と言っています。新しい作業員はどうしますか。', '「かぶってください」 nghĩa là hãy đội (mũ) lên đầu, nên người công nhân mới sẽ đội mũ bảo hộ lên đầu (C). A (cho vào hộp), B (trả lại trưởng nhóm) và D (mang về nhà) đều không phải điều trưởng nhóm yêu cầu.', '「かぶってください」 nghĩa là hãy đội (mũ) lên đầu, nên người công nhân mới sẽ đội mũ bảo hộ lên đầu.'),
  ('bjt-production-bjt-j5', 'LC_SCENE', '夜、店の前で、店員がお客さんに「すみません、今日はもう閉店です」と言っています。店はどうなっていますか。', '「閉店です」 nghĩa là cửa hàng đã đóng cửa; 「今日はもう」 cho biết hôm nay đã hết giờ bán (D). A sai vì cửa hàng không mở thêm; B sai vì nhân viên không nói gì về việc nghỉ 3 ngày; C sai vì cửa hàng không mở đến sáng.', '「閉店です」 nghĩa là cửa hàng đã đóng cửa; 「今日はもう」 cho biết hôm nay đã hết giờ bán.'),
  ('bjt-production-bjt-j5', 'LC_STATEMENT', '仕事が終わって、先に帰ります。まだ仕事をしている同僚に何と言いますか。', 'Khi về trước trong lúc đồng nghiệp còn làm việc, câu chào cố định là 「お先に失礼します」 (A) – "tôi xin phép về trước". B là lời chào buổi sáng; C 「いってきます」 dùng khi ra ngoài rồi sẽ quay lại; D 「いただきます」 nói trước khi ăn.', 'Khi về trước trong lúc đồng nghiệp còn làm việc, câu chào cố định là 「お先に失礼します」 – "tôi xin phép về trước".'),
  ('bjt-production-bjt-j5', 'LC_STATEMENT', '上司に「この箱を2階に運んでください」と言われました。すぐに運びます。何と答えますか。', 'Khi nhận chỉ thị và sẽ làm ngay, trả lời 「はい、わかりました」 (C) – "vâng, tôi hiểu rồi". A 「どういたしまして」 là đáp lại lời cảm ơn; B 「いいえ、けっこうです」 là từ chối; D 「いただきます」 dùng khi ăn hoặc nhận đồ, không hợp với việc nhận chỉ thị.', 'Khi nhận chỉ thị và sẽ làm ngay, trả lời 「はい、わかりました」 – "vâng, tôi hiểu rồi".'),
  ('bjt-production-bjt-j5', 'LC_STATEMENT', 'お客さんに「エレベーターはどこですか」と聞かれました。エレベーターは受付の左にあります。何と答えますか。', 'Thang máy ở bên trái quầy lễ tân, nên câu đúng là 「受付の左です。どうぞ。」 (B). A sai vì nói thang máy ở tầng 2; C 「使いません」 không trả lời câu hỏi; D sai hướng (右 = bên phải).', 'Thang máy ở bên trái quầy lễ tân, nên câu đúng là 「受付の左です。どうぞ。」.'),
  ('bjt-production-bjt-j5', 'LC_INTEGRATED', 'パン屋の店長が新しい店員に話しています。「朝は9時に来てください。まず、エプロンをつけて、それから店の前をそうじしてください。」新しい店員は、エプロンをつけたあと、何をしますか。', 'Thứ tự là: đeo tạp dề (まず) → sau đó (それから) quét dọn trước cửa hàng, nên đáp án là (D). Cửa hàng trưởng không nói đến việc làm bánh (A), đếm tiền ở quầy (B) hay chào khách (C).', '「まず」 chỉ việc làm đầu tiên: đeo tạp dề. 「それから」 chỉ việc tiếp theo: quét dọn trước cửa hàng.'),
  ('bjt-production-bjt-j5', 'LC_INTEGRATED', '会社で2人が話しています。女の人：「山田さん、会議は何時からですか。」男の人：「2時からです。3階の会議室です。」女の人：「何時に終わりますか。」男の人：「3時です。」会議は何時から何時までですか。', 'Yamada nói họp bắt đầu lúc 2 giờ và kết thúc lúc 3 giờ, nên cuộc họp từ 2 giờ đến 3 giờ (C). Số 3 trong 「3階」 là tầng, không phải giờ, nên A sai; B và D sai giờ bắt đầu hoặc giờ kết thúc.', 'Yamada nói họp bắt đầu lúc 2 giờ và kết thúc lúc 3 giờ, nên cuộc họp từ 2 giờ đến 3 giờ.'),
  ('bjt-production-bjt-j5', 'LR_SITUATION', '1階のトイレのドアに「故障中　2階のトイレを使ってください」と書いてあります。どうしますか。', '「故障中」 nghĩa là đang hỏng, và tờ giấy yêu cầu dùng nhà vệ sinh tầng 2, nên lên tầng 2 (A). B sai vì nhà vệ sinh tầng 1 đang hỏng; C sửa chữa không phải việc của người đọc; D đứng chờ trước cửa cũng không đúng với hướng dẫn.', '「故障中」 nghĩa là đang hỏng, và tờ giấy yêu cầu dùng nhà vệ sinh tầng 2, nên lên tầng 2.'),
  ('bjt-production-bjt-j5', 'LR_SITUATION', '店の入り口に「営業時間　10:00～19:00　毎週火曜日 休み」と書いてあります。水曜日の夜8時に行きます。買い物ができますか。', 'Cửa hàng mở từ 10:00 đến 19:00, tức là đóng lúc 7 giờ tối. Đến lúc 8 giờ tối thì đã đóng cửa, nên không mua được (C). A và D sai vì 8 giờ tối đã quá giờ mở cửa; B sai vì ngày nghỉ là thứ Ba, không phải thứ Tư.', 'Cửa hàng mở từ 10:00 đến 19:00, tức là đóng lúc 7 giờ tối. Đến lúc 8 giờ tối thì đã đóng cửa, nên không mua được.'),
  ('bjt-production-bjt-j5', 'LR_DOCUMENT', 'コンビニのシフト表を見ています。「月：リン　火：アン　水：リン　木：ナム　金：アン」。リンさんは何曜日に働きますか。', 'Trên bảng ca, tên リン có ở thứ Hai (月) và thứ Tư (水), nên đáp án là (A). B (thứ Ba, thứ Sáu) là ca của アン; C có thứ Năm là ca của ナム; D có thứ Sáu là ca của アン.', 'Trên bảng ca, tên リン có ở thứ Hai (月) và thứ Tư (水). Thứ Ba và thứ Sáu là ca của アン; thứ Năm là ca của ナム.'),
  ('bjt-production-bjt-j5', 'LR_DOCUMENT', '社員食堂のメニューを見ています。「カレー 400円　ラーメン 450円　サラダ 150円」。カレーとサラダを1つずつ買います。全部でいくらですか。', 'Cà ri 400 yên + salad 150 yên = 550 yên (D). A 600 yên là mì ramen + salad; B 850 yên là cà ri + ramen; C 400 yên chỉ là giá cà ri.', 'Cà ri 400 yên + salad 150 yên = 550 yên.'),
  ('bjt-production-bjt-j5', 'LR_INTEGRATED', 'ビルの案内を見ながら、受付の人の話を聞いています。案内：「1階 受付　2階 営業部　3階 会議室　4階 食堂」。受付の人：「今日の会議は3階ではありません。食堂のとなりの部屋です。」今日の会議は何階ですか。', 'Lễ tân nói hôm nay họp không phải ở tầng 3 mà ở phòng bên cạnh nhà ăn. Theo bảng chỉ dẫn, nhà ăn ở tầng 4, nên cuộc họp ở tầng 4 (D). C là tầng phòng họp thường ngày, nhưng hôm nay không dùng; A và B là tầng lễ tân và phòng kinh doanh.', 'Lễ tân nói hôm nay họp không phải ở tầng 3 mà ở phòng bên cạnh nhà ăn. Theo bảng chỉ dẫn, nhà ăn ở tầng 4, nên cuộc họp ở tầng 4.'),
  ('bjt-production-bjt-j5', 'LR_INTEGRATED', '工場の休けい時間の表を見ながら、班長の話を聞いています。表：「休けい 10:00～10:10　昼休み 12:00～13:00　休けい 15:00～15:10」。班長：「今日は、昼休みを30分早く始めます。」今日の昼休みは何時からですか。', 'Bình thường nghỉ trưa bắt đầu lúc 12:00; hôm nay bắt đầu sớm 30 phút nên là 11 giờ 30 (B). A là giờ thường ngày; C là muộn hơn 30 phút (ngược lại); D sớm hơn 1 tiếng 30 phút.', 'Bình thường nghỉ trưa bắt đầu lúc 12:00; hôm nay bắt đầu sớm 30 phút nên là 11 giờ 30.'),
  ('bjt-production-bjt-j5', 'RC_VOCAB_GRAMMAR', '毎朝8時半＿＿会社に来ます。', 'Chỉ thời điểm cụ thể (8 giờ 30) dùng trợ từ 「に」 (A): 「8時半に来ます」. 「を」 chỉ tân ngữ, 「で」 chỉ nơi chốn/phương tiện, 「が」 chỉ chủ ngữ, nên đều không hợp với giờ giấc ở đây.', 'Chỉ thời điểm cụ thể (8 giờ 30) dùng trợ từ 「に」: 「8時半に来ます」.'),
  ('bjt-production-bjt-j5', 'RC_VOCAB_GRAMMAR', 'この書類を田中さんに＿＿ください。', 'Mẫu nhờ vả 「〜てください」 cần thể て của động từ, nên 「わたしてください」 (B) – "hãy đưa cho". A là thể từ điển, C là thể quá khứ, D là thể phủ định; không dạng nào ghép trực tiếp với 「ください」 (phủ định phải là 「わたさないでください」).', 'Mẫu nhờ vả 「〜てください」 cần thể て của động từ, nên 「わたしてください」 – "hãy đưa cho".'),
  ('bjt-production-bjt-j5', 'RC_VOCAB_GRAMMAR', 'コピー機の紙が＿＿ので、新しい紙を入れてください。', 'Phải cho giấy mới vào vì giấy đã hết: 「なくなった」 (C). A 「ふえた」 (tăng lên) và B 「あつまった」 (tập trung lại) mâu thuẫn với việc phải thêm giấy; D 「できた」 (làm xong/được tạo ra) không hợp nghĩa.', 'Phải cho giấy mới vào vì giấy đã hết: 「なくなった」.'),
  ('bjt-production-bjt-j5', 'RC_EXPRESSION', '初めて会社に来た日、みんなの前で自己紹介をします。「グエンです。ベトナムから来ました。＿＿」', 'Cuối phần tự giới thiệu ở chỗ làm mới, câu cố định là 「よろしくお願いします」 (C) – "rất mong được giúp đỡ". A 「お疲れ様でした」 dùng khi kết thúc công việc; B 「おめでとうございます」 là lời chúc mừng người khác; D 「ごちそうさまでした」 nói sau khi ăn.', 'Cuối phần tự giới thiệu ở chỗ làm mới, câu cố định là 「よろしくお願いします」 – "rất mong được giúp đỡ".'),
  ('bjt-production-bjt-j5', 'RC_EXPRESSION', '会議室に入るとき、ドアをノックして「＿＿」と言います。', 'Khi gõ cửa và bước vào phòng có người, nói 「失礼します」 (A) – "xin phép". B 「いただきます」 nói trước khi ăn; C 「ただいま」 là "tôi đã về" khi trở về; D 「おかえりなさい」 là câu đáp lại người vừa trở về.', 'Khi gõ cửa và bước vào phòng có người, nói 「失礼します」 – "xin phép".'),
  ('bjt-production-bjt-j5', 'RC_INTEGRATED', '次のメモを読んでください。

「リンさんへ
12時に、さくら銀行の木村さんから電話がありました。
3時にもう一度電話するそうです。
田中」

木村さんは何時にまた電話をしますか。', 'Mẩu ghi chú viết 「3時にもう一度電話するそうです」 – nghe nói ông/bà Kimura sẽ gọi lại lúc 3 giờ (D). A 12 giờ là lúc Kimura đã gọi lần đầu; B và C không có trong ghi chú.', 'Mẩu ghi chú viết 「3時にもう一度電話するそうです」 – nghe nói ông/bà Kimura sẽ gọi lại lúc 3 giờ.'),
  ('bjt-production-bjt-j5', 'RC_INTEGRATED', '次のお知らせを読んでください。

「お知らせ
来週の月曜日は、工場は休みです。
火曜日は、いつもより1時間早く、朝7時に来てください。
工場長」

いつもは、朝何時に工場に来ますか。', 'Thứ Ba phải đến lúc 7 giờ, sớm hơn thường ngày 1 tiếng, nên thường ngày đến lúc 8 giờ (B). C 7 giờ là giờ riêng của thứ Ba tuần sau; A 6 giờ là sớm 2 tiếng; D 9 giờ không có cơ sở trong thông báo.', 'Thứ Ba phải đến lúc 7 giờ, sớm hơn thường ngày 1 tiếng, nên thường ngày đến lúc 8 giờ.'),
  ('bjt-production-bjt-j4', 'LC_SCENE', '事務所で、山本さんが同僚に「すみません、このペン、ちょっと借りてもいいですか」と聞いています。山本さんは何をしたいですか。', '「借りてもいいですか」 là xin phép mượn, tức là muốn dùng bút của đồng nghiệp một chút (B). A 「あげたい」 là muốn cho; C mua bút mới không được nhắc đến; D 「返したい」 là muốn trả lại, trong khi Yamamoto chưa mượn.', '「借りてもいいですか」 là xin phép mượn, tức là muốn dùng bút của đồng nghiệp một chút.'),
  ('bjt-production-bjt-j4', 'LC_SCENE', '会社の受付で、社員が客に「少々お待ちください。担当の者を呼んでまいります」と言っています。社員はこれから何をしますか。', '「担当の者を呼んでまいります」 là cách nói khiêm nhường của 「担当の人を呼んで来ます」 – tôi đi gọi người phụ trách, nên nhân viên sẽ đi gọi người phụ trách (C). Nhân viên nhờ khách chờ (少々お待ちください), nên không dẫn khách đi phòng họp (A); việc đưa danh thiếp (B) hay mời trà (D) không được nhắc đến.', '「担当の者を呼んでまいります」 là cách nói khiêm nhường của 「担当の人を呼んで来ます」 – tôi đi gọi người phụ trách, nên nhân viên sẽ đi gọi người phụ trách.'),
  ('bjt-production-bjt-j4', 'LC_SCENE', '工場で、班長が「機械を止めてから、そうじしてください」と言っています。作業員は、はじめに何をしますか。', '「〜てから」 cho biết việc trước: dừng máy trước, rồi mới vệ sinh, nên việc đầu tiên là dừng máy (A). B là việc làm sau; C gọi trưởng nhóm không được yêu cầu; D cho máy chạy là ngược lại với chỉ thị.', '「〜てから」 cho biết việc trước: dừng máy trước, rồi mới vệ sinh, nên việc đầu tiên là dừng máy.'),
  ('bjt-production-bjt-j4', 'LC_STATEMENT', '取引先から電話がありました。「田中さんはいらっしゃいますか」と聞かれました。同じ課の田中さんは今、会議中です。何と言いますか。', 'Khi nói với người ngoài công ty về đồng nghiệp của mình, không dùng 「さん」 và không dùng kính ngữ: 「すみません、田中は今、会議中です」 (D). A nghe lịch sự nhưng sai vì dùng 「さん」 và kính ngữ 「いらっしゃいます」 cho người trong công ty; B sai vì người nghe máy không phải Tanaka; C dùng 「さん」 và chỉ nói "không có" một cách cộc lốc.', 'Khi nói với người ngoài công ty về đồng nghiệp của mình, không dùng 「さん」 và không dùng kính ngữ: 「すみません、田中は今、会議中です」.'),
  ('bjt-production-bjt-j4', 'LC_STATEMENT', '上司に「この資料、明日の朝までにできますか」と聞かれました。今日の5時までにできます。何と答えますか。', 'Có thể xong trước 5 giờ hôm nay, tức là kịp trước sáng mai, nên trả lời 「はい、今日の5時までにできます」 (B). A sai vì nói không kịp; C sai vì nói đến 5 giờ ngày mai mới bắt đầu; D không trả lời câu hỏi về thời hạn.', 'Có thể xong trước 5 giờ hôm nay, tức là kịp trước sáng mai, nên trả lời 「はい、今日の5時までにできます」.'),
  ('bjt-production-bjt-j4', 'LC_STATEMENT', '3時から会議室を使いたいです。課長に聞きます。何と言いますか。', 'Xin phép dùng mẫu 「〜てもいいですか」: 「課長、3時から会議室を使ってもいいですか」 (A). B 「使ってください」 là nhờ trưởng nhóm dùng phòng; C 「使ってはいけません」 là cấm đoán; D 「使いましたか」 là hỏi việc trong quá khứ.', 'Xin phép dùng mẫu 「〜てもいいですか」: 「課長、3時から会議室を使ってもいいですか」.'),
  ('bjt-production-bjt-j4', 'LC_INTEGRATED', '男の人と女の人が話しています。男：「明日の打ち合わせ、10時からでしたよね。」女：「それが、お客様の都合で11時からになりました。場所は同じです。」男：「わかりました。じゃ、10時半に会議室の準備をします。」打ち合わせは何時に始まりますか。', 'Người nữ nói vì lịch của khách nên buổi họp đổi thành từ 11 giờ (C). A 10 giờ là giờ cũ đã bị thay đổi; B 10 giờ rưỡi là lúc người nam chuẩn bị phòng họp; D 11 giờ rưỡi không được nhắc đến.', 'Người nữ nói vì lịch của khách nên buổi họp đổi thành từ 11 giờ.'),
  ('bjt-production-bjt-j4', 'LC_INTEGRATED', '先輩が新しい社員に説明しています。「朝、会社に来たら、まずタイムカードを押してください。それから、メールを見て、9時半の朝礼に出てください。」新しい社員は、メールを見たあと、何をしますか。', 'Thứ tự: đến công ty → bấm thẻ chấm công → xem email → dự buổi họp sáng 9 giờ 30. Sau khi xem email là dự họp sáng (B). A và D là việc làm trước khi xem email; C gửi email cho đàn anh không được nhắc đến.', 'Thứ tự: đến công ty → bấm thẻ chấm công → xem email → dự buổi họp sáng 9 giờ 30. Sau khi xem email là dự họp sáng.'),
  ('bjt-production-bjt-j4', 'LR_SITUATION', 'コピー機に「使ったあとも、電源を切らないでください」と書いてあります。コピーが終わりました。どうしますか。', '「切らないでください」 là yêu cầu đừng tắt nguồn, kể cả sau khi dùng xong, nên để máy bật nguyên (D). A tắt nguồn là làm ngược lại; B lấy hết giấy ra và C đi gọi người tiếp theo không được yêu cầu.', '「切らないでください」 là yêu cầu đừng tắt nguồn, kể cả sau khi dùng xong, nên để máy bật nguyên.'),
  ('bjt-production-bjt-j4', 'LR_SITUATION', '会議室のドアに「15:00～16:00　営業部 使用中」と書いてあります。今は3時半です。この会議室を使いたいです。どうしますか。', 'Phòng họp do phòng kinh doanh dùng từ 15:00 đến 16:00. Bây giờ là 3 giờ 30 nên phải đợi đến 4 giờ mới dùng được (B). A vào ngay là làm phiền cuộc họp đang diễn ra; C 3 giờ đã qua và lúc đó phòng cũng đang có người dùng; D tham gia cuộc họp của phòng khác là không hợp lý.', 'Phòng họp do phòng kinh doanh dùng từ 15:00 đến 16:00. Bây giờ là 3 giờ 30 nên phải đợi đến 4 giờ mới dùng được.'),
  ('bjt-production-bjt-j4', 'LR_DOCUMENT', '予定表を見ています。「6月10日（月）9:00 朝礼　10:00 A社と打ち合わせ　13:00 新人研修　16:00 部長に報告」。新人研修のすぐ前の予定は何ですか。', 'Đào tạo nhân viên mới lúc 13:00; lịch ngay trước đó là buổi trao đổi với công ty A lúc 10:00 (C). A họp sáng 9:00 cũng ở trước nhưng không phải "ngay trước"; B báo cáo trưởng phòng là sau đó; D chính là buổi đào tạo.', 'Đào tạo nhân viên mới lúc 13:00; lịch ngay trước đó là buổi trao đổi với công ty A lúc 10:00.'),
  ('bjt-production-bjt-j4', 'LR_DOCUMENT', '文房具の注文表を見ています。「ボールペン 1本 100円　ノート 1冊 150円　ファイル 1枚 80円」。ボールペンを5本とノートを2冊注文します。全部でいくらですか。', 'Bút bi 100 yên × 5 = 500 yên, vở 150 yên × 2 = 300 yên, tổng cộng 800 yên (D). A 650 yên là chỉ tính 1 quyển vở; B 750 yên và C 1.000 yên tính sai số lượng hoặc đơn giá.', 'Bút bi 100 yên × 5 = 500 yên, vở 150 yên × 2 = 300 yên, tổng cộng 800 yên.'),
  ('bjt-production-bjt-j4', 'LR_INTEGRATED', '会議の案内メールを見ながら、課長の話を聞いています。メール：「会議　5月8日（水）14:00～15:00　5階 会議室A」。課長：「会議室Aが使えなくなったので、同じ5階の会議室Cに変わりました。時間は同じです。」会議はどこで、何時からですか。', 'Trưởng nhóm nói phòng đổi sang phòng họp C cùng tầng 5, còn giờ giữ nguyên 14:00 (2 giờ chiều), nên đáp án là (A). B là phòng cũ đã không dùng được; C sai giờ (3 giờ là giờ kết thúc); D sai tầng.', 'Trưởng nhóm đổi địa điểm sang phòng họp C trên tầng 5, nhưng giờ bắt đầu vẫn là 14:00. Phòng A là phòng cũ, còn 15:00 là giờ kết thúc.'),
  ('bjt-production-bjt-j4', 'LR_INTEGRATED', 'シフト表を見ながら、店長の話を聞いています。シフト表：「土：グエン・佐藤　日：佐藤・木村」。店長：「グエンさん、すみませんが、日曜日、木村さんの代わりに入ってもらえますか。」グエンさん：「はい、大丈夫です。」グエンさんは、今週、いつ働きますか。', 'Nguyễn vốn làm thứ Bảy, và đã đồng ý làm thay Kimura vào Chủ nhật, nên làm cả thứ Bảy và Chủ nhật (C). A bỏ sót ca Chủ nhật mới nhận; B sai vì ca thứ Bảy không bị hủy; D sai vì Nguyễn có đi làm.', 'Nguyễn vốn làm thứ Bảy, và đã đồng ý làm thay Kimura vào Chủ nhật, nên làm cả thứ Bảy và Chủ nhật.'),
  ('bjt-production-bjt-j4', 'RC_VOCAB_GRAMMAR', 'すみません、ここで写真を＿＿もいいですか。', 'Mẫu xin phép 「〜てもいいですか」 cần thể て: 「とってもいいですか」 (A). B thể từ điển, C thể quá khứ và D thể phủ định đều không ghép trực tiếp với 「もいいですか」 (phủ định phải là 「とらなくてもいいですか」 và mang nghĩa khác).', 'Mẫu xin phép 「〜てもいいですか」 cần thể て: 「とってもいいですか」.'),
  ('bjt-production-bjt-j4', 'RC_VOCAB_GRAMMAR', 'はじめまして。さくら商事の田中と＿＿。', 'Khi tự giới thiệu tên mình trong công việc, dùng khiêm nhường ngữ 「〜と申します」 (D). A 「おっしゃいます」 là kính ngữ dùng cho người khác, không dùng cho bản thân; B 「申し上げます」 dùng khi nói ra một lời (お礼を申し上げます), không dùng để giới thiệu tên; C 「言いました」 là thì quá khứ, sai nghĩa.', 'Khi tự giới thiệu tên mình trong công việc, dùng khiêm nhường ngữ 「〜と申します」.'),
  ('bjt-production-bjt-j4', 'RC_VOCAB_GRAMMAR', '電車が遅れている＿＿、会議に少し遅れます。', 'Vế trước là lý do (tàu bị trễ) và vế sau là kết quả (đến họp muộn một chút), nên dùng 「ので」 (B). A 「のに」 và C 「ても」 diễn tả ý trái ngược, không hợp; D 「まで」 chỉ giới hạn, không nối được hai vế này.', 'Vế trước là lý do (tàu bị trễ) và vế sau là kết quả (đến họp muộn một chút), nên dùng 「ので」.'),
  ('bjt-production-bjt-j4', 'RC_EXPRESSION', 'お客様を5分ぐらい待たせました。お客様の前に戻ったとき「＿＿」と言います。', 'Sau khi để khách chờ, câu cố định là 「お待たせしました」 (A) – "xin lỗi đã để quý khách chờ". B 「お待ちしております」 dùng trước khi khách đến ("chúng tôi đang chờ quý khách"); C 「いらっしゃいませ」 là lời chào khi khách vừa vào; D 「お疲れ様でした」 nói với đồng nghiệp khi xong việc.', 'Sau khi để khách chờ, câu cố định là 「お待たせしました」 – "xin lỗi đã để quý khách chờ".'),
  ('bjt-production-bjt-j4', 'RC_EXPRESSION', '上司が重い荷物を運んでいます。手伝いたいです。「＿＿」', 'Đề nghị giúp cấp trên mang đồ dùng khiêm nhường ngữ 「お持ちしましょうか」 (C) – "để tôi mang giúp nhé". A 「持ってください」 là bảo cấp trên mang; B 「お持ちになりますか」 là kính ngữ hỏi cấp trên có tự mang không, không phải lời đề nghị giúp; D 「持たなくてもいいです」 là nói cấp trên không cần mang, không phải lời đề nghị giúp.', 'Đề nghị giúp cấp trên mang đồ dùng khiêm nhường ngữ 「お持ちしましょうか」 – "để tôi mang giúp nhé".'),
  ('bjt-production-bjt-j4', 'RC_INTEGRATED', '次のメールを読んでください。

「件名：新人研修の場所について
新入社員のみなさん
4月7日（月）の研修は、本社ではなく、駅前のABCビル3階で行います。
9時までに来てください。パソコンは持ってこなくてもいいです。
人事部　木村」

メールの内容と合っているものはどれですか。', 'Email nói buổi đào tạo diễn ra ở tầng 3 tòa ABC trước ga, và phải đến trước 9 giờ, nên đáp án đúng là (D). A sai vì không tổ chức ở trụ sở chính (本社ではなく); B sai tầng (tầng 3, không phải tầng 5); C sai vì 「持ってこなくてもいいです」 nghĩa là không cần mang máy tính.', 'Email nói buổi đào tạo diễn ra ở tầng 3 tòa ABC trước ga, và phải đến trước 9 giờ. 「本社ではなく」 loại trừ trụ sở chính; 「持ってこなくてもいいです」 nghĩa là không cần mang máy tính.'),
  ('bjt-production-bjt-j4', 'RC_INTEGRATED', '次のお知らせを読んでください。

「エアコン工事のお知らせ
7月20日（土）は、2階でエアコンの工事をします。
この日は、2階の部屋は使えません。
土曜日に仕事をする人は、3階の会議室を使ってください。
総務部」

7月20日に会社で仕事をする人は、どこを使いますか。', 'Ngày 20/7 tầng 2 sửa điều hòa nên không dùng được; người làm việc hôm thứ Bảy đó dùng phòng họp tầng 3 (B). A và D sai vì các phòng ở tầng 2 không dùng được; C quầy lễ tân tầng 1 không được nhắc đến.', 'Ngày 20/7 tầng 2 sửa điều hòa nên không dùng được; người làm việc hôm thứ Bảy đó dùng phòng họp tầng 3.')

  ) AS changes(test_slug, section_code, prompt, old_vi, new_vi)
  LOOP
    WITH candidates AS MATERIALIZED (
      SELECT q.id
      FROM assessment.bjt_question AS q
      JOIN assessment.bjt_test_section AS s ON s.id = q.section_id
      JOIN assessment.bjt_mock_test AS t ON t.id = s.test_id
      WHERE t.slug = v.test_slug
        AND s.code = v.section_code
        AND q.prompt = v.prompt
        AND q.source_type = 'nihongo-bjt-short-exam-v2'
        AND 'short-exam-v2' = ANY(q.tags)
        AND q.explanation_vi = v.old_vi
      FOR UPDATE OF q
    ), patched AS (
      UPDATE assessment.bjt_question AS q
      SET explanation_vi = v.new_vi
      FROM candidates AS c
      WHERE q.id = c.id AND (SELECT count(*) FROM candidates) = 1
    )
    SELECT count(*)::integer INTO matches FROM candidates;

    IF matches > 1 THEN
      RAISE WARNING 'BJT-838: skipped ambiguous question for % / % (% matching rows)', v.test_slug, v.section_code, matches;
    END IF;
  END LOOP;
END
$migration$;
