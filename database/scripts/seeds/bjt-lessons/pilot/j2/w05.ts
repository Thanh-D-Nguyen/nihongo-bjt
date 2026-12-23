import type { PilotLesson } from "../index.js";

export const J2_W05: Readonly<Record<string, PilotLesson>> = {
  "j2-w05-l01": {
    counterpart: {
      ja: "仕入先の担当者",
      vi: "Đại diện nhà cung cấp"
    },
    dialogue: [
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "原料の値上がりで、今の価格では厳しいのです。",
        reading: "げんりょうのねあがりで、いまのかかくではきびしいのです。",
        vietnamese: "Giá nguyên liệu tăng mạnh."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "ご事情は承知いたしました。いつから上がったのでしょうか。",
        reading: "ごじじょうはしょうちいたしました。いつからあがったのでしょうか。",
        vietnamese: "Tôi hiểu. Từ khi nào?"
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "先月からです。もう負担できません。",
        reading: "せんげつからです。もうふたんできません。",
        vietnamese: "Từ tháng trước."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "特に影響が大きいのはどの製品ですか。",
        reading: "とくにえいきょうがおおきいのはどのせいひんですか。",
        vietnamese: "Mặt hàng nào nhất?"
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "金属を使う部品です。",
        reading: "きんぞくをつかうぶひんです。",
        vietnamese: "Linh kiện kim loại."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "ほかの部品はこれまでの価格でしょうか。",
        reading: "ほかのぶひんはこれまでのかかくでしょうか。",
        vietnamese: "Loại khác giữ giá?"
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "はい。では、金属の分はお願いできますね。",
        reading: "はい。では、きんぞくのぶんはおねがいできますね。",
        vietnamese: "Vậy đồng ý phần kim loại?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "値上げについては、まだ判断しておりません。",
        reading: "ねあげについては、まだはんだんしておりません。",
        vietnamese: "Chưa quyết ạ."
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "まず事情をお伝えしたかったのです。",
        reading: "まずじじょうをおつたえしたかったのです。",
        vietnamese: "Tôi muốn trình bày trước."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "ありがとうございます。費用の内訳も伺えますか。",
        reading: "ありがとうございます。ひようのうちわけもうかがえますか。",
        vietnamese: "Xin chi tiết phí."
      }
    ],
    vocabulary: {
      単価改定: {
        collocationJa: "単価改定を申し入れる／単価改定に応じる／単価改定の幅を示す",
        collocationVi: "xin đổi giá",
        exampleJa: "原料の値上がりを理由に単価改定を申し入れた。",
        exampleVi: "do giá tăng"
      },
      原材料高騰: {
        collocationJa: "原材料高騰の影響／原材料高騰を受けて／原材料高騰に伴う値上げ",
        collocationVi: "giá đầu vào tăng",
        exampleJa: "原材料高騰で仕入れの負担が増した。",
        exampleVi: "tăng gánh nặng"
      },
      適用時期: {
        collocationJa: "適用時期をずらす／適用時期を明記する／新料金の適用時期",
        collocationVi: "dời thời điểm",
        exampleJa: "値上げの理由と適用時期を別々に尋ねた。",
        exampleVi: "hỏi thời điểm"
      },
      根拠資料: {
        collocationJa: "根拠資料を求める／根拠資料を提出する／見積もりの根拠資料",
        collocationVi: "xin căn cứ",
        exampleJa: "事情を聞いた後で根拠資料を求めた。",
        exampleVi: "hỏi sau"
      },
      社内承認: {
        collocationJa: "社内承認を得る／社内承認を取り付ける／社内承認を経て回答する",
        collocationVi: "xin duyệt",
        exampleJa: "値上げには買い手の社内承認が要る。",
        exampleVi: "bên mua duyệt"
      },
      即答: {
        collocationJa: "即答を避ける／即答を求められる／その場での即答を控える",
        collocationVi: "tránh hứa ngay",
        exampleJa: "事情に理解を示しつつ即答を避けた。",
        exampleVi: "thấu hiểu"
      }
    },
    grammar: {
      "～かねます": {
        structureJa:
          "動詞のます形から「ます」を取って「かねます」を付ける。「お引き受けしかねます」「お答えいたしかねます」のように謙譲表現と組み合わせることも多い。自分の権限や契約上の理由から依頼に応じることが難しいと丁寧に断る言い方。否定の意味がすでに含まれる。結論そのものを断るのか、その場での約束だけを断るのかを区別して、難しい行為を具体的に示す。",
        contrastJa:
          "部品の値上げについては即答しかねます。（今は回答できない）／部品の値上げについてはお受けしかねます。（依頼を断る）",
        contrastVi: "hoãn trả lời hay từ chối",
        pitfallVi: "かねません lại chỉ nguy cơ"
      },
      "～を踏まえて回答します": {
        structureJa:
          "資料、事情、検討結果などの名詞＋を踏まえて回答します。相手が示した根拠を自分の判断の材料として扱うことを伝える。動詞を直接つなぐ場合は「確認した内容を踏まえて」のように名詞を補う。電話では相手の事情に理解を示してから、何を基に誰と判断し、いつまでに回答するかを一続きで伝えると、承諾と受け取られる心配が少ない。",
        contrastJa:
          "部品の値上げは資料を踏まえて回答します。（資料を判断に生かす）／部品の値上げは資料が届いたら回答します。（時期に重点を置く）",
        contrastVi: "căn cứ hay thời điểm",
        pitfallVi: "踏まえて chưa phải đồng ý"
      }
    },
    productionTasks: [
      {
        promptJa:
          "運送会社から燃料費の上昇を理由に運賃の変更を求められました。理解を示し、対象の地域を聞いてください",
        promptVi: "Ghi nhận",
        modelJa: "ご事情は承知いたしました。どの地域の運賃が対象になりますでしょうか。",
        modelVi: "hỏi khu vực"
      },
      {
        promptJa: "倉庫から電気代の負担について相談されました。承諾せずに事情を受け止めてください",
        promptVi: "Ghi nhận",
        modelJa: "ご事情は承知いたしました。保管料の変更につきましては社内で検討いたします。",
        modelVi: "sẽ xem xét"
      }
    ]
  },
  "j2-w05-l02": {
    counterpart: {
      ja: "仕入先の担当者",
      vi: "Đại diện nhà cung cấp"
    },
    dialogue: [
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "電話で結構ですので、今すぐお返事をいただけませんか。",
        reading: "でんわでけっこうですので、いますぐおへんじをいただけませんか。",
        vietnamese: "Xin trả lời ngay."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "現時点では即答いたしかねます。",
        reading: "げんじてんではそくとういたしかねます。",
        vietnamese: "Hiện chưa thể."
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "金額が小さくてもですか。",
        reading: "きんがくがちいさくてもですか。",
        vietnamese: "Dù ít ạ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、単価の変更には社内承認が必要です。",
        reading: "はい、たんかのへんこうにはしゃないしょうにんがひつようです。",
        vietnamese: "Cần duyệt nội bộ."
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "では、口頭で内定だけでもお願いします。",
        reading: "では、こうとうでないていだけでもおねがいします。",
        vietnamese: "Hứa miệng được chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "私の権限ではお約束できません。",
        reading: "わたしのけんげんではおやくそくできません。",
        vietnamese: "Tôi không có quyền."
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "価格が問題ということでしょうか。",
        reading: "かかくがもんだいということでしょうか。",
        vietnamese: "Do giá sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "手続きの問題です。まず見積書を拝見できますか。",
        reading: "てつづきのもんだいです。まずみつもりしょをはいけんできますか。",
        vietnamese: "Do thủ tục. Xin báo giá."
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "すぐにメールで送ります。",
        reading: "すぐにメールでおくります。",
        vietnamese: "Tôi gửi ngay."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "届きましたら、担当の部長に相談いたします。",
        reading: "とどきましたら、たんとうのぶちょうにそうだんいたします。",
        vietnamese: "Nhận rồi trình trưởng bộ phận."
      }
    ],
    vocabulary: {
      単価改定: {
        collocationJa: "単価改定を申し入れる／単価改定に応じる／単価改定の幅を示す",
        collocationVi: "xin đổi giá",
        exampleJa: "電話では単価改定に同意しなかった。",
        exampleVi: "chưa đồng ý"
      },
      原材料高騰: {
        collocationJa: "原材料高騰の影響／原材料高騰を受けて／原材料高騰に伴う値上げ",
        collocationVi: "giá đầu vào tăng",
        exampleJa: "原材料高騰でも契約の手続きは変わらない。",
        exampleVi: "giữ thủ tục"
      },
      適用時期: {
        collocationJa: "適用時期をずらす／適用時期を明記する／新料金の適用時期",
        collocationVi: "dời thời điểm",
        exampleJa: "適用時期の約束は保留した。",
        exampleVi: "chưa hẹn"
      },
      根拠資料: {
        collocationJa: "根拠資料を求める／根拠資料を提出する／見積もりの根拠資料",
        collocationVi: "xin căn cứ",
        exampleJa: "根拠資料がないため判断を控えた。",
        exampleVi: "thiếu căn cứ"
      },
      社内承認: {
        collocationJa: "社内承認を得る／社内承認を取り付ける／社内承認を経て回答する",
        collocationVi: "xin duyệt",
        exampleJa: "社内承認を待たずに契約はできない。",
        exampleVi: "chờ duyệt"
      },
      即答: {
        collocationJa: "即答を避ける／即答を求められる／その場での即答を控える",
        collocationVi: "tránh hứa ngay",
        exampleJa: "先方は電話での即答を求めた。",
        exampleVi: "đòi trả lời ngay"
      }
    },
    grammar: {
      "～かねます": {
        structureJa:
          "動詞のます形から「ます」を取って「かねます」を付ける。「お引き受けしかねます」「お答えいたしかねます」のように謙譲表現と組み合わせることも多い。自分の権限や契約上の理由から依頼に応じることが難しいと丁寧に断る言い方。否定の意味がすでに含まれる。結論そのものを断るのか、その場での約束だけを断るのかを区別して、難しい行為を具体的に示す。",
        contrastJa:
          "口頭での合意については即答しかねます。（今は回答できない）／口頭での合意についてはお受けしかねます。（依頼を断る）",
        contrastVi: "hoãn trả lời hay từ chối",
        pitfallVi: "かねません lại chỉ nguy cơ"
      },
      "～を踏まえて回答します": {
        structureJa:
          "資料、事情、検討結果などの名詞＋を踏まえて回答します。相手が示した根拠を自分の判断の材料として扱うことを伝える。動詞を直接つなぐ場合は「確認した内容を踏まえて」のように名詞を補う。電話では相手の事情に理解を示してから、何を基に誰と判断し、いつまでに回答するかを一続きで伝えると、承諾と受け取られる心配が少ない。",
        contrastJa:
          "口頭での合意は資料を踏まえて回答します。（資料を判断に生かす）／口頭での合意は資料が届いたら回答します。（時期に重点を置く）",
        contrastVi: "căn cứ hay thời điểm",
        pitfallVi: "踏まえて chưa phải đồng ý"
      }
    },
    productionTasks: [
      {
        promptJa:
          "電話で支払期限の延長を求められました。自分の判断だけでは答えられないことを伝えてください",
        promptVi: "Từ chối hứa",
        modelJa: "経理の確認が必要なため、現時点では即答いたしかねます。",
        modelVi: "cần kế toán"
      },
      {
        promptJa: "取引先が今日中の増産を求めています。工場に確認するまで返事を保留してください",
        promptVi: "Từ chối hứa",
        modelJa: "工場の稼働状況が分かりませんので、この場では即答いたしかねます。",
        modelVi: "chờ nhà máy"
      }
    ]
  },
  "j2-w05-l03": {
    counterpart: {
      ja: "仕入先の担当者",
      vi: "Đại diện nhà cung cấp"
    },
    dialogue: [
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "新しい単価で次の注文をお願いしたいのですが。",
        reading: "あたらしいたんかでつぎのちゅうもんをおねがいしたいのですが。",
        vietnamese: "Đơn tới xin giá mới."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "改定幅と適用時期を確認させてください。",
        reading: "かいていはばとてきようじきをかくにんさせてください。",
        vietnamese: "Xin mức và thời điểm."
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "今の単価から五パーセント上げたいのです。",
        reading: "いまのたんかからごパーセントあげたいのです。",
        vietnamese: "Tăng 5%."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "すべての品番が対象ですか。",
        reading: "すべてのひんばんがたいしょうですか。",
        vietnamese: "Tất cả mã hàng?"
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "金属の部品だけです。",
        reading: "きんぞくのぶひんだけです。",
        vietnamese: "Chỉ linh kiện kim loại."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "次の注文というのは発注日が基準ですか。",
        reading: "つぎのちゅうもんというのははっちゅうびがきじゅんですか。",
        vietnamese: "Theo ngày đặt ạ?"
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "出荷日を考えていました。",
        reading: "しゅっかびをかんがえていました。",
        vietnamese: "Dự theo ngày xuất."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "それでは今の注文にも影響しますね。",
        reading: "それではいまのちゅうもんにもえいきょうしますね。",
        vietnamese: "Ảnh hưởng cả đơn cũ."
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "そこは相談させてください。",
        reading: "そこはそうだんさせてください。",
        vietnamese: "Có thể bàn."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、二つの日付を分けて検討しましょう。",
        reading: "では、ふたつのひづけをわけてけんとうしましょう。",
        vietnamese: "Xét riêng hai mốc."
      }
    ],
    vocabulary: {
      単価改定: {
        collocationJa: "単価改定を申し入れる／単価改定に応じる／単価改定の幅を示す",
        collocationVi: "xin đổi giá",
        exampleJa: "品番ごとに単価改定の幅が違う。",
        exampleVi: "khác từng mã"
      },
      原材料高騰: {
        collocationJa: "原材料高騰の影響／原材料高騰を受けて／原材料高騰に伴う値上げ",
        collocationVi: "giá đầu vào tăng",
        exampleJa: "原材料高騰による増加分だけを計算した。",
        exampleVi: "tính phần tăng"
      },
      適用時期: {
        collocationJa: "適用時期をずらす／適用時期を明記する／新料金の適用時期",
        collocationVi: "dời thời điểm",
        exampleJa: "出荷日を基に適用時期を決めた。",
        exampleVi: "theo ngày giao"
      },
      根拠資料: {
        collocationJa: "根拠資料を求める／根拠資料を提出する／見積もりの根拠資料",
        collocationVi: "xin căn cứ",
        exampleJa: "改定幅と根拠資料の数字を比べた。",
        exampleVi: "so số liệu"
      },
      社内承認: {
        collocationJa: "社内承認を得る／社内承認を取り付ける／社内承認を経て回答する",
        collocationVi: "xin duyệt",
        exampleJa: "金額に応じて社内承認の手順が変わる。",
        exampleVi: "tùy số tiền"
      },
      即答: {
        collocationJa: "即答を避ける／即答を求められる／その場での即答を控える",
        collocationVi: "tránh hứa ngay",
        exampleJa: "対象が不明なままでは即答は難しい。",
        exampleVi: "chưa rõ phạm vi"
      }
    },
    grammar: {
      "～かねます": {
        structureJa:
          "動詞のます形から「ます」を取って「かねます」を付ける。「お引き受けしかねます」「お答えいたしかねます」のように謙譲表現と組み合わせることも多い。自分の権限や契約上の理由から依頼に応じることが難しいと丁寧に断る言い方。否定の意味がすでに含まれる。結論そのものを断るのか、その場での約束だけを断るのかを区別して、難しい行為を具体的に示す。",
        contrastJa:
          "新単価の適用については即答しかねます。（今は回答できない）／新単価の適用についてはお受けしかねます。（依頼を断る）",
        contrastVi: "hoãn trả lời hay từ chối",
        pitfallVi: "かねません lại chỉ nguy cơ"
      },
      "～を踏まえて回答します": {
        structureJa:
          "資料、事情、検討結果などの名詞＋を踏まえて回答します。相手が示した根拠を自分の判断の材料として扱うことを伝える。動詞を直接つなぐ場合は「確認した内容を踏まえて」のように名詞を補う。電話では相手の事情に理解を示してから、何を基に誰と判断し、いつまでに回答するかを一続きで伝えると、承諾と受け取られる心配が少ない。",
        contrastJa:
          "新単価の適用は資料を踏まえて回答します。（資料を判断に生かす）／新単価の適用は資料が届いたら回答します。（時期に重点を置く）",
        contrastVi: "căn cứ hay thời điểm",
        pitfallVi: "踏まえて chưa phải đồng ý"
      }
    },
    productionTasks: [
      {
        promptJa: "利用料が上がると聞きました。上げ幅と新料金が始まる月を確認してください",
        promptVi: "Hỏi mốc",
        modelJa: "利用料の改定幅と適用開始月を確認させてください。",
        modelVi: "hỏi tháng"
      },
      {
        promptJa: "保守料の変更案に対し、割合と更新日との関係を聞いてください",
        promptVi: "Hỏi mốc",
        modelJa: "改定の割合と適用時期を確認させてください。契約更新日からでしょうか。",
        modelVi: "hỏi ngày gia hạn"
      }
    ]
  },
  "j2-w05-l04": {
    counterpart: {
      ja: "仕入先の担当者",
      vi: "Đại diện nhà cung cấp"
    },
    dialogue: [
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "値上げの理由は電話でご説明したとおりです。",
        reading: "ねあげのりゆうはでんわでごせつめいしたとおりです。",
        vietnamese: "Tôi đã giải thích."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "根拠資料をお送りいただけますでしょうか。",
        reading: "こんきょしりょうをおおくりいただけますでしょうか。",
        vietnamese: "Xin tài liệu căn cứ."
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "仕入先の名前は出せませんが。",
        reading: "しいれさきのなまえはだせませんが。",
        vietnamese: "Không thể nêu tên."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "名前は不要です。価格の変化を確認したいのです。",
        reading: "なまえはふようです。かかくのへんかをかくにんしたいのです。",
        vietnamese: "Chỉ cần biến động giá."
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "前の価格も必要でしょうか。",
        reading: "まえのかかくもひつようでしょうか。",
        vietnamese: "Cần giá cũ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、同じ量で比較できると助かります。",
        reading: "はい、おなじりょうでひかくできるとたすかります。",
        vietnamese: "Cùng lượng để so."
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "一覧表にしてお送りしましょうか。",
        reading: "いちらんひょうにしておおくりしましょうか。",
        vietnamese: "Gửi bảng nhé?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "お願いします。日付も入れていただけますか。",
        reading: "おねがいします。ひづけもいれていただけますか。",
        vietnamese: "Xin thêm ngày."
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "それなら本日中に用意できます。",
        reading: "それならほんじつじゅうによういできます。",
        vietnamese: "Hôm nay có."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "社内の検討に使わせていただきます。",
        reading: "しゃないのけんとうにつかわせていただきます。",
        vietnamese: "Dùng xét nội bộ."
      }
    ],
    vocabulary: {
      単価改定: {
        collocationJa: "単価改定を申し入れる／単価改定に応じる／単価改定の幅を示す",
        collocationVi: "xin đổi giá",
        exampleJa: "単価改定の根拠を表にまとめた。",
        exampleVi: "lập bảng"
      },
      原材料高騰: {
        collocationJa: "原材料高騰の影響／原材料高騰を受けて／原材料高騰に伴う値上げ",
        collocationVi: "giá đầu vào tăng",
        exampleJa: "原材料高騰を示す請求書を受け取った。",
        exampleVi: "nhận hóa đơn"
      },
      適用時期: {
        collocationJa: "適用時期をずらす／適用時期を明記する／新料金の適用時期",
        collocationVi: "dời thời điểm",
        exampleJa: "見積書に適用時期の記載がなかった。",
        exampleVi: "thiếu ngày"
      },
      根拠資料: {
        collocationJa: "根拠資料を求める／根拠資料を提出する／見積もりの根拠資料",
        collocationVi: "xin căn cứ",
        exampleJa: "根拠資料から取引先の名前を除いた。",
        exampleVi: "xóa tên"
      },
      社内承認: {
        collocationJa: "社内承認を得る／社内承認を取り付ける／社内承認を経て回答する",
        collocationVi: "xin duyệt",
        exampleJa: "社内承認に必要な資料を一覧にした。",
        exampleVi: "liệt kê"
      },
      即答: {
        collocationJa: "即答を避ける／即答を求められる／その場での即答を控える",
        collocationVi: "tránh hứa ngay",
        exampleJa: "資料を読んでから判断するため即答を控えた。",
        exampleVi: "chờ đọc"
      }
    },
    grammar: {
      "～かねます": {
        structureJa:
          "動詞のます形から「ます」を取って「かねます」を付ける。「お引き受けしかねます」「お答えいたしかねます」のように謙譲表現と組み合わせることも多い。自分の権限や契約上の理由から依頼に応じることが難しいと丁寧に断る言い方。否定の意味がすでに含まれる。結論そのものを断るのか、その場での約束だけを断るのかを区別して、難しい行為を具体的に示す。",
        contrastJa:
          "資料の提出については即答しかねます。（今は回答できない）／資料の提出についてはお受けしかねます。（依頼を断る）",
        contrastVi: "hoãn trả lời hay từ chối",
        pitfallVi: "かねません lại chỉ nguy cơ"
      },
      "～を踏まえて回答します": {
        structureJa:
          "資料、事情、検討結果などの名詞＋を踏まえて回答します。相手が示した根拠を自分の判断の材料として扱うことを伝える。動詞を直接つなぐ場合は「確認した内容を踏まえて」のように名詞を補う。電話では相手の事情に理解を示してから、何を基に誰と判断し、いつまでに回答するかを一続きで伝えると、承諾と受け取られる心配が少ない。",
        contrastJa:
          "資料の提出は資料を踏まえて回答します。（資料を判断に生かす）／資料の提出は資料が届いたら回答します。（時期に重点を置く）",
        contrastVi: "căn cứ hay thời điểm",
        pitfallVi: "踏まえて chưa phải đồng ý"
      }
    },
    productionTasks: [
      {
        promptJa: "輸送費の増加を示すものが必要です。前後を比較できる資料を丁寧に求めてください",
        promptVi: "Xin chứng từ",
        modelJa: "改定前後の輸送費を比較できる根拠資料をお送りいただけますでしょうか。",
        modelVi: "so trước sau"
      },
      {
        promptJa: "請求金額の計算方法が不明です。内訳の分かる書類を求めてください",
        promptVi: "Xin chứng từ",
        modelJa: "金額の内訳を確認できる根拠資料をご提供いただけますでしょうか。",
        modelVi: "xin chi tiết"
      }
    ]
  },
  "j2-w05-l05": {
    counterpart: {
      ja: "仕入先の担当者",
      vi: "Đại diện nhà cung cấp"
    },
    dialogue: [
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "資料は届きましたでしょうか。",
        reading: "しりょうはとどきましたでしょうか。",
        vietnamese: "Đã nhận chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい。社内で検討のうえ、明日中に回答します。",
        reading: "はい。しゃないでけんとうのうえ、あすじゅうにかいとうします。",
        vietnamese: "Mai trả lời sau khi xét."
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "明日の朝では難しいですか。",
        reading: "あしたのあさではむずかしいですか。",
        vietnamese: "Sáng mai được chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "会議が午後ですので、朝のお約束はできません。",
        reading: "かいぎがごごですので、あさのおやくそくはできません。",
        vietnamese: "Chiều mới họp."
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "何時ごろ連絡をいただけますか。",
        reading: "なんじごろれんらくをいただけますか。",
        vietnamese: "Khoảng mấy giờ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "夕方に私からお電話いたします。",
        reading: "ゆうがたにわたしからおでんわいたします。",
        vietnamese: "Tôi gọi chiều muộn."
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "外出中かもしれません。",
        reading: "がいしゅつちゅうかもしれません。",
        vietnamese: "Có thể tôi ra ngoài."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "ご不在の場合はメールでよろしいでしょうか。",
        reading: "ごふざいのばあいはメールでよろしいでしょうか。",
        vietnamese: "Vắng thì gửi thư nhé?"
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "ええ、金額も書いてください。",
        reading: "ええ、きんがくもかいてください。",
        vietnamese: "Vâng, ghi cả giá."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "検討の結果と条件を明記します。",
        reading: "けんとうのけっかとじょうけんをめいきします。",
        vietnamese: "Ghi kết quả và điều kiện."
      }
    ],
    vocabulary: {
      単価改定: {
        collocationJa: "単価改定を申し入れる／単価改定に応じる／単価改定の幅を示す",
        collocationVi: "xin đổi giá",
        exampleJa: "単価改定への回答を翌日に約束した。",
        exampleVi: "hẹn ngày mai"
      },
      原材料高騰: {
        collocationJa: "原材料高騰の影響／原材料高騰を受けて／原材料高騰に伴う値上げ",
        collocationVi: "giá đầu vào tăng",
        exampleJa: "原材料高騰への対応を会議で決める。",
        exampleVi: "họp xét"
      },
      適用時期: {
        collocationJa: "適用時期をずらす／適用時期を明記する／新料金の適用時期",
        collocationVi: "dời thời điểm",
        exampleJa: "回答期限と適用時期を別々に記録した。",
        exampleVi: "tách hai mốc"
      },
      根拠資料: {
        collocationJa: "根拠資料を求める／根拠資料を提出する／見積もりの根拠資料",
        collocationVi: "xin căn cứ",
        exampleJa: "午前中に根拠資料がそろった。",
        exampleVi: "đủ buổi sáng"
      },
      社内承認: {
        collocationJa: "社内承認を得る／社内承認を取り付ける／社内承認を経て回答する",
        collocationVi: "xin duyệt",
        exampleJa: "午後の会議で社内承認を得た。",
        exampleVi: "duyệt buổi chiều"
      },
      即答: {
        collocationJa: "即答を避ける／即答を求められる／その場での即答を控える",
        collocationVi: "tránh hứa ngay",
        exampleJa: "即答の代わりに回答期限を示した。",
        exampleVi: "hẹn trả lời"
      }
    },
    grammar: {
      "～かねます": {
        structureJa:
          "動詞のます形から「ます」を取って「かねます」を付ける。「お引き受けしかねます」「お答えいたしかねます」のように謙譲表現と組み合わせることも多い。自分の権限や契約上の理由から依頼に応じることが難しいと丁寧に断る言い方。否定の意味がすでに含まれる。結論そのものを断るのか、その場での約束だけを断るのかを区別して、難しい行為を具体的に示す。",
        contrastJa:
          "回答の期限については即答しかねます。（今は回答できない）／回答の期限についてはお受けしかねます。（依頼を断る）",
        contrastVi: "hoãn trả lời hay từ chối",
        pitfallVi: "かねません lại chỉ nguy cơ"
      },
      "～を踏まえて回答します": {
        structureJa:
          "資料、事情、検討結果などの名詞＋を踏まえて回答します。相手が示した根拠を自分の判断の材料として扱うことを伝える。動詞を直接つなぐ場合は「確認した内容を踏まえて」のように名詞を補う。電話では相手の事情に理解を示してから、何を基に誰と判断し、いつまでに回答するかを一続きで伝えると、承諾と受け取られる心配が少ない。",
        contrastJa:
          "回答の期限は資料を踏まえて回答します。（資料を判断に生かす）／回答の期限は資料が届いたら回答します。（時期に重点を置く）",
        contrastVi: "căn cứ hay thời điểm",
        pitfallVi: "踏まえて chưa phải đồng ý"
      }
    },
    productionTasks: [
      {
        promptJa:
          "取引先から保管費の改定案が届きました。検討の手順と翌日までの回答を約束してください",
        promptVi: "Hẹn trả lời",
        modelJa: "保管費の内訳を社内で検討のうえ、明日中に回答します。",
        modelVi: "mai trả lời"
      },
      {
        promptJa:
          "販売店から手数料の見直しを求められました。週末までに文書で回答すると伝えてください",
        promptVi: "Hẹn trả lời",
        modelJa: "手数料の算定方法を踏まえて社内で検討し、金曜日までに文書で回答いたします。",
        modelVi: "thứ sáu"
      }
    ]
  },
  "j2-w05-review": {
    counterpart: {
      ja: "仕入先の担当者",
      vi: "Đại diện nhà cung cấp"
    },
    dialogue: [
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "先週のご注文も新しい価格でお願いできますか。",
        reading: "せんしゅうのごちゅうもんもあたらしいかかくでおねがいできますか。",
        vietnamese: "Đơn tuần trước cũng đổi?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "ご負担は理解しておりますが、この場でのお約束はいたしかねます。",
        reading: "ごふたんはりかいしておりますが、このばでのおやくそくはいたしかねます。",
        vietnamese: "Hiểu nhưng chưa hứa."
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "もう材料を新しい価格で買っています。",
        reading: "もうざいりょうをあたらしいかかくでかっています。",
        vietnamese: "Đã mua giá mới."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "購入の時期がわかる資料をいただけますか。",
        reading: "こうにゅうのじきがわかるしりょうをいただけますか。",
        vietnamese: "Xin ngày mua."
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "はい。五パーセントの改定で考えています。",
        reading: "はい。ごパーセントのかいていでかんがえています。",
        vietnamese: "Dự tăng 5%."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "契約では一か月前の通知が必要です。",
        reading: "けいやくではいっかげつまえのつうちがひつようです。",
        vietnamese: "Phải báo trước một tháng."
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "では、来月の注文はどうでしょう。",
        reading: "では、らいげつのちゅうもんはどうでしょう。",
        vietnamese: "Đơn tháng tới thì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "通知の日と適用の開始日を確認いたします。",
        reading: "つうちのひとてきようのかいしびをかくにんいたします。",
        vietnamese: "Sẽ rà hai ngày."
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "いつまでにお返事をいただけますか。",
        reading: "いつまでにおへんじをいただけますか。",
        vietnamese: "Khi nào có trả lời?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "資料を踏まえて社内で協議し、明日中にお返事いたします。",
        reading: "しりょうをふまえてしゃないできょうぎし、あすじゅうにおへんじいたします。",
        vietnamese: "Mai báo sau khi bàn."
      }
    ],
    vocabulary: {
      単価改定: {
        collocationJa: "単価改定を申し入れる／単価改定に応じる／単価改定の幅を示す",
        collocationVi: "xin đổi giá",
        exampleJa: "既存の注文は単価改定の対象外だ。",
        exampleVi: "trừ đơn cũ"
      },
      原材料高騰: {
        collocationJa: "原材料高騰の影響／原材料高騰を受けて／原材料高騰に伴う値上げ",
        collocationVi: "giá đầu vào tăng",
        exampleJa: "原材料高騰以前の在庫が残っている。",
        exampleVi: "còn hàng cũ"
      },
      適用時期: {
        collocationJa: "適用時期をずらす／適用時期を明記する／新料金の適用時期",
        collocationVi: "dời thời điểm",
        exampleJa: "受注済みの分だけ適用時期を遅らせた。",
        exampleVi: "dời đơn cũ"
      },
      根拠資料: {
        collocationJa: "根拠資料を求める／根拠資料を提出する／見積もりの根拠資料",
        collocationVi: "xin căn cứ",
        exampleJa: "旧価格の根拠資料も取り寄せた。",
        exampleVi: "xin giá cũ"
      },
      社内承認: {
        collocationJa: "社内承認を得る／社内承認を取り付ける／社内承認を経て回答する",
        collocationVi: "xin duyệt",
        exampleJa: "追加分だけ社内承認を取り直した。",
        exampleVi: "duyệt phần thêm"
      },
      即答: {
        collocationJa: "即答を避ける／即答を求められる／その場での即答を控える",
        collocationVi: "tránh hứa ngay",
        exampleJa: "以前の注文への適用には即答を避けた。",
        exampleVi: "chưa hứa đơn cũ"
      }
    },
    grammar: {
      "～かねます": {
        structureJa:
          "動詞のます形から「ます」を取って「かねます」を付ける。「お引き受けしかねます」「お答えいたしかねます」のように謙譲表現と組み合わせることも多い。自分の権限や契約上の理由から依頼に応じることが難しいと丁寧に断る言い方。否定の意味がすでに含まれる。結論そのものを断るのか、その場での約束だけを断るのかを区別して、難しい行為を具体的に示す。",
        contrastJa:
          "既存契約の変更については即答しかねます。（今は回答できない）／既存契約の変更についてはお受けしかねます。（依頼を断る）",
        contrastVi: "hoãn trả lời hay từ chối",
        pitfallVi: "かねません lại chỉ nguy cơ"
      },
      "～を踏まえて回答します": {
        structureJa:
          "資料、事情、検討結果などの名詞＋を踏まえて回答します。相手が示した根拠を自分の判断の材料として扱うことを伝える。動詞を直接つなぐ場合は「確認した内容を踏まえて」のように名詞を補う。電話では相手の事情に理解を示してから、何を基に誰と判断し、いつまでに回答するかを一続きで伝えると、承諾と受け取られる心配が少ない。",
        contrastJa:
          "既存契約の変更は資料を踏まえて回答します。（資料を判断に生かす）／既存契約の変更は資料が届いたら回答します。（時期に重点を置く）",
        contrastVi: "căn cứ hay thời điểm",
        pitfallVi: "踏まえて chưa phải đồng ý"
      }
    },
    productionTasks: [
      {
        promptJa:
          "予約済みの会場に追加料金を求められました。事情を受け止め、根拠と開始時期を聞いてください",
        promptVi: "Rà hợp đồng",
        modelJa: "ご事情は承知しました。追加料金の根拠資料と適用時期をお示しいただけますか。",
        modelVi: "hỏi căn cứ"
      },
      {
        promptJa:
          "発注済みの印刷物の価格変更を求められました。即答を避けて回答期限を伝えてください",
        promptVi: "Rà hợp đồng",
        modelJa: "すでに発注した分は即答しかねます。契約を確認のうえ、明日中に回答いたします。",
        modelVi: "mai báo"
      }
    ]
  },
  "j2-w05-checkpoint": {
    counterpart: {
      ja: "仕入先の担当者",
      vi: "Đại diện nhà cung cấp"
    },
    dialogue: [
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "本日から単価を変えないと出荷できません。",
        reading: "ほんじつからたんかをかえないとしゅっかできません。",
        vietnamese: "Không tăng thì khó giao."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "ご事情はわかりました。対象は金属の部品だけですね。",
        reading: "ごじじょうはわかりました。たいしょうはきんぞくのぶひんだけですね。",
        vietnamese: "Tôi hiểu. Chỉ kim loại?"
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "はい、五パーセントの値上げです。",
        reading: "はい、ごパーセントのねあげです。",
        vietnamese: "Vâng, tăng 5%."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "本日からの変更は承認できません。契約の通知期間がございます。",
        reading:
          "ほんじつからのへんこうはしょうにんできません。けいやくのつうちきかんがございます。",
        vietnamese: "Còn hạn báo trước."
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "今の注文は別にしましょうか。",
        reading: "いまのちゅうもんはべつにしましょうか。",
        vietnamese: "Tách đơn cũ nhé?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい。今後の注文についても、まず費用の資料をお願いします。",
        reading: "はい。こんごのちゅうもんについても、まずひようのしりょうをおねがいします。",
        vietnamese: "Xin căn cứ đơn mới."
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "資料があればすぐに決まりますか。",
        reading: "しりょうがあればすぐにきまりますか。",
        vietnamese: "Có là chốt ngay?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "社内の判断が必要ですので、即答はできません。",
        reading: "しゃないのはんだんがひつようですので、そくとうはできません。",
        vietnamese: "Phải chờ duyệt."
      },
      {
        speakerJa: "仕入先の担当者",
        speakerVi: "Đại diện nhà cung cấp",
        voice: "female",
        japanese: "では、今日の午前中にお届けします。",
        reading: "では、きょうのごぜんちゅうにおとどけします。",
        vietnamese: "Sáng nay tôi gửi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "受け取り次第、部長と検討して明日の夕方までにご連絡します。",
        reading: "うけとりしだい、ぶちょうとけんとうしてあしたのゆうがたまでにごれんらくします。",
        vietnamese: "Báo trước chiều mai."
      }
    ],
    vocabulary: {
      単価改定: {
        collocationJa: "単価改定を申し入れる／単価改定に応じる／単価改定の幅を示す",
        collocationVi: "xin đổi giá",
        exampleJa: "単価改定の通知日を記録した。",
        exampleVi: "ghi ngày báo"
      },
      原材料高騰: {
        collocationJa: "原材料高騰の影響／原材料高騰を受けて／原材料高騰に伴う値上げ",
        collocationVi: "giá đầu vào tăng",
        exampleJa: "原材料高騰が続く場合の費用も試算した。",
        exampleVi: "tính dài hạn"
      },
      適用時期: {
        collocationJa: "適用時期をずらす／適用時期を明記する／新料金の適用時期",
        collocationVi: "dời thời điểm",
        exampleJa: "通知から一か月後を適用時期とした。",
        exampleVi: "sau một tháng"
      },
      根拠資料: {
        collocationJa: "根拠資料を求める／根拠資料を提出する／見積もりの根拠資料",
        collocationVi: "xin căn cứ",
        exampleJa: "不足していた根拠資料を追加で受け取った。",
        exampleVi: "nhận bổ sung"
      },
      社内承認: {
        collocationJa: "社内承認を得る／社内承認を取り付ける／社内承認を経て回答する",
        collocationVi: "xin duyệt",
        exampleJa: "社内承認が済むまで発注を控えた。",
        exampleVi: "tạm dừng đặt"
      },
      即答: {
        collocationJa: "即答を避ける／即答を求められる／その場での即答を控える",
        collocationVi: "tránh hứa ngay",
        exampleJa: "契約を確認せずに即答した点を反省した。",
        exampleVi: "rút kinh nghiệm"
      }
    },
    grammar: {
      "～かねます": {
        structureJa:
          "動詞のます形から「ます」を取って「かねます」を付ける。「お引き受けしかねます」「お答えいたしかねます」のように謙譲表現と組み合わせることも多い。自分の権限や契約上の理由から依頼に応じることが難しいと丁寧に断る言い方。否定の意味がすでに含まれる。結論そのものを断るのか、その場での約束だけを断るのかを区別して、難しい行為を具体的に示す。",
        contrastJa:
          "出荷条件の交渉については即答しかねます。（今は回答できない）／出荷条件の交渉についてはお受けしかねます。（依頼を断る）",
        contrastVi: "hoãn trả lời hay từ chối",
        pitfallVi: "かねません lại chỉ nguy cơ"
      },
      "～を踏まえて回答します": {
        structureJa:
          "資料、事情、検討結果などの名詞＋を踏まえて回答します。相手が示した根拠を自分の判断の材料として扱うことを伝える。動詞を直接つなぐ場合は「確認した内容を踏まえて」のように名詞を補う。電話では相手の事情に理解を示してから、何を基に誰と判断し、いつまでに回答するかを一続きで伝えると、承諾と受け取られる心配が少ない。",
        contrastJa:
          "出荷条件の交渉は資料を踏まえて回答します。（資料を判断に生かす）／出荷条件の交渉は資料が届いたら回答します。（時期に重点を置く）",
        contrastVi: "căn cứ hay thời điểm",
        pitfallVi: "踏まえて chưa phải đồng ý"
      }
    },
    productionTasks: [
      {
        promptJa:
          "資材会社が今すぐ値上げを求めています。契約の予告期間を示し、適用日を再検討してもらってください",
        promptVi: "Đàm phán",
        modelJa:
          "ご事情は承知いたしましたが、契約では一か月前の通知が必要です。適用日を再度ご検討いただけますか。",
        modelVi: "xin dời ngày"
      },
      {
        promptJa: "修理費の増額について、資料の依頼、判断の保留、翌日の回答を一度に伝えてください",
        promptVi: "Đàm phán",
        modelJa:
          "現時点では即答いたしかねます。部品代の根拠資料をお送りいただければ、社内で検討のうえ明日中に回答いたします。",
        modelVi: "xin phí phụ tùng"
      }
    ]
  }
};
