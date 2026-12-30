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
        vietnamese: "Tôi muốn giao sớm chừng một tuần."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "品質基準を維持する前提でよろしいでしょうか。",
        reading: "ひんしつきじゅんをいじするぜんていでよろしいでしょうか。",
        vietnamese: "Vẫn giữ chuẩn chất lượng chứ ạ?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "ええ、検査は省かないでください。",
        reading: "ええ、けんさははぶかないでください。",
        vietnamese: "Ừ, đừng bỏ khâu kiểm."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "全項目を確認するには三日は必要です。",
        reading: "ぜんこうもくをかくにんするにはみっかはひつようです。",
        vietnamese: "Kiểm đủ mục cần ít nhất ba ngày."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "準備だけでも先にできませんか。",
        reading: "じゅんびだけでもさきにできませんか。",
        vietnamese: "Chuẩn bị trước được không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "図面があれば、検査の準備はできます。",
        reading: "ずめんがあれば、けんさのじゅんびはできます。",
        vietnamese: "Có bản vẽ là được ạ."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "今日の午後にはお渡しできますよ。",
        reading: "きょうのごごにはおわたしできますよ。",
        vietnamese: "Chiều nay tôi đưa được."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、準備と製造を並行して進めます。",
        reading: "では、じゅんびとせいぞうをへいこうしてすすめます。",
        vietnamese: "Vậy vừa chuẩn bị vừa sản xuất."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "それで一週間も短くなりますか。",
        reading: "それでいっしゅうかんもみじかくなりますか。",
        vietnamese: "Thế có rút được cả tuần?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "短縮できる日数を確認してからお答えします。",
        reading: "たんしゅくできるにっすうをかくにんしてからおこたえします。",
        vietnamese: "Tôi tính số ngày rồi trả lời."
      }
    ],
    vocabulary: {
      前提条件: {
        collocationJa: "前提条件を確認する／前提条件を満たす／交渉の前提条件",
        collocationVi: "soát / đạt / tiền đề đàm phán",
        exampleJa: "全項目の検査を見積もりの前提条件とした。",
        exampleVi: "kiểm đủ"
      },
      制約: {
        collocationJa: "制約を受ける／時間の制約がある／制約を取り除く",
        collocationVi: "bị bó / kẹt giờ / gỡ ràng buộc",
        exampleJa: "検査室には利用時間の制約がある。",
        exampleVi: "giới hạn giờ"
      },
      優先度: {
        collocationJa: "優先度を上げる／優先度を付ける／優先度の高い案件",
        collocationVi: "nâng / đặt / việc ưu tiên cao",
        exampleJa: "安全に関わる試験の優先度を上げた。",
        exampleVi: "kiểm an toàn"
      },
      品質基準: {
        collocationJa: "品質基準を満たす／品質基準を維持する／品質基準に適合する",
        collocationVi: "đạt / giữ / hợp chuẩn",
        exampleJa: "出荷前に全製品が品質基準を満たすかを調べた。",
        exampleVi: "kiểm trước giao"
      },
      追加要員: {
        collocationJa: "追加要員を確保する／追加要員を投入する／追加要員の派遣を求める",
        collocationVi: "lo / đưa / xin thêm người",
        exampleJa: "検査の経験がある追加要員を探している。",
        exampleVi: "cần kinh nghiệm"
      },
      対象範囲: {
        collocationJa: "対象範囲を絞る／対象範囲を限定する／調査の対象範囲に含める",
        collocationVi: "thu hẹp / giới hạn / đưa vào khảo sát",
        exampleJa: "検査の対象範囲を図面に色で示した。",
        exampleVi: "tô màu"
      }
    },
    grammar: {
      "～を前提とすると": {
        structureJa:
          "名詞には直接「を前提とすると」を付け、動詞なら「検査を省かないことを前提とすると」のように「こと」で名詞にする。先に条件を固定し、その条件の下でだけ言える計算や結論を後に続ける。相手がまだ認めていない条件なら、「この前提でよろしいでしょうか」と確かめてから使うと安全である。例：図面が今日届くことを前提とすると、明日から準備を始められる。",
        contrastJa:
          "全項目の検査を前提とすると、三日は必要です。（条件を置いた見積もり）／全項目を検査したので、三日かかりました。（済んだことの報告）",
        contrastVi: "giả định / đã xong",
        pitfallVi: "Động từ thêm こと"
      },
      "～ざるを得ません": {
        structureJa:
          "動詞のナイ形から「ない」を取り、「ざるを得ません」を付ける。「絞る」は「絞らざるを得ません」、「する」は例外で「せざるを得ません」となる。望んではいないが、条件から考えてほかに道がないという判断を表す。先に制約を述べておくと、わがままではなく結論として聞いてもらえる。例：人手が足りないため、検査の一部を外部に頼まざるを得ません。",
        contrastJa:
          "検査を省けない以上、納期は動かさざるを得ません。（避けられない結論）／余裕を持ちたいので、納期を動かしたいです。（自分の希望）",
        contrastVi: "bắt buộc / mong muốn",
        pitfallVi: "する thành せざる"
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
        reading: "けんさくもりれきのひょうじもこんげつちゅうにおねがいします。",
        vietnamese: "Tìm kiếm và lịch sử, xong tháng này nhé."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "現行要員では範囲を絞らざるを得ません。",
        reading: "げんこうよういんでははんいをしぼらざるをえません。",
        vietnamese: "Nhân lực này buộc phải thu hẹp phạm vi."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "利用者がいちばん困るのは何ですか。",
        reading: "りようしゃがいちばんこまるのはなんですか。",
        vietnamese: "Người dùng khổ nhất vì gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "商品を検索できないと、注文を受けられません。",
        reading: "しょうひんをけんさくできないと、ちゅうもんをうけられません。",
        vietnamese: "Không tìm được hàng thì không nhận được đơn."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "履歴は今の画面で見られますね。",
        reading: "りれきはいまのがめんでみられますね。",
        vietnamese: "Lịch sử xem ở màn cũ được nhỉ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、来月までは利用できます。",
        reading: "はい、らいげつまではりようできます。",
        vietnamese: "Vâng, đến hết tháng sau."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、今回は検索だけにしましょう。",
        reading: "では、こんかいはけんさくだけにしましょう。",
        vietnamese: "Vậy lần này chỉ làm tìm kiếm."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "履歴の表示は次の更新に回します。",
        reading: "りれきのひょうじはつぎのこうしんにまわします。",
        vietnamese: "Lịch sử dời sang bản cập nhật tới."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "その間の手順は伝えておいてください。",
        reading: "そのあいだのてじゅんはつたえておいてください。",
        vietnamese: "Nhớ báo cách làm lúc chờ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "旧画面の開き方を案内に加えます。",
        reading: "きゅうがめんのひらきかたをあんないにくわえます。",
        vietnamese: "Tôi thêm cách mở màn cũ vào hướng dẫn."
      }
    ],
    vocabulary: {
      前提条件: {
        collocationJa: "前提条件を確認する／前提条件を満たす／交渉の前提条件",
        collocationVi: "soát / đạt / tiền đề đàm phán",
        exampleJa: "検索機能を残すことが合意の前提条件だった。",
        exampleVi: "giữ tìm kiếm"
      },
      制約: {
        collocationJa: "制約を受ける／時間の制約がある／制約を取り除く",
        collocationVi: "bị bó / kẹt giờ / gỡ ràng buộc",
        exampleJa: "容量の制約から画像の保存を見送った。",
        exampleVi: "thiếu bộ nhớ"
      },
      優先度: {
        collocationJa: "優先度を上げる／優先度を付ける／優先度の高い案件",
        collocationVi: "nâng / đặt / việc ưu tiên cao",
        exampleJa: "利用頻度を基に検索機能の優先度を決めた。",
        exampleVi: "xét tần suất"
      },
      品質基準: {
        collocationJa: "品質基準を満たす／品質基準を維持する／品質基準に適合する",
        collocationVi: "đạt / giữ / hợp chuẩn",
        exampleJa: "対象を減らしても品質基準は変えなかった。",
        exampleVi: "giữ chuẩn"
      },
      追加要員: {
        collocationJa: "追加要員を確保する／追加要員を投入する／追加要員の派遣を求める",
        collocationVi: "lo / đưa / xin thêm người",
        exampleJa: "追加要員がいなくても検索だけなら完成できる。",
        exampleVi: "đủ làm tìm kiếm"
      },
      対象範囲: {
        collocationJa: "対象範囲を絞る／対象範囲を限定する／調査の対象範囲に含める",
        collocationVi: "thu hẹp / giới hạn / đưa vào khảo sát",
        exampleJa: "初回の対象範囲から履歴の表示を外した。",
        exampleVi: "bỏ lịch sử"
      }
    },
    grammar: {
      "～を前提とすると": {
        structureJa:
          "「とすると」は「仮にそうだと考えれば」という意味で、まだ決まっていないことにも使える。「前提」を加えると、話し合いの土台としてその条件を固定する意味が強くなる。人数を増やせないなら、「今の人数を前提とすると」と先に言えば、相手は人数以外の条件を動かそうと考えてくれる。例：来月まで旧画面が使えることを前提とすると、履歴の表示は急がなくてよい。",
        contrastJa:
          "今の人数を前提とすると、公開できるのは検索だけです。（土台を固定する）／一人増えるとすると、履歴の表示も間に合います。（仮に考えてみる）",
        contrastVi: "cố định / thử giả sử",
        pitfallVi: "前提 là điều không đổi"
      },
      "～ざるを得ません": {
        structureJa:
          "似た表現の「しかありません」は、残った方法が一つだけだと率直に言う形で、会話にも向く。「ざるを得ません」はより硬く、望まない選択を理屈で受け入れる響きがある。部門長に範囲の縮小を伝えるなら、理由と一緒に「絞らざるを得ません」と述べるほうが、投げやりに聞こえない。例：予算が限られているので、開発の対象を注文に関わる機能に絞らざるを得ません。",
        contrastJa:
          "今の人数では範囲を絞らざるを得ません。（理由から導く報告）／もう範囲を絞るしかありません。（追い込まれた率直な言い方）",
        contrastVi: "lập luận / nói thẳng",
        pitfallVi: "Không dùng cho việc thích"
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
        vietnamese: "Kiểm tra trễ là do thiếu người?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい。追加要員の投入は可能でしょうか。",
        reading: "はい。ついかよういんのとうにゅうはかのうでしょうか。",
        vietnamese: "Vâng. Bổ sung người được không ạ?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "何人いれば間に合いますか。",
        reading: "なんにんいればまにあいますか。",
        vietnamese: "Có mấy người thì kịp?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "記録を担当する人が一人いれば十分です。",
        reading: "きろくをたんとうするひとがひとりいればじゅうぶんです。",
        vietnamese: "Thêm một người ghi chép là đủ."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "経験のない人でも大丈夫ですか。",
        reading: "けいけんのないひとでもだいじょうぶですか。",
        vietnamese: "Chưa có kinh nghiệm được chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "入力の手順はこちらで説明いたします。",
        reading: "にゅうりょくのてじゅんはこちらでせつめいいたします。",
        vietnamese: "Cách nhập thì bên tôi chỉ."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、明日から総務に応援を頼みましょう。",
        reading: "では、あしたからそうむにおうえんをたのみましょう。",
        vietnamese: "Vậy từ mai nhờ tổng vụ hỗ trợ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "午前中だけでも助かります。",
        reading: "ごぜんちゅうだけでもたすかります。",
        vietnamese: "Chỉ buổi sáng cũng đỡ ạ."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "端末は用意してありますか。",
        reading: "たんまつはよういしてありますか。",
        vietnamese: "Có sẵn máy nhập chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、予備の端末を一台、確保しました。",
        reading: "はい、よびのたんまつをいちだい、かくほしました。",
        vietnamese: "Có, đã giữ một máy dự phòng."
      }
    ],
    vocabulary: {
      前提条件: {
        collocationJa: "前提条件を確認する／前提条件を満たす／交渉の前提条件",
        collocationVi: "soát / đạt / tiền đề đàm phán",
        exampleJa: "応援を受けるための前提条件は手順書の完成だ。",
        exampleVi: "cần hướng dẫn"
      },
      制約: {
        collocationJa: "制約を受ける／時間の制約がある／制約を取り除く",
        collocationVi: "bị bó / kẹt giờ / gỡ ràng buộc",
        exampleJa: "入館の制約で応援の社員が到着しても作業に入れない。",
        exampleVi: "hạn chế ra vào"
      },
      優先度: {
        collocationJa: "優先度を上げる／優先度を付ける／優先度の高い案件",
        collocationVi: "nâng / đặt / việc ưu tiên cao",
        exampleJa: "応援の社員には優先度の高い作業から教えた。",
        exampleVi: "dạy việc gấp"
      },
      品質基準: {
        collocationJa: "品質基準を満たす／品質基準を維持する／品質基準に適合する",
        collocationVi: "đạt / giữ / hợp chuẩn",
        exampleJa: "応援の社員にも同じ品質基準で判定してもらった。",
        exampleVi: "cùng chuẩn"
      },
      追加要員: {
        collocationJa: "追加要員を確保する／追加要員を投入する／追加要員の派遣を求める",
        collocationVi: "lo / đưa / xin thêm người",
        exampleJa: "追加要員の到着までに端末を用意した。",
        exampleVi: "chuẩn bị máy"
      },
      対象範囲: {
        collocationJa: "対象範囲を絞る／対象範囲を限定する／調査の対象範囲に含める",
        collocationVi: "thu hẹp / giới hạn / đưa vào khảo sát",
        exampleJa: "応援を頼む作業の対象範囲を明記した。",
        exampleVi: "ghi phần hỗ trợ"
      }
    },
    grammar: {
      "～を前提とすると": {
        structureJa:
          "計算の土台を示すこの形に対し、「を前提として」や「を前提に」は、後ろに依頼や計画などの行動を続けるときに使う。「応援が一人来ることを前提に予定を組む」なら、来る見込みで準備を進めている。応援がまだ決まっていないのに前提にしてしまうと、来なかったときに計画全体が崩れる。例：総務の応援が午前中だけであることを前提とすると、記録は二日で終わる計算だ。",
        contrastJa:
          "応援が一人来ることを前提とすると、金曜日に終わります。（結論を計算する）／応援が一人来ることを前提に、予定を組みました。（それに基づいて動く）",
        contrastVi: "kết luận / kế hoạch",
        pitfallVi: "Chưa chắc thì hỏi trước"
      },
      "～ざるを得ません": {
        structureJa:
          "過去のことは「ざるを得ませんでした」と言い、その時点では避けられなかった事情を報告する。「人が足りず、検査を延ばさざるを得ませんでした」のように、先に理由を示すと事情が伝わりやすい。理由がないと言い訳に聞こえやすい。これから人を増やしてもらえるなら、まだ避けられるので使わない。例：端末が一台しかなく、入力は交代で行わざるを得ませんでした。",
        contrastJa:
          "人が足りず、検査を延ばさざるを得ませんでした。（避けられなかった結果）／応援があれば、検査を延ばさずに済みます。（まだ避けられる）",
        contrastVi: "đã buộc phải / vẫn tránh được",
        pitfallVi: "Nên nêu lý do trước"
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
        vietnamese: "Việc ra màn đặt hàng sớm ổn chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "必須機能を優先する認識で合っていますか。",
        reading: "ひっすきのうをゆうせんするにんしきであっていますか。",
        vietnamese: "Ưu tiên chức năng bắt buộc đúng không ạ?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "はい。注文と決済は外せません。",
        reading: "はい。ちゅうもんとけっさいははずせません。",
        vietnamese: "Ừ, phải có đặt hàng và thanh toán."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "取り消しの機能はいかがでしょうか。",
        reading: "とりけしのきのうはいかがでしょうか。",
        vietnamese: "Còn chức năng hủy đơn ạ?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "電話で受ける方法もありますね。",
        reading: "でんわでうけるほうほうもありますね。",
        vietnamese: "Có thể nhận qua điện thoại mà."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "ただ、夜は電話がつながりません。",
        reading: "ただ、よるはでんわがつながりません。",
        vietnamese: "Nhưng ban đêm không gọi được."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "それなら取り消しも必要ですね。",
        reading: "それならとりけしもひつようですね。",
        vietnamese: "Vậy cần cả chức năng hủy."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "代わりに、商品の写真を増やす作業を延期します。",
        reading: "かわりに、しょうひんのしゃしんをふやすさぎょうをえんきします。",
        vietnamese: "Đổi lại, tôi hoãn thêm ảnh sản phẩm."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "写真は今のままで構いませんよ。",
        reading: "しゃしんはいまのままでかまいませんよ。",
        vietnamese: "Ảnh để như cũ cũng được."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、その三つを先に試験します。",
        reading: "では、そのみっつをさきにしけんします。",
        vietnamese: "Vậy tôi thử trước ba phần đó."
      }
    ],
    vocabulary: {
      前提条件: {
        collocationJa: "前提条件を確認する／前提条件を満たす／交渉の前提条件",
        collocationVi: "soát / đạt / tiền đề đàm phán",
        exampleJa: "注文を確実に記録できることが公開の前提条件だ。",
        exampleVi: "ghi nhận đơn"
      },
      制約: {
        collocationJa: "制約を受ける／時間の制約がある／制約を取り除く",
        collocationVi: "bị bó / kẹt giờ / gỡ ràng buộc",
        exampleJa: "端末の制約で決済画面を二つに分けた。",
        exampleVi: "tách màn hình"
      },
      優先度: {
        collocationJa: "優先度を上げる／優先度を付ける／優先度の高い案件",
        collocationVi: "nâng / đặt / việc ưu tiên cao",
        exampleJa: "決済の不具合は表示のずれより優先度が高い。",
        exampleVi: "lỗi thanh toán"
      },
      品質基準: {
        collocationJa: "品質基準を満たす／品質基準を維持する／品質基準に適合する",
        collocationVi: "đạt / giữ / hợp chuẩn",
        exampleJa: "注文処理の速さを品質基準の一つに定めた。",
        exampleVi: "tốc độ xử lý"
      },
      追加要員: {
        collocationJa: "追加要員を確保する／追加要員を投入する／追加要員の派遣を求める",
        collocationVi: "lo / đưa / xin thêm người",
        exampleJa: "決済試験のため別の課に追加要員を要請した。",
        exampleVi: "xin người thử"
      },
      対象範囲: {
        collocationJa: "対象範囲を絞る／対象範囲を限定する／調査の対象範囲に含める",
        collocationVi: "thu hẹp / giới hạn / đưa vào khảo sát",
        exampleJa: "取消処理まで試験の対象範囲を広げた。",
        exampleVi: "thêm hủy đơn"
      }
    },
    grammar: {
      "～を前提とすると": {
        structureJa:
          "前提が一つ変わると結論も変わる。「電話で受けられることを前提とすると取り消し機能は不要だが、夜は電話がつながらない」のように、前提そのものが成り立つかを点検するのに役立つ。相手の結論を直接否定せず、土台の部分を一緒に見直せるので、部門長にも切り出しやすい。例：注文の半分が夜に入ることを前提とすると、取り消しの画面は欠かせない。",
        contrastJa:
          "電話で受けることを前提とすると、取り消し機能は後回しにできます。（前提の上の結論）／夜は電話がつながらないので、その前提が成り立ちません。（前提を疑う）",
        contrastVi: "kết luận / xét tiền đề",
        pitfallVi: "Bác tiền đề, không bác người"
      },
      "～ざるを得ません": {
        structureJa:
          "「なければなりません」は規則や義務を述べるだけだが、「ざるを得ません」には「本当は避けたい」という気持ちが残る。何かを守るために別のものをあきらめる場面に向く。必須の機能について「作らざるを得ません」と言うと、作りたくないように聞こえるので、「必ず作ります」と言うほうがよい。例：公開日を守るには、写真の差し替えを来月に回さざるを得ません。",
        contrastJa:
          "写真の追加は延期せざるを得ません。（残念だが避けられない）／決済の画面は必ず作らなければなりません。（守るべき必要）",
        contrastVi: "đành chịu / nghĩa vụ",
        pitfallVi: "Việc tích cực không dùng"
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
        vietnamese: "Đổi việc nhỏ, hiện trường tự quyết nhé?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "変更権限の範囲をご指示ください。",
        reading: "へんこうけんげんのはんいをごしじください。",
        vietnamese: "Xin chỉ rõ phạm vi quyền thay đổi."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "作業の順序は任せます。",
        reading: "さぎょうのじゅんじょはまかせます。",
        vietnamese: "Thứ tự việc thì tùy các bạn."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "検査の日を動かしてもよろしいですか。",
        reading: "けんさのひをうごかしてもよろしいですか。",
        vietnamese: "Dời ngày kiểm được không ạ?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "納品日に影響がなければ結構です。",
        reading: "のうひんびにえいきょうがなければけっこうです。",
        vietnamese: "Không ảnh hưởng ngày giao là được."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "費用が増える場合はどういたしましょうか。",
        reading: "ひようがふえるばあいはどういたしましょうか。",
        vietnamese: "Nếu tăng chi phí thì sao ạ?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "金額にかかわらず、事前に相談してください。",
        reading: "きんがくにかかわらず、じぜんにそうだんしてください。",
        vietnamese: "Bao nhiêu cũng phải hỏi trước."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、費用の変更は部長の承認を待ちます。",
        reading: "では、ひようのへんこうはぶちょうのしょうにんをまちます。",
        vietnamese: "Vậy tôi chờ trưởng phòng duyệt chi phí."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "その点は全員に伝えてくださいね。",
        reading: "そのてんはぜんいんにつたえてくださいね。",
        vietnamese: "Nhớ báo điểm đó cho mọi người."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "本日の打ち合わせで権限の範囲を共有します。",
        reading: "ほんじつのうちあわせでけんげんのはんいをきょうゆうします。",
        vietnamese: "Họp hôm nay tôi phổ biến phạm vi quyền."
      }
    ],
    vocabulary: {
      前提条件: {
        collocationJa: "前提条件を確認する／前提条件を満たす／交渉の前提条件",
        collocationVi: "soát / đạt / tiền đề đàm phán",
        exampleJa: "契約額を変えないという前提条件を書面に残した。",
        exampleVi: "giữ giá"
      },
      制約: {
        collocationJa: "制約を受ける／時間の制約がある／制約を取り除く",
        collocationVi: "bị bó / kẹt giờ / gỡ ràng buộc",
        exampleJa: "契約上の制約で一部の変更には署名が要る。",
        exampleVi: "cần ký"
      },
      優先度: {
        collocationJa: "優先度を上げる／優先度を付ける／優先度の高い案件",
        collocationVi: "nâng / đặt / việc ưu tiên cao",
        exampleJa: "変更の優先度と承認者を一覧にまとめた。",
        exampleVi: "lập bảng"
      },
      品質基準: {
        collocationJa: "品質基準を満たす／品質基準を維持する／品質基準に適合する",
        collocationVi: "đạt / giữ / hợp chuẩn",
        exampleJa: "現場だけでは品質基準の変更を決裁できない。",
        exampleVi: "cần cấp trên"
      },
      追加要員: {
        collocationJa: "追加要員を確保する／追加要員を投入する／追加要員の派遣を求める",
        collocationVi: "lo / đưa / xin thêm người",
        exampleJa: "追加要員の費用を誰が承認するか確認した。",
        exampleVi: "ai duyệt phí"
      },
      対象範囲: {
        collocationJa: "対象範囲を絞る／対象範囲を限定する／調査の対象範囲に含める",
        collocationVi: "thu hẹp / giới hạn / đưa vào khảo sát",
        exampleJa: "現場が変更できる項目の対象範囲を定めた。",
        exampleVi: "quy định quyền"
      }
    },
    grammar: {
      "～を前提とすると": {
        structureJa:
          "似た形の「に基づくと」は、すでにある記録や規則から結論を導くときに使う。「を前提とすると」は、話し合いのために置いた条件から考える。権限の範囲が指示書で決まっているなら前者、まだ仮の了解にすぎないなら後者を選ぶと、どこまで確かな話なのかが相手に伝わる。例：費用が変わらないことを前提とすると、作業の順序は自由に決められる。",
        contrastJa:
          "納品日を動かさないことを前提とすると、検査日は変えられます。（置いた条件から）／先月の指示書に基づくと、検査日は現場で変えられます。（ある文書から）",
        contrastVi: "giả định / văn bản",
        pitfallVi: "Có văn bản: に基づくと"
      },
      "～ざるを得ません": {
        structureJa:
          "主語は、判断を迫られている人になる。相手の行動について「部長は承認せざるを得ません」と言うと、逃げ道をふさぐように響き、失礼になりやすい。自分の側について「承認を待たざるを得ません」と述べ、判断は相手に残しておくのが、権限の範囲を守った言い方である。例：部長が不在なので、費用の変更は明日まで保留せざるを得ません。",
        contrastJa:
          "費用の変更は、承認を待たざるを得ません。（自分の側の制約）／費用の変更は、ご承認いただけますでしょうか。（相手への依頼）",
        contrastVi: "giới hạn mình / nhờ cấp trên",
        pitfallVi: "Không gán cho cấp trên"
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
        vietnamese: "Thêm ca đêm có sớm được một tuần?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "夜間は検査室が使えません。品質基準は今までどおりですね。",
        reading: "やかんはけんさしつがつかえません。ひんしつきじゅんはいままでどおりですね。",
        vietnamese: "Đêm không dùng được phòng kiểm. Chuẩn vẫn vậy ạ?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "もちろんです。午前中の人数を増やしましょうか。",
        reading: "もちろんです。ごぜんちゅうのにんずうをふやしましょうか。",
        vietnamese: "Tất nhiên. Tăng người buổi sáng nhé?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "経験のある方に応援をお願いできますか。",
        reading: "けいけんのあるかたにおうえんをおねがいできますか。",
        vietnamese: "Xin người có kinh nghiệm được không?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "一人なら手配できそうです。",
        reading: "ひとりならてはいできそうです。",
        vietnamese: "Một người thì chắc xếp được."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "それでも対象を限る必要があります。",
        reading: "それでもたいしょうをかぎるひつようがあります。",
        vietnamese: "Vẫn phải giới hạn phạm vi ạ."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、安全に関わる機能を先にお願いします。",
        reading: "では、あんぜんにかかわるきのうをさきにおねがいします。",
        vietnamese: "Vậy làm trước phần an toàn."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "ほかの機能の順序はこちらで決めてよろしいでしょうか。",
        reading: "ほかのきのうのじゅんじょはこちらできめてよろしいでしょうか。",
        vietnamese: "Thứ tự phần còn lại bên tôi quyết nhé?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "ええ、ただし納期の変更は私に相談してください。",
        reading: "ええ、ただしのうきのへんこうはわたしにそうだんしてください。",
        vietnamese: "Ừ, nhưng đổi hạn giao phải hỏi tôi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "その条件で午前中の作業計画を組み直します。",
        reading: "そのじょうけんでごぜんちゅうのさぎょうけいかくをくみなおします。",
        vietnamese: "Theo đó tôi xếp lại lịch buổi sáng."
      }
    ],
    vocabulary: {
      前提条件: {
        collocationJa: "前提条件を確認する／前提条件を満たす／交渉の前提条件",
        collocationVi: "soát / đạt / tiền đề đàm phán",
        exampleJa: "夜間の作業を認めない場合は試算の前提条件が変わる。",
        exampleVi: "đổi giả định"
      },
      制約: {
        collocationJa: "制約を受ける／時間の制約がある／制約を取り除く",
        collocationVi: "bị bó / kẹt giờ / gỡ ràng buộc",
        exampleJa: "勤務時間の制約を守りながら工程を組み直した。",
        exampleVi: "giữ giờ làm"
      },
      優先度: {
        collocationJa: "優先度を上げる／優先度を付ける／優先度の高い案件",
        collocationVi: "nâng / đặt / việc ưu tiên cao",
        exampleJa: "夜間にしかできない作業の優先度を見直した。",
        exampleVi: "rà việc đêm"
      },
      品質基準: {
        collocationJa: "品質基準を満たす／品質基準を維持する／品質基準に適合する",
        collocationVi: "đạt / giữ / hợp chuẩn",
        exampleJa: "交代時に品質基準の解釈の違いが判明した。",
        exampleVi: "hiểu khác nhau"
      },
      追加要員: {
        collocationJa: "追加要員を確保する／追加要員を投入する／追加要員の派遣を求める",
        collocationVi: "lo / đưa / xin thêm người",
        exampleJa: "夜勤の追加要員を確保できず昼間に作業を移した。",
        exampleVi: "đổi sang ngày"
      },
      対象範囲: {
        collocationJa: "対象範囲を絞る／対象範囲を限定する／調査の対象範囲に含める",
        collocationVi: "thu hẹp / giới hạn / đưa vào khảo sát",
        exampleJa: "夜の点検は入口だけに対象範囲を絞った。",
        exampleVi: "chỉ lối vào"
      }
    },
    grammar: {
      "～を前提とすると": {
        structureJa:
          "条件が二つ以上あるときは、「品質基準を維持し、夜間は検査しないことを前提とすると」のようにまとめて一つの前提にする。動かせない条件を全部並べてから結論を言えば、相手は残った条件の中から何を変えるかを選べる。条件を後から付け足すと、結論まで変わったように受け取られやすい。例：応援が一人で、作業は午前中だけという条件を前提とすると、対象を限る必要がある。",
        contrastJa:
          "基準の維持と午前中だけの作業を前提とすると、三日の短縮が限度です。（条件をまとめて示す）／三日の短縮が限度です。基準は下げられませんので。（後から理由を足す）",
        contrastVi: "điều kiện trước / sau",
        pitfallVi: "Nêu đủ rồi mới kết luận"
      },
      "～ざるを得ません": {
        structureJa:
          "避けられない範囲を狭く示すには、「だけは」「一部を」などを添える。「履歴の表示だけは延期せざるを得ません」と言えば、ほかの機能は予定どおりだと分かる。何を失い、何を守れるのかを一緒に伝えると、部門長は安心して判断できる。全体を否定するような言い方は避けたい。例：安全に関わる機能を先に仕上げるため、画面の改善は後に回さざるを得ません。",
        contrastJa:
          "履歴の表示だけは延期せざるを得ません。（影響を一部に限る）／公開を延期せざるを得ません。（全体が遅れる）",
        contrastVi: "một phần / toàn bộ",
        pitfallVi: "Nói rõ phần giữ được"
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
        vietnamese: "Khách muốn đến chứng kiến buổi thử."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "納期を一週間ほど早めるお話に変更はありませんか。",
        reading: "のうきをいっしゅうかんほどはやめるおはなしにへんこうはありませんか。",
        vietnamese: "Vẫn giao sớm chừng một tuần chứ ạ?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "ええ、金曜日しか来られないそうです。",
        reading: "ええ、きんようびしかこられないそうです。",
        vietnamese: "Vâng, họ chỉ đến được thứ sáu."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "検査をすべて行うとなると、実演の時間を短くせざるを得ません。",
        reading: "けんさをすべておこなうとなると、じつえんのじかんをみじかくせざるをえません。",
        vietnamese: "Kiểm đủ thì buộc phải rút ngắn trình diễn."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "どの部分をお見せしますか。",
        reading: "どのぶぶんをおみせしますか。",
        vietnamese: "Cho họ xem phần nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "基本の操作を優先し、記録には応援を一人お願いしたいです。",
        reading: "きほんのそうさをゆうせんし、きろくにはおうえんをひとりおねがいしたいです。",
        vietnamese: "Ưu tiên thao tác cơ bản, xin thêm một người ghi."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "記録は私の部下に任せてください。",
        reading: "きろくはわたしのぶかにまかせてください。",
        vietnamese: "Ghi chép giao người của tôi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "実演の内容は私の判断で変更してもよろしいでしょうか。",
        reading: "じつえんのないようはわたしのはんだんでへんこうしてもよろしいでしょうか。",
        vietnamese: "Tôi tự đổi nội dung diễn được không?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "お客様の同意があれば問題ありません。",
        reading: "おきゃくさまのどういがあればもんだいありません。",
        vietnamese: "Khách đồng ý thì không sao."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、本日中に実演の範囲をお客様と確認いたします。",
        reading: "では、ほんじつちゅうにじつえんのはんいをおきゃくさまとかくにんいたします。",
        vietnamese: "Hôm nay tôi chốt phạm vi với khách."
      }
    ],
    vocabulary: {
      前提条件: {
        collocationJa: "前提条件を確認する／前提条件を満たす／交渉の前提条件",
        collocationVi: "soát / đạt / tiền đề đàm phán",
        exampleJa: "顧客の立ち会いが納品の前提条件に加わった。",
        exampleVi: "thêm khách dự"
      },
      制約: {
        collocationJa: "制約を受ける／時間の制約がある／制約を取り除く",
        collocationVi: "bị bó / kẹt giờ / gỡ ràng buộc",
        exampleJa: "立ち会える日が限られ、日程に制約が生じた。",
        exampleVi: "ít ngày trống"
      },
      優先度: {
        collocationJa: "優先度を上げる／優先度を付ける／優先度の高い案件",
        collocationVi: "nâng / đặt / việc ưu tiên cao",
        exampleJa: "顧客の希望で実演の優先度が上がった。",
        exampleVi: "ưu tiên minh họa"
      },
      品質基準: {
        collocationJa: "品質基準を満たす／品質基準を維持する／品質基準に適合する",
        collocationVi: "đạt / giữ / hợp chuẩn",
        exampleJa: "顧客と合意した品質基準を試験票に記した。",
        exampleVi: "ghi phiếu thử"
      },
      追加要員: {
        collocationJa: "追加要員を確保する／追加要員を投入する／追加要員の派遣を求める",
        collocationVi: "lo / đưa / xin thêm người",
        exampleJa: "実演の準備に追加要員を一人充てた。",
        exampleVi: "thêm một người"
      },
      対象範囲: {
        collocationJa: "対象範囲を絞る／対象範囲を限定する／調査の対象範囲に含める",
        collocationVi: "thu hẹp / giới hạn / đưa vào khảo sát",
        exampleJa: "実演の対象範囲を事前に顧客と調整した。",
        exampleVi: "bàn với khách"
      }
    },
    grammar: {
      "～を前提とすると": {
        structureJa:
          "「となる」を使った「前提となる条件」は、結論を支える条件そのものを指す。「お客様の同意が前提となります」と言えば、同意がなければ話が進まないことを、命令せずに伝えられる。計算の話ではなく手続きの条件を示したいときは、この形のほうが分かりやすい。例：検査をすべて行うことを前提とすると、実演に使えるのは一時間ほどだ。",
        contrastJa:
          "金曜日の立ち会いを前提とすると、実演は短くなります。（条件から計算する）／内容の変更には、お客様の同意が前提となります。（満たすべき条件を示す）",
        contrastVi: "tính toán / điều kiện",
        pitfallVi: "となる: điều phải có"
      },
      "～ざるを得ません": {
        structureJa:
          "「わけにはいきません」は、立場や約束を考えると、してはいけないという判断を表す。それに対し「ざるを得ません」は、したくなくても、することになるという判断である。二つを組み合わせると、守るものと譲るものの両方を一度に説明できる。例：立ち会いが金曜日に限られるため、試験の順番を変えざるを得ません。",
        contrastJa:
          "検査を省くわけにはいきません。（守るもの）／そのため、実演は短くせざるを得ません。（譲るもの）",
        contrastVi: "không thể bỏ / đành rút",
        pitfallVi: "わけにはいかない: không được làm"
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
