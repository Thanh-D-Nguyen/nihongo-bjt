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
        vietnamese: "Do nhập sai?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "作業ミスだけでなく、検査設計にも問題があります。",
        reading: "さぎょうミスだけでなく、けんさせっけいにももんだいがあります。",
        vietnamese: "Cả thiết kế kiểm tra."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "入力のどこが違ったのですか。",
        reading: "にゅうりょくのどこがちがったのですか。",
        vietnamese: "Sai chỗ nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "温度の設定が基準より高くなっていました。",
        reading: "おんどのせっていがきじゅんよりたかくなっていました。",
        vietnamese: "Cài nhiệt quá cao."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "検査で温度を見ていなかったのですか。",
        reading: "けんさでおんどをみていなかったのですか。",
        vietnamese: "Không xem nhiệt độ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "記録はありましたが、上限との比較がありませんでした。",
        reading: "きろくはありましたが、じょうげんとのひかくがありませんでした。",
        vietnamese: "Có ghi, thiếu so trần."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、原因を二つに分けてください。",
        reading: "では、げんいんをふたつにわけてください。",
        vietnamese: "Tách hai nguyên nhân."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "設定を誤った理由と見逃した理由を別に調べます。",
        reading: "せっていをあやまったりゆうとみのがしたりゆうをべつにしらべます。",
        vietnamese: "Tách đặt sai và bỏ sót."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "出荷前の記録も残っていますね。",
        reading: "しゅっかまえのきろくものこっていますね。",
        vietnamese: "Còn sổ trước giao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、製造と検査の両方の記録を保全しました。",
        reading: "はい、せいぞうとけんさのりょうほうのきろくをほぜんしました。",
        vietnamese: "Đã giữ cả hai."
      }
    ],
    vocabulary: {
      根本原因: {
        collocationJa: "根本原因を突き止める／根本原因を取り除く／根本原因にさかのぼる",
        collocationVi: "tìm gốc",
        exampleJa: "設定のずれが生じた根本原因を探った。",
        exampleVi: "tìm lệch chuẩn"
      },
      流出原因: {
        collocationJa: "流出原因を調べる／流出原因を特定する／流出原因の分析を進める",
        collocationVi: "tìm lý do lọt",
        exampleJa: "発生原因と流出原因を別々に調べた。",
        exampleVi: "tách hai nguyên nhân"
      },
      検査工程: {
        collocationJa: "検査工程を見直す／検査工程を追加する／検査工程を通過する",
        collocationVi: "rà khâu kiểm",
        exampleJa: "不良品が検査工程を通過した。",
        exampleVi: "lọt hàng lỗi"
      },
      標準手順: {
        collocationJa: "標準手順に従う／標準手順を定める／標準手順から逸脱する",
        collocationVi: "theo chuẩn",
        exampleJa: "実際の操作と標準手順を比較した。",
        exampleVi: "so thao tác"
      },
      是正: {
        collocationJa: "是正を求める／誤りを是正する／是正の期限を設ける",
        collocationVi: "yêu cầu sửa",
        exampleJa: "設定の誤りについて是正を求めた。",
        exampleVi: "sửa cài đặt"
      },
      有効性: {
        collocationJa: "有効性を検証する／有効性を評価する／対策の有効性を裏付ける",
        collocationVi: "đo hiệu quả",
        exampleJa: "検査方法の有効性に疑問が残った。",
        exampleVi: "nghi hiệu quả"
      }
    },
    grammar: {
      "～だけでなく": {
        structureJa:
          "名詞や動詞の普通形＋だけでなく、追加する要素＋も。先に挙げた事実を認めたうえで、見落としやすい別の観点に話を広げる。場所や時点を対比するときには「工程だけでなく、出荷後にも」のように必要な助詞を残す。原因分析では発生した理由と検査を通過した理由を混同せず、それぞれ何が確認できたかを並べて述べる。後半で別の話題に移る場合は両者の関係を説明すると焦点が伝わる。",
        contrastJa:
          "温度の確認では数値だけでなく単位も調べます。（両方を確認）／温度の確認では数値ではなく単位を調べます。（調べる対象を訂正）",
        contrastVi: "cả hai hay sửa ý",
        pitfallVi: "Đừng bỏ だけ khi muốn thêm"
      },
      "～ないように": {
        structureJa:
          "動詞のナイ形＋ように、予防のための行動。前半に起きてほしくない結果、後半にその結果を防ぐために自分たちが行う具体的な措置を置く。「作業者が間違えないように表示を変える」では間違える人と表示を変える人が異なってもよい。単に注意を促すより、表示や手順をどう変えるのかまで示すと、対策の効果を後で確認できる。後半を否定すると何をしないのかが変わるため、否定の位置に注意する。",
        contrastJa:
          "温度の確認では異常を見逃さないように画面に警告を出します。（目的）／温度の確認では異常を見逃さないようになりました。（変化した結果）",
        contrastVi: "mục đích hay kết quả",
        pitfallVi: "ようになった chỉ thay đổi"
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
        vietnamese: "Vượt trần sao vẫn đạt?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "手順書の判定基準が曖昧でした。",
        reading: "てじゅんしょのはんていきじゅんがあいまいでした。",
        vietnamese: "Tiêu chí mơ hồ."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "どのように書いてありましたか。",
        reading: "どのようにかいてありましたか。",
        vietnamese: "Ghi thế nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "温度が高い場合は確認するとだけ書かれています。",
        reading: "おんどがたかいばあいはかくにんするとだけかかれています。",
        vietnamese: "Chỉ ghi kiểm khi nóng."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "高いと判断する数字がないのですね。",
        reading: "たかいとはんだんするすうじがないのですね。",
        vietnamese: "Thiếu con số nhỉ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、人によって判断が分かれました。",
        reading: "はい、ひとによってはんだんがわかれました。",
        vietnamese: "Mỗi người hiểu khác."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "上限と同じ場合も決めてください。",
        reading: "じょうげんとおなじばあいもきめてください。",
        vietnamese: "Cả lúc bằng trần."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "上限を含むかどうかを明記します。",
        reading: "じょうげんをふくむかどうかをめいきします。",
        vietnamese: "Sẽ ghi rõ có tính bằng."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "具体例があると判断しやすくなります。",
        reading: "ぐたいれいがあるとはんだんしやすくなります。",
        vietnamese: "Nên có ví dụ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "上限の前後の数字を具体例として載せます。",
        reading: "じょうげんのぜんごのすうじをぐたいれいとしてのせます。",
        vietnamese: "Thêm số hai bên ngưỡng."
      }
    ],
    vocabulary: {
      根本原因: {
        collocationJa: "根本原因を突き止める／根本原因を取り除く／根本原因にさかのぼる",
        collocationVi: "tìm gốc",
        exampleJa: "記載の抜けが根本原因とは限らない。",
        exampleVi: "chưa chắc"
      },
      流出原因: {
        collocationJa: "流出原因を調べる／流出原因を特定する／流出原因の分析を進める",
        collocationVi: "tìm lý do lọt",
        exampleJa: "基準の曖昧さが流出原因の一つだ。",
        exampleVi: "chuẩn mơ hồ"
      },
      検査工程: {
        collocationJa: "検査工程を見直す／検査工程を追加する／検査工程を通過する",
        collocationVi: "rà khâu kiểm",
        exampleJa: "検査工程の手順を図で示した。",
        exampleVi: "vẽ quy trình"
      },
      標準手順: {
        collocationJa: "標準手順に従う／標準手順を定める／標準手順から逸脱する",
        collocationVi: "theo chuẩn",
        exampleJa: "標準手順に上限値を追記した。",
        exampleVi: "thêm trần"
      },
      是正: {
        collocationJa: "是正を求める／誤りを是正する／是正の期限を設ける",
        collocationVi: "yêu cầu sửa",
        exampleJa: "表現の是正で迷いが減った。",
        exampleVi: "bớt phân vân"
      },
      有効性: {
        collocationJa: "有効性を検証する／有効性を評価する／対策の有効性を裏付ける",
        collocationVi: "đo hiệu quả",
        exampleJa: "新しい基準の有効性を試した。",
        exampleVi: "thử tiêu chí"
      }
    },
    grammar: {
      "～だけでなく": {
        structureJa:
          "名詞や動詞の普通形＋だけでなく、追加する要素＋も。先に挙げた事実を認めたうえで、見落としやすい別の観点に話を広げる。場所や時点を対比するときには「工程だけでなく、出荷後にも」のように必要な助詞を残す。原因分析では発生した理由と検査を通過した理由を混同せず、それぞれ何が確認できたかを並べて述べる。後半で別の話題に移る場合は両者の関係を説明すると焦点が伝わる。",
        contrastJa:
          "基準の改訂では数値だけでなく単位も調べます。（両方を確認）／基準の改訂では数値ではなく単位を調べます。（調べる対象を訂正）",
        contrastVi: "cả hai hay sửa ý",
        pitfallVi: "Đừng bỏ だけ khi muốn thêm"
      },
      "～ないように": {
        structureJa:
          "動詞のナイ形＋ように、予防のための行動。前半に起きてほしくない結果、後半にその結果を防ぐために自分たちが行う具体的な措置を置く。「作業者が間違えないように表示を変える」では間違える人と表示を変える人が異なってもよい。単に注意を促すより、表示や手順をどう変えるのかまで示すと、対策の効果を後で確認できる。後半を否定すると何をしないのかが変わるため、否定の位置に注意する。",
        contrastJa:
          "基準の改訂では異常を見逃さないように画面に警告を出します。（目的）／基準の改訂では異常を見逃さないようになりました。（変化した結果）",
        contrastVi: "mục đích hay kết quả",
        pitfallVi: "ようになった chỉ thay đổi"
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
        vietnamese: "So tay mất công."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "異常値を自動検知する仕組みを追加します。",
        reading: "いじょうちをじどうけんちするしくみをついかします。",
        vietnamese: "Thêm phát hiện tự động."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "上限を超えたらどうなりますか。",
        reading: "じょうげんをこえたらどうなりますか。",
        vietnamese: "Vượt thì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "画面に警告を出して、出荷の処理を止めます。",
        reading: "がめんにけいこくをだして、しゅっかのしょりをとめます。",
        vietnamese: "Cảnh báo, chặn giao."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "警告を消せば先に進めるのですか。",
        reading: "けいこくをけせばさきにすすめるのですか。",
        vietnamese: "Tắt là xong?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "責任者の確認がない限り、再開できません。",
        reading: "せきにんしゃのかくにんがないかぎり、さいかいできません。",
        vietnamese: "Cần phụ trách duyệt."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "正常な数字で止まる心配はありませんか。",
        reading: "せいじょうなすうじでとまるしんぱいはありませんか。",
        vietnamese: "Có chặn nhầm?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "過去の記録で両方の場合を試します。",
        reading: "かこのきろくでりょうほうのばあいをためします。",
        vietnamese: "Thử cả hai."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "結果が出るまでの対応はどうしますか。",
        reading: "けっかがでるまでのたいおうはどうしますか。",
        vietnamese: "Chờ thì làm gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "当面は二人で上限と照合いたします。",
        reading: "とうめんはふたりでじょうげんとしょうごういたします。",
        vietnamese: "Hai người đối chiếu."
      }
    ],
    vocabulary: {
      根本原因: {
        collocationJa: "根本原因を突き止める／根本原因を取り除く／根本原因にさかのぼる",
        collocationVi: "tìm gốc",
        exampleJa: "警告だけでは根本原因を除けない。",
        exampleVi: "chưa trị gốc"
      },
      流出原因: {
        collocationJa: "流出原因を調べる／流出原因を特定する／流出原因の分析を進める",
        collocationVi: "tìm lý do lọt",
        exampleJa: "警告の見落としを流出原因と特定した。",
        exampleVi: "sót cảnh báo"
      },
      検査工程: {
        collocationJa: "検査工程を見直す／検査工程を追加する／検査工程を通過する",
        collocationVi: "rà khâu kiểm",
        exampleJa: "検査工程に自動判定を加えた。",
        exampleVi: "thêm tự động"
      },
      標準手順: {
        collocationJa: "標準手順に従う／標準手順を定める／標準手順から逸脱する",
        collocationVi: "theo chuẩn",
        exampleJa: "警告後の対応を標準手順に組み込んだ。",
        exampleVi: "thêm xử lý"
      },
      是正: {
        collocationJa: "是正を求める／誤りを是正する／是正の期限を設ける",
        collocationVi: "yêu cầu sửa",
        exampleJa: "是正の前後で検知率を比べた。",
        exampleVi: "so phát hiện"
      },
      有効性: {
        collocationJa: "有効性を検証する／有効性を評価する／対策の有効性を裏付ける",
        collocationVi: "đo hiệu quả",
        exampleJa: "過去の異常値で警告の有効性を確かめた。",
        exampleVi: "dùng số cũ"
      }
    },
    grammar: {
      "～だけでなく": {
        structureJa:
          "名詞や動詞の普通形＋だけでなく、追加する要素＋も。先に挙げた事実を認めたうえで、見落としやすい別の観点に話を広げる。場所や時点を対比するときには「工程だけでなく、出荷後にも」のように必要な助詞を残す。原因分析では発生した理由と検査を通過した理由を混同せず、それぞれ何が確認できたかを並べて述べる。後半で別の話題に移る場合は両者の関係を説明すると焦点が伝わる。",
        contrastJa:
          "警告の試験では数値だけでなく単位も調べます。（両方を確認）／警告の試験では数値ではなく単位を調べます。（調べる対象を訂正）",
        contrastVi: "cả hai hay sửa ý",
        pitfallVi: "Đừng bỏ だけ khi muốn thêm"
      },
      "～ないように": {
        structureJa:
          "動詞のナイ形＋ように、予防のための行動。前半に起きてほしくない結果、後半にその結果を防ぐために自分たちが行う具体的な措置を置く。「作業者が間違えないように表示を変える」では間違える人と表示を変える人が異なってもよい。単に注意を促すより、表示や手順をどう変えるのかまで示すと、対策の効果を後で確認できる。後半を否定すると何をしないのかが変わるため、否定の位置に注意する。",
        contrastJa:
          "警告の試験では異常を見逃さないように画面に警告を出します。（目的）／警告の試験では異常を見逃さないようになりました。（変化した結果）",
        contrastVi: "mục đích hay kết quả",
        pitfallVi: "ようになった chỉ thay đổi"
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
        vietnamese: "Phát tài liệu là đủ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "改訂手順で全員を再教育します。",
        reading: "かいていてじゅんでぜんいんをさいきょういくします。",
        vietnamese: "Đào tạo lại toàn bộ."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "経験の長い人も対象ですか。",
        reading: "けいけんのながいひともたいしょうですか。",
        vietnamese: "Cả người lâu năm?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、経験による判断の違いをなくすためです。",
        reading: "はい、けいけんによるはんだんのちがいをなくすためです。",
        vietnamese: "Để thống nhất cách xét."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "夜の担当者は参加できますか。",
        reading: "よるのたんとうしゃはさんかできますか。",
        vietnamese: "Ca đêm tham gia được?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "交代の前に同じ内容で実習を行います。",
        reading: "こうたいのまえにおなじないようでじっしゅうをおこないます。",
        vietnamese: "Tập trước giao ca."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "理解したかどうかはどう調べますか。",
        reading: "りかいしたかどうかはどうしらべますか。",
        vietnamese: "Đo mức hiểu?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "同じ記録を見て各自に判定してもらいます。",
        reading: "おなじきろくをみてかくじにはんていしてもらいます。",
        vietnamese: "Cùng xét một bản."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "答えが違ったらどうしますか。",
        reading: "こたえがちがったらどうしますか。",
        vietnamese: "Nếu khác nhau?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "理由を聞き、基準を確認してからもう一度、試してもらいます。",
        reading: "りゆうをきき、きじゅんをかくにんしてからもういちど、ためしてもらいます。",
        vietnamese: "Hỏi rồi thử lại."
      }
    ],
    vocabulary: {
      根本原因: {
        collocationJa: "根本原因を突き止める／根本原因を取り除く／根本原因にさかのぼる",
        collocationVi: "tìm gốc",
        exampleJa: "研修不足が根本原因かを検証した。",
        exampleVi: "xét đào tạo"
      },
      流出原因: {
        collocationJa: "流出原因を調べる／流出原因を特定する／流出原因の分析を進める",
        collocationVi: "tìm lý do lọt",
        exampleJa: "流出原因を教材に取り入れた。",
        exampleVi: "đưa vào bài"
      },
      検査工程: {
        collocationJa: "検査工程を見直す／検査工程を追加する／検査工程を通過する",
        collocationVi: "rà khâu kiểm",
        exampleJa: "全員が検査工程を体験した。",
        exampleVi: "thực hành"
      },
      標準手順: {
        collocationJa: "標準手順に従う／標準手順を定める／標準手順から逸脱する",
        collocationVi: "theo chuẩn",
        exampleJa: "新版の標準手順を使って実習した。",
        exampleVi: "tập bản mới"
      },
      是正: {
        collocationJa: "是正を求める／誤りを是正する／是正の期限を設ける",
        collocationVi: "yêu cầu sửa",
        exampleJa: "研修で見つけた誤りの是正を急いだ。",
        exampleVi: "sửa lỗi sớm"
      },
      有効性: {
        collocationJa: "有効性を検証する／有効性を評価する／対策の有効性を裏付ける",
        collocationVi: "đo hiệu quả",
        exampleJa: "実技試験で研修の有効性を測った。",
        exampleVi: "thi thực hành"
      }
    },
    grammar: {
      "～だけでなく": {
        structureJa:
          "名詞や動詞の普通形＋だけでなく、追加する要素＋も。先に挙げた事実を認めたうえで、見落としやすい別の観点に話を広げる。場所や時点を対比するときには「工程だけでなく、出荷後にも」のように必要な助詞を残す。原因分析では発生した理由と検査を通過した理由を混同せず、それぞれ何が確認できたかを並べて述べる。後半で別の話題に移る場合は両者の関係を説明すると焦点が伝わる。",
        contrastJa:
          "現場での実習では数値だけでなく単位も調べます。（両方を確認）／現場での実習では数値ではなく単位を調べます。（調べる対象を訂正）",
        contrastVi: "cả hai hay sửa ý",
        pitfallVi: "Đừng bỏ だけ khi muốn thêm"
      },
      "～ないように": {
        structureJa:
          "動詞のナイ形＋ように、予防のための行動。前半に起きてほしくない結果、後半にその結果を防ぐために自分たちが行う具体的な措置を置く。「作業者が間違えないように表示を変える」では間違える人と表示を変える人が異なってもよい。単に注意を促すより、表示や手順をどう変えるのかまで示すと、対策の効果を後で確認できる。後半を否定すると何をしないのかが変わるため、否定の位置に注意する。",
        contrastJa:
          "現場での実習では異常を見逃さないように画面に警告を出します。（目的）／現場での実習では異常を見逃さないようになりました。（変化した結果）",
        contrastVi: "mục đích hay kết quả",
        pitfallVi: "ようになった chỉ thay đổi"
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
        vietnamese: "Làm xong là kết thúc?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一か月後に不良率で有効性を確認します。",
        reading: "いっかげつごにふりょうりつでゆうこうせいをかくにんします。",
        vietnamese: "Sau một tháng đo tỷ lệ lỗi."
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
        vietnamese: "Tổng số sản xuất cùng kỳ."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "検査で見つかった製品も入れますか。",
        reading: "けんさでみつかったせいひんもいれますか。",
        vietnamese: "Gồm lỗi phát hiện nội bộ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、製造の不良率には含めます。",
        reading: "はい、せいぞうのふりょうりつにはふくめます。",
        vietnamese: "Có, trong tỷ lệ sản xuất."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "お客様に届いた分はどうしますか。",
        reading: "おきゃくさまにとどいたぶんはどうしますか。",
        vietnamese: "Còn lỗi đến khách?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "出荷後に見つかった件数を別に集計します。",
        reading: "しゅっかごにみつかったけんすうをべつにしゅうけいします。",
        vietnamese: "Đếm riêng sau giao."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "対策の前と同じ条件で比べてください。",
        reading: "たいさくのまえとおなじじょうけんでくらべてください。",
        vietnamese: "So cùng điều kiện."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "製品の種類と期間をそろえて比較いたします。",
        reading: "せいひんのしゅるいときかんをそろえてひかくいたします。",
        vietnamese: "Cùng loại và thời gian."
      }
    ],
    vocabulary: {
      根本原因: {
        collocationJa: "根本原因を突き止める／根本原因を取り除く／根本原因にさかのぼる",
        collocationVi: "tìm gốc",
        exampleJa: "根本原因を除いた後も記録を続けた。",
        exampleVi: "tiếp tục ghi"
      },
      流出原因: {
        collocationJa: "流出原因を調べる／流出原因を特定する／流出原因の分析を進める",
        collocationVi: "tìm lý do lọt",
        exampleJa: "流出原因ごとに件数を集計した。",
        exampleVi: "đếm theo lý do"
      },
      検査工程: {
        collocationJa: "検査工程を見直す／検査工程を追加する／検査工程を通過する",
        collocationVi: "rà khâu kiểm",
        exampleJa: "検査工程で発見した数も追跡した。",
        exampleVi: "đếm lỗi nội bộ"
      },
      標準手順: {
        collocationJa: "標準手順に従う／標準手順を定める／標準手順から逸脱する",
        collocationVi: "theo chuẩn",
        exampleJa: "標準手順の定着を面談で調べた。",
        exampleVi: "hỏi cách dùng"
      },
      是正: {
        collocationJa: "是正を求める／誤りを是正する／是正の期限を設ける",
        collocationVi: "yêu cầu sửa",
        exampleJa: "是正の効果を月別に示した。",
        exampleVi: "theo tháng"
      },
      有効性: {
        collocationJa: "有効性を検証する／有効性を評価する／対策の有効性を裏付ける",
        collocationVi: "đo hiệu quả",
        exampleJa: "出荷後の記録も有効性の評価に使った。",
        exampleVi: "xét sau giao"
      }
    },
    grammar: {
      "～だけでなく": {
        structureJa:
          "名詞や動詞の普通形＋だけでなく、追加する要素＋も。先に挙げた事実を認めたうえで、見落としやすい別の観点に話を広げる。場所や時点を対比するときには「工程だけでなく、出荷後にも」のように必要な助詞を残す。原因分析では発生した理由と検査を通過した理由を混同せず、それぞれ何が確認できたかを並べて述べる。後半で別の話題に移る場合は両者の関係を説明すると焦点が伝わる。",
        contrastJa:
          "対策の評価では数値だけでなく単位も調べます。（両方を確認）／対策の評価では数値ではなく単位を調べます。（調べる対象を訂正）",
        contrastVi: "cả hai hay sửa ý",
        pitfallVi: "Đừng bỏ だけ khi muốn thêm"
      },
      "～ないように": {
        structureJa:
          "動詞のナイ形＋ように、予防のための行動。前半に起きてほしくない結果、後半にその結果を防ぐために自分たちが行う具体的な措置を置く。「作業者が間違えないように表示を変える」では間違える人と表示を変える人が異なってもよい。単に注意を促すより、表示や手順をどう変えるのかまで示すと、対策の効果を後で確認できる。後半を否定すると何をしないのかが変わるため、否定の位置に注意する。",
        contrastJa:
          "対策の評価では異常を見逃さないように画面に警告を出します。（目的）／対策の評価では異常を見逃さないようになりました。（変化した結果）",
        contrastVi: "mục đích hay kết quả",
        pitfallVi: "ようになった chỉ thay đổi"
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
        vietnamese: "Đã sửa sao còn dừng?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "設定だけでなく、検査の方法にも問題が残っています。",
        reading: "せっていだけでなく、けんさのほうほうにももんだいがのこっています。",
        vietnamese: "Vẫn lỗi kiểm tra."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "判定の基準は決まりましたか。",
        reading: "はんていのきじゅんはきまりましたか。",
        vietnamese: "Có tiêu chí chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "上限を超えた場合は不合格と明記しました。",
        reading: "じょうげんをこえたばあいはふごうかくとめいきしました。",
        vietnamese: "Quá trần là trượt."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "自動の警告は使えますか。",
        reading: "じどうのけいこくはつかえますか。",
        vietnamese: "Cảnh báo chạy chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "今は試験中です。二人で確認する手順を先に教えています。",
        reading: "いまはしけんちゅうです。ふたりでかくにんするてじゅんをさきにおしえています。",
        vietnamese: "Đang thử. Tạm kiểm đôi."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "いつ出荷を再開する予定ですか。",
        reading: "いつしゅっかをさいかいするよていですか。",
        vietnamese: "Khi nào giao lại?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "全員の実習と製品の再検査を終えてから判断します。",
        reading: "ぜんいんのじっしゅうとせいひんのさいけんさをおえてからはんだんします。",
        vietnamese: "Sau tập và kiểm lại."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "その後も記録は必要ですよ。",
        reading: "そのあともきろくはひつようですよ。",
        vietnamese: "Sau đó vẫn ghi nhé."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一か月分の記録で対策の効果を検証します。",
        reading: "いっかげつぶんのきろくでたいさくのこうかをけんしょうします。",
        vietnamese: "Đánh giá sau một tháng."
      }
    ],
    vocabulary: {
      根本原因: {
        collocationJa: "根本原因を突き止める／根本原因を取り除く／根本原因にさかのぼる",
        collocationVi: "tìm gốc",
        exampleJa: "設備を分解して根本原因を突き止めた。",
        exampleVi: "tháo máy"
      },
      流出原因: {
        collocationJa: "流出原因を調べる／流出原因を特定する／流出原因の分析を進める",
        collocationVi: "tìm lý do lọt",
        exampleJa: "抜き取りの偏りも流出原因になり得る。",
        exampleVi: "lệch mẫu"
      },
      検査工程: {
        collocationJa: "検査工程を見直す／検査工程を追加する／検査工程を通過する",
        collocationVi: "rà khâu kiểm",
        exampleJa: "検査工程を製造から独立させた。",
        exampleVi: "tách sản xuất"
      },
      標準手順: {
        collocationJa: "標準手順に従う／標準手順を定める／標準手順から逸脱する",
        collocationVi: "theo chuẩn",
        exampleJa: "臨時の確認を標準手順に変えた。",
        exampleVi: "chuẩn hóa"
      },
      是正: {
        collocationJa: "是正を求める／誤りを是正する／是正の期限を設ける",
        collocationVi: "yêu cầu sửa",
        exampleJa: "設備の是正に二日を要した。",
        exampleVi: "mất hai ngày"
      },
      有効性: {
        collocationJa: "有効性を検証する／有効性を評価する／対策の有効性を裏付ける",
        collocationVi: "đo hiệu quả",
        exampleJa: "臨時措置の有効性を毎日調べた。",
        exampleVi: "kiểm mỗi ngày"
      }
    },
    grammar: {
      "～だけでなく": {
        structureJa:
          "名詞や動詞の普通形＋だけでなく、追加する要素＋も。先に挙げた事実を認めたうえで、見落としやすい別の観点に話を広げる。場所や時点を対比するときには「工程だけでなく、出荷後にも」のように必要な助詞を残す。原因分析では発生した理由と検査を通過した理由を混同せず、それぞれ何が確認できたかを並べて述べる。後半で別の話題に移る場合は両者の関係を説明すると焦点が伝わる。",
        contrastJa:
          "出荷の再開では数値だけでなく単位も調べます。（両方を確認）／出荷の再開では数値ではなく単位を調べます。（調べる対象を訂正）",
        contrastVi: "cả hai hay sửa ý",
        pitfallVi: "Đừng bỏ だけ khi muốn thêm"
      },
      "～ないように": {
        structureJa:
          "動詞のナイ形＋ように、予防のための行動。前半に起きてほしくない結果、後半にその結果を防ぐために自分たちが行う具体的な措置を置く。「作業者が間違えないように表示を変える」では間違える人と表示を変える人が異なってもよい。単に注意を促すより、表示や手順をどう変えるのかまで示すと、対策の効果を後で確認できる。後半を否定すると何をしないのかが変わるため、否定の位置に注意する。",
        contrastJa:
          "出荷の再開では異常を見逃さないように画面に警告を出します。（目的）／出荷の再開では異常を見逃さないようになりました。（変化した結果）",
        contrastVi: "mục đích hay kết quả",
        pitfallVi: "ようになった chỉ thay đổi"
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
        vietnamese: "Giải thích thế nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "温度の設定を誤り、さらに検査の基準が不明確で異常を見逃したと説明します。",
        reading:
          "おんどのせっていをあやまり、さらにけんさのきじゅんがふめいかくでいじょうをみのがしたとせつめいします。",
        vietnamese: "Sai nhiệt, chuẩn mơ hồ."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "担当者の責任だけにしないでください。",
        reading: "たんとうしゃのせきにんだけにしないでください。",
        vietnamese: "Đừng chỉ đổ lỗi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、手順書の記載と検査の設計を見直しました。",
        reading: "はい、てじゅんしょのきさいとけんさのせっけいをみなおしました。",
        vietnamese: "Đã sửa hướng dẫn và cách kiểm."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "警告が出た後の対応も決まりましたか。",
        reading: "けいこくがでたあとのたいおうもきまりましたか。",
        vietnamese: "Sau cảnh báo làm gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "出荷を止め、責任者が記録を確認します。",
        reading: "しゅっかをとめ、せきにんしゃがきろくをかくにんします。",
        vietnamese: "Dừng, phụ trách kiểm."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "全員がその方法を知っていますか。",
        reading: "ぜんいんがそのほうほうをしっていますか。",
        vietnamese: "Ai cũng biết chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "夜の勤務を含め、全員の実習が終わりました。",
        reading: "よるのきんむをふくめ、ぜんいんのじっしゅうがおわりました。",
        vietnamese: "Đã tập cả ca đêm."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "次の報告の内容は何ですか。",
        reading: "つぎのほうこくのないようはなんですか。",
        vietnamese: "Lần sau báo gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一か月後に不良率の変化と出荷後の発見件数をご報告します。",
        reading:
          "いっかげつごにふりょうりつのへんかとしゅっかごのはっけんけんすうをごほうこくします。",
        vietnamese: "Báo tỷ lệ và số lọt."
      }
    ],
    vocabulary: {
      根本原因: {
        collocationJa: "根本原因を突き止める／根本原因を取り除く／根本原因にさかのぼる",
        collocationVi: "tìm gốc",
        exampleJa: "会議で根本原因の裏付けを求めた。",
        exampleVi: "đòi chứng cứ"
      },
      流出原因: {
        collocationJa: "流出原因を調べる／流出原因を特定する／流出原因の分析を進める",
        collocationVi: "tìm lý do lọt",
        exampleJa: "流出原因の説明に検査記録を添えた。",
        exampleVi: "kèm biên bản"
      },
      検査工程: {
        collocationJa: "検査工程を見直す／検査工程を追加する／検査工程を通過する",
        collocationVi: "rà khâu kiểm",
        exampleJa: "検査工程の停止条件を明記した。",
        exampleVi: "ghi điều kiện dừng"
      },
      標準手順: {
        collocationJa: "標準手順に従う／標準手順を定める／標準手順から逸脱する",
        collocationVi: "theo chuẩn",
        exampleJa: "取引先にも標準手順を説明した。",
        exampleVi: "báo đối tác"
      },
      是正: {
        collocationJa: "是正を求める／誤りを是正する／是正の期限を設ける",
        collocationVi: "yêu cầu sửa",
        exampleJa: "是正を終えた責任者が署名した。",
        exampleVi: "ký xác nhận"
      },
      有効性: {
        collocationJa: "有効性を検証する／有効性を評価する／対策の有効性を裏付ける",
        collocationVi: "đo hiệu quả",
        exampleJa: "対策の有効性を顧客に報告した。",
        exampleVi: "báo khách"
      }
    },
    grammar: {
      "～だけでなく": {
        structureJa:
          "名詞や動詞の普通形＋だけでなく、追加する要素＋も。先に挙げた事実を認めたうえで、見落としやすい別の観点に話を広げる。場所や時点を対比するときには「工程だけでなく、出荷後にも」のように必要な助詞を残す。原因分析では発生した理由と検査を通過した理由を混同せず、それぞれ何が確認できたかを並べて述べる。後半で別の話題に移る場合は両者の関係を説明すると焦点が伝わる。",
        contrastJa:
          "顧客への説明では数値だけでなく単位も調べます。（両方を確認）／顧客への説明では数値ではなく単位を調べます。（調べる対象を訂正）",
        contrastVi: "cả hai hay sửa ý",
        pitfallVi: "Đừng bỏ だけ khi muốn thêm"
      },
      "～ないように": {
        structureJa:
          "動詞のナイ形＋ように、予防のための行動。前半に起きてほしくない結果、後半にその結果を防ぐために自分たちが行う具体的な措置を置く。「作業者が間違えないように表示を変える」では間違える人と表示を変える人が異なってもよい。単に注意を促すより、表示や手順をどう変えるのかまで示すと、対策の効果を後で確認できる。後半を否定すると何をしないのかが変わるため、否定の位置に注意する。",
        contrastJa:
          "顧客への説明では異常を見逃さないように画面に警告を出します。（目的）／顧客への説明では異常を見逃さないようになりました。（変化した結果）",
        contrastVi: "mục đích hay kết quả",
        pitfallVi: "ようになった chỉ thay đổi"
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
