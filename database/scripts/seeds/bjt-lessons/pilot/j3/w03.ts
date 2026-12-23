import type { PilotLesson } from "../index.js";

export const J3_W03: Readonly<Record<string, PilotLesson>> = {
  "j3-w03-l01": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "今月の売上はもう出ましたか。",
        reading: "こんげつのうりあげはもうでましたか。",
        vietnamese: "Có doanh số tháng này chưa?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "二店舗を除いて集計済みです。",
        reading: "にてんぽをのぞいてしゅうけいずみです。",
        vietnamese: "Đã tổng hợp trừ hai cửa hàng."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "どことどこが残っていますか。",
        reading: "どことどこがのこっていますか。",
        vietnamese: "Còn nơi nào?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "大阪と京都から、まだデータが届いていません。",
        reading: "おおさかときょうとから、まだデータがとどいていません。",
        vietnamese: "Osaka và Kyoto chưa gửi."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "メールは確認しましたか。",
        reading: "メールはかくにんしましたか。",
        vietnamese: "Kiểm tra thư chưa?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。大阪からは電話もありました。",
        reading: "はい。おおさかからはでんわもありました。",
        vietnamese: "Rồi ạ. Osaka còn gọi."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "何か問題でもあったんですか。",
        reading: "なにかもんだいでもあったんですか。",
        vietnamese: "Có vấn đề gì à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "返品の数を確認しているそうです。",
        reading: "へんぴんのかずをかくにんしているそうです。",
        vietnamese: "Họ đang kiểm hàng trả."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "京都にも事情を聞いてください。",
        reading: "きょうとにもじじょうをきいてください。",
        vietnamese: "Hỏi cả Kyoto nhé."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい、会議のあとですぐに電話します。",
        reading: "はい、かいぎのあとですぐにでんわします。",
        vietnamese: "Họp xong tôi gọi ngay."
      }
    ],
    vocabulary: {
      集計: {
        collocationJa: "売上の集計",
        collocationVi: "tổng hợp doanh số",
        exampleJa: "売上の集計には、返品を引いた後の金額を使います。",
        exampleVi: "Trừ hàng trả."
      },
      未提出: {
        collocationJa: "未提出の店舗",
        collocationVi: "nơi chưa nộp",
        exampleJa: "未提出の店舗を地図の上で色分けしました。",
        exampleVi: "Đánh dấu bản đồ."
      },
      確定値: {
        collocationJa: "確定値を使う",
        collocationVi: "dùng số chốt",
        exampleJa: "月末の報告には経理が承認した確定値を使います。",
        exampleVi: "Dùng số đã duyệt."
      },
      暫定値: {
        collocationJa: "暫定値を示す",
        collocationVi: "nêu số tạm",
        exampleJa: "暫定値を示すときは対象の店舗名も添えます。",
        exampleVi: "Ghi cả tên tiệm."
      },
      見通し: {
        collocationJa: "今後の見通し",
        collocationVi: "triển vọng",
        exampleJa: "残りの伝票を数えて今後の見通しを立てます。",
        exampleVi: "Đếm phiếu để dự tính."
      },
      変動: {
        collocationJa: "売上の変動",
        collocationVi: "biến động doanh số",
        exampleJa: "新店を除くと売上の変動は小さくなります。",
        exampleVi: "Bỏ tiệm mới, ít biến động."
      }
    },
    grammar: {
      "～を除いて": {
        structureJa:
          "例外となる名詞＋を除いて＋残りの範囲についての説明。報告の最初に例外を示すと、後に続く数字がどこまでを表すか相手に伝わります。店の名前を挙げると、どこに連絡すればよいかも分かります。",
        contrastJa:
          "大阪と京都を除いて売上を集計しました。／大阪と京都を含めて売上を集計しました。前者では「大阪と京都」は対象の外にあり、後者では対象の中にあります。",
        contrastVi: "Trừ và gồm hai nơi.",
        pitfallVi: "を đi sau nơi bị loại."
      },
      "～見込みです": {
        structureJa:
          "動詞の普通形＋見込みです。連絡を受けた時刻やこれまでの作業量など、予測の根拠を添えます。前提が変わったら、いつ判断し直すかも知らせましょう。店長が会議の後で電話すると言っています。",
        contrastJa:
          "午前中に京都から連絡が来る見込みです。／午前中に京都から連絡が来るかもしれません。前者は今ある情報から判断した予測で、後者は可能性の一つを挙げる言い方です。",
        contrastVi: "Chờ tin từ Kyoto.",
        pitfallVi: "見込み không phải lời hứa."
      }
    },
    productionTasks: [
      {
        promptJa:
          "全社員の交通費を確認しています。出張中の三人だけは領収書が手元にありません。課長が全員の確認が終わったと思わないように、例外を先に述べてから進んだところを報告してください。",
        promptVi: "Báo thiếu ba người.",
        modelJa:
          "出張中の三人を除いて、交通費の確認は済んでおります。三人の分は戻り次第確認します。",
        modelVi: "Còn ba người đi công tác."
      },
      {
        promptJa:
          "倉庫で商品の数を調べました。冷凍品は担当が違うため、今回の作業には含まれません。倉庫全体が終わったか聞かれたら、何を数えたかが伝わるように答えてください。",
        promptVi: "Báo phạm vi kiểm kho.",
        modelJa: "冷凍品を除いて、商品の数はすべて確認しました。冷凍品は別の担当者が確認します。",
        modelVi: "Trừ hàng đông lạnh do người khác kiểm."
      }
    ]
  },
  "j3-w03-l02": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "集計の作業はどこまで進みましたか。",
        reading: "しゅうけいのさぎょうはどこまですすみましたか。",
        vietnamese: "Tổng hợp đến đâu rồi?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "現時点の進捗は八十五％です。",
        reading: "げんじてんのしんちょくははちじゅうごパーセントです。",
        vietnamese: "Hiện xong 85%."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "それは店舗の割合ですか。",
        reading: "それはてんぽのわりあいですか。",
        vietnamese: "Tỷ lệ cửa hàng à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "いいえ、作業がどこまで進んだかを示しています。",
        reading: "いいえ、さぎょうがどこまですすんだかをしめしています。",
        vietnamese: "Không, tính trên toàn bộ công việc."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "最後の確認も入っていますか。",
        reading: "さいごのかくにんもはいっていますか。",
        vietnamese: "Kể cả kiểm tra cuối?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。確認まで終われば全部です。",
        reading: "はい。かくにんまでおわればぜんぶです。",
        vietnamese: "Vâng, kiểm xong mới tính đủ."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "では、残りの作業を教えてください。",
        reading: "では、のこりのさぎょうをおしえてください。",
        vietnamese: "Vậy còn những việc gì?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "大阪と京都の入力と、合計の確認です。",
        reading: "おおさかときょうとのにゅうりょくと、ごうけいのかくにんです。",
        vietnamese: "Nhập số hai nơi và kiểm tổng."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "入力はだれが担当しますか。",
        reading: "にゅうりょくはだれがたんとうしますか。",
        vietnamese: "Ai nhập số?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "私が入力して、佐藤さんに確認をお願いします。",
        reading: "わたしがにゅうりょくして、さとうさんにかくにんをおねがいします。",
        vietnamese: "Tôi nhập, nhờ Sato kiểm."
      }
    ],
    vocabulary: {
      集計: {
        collocationJa: "集計の進捗",
        collocationVi: "tiến độ tổng hợp",
        exampleJa: "集計の進捗を一時間ごとに記録しています。",
        exampleVi: "Ghi mỗi giờ."
      },
      未提出: {
        collocationJa: "未提出の割合",
        collocationVi: "tỷ lệ chưa nộp",
        exampleJa: "支店ごとに未提出の割合を比べてみましょう。",
        exampleVi: "So theo chi nhánh."
      },
      確定値: {
        collocationJa: "確定値に直す",
        collocationVi: "đổi sang số chốt",
        exampleJa: "検査が終わった項目から順に確定値に直します。",
        exampleVi: "Kiểm đến đâu sửa đến đó."
      },
      暫定値: {
        collocationJa: "暫定値で計算する",
        collocationVi: "tính tạm",
        exampleJa: "回答率は昨夜の暫定値で計算してあります。",
        exampleVi: "Theo số tối qua."
      },
      見通し: {
        collocationJa: "終了の見通し",
        collocationVi: "dự kiến xong",
        exampleJa: "作業の速度が分かり、終了の見通しが立ちました。",
        exampleVi: "Dựa vào tốc độ."
      },
      変動: {
        collocationJa: "変動の幅",
        collocationVi: "biên độ",
        exampleJa: "日による注文数の変動の幅を調べました。",
        exampleVi: "Xem dao động đơn hàng."
      }
    },
    grammar: {
      "～を除いて": {
        structureJa:
          "例外となる名詞＋を除いて＋残りの範囲についての説明。報告の最初に例外を示すと、後に続く数字がどこまでを表すか相手に伝わります。処理が終わった割合を示す場合、どんな状態の伝票を数えたかも伝えましょう。",
        contrastJa:
          "確認中の伝票を除いて処理が終わりました。／確認中の伝票を含めて処理が終わりました。前者では「確認中の伝票」は対象の外にあり、後者では対象の中にあります。",
        contrastVi: "Trừ và gồm phiếu đang kiểm.",
        pitfallVi: "Đừng bỏ を sau 伝票."
      },
      "～見込みです": {
        structureJa:
          "動詞の普通形＋見込みです。連絡を受けた時刻やこれまでの作業量など、予測の根拠を添えます。前提が変わったら、いつ判断し直すかも知らせましょう。一時間に処理できる件数から、残りの時間にできる量を計算しました。",
        contrastJa:
          "午後には進捗が九割に達する見込みです。／午後には進捗が九割に達するかもしれません。前者は今ある情報から判断した予測で、後者は可能性の一つを挙げる言い方です。",
        contrastVi: "Dự kiến chiều đạt 90%.",
        pitfallVi: "Dùng 達する, bỏ ます."
      }
    },
    productionTasks: [
      {
        promptJa:
          "研修の申し込みが定員百人に対して八十人になりました。受付はまだ続いています。最終的な参加率と誤解されないよう、何に対する割合かと、いつの時点の数字かを明らかにしてください。",
        promptVi: "Báo tỷ lệ đăng ký.",
        modelJa: "本日正午の時点で、申し込みは定員の八割に達しています。受付は明日まで続きます。",
        modelVi: "Trưa nay đủ 80%, mai mới đóng."
      },
      {
        promptJa:
          "翻訳する書類は全部で十件です。六件は確認まで終わり、二件は訳しただけです。確認が終わったものだけを完成とする場合の進み具合を、件数と割合の両方を使って報告してください。",
        promptVi: "Báo tỷ lệ đã duyệt.",
        modelJa: "現時点で確認まで終わったのは十件のうち六件です。進捗は六十パーセントです。",
        modelVi: "Đã duyệt sáu trên mười, đạt 60%."
      }
    ]
  },
  "j3-w03-l03": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "今の数字なら、先月より少ないですね。",
        reading: "いまのすうじなら、せんげつよりすくないですね。",
        vietnamese: "Hiện thấp hơn tháng trước nhỉ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "未提出分で結果が変動する可能性があります。",
        reading: "みていしゅつぶんでけっかがへんどうするかのうせいがあります。",
        vietnamese: "Số thiếu có thể đổi kết quả."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "そんなに大きな差が出ますか。",
        reading: "そんなにおおきなさがでますか。",
        vietnamese: "Có thể lệch nhiều thế à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "先月は大阪の売上が一番でした。",
        reading: "せんげつはおおさかのうりあげがいちばんでした。",
        vietnamese: "Osaka bán nhiều nhất tháng trước."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "京都のほうはどうですか。",
        reading: "きょうとのほうはどうですか。",
        vietnamese: "Còn Kyoto?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "今月は新しい商品を出しています。",
        reading: "こんげつはあたらしいしょうひんをだしています。",
        vietnamese: "Tháng này có hàng mới."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "では、先月の数字は使えませんね。",
        reading: "では、せんげつのすうじはつかえませんね。",
        vietnamese: "Vậy không dùng số tháng trước được."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。今の段階では比較できません。",
        reading: "はい。いまのだんかいではひかくできません。",
        vietnamese: "Vâng, giờ chưa so được."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "会議ではその理由も話してください。",
        reading: "かいぎではそのりゆうもはなしてください。",
        vietnamese: "Nhớ giải thích khi họp."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "両方の店の状況を説明します。",
        reading: "りょうほうのみせのじょうきょうをせつめいします。",
        vietnamese: "Tôi sẽ nêu tình hình hai nơi."
      }
    ],
    vocabulary: {
      集計: {
        collocationJa: "集計の対象",
        collocationVi: "phạm vi tính",
        exampleJa: "閉店した店を集計の対象から外しました。",
        exampleVi: "Loại tiệm đã đóng."
      },
      未提出: {
        collocationJa: "未提出分を加える",
        collocationVi: "thêm phần thiếu",
        exampleJa: "未提出分を加えると順位が逆になるかもしれません。",
        exampleVi: "Có thể đảo hạng."
      },
      確定値: {
        collocationJa: "確定値との差",
        collocationVi: "chênh số chốt",
        exampleJa: "予測と確定値との差が大きい地域を調べています。",
        exampleVi: "Tìm vùng lệch lớn."
      },
      暫定値: {
        collocationJa: "暫定値が変わる",
        collocationVi: "số tạm thay đổi",
        exampleJa: "予約の取り消しで参加人数の暫定値が変わりました。",
        exampleVi: "Hủy chỗ làm đổi số."
      },
      見通し: {
        collocationJa: "見通しを修正する",
        collocationVi: "sửa dự báo",
        exampleJa: "大口の注文を受けて今期の見通しを修正しました。",
        exampleVi: "Sửa vì đơn lớn."
      },
      変動: {
        collocationJa: "変動の原因",
        collocationVi: "nguyên nhân biến động",
        exampleJa: "客数の変動の原因は駅前の工事でした。",
        exampleVi: "Do thi công gần ga."
      }
    },
    grammar: {
      "～を除いて": {
        structureJa:
          "例外となる名詞＋を除いて＋残りの範囲についての説明。報告の最初に例外を示すと、後に続く数字がどこまでを表すか相手に伝わります。去年は営業していなかった店を含めると、同じ条件で比べることができません。",
        contrastJa:
          "新しい店舗を除いて前年と比較します。／新しい店舗を含めて前年と比較します。前者では「新しい店舗」は対象の外にあり、後者では対象の中にあります。",
        contrastVi: "Trừ và gồm tiệm mới.",
        pitfallVi: "除いて không có nghĩa là xóa dữ liệu."
      },
      "～見込みです": {
        structureJa:
          "動詞の普通形＋見込みです。連絡を受けた時刻やこれまでの作業量など、予測の根拠を添えます。前提が変わったら、いつ判断し直すかも知らせましょう。上位の店の差が小さく、大口の注文がまだ入っていません。",
        contrastJa:
          "順位が変わる見込みです。／順位が変わるかもしれません。前者は今ある情報から判断した予測で、後者は可能性の一つを挙げる言い方です。",
        contrastVi: "Dự báo đổi hạng.",
        pitfallVi: "Chỉ nêu khả năng thì dùng 可能性があります."
      }
    },
    productionTasks: [
      {
        promptJa:
          "満足度の調査で、平日の回答だけが集まりました。週末は家族連れが多く、平日とは客層が違います。今の平均点だけで結論を出したい上司に、残りの回答がどんな影響を与えるか説明してください。",
        promptVi: "Cảnh báo điểm có thể đổi.",
        modelJa:
          "週末はご家族での利用が多いため、週末の回答を加えると平均点が変わる可能性があります。",
        modelVi: "Khách gia đình cuối tuần có thể làm đổi điểm."
      },
      {
        promptJa:
          "今月の返品件数は少なく見えますが、大型店からの報告がまだです。昨年はその店の返品が全体の半分を占めました。件数の少なさが返品の減少によるものなのか、単に報告が遅れているためなのか、まだ区別がつきません。減少したと言い切れない理由を、昨年の情報を根拠に伝えてください。",
        promptVi: "Giải thích vì sao chưa kết luận.",
        modelJa:
          "昨年の返品の半分を占めた大型店が未提出です。その店の報告で結果が大きく変動する可能性があります。",
        modelVi: "Thiếu nơi chiếm nửa số hàng trả năm ngoái."
      }
    ]
  },
  "j3-w03-l04": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "京都には連絡がつきましたか。",
        reading: "きょうとにはれんらくがつきましたか。",
        vietnamese: "Liên lạc được Kyoto chưa?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい、明日の朝には送れるそうです。",
        reading: "はい、あしたのあさにはおくれるそうです。",
        vietnamese: "Họ bảo sáng mai gửi được."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "大阪からも返事が来ましたよ。",
        reading: "おおさかからもへんじがきましたよ。",
        vietnamese: "Osaka cũng trả lời rồi đấy."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、どちらも午前中にそろいますね。",
        reading: "では、どちらもごぜんちゅうにそろいますね。",
        vietnamese: "Vậy sáng mai đủ cả hai."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "数字が決まるのはいつごろですか。",
        reading: "すうじがきまるのはいつごろですか。",
        vietnamese: "Khoảng bao giờ chốt số?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "明日の正午には確定する見込みです。",
        reading: "あしたのしょうごにはかくていするみこみです。",
        vietnamese: "Dự kiến trưa mai."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "確認の時間は足りますか。",
        reading: "かくにんのじかんはたりますか。",
        vietnamese: "Đủ giờ kiểm tra chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "佐藤さんが朝から手伝ってくれます。",
        reading: "さとうさんがあさからてつだってくれます。",
        vietnamese: "Sato sẽ giúp từ sáng."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "もしデータが遅れたら、早めに知らせてください。",
        reading: "もしデータがおくれたら、はやめにしらせてください。",
        vietnamese: "Dữ liệu chậm thì báo sớm."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "届かない場合は十時にご報告します。",
        reading: "とどかないばあいはじゅうじにごほうこくします。",
        vietnamese: "Chưa nhận thì mười giờ tôi báo."
      }
    ],
    vocabulary: {
      集計: {
        collocationJa: "集計を終える",
        collocationVi: "tính xong",
        exampleJa: "午後の打ち合わせまでにアンケートの集計を終えます。",
        exampleVi: "Xong trước họp chiều."
      },
      未提出: {
        collocationJa: "未提出の理由",
        collocationVi: "lý do chưa nộp",
        exampleJa: "店長に未提出の理由と提出できる時刻を聞きました。",
        exampleVi: "Hỏi lý do và giờ."
      },
      確定値: {
        collocationJa: "確定値が出る",
        collocationVi: "có số chốt",
        exampleJa: "確定値が出るまでは印刷を待ってください。",
        exampleVi: "Chờ rồi in."
      },
      暫定値: {
        collocationJa: "暫定値を更新する",
        collocationVi: "cập nhật số tạm",
        exampleJa: "新しい報告が入るたびに暫定値を更新します。",
        exampleVi: "Cập nhật từng đợt."
      },
      見通し: {
        collocationJa: "見通しが立たない",
        collocationVi: "chưa dự tính được",
        exampleJa: "復旧の見通しが立たず、紙での提出に切り替えました。",
        exampleVi: "Chuyển sang nộp giấy."
      },
      変動: {
        collocationJa: "変動を見込む",
        collocationVi: "tính đến biến động",
        exampleJa: "材料費の変動を見込んで予算に余裕を持たせました。",
        exampleVi: "Dự phòng chi phí."
      }
    },
    grammar: {
      "～を除いて": {
        structureJa:
          "例外となる名詞＋を除いて＋残りの範囲についての説明。報告の最初に例外を示すと、後に続く数字がどこまでを表すか相手に伝わります。入力が済む時刻と、確認を含むすべての作業が終わる時刻を区別してください。",
        contrastJa:
          "最終確認を除いて午前中に終わります。／最終確認を含めて午前中に終わります。前者では「最終確認」は対象の外にあり、後者では対象の中にあります。",
        contrastVi: "Trừ và gồm kiểm tra cuối.",
        pitfallVi: "除いて không diễn tả thứ tự."
      },
      "～見込みです": {
        structureJa:
          "動詞の普通形＋見込みです。連絡を受けた時刻やこれまでの作業量など、予測の根拠を添えます。前提が変わったら、いつ判断し直すかも知らせましょう。各店の担当者から送信予定の時刻を聞き、確認の時間も計算に入れました。",
        contrastJa:
          "正午までに数字がそろう見込みです。／正午までに数字がそろうかもしれません。前者は今ある情報から判断した予測で、後者は可能性の一つを挙げる言い方です。",
        contrastVi: "Dự kiến trưa đủ số.",
        pitfallVi: "までに chỉ hạn, まで chỉ kéo dài."
      }
    },
    productionTasks: [
      {
        promptJa:
          "印刷会社から校正用の見本を水曜日に届けると連絡がありました。社内の確認には一日かかります。水曜日に承認できるか聞かれたら、到着日と確認が終わる日を区別して答えてください。",
        promptVi: "Dự báo ngày duyệt.",
        modelJa: "見本は水曜日に届くそうです。確認に一日かかるので、承認は木曜日になる見込みです。",
        modelVi: "Mẫu đến thứ tư, dự kiến thứ năm duyệt."
      },
      {
        promptJa:
          "修理の部品は明日の午前に届く予定です。取り付けは午後に終わりそうですが、配送が遅れることもあります。利用者にいつから機械が使えそうか、条件を付けて伝えてください。",
        promptVi: "Báo lúc dùng lại máy.",
        modelJa: "部品が予定どおり午前中に届けば、明日の夕方には機械をお使いいただける見込みです。",
        modelVi: "Nếu sáng có phụ tùng thì chiều tối dùng được."
      }
    ]
  },
  "j3-w03-l05": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "営業部が今日の会議で数字を使いたいそうです。",
        reading: "えいぎょうぶがきょうのかいぎですうじをつかいたいそうです。",
        vietnamese: "Kinh doanh cần số để họp hôm nay."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "それでしたら、暫定版を先に共有いたします。",
        reading: "それでしたら、ざんていばんをさきにきょうゆういたします。",
        vietnamese: "Vậy tôi gửi trước bản tạm."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "確定したものと間違えませんか。",
        reading: "かくていしたものとまちがえませんか。",
        vietnamese: "Có sợ nhầm bản chốt không?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "ファイルの名前に暫定と入れます。",
        reading: "ファイルのなまえにざんていといれます。",
        vietnamese: "Tôi ghi tạm ở tên tệp."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "印刷すると名前が見えませんよ。",
        reading: "いんさつするとなまえがみえませんよ。",
        vietnamese: "In ra đâu thấy tên."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "では、最初のページにも赤字で書きます。",
        reading: "では、さいしょのページにもあかじでかきます。",
        vietnamese: "Tôi ghi đỏ cả trang đầu."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "どの店が入っていないかも分かりますか。",
        reading: "どのみせがはいっていないかもわかりますか。",
        vietnamese: "Biết thiếu cửa hàng nào chứ?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい、店の名前の横に未提出と書きます。",
        reading: "はい、みせのなまえのよこにみていしゅつとかきます。",
        vietnamese: "Tôi ghi chưa nộp cạnh tên."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "それなら、営業部に送ってください。",
        reading: "それなら、えいぎょうぶにおくってください。",
        vietnamese: "Vậy gửi phòng kinh doanh nhé."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "明日、確定したら営業部に差し替えを依頼します。",
        reading: "あした、かくていしたらえいぎょうぶにさしかえをいらいします。",
        vietnamese: "Mai chốt xong tôi sẽ nhờ họ thay bản."
      }
    ],
    vocabulary: {
      集計: {
        collocationJa: "集計結果",
        collocationVi: "kết quả tổng hợp",
        exampleJa: "集計結果を送る前に、公開してよい範囲を確かめます。",
        exampleVi: "Kiểm phạm vi công bố."
      },
      未提出: {
        collocationJa: "未提出と記す",
        collocationVi: "ghi chưa nộp",
        exampleJa: "空欄のままにせず、未提出と記してください。",
        exampleVi: "Đừng để trống."
      },
      確定値: {
        collocationJa: "確定値に差し替える",
        collocationVi: "thay số chốt",
        exampleJa: "会議が始まる前にグラフの数字を確定値に差し替えました。",
        exampleVi: "Sửa biểu đồ trước họp."
      },
      暫定値: {
        collocationJa: "暫定値と明記する",
        collocationVi: "ghi rõ số tạm",
        exampleJa: "表だけをコピーしても分かるように、表の中にも暫定値と明記します。",
        exampleVi: "Ghi ngay trong bảng."
      },
      見通し: {
        collocationJa: "見通しを伝える",
        collocationVi: "báo dự kiến",
        exampleJa: "まずは納品の見通しを先方に伝えておきます。",
        exampleVi: "Báo lịch giao."
      },
      変動: {
        collocationJa: "価格の変動",
        collocationVi: "biến động giá",
        exampleJa: "価格の変動を折れ線で示すと流れがよく分かります。",
        exampleVi: "Dùng biểu đồ đường."
      }
    },
    grammar: {
      "～を除いて": {
        structureJa:
          "例外となる名詞＋を除いて＋残りの範囲についての説明。報告の最初に例外を示すと、後に続く数字がどこまでを表すか相手に伝わります。未承認の資料を送らない場合も、後で別に送るのかどうかを知らせると親切です。",
        contrastJa:
          "未承認の資料を除いて営業部に送ります。／未承認の資料を含めて営業部に送ります。前者では「未承認の資料」は対象の外にあり、後者では対象の中にあります。",
        contrastVi: "Trừ và gồm bản chưa duyệt.",
        pitfallVi: "Đừng nhầm 除いて với 除かないで."
      },
      "～見込みです": {
        structureJa:
          "動詞の普通形＋見込みです。連絡を受けた時刻やこれまでの作業量など、予測の根拠を添えます。前提が変わったら、いつ判断し直すかも知らせましょう。印刷を待たずにファイルを送るので、その分だけ早くなります。",
        contrastJa:
          "夕方には資料を共有できる見込みです。／夕方には資料を共有できるかもしれません。前者は今ある情報から判断した予測で、後者は可能性の一つを挙げる言い方です。",
        contrastVi: "Chiều có thể gửi.",
        pitfallVi: "共有できる nói khả năng, 共有する nói hành động."
      }
    },
    productionTasks: [
      {
        promptJa:
          "会場の予約にはおおよその人数が必要です。出欠の締め切りは来週ですが、今の回答だけでも席は確保できます。幹事に何を先に渡し、いつ情報を更新するか提案してください。",
        promptVi: "Đề xuất gửi số tạm.",
        modelJa:
          "まず参加人数の暫定値をお知らせします。来週、回答がそろってから確定した人数をお伝えします。",
        modelVi: "Báo tạm trước, tuần sau chốt."
      },
      {
        promptJa:
          "営業から新しい価格表を急いで見たいと言われました。社内の打ち合わせだけなら使えますが、まだ顧客には見せられません。先に渡す版と、使ってよい範囲をはっきり伝えてください。",
        promptVi: "Giới hạn dùng bản tạm.",
        modelJa: "価格表の暫定版を先にお送りします。社内の打ち合わせに限ってお使いください。",
        modelVi: "Gửi tạm, chỉ dùng họp nội bộ."
      }
    ]
  },
  "j3-w03-review": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "部長から今月の売上について質問がありました。",
        reading: "ぶちょうからこんげつのうりあげについてしつもんがありました。",
        vietnamese: "Trưởng phòng hỏi doanh số tháng này."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "先ほどお送りした資料の件でしょうか。",
        reading: "さきほどおおくりしたしりょうのけんでしょうか。",
        vietnamese: "Về tài liệu tôi vừa gửi ạ?"
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "ええ。大阪の売上はゼロですか。",
        reading: "ええ。おおさかのうりあげはゼロですか。",
        vietnamese: "Phải. Osaka không bán được gì à?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "いいえ、まだ報告がないので空けてあります。",
        reading: "いいえ、まだほうこくがないのであけてあります。",
        vietnamese: "Chưa báo nên tôi để trống."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "京都も同じ理由ですね。",
        reading: "きょうともおなじりゆうですね。",
        vietnamese: "Kyoto cũng vậy nhỉ."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。この二店舗は合計に入っていません。",
        reading: "はい。このにてんぽはごうけいにはいっていません。",
        vietnamese: "Vâng, tổng chưa gồm hai nơi này."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "いつなら全部の店を比べられますか。",
        reading: "いつならぜんぶのみせをくらべられますか。",
        vietnamese: "Khi nào so được tất cả?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "明日の正午には確認が終わる予定です。",
        reading: "あしたのしょうごにはかくにんがおわるよていです。",
        vietnamese: "Dự kiến trưa mai kiểm xong."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "では、部長には私からそう伝えます。",
        reading: "では、ぶちょうにはわたしからそうつたえます。",
        vietnamese: "Để tôi báo trưởng phòng."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "私からも、空けた理由を資料に加えておきます。",
        reading: "わたしからも、あけたりゆうをしりょうにくわえておきます。",
        vietnamese: "Tôi sẽ ghi thêm lý do để trống."
      }
    ],
    vocabulary: {
      集計: {
        collocationJa: "再集計",
        collocationVi: "tính lại",
        exampleJa: "重複した回答を削除してから再集計を行いました。",
        exampleVi: "Loại câu trùng rồi tính."
      },
      未提出: {
        collocationJa: "未提出の一覧",
        collocationVi: "danh sách còn thiếu",
        exampleJa: "午前中に届いた店を未提出の一覧から消しました。",
        exampleVi: "Xóa nơi vừa nộp."
      },
      確定値: {
        collocationJa: "確定値を確認する",
        collocationVi: "kiểm số chốt",
        exampleJa: "担当者と一緒に先週の確定値を確認しました。",
        exampleVi: "Đối chiếu tuần trước."
      },
      暫定値: {
        collocationJa: "暫定値を区別する",
        collocationVi: "phân biệt số tạm",
        exampleJa: "文字の色で予測と暫定値を区別しています。",
        exampleVi: "Phân biệt bằng màu."
      },
      見通し: {
        collocationJa: "見通しを聞く",
        collocationVi: "hỏi dự kiến",
        exampleJa: "返事のない部署には電話で提出の見通しを聞きます。",
        exampleVi: "Gọi hỏi hạn nộp."
      },
      変動: {
        collocationJa: "変動を抑える",
        collocationVi: "giảm dao động",
        exampleJa: "毎週の仕入れを調整して在庫の変動を抑えます。",
        exampleVi: "Điều chỉnh lượng nhập."
      }
    },
    grammar: {
      "～を除いて": {
        structureJa:
          "例外となる名詞＋を除いて＋残りの範囲についての説明。報告の最初に例外を示すと、後に続く数字がどこまでを表すか相手に伝わります。答えなかった人をゼロ点として扱った場合と、計算に入れない場合を区別しましょう。",
        contrastJa:
          "未回答の項目を除いて平均を出しました。／未回答の項目を含めて平均を出しました。前者では「未回答の項目」は対象の外にあり、後者では対象の中にあります。",
        contrastVi: "Trừ và tính cả mục bỏ trống.",
        pitfallVi: "Nêu rõ đơn vị bị loại."
      },
      "～見込みです": {
        structureJa:
          "動詞の普通形＋見込みです。連絡を受けた時刻やこれまでの作業量など、予測の根拠を添えます。前提が変わったら、いつ判断し直すかも知らせましょう。同じ期間の記録が明日の朝には両方の店から届く予定です。",
        contrastJa:
          "明日には比較ができる見込みです。／明日には比較ができるかもしれません。前者は今ある情報から判断した予測で、後者は可能性の一つを挙げる言い方です。",
        contrastVi: "Mai có thể so.",
        pitfallVi: "Không thêm です trước 見込み."
      }
    },
    productionTasks: [
      {
        promptJa:
          "来月の勤務表を作成中です。夜勤の希望だけがまだ集まっていません。勤務表には未記入の欄があります。希望がない人と返事がまだの人を取り違えないように注意しましょう。日勤の確認を先に進められるよう、現状と本日中に共有できるものを一緒に報告してください。",
        promptVi: "Báo phần có thể gửi.",
        modelJa:
          "夜勤を除いて希望をまとめました。本日中に日勤の案を共有しますので、先にご確認ください。",
        modelVi: "Còn ca đêm, hôm nay gửi ca ngày."
      },
      {
        promptJa:
          "アンケートの自由記入欄を読む作業が残っています。選択式の回答は入力済みです。応援が二人来ることが決まりました。上司に済んだ部分と明日の作業の見通しを説明してください。",
        promptVi: "Báo tiến độ khảo sát.",
        modelJa:
          "自由記入欄を除いて入力済みです。二人に応援を頼めたので、明日中に確認も終わる見込みです。",
        modelVi: "Còn phần tự viết, có thêm hai người nên mai xong."
      }
    ]
  },
  "j3-w03-checkpoint": {
    dialogue: [
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "明日の報告会、朝のままでいいでしょうか。",
        reading: "あしたのほうこくかい、あさのままでいいでしょうか。",
        vietnamese: "Mai vẫn báo cáo buổi sáng nhé?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "全体の売上を出すなら、午後がいいと思います。",
        reading: "ぜんたいのうりあげをだすなら、ごごがいいとおもいます。",
        vietnamese: "Cần tổng doanh số thì nên họp chiều."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "作業はもうほとんど終わっていますよね。",
        reading: "さぎょうはもうほとんどおわっていますよね。",
        vietnamese: "Gần xong hết rồi mà?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。ただ、大阪と京都の数字がまだです。",
        reading: "はい。ただ、おおさかときょうとのすうじがまだです。",
        vietnamese: "Vâng, nhưng thiếu Osaka và Kyoto."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "先にほかの店だけで報告できませんか。",
        reading: "さきにほかのみせだけでほうこくできませんか。",
        vietnamese: "Báo các nơi khác trước được không?"
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "できますが、あとで合計が変わります。",
        reading: "できますが、あとでごうけいがかわります。",
        vietnamese: "Được, nhưng tổng sẽ đổi."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "では、朝は店ごとの確認だけにしましょう。",
        reading: "では、あさはみせごとのかくにんだけにしましょう。",
        vietnamese: "Vậy sáng chỉ kiểm từng nơi."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "午後の会議には確定版を用意します。",
        reading: "ごごのかいぎにはかくていばんをよういします。",
        vietnamese: "Chiều tôi sẽ chuẩn bị bản chốt."
      },
      {
        speakerJa: "課長",
        speakerVi: "Trưởng nhóm",
        voice: "male",
        japanese: "朝の資料と区別できるようにしてください。",
        reading: "あさのしりょうとくべつできるようにしてください。",
        vietnamese: "Nhớ phân biệt với tài liệu sáng."
      },
      {
        speakerJa: "担当者",
        speakerVi: "Người phụ trách",
        voice: "female",
        japanese: "はい。更新した時間も入れておきます。",
        reading: "はい。こうしんしたじかんもいれておきます。",
        vietnamese: "Tôi sẽ ghi cả giờ cập nhật."
      }
    ],
    vocabulary: {
      集計: {
        collocationJa: "集計方法",
        collocationVi: "cách tính",
        exampleJa: "前の年と集計方法が違うので単純には比べられません。",
        exampleVi: "Khác cách tính."
      },
      未提出: {
        collocationJa: "未提出を防ぐ",
        collocationVi: "tránh sót",
        exampleJa: "未提出を防ぐために前日に担当者へ通知します。",
        exampleVi: "Nhắc trước một ngày."
      },
      確定値: {
        collocationJa: "確定値を公表する",
        collocationVi: "công bố số chốt",
        exampleJa: "全部門の確認を受けてから年間の確定値を公表します。",
        exampleVi: "Đợi các phòng duyệt."
      },
      暫定値: {
        collocationJa: "暫定値を扱う",
        collocationVi: "xử lý số tạm",
        exampleJa: "暫定値を扱う会議では、数字の基準日をそろえてください。",
        exampleVi: "Thống nhất mốc ngày."
      },
      見通し: {
        collocationJa: "見通しが変わる",
        collocationVi: "đổi dự báo",
        exampleJa: "天候で出荷の見通しが変われば、すぐに連絡します。",
        exampleVi: "Báo khi đổi lịch."
      },
      変動: {
        collocationJa: "変動に備える",
        collocationVi: "phòng biến động",
        exampleJa: "需要の変動に備えて応援を頼める人を決めておきます。",
        exampleVi: "Bố trí người hỗ trợ."
      }
    },
    grammar: {
      "～を除いて": {
        structureJa:
          "例外となる名詞＋を除いて＋残りの範囲についての説明。報告の最初に例外を示すと、後に続く数字がどこまでを表すか相手に伝わります。比較する目標のほうにも海外の数字が入っているか、資料を出す前に確認してください。",
        contrastJa:
          "海外の売上を除いて目標と比べます。／海外の売上を含めて目標と比べます。前者では「海外の売上」は対象の外にあり、後者では対象の中にあります。",
        contrastVi: "Trừ và gồm doanh thu ngoài nước.",
        pitfallVi: "Nêu phần loại trước."
      },
      "～見込みです": {
        structureJa:
          "動詞の普通形＋見込みです。連絡を受けた時刻やこれまでの作業量など、予測の根拠を添えます。前提が変わったら、いつ判断し直すかも知らせましょう。見積もりの到着と部長の承認の両方が必要です。承認を受けられる日も考えてください。",
        contrastJa:
          "週明けに予算が決まる見込みです。／週明けに予算が決まるかもしれません。前者は今ある情報から判断した予測で、後者は可能性の一つを挙げる言い方です。",
        contrastVi: "Dự kiến đầu tuần chốt.",
        pitfallVi: "決まる là được chốt, 決める là tự chốt."
      }
    },
    productionTasks: [
      {
        promptJa:
          "役員会が午前にあります。海外支店の報告は時差のため午後に届くそうです。国内の数字だけで海外を含む目標の達成を判断しないよう、資料の渡し方と注意点を提案してください。",
        promptVi: "Cảnh báo thiếu số nước ngoài.",
        modelJa:
          "朝は海外支店を除いた暫定版を配ります。目標を達成したかどうかは午後の報告を待って判断してください。",
        modelVi: "Sáng gửi tạm số trong nước, chiều mới xét."
      },
      {
        promptJa:
          "イベントの予算を報告します。会場費は決まりましたが、輸送費は荷物の量で変わります。荷物が一台の車に収まらない場合は、さらに一台分の費用がかかります。運送会社は金曜日に見積もりを出すそうです。今の金額の扱いと確定の見通しを述べてください。",
        promptVi: "Báo dự kiến chốt ngân sách.",
        modelJa:
          "輸送費が変動するため、今の合計は暫定値です。金曜日に見積もりが届けば、週明けには確定する見込みです。",
        modelVi: "Tổng tạm vì phí vận chuyển, dự kiến chốt đầu tuần."
      }
    ]
  }
};
