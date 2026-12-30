import type { PilotLesson } from "../index.js";

export const J2_W01: Readonly<Record<string, PilotLesson>> = {
  "j2-w01-l02": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "方式の変更は営業が決めるのですか。",
        reading: "ほうしきのへんこうはえいぎょうがきめるのですか。",
        vietnamese: "Kinh doanh quyết đổi phương thức à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "技術判断は開発部に委ねます。営業にはお客様のご希望を確認してもらいます。",
        reading:
          "ぎじゅつはんだんはかいはつぶにゆだねます。えいぎょうにはおきゃくさまのごきぼうをかくにんしてもらいます。",
        vietnamese: "Kỹ thuật giao phát triển, kinh doanh hỏi ý khách."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、費用が増える場合も開発だけで決めますか。",
        reading: "では、ひようがふえるばあいもかいはつだけできめますか。",
        vietnamese: "Tăng phí cũng để phát triển tự quyết?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "いえ、予算を超える場合は、私から部長にご相談します。",
        reading: "いえ、よさんをこえるばあいは、わたしからぶちょうにごそうだんします。",
        vietnamese: "Không, vượt ngân sách tôi hỏi trưởng phòng."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "判断の材料として、今の方式との比較が必要ですね。",
        reading: "はんだんのざいりょうとして、いまのほうしきとのひかくがひつようですね。",
        vietnamese: "Cần so với cách hiện tại."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、費用と納期への影響を一覧にしてお持ちします。",
        reading: "はい、ひようとのうきへのえいきょうをいちらんにしておもちします。",
        vietnamese: "Tôi sẽ lập bảng ảnh hưởng phí và hạn."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "品質保証にはいつ声をかけますか。",
        reading: "ひんしつほしょうにはいつこえをかけますか。",
        vietnamese: "Khi nào báo QA?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "方式を選ぶ前に、検査の条件を出してもらいます。",
        reading: "ほうしきをえらぶまえに、けんさのじょうけんをだしてもらいます。",
        vietnamese: "Trước khi chọn, xin họ điều kiện kiểm."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "それなら、後から検査をやり直さずに済みそうです。",
        reading: "それなら、あとからけんさをやりなおさずにすみそうです。",
        vietnamese: "Vậy khỏi kiểm lại về sau."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "まずは本日の会議で、各部門の役割を確認いたします。",
        reading: "まずはほんじつのかいぎで、かくぶもんのやくわりをかくにんいたします。",
        vietnamese: "Họp hôm nay sẽ rà vai trò từng bên."
      }
    ],
    vocabulary: {
      推進体制: {
        collocationJa: "推進体制を整える／推進体制を構築する／推進体制の強化",
        collocationVi: "lập / xây / củng cố cơ cấu",
        exampleJa: "方式を決める前に専門家が参加できる推進体制を整えた。",
        exampleVi: "lập nhóm chuyên môn"
      },
      権限: {
        collocationJa: "権限を委ねる／権限を行使する／権限の範囲を超える",
        collocationVi: "giao / dùng / vượt quyền",
        exampleJa: "方式を選ぶ権限と予算を増やす権限は別だ。",
        exampleVi: "tách hai quyền"
      },
      責任範囲: {
        collocationJa: "責任範囲を明示する／責任範囲を定める／双方の責任範囲",
        collocationVi: "nêu / định / phạm vi hai bên",
        exampleJa: "検査方法の選定までが技術者の責任範囲に含まれる。",
        exampleVi: "kể cả chọn cách kiểm"
      },
      部門横断: {
        collocationJa: "部門横断で取り組む／部門横断のチーム／部門横断で連携する",
        collocationVi: "làm / đội / phối hợp liên phòng",
        exampleJa: "新方式の費用を部門横断の会議で比較した。",
        exampleVi: "so chi phí"
      },
      意思決定: {
        collocationJa: "意思決定を支える／意思決定を下す／意思決定の過程を記録する",
        collocationVi: "giúp / ra quyết định / ghi quá trình",
        exampleJa: "二つの方式の比較表が部長の意思決定を支えた。",
        exampleVi: "bảng so sánh"
      },
      調整役: {
        collocationJa: "調整役を務める／調整役を買って出る／双方の調整役を担う",
        collocationVi: "làm / tự nhận / điều phối đôi bên",
        exampleJa: "費用と性能の両方に詳しい社員を調整役に選んだ。",
        exampleVi: "chọn người am hiểu"
      }
    },
    grammar: {
      "～を担う": {
        structureJa:
          "役割や責任を表す名詞に「を担う」を付け、組織に欠かせない役目を引き受けることを表す。主語には人だけでなく部署も立てられるので、「開発部が技術判断を担う」のように、どの部署が決めるのかをはっきり示せる。自分が任せる側なら「判断を開発部に委ねる」、受け持つ側から述べるなら「判断を担う」となる。例：今回の案件では、品質保証が検査条件の確認を担う。／費用と納期の比較は、プロジェクトリーダーが担うことになりました。",
        contrastJa:
          "技術判断は開発部が担います。（受け持つ部署を主語にする）／技術判断は開発部に委ねます。（任せる側から述べる）",
        contrastVi: "bên nhận / bên giao",
        pitfallVi: "委ねる dùng に"
      },
      "～において": {
        structureJa:
          "「技術面において」のように、判断が及ぶ分野を示すことができる。この場合は場所の意味ではなく、「技術に関してはここまで」という線引きになる。会話なら「技術面では」で足りるが、役割を決める文書や会議のまとめでは「において」を使うと改まった調子になる。例：費用面においては、部長の判断を仰ぐ必要がある。",
        contrastJa:
          "技術面において開発部の判断を優先します。（会議のまとめに書く）／技術のことは開発部に聞いてください。（席で気軽に伝える）",
        contrastVi: "trang trọng / đời thường",
        pitfallVi: "Khi nói dùng では"
      }
    },
    productionTasks: [
      {
        promptJa: "検査装置の選定について、専門的な判断をどの部門に任せるか明言してください。",
        promptVi: "Giao quyền",
        modelJa: "機器の性能に関する判断は品質保証部に委ねます。",
        modelVi: "giao QA"
      },
      {
        promptJa: "工法の変更について、技術面の判断を誰に任せるか現場に伝えてください。",
        promptVi: "Giao kỹ thuật",
        modelJa: "施工上の判断は工事部に委ねます。",
        modelVi: "giao thi công"
      }
    ]
  },
  "j2-w01-l03": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "新しい画面に変わると、今の利用者は困りませんか。",
        reading: "あたらしいがめんにかわると、いまのりようしゃはこまりませんか。",
        vietnamese: "Màn hình mới có gây khó cho người dùng?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "顧客影響については営業と協議します。特に入力の手順が変わる点が心配です。",
        reading:
          "こきゃくえいきょうについてはえいぎょうときょうぎします。とくににゅうりょくのてじゅんがかわるてんがしんぱいです。",
        vietnamese: "Tôi bàn với kinh doanh. Lo nhất là đổi thao tác nhập."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "営業からは、どんな情報が必要ですか。",
        reading: "えいぎょうからは、どんなじょうほうがひつようですか。",
        vietnamese: "Cần kinh doanh cho tin gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "今の画面を毎日お使いのお客様の一覧をいただきたいです。",
        reading: "いまのがめんをまいにちおつかいのおきゃくさまのいちらんをいただきたいです。",
        vietnamese: "Danh sách khách dùng hằng ngày."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "一覧だけで使い方までわかるでしょうか。",
        reading: "いちらんだけでつかいかたまでわかるでしょうか。",
        vietnamese: "Có đủ để biết cách họ dùng không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "利用の多いお客様には、営業を通じてお話を伺います。",
        reading: "りようのおおいおきゃくさまには、えいぎょうをつうじておはなしをうかがいます。",
        vietnamese: "Khách dùng nhiều thì hỏi qua kinh doanh."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "その際、説明会の希望も聞いてください。",
        reading: "そのさい、せつめいかいのきぼうもきいてください。",
        vietnamese: "Hỏi cả nhu cầu dự buổi hướng dẫn."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、個別の説明が必要かどうかも確認します。",
        reading: "はい、こべつのせつめいがひつようかどうかもかくにんします。",
        vietnamese: "Vâng, cả việc cần hướng dẫn riêng."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "結果は開発にも伝えてもらえますか。",
        reading: "けっかはかいはつにもつたえてもらえますか。",
        vietnamese: "Báo kết quả cho phát triển nhé?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "次の設計会議において、私からご報告いたします。",
        reading: "つぎのせっけいかいぎにおいて、わたしからごほうこくいたします。",
        vietnamese: "Tôi sẽ báo tại họp thiết kế tới."
      }
    ],
    vocabulary: {
      推進体制: {
        collocationJa: "推進体制を整える／推進体制を構築する／推進体制の強化",
        collocationVi: "lập / xây / củng cố cơ cấu",
        exampleJa: "新画面の導入に向けて利用者の声を反映できる推進体制を組んだ。",
        exampleVi: "lắng nghe người dùng"
      },
      権限: {
        collocationJa: "権限を委ねる／権限を行使する／権限の範囲を超える",
        collocationVi: "giao / dùng / vượt quyền",
        exampleJa: "利用者の一覧を閲覧する権限は営業の担当者に限られる。",
        exampleVi: "chỉ kinh doanh xem"
      },
      責任範囲: {
        collocationJa: "責任範囲を明示する／責任範囲を定める／双方の責任範囲",
        collocationVi: "nêu / định / phạm vi hai bên",
        exampleJa: "説明会の後の問い合わせも窓口の責任範囲だ。",
        exampleVi: "kể cả sau tập huấn"
      },
      部門横断: {
        collocationJa: "部門横断で取り組む／部門横断のチーム／部門横断で連携する",
        collocationVi: "làm / đội / phối hợp liên phòng",
        exampleJa: "操作性の改善には部門横断で利用記録を分析する必要がある。",
        exampleVi: "phân tích nhật ký"
      },
      意思決定: {
        collocationJa: "意思決定を支える／意思決定を下す／意思決定の過程を記録する",
        collocationVi: "giúp / ra quyết định / ghi quá trình",
        exampleJa: "利用者の意見を設計段階の意思決定に生かした。",
        exampleVi: "dùng phản hồi"
      },
      調整役: {
        collocationJa: "調整役を務める／調整役を買って出る／双方の調整役を担う",
        collocationVi: "làm / tự nhận / điều phối đôi bên",
        exampleJa: "説明会では営業が利用者と開発者の調整役を務めた。",
        exampleVi: "kết nối hai bên"
      }
    },
    grammar: {
      "～を担う": {
        structureJa:
          "前に来る名詞には「窓口」「橋渡し」「中核」など、全体の中での働きを示す語が多い。「電話」や「入力」のような一回の動作は来ない。今もその役目に就いていると言うときは「担っています」を使う。「営業はお客様との窓口を担っています」と言えば、責任が続いていることまで伝わる。例：営業と開発の橋渡しを担う人が、一人は必要だ。／営業は、お客様の声を設計会議に届ける役目も担っている。",
        contrastJa:
          "営業がお客様との窓口を担っています。（続いている役目）／営業がお客様に電話をかけています。（今している動作）",
        contrastVi: "vai trò / động tác",
        pitfallVi: "Không nói 電話を担う"
      },
      "～において": {
        structureJa:
          "会議や式典を表す名詞に付けて、正式な場で何かが行われることを示す。後ろには報告する、決める、発表するといった動作が続く。物がある場所を言う「会議室に資料がある」の「に」とは入れ替えられない。机や自分の席のような身近な場所にも合わず、普通の「で」を使う。例：利用者向けの説明会において、入力の新しい手順を紹介した。／利用の多いお客様を集めた個別の説明会においても、同じ質問が多く出ました。",
        contrastJa:
          "次の設計会議において調査の結果を報告します。（行われる場）／調査の結果は会議室にあります。（置いてある場所）",
        contrastVi: "nơi diễn ra / nơi để",
        pitfallVi: "Đồ ở đâu dùng に"
      }
    },
    productionTasks: [
      {
        promptJa: "受付時間の短縮について、利用者への影響をどこと検討するか説明してください。",
        promptVi: "Hỏi ý kiến",
        modelJa: "利用者への影響については窓口の担当者と協議します。",
        modelVi: "bàn với quầy"
      },
      {
        promptJa:
          "料金体系の見直しについて、既存の契約者への影響をどの部門と話し合うか述べてください。",
        promptVi: "Bàn tác động",
        modelJa: "既存のお客様への影響については営業と協議します。",
        modelVi: "bàn với kinh doanh"
      }
    ]
  },
  "j2-w01-l04": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "営業は納期を守りたいそうですが、品質保証は延期を求めています。",
        reading:
          "えいぎょうはのうきをまもりたいそうですが、ひんしつほしょうはえんきをもとめています。",
        vietnamese: "Kinh doanh giữ hạn, còn QA đòi hoãn."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "意見が分かれた場合は私が論点を整理します。今回は検査の期間が問題ですね。",
        reading:
          "いけんがわかれたばあいはわたしがろんてんをせいりします。こんかいはけんさのきかんがもんだいですね。",
        vietnamese: "Bất đồng thì tôi xếp luận điểm. Lần này vướng thời gian kiểm."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "検査そのものを短くするのは難しいですよ。",
        reading: "けんさそのものをみじかくするのはむずかしいですよ。",
        vietnamese: "Khó rút ngắn khâu kiểm lắm."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "検査はそのままで、納品を二回に分けてはいかがでしょうか。",
        reading: "けんさはそのままで、のうひんをにかいにわけてはいかがでしょうか。",
        vietnamese: "Giữ khâu kiểm, giao hai đợt nhé?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "先に何を納めるかで、また意見が分かれそうです。",
        reading: "さきになにをおさめるかで、またいけんがわかれそうです。",
        vietnamese: "Giao gì trước lại dễ bất đồng."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "営業には、お客様がすぐに必要とされる機能を確認してもらいます。",
        reading:
          "えいぎょうには、おきゃくさまがすぐにひつようとされるきのうをかくにんしてもらいます。",
        vietnamese: "Nhờ kinh doanh hỏi khách cần gấp gì."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "品質保証の立場からは、機能ごとに検査できるかが気になります。",
        reading: "ひんしつほしょうのたちばからは、きのうごとにけんさできるかがきになります。",
        vietnamese: "QA lo có kiểm riêng từng chức năng được không."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "そこは開発部に確認し、可能な組み合わせをお示しします。",
        reading: "そこはかいはつぶにかくにんし、かのうなくみあわせをおしめしします。",
        vietnamese: "Tôi hỏi phát triển rồi nêu cách ghép."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "両方の条件がそろってから判断しましょう。",
        reading: "りょうほうのじょうけんがそろってからはんだんしましょう。",
        vietnamese: "Đủ điều kiện hai bên hãy quyết."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、明日の会議までに二つの条件をまとめます。",
        reading: "では、あしたのかいぎまでにふたつのじょうけんをまとめます。",
        vietnamese: "Trước họp mai tôi gom cả hai."
      }
    ],
    vocabulary: {
      推進体制: {
        collocationJa: "推進体制を整える／推進体制を構築する／推進体制の強化",
        collocationVi: "lập / xây / củng cố cơ cấu",
        exampleJa: "二回に分けて納品するため、工場を含めた推進体制に切り替えた。",
        exampleVi: "thêm nhà máy"
      },
      権限: {
        collocationJa: "権限を委ねる／権限を行使する／権限の範囲を超える",
        collocationVi: "giao / dùng / vượt quyền",
        exampleJa: "納品日を変更する権限がないため、上司の判断を仰いだ。",
        exampleVi: "xin cấp trên"
      },
      責任範囲: {
        collocationJa: "責任範囲を明示する／責任範囲を定める／双方の責任範囲",
        collocationVi: "nêu / định / phạm vi hai bên",
        exampleJa: "初回の納品後に保守担当の責任範囲を広げた。",
        exampleVi: "mở rộng bảo trì"
      },
      部門横断: {
        collocationJa: "部門横断で取り組む／部門横断のチーム／部門横断で連携する",
        collocationVi: "làm / đội / phối hợp liên phòng",
        exampleJa: "納期の短縮を目指し、部門横断で検査の順序を見直した。",
        exampleVi: "đổi thứ tự"
      },
      意思決定: {
        collocationJa: "意思決定を支える／意思決定を下す／意思決定の過程を記録する",
        collocationVi: "giúp / ra quyết định / ghi quá trình",
        exampleJa: "納品を分けるという意思決定に至った経緯を記録した。",
        exampleVi: "ghi lý do"
      },
      調整役: {
        collocationJa: "調整役を務める／調整役を買って出る／双方の調整役を担う",
        collocationVi: "làm / tự nhận / điều phối đôi bên",
        exampleJa: "工場との調整役を引き受けた課長が納品の順序を提案した。",
        exampleVi: "đề xuất thứ tự"
      }
    },
    grammar: {
      "～を担う": {
        structureJa:
          "会議で自分から役目を引き受けるときは「私が論点の整理を担います」と「が」を使う。ほかの人ではなく私が、という意味が加わり、誰に任せるかを決める場面に合う。整理する、調整するといった動作は「論点の整理」のように名詞にし、「の」でつないでから「を担う」を続ける。例：品質保証は、出荷してよいかどうかを見極める役目を担っている。",
        contrastJa:
          "論点の整理は私が担います。（役目を買って出る）／私は論点の整理を担っています。（自分の担当を紹介する）",
        contrastVi: "xung phong / giới thiệu",
        pitfallVi: "Đúng là 論点の整理を"
      },
      "～において": {
        structureJa:
          "後ろの名詞を説明するときは「における」に形を変え、「検査における問題点」「両部門における優先順位」のようにつなぐ。動詞にかかるときは「検査において問題が見つかった」となる。意見が分かれた会議では、どこまでの話かを「における」で絞っておくと、論点がずれにくい。例：分割納品における最大の課題は、機能の組み合わせだ。",
        contrastJa:
          "検査における問題点を整理しました。（名詞を説明する）／検査において問題が見つかりました。（動詞にかかる）",
        contrastVi: "kèm danh từ / động từ",
        pitfallVi: "Trước danh từ: における"
      }
    },
    productionTasks: [
      {
        promptJa: "予算の配分について、各部の希望が一致しない場合の自分の役割を伝えてください。",
        promptVi: "Xử lý bất đồng",
        modelJa: "意見が分かれた場合は私が各部署の要望と根拠を整理します。",
        modelVi: "tách yêu cầu"
      },
      {
        promptJa:
          "休日の当番について、希望者が同じ日に集まった場合に自分が何をするか説明してください。",
        promptVi: "Trùng lịch",
        modelJa: "希望が重なった場合は私が調整の必要な点を整理します。",
        modelVi: "lọc điểm trùng"
      }
    ]
  },
  "j2-w01-l05": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "昨日の会議の結果がまだ現場に届いていません。",
        reading: "きのうのかいぎのけっかがまだげんばにとどいていません。",
        vietnamese: "Hiện trường chưa nhận kết quả họp."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "申し訳ありません。今後、決定事項は当日中に共有します。",
        reading: "もうしわけありません。こんご、けっていじこうはとうじつちゅうにきょうゆうします。",
        vietnamese: "Xin lỗi. Từ nay quyết định báo trong ngày."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "議事録の確認に時間がかかるのではありませんか。",
        reading: "ぎじろくのかくにんにじかんがかかるのではありませんか。",
        vietnamese: "Duyệt biên bản mất thời gian mà?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "正式な議事録を待たずに、まず決まった点だけをお知らせします。",
        reading: "せいしきなぎじろくをまたずに、まずきまったてんだけをおしらせします。",
        vietnamese: "Không chờ biên bản, báo trước điểm đã chốt."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "検討中の案と混ざらないようにしてください。",
        reading: "けんとうちゅうのあんとまざらないようにしてください。",
        vietnamese: "Đừng lẫn với phương án đang xét."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、決定事項と保留事項は欄を分けて記載します。",
        reading: "はい、けっていじこうとほりゅうじこうはらんをわけてきさいします。",
        vietnamese: "Vâng, mục chốt và bảo lưu tách cột."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "会議を欠席した人にも連絡が必要ですね。",
        reading: "かいぎをけっせきしたひとにもれんらくがひつようですね。",
        vietnamese: "Cần báo cả người vắng họp."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "各部門の窓口に送り、受け取りの確認をお願いします。",
        reading: "かくぶもんのまどぐちにおくり、うけとりのかくにんをおねがいします。",
        vietnamese: "Tôi gửi đầu mối từng phòng, nhờ xác nhận."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "それなら、古い資料で作業を進める心配も減りますね。",
        reading: "それなら、ふるいしりょうでさぎょうをすすめるしんぱいもへりますね。",
        vietnamese: "Vậy bớt lo dùng bản cũ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "本日から、資料に更新日も入れておきます。",
        reading: "ほんじつから、しりょうにこうしんびもいれておきます。",
        vietnamese: "Từ nay ghi cả ngày cập nhật."
      }
    ],
    vocabulary: {
      推進体制: {
        collocationJa: "推進体制を整える／推進体制を構築する／推進体制の強化",
        collocationVi: "lập / xây / củng cố cơ cấu",
        exampleJa: "議事録の配信先から新しい推進体制に加わった部署が漏れていた。",
        exampleVi: "sót phòng mới"
      },
      権限: {
        collocationJa: "権限を委ねる／権限を行使する／権限の範囲を超える",
        collocationVi: "giao / dùng / vượt quyền",
        exampleJa: "議事録を編集する権限は記録係だけに与えた。",
        exampleVi: "chỉ thư ký sửa"
      },
      責任範囲: {
        collocationJa: "責任範囲を明示する／責任範囲を定める／双方の責任範囲",
        collocationVi: "nêu / định / phạm vi hai bên",
        exampleJa: "欠席者への連絡までを進行役の責任範囲とした。",
        exampleVi: "báo người vắng"
      },
      部門横断: {
        collocationJa: "部門横断で取り組む／部門横断のチーム／部門横断で連携する",
        collocationVi: "làm / đội / phối hợp liên phòng",
        exampleJa: "部門横断の会議では略語を避けて記録を残す。",
        exampleVi: "tránh viết tắt"
      },
      意思決定: {
        collocationJa: "意思決定を支える／意思決定を下す／意思決定の過程を記録する",
        collocationVi: "giúp / ra quyết định / ghi quá trình",
        exampleJa: "議事録には意思決定の根拠も簡潔に記す。",
        exampleVi: "ghi căn cứ"
      },
      調整役: {
        collocationJa: "調整役を務める／調整役を買って出る／双方の調整役を担う",
        collocationVi: "làm / tự nhận / điều phối đôi bên",
        exampleJa: "各部署の調整役に会議の要点を先に伝えた。",
        exampleVi: "báo đầu mối"
      }
    },
    grammar: {
      "～を担う": {
        structureJa:
          "「担う」は責任の重い役目に使う硬い言葉である。「全社への情報共有を担う」は自然だが、「議事録のコピーを担う」と言うと大げさに聞こえる。日々の実務を受け持つだけなら「担当する」、手を貸す程度なら「手伝う」で足りる。仕事の重さに合った動詞を選びたい。例：各部門の窓口が、決定事項を現場に届ける役割を担う。",
        contrastJa:
          "事務局が全社への情報共有を担っています。（組織を支える役目）／今日の議事録は私が担当します。（その日の実務）",
        contrastVi: "trọng trách / việc ngày",
        pitfallVi: "Việc nhỏ: 担当する"
      },
      "～において": {
        structureJa:
          "場所や会議だけでなく、「現時点において」「今期において」のように時期も表せる。決まったことを知らせる文書で、いつの時点の内容かを先に断っておけば、後から変わる可能性があることも伝わる。ただし「三時において」とは言えない。時刻や日付には「に」を使う。例：今期においては、議事録を待たずに要点を先に知らせる方針だ。",
        contrastJa:
          "現時点において決まっているのは次の三点です。（時期を区切る）／三時に決定事項をお知らせします。（時刻を示す）",
        contrastVi: "giai đoạn / giờ",
        pitfallVi: "Giờ, ngày dùng に"
      }
    },
    productionTasks: [
      {
        promptJa:
          "交代勤務の引き継ぎについて、次の担当者へ何をいつまでに伝えるか約束してください。",
        promptVi: "Hẹn báo tin",
        modelJa: "勤務時間の変更は当日中に次の担当者に共有します。",
        modelVi: "báo ca sau"
      },
      {
        promptJa: "出荷予定の変更について、倉庫への連絡期限を具体的に示してください。",
        promptVi: "Hẹn báo kho",
        modelJa: "確定した出荷日は当日中に倉庫へ連絡します。",
        modelVi: "báo kho"
      }
    ]
  },
  "j2-w01-review": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "試験の結果を受けて、営業が仕様の変更を提案しています。",
        reading: "しけんのけっかをうけて、えいぎょうがしようのへんこうをていあんしています。",
        vietnamese: "Có kết quả thử, kinh doanh đề xuất đổi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "全体の調整は私が担います。変更が可能かどうかは開発部に判断をお願いします。",
        reading:
          "ぜんたいのちょうせいはわたしがにないます。へんこうがかのうかどうかはかいはつぶにはんだんをおねがいします。",
        vietnamese: "Tôi điều phối. Đổi được không thì nhờ phát triển xét."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "お客様への説明は誰が担当しますか。",
        reading: "おきゃくさまへのせつめいはだれがたんとうしますか。",
        vietnamese: "Ai giải thích cho khách?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "影響の範囲を営業と協議したうえで、営業からご説明します。",
        reading:
          "えいきょうのはんいをえいぎょうときょうぎしたうえで、えいぎょうからごせつめいします。",
        vietnamese: "Bàn xong ảnh hưởng, kinh doanh giải thích."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "品質保証が今の仕様を残したいと言ったらどうしますか。",
        reading: "ひんしつほしょうがいまのしようをのこしたいといったらどうしますか。",
        vietnamese: "QA muốn giữ bản cũ thì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "私が双方の理由を整理し、会議で比較できるようにします。",
        reading: "わたしがそうほうのりゆうをせいりし、かいぎでひかくできるようにします。",
        vietnamese: "Tôi xếp lý do hai bên để họp so sánh."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "比較には、改めて試験をする時間も含めてください。",
        reading: "ひかくには、あらためてしけんをするじかんもふくめてください。",
        vietnamese: "Tính cả thời gian thử lại nhé."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "承知しました。再試験の日程は品質保証に確認します。",
        reading: "しょうちしました。さいしけんのにっていはひんしつほしょうにかくにんします。",
        vietnamese: "Vâng, lịch thử lại tôi hỏi QA."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "結論が出たら、その日のうちに工場にも知らせてください。",
        reading: "けつろんがでたら、そのひのうちにこうじょうにもしらせてください。",
        vietnamese: "Có kết luận thì báo xưởng trong ngày."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、決まった内容と変更後の図面を一緒に送ります。",
        reading: "はい、きまったないようとへんこうごのずめんをいっしょにおくります。",
        vietnamese: "Vâng, gửi nội dung chốt kèm bản vẽ mới."
      }
    ],
    vocabulary: {
      推進体制: {
        collocationJa: "推進体制を整える／推進体制を構築する／推進体制の強化",
        collocationVi: "lập / xây / củng cố cơ cấu",
        exampleJa: "仕様を再検討する間も従来の推進体制を維持した。",
        exampleVi: "giữ cơ cấu cũ"
      },
      権限: {
        collocationJa: "権限を委ねる／権限を行使する／権限の範囲を超える",
        collocationVi: "giao / dùng / vượt quyền",
        exampleJa: "図面を承認する権限を持つ部長に原案を届けた。",
        exampleVi: "trình bản gốc"
      },
      責任範囲: {
        collocationJa: "責任範囲を明示する／責任範囲を定める／双方の責任範囲",
        collocationVi: "nêu / định / phạm vi hai bên",
        exampleJa: "再試験の費用を巡り両社の責任範囲を契約書で確かめた。",
        exampleVi: "rà hợp đồng"
      },
      部門横断: {
        collocationJa: "部門横断で取り組む／部門横断のチーム／部門横断で連携する",
        collocationVi: "làm / đội / phối hợp liên phòng",
        exampleJa: "部門横断の検討会に図面の作成者を招いた。",
        exampleVi: "mời người vẽ"
      },
      意思決定: {
        collocationJa: "意思決定を支える／意思決定を下す／意思決定の過程を記録する",
        collocationVi: "giúp / ra quyết định / ghi quá trình",
        exampleJa: "再試験の期間が仕様変更の意思決定を左右した。",
        exampleVi: "thời gian chi phối"
      },
      調整役: {
        collocationJa: "調整役を務める／調整役を買って出る／双方の調整役を担う",
        collocationVi: "làm / tự nhận / điều phối đôi bên",
        exampleJa: "設計と検査の間に立つ調整役には双方の資料を渡した。",
        exampleVi: "gửi cả hai bản"
      }
    },
    grammar: {
      "～を担う": {
        structureJa:
          "役目が移ったことを説明するときは、「これまで営業が担ってきた」「今後は開発部が担う」と時間を示す。「担ってきた」には、長く支えてくれた相手への敬意もこもる。途中で担当が替わる案件でも、前の担当を下げずに引き継ぎを伝えられる。新しく決まった役目には「担うことになりました」を使う。例：長年この製品の試験を担ってきた技術者に、意見を聞いた。",
        contrastJa:
          "お客様への説明は営業が担ってきました。（続けてきた役目）／今回から品質保証も説明を担うことになりました。（新しく決まった役目）",
        contrastVi: "làm lâu nay / mới nhận",
        pitfallVi: "Việc mới: không 担ってきた"
      },
      "～において": {
        structureJa:
          "「も」を付けた「においても」は、ほかの場面と同じことが当てはまるという意味になる。「再試験においても同じ基準を適用する」なら、最初の試験と条件は変わらない。反対に「においては」は、ほかと区別してその場面だけを取り上げる。一文字で適用の範囲が変わるため、議事録では特に注意する。例：工場への連絡においても、変更後の図面を必ず添える。",
        contrastJa:
          "再試験においても同じ基準を使います。（前回と変わらない）／再試験においては別の基準を使います。（今回だけ変える）",
        contrastVi: "cũng vậy / riêng lần này",
        pitfallVi: "も gộp thêm, は tách ra"
      }
    },
    productionTasks: [
      {
        promptJa: "包装材料の変更について、全体の調整と強度の判断を分けて担当を示してください。",
        promptVi: "Phân vai",
        modelJa: "全体調整は私が担い、強度の判断は開発部に委ねます。",
        modelVi: "giao xét độ bền"
      },
      {
        promptJa:
          "店舗の統合について、利用者への影響を検討する相手と結果を知らせる期限を伝えてください。",
        promptVi: "Hẹn thông báo",
        modelJa: "利用者への影響は営業と協議し、決定事項は当日中に共有します。",
        modelVi: "bàn rồi báo"
      }
    ]
  },
  "j2-w01-checkpoint": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "来週の出荷を止めるかどうか、誰に相談すればいいですか。",
        reading: "らいしゅうのしゅっかをとめるかどうか、だれにそうだんすればいいですか。",
        vietnamese: "Có dừng xuất hàng tuần tới không, hỏi ai?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "私が調整の窓口を務めます。まず、不具合の内容をお聞かせください。",
        reading:
          "わたしがちょうせいのまどぐちをつとめます。まず、ふぐあいのないようをおきかせください。",
        vietnamese: "Tôi là đầu mối. Xin cho biết lỗi gì."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "一部の製品で、電源が入らないことがあります。",
        reading: "いちぶのせいひんで、でんげんがはいらないことがあります。",
        vietnamese: "Một số máy có lúc không lên nguồn."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "原因の特定は開発部に任せ、品質保証には出荷の可否を確認します。",
        reading:
          "げんいんのとくていはかいはつぶにまかせ、ひんしつほしょうにはしゅっかのかひをかくにんします。",
        vietnamese: "Phát triển tìm nguyên nhân, QA xét việc xuất."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "すでに注文を受けた分はどうしますか。",
        reading: "すでにちゅうもんをうけたぶんはどうしますか。",
        vietnamese: "Đơn đã nhận thì tính sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "営業と相談し、お客様ごとに納期への影響を確認いたします。",
        reading:
          "えいぎょうとそうだんし、おきゃくさまごとにのうきへのえいきょうをかくにんいたします。",
        vietnamese: "Tôi cùng kinh doanh rà hạn từng khách."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "営業が出荷を急いでも、安全を優先してください。",
        reading: "えいぎょうがしゅっかをいそいでも、あんぜんをゆうせんしてください。",
        vietnamese: "Kinh doanh giục vẫn ưu tiên an toàn."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese:
          "もちろんです。意見が分かれたら、私が安全上の問題と納期の問題を分けて整理します。",
        reading:
          "もちろんです。いけんがわかれたら、わたしがあんぜんじょうのもんだいとのうきのもんだいをわけてせいりします。",
        vietnamese: "Vâng. Bất đồng thì tôi tách an toàn và hạn giao."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "判断が出るまでは、倉庫で保管しておきましょう。",
        reading: "はんだんがでるまでは、そうこでほかんしておきましょう。",
        vietnamese: "Chưa quyết thì cứ giữ ở kho."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、保管の指示をすぐに出し、最終判断は会議の当日中に全員に伝えます。",
        reading:
          "では、ほかんのしじをすぐにだし、さいしゅうはんだんはかいぎのとうじつちゅうにぜんいんにつたえます。",
        vietnamese: "Tôi lệnh giữ ngay; quyết định cuối báo mọi người trong ngày họp."
      }
    ],
    vocabulary: {
      推進体制: {
        collocationJa: "推進体制を整える／推進体制を構築する／推進体制の強化",
        collocationVi: "lập / xây / củng cố cơ cấu",
        exampleJa: "出荷再開に向けた推進体制には倉庫の責任者も参加する。",
        exampleVi: "thêm trưởng kho"
      },
      権限: {
        collocationJa: "権限を委ねる／権限を行使する／権限の範囲を超える",
        collocationVi: "giao / dùng / vượt quyền",
        exampleJa: "安全に疑問があれば現場にも出荷を止める権限がある。",
        exampleVi: "xưởng được dừng giao"
      },
      責任範囲: {
        collocationJa: "責任範囲を明示する／責任範囲を定める／双方の責任範囲",
        collocationVi: "nêu / định / phạm vi hai bên",
        exampleJa: "保管中の破損に関する責任範囲は倉庫との契約で定めた。",
        exampleVi: "quy định hư hại"
      },
      部門横断: {
        collocationJa: "部門横断で取り組む／部門横断のチーム／部門横断で連携する",
        collocationVi: "làm / đội / phối hợp liên phòng",
        exampleJa: "不具合の原因を探るため部門横断の調査班を設けた。",
        exampleVi: "lập tổ điều tra"
      },
      意思決定: {
        collocationJa: "意思決定を支える／意思決定を下す／意思決定の過程を記録する",
        collocationVi: "giúp / ra quyết định / ghi quá trình",
        exampleJa: "緊急時の意思決定が遅れないように代理の責任者を置いた。",
        exampleVi: "cử người thay"
      },
      調整役: {
        collocationJa: "調整役を務める／調整役を買って出る／双方の調整役を担う",
        collocationVi: "làm / tự nhận / điều phối đôi bên",
        exampleJa: "出荷停止の連絡が重複しないよう調整役を一人に絞った。",
        exampleVi: "một đầu mối"
      }
    },
    grammar: {
      "～を担う": {
        structureJa:
          "急ぎの場面では、分担を一文で示せると早い。「原因の特定は開発部が、出荷の判断は品質保証が担います」のように、役目を「は」で並べ、受け持つ側を「が」で示せば、同じ動詞は最後に一度だけ言えばよい。誰の役目かが抜けると、二つの部署が互いに相手の仕事だと思い込むおそれがある。例：お客様への連絡は営業が、保管の指示は私が担います。",
        contrastJa:
          "原因の特定は開発部が、出荷の判断は品質保証が担います。（二つに分ける）／原因の特定も出荷の判断も品質保証が担います。（一か所にまとめる）",
        contrastVi: "chia hai nơi / gộp một",
        pitfallVi: "Nêu rõ ai bằng が"
      },
      "～において": {
        structureJa:
          "「出荷前の段階において」のように、流れの中の一点を取り上げる使い方がある。不具合の報告でどこで見つかったのかを示すと、お客様に届いたかどうかがすぐに分かる。一方、「電話で知らせる」のように手段を表す「で」は、「において」に置き換えられない。例：製造の過程において電源の部品が傷ついた可能性がある。／検査の段階においては問題がなく、倉庫で保管している間に見つかりました。",
        contrastJa:
          "出荷前の段階において不良が見つかりました。（見つかった段階）／不良が見つかったことを電話で知らせました。（知らせた手段）",
        contrastVi: "giai đoạn / phương tiện",
        pitfallVi: "Phương tiện dùng で"
      }
    },
    productionTasks: [
      {
        promptJa:
          "回収の要否について、安全性を判断する部署と意見が割れたときの自分の役割を述べてください。",
        promptVi: "Xét an toàn",
        modelJa: "安全性の判断は品質保証部に委ね、意見が分かれた場合は私が論点を整理します。",
        modelVi: "QA xét an toàn"
      },
      {
        promptJa:
          "保守作業の延期について、全体の調整役、協議の相手、結果の共有期限を一度に示してください。",
        promptVi: "Hoãn bảo trì",
        modelJa: "私が全体調整を担い、顧客への影響を営業と協議して当日中に結果を共有します。",
        modelVi: "điều phối và báo"
      }
    ]
  }
};
