import type { PilotLesson } from "../index.js";

export const J2_W10: Readonly<Record<string, PilotLesson>> = {
  "j2-w10-l01": {
    counterpart: {
      ja: "取引先の責任者",
      vi: "Phụ trách bên khách"
    },
    dialogue: [
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "納品の遅れはこれで二度目ですよ。",
        reading: "のうひんのおくれはこれでにどめですよ。",
        vietnamese: "Chậm lần hai rồi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "度重なる遅延を重く受け止めております。誠に申し訳ございません。",
        reading: "たびかさなるちえんをおもくうけとめております。まことにもうしわけございません。",
        vietnamese: "Chúng tôi rất tiếc."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "前回も同じ説明を聞きました。",
        reading: "ぜんかいもおなじせつめいをききました。",
        vietnamese: "Lần trước cũng vậy."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "お約束を守れず、御社の作業を再び止めてしまいました。",
        reading: "おやくそくをまもれず、おんしゃのさぎょうをふたたびとめてしまいました。",
        vietnamese: "Lại làm gián đoạn."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "取引を続けるか考え直しています。",
        reading: "とりひきをつづけるかかんがえなおしています。",
        vietnamese: "Đang xét ngừng mua."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "ご判断の前に、まず本日の対応をご説明してもよろしいでしょうか。",
        reading: "ごはんだんのまえに、まずほんじつのたいおうをごせつめいしてもよろしいでしょうか。",
        vietnamese: "Xin trình bày xử lý."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "今日の作業に間に合うのですか。",
        reading: "きょうのさぎょうにまにあうのですか。",
        vietnamese: "Kịp hôm nay chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "倉庫にある代わりの部品を確認しております。",
        reading: "そうこにあるかわりのぶひんをかくにんしております。",
        vietnamese: "Đang rà kho."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "確認だけでは予定が立ちません。",
        reading: "かくにんだけではよていがたちません。",
        vietnamese: "Cần thời gian cụ thể."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一時間以内に、数量と到着の見込みをお伝えします。",
        reading: "いちじかんいないに、すうりょうととうちゃくのみこみをおつたえします。",
        vietnamese: "Báo trong một giờ."
      }
    ],
    vocabulary: {
      関係回復: {
        collocationJa: "関係回復を図る／関係回復に努める／関係回復の糸口を探る",
        collocationVi: "hàn gắn",
        exampleJa: "率直な謝罪が関係回復の第一歩になった。",
        exampleVi: "xin lỗi"
      },
      取引継続: {
        collocationJa: "取引継続を再検討する／取引継続を希望する／取引継続の可否を判断する",
        collocationVi: "xét giao dịch",
        exampleJa: "二度の遅れで取引継続が危うくなった。",
        exampleVi: "chậm hai lần"
      },
      補償: {
        collocationJa: "補償を協議する／損失を補償する／補償の対象となる",
        collocationVi: "bàn bồi thường",
        exampleJa: "損失の補償には承認が必要だ。",
        exampleVi: "cần duyệt"
      },
      代替品: {
        collocationJa: "代替品を手配する／代替品を提供する／代替品で対応する",
        collocationVi: "lo hàng thay",
        exampleJa: "倉庫で代替品を探した。",
        exampleVi: "tìm ở kho"
      },
      再発: {
        collocationJa: "再発を防ぐ／再発を招く／同じ障害が再発する",
        collocationVi: "ngừa lặp",
        exampleJa: "同じ遅延の再発で信用を失った。",
        exampleVi: "mất uy tín"
      },
      責任者説明: {
        collocationJa: "責任者説明の場／責任者説明を求める／責任者説明の機会を設ける",
        collocationVi: "buổi giải trình",
        exampleJa: "先方が責任者説明の機会を求めた。",
        exampleVi: "khách yêu cầu"
      }
    },
    grammar: {
      "～を重く受け止めております": {
        structureJa:
          "重大な出来事や相手からの指摘を表す名詞＋を重く受け止めております。今回だけの不都合ではなく、相手の業務や信頼に及んだ影響まで認識していることを改まって述べる。「おります」によって、指摘を受けた後もその認識が続いていると伝える。相手が挙げた具体的な被害を自分の言葉で取り上げ、お詫びと当面の措置を続ける。補償額や取引条件について未承認の内容まで約束しないよう、今できることと判断が必要なことを分ける。",
        contrastJa:
          "納品の遅れの際のご指摘を重く受け止めております。（重大性を認識）／納品の遅れの際のご指摘を承りました。（受け付けたことを伝える）",
        contrastVi: "nhìn nhận mức độ",
        pitfallVi: "Đừng chỉ nói 承知しました"
      },
      "～させていただきたい": {
        structureJa:
          "動詞の使役形の「て形」＋いただきたいと存じます。相手の許可や協力を得て自分たちが行うことを控えめに申し出る。相手の時間を頂いて訪問したり、今後の報告の頻度を相談したりする場面で使う。すでに自社の責任で行うべき作業をすべてこの形にすると、許可がなければ動かないように響く場合がある。「手配いたします」と言い切る部分と、相手の都合を確かめる部分を分ける。",
        contrastJa:
          "納品の遅れについて直接ご説明させていただきたいと存じます。（機会をお願いする）／納品の遅れについて本日中に調査いたします。（自社の行動を約束する）",
        contrastVi: "xin phép hay cam kết",
        pitfallVi: "Không dùng để nhờ khách làm"
      }
    },
    productionTasks: [
      {
        promptJa:
          "保守の約束を二回守れず、顧客の営業開始が遅れました。相手の業務への影響を明示して謝罪してください",
        promptVi: "Xin lỗi",
        modelJa:
          "度重なる訪問の遅れで営業開始に影響を及ぼしたことを重く受け止めております。心よりお詫び申し上げます。",
        modelVi: "chậm mở cửa"
      },
      {
        promptJa:
          "同じ請求ミスが再び起きました。前回の改善が不十分だったことを認め、次の行動を示してください",
        promptVi: "Xin lỗi",
        modelJa:
          "前回の対策が不十分だったとのご指摘を重く受け止めております。本日中に全件を再確認いたします。",
        modelVi: "rà toàn bộ"
      }
    ]
  },
  "j2-w10-l02": {
    counterpart: {
      ja: "取引先の責任者",
      vi: "Phụ trách bên khách"
    },
    dialogue: [
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "部品がないと明日の朝も作業が止まります。",
        reading: "ぶひんがないとあしたのあさもさぎょうがとまります。",
        vietnamese: "Mai vẫn phải dừng."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "まず代替品を本日中に手配いたします。",
        reading: "まずだいたいひんをほんじつじゅうにてはいいたします。",
        vietnamese: "Hôm nay lo hàng thay."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "同じ機械で使えるものですか。",
        reading: "おなじきかいでつかえるものですか。",
        vietnamese: "Dùng cùng máy được?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、寸法と性能が同じであることを確認しました。",
        reading: "はい、すんぽうとせいのうがおなじであることをかくにんしました。",
        vietnamese: "Cùng cỡ và tính năng."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "今日のうちに届くという意味ですか。",
        reading: "きょうのうちにとどくといういみですか。",
        vietnamese: "Hôm nay nhận?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "本日中に発送し、明日の朝にお届けする予定です。",
        reading: "ほんじつじゅうにはっそうし、あしたのあさにおとどけするよていです。",
        vietnamese: "Nay gửi, mai tới."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "朝の何時になるかが大切です。",
        reading: "あさのなんじになるかがたいせつです。",
        vietnamese: "Mấy giờ mới quan trọng."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "運送会社に到着の時刻を確認して折り返します。",
        reading: "うんそうがいしゃにとうちゃくのじこくをかくにんしておりかえします。",
        vietnamese: "Hỏi hãng rồi gọi lại."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "受け取りは工場の入口でお願いします。",
        reading: "うけとりはこうじょうのいりぐちでおねがいします。",
        vietnamese: "Nhận ở cổng xưởng."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "工場の入口ですね。担当の方のお名前も伺えますか。",
        reading: "こうじょうのいりぐちですね。たんとうのかたのおなまえもうかがえますか。",
        vietnamese: "Xin tên người nhận."
      }
    ],
    vocabulary: {
      関係回復: {
        collocationJa: "関係回復を図る／関係回復に努める／関係回復の糸口を探る",
        collocationVi: "hàn gắn",
        exampleJa: "早期の手配だけでは関係回復は難しい。",
        exampleVi: "chưa đủ"
      },
      取引継続: {
        collocationJa: "取引継続を再検討する／取引継続を希望する／取引継続の可否を判断する",
        collocationVi: "xét giao dịch",
        exampleJa: "代わりの品の手配が取引継続の条件となった。",
        exampleVi: "cần hàng thay"
      },
      補償: {
        collocationJa: "補償を協議する／損失を補償する／補償の対象となる",
        collocationVi: "bàn bồi thường",
        exampleJa: "追加の運賃を補償の対象に含めるか検討した。",
        exampleVi: "xét phí giao"
      },
      代替品: {
        collocationJa: "代替品を手配する／代替品を提供する／代替品で対応する",
        collocationVi: "lo hàng thay",
        exampleJa: "代替品の寸法を図面と照合した。",
        exampleVi: "so kích thước"
      },
      再発: {
        collocationJa: "再発を防ぐ／再発を招く／同じ障害が再発する",
        collocationVi: "ngừa lặp",
        exampleJa: "欠品の再発に備え予備を置いた。",
        exampleVi: "dự trữ"
      },
      責任者説明: {
        collocationJa: "責任者説明の場／責任者説明を求める／責任者説明の機会を設ける",
        collocationVi: "buổi giải trình",
        exampleJa: "責任者説明の前に配送状況を調べた。",
        exampleVi: "rà giao hàng"
      }
    },
    grammar: {
      "～を重く受け止めております": {
        structureJa:
          "重大な出来事や相手からの指摘を表す名詞＋を重く受け止めております。今回だけの不都合ではなく、相手の業務や信頼に及んだ影響まで認識していることを改まって述べる。「おります」によって、指摘を受けた後もその認識が続いていると伝える。相手が挙げた具体的な被害を自分の言葉で取り上げ、お詫びと当面の措置を続ける。補償額や取引条件について未承認の内容まで約束しないよう、今できることと判断が必要なことを分ける。",
        contrastJa:
          "代替品の発送の際のご指摘を重く受け止めております。（重大性を認識）／代替品の発送の際のご指摘を承りました。（受け付けたことを伝える）",
        contrastVi: "nhìn nhận mức độ",
        pitfallVi: "Đừng chỉ nói 承知しました"
      },
      "～させていただきたい": {
        structureJa:
          "動詞の使役形の「て形」＋いただきたいと存じます。相手の許可や協力を得て自分たちが行うことを控えめに申し出る。相手の時間を頂いて訪問したり、今後の報告の頻度を相談したりする場面で使う。すでに自社の責任で行うべき作業をすべてこの形にすると、許可がなければ動かないように響く場合がある。「手配いたします」と言い切る部分と、相手の都合を確かめる部分を分ける。",
        contrastJa:
          "代替品の発送について直接ご説明させていただきたいと存じます。（機会をお願いする）／代替品の発送について本日中に調査いたします。（自社の行動を約束する）",
        contrastVi: "xin phép hay cam kết",
        pitfallVi: "Không dùng để nhờ khách làm"
      }
    },
    productionTasks: [
      {
        promptJa:
          "貸出機が故障し、利用者が明日の業務を心配しています。手配する期限と実際に届ける時期を分けて伝えてください",
        promptVi: "Lo hàng thay",
        modelJa:
          "まず代わりの機器を本日中に手配いたします。お届けは明日の午前中を予定しております。",
        modelVi: "mai giao"
      },
      {
        promptJa:
          "不足した資材の代わりを求められています。仕様を確認してから当日中に動くことを約束してください",
        promptVi: "Lo hàng thay",
        modelJa: "ご指定の強度を満たすことを確認のうえ、代替品を本日中に手配いたします。",
        modelVi: "kiểm độ bền"
      }
    ]
  },
  "j2-w10-l03": {
    counterpart: {
      ja: "取引先の責任者",
      vi: "Phụ trách bên khách"
    },
    dialogue: [
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "作業を止めた分の費用はどうなりますか。",
        reading: "さぎょうをとめたぶんのひようはどうなりますか。",
        vietnamese: "Chi phí ngừng việc?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "損失内容を確認のうえ、補償案をご提示します。",
        reading: "そんしつないようをかくにんのうえ、ほしょうあんをごていじします。",
        vietnamese: "Rà rồi đề xuất."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "全額を負担していただけるのですね。",
        reading: "ぜんがくをふたんしていただけるのですね。",
        vietnamese: "Trả hết đúng không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "金額については社内の承認が必要です。",
        reading: "きんがくについてはしゃないのしょうにんがひつようです。",
        vietnamese: "Số tiền cần duyệt."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "どんな資料を用意すればいいですか。",
        reading: "どんなしりょうをよういすればいいですか。",
        vietnamese: "Cần giấy tờ gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "停止した時間と追加の費用がわかる記録をお願いできますか。",
        reading: "ていししたじかんとついかのひようがわかるきろくをおねがいできますか。",
        vietnamese: "Xin giờ dừng và phí."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "追加の運賃も出ています。",
        reading: "ついかのうんちんもでています。",
        vietnamese: "Còn phí vận chuyển."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "そちらも内訳に含めていただけますと幸いです。",
        reading: "そちらもうちわけにふくめていただけますとさいわいです。",
        vietnamese: "Xin liệt kê cả."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "今日の夕方にまとめて送ります。",
        reading: "きょうのゆうがたにまとめておくります。",
        vietnamese: "Chiều gửi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "受け取りましたら、案をご提示できる日をお知らせします。",
        reading: "うけとりましたら、あんをごていじできるひをおしらせします。",
        vietnamese: "Nhận rồi hẹn ngày."
      }
    ],
    vocabulary: {
      関係回復: {
        collocationJa: "関係回復を図る／関係回復に努める／関係回復の糸口を探る",
        collocationVi: "hàn gắn",
        exampleJa: "損失の確認から関係回復に取り組んだ。",
        exampleVi: "rà thiệt hại"
      },
      取引継続: {
        collocationJa: "取引継続を再検討する／取引継続を希望する／取引継続の可否を判断する",
        collocationVi: "xét giao dịch",
        exampleJa: "補償と取引継続を別々に協議した。",
        exampleVi: "tách bồi thường"
      },
      補償: {
        collocationJa: "補償を協議する／損失を補償する／補償の対象となる",
        collocationVi: "bàn bồi thường",
        exampleJa: "補償の案を経理に回した。",
        exampleVi: "trình kế toán"
      },
      代替品: {
        collocationJa: "代替品を手配する／代替品を提供する／代替品で対応する",
        collocationVi: "lo hàng thay",
        exampleJa: "代替品を使った時間も記録した。",
        exampleVi: "ghi giờ dùng"
      },
      再発: {
        collocationJa: "再発を防ぐ／再発を招く／同じ障害が再発する",
        collocationVi: "ngừa lặp",
        exampleJa: "再発による追加費用を集計した。",
        exampleVi: "tổng phí"
      },
      責任者説明: {
        collocationJa: "責任者説明の場／責任者説明を求める／責任者説明の機会を設ける",
        collocationVi: "buổi giải trình",
        exampleJa: "責任者説明に必要な費用明細を集めた。",
        exampleVi: "gom chứng từ"
      }
    },
    grammar: {
      "～を重く受け止めております": {
        structureJa:
          "重大な出来事や相手からの指摘を表す名詞＋を重く受け止めております。今回だけの不都合ではなく、相手の業務や信頼に及んだ影響まで認識していることを改まって述べる。「おります」によって、指摘を受けた後もその認識が続いていると伝える。相手が挙げた具体的な被害を自分の言葉で取り上げ、お詫びと当面の措置を続ける。補償額や取引条件について未承認の内容まで約束しないよう、今できることと判断が必要なことを分ける。",
        contrastJa:
          "費用の確認の際のご指摘を重く受け止めております。（重大性を認識）／費用の確認の際のご指摘を承りました。（受け付けたことを伝える）",
        contrastVi: "nhìn nhận mức độ",
        pitfallVi: "Đừng chỉ nói 承知しました"
      },
      "～させていただきたい": {
        structureJa:
          "動詞の使役形の「て形」＋いただきたいと存じます。相手の許可や協力を得て自分たちが行うことを控えめに申し出る。相手の時間を頂いて訪問したり、今後の報告の頻度を相談したりする場面で使う。すでに自社の責任で行うべき作業をすべてこの形にすると、許可がなければ動かないように響く場合がある。「手配いたします」と言い切る部分と、相手の都合を確かめる部分を分ける。",
        contrastJa:
          "費用の確認について直接ご説明させていただきたいと存じます。（機会をお願いする）／費用の確認について本日中に調査いたします。（自社の行動を約束する）",
        contrastVi: "xin phép hay cam kết",
        pitfallVi: "Không dùng để nhờ khách làm"
      }
    },
    productionTasks: [
      {
        promptJa:
          "会場の準備が遅れ、主催者が追加の人員を手配しました。金額を約束せず、必要な資料と次の対応を伝えてください",
        promptVi: "Bàn bồi thường",
        modelJa:
          "追加の人件費が分かる明細をお願いできますか。損失内容を確認のうえ、社内の承認を得て補償案をご提示します。",
        modelVi: "xin bảng phí"
      },
      {
        promptJa:
          "商品を再配送した顧客から費用を請求されました。対象範囲を確認してから回答することを丁寧に伝えてください",
        promptVi: "Bàn bồi thường",
        modelJa:
          "再配送に伴う費用の内訳を確認のうえ、補償の対象範囲と対応案を改めてご提示いたします。",
        modelVi: "rà phí giao lại"
      }
    ]
  },
  "j2-w10-l04": {
    counterpart: {
      ja: "取引先の責任者",
      vi: "Phụ trách bên khách"
    },
    dialogue: [
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "担当者だけの説明では納得できません。",
        reading: "たんとうしゃだけのせつめいではなっとくできません。",
        vietnamese: "Cần cấp trên giải thích."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "原因と再発防止策は責任者から説明いたします。",
        reading: "げんいんとさいはつぼうしさくはせきにんしゃからせつめいいたします。",
        vietnamese: "Phụ trách sẽ giải trình."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "責任者とはどなたですか。",
        reading: "せきにんしゃとはどなたですか。",
        vietnamese: "Ai vậy?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "出荷を管理する部長が直接、伺います。",
        reading: "しゅっかをかんりするぶちょうがちょくせつ、うかがいます。",
        vietnamese: "Trưởng bộ phận xuất hàng."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "前回の対策がなぜ効かなかったのかも聞きたいです。",
        reading: "ぜんかいのたいさくがなぜきかなかったのかもききたいです。",
        vietnamese: "Sao cách cũ thất bại?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "前回と今回の記録を比較してお持ちします。",
        reading: "ぜんかいとこんかいのきろくをひかくしておもちします。",
        vietnamese: "Sẽ mang bản so sánh."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "日程はいつになりますか。",
        reading: "にっていはいつになりますか。",
        vietnamese: "Khi nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "明日の午後にお時間をいただけないでしょうか。",
        reading: "あしたのごごにおじかんをいただけないでしょうか。",
        vietnamese: "Chiều mai được chứ?"
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "三時なら工場長も出られます。",
        reading: "さんじならこうじょうちょうもでられます。",
        vietnamese: "Ba giờ có giám đốc."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、明日の三時に部長と二人でお伺いします。",
        reading: "では、あしたのさんじにぶちょうとふたりでおうかがいします。",
        vietnamese: "Ba giờ hai người tới."
      }
    ],
    vocabulary: {
      関係回復: {
        collocationJa: "関係回復を図る／関係回復に努める／関係回復の糸口を探る",
        collocationVi: "hàn gắn",
        exampleJa: "責任者の訪問が関係回復につながった。",
        exampleVi: "lãnh đạo gặp"
      },
      取引継続: {
        collocationJa: "取引継続を再検討する／取引継続を希望する／取引継続の可否を判断する",
        collocationVi: "xét giao dịch",
        exampleJa: "部長が取引継続の条件を聞き取った。",
        exampleVi: "hỏi điều kiện"
      },
      補償: {
        collocationJa: "補償を協議する／損失を補償する／補償の対象となる",
        collocationVi: "bàn bồi thường",
        exampleJa: "補償の説明は部長が引き受けた。",
        exampleVi: "trưởng phòng lo"
      },
      代替品: {
        collocationJa: "代替品を手配する／代替品を提供する／代替品で対応する",
        collocationVi: "lo hàng thay",
        exampleJa: "責任者が代替品を持参した。",
        exampleVi: "mang tới"
      },
      再発: {
        collocationJa: "再発を防ぐ／再発を招く／同じ障害が再発する",
        collocationVi: "ngừa lặp",
        exampleJa: "再発を防ぐ仕組みを部長が説明した。",
        exampleVi: "giải thích"
      },
      責任者説明: {
        collocationJa: "責任者説明の場／責任者説明を求める／責任者説明の機会を設ける",
        collocationVi: "buổi giải trình",
        exampleJa: "責任者説明の日程を先方と決めた。",
        exampleVi: "hẹn lịch"
      }
    },
    grammar: {
      "～を重く受け止めております": {
        structureJa:
          "重大な出来事や相手からの指摘を表す名詞＋を重く受け止めております。今回だけの不都合ではなく、相手の業務や信頼に及んだ影響まで認識していることを改まって述べる。「おります」によって、指摘を受けた後もその認識が続いていると伝える。相手が挙げた具体的な被害を自分の言葉で取り上げ、お詫びと当面の措置を続ける。補償額や取引条件について未承認の内容まで約束しないよう、今できることと判断が必要なことを分ける。",
        contrastJa:
          "訪問の調整の際のご指摘を重く受け止めております。（重大性を認識）／訪問の調整の際のご指摘を承りました。（受け付けたことを伝える）",
        contrastVi: "nhìn nhận mức độ",
        pitfallVi: "Đừng chỉ nói 承知しました"
      },
      "～させていただきたい": {
        structureJa:
          "動詞の使役形の「て形」＋いただきたいと存じます。相手の許可や協力を得て自分たちが行うことを控えめに申し出る。相手の時間を頂いて訪問したり、今後の報告の頻度を相談したりする場面で使う。すでに自社の責任で行うべき作業をすべてこの形にすると、許可がなければ動かないように響く場合がある。「手配いたします」と言い切る部分と、相手の都合を確かめる部分を分ける。",
        contrastJa:
          "訪問の調整について直接ご説明させていただきたいと存じます。（機会をお願いする）／訪問の調整について本日中に調査いたします。（自社の行動を約束する）",
        contrastVi: "xin phép hay cam kết",
        pitfallVi: "Không dùng để nhờ khách làm"
      }
    },
    productionTasks: [
      {
        promptJa:
          "商品の破損について倉庫側の責任者の説明を求められました。説明の担当と二つの論点を明言してください",
        promptVi: "Hẹn giải trình",
        modelJa:
          "破損の原因と今後の再発防止策は倉庫の責任者から説明いたします。梱包時の記録もご用意します。",
        modelVi: "kho giải thích"
      },
      {
        promptJa:
          "障害の再発について技術的な説明を希望されています。専門の責任者が説明する機会を申し出てください",
        promptVi: "Hẹn giải trình",
        modelJa:
          "障害の原因と対策について、技術部門の責任者から直接ご説明させていただきたいと存じます。",
        modelVi: "kỹ thuật gặp"
      }
    ]
  },
  "j2-w10-l05": {
    counterpart: {
      ja: "取引先の責任者",
      vi: "Phụ trách bên khách"
    },
    dialogue: [
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "対策を続けているか、こちらではわかりません。",
        reading: "たいさくをつづけているか、こちらではわかりません。",
        vietnamese: "Sao biết còn thực hiện?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "改善状況を週次でご報告させていただきたいと存じます。",
        reading: "かいぜんじょうきょうをしゅうじでごほうこくさせていただきたいとぞんじます。",
        vietnamese: "Xin báo hằng tuần."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "毎回、何を知らせてくれますか。",
        reading: "まいかい、なにをしらせてくれますか。",
        vietnamese: "Báo gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "出荷の予定と実績、遅れの有無を一覧にします。",
        reading: "しゅっかのよていとじっせき、おくれのうむをいちらんにします。",
        vietnamese: "Lịch và thực tế."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "遅れが出ても一週間も待つのですか。",
        reading: "おくれがでてもいっしゅうかんもまつのですか。",
        vietnamese: "Chậm cũng chờ tuần?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "遅れる可能性が出た時点で別にお電話します。",
        reading: "おくれるかのうせいがでたじてんでべつにおでんわします。",
        vietnamese: "Có nguy cơ gọi ngay."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "定期の報告は金曜日がいいですね。",
        reading: "ていきのほうこくはきんようびがいいですね。",
        vietnamese: "Định kỳ thứ sáu."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、毎週、金曜日の午前中にメールでお送りします。",
        reading: "では、まいしゅう、きんようびのごぜんちゅうにメールでおおくりします。",
        vietnamese: "Gửi sáng thứ sáu."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "まず一か月間は続けてください。",
        reading: "まずいっかげつかんはつづけてください。",
        vietnamese: "Trước mắt một tháng."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "一か月後に報告の内容もご相談させてください。",
        reading: "いっかげつごにほうこくのないようもごそうだんさせてください。",
        vietnamese: "Sau tháng bàn lại."
      }
    ],
    vocabulary: {
      関係回復: {
        collocationJa: "関係回復を図る／関係回復に努める／関係回復の糸口を探る",
        collocationVi: "hàn gắn",
        exampleJa: "定期報告を通じて関係回復を図った。",
        exampleVi: "báo đều"
      },
      取引継続: {
        collocationJa: "取引継続を再検討する／取引継続を希望する／取引継続の可否を判断する",
        collocationVi: "xét giao dịch",
        exampleJa: "一か月後に取引継続を判断する。",
        exampleVi: "xét sau tháng"
      },
      補償: {
        collocationJa: "補償を協議する／損失を補償する／補償の対象となる",
        collocationVi: "bàn bồi thường",
        exampleJa: "補償の進捗も報告した。",
        exampleVi: "báo tiến độ"
      },
      代替品: {
        collocationJa: "代替品を手配する／代替品を提供する／代替品で対応する",
        collocationVi: "lo hàng thay",
        exampleJa: "代替品の利用状況を毎週調べた。",
        exampleVi: "rà mỗi tuần"
      },
      再発: {
        collocationJa: "再発を防ぐ／再発を招く／同じ障害が再発する",
        collocationVi: "ngừa lặp",
        exampleJa: "再発の有無を毎週確認した。",
        exampleVi: "theo tuần"
      },
      責任者説明: {
        collocationJa: "責任者説明の場／責任者説明を求める／責任者説明の機会を設ける",
        collocationVi: "buổi giải trình",
        exampleJa: "責任者説明の後も報告を続けた。",
        exampleVi: "tiếp tục báo"
      }
    },
    grammar: {
      "～を重く受け止めております": {
        structureJa:
          "重大な出来事や相手からの指摘を表す名詞＋を重く受け止めております。今回だけの不都合ではなく、相手の業務や信頼に及んだ影響まで認識していることを改まって述べる。「おります」によって、指摘を受けた後もその認識が続いていると伝える。相手が挙げた具体的な被害を自分の言葉で取り上げ、お詫びと当面の措置を続ける。補償額や取引条件について未承認の内容まで約束しないよう、今できることと判断が必要なことを分ける。",
        contrastJa:
          "定期報告の開始の際のご指摘を重く受け止めております。（重大性を認識）／定期報告の開始の際のご指摘を承りました。（受け付けたことを伝える）",
        contrastVi: "nhìn nhận mức độ",
        pitfallVi: "Đừng chỉ nói 承知しました"
      },
      "～させていただきたい": {
        structureJa:
          "動詞の使役形の「て形」＋いただきたいと存じます。相手の許可や協力を得て自分たちが行うことを控えめに申し出る。相手の時間を頂いて訪問したり、今後の報告の頻度を相談したりする場面で使う。すでに自社の責任で行うべき作業をすべてこの形にすると、許可がなければ動かないように響く場合がある。「手配いたします」と言い切る部分と、相手の都合を確かめる部分を分ける。",
        contrastJa:
          "定期報告の開始について直接ご説明させていただきたいと存じます。（機会をお願いする）／定期報告の開始について本日中に調査いたします。（自社の行動を約束する）",
        contrastVi: "xin phép hay cam kết",
        pitfallVi: "Không dùng để nhờ khách làm"
      }
    },
    productionTasks: [
      {
        promptJa:
          "システムの障害後、復旧の進み具合を毎日確認したいと言われました。相手の都合を考えて時刻と方法を提案してください",
        promptVi: "Xin báo cáo",
        modelJa:
          "復旧状況を毎日夕方にメールでご報告させていただきたいと存じます。ご都合はいかがでしょうか。",
        modelVi: "mỗi chiều"
      },
      {
        promptJa: "品質改善の報告について、定期の連絡と緊急の連絡を区別して提案してください",
        promptVi: "Xin báo cáo",
        modelJa:
          "改善状況を週次でご報告させていただきたいと存じます。異常があれば定期報告を待たずにお電話いたします。",
        modelVi: "khẩn thì gọi"
      }
    ]
  },
  "j2-w10-review": {
    counterpart: {
      ja: "取引先の責任者",
      vi: "Phụ trách bên khách"
    },
    dialogue: [
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "代わりの部品が届いても、損失は残ります。",
        reading: "かわりのぶひんがとどいても、そんしつはのこります。",
        vietnamese: "Có hàng vẫn thiệt hại."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "二度の遅れでご負担をおかけしたことを重く受け止めております。",
        reading: "にどのおくれでごふたんをおかけしたことをおもくうけとめております。",
        vietnamese: "Rất tiếc đã gây tổn thất."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "まず明日の作業を確保してください。",
        reading: "まずあしたのさぎょうをかくほしてください。",
        vietnamese: "Lo việc ngày mai trước."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "本日中に代替品を発送し、到着の予定をお知らせします。",
        reading: "ほんじつじゅうにだいたいひんをはっそうし、とうちゃくのよていをおしらせします。",
        vietnamese: "Nay gửi và báo giờ."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "補償も今日のうちに決められませんか。",
        reading: "ほしょうもきょうのうちにきめられませんか。",
        vietnamese: "Nay chốt bồi thường?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "明細を確認し、承認を得てから案をお示しします。",
        reading: "めいさいをかくにんし、しょうにんをえてからあんをおしめしします。",
        vietnamese: "Rà, duyệt rồi đề xuất."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "その点は部長にも説明してほしいです。",
        reading: "そのてんはぶちょうにもせつめいしてほしいです。",
        vietnamese: "Muốn gặp trưởng phòng."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "明日の訪問の際に、部長から原因と対策もご説明いたします。",
        reading: "あしたのほうもんのさいに、ぶちょうからげんいんとたいさくもごせつめいいたします。",
        vietnamese: "Mai trình bày cả nguyên nhân."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "その後の連絡も忘れないでください。",
        reading: "そのあとのれんらくもわすれないでください。",
        vietnamese: "Nhớ cập nhật tiếp."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、毎週の報告を私が担当してもよろしいでしょうか。",
        reading: "はい、まいしゅうのほうこくをわたしがたんとうしてもよろしいでしょうか。",
        vietnamese: "Tôi báo mỗi tuần nhé?"
      }
    ],
    vocabulary: {
      関係回復: {
        collocationJa: "関係回復を図る／関係回復に努める／関係回復の糸口を探る",
        collocationVi: "hàn gắn",
        exampleJa: "具体的な納期の提示が関係回復を支えた。",
        exampleVi: "hẹn rõ"
      },
      取引継続: {
        collocationJa: "取引継続を再検討する／取引継続を希望する／取引継続の可否を判断する",
        collocationVi: "xét giao dịch",
        exampleJa: "納期の確認までは取引継続の判断を保留した。",
        exampleVi: "chờ hạn"
      },
      補償: {
        collocationJa: "補償を協議する／損失を補償する／補償の対象となる",
        collocationVi: "bàn bồi thường",
        exampleJa: "補償の範囲はまだ確定していない。",
        exampleVi: "chưa chốt"
      },
      代替品: {
        collocationJa: "代替品を手配する／代替品を提供する／代替品で対応する",
        collocationVi: "lo hàng thay",
        exampleJa: "代替品が届くまで作業を止めた。",
        exampleVi: "chờ hàng"
      },
      再発: {
        collocationJa: "再発を防ぐ／再発を招く／同じ障害が再発する",
        collocationVi: "ngừa lặp",
        exampleJa: "再発の兆しを早く知らせるよう頼んだ。",
        exampleVi: "báo sớm"
      },
      責任者説明: {
        collocationJa: "責任者説明の場／責任者説明を求める／責任者説明の機会を設ける",
        collocationVi: "buổi giải trình",
        exampleJa: "緊急の責任者説明を手配した。",
        exampleVi: "sắp họp gấp"
      }
    },
    grammar: {
      "～を重く受け止めております": {
        structureJa:
          "重大な出来事や相手からの指摘を表す名詞＋を重く受け止めております。今回だけの不都合ではなく、相手の業務や信頼に及んだ影響まで認識していることを改まって述べる。「おります」によって、指摘を受けた後もその認識が続いていると伝える。相手が挙げた具体的な被害を自分の言葉で取り上げ、お詫びと当面の措置を続ける。補償額や取引条件について未承認の内容まで約束しないよう、今できることと判断が必要なことを分ける。",
        contrastJa:
          "緊急の手配の際のご指摘を重く受け止めております。（重大性を認識）／緊急の手配の際のご指摘を承りました。（受け付けたことを伝える）",
        contrastVi: "nhìn nhận mức độ",
        pitfallVi: "Đừng chỉ nói 承知しました"
      },
      "～させていただきたい": {
        structureJa:
          "動詞の使役形の「て形」＋いただきたいと存じます。相手の許可や協力を得て自分たちが行うことを控えめに申し出る。相手の時間を頂いて訪問したり、今後の報告の頻度を相談したりする場面で使う。すでに自社の責任で行うべき作業をすべてこの形にすると、許可がなければ動かないように響く場合がある。「手配いたします」と言い切る部分と、相手の都合を確かめる部分を分ける。",
        contrastJa:
          "緊急の手配について直接ご説明させていただきたいと存じます。（機会をお願いする）／緊急の手配について本日中に調査いたします。（自社の行動を約束する）",
        contrastVi: "xin phép hay cam kết",
        pitfallVi: "Không dùng để nhờ khách làm"
      }
    },
    productionTasks: [
      {
        promptJa:
          "代わりの車両が必要な配送事故です。顧客への謝罪、当面の手配、補償の手続きを順に伝えてください",
        promptVi: "Khắc phục gấp",
        modelJa:
          "配送への影響を重く受け止めております。申し訳ございません。代わりの車両を本日中に手配し、損失を確認のうえ補償案をご提示します。",
        modelVi: "xe trước, bồi thường sau"
      },
      {
        promptJa:
          "取引先が改善の根拠を求めています。責任者の訪問とその後の報告の頻度を提案してください",
        promptVi: "Khắc phục gấp",
        modelJa:
          "原因と対策は責任者から直接説明いたします。その後は改善状況を週次でご報告させていただきたいと存じます。",
        modelVi: "gặp rồi báo tuần"
      }
    ]
  },
  "j2-w10-checkpoint": {
    counterpart: {
      ja: "取引先の責任者",
      vi: "Phụ trách bên khách"
    },
    dialogue: [
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "来月の注文を続けるかは、今日の回答次第です。",
        reading: "らいげつのちゅうもんをつづけるかは、きょうのかいとうしだいです。",
        vietnamese: "Đơn sau tùy hôm nay."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "度重なる遅れを深くお詫び申し上げます。代替品は今朝お受け取りいただけましたか。",
        reading:
          "たびかさなるおくれをふかくおわびもうしあげます。だいたいひんはけさおうけとりいただけましたか。",
        vietnamese: "Xin lỗi. Đã nhận chưa?"
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "届きましたが、追加の費用はどうなりましたか。",
        reading: "とどきましたが、ついかのひようはどうなりましたか。",
        vietnamese: "Có, còn chi phí?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "いただいた明細をもとに補償案を作成し、今は承認を待っております。",
        reading:
          "いただいためいさいをもとにほしょうあんをさくせいし、いまはしょうにんをまっております。",
        vietnamese: "Đã lập, chờ duyệt."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "また同じことが起きないと言えますか。",
        reading: "またおなじことがおきないといえますか。",
        vietnamese: "Có tái diễn không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "出荷の前日に在庫を確認する手順を加えました。",
        reading: "しゅっかのぜんじつにざいこをかくにんするてじゅんをくわえました。",
        vietnamese: "Rà kho trước một ngày."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "誰が確認したか記録に残りますか。",
        reading: "だれがかくにんしたかきろくにのこりますか。",
        vietnamese: "Có ghi tên chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、部長から本日その記録と対策をご説明します。",
        reading: "はい、ぶちょうからほんじつそのきろくとたいさくをごせつめいします。",
        vietnamese: "Nay trưởng phòng trình bày."
      },
      {
        speakerJa: "取引先の責任者",
        speakerVi: "Phụ trách bên khách",
        voice: "female",
        japanese: "一か月間は結果を見たいと思います。",
        reading: "いっかげつかんはけっかをみたいとおもいます。",
        vietnamese: "Muốn theo dõi một tháng."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "毎週の実績をご報告し、一か月後に改めてお話を伺えればと存じます。",
        reading:
          "まいしゅうのじっせきをごほうこくし、いっかげつごにあらためておはなしをうかがえればとぞんじます。",
        vietnamese: "Báo tuần, tháng sau bàn."
      }
    ],
    vocabulary: {
      関係回復: {
        collocationJa: "関係回復を図る／関係回復に努める／関係回復の糸口を探る",
        collocationVi: "hàn gắn",
        exampleJa: "関係回復には約束を守り続ける必要がある。",
        exampleVi: "giữ lời"
      },
      取引継続: {
        collocationJa: "取引継続を再検討する／取引継続を希望する／取引継続の可否を判断する",
        collocationVi: "xét giao dịch",
        exampleJa: "先方から取引継続の意向が示された。",
        exampleVi: "muốn tiếp tục"
      },
      補償: {
        collocationJa: "補償を協議する／損失を補償する／補償の対象となる",
        collocationVi: "bàn bồi thường",
        exampleJa: "合意した補償の内容を書面に残した。",
        exampleVi: "ghi thỏa thuận"
      },
      代替品: {
        collocationJa: "代替品を手配する／代替品を提供する／代替品で対応する",
        collocationVi: "lo hàng thay",
        exampleJa: "代替品を返却する日を決めた。",
        exampleVi: "hẹn trả"
      },
      再発: {
        collocationJa: "再発を防ぐ／再発を招く／同じ障害が再発する",
        collocationVi: "ngừa lặp",
        exampleJa: "再発がないことを記録で示した。",
        exampleVi: "đưa bằng chứng"
      },
      責任者説明: {
        collocationJa: "責任者説明の場／責任者説明を求める／責任者説明の機会を設ける",
        collocationVi: "buổi giải trình",
        exampleJa: "責任者説明の要点を議事録に残した。",
        exampleVi: "ghi ý chính"
      }
    },
    grammar: {
      "～を重く受け止めております": {
        structureJa:
          "重大な出来事や相手からの指摘を表す名詞＋を重く受け止めております。今回だけの不都合ではなく、相手の業務や信頼に及んだ影響まで認識していることを改まって述べる。「おります」によって、指摘を受けた後もその認識が続いていると伝える。相手が挙げた具体的な被害を自分の言葉で取り上げ、お詫びと当面の措置を続ける。補償額や取引条件について未承認の内容まで約束しないよう、今できることと判断が必要なことを分ける。",
        contrastJa:
          "取引の見直しの際のご指摘を重く受け止めております。（重大性を認識）／取引の見直しの際のご指摘を承りました。（受け付けたことを伝える）",
        contrastVi: "nhìn nhận mức độ",
        pitfallVi: "Đừng chỉ nói 承知しました"
      },
      "～させていただきたい": {
        structureJa:
          "動詞の使役形の「て形」＋いただきたいと存じます。相手の許可や協力を得て自分たちが行うことを控えめに申し出る。相手の時間を頂いて訪問したり、今後の報告の頻度を相談したりする場面で使う。すでに自社の責任で行うべき作業をすべてこの形にすると、許可がなければ動かないように響く場合がある。「手配いたします」と言い切る部分と、相手の都合を確かめる部分を分ける。",
        contrastJa:
          "取引の見直しについて直接ご説明させていただきたいと存じます。（機会をお願いする）／取引の見直しについて本日中に調査いたします。（自社の行動を約束する）",
        contrastVi: "xin phép hay cam kết",
        pitfallVi: "Không dùng để nhờ khách làm"
      }
    },
    productionTasks: [
      {
        promptJa:
          "納品先が契約の終了を検討しています。遅れの重大性を認め、代替品と原因説明の予定を提示してください",
        promptVi: "Giữ hợp đồng",
        modelJa:
          "度重なる納品の遅れを重く受け止めております。代替品は本日手配いたします。明日は責任者から原因と再発防止策をご説明します。",
        modelVi: "nay lo, mai gặp"
      },
      {
        promptJa:
          "顧客は費用負担と改善の継続を心配しています。承認の必要性を述べ、継続して報告する許可を求めてください",
        promptVi: "Giữ hợp đồng",
        modelJa:
          "補償案は損失の内容を確認し、社内承認を得てご提示します。改善状況は週次でご報告させていただいてもよろしいでしょうか。",
        modelVi: "duyệt rồi báo"
      }
    ]
  }
};
