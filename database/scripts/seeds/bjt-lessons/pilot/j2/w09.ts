import type { PilotLesson } from "../index.js";

export const J2_W09: Readonly<Record<string, PilotLesson>> = {
  "j2-w09-l01": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "今回の不良は担当者の入力ミスですか。",
        reading: "こんかいのふりょうはたんとうしゃのにゅうりょくミスですか。",
        vietnamese: "Lỗi lần này do nhập sai à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "作業ミスだけでなく、検査設計にも問題があります。",
        reading: "さぎょうミスだけでなく、けんさせっけいにももんだいがあります。",
        vietnamese: "Không chỉ vậy, thiết kế kiểm tra cũng có vấn đề."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "入力のどこが違ったのですか。",
        reading: "にゅうりょくのどこがちがったのですか。",
        vietnamese: "Nhập sai chỗ nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "温度の設定が基準より高くなっていました。",
        reading: "おんどのせっていがきじゅんよりたかくなっていました。",
        vietnamese: "Nhiệt độ cài cao hơn chuẩn."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "検査で温度を見ていなかったのですか。",
        reading: "けんさでおんどをみていなかったのですか。",
        vietnamese: "Lúc kiểm không xem nhiệt độ à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "記録はありましたが、上限との比較がありませんでした。",
        reading: "きろくはありましたが、じょうげんとのひかくがありませんでした。",
        vietnamese: "Có ghi, nhưng không so giới hạn trên."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、原因を二つに分けてください。",
        reading: "では、げんいんをふたつにわけてください。",
        vietnamese: "Vậy tách làm hai nguyên nhân."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "設定を誤った理由と見逃した理由を別に調べます。",
        reading: "せっていをあやまったりゆうとみのがしたりゆうをべつにしらべます。",
        vietnamese: "Tôi tra riêng lý do cài sai và bỏ sót."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "出荷前の記録も残っていますね。",
        reading: "しゅっかまえのきろくものこっていますね。",
        vietnamese: "Bản ghi trước khi xuất còn chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、製造と検査の両方の記録を保全しました。",
        reading: "はい、せいぞうとけんさのりょうほうのきろくをほぜんしました。",
        vietnamese: "Vâng, giữ cả sản xuất lẫn kiểm tra."
      }
    ],
    vocabulary: {
      根本原因: {
        collocationJa: "根本原因を突き止める／根本原因を取り除く／根本原因にさかのぼる",
        collocationVi: "tìm / loại / lần tới gốc",
        exampleJa: "設定のずれが生じた根本原因を探った。",
        exampleVi: "tìm lệch chuẩn"
      },
      流出原因: {
        collocationJa: "流出原因を調べる／流出原因を特定する／流出原因の分析を進める",
        collocationVi: "tra / tìm ra / phân tích lý do lọt",
        exampleJa: "発生原因と流出原因を別々に調べた。",
        exampleVi: "tách hai nguyên nhân"
      },
      検査工程: {
        collocationJa: "検査工程を見直す／検査工程を追加する／検査工程を通過する",
        collocationVi: "rà lại / thêm / qua khâu kiểm",
        exampleJa: "不良品が検査工程を通過した。",
        exampleVi: "lọt hàng lỗi"
      },
      標準手順: {
        collocationJa: "標準手順に従う／標準手順を定める／標準手順から逸脱する",
        collocationVi: "theo / đặt / chệch chuẩn",
        exampleJa: "実際の操作と標準手順を比較した。",
        exampleVi: "so thao tác"
      },
      是正: {
        collocationJa: "是正を求める／誤りを是正する／是正の期限を設ける",
        collocationVi: "đòi sửa / sửa lỗi / đặt hạn sửa",
        exampleJa: "設定の誤りについて是正を求めた。",
        exampleVi: "sửa cài đặt"
      },
      有効性: {
        collocationJa: "有効性を検証する／有効性を評価する／対策の有効性を裏付ける",
        collocationVi: "kiểm / xét / chứng tỏ hiệu quả đối sách",
        exampleJa: "検査方法の有効性に疑問が残った。",
        exampleVi: "nghi hiệu quả"
      }
    },
    grammar: {
      "～だけでなく": {
        structureJa:
          "名詞にはそのまま、動詞やイ形容詞には普通形で「だけでなく」を付け、後ろを「も」で受ける。先に誰もが気づいている原因を認め、次に見落とされやすい原因を加える。原因の分析では、この順番に意味がある。担当者のミスを否定するのではなく、それを通してしまった仕組みにも目を向けさせることができるからである。例：入力の誤りだけでなく、上限と比べる手順がなかったことも原因です。",
        contrastJa:
          "入力だけでなく、検査にも問題があります。（両方を認める）／入力ではなく、検査に問題があります。（一方を否定する）",
        contrastVi: "cả hai / chỉ một",
        pitfallVi: "Vế sau thường có も"
      },
      "～ないように": {
        structureJa:
          "防ぎたい結果をナイ形で前に置き、そのために行うことを後ろに続ける。「設定を誤らないように、上限を画面に示す」では、前が目的、後ろが対策になる。「注意する」だけで終わらせず、目に見える工夫を書くことが再発防止では大切である。人は注意していても間違えるという前提に立つと、よい対策が浮かぶ。例：温度の設定を誤らないように、基準の値を操作盤の横に貼ります。",
        contrastJa:
          "誤らないように、上限を画面に表示します。（具体的な工夫）／誤らないように注意します。（心がけだけ）",
        contrastVi: "biện pháp / chỉ nhắc nhở",
        pitfallVi: "Tránh chỉ viết 注意する"
      }
    },
    productionTasks: [
      {
        promptJa:
          "商品を別の住所に送りました。宛先の入力に加えて出荷前の照合にも問題があることを報告してください",
        promptVi: "Phân tích lỗi",
        modelJa:
          "住所の入力ミスだけでなく、出荷前に宛先を照合する手順にも問題があります。双方の記録を確認します。",
        modelVi: "lỗi nhập và rà"
      },
      {
        promptJa:
          "誤った価格が店頭に表示されました。登録と承認の二つの観点から調査方針を説明してください",
        promptVi: "Phân tích lỗi",
        modelJa: "価格の登録作業だけでなく、変更を承認する際の確認方法も調査いたします。",
        modelVi: "rà cả duyệt"
      }
    ]
  },
  "j2-w09-l02": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "上限を超えているのに、なぜ合格になったのですか。",
        reading: "じょうげんをこえているのに、なぜごうかくになったのですか。",
        vietnamese: "Vượt giới hạn mà sao vẫn đạt?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "手順書の判定基準が曖昧でした。",
        reading: "てじゅんしょのはんていきじゅんがあいまいでした。",
        vietnamese: "Tiêu chí trong quy trình mơ hồ ạ."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "どのように書いてありましたか。",
        reading: "どのようにかいてありましたか。",
        vietnamese: "Trong đó ghi sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "温度が高い場合は確認するとだけ書かれています。",
        reading: "おんどがたかいばあいはかくにんするとだけかかれています。",
        vietnamese: "Chỉ ghi nhiệt độ cao thì kiểm tra."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "高いと判断する数字がないのですね。",
        reading: "たかいとはんだんするすうじがないのですね。",
        vietnamese: "Không có con số thế nào là cao nhỉ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、人によって判断が分かれました。",
        reading: "はい、ひとによってはんだんがわかれました。",
        vietnamese: "Vâng, mỗi người xét một kiểu."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "上限と同じ場合も決めてください。",
        reading: "じょうげんとおなじばあいもきめてください。",
        vietnamese: "Quy định cả khi bằng giới hạn."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "上限を含むかどうかを明記します。",
        reading: "じょうげんをふくむかどうかをめいきします。",
        vietnamese: "Tôi ghi rõ có gồm giới hạn không."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "具体例があると判断しやすくなります。",
        reading: "ぐたいれいがあるとはんだんしやすくなります。",
        vietnamese: "Có ví dụ thì dễ xét hơn."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "上限の前後の数字を具体例として載せます。",
        reading: "じょうげんのぜんごのすうじをぐたいれいとしてのせます。",
        vietnamese: "Tôi đưa số sát trên và dưới làm ví dụ."
      }
    ],
    vocabulary: {
      根本原因: {
        collocationJa: "根本原因を突き止める／根本原因を取り除く／根本原因にさかのぼる",
        collocationVi: "tìm / loại / lần tới gốc",
        exampleJa: "記載の抜けが根本原因とは限らない。",
        exampleVi: "chưa chắc"
      },
      流出原因: {
        collocationJa: "流出原因を調べる／流出原因を特定する／流出原因の分析を進める",
        collocationVi: "tra / tìm ra / phân tích lý do lọt",
        exampleJa: "基準の曖昧さが流出原因の一つだ。",
        exampleVi: "chuẩn mơ hồ"
      },
      検査工程: {
        collocationJa: "検査工程を見直す／検査工程を追加する／検査工程を通過する",
        collocationVi: "rà lại / thêm / qua khâu kiểm",
        exampleJa: "検査工程の手順を図で示した。",
        exampleVi: "vẽ quy trình"
      },
      標準手順: {
        collocationJa: "標準手順に従う／標準手順を定める／標準手順から逸脱する",
        collocationVi: "theo / đặt / chệch chuẩn",
        exampleJa: "標準手順に上限値を追記した。",
        exampleVi: "thêm trần"
      },
      是正: {
        collocationJa: "是正を求める／誤りを是正する／是正の期限を設ける",
        collocationVi: "đòi sửa / sửa lỗi / đặt hạn sửa",
        exampleJa: "表現の是正で迷いが減った。",
        exampleVi: "bớt phân vân"
      },
      有効性: {
        collocationJa: "有効性を検証する／有効性を評価する／対策の有効性を裏付ける",
        collocationVi: "kiểm / xét / chứng tỏ hiệu quả đối sách",
        exampleJa: "新しい基準の有効性を試した。",
        exampleVi: "thử tiêu chí"
      }
    },
    grammar: {
      "～だけでなく": {
        structureJa:
          "「ばかりか」も「だけでなく」に近いが、「その上もっとひどいことに」という驚きを含み、後ろに程度の大きい内容が来る。報告書でむやみに使うと大げさになる。手順書の問題を並べるような冷静な文では「だけでなく」が合う。並べる二つは、同じ種類のものにそろえると読みやすい。例：手順書には、上限の数字だけでなく、上限と同じ場合の扱いも書かれていませんでした。",
        contrastJa:
          "数字だけでなく、具体例も必要です。（冷静に加える）／数字がないばかりか、日付まで間違っています。（驚きを込める）",
        contrastVi: "bình thản / ngạc nhiên",
        pitfallVi: "Báo cáo nên dùng だけでなく"
      },
      "～ないように": {
        structureJa:
          "目的を表す「ために」は、自分の意志でできることの前に使う。「判断が分かれないために」よりも「判断が分かれないように」が自然なのは、判断が分かれるかどうかが、書く人の意志だけでは決まらないからである。ナイ形の目的には「ように」を選ぶと覚えておくと、ほとんどの場合に間違えない。例：人によって判断が分かれないように、合格の範囲を数字で示します。",
        contrastJa:
          "判断が分かれないように、数字を示します。（望む状態）／基準を決めるために、会議を開きます。（意志による目的）",
        contrastVi: "trạng thái / ý chí",
        pitfallVi: "Sau ない nên dùng ように"
      }
    },
    productionTasks: [
      {
        promptJa:
          "返品を受け付ける期限を担当者が別々に解釈しています。手順書のどの点が曖昧か説明してください",
        promptVi: "Làm rõ chuẩn",
        modelJa:
          "手順書の判定基準が曖昧でした。購入日を日数に含めるかどうかの記載がありませんでした。",
        modelVi: "tính ngày mua?"
      },
      {
        promptJa: "荷物の重さで料金が変わります。境界で判断が分かれた理由と改善案を示してください",
        promptVi: "Làm rõ chuẩn",
        modelJa: "重量区分の判定基準が曖昧でした。上限と同じ重さの場合の料金を例で示します。",
        modelVi: "ví dụ bằng trần"
      }
    ]
  },
  "j2-w09-l03": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "人が毎回、数字を比べるのは大変ですね。",
        reading: "ひとがまいかい、すうじをくらべるのはたいへんですね。",
        vietnamese: "Người so số mỗi lần thì vất vả."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "異常値を自動検知する仕組みを追加します。",
        reading: "いじょうちをじどうけんちするしくみをついかします。",
        vietnamese: "Tôi thêm cơ chế tự phát hiện bất thường."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "上限を超えたらどうなりますか。",
        reading: "じょうげんをこえたらどうなりますか。",
        vietnamese: "Vượt giới hạn thì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "画面に警告を出して、出荷の処理を止めます。",
        reading: "がめんにけいこくをだして、しゅっかのしょりをとめます。",
        vietnamese: "Màn hình cảnh báo và chặn xuất hàng."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "警告を消せば先に進めるのですか。",
        reading: "けいこくをけせばさきにすすめるのですか。",
        vietnamese: "Tắt cảnh báo là đi tiếp à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "責任者の確認がない限り、再開できません。",
        reading: "せきにんしゃのかくにんがないかぎり、さいかいできません。",
        vietnamese: "Phụ trách chưa xác nhận thì không chạy lại."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "正常な数字で止まる心配はありませんか。",
        reading: "せいじょうなすうじでとまるしんぱいはありませんか。",
        vietnamese: "Số bình thường có bị chặn không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "過去の記録で両方の場合を試します。",
        reading: "かこのきろくでりょうほうのばあいをためします。",
        vietnamese: "Tôi thử cả hai bằng dữ liệu cũ."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "結果が出るまでの対応はどうしますか。",
        reading: "けっかがでるまでのたいおうはどうしますか。",
        vietnamese: "Chờ kết quả thì làm sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "当面は二人で上限と照合いたします。",
        reading: "とうめんはふたりでじょうげんとしょうごういたします。",
        vietnamese: "Tạm thời hai người cùng đối chiếu."
      }
    ],
    vocabulary: {
      根本原因: {
        collocationJa: "根本原因を突き止める／根本原因を取り除く／根本原因にさかのぼる",
        collocationVi: "tìm / loại / lần tới gốc",
        exampleJa: "警告だけでは根本原因を除けない。",
        exampleVi: "chưa trị gốc"
      },
      流出原因: {
        collocationJa: "流出原因を調べる／流出原因を特定する／流出原因の分析を進める",
        collocationVi: "tra / tìm ra / phân tích lý do lọt",
        exampleJa: "警告の見落としを流出原因と特定した。",
        exampleVi: "sót cảnh báo"
      },
      検査工程: {
        collocationJa: "検査工程を見直す／検査工程を追加する／検査工程を通過する",
        collocationVi: "rà lại / thêm / qua khâu kiểm",
        exampleJa: "検査工程に自動判定を加えた。",
        exampleVi: "thêm tự động"
      },
      標準手順: {
        collocationJa: "標準手順に従う／標準手順を定める／標準手順から逸脱する",
        collocationVi: "theo / đặt / chệch chuẩn",
        exampleJa: "警告後の対応を標準手順に組み込んだ。",
        exampleVi: "thêm xử lý"
      },
      是正: {
        collocationJa: "是正を求める／誤りを是正する／是正の期限を設ける",
        collocationVi: "đòi sửa / sửa lỗi / đặt hạn sửa",
        exampleJa: "是正の前後で検知率を比べた。",
        exampleVi: "so phát hiện"
      },
      有効性: {
        collocationJa: "有効性を検証する／有効性を評価する／対策の有効性を裏付ける",
        collocationVi: "kiểm / xét / chứng tỏ hiệu quả đối sách",
        exampleJa: "過去の異常値で警告の有効性を確かめた。",
        exampleVi: "dùng số cũ"
      }
    },
    grammar: {
      "～だけでなく": {
        structureJa:
          "助詞が必要な名詞では、「画面にだけでなく、印刷した記録にも残す」のように、「に」「で」「から」などを残して並べる。前と後ろで助詞がそろっていれば、文が長くても迷わない。新しい仕組みを説明するときは、できることを二つ並べ、最も伝えたいほうを後ろに置くと印象に残る。例：この仕組みは警告を出すだけでなく、出荷の処理も自動で止めます。／異常な値だけでなく、正常な値でも試して、誤って止まらないかを確かめます。",
        contrastJa:
          "警告を出すだけでなく、処理も止めます。（二つの働き）／警告を出すだけで、処理は止めません。（一つの働き）",
        contrastVi: "hai chức năng / một",
        pitfallVi: "だけで là “chỉ”, nghĩa trái ngược"
      },
      "～ないように": {
        structureJa:
          "可能を表す動詞のナイ形に付けると、「できない状態にする」という仕組みの説明になる。「確認なしでは再開できないように設定する」と言えば、人の注意に頼らず、機械の側で防ぐことが伝わる。「再開しないようにする」だと、人が気をつけるという意味にとどまるので、対策の強さが違って聞こえる。例：責任者の確認がなければ先に進めないように、画面を作り直します。／担当者が一人では警告を消せないように、責任者の確認を加えます。",
        contrastJa:
          "再開できないように設定します。（仕組みで防ぐ）／再開しないように気をつけます。（人が注意する）",
        contrastVi: "hệ thống chặn / tự nhắc",
        pitfallVi: "Dùng thể khả năng để nói cơ chế"
      }
    },
    productionTasks: [
      {
        promptJa: "請求額に桁の誤りがありました。同じ間違いを送信前に捉える方法を提案してください",
        promptVi: "Thêm cảnh báo",
        modelJa:
          "通常の請求額と大きく異なる値を自動検知する仕組みを追加します。警告が出た場合は送信を保留します。",
        modelVi: "chặn trước gửi"
      },
      {
        promptJa:
          "冷蔵庫の温度が記録されない時間がありました。記録の抜けを知らせる対策を説明してください",
        promptVi: "Thêm cảnh báo",
        modelJa: "一定時間記録がない状態を自動検知する仕組みを追加し、当番に通知します。",
        modelVi: "báo ca trực"
      }
    ]
  },
  "j2-w09-l04": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "手順書を配るだけで十分でしょうか。",
        reading: "てじゅんしょをくばるだけでじゅうぶんでしょうか。",
        vietnamese: "Phát quy trình thôi có đủ không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "改訂手順で全員を再教育します。",
        reading: "かいていてじゅんでぜんいんをさいきょういくします。",
        vietnamese: "Đào tạo lại tất cả theo quy trình mới."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "経験の長い人も対象ですか。",
        reading: "けいけんのながいひともたいしょうですか。",
        vietnamese: "Người lâu năm cũng học à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、経験による判断の違いをなくすためです。",
        reading: "はい、けいけんによるはんだんのちがいをなくすためです。",
        vietnamese: "Vâng, để hết cảnh mỗi người xét một kiểu."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "夜の担当者は参加できますか。",
        reading: "よるのたんとうしゃはさんかできますか。",
        vietnamese: "Ca đêm tham gia được không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "交代の前に同じ内容で実習を行います。",
        reading: "こうたいのまえにおなじないようでじっしゅうをおこないます。",
        vietnamese: "Trước đổi ca, tập cùng nội dung."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "理解したかどうかはどう調べますか。",
        reading: "りかいしたかどうかはどうしらべますか。",
        vietnamese: "Kiểm mức hiểu thế nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "同じ記録を見て各自に判定してもらいます。",
        reading: "おなじきろくをみてかくじにはんていしてもらいます。",
        vietnamese: "Cho xem cùng bản ghi, mỗi người tự xét."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "答えが違ったらどうしますか。",
        reading: "こたえがちがったらどうしますか。",
        vietnamese: "Trả lời khác nhau thì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "理由を聞き、基準を確認してからもう一度、試してもらいます。",
        reading: "りゆうをきき、きじゅんをかくにんしてからもういちど、ためしてもらいます。",
        vietnamese: "Hỏi lý do, xem lại tiêu chí rồi thử lại."
      }
    ],
    vocabulary: {
      根本原因: {
        collocationJa: "根本原因を突き止める／根本原因を取り除く／根本原因にさかのぼる",
        collocationVi: "tìm / loại / lần tới gốc",
        exampleJa: "研修不足が根本原因かを検証した。",
        exampleVi: "xét đào tạo"
      },
      流出原因: {
        collocationJa: "流出原因を調べる／流出原因を特定する／流出原因の分析を進める",
        collocationVi: "tra / tìm ra / phân tích lý do lọt",
        exampleJa: "流出原因を教材に取り入れた。",
        exampleVi: "đưa vào bài"
      },
      検査工程: {
        collocationJa: "検査工程を見直す／検査工程を追加する／検査工程を通過する",
        collocationVi: "rà lại / thêm / qua khâu kiểm",
        exampleJa: "全員が検査工程を体験した。",
        exampleVi: "thực hành"
      },
      標準手順: {
        collocationJa: "標準手順に従う／標準手順を定める／標準手順から逸脱する",
        collocationVi: "theo / đặt / chệch chuẩn",
        exampleJa: "新版の標準手順を使って実習した。",
        exampleVi: "tập bản mới"
      },
      是正: {
        collocationJa: "是正を求める／誤りを是正する／是正の期限を設ける",
        collocationVi: "đòi sửa / sửa lỗi / đặt hạn sửa",
        exampleJa: "研修で見つけた誤りの是正を急いだ。",
        exampleVi: "sửa lỗi sớm"
      },
      有効性: {
        collocationJa: "有効性を検証する／有効性を評価する／対策の有効性を裏付ける",
        collocationVi: "kiểm / xét / chứng tỏ hiệu quả đối sách",
        exampleJa: "実技試験で研修の有効性を測った。",
        exampleVi: "thi thực hành"
      }
    },
    grammar: {
      "～だけでなく": {
        structureJa:
          "「に限らず」は「ある範囲を超えて広く」という意味で、「新人に限らず、全員が対象です」のように使う。「だけでなく」は二つのものを並べて足すときに合う。対象が全体に広がるなら「に限らず」、もう一つ加わるだけなら「だけでなく」を選ぶと、研修の案内を読んだ人が自分も対象かどうかをすぐに判断できる。例：手順書を配るだけでなく、実際の記録を使った練習も行います。",
        contrastJa:
          "新人だけでなく、班長も参加します。（一つ加える）／新人に限らず、全員が参加します。（全体に広げる）",
        contrastVi: "thêm một / mở rộng",
        pitfallVi: "Tất cả thì dùng に限らず"
      },
      "～ないように": {
        structureJa:
          "相手に求めるときは「間違えないようにしてください」、自分の習慣として続けるなら「間違えないようにしています」となる。研修で「気をつけてください」とだけ言うより、「上限と同じ数字を見落とさないようにしてください」と、間違えやすい点を示すほうが役に立つ。例：夜の担当者が不利にならないように、交代の前に実習の時間を取ります。",
        contrastJa:
          "見落とさないようにしてください。（相手に求める）／見落とさないように、欄に色を付けました。（自分が工夫する）",
        contrastVi: "yêu cầu / tự cải tiến",
        pitfallVi: "Nêu đúng chỗ dễ sai"
      }
    },
    productionTasks: [
      {
        promptJa:
          "新しい衛生手順の理解に差があります。対象者と実際にできるかを確かめる方法を説明してください",
        promptVi: "Đào tạo lại",
        modelJa:
          "改訂した衛生手順で全員を再教育します。実際の作業を一人ずつ確認し、手順の抜けがないかを調べます。",
        modelVi: "kiểm từng người"
      },
      {
        promptJa:
          "古い操作方法を覚えている人がいます。交代勤務の全員に新しい方法を教える計画を述べてください",
        promptVi: "Đào tạo lại",
        modelJa:
          "改訂手順で各勤務帯の全員を再教育します。交代時に実演を行い、その場で操作を確認します。",
        modelVi: "tập lúc đổi ca"
      }
    ]
  },
  "j2-w09-l05": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "対策を実施したら、この件は終了ですか。",
        reading: "たいさくをじっししたら、このけんはしゅうりょうですか。",
        vietnamese: "Làm xong biện pháp là hết việc à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一か月後に不良率で有効性を確認します。",
        reading: "いっかげつごにふりょうりつでゆうこうせいをかくにんします。",
        vietnamese: "Một tháng sau xem hiệu quả qua tỷ lệ lỗi."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "何を分母にしますか。",
        reading: "なにをぶんぼにしますか。",
        vietnamese: "Mẫu số là gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "同じ期間に製造した製品の総数です。",
        reading: "おなじきかんにせいぞうしたせいひんのそうすうです。",
        vietnamese: "Tổng hàng làm ra cùng thời kỳ."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "検査で見つかった製品も入れますか。",
        reading: "けんさでみつかったせいひんもいれますか。",
        vietnamese: "Gồm cả hàng lỗi lúc kiểm?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、製造の不良率には含めます。",
        reading: "はい、せいぞうのふりょうりつにはふくめます。",
        vietnamese: "Vâng, tính vào tỷ lệ lỗi sản xuất."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "お客様に届いた分はどうしますか。",
        reading: "おきゃくさまにとどいたぶんはどうしますか。",
        vietnamese: "Hàng đã tới khách thì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "出荷後に見つかった件数を別に集計します。",
        reading: "しゅっかごにみつかったけんすうをべつにしゅうけいします。",
        vietnamese: "Lỗi thấy sau khi xuất đếm riêng."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "対策の前と同じ条件で比べてください。",
        reading: "たいさくのまえとおなじじょうけんでくらべてください。",
        vietnamese: "So cùng điều kiện với trước nhé."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "製品の種類と期間をそろえて比較いたします。",
        reading: "せいひんのしゅるいときかんをそろえてひかくいたします。",
        vietnamese: "Tôi so cùng loại hàng, cùng thời gian."
      }
    ],
    vocabulary: {
      根本原因: {
        collocationJa: "根本原因を突き止める／根本原因を取り除く／根本原因にさかのぼる",
        collocationVi: "tìm / loại / lần tới gốc",
        exampleJa: "根本原因を除いた後も記録を続けた。",
        exampleVi: "tiếp tục ghi"
      },
      流出原因: {
        collocationJa: "流出原因を調べる／流出原因を特定する／流出原因の分析を進める",
        collocationVi: "tra / tìm ra / phân tích lý do lọt",
        exampleJa: "流出原因ごとに件数を集計した。",
        exampleVi: "đếm theo lý do"
      },
      検査工程: {
        collocationJa: "検査工程を見直す／検査工程を追加する／検査工程を通過する",
        collocationVi: "rà lại / thêm / qua khâu kiểm",
        exampleJa: "検査工程で発見した数も追跡した。",
        exampleVi: "đếm lỗi nội bộ"
      },
      標準手順: {
        collocationJa: "標準手順に従う／標準手順を定める／標準手順から逸脱する",
        collocationVi: "theo / đặt / chệch chuẩn",
        exampleJa: "標準手順の定着を面談で調べた。",
        exampleVi: "hỏi cách dùng"
      },
      是正: {
        collocationJa: "是正を求める／誤りを是正する／是正の期限を設ける",
        collocationVi: "đòi sửa / sửa lỗi / đặt hạn sửa",
        exampleJa: "是正の効果を月別に示した。",
        exampleVi: "theo tháng"
      },
      有効性: {
        collocationJa: "有効性を検証する／有効性を評価する／対策の有効性を裏付ける",
        collocationVi: "kiểm / xét / chứng tỏ hiệu quả đối sách",
        exampleJa: "出荷後の記録も有効性の評価に使った。",
        exampleVi: "xét sau giao"
      }
    },
    grammar: {
      "～だけでなく": {
        structureJa:
          "ナ形容詞は「安全なだけでなく」、名詞文は「だけでなく」または「であるだけでなく」となる。「有効なだけでなく、続けやすい対策」のように、対策を評価する二つの観点を並べるのにも使える。数字を扱う報告では、並べる数字の数え方が違うなら、一つの率にまとめず、それぞれ何を数えたのかを書く。例：製造の不良率だけでなく、出荷後に見つかった件数も調べます。",
        contrastJa:
          "有効なだけでなく、簡単な方法です。（ナ形容詞）／費用が安いだけでなく、簡単な方法です。（イ形容詞）",
        contrastVi: "tính từ な / tính từ い",
        pitfallVi: "Tính từ な giữ な trước だけ"
      },
      "～ないように": {
        structureJa:
          "「ないようになりました」は、時間がたって状態が変わったという結果を表す。普通は「なくなりました」と短く言う。「ないように」が目的を示すのに対し、こちらは変化の報告である。一か月後の確認で言えるのは結果のほうなので、対策を決める日と、効果を確かめる日とで、使う形が変わる。例：条件の違いが混ざらないように、製品の種類をそろえて比べます。",
        contrastJa:
          "不良が出ないように、設定を固定します。（対策の目的）／不良が出なくなりました。（一か月後の結果）",
        contrastVi: "mục đích / kết quả",
        pitfallVi: "Kết quả thì dùng なくなりました"
      }
    },
    productionTasks: [
      {
        promptJa:
          "注文の取り違えを減らす対策を始めました。一か月後に確認する指標と比較対象を明示してください",
        promptVi: "Đo hiệu quả",
        modelJa:
          "一か月後に注文総数に対する取り違えの割合で有効性を確認します。導入前の一か月と比較します。",
        modelVi: "so tháng trước"
      },
      {
        promptJa:
          "書類の記入漏れを防ぐ研修を実施しました。参加人数ではなく成果で評価する計画を述べてください",
        promptVi: "Đo hiệu quả",
        modelJa: "研修の一か月後に、提出書類のうち記入漏れがあった割合で研修の有効性を確認します。",
        modelVi: "đo tỷ lệ sót"
      }
    ]
  },
  "j2-w09-review": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "設定を直したのに、なぜ出荷を止めていますか。",
        reading: "せっていをなおしたのに、なぜしゅっかをとめていますか。",
        vietnamese: "Sửa cài đặt rồi, sao còn dừng xuất?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "設定だけでなく、検査の方法にも問題が残っています。",
        reading: "せっていだけでなく、けんさのほうほうにももんだいがのこっています。",
        vietnamese: "Không chỉ cài đặt, cách kiểm cũng còn vấn đề."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "判定の基準は決まりましたか。",
        reading: "はんていのきじゅんはきまりましたか。",
        vietnamese: "Đã chốt tiêu chí chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "上限を超えた場合は不合格と明記しました。",
        reading: "じょうげんをこえたばあいはふごうかくとめいきしました。",
        vietnamese: "Đã ghi rõ vượt giới hạn là không đạt."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "自動の警告は使えますか。",
        reading: "じどうのけいこくはつかえますか。",
        vietnamese: "Cảnh báo tự động dùng được chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "今は試験中です。二人で確認する手順を先に教えています。",
        reading: "いまはしけんちゅうです。ふたりでかくにんするてじゅんをさきにおしえています。",
        vietnamese: "Đang thử. Tôi dạy trước cách hai người cùng kiểm."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "いつ出荷を再開する予定ですか。",
        reading: "いつしゅっかをさいかいするよていですか。",
        vietnamese: "Bao giờ xuất lại?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "全員の実習と製品の再検査を終えてから判断します。",
        reading: "ぜんいんのじっしゅうとせいひんのさいけんさをおえてからはんだんします。",
        vietnamese: "Mọi người tập xong, kiểm lại hàng rồi mới quyết."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "その後も記録は必要ですよ。",
        reading: "そのあともきろくはひつようですよ。",
        vietnamese: "Sau đó vẫn cần ghi chép."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一か月分の記録で対策の効果を検証します。",
        reading: "いっかげつぶんのきろくでたいさくのこうかをけんしょうします。",
        vietnamese: "Tôi xét hiệu quả bằng dữ liệu một tháng."
      }
    ],
    vocabulary: {
      根本原因: {
        collocationJa: "根本原因を突き止める／根本原因を取り除く／根本原因にさかのぼる",
        collocationVi: "tìm / loại / lần tới gốc",
        exampleJa: "設備を分解して根本原因を突き止めた。",
        exampleVi: "tháo máy"
      },
      流出原因: {
        collocationJa: "流出原因を調べる／流出原因を特定する／流出原因の分析を進める",
        collocationVi: "tra / tìm ra / phân tích lý do lọt",
        exampleJa: "抜き取りの偏りも流出原因になり得る。",
        exampleVi: "lệch mẫu"
      },
      検査工程: {
        collocationJa: "検査工程を見直す／検査工程を追加する／検査工程を通過する",
        collocationVi: "rà lại / thêm / qua khâu kiểm",
        exampleJa: "検査工程を製造から独立させた。",
        exampleVi: "tách sản xuất"
      },
      標準手順: {
        collocationJa: "標準手順に従う／標準手順を定める／標準手順から逸脱する",
        collocationVi: "theo / đặt / chệch chuẩn",
        exampleJa: "臨時の確認を標準手順に変えた。",
        exampleVi: "chuẩn hóa"
      },
      是正: {
        collocationJa: "是正を求める／誤りを是正する／是正の期限を設ける",
        collocationVi: "đòi sửa / sửa lỗi / đặt hạn sửa",
        exampleJa: "設備の是正に二日を要した。",
        exampleVi: "mất hai ngày"
      },
      有効性: {
        collocationJa: "有効性を検証する／有効性を評価する／対策の有効性を裏付ける",
        collocationVi: "kiểm / xét / chứng tỏ hiệu quả đối sách",
        exampleJa: "臨時措置の有効性を毎日調べた。",
        exampleVi: "kiểm mỗi ngày"
      }
    },
    grammar: {
      "～だけでなく": {
        structureJa:
          "似ている「ではなく」は、前を否定して後ろに置き換える。一文字違うだけで「設定だけでなく検査も」は原因が二つ、「設定ではなく検査が」は原因が一つになる。原因を取り違えると対策も変わってしまうので、まとめの会議では、いくつの原因について話しているのかを初めに確認しておく。例：直したのは設定だけでなく、合格の基準も含まれます。／製品の再検査だけでなく、全員の実習が終わることも、出荷を再開する条件です。",
        contrastJa:
          "設定だけでなく、検査も見直します。（二つ直す）／設定ではなく、検査を見直します。（一つだけ直す）",
        contrastVi: "sửa cả hai / chỉ một",
        pitfallVi: "Thiếu だけ là thành phủ định"
      },
      "～ないように": {
        structureJa:
          "報告書では「再発しないよう、手順を改めた」と「に」を省くことが多い。意味は変わらず、文が引き締まる。口頭では「に」を残したほうが柔らかく聞こえる。いくつかの対策を並べるときは、「ないよう」を一度だけ使い、後ろに対策を番号で並べると、同じ形の繰り返しを避けられる。例：同じ不良が出荷されないよう、全員の実習が終わるまで出荷を止めています。／判定に迷わないよう、上限を超えた場合は不合格と手順書に明記した。",
        contrastJa:
          "再発しないよう、基準を改めた。（報告書）／再発しないように、基準を改めました。（口頭の説明）",
        contrastVi: "văn viết / lời nói",
        pitfallVi: "Văn viết có thể bỏ に"
      }
    },
    productionTasks: [
      {
        promptJa:
          "包装の不備がありました。原因を二つの工程に分けて示し、再開に必要な確認を説明してください",
        promptVi: "Xét giao lại",
        modelJa:
          "包装作業だけでなく、検査にも問題があります。判定基準を明確にし、再教育と再検査を終えてから再開を判断します。",
        modelVi: "tập và kiểm lại"
      },
      {
        promptJa:
          "確認装置の導入が間に合いません。暫定的な方法と後で効果を測る時期を説明してください",
        promptVi: "Xét giao lại",
        modelJa:
          "装置が届くまでは二人で照合します。自動検知を始めて一か月後に不良率で有効性を確認します。",
        modelVi: "tạm kiểm đôi"
      }
    ]
  },
  "j2-w09-checkpoint": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "お客様には原因をどう説明しますか。",
        reading: "おきゃくさまにはげんいんをどうせつめいしますか。",
        vietnamese: "Giải thích với khách thế nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "温度の設定を誤り、さらに検査の基準が不明確で異常を見逃したと説明します。",
        reading:
          "おんどのせっていをあやまり、さらにけんさのきじゅんがふめいかくでいじょうをみのがしたとせつめいします。",
        vietnamese: "Cài sai nhiệt độ, tiêu chí kiểm lại không rõ nên bỏ sót lỗi."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "担当者の責任だけにしないでください。",
        reading: "たんとうしゃのせきにんだけにしないでください。",
        vietnamese: "Đừng đổ hết cho người phụ trách."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、手順書の記載と検査の設計を見直しました。",
        reading: "はい、てじゅんしょのきさいとけんさのせっけいをみなおしました。",
        vietnamese: "Vâng, đã sửa quy trình và thiết kế kiểm tra."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "警告が出た後の対応も決まりましたか。",
        reading: "けいこくがでたあとのたいおうもきまりましたか。",
        vietnamese: "Có cảnh báo thì làm gì, chốt chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "出荷を止め、責任者が記録を確認します。",
        reading: "しゅっかをとめ、せきにんしゃがきろくをかくにんします。",
        vietnamese: "Dừng xuất, người chịu trách nhiệm xem bản ghi."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "全員がその方法を知っていますか。",
        reading: "ぜんいんがそのほうほうをしっていますか。",
        vietnamese: "Mọi người biết cách đó chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "夜の勤務を含め、全員の実習が終わりました。",
        reading: "よるのきんむをふくめ、ぜんいんのじっしゅうがおわりました。",
        vietnamese: "Tất cả đã tập xong, gồm cả ca đêm."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "次の報告の内容は何ですか。",
        reading: "つぎのほうこくのないようはなんですか。",
        vietnamese: "Lần tới báo cáo gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一か月後に不良率の変化と出荷後の発見件数をご報告します。",
        reading:
          "いっかげつごにふりょうりつのへんかとしゅっかごのはっけんけんすうをごほうこくします。",
        vietnamese: "Một tháng sau báo tỷ lệ lỗi và số lỗi thấy sau khi xuất."
      }
    ],
    vocabulary: {
      根本原因: {
        collocationJa: "根本原因を突き止める／根本原因を取り除く／根本原因にさかのぼる",
        collocationVi: "tìm / loại / lần tới gốc",
        exampleJa: "会議で根本原因の裏付けを求めた。",
        exampleVi: "đòi chứng cứ"
      },
      流出原因: {
        collocationJa: "流出原因を調べる／流出原因を特定する／流出原因の分析を進める",
        collocationVi: "tra / tìm ra / phân tích lý do lọt",
        exampleJa: "流出原因の説明に検査記録を添えた。",
        exampleVi: "kèm biên bản"
      },
      検査工程: {
        collocationJa: "検査工程を見直す／検査工程を追加する／検査工程を通過する",
        collocationVi: "rà lại / thêm / qua khâu kiểm",
        exampleJa: "検査工程の停止条件を明記した。",
        exampleVi: "ghi điều kiện dừng"
      },
      標準手順: {
        collocationJa: "標準手順に従う／標準手順を定める／標準手順から逸脱する",
        collocationVi: "theo / đặt / chệch chuẩn",
        exampleJa: "取引先にも標準手順を説明した。",
        exampleVi: "báo đối tác"
      },
      是正: {
        collocationJa: "是正を求める／誤りを是正する／是正の期限を設ける",
        collocationVi: "đòi sửa / sửa lỗi / đặt hạn sửa",
        exampleJa: "是正を終えた責任者が署名した。",
        exampleVi: "ký xác nhận"
      },
      有効性: {
        collocationJa: "有効性を検証する／有効性を評価する／対策の有効性を裏付ける",
        collocationVi: "kiểm / xét / chứng tỏ hiệu quả đối sách",
        exampleJa: "対策の有効性を顧客に報告した。",
        exampleVi: "báo khách"
      }
    },
    grammar: {
      "～だけでなく": {
        structureJa:
          "「〜だけの問題ではありません」とすると、一つの原因に決めつけるのを止める言い方になる。お客様への説明で担当者の名前や人数を挙げる必要はない。「設定の誤りだけでなく、それを見つけられない検査だったことが原因です」と、会社の仕組みとして話せば、責任を逃れず、個人を責めることもない。例：設定の誤りだけでなく、検査の基準が不明確だったことも原因です。／出荷後に見つかった件数だけでなく、不良率の変化も、一か月後に合わせてご報告します。",
        contrastJa:
          "担当者だけの問題ではありません。（決めつけを止める）／担当者だけでなく、検査の仕組みにも原因があります。（原因を加える）",
        contrastVi: "chặn quy kết / thêm lý do",
        pitfallVi: "Đừng nêu tên cá nhân với khách"
      },
      "～ないように": {
        structureJa:
          "「ないように」の後ろに「お願いする」「伝える」が来ると、目的ではなく、伝える内容を表す。「出荷しないように伝えた」は「出荷するなと伝えた」ことである。お客様への報告では、対策の目的なのか、社内への指示なのかが混ざらないよう、「指示しました」「変更しました」のように動詞をはっきり選ぶ。例：異常を見逃さないように、警告が出たら出荷が自動で止まる形にしました。／同じ誤りを繰り返さないように、夜の勤務の担当者を含む全員が、新しい手順で実習を終えました。",
        contrastJa:
          "見逃さないように、手順を変えました。（目的と対策）／見逃さないように、全員に伝えました。（伝えた内容）",
        contrastVi: "mục đích / lời dặn",
        pitfallVi: "Động từ sau quyết định nghĩa"
      }
    },
    productionTasks: [
      {
        promptJa:
          "返品が続く理由を顧客から聞かれました。製造上の問題と検査時の見逃しを区別して対策を示してください",
        promptVi: "Giải trình",
        modelJa:
          "組み立ての誤りだけでなく、判定基準が曖昧だったために見逃しが生じました。基準を明記し、異常を自動検知する仕組みを追加します。",
        modelVi: "sửa chuẩn và tự động"
      },
      {
        promptJa:
          "再教育の完了後に次の報告を求められました。何を比較し、いつ報告するかを明確にしてください",
        promptVi: "Giải trình",
        modelJa:
          "改訂手順による再教育を全員が終えました。一か月後に実施前後の不良率を比較し、有効性をご報告いたします。",
        modelVi: "so trước sau"
      }
    ]
  }
};
