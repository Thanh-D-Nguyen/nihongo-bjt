import type { PilotLesson } from "../index.js";

export const J3_W12: Readonly<Record<string, PilotLesson>> = {
  "j3-w12-l01": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "新しいケースの仕様は今朝、決まる予定でしたね。",
        reading: "あたらしいケースのしようはけさ、きまるよていでしたね。",
        vietnamese: "Sáng nay phải chốt đặc tả hộp mới nhỉ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。まだ返事がありません。仕様遅延に伴い、発売日への影響を確認します。",
        reading:
          "はい。まだへんじがありません。しようちえんにともない、はつばいびへのえいきょうをかくにんします。",
        vietnamese: "Vâng, chưa có tin. Tôi kiểm ảnh hưởng tới ngày ra mắt."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "決まっていないのは色ですか。",
        reading: "きまっていないのはいろですか。",
        vietnamese: "Chưa chốt màu à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "いいえ。箱に入れる数が変わるかもしれません。",
        reading: "いいえ。はこにいれるかずがかわるかもしれません。",
        vietnamese: "Không, số lượng mỗi hộp có thể đổi."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "それなら価格も見直す必要がありますね。",
        reading: "それならかかくもみなおすひつようがありますね。",
        vietnamese: "Vậy phải xem lại giá."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。先に工場に、いつまでなら変更できるか聞きます。",
        reading: "はい。さきにこうじょうに、いつまでならへんこうできるかききます。",
        vietnamese: "Vâng, tôi hỏi xưởng hạn đổi trước."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "今ある箱は使えそうですか。",
        reading: "いまあるはこはつかえそうですか。",
        vietnamese: "Hộp hiện tại dùng được chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "数が増えると、今の箱には入りません。",
        reading: "かずがふえると、いまのはこにははいりません。",
        vietnamese: "Tăng số lượng thì không vừa."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "では、別の箱を用意する時間も調べてください。",
        reading: "では、べつのはこをよういするじかんもしらべてください。",
        vietnamese: "Tính cả thời gian chuẩn bị hộp khác."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "分かりました。午後の会議で両方の予定をご報告します。",
        reading: "わかりました。ごごのかいぎでりょうほうのよていをごほうこくします。",
        vietnamese: "Chiều họp tôi báo cả hai lịch."
      }
    ],
    vocabulary: {
      発売準備: {
        collocationJa: "発売準備を進める",
        collocationVi: "chuẩn bị ra mắt",
        exampleJa: "見本が届くまで、箱以外の発売準備を進めます。",
        exampleVi: "Làm phần khác trước."
      },
      整合性: {
        collocationJa: "整合性を確かめる",
        collocationVi: "kiểm nhất quán",
        exampleJa: "仕様書と発注書の整合性を確かめました。",
        exampleVi: "So đặc tả với đơn."
      },
      優先課題: {
        collocationJa: "優先課題を決める",
        collocationVi: "chọn việc ưu tiên",
        exampleJa: "材料の確保が工場の優先課題です。",
        exampleVi: "Ưu tiên vật liệu."
      },
      暫定対応: {
        collocationJa: "暫定対応を取る",
        collocationVi: "xử lý tạm",
        exampleJa: "箱の不足に対する暫定対応を話し合いました。",
        exampleVi: "Bàn cách bù hộp."
      },
      責任分担: {
        collocationJa: "責任分担を明確にする",
        collocationVi: "phân trách nhiệm",
        exampleJa: "工場と本社の責任分担を図にしました。",
        exampleVi: "Vẽ sơ đồ phân việc."
      },
      判断材料: {
        collocationJa: "判断材料をそろえる",
        collocationVi: "gom căn cứ",
        exampleJa: "以前の製造日数も判断材料になります。",
        exampleVi: "Xét thời gian đợt trước."
      }
    },
    grammar: {
      "～に伴い": {
        structureJa:
          "変化を表す名詞または動詞の辞書形＋に伴い、その変化と関係のある出来事や対応。部署をまたいで影響が出るときに、最初の変化と次に必要な判断を一つの文で示せます。単に時間の順番を述べるときは「～の後で」も使えます。箱に入る数が変わると、材料の費用や納品の時期にも影響が及びます。",
        contrastJa:
          "仕様の変更に伴い、箱の大きさを見直します。／仕様の変更の後で、箱の大きさを見直します。前者は最初の変化が後の行動と関係していることを示します。後者は行動の順番を説明しています。影響がまだ分からない場合は、確認する段階だと分かるように述べましょう。",
        contrastVi: "Hệ quả và thứ tự.",
        pitfallVi: "Có ảnh hưởng chưa chắc đã hoãn."
      },
      "～を踏まえて": {
        structureJa:
          "判断材料を表す名詞＋を踏まえて、これから取る行動。集めた情報を何に使うかを表します。複数の部署から異なる回答が来たときには、どの回答を重視したか、ほかに必要な情報が残っていないかも示します。製造に必要な日数から逆に数えて、いつまでに仕様が必要か判断します。",
        contrastJa:
          "工場の回答を踏まえて方針を決めます。／工場の回答を確認してから方針を決めます。前者は情報の中身を判断に生かすことに、後者は判断の前に確認の手順を踏むことに重点があります。会議の最後には、だれがいつ決めるのかも言い添えましょう。",
        contrastVi: "Dựa vào và kiểm trước.",
        pitfallVi: "Dùng 工場の回答を, không dùng に."
      }
    },
    productionTasks: [
      {
        promptJa:
          "商品の説明書の翻訳が一日遅れています。印刷の予約は明日の朝です。納品日が変わると断定せずに、遅れに伴ってどこに何を確認するか課長に伝えてください。",
        promptVi: "Báo chậm dịch.",
        modelJa:
          "翻訳の遅れに伴い、印刷開始を午後に移しても納品に間に合うか、印刷会社に確認します。",
        modelVi: "Tôi hỏi nhà in lùi sang chiều có kịp giao không."
      },
      {
        promptJa:
          "イベントの参加者が増え、今の会場に全員が入るか分かりません。会場の変更を決める前に、確認すべきことと、その結果を何に使うか説明してください。",
        promptVi: "Xét có cần đổi hội trường.",
        modelJa:
          "参加者の増加に伴い、会場の空き状況を確認します。結果を踏まえて、広い部屋への変更を検討します。",
        modelVi: "Khách tăng, tôi kiểm phòng trống rồi xét đổi phòng."
      }
    ]
  },
  "j3-w12-l02": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "営業が昨日の価格表を使いたいと言っています。",
        reading: "えいぎょうがきのうのかかくひょうをつかいたいといっています。",
        vietnamese: "Kinh doanh muốn dùng bảng giá hôm qua."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "まだ仕様が決まっていません。未確定の価格は顧客へ案内しません。",
        reading: "まだしようがきまっていません。みかくていのかかくはこきゃくへあんないしません。",
        vietnamese: "Chưa chốt đặc tả, không báo khách giá tạm."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "前と同じ数なら、価格も同じですよね。",
        reading: "まえとおなじかずなら、かかくもおなじですよね。",
        vietnamese: "Giữ số lượng thì giá như cũ nhỉ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "箱の費用が変わるという連絡も来ています。",
        reading: "はこのひようがかわるというれんらくもきています。",
        vietnamese: "Có tin chi phí hộp cũng thay đổi."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "では、どの価格を基準にしますか。",
        reading: "では、どのかかくをきじゅんにしますか。",
        vietnamese: "Vậy lấy giá nào làm chuẩn?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "新しい見積もりを受けて、営業が承認した価格です。",
        reading: "あたらしいみつもりをうけて、えいぎょうがしょうにんしたかかくです。",
        vietnamese: "Giá kinh doanh duyệt sau báo giá mới."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "昨日の資料はもう配りましたか。",
        reading: "きのうのしりょうはもうくばりましたか。",
        vietnamese: "Đã phát tài liệu hôm qua chưa?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "社内だけです。もう使わないように伝えます。",
        reading: "しゃないだけです。もうつかわないようにつたえます。",
        vietnamese: "Chỉ nội bộ. Tôi báo ngừng dùng ngay."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "メールの案内も忘れずにお願いします。",
        reading: "メールのあんないもわすれずにおねがいします。",
        vietnamese: "Nhớ cả thư thông báo."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。送信の予約も外しておきます。",
        reading: "はい。そうしんのよやくもはずしておきます。",
        vietnamese: "Vâng, tôi bỏ lịch gửi luôn."
      }
    ],
    vocabulary: {
      発売準備: {
        collocationJa: "発売準備を進める",
        collocationVi: "chuẩn bị ra mắt",
        exampleJa: "発売準備の費用に包装の変更分を加えました。",
        exampleVi: "Cộng phí đổi bao bì."
      },
      整合性: {
        collocationJa: "整合性を確かめる",
        collocationVi: "kiểm nhất quán",
        exampleJa: "価格の整合性を保つために参照先を統一します。",
        exampleVi: "Dùng chung nguồn giá."
      },
      優先課題: {
        collocationJa: "優先課題を決める",
        collocationVi: "chọn việc ưu tiên",
        exampleJa: "古い見積書の回収を優先課題としました。",
        exampleVi: "Thu hồi báo giá cũ."
      },
      暫定対応: {
        collocationJa: "暫定対応を取る",
        collocationVi: "xử lý tạm",
        exampleJa: "暫定対応として金額の欄を非表示にしています。",
        exampleVi: "Tạm ẩn giá."
      },
      責任分担: {
        collocationJa: "責任分担を明確にする",
        collocationVi: "phân trách nhiệm",
        exampleJa: "価格の決定と伝達の責任分担があいまいでした。",
        exampleVi: "Chưa rõ ai chốt, ai báo."
      },
      判断材料: {
        collocationJa: "判断材料をそろえる",
        collocationVi: "gom căn cứ",
        exampleJa: "原価だけでは値引きの判断材料が足りません。",
        exampleVi: "Giá vốn chưa đủ."
      }
    },
    grammar: {
      "～に伴い": {
        structureJa:
          "変化を表す名詞または動詞の辞書形＋に伴い、その変化と関係のある出来事や対応。部署をまたいで影響が出るときに、最初の変化と次に必要な判断を一つの文で示せます。単に時間の順番を述べるときは「～の後で」も使えます。価格の見直しが始まったことと、新しい価格が決まったことを区別します。",
        contrastJa:
          "原価の上昇に伴い、価格表を更新します。／原価の上昇の後で、価格表を更新します。前者は最初の変化が後の行動と関係していることを示します。後者は行動の順番を説明しています。影響がまだ分からない場合は、確認する段階だと分かるように述べましょう。",
        contrastVi: "Hệ quả và thứ tự.",
        pitfallVi: "上昇 là sự tăng, không phải mức giá."
      },
      "～を踏まえて": {
        structureJa:
          "判断材料を表す名詞＋を踏まえて、これから取る行動。集めた情報を何に使うかを表します。複数の部署から異なる回答が来たときには、どの回答を重視したか、ほかに必要な情報が残っていないかも示します。見積もりの数字だけで販売価格を決めず、正式に承認されたか確認します。",
        contrastJa:
          "承認された金額を踏まえて方針を決めます。／承認された金額を確認してから方針を決めます。前者は情報の中身を判断に生かすことに、後者は判断の前に確認の手順を踏むことに重点があります。会議の最後には、だれがいつ決めるのかも言い添えましょう。",
        contrastVi: "Dựa vào và kiểm trước.",
        pitfallVi: "Dùng 承認された金額を, không dùng に."
      }
    },
    productionTasks: [
      {
        promptJa:
          "新しい割引率が社内で提案されましたが、まだ部長の承認はありません。取引先が割引後の金額を知りたいと言っています。営業の同僚に、どこまで伝えてよいか説明してください。",
        promptVi: "Ngăn báo mức giảm tạm.",
        modelJa:
          "割引率は未確定ですので、割引後の金額は先方に案内しません。承認が出るまでは、現在の価格だけをお伝えください。",
        modelVi: "Chưa duyệt giảm, chỉ báo giá hiện tại."
      },
      {
        promptJa:
          "店頭の値札とウェブの表示が違います。どちらが正しいか分からない状態で、店員から問い合わせがありました。案内を止める理由と再開の条件を伝えてください。",
        promptVi: "Tạm ngừng báo giá.",
        modelJa:
          "二つの表示が一致していないため、金額の案内はお待ちください。正式な価格を確認し次第、こちらからお知らせします。",
        modelVi: "Giá lệch, xin khoan báo. Tôi sẽ xác nhận giá chính thức."
      }
    ]
  },
  "j3-w12-l03": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "店から発売日はいつかと電話がありました。",
        reading: "みせからはつばいびはいつかとでんわがありました。",
        vietnamese: "Cửa hàng gọi hỏi ngày ra mắt."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "今は工場の返事を待っています。問い合わせには確認中と回答します。",
        reading:
          "いまはこうじょうのへんじをまっています。といあわせにはかくにんちゅうとかいとうします。",
        vietnamese: "Đang chờ xưởng, tôi báo đang kiểm tra."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "それだけでは店も困りますよ。",
        reading: "それだけではみせもこまりますよ。",
        vietnamese: "Chỉ thế thì cửa hàng khó xử."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、次に連絡する時刻もお伝えします。",
        reading: "では、つぎにれんらくするじこくもおつたえします。",
        vietnamese: "Vậy tôi hẹn giờ cập nhật."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "工場が今日中に答えられない場合はどうしますか。",
        reading: "こうじょうがきょうじゅうにこたえられないばあいはどうしますか。",
        vietnamese: "Xưởng không trả lời hôm nay thì sao?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "夕方に一度、分かったところまでご報告します。",
        reading: "ゆうがたにいちど、わかったところまでごほうこくします。",
        vietnamese: "Chiều tôi báo phần đã rõ."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "価格も聞かれたそうですよ。",
        reading: "かかくもきかれたそうですよ。",
        vietnamese: "Nghe nói họ hỏi cả giá."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "そちらもまだ金額は伝えません。",
        reading: "そちらもまだきんがくはつたえません。",
        vietnamese: "Tôi cũng chưa đưa con số."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "ほかの店にも同じように答えてくださいね。",
        reading: "ほかのみせにもおなじようにこたえてくださいね。",
        vietnamese: "Trả lời thống nhất các nơi nhé."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。電話で使う文を営業と共有します。",
        reading: "はい。でんわでつかうぶんをえいぎょうときょうゆうします。",
        vietnamese: "Tôi chia sẻ mẫu trả lời với kinh doanh."
      }
    ],
    vocabulary: {
      発売準備: {
        collocationJa: "発売準備を進める",
        collocationVi: "chuẩn bị ra mắt",
        exampleJa: "発売準備の進み具合について販売店から電話がありました。",
        exampleVi: "Đại lý hỏi tiến độ."
      },
      整合性: {
        collocationJa: "整合性を確かめる",
        collocationVi: "kiểm nhất quán",
        exampleJa: "電話の説明と案内文の整合性を確認します。",
        exampleVi: "So lời và văn bản."
      },
      優先課題: {
        collocationJa: "優先課題を決める",
        collocationVi: "chọn việc ưu tiên",
        exampleJa: "問い合わせ先の一本化が今日の優先課題です。",
        exampleVi: "Gom một đầu mối."
      },
      暫定対応: {
        collocationJa: "暫定対応を取る",
        collocationVi: "xử lý tạm",
        exampleJa: "暫定対応を取る場合も次の連絡時刻を決めます。",
        exampleVi: "Xử lý tạm vẫn hẹn giờ."
      },
      責任分担: {
        collocationJa: "責任分担を明確にする",
        collocationVi: "phân trách nhiệm",
        exampleJa: "受付と回答の責任分担を明確にしました。",
        exampleVi: "Tách nhận và trả lời."
      },
      判断材料: {
        collocationJa: "判断材料をそろえる",
        collocationVi: "gom căn cứ",
        exampleJa: "お客様の質問を集めて案内を直す判断材料にします。",
        exampleVi: "Sửa theo câu hỏi."
      }
    },
    grammar: {
      "～に伴い": {
        structureJa:
          "変化を表す名詞または動詞の辞書形＋に伴い、その変化と関係のある出来事や対応。部署をまたいで影響が出るときに、最初の変化と次に必要な判断を一つの文で示せます。単に時間の順番を述べるときは「～の後で」も使えます。件数だけでなく、同じ質問に別々の答えが出ていないか調べます。",
        contrastJa:
          "問い合わせの増加に伴い、窓口を増やします。／問い合わせの増加の後で、窓口を増やします。前者は最初の変化が後の行動と関係していることを示します。後者は行動の順番を説明しています。影響がまだ分からない場合は、確認する段階だと分かるように述べましょう。",
        contrastVi: "Hệ quả và thứ tự.",
        pitfallVi: "増加に伴い không thêm の."
      },
      "～を踏まえて": {
        structureJa:
          "判断材料を表す名詞＋を踏まえて、これから取る行動。集めた情報を何に使うかを表します。複数の部署から異なる回答が来たときには、どの回答を重視したか、ほかに必要な情報が残っていないかも示します。質問の多い項目から順に回答例を用意して、すべての窓口で共有します。",
        contrastJa:
          "店からの質問を踏まえて方針を決めます。／店からの質問を確認してから方針を決めます。前者は情報の中身を判断に生かすことに、後者は判断の前に確認の手順を踏むことに重点があります。会議の最後には、だれがいつ決めるのかも言い添えましょう。",
        contrastVi: "Dựa vào và kiểm trước.",
        pitfallVi: "Dùng 店からの質問を, không dùng に."
      }
    },
    productionTasks: [
      {
        promptJa:
          "予約開始日について質問が届いています。受付の準備はできましたが、開始日は調整中です。電話に出る同僚に、今答える内容と次に連絡する時刻を指示してください。",
        promptVi: "Hướng dẫn trả lời tạm.",
        modelJa:
          "開始日は調整中と回答してください。午後四時に私から状況をお知らせすることもお伝えください。",
        modelVi: "Báo đang xếp lịch, bốn giờ tôi cập nhật."
      },
      {
        promptJa:
          "新しい機能が古い機種でも使えるか聞かれました。技術担当が確認中で、結果は明日の予定です。お客様に対して、使えると約束せずに丁寧に答えてください。",
        promptVi: "Trả lời khách về máy cũ.",
        modelJa: "現在、技術担当が確認しております。明日、確認の状況を私からご連絡いたします。",
        modelVi: "Kỹ thuật đang kiểm. Mai tôi sẽ báo lại."
      }
    ]
  },
  "j3-w12-l04": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "工場と営業が、お互いの返事を待っていますよ。",
        reading: "こうじょうとえいぎょうが、おたがいのへんじをまっていますよ。",
        vietnamese: "Xưởng và kinh doanh đang chờ nhau đấy."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "すぐに整理します。課題ごとに担当者と期限を決めます。",
        reading: "すぐにせいりします。かだいごとにたんとうしゃときげんをきめます。",
        vietnamese: "Tôi sẽ phân người và hạn cho từng vấn đề."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "箱に入れる数を確認するのはだれですか。",
        reading: "はこにいれるかずをかくにんするのはだれですか。",
        vietnamese: "Ai kiểm số lượng mỗi hộp?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "私が午前中に工場から返事をもらいます。",
        reading: "わたしがごぜんちゅうにこうじょうからへんじをもらいます。",
        vietnamese: "Tôi lấy phản hồi từ xưởng trong sáng nay."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "では、価格表を直すのはどうしましょう。",
        reading: "では、かかくひょうをなおすのはどうしましょう。",
        vietnamese: "Còn sửa bảng giá?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "営業の佐藤さんに、午後三時までに直すようお願いします。",
        reading: "えいぎょうのさとうさんに、ごごさんじまでになおすようおねがいします。",
        vietnamese: "Nhờ Sato bên kinh doanh làm trước ba giờ chiều."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "お問い合わせの電話は私が受けましょうか。",
        reading: "おといあわせのでんわはわたしがうけましょうか。",
        vietnamese: "Tôi nhận điện thoại hỏi hàng nhé?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "お願いします。今の回答をメールでお送りします。",
        reading: "おねがいします。いまのかいとうをメールでおおくりします。",
        vietnamese: "Nhờ anh. Tôi gửi mẫu hiện tại qua thư."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "三時を過ぎても価格が出ない場合は私に知らせてください。",
        reading: "さんじをすぎてもかかくがでないばあいはわたしにしらせてください。",
        vietnamese: "Quá ba giờ chưa có giá thì báo tôi."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。私が進捗をまとめて課長に報告します。",
        reading: "はい。わたしがしんちょくをまとめてかちょうにほうこくします。",
        vietnamese: "Tôi tổng hợp tiến độ rồi báo anh."
      }
    ],
    vocabulary: {
      発売準備: {
        collocationJa: "発売準備を進める",
        collocationVi: "chuẩn bị ra mắt",
        exampleJa: "発売準備を担当する三つの部署が集まりました。",
        exampleVi: "Ba phòng cùng họp."
      },
      整合性: {
        collocationJa: "整合性を確かめる",
        collocationVi: "kiểm nhất quán",
        exampleJa: "担当表と実際の作業の整合性を点検します。",
        exampleVi: "So phân công thực tế."
      },
      優先課題: {
        collocationJa: "優先課題を決める",
        collocationVi: "chọn việc ưu tiên",
        exampleJa: "全員で優先課題を決めてから仕事を分けましょう。",
        exampleVi: "Chốt ưu tiên rồi chia."
      },
      暫定対応: {
        collocationJa: "暫定対応を取る",
        collocationVi: "xử lý tạm",
        exampleJa: "暫定対応を終える判断は課長に任せます。",
        exampleVi: "Trưởng nhóm quyết định."
      },
      責任分担: {
        collocationJa: "責任分担を明確にする",
        collocationVi: "phân trách nhiệm",
        exampleJa: "担当者の交代に伴い、責任分担を見直しました。",
        exampleVi: "Đổi người, phân lại."
      },
      判断材料: {
        collocationJa: "判断材料をそろえる",
        collocationVi: "gom căn cứ",
        exampleJa: "午後の会議までに判断材料をそろえてください。",
        exampleVi: "Gom đủ trước họp."
      }
    },
    grammar: {
      "～に伴い": {
        structureJa:
          "変化を表す名詞または動詞の辞書形＋に伴い、その変化と関係のある出来事や対応。部署をまたいで影響が出るときに、最初の変化と次に必要な判断を一つの文で示せます。単に時間の順番を述べるときは「～の後で」も使えます。交代する日までに、前の担当者しか知らない連絡先を引き継ぐ必要があります。",
        contrastJa:
          "担当の交代に伴い、期限を調整します。／担当の交代の後で、期限を調整します。前者は最初の変化が後の行動と関係していることを示します。後者は行動の順番を説明しています。影響がまだ分からない場合は、確認する段階だと分かるように述べましょう。",
        contrastVi: "Hệ quả và thứ tự.",
        pitfallVi: "交代 khác 変更 khi đổi lịch."
      },
      "～を踏まえて": {
        structureJa:
          "判断材料を表す名詞＋を踏まえて、これから取る行動。集めた情報を何に使うかを表します。複数の部署から異なる回答が来たときには、どの回答を重視したか、ほかに必要な情報が残っていないかも示します。期限を決める際は、前の作業の結果を受け取ってから必要になる時間も数えます。",
        contrastJa:
          "各部署の予定を踏まえて方針を決めます。／各部署の予定を確認してから方針を決めます。前者は情報の中身を判断に生かすことに、後者は判断の前に確認の手順を踏むことに重点があります。会議の最後には、だれがいつ決めるのかも言い添えましょう。",
        contrastVi: "Dựa vào và kiểm trước.",
        pitfallVi: "Dùng 各部署の予定を, không dùng に."
      }
    },
    productionTasks: [
      {
        promptJa:
          "会議までに在庫の確認と見積もりの修正が必要です。先に在庫が分からないと金額を直せません。二人の作業がつながるように、担当と期限を具体的に決めてください。",
        promptVi: "Giao hai việc nối tiếp.",
        modelJa:
          "私が十時までに在庫を確認して田中さんに伝えます。田中さんはその数を踏まえて正午までに見積もりを直してください。",
        modelVi: "Tôi báo tồn trước mười giờ, Tanaka sửa báo giá trước trưa."
      },
      {
        promptJa:
          "不具合の問い合わせが増えました。原因を調べる人と、途中経過をお客様に伝える人を分けます。調査が終わらない場合も含めて、会議の最後に分担を確認してください。",
        promptVi: "Chia điều tra và liên lạc.",
        modelJa:
          "原因の調査は佐藤さん、連絡は私が担当します。三時に一度状況を共有し、調査中でも私からお客様にお電話します。",
        modelVi: "Sato điều tra, ba giờ trao đổi rồi tôi gọi dù chưa xong."
      }
    ]
  },
  "j3-w12-l05": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "工場と営業から返事がそろいました。次はどうしますか。",
        reading: "こうじょうとえいぎょうからへんじがそろいました。つぎはどうしますか。",
        vietnamese: "Xưởng và kinh doanh đã trả lời. Tiếp theo làm gì?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "確認結果を踏まえて発売可否を判断します。",
        reading: "かくにんけっかをふまえてはつばいかひをはんだんします。",
        vietnamese: "Dựa kết quả để xét có ra mắt được không."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "まず、工場のほうはどうでしたか。",
        reading: "まず、こうじょうのほうはどうでしたか。",
        vietnamese: "Xưởng nói sao?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "今の箱で予定どおりに作れるとのことです。",
        reading: "いまのはこでよていどおりにつくれるとのことです。",
        vietnamese: "Hộp hiện tại làm đúng lịch được."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "価格の承認も取れていますか。",
        reading: "かかくのしょうにんもとれていますか。",
        vietnamese: "Giá cũng duyệt rồi chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。ただ、店の資料と金額が違います。",
        reading: "はい。ただ、みせのしりょうときんがくがちがいます。",
        vietnamese: "Rồi, nhưng số tiền khác tài liệu cửa hàng."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "どちらが新しいものですか。",
        reading: "どちらがあたらしいものですか。",
        vietnamese: "Bản nào mới hơn?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "営業の価格表です。店には前の資料が残っています。",
        reading: "えいぎょうのかかくひょうです。みせにはまえのしりょうがのこっています。",
        vietnamese: "Bảng giá kinh doanh. Cửa hàng còn bản cũ."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "では、店で差し替えができるか確認しましょう。",
        reading: "では、みせでさしかえができるかかくにんしましょう。",
        vietnamese: "Vậy kiểm xem cửa hàng thay kịp không."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "今日中に差し替えられれば、予定どおりの発売を提案します。",
        reading: "きょうじゅうにさしかえられれば、よていどおりのはつばいをていあんします。",
        vietnamese: "Thay xong hôm nay, tôi đề xuất giữ lịch."
      }
    ],
    vocabulary: {
      発売準備: {
        collocationJa: "発売準備を進める",
        collocationVi: "chuẩn bị ra mắt",
        exampleJa: "発売準備が整った店舗の名前を報告しました。",
        exampleVi: "Liệt kê nơi sẵn sàng."
      },
      整合性: {
        collocationJa: "整合性を確かめる",
        collocationVi: "kiểm nhất quán",
        exampleJa: "整合性が取れない場合は数字の出所に戻ります。",
        exampleVi: "Lệch thì tra nguồn."
      },
      優先課題: {
        collocationJa: "優先課題を決める",
        collocationVi: "chọn việc ưu tiên",
        exampleJa: "日程に余裕がなくても、安全の確認が最優先課題です。",
        exampleVi: "An toàn trước lịch."
      },
      暫定対応: {
        collocationJa: "暫定対応を取る",
        collocationVi: "xử lý tạm",
        exampleJa: "暫定対応のまま販売を続けることはできません。",
        exampleVi: "Không bán khi xử lý tạm."
      },
      責任分担: {
        collocationJa: "責任分担を明確にする",
        collocationVi: "phân trách nhiệm",
        exampleJa: "延期を決めた場合の責任分担も確認します。",
        exampleVi: "Phân việc nếu hoãn."
      },
      判断材料: {
        collocationJa: "判断材料をそろえる",
        collocationVi: "gom căn cứ",
        exampleJa: "判断材料が不足している点を先に説明しました。",
        exampleVi: "Nêu căn cứ còn thiếu."
      }
    },
    grammar: {
      "～に伴い": {
        structureJa:
          "変化を表す名詞または動詞の辞書形＋に伴い、その変化と関係のある出来事や対応。部署をまたいで影響が出るときに、最初の変化と次に必要な判断を一つの文で示せます。単に時間の順番を述べるときは「～の後で」も使えます。新しい手順で承認を受ける人が増えれば、判断に必要な日数も変わります。",
        contrastJa:
          "承認手順の変更に伴い、会議の予定を見直します。／承認手順の変更の後で、会議の予定を見直します。前者は最初の変化が後の行動と関係していることを示します。後者は行動の順番を説明しています。影響がまだ分からない場合は、確認する段階だと分かるように述べましょう。",
        contrastVi: "Hệ quả và thứ tự.",
        pitfallVi: "に伴い không xác nhận đã duyệt."
      },
      "～を踏まえて": {
        structureJa:
          "判断材料を表す名詞＋を踏まえて、これから取る行動。集めた情報を何に使うかを表します。複数の部署から異なる回答が来たときには、どの回答を重視したか、ほかに必要な情報が残っていないかも示します。必要な資料が一つでも欠けた場合に、だれが延期を提案するか決めます。",
        contrastJa:
          "最終確認の結果を踏まえて方針を決めます。／最終確認の結果を確認してから方針を決めます。前者は情報の中身を判断に生かすことに、後者は判断の前に確認の手順を踏むことに重点があります。会議の最後には、だれがいつ決めるのかも言い添えましょう。",
        contrastVi: "Dựa vào và kiểm trước.",
        pitfallVi: "Dùng 最終確認の結果を, không dùng に."
      }
    },
    productionTasks: [
      {
        promptJa:
          "二つの工場で試作品を作りました。品質の検査は両方とも合格ですが、一つの工場は納期が未定です。どの情報を待ち、何を根拠に発注先を選ぶか説明してください。",
        promptVi: "Nêu căn cứ chọn xưởng.",
        modelJa:
          "両方の工場の納期が分かるまで発注を待ちます。検査結果と納期を踏まえて発注先を決めます。",
        modelVi: "Chờ đủ hạn giao, xét cùng kết quả kiểm."
      },
      {
        promptJa:
          "明日の説明会を開くかどうか決める必要があります。会場の電気は戻りましたが、機材の点検中です。点検の結果によって何を判断し、いつ参加者に知らせるか伝えてください。",
        promptVi: "Quyết định tổ chức.",
        modelJa: "機材の点検結果を踏まえて開催の可否を判断し、本日五時までに参加者に連絡します。",
        modelVi: "Dựa kiểm thiết bị, quyết định và báo trước năm giờ."
      }
    ]
  },
  "j3-w12-review": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "店から古い案内がまだ見えると連絡がありました。",
        reading: "みせからふるいあんないがまだみえるとれんらくがありました。",
        vietnamese: "Cửa hàng báo vẫn thấy thông báo cũ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "どこでその案内をご覧になったのでしょうか。",
        reading: "どこでそのあんないをごらんになったのでしょうか。",
        vietnamese: "Họ mở thông báo từ đâu?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "先週のメールのリンクだそうです。",
        reading: "せんしゅうのメールのリンクだそうです。",
        vietnamese: "Từ liên kết thư tuần trước."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "それなら、古い価格表につながっているかもしれません。",
        reading: "それなら、ふるいかかくひょうにつながっているかもしれません。",
        vietnamese: "Vậy có thể dẫn tới bảng giá cũ."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "新しい資料はもう送ったんですよね。",
        reading: "あたらしいしりょうはもうおくったんですよね。",
        vietnamese: "Đã gửi bản mới rồi mà?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。先に古いリンクを止めるよう依頼します。",
        reading: "はい。さきにふるいリンクをとめるよういらいします。",
        vietnamese: "Vâng, trước hết tôi nhờ khóa liên kết cũ."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "その間、店にはどう伝えますか。",
        reading: "そのあいだ、みせにはどうつたえますか。",
        vietnamese: "Trong lúc đó báo cửa hàng thế nào?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "金額の案内は待ってもらい、私から電話を入れます。",
        reading: "きんがくのあんないはまってもらい、わたしからでんわをいれます。",
        vietnamese: "Tôi gọi nhờ họ khoan báo giá."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "電話のあとに、記録も残してください。",
        reading: "でんわのあとに、きろくものこしてください。",
        vietnamese: "Gọi xong nhớ ghi lại."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。店の名前と確認した時刻を営業に送ります。",
        reading: "はい。みせのなまえとかくにんしたじこくをえいぎょうにおくります。",
        vietnamese: "Vâng, tôi gửi tên cửa hàng và giờ kiểm cho kinh doanh."
      }
    ],
    vocabulary: {
      発売準備: {
        collocationJa: "発売準備を進める",
        collocationVi: "chuẩn bị ra mắt",
        exampleJa: "発売準備の一覧にリンクの点検を追加しました。",
        exampleVi: "Thêm kiểm liên kết."
      },
      整合性: {
        collocationJa: "整合性を確かめる",
        collocationVi: "kiểm nhất quán",
        exampleJa: "古いページが残り、案内の整合性が失われました。",
        exampleVi: "Trang cũ gây lệch."
      },
      優先課題: {
        collocationJa: "優先課題を決める",
        collocationVi: "chọn việc ưu tiên",
        exampleJa: "誤った情報の広がりを防ぐことが優先課題です。",
        exampleVi: "Ngăn tin sai."
      },
      暫定対応: {
        collocationJa: "暫定対応を取る",
        collocationVi: "xử lý tạm",
        exampleJa: "リンクを止めるのは原因が分かるまでの暫定対応です。",
        exampleVi: "Tạm khóa khi điều tra."
      },
      責任分担: {
        collocationJa: "責任分担を明確にする",
        collocationVi: "phân trách nhiệm",
        exampleJa: "再送に関する責任分担を店長と相談しました。",
        exampleVi: "Bàn người gửi lại."
      },
      判断材料: {
        collocationJa: "判断材料をそろえる",
        collocationVi: "gom căn cứ",
        exampleJa: "受信した時刻が調査の判断材料になります。",
        exampleVi: "Dựa giờ nhận."
      }
    },
    grammar: {
      "～に伴い": {
        structureJa:
          "変化を表す名詞または動詞の辞書形＋に伴い、その変化と関係のある出来事や対応。部署をまたいで影響が出るときに、最初の変化と次に必要な判断を一つの文で示せます。単に時間の順番を述べるときは「～の後で」も使えます。資料そのものを直しても、受け取った人が古い案内を開ける場合があります。",
        contrastJa:
          "資料の差し替えに伴い、リンクを確認します。／資料の差し替えの後で、リンクを確認します。前者は最初の変化が後の行動と関係していることを示します。後者は行動の順番を説明しています。影響がまだ分からない場合は、確認する段階だと分かるように述べましょう。",
        contrastVi: "Hệ quả và thứ tự.",
        pitfallVi: "Dùng 差し替え, bỏ ます."
      },
      "～を踏まえて": {
        structureJa:
          "判断材料を表す名詞＋を踏まえて、これから取る行動。集めた情報を何に使うかを表します。複数の部署から異なる回答が来たときには、どの回答を重視したか、ほかに必要な情報が残っていないかも示します。送信の記録だけでなく、実際に開けたかどうかも判断の材料にします。",
        contrastJa:
          "店での確認結果を踏まえて方針を決めます。／店での確認結果を確認してから方針を決めます。前者は情報の中身を判断に生かすことに、後者は判断の前に確認の手順を踏むことに重点があります。会議の最後には、だれがいつ決めるのかも言い添えましょう。",
        contrastVi: "Dựa vào và kiểm trước.",
        pitfallVi: "Dùng 店での確認結果を, không dùng に."
      }
    },
    productionTasks: [
      {
        promptJa:
          "案内の地図を修正しましたが、前のメールから古い地図が見られます。来場者が迷わないように、最初に取る対応と、新しい案内が届いたことを確認する方法を述べてください。",
        promptVi: "Xử lý bản đồ cũ.",
        modelJa:
          "まず古い地図へのリンクを止めます。新しい地図を再送し、会場の入り口が確認できたか電話で伺います。",
        modelVi: "Khóa bản cũ, gửi lại rồi gọi xác nhận lối vào."
      },
      {
        promptJa:
          "支店からの報告と本社の在庫表が一致しません。お客様は今すぐ予約したいそうです。お客様への返事と、社内で担当者に依頼する内容を分けて説明してください。",
        promptVi: "Tách trả lời và xử lý nội bộ.",
        modelJa:
          "お客様には在庫を確認中とお答えします。支店には正午までに商品を数え直して、結果を本社に送るよう依頼します。",
        modelVi: "Báo khách đang kiểm, nhờ chi nhánh đếm và báo trước trưa."
      }
    ]
  },
  "j3-w12-checkpoint": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "発売前の最後の確認です。箱の仕様に変更はありませんね。",
        reading: "はつばいまえのさいごのかくにんです。はこのしようにへんこうはありませんね。",
        vietnamese: "Kiểm lần cuối. Đặc tả hộp không đổi chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。今朝、工場から届いた見本も確認しました。",
        reading: "はい。けさ、こうじょうからとどいたみほんもかくにんしました。",
        vietnamese: "Vâng, sáng nay tôi kiểm cả mẫu xưởng gửi."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "営業が承認した価格と店の価格は合いましたか。",
        reading: "えいぎょうがしょうにんしたかかくとみせのかかくはあいましたか。",
        vietnamese: "Giá cửa hàng khớp giá đã duyệt chưa?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "大阪は合っていますが、京都からまだ返事がありません。",
        reading: "おおさかはあっていますが、きょうとからまだへんじがありません。",
        vietnamese: "Osaka khớp, Kyoto chưa trả lời."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "京都だけ、あとにするのはどうでしょう。",
        reading: "きょうとだけ、あとにするのはどうでしょう。",
        vietnamese: "Riêng Kyoto để sau nhé?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "両方の店で同じ日に出すと、お客様にお知らせしています。",
        reading: "りょうほうのみせでおなじひにだすと、おきゃくさまにおしらせしています。",
        vietnamese: "Đã báo khách hai nơi ra mắt cùng ngày."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "では、何時まで待てますか。",
        reading: "では、なんじまでまてますか。",
        vietnamese: "Vậy đợi được tới mấy giờ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "四時までです。それまでに確認できなければ、発売の延期を提案します。",
        reading: "よじまでです。それまでにかくにんできなければ、はつばいのえんきをていあんします。",
        vietnamese: "Bốn giờ. Chưa xác nhận được thì tôi đề xuất hoãn."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "分かりました。京都には今、私から電話します。",
        reading: "わかりました。きょうとにはいま、わたしからでんわします。",
        vietnamese: "Được, tôi gọi Kyoto ngay."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "お願いします。私はどちらの場合にも使えるように、案内を二つ用意します。",
        reading:
          "おねがいします。わたしはどちらのばあいにもつかえるように、あんないをふたつよういします。",
        vietnamese: "Nhờ anh. Tôi soạn hai thông báo cho hai khả năng."
      }
    ],
    vocabulary: {
      発売準備: {
        collocationJa: "発売準備を進める",
        collocationVi: "chuẩn bị ra mắt",
        exampleJa: "発売準備の完了を各店が本社に報告します。",
        exampleVi: "Các nơi báo hoàn tất."
      },
      整合性: {
        collocationJa: "整合性を確かめる",
        collocationVi: "kiểm nhất quán",
        exampleJa: "注文画面まで含めて表示の整合性を調べました。",
        exampleVi: "Kiểm tới bước đặt."
      },
      優先課題: {
        collocationJa: "優先課題を決める",
        collocationVi: "chọn việc ưu tiên",
        exampleJa: "発売後の優先課題は問い合わせの分析です。",
        exampleVi: "Phân tích câu hỏi."
      },
      暫定対応: {
        collocationJa: "暫定対応を取る",
        collocationVi: "xử lý tạm",
        exampleJa: "正式な案内が届き、暫定対応を終了しました。",
        exampleVi: "Có bản chính thức."
      },
      責任分担: {
        collocationJa: "責任分担を明確にする",
        collocationVi: "phân trách nhiệm",
        exampleJa: "最後に責任分担と期限を読み上げました。",
        exampleVi: "Đọc lại việc và hạn."
      },
      判断材料: {
        collocationJa: "判断材料をそろえる",
        collocationVi: "gom căn cứ",
        exampleJa: "今回の記録を次の商品を出す際の判断材料にします。",
        exampleVi: "Lưu cho lần sau."
      }
    },
    grammar: {
      "～に伴い": {
        structureJa:
          "変化を表す名詞または動詞の辞書形＋に伴い、その変化と関係のある出来事や対応。部署をまたいで影響が出るときに、最初の変化と次に必要な判断を一つの文で示せます。単に時間の順番を述べるときは「～の後で」も使えます。変更を決めた段階で、どの店に連絡が必要かを確かめます。",
        contrastJa:
          "発売日の変更に伴い、案内を出し直します。／発売日の変更の後で、案内を出し直します。前者は最初の変化が後の行動と関係していることを示します。後者は行動の順番を説明しています。影響がまだ分からない場合は、確認する段階だと分かるように述べましょう。",
        contrastVi: "Hệ quả và thứ tự.",
        pitfallVi: "Phân biệt 変更 với 変更の可能性."
      },
      "～を踏まえて": {
        structureJa:
          "判断材料を表す名詞＋を踏まえて、これから取る行動。集めた情報を何に使うかを表します。複数の部署から異なる回答が来たときには、どの回答を重視したか、ほかに必要な情報が残っていないかも示します。一つの店舗で確認が済んでも、全店で同じ条件が整ったとは言えません。",
        contrastJa:
          "全店の報告を踏まえて方針を決めます。／全店の報告を確認してから方針を決めます。前者は情報の中身を判断に生かすことに、後者は判断の前に確認の手順を踏むことに重点があります。会議の最後には、だれがいつ決めるのかも言い添えましょう。",
        contrastVi: "Dựa vào và kiểm trước.",
        pitfallVi: "Dùng 全店の報告を, không dùng に."
      }
    },
    productionTasks: [
      {
        promptJa:
          "新しい商品の販売を明日から始める予定です。説明書は完成しましたが、二つの店舗でバーコードが読めません。対応の優先順位、担当、期限、販売を決める条件を上司に報告してください。",
        promptVi: "Đề xuất điều kiện mở bán.",
        modelJa:
          "まず二店舗の読み取りの問題を優先します。私が三時までに再検査を依頼し、両店の結果を踏まえて明日の販売可否を判断します。",
        modelVi:
          "Ưu tiên lỗi quét hai nơi. Tôi yêu cầu kiểm lại trước ba giờ và dựa kết quả để quyết định."
      },
      {
        promptJa:
          "展示会の開場時間が変わり、すでに案内を送った方と、まだ送っていない方がいます。問い合わせも来ています。変更に伴う対応を相手ごとに整理し、最後に確認する内容を述べてください。",
        promptVi: "Xử lý đổi giờ mở cửa.",
        modelJa:
          "開場時間の変更に伴い、送付済みの方には訂正を、未送付の方には新しい案内を送ります。電話の回答も含めて時刻が一致しているか確認します。",
        modelVi: "Đã gửi thì đính chính, chưa gửi dùng bản mới. So lại cả giờ báo qua điện thoại."
      }
    ]
  }
};
