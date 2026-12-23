import type { PilotLesson } from "../index.js";

export const J2_W11: Readonly<Record<string, PilotLesson>> = {
  "j2-w11-l01": {
    counterpart: {
      ja: "顧客の購買担当者",
      vi: "Phụ trách mua hàng"
    },
    dialogue: [
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "予算を十五パーセントほど減らしたいのですが、納期も延ばせません。",
        reading: "よさんをじゅうごパーセントほどへらしたいのですが、のうきものばせません。",
        vietnamese: "Giảm 15%, giữ hạn."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "最も優先されるのは価格でしょうか、納期でしょうか。",
        reading: "もっともゆうせんされるのはかかくでしょうか、のうきでしょうか。",
        vietnamese: "Giá hay hạn trước?"
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "開店の日は変えられません。",
        reading: "かいてんのひはかえられません。",
        vietnamese: "Ngày mở cố định."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、開店までに全数が必要ですか。",
        reading: "では、かいてんまでにぜんすうがひつようですか。",
        vietnamese: "Cần đủ hàng không?"
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "半分あれば営業を始められます。",
        reading: "はんぶんあればえいぎょうをはじめられます。",
        vietnamese: "Nửa là đủ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "残りを後日お届けする案も検討できますね。",
        reading: "のこりをごじつおとどけするあんもけんとうできますね。",
        vietnamese: "Có thể giao tách."
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "ただし、追加の保証も希望しています。",
        reading: "ただし、ついかのほしょうもきぼうしています。",
        vietnamese: "Cần thêm bảo hành."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "特に保証が必要なのはどの部分でしょうか。",
        reading: "とくにほしょうがひつようなのはどのぶぶんでしょうか。",
        vietnamese: "Phần nào nhất?"
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "店で毎日のように使う機械です。",
        reading: "みせでまいにちのようにつかうきかいです。",
        vietnamese: "Máy dùng hằng ngày."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "それでは、機械の保証を残す条件で試算いたします。",
        reading: "それでは、きかいのほしょうをのこすじょうけんでしさんいたします。",
        vietnamese: "Sẽ tính giữ bảo hành máy."
      }
    ],
    vocabulary: {
      見積条件: {
        collocationJa: "見積条件を確認する／見積条件を提示する／見積条件を満たす",
        collocationVi: "rà báo giá",
        exampleJa: "希望の順位を見積条件に反映した。",
        exampleVi: "theo ưu tiên"
      },
      値引き: {
        collocationJa: "値引きを求める／値引きに応じる／値引きの上限を示す",
        collocationVi: "xin giảm",
        exampleJa: "値引きより早い納品を望む声が強い。",
        exampleVi: "cần giao sớm"
      },
      保証範囲: {
        collocationJa: "保証範囲を限定する／保証範囲を広げる／保証範囲から外す",
        collocationVi: "giới hạn bảo hành",
        exampleJa: "顧客は保証範囲の拡大を希望した。",
        exampleVi: "muốn mở rộng"
      },
      支払条件: {
        collocationJa: "支払条件を見直す／支払条件を変更する／支払条件に合意する",
        collocationVi: "rà thanh toán",
        exampleJa: "予算の都合で支払条件を先に聞いた。",
        exampleVi: "hỏi trước"
      },
      譲歩: {
        collocationJa: "譲歩を求める／譲歩の余地がある／これ以上の譲歩は難しい",
        collocationVi: "xin nhượng bộ",
        exampleJa: "何を守りたいか聞いてから譲歩を求めた。",
        exampleVi: "hỏi ưu tiên"
      },
      代替案: {
        collocationJa: "代替案を示す／代替案を検討する／代替案を受け入れる",
        collocationVi: "đề xuất khác",
        exampleJa: "優先順位に沿った代替案を作った。",
        exampleVi: "bám ưu tiên"
      }
    },
    grammar: {
      "～であれば": {
        structureJa:
          "名詞＋であれば、条件が成立した場合に可能な対応。丁寧な商談で相手の希望を条件として取り上げ、こちらがどこまで応じられるかを示す。動詞を用いるときは「一括でお支払いいただけるのであれば」のように「の」を挟む。条件とその結果を同じ文に置き、単独で値引きだけが約束されたように聞こえないようにする。「検討可能です」は検討できる範囲を示す段階であり、社内で確定した金額を伝える場合は「承認を得ております」と区別する。",
        contrastJa:
          "分割納品であれば割引を検討できます。（条件を提案）／分割納品ですので割引を適用します。（成立した条件に基づく処理）",
        contrastVi: "nếu hay vì",
        pitfallVi: "検討可能 chưa phải cam kết"
      },
      "～に代えて": {
        structureJa:
          "取りやめる条件や方法を表す名詞＋に代えて、新たに採用する条件や方法。交換の対象を先に示し、後ろで代わりの内容を具体的に述べる。両方を提供する「に加えて」とは取引の内容が変わる。相手にとって失われる利点にも触れ、新しい方法でどこまで補えるかを明確にする。書面では適用の開始時期や対象となる注文を添えると、すでに合意した条件にまで変更が及ぶという誤解を防げる。",
        contrastJa:
          "分割納品に代えて別の方法をご提案します。（元の条件を置き換える）／分割納品に加えて別の方法もご用意します。（元の条件も残す）",
        contrastVi: "thay hay thêm",
        pitfallVi: "Trước に là phần bỏ"
      }
    },
    productionTasks: [
      {
        promptJa:
          "会場の費用を下げたい一方、駅からの距離も重視する顧客です。代案を出す前に優先順位を確認してください",
        promptVi: "Hỏi ưu tiên",
        modelJa:
          "会場を選ぶうえで最も優先されるのは、ご予算でしょうか、それとも駅からの近さでしょうか。",
        modelVi: "giá hay vị trí"
      },
      {
        promptJa:
          "特注の家具で仕上がりと短納期の両方を求められました。どちらを守るべきか具体的に尋ねてください",
        promptVi: "Hỏi ưu tiên",
        modelJa: "今回最も優先されるのは、ご指定の仕上げでしょうか、開店前の納品でしょうか。",
        modelVi: "mẫu hay hạn"
      }
    ]
  },
  "j2-w11-l02": {
    counterpart: {
      ja: "顧客の購買担当者",
      vi: "Phụ trách mua hàng"
    },
    dialogue: [
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "すべて今の条件のままで、価格だけ下げられませんか。",
        reading: "すべていまのじょうけんのままで、かかくだけさげられませんか。",
        vietnamese: "Giữ hết, giảm giá nhé?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "現行範囲のまま十五パーセントの値引きは困難です。",
        reading: "げんこうはんいのままじゅうごパーセントのねびきはこんなんです。",
        vietnamese: "Khó giảm 15%."
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "どの費用が大きいのですか。",
        reading: "どのひようがおおきいのですか。",
        vietnamese: "Tốn nhất khoản nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "設置と休日の作業に費用がかかります。",
        reading: "せっちときゅうじつのさぎょうにひようがかかります。",
        vietnamese: "Lắp đặt ngày nghỉ."
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "設置はこちらで行うこともできます。",
        reading: "せっちはこちらでおこなうこともできます。",
        vietnamese: "Chúng tôi tự lắp được."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "その場合は設置の費用を外して計算できます。",
        reading: "そのばあいはせっちのひようをはずしてけいさんできます。",
        vietnamese: "Có thể trừ phí."
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "保証に影響はありませんか。",
        reading: "ほしょうにえいきょうはありませんか。",
        vietnamese: "Ảnh hưởng bảo hành?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "設置に伴う不具合は別に扱う必要があります。",
        reading: "せっちにともなうふぐあいはべつにあつかうひつようがあります。",
        vietnamese: "Lỗi lắp xét riêng."
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "そこがわからないと決められません。",
        reading: "そこがわからないときめられません。",
        vietnamese: "Phải rõ mới quyết."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "対象外になる作業を書面でお示しします。",
        reading: "たいしょうがいになるさぎょうをしょめんでおしめしします。",
        vietnamese: "Sẽ ghi phần loại trừ."
      }
    ],
    vocabulary: {
      見積条件: {
        collocationJa: "見積条件を確認する／見積条件を提示する／見積条件を満たす",
        collocationVi: "rà báo giá",
        exampleJa: "当初の見積条件を変えずに再計算した。",
        exampleVi: "giữ điều kiện"
      },
      値引き: {
        collocationJa: "値引きを求める／値引きに応じる／値引きの上限を示す",
        collocationVi: "xin giảm",
        exampleJa: "一律の値引きでは利益が残らない。",
        exampleVi: "hết lãi"
      },
      保証範囲: {
        collocationJa: "保証範囲を限定する／保証範囲を広げる／保証範囲から外す",
        collocationVi: "giới hạn bảo hành",
        exampleJa: "保証範囲を維持するため費用を見直した。",
        exampleVi: "rà phí"
      },
      支払条件: {
        collocationJa: "支払条件を見直す／支払条件を変更する／支払条件に合意する",
        collocationVi: "rà thanh toán",
        exampleJa: "価格を保つ代わりに支払条件を緩めた。",
        exampleVi: "nới kỳ trả"
      },
      譲歩: {
        collocationJa: "譲歩を求める／譲歩の余地がある／これ以上の譲歩は難しい",
        collocationVi: "xin nhượng bộ",
        exampleJa: "金額だけの譲歩は避けた。",
        exampleVi: "không chỉ giảm"
      },
      代替案: {
        collocationJa: "代替案を示す／代替案を検討する／代替案を受け入れる",
        collocationVi: "đề xuất khác",
        exampleJa: "予算内に収まる代替案を探した。",
        exampleVi: "vừa ngân sách"
      }
    },
    grammar: {
      "～であれば": {
        structureJa:
          "名詞＋であれば、条件が成立した場合に可能な対応。丁寧な商談で相手の希望を条件として取り上げ、こちらがどこまで応じられるかを示す。動詞を用いるときは「一括でお支払いいただけるのであれば」のように「の」を挟む。条件とその結果を同じ文に置き、単独で値引きだけが約束されたように聞こえないようにする。「検討可能です」は検討できる範囲を示す段階であり、社内で確定した金額を伝える場合は「承認を得ております」と区別する。",
        contrastJa:
          "現地での設置であれば割引を検討できます。（条件を提案）／現地での設置ですので割引を適用します。（成立した条件に基づく処理）",
        contrastVi: "nếu hay vì",
        pitfallVi: "検討可能 chưa phải cam kết"
      },
      "～に代えて": {
        structureJa:
          "取りやめる条件や方法を表す名詞＋に代えて、新たに採用する条件や方法。交換の対象を先に示し、後ろで代わりの内容を具体的に述べる。両方を提供する「に加えて」とは取引の内容が変わる。相手にとって失われる利点にも触れ、新しい方法でどこまで補えるかを明確にする。書面では適用の開始時期や対象となる注文を添えると、すでに合意した条件にまで変更が及ぶという誤解を防げる。",
        contrastJa:
          "現地での設置に代えて別の方法をご提案します。（元の条件を置き換える）／現地での設置に加えて別の方法もご用意します。（元の条件も残す）",
        contrastVi: "thay hay thêm",
        pitfallVi: "Trước に là phần bỏ"
      }
    },
    productionTasks: [
      {
        promptJa:
          "通訳の時間を減らさずに二割の値引きを求められました。難しい理由と変更できる費用を説明してください",
        promptVi: "Nêu giới hạn",
        modelJa:
          "現在の通訳時間のまま二割の値引きは困難です。出張に代えて遠隔で対応すれば、交通費を削減できます。",
        modelVi: "giảm đi lại"
      },
      {
        promptJa:
          "全店舗への訪問を維持したまま料金を下げたいという相談です。訪問回数を条件にして答えてください",
        promptVi: "Nêu giới hạn",
        modelJa:
          "現行の訪問回数のままではご希望の値引きは困難です。毎月の訪問を隔月に変更する案でしたら検討できます。",
        modelVi: "giảm số lần"
      }
    ]
  },
  "j2-w11-l03": {
    counterpart: {
      ja: "顧客の購買担当者",
      vi: "Phụ trách mua hàng"
    },
    dialogue: [
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "開店までの納品と保証の延長を両方お願いします。",
        reading: "かいてんまでののうひんとほしょうのえんちょうをりょうほうおねがいします。",
        vietnamese: "Giao kịp, thêm bảo hành."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "納期を維持する場合は保証範囲をご調整ください。",
        reading: "のうきをいじするばあいはほしょうはんいをごちょうせいください。",
        vietnamese: "Giữ hạn xin chỉnh bảo hành."
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "機械の保証は外せませんよ。",
        reading: "きかいのほしょうははずせませんよ。",
        vietnamese: "Phải giữ phần máy."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "機械は残して、消耗品を除く案はいかがですか。",
        reading: "きかいはのこして、しょうもうひんをのぞくあんはいかがですか。",
        vietnamese: "Trừ vật tư nhé?"
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "消耗品の交換はどうなりますか。",
        reading: "しょうもうひんのこうかんはどうなりますか。",
        vietnamese: "Thay thế thì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "交換の際に部品の代金だけをいただきます。",
        reading: "こうかんのさいにぶひんのだいきんだけをいただきます。",
        vietnamese: "Chỉ thu tiền linh kiện."
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "作業の費用は含まれるのですね。",
        reading: "さぎょうのひようはふくまれるのですね。",
        vietnamese: "Công đã gồm?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、作業の費用は今回の見積もりに含めます。",
        reading: "はい、さぎょうのひようはこんかいのみつもりにふくめます。",
        vietnamese: "Vâng, đã tính."
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "その条件なら社内に説明できます。",
        reading: "そのじょうけんならしゃないにせつめいできます。",
        vietnamese: "Có thể trình nội bộ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "交換の条件を見積書に追記いたします。",
        reading: "こうかんのじょうけんをみつもりしょについきいたします。",
        vietnamese: "Sẽ ghi thêm."
      }
    ],
    vocabulary: {
      見積条件: {
        collocationJa: "見積条件を確認する／見積条件を提示する／見積条件を満たす",
        collocationVi: "rà báo giá",
        exampleJa: "保証の期間を見積条件に含めた。",
        exampleVi: "thêm thời hạn"
      },
      値引き: {
        collocationJa: "値引きを求める／値引きに応じる／値引きの上限を示す",
        collocationVi: "xin giảm",
        exampleJa: "追加保証と値引きの両立は難しい。",
        exampleVi: "khó giữ cả"
      },
      保証範囲: {
        collocationJa: "保証範囲を限定する／保証範囲を広げる／保証範囲から外す",
        collocationVi: "giới hạn bảo hành",
        exampleJa: "消耗品を保証範囲から外した。",
        exampleVi: "trừ vật tư"
      },
      支払条件: {
        collocationJa: "支払条件を見直す／支払条件を変更する／支払条件に合意する",
        collocationVi: "rà thanh toán",
        exampleJa: "支払条件と修理費の扱いを確認した。",
        exampleVi: "rà phí sửa"
      },
      譲歩: {
        collocationJa: "譲歩を求める／譲歩の余地がある／これ以上の譲歩は難しい",
        collocationVi: "xin nhượng bộ",
        exampleJa: "保証の期間について譲歩を引き出した。",
        exampleVi: "đổi thời hạn"
      },
      代替案: {
        collocationJa: "代替案を示す／代替案を検討する／代替案を受け入れる",
        collocationVi: "đề xuất khác",
        exampleJa: "修理に代わる代替案を提示した。",
        exampleVi: "thay sửa chữa"
      }
    },
    grammar: {
      "～であれば": {
        structureJa:
          "名詞＋であれば、条件が成立した場合に可能な対応。丁寧な商談で相手の希望を条件として取り上げ、こちらがどこまで応じられるかを示す。動詞を用いるときは「一括でお支払いいただけるのであれば」のように「の」を挟む。条件とその結果を同じ文に置き、単独で値引きだけが約束されたように聞こえないようにする。「検討可能です」は検討できる範囲を示す段階であり、社内で確定した金額を伝える場合は「承認を得ております」と区別する。",
        contrastJa:
          "保証の延長であれば割引を検討できます。（条件を提案）／保証の延長ですので割引を適用します。（成立した条件に基づく処理）",
        contrastVi: "nếu hay vì",
        pitfallVi: "検討可能 chưa phải cam kết"
      },
      "～に代えて": {
        structureJa:
          "取りやめる条件や方法を表す名詞＋に代えて、新たに採用する条件や方法。交換の対象を先に示し、後ろで代わりの内容を具体的に述べる。両方を提供する「に加えて」とは取引の内容が変わる。相手にとって失われる利点にも触れ、新しい方法でどこまで補えるかを明確にする。書面では適用の開始時期や対象となる注文を添えると、すでに合意した条件にまで変更が及ぶという誤解を防げる。",
        contrastJa:
          "保証の延長に代えて別の方法をご提案します。（元の条件を置き換える）／保証の延長に加えて別の方法もご用意します。（元の条件も残す）",
        contrastVi: "thay hay thêm",
        pitfallVi: "Trước に là phần bỏ"
      }
    },
    productionTasks: [
      {
        promptJa:
          "週末までの修理を希望されています。期限を守るには無料で対応する範囲を狭める必要があると伝えてください",
        promptVi: "Đổi điều kiện",
        modelJa:
          "週末までの納期を維持する場合は、無償修理の対象を本体に限る形で保証範囲をご調整ください。",
        modelVi: "chỉ máy chính"
      },
      {
        promptJa:
          "特急配送を希望する顧客に、追加保証の代わりに標準保証を使う方法を提案してください",
        promptVi: "Đổi điều kiện",
        modelJa:
          "特急配送をご希望であれば、追加保証に代えて標準保証をご利用いただく形でいかがでしょうか。",
        modelVi: "bảo hành chuẩn"
      }
    ]
  },
  "j2-w11-l04": {
    counterpart: {
      ja: "顧客の購買担当者",
      vi: "Phụ trách mua hàng"
    },
    dialogue: [
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "支払いの方法で価格は変わりますか。",
        reading: "しはらいのほうほうでかかくはかわりますか。",
        vietnamese: "Cách trả có ảnh hưởng?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一括払いであれば八パーセントまで検討可能です。",
        reading: "いっかつばらいであればはちパーセントまでけんとうかのうです。",
        vietnamese: "Trả gộp xét đến 8%."
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "八パーセントで決まりですね。",
        reading: "はちパーセントできまりですね。",
        vietnamese: "Chốt 8% nhé?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "申し訳ありませんが、いまお伝えしたのは検討できる上限です。",
        reading: "もうしわけありませんが、いまおつたえしたのはけんとうできるじょうげんです。",
        vietnamese: "Mới là mức trần."
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "支払いはいつまでですか。",
        reading: "しはらいはいつまでですか。",
        vietnamese: "Trả khi nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "納品した月の末までにお願いできますか。",
        reading: "のうひんしたつきのすえまでにおねがいできますか。",
        vietnamese: "Cuối tháng giao được chứ?"
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "経理に確認する必要があります。",
        reading: "けいりにかくにんするひつようがあります。",
        vietnamese: "Cần hỏi kế toán."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "分割の場合も比較できるようにいたしましょうか。",
        reading: "ぶんかつのばあいもひかくできるようにいたしましょうか。",
        vietnamese: "So cả trả góp nhé?"
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "ええ、二回に分ける場合をお願いします。",
        reading: "ええ、にかいにわけるばあいをおねがいします。",
        vietnamese: "Vâng, hai đợt."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、二つの支払条件で金額をお出しします。",
        reading: "では、ふたつのしはらいじょうけんできんがくをおだしします。",
        vietnamese: "Sẽ tính hai cách."
      }
    ],
    vocabulary: {
      見積条件: {
        collocationJa: "見積条件を確認する／見積条件を提示する／見積条件を満たす",
        collocationVi: "rà báo giá",
        exampleJa: "支払いの回数も見積条件の一つだ。",
        exampleVi: "số lần trả"
      },
      値引き: {
        collocationJa: "値引きを求める／値引きに応じる／値引きの上限を示す",
        collocationVi: "xin giảm",
        exampleJa: "一括払いを条件に値引きを検討した。",
        exampleVi: "trả một lần"
      },
      保証範囲: {
        collocationJa: "保証範囲を限定する／保証範囲を広げる／保証範囲から外す",
        collocationVi: "giới hạn bảo hành",
        exampleJa: "一括払いでも保証範囲は同じだ。",
        exampleVi: "giữ nguyên"
      },
      支払条件: {
        collocationJa: "支払条件を見直す／支払条件を変更する／支払条件に合意する",
        collocationVi: "rà thanh toán",
        exampleJa: "支払条件を分割から一括に改めた。",
        exampleVi: "trả gộp"
      },
      譲歩: {
        collocationJa: "譲歩を求める／譲歩の余地がある／これ以上の譲歩は難しい",
        collocationVi: "xin nhượng bộ",
        exampleJa: "支払いの時期に関する譲歩を得た。",
        exampleVi: "đổi ngày trả"
      },
      代替案: {
        collocationJa: "代替案を示す／代替案を検討する／代替案を受け入れる",
        collocationVi: "đề xuất khác",
        exampleJa: "一括払いが難しい場合の代替案もある。",
        exampleVi: "cách trả khác"
      }
    },
    grammar: {
      "～であれば": {
        structureJa:
          "名詞＋であれば、条件が成立した場合に可能な対応。丁寧な商談で相手の希望を条件として取り上げ、こちらがどこまで応じられるかを示す。動詞を用いるときは「一括でお支払いいただけるのであれば」のように「の」を挟む。条件とその結果を同じ文に置き、単独で値引きだけが約束されたように聞こえないようにする。「検討可能です」は検討できる範囲を示す段階であり、社内で確定した金額を伝える場合は「承認を得ております」と区別する。",
        contrastJa:
          "代金のお支払いであれば割引を検討できます。（条件を提案）／代金のお支払いですので割引を適用します。（成立した条件に基づく処理）",
        contrastVi: "nếu hay vì",
        pitfallVi: "検討可能 chưa phải cam kết"
      },
      "～に代えて": {
        structureJa:
          "取りやめる条件や方法を表す名詞＋に代えて、新たに採用する条件や方法。交換の対象を先に示し、後ろで代わりの内容を具体的に述べる。両方を提供する「に加えて」とは取引の内容が変わる。相手にとって失われる利点にも触れ、新しい方法でどこまで補えるかを明確にする。書面では適用の開始時期や対象となる注文を添えると、すでに合意した条件にまで変更が及ぶという誤解を防げる。",
        contrastJa:
          "代金のお支払いに代えて別の方法をご提案します。（元の条件を置き換える）／代金のお支払いに加えて別の方法もご用意します。（元の条件も残す）",
        contrastVi: "thay hay thêm",
        pitfallVi: "Trước に là phần bỏ"
      }
    },
    productionTasks: [
      {
        promptJa:
          "研修の年間料金を下げたいと言われました。年払いを条件に割引の上限を提示し、まだ未確定であることを伝えてください",
        promptVi: "Đặt điều kiện",
        modelJa:
          "一年分の一括払いであれば五パーセントまで検討可能です。正式な金額は承認後にお伝えします。",
        modelVi: "xét đến 5%"
      },
      {
        promptJa:
          "顧客が月払いを希望しています。半年分をまとめてもらえば値引きを検討できると伝えてください",
        promptVi: "Đặt điều kiện",
        modelJa:
          "月払いに代えて半年分をまとめてお支払いいただけるのであれば、三パーセントまでの値引きを検討できます。",
        modelVi: "xét đến 3%"
      }
    ]
  },
  "j2-w11-l05": {
    counterpart: {
      ja: "顧客の購買担当者",
      vi: "Phụ trách mua hàng"
    },
    dialogue: [
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "条件が多くて、どれを選べばいいか迷います。",
        reading: "じょうけんがおおくて、どれをえらべばいいかまよいます。",
        vietnamese: "Nhiều cách quá."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "三つの組み合わせ案を文書でご提示します。",
        reading: "みっつのくみあわせあんをぶんしょでごていじします。",
        vietnamese: "Sẽ gửi ba phương án."
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "一つ目は納期を優先してください。",
        reading: "ひとつめはのうきをゆうせんしてください。",
        vietnamese: "Một, giữ hạn."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、機械の保証を残し、開店までに納める案です。",
        reading: "はい、きかいのほしょうをのこし、かいてんまでにおさめるあんです。",
        vietnamese: "Giữ máy và hạn."
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "二つ目は価格を中心にお願いします。",
        reading: "ふたつめはかかくをちゅうしんにおねがいします。",
        vietnamese: "Hai, ưu tiên giá."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一括払いで設置を御社にお願いする案にしましょう。",
        reading: "いっかつばらいでせっちをおんしゃにおねがいするあんにしましょう。",
        vietnamese: "Trả gộp, tự lắp."
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "保証を広げる案も見たいです。",
        reading: "ほしょうをひろげるあんもみたいです。",
        vietnamese: "Muốn cả bảo hành rộng."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "三つ目は納品を分けて追加の保証をつけます。",
        reading: "みっつめはのうひんをわけてついかのほしょうをつけます。",
        vietnamese: "Ba, tách giao thêm bảo hành."
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "総額で比べられると助かります。",
        reading: "そうがくでくらべられるとたすかります。",
        vietnamese: "Cần so tổng tiền."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "各案の総額と対象外の費用を並べて記載します。",
        reading: "かくあんのそうがくとたいしょうがいのひようをならべてきさいします。",
        vietnamese: "Ghi tổng và phần ngoài."
      }
    ],
    vocabulary: {
      見積条件: {
        collocationJa: "見積条件を確認する／見積条件を提示する／見積条件を満たす",
        collocationVi: "rà báo giá",
        exampleJa: "三通りの見積条件を横に並べた。",
        exampleVi: "so ba cách"
      },
      値引き: {
        collocationJa: "値引きを求める／値引きに応じる／値引きの上限を示す",
        collocationVi: "xin giảm",
        exampleJa: "値引きの幅を案ごとに記した。",
        exampleVi: "ghi từng mức"
      },
      保証範囲: {
        collocationJa: "保証範囲を限定する／保証範囲を広げる／保証範囲から外す",
        collocationVi: "giới hạn bảo hành",
        exampleJa: "保証範囲の違いを色で示した。",
        exampleVi: "tô màu"
      },
      支払条件: {
        collocationJa: "支払条件を見直す／支払条件を変更する／支払条件に合意する",
        collocationVi: "rà thanh toán",
        exampleJa: "案ごとに支払条件を明示した。",
        exampleVi: "ghi từng cách"
      },
      譲歩: {
        collocationJa: "譲歩を求める／譲歩の余地がある／これ以上の譲歩は難しい",
        collocationVi: "xin nhượng bộ",
        exampleJa: "双方の譲歩を一覧にした。",
        exampleVi: "liệt kê"
      },
      代替案: {
        collocationJa: "代替案を示す／代替案を検討する／代替案を受け入れる",
        collocationVi: "đề xuất khác",
        exampleJa: "代替案を比較する資料を送った。",
        exampleVi: "gửi so sánh"
      }
    },
    grammar: {
      "～であれば": {
        structureJa:
          "名詞＋であれば、条件が成立した場合に可能な対応。丁寧な商談で相手の希望を条件として取り上げ、こちらがどこまで応じられるかを示す。動詞を用いるときは「一括でお支払いいただけるのであれば」のように「の」を挟む。条件とその結果を同じ文に置き、単独で値引きだけが約束されたように聞こえないようにする。「検討可能です」は検討できる範囲を示す段階であり、社内で確定した金額を伝える場合は「承認を得ております」と区別する。",
        contrastJa:
          "条件の比較であれば割引を検討できます。（条件を提案）／条件の比較ですので割引を適用します。（成立した条件に基づく処理）",
        contrastVi: "nếu hay vì",
        pitfallVi: "検討可能 chưa phải cam kết"
      },
      "～に代えて": {
        structureJa:
          "取りやめる条件や方法を表す名詞＋に代えて、新たに採用する条件や方法。交換の対象を先に示し、後ろで代わりの内容を具体的に述べる。両方を提供する「に加えて」とは取引の内容が変わる。相手にとって失われる利点にも触れ、新しい方法でどこまで補えるかを明確にする。書面では適用の開始時期や対象となる注文を添えると、すでに合意した条件にまで変更が及ぶという誤解を防げる。",
        contrastJa:
          "条件の比較に代えて別の方法をご提案します。（元の条件を置き換える）／条件の比較に加えて別の方法もご用意します。（元の条件も残す）",
        contrastVi: "thay hay thêm",
        pitfallVi: "Trước に là phần bỏ"
      }
    },
    productionTasks: [
      {
        promptJa:
          "保守契約で料金、訪問回数、対応時間の違いが分かりにくいと言われました。文書で何を提示するか約束してください",
        promptVi: "Trình ba cách",
        modelJa:
          "料金、訪問回数、対応時間を変えた三つの組み合わせ案を文書でご提示します。年間の総額も併記いたします。",
        modelVi: "so phí năm"
      },
      {
        promptJa:
          "配送契約の交渉後、経理に提出できる比較資料を頼まれました。三つの案と追加費用の記載を約束してください",
        promptVi: "Trình ba cách",
        modelJa:
          "便数と納期を変えた三つの組み合わせ案を文書でご提示します。追加料金が発生する条件も明記いたします。",
        modelVi: "ghi phụ phí"
      }
    ]
  },
  "j2-w11-review": {
    counterpart: {
      ja: "顧客の購買担当者",
      vi: "Phụ trách mua hàng"
    },
    dialogue: [
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "開店に必要な数量だけ先に届けば、残りは来月でも構いません。",
        reading:
          "かいてんにひつようなすうりょうだけさきにとどけば、のこりはらいげつでもかまいません。",
        vietnamese: "Cần một phần trước."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、まず納期を優先し、残りの費用を見直しましょう。",
        reading: "では、まずのうきをゆうせんし、のこりのひようをみなおしましょう。",
        vietnamese: "Ưu tiên hạn trước."
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "それで十五パーセントも下がりますか。",
        reading: "それでじゅうごパーセントもさがりますか。",
        vietnamese: "Giảm 15% được không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "設置も含めたままでは難しいです。お支払いは一括で可能でしょうか。",
        reading: "せっちもふくめたままではむずかしいです。おしはらいはいっかつでかのうでしょうか。",
        vietnamese: "Khó nếu gồm lắp. Trả gộp?"
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "全数が届いてからなら可能です。",
        reading: "ぜんすうがとどいてからならかのうです。",
        vietnamese: "Sau khi nhận đủ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "その条件で八パーセントを上限に検討いたします。",
        reading: "そのじょうけんではちパーセントをじょうげんにけんとういたします。",
        vietnamese: "Xét tối đa 8%."
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "保証を広げる場合も同じですか。",
        reading: "ほしょうをひろげるばあいもおなじですか。",
        vietnamese: "Thêm bảo hành cũng vậy?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "追加の保証をつける場合は値引きの幅が変わります。",
        reading: "ついかのほしょうをつけるばあいはねびきのはばがかわります。",
        vietnamese: "Mức giảm sẽ đổi."
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "両方の条件を持ち帰りたいです。",
        reading: "りょうほうのじょうけんをもちかえりたいです。",
        vietnamese: "Muốn mang về so."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "標準の条件も加え、三案を本日中に文書でお渡しします。",
        reading:
          "ひょうじゅんのじょうけんもくわえ、さんあんをほんじつじゅうにぶんしょでおわたしします。",
        vietnamese: "Nay gửi ba cách."
      }
    ],
    vocabulary: {
      見積条件: {
        collocationJa: "見積条件を確認する／見積条件を提示する／見積条件を満たす",
        collocationVi: "rà báo giá",
        exampleJa: "短納期の場合だけ見積条件を変えた。",
        exampleVi: "đổi khi gấp"
      },
      値引き: {
        collocationJa: "値引きを求める／値引きに応じる／値引きの上限を示す",
        collocationVi: "xin giảm",
        exampleJa: "納期を延ばして値引きの余地を作った。",
        exampleVi: "dời hạn"
      },
      保証範囲: {
        collocationJa: "保証範囲を限定する／保証範囲を広げる／保証範囲から外す",
        collocationVi: "giới hạn bảo hành",
        exampleJa: "早期に納める分は保証範囲を別に定めた。",
        exampleVi: "quy định riêng"
      },
      支払条件: {
        collocationJa: "支払条件を見直す／支払条件を変更する／支払条件に合意する",
        collocationVi: "rà thanh toán",
        exampleJa: "納品の回数に合わせて支払条件を変えた。",
        exampleVi: "theo đợt giao"
      },
      譲歩: {
        collocationJa: "譲歩を求める／譲歩の余地がある／これ以上の譲歩は難しい",
        collocationVi: "xin nhượng bộ",
        exampleJa: "納期に関する譲歩は難しかった。",
        exampleVi: "khó dời hạn"
      },
      代替案: {
        collocationJa: "代替案を示す／代替案を検討する／代替案を受け入れる",
        collocationVi: "đề xuất khác",
        exampleJa: "一部だけ先に納める代替案が通った。",
        exampleVi: "giao trước một phần"
      }
    },
    grammar: {
      "～であれば": {
        structureJa:
          "名詞＋であれば、条件が成立した場合に可能な対応。丁寧な商談で相手の希望を条件として取り上げ、こちらがどこまで応じられるかを示す。動詞を用いるときは「一括でお支払いいただけるのであれば」のように「の」を挟む。条件とその結果を同じ文に置き、単独で値引きだけが約束されたように聞こえないようにする。「検討可能です」は検討できる範囲を示す段階であり、社内で確定した金額を伝える場合は「承認を得ております」と区別する。",
        contrastJa:
          "開店日の確保であれば割引を検討できます。（条件を提案）／開店日の確保ですので割引を適用します。（成立した条件に基づく処理）",
        contrastVi: "nếu hay vì",
        pitfallVi: "検討可能 chưa phải cam kết"
      },
      "～に代えて": {
        structureJa:
          "取りやめる条件や方法を表す名詞＋に代えて、新たに採用する条件や方法。交換の対象を先に示し、後ろで代わりの内容を具体的に述べる。両方を提供する「に加えて」とは取引の内容が変わる。相手にとって失われる利点にも触れ、新しい方法でどこまで補えるかを明確にする。書面では適用の開始時期や対象となる注文を添えると、すでに合意した条件にまで変更が及ぶという誤解を防げる。",
        contrastJa:
          "開店日の確保に代えて別の方法をご提案します。（元の条件を置き換える）／開店日の確保に加えて別の方法もご用意します。（元の条件も残す）",
        contrastVi: "thay hay thêm",
        pitfallVi: "Trước に là phần bỏ"
      }
    },
    productionTasks: [
      {
        promptJa:
          "展示会の開始日を守りたい顧客が、費用の削減と追加の機材も希望しています。優先事項を確かめ、分けて納める案を述べてください",
        promptVi: "Chốt ưu tiên",
        modelJa:
          "最も優先されるのは初日の展示でしょうか。それでしたら、必要な機材を先に納め、追加分を後日お届けする案をご提案します。",
        modelVi: "tách giao thiết bị"
      },
      {
        promptJa:
          "納品が二回になる場合の支払いと保証の条件を聞かれました。割引の前提と比較資料の提出を伝えてください",
        promptVi: "Chốt ưu tiên",
        modelJa:
          "全数納品後の一括払いであれば値引きを検討できます。保証範囲を変えた三つの組み合わせ案を文書でご提示します。",
        modelVi: "trả sau khi đủ"
      }
    ]
  },
  "j2-w11-checkpoint": {
    counterpart: {
      ja: "顧客の購買担当者",
      vi: "Phụ trách mua hàng"
    },
    dialogue: [
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "社内では価格よりも保証を残すように言われました。",
        reading: "しゃないではかかくよりもほしょうをのこすようにいわれました。",
        vietnamese: "Nội bộ muốn giữ bảo hành."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "最優先は機械の保証という理解でよろしいですか。",
        reading: "さいゆうせんはきかいのほしょうというりかいでよろしいですか。",
        vietnamese: "Ưu tiên máy đúng không?"
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "はい、ただし開店の日も動かせません。",
        reading: "はい、ただしかいてんのひもうごかせません。",
        vietnamese: "Vâng, giữ cả hạn."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、消耗品だけを保証から外す方法がございます。",
        reading: "では、しょうもうひんだけをほしょうからはずすほうほうがございます。",
        vietnamese: "Trừ vật tư thôi."
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "支払いを二回に分けると値引きはどうなりますか。",
        reading: "しはらいをにかいにわけるとねびきはどうなりますか。",
        vietnamese: "Hai đợt giảm sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "八パーセントの案は一括払いが前提です。分割の場合は再計算が必要です。",
        reading:
          "はちパーセントのあんはいっかつばらいがぜんていです。ぶんかつのばあいはさいけいさんがひつようです。",
        vietnamese: "8% cần trả gộp."
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "一割五分の案は残せませんか。",
        reading: "いちわりごぶのあんはのこせませんか。",
        vietnamese: "Còn cách giảm 15%?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "今の保証と納期を守る限り、ご希望の金額には届きません。",
        reading: "いまのほしょうとのうきをまもるかぎり、ごきぼうのきんがくにはとどきません。",
        vietnamese: "Giữ cả hai thì không."
      },
      {
        speakerJa: "顧客の購買担当者",
        speakerVi: "Phụ trách mua hàng",
        voice: "female",
        japanese: "では、分割の案も入れてください。",
        reading: "では、ぶんかつのあんもいれてください。",
        vietnamese: "Thêm trả góp nhé."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "承知しました。三案のうち一つを分割払いに変更してお送りします。",
        reading:
          "しょうちしました。さんあんのうちひとつをぶんかつばらいにへんこうしておおくりします。",
        vietnamese: "Đổi một trong ba."
      }
    ],
    vocabulary: {
      見積条件: {
        collocationJa: "見積条件を確認する／見積条件を提示する／見積条件を満たす",
        collocationVi: "rà báo giá",
        exampleJa: "合意した見積条件を文書に残した。",
        exampleVi: "ghi điều kiện"
      },
      値引き: {
        collocationJa: "値引きを求める／値引きに応じる／値引きの上限を示す",
        collocationVi: "xin giảm",
        exampleJa: "値引きの承認は部長が行う。",
        exampleVi: "trưởng phòng duyệt"
      },
      保証範囲: {
        collocationJa: "保証範囲を限定する／保証範囲を広げる／保証範囲から外す",
        collocationVi: "giới hạn bảo hành",
        exampleJa: "保証範囲の変更には書面が要る。",
        exampleVi: "cần văn bản"
      },
      支払条件: {
        collocationJa: "支払条件を見直す／支払条件を変更する／支払条件に合意する",
        collocationVi: "rà thanh toán",
        exampleJa: "経理が最終的な支払条件を確認した。",
        exampleVi: "kế toán rà"
      },
      譲歩: {
        collocationJa: "譲歩を求める／譲歩の余地がある／これ以上の譲歩は難しい",
        collocationVi: "xin nhượng bộ",
        exampleJa: "最後の譲歩には上司の許可を得た。",
        exampleVi: "xin phép"
      },
      代替案: {
        collocationJa: "代替案を示す／代替案を検討する／代替案を受け入れる",
        collocationVi: "đề xuất khác",
        exampleJa: "代替案の中から一つを選んだ。",
        exampleVi: "chọn một"
      }
    },
    grammar: {
      "～であれば": {
        structureJa:
          "名詞＋であれば、条件が成立した場合に可能な対応。丁寧な商談で相手の希望を条件として取り上げ、こちらがどこまで応じられるかを示す。動詞を用いるときは「一括でお支払いいただけるのであれば」のように「の」を挟む。条件とその結果を同じ文に置き、単独で値引きだけが約束されたように聞こえないようにする。「検討可能です」は検討できる範囲を示す段階であり、社内で確定した金額を伝える場合は「承認を得ております」と区別する。",
        contrastJa:
          "分割でのお支払いであれば割引を検討できます。（条件を提案）／分割でのお支払いですので割引を適用します。（成立した条件に基づく処理）",
        contrastVi: "nếu hay vì",
        pitfallVi: "検討可能 chưa phải cam kết"
      },
      "～に代えて": {
        structureJa:
          "取りやめる条件や方法を表す名詞＋に代えて、新たに採用する条件や方法。交換の対象を先に示し、後ろで代わりの内容を具体的に述べる。両方を提供する「に加えて」とは取引の内容が変わる。相手にとって失われる利点にも触れ、新しい方法でどこまで補えるかを明確にする。書面では適用の開始時期や対象となる注文を添えると、すでに合意した条件にまで変更が及ぶという誤解を防げる。",
        contrastJa:
          "分割でのお支払いに代えて別の方法をご提案します。（元の条件を置き換える）／分割でのお支払いに加えて別の方法もご用意します。（元の条件も残す）",
        contrastVi: "thay hay thêm",
        pitfallVi: "Trước に là phần bỏ"
      }
    },
    productionTasks: [
      {
        promptJa:
          "設備の購入で保証だけは維持したいと言われました。現在の条件では値引きが難しいことと、支払いを変えた場合の可能性を伝えてください",
        promptVi: "Đàm phán giá",
        modelJa:
          "保証を維持したままの大幅な値引きは困難です。ただし一括払いであれば、五パーセントまで検討可能です。",
        modelVi: "trả gộp xét 5%"
      },
      {
        promptJa:
          "顧客が納期を譲れない一方で保守時間の変更には応じられます。条件の交換と書面の提出を提案してください",
        promptVi: "Đàm phán giá",
        modelJa:
          "納期を維持する場合は、夜間対応に代えて平日の保守をご検討ください。時間帯を変えた三つの案を文書でご提示します。",
        modelVi: "đổi giờ hỗ trợ"
      }
    ]
  }
};
