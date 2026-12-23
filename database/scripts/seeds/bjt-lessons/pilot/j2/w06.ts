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
        reading: "けさのいちらんひょうにしょうひんばんごうがみあたりません。",
        vietnamese: "Bảng sáng nay không có mã hàng."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "納品データに項目欠落があることが判明しました。",
        reading: "のうひんデータにこうもくけつらくがあることがはんめいしました。",
        vietnamese: "Đã xác định dữ liệu giao thiếu mục."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "金額にも問題がありますか。",
        reading: "きんがくにももんだいがありますか。",
        vietnamese: "Số tiền có sao không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "金額は原本と一致しております。申し訳ございません。",
        reading: "きんがくはげんぽんといっちしております。もうしわけございません。",
        vietnamese: "Số tiền khớp bản gốc. Xin lỗi quý khách."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "どの行が対象でしょうか。",
        reading: "どのぎょうがたいしょうでしょうか。",
        vietnamese: "Dòng nào bị ảnh hưởng?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "商品番号の列がすべて抜けております。",
        reading: "しょうひんばんごうのれつがすべてぬけております。",
        vietnamese: "Cả cột mã hàng bị thiếu ạ."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "それでは照合ができません。",
        reading: "それではしょうごうができません。",
        vietnamese: "Vậy không đối chiếu được."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "いったん作業を止めていただけますか。",
        reading: "いったんさぎょうをとめていただけますか。",
        vietnamese: "Xin tạm dừng công việc được không ạ?"
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "修正に時間がかかりますか。",
        reading: "しゅうせいにじかんがかかりますか。",
        vietnamese: "Sửa có lâu không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "正午までに番号を入れた一覧表をお送りします。",
        reading: "しょうごまでにばんごうをいれたいちらんひょうをおおくりします。",
        vietnamese: "Trước trưa tôi gửi bảng có mã."
      }
    ],
    vocabulary: {
      項目欠落: {
        collocationJa: "項目欠落を検出する／項目欠落が判明する／項目欠落の有無を調べる",
        collocationVi: "thấy / lộ / xem có thiếu mục",
        exampleJa: "原本との照合で項目欠落が見つかった。",
        exampleVi: "so bản gốc"
      },
      差し替え版: {
        collocationJa: "差し替え版を送付する／差し替え版を添付する／差し替え版を受け取る",
        collocationVi: "gửi / đính kèm / nhận bản thay",
        exampleJa: "差し替え版に商品番号を追加した。",
        exampleVi: "thêm mã"
      },
      是正措置: {
        collocationJa: "是正措置を講じる／是正措置を実施する／是正措置の効果を検証する",
        collocationVi: "đề ra / làm / kiểm hiệu quả khắc phục",
        exampleJa: "欠けた列を戻す是正措置を講じた。",
        exampleVi: "khôi phục cột"
      },
      再発防止: {
        collocationJa: "再発防止に努める／再発防止を徹底する／再発防止に向けた取り組み",
        collocationVi: "gắng / triệt để / nỗ lực ngừa lặp",
        exampleJa: "再発防止のため項目の一覧を作った。",
        exampleVi: "lập danh mục"
      },
      ご査収: {
        collocationJa: "ご査収ください／ご査収のほどお願いいたします／ご査収願います",
        collocationVi: "xin / kính mong / mong kiểm nhận",
        exampleJa: "不足分の一覧をお送りしますので、ご査収ください。",
        exampleVi: "gửi danh sách"
      },
      原因調査: {
        collocationJa: "原因調査を進める／原因調査に着手する／原因調査の結果を報告する",
        collocationVi: "làm / bắt đầu / báo kết quả điều tra",
        exampleJa: "出力の記録から原因調査を始めた。",
        exampleVi: "rà nhật ký"
      }
    },
    grammar: {
      "～ことが判明しました": {
        structureJa:
          "普通形に「ことが判明しました」を付け、調べた結果、それまで知らなかった事実がはっきりしたと伝える。名詞とナ形容詞には「である」を入れ、「原因が設定の誤りであることが判明しました」とする。調べていない段階では使えない。何を照合して分かったのかを前に置くと、報告の信頼度が上がる。例：原本と照合した結果、番号の列が抜けていることが判明しました。",
        contrastJa:
          "項目が欠けていることが判明しました。（調べて確かめた）／項目が欠けているようです。（見た印象にとどまる）",
        contrastVi: "kiểm chứng / ấn tượng",
        pitfallVi: "Danh từ thêm である"
      },
      "～所存です": {
        structureJa:
          "動詞の辞書形に付け、これから行うことへの決意を改まって述べる。主に書き言葉で、報告書やお詫びの文の終わりに置く。電話の途中で「一覧表をお送りする所存です」と言うと、実行するのかどうかがかえって分かりにくい。急ぎの場面では「正午までにお送りします」と期限を言い切る。例：正確なデータをお届けできるよう、確認に努める所存です。",
        contrastJa:
          "今後は確認を徹底する所存です。（文書で決意を述べる）／正午までにお送りします。（すぐに行う約束）",
        contrastVi: "quyết tâm / lời hẹn",
        pitfallVi: "Việc gấp dùng ます"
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
        vietnamese: "Bên tôi đã rà xong một nửa rồi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "ご確認作業に影響を及ぼし、深くお詫び申し上げます。",
        reading: "ごかくにんさぎょうにえいきょうをおよぼし、ふかくおわびもうしあげます。",
        vietnamese: "Xin lỗi sâu sắc vì ảnh hưởng việc rà soát."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "最初からやり直す必要がありますか。",
        reading: "さいしょからやりなおすひつようがありますか。",
        vietnamese: "Phải làm lại từ đầu à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "いいえ、確認済みの金額はそのままお使いいただけます。",
        reading: "いいえ、かくにんずみのきんがくはそのままおつかいいただけます。",
        vietnamese: "Không, số tiền đã rà vẫn dùng được."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "行の順番は変わりませんね。",
        reading: "ぎょうのじゅんばんはかわりませんね。",
        vietnamese: "Thứ tự dòng không đổi chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、番号の列だけを追加します。",
        reading: "はい、ばんごうのれつだけをついかします。",
        vietnamese: "Vâng, chỉ thêm cột mã."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "作業の記録も残したいのです。",
        reading: "さぎょうのきろくものこしたいのです。",
        vietnamese: "Tôi muốn giữ cả ghi chú."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "記録を移す手順も一緒にお送りします。",
        reading: "きろくをうつすてじゅんもいっしょにおおくりします。",
        vietnamese: "Tôi gửi kèm cách chuyển ghi chú."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "それなら午後には再開できます。",
        reading: "それならごごにはさいかいできます。",
        vietnamese: "Vậy chiều làm tiếp được."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "お手数をおかけし、重ねてお詫び申し上げます。",
        reading: "おてすうをおかけし、かさねておわびもうしあげます。",
        vietnamese: "Một lần nữa xin lỗi đã làm phiền."
      }
    ],
    vocabulary: {
      項目欠落: {
        collocationJa: "項目欠落を検出する／項目欠落が判明する／項目欠落の有無を調べる",
        collocationVi: "thấy / lộ / xem có thiếu mục",
        exampleJa: "項目欠落で先方の作業が止まった。",
        exampleVi: "ngưng kiểm"
      },
      差し替え版: {
        collocationJa: "差し替え版を送付する／差し替え版を添付する／差し替え版を受け取る",
        collocationVi: "gửi / đính kèm / nhận bản thay",
        exampleJa: "差し替え版の到着を電話で確かめた。",
        exampleVi: "gọi xác nhận"
      },
      是正措置: {
        collocationJa: "是正措置を講じる／是正措置を実施する／是正措置の効果を検証する",
        collocationVi: "đề ra / làm / kiểm hiệu quả khắc phục",
        exampleJa: "顧客の負担を減らす是正措置を急いだ。",
        exampleVi: "giảm gánh nặng"
      },
      再発防止: {
        collocationJa: "再発防止に努める／再発防止を徹底する／再発防止に向けた取り組み",
        collocationVi: "gắng / triệt để / nỗ lực ngừa lặp",
        exampleJa: "再発防止への取り組みを顧客に説明した。",
        exampleVi: "giải thích"
      },
      ご査収: {
        collocationJa: "ご査収ください／ご査収のほどお願いいたします／ご査収願います",
        collocationVi: "xin / kính mong / mong kiểm nhận",
        exampleJa: "お詫びの文書を同封いたしましたので、ご査収ください。",
        exampleVi: "kèm thư xin lỗi"
      },
      原因調査: {
        collocationJa: "原因調査を進める／原因調査に着手する／原因調査の結果を報告する",
        collocationVi: "làm / bắt đầu / báo kết quả điều tra",
        exampleJa: "原因調査の途中で一度経過を報告した。",
        exampleVi: "báo giữa kỳ"
      }
    },
    grammar: {
      "～ことが判明しました": {
        structureJa:
          "会話や社内の連絡なら「分かりました」で十分である。「判明しました」は硬く、調査という手続きを経た印象を与えるので、お客様への正式な連絡に向く。ただし「お客様がご立腹であることが判明しました」のように、相手の気持ちには使わない。人の気持ちは調べて明らかにするものではないからである。例：確認済みの金額には影響がないことが判明しました。",
        contrastJa:
          "金額に誤りがないことが判明しました。（お客様への連絡）／金額は合っていると分かりました。（社内の会話）",
        contrastVi: "gửi khách / nội bộ",
        pitfallVi: "Không dùng cho cảm xúc"
      },
      "～所存です": {
        structureJa:
          "「つもりです」は個人の予定や気持ちを気軽に言う形で、お詫びの場では軽く響く。「所存です」は同じ意図を、責任のある立場から述べる。とはいえ、決意だけでは相手の手間は減らない。作業のやり直しがどこまで必要かを先に答え、その後で一度だけ使うと言葉が生きる。例：ご負担を最小限に抑えるよう、手順のご案内に努める所存です。",
        contrastJa:
          "ご負担を減らせるよう努める所存です。（改まった決意）／午後に電話するつもりです。（気軽な予定）",
        contrastVi: "trang trọng / thân mật",
        pitfallVi: "Xin lỗi tránh つもり"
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
        vietnamese: "Bảng mới gửi tới chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "修正版を添付いたしましたので、ご査収ください。",
        reading: "しゅうせいばんをてんぷいたしましたので、ごさしゅうください。",
        vietnamese: "Tôi đính kèm bản sửa, mong kiểm nhận."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "件名は何でしょうか。",
        reading: "けんめいはなんでしょうか。",
        vietnamese: "Tiêu đề thư là gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "商品一覧の差し替えと記載しました。",
        reading: "しょうひんいちらんのさしかえときさいしました。",
        vietnamese: "Thay thế danh sách hàng ạ."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "ファイルが二つありますね。",
        reading: "ファイルがふたつありますね。",
        vietnamese: "Có hai tệp nhỉ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一つは一覧表で、もう一つは変更点の一覧です。",
        reading: "ひとつはいちらんひょうで、もうひとつはへんこうてんのいちらんです。",
        vietnamese: "Một là bảng, một là danh sách thay đổi."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "先に見るのはどちらですか。",
        reading: "さきにみるのはどちらですか。",
        vietnamese: "Xem cái nào trước?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "変更点をご覧いただくと、追加した列がわかります。",
        reading: "へんこうてんをごらんいただくと、ついかしたれつがわかります。",
        vietnamese: "Xem chỗ thay đổi sẽ biết cột mới thêm."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "番号が入っているのを確認しました。",
        reading: "ばんごうがはいっているのをかくにんしました。",
        vietnamese: "Tôi đã thấy có mã rồi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "早速ご確認いただき、ありがとうございます。",
        reading: "さっそくごかくにんいただき、ありがとうございます。",
        vietnamese: "Cảm ơn đã kiểm tra ngay ạ."
      }
    ],
    vocabulary: {
      項目欠落: {
        collocationJa: "項目欠落を検出する／項目欠落が判明する／項目欠落の有無を調べる",
        collocationVi: "thấy / lộ / xem có thiếu mục",
        exampleJa: "修正後に項目欠落の有無を調べた。",
        exampleVi: "kiểm lại"
      },
      差し替え版: {
        collocationJa: "差し替え版を送付する／差し替え版を添付する／差し替え版を受け取る",
        collocationVi: "gửi / đính kèm / nhận bản thay",
        exampleJa: "件名に差し替え版と記した。",
        exampleVi: "ghi tiêu đề"
      },
      是正措置: {
        collocationJa: "是正措置を講じる／是正措置を実施する／是正措置の効果を検証する",
        collocationVi: "đề ra / làm / kiểm hiệu quả khắc phục",
        exampleJa: "是正措置の結果を添付した。",
        exampleVi: "đính kết quả"
      },
      再発防止: {
        collocationJa: "再発防止に努める／再発防止を徹底する／再発防止に向けた取り組み",
        collocationVi: "gắng / triệt để / nỗ lực ngừa lặp",
        exampleJa: "送付前の確認が再発防止につながる。",
        exampleVi: "kiểm trước gửi"
      },
      ご査収: {
        collocationJa: "ご査収ください／ご査収のほどお願いいたします／ご査収願います",
        collocationVi: "xin / kính mong / mong kiểm nhận",
        exampleJa: "訂正後の表を添付しましたので、ご査収願います。",
        exampleVi: "gửi bảng sửa"
      },
      原因調査: {
        collocationJa: "原因調査を進める／原因調査に着手する／原因調査の結果を報告する",
        collocationVi: "làm / bắt đầu / báo kết quả điều tra",
        exampleJa: "修正と原因調査を別の班が担当した。",
        exampleVi: "tách nhóm"
      }
    },
    grammar: {
      "～ことが判明しました": {
        structureJa:
          "「明らかになりました」もほぼ同じ意味だが、多くの人に関わる大きな事実が世の中に知られるときによく使う。「判明しました」は、番号や原因のように答えが一つに決まるものに合う。修正版を送るメールでは、抜けていた列や件数を具体的に書き、「判明しました」で締めると要点がはっきりする。例：抜けていたのは商品番号の一列だけであることが判明しました。",
        contrastJa:
          "抜けていた列は一つであることが判明しました。（答えが定まる）／業界全体の課題が明らかになりました。（広く知られる）",
        contrastVi: "đáp án / vấn đề lớn",
        pitfallVi: "Nêu số cụ thể trước"
      },
      "～所存です": {
        structureJa:
          "毎日の連絡では「いたします」で足りる。「修正版を添付する所存です」はおかしい。添付は決意ではなく、もう済んだか、すぐ終わる作業だからである。時間をかけて続ける努力や、改善への姿勢に対してだけ使うと覚えておく。ファイルを送るメールなら、結びに一度あれば十分である。例：今後は変更点の一覧を必ず添え、分かりやすいご案内を心がける所存です。",
        contrastJa:
          "修正版を添付いたします。（すぐ終わる作業）／品質の向上に取り組む所存です。（続けていく努力）",
        contrastVi: "thao tác / nỗ lực dài",
        pitfallVi: "Không nói 添付する所存"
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
        vietnamese: "Có giữ bảng lưu sáng nay không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "旧版は破棄していただけますようお願いいたします。",
        reading: "きゅうはんははきしていただけますようおねがいいたします。",
        vietnamese: "Xin hủy giúp bản cũ ạ."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "確認の記録を移してからでもいいですか。",
        reading: "かくにんのきろくをうつしてからでもいいですか。",
        vietnamese: "Chuyển ghi chú xong rồi hủy nhé?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "もちろんです。移した後で古い一覧表を削除してください。",
        reading: "もちろんです。うつしたあとでふるいいちらんひょうをさくじょしてください。",
        vietnamese: "Tất nhiên. Chuyển xong hãy xóa bảng cũ."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "紙に出したものもあります。",
        reading: "かみにだしたものもあります。",
        vietnamese: "Có cả bản in giấy."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "そちらも社内の手順に従って破棄をお願いします。",
        reading: "そちらもしゃないのてじゅんにしたがってはきをおねがいします。",
        vietnamese: "Bản đó cũng xin hủy theo quy định công ty."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "新しい一覧表を見分ける方法はありますか。",
        reading: "あたらしいいちらんひょうをみわけるほうほうはありますか。",
        vietnamese: "Làm sao nhận ra bảng mới?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "ファイルの名前の最後に修正版と入っています。",
        reading: "ファイルのなまえのさいごにしゅうせいばんとはいっています。",
        vietnamese: "Cuối tên tệp có ghi bản sửa."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "それを確認してから入れ替えます。",
        reading: "それをかくにんしてからいれかえます。",
        vietnamese: "Tôi xem chỗ đó rồi mới thay."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "お手数ですが、どうぞよろしくお願いいたします。",
        reading: "おてすうですが、どうぞよろしくおねがいいたします。",
        vietnamese: "Phiền quý khách, xin cảm ơn ạ."
      }
    ],
    vocabulary: {
      項目欠落: {
        collocationJa: "項目欠落を検出する／項目欠落が判明する／項目欠落の有無を調べる",
        collocationVi: "thấy / lộ / xem có thiếu mục",
        exampleJa: "旧版には二か所の項目欠落がある。",
        exampleVi: "thiếu hai chỗ"
      },
      差し替え版: {
        collocationJa: "差し替え版を送付する／差し替え版を添付する／差し替え版を受け取る",
        collocationVi: "gửi / đính kèm / nhận bản thay",
        exampleJa: "差し替え版以外は開けない設定にした。",
        exampleVi: "khóa bản cũ"
      },
      是正措置: {
        collocationJa: "是正措置を講じる／是正措置を実施する／是正措置の効果を検証する",
        collocationVi: "đề ra / làm / kiểm hiệu quả khắc phục",
        exampleJa: "旧版を回収する是正措置が必要だ。",
        exampleVi: "thu bản cũ"
      },
      再発防止: {
        collocationJa: "再発防止に努める／再発防止を徹底する／再発防止に向けた取り組み",
        collocationVi: "gắng / triệt để / nỗ lực ngừa lặp",
        exampleJa: "再発防止には古い版の管理も欠かせない。",
        exampleVi: "quản lý bản cũ"
      },
      ご査収: {
        collocationJa: "ご査収ください／ご査収のほどお願いいたします／ご査収願います",
        collocationVi: "xin / kính mong / mong kiểm nhận",
        exampleJa: "最新版の手順書をお送りしますので、ご査収ください。",
        exampleVi: "gửi hướng dẫn"
      },
      原因調査: {
        collocationJa: "原因調査を進める／原因調査に着手する／原因調査の結果を報告する",
        collocationVi: "làm / bắt đầu / báo kết quả điều tra",
        exampleJa: "原因調査には旧版の控えを使った。",
        exampleVi: "dùng bản lưu"
      }
    },
    grammar: {
      "～ことが判明しました": {
        structureJa:
          "自分で正しいことを確かめたときは「確認しました」を使う。「判明しました」は、予想していなかった事実が出てきたときの言葉である。「旧版が残っていないことを確認しました」は点検の報告、「旧版が残っていることが判明しました」は問題の報告になる。どちらを選ぶかで、相手の受け止め方が変わる。例：一部の支店に旧版が残っていることが判明しました。",
        contrastJa:
          "旧版が残っていることが判明しました。（予想外の問題）／旧版を削除したことを確認しました。（予定どおりの点検）",
        contrastVi: "phát hiện lỗi / đã kiểm",
        pitfallVi: "Kiểm đúng: 確認しました"
      },
      "～所存です": {
        structureJa:
          "主語は自分や自分の会社に限る。お客様に旧版の破棄をお願いする場面で「破棄していただく所存です」と言うと、相手の行動を勝手に決めたことになり、失礼である。相手への依頼は「お願いいたします」、自分たちの決意は「所存です」と、文を二つに分けて書く。例：古い一覧表が混ざることのないよう、ファイル名の付け方を統一する所存です。",
        contrastJa:
          "旧版の破棄をお願いいたします。（相手への依頼）／混同を防ぐ工夫を続ける所存です。（自社の決意）",
        contrastVi: "nhờ khách / mình quyết",
        pitfallVi: "Chủ ngữ là phía mình"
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
        vietnamese: "Đã rõ nguyên nhân chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "出力の設定を変えた際に、番号の項目が外れていました。",
        reading: "しゅつりょくのせっていをかえたさいに、ばんごうのこうもくがはずれていました。",
        vietnamese: "Khi đổi cài đặt xuất, mục mã bị bỏ ra."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "出力の後で確認しなかったのですか。",
        reading: "しゅつりょくのあとでかくにんしなかったのですか。",
        vietnamese: "Xuất xong không kiểm à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "件数だけを確認し、列の数を見ておりませんでした。",
        reading: "けんすうだけをかくにんし、れつのかずをみておりませんでした。",
        vietnamese: "Chỉ đếm số bản ghi, không xem số cột."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "今後はどう防ぐのですか。",
        reading: "こんごはどうふせぐのですか。",
        vietnamese: "Từ nay phòng thế nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "確認工程を追加し、再発防止に努めます。",
        reading: "かくにんこうていをついかし、さいはつぼうしにつとめます。",
        vietnamese: "Thêm bước kiểm để tránh tái diễn."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "具体的に何と比べますか。",
        reading: "ぐたいてきになにとくらべますか。",
        vietnamese: "Cụ thể so với gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "原本と出力後の一覧表で、項目の名前と数を照合します。",
        reading:
          "げんぽんとしゅつりょくごのいちらんひょうで、こうもくのなまえとかずをしょうごうします。",
        vietnamese: "So tên và số mục giữa bản gốc và bản xuất."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "いつから実施しますか。",
        reading: "いつからじっししますか。",
        vietnamese: "Làm từ khi nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "次の納品から別の担当者が確認する予定です。",
        reading: "つぎののうひんからべつのたんとうしゃがかくにんするよていです。",
        vietnamese: "Từ đợt giao tới, do người khác kiểm."
      }
    ],
    vocabulary: {
      項目欠落: {
        collocationJa: "項目欠落を検出する／項目欠落が判明する／項目欠落の有無を調べる",
        collocationVi: "thấy / lộ / xem có thiếu mục",
        exampleJa: "自動で項目欠落を検出できるようにした。",
        exampleVi: "tự phát hiện"
      },
      差し替え版: {
        collocationJa: "差し替え版を送付する／差し替え版を添付する／差し替え版を受け取る",
        collocationVi: "gửi / đính kèm / nhận bản thay",
        exampleJa: "差し替え版も二人で確認した。",
        exampleVi: "hai người rà"
      },
      是正措置: {
        collocationJa: "是正措置を講じる／是正措置を実施する／是正措置の効果を検証する",
        collocationVi: "đề ra / làm / kiểm hiệu quả khắc phục",
        exampleJa: "是正措置の効果を翌月に測定した。",
        exampleVi: "đo hiệu quả"
      },
      再発防止: {
        collocationJa: "再発防止に努める／再発防止を徹底する／再発防止に向けた取り組み",
        collocationVi: "gắng / triệt để / nỗ lực ngừa lặp",
        exampleJa: "照合の自動化で再発防止を図った。",
        exampleVi: "tự động hóa"
      },
      ご査収: {
        collocationJa: "ご査収ください／ご査収のほどお願いいたします／ご査収願います",
        collocationVi: "xin / kính mong / mong kiểm nhận",
        exampleJa: "確認表を添付いたしますので、ご査収ください。",
        exampleVi: "gửi phiếu kiểm"
      },
      原因調査: {
        collocationJa: "原因調査を進める／原因調査に着手する／原因調査の結果を報告する",
        collocationVi: "làm / bắt đầu / báo kết quả điều tra",
        exampleJa: "原因調査の結果を確認表に反映した。",
        exampleVi: "sửa phiếu"
      }
    },
    grammar: {
      "～ことが判明しました": {
        structureJa:
          "原因を示すときは「原因は〜であることが判明しました」とする。現象と原因を一つの文に詰め込むと、どこまで確かめたのかがぼやける。まず「列が抜けていました」と現象を述べ、次の文で原因を「判明しました」と言えば、二段階で納得してもらえる。推測の段階では「と考えられます」に変える。例：原因は、出力の設定を変えたときの確認不足であることが判明しました。",
        contrastJa:
          "原因は設定の変更であることが判明しました。（確かめた）／原因は設定の変更と考えられます。（まだ推測である）",
        contrastVi: "đã rõ / suy đoán",
        pitfallVi: "Còn đoán: と考えられます"
      },
      "～所存です": {
        structureJa:
          "「努める所存です」「徹底する所存です」「取り組む所存です」のように、努力を表す動詞とよく組み合わせる。「確認する所存です」だけでは弱いので、何をいつから行うかを先に書く。再発防止の文では、対策は「追加します」と言い切り、その後の姿勢を「所存です」で述べると説得力が出る。例：次回の納品から項目の照合を行い、再発防止に努める所存です。",
        contrastJa:
          "確認の工程を追加します。（具体的な対策）／再発防止に努める所存です。（対策を支える姿勢）",
        contrastVi: "biện pháp / thái độ",
        pitfallVi: "Nêu biện pháp trước"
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
        vietnamese: "Chi nhánh khác cũng nhận bảng y vậy."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese:
          "全支店の一覧表で番号の列が抜けていることが判明しました。本当に申し訳ございません。",
        reading:
          "ぜんしてんのいちらんひょうでばんごうのれつがぬけていることがはんめいしました。ほんとうにもうしわけございません。",
        vietnamese: "Đã rõ bảng mọi chi nhánh đều thiếu cột mã. Rất xin lỗi ạ."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "差し替えは本社でまとめますか。",
        reading: "さしかえはほんしゃでまとめますか。",
        vietnamese: "Trụ sở gom lại để thay à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "弊社から各支店に直接、修正版を送ります。",
        reading: "へいしゃからかくしてんにちょくせつ、しゅうせいばんをおくります。",
        vietnamese: "Chúng tôi gửi thẳng bản sửa tới từng nơi."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "確認中の支店には何と伝えますか。",
        reading: "かくにんちゅうのしてんにはなんとつたえますか。",
        vietnamese: "Nơi đang rà dở thì nhắn sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "記録を移した後で旧版を破棄するようお願いします。",
        reading: "きろくをうつしたあとできゅうはんをはきするようおねがいします。",
        vietnamese: "Nhờ chuyển ghi chú xong thì hủy bản cũ."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "受け取ったかどうかも確認してください。",
        reading: "うけとったかどうかもかくにんしてください。",
        vietnamese: "Xác nhận cả việc đã nhận nhé."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "各支店の回答を一覧にしてお届けします。",
        reading: "かくしてんのかいとうをいちらんにしておとどけします。",
        vietnamese: "Tôi lập bảng trả lời của từng nơi."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "次は同じことがないようにお願いします。",
        reading: "つぎはおなじことがないようにおねがいします。",
        vietnamese: "Lần sau đừng để vậy nữa."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "今後は支店ごとに項目を照合してから送付いたします。",
        reading: "こんごはしてんごとにこうもくをしょうごうしてからそうふいたします。",
        vietnamese: "Từ nay đối chiếu mục cho từng nơi rồi mới gửi."
      }
    ],
    vocabulary: {
      項目欠落: {
        collocationJa: "項目欠落を検出する／項目欠落が判明する／項目欠落の有無を調べる",
        collocationVi: "thấy / lộ / xem có thiếu mục",
        exampleJa: "支店別に項目欠落の影響を調べた。",
        exampleVi: "rà chi nhánh"
      },
      差し替え版: {
        collocationJa: "差し替え版を送付する／差し替え版を添付する／差し替え版を受け取る",
        collocationVi: "gửi / đính kèm / nhận bản thay",
        exampleJa: "各支店に差し替え版を配布した。",
        exampleVi: "gửi chi nhánh"
      },
      是正措置: {
        collocationJa: "是正措置を講じる／是正措置を実施する／是正措置の効果を検証する",
        collocationVi: "đề ra / làm / kiểm hiệu quả khắc phục",
        exampleJa: "支店ごとに是正措置の進み具合を確認した。",
        exampleVi: "rà tiến độ"
      },
      再発防止: {
        collocationJa: "再発防止に努める／再発防止を徹底する／再発防止に向けた取り組み",
        collocationVi: "gắng / triệt để / nỗ lực ngừa lặp",
        exampleJa: "再発防止の手順を全支店に広めた。",
        exampleVi: "phổ biến"
      },
      ご査収: {
        collocationJa: "ご査収ください／ご査収のほどお願いいたします／ご査収願います",
        collocationVi: "xin / kính mong / mong kiểm nhận",
        exampleJa: "支店別の資料を同封しましたので、ご査収願います。",
        exampleVi: "gửi từng nơi"
      },
      原因調査: {
        collocationJa: "原因調査を進める／原因調査に着手する／原因調査の結果を報告する",
        collocationVi: "làm / bắt đầu / báo kết quả điều tra",
        exampleJa: "各支店からの連絡で原因調査が進んだ。",
        exampleVi: "thêm tin"
      }
    },
    grammar: {
      "～ことが判明しました": {
        structureJa:
          "調べる範囲が広がって新しい事実が出たときは、「さらに」「新たに」を添えて前の報告とつなぐ。「新たに、全支店で同じ欠落があることが判明しました」と言えば、前回の報告が間違いだったのではなく、続きだと分かる。小出しに報告すると不信感を招くため、調べた範囲も一緒に示す。例：全支店を調べた結果、同じ欠落が六か所にあることが判明しました。",
        contrastJa:
          "新たに、ほかの支店の欠落も判明しました。（調査が広がった）／前回の報告に誤りがありました。（報告を訂正する）",
        contrastVi: "tìm thêm / đính chính",
        pitfallVi: "Nêu cả phạm vi đã tra"
      },
      "～所存です": {
        structureJa:
          "会社全体の決意は「弊社一同、〜所存です」と主語を広げる。担当者一人の反省ではなく、組織として取り組むことを示せる。ただし、支店ごとの問い合わせに答える人が決まっていなければ、言葉だけになってしまう。「窓口は私が務めます」のように、責任者を一文加えておく。例：弊社一同、支店ごとの確認を徹底する所存です。",
        contrastJa:
          "弊社一同、改善に取り組む所存です。（会社としての決意）／支店への連絡は私が担当いたします。（担当者を示す）",
        contrastVi: "cả công ty / một người",
        pitfallVi: "一同 là toàn thể"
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
        vietnamese: "Báo cáo có nêu việc bị chậm chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、項目の欠落でご確認が遅れた点も記載しました。改めてお詫び申し上げます。",
        reading:
          "はい、こうもくのけつらくでごかくにんがおくれたてんもきさいしました。あらためておわびもうしあげます。",
        vietnamese: "Có, đã ghi việc thiếu mục làm quý khách rà chậm. Xin lỗi lần nữa ạ."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "正しい一覧表をもう一度、送ってください。",
        reading: "ただしいいちらんひょうをもういちど、おくってください。",
        vietnamese: "Gửi lại bảng đúng cho tôi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "報告書に最新版を添えましたので、ご査収をお願いいたします。",
        reading: "ほうこくしょにさいしんばんをそえましたので、ごさしゅうをおねがいいたします。",
        vietnamese: "Bản mới nhất kèm trong báo cáo, mong kiểm nhận."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "古い一覧表はすべて削除してあります。",
        reading: "ふるいいちらんひょうはすべてさくじょしてあります。",
        vietnamese: "Bảng cũ đã xóa hết rồi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "ご対応ありがとうございます。新しい一覧表で照合はできましたか。",
        reading:
          "ごたいおうありがとうございます。あたらしいいちらんひょうでしょうごうはできましたか。",
        vietnamese: "Cảm ơn ạ. Bảng mới đối chiếu được chưa?"
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "はい。今後の確認は誰が担当しますか。",
        reading: "はい。こんごのかくにんはだれがたんとうしますか。",
        vietnamese: "Được. Từ nay ai kiểm tra?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "作成者とは別の社員が項目の数と内容を確認します。",
        reading: "さくせいしゃとはべつのしゃいんがこうもくのかずとないようをかくにんします。",
        vietnamese: "Người khác người lập sẽ kiểm số mục và nội dung."
      },
      {
        speakerJa: "顧客の担当者",
        speakerVi: "Đại diện khách hàng",
        voice: "female",
        japanese: "その記録も次回はいただけますか。",
        reading: "そのきろくもじかいはいただけますか。",
        vietnamese: "Lần sau cho tôi cả biên bản nhé?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "次回から確認の記録を添えて納品する所存です。",
        reading: "じかいからかくにんのきろくをそえてのうひんするしょぞんです。",
        vietnamese: "Từ lần tới xin giao kèm biên bản kiểm tra."
      }
    ],
    vocabulary: {
      項目欠落: {
        collocationJa: "項目欠落を検出する／項目欠落が判明する／項目欠落の有無を調べる",
        collocationVi: "thấy / lộ / xem có thiếu mục",
        exampleJa: "項目欠落を見逃した理由を報告書にまとめた。",
        exampleVi: "báo lý do"
      },
      差し替え版: {
        collocationJa: "差し替え版を送付する／差し替え版を添付する／差し替え版を受け取る",
        collocationVi: "gửi / đính kèm / nhận bản thay",
        exampleJa: "差し替え版の受領時刻を記録した。",
        exampleVi: "ghi giờ nhận"
      },
      是正措置: {
        collocationJa: "是正措置を講じる／是正措置を実施する／是正措置の効果を検証する",
        collocationVi: "đề ra / làm / kiểm hiệu quả khắc phục",
        exampleJa: "是正措置の責任者を会議で決めた。",
        exampleVi: "chỉ định"
      },
      再発防止: {
        collocationJa: "再発防止に努める／再発防止を徹底する／再発防止に向けた取り組み",
        collocationVi: "gắng / triệt để / nỗ lực ngừa lặp",
        exampleJa: "再発防止の効果を半年後に検証する。",
        exampleVi: "xét sau nửa năm"
      },
      ご査収: {
        collocationJa: "ご査収ください／ご査収のほどお願いいたします／ご査収願います",
        collocationVi: "xin / kính mong / mong kiểm nhận",
        exampleJa: "調査報告書をお送りいたしますので、ご査収ください。",
        exampleVi: "gửi báo cáo"
      },
      原因調査: {
        collocationJa: "原因調査を進める／原因調査に着手する／原因調査の結果を報告する",
        collocationVi: "làm / bắt đầu / báo kết quả điều tra",
        exampleJa: "原因調査の期限を先方に伝えた。",
        exampleVi: "hẹn hạn"
      }
    },
    grammar: {
      "～ことが判明しました": {
        structureJa:
          "まだ分からないことは「判明しておりません」、分かったらすぐ動くことは「判明し次第」と言う。報告書では、判明したことと判明していないことを並べて書くと、隠している印象を与えない。「判明し次第」の後ろには「ご連絡いたします」のような自分の行動だけを置き、相手への依頼は続けない。例：ご確認の遅れは、項目の欠落が原因であることが判明しました。",
        contrastJa:
          "影響した範囲が判明しました。（報告できる）／影響した範囲は、判明し次第ご連絡します。（これから知らせる）",
        contrastVi: "đã rõ / rõ sẽ báo",
        pitfallVi: "Sau 次第 là việc của mình"
      },
      "～所存です": {
        structureJa:
          "さらに丁寧にしたいときは「所存でございます」とする。報告書の最後の一文に置くと、全体を引き締められる。何度も繰り返すと形だけの言葉に見えるので、一つの文書で一回が目安になる。具体的な約束を先に書き、「所存です」はその約束を守るという意思表示に使う。例：毎回の確認記録を保管し、いつでもお見せできるようにする所存でございます。",
        contrastJa:
          "記録を添えて納品する所存です。（標準の丁寧さ）／記録を添えて納品する所存でございます。（報告書の結び）",
        contrastVi: "lịch sự / rất trang trọng",
        pitfallVi: "Mỗi văn bản một lần"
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
