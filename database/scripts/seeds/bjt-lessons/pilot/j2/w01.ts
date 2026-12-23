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
        vietnamese: "Kinh doanh đổi cách làm?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "技術判断は開発部に委ねます。営業にはお客様のご希望を確認してもらいます。",
        reading:
          "ぎじゅつはんだんはかいはつぶにゆだねます。えいぎょうにはおきゃくさまのごきぼうをかくにんしてもらいます。",
        vietnamese: "Kỹ thuật giao phát triển."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、費用が増える場合も開発だけで決めますか。",
        reading: "では、ひようがふえるばあいもかいはつだけできめますか。",
        vietnamese: "Kể cả tăng phí?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "いえ、予算を超える場合は、私から部長にご相談します。",
        reading: "いえ、よさんをこえるばあいは、わたしからぶちょうにごそうだんします。",
        vietnamese: "Vượt dự toán sẽ xin ý kiến."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "判断の材料として、今の方式との比較が必要ですね。",
        reading: "はんだんのざいりょうとして、いまのほうしきとのひかくがひつようですね。",
        vietnamese: "Cần so với cách cũ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、費用と納期への影響を一覧にしてお持ちします。",
        reading: "はい、ひようとのうきへのえいきょうをいちらんにしておもちします。",
        vietnamese: "Tôi sẽ lập bảng."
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
        vietnamese: "Xin tiêu chí trước."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "それなら、後から検査をやり直さずに済みそうです。",
        reading: "それなら、あとからけんさをやりなおさずにすみそうです。",
        vietnamese: "Đỡ kiểm lại."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "まずは本日の会議で、各部門の役割を確認いたします。",
        reading: "まずはほんじつのかいぎで、かくぶもんのやくわりをかくにんいたします。",
        vietnamese: "Hôm nay chốt vai trò."
      }
    ],
    vocabulary: {
      推進体制: {
        collocationJa: "推進体制を整える／推進体制を構築する／推進体制の強化",
        collocationVi: "lập cơ cấu",
        exampleJa: "方式を決める前に専門家が参加できる推進体制を整えた。",
        exampleVi: "lập nhóm chuyên môn"
      },
      権限: {
        collocationJa: "権限を委ねる／権限を行使する／権限の範囲を超える",
        collocationVi: "ủy quyền",
        exampleJa: "方式を選ぶ権限と予算を増やす権限は別だ。",
        exampleVi: "tách hai quyền"
      },
      責任範囲: {
        collocationJa: "責任範囲を明示する／責任範囲を定める／双方の責任範囲",
        collocationVi: "nêu trách nhiệm",
        exampleJa: "検査方法の選定までが技術者の責任範囲に含まれる。",
        exampleVi: "kể cả chọn cách kiểm"
      },
      部門横断: {
        collocationJa: "部門横断で取り組む／部門横断のチーム／部門横断で連携する",
        collocationVi: "liên phòng",
        exampleJa: "新方式の費用を部門横断の会議で比較した。",
        exampleVi: "so chi phí"
      },
      意思決定: {
        collocationJa: "意思決定を支える／意思決定を下す／意思決定の過程を記録する",
        collocationVi: "hỗ trợ quyết định",
        exampleJa: "二つの方式の比較表が部長の意思決定を支えた。",
        exampleVi: "bảng so sánh"
      },
      調整役: {
        collocationJa: "調整役を務める／調整役を買って出る／双方の調整役を担う",
        collocationVi: "điều phối",
        exampleJa: "費用と性能の両方に詳しい社員を調整役に選んだ。",
        exampleVi: "chọn người am hiểu"
      }
    },
    grammar: {
      "～を担う": {
        structureJa:
          "重要な役割や責任を表す名詞＋を担う。組織の中で誰が中心となってその仕事を引き受けるのかを明示する。会議で自分の役割を申し出るときには「私が」と主語を示すと分担が伝わりやすい。「誰が何を担うか」の順で述べた後、判断を他部署に委ねる部分を補うと、調整する立場と最終的に決定する立場との違いも明確になる。細かい作業を一つ頼まれただけなら「担当します」のほうが自然。",
        contrastJa:
          "方式の選定では私が調整役を担います。（責任を持って進める）／方式の選定では私も調整を手伝います。（ほかの担当者を支える）",
        contrastVi: "chính hay phụ",
        pitfallVi: "Việc vặt dùng 手伝う"
      },
      "～において": {
        structureJa:
          "場面や活動の範囲を示す名詞＋において。改まった説明で判断や行動が行われる場を指定する。後ろに名詞を続けてその範囲を限定する場合は「における」に変える。例えば「会議において決める」は決める場を示し、「会議における決定」はどの決定を指すかを示す。相手に届ける先を言う場合は「営業部に連絡する」のように助詞の「に」を使う。",
        contrastJa:
          "方式の選定において注意すべき点を確認します。（動詞を修飾）／方式の選定における注意点を確認します。（名詞を修飾）",
        contrastVi: "bổ nghĩa khác nhau",
        pitfallVi: "Trước danh từ dùng における"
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
        vietnamese: "Người dùng có khó không?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "顧客影響については営業と協議します。特に入力の手順が変わる点が心配です。",
        reading:
          "こきゃくえいきょうについてはえいぎょうときょうぎします。とくににゅうりょくのてじゅんがかわるてんがしんぱいです。",
        vietnamese: "Sẽ bàn với kinh doanh."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "営業からは、どんな情報が必要ですか。",
        reading: "えいぎょうからは、どんなじょうほうがひつようですか。",
        vietnamese: "Cần tin gì?"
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
        vietnamese: "Biết cách dùng sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "利用の多いお客様には、営業を通じてお話を伺います。",
        reading: "りようのおおいおきゃくさまには、えいぎょうをつうじておはなしをうかがいます。",
        vietnamese: "Sẽ hỏi khách dùng nhiều."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "その際、説明会の希望も聞いてください。",
        reading: "そのさい、せつめいかいのきぼうもきいてください。",
        vietnamese: "Hỏi cả nhu cầu tập huấn."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、個別の説明が必要かどうかも確認します。",
        reading: "はい、こべつのせつめいがひつようかどうかもかくにんします。",
        vietnamese: "Vâng, cả hướng dẫn riêng."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "結果は開発にも伝えてもらえますか。",
        reading: "けっかはかいはつにもつたえてもらえますか。",
        vietnamese: "Báo cả phát triển nhé."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "次の設計会議において、私からご報告いたします。",
        reading: "つぎのせっけいかいぎにおいて、わたしからごほうこくいたします。",
        vietnamese: "Tôi báo ở cuộc họp tới."
      }
    ],
    vocabulary: {
      推進体制: {
        collocationJa: "推進体制を整える／推進体制を構築する／推進体制の強化",
        collocationVi: "lập cơ cấu",
        exampleJa: "新画面の導入に向けて利用者の声を反映できる推進体制を組んだ。",
        exampleVi: "lắng nghe người dùng"
      },
      権限: {
        collocationJa: "権限を委ねる／権限を行使する／権限の範囲を超える",
        collocationVi: "ủy quyền",
        exampleJa: "利用者の一覧を閲覧する権限は営業の担当者に限られる。",
        exampleVi: "chỉ kinh doanh xem"
      },
      責任範囲: {
        collocationJa: "責任範囲を明示する／責任範囲を定める／双方の責任範囲",
        collocationVi: "nêu trách nhiệm",
        exampleJa: "説明会の後の問い合わせも窓口の責任範囲だ。",
        exampleVi: "kể cả sau tập huấn"
      },
      部門横断: {
        collocationJa: "部門横断で取り組む／部門横断のチーム／部門横断で連携する",
        collocationVi: "liên phòng",
        exampleJa: "操作性の改善には部門横断で利用記録を分析する必要がある。",
        exampleVi: "phân tích nhật ký"
      },
      意思決定: {
        collocationJa: "意思決定を支える／意思決定を下す／意思決定の過程を記録する",
        collocationVi: "hỗ trợ quyết định",
        exampleJa: "利用者の意見を設計段階の意思決定に生かした。",
        exampleVi: "dùng phản hồi"
      },
      調整役: {
        collocationJa: "調整役を務める／調整役を買って出る／双方の調整役を担う",
        collocationVi: "điều phối",
        exampleJa: "説明会では営業が利用者と開発者の調整役を務めた。",
        exampleVi: "kết nối hai bên"
      }
    },
    grammar: {
      "～を担う": {
        structureJa:
          "重要な役割や責任を表す名詞＋を担う。組織の中で誰が中心となってその仕事を引き受けるのかを明示する。会議で自分の役割を申し出るときには「私が」と主語を示すと分担が伝わりやすい。「誰が何を担うか」の順で述べた後、判断を他部署に委ねる部分を補うと、調整する立場と最終的に決定する立場との違いも明確になる。細かい作業を一つ頼まれただけなら「担当します」のほうが自然。",
        contrastJa:
          "画面の切り替えでは私が調整役を担います。（責任を持って進める）／画面の切り替えでは私も調整を手伝います。（ほかの担当者を支える）",
        contrastVi: "chính hay phụ",
        pitfallVi: "Việc vặt dùng 手伝う"
      },
      "～において": {
        structureJa:
          "場面や活動の範囲を示す名詞＋において。改まった説明で判断や行動が行われる場を指定する。後ろに名詞を続けてその範囲を限定する場合は「における」に変える。例えば「会議において決める」は決める場を示し、「会議における決定」はどの決定を指すかを示す。相手に届ける先を言う場合は「営業部に連絡する」のように助詞の「に」を使う。",
        contrastJa:
          "画面の切り替えにおいて注意すべき点を確認します。（動詞を修飾）／画面の切り替えにおける注意点を確認します。（名詞を修飾）",
        contrastVi: "bổ nghĩa khác nhau",
        pitfallVi: "Trước danh từ dùng における"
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
        vietnamese: "QA muốn hoãn."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "意見が分かれた場合は私が論点を整理します。今回は検査の期間が問題ですね。",
        reading:
          "いけんがわかれたばあいはわたしがろんてんをせいりします。こんかいはけんさのきかんがもんだいですね。",
        vietnamese: "Tôi sẽ tách các vấn đề."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "検査そのものを短くするのは難しいですよ。",
        reading: "けんさそのものをみじかくするのはむずかしいですよ。",
        vietnamese: "Khó rút ngắn kiểm tra."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "検査はそのままで、納品を二回に分けてはいかがでしょうか。",
        reading: "けんさはそのままで、のうひんをにかいにわけてはいかがでしょうか。",
        vietnamese: "Chia hai đợt giao nhé?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "先に何を納めるかで、また意見が分かれそうです。",
        reading: "さきになにをおさめるかで、またいけんがわかれそうです。",
        vietnamese: "Giao gì trước đây?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "営業には、お客様がすぐに必要とされる機能を確認してもらいます。",
        reading:
          "えいぎょうには、おきゃくさまがすぐにひつようとされるきのうをかくにんしてもらいます。",
        vietnamese: "Hỏi khách cần gì gấp."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "品質保証の立場からは、機能ごとに検査できるかが気になります。",
        reading: "ひんしつほしょうのたちばからは、きのうごとにけんさできるかがきになります。",
        vietnamese: "Kiểm riêng được chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "そこは開発部に確認し、可能な組み合わせをお示しします。",
        reading: "そこはかいはつぶにかくにんし、かのうなくみあわせをおしめしします。",
        vietnamese: "Tôi sẽ hỏi phát triển."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "両方の条件がそろってから判断しましょう。",
        reading: "りょうほうのじょうけんがそろってからはんだんしましょう。",
        vietnamese: "Đủ hai điều kiện hãy quyết."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、明日の会議までに二つの条件をまとめます。",
        reading: "では、あしたのかいぎまでにふたつのじょうけんをまとめます。",
        vietnamese: "Mai tôi tổng hợp."
      }
    ],
    vocabulary: {
      推進体制: {
        collocationJa: "推進体制を整える／推進体制を構築する／推進体制の強化",
        collocationVi: "lập cơ cấu",
        exampleJa: "二回に分けて納品するため、工場を含めた推進体制に切り替えた。",
        exampleVi: "thêm nhà máy"
      },
      権限: {
        collocationJa: "権限を委ねる／権限を行使する／権限の範囲を超える",
        collocationVi: "ủy quyền",
        exampleJa: "納品日を変更する権限がないため、上司の判断を仰いだ。",
        exampleVi: "xin cấp trên"
      },
      責任範囲: {
        collocationJa: "責任範囲を明示する／責任範囲を定める／双方の責任範囲",
        collocationVi: "nêu trách nhiệm",
        exampleJa: "初回の納品後に保守担当の責任範囲を広げた。",
        exampleVi: "mở rộng bảo trì"
      },
      部門横断: {
        collocationJa: "部門横断で取り組む／部門横断のチーム／部門横断で連携する",
        collocationVi: "liên phòng",
        exampleJa: "納期の短縮を目指し、部門横断で検査の順序を見直した。",
        exampleVi: "đổi thứ tự"
      },
      意思決定: {
        collocationJa: "意思決定を支える／意思決定を下す／意思決定の過程を記録する",
        collocationVi: "hỗ trợ quyết định",
        exampleJa: "納品を分けるという意思決定に至った経緯を記録した。",
        exampleVi: "ghi lý do"
      },
      調整役: {
        collocationJa: "調整役を務める／調整役を買って出る／双方の調整役を担う",
        collocationVi: "điều phối",
        exampleJa: "工場との調整役を引き受けた課長が納品の順序を提案した。",
        exampleVi: "đề xuất thứ tự"
      }
    },
    grammar: {
      "～を担う": {
        structureJa:
          "重要な役割や責任を表す名詞＋を担う。組織の中で誰が中心となってその仕事を引き受けるのかを明示する。会議で自分の役割を申し出るときには「私が」と主語を示すと分担が伝わりやすい。「誰が何を担うか」の順で述べた後、判断を他部署に委ねる部分を補うと、調整する立場と最終的に決定する立場との違いも明確になる。細かい作業を一つ頼まれただけなら「担当します」のほうが自然。",
        contrastJa:
          "分割納品では私が調整役を担います。（責任を持って進める）／分割納品では私も調整を手伝います。（ほかの担当者を支える）",
        contrastVi: "chính hay phụ",
        pitfallVi: "Việc vặt dùng 手伝う"
      },
      "～において": {
        structureJa:
          "場面や活動の範囲を示す名詞＋において。改まった説明で判断や行動が行われる場を指定する。後ろに名詞を続けてその範囲を限定する場合は「における」に変える。例えば「会議において決める」は決める場を示し、「会議における決定」はどの決定を指すかを示す。相手に届ける先を言う場合は「営業部に連絡する」のように助詞の「に」を使う。",
        contrastJa:
          "分割納品において注意すべき点を確認します。（動詞を修飾）／分割納品における注意点を確認します。（名詞を修飾）",
        contrastVi: "bổ nghĩa khác nhau",
        pitfallVi: "Trước danh từ dùng における"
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
        vietnamese: "Chưa nhận kết quả họp."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "申し訳ありません。今後、決定事項は当日中に共有します。",
        reading: "もうしわけありません。こんご、けっていじこうはとうじつじゅうにきょうゆうします。",
        vietnamese: "Từ nay báo trong ngày."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "議事録の確認に時間がかかるのではありませんか。",
        reading: "ぎじろくのかくにんにじかんがかかるのではありませんか。",
        vietnamese: "Biên bản mất thời gian mà?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "正式な議事録を待たずに、まず決まった点だけをお知らせします。",
        reading: "せいしきなぎじろくをまたずに、まずきまったてんだけをおしらせします。",
        vietnamese: "Báo trước phần đã chốt."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "検討中の案と混ざらないようにしてください。",
        reading: "けんとうちゅうのあんとまざらないようにしてください。",
        vietnamese: "Đừng lẫn với dự thảo."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、決定事項と保留事項は欄を分けて記載します。",
        reading: "はい、けっていじこうとほりゅうじこうはらんをわけてきさいします。",
        vietnamese: "Sẽ tách hai mục."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "会議を欠席した人にも連絡が必要ですね。",
        reading: "かいぎをけっせきしたひとにもれんらくがひつようですね。",
        vietnamese: "Báo cả người vắng."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "各部門の窓口に送り、受け取りの確認をお願いします。",
        reading: "かくぶもんのまどぐちにおくり、うけとりのかくにんをおねがいします。",
        vietnamese: "Nhờ đầu mối xác nhận."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "それなら、古い資料で作業を進める心配も減りますね。",
        reading: "それなら、ふるいしりょうでさぎょうをすすめるしんぱいもへりますね。",
        vietnamese: "Đỡ dùng nhầm bản cũ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "本日から、資料に更新日も入れておきます。",
        reading: "ほんじつから、しりょうにこうしんびもいれておきます。",
        vietnamese: "Thêm ngày cập nhật."
      }
    ],
    vocabulary: {
      推進体制: {
        collocationJa: "推進体制を整える／推進体制を構築する／推進体制の強化",
        collocationVi: "lập cơ cấu",
        exampleJa: "議事録の配信先から新しい推進体制に加わった部署が漏れていた。",
        exampleVi: "sót phòng mới"
      },
      権限: {
        collocationJa: "権限を委ねる／権限を行使する／権限の範囲を超える",
        collocationVi: "ủy quyền",
        exampleJa: "議事録を編集する権限は記録係だけに与えた。",
        exampleVi: "chỉ thư ký sửa"
      },
      責任範囲: {
        collocationJa: "責任範囲を明示する／責任範囲を定める／双方の責任範囲",
        collocationVi: "nêu trách nhiệm",
        exampleJa: "欠席者への連絡までを進行役の責任範囲とした。",
        exampleVi: "báo người vắng"
      },
      部門横断: {
        collocationJa: "部門横断で取り組む／部門横断のチーム／部門横断で連携する",
        collocationVi: "liên phòng",
        exampleJa: "部門横断の会議では略語を避けて記録を残す。",
        exampleVi: "tránh viết tắt"
      },
      意思決定: {
        collocationJa: "意思決定を支える／意思決定を下す／意思決定の過程を記録する",
        collocationVi: "hỗ trợ quyết định",
        exampleJa: "議事録には意思決定の根拠も簡潔に記す。",
        exampleVi: "ghi căn cứ"
      },
      調整役: {
        collocationJa: "調整役を務める／調整役を買って出る／双方の調整役を担う",
        collocationVi: "điều phối",
        exampleJa: "各部署の調整役に会議の要点を先に伝えた。",
        exampleVi: "báo đầu mối"
      }
    },
    grammar: {
      "～を担う": {
        structureJa:
          "重要な役割や責任を表す名詞＋を担う。組織の中で誰が中心となってその仕事を引き受けるのかを明示する。会議で自分の役割を申し出るときには「私が」と主語を示すと分担が伝わりやすい。「誰が何を担うか」の順で述べた後、判断を他部署に委ねる部分を補うと、調整する立場と最終的に決定する立場との違いも明確になる。細かい作業を一つ頼まれただけなら「担当します」のほうが自然。",
        contrastJa:
          "議事録の配信では私が調整役を担います。（責任を持って進める）／議事録の配信では私も調整を手伝います。（ほかの担当者を支える）",
        contrastVi: "chính hay phụ",
        pitfallVi: "Việc vặt dùng 手伝う"
      },
      "～において": {
        structureJa:
          "場面や活動の範囲を示す名詞＋において。改まった説明で判断や行動が行われる場を指定する。後ろに名詞を続けてその範囲を限定する場合は「における」に変える。例えば「会議において決める」は決める場を示し、「会議における決定」はどの決定を指すかを示す。相手に届ける先を言う場合は「営業部に連絡する」のように助詞の「に」を使う。",
        contrastJa:
          "議事録の配信において注意すべき点を確認します。（動詞を修飾）／議事録の配信における注意点を確認します。（名詞を修飾）",
        contrastVi: "bổ nghĩa khác nhau",
        pitfallVi: "Trước danh từ dùng における"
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
        vietnamese: "Kinh doanh đề xuất sửa."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "全体の調整は私が担います。変更が可能かどうかは開発部に判断をお願いします。",
        reading:
          "ぜんたいのちょうせいはわたしがにないます。へんこうがかのうかどうかはかいはつぶにはんだんをおねがいします。",
        vietnamese: "Tôi điều phối, phát triển xét."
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
        vietnamese: "Bàn xong, kinh doanh báo."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "品質保証が今の仕様を残したいと言ったらどうしますか。",
        reading: "ひんしつほしょうがいまのしようをのこしたいといったらどうしますか。",
        vietnamese: "QA muốn giữ thì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "私が双方の理由を整理し、会議で比較できるようにします。",
        reading: "わたしがそうほうのりゆうをせいりし、かいぎでひかくできるようにします。",
        vietnamese: "Tôi tổng hợp lý do."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "比較には、改めて試験をする時間も含めてください。",
        reading: "ひかくには、あらためてしけんをするじかんもふくめてください。",
        vietnamese: "Tính cả thời gian thử lại."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "承知しました。再試験の日程は品質保証に確認します。",
        reading: "しょうちしました。さいしけんのにっていはひんしつほしょうにかくにんします。",
        vietnamese: "Tôi sẽ hỏi QA."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "結論が出たら、その日のうちに工場にも知らせてください。",
        reading: "けつろんがでたら、そのひのうちにこうじょうにもしらせてください。",
        vietnamese: "Báo xưởng ngay trong ngày."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、決まった内容と変更後の図面を一緒に送ります。",
        reading: "はい、きまったないようとへんこうごのずめんをいっしょにおくります。",
        vietnamese: "Gửi kèm bản vẽ mới."
      }
    ],
    vocabulary: {
      推進体制: {
        collocationJa: "推進体制を整える／推進体制を構築する／推進体制の強化",
        collocationVi: "lập cơ cấu",
        exampleJa: "仕様を再検討する間も従来の推進体制を維持した。",
        exampleVi: "giữ cơ cấu cũ"
      },
      権限: {
        collocationJa: "権限を委ねる／権限を行使する／権限の範囲を超える",
        collocationVi: "ủy quyền",
        exampleJa: "図面を承認する権限を持つ部長に原案を届けた。",
        exampleVi: "trình bản gốc"
      },
      責任範囲: {
        collocationJa: "責任範囲を明示する／責任範囲を定める／双方の責任範囲",
        collocationVi: "nêu trách nhiệm",
        exampleJa: "再試験の費用を巡り両社の責任範囲を契約書で確かめた。",
        exampleVi: "rà hợp đồng"
      },
      部門横断: {
        collocationJa: "部門横断で取り組む／部門横断のチーム／部門横断で連携する",
        collocationVi: "liên phòng",
        exampleJa: "部門横断の検討会に図面の作成者を招いた。",
        exampleVi: "mời người vẽ"
      },
      意思決定: {
        collocationJa: "意思決定を支える／意思決定を下す／意思決定の過程を記録する",
        collocationVi: "hỗ trợ quyết định",
        exampleJa: "再試験の期間が仕様変更の意思決定を左右した。",
        exampleVi: "thời gian chi phối"
      },
      調整役: {
        collocationJa: "調整役を務める／調整役を買って出る／双方の調整役を担う",
        collocationVi: "điều phối",
        exampleJa: "設計と検査の間に立つ調整役には双方の資料を渡した。",
        exampleVi: "gửi cả hai bản"
      }
    },
    grammar: {
      "～を担う": {
        structureJa:
          "重要な役割や責任を表す名詞＋を担う。組織の中で誰が中心となってその仕事を引き受けるのかを明示する。会議で自分の役割を申し出るときには「私が」と主語を示すと分担が伝わりやすい。「誰が何を担うか」の順で述べた後、判断を他部署に委ねる部分を補うと、調整する立場と最終的に決定する立場との違いも明確になる。細かい作業を一つ頼まれただけなら「担当します」のほうが自然。",
        contrastJa:
          "仕様の再検討では私が調整役を担います。（責任を持って進める）／仕様の再検討では私も調整を手伝います。（ほかの担当者を支える）",
        contrastVi: "chính hay phụ",
        pitfallVi: "Việc vặt dùng 手伝う"
      },
      "～において": {
        structureJa:
          "場面や活動の範囲を示す名詞＋において。改まった説明で判断や行動が行われる場を指定する。後ろに名詞を続けてその範囲を限定する場合は「における」に変える。例えば「会議において決める」は決める場を示し、「会議における決定」はどの決定を指すかを示す。相手に届ける先を言う場合は「営業部に連絡する」のように助詞の「に」を使う。",
        contrastJa:
          "仕様の再検討において注意すべき点を確認します。（動詞を修飾）／仕様の再検討における注意点を確認します。（名詞を修飾）",
        contrastVi: "bổ nghĩa khác nhau",
        pitfallVi: "Trước danh từ dùng における"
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
        vietnamese: "Hỏi ai việc dừng giao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "私が調整の窓口を務めます。まず、不具合の内容をお聞かせください。",
        reading:
          "わたしがちょうせいのまどぐちをつとめます。まず、ふぐあいのないようをおきかせください。",
        vietnamese: "Tôi tiếp nhận. Lỗi gì ạ?"
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "一部の製品で、電源が入らないことがあります。",
        reading: "いちぶのせいひんで、でんげんがはいらないことがあります。",
        vietnamese: "Có máy không lên nguồn."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "原因の特定は開発部に任せ、品質保証には出荷の可否を確認します。",
        reading:
          "げんいんのとくていはかいはつぶにまかせ、ひんしつほしょうにはしゅっかのかひをかくにんします。",
        vietnamese: "Phát triển tìm lỗi, QA xét giao."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "すでに注文を受けた分はどうしますか。",
        reading: "すでにちゅうもんをうけたぶんはどうしますか。",
        vietnamese: "Đơn đã nhận thì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "営業と相談し、お客様ごとに納期への影響を確認いたします。",
        reading:
          "えいぎょうとそうだんし、おきゃくさまごとにのうきへのえいきょうをかくにんいたします。",
        vietnamese: "Cùng kinh doanh rà từng đơn."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "営業が出荷を急いでも、安全を優先してください。",
        reading: "えいぎょうがしゅっかをいそいでも、あんぜんをゆうせんしてください。",
        vietnamese: "Ưu tiên an toàn."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese:
          "もちろんです。意見が分かれたら、私が安全上の問題と納期の問題を分けて整理します。",
        reading:
          "もちろんです。いけんがわかれたら、わたしがあんぜんじょうのもんだいとのうきのもんだいをわけてせいりします。",
        vietnamese: "Sẽ tách an toàn và hạn giao."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "判断が出るまでは、倉庫で保管しておきましょう。",
        reading: "はんだんがでるまでは、そうこでほかんしておきましょう。",
        vietnamese: "Chờ quyết định tại kho."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "では、保管の指示をすぐに出し、最終判断は会議の当日中に全員に伝えます。",
        reading:
          "では、ほかんのしじをすぐにだし、さいしゅうはんだんはかいぎのとうじつじゅうにぜんいんにつたえます。",
        vietnamese: "Giữ hàng, báo ngày họp."
      }
    ],
    vocabulary: {
      推進体制: {
        collocationJa: "推進体制を整える／推進体制を構築する／推進体制の強化",
        collocationVi: "lập cơ cấu",
        exampleJa: "出荷再開に向けた推進体制には倉庫の責任者も参加する。",
        exampleVi: "thêm trưởng kho"
      },
      権限: {
        collocationJa: "権限を委ねる／権限を行使する／権限の範囲を超える",
        collocationVi: "ủy quyền",
        exampleJa: "安全に疑問があれば現場にも出荷を止める権限がある。",
        exampleVi: "xưởng được dừng giao"
      },
      責任範囲: {
        collocationJa: "責任範囲を明示する／責任範囲を定める／双方の責任範囲",
        collocationVi: "nêu trách nhiệm",
        exampleJa: "保管中の破損に関する責任範囲は倉庫との契約で定めた。",
        exampleVi: "quy định hư hại"
      },
      部門横断: {
        collocationJa: "部門横断で取り組む／部門横断のチーム／部門横断で連携する",
        collocationVi: "liên phòng",
        exampleJa: "不具合の原因を探るため部門横断の調査班を設けた。",
        exampleVi: "lập tổ điều tra"
      },
      意思決定: {
        collocationJa: "意思決定を支える／意思決定を下す／意思決定の過程を記録する",
        collocationVi: "hỗ trợ quyết định",
        exampleJa: "緊急時の意思決定が遅れないように代理の責任者を置いた。",
        exampleVi: "cử người thay"
      },
      調整役: {
        collocationJa: "調整役を務める／調整役を買って出る／双方の調整役を担う",
        collocationVi: "điều phối",
        exampleJa: "出荷停止の連絡が重複しないよう調整役を一人に絞った。",
        exampleVi: "một đầu mối"
      }
    },
    grammar: {
      "～を担う": {
        structureJa:
          "重要な役割や責任を表す名詞＋を担う。組織の中で誰が中心となってその仕事を引き受けるのかを明示する。会議で自分の役割を申し出るときには「私が」と主語を示すと分担が伝わりやすい。「誰が何を担うか」の順で述べた後、判断を他部署に委ねる部分を補うと、調整する立場と最終的に決定する立場との違いも明確になる。細かい作業を一つ頼まれただけなら「担当します」のほうが自然。",
        contrastJa:
          "出荷の一時停止では私が調整役を担います。（責任を持って進める）／出荷の一時停止では私も調整を手伝います。（ほかの担当者を支える）",
        contrastVi: "chính hay phụ",
        pitfallVi: "Việc vặt dùng 手伝う"
      },
      "～において": {
        structureJa:
          "場面や活動の範囲を示す名詞＋において。改まった説明で判断や行動が行われる場を指定する。後ろに名詞を続けてその範囲を限定する場合は「における」に変える。例えば「会議において決める」は決める場を示し、「会議における決定」はどの決定を指すかを示す。相手に届ける先を言う場合は「営業部に連絡する」のように助詞の「に」を使う。",
        contrastJa:
          "出荷の一時停止において注意すべき点を確認します。（動詞を修飾）／出荷の一時停止における注意点を確認します。（名詞を修飾）",
        contrastVi: "bổ nghĩa khác nhau",
        pitfallVi: "Trước danh từ dùng における"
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
