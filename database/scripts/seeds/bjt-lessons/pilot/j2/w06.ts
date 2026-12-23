import type { PilotLesson } from "../index.js";

export const J2_W06: Readonly<Record<string, PilotLesson>> = {
  "j2-w06-l01": {
    counterpart: {
      ja: "顧客の担当者",
      vi: "Đại diện khách hàng"
    },
    dialogue: [
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "今朝の一覧表に商品番号が見当たりません。",
        reading: "けさのいちらんひょうにしょうひんばんごうがけんとうたりません。",
        vietnamese: "Thiếu mã hàng."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "納品データに項目欠落があることが判明しました。",
        reading: "のうひんデータにこうもくけつらくがあることがはんめいしました。",
        vietnamese: "Đã xác nhận thiếu mục."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "金額にも問題がありますか。",
        reading: "きんがくにももんだいがありますか。",
        vietnamese: "Số tiền thì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "金額は原本と一致しております。申し訳ございません。",
        reading: "きんがくはげんぽんといっちしております。もうしわけございません。",
        vietnamese: "Tiền khớp. Xin lỗi."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "どの行が対象でしょうか。",
        reading: "どのおこながたいしょうでしょうか。",
        vietnamese: "Dòng nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "商品番号の列がすべて抜けております。",
        reading: "しょうひんばんごうのれつがすべてぬけております。",
        vietnamese: "Thiếu cả cột mã."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "それでは照合ができません。",
        reading: "それではしょうごうができません。",
        vietnamese: "Không đối chiếu được."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "いったん作業を止めていただけますか。",
        reading: "いったんさぎょうをとめていただけますか。",
        vietnamese: "Xin tạm dừng."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "修正に時間がかかりますか。",
        reading: "しゅうせいにじかんがかかりますか。",
        vietnamese: "Sửa lâu không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "正午までに番号を入れた一覧表をお送りします。",
        reading: "しょうごまでにばんごうをいれたいちらんひょうをおおくりします。",
        vietnamese: "Gửi trước trưa."
      }
    ],
    vocabulary: {
      項目欠落: {
        collocationJa: "項目欠落を検出する／項目欠落が判明する／項目欠落の有無を調べる",
        collocationVi: "phát hiện thiếu",
        exampleJa: "原本との照合で項目欠落が見つかった。",
        exampleVi: "so bản gốc"
      },
      差し替え版: {
        collocationJa: "差し替え版を送付する／差し替え版を添付する／差し替え版を受け取る",
        collocationVi: "gửi bản thay",
        exampleJa: "差し替え版に商品番号を追加した。",
        exampleVi: "thêm mã"
      },
      是正措置: {
        collocationJa: "是正措置を講じる／是正措置を実施する／是正措置の効果を検証する",
        collocationVi: "khắc phục",
        exampleJa: "欠けた列を戻す是正措置を講じた。",
        exampleVi: "khôi phục cột"
      },
      再発防止: {
        collocationJa: "再発防止に努める／再発防止を徹底する／再発防止に向けた取り組み",
        collocationVi: "ngừa tái diễn",
        exampleJa: "再発防止のため項目の一覧を作った。",
        exampleVi: "lập danh mục"
      },
      ご査収: {
        collocationJa: "ご査収ください／ご査収のほどお願いいたします／ご査収願います",
        collocationVi: "xin kiểm nhận",
        exampleJa: "不足分の一覧をお送りしますので、ご査収ください。",
        exampleVi: "gửi danh sách"
      },
      原因調査: {
        collocationJa: "原因調査を進める／原因調査に着手する／原因調査の結果を報告する",
        collocationVi: "tìm nguyên nhân",
        exampleJa: "出力の記録から原因調査を始めた。",
        exampleVi: "rà nhật ký"
      }
    },
    grammar: {
      "～ことが判明しました": {
        structureJa:
          "普通形＋ことが判明しました。名詞やナ形容詞の現在の肯定形には「である」を用いる。調査や照合を経て、それまで分からなかった事実が明らかになったことを改まって伝える。何を調べて分かったのかを先に述べると根拠が伝わる。欠落が確認できてもその原因まで確定したとは限らないため、原因が調査中なら別の文に分ける。顧客にはどの作業に影響するのか、続けて何をお願いしたいのかも明示する。",
        contrastJa:
          "一覧の出力の際に一行抜けていたことが判明しました。（照合済み）／一覧の出力の際に一行抜けた可能性があります。（確認中）",
        contrastVi: "đã rõ hay có thể",
        pitfallVi: "Chưa rõ dùng 可能性"
      },
      "～所存です": {
        structureJa:
          "話し手自身や自分の組織が行う動作の辞書形＋所存です。今後の対応について改まった決意を述べるときに使う。顧客に提出する報告書や正式なお詫びの結びに適している。相手が行う作業やすでに終わった措置には使わない。具体的な担当者、実施時期、確認方法を先に示したうえで決意を述べると、単なる意気込みで終わらない。日常的な連絡には「いたします」で十分な場合が多い。",
        contrastJa:
          "一覧の出力では確認を徹底する所存です。（自社の決意）／一覧の出力ではご確認をお願いいたします。（相手への依頼）",
        contrastVi: "quyết tâm hay nhờ",
        pitfallVi: "Không dùng cho việc của khách"
      }
    },
    productionTasks: [
      {
        promptJa:
          "発送した請求書を控えと照合したところ、振込先の欄が印刷されていません。確認できた事実と次の対応を顧客に伝えてください",
        promptVi: "Báo thiếu",
        modelJa:
          "控えと照合した結果、振込先の欄が抜けていることが判明しました。本日中に訂正版をお送りいたします。",
        modelVi: "thiếu tài khoản"
      },
      {
        promptJa:
          "予約台帳の出力に人数が含まれていません。原因は未確認です。事実と調査中の点を分けて説明してください",
        promptVi: "Báo thiếu",
        modelJa:
          "ご予約の人数が出力されていないことが判明しました。原因につきましては現在調査しております。",
        modelVi: "thiếu số người"
      }
    ]
  },
  "j2-w06-l02": {
    counterpart: {
      ja: "顧客の担当者",
      vi: "Đại diện khách hàng"
    },
    dialogue: [
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "こちらでは半分まで確認を終えていたのですが。",
        reading: "こちらでははんぶんまでかくにんをおえていたのですが。",
        vietnamese: "Đã rà một nửa."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "ご確認作業に影響を及ぼし、深くお詫び申し上げます。",
        reading: "ごかくにんさぎょうにえいきょうをおよぼし、ふかくおわびもうしあげます。",
        vietnamese: "Thành thật xin lỗi."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "最初からやり直す必要がありますか。",
        reading: "さいしょからやりなおすひつようがありますか。",
        vietnamese: "Làm lại từ đầu?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "いいえ、確認済みの金額はそのままお使いいただけます。",
        reading: "いいえ、かくにんずみのきんがくはそのままおつかいいただけます。",
        vietnamese: "Giữ số đã kiểm."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "行の順番は変わりませんね。",
        reading: "おこなのじゅんばんはかわりませんね。",
        vietnamese: "Thứ tự giữ nguyên?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、番号の列だけを追加します。",
        reading: "はい、ばんごうのれつだけをついかします。",
        vietnamese: "Chỉ thêm cột mã."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "作業の記録も残したいのです。",
        reading: "さぎょうのきろくものこしたいのです。",
        vietnamese: "Muốn giữ ghi chú."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "記録を移す手順も一緒にお送りします。",
        reading: "きろくをうつすてじゅんもいっしょにおおくりします。",
        vietnamese: "Kèm cách chuyển."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "それなら午後には再開できます。",
        reading: "それならごごにはさいかいできます。",
        vietnamese: "Chiều làm tiếp được."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "お手数をおかけし、重ねてお詫び申し上げます。",
        reading: "おてすうをおかけし、かさねておわびもうしあげます。",
        vietnamese: "Rất tiếc đã làm phiền."
      }
    ],
    vocabulary: {
      項目欠落: {
        collocationJa: "項目欠落を検出する／項目欠落が判明する／項目欠落の有無を調べる",
        collocationVi: "phát hiện thiếu",
        exampleJa: "項目欠落で先方の作業が止まった。",
        exampleVi: "ngưng kiểm"
      },
      差し替え版: {
        collocationJa: "差し替え版を送付する／差し替え版を添付する／差し替え版を受け取る",
        collocationVi: "gửi bản thay",
        exampleJa: "差し替え版の到着を電話で確かめた。",
        exampleVi: "gọi xác nhận"
      },
      是正措置: {
        collocationJa: "是正措置を講じる／是正措置を実施する／是正措置の効果を検証する",
        collocationVi: "khắc phục",
        exampleJa: "顧客の負担を減らす是正措置を急いだ。",
        exampleVi: "giảm gánh nặng"
      },
      再発防止: {
        collocationJa: "再発防止に努める／再発防止を徹底する／再発防止に向けた取り組み",
        collocationVi: "ngừa tái diễn",
        exampleJa: "再発防止への取り組みを顧客に説明した。",
        exampleVi: "giải thích"
      },
      ご査収: {
        collocationJa: "ご査収ください／ご査収のほどお願いいたします／ご査収願います",
        collocationVi: "xin kiểm nhận",
        exampleJa: "お詫びの文書を同封いたしましたので、ご査収ください。",
        exampleVi: "kèm thư xin lỗi"
      },
      原因調査: {
        collocationJa: "原因調査を進める／原因調査に着手する／原因調査の結果を報告する",
        collocationVi: "tìm nguyên nhân",
        exampleJa: "原因調査の途中で一度経過を報告した。",
        exampleVi: "báo giữa kỳ"
      }
    },
    grammar: {
      "～ことが判明しました": {
        structureJa:
          "普通形＋ことが判明しました。名詞やナ形容詞の現在の肯定形には「である」を用いる。調査や照合を経て、それまで分からなかった事実が明らかになったことを改まって伝える。何を調べて分かったのかを先に述べると根拠が伝わる。欠落が確認できてもその原因まで確定したとは限らないため、原因が調査中なら別の文に分ける。顧客にはどの作業に影響するのか、続けて何をお願いしたいのかも明示する。",
        contrastJa:
          "データの確認の際に一行抜けていたことが判明しました。（照合済み）／データの確認の際に一行抜けた可能性があります。（確認中）",
        contrastVi: "đã rõ hay có thể",
        pitfallVi: "Chưa rõ dùng 可能性"
      },
      "～所存です": {
        structureJa:
          "話し手自身や自分の組織が行う動作の辞書形＋所存です。今後の対応について改まった決意を述べるときに使う。顧客に提出する報告書や正式なお詫びの結びに適している。相手が行う作業やすでに終わった措置には使わない。具体的な担当者、実施時期、確認方法を先に示したうえで決意を述べると、単なる意気込みで終わらない。日常的な連絡には「いたします」で十分な場合が多い。",
        contrastJa:
          "データの確認では確認を徹底する所存です。（自社の決意）／データの確認ではご確認をお願いいたします。（相手への依頼）",
        contrastVi: "quyết tâm hay nhờ",
        pitfallVi: "Không dùng cho việc của khách"
      }
    },
    productionTasks: [
      {
        promptJa:
          "手配した車が遅れ、取引先の見学時間が短くなりました。どの予定に影響したかを明示してお詫びしてください",
        promptVi: "Xin lỗi",
        modelJa: "車の到着が遅れ、工場のご見学に影響を及ぼしましたことを深くお詫び申し上げます。",
        modelVi: "ảnh hưởng tham quan"
      },
      {
        promptJa:
          "見積書の誤りで顧客が予算を計算し直しました。相手の負担に触れ、正式に謝罪してください",
        promptVi: "Xin lỗi",
        modelJa: "弊社の誤りで予算を再計算していただくことになり、深くお詫び申し上げます。",
        modelVi: "phải tính lại"
      }
    ]
  },
  "j2-w06-l03": {
    counterpart: {
      ja: "顧客の担当者",
      vi: "Đại diện khách hàng"
    },
    dialogue: [
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "新しい一覧表はもう届いていますか。",
        reading: "あたらしいいちらんひょうはもうとどいていますか。",
        vietnamese: "Bảng mới gửi chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "修正版を添付いたしましたので、ご査収ください。",
        reading: "しゅうせいばんをてんぷいたしましたので、ごさしゅうください。",
        vietnamese: "Xin kiểm bản sửa."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "件名は何でしょうか。",
        reading: "けんめいはなんでしょうか。",
        vietnamese: "Tiêu đề gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "商品一覧の差し替えと記載しました。",
        reading: "しょうひんいちらんのさしかえときさいしました。",
        vietnamese: "Thay danh sách hàng."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "ファイルが二つありますね。",
        reading: "ファイルがふたつありますね。",
        vietnamese: "Có hai tệp."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一つは一覧表で、もう一つは変更点の一覧です。",
        reading: "ひとつはいちらんひょうで、もうひとつはへんこうてんのいちらんです。",
        vietnamese: "Bảng và mục sửa."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "先に見るのはどちらですか。",
        reading: "さきにみるのはどちらですか。",
        vietnamese: "Xem gì trước?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "変更点をご覧いただくと、追加した列がわかります。",
        reading: "へんこうてんをごらんいただくと、ついかしたれつがわかります。",
        vietnamese: "Xem mục sửa trước."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "番号が入っているのを確認しました。",
        reading: "ばんごうがはいっているのをかくにんしました。",
        vietnamese: "Đã thấy mã."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "早速ご確認いただき、ありがとうございます。",
        reading: "さっそくごかくにんいただき、ありがとうございます。",
        vietnamese: "Cảm ơn đã kiểm."
      }
    ],
    vocabulary: {
      項目欠落: {
        collocationJa: "項目欠落を検出する／項目欠落が判明する／項目欠落の有無を調べる",
        collocationVi: "phát hiện thiếu",
        exampleJa: "修正後に項目欠落の有無を調べた。",
        exampleVi: "kiểm lại"
      },
      差し替え版: {
        collocationJa: "差し替え版を送付する／差し替え版を添付する／差し替え版を受け取る",
        collocationVi: "gửi bản thay",
        exampleJa: "件名に差し替え版と記した。",
        exampleVi: "ghi tiêu đề"
      },
      是正措置: {
        collocationJa: "是正措置を講じる／是正措置を実施する／是正措置の効果を検証する",
        collocationVi: "khắc phục",
        exampleJa: "是正措置の結果を添付した。",
        exampleVi: "đính kết quả"
      },
      再発防止: {
        collocationJa: "再発防止に努める／再発防止を徹底する／再発防止に向けた取り組み",
        collocationVi: "ngừa tái diễn",
        exampleJa: "送付前の確認が再発防止につながる。",
        exampleVi: "kiểm trước gửi"
      },
      ご査収: {
        collocationJa: "ご査収ください／ご査収のほどお願いいたします／ご査収願います",
        collocationVi: "xin kiểm nhận",
        exampleJa: "訂正後の表を添付しましたので、ご査収願います。",
        exampleVi: "gửi bảng sửa"
      },
      原因調査: {
        collocationJa: "原因調査を進める／原因調査に着手する／原因調査の結果を報告する",
        collocationVi: "tìm nguyên nhân",
        exampleJa: "修正と原因調査を別の班が担当した。",
        exampleVi: "tách nhóm"
      }
    },
    grammar: {
      "～ことが判明しました": {
        structureJa:
          "普通形＋ことが判明しました。名詞やナ形容詞の現在の肯定形には「である」を用いる。調査や照合を経て、それまで分からなかった事実が明らかになったことを改まって伝える。何を調べて分かったのかを先に述べると根拠が伝わる。欠落が確認できてもその原因まで確定したとは限らないため、原因が調査中なら別の文に分ける。顧客にはどの作業に影響するのか、続けて何をお願いしたいのかも明示する。",
        contrastJa:
          "修正版の送付の際に一行抜けていたことが判明しました。（照合済み）／修正版の送付の際に一行抜けた可能性があります。（確認中）",
        contrastVi: "đã rõ hay có thể",
        pitfallVi: "Chưa rõ dùng 可能性"
      },
      "～所存です": {
        structureJa:
          "話し手自身や自分の組織が行う動作の辞書形＋所存です。今後の対応について改まった決意を述べるときに使う。顧客に提出する報告書や正式なお詫びの結びに適している。相手が行う作業やすでに終わった措置には使わない。具体的な担当者、実施時期、確認方法を先に示したうえで決意を述べると、単なる意気込みで終わらない。日常的な連絡には「いたします」で十分な場合が多い。",
        contrastJa:
          "修正版の送付では確認を徹底する所存です。（自社の決意）／修正版の送付ではご確認をお願いいたします。（相手への依頼）",
        contrastVi: "quyết tâm hay nhờ",
        pitfallVi: "Không dùng cho việc của khách"
      }
    },
    productionTasks: [
      {
        promptJa:
          "契約書の住所を訂正しました。メールの本文で、添付した文書の内容を明示し、確認と受領を依頼してください",
        promptVi: "Mời kiểm nhận",
        modelJa: "ご住所を訂正した契約書を添付いたしましたので、ご査収ください。",
        modelVi: "hợp đồng sửa"
      },
      {
        promptJa:
          "会場の案内図を更新しました。地図と変更点の一覧を同封したことを伝え、受け取りを依頼してください",
        promptVi: "Mời kiểm nhận",
        modelJa:
          "最新の案内図と変更点の一覧を同封いたしましたので、ご査収くださいますようお願いいたします。",
        modelVi: "bản đồ mới"
      }
    ]
  },
  "j2-w06-l04": {
    counterpart: {
      ja: "顧客の担当者",
      vi: "Đại diện khách hàng"
    },
    dialogue: [
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "午前中に保存した一覧表は残しておきますか。",
        reading: "ごぜんちゅうにほぞんしたいちらんひょうはのこしておきますか。",
        vietnamese: "Giữ bảng sáng nay?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "旧版は破棄していただけますようお願いいたします。",
        reading: "きゅうはんははきしていただけますようおねがいいたします。",
        vietnamese: "Xin hủy bản cũ."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "確認の記録を移してからでもいいですか。",
        reading: "かくにんのきろくをうつしてからでもいいですか。",
        vietnamese: "Chuyển ghi chú trước nhé?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "もちろんです。移した後で古い一覧表を削除してください。",
        reading: "もちろんです。うつしたあとでふるいいちらんひょうをさくじょしてください。",
        vietnamese: "Vâng, sau đó xóa."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "紙に出したものもあります。",
        reading: "かみにだしたものもあります。",
        vietnamese: "Có cả bản in."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "そちらも社内の手順に従って破棄をお願いします。",
        reading: "そちらもしゃないのてじゅんにしたがってはきをおねがいします。",
        vietnamese: "Xin hủy theo quy định."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "新しい一覧表を見分ける方法はありますか。",
        reading: "あたらしいいちらんひょうをみわけるほうほうはありますか。",
        vietnamese: "Phân biệt thế nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "ファイルの名前の最後に修正版と入っています。",
        reading: "ファイルのなまえのさいごにしゅうせいばんとはいっています。",
        vietnamese: "Cuối tên có chữ sửa."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "それを確認してから入れ替えます。",
        reading: "それをかくにんしてからいれかえます。",
        vietnamese: "Sẽ xem rồi thay."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "お手数ですが、どうぞよろしくお願いいたします。",
        reading: "おてすうですが、どうぞよろしくおねがいいたします。",
        vietnamese: "Xin cảm ơn."
      }
    ],
    vocabulary: {
      項目欠落: {
        collocationJa: "項目欠落を検出する／項目欠落が判明する／項目欠落の有無を調べる",
        collocationVi: "phát hiện thiếu",
        exampleJa: "旧版には二か所の項目欠落がある。",
        exampleVi: "thiếu hai chỗ"
      },
      差し替え版: {
        collocationJa: "差し替え版を送付する／差し替え版を添付する／差し替え版を受け取る",
        collocationVi: "gửi bản thay",
        exampleJa: "差し替え版以外は開けない設定にした。",
        exampleVi: "khóa bản cũ"
      },
      是正措置: {
        collocationJa: "是正措置を講じる／是正措置を実施する／是正措置の効果を検証する",
        collocationVi: "khắc phục",
        exampleJa: "旧版を回収する是正措置が必要だ。",
        exampleVi: "thu bản cũ"
      },
      再発防止: {
        collocationJa: "再発防止に努める／再発防止を徹底する／再発防止に向けた取り組み",
        collocationVi: "ngừa tái diễn",
        exampleJa: "再発防止には古い版の管理も欠かせない。",
        exampleVi: "quản lý bản cũ"
      },
      ご査収: {
        collocationJa: "ご査収ください／ご査収のほどお願いいたします／ご査収願います",
        collocationVi: "xin kiểm nhận",
        exampleJa: "最新版の手順書をお送りしますので、ご査収ください。",
        exampleVi: "gửi hướng dẫn"
      },
      原因調査: {
        collocationJa: "原因調査を進める／原因調査に着手する／原因調査の結果を報告する",
        collocationVi: "tìm nguyên nhân",
        exampleJa: "原因調査には旧版の控えを使った。",
        exampleVi: "dùng bản lưu"
      }
    },
    grammar: {
      "～ことが判明しました": {
        structureJa:
          "普通形＋ことが判明しました。名詞やナ形容詞の現在の肯定形には「である」を用いる。調査や照合を経て、それまで分からなかった事実が明らかになったことを改まって伝える。何を調べて分かったのかを先に述べると根拠が伝わる。欠落が確認できてもその原因まで確定したとは限らないため、原因が調査中なら別の文に分ける。顧客にはどの作業に影響するのか、続けて何をお願いしたいのかも明示する。",
        contrastJa:
          "資料の交換の際に一行抜けていたことが判明しました。（照合済み）／資料の交換の際に一行抜けた可能性があります。（確認中）",
        contrastVi: "đã rõ hay có thể",
        pitfallVi: "Chưa rõ dùng 可能性"
      },
      "～所存です": {
        structureJa:
          "話し手自身や自分の組織が行う動作の辞書形＋所存です。今後の対応について改まった決意を述べるときに使う。顧客に提出する報告書や正式なお詫びの結びに適している。相手が行う作業やすでに終わった措置には使わない。具体的な担当者、実施時期、確認方法を先に示したうえで決意を述べると、単なる意気込みで終わらない。日常的な連絡には「いたします」で十分な場合が多い。",
        contrastJa:
          "資料の交換では確認を徹底する所存です。（自社の決意）／資料の交換ではご確認をお願いいたします。（相手への依頼）",
        contrastVi: "quyết tâm hay nhờ",
        pitfallVi: "Không dùng cho việc của khách"
      }
    },
    productionTasks: [
      {
        promptJa:
          "説明会の開始時刻が変わりました。すでに配った案内状をどのように扱うか、参加者に丁寧に依頼してください",
        promptVi: "Hủy bản cũ",
        modelJa:
          "開始時刻が変わりましたので、先にお配りした案内状は破棄していただけますようお願いいたします。",
        modelVi: "hủy thư cũ"
      },
      {
        promptJa:
          "価格一覧表を改訂しました。表紙の日付を手掛かりにして、前の版だけを処分するよう依頼してください",
        promptVi: "Hủy bản cũ",
        modelJa:
          "表紙の日付をご確認のうえ、先月の日付の価格一覧表のみ破棄していただけますようお願いいたします。",
        modelVi: "hủy bản tháng trước"
      }
    ]
  },
  "j2-w06-l05": {
    counterpart: {
      ja: "顧客の担当者",
      vi: "Đại diện khách hàng"
    },
    dialogue: [
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "今回の原因はわかりましたか。",
        reading: "こんかいのげんいんはわかりましたか。",
        vietnamese: "Đã rõ nguyên nhân?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "出力の設定を変えた際に、番号の項目が外れていました。",
        reading: "しゅつりょくのせっていをかえたさいに、ばんごうのこうもくがはずれていました。",
        vietnamese: "Cài đặt bỏ sót mã."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "出力の後で確認しなかったのですか。",
        reading: "しゅつりょくのあとでかくにんしなかったのですか。",
        vietnamese: "Không kiểm sau xuất?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "件数だけを確認し、列の数を見ておりませんでした。",
        reading: "けんすうだけをかくにんし、れつのかずをみておりませんでした。",
        vietnamese: "Chỉ đếm dòng."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "今後はどう防ぐのですか。",
        reading: "こんごはどうふせぐのですか。",
        vietnamese: "Phòng thế nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "確認工程を追加し、再発防止に努めます。",
        reading: "かくにんこうていをついかし、さいはつぼうしにつとめます。",
        vietnamese: "Thêm bước kiểm."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "具体的に何と比べますか。",
        reading: "ぐたいてきになにとくらべますか。",
        vietnamese: "So với gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "原本と出力後の一覧表で、項目の名前と数を照合します。",
        reading:
          "げんぽんとしゅつりょくごのいちらんひょうで、こうもくのなまえとかずをしょうごうします。",
        vietnamese: "So tên và số mục."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "いつから実施しますか。",
        reading: "いつからじっししますか。",
        vietnamese: "Từ bao giờ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "次の納品から別の担当者が確認する予定です。",
        reading: "つぎののうひんからべつのたんとうしゃがかくにんするよていです。",
        vietnamese: "Đợt tới kiểm chéo."
      }
    ],
    vocabulary: {
      項目欠落: {
        collocationJa: "項目欠落を検出する／項目欠落が判明する／項目欠落の有無を調べる",
        collocationVi: "phát hiện thiếu",
        exampleJa: "自動で項目欠落を検出できるようにした。",
        exampleVi: "tự phát hiện"
      },
      差し替え版: {
        collocationJa: "差し替え版を送付する／差し替え版を添付する／差し替え版を受け取る",
        collocationVi: "gửi bản thay",
        exampleJa: "差し替え版も二人で確認した。",
        exampleVi: "hai người rà"
      },
      是正措置: {
        collocationJa: "是正措置を講じる／是正措置を実施する／是正措置の効果を検証する",
        collocationVi: "khắc phục",
        exampleJa: "是正措置の効果を翌月に測定した。",
        exampleVi: "đo hiệu quả"
      },
      再発防止: {
        collocationJa: "再発防止に努める／再発防止を徹底する／再発防止に向けた取り組み",
        collocationVi: "ngừa tái diễn",
        exampleJa: "照合の自動化で再発防止を図った。",
        exampleVi: "tự động hóa"
      },
      ご査収: {
        collocationJa: "ご査収ください／ご査収のほどお願いいたします／ご査収願います",
        collocationVi: "xin kiểm nhận",
        exampleJa: "確認表を添付いたしますので、ご査収ください。",
        exampleVi: "gửi phiếu kiểm"
      },
      原因調査: {
        collocationJa: "原因調査を進める／原因調査に着手する／原因調査の結果を報告する",
        collocationVi: "tìm nguyên nhân",
        exampleJa: "原因調査の結果を確認表に反映した。",
        exampleVi: "sửa phiếu"
      }
    },
    grammar: {
      "～ことが判明しました": {
        structureJa:
          "普通形＋ことが判明しました。名詞やナ形容詞の現在の肯定形には「である」を用いる。調査や照合を経て、それまで分からなかった事実が明らかになったことを改まって伝える。何を調べて分かったのかを先に述べると根拠が伝わる。欠落が確認できてもその原因まで確定したとは限らないため、原因が調査中なら別の文に分ける。顧客にはどの作業に影響するのか、続けて何をお願いしたいのかも明示する。",
        contrastJa:
          "確認一覧表の導入の際に一行抜けていたことが判明しました。（照合済み）／確認一覧表の導入の際に一行抜けた可能性があります。（確認中）",
        contrastVi: "đã rõ hay có thể",
        pitfallVi: "Chưa rõ dùng 可能性"
      },
      "～所存です": {
        structureJa:
          "話し手自身や自分の組織が行う動作の辞書形＋所存です。今後の対応について改まった決意を述べるときに使う。顧客に提出する報告書や正式なお詫びの結びに適している。相手が行う作業やすでに終わった措置には使わない。具体的な担当者、実施時期、確認方法を先に示したうえで決意を述べると、単なる意気込みで終わらない。日常的な連絡には「いたします」で十分な場合が多い。",
        contrastJa:
          "確認一覧表の導入では確認を徹底する所存です。（自社の決意）／確認一覧表の導入ではご確認をお願いいたします。（相手への依頼）",
        contrastVi: "quyết tâm hay nhờ",
        pitfallVi: "Không dùng cho việc của khách"
      }
    },
    productionTasks: [
      {
        promptJa:
          "発送先の間違いが続きました。送り状を作る人とは別の人が確認する対策を顧客に説明してください",
        promptVi: "Ngừa tái diễn",
        modelJa: "送り状を作成した者とは別の担当者による確認工程を追加し、再発防止に努めます。",
        modelVi: "kiểm chéo"
      },
      {
        promptJa:
          "文書の添付漏れが起きました。送信前に何を照合するか具体的に述べ、今後の決意を示してください",
        promptVi: "Ngừa tái diễn",
        modelJa: "送信前に本文の記載と添付ファイルを照合する工程を設け、再発防止に努める所存です。",
        modelVi: "so thư và tệp"
      }
    ]
  },
  "j2-w06-review": {
    counterpart: {
      ja: "顧客の担当者",
      vi: "Đại diện khách hàng"
    },
    dialogue: [
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "ほかの支店にも同じ一覧表が届いています。",
        reading: "ほかのしてんにもおなじいちらんひょうがとどいています。",
        vietnamese: "Chi nhánh cũng nhận."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese:
          "全支店の一覧表で番号の列が抜けていることが判明しました。本当に申し訳ございません。",
        reading:
          "ぜんしてんのいちらんひょうでばんごうのれつがぬけていることがはんめいしました。ほんとうにもうしわけございません。",
        vietnamese: "Mọi nơi đều thiếu. Xin lỗi."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "差し替えは本社でまとめますか。",
        reading: "さしかえはほんしゃでまとめますか。",
        vietnamese: "Trụ sở thay hết?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "弊社から各支店に直接、修正版を送ります。",
        reading: "へいしゃからかくしてんにちょくせつ、しゅうせいばんをおくります。",
        vietnamese: "Chúng tôi gửi từng nơi."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "確認中の支店には何と伝えますか。",
        reading: "かくにんちゅうのしてんにはなんとつたえますか。",
        vietnamese: "Nơi đang rà thì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "記録を移した後で旧版を破棄するようお願いします。",
        reading: "きろくをうつしたあとできゅうはんをはきするようおねがいします。",
        vietnamese: "Chuyển ghi chú rồi hủy."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "受け取ったかどうかも確認してください。",
        reading: "うけとったかどうかもかくにんしてください。",
        vietnamese: "Nhớ xác nhận nhận tệp."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "各支店の回答を一覧にしてお届けします。",
        reading: "かくしてんのかいとうをいちらんにしておとどけします。",
        vietnamese: "Sẽ tổng hợp."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "次は同じことがないようにお願いします。",
        reading: "つぎはおなじことがないようにおねがいします。",
        vietnamese: "Đừng để lặp lại."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "今後は支店ごとに項目を照合してから送付いたします。",
        reading: "こんごはしてんごとにこうもくをしょうごうしてからそうふいたします。",
        vietnamese: "Sẽ rà từng nơi."
      }
    ],
    vocabulary: {
      項目欠落: {
        collocationJa: "項目欠落を検出する／項目欠落が判明する／項目欠落の有無を調べる",
        collocationVi: "phát hiện thiếu",
        exampleJa: "支店別に項目欠落の影響を調べた。",
        exampleVi: "rà chi nhánh"
      },
      差し替え版: {
        collocationJa: "差し替え版を送付する／差し替え版を添付する／差し替え版を受け取る",
        collocationVi: "gửi bản thay",
        exampleJa: "各支店に差し替え版を配布した。",
        exampleVi: "gửi chi nhánh"
      },
      是正措置: {
        collocationJa: "是正措置を講じる／是正措置を実施する／是正措置の効果を検証する",
        collocationVi: "khắc phục",
        exampleJa: "支店ごとに是正措置の進み具合を確認した。",
        exampleVi: "rà tiến độ"
      },
      再発防止: {
        collocationJa: "再発防止に努める／再発防止を徹底する／再発防止に向けた取り組み",
        collocationVi: "ngừa tái diễn",
        exampleJa: "再発防止の手順を全支店に広めた。",
        exampleVi: "phổ biến"
      },
      ご査収: {
        collocationJa: "ご査収ください／ご査収のほどお願いいたします／ご査収願います",
        collocationVi: "xin kiểm nhận",
        exampleJa: "支店別の資料を同封しましたので、ご査収願います。",
        exampleVi: "gửi từng nơi"
      },
      原因調査: {
        collocationJa: "原因調査を進める／原因調査に着手する／原因調査の結果を報告する",
        collocationVi: "tìm nguyên nhân",
        exampleJa: "各支店からの連絡で原因調査が進んだ。",
        exampleVi: "thêm tin"
      }
    },
    grammar: {
      "～ことが判明しました": {
        structureJa:
          "普通形＋ことが判明しました。名詞やナ形容詞の現在の肯定形には「である」を用いる。調査や照合を経て、それまで分からなかった事実が明らかになったことを改まって伝える。何を調べて分かったのかを先に述べると根拠が伝わる。欠落が確認できてもその原因まで確定したとは限らないため、原因が調査中なら別の文に分ける。顧客にはどの作業に影響するのか、続けて何をお願いしたいのかも明示する。",
        contrastJa:
          "支店への配布の際に一行抜けていたことが判明しました。（照合済み）／支店への配布の際に一行抜けた可能性があります。（確認中）",
        contrastVi: "đã rõ hay có thể",
        pitfallVi: "Chưa rõ dùng 可能性"
      },
      "～所存です": {
        structureJa:
          "話し手自身や自分の組織が行う動作の辞書形＋所存です。今後の対応について改まった決意を述べるときに使う。顧客に提出する報告書や正式なお詫びの結びに適している。相手が行う作業やすでに終わった措置には使わない。具体的な担当者、実施時期、確認方法を先に示したうえで決意を述べると、単なる意気込みで終わらない。日常的な連絡には「いたします」で十分な場合が多い。",
        contrastJa:
          "支店への配布では確認を徹底する所存です。（自社の決意）／支店への配布ではご確認をお願いいたします。（相手への依頼）",
        contrastVi: "quyết tâm hay nhờ",
        pitfallVi: "Không dùng cho việc của khách"
      }
    },
    productionTasks: [
      {
        promptJa:
          "代理店向けの資料に税率が抜けていました。事実と影響に触れてお詫びし、差し替え版の確認を依頼してください",
        promptVi: "Thay tài liệu",
        modelJa:
          "税率の記載が抜けていたことが判明しました。お見積もりに影響を及ぼし、深くお詫び申し上げます。添付の修正版をご査収ください。",
        modelVi: "thiếu thuế suất"
      },
      {
        promptJa:
          "各営業所に古い申込書が残っています。処分を依頼し、誤配布を防ぐ仕組みを述べてください",
        promptVi: "Thay tài liệu",
        modelJa:
          "旧版は破棄していただけますようお願いいたします。今後は配布前に版の確認を行い、再発防止に努めます。",
        modelVi: "hủy và kiểm"
      }
    ]
  },
  "j2-w06-checkpoint": {
    counterpart: {
      ja: "顧客の担当者",
      vi: "Đại diện khách hàng"
    },
    dialogue: [
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "報告書には作業の遅れも含まれていますか。",
        reading: "ほうこくしょにはさぎょうのおくれもふくまれていますか。",
        vietnamese: "Có ghi chậm trễ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、項目の欠落でご確認が遅れた点も記載しました。改めてお詫び申し上げます。",
        reading:
          "はい、こうもくのけつらくでごかくにんがおくれたてんもきさいしました。あらためておわびもうしあげます。",
        vietnamese: "Có. Xin lỗi lần nữa."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "正しい一覧表をもう一度、送ってください。",
        reading: "ただしいいちらんひょうをもういちど、おくってください。",
        vietnamese: "Gửi lại bảng đúng."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "報告書に最新版を添えましたので、ご査収をお願いいたします。",
        reading: "ほうこくしょにさいしんばんをそえましたので、ごさしゅうをおねがいいたします。",
        vietnamese: "Xin xem bản kèm."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "古い一覧表はすべて削除してあります。",
        reading: "ふるいいちらんひょうはすべてさくじょしてあります。",
        vietnamese: "Đã xóa hết bản cũ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "ご対応ありがとうございます。新しい一覧表で照合はできましたか。",
        reading:
          "ごたいおうありがとうございます。あたらしいいちらんひょうでしょうごうはできましたか。",
        vietnamese: "Bảng mới khớp chứ?"
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "はい。今後の確認は誰が担当しますか。",
        reading: "はい。こんごのかくにんはだれがたんとうしますか。",
        vietnamese: "Vâng. Sau ai rà?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "作成者とは別の社員が項目の数と内容を確認します。",
        reading: "さくせいしゃとはべつのしゃいんがこうもくのかずとないようをかくにんします。",
        vietnamese: "Người khác rà mục."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "その記録も次回はいただけますか。",
        reading: "そのきろくもじかいはいただけますか。",
        vietnamese: "Xin cả biên bản."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "次回から確認の記録を添えて納品する所存です。",
        reading: "じかいからかくにんのきろくをそえてのうひんするしょぞんです。",
        vietnamese: "Sẽ kèm biên bản."
      }
    ],
    vocabulary: {
      項目欠落: {
        collocationJa: "項目欠落を検出する／項目欠落が判明する／項目欠落の有無を調べる",
        collocationVi: "phát hiện thiếu",
        exampleJa: "項目欠落を見逃した理由を報告書にまとめた。",
        exampleVi: "báo lý do"
      },
      差し替え版: {
        collocationJa: "差し替え版を送付する／差し替え版を添付する／差し替え版を受け取る",
        collocationVi: "gửi bản thay",
        exampleJa: "差し替え版の受領時刻を記録した。",
        exampleVi: "ghi giờ nhận"
      },
      是正措置: {
        collocationJa: "是正措置を講じる／是正措置を実施する／是正措置の効果を検証する",
        collocationVi: "khắc phục",
        exampleJa: "是正措置の責任者を会議で決めた。",
        exampleVi: "chỉ định"
      },
      再発防止: {
        collocationJa: "再発防止に努める／再発防止を徹底する／再発防止に向けた取り組み",
        collocationVi: "ngừa tái diễn",
        exampleJa: "再発防止の効果を半年後に検証する。",
        exampleVi: "xét sau nửa năm"
      },
      ご査収: {
        collocationJa: "ご査収ください／ご査収のほどお願いいたします／ご査収願います",
        collocationVi: "xin kiểm nhận",
        exampleJa: "調査報告書をお送りいたしますので、ご査収ください。",
        exampleVi: "gửi báo cáo"
      },
      原因調査: {
        collocationJa: "原因調査を進める／原因調査に着手する／原因調査の結果を報告する",
        collocationVi: "tìm nguyên nhân",
        exampleJa: "原因調査の期限を先方に伝えた。",
        exampleVi: "hẹn hạn"
      }
    },
    grammar: {
      "～ことが判明しました": {
        structureJa:
          "普通形＋ことが判明しました。名詞やナ形容詞の現在の肯定形には「である」を用いる。調査や照合を経て、それまで分からなかった事実が明らかになったことを改まって伝える。何を調べて分かったのかを先に述べると根拠が伝わる。欠落が確認できてもその原因まで確定したとは限らないため、原因が調査中なら別の文に分ける。顧客にはどの作業に影響するのか、続けて何をお願いしたいのかも明示する。",
        contrastJa:
          "報告書の提出の際に一行抜けていたことが判明しました。（照合済み）／報告書の提出の際に一行抜けた可能性があります。（確認中）",
        contrastVi: "đã rõ hay có thể",
        pitfallVi: "Chưa rõ dùng 可能性"
      },
      "～所存です": {
        structureJa:
          "話し手自身や自分の組織が行う動作の辞書形＋所存です。今後の対応について改まった決意を述べるときに使う。顧客に提出する報告書や正式なお詫びの結びに適している。相手が行う作業やすでに終わった措置には使わない。具体的な担当者、実施時期、確認方法を先に示したうえで決意を述べると、単なる意気込みで終わらない。日常的な連絡には「いたします」で十分な場合が多い。",
        contrastJa:
          "報告書の提出では確認を徹底する所存です。（自社の決意）／報告書の提出ではご確認をお願いいたします。（相手への依頼）",
        contrastVi: "quyết tâm hay nhờ",
        pitfallVi: "Không dùng cho việc của khách"
      }
    },
    productionTasks: [
      {
        promptJa:
          "検査成績書に測定日がありませんでした。相手が検収を再開できるよう、確認結果と差し替えのお願いを伝えてください",
        promptVi: "Báo khắc phục",
        modelJa:
          "測定日が抜けていたことが判明しました。検収に影響を及ぼし申し訳ございません。添付の訂正版をご査収ください。",
        modelVi: "thiếu ngày đo"
      },
      {
        promptJa:
          "更新前の地図で配送先を誤りました。古い資料の扱いと自社で追加する確認作業を説明してください",
        promptVi: "Báo khắc phục",
        modelJa:
          "以前の地図は破棄していただけますようお願いいたします。弊社では配送前に地図の更新日を確認し、再発防止に努めます。",
        modelVi: "kiểm ngày bản đồ"
      }
    ]
  }
};
