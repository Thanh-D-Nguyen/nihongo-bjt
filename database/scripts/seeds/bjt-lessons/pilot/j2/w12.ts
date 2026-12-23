import type { PilotLesson } from "../index.js";

export const J2_W12: Readonly<Record<string, PilotLesson>> = {
  "j2-w12-l01": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "現地の販売店は予定どおりの発売を求めています。",
        reading: "げんちのはんばいてんはよていどおりのはつばいをもとめています。",
        vietnamese: "Đại lý muốn đúng lịch."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "法規確認が完了しない限り、発売すべきではありません。",
        reading: "ほうきかくにんがかんりょうしないかぎり、はつばいすべきではありません。",
        vietnamese: "Chưa rõ quy định, chưa bán."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "どの点が残っているのですか。",
        reading: "どのてんがのこっているのですか。",
        vietnamese: "Còn vướng gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "製品の表示が現地の基準に合うか、法務が確認中です。",
        reading: "せいひんのひょうじがげんちのきじゅんにあうか、ほうむがかくにんちゅうです。",
        vietnamese: "Pháp chế rà nhãn."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "表示だけなら後から直せませんか。",
        reading: "ひょうじだけならあとからなおせませんか。",
        vietnamese: "Sửa nhãn sau được chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "販売後の変更には回収のリスクが伴います。",
        reading: "はんばいごのへんこうにはかいしゅうのリスクがともないます。",
        vietnamese: "Có thể phải thu hồi."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、準備も止めますか。",
        reading: "では、じゅんびもとめますか。",
        vietnamese: "Dừng cả chuẩn bị?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "出荷は保留し、倉庫での確認だけ進めたいと考えています。",
        reading: "しゅっかはほりゅうし、そうこでのかくにんだけすすめたいとかんがえています。",
        vietnamese: "Giữ hàng, kiểm tại kho."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "販売店には何と伝えますか。",
        reading: "はんばいてんにはなんとつたえますか。",
        vietnamese: "Báo đại lý sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "確認が済むまで発売日は未定とお伝えします。",
        reading: "かくにんがすむまではつばいびはみていとおつたえします。",
        vietnamese: "Chưa chốt ngày bán."
      }
    ],
    vocabulary: {
      法規制: {
        collocationJa: "法規制に適合する／法規制を順守する／法規制の対象となる",
        collocationVi: "đúng quy định",
        exampleJa: "現地の法規制に合わせて表示を変えた。",
        exampleVi: "đổi nhãn"
      },
      コスト超過: {
        collocationJa: "コスト超過を抑える／コスト超過を招く／コスト超過の要因を分析する",
        collocationVi: "hạn chế vượt chi",
        exampleJa: "表示の変更によるコスト超過を見積もった。",
        exampleVi: "tính phí nhãn"
      },
      市場機会: {
        collocationJa: "市場機会を逃す／市場機会を捉える／新たな市場機会を探る",
        collocationVi: "lỡ cơ hội",
        exampleJa: "表示の確認が遅れると市場機会を逃しかねない。",
        exampleVi: "nguy cơ lỡ"
      },
      回収リスク: {
        collocationJa: "回収リスクを評価する／回収リスクを低減する／回収リスクを伴う",
        collocationVi: "xét thu hồi",
        exampleJa: "表示の不備にも回収リスクがある。",
        exampleVi: "nhãn sai"
      },
      判断基準: {
        collocationJa: "判断基準を設ける／判断基準を満たす／判断基準に照らして検討する",
        collocationVi: "đặt tiêu chí",
        exampleJa: "販売を停止する判断基準を明示した。",
        exampleVi: "nêu lúc dừng"
      },
      条件付き承認: {
        collocationJa: "条件付き承認を得る／条件付き承認を求める／条件付き承認の期限を定める",
        collocationVi: "duyệt có điều kiện",
        exampleJa: "条件付き承認の対象は準備作業だけだ。",
        exampleVi: "chỉ chuẩn bị"
      }
    },
    grammar: {
      "～を総合的に勘案すると": {
        structureJa:
          "性質の違う複数の判断材料を並べた名詞句＋を総合的に勘案すると、推奨する結論。費用、時間、品質のように単純には足し合わせられない要素を比較し、全体としてどう判断するかを述べる改まった表現。会議では判断材料を具体的に列挙し、結論の後に決め手になった点を補う。どれほど利益が大きくても満たすべき条件がある場合、その条件を選択肢の比較に入る前に明示しておく。文を途中で切って「勘案し、延期を推奨します」と述べる形もある。",
        contrastJa:
          "表示の確認の費用と効果を総合的に勘案すると、実施が妥当です。（複数の観点から評価）／表示の確認の費用だけを見ると、見送りが妥当です。（一つの観点に限定）",
        contrastVi: "tổng hợp hay riêng lẻ",
        pitfallVi: "Nêu rõ yếu tố trước を"
      },
      "～ない限り、～すべきではありません": {
        structureJa:
          "動詞のナイ形＋限り、動詞の辞書形＋べきではありません。「する」には「するべきではありません」と「すべきではありません」の二つの形がある。前半で満たす必要がある条件を示し、その条件が欠けた状態で進めることに強く反対する。条件を満たした後に必ず実行するという意味までは含まない。相手の提案を退ける際は、誰がいつ何を確認すれば再検討できるかを添えて、次の判断につなげる。",
        contrastJa:
          "表示の確認が終わらない限り、次に進むべきではありません。（必要な条件を示す）／表示の確認が終わり次第、次に進みます。（終了後の行動を約束する）",
        contrastVi: "điều kiện hay lịch",
        pitfallVi: "Đủ điều kiện chưa chắc thực hiện"
      }
    },
    productionTasks: [
      {
        promptJa:
          "海外で使う説明書の現地語版が未確認です。印刷だけ先に進めたいという意見に対し、必要な条件と確認者を示してください",
        promptVi: "Đặt điều kiện",
        modelJa:
          "現地の担当者による内容の確認が完了しない限り、印刷すべきではありません。誤りがあれば全数の刷り直しになります。",
        modelVi: "chờ kiểm bản dịch"
      },
      {
        promptJa:
          "新しい販路での取り扱いを求められました。契約の対象地域が未確認なので、営業に何を待つべきか伝えてください",
        promptVi: "Đặt điều kiện",
        modelJa:
          "契約の対象にその地域が含まれると確認できない限り、注文を受けるべきではありません。法務に照会いたします。",
        modelVi: "chờ rõ khu vực"
      }
    ]
  },
  "j2-w12-l02": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "品質の問題でどれほど時間が必要ですか。",
        reading: "ひんしつのもんだいでどれほどじかんがひつようですか。",
        vietnamese: "Cần bao lâu xét chất lượng?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "品質懸念は追加試験で三日以内に判定できます。",
        reading: "ひんしつけねんはついかしけんでみっかいないにはんていできます。",
        vietnamese: "Thử trong ba ngày."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "何を試すのですか。",
        reading: "なにをためすのですか。",
        vietnamese: "Thử gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "高い温度で機械が止まらないか確認します。",
        reading: "たかいおんどできかいがとまらないかかくにんします。",
        vietnamese: "Xem máy có dừng khi nóng."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "三日で改善までできますか。",
        reading: "みっかでかいぜんまでできますか。",
        vietnamese: "Ba ngày sửa xong?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "三日でわかるのは合格かどうかです。",
        reading: "みっかでわかるのはごうかくかどうかです。",
        vietnamese: "Chỉ biết đạt hay không."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "合格しなければどうしますか。",
        reading: "ごうかくしなければどうしますか。",
        vietnamese: "Không đạt thì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "発売を見送り、原因の調査に入ります。",
        reading: "はつばいをみおくり、げんいんのちょうさにはいります。",
        vietnamese: "Hoãn để điều tra."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "結果は誰が認めるのですか。",
        reading: "けっかはだれがみとめるのですか。",
        vietnamese: "Ai xác nhận?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "品質保証の責任者が試験の記録を確認して署名します。",
        reading: "ひんしつほしょうのせきにんしゃがしけんのきろくをかくにんしてしょめいします。",
        vietnamese: "QA ký biên bản."
      }
    ],
    vocabulary: {
      法規制: {
        collocationJa: "法規制に適合する／法規制を順守する／法規制の対象となる",
        collocationVi: "đúng quy định",
        exampleJa: "追加試験の項目を法規制と照合した。",
        exampleVi: "rà mục thử"
      },
      コスト超過: {
        collocationJa: "コスト超過を抑える／コスト超過を招く／コスト超過の要因を分析する",
        collocationVi: "hạn chế vượt chi",
        exampleJa: "試験をまとめてコスト超過を抑えた。",
        exampleVi: "gộp thử"
      },
      市場機会: {
        collocationJa: "市場機会を逃す／市場機会を捉える／新たな市場機会を探る",
        collocationVi: "lỡ cơ hội",
        exampleJa: "試験期間を短くして市場機会を確保した。",
        exampleVi: "rút thử nghiệm"
      },
      回収リスク: {
        collocationJa: "回収リスクを評価する／回収リスクを低減する／回収リスクを伴う",
        collocationVi: "xét thu hồi",
        exampleJa: "追加試験で回収リスクを評価した。",
        exampleVi: "thử thêm"
      },
      判断基準: {
        collocationJa: "判断基準を設ける／判断基準を満たす／判断基準に照らして検討する",
        collocationVi: "đặt tiêu chí",
        exampleJa: "試験前に判断基準を固定した。",
        exampleVi: "chốt trước thử"
      },
      条件付き承認: {
        collocationJa: "条件付き承認を得る／条件付き承認を求める／条件付き承認の期限を定める",
        collocationVi: "duyệt có điều kiện",
        exampleJa: "試験を前提に条件付き承認を得た。",
        exampleVi: "cần kiểm thử"
      }
    },
    grammar: {
      "～を総合的に勘案すると": {
        structureJa:
          "性質の違う複数の判断材料を並べた名詞句＋を総合的に勘案すると、推奨する結論。費用、時間、品質のように単純には足し合わせられない要素を比較し、全体としてどう判断するかを述べる改まった表現。会議では判断材料を具体的に列挙し、結論の後に決め手になった点を補う。どれほど利益が大きくても満たすべき条件がある場合、その条件を選択肢の比較に入る前に明示しておく。文を途中で切って「勘案し、延期を推奨します」と述べる形もある。",
        contrastJa:
          "追加試験の費用と効果を総合的に勘案すると、実施が妥当です。（複数の観点から評価）／追加試験の費用だけを見ると、見送りが妥当です。（一つの観点に限定）",
        contrastVi: "tổng hợp hay riêng lẻ",
        pitfallVi: "Nêu rõ yếu tố trước を"
      },
      "～ない限り、～すべきではありません": {
        structureJa:
          "動詞のナイ形＋限り、動詞の辞書形＋べきではありません。「する」には「するべきではありません」と「すべきではありません」の二つの形がある。前半で満たす必要がある条件を示し、その条件が欠けた状態で進めることに強く反対する。条件を満たした後に必ず実行するという意味までは含まない。相手の提案を退ける際は、誰がいつ何を確認すれば再検討できるかを添えて、次の判断につなげる。",
        contrastJa:
          "追加試験が終わらない限り、次に進むべきではありません。（必要な条件を示す）／追加試験が終わり次第、次に進みます。（終了後の行動を約束する）",
        contrastVi: "điều kiện hay lịch",
        pitfallVi: "Đủ điều kiện chưa chắc thực hiện"
      }
    },
    productionTasks: [
      {
        promptJa:
          "輸送中の振動に耐えられるか、梱包担当者が心配しています。判定までの日数と、不合格の場合の扱いを述べてください",
        promptVi: "Hẹn đánh giá",
        modelJa:
          "梱包の強度は追加試験で二日以内に判定できます。不合格なら梱包材を見直し、再度試験を行います。",
        modelVi: "hai ngày"
      },
      {
        promptJa:
          "新しい端末の電池について発売担当者から質問がありました。確認できる期限と修正の期限を区別してください",
        promptVi: "Hẹn đánh giá",
        modelJa:
          "電池の持続時間は追加試験で三日以内に判定できます。改良に必要な期間は結果を確認してからお伝えします。",
        modelVi: "chưa hẹn sửa"
      }
    ]
  },
  "j2-w12-l03": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "発売を一週間ほど遅らせた場合、何を失いますか。",
        reading: "はつばいをいっしゅうかんほどおくらせたばあい、なにをうしないますか。",
        vietnamese: "Hoãn tuần mất gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一週間延期した場合の機会損失を試算しました。",
        reading: "いっしゅうかんえんきしたばあいのきかいそんしつをしさんしました。",
        vietnamese: "Đã tính cơ hội mất."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "予約の注文もすべて失う計算ですか。",
        reading: "よやくのちゅうもんもすべてうしなうけいさんですか。",
        vietnamese: "Tính mất hết đặt trước?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "いえ、待っていただける注文は除いています。",
        reading: "いえ、まっていただけるちゅうもんはのぞいています。",
        vietnamese: "Trừ khách chờ được."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、大きいのはどの部分ですか。",
        reading: "では、おおきいのはどのぶぶんですか。",
        vietnamese: "Chủ yếu khoản nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "展示会で受ける予定だった新しい注文です。",
        reading: "てんじかいでうけるよていだったあたらしいちゅうもんです。",
        vietnamese: "Đơn mới ở triển lãm."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "保管の費用も含めましたか。",
        reading: "ほかんのひようもふくめましたか。",
        vietnamese: "Gồm phí lưu kho?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "それは追加の費用として別に計上しました。",
        reading: "それはついかのひようとしてべつにけいじょうしました。",
        vietnamese: "Hạch toán riêng."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "三日の延期と比べられますか。",
        reading: "みっかのえんきとくらべられますか。",
        vietnamese: "So với ba ngày nhé?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、三日なら展示会に間に合うため、損失は小さくなります。",
        reading: "はい、みっかならてんじかいにまにあうため、そんしつはちいさくなります。",
        vietnamese: "Ba ngày vẫn kịp."
      }
    ],
    vocabulary: {
      法規制: {
        collocationJa: "法規制に適合する／法規制を順守する／法規制の対象となる",
        collocationVi: "đúng quy định",
        exampleJa: "法規制への対応費を別に計上した。",
        exampleVi: "tách phí"
      },
      コスト超過: {
        collocationJa: "コスト超過を抑える／コスト超過を招く／コスト超過の要因を分析する",
        collocationVi: "hạn chế vượt chi",
        exampleJa: "コスト超過と販売機会の損失を分けて示した。",
        exampleVi: "tách khoản hụt"
      },
      市場機会: {
        collocationJa: "市場機会を逃す／市場機会を捉える／新たな市場機会を探る",
        collocationVi: "lỡ cơ hội",
        exampleJa: "展示会が最大の市場機会となる。",
        exampleVi: "cơ hội triển lãm"
      },
      回収リスク: {
        collocationJa: "回収リスクを評価する／回収リスクを低減する／回収リスクを伴う",
        collocationVi: "xét thu hồi",
        exampleJa: "回収リスクを金額に換算した。",
        exampleVi: "quy tiền"
      },
      判断基準: {
        collocationJa: "判断基準を設ける／判断基準を満たす／判断基準に照らして検討する",
        collocationVi: "đặt tiêu chí",
        exampleJa: "損失額だけを判断基準にしない。",
        exampleVi: "xét ngoài tiền"
      },
      条件付き承認: {
        collocationJa: "条件付き承認を得る／条件付き承認を求める／条件付き承認の期限を定める",
        collocationVi: "duyệt có điều kiện",
        exampleJa: "条件付き承認に伴う保管費を試算した。",
        exampleVi: "tính lưu kho"
      }
    },
    grammar: {
      "～を総合的に勘案すると": {
        structureJa:
          "性質の違う複数の判断材料を並べた名詞句＋を総合的に勘案すると、推奨する結論。費用、時間、品質のように単純には足し合わせられない要素を比較し、全体としてどう判断するかを述べる改まった表現。会議では判断材料を具体的に列挙し、結論の後に決め手になった点を補う。どれほど利益が大きくても満たすべき条件がある場合、その条件を選択肢の比較に入る前に明示しておく。文を途中で切って「勘案し、延期を推奨します」と述べる形もある。",
        contrastJa:
          "展示会への出展の費用と効果を総合的に勘案すると、実施が妥当です。（複数の観点から評価）／展示会への出展の費用だけを見ると、見送りが妥当です。（一つの観点に限定）",
        contrastVi: "tổng hợp hay riêng lẻ",
        pitfallVi: "Nêu rõ yếu tố trước を"
      },
      "～ない限り、～すべきではありません": {
        structureJa:
          "動詞のナイ形＋限り、動詞の辞書形＋べきではありません。「する」には「するべきではありません」と「すべきではありません」の二つの形がある。前半で満たす必要がある条件を示し、その条件が欠けた状態で進めることに強く反対する。条件を満たした後に必ず実行するという意味までは含まない。相手の提案を退ける際は、誰がいつ何を確認すれば再検討できるかを添えて、次の判断につなげる。",
        contrastJa:
          "展示会への出展が終わらない限り、次に進むべきではありません。（必要な条件を示す）／展示会への出展が終わり次第、次に進みます。（終了後の行動を約束する）",
        contrastVi: "điều kiện hay lịch",
        pitfallVi: "Đủ điều kiện chưa chắc thực hiện"
      }
    },
    productionTasks: [
      {
        promptJa:
          "商品の入荷が連休明けになりそうです。販売機会の損失をどう見積もったか、後で売れる分を区別して説明してください",
        promptVi: "Tính tổn thất",
        modelJa:
          "入荷が一週間遅れた場合の機会損失を試算しました。連休後も購入される見込みの分は差し引いています。",
        modelVi: "trừ khách chờ"
      },
      {
        promptJa:
          "新店舗の開店を二日延ばす案です。追加の賃料と失われる売上を混同せず、試算の内容を述べてください",
        promptVi: "Tính tổn thất",
        modelJa:
          "二日延期した場合の機会損失を来店予測から試算しました。追加の賃料は別の費用として示しています。",
        modelVi: "tách tiền thuê"
      }
    ]
  },
  "j2-w12-l04": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "準備だけでも今日の会議で認めたいのですが。",
        reading: "じゅんびだけでもきょうのかいぎでみとめたいのですが。",
        vietnamese: "Muốn duyệt chuẩn bị."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "条件付き承認とし、二つの解除条件を設けます。",
        reading: "じょうけんつきしょうにんとし、ふたつのかいじょじょうけんをもうけます。",
        vietnamese: "Đặt hai điều kiện."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "一つ目は法務の確認ですね。",
        reading: "ひとつめはほうむのかくにんですね。",
        vietnamese: "Một là pháp chế?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、表示が基準を満たすという文書が必要です。",
        reading: "はい、ひょうじがきじゅんをみたすというぶんしょがひつようです。",
        vietnamese: "Cần văn bản đạt chuẩn."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "もう一つは試験の終了ですか。",
        reading: "もうひとつはしけんのしゅうりょうですか。",
        vietnamese: "Hai là thử xong?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "終了だけでは足りません。品質保証の責任者が合格を認めることです。",
        reading:
          "しゅうりょうだけではたりません。ひんしつほしょうのせきにんしゃがごうかくをみとめることです。",
        vietnamese: "QA phải xác nhận đạt."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "一方だけがそろった場合はどうしますか。",
        reading: "いっぽうだけがそろったばあいはどうしますか。",
        vietnamese: "Mới đủ một thì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "発売の保留は続けます。",
        reading: "はつばいのほりゅうはつづけます。",
        vietnamese: "Tiếp tục hoãn bán."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "両方がそろったら私に知らせてください。",
        reading: "りょうほうがそろったらわたしにしらせてください。",
        vietnamese: "Đủ cả hai báo tôi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "二つの記録を添えて、最終判断をお願いいたします。",
        reading: "ふたつのきろくをそえて、さいしゅうはんだんをおねがいいたします。",
        vietnamese: "Trình hai hồ sơ."
      }
    ],
    vocabulary: {
      法規制: {
        collocationJa: "法規制に適合する／法規制を順守する／法規制の対象となる",
        collocationVi: "đúng quy định",
        exampleJa: "法規制への適合を法務が確認した。",
        exampleVi: "pháp chế xét"
      },
      コスト超過: {
        collocationJa: "コスト超過を抑える／コスト超過を招く／コスト超過の要因を分析する",
        collocationVi: "hạn chế vượt chi",
        exampleJa: "コスト超過の許容額を決めた。",
        exampleVi: "đặt trần"
      },
      市場機会: {
        collocationJa: "市場機会を逃す／市場機会を捉える／新たな市場機会を探る",
        collocationVi: "lỡ cơ hội",
        exampleJa: "市場機会を理由に条件を緩めなかった。",
        exampleVi: "giữ điều kiện"
      },
      回収リスク: {
        collocationJa: "回収リスクを評価する／回収リスクを低減する／回収リスクを伴う",
        collocationVi: "xét thu hồi",
        exampleJa: "判定に迷う場合も回収リスクを考慮する。",
        exampleVi: "cân nhắc"
      },
      判断基準: {
        collocationJa: "判断基準を設ける／判断基準を満たす／判断基準に照らして検討する",
        collocationVi: "đặt tiêu chí",
        exampleJa: "各部の判断基準を文書にまとめた。",
        exampleVi: "tổng hợp"
      },
      条件付き承認: {
        collocationJa: "条件付き承認を得る／条件付き承認を求める／条件付き承認の期限を定める",
        collocationVi: "duyệt có điều kiện",
        exampleJa: "条件付き承認の解除に必要な書類をそろえた。",
        exampleVi: "đủ hồ sơ"
      }
    },
    grammar: {
      "～を総合的に勘案すると": {
        structureJa:
          "性質の違う複数の判断材料を並べた名詞句＋を総合的に勘案すると、推奨する結論。費用、時間、品質のように単純には足し合わせられない要素を比較し、全体としてどう判断するかを述べる改まった表現。会議では判断材料を具体的に列挙し、結論の後に決め手になった点を補う。どれほど利益が大きくても満たすべき条件がある場合、その条件を選択肢の比較に入る前に明示しておく。文を途中で切って「勘案し、延期を推奨します」と述べる形もある。",
        contrastJa:
          "出荷の準備の費用と効果を総合的に勘案すると、実施が妥当です。（複数の観点から評価）／出荷の準備の費用だけを見ると、見送りが妥当です。（一つの観点に限定）",
        contrastVi: "tổng hợp hay riêng lẻ",
        pitfallVi: "Nêu rõ yếu tố trước を"
      },
      "～ない限り、～すべきではありません": {
        structureJa:
          "動詞のナイ形＋限り、動詞の辞書形＋べきではありません。「する」には「するべきではありません」と「すべきではありません」の二つの形がある。前半で満たす必要がある条件を示し、その条件が欠けた状態で進めることに強く反対する。条件を満たした後に必ず実行するという意味までは含まない。相手の提案を退ける際は、誰がいつ何を確認すれば再検討できるかを添えて、次の判断につなげる。",
        contrastJa:
          "出荷の準備が終わらない限り、次に進むべきではありません。（必要な条件を示す）／出荷の準備が終わり次第、次に進みます。（終了後の行動を約束する）",
        contrastVi: "điều kiện hay lịch",
        pitfallVi: "Đủ điều kiện chưa chắc thực hiện"
      }
    },
    productionTasks: [
      {
        promptJa:
          "新しい倉庫の利用に当たり、準備だけ認めたいと相談されました。設備の点検と担当者の研修を条件に含めてください",
        promptVi: "Duyệt có điều kiện",
        modelJa:
          "準備は条件付き承認とし、利用開始には設備点検の合格と担当者全員の研修修了という二つの条件を設けます。",
        modelVi: "kiểm và học"
      },
      {
        promptJa:
          "海外向けの広告案が提出されました。公開までに必要な二つの承認と、それを確認する資料を示してください",
        promptVi: "Duyệt có điều kiện",
        modelJa:
          "条件付き承認とし、公開の前に現地責任者と法務の両方の承認を求めます。署名のある記録をもって確認します。",
        modelVi: "hai chữ ký"
      }
    ]
  },
  "j2-w12-l05": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "予定どおり、一週間後、三日後のどれを選びますか。",
        reading: "よていどおり、いっしゅうかんご、みっかごのどれをえらびますか。",
        vietnamese: "Chọn ngày nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "各リスクを総合的に勘案し、三日延期を推奨します。",
        reading: "かくリスクをそうごうてきにかんあんし、みっかえんきをすいしょうします。",
        vietnamese: "Kiến nghị hoãn ba ngày."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "費用はすでに予算を超えていますよ。",
        reading: "ひようはすでによさんをこえていますよ。",
        vietnamese: "Đã vượt chi rồi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、ただ、確認せずに発売すると回収の負担がさらに大きくなります。",
        reading:
          "はい、ただ、かくにんせずにはつばいするとかいしゅうのふたんがさらにおおきくなります。",
        vietnamese: "Thu hồi còn tốn hơn."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "一週間あれば安心ではありませんか。",
        reading: "いっしゅうかんあればあんしんではありませんか。",
        vietnamese: "Một tuần chắc hơn?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "展示会に間に合わず、新しい注文を失うおそれがあります。",
        reading: "てんじかいにまにあわず、あたらしいちゅうもんをうしなうおそれがあります。",
        vietnamese: "Lỡ triển lãm."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "法務の回答が三日で届く保証はありますか。",
        reading: "ほうむのかいとうがみっかでとどくほしょうはありますか。",
        vietnamese: "Chắc có trả lời chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "ありません。三日後は最終判断の日とお考えください。",
        reading: "ありません。みっかごはさいしゅうはんだんのひとおかんがえください。",
        vietnamese: "Ba ngày để xét lại."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "発売を約束する日ではないのですね。",
        reading: "はつばいをやくそくするひではないのですね。",
        vietnamese: "Chưa hẹn bán nhỉ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、条件がそろわなければ延期を続けます。",
        reading: "はい、じょうけんがそろわなければえんきをつづけます。",
        vietnamese: "Thiếu thì hoãn tiếp."
      }
    ],
    vocabulary: {
      法規制: {
        collocationJa: "法規制に適合する／法規制を順守する／法規制の対象となる",
        collocationVi: "đúng quy định",
        exampleJa: "法規制の改正が延期の判断に響いた。",
        exampleVi: "thay quy định"
      },
      コスト超過: {
        collocationJa: "コスト超過を抑える／コスト超過を招く／コスト超過の要因を分析する",
        collocationVi: "hạn chế vượt chi",
        exampleJa: "倉庫の延長利用でコスト超過が生じた。",
        exampleVi: "thêm phí kho"
      },
      市場機会: {
        collocationJa: "市場機会を逃す／市場機会を捉える／新たな市場機会を探る",
        collocationVi: "lỡ cơ hội",
        exampleJa: "別の市場機会を探して延期に備えた。",
        exampleVi: "tìm dịp khác"
      },
      回収リスク: {
        collocationJa: "回収リスクを評価する／回収リスクを低減する／回収リスクを伴う",
        collocationVi: "xét thu hồi",
        exampleJa: "回収リスクが低くなるまで出荷を止めた。",
        exampleVi: "tạm giữ"
      },
      判断基準: {
        collocationJa: "判断基準を設ける／判断基準を満たす／判断基準に照らして検討する",
        collocationVi: "đặt tiêu chí",
        exampleJa: "延期日数の判断基準を役員に示した。",
        exampleVi: "trình số ngày"
      },
      条件付き承認: {
        collocationJa: "条件付き承認を得る／条件付き承認を求める／条件付き承認の期限を定める",
        collocationVi: "duyệt có điều kiện",
        exampleJa: "条件付き承認の期限を三日後とした。",
        exampleVi: "hạn ba ngày"
      }
    },
    grammar: {
      "～を総合的に勘案すると": {
        structureJa:
          "性質の違う複数の判断材料を並べた名詞句＋を総合的に勘案すると、推奨する結論。費用、時間、品質のように単純には足し合わせられない要素を比較し、全体としてどう判断するかを述べる改まった表現。会議では判断材料を具体的に列挙し、結論の後に決め手になった点を補う。どれほど利益が大きくても満たすべき条件がある場合、その条件を選択肢の比較に入る前に明示しておく。文を途中で切って「勘案し、延期を推奨します」と述べる形もある。",
        contrastJa:
          "日程の再検討の費用と効果を総合的に勘案すると、実施が妥当です。（複数の観点から評価）／日程の再検討の費用だけを見ると、見送りが妥当です。（一つの観点に限定）",
        contrastVi: "tổng hợp hay riêng lẻ",
        pitfallVi: "Nêu rõ yếu tố trước を"
      },
      "～ない限り、～すべきではありません": {
        structureJa:
          "動詞のナイ形＋限り、動詞の辞書形＋べきではありません。「する」には「するべきではありません」と「すべきではありません」の二つの形がある。前半で満たす必要がある条件を示し、その条件が欠けた状態で進めることに強く反対する。条件を満たした後に必ず実行するという意味までは含まない。相手の提案を退ける際は、誰がいつ何を確認すれば再検討できるかを添えて、次の判断につなげる。",
        contrastJa:
          "日程の再検討が終わらない限り、次に進むべきではありません。（必要な条件を示す）／日程の再検討が終わり次第、次に進みます。（終了後の行動を約束する）",
        contrastVi: "điều kiện hay lịch",
        pitfallVi: "Đủ điều kiện chưa chắc thực hiện"
      }
    },
    productionTasks: [
      {
        promptJa:
          "新工場の試運転が遅れています。安全確認に二日かかり、一週間ほど待つと受注に影響します。経営会議で推奨案を述べてください",
        promptVi: "Khuyến nghị",
        modelJa:
          "安全面と受注への影響を総合的に勘案し、二日延期を推奨します。点検が終わらない限り稼働すべきではありません。",
        modelVi: "đợi hai ngày"
      },
      {
        promptJa:
          "配送経路を変更するか判断してください。短い経路は不安定で、別の経路なら一日余計にかかります。判断材料を明示してください",
        promptVi: "Khuyến nghị",
        modelJa:
          "輸送時間と安定性を総合的に勘案し、一日余分にかかっても確実に到着する経路を推奨します。",
        modelVi: "chọn đường ổn định"
      }
    ]
  },
  "j2-w12-review": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "販売店が明日の広告に発売日を入れたいそうです。",
        reading: "はんばいてんがあしたのこうこくにはつばいびをいれたいそうです。",
        vietnamese: "Đại lý muốn đăng ngày bán."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "法規の確認と追加試験が終わるまでは、日付を出すべきではありません。",
        reading: "ほうきのかくにんとついかしけんがおわるまでは、ひづけをだすべきではありません。",
        vietnamese: "Chờ kiểm tra và thử."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "広告を止めると費用が増えます。",
        reading: "こうこくをとめるとひようがふえます。",
        vietnamese: "Dừng quảng cáo tốn phí."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "日付だけを外して、製品の紹介を先にする案はいかがでしょうか。",
        reading: "ひづけだけをはずして、せいひんのしょうかいをさきにするあんはいかがでしょうか。",
        vietnamese: "Giới thiệu không ghi ngày?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "紹介の内容も確認が必要ですね。",
        reading: "しょうかいのないようもかくにんがひつようですね。",
        vietnamese: "Cần duyệt nội dung."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、法務の確認を受けた部分に限ります。",
        reading: "はい、ほうむのかくにんをうけたぶぶんにかぎります。",
        vietnamese: "Chỉ phần đã duyệt."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "次の連絡はいつにしますか。",
        reading: "つぎのれんらくはいつにしますか。",
        vietnamese: "Khi nào báo tiếp?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "三日以内に試験の結果が出ますので、その時点でご連絡します。",
        reading: "みっかいないにしけんのけっかがでますので、そのじてんでごれんらくします。",
        vietnamese: "Khi có kết quả."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "一週間ほど待つ場合の影響も伝えてください。",
        reading: "いっしゅうかんほどまつばあいのえいきょうもつたえてください。",
        vietnamese: "Báo cả nếu hoãn tuần."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "展示会での機会損失と保管の費用を分けてお示しします。",
        reading: "てんじかいでのきかいそんしつとほかんのひようをわけておしめしします。",
        vietnamese: "Tách cơ hội và phí kho."
      }
    ],
    vocabulary: {
      法規制: {
        collocationJa: "法規制に適合する／法規制を順守する／法規制の対象となる",
        collocationVi: "đúng quy định",
        exampleJa: "販売店に法規制の変更点を説明した。",
        exampleVi: "báo đại lý"
      },
      コスト超過: {
        collocationJa: "コスト超過を抑える／コスト超過を招く／コスト超過の要因を分析する",
        collocationVi: "hạn chế vượt chi",
        exampleJa: "広告の延期でコスト超過を回避した。",
        exampleVi: "hoãn quảng cáo"
      },
      市場機会: {
        collocationJa: "市場機会を逃す／市場機会を捉える／新たな市場機会を探る",
        collocationVi: "lỡ cơ hội",
        exampleJa: "販売店と新しい市場機会を探った。",
        exampleVi: "cùng đại lý"
      },
      回収リスク: {
        collocationJa: "回収リスクを評価する／回収リスクを低減する／回収リスクを伴う",
        collocationVi: "xét thu hồi",
        exampleJa: "回収リスクについて広報と認識を合わせた。",
        exampleVi: "thống nhất"
      },
      判断基準: {
        collocationJa: "判断基準を設ける／判断基準を満たす／判断基準に照らして検討する",
        collocationVi: "đặt tiêu chí",
        exampleJa: "公表に踏み切る判断基準を決めた。",
        exampleVi: "lúc công bố"
      },
      条件付き承認: {
        collocationJa: "条件付き承認を得る／条件付き承認を求める／条件付き承認の期限を定める",
        collocationVi: "duyệt có điều kiện",
        exampleJa: "条件付き承認の段階では日付を公表しない。",
        exampleVi: "chưa công bố"
      }
    },
    grammar: {
      "～を総合的に勘案すると": {
        structureJa:
          "性質の違う複数の判断材料を並べた名詞句＋を総合的に勘案すると、推奨する結論。費用、時間、品質のように単純には足し合わせられない要素を比較し、全体としてどう判断するかを述べる改まった表現。会議では判断材料を具体的に列挙し、結論の後に決め手になった点を補う。どれほど利益が大きくても満たすべき条件がある場合、その条件を選択肢の比較に入る前に明示しておく。文を途中で切って「勘案し、延期を推奨します」と述べる形もある。",
        contrastJa:
          "広告の掲載の費用と効果を総合的に勘案すると、実施が妥当です。（複数の観点から評価）／広告の掲載の費用だけを見ると、見送りが妥当です。（一つの観点に限定）",
        contrastVi: "tổng hợp hay riêng lẻ",
        pitfallVi: "Nêu rõ yếu tố trước を"
      },
      "～ない限り、～すべきではありません": {
        structureJa:
          "動詞のナイ形＋限り、動詞の辞書形＋べきではありません。「する」には「するべきではありません」と「すべきではありません」の二つの形がある。前半で満たす必要がある条件を示し、その条件が欠けた状態で進めることに強く反対する。条件を満たした後に必ず実行するという意味までは含まない。相手の提案を退ける際は、誰がいつ何を確認すれば再検討できるかを添えて、次の判断につなげる。",
        contrastJa:
          "広告の掲載が終わらない限り、次に進むべきではありません。（必要な条件を示す）／広告の掲載が終わり次第、次に進みます。（終了後の行動を約束する）",
        contrastVi: "điều kiện hay lịch",
        pitfallVi: "Đủ điều kiện chưa chắc thực hiện"
      }
    },
    productionTasks: [
      {
        promptJa:
          "展示会の招待状に実演日を載せたいと言われました。安全試験が終わるまでは日付を約束せず、次に連絡できる時期を伝えてください",
        promptVi: "Truyền thông",
        modelJa:
          "安全が確認できない限り、実演日を公表すべきではありません。追加試験で三日以内に判定し、その時点でご連絡します。",
        modelVi: "ba ngày báo"
      },
      {
        promptJa:
          "販売開始を延期したときの広告費と売上への影響を役員に説明します。見積もりを分けたうえで方針を提案してください",
        promptVi: "Truyền thông",
        modelJa:
          "一週間延期した場合の機会損失と広告の変更費を別々に試算しました。両方を勘案し、日付を外した広告への変更を推奨します。",
        modelVi: "bỏ ngày"
      }
    ]
  },
  "j2-w12-checkpoint": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "役員会に出す結論を簡潔にお願いします。",
        reading: "やくいんかいにだすけつろんをかんけつにおねがいします。",
        vietnamese: "Xin kết luận ngắn."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese:
          "品質と費用、市場の状況を総合的に勘案し、三日後に発売の可否を判断する案を推奨します。",
        reading:
          "ひんしつとひよう、しじょうのじょうきょうをそうごうてきにかんあんし、みっかごにはつばいのかひをはんだんするあんをすいしょうします。",
        vietnamese: "Đề xuất xét sau ba ngày."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "その間に何を進めますか。",
        reading: "そのあいだになにをすすめますか。",
        vietnamese: "Trong lúc đó?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "準備だけを条件付きで進め、法務の文書と追加試験の合格を待ちます。",
        reading:
          "じゅんびだけをじょうけんつきですすめ、ほうむのぶんしょとついかしけんのごうかくをまちます。",
        vietnamese: "Chuẩn bị, chờ hai xác nhận."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "一週間の延期を選ばない理由は何ですか。",
        reading: "いっしゅうかんのえんきをえらばないりゆうはなんですか。",
        vietnamese: "Sao không hoãn tuần?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "展示会での機会損失が大きくなるためです。",
        reading: "てんじかいでのきかいそんしつがおおきくなるためです。",
        vietnamese: "Lỡ cơ hội triển lãm."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "三日後に試験だけ合格したらどうしますか。",
        reading: "みっかごにしけんだけごうかくしたらどうしますか。",
        vietnamese: "Nếu chỉ đạt thử nghiệm?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "法務の確認が済まない限り、出荷も発売も見送ります。",
        reading: "ほうむのかくにんがすまないかぎり、しゅっかもはつばいもみおくります。",
        vietnamese: "Chờ pháp chế."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "現地への説明は誰が担当しますか。",
        reading: "げんちへのせつめいはだれがたんとうしますか。",
        vietnamese: "Ai báo địa phương?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "私から本日中に方針をお伝えし、三日後に判断の結果を報告します。",
        reading:
          "わたしからほんじつじゅうにほうしんをおつたえし、みっかごにはんだんのけっかをほうこくします。",
        vietnamese: "Nay báo hướng, sau báo kết quả."
      }
    ],
    vocabulary: {
      法規制: {
        collocationJa: "法規制に適合する／法規制を順守する／法規制の対象となる",
        collocationVi: "đúng quy định",
        exampleJa: "国ごとに異なる法規制を一覧にした。",
        exampleVi: "liệt kê từng nước"
      },
      コスト超過: {
        collocationJa: "コスト超過を抑える／コスト超過を招く／コスト超過の要因を分析する",
        collocationVi: "hạn chế vượt chi",
        exampleJa: "コスト超過の承認を経理に求めた。",
        exampleVi: "xin duyệt"
      },
      市場機会: {
        collocationJa: "市場機会を逃す／市場機会を捉える／新たな市場機会を探る",
        collocationVi: "lỡ cơ hội",
        exampleJa: "市場機会の大きさだけで結論を出さなかった。",
        exampleVi: "xét thêm rủi ro"
      },
      回収リスク: {
        collocationJa: "回収リスクを評価する／回収リスクを低減する／回収リスクを伴う",
        collocationVi: "xét thu hồi",
        exampleJa: "回収リスクの再評価を品質保証部に依頼した。",
        exampleVi: "yêu cầu xét lại"
      },
      判断基準: {
        collocationJa: "判断基準を設ける／判断基準を満たす／判断基準に照らして検討する",
        collocationVi: "đặt tiêu chí",
        exampleJa: "会議の冒頭で判断基準を読み合わせた。",
        exampleVi: "rà trước họp"
      },
      条件付き承認: {
        collocationJa: "条件付き承認を得る／条件付き承認を求める／条件付き承認の期限を定める",
        collocationVi: "duyệt có điều kiện",
        exampleJa: "条件付き承認から正式な承認に切り替えた。",
        exampleVi: "duyệt chính thức"
      }
    },
    grammar: {
      "～を総合的に勘案すると": {
        structureJa:
          "性質の違う複数の判断材料を並べた名詞句＋を総合的に勘案すると、推奨する結論。費用、時間、品質のように単純には足し合わせられない要素を比較し、全体としてどう判断するかを述べる改まった表現。会議では判断材料を具体的に列挙し、結論の後に決め手になった点を補う。どれほど利益が大きくても満たすべき条件がある場合、その条件を選択肢の比較に入る前に明示しておく。文を途中で切って「勘案し、延期を推奨します」と述べる形もある。",
        contrastJa:
          "役員会への報告の費用と効果を総合的に勘案すると、実施が妥当です。（複数の観点から評価）／役員会への報告の費用だけを見ると、見送りが妥当です。（一つの観点に限定）",
        contrastVi: "tổng hợp hay riêng lẻ",
        pitfallVi: "Nêu rõ yếu tố trước を"
      },
      "～ない限り、～すべきではありません": {
        structureJa:
          "動詞のナイ形＋限り、動詞の辞書形＋べきではありません。「する」には「するべきではありません」と「すべきではありません」の二つの形がある。前半で満たす必要がある条件を示し、その条件が欠けた状態で進めることに強く反対する。条件を満たした後に必ず実行するという意味までは含まない。相手の提案を退ける際は、誰がいつ何を確認すれば再検討できるかを添えて、次の判断につなげる。",
        contrastJa:
          "役員会への報告が終わらない限り、次に進むべきではありません。（必要な条件を示す）／役員会への報告が終わり次第、次に進みます。（終了後の行動を約束する）",
        contrastVi: "điều kiện hay lịch",
        pitfallVi: "Đủ điều kiện chưa chắc thực hiện"
      }
    },
    productionTasks: [
      {
        promptJa:
          "輸出用の機器に不具合が疑われます。追加試験には二日必要です。認証書も未着のため、準備と出荷の条件を分けて提案してください",
        promptVi: "Ra quyết định",
        modelJa:
          "準備は条件付き承認とし、二日後に再判断する案を推奨します。試験の合格と認証書の受領を確認しない限り、出荷すべきではありません。",
        modelVi: "hai điều kiện"
      },
      {
        promptJa:
          "海外の店舗を開く直前に設備の不具合が分かりました。延期の費用と安全を考慮し、関係者への説明を含めた結論を述べてください",
        promptVi: "Ra quyết định",
        modelJa:
          "延期の費用と安全を総合的に勘案し、三日延期を推奨します。現地には本日方針を伝え、点検で安全を確認してから開店日を公表します。",
        modelVi: "an toàn trước"
      }
    ]
  }
};
