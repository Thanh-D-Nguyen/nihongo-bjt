import type { PilotLesson } from "../index.js";

export const J3_W09: Readonly<Record<string, PilotLesson>> = {
  "j3-w09-l01": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "倉庫から同じ荷物が二つあると連絡が来ました。",
        reading: "そうこからおなじにもつがふたつあるとれんらくがきました。",
        vietnamese: "Kho báo có hai kiện giống nhau."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。同じ注文が二重に登録される事象を確認しました。",
        reading: "はい。おなじちゅうもんがにじゅうにとうろくされるじしょうをかくにんしました。",
        vietnamese: "Vâng, đã xác nhận cùng đơn bị ghi hai lần."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "画面に二回だけ出るのではありませんか。",
        reading: "がめんににかいだけでるのではありませんか。",
        vietnamese: "Có phải chỉ hiện hai lần không?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "注文の番号も二つ出ています。",
        reading: "ちゅうもんのばんごうもふたつでています。",
        vietnamese: "Có cả hai mã đơn."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "お客様が別に注文したのかもしれませんね。",
        reading: "おきゃくさまがべつにちゅうもんしたのかもしれませんね。",
        vietnamese: "Có thể khách đặt riêng lần nữa."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "先方に伺ったところ、注文は一度だけとのことです。",
        reading: "せんぽうにうかがったところ、ちゅうもんはいちどだけとのことです。",
        vietnamese: "Khách nói chỉ đặt một lần."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "いつの注文ですか。",
        reading: "いつのちゅうもんですか。",
        vietnamese: "Đơn lúc nào?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "今朝の注文です。受付のメールが二通も届いたそうです。",
        reading: "けさのちゅうもんです。うけつけのメールがにつうもとどいたそうです。",
        vietnamese: "Đơn sáng nay, khách nhận hai thư xác nhận."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "そのメールと記録を残しておいてください。",
        reading: "そのメールときろくをのこしておいてください。",
        vietnamese: "Giữ thư và bản ghi nhé."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。番号が両方とも分かる画面も保存します。",
        reading: "はい。ばんごうがりょうほうともわかるがめんもほぞんします。",
        vietnamese: "Tôi lưu cả màn hình có hai mã."
      }
    ],
    vocabulary: {
      二重登録: {
        collocationJa: "二重登録を防ぐ",
        collocationVi: "tránh ghi trùng",
        exampleJa: "氏名だけでは二重登録かどうか判断できません。",
        exampleVi: "Trùng tên chưa đủ."
      },
      事象: {
        collocationJa: "事象を再現する",
        collocationVi: "tái hiện lỗi",
        exampleJa: "同じ画面で事象を再現することができました。",
        exampleVi: "Đã tái hiện."
      },
      仮説: {
        collocationJa: "仮説を立てる",
        collocationVi: "đặt giả thuyết",
        exampleJa: "原因の仮説を立てる前に事実を整理します。",
        exampleVi: "Xét dữ kiện trước."
      },
      影響件数: {
        collocationJa: "影響件数を数える",
        collocationVi: "đếm đơn bị ảnh hưởng",
        exampleJa: "影響件数を数える単位は注文です。",
        exampleVi: "Đếm theo đơn."
      },
      切り分け: {
        collocationJa: "原因の切り分け",
        collocationVi: "khoanh nguyên nhân",
        exampleJa: "切り分けに必要な画面を保存しました。",
        exampleVi: "Đã lưu màn hình."
      },
      出荷停止: {
        collocationJa: "出荷停止を指示する",
        collocationVi: "yêu cầu ngừng xuất",
        exampleJa: "出荷停止の依頼を受けた時刻を記入します。",
        exampleVi: "Ghi giờ nhận lệnh."
      }
    },
    grammar: {
      "～可能性があります": {
        structureJa:
          "動詞の普通形＋可能性があります。名詞の場合は「名詞＋の可能性があります」と言います。調査の途中で、事実から考えられる説明を一つ挙げる表現です。そう考える根拠と、まだ確かめていないことの両方を示すと、次に必要な調査を相談できます。画面に二つ番号が出たことだけでは、だれが何回送ったかまでは分かりません。",
        contrastJa:
          "二回送信された可能性があります。／二回送信されました。前者はほかの説明も考えられる段階です。後者のように言い切ると、聞き手は調査が済んだと受け取るかもしれません。分かっている事実については、逆に「確認しました」と明確に述べます。",
        contrastVi: "Giả thuyết và kết luận.",
        pitfallVi: "Giữ た khi đoán việc đã xảy ra."
      },
      "～に限られています": {
        structureJa:
          "範囲を表す名詞＋に限られています。全体のうち、当てはまる部分がどこまでかを報告します。まだ調べていない期間や部署がある場合は、「現時点で確認できたのは」などと前置きして、今後変わる余地を残します。「今朝」は注文を受けた時刻なのか、問題を発見した時刻なのかを区別してください。",
        contrastJa:
          "確認された事象は今朝の注文に限られています。／今朝の注文に限って調べています。最初の文は調査の結果を示し、後の文は調査の対象を自分たちで選んだことを示します。対象を絞って調べただけなら、ほかに問題がないとは言えません。",
        contrastVi: "Kết quả và phạm vi khảo sát.",
        pitfallVi: "Dùng に sau 今朝の注文, không dùng を."
      }
    },
    productionTasks: [
      {
        promptJa:
          "予約フォームに一人分の情報を入れると、同じ名前で予約番号が二つ発行されました。画面で確認した事実だけを述べ、原因を調べていることを上司に伝えてください。",
        promptVi: "Báo trùng mã đặt chỗ.",
        modelJa: "一人分の入力で予約番号が二つ発行される事象を確認しました。原因は現在調査中です。",
        modelVi: "Nhập một người ra hai mã, đang điều tra."
      },
      {
        promptJa:
          "受付の完了メールが届いたのに、申し込み一覧には名前がありません。登録が消えたのか、表示されないだけなのかは不明です。分かったことを正確に報告してください。",
        promptVi: "Báo thiếu tên.",
        modelJa:
          "受付のメールは届いていますが、一覧に名前が表示されない事象を確認しました。登録の状態は確認中です。",
        modelVi: "Có thư, không hiện tên, đang kiểm đăng ký."
      }
    ]
  },
  "j3-w09-l02": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "朝の注文を全部、調べましたか。",
        reading: "あさのちゅうもんをぜんぶ、しらべましたか。",
        vietnamese: "Kiểm hết đơn sáng chưa?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。現在の影響は五件に限られています。",
        reading: "はい。げんざいのえいきょうはごけんにかぎられています。",
        vietnamese: "Vâng, hiện chỉ có năm đơn bị ảnh hưởng."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "五件というのは、五人のお客様ですか。",
        reading: "ごけんというのは、ごにんのおきゃくさまですか。",
        vietnamese: "Năm đơn là năm khách à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "いいえ。同じお客様の注文が二件あります。",
        reading: "いいえ。おなじおきゃくさまのちゅうもんがにけんあります。",
        vietnamese: "Không, một khách có hai đơn."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "では、連絡するのは四人ですね。",
        reading: "では、れんらくするのはよにんですね。",
        vietnamese: "Vậy liên hệ bốn người nhỉ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。注文ごとに番号を並べてあります。",
        reading: "はい。ちゅうもんごとにばんごうをならべてあります。",
        vietnamese: "Vâng, đã xếp mã theo từng đơn."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "電話で受けた注文も入っていますか。",
        reading: "でんわでうけたちゅうもんもはいっていますか。",
        vietnamese: "Tính cả đơn qua điện thoại chưa?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "そちらは確認しましたが、問題はありませんでした。",
        reading: "そちらはかくにんしましたが、もんだいはありませんでした。",
        vietnamese: "Đã kiểm, không có vấn đề."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "午後の注文も続けて調べましょう。",
        reading: "ごごのちゅうもんもつづけてしらべましょう。",
        vietnamese: "Kiểm tiếp đơn chiều nhé."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。件数が変わったら、すぐに報告します。",
        reading: "はい。けんすうがかわったら、すぐにほうこくします。",
        vietnamese: "Số lượng đổi tôi báo ngay."
      }
    ],
    vocabulary: {
      二重登録: {
        collocationJa: "二重登録を防ぐ",
        collocationVi: "tránh ghi trùng",
        exampleJa: "二重登録の疑いがある番号を一覧から拾いました。",
        exampleVi: "Lọc mã nghi trùng."
      },
      事象: {
        collocationJa: "事象を再現する",
        collocationVi: "tái hiện lỗi",
        exampleJa: "別の支店では同じ事象は報告されていません。",
        exampleVi: "Nơi khác chưa báo."
      },
      仮説: {
        collocationJa: "仮説を立てる",
        collocationVi: "đặt giả thuyết",
        exampleJa: "最初の仮説では一つの店だけが対象でした。",
        exampleVi: "Ban đầu nghi một tiệm."
      },
      影響件数: {
        collocationJa: "影響件数を数える",
        collocationVi: "đếm đơn bị ảnh hưởng",
        exampleJa: "影響件数には調査中のものを含めていません。",
        exampleVi: "Chưa tính đơn đang kiểm."
      },
      切り分け: {
        collocationJa: "原因の切り分け",
        collocationVi: "khoanh nguyên nhân",
        exampleJa: "地域別の切り分けで調査の範囲を狭めました。",
        exampleVi: "Khoanh vùng địa lý."
      },
      出荷停止: {
        collocationJa: "出荷停止を指示する",
        collocationVi: "yêu cầu ngừng xuất",
        exampleJa: "出荷停止の対象を追加する場合は番号を伝えます。",
        exampleVi: "Bổ sung theo mã."
      }
    },
    grammar: {
      "～可能性があります": {
        structureJa:
          "動詞の普通形＋可能性があります。名詞の場合は「名詞＋の可能性があります」と言います。調査の途中で、事実から考えられる説明を一つ挙げる表現です。そう考える根拠と、まだ確かめていないことの両方を示すと、次に必要な調査を相談できます。午後の注文は調べていないため、朝の件数がそのまま一日の合計になるとは限りません。",
        contrastJa:
          "件数が増える可能性があります。／件数が増えます。前者はほかの説明も考えられる段階です。後者のように言い切ると、聞き手は調査が済んだと受け取るかもしれません。分かっている事実については、逆に「確認しました」と明確に述べます。",
        contrastVi: "Giả thuyết và kết luận.",
        pitfallVi: "Không chèn の sau 増える."
      },
      "～に限られています": {
        structureJa:
          "範囲を表す名詞＋に限られています。全体のうち、当てはまる部分がどこまでかを報告します。まだ調べていない期間や部署がある場合は、「現時点で確認できたのは」などと前置きして、今後変わる余地を残します。一人で何度か注文している場合があるため、人数と件数を取り違えないようにします。",
        contrastJa:
          "確認された事象は五件の注文に限られています。／五件の注文に限って調べています。最初の文は調査の結果を示し、後の文は調査の対象を自分たちで選んだことを示します。対象を絞って調べただけなら、ほかに問題がないとは言えません。",
        contrastVi: "Kết quả và phạm vi khảo sát.",
        pitfallVi: "Dùng に sau 五件の注文, không dùng を."
      }
    },
    productionTasks: [
      {
        promptJa:
          "昨日の発送分を調べたところ、送り先が間違っていたのは大阪行きの三件だけでした。今日の分はまだ調べていません。日付を明示して範囲を伝えてください。",
        promptVi: "Khoanh ba đơn hôm qua.",
        modelJa:
          "昨日の発送分については、宛先の誤りは大阪向けの三件に限られています。本日分はこれから確認します。",
        modelVi: "Hôm qua chỉ ba đơn Osaka, hôm nay chưa kiểm."
      },
      {
        promptJa:
          "会員の画面で住所が古いままになっています。全店舗を調べましたが、今月住所を変更した会員だけに起きています。調べた範囲と結果を区別して報告してください。",
        promptVi: "Báo nhóm bị lỗi.",
        modelJa: "全店舗を確認しました。現時点で影響は今月住所を変更した会員に限られています。",
        modelVi: "Kiểm mọi tiệm, chỉ người đổi địa chỉ tháng này."
      }
    ]
  },
  "j3-w09-l03": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "注文の記録から何か分かりましたか。",
        reading: "ちゅうもんのきろくからなにかわかりましたか。",
        vietnamese: "Bản ghi cho thấy gì?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "通信の再送が原因の可能性があります。",
        reading: "つうしんのさいそうがげんいんのかのうせいがあります。",
        vietnamese: "Có thể do gửi lại dữ liệu."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "そう考えた理由を聞かせてください。",
        reading: "そうかんがえたりゆうをきかせてください。",
        vietnamese: "Căn cứ vào đâu?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "最初の送信のあと、返事が届いていません。",
        reading: "さいしょのそうしんのあと、へんじがとどいていません。",
        vietnamese: "Lần gửi đầu không nhận phản hồi."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "それで、改めて送ったということですか。",
        reading: "それで、あらためておくったということですか。",
        vietnamese: "Nên gửi lại à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。同じ内容がすぐあとに届いています。",
        reading: "はい。おなじないようがすぐあとにとどいています。",
        vietnamese: "Vâng, ngay sau đó nhận lại cùng nội dung."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "ボタンを二回も押した場合も同じではありませんか。",
        reading: "ボタンをにかいもおしたばあいもおなじではありませんか。",
        vietnamese: "Bấm hai lần cũng thế mà?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "おっしゃるとおりです。まだ区別できていません。",
        reading: "おっしゃるとおりです。まだくべつできていません。",
        vietnamese: "Đúng ạ. Chưa phân biệt được."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "では、操作の記録も必要ですね。",
        reading: "では、そうさのきろくもひつようですね。",
        vietnamese: "Vậy cần cả lịch sử thao tác."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "担当に依頼して、送信の時間と比べます。",
        reading: "たんとうにいらいして、そうしんのじかんとくらべます。",
        vietnamese: "Tôi xin rồi so với giờ gửi."
      }
    ],
    vocabulary: {
      二重登録: {
        collocationJa: "二重登録を防ぐ",
        collocationVi: "tránh ghi trùng",
        exampleJa: "二重登録と再送の時刻が一致しました。",
        exampleVi: "Trùng giờ gửi lại."
      },
      事象: {
        collocationJa: "事象を再現する",
        collocationVi: "tái hiện lỗi",
        exampleJa: "通信が切れた直後に事象が発生しています。",
        exampleVi: "Ngay sau mất kết nối."
      },
      仮説: {
        collocationJa: "仮説を立てる",
        collocationVi: "đặt giả thuyết",
        exampleJa: "二つの仮説を立てて、それぞれの根拠を書きました。",
        exampleVi: "Ghi hai giả thuyết."
      },
      影響件数: {
        collocationJa: "影響件数を数える",
        collocationVi: "đếm đơn bị ảnh hưởng",
        exampleJa: "影響件数が変わらなくても調査は続けます。",
        exampleVi: "Vẫn điều tra tiếp."
      },
      切り分け: {
        collocationJa: "原因の切り分け",
        collocationVi: "khoanh nguyên nhân",
        exampleJa: "切り分けの結果を受けて通信会社にも確認しました。",
        exampleVi: "Hỏi thêm nhà mạng."
      },
      出荷停止: {
        collocationJa: "出荷停止を指示する",
        collocationVi: "yêu cầu ngừng xuất",
        exampleJa: "原因の確定を待たずに出荷停止を指示しました。",
        exampleVi: "Dừng trước khi rõ nguyên nhân."
      }
    },
    grammar: {
      "～可能性があります": {
        structureJa:
          "動詞の普通形＋可能性があります。名詞の場合は「名詞＋の可能性があります」と言います。調査の途中で、事実から考えられる説明を一つ挙げる表現です。そう考える根拠と、まだ確かめていないことの両方を示すと、次に必要な調査を相談できます。同じ内容の記録が二つあっても、利用者がもう一度操作した場合と自動で再送された場合が考えられます。",
        contrastJa:
          "通信の問題である可能性があります。／通信の問題です。前者はほかの説明も考えられる段階です。後者のように言い切ると、聞き手は調査が済んだと受け取るかもしれません。分かっている事実については、逆に「確認しました」と明確に述べます。",
        contrastVi: "Giả thuyết và kết luận.",
        pitfallVi: "Danh từ dùng の hoặc である."
      },
      "～に限られています": {
        structureJa:
          "範囲を表す名詞＋に限られています。全体のうち、当てはまる部分がどこまでかを報告します。まだ調べていない期間や部署がある場合は、「現時点で確認できたのは」などと前置きして、今後変わる余地を残します。再送のなかった取引も比べると、再送と事象の関係が分かりやすくなります。",
        contrastJa:
          "確認された事象は再送のあった取引に限られています。／再送のあった取引に限って調べています。最初の文は調査の結果を示し、後の文は調査の対象を自分たちで選んだことを示します。対象を絞って調べただけなら、ほかに問題がないとは言えません。",
        contrastVi: "Kết quả và phạm vi khảo sát.",
        pitfallVi: "Dùng に sau 再送のあった取引, không dùng を."
      }
    },
    productionTasks: [
      {
        promptJa:
          "二枚の領収書が同じ時刻に印刷されています。処理が遅くて担当者がもう一度ボタンを押したかもしれません。担当者の責任と決めつけずに仮説を述べてください。",
        promptVi: "Nêu giả thuyết in trùng.",
        modelJa:
          "処理に時間がかかり、もう一度ボタンが押された可能性があります。操作の記録を確認します。",
        modelVi: "Có thể chậm nên bấm lại, sẽ kiểm lịch sử."
      },
      {
        promptJa:
          "荷物の追跡画面に昨日の情報しか出ません。倉庫では今朝も作業をしています。荷物が動いていないと断定せず、情報の更新について考えられる原因を挙げてください。",
        promptVi: "Giải thích dữ liệu cũ.",
        modelJa: "倉庫では今朝も作業が続いています。追跡画面への反映が遅れている可能性があります。",
        modelVi: "Kho vẫn làm, có thể màn hình cập nhật chậm."
      }
    ]
  },
  "j3-w09-l04": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "倉庫ではもう荷物を出しましたか。",
        reading: "そうこではもうにもつをだしましたか。",
        vietnamese: "Kho xuất hàng chưa?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "いいえ。対象注文の出荷を一時停止しました。",
        reading: "いいえ。たいしょうちゅうもんのしゅっかをいちじていししました。",
        vietnamese: "Chưa. Đã tạm dừng xuất các đơn liên quan."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "止めたのはどの荷物ですか。",
        reading: "とめたのはどのにもつですか。",
        vietnamese: "Đã giữ kiện nào?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "番号が二つある注文の荷物です。",
        reading: "ばんごうがふたつあるちゅうもんのにもつです。",
        vietnamese: "Kiện của đơn có hai mã."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "片方だけ出すことはできませんか。",
        reading: "かたほうだけだすことはできませんか。",
        vietnamese: "Gửi một trong hai được chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "正しい番号が決まるまでは、両方とも止めておきます。",
        reading: "ただしいばんごうがきまるまでは、りょうほうともとめておきます。",
        vietnamese: "Chờ xác định mã đúng, tạm giữ cả hai."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "ほかの注文に影響は出ていませんか。",
        reading: "ほかのちゅうもんにえいきょうはでていませんか。",
        vietnamese: "Đơn khác có bị ảnh hưởng không?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい、ほかの荷物は予定どおりに出せます。",
        reading: "はい、ほかのにもつはよていどおりにだせます。",
        vietnamese: "Không, hàng khác vẫn gửi đúng lịch."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "再開の連絡は私からします。",
        reading: "さいかいのれんらくはわたしからします。",
        vietnamese: "Tôi sẽ báo khi cho gửi lại."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、倉庫にも課長からの連絡を待つよう伝えます。",
        reading: "では、そうこにもかちょうからのれんらくをまつようつたえます。",
        vietnamese: "Tôi nhắn kho chờ anh báo."
      }
    ],
    vocabulary: {
      二重登録: {
        collocationJa: "二重登録を防ぐ",
        collocationVi: "tránh ghi trùng",
        exampleJa: "二重登録を防ぐために受付番号を読み合わせます。",
        exampleVi: "Đọc đối chiếu mã."
      },
      事象: {
        collocationJa: "事象を再現する",
        collocationVi: "tái hiện lỗi",
        exampleJa: "事象が収まっても荷物はすぐには動かしません。",
        exampleVi: "Chưa xuất ngay."
      },
      仮説: {
        collocationJa: "仮説を立てる",
        collocationVi: "đặt giả thuyết",
        exampleJa: "仮説だけで注文を取り消すことはできません。",
        exampleVi: "Chưa đủ căn cứ hủy."
      },
      影響件数: {
        collocationJa: "影響件数を数える",
        collocationVi: "đếm đơn bị ảnh hưởng",
        exampleJa: "倉庫にも最新の影響件数を知らせました。",
        exampleVi: "Cập nhật cho kho."
      },
      切り分け: {
        collocationJa: "原因の切り分け",
        collocationVi: "khoanh nguyên nhân",
        exampleJa: "原因の切り分けと並行して在庫を確保します。",
        exampleVi: "Giữ hàng song song."
      },
      出荷停止: {
        collocationJa: "出荷停止を指示する",
        collocationVi: "yêu cầu ngừng xuất",
        exampleJa: "出荷停止の解除には責任者の許可が必要です。",
        exampleVi: "Cần phép xuất lại."
      }
    },
    grammar: {
      "～可能性があります": {
        structureJa:
          "動詞の普通形＋可能性があります。名詞の場合は「名詞＋の可能性があります」と言います。調査の途中で、事実から考えられる説明を一つ挙げる表現です。そう考える根拠と、まだ確かめていないことの両方を示すと、次に必要な調査を相談できます。まだ出荷していない段階では、今後起こり得ることとして注意を促します。",
        contrastJa:
          "同じ荷物が二つ届く可能性があります。／同じ荷物が二つ届きます。前者はほかの説明も考えられる段階です。後者のように言い切ると、聞き手は調査が済んだと受け取るかもしれません。分かっている事実については、逆に「確認しました」と明確に述べます。",
        contrastVi: "Giả thuyết và kết luận.",
        pitfallVi: "Chưa giao thì tránh 届いた."
      },
      "～に限られています": {
        structureJa:
          "範囲を表す名詞＋に限られています。全体のうち、当てはまる部分がどこまでかを報告します。まだ調べていない期間や部署がある場合は、「現時点で確認できたのは」などと前置きして、今後変わる余地を残します。倉庫から出た後の荷物については、配送会社の記録も必要になることがあります。",
        contrastJa:
          "確認された事象は出荷前の注文に限られています。／出荷前の注文に限って調べています。最初の文は調査の結果を示し、後の文は調査の対象を自分たちで選んだことを示します。対象を絞って調べただけなら、ほかに問題がないとは言えません。",
        contrastVi: "Kết quả và phạm vi khảo sát.",
        pitfallVi: "Dùng に sau 出荷前の注文, không dùng を."
      }
    },
    productionTasks: [
      {
        promptJa:
          "誤った案内を印刷した封筒が一箱見つかりました。ほかの箱の案内は正しいことを確認しました。どの発送を止め、どの発送を進めるかを上司に報告してください。",
        promptVi: "Dừng đúng thùng lỗi.",
        modelJa:
          "誤りがあった一箱だけ発送を一時停止しました。確認の済んだほかの箱は予定どおり発送します。",
        modelVi: "Giữ một thùng, còn lại gửi đúng lịch."
      },
      {
        promptJa:
          "一部の請求書で消費税の計算が違っています。すでにメールの送信予約を止めました。注文の処理は続いていることも含めて、経理に連絡してください。",
        promptVi: "Báo dừng gửi hóa đơn.",
        modelJa: "税額に誤りのある請求書の送信を止めました。注文の受付は通常どおり続けています。",
        modelVi: "Dừng gửi hóa đơn sai thuế, vẫn nhận đơn."
      }
    ]
  },
  "j3-w09-l05": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "同じ内容を受け取っただけでは、原因は分かりませんね。",
        reading: "おなじないようをうけとっただけでは、げんいんはわかりませんね。",
        vietnamese: "Nhận trùng chưa đủ biết nguyên nhân nhỉ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。操作履歴を確認して切り分けます。",
        reading: "はい。そうさりれきをかくにんしてきりわけます。",
        vietnamese: "Vâng, tôi kiểm lịch sử thao tác để phân biệt."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "まず何を見ますか。",
        reading: "まずなにをみますか。",
        vietnamese: "Xem gì trước?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "注文のボタンを押した回数です。",
        reading: "ちゅうもんのボタンをおしたかいすうです。",
        vietnamese: "Số lần bấm nút đặt hàng."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "一回しか押していなかったらどうしますか。",
        reading: "いっかいしかおしていなかったらどうしますか。",
        vietnamese: "Nếu chỉ bấm một lần?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "そのあとの通信の記録を調べます。",
        reading: "そのあとのつうしんのきろくをしらべます。",
        vietnamese: "Kiểm bản ghi truyền tin sau đó."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "時間は同じ時計で記録されていますか。",
        reading: "じかんはおなじとけいできろくされていますか。",
        vietnamese: "Giờ ghi theo cùng đồng hồ chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "そこはまだ確認していませんでした。",
        reading: "そこはまだかくにんしていませんでした。",
        vietnamese: "Điểm đó tôi chưa kiểm."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "時間がずれていると、順番を間違えますよ。",
        reading: "じかんがずれていると、じゅんばんをまちがえますよ。",
        vietnamese: "Lệch giờ dễ nhầm thứ tự."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "先に時刻を合わせてから、二つの記録を比べます。",
        reading: "さきにじこくをあわせてから、ふたつのきろくをくらべます。",
        vietnamese: "Tôi quy về cùng giờ rồi so hai bản ghi."
      }
    ],
    vocabulary: {
      二重登録: {
        collocationJa: "二重登録を防ぐ",
        collocationVi: "tránh ghi trùng",
        exampleJa: "再入力による二重登録かどうかを調べます。",
        exampleVi: "Kiểm nhập lại."
      },
      事象: {
        collocationJa: "事象を再現する",
        collocationVi: "tái hiện lỗi",
        exampleJa: "事象が起きなかった注文とも比較してください。",
        exampleVi: "So với đơn bình thường."
      },
      仮説: {
        collocationJa: "仮説を立てる",
        collocationVi: "đặt giả thuyết",
        exampleJa: "履歴を確認すると、仮説と合わない点が見つかりました。",
        exampleVi: "Lịch sử trái giả thuyết."
      },
      影響件数: {
        collocationJa: "影響件数を数える",
        collocationVi: "đếm đơn bị ảnh hưởng",
        exampleJa: "影響件数の集計を別の人に任せました。",
        exampleVi: "Giao người khác đếm."
      },
      切り分け: {
        collocationJa: "原因の切り分け",
        collocationVi: "khoanh nguyên nhân",
        exampleJa: "切り分けのため、操作と通信を別々に記録します。",
        exampleVi: "Ghi riêng hai luồng."
      },
      出荷停止: {
        collocationJa: "出荷停止を指示する",
        collocationVi: "yêu cầu ngừng xuất",
        exampleJa: "出荷停止の間に送り状を点検しました。",
        exampleVi: "Rà vận đơn."
      }
    },
    grammar: {
      "～可能性があります": {
        structureJa:
          "動詞の普通形＋可能性があります。名詞の場合は「名詞＋の可能性があります」と言います。調査の途中で、事実から考えられる説明を一つ挙げる表現です。そう考える根拠と、まだ確かめていないことの両方を示すと、次に必要な調査を相談できます。操作の順番が不自然な場合、時計の違いを調べてから結果を判断します。",
        contrastJa:
          "時刻がずれている可能性があります。／時刻がずれています。前者はほかの説明も考えられる段階です。後者のように言い切ると、聞き手は調査が済んだと受け取るかもしれません。分かっている事実については、逆に「確認しました」と明確に述べます。",
        contrastVi: "Giả thuyết và kết luận.",
        pitfallVi: "ている chỉ trạng thái hiện tại."
      },
      "～に限られています": {
        structureJa:
          "範囲を表す名詞＋に限られています。全体のうち、当てはまる部分がどこまでかを報告します。まだ調べていない期間や部署がある場合は、「現時点で確認できたのは」などと前置きして、今後変わる余地を残します。一日の記録をすべて見たのか、夜の記録しか手元にないのかで報告が変わります。",
        contrastJa:
          "確認された事象は夜の操作に限られています。／夜の操作に限って調べています。最初の文は調査の結果を示し、後の文は調査の対象を自分たちで選んだことを示します。対象を絞って調べただけなら、ほかに問題がないとは言えません。",
        contrastVi: "Kết quả và phạm vi khảo sát.",
        pitfallVi: "Dùng に sau 夜の操作, không dùng を."
      }
    },
    productionTasks: [
      {
        promptJa:
          "入館記録に同じ人の名前が続けて出ています。カードを二度使ったのか、機械が同じ記録を作ったのか、どの情報を比べて確認するか説明してください。",
        promptVi: "Phân biệt quẹt và ghi trùng.",
        modelJa:
          "カードを読み取った回数と保存された件数を比較して、操作と記録のどちらに問題があるか切り分けます。",
        modelVi: "So lượt đọc thẻ với số bản ghi."
      },
      {
        promptJa:
          "二つの支店で在庫の表示が違います。入力した数量と本社で受け取った数量を調べられます。最初の調査で何を確認し、どう原因を絞るか述べてください。",
        promptVi: "Khoanh lỗi tồn kho.",
        modelJa: "各支店の入力数と本社の受信数を照合して、入力の段階か送信後かを切り分けます。",
        modelVi: "So số nhập và số nhận để khoanh khâu lỗi."
      }
    ]
  },
  "j3-w09-review": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "営業から、原因をお客様に説明したいと相談がありました。",
        reading: "えいぎょうから、げんいんをおきゃくさまにせつめいしたいとそうだんがありました。",
        vietnamese: "Kinh doanh muốn giải thích nguyên nhân cho khách."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "今の段階では再送と決まったわけではありません。",
        reading: "いまのだんかいではさいそうときまったわけではありません。",
        vietnamese: "Hiện chưa thể kết luận do gửi lại."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "では、どこまで伝えられますか。",
        reading: "では、どこまでつたえられますか。",
        vietnamese: "Vậy nói được gì?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "注文が二重に入ったことと、出荷を止めたことです。",
        reading: "ちゅうもんがにじゅうにはいったことと、しゅっかをとめたことです。",
        vietnamese: "Đơn bị ghi trùng và đã dừng xuất."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "注文を取り消したと思われませんか。",
        reading: "ちゅうもんをとりけしたとおもわれませんか。",
        vietnamese: "Khách có tưởng hủy đơn không?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "確認のために一時的に止めていると説明します。",
        reading: "かくにんのためにいちじてきにとめているとせつめいします。",
        vietnamese: "Tôi nói tạm giữ để kiểm tra."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "お客様には何かお願いするんですか。",
        reading: "おきゃくさまにはなにかおねがいするんですか。",
        vietnamese: "Có cần nhờ khách làm gì?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "改めて注文しないでいただくようお願いします。",
        reading: "あらためてちゅうもんしないでいただくようおねがいします。",
        vietnamese: "Nhờ khách đừng đặt lại."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "次の連絡の時間も伝えたほうがいいですね。",
        reading: "つぎのれんらくのじかんもつたえたほうがいいですね。",
        vietnamese: "Nên hẹn giờ báo tiếp."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、午後に改めて状況をお知らせします。",
        reading: "では、ごごにあらためてじょうきょうをおしらせします。",
        vietnamese: "Vậy chiều tôi cập nhật lại."
      }
    ],
    vocabulary: {
      二重登録: {
        collocationJa: "二重登録を防ぐ",
        collocationVi: "tránh ghi trùng",
        exampleJa: "二重登録の連絡は注文した本人に限ります。",
        exampleVi: "Chỉ báo người đặt."
      },
      事象: {
        collocationJa: "事象を再現する",
        collocationVi: "tái hiện lỗi",
        exampleJa: "確認した事象を専門用語を使わずに説明しました。",
        exampleVi: "Giải thích dễ hiểu."
      },
      仮説: {
        collocationJa: "仮説を立てる",
        collocationVi: "đặt giả thuyết",
        exampleJa: "仮説を事実のように案内してはいけません。",
        exampleVi: "Tránh nói như đã chắc."
      },
      影響件数: {
        collocationJa: "影響件数を数える",
        collocationVi: "đếm đơn bị ảnh hưởng",
        exampleJa: "公表する影響件数には確認時刻を添えます。",
        exampleVi: "Kèm giờ kiểm."
      },
      切り分け: {
        collocationJa: "原因の切り分け",
        collocationVi: "khoanh nguyên nhân",
        exampleJa: "切り分けが終わる前でも経過は報告できます。",
        exampleVi: "Có thể báo tiến độ."
      },
      出荷停止: {
        collocationJa: "出荷停止を指示する",
        collocationVi: "yêu cầu ngừng xuất",
        exampleJa: "出荷停止と注文の取り消しは意味が違います。",
        exampleVi: "Dừng xuất khác hủy."
      }
    },
    grammar: {
      "～可能性があります": {
        structureJa:
          "動詞の普通形＋可能性があります。名詞の場合は「名詞＋の可能性があります」と言います。調査の途中で、事実から考えられる説明を一つ挙げる表現です。そう考える根拠と、まだ確かめていないことの両方を示すと、次に必要な調査を相談できます。お客様には不確かな原因を並べるより、確認した内容と次の連絡時刻を伝えましょう。",
        contrastJa:
          "返事が遅れる可能性があります。／返事が遅れます。前者はほかの説明も考えられる段階です。後者のように言い切ると、聞き手は調査が済んだと受け取るかもしれません。分かっている事実については、逆に「確認しました」と明確に述べます。",
        contrastVi: "Giả thuyết và kết luận.",
        pitfallVi: "遅れる khác 遅らせる."
      },
      "～に限られています": {
        structureJa:
          "範囲を表す名詞＋に限られています。全体のうち、当てはまる部分がどこまでかを報告します。まだ調べていない期間や部署がある場合は、「現時点で確認できたのは」などと前置きして、今後変わる余地を残します。商品名を示せば、自分の注文が対象かどうかを相手が判断できます。",
        contrastJa:
          "確認された事象は一部の商品に限られています。／一部の商品に限って調べています。最初の文は調査の結果を示し、後の文は調査の対象を自分たちで選んだことを示します。対象を絞って調べただけなら、ほかに問題がないとは言えません。",
        contrastVi: "Kết quả và phạm vi khảo sát.",
        pitfallVi: "Dùng に sau 一部の商品, không dùng を."
      }
    },
    productionTasks: [
      {
        promptJa:
          "お客様から同じ請求の通知が二度来たと連絡がありました。まだ実際の引き落としは確認していません。通知と請求を区別し、追加で行う確認を上司に伝えてください。",
        promptVi: "Tách thông báo và trừ tiền.",
        modelJa:
          "重複を確認したのは今のところ通知だけです。実際に二回引き落とされたかは経理に確認します。",
        modelVi: "Mới rõ báo trùng, sẽ hỏi kế toán."
      },
      {
        promptJa:
          "同じ座席に二人の予約が入っています。窓口での販売だけを止めました。原因は調査中です。ほかの販売方法の状況も含め、同僚に引き継いでください。",
        promptVi: "Bàn giao lỗi trùng ghế.",
        modelJa:
          "同じ席に二件の予約が入っています。窓口での販売は止めました。原因とオンライン販売の状況は確認中です。",
        modelVi: "Hai người cùng ghế, dừng tại quầy, đang kiểm kênh mạng."
      }
    ]
  },
  "j3-w09-checkpoint": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "午後の確認で新しい問題はありましたか。",
        reading: "ごごのかくにんであたらしいもんだいはありましたか。",
        vietnamese: "Chiều kiểm có vấn đề mới không?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "件数は朝と同じです。操作の記録も届きました。",
        reading: "けんすうはあさとおなじです。そうさのきろくもとどきました。",
        vietnamese: "Số đơn không đổi. Đã có lịch sử thao tác."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "二回も押した人はいましたか。",
        reading: "にかいもおしたひとはいましたか。",
        vietnamese: "Có ai bấm hai lần không?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "いいえ。五件とも操作は一回でした。",
        reading: "いいえ。ごけんともそうさはいっかいでした。",
        vietnamese: "Không, cả năm đều chỉ một lần."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "それなら、すぐに出荷を再開しましょうか。",
        reading: "それなら、すぐにしゅっかをさいかいしましょうか。",
        vietnamese: "Vậy cho xuất ngay nhé?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "その前に、出荷する番号を一件ずつ確認させてください。",
        reading: "そのまえに、しゅっかするばんごうをいっけんずつかくにんさせてください。",
        vietnamese: "Trước đó xin kiểm mã xuất từng đơn."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "もう一つの番号は消しますか。",
        reading: "もうひとつのばんごうはけしますか。",
        vietnamese: "Xóa mã thứ hai à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "調査に必要ですので、記録は両方とも残します。",
        reading: "ちょうさにひつようですので、きろくはりょうほうとものこします。",
        vietnamese: "Cần điều tra nên giữ cả hai."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "分かりました。確認できたものから私が倉庫に連絡します。",
        reading: "わかりました。かくにんできたものからわたしがそうこにれんらくします。",
        vietnamese: "Được, kiểm xong đơn nào tôi báo kho đơn đó."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、確認した番号と時間を一覧に入れていきます。",
        reading: "では、かくにんしたばんごうとじかんをいちらんにいれていきます。",
        vietnamese: "Tôi ghi mã và giờ kiểm vào bảng."
      }
    ],
    vocabulary: {
      二重登録: {
        collocationJa: "二重登録を防ぐ",
        collocationVi: "tránh ghi trùng",
        exampleJa: "二重登録の記録は調査後も保存します。",
        exampleVi: "Giữ cả sau điều tra."
      },
      事象: {
        collocationJa: "事象を再現する",
        collocationVi: "tái hiện lỗi",
        exampleJa: "同じ事象が再び起きたら直ちに報告してください。",
        exampleVi: "Tái diễn báo ngay."
      },
      仮説: {
        collocationJa: "仮説を立てる",
        collocationVi: "đặt giả thuyết",
        exampleJa: "当初の仮説を裏付ける記録が残っていました。",
        exampleVi: "Có dữ kiện ủng hộ."
      },
      影響件数: {
        collocationJa: "影響件数を数える",
        collocationVi: "đếm đơn bị ảnh hưởng",
        exampleJa: "最終の影響件数を報告書の冒頭に記載しました。",
        exampleVi: "Ghi đầu báo cáo."
      },
      切り分け: {
        collocationJa: "原因の切り分け",
        collocationVi: "khoanh nguyên nhân",
        exampleJa: "切り分けの手順を次の担当者にも共有します。",
        exampleVi: "Bàn giao cách điều tra."
      },
      出荷停止: {
        collocationJa: "出荷停止を指示する",
        collocationVi: "yêu cầu ngừng xuất",
        exampleJa: "出荷停止を解除した時刻と担当者を確認しました。",
        exampleVi: "Kiểm giờ và người mở."
      }
    },
    grammar: {
      "～可能性があります": {
        structureJa:
          "動詞の普通形＋可能性があります。名詞の場合は「名詞＋の可能性があります」と言います。調査の途中で、事実から考えられる説明を一つ挙げる表現です。そう考える根拠と、まだ確かめていないことの両方を示すと、次に必要な調査を相談できます。一回しか押していないと分かっても、自動で送信された記録を確かめるまでは断定を避けます。",
        contrastJa:
          "再送が起きた可能性があります。／再送が起きました。前者はほかの説明も考えられる段階です。後者のように言い切ると、聞き手は調査が済んだと受け取るかもしれません。分かっている事実については、逆に「確認しました」と明確に述べます。",
        contrastVi: "Giả thuyết và kết luận.",
        pitfallVi: "Không dùng です trước 可能性."
      },
      "～に限られています": {
        structureJa:
          "範囲を表す名詞＋に限られています。全体のうち、当てはまる部分がどこまでかを報告します。まだ調べていない期間や部署がある場合は、「現時点で確認できたのは」などと前置きして、今後変わる余地を残します。調査の結果と出荷を再開してよい範囲を別々に報告します。",
        contrastJa:
          "確認された事象は同じ時間帯の注文に限られています。／同じ時間帯の注文に限って調べています。最初の文は調査の結果を示し、後の文は調査の対象を自分たちで選んだことを示します。対象を絞って調べただけなら、ほかに問題がないとは言えません。",
        contrastVi: "Kết quả và phạm vi khảo sát.",
        pitfallVi: "Dùng に sau 同じ時間帯の注文, không dùng を."
      }
    },
    productionTasks: [
      {
        promptJa:
          "朝の配達で同じ家に荷物が二つ届きました。確認できたのは一軒だけです。まだ配達していない荷物についても調べる必要があります。現状と予防のための行動を報告してください。",
        promptVi: "Báo giao trùng và phòng ngừa.",
        modelJa:
          "今朝の重複配達は今のところ一軒に限られています。残りの荷物は送り状を確認してから配達します。",
        modelVi: "Mới một nhà, sẽ kiểm vận đơn trước khi giao tiếp."
      },
      {
        promptJa:
          "注文の修正後に古い伝票が印刷されました。修正の時刻と印刷の時刻を調べられます。原因の仮説、止めた作業、次に行う比較の順で簡潔に答えてください。",
        promptVi: "Nêu giả thuyết và cách kiểm.",
        modelJa:
          "修正前に印刷の指示が出た可能性があります。発送を止め、修正と印刷の時刻を比べて切り分けます。",
        modelVi: "Có thể lệnh in trước lúc sửa. Dừng gửi và so giờ."
      }
    ]
  }
};
