import type { PilotLesson } from "../index.js";

export const J2_W02: Readonly<Record<string, PilotLesson>> = {
  "j2-w02-l01": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "一週間ほど早く納めてほしいのですが。",
        reading: "いっしゅうかんほどはやくおさめてほしいのですが。",
        vietnamese: "Giao sớm một tuần."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "品質基準を維持する前提でよろしいでしょうか。",
        reading: "ひんしつきじゅんをいじするぜんていでよろしいでしょうか。",
        vietnamese: "Vẫn giữ chuẩn ạ?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "ええ、検査は省かないでください。",
        reading: "ええ、けんさははぶかないでください。",
        vietnamese: "Kiểm đủ nhé."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "全項目を確認するには三日は必要です。",
        reading: "ぜんこうもくをかくにんするにはみっかはひつようです。",
        vietnamese: "Cần ba ngày."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "準備だけでも先にできませんか。",
        reading: "じゅんびだけでもさきにできませんか。",
        vietnamese: "Chuẩn bị trước được chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "図面があれば、検査の準備はできます。",
        reading: "ずめんがあれば、けんさのじゅんびはできます。",
        vietnamese: "Cần bản vẽ."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "今日の午後にはお渡しできますよ。",
        reading: "きょうのごごにはおわたしできますよ。",
        vietnamese: "Chiều có ngay."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、準備と製造を並行して進めます。",
        reading: "では、じゅんびとせいぞうをへいこうしてすすめます。",
        vietnamese: "Sẽ làm song song."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "それで一週間も短くなりますか。",
        reading: "それでいっしゅうかんもみじかくなりますか。",
        vietnamese: "Đủ một tuần chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "短縮できる日数を確認してからお答えします。",
        reading: "たんしゅくできるにっすうをかくにんしてからおこたえします。",
        vietnamese: "Tôi sẽ tính lại."
      }
    ],
    vocabulary: {
      前提条件: {
        collocationJa: "前提条件を確認する／前提条件を満たす／交渉の前提条件",
        collocationVi: "xác minh",
        exampleJa: "全項目の検査を見積もりの前提条件とした。",
        exampleVi: "kiểm đủ"
      },
      制約: {
        collocationJa: "制約を受ける／時間の制約がある／制約を取り除く",
        collocationVi: "bị hạn chế",
        exampleJa: "検査室には利用時間の制約がある。",
        exampleVi: "giới hạn giờ"
      },
      優先度: {
        collocationJa: "優先度を上げる／優先度を付ける／優先度の高い案件",
        collocationVi: "ưu tiên",
        exampleJa: "安全に関わる試験の優先度を上げた。",
        exampleVi: "kiểm an toàn"
      },
      品質基準: {
        collocationJa: "品質基準を満たす／品質基準を維持する／品質基準に適合する",
        collocationVi: "đạt chuẩn",
        exampleJa: "出荷前に全製品が品質基準を満たすかを調べた。",
        exampleVi: "kiểm trước giao"
      },
      追加要員: {
        collocationJa: "追加要員を確保する／追加要員を投入する／追加要員の派遣を求める",
        collocationVi: "bổ sung người",
        exampleJa: "検査の経験がある追加要員を探している。",
        exampleVi: "cần kinh nghiệm"
      },
      対象範囲: {
        collocationJa: "対象範囲を絞る／対象範囲を限定する／調査の対象範囲に含める",
        collocationVi: "thu hẹp",
        exampleJa: "検査の対象範囲を図面に色で示した。",
        exampleVi: "tô màu"
      }
    },
    grammar: {
      "～を前提とすると": {
        structureJa:
          "名詞＋を前提とすると。動詞を使う場合は「予定どおりに納めることを前提とすると」のように「こと」で名詞化する。見積もりの根拠となる条件を先に置き、その条件が成立した場合に限って言える結論を後に続ける。相手とまだ合意していない条件なら、先に「この前提でよろしいでしょうか」と尋ねると、仮定が決定事項として伝わるのを防げる。",
        contrastJa:
          "全数検査を前提とすると、応援が必要です。（条件を置いた試算）／全数検査が決まりましたので、応援を依頼します。（確定した事実に基づく行動）",
        contrastVi: "giả định hay đã chốt",
        pitfallVi: "Đừng bỏ こと sau động từ"
      },
      "～ざるを得ません": {
        structureJa:
          "動詞のない形から「ない」を取り、「ざるを得ません」を付ける。「する」は「せざるを得ません」、「来る」は「来ざるを得ません」となり、後者の読みは「こざるをえません」。別の手段を探したものの、外からの制約によって不本意な選択をすることを示す。上司への報告では、先に制約を述べ、何を変えればその選択を避けられるかも補うと交渉の余地が生まれる。",
        contrastJa:
          "全数検査には日程を変えざるを得ません。（他に手段がない）／全数検査に向けて日程を変えたいと考えています。（自分の希望を述べる）",
        contrastVi: "buộc hay muốn",
        pitfallVi: "する chuyển thành せざる"
      }
    },
    productionTasks: [
      {
        promptJa: "工場から検査期間の短縮を求められました。変えてはいけない条件を確認してください",
        promptVi: "Giữ chuẩn",
        modelJa:
          "全数検査を維持する前提でよろしいでしょうか。判定の基準も従来どおりと考えております。",
        modelVi: "vẫn kiểm đủ"
      },
      {
        promptJa: "研修の日程を早めたいそうです。受講者の到達目標を変えるのか尋ねてください",
        promptVi: "Giữ chuẩn",
        modelJa: "修了の基準を維持する前提で計画を立ててもよろしいでしょうか。",
        modelVi: "giữ chuẩn đầu ra"
      }
    ]
  },
  "j2-w02-l02": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "検索も履歴の表示も今月中にお願いします。",
        reading: "けんさくもりれきのひょうじもこんげつじゅうにおねがいします。",
        vietnamese: "Cần cả lịch sử."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "現行要員では範囲を絞らざるを得ません。",
        reading: "げんこうよういんでははんいをしぼらざるをえません。",
        vietnamese: "Buộc thu hẹp."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "利用者がいちばん困るのは何ですか。",
        reading: "りようしゃがいちばんこまるのはなんですか。",
        vietnamese: "Khó nhất là gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "商品を検索できないと、注文を受けられません。",
        reading: "しょうひんをけんさくできないと、ちゅうもんをうけられません。",
        vietnamese: "Phải tìm được hàng."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "履歴は今の画面で見られますね。",
        reading: "りれきはいまのがめんでみられますね。",
        vietnamese: "Còn xem bản cũ được?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、来月までは利用できます。",
        reading: "はい、らいげつまではりようできます。",
        vietnamese: "Đến tháng sau."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、今回は検索だけにしましょう。",
        reading: "では、こんかいはけんさくだけにしましょう。",
        vietnamese: "Vậy làm tìm kiếm."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "履歴の表示は次の更新に回します。",
        reading: "りれきのひょうじはつぎのこうしんにまわします。",
        vietnamese: "Lịch sử để đợt tới."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "その間の手順は伝えておいてください。",
        reading: "そのあいだのてじゅんはつたえておいてください。",
        vietnamese: "Nhớ báo cách dùng."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "旧画面の開き方を案内に加えます。",
        reading: "きゅうがめんのひらきかたをあんないにくわえます。",
        vietnamese: "Sẽ thêm hướng dẫn."
      }
    ],
    vocabulary: {
      前提条件: {
        collocationJa: "前提条件を確認する／前提条件を満たす／交渉の前提条件",
        collocationVi: "xác minh",
        exampleJa: "検索機能を残すことが合意の前提条件だった。",
        exampleVi: "giữ tìm kiếm"
      },
      制約: {
        collocationJa: "制約を受ける／時間の制約がある／制約を取り除く",
        collocationVi: "bị hạn chế",
        exampleJa: "容量の制約から画像の保存を見送った。",
        exampleVi: "thiếu bộ nhớ"
      },
      優先度: {
        collocationJa: "優先度を上げる／優先度を付ける／優先度の高い案件",
        collocationVi: "ưu tiên",
        exampleJa: "利用頻度を基に検索機能の優先度を決めた。",
        exampleVi: "xét tần suất"
      },
      品質基準: {
        collocationJa: "品質基準を満たす／品質基準を維持する／品質基準に適合する",
        collocationVi: "đạt chuẩn",
        exampleJa: "対象を減らしても品質基準は変えなかった。",
        exampleVi: "giữ chuẩn"
      },
      追加要員: {
        collocationJa: "追加要員を確保する／追加要員を投入する／追加要員の派遣を求める",
        collocationVi: "bổ sung người",
        exampleJa: "追加要員がいなくても検索だけなら完成できる。",
        exampleVi: "đủ làm tìm kiếm"
      },
      対象範囲: {
        collocationJa: "対象範囲を絞る／対象範囲を限定する／調査の対象範囲に含める",
        collocationVi: "thu hẹp",
        exampleJa: "初回の対象範囲から履歴の表示を外した。",
        exampleVi: "bỏ lịch sử"
      }
    },
    grammar: {
      "～を前提とすると": {
        structureJa:
          "名詞＋を前提とすると。動詞を使う場合は「予定どおりに納めることを前提とすると」のように「こと」で名詞化する。見積もりの根拠となる条件を先に置き、その条件が成立した場合に限って言える結論を後に続ける。相手とまだ合意していない条件なら、先に「この前提でよろしいでしょうか」と尋ねると、仮定が決定事項として伝わるのを防げる。",
        contrastJa:
          "今月中の公開を前提とすると、応援が必要です。（条件を置いた試算）／今月中の公開が決まりましたので、応援を依頼します。（確定した事実に基づく行動）",
        contrastVi: "giả định hay đã chốt",
        pitfallVi: "Đừng bỏ こと sau động từ"
      },
      "～ざるを得ません": {
        structureJa:
          "動詞のない形から「ない」を取り、「ざるを得ません」を付ける。「する」は「せざるを得ません」、「来る」は「来ざるを得ません」となり、後者の読みは「こざるをえません」。別の手段を探したものの、外からの制約によって不本意な選択をすることを示す。上司への報告では、先に制約を述べ、何を変えればその選択を避けられるかも補うと交渉の余地が生まれる。",
        contrastJa:
          "今月中の公開には日程を変えざるを得ません。（他に手段がない）／今月中の公開に向けて日程を変えたいと考えています。（自分の希望を述べる）",
        contrastVi: "buộc hay muốn",
        pitfallVi: "する chuyển thành せざる"
      }
    },
    productionTasks: [
      {
        promptJa: "一人で展示会の準備をします。全商品を展示できない理由と代案を述べてください",
        promptVi: "Thu hẹp",
        modelJa: "一人では展示する商品を絞らざるを得ません。新製品に限ってはいかがでしょうか。",
        modelVi: "chỉ hàng mới"
      },
      {
        promptJa: "翻訳者が足りません。今週訳す資料を制限する必要を伝えてください",
        promptVi: "Thu hẹp",
        modelJa: "現在の人数では対象を絞らざるを得ません。まず安全に関する資料から訳します。",
        modelVi: "dịch an toàn trước"
      }
    ]
  },
  "j2-w02-l03": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "検査が遅れると聞きましたが、人手の問題ですか。",
        reading: "けんさがおくれるとききましたが、ひとでのもんだいですか。",
        vietnamese: "Thiếu người kiểm?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい。追加要員の投入は可能でしょうか。",
        reading: "はい。ついかよういんのとうにゅうはかのうでしょうか。",
        vietnamese: "Xin thêm người được chứ?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "何人いれば間に合いますか。",
        reading: "なんにんいればまにあいますか。",
        vietnamese: "Cần mấy người?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "記録を担当する人が一人いれば十分です。",
        reading: "きろくをたんとうするひとがひとりいればじゅっぷんです。",
        vietnamese: "Một người ghi."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "経験のない人でも大丈夫ですか。",
        reading: "けいけんのないひとでもだいじょうぶですか。",
        vietnamese: "Người mới được không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "入力の手順はこちらで説明いたします。",
        reading: "にゅうりょくのてじゅんはこちらでせつめいいたします。",
        vietnamese: "Tôi hướng dẫn nhập."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、明日から総務に応援を頼みましょう。",
        reading: "では、あしたからそうむにおうえんをたのみましょう。",
        vietnamese: "Mai nhờ tổng vụ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "午前中だけでも助かります。",
        reading: "ごぜんちゅうだけでもたすかります。",
        vietnamese: "Chỉ sáng cũng tốt."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "端末は用意してありますか。",
        reading: "たんまつはよういしてありますか。",
        vietnamese: "Có máy chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、予備の端末を一台、確保しました。",
        reading: "はい、よびのたんまつをいちだい、かくほしました。",
        vietnamese: "Có một máy dự phòng."
      }
    ],
    vocabulary: {
      前提条件: {
        collocationJa: "前提条件を確認する／前提条件を満たす／交渉の前提条件",
        collocationVi: "xác minh",
        exampleJa: "応援を受けるための前提条件は手順書の完成だ。",
        exampleVi: "cần hướng dẫn"
      },
      制約: {
        collocationJa: "制約を受ける／時間の制約がある／制約を取り除く",
        collocationVi: "bị hạn chế",
        exampleJa: "入館の制約で応援の社員が到着しても作業に入れない。",
        exampleVi: "hạn chế ra vào"
      },
      優先度: {
        collocationJa: "優先度を上げる／優先度を付ける／優先度の高い案件",
        collocationVi: "ưu tiên",
        exampleJa: "応援の社員には優先度の高い作業から教えた。",
        exampleVi: "dạy việc gấp"
      },
      品質基準: {
        collocationJa: "品質基準を満たす／品質基準を維持する／品質基準に適合する",
        collocationVi: "đạt chuẩn",
        exampleJa: "応援の社員にも同じ品質基準で判定してもらった。",
        exampleVi: "cùng chuẩn"
      },
      追加要員: {
        collocationJa: "追加要員を確保する／追加要員を投入する／追加要員の派遣を求める",
        collocationVi: "bổ sung người",
        exampleJa: "追加要員の到着までに端末を用意した。",
        exampleVi: "chuẩn bị máy"
      },
      対象範囲: {
        collocationJa: "対象範囲を絞る／対象範囲を限定する／調査の対象範囲に含める",
        collocationVi: "thu hẹp",
        exampleJa: "応援を頼む作業の対象範囲を明記した。",
        exampleVi: "ghi phần hỗ trợ"
      }
    },
    grammar: {
      "～を前提とすると": {
        structureJa:
          "名詞＋を前提とすると。動詞を使う場合は「予定どおりに納めることを前提とすると」のように「こと」で名詞化する。見積もりの根拠となる条件を先に置き、その条件が成立した場合に限って言える結論を後に続ける。相手とまだ合意していない条件なら、先に「この前提でよろしいでしょうか」と尋ねると、仮定が決定事項として伝わるのを防げる。",
        contrastJa:
          "記録係の配置を前提とすると、応援が必要です。（条件を置いた試算）／記録係の配置が決まりましたので、応援を依頼します。（確定した事実に基づく行動）",
        contrastVi: "giả định hay đã chốt",
        pitfallVi: "Đừng bỏ こと sau động từ"
      },
      "～ざるを得ません": {
        structureJa:
          "動詞のない形から「ない」を取り、「ざるを得ません」を付ける。「する」は「せざるを得ません」、「来る」は「来ざるを得ません」となり、後者の読みは「こざるをえません」。別の手段を探したものの、外からの制約によって不本意な選択をすることを示す。上司への報告では、先に制約を述べ、何を変えればその選択を避けられるかも補うと交渉の余地が生まれる。",
        contrastJa:
          "記録係の配置には日程を変えざるを得ません。（他に手段がない）／記録係の配置に向けて日程を変えたいと考えています。（自分の希望を述べる）",
        contrastVi: "buộc hay muốn",
        pitfallVi: "する chuyển thành せざる"
      }
    },
    productionTasks: [
      {
        promptJa: "棚卸しの日だけ倉庫に応援が必要です。人数と期間を添えて依頼してください",
        promptVi: "Xin người",
        modelJa: "棚卸しの当日に限り、倉庫に追加要員を二名配置していただくことは可能でしょうか。",
        modelVi: "hai người một ngày"
      },
      {
        promptJa: "説明会の受付が混雑します。午前だけ人を増やせるか尋ねてください",
        promptVi: "Xin người",
        modelJa: "受付に午前中だけ一名、追加要員をお願いできますでしょうか。",
        modelVi: "thêm một buổi sáng"
      }
    ]
  },
  "j2-w02-l04": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "注文画面の公開を早める件、進んでいますか。",
        reading: "ちゅうもんがめんのこうかいをはやめるけん、すすんでいますか。",
        vietnamese: "Sớm ra màn đặt hàng chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "必須機能を優先する認識で合っていますか。",
        reading: "ひっすきのうをゆうせんするにんしきであっていますか。",
        vietnamese: "Ưu tiên phần bắt buộc?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "はい。注文と決済は外せません。",
        reading: "はい。ちゅうもんとけっさいははずせません。",
        vietnamese: "Đặt và thanh toán."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "取り消しの機能はいかがでしょうか。",
        reading: "とりけしのきのうはいかがでしょうか。",
        vietnamese: "Còn hủy đơn?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "電話で受ける方法もありますね。",
        reading: "でんわでうけるほうほうもありますね。",
        vietnamese: "Có thể gọi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "ただ、夜は電話がつながりません。",
        reading: "ただ、よるはでんわがつながりません。",
        vietnamese: "Đêm không liên lạc được."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "それなら取り消しも必要ですね。",
        reading: "それならとりけしもひつようですね。",
        vietnamese: "Vậy cần cả hủy."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "代わりに、商品の写真を増やす作業を延期します。",
        reading: "かわりに、しょうひんのしゃしんをふやすさぎょうをえんきします。",
        vietnamese: "Hoãn thêm ảnh."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "写真は今のままで構いませんよ。",
        reading: "しゃしんはいまのままでかまいませんよ。",
        vietnamese: "Ảnh cũ được."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、その三つを先に試験します。",
        reading: "では、そのみっつをさきにしけんします。",
        vietnamese: "Thử ba mục trước."
      }
    ],
    vocabulary: {
      前提条件: {
        collocationJa: "前提条件を確認する／前提条件を満たす／交渉の前提条件",
        collocationVi: "xác minh",
        exampleJa: "注文を確実に記録できることが公開の前提条件だ。",
        exampleVi: "ghi nhận đơn"
      },
      制約: {
        collocationJa: "制約を受ける／時間の制約がある／制約を取り除く",
        collocationVi: "bị hạn chế",
        exampleJa: "端末の制約で決済画面を二つに分けた。",
        exampleVi: "tách màn hình"
      },
      優先度: {
        collocationJa: "優先度を上げる／優先度を付ける／優先度の高い案件",
        collocationVi: "ưu tiên",
        exampleJa: "決済の不具合は表示のずれより優先度が高い。",
        exampleVi: "lỗi thanh toán"
      },
      品質基準: {
        collocationJa: "品質基準を満たす／品質基準を維持する／品質基準に適合する",
        collocationVi: "đạt chuẩn",
        exampleJa: "注文処理の速さを品質基準の一つに定めた。",
        exampleVi: "tốc độ xử lý"
      },
      追加要員: {
        collocationJa: "追加要員を確保する／追加要員を投入する／追加要員の派遣を求める",
        collocationVi: "bổ sung người",
        exampleJa: "決済試験のため別の課に追加要員を要請した。",
        exampleVi: "xin người thử"
      },
      対象範囲: {
        collocationJa: "対象範囲を絞る／対象範囲を限定する／調査の対象範囲に含める",
        collocationVi: "thu hẹp",
        exampleJa: "取消処理まで試験の対象範囲を広げた。",
        exampleVi: "thêm hủy đơn"
      }
    },
    grammar: {
      "～を前提とすると": {
        structureJa:
          "名詞＋を前提とすると。動詞を使う場合は「予定どおりに納めることを前提とすると」のように「こと」で名詞化する。見積もりの根拠となる条件を先に置き、その条件が成立した場合に限って言える結論を後に続ける。相手とまだ合意していない条件なら、先に「この前提でよろしいでしょうか」と尋ねると、仮定が決定事項として伝わるのを防げる。",
        contrastJa:
          "注文機能の公開を前提とすると、応援が必要です。（条件を置いた試算）／注文機能の公開が決まりましたので、応援を依頼します。（確定した事実に基づく行動）",
        contrastVi: "giả định hay đã chốt",
        pitfallVi: "Đừng bỏ こと sau động từ"
      },
      "～ざるを得ません": {
        structureJa:
          "動詞のない形から「ない」を取り、「ざるを得ません」を付ける。「する」は「せざるを得ません」、「来る」は「来ざるを得ません」となり、後者の読みは「こざるをえません」。別の手段を探したものの、外からの制約によって不本意な選択をすることを示す。上司への報告では、先に制約を述べ、何を変えればその選択を避けられるかも補うと交渉の余地が生まれる。",
        contrastJa:
          "注文機能の公開には日程を変えざるを得ません。（他に手段がない）／注文機能の公開に向けて日程を変えたいと考えています。（自分の希望を述べる）",
        contrastVi: "buộc hay muốn",
        pitfallVi: "する chuyển thành せざる"
      }
    },
    productionTasks: [
      {
        promptJa: "予約サイトで先に作る部分を確認します。予約と変更を挙げてください",
        promptVi: "Xếp ưu tiên",
        modelJa: "予約と日程変更を必須機能として優先する認識で合っていますか。",
        modelVi: "đặt và đổi"
      },
      {
        promptJa: "新しい窓口の開設に当たり、本人確認を先に整える方針か尋ねてください",
        promptVi: "Xếp ưu tiên",
        modelJa: "まず本人確認の仕組みを優先して整えるという理解でよろしいでしょうか。",
        modelVi: "xác minh trước"
      }
    ]
  },
  "j2-w02-l05": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "細かい変更は現場で決めてもらえますか。",
        reading: "こまかいへんこうはげんばできめてもらえますか。",
        vietnamese: "Việc nhỏ tự quyết nhé."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "変更権限の範囲をご指示ください。",
        reading: "へんこうけんげんのはんいをごしじください。",
        vietnamese: "Xin giới hạn quyền."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "作業の順序は任せます。",
        reading: "さぎょうのじゅんじょはまかせます。",
        vietnamese: "Được đổi thứ tự."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "検査の日を動かしてもよろしいですか。",
        reading: "けんさのひをうごかしてもよろしいですか。",
        vietnamese: "Đổi ngày kiểm được chứ?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "納品日に影響がなければ結構です。",
        reading: "のうひんびにえいきょうがなければけっこうです。",
        vietnamese: "Miễn giao đúng hạn."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "費用が増える場合はどういたしましょうか。",
        reading: "ひようがふえるばあいはどういたしましょうか。",
        vietnamese: "Nếu tăng phí?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "金額にかかわらず、事前に相談してください。",
        reading: "きんがくにかかわらず、じぜんにそうだんしてください。",
        vietnamese: "Luôn hỏi trước."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、費用の変更は部長の承認を待ちます。",
        reading: "では、ひようのへんこうはぶちょうのしょうにんをまちます。",
        vietnamese: "Tăng phí chờ duyệt."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "その点は全員に伝えてくださいね。",
        reading: "そのてんはぜんいんにつたえてくださいね。",
        vietnamese: "Báo mọi người nhé."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "本日の打ち合わせで権限の範囲を共有します。",
        reading: "ほんじつのうちあわせでけんげんのはんいをきょうゆうします。",
        vietnamese: "Hôm nay sẽ phổ biến."
      }
    ],
    vocabulary: {
      前提条件: {
        collocationJa: "前提条件を確認する／前提条件を満たす／交渉の前提条件",
        collocationVi: "xác minh",
        exampleJa: "契約額を変えないという前提条件を書面に残した。",
        exampleVi: "giữ giá"
      },
      制約: {
        collocationJa: "制約を受ける／時間の制約がある／制約を取り除く",
        collocationVi: "bị hạn chế",
        exampleJa: "契約上の制約で一部の変更には署名が要る。",
        exampleVi: "cần ký"
      },
      優先度: {
        collocationJa: "優先度を上げる／優先度を付ける／優先度の高い案件",
        collocationVi: "ưu tiên",
        exampleJa: "変更の優先度と承認者を一覧にまとめた。",
        exampleVi: "lập bảng"
      },
      品質基準: {
        collocationJa: "品質基準を満たす／品質基準を維持する／品質基準に適合する",
        collocationVi: "đạt chuẩn",
        exampleJa: "現場だけでは品質基準の変更を決裁できない。",
        exampleVi: "cần cấp trên"
      },
      追加要員: {
        collocationJa: "追加要員を確保する／追加要員を投入する／追加要員の派遣を求める",
        collocationVi: "bổ sung người",
        exampleJa: "追加要員の費用を誰が承認するか確認した。",
        exampleVi: "ai duyệt phí"
      },
      対象範囲: {
        collocationJa: "対象範囲を絞る／対象範囲を限定する／調査の対象範囲に含める",
        collocationVi: "thu hẹp",
        exampleJa: "現場が変更できる項目の対象範囲を定めた。",
        exampleVi: "quy định quyền"
      }
    },
    grammar: {
      "～を前提とすると": {
        structureJa:
          "名詞＋を前提とすると。動詞を使う場合は「予定どおりに納めることを前提とすると」のように「こと」で名詞化する。見積もりの根拠となる条件を先に置き、その条件が成立した場合に限って言える結論を後に続ける。相手とまだ合意していない条件なら、先に「この前提でよろしいでしょうか」と尋ねると、仮定が決定事項として伝わるのを防げる。",
        contrastJa:
          "現場への権限移譲を前提とすると、応援が必要です。（条件を置いた試算）／現場への権限移譲が決まりましたので、応援を依頼します。（確定した事実に基づく行動）",
        contrastVi: "giả định hay đã chốt",
        pitfallVi: "Đừng bỏ こと sau động từ"
      },
      "～ざるを得ません": {
        structureJa:
          "動詞のない形から「ない」を取り、「ざるを得ません」を付ける。「する」は「せざるを得ません」、「来る」は「来ざるを得ません」となり、後者の読みは「こざるをえません」。別の手段を探したものの、外からの制約によって不本意な選択をすることを示す。上司への報告では、先に制約を述べ、何を変えればその選択を避けられるかも補うと交渉の余地が生まれる。",
        contrastJa:
          "現場への権限移譲には日程を変えざるを得ません。（他に手段がない）／現場への権限移譲に向けて日程を変えたいと考えています。（自分の希望を述べる）",
        contrastVi: "buộc hay muốn",
        pitfallVi: "する chuyển thành せざる"
      }
    },
    productionTasks: [
      {
        promptJa: "会場の予約を任されました。自分で変えてよい条件を上司に尋ねてください",
        promptVi: "Hỏi quyền",
        modelJa: "予約の変更権限の範囲をご指示ください。会場の変更にも承認が必要でしょうか。",
        modelVi: "hỏi đổi nơi"
      },
      {
        promptJa: "仕入れを担当します。数量と金額のどちらを調整できるか尋ねてください",
        promptVi: "Hỏi quyền",
        modelJa: "私の権限で変更できるのは数量だけでしょうか。金額の扱いもご指示ください。",
        modelVi: "số lượng hay giá"
      }
    ]
  },
  "j2-w02-review": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "夜の作業を増やせば一週間ほど早くなりますか。",
        reading: "よるのさぎょうをふやせばいっしゅうかんほどはやくなりますか。",
        vietnamese: "Tăng ca đêm được chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "夜間は検査室が使えません。品質基準は今までどおりですね。",
        reading: "やかんはけんさしつがつかえません。ひんしつきじゅんはいままでどおりですね。",
        vietnamese: "Đêm không kiểm được. Giữ chuẩn ạ?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "もちろんです。午前中の人数を増やしましょうか。",
        reading: "もちろんです。ごぜんちゅうのにんずうをふやしましょうか。",
        vietnamese: "Thêm người buổi sáng nhé?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "経験のある方に応援をお願いできますか。",
        reading: "けいけんのあるかたにおうえんをおねがいできますか。",
        vietnamese: "Xin người có kinh nghiệm."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "一人なら手配できそうです。",
        reading: "ひとりならてはいできそうです。",
        vietnamese: "Có thể thêm một."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "それでも対象を限る必要があります。",
        reading: "それでもたいしょうをかぎるひつようがあります。",
        vietnamese: "Vẫn phải thu hẹp."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、安全に関わる機能を先にお願いします。",
        reading: "では、あんぜんにかかわるきのうをさきにおねがいします。",
        vietnamese: "An toàn trước."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "ほかの機能の順序はこちらで決めてよろしいでしょうか。",
        reading: "ほかのきのうのじゅんじょはこちらできめてよろしいでしょうか。",
        vietnamese: "Còn lại tự xếp ạ?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "ええ、ただし納期の変更は私に相談してください。",
        reading: "ええ、ただしのうきのへんこうはわたしにそうだんしてください。",
        vietnamese: "Đổi hạn phải hỏi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "その条件で午前中の作業計画を組み直します。",
        reading: "そのじょうけんでごぜんちゅうのさぎょうけいかくをくみなおします。",
        vietnamese: "Sẽ xếp lại ca sáng."
      }
    ],
    vocabulary: {
      前提条件: {
        collocationJa: "前提条件を確認する／前提条件を満たす／交渉の前提条件",
        collocationVi: "xác minh",
        exampleJa: "夜間の作業を認めない場合は試算の前提条件が変わる。",
        exampleVi: "đổi giả định"
      },
      制約: {
        collocationJa: "制約を受ける／時間の制約がある／制約を取り除く",
        collocationVi: "bị hạn chế",
        exampleJa: "勤務時間の制約を守りながら工程を組み直した。",
        exampleVi: "giữ giờ làm"
      },
      優先度: {
        collocationJa: "優先度を上げる／優先度を付ける／優先度の高い案件",
        collocationVi: "ưu tiên",
        exampleJa: "夜間にしかできない作業の優先度を見直した。",
        exampleVi: "rà việc đêm"
      },
      品質基準: {
        collocationJa: "品質基準を満たす／品質基準を維持する／品質基準に適合する",
        collocationVi: "đạt chuẩn",
        exampleJa: "交代時に品質基準の解釈の違いが判明した。",
        exampleVi: "hiểu khác nhau"
      },
      追加要員: {
        collocationJa: "追加要員を確保する／追加要員を投入する／追加要員の派遣を求める",
        collocationVi: "bổ sung người",
        exampleJa: "夜勤の追加要員を確保できず昼間に作業を移した。",
        exampleVi: "đổi sang ngày"
      },
      対象範囲: {
        collocationJa: "対象範囲を絞る／対象範囲を限定する／調査の対象範囲に含める",
        collocationVi: "thu hẹp",
        exampleJa: "夜の点検は入口だけに対象範囲を絞った。",
        exampleVi: "chỉ lối vào"
      }
    },
    grammar: {
      "～を前提とすると": {
        structureJa:
          "名詞＋を前提とすると。動詞を使う場合は「予定どおりに納めることを前提とすると」のように「こと」で名詞化する。見積もりの根拠となる条件を先に置き、その条件が成立した場合に限って言える結論を後に続ける。相手とまだ合意していない条件なら、先に「この前提でよろしいでしょうか」と尋ねると、仮定が決定事項として伝わるのを防げる。",
        contrastJa:
          "昼間の検査を前提とすると、応援が必要です。（条件を置いた試算）／昼間の検査が決まりましたので、応援を依頼します。（確定した事実に基づく行動）",
        contrastVi: "giả định hay đã chốt",
        pitfallVi: "Đừng bỏ こと sau động từ"
      },
      "～ざるを得ません": {
        structureJa:
          "動詞のない形から「ない」を取り、「ざるを得ません」を付ける。「する」は「せざるを得ません」、「来る」は「来ざるを得ません」となり、後者の読みは「こざるをえません」。別の手段を探したものの、外からの制約によって不本意な選択をすることを示す。上司への報告では、先に制約を述べ、何を変えればその選択を避けられるかも補うと交渉の余地が生まれる。",
        contrastJa:
          "昼間の検査には日程を変えざるを得ません。（他に手段がない）／昼間の検査に向けて日程を変えたいと考えています。（自分の希望を述べる）",
        contrastVi: "buộc hay muốn",
        pitfallVi: "する chuyển thành せざる"
      }
    },
    productionTasks: [
      {
        promptJa:
          "休日に工事ができなくなりました。安全を守るために必要な人手と優先箇所を提案してください",
        promptVi: "Chốt điều kiện",
        modelJa:
          "安全基準を守るには平日の追加要員が必要です。まず避難口の工事を優先してはいかがでしょうか。",
        modelVi: "thêm người, ưu tiên lối thoát"
      },
      {
        promptJa: "研修を半日に短縮するよう言われました。内容の制限と自分の裁量を確認してください",
        promptVi: "Chốt điều kiện",
        modelJa:
          "半日では実習に絞らざるを得ません。講義を別の日に移す権限が私にあるかご指示ください。",
        modelVi: "hỏi quyền dời lịch"
      }
    ]
  },
  "j2-w02-checkpoint": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "お客様が試験に立ち会いたいそうです。",
        reading: "おきゃくさまがしけんにたちあいたいそうです。",
        vietnamese: "Khách muốn dự thử."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "納期を一週間ほど早めるお話に変更はありませんか。",
        reading: "のうきをいっしゅうかんほどはやめるおはなしにへんこうはありませんか。",
        vietnamese: "Vẫn sớm một tuần ạ?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "ええ、金曜日しか来られないそうです。",
        reading: "ええ、きんようびしかきられないそうです。",
        vietnamese: "Chỉ đến thứ sáu."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "検査をすべて行うとなると、実演の時間を短くせざるを得ません。",
        reading: "けんさをすべておこなうとなると、じつえんのじかんをみじかくせざるをえません。",
        vietnamese: "Phải rút phần diễn thử."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "どの部分をお見せしますか。",
        reading: "どのぶぶんをおみせしますか。",
        vietnamese: "Cho xem gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "基本の操作を優先し、記録には応援を一人お願いしたいです。",
        reading: "きほんのそうさをゆうせんし、きろくにはおうえんをひとりおねがいしたいです。",
        vietnamese: "Thao tác chính, thêm người ghi."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "記録は私の部下に任せてください。",
        reading: "きろくはわたしのぶかにまかせてください。",
        vietnamese: "Để bên tôi ghi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "実演の内容は私の判断で変更してもよろしいでしょうか。",
        reading: "じつえんのないようはわたしのはんだんでへんこうしてもよろしいでしょうか。",
        vietnamese: "Tôi được đổi nội dung chứ?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "お客様の同意があれば問題ありません。",
        reading: "おきゃくさまのどういがあればもんだいありません。",
        vietnamese: "Khách đồng ý là được."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、本日中に実演の範囲をお客様と確認いたします。",
        reading: "では、ほんじつじゅうにじつえんのはんいをおきゃくさまとかくにんいたします。",
        vietnamese: "Hôm nay chốt với khách."
      }
    ],
    vocabulary: {
      前提条件: {
        collocationJa: "前提条件を確認する／前提条件を満たす／交渉の前提条件",
        collocationVi: "xác minh",
        exampleJa: "顧客の立ち会いが納品の前提条件に加わった。",
        exampleVi: "thêm khách dự"
      },
      制約: {
        collocationJa: "制約を受ける／時間の制約がある／制約を取り除く",
        collocationVi: "bị hạn chế",
        exampleJa: "立ち会える日が限られ、日程に制約が生じた。",
        exampleVi: "ít ngày trống"
      },
      優先度: {
        collocationJa: "優先度を上げる／優先度を付ける／優先度の高い案件",
        collocationVi: "ưu tiên",
        exampleJa: "顧客の希望で実演の優先度が上がった。",
        exampleVi: "ưu tiên minh họa"
      },
      品質基準: {
        collocationJa: "品質基準を満たす／品質基準を維持する／品質基準に適合する",
        collocationVi: "đạt chuẩn",
        exampleJa: "顧客と合意した品質基準を試験票に記した。",
        exampleVi: "ghi phiếu thử"
      },
      追加要員: {
        collocationJa: "追加要員を確保する／追加要員を投入する／追加要員の派遣を求める",
        collocationVi: "bổ sung người",
        exampleJa: "実演の準備に追加要員を一人充てた。",
        exampleVi: "thêm một người"
      },
      対象範囲: {
        collocationJa: "対象範囲を絞る／対象範囲を限定する／調査の対象範囲に含める",
        collocationVi: "thu hẹp",
        exampleJa: "実演の対象範囲を事前に顧客と調整した。",
        exampleVi: "bàn với khách"
      }
    },
    grammar: {
      "～を前提とすると": {
        structureJa:
          "名詞＋を前提とすると。動詞を使う場合は「予定どおりに納めることを前提とすると」のように「こと」で名詞化する。見積もりの根拠となる条件を先に置き、その条件が成立した場合に限って言える結論を後に続ける。相手とまだ合意していない条件なら、先に「この前提でよろしいでしょうか」と尋ねると、仮定が決定事項として伝わるのを防げる。",
        contrastJa:
          "顧客の立ち会いを前提とすると、応援が必要です。（条件を置いた試算）／顧客の立ち会いが決まりましたので、応援を依頼します。（確定した事実に基づく行動）",
        contrastVi: "giả định hay đã chốt",
        pitfallVi: "Đừng bỏ こと sau động từ"
      },
      "～ざるを得ません": {
        structureJa:
          "動詞のない形から「ない」を取り、「ざるを得ません」を付ける。「する」は「せざるを得ません」、「来る」は「来ざるを得ません」となり、後者の読みは「こざるをえません」。別の手段を探したものの、外からの制約によって不本意な選択をすることを示す。上司への報告では、先に制約を述べ、何を変えればその選択を避けられるかも補うと交渉の余地が生まれる。",
        contrastJa:
          "顧客の立ち会いには日程を変えざるを得ません。（他に手段がない）／顧客の立ち会いに向けて日程を変えたいと考えています。（自分の希望を述べる）",
        contrastVi: "buộc hay muốn",
        pitfallVi: "する chuyển thành せざる"
      }
    },
    productionTasks: [
      {
        promptJa:
          "店舗の開店が早まります。安全を守りながら何を優先し誰の応援を求めるか述べてください",
        promptVi: "Điều phối",
        modelJa:
          "安全点検をすべて行う前提で、売り場の整備を優先します。倉庫から一人応援をお願いできますか。",
        modelVi: "ưu tiên quầy"
      },
      {
        promptJa: "説明会に通訳が必要になりました。時間に合わせて内容を絞り、許可を求めてください",
        promptVi: "Điều phối",
        modelJa:
          "通訳の時間を考えると実演に絞らざるを得ません。質疑を後日に回してもよろしいでしょうか。",
        modelVi: "xin dời hỏi đáp"
      }
    ]
  }
};
