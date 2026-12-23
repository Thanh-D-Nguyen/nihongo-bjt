import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";

// J1 week 8, by slug.

const deputy: PilotSpeaker = { speakerJa: "部長代理", speakerVi: "Phó phòng", voice: "female" };
const officer: PilotSpeaker = {
  speakerJa: "執行役員",
  speakerVi: "Giám đốc điều hành",
  voice: "male"
};

const grammar = {
  "～を度外視して": {
    structureJa:
      "名詞＋を度外視して＋判断や行動を表す文。通常なら考慮に入れるはずの条件をあえて計算から外す。「今回は開発の順番を度外視して、今後一年の収入だけを比べます」。何のために外すか、どの段階まで外すかを明示すると、条件自体を軽く見ているという誤解を防げる。費用を承知で引き受ける場合には「採算を度外視してでも、交換部品の供給を続ける」のように「でも」を添えて決意を表すこともある。",
    contrastJa:
      "「過去の支出を度外視する」なら、支出額が分かっていても評価には入れない。「過去の支出を見落とす」なら、気付かなかったという意味になる。「いったん脇に置く」は後で戻る余地を残す穏やかな表現。相手が責任を持って積み上げた実績を扱う際は、記録として残すことと次の判断に使うことを区別して伝えたい。",
    contrastVi: "Chủ ý loại.",
    pitfallVi: "Đừng nhầm với bỏ sót."
  },
  "～に資源を振り向ける": {
    structureJa:
      "移す先＋に＋資源を振り向ける。人材、予算、時間などの使い道を変えるときに使う。他の用途に使えたものを、ある目的のために確保する。「試作の回数を減らし、浮いた予算を耐久試験に振り向けます」。名詞が長い場合は移すものを先に出し、行き先を動詞の直前に置くと聞き取りやすい。出どころを明示するには「保守部門から検査部門に二人を振り向ける」のように「から」と組み合わせる。",
    contrastJa:
      "「検査に人を増やす」は人数の変化だけに注目する。「設計から検査に人員を振り向ける」では設計側の余力が減ることまで伝わる。「検査に力を入れる」は方針を示すだけで、配分が変わるとは限らない。会議で合意を取るには、元の仕事を誰が引き継ぐかまで補っておくと、実行に伴う負担を共有できる。なお、「振り向く」は後ろを見るという自動詞で、「人員を振り向ける」のように目的語を取るときには使えない。",
    contrastVi: "Chuyển nguồn lực.",
    pitfallVi: "Dùng に cho nơi nhận."
  }
};
export const J1_W08: Readonly<Record<string, PilotLesson>> = {
  "j1-w08-l01": {
    dialogue: [
      turn(
        officer,
        "開発の予算が二割減る。五つの案件をどう比べるつもりだ。",
        "かいはつのよさんがにわりへる。いつつのあんけんをどうくらべるつもりだ。",
        "Cắt 20%, so năm dự án thế nào?"
      ),
      turn(
        deputy,
        "全案件を同一の継続基準で評価します。",
        "ぜんあんけんをどういつのけいぞくきじゅんでひょうかします。",
        "Dùng chung tiêu chí duy trì."
      ),
      turn(
        officer,
        "営業の案も工場の案も同じ扱いか。",
        "えいぎょうのあんもこうじょうのあんもおなじあつかいか。",
        "Cả bán hàng và xưởng?"
      ),
      turn(
        deputy,
        "はい。まず、来年の三月までにお客様に渡せるかどうかです。",
        "はい。まず、らいねんのさんがつまでにおきゃくさまにわたせるかどうかです。",
        "Kịp giao trước hết tháng ba?"
      ),
      turn(
        officer,
        "もう一つは、利益が出るまでの期間かな。",
        "もうひとつは、りえきがでるまでのきかんかな。",
        "Và bao lâu mới lãi?"
      ),
      turn(
        deputy,
        "ええ。投資を回収するまでの期間を見ます。",
        "ええ。とうしをかいしゅうするまでのきかんをみます。",
        "Xét thời gian hoàn vốn."
      ),
      turn(
        officer,
        "まだ注文のない案件は不利にならないか。",
        "まだちゅうもんのないあんけんはふりにならないか。",
        "Chưa có đơn thì bất lợi?"
      ),
      turn(
        deputy,
        "注文がなくても、試したいというお客様がいれば、その旨を記録します。",
        "ちゅうもんがなくても、ためしたいというおきゃくさまがいれば、そのむねをきろくします。",
        "Ghi cả khách muốn thử."
      ),
      turn(
        officer,
        "その情報は全員に見せてほしい。",
        "そのじょうほうはぜんいんにみせてほしい。",
        "Chia sẻ cho mọi người."
      ),
      turn(
        deputy,
        "では、評価の前に五件の資料を同じ形にそろえます。",
        "では、ひょうかのまえにごけんのしりょうをおなじかたちにそろえます。",
        "Chuẩn hóa năm hồ sơ trước."
      )
    ],
    vocabulary: {
      事業ポートフォリオ: {
        collocationJa: "事業ポートフォリオを組み替える",
        collocationVi: "đổi danh mục",
        exampleJa: "五件を一つの事業ポートフォリオとして評価した。",
        exampleVi: "xét gộp"
      },
      機会費用: {
        collocationJa: "機会費用を見積もる",
        collocationVi: "tính cơ hội mất",
        exampleJa: "判断を一月延ばす機会費用も比べた。",
        exampleVi: "lùi tháng"
      },
      埋没費用: {
        collocationJa: "埋没費用を除く",
        collocationVi: "trừ phí chìm",
        exampleJa: "採点表には埋没費用の欄を設けなかった。",
        exampleVi: "bỏ cột"
      },
      継続基準: {
        collocationJa: "継続基準を設ける",
        collocationVi: "đặt tiêu chí",
        exampleJa: "継続基準は採点前に全員に配った。",
        exampleVi: "phát trước"
      },
      資源制約: {
        collocationJa: "資源制約を踏まえる",
        collocationVi: "xét giới hạn",
        exampleJa: "人と設備の両方に資源制約がある。",
        exampleVi: "người và máy"
      },
      選択と集中: {
        collocationJa: "選択と集中を進める",
        collocationVi: "tập trung",
        exampleJa: "選択と集中の前に評価方法をそろえた。",
        exampleVi: "chung chuẩn"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "店舗改装で本店だけを優遇したいという声が出ました。あなたは開発予算の見直しを担当する部長代理です。各部門の責任者が出席する会議で、何を比較し、何を今回の判断から外すかを説明してください。自分の部門に有利な案件を先に選んだと思われないよう、他の部門が同じ基準で再評価できる言い方を工夫しましょう。結論を一文で述べてから、その基準を実際に当てはめた例か、判断が分かれる条件を一つ加えてください。",
        promptVi: "Ưu tiên trụ sở?",
        modelJa:
          "全店を同じ基準で評価します。店の規模を度外視して、改装後の客数の伸び率を比べます。",
        modelVi: "So tăng trưởng."
      },
      {
        promptJa:
          "研究費の申請が三件あり、一件だけに予算を付けられます。執行役員から対応を任されました。何を続けるかに加えて、その選択によって何を諦めるか、あるいは何を別の部署で生かせるかを述べてください。人員や予算に限りがあることを前提に、実行に移せる具体的な提案を二文程度でまとめましょう。人を動かす場合は受け入れ側の仕事を、判断を保留する場合は再検討に必要な情報を示してください。",
        promptVi: "Chọn nghiên cứu",
        modelJa:
          "三件とも年度内に試作できることを条件とします。条件を満たす案のうち、共同研究先が決まったものに予算を振り向けます。",
        modelVi: "Ưu tiên có đối tác."
      }
    ]
  },
  "j1-w08-l02": {
    dialogue: [
      turn(
        officer,
        "検査の機械にはもう三千万円も使った。ここでやめるのは惜しいな。",
        "けんさのきかいにはもうさんぜんまんえんもつかった。ここでやめるのはおしいな。",
        "Đã chi 30 triệu, bỏ thì tiếc."
      ),
      turn(
        deputy,
        "お気持ちは分かります。ただ、今から取り戻せるお金ではありません。",
        "おきもちはわかります。ただ、いまからとりもどせるおかねではありません。",
        "Tiếc nhưng không lấy lại được."
      ),
      turn(
        officer,
        "その三千万円をどう扱うんだ。",
        "そのさんぜんまんえんをどうあつかうんだ。",
        "Tính khoản ấy sao?"
      ),
      turn(
        deputy,
        "過去の投資額は意思決定から切り離します。",
        "かこのとうしがくはいしけっていからきりはなします。",
        "Tách vốn đã bỏ khỏi quyết định."
      ),
      turn(
        officer,
        "では、明日からかかる費用だけを見ればいいのか。",
        "では、あしたからかかるひようだけをみればいいのか。",
        "Chỉ tính phí từ mai?"
      ),
      turn(
        deputy,
        "費用と、完成した後に得られる利益です。",
        "ひようと、かんせいしたあとにえられるりえきです。",
        "Thêm lãi khi hoàn thành."
      ),
      turn(
        officer,
        "中止しても契約を切るのにお金がかかるよ。",
        "ちゅうししてもけいやくをきるのにおかねがかかるよ。",
        "Dừng vẫn mất phí hủy."
      ),
      turn(
        deputy,
        "その費用はこれから発生しますので、比較に入れます。",
        "そのひようはこれからはっせいしますので、ひかくにいれます。",
        "Phí sắp phát sinh vẫn tính."
      ),
      turn(
        officer,
        "なるほど、払ったかどうかが大事なんだな。",
        "なるほど、はらったかどうかがだいじなんだな。",
        "Vậy tùy đã trả chưa?"
      ),
      turn(
        deputy,
        "正確には、今の判断で金額が変わるかどうかです。",
        "せいかくには、いまのはんだんできんがくがかわるかどうかです。",
        "Tùy quyết định có đổi số tiền."
      )
    ],
    vocabulary: {
      事業ポートフォリオ: {
        collocationJa: "事業ポートフォリオを組み替える",
        collocationVi: "đổi danh mục",
        exampleJa: "事業ポートフォリオの見直しに過去の順位は使わない。",
        exampleVi: "bỏ hạng cũ"
      },
      機会費用: {
        collocationJa: "機会費用を見積もる",
        collocationVi: "tính cơ hội mất",
        exampleJa: "旧型を残す機会費用は新型の発売の遅れだ。",
        exampleVi: "chậm ra mắt"
      },
      埋没費用: {
        collocationJa: "埋没費用を除く",
        collocationVi: "trừ phí chìm",
        exampleJa: "支払い済みの調査費は埋没費用に当たる。",
        exampleVi: "đã chi"
      },
      継続基準: {
        collocationJa: "継続基準を設ける",
        collocationVi: "đặt tiêu chí",
        exampleJa: "着手時期によって継続基準を変えるべきではない。",
        exampleVi: "giữ chuẩn"
      },
      資源制約: {
        collocationJa: "資源制約を踏まえる",
        collocationVi: "xét giới hạn",
        exampleJa: "追加費用を見ないと資源制約が隠れてしまう。",
        exampleVi: "sót phí mới"
      },
      選択と集中: {
        collocationJa: "選択と集中を進める",
        collocationVi: "tập trung",
        exampleJa: "選択と集中には撤退費用の把握も欠かせない。",
        exampleVi: "tính phí rút"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "出店をやめても返ってこない調査費が議論になっています。あなたは開発予算の見直しを担当する部長代理です。各部門の責任者が出席する会議で、何を比較し、何を今回の判断から外すかを説明してください。自分の部門に有利な案件を先に選んだと思われないよう、他の部門が同じ基準で再評価できる言い方を工夫しましょう。結論を一文で述べてから、その基準を実際に当てはめた例か、判断が分かれる条件を一つ加えてください。",
        promptVi: "Phí khảo sát",
        modelJa:
          "返金のない調査費は切り離します。これから必要な家賃と予想粗利で出店の是非を判断します。",
        modelVi: "So thuê và lãi."
      },
      {
        promptJa:
          "古い端末の購入費を理由に更新を拒まれました。執行役員から対応を任されました。何を続けるかに加えて、その選択によって何を諦めるか、あるいは何を別の部署で生かせるかを述べてください。人員や予算に限りがあることを前提に、実行に移せる具体的な提案を二文程度でまとめましょう。人を動かす場合は受け入れ側の仕事を、判断を保留する場合は再検討に必要な情報を示してください。",
        promptVi: "Máy cũ",
        modelJa:
          "購入額を度外視して今後の維持費を比べます。更新のほうが安ければ差額を操作研修に回せます。",
        modelVi: "Dùng chênh lệch đào tạo."
      }
    ]
  },
  "j1-w08-l03": {
    dialogue: [
      turn(
        officer,
        "五件を金額の順に並べただけでは、違いが見えないな。",
        "ごけんをきんがくのじゅんにならべただけでは、ちがいがみえないな。",
        "Xếp theo tiền khó phân biệt."
      ),
      turn(
        deputy,
        "では、一枚の図にまとめてみます。",
        "では、いちまいのずにまとめてみます。",
        "Xin vẽ sơ đồ."
      ),
      turn(officer, "縦と横には何を取る。", "たてとよこにはなにをとる。", "Hai trục nào?"),
      turn(
        deputy,
        "成長性と実行確度の二軸で配置します。",
        "せいちょうせいとじっこうかくどのにじくではいちします。",
        "Tăng trưởng và độ chắc thực thi."
      ),
      turn(
        officer,
        "例えば、検査の機械はどこにくるんだ。",
        "たとえば、けんさのきかいはどこにくるんだ。",
        "Máy kiểm tra ở đâu?"
      ),
      turn(
        deputy,
        "市場は伸びますが、まだ作れる人がいません。左の上です。",
        "しじょうはのびますが、まだつくれるひとがいません。ひだりのうえです。",
        "Thị trường tăng, thiếu người, góc trên trái."
      ),
      turn(officer, "右の上には何が残る。", "みぎのうえにはなにがのこる。", "Trên phải còn gì?"),
      turn(
        deputy,
        "注文が入った小型の機械だけです。工場もすぐに動けます。",
        "ちゅうもんがはいったこがたのきかいだけです。こうじょうもすぐにうごけます。",
        "Chỉ máy nhỏ, có đơn và xưởng."
      ),
      turn(
        officer,
        "そこに人を集めれば、さらに早く出せそうだな。",
        "そこにひとをあつめれば、さらにはやくだせそうだな。",
        "Dồn người sẽ ra sớm?"
      ),
      turn(
        deputy,
        "その前に、工場に余裕があるか確認させてください。",
        "そのまえに、こうじょうによゆうがあるかかくにんさせてください。",
        "Xin kiểm tra công suất trước."
      )
    ],
    vocabulary: {
      事業ポートフォリオ: {
        collocationJa: "事業ポートフォリオを組み替える",
        collocationVi: "đổi danh mục",
        exampleJa: "図にすると事業ポートフォリオの偏りがよく分かる。",
        exampleVi: "lộ lệch"
      },
      機会費用: {
        collocationJa: "機会費用を見積もる",
        collocationVi: "tính cơ hội mất",
        exampleJa: "右上の案件を見送る機会費用は大きい。",
        exampleVi: "mất cơ hội"
      },
      埋没費用: {
        collocationJa: "埋没費用を除く",
        collocationVi: "trừ phí chìm",
        exampleJa: "埋没費用の大きさで円を描くと誤解を招く。",
        exampleVi: "dễ hiểu sai"
      },
      継続基準: {
        collocationJa: "継続基準を設ける",
        collocationVi: "đặt tiêu chí",
        exampleJa: "二つの軸に沿って継続基準を明文化した。",
        exampleVi: "ghi rõ"
      },
      資源制約: {
        collocationJa: "資源制約を踏まえる",
        collocationVi: "xét giới hạn",
        exampleJa: "資源制約の厳しい案件は図の左に寄った。",
        exampleVi: "lệch trái"
      },
      選択と集中: {
        collocationJa: "選択と集中を進める",
        collocationVi: "tập trung",
        exampleJa: "一枚の図で選択と集中の根拠を示す。",
        exampleVi: "minh họa"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "研修候補を効果と準備のしやすさで整理することになりました。あなたは開発予算の見直しを担当する部長代理です。各部門の責任者が出席する会議で、何を比較し、何を今回の判断から外すかを説明してください。自分の部門に有利な案件を先に選んだと思われないよう、他の部門が同じ基準で再評価できる言い方を工夫しましょう。結論を一文で述べてから、その基準を実際に当てはめた例か、判断が分かれる条件を一つ加えてください。",
        promptVi: "Xếp khóa học",
        modelJa:
          "人気は度外視し、効果と準備のしやすさの二軸で配置します。両方が高い講座から開きます。",
        modelVi: "Mở lớp điểm cao."
      },
      {
        promptJa:
          "販路を伸び率だけで選ぶと配送が間に合いません。執行役員から対応を任されました。何を続けるかに加えて、その選択によって何を諦めるか、あるいは何を別の部署で生かせるかを述べてください。人員や予算に限りがあることを前提に、実行に移せる具体的な提案を二文程度でまとめましょう。人を動かす場合は受け入れ側の仕事を、判断を保留する場合は再検討に必要な情報を示してください。",
        promptVi: "Chọn kênh",
        modelJa:
          "伸び率と配送の確実性を軸にします。需要が高くても翌日配送が難しい地域は第二段階に回します。",
        modelVi: "Hoãn nơi khó giao."
      }
    ]
  },
  "j1-w08-l04": {
    dialogue: [
      turn(
        officer,
        "どの案件も一人ずつ減らせば、公平ではないか。",
        "どのあんけんもひとりずつへらせば、こうへいではないか。",
        "Mỗi dự án bớt một người?"
      ),
      turn(
        deputy,
        "それでは小型の機械まで納期に間に合わなくなります。",
        "それではこがたのきかいまでのうきにまにあわなくなります。",
        "Máy nhỏ cũng trễ."
      ),
      turn(
        officer,
        "君ならどこから人を出す。",
        "きみならどこからひとをだす。",
        "Lấy người từ đâu?"
      ),
      turn(
        deputy,
        "低優先案件を停止し、中核案件へ人員を振り向けます。",
        "ていゆうせんあんけんをていしし、ちゅうかくあんけんへじんいんをふりむけます。",
        "Dừng việc ít ưu tiên, chuyển người sang lõi."
      ),
      turn(
        officer,
        "検査のほうを止めるということだね。",
        "けんさのほうをとめるということだね。",
        "Dừng máy kiểm tra?"
      ),
      turn(
        deputy,
        "はい。二人を小型の機械の試験に振り向けます。",
        "はい。ふたりをこがたのきかいのしけんにふりむけます。",
        "Chuyển hai người sang thử máy nhỏ."
      ),
      turn(
        officer,
        "二人ともすぐに仕事を始められるのか。",
        "ふたりともすぐにしごとをはじめられるのか。",
        "Làm ngay được chứ?"
      ),
      turn(
        deputy,
        "一人は経験があります。もう一人には一週間、研修が必要です。",
        "ひとりはけいけんがあります。もうひとりにはいっしゅうかん、けんしゅうがひつようです。",
        "Một người cần học một tuần."
      ),
      turn(
        officer,
        "研修の間、誰が教えるんだ。",
        "けんしゅうのあいだ、だれがおしえるんだ。",
        "Ai hướng dẫn?"
      ),
      turn(
        deputy,
        "工場の課長にお願いして、すでに了解を得ています。",
        "こうじょうのかちょうにおねがいして、すでにりょうかいをえています。",
        "Trưởng ban xưởng đã nhận."
      )
    ],
    vocabulary: {
      事業ポートフォリオ: {
        collocationJa: "事業ポートフォリオを組み替える",
        collocationVi: "đổi danh mục",
        exampleJa: "事業ポートフォリオから試作だけの案件を外した。",
        exampleVi: "bỏ thử mẫu"
      },
      機会費用: {
        collocationJa: "機会費用を見積もる",
        collocationVi: "tính cơ hội mất",
        exampleJa: "応援を出す側の機会費用が抜けていた。",
        exampleVi: "sót bên cử"
      },
      埋没費用: {
        collocationJa: "埋没費用を除く",
        collocationVi: "trừ phí chìm",
        exampleJa: "埋没費用を惜しんで配置転換が遅れた。",
        exampleVi: "tiếc của"
      },
      継続基準: {
        collocationJa: "継続基準を設ける",
        collocationVi: "đặt tiêu chí",
        exampleJa: "継続基準を満たしても人員が足りない。",
        exampleVi: "thiếu người"
      },
      資源制約: {
        collocationJa: "資源制約を踏まえる",
        collocationVi: "xét giới hạn",
        exampleJa: "資源制約を理由に兼務を増やすのは逆効果だ。",
        exampleVi: "kiêm nhiệm"
      },
      選択と集中: {
        collocationJa: "選択と集中を進める",
        collocationVi: "tập trung",
        exampleJa: "選択と集中で一班だけ増員が認められた。",
        exampleVi: "thêm một đội"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "問い合わせが急増し、新規開拓を一時休む案が出ています。あなたは開発予算の見直しを担当する部長代理です。各部門の責任者が出席する会議で、何を比較し、何を今回の判断から外すかを説明してください。自分の部門に有利な案件を先に選んだと思われないよう、他の部門が同じ基準で再評価できる言い方を工夫しましょう。結論を一文で述べてから、その基準を実際に当てはめた例か、判断が分かれる条件を一つ加えてください。",
        promptVi: "Hỗ trợ khách",
        modelJa:
          "新規訪問を一週間止め、経験者を相談窓口に振り向けます。既存のお客様の待ち時間を優先します。",
        modelVi: "Giảm chờ."
      },
      {
        promptJa:
          "通訳が足りず二つの商談が重なりました。執行役員から対応を任されました。何を続けるかに加えて、その選択によって何を諦めるか、あるいは何を別の部署で生かせるかを述べてください。人員や予算に限りがあることを前提に、実行に移せる具体的な提案を二文程度でまとめましょう。人を動かす場合は受け入れ側の仕事を、判断を保留する場合は再検討に必要な情報を示してください。",
        promptVi: "Thiếu phiên dịch",
        modelJa:
          "契約直前の商談に通訳を振り向けます。初回の顔合わせは先方にお願いして翌日にずらします。",
        modelVi: "Dời buổi gặp đầu."
      }
    ]
  },
  "j1-w08-l05": {
    dialogue: [
      turn(
        officer,
        "検査の開発を止めたら、今までの仕事は全部むだになるのか。",
        "けんさのかいはつをとめたら、いままでのしごとはぜんぶむだになるのか。",
        "Dừng máy kiểm tra là mất hết?"
      ),
      turn(
        deputy,
        "いいえ。すでに使えるものが二つあります。",
        "いいえ。すでにつかえるものがふたつあります。",
        "Có hai thứ dùng được."
      ),
      turn(
        officer,
        "何を残すのか、皆にも分かるように言ってほしい。",
        "なにをのこすのか、みんなにもわかるようにいってほしい。",
        "Nói rõ giữ gì."
      ),
      turn(
        deputy,
        "中止案件の知見と人材を再活用します。",
        "ちゅうしあんけんのちけんとじんざいをさいかつようします。",
        "Tận dụng kinh nghiệm và nhân lực."
      ),
      turn(
        officer,
        "具体的には、どんな知見が役に立つ。",
        "ぐたいてきには、どんなちけんがやくにたつ。",
        "Kinh nghiệm nào?"
      ),
      turn(
        deputy,
        "傷を早く見つける方法です。小型の機械でも同じ傷が出ます。",
        "きずをはやくみつけるほうほうです。こがたのきかいでもおなじきずがでます。",
        "Cách phát hiện vết xước tương tự."
      ),
      turn(
        officer,
        "資料だけで、その方法が伝わるかな。",
        "しりょうだけで、そのほうほうがつたわるかな。",
        "Tài liệu có đủ?"
      ),
      turn(
        deputy,
        "そこで、方法を考えた本人に最初の試験を任せます。",
        "そこで、ほうほうをかんがえたほんにんにさいしょのしけんをまかせます。",
        "Giao người nghĩ ra thử trước."
      ),
      turn(
        officer,
        "それなら若い人も一緒に入れてくれ。",
        "それならわかいひともいっしょにいれてくれ。",
        "Cho người trẻ cùng làm."
      ),
      turn(
        deputy,
        "はい。手順を一緒に書いてもらい、次の試験は若手に任せます。",
        "はい。てじゅんをいっしょにかいてもらい、つぎのしけんはわかてにまかせます。",
        "Cùng ghi quy trình rồi giao người trẻ."
      )
    ],
    vocabulary: {
      事業ポートフォリオ: {
        collocationJa: "事業ポートフォリオを組み替える",
        collocationVi: "đổi danh mục",
        exampleJa: "特許の転用で事業ポートフォリオが広がった。",
        exampleVi: "mở rộng"
      },
      機会費用: {
        collocationJa: "機会費用を見積もる",
        collocationVi: "tính cơ hội mất",
        exampleJa: "設備を遊ばせる機会費用を減らしたい。",
        exampleVi: "máy nhàn"
      },
      埋没費用: {
        collocationJa: "埋没費用を除く",
        collocationVi: "trừ phí chìm",
        exampleJa: "図面が使えても過去の人件費は埋没費用だ。",
        exampleVi: "lương cũ"
      },
      継続基準: {
        collocationJa: "継続基準を設ける",
        collocationVi: "đặt tiêu chí",
        exampleJa: "技術の保存と開発の継続基準は別に考える。",
        exampleVi: "xét riêng"
      },
      資源制約: {
        collocationJa: "資源制約を踏まえる",
        collocationVi: "xét giới hạn",
        exampleJa: "部品の共用で資源制約を緩めた。",
        exampleVi: "dùng chung"
      },
      選択と集中: {
        collocationJa: "選択と集中を進める",
        collocationVi: "tập trung",
        exampleJa: "選択と集中の陰で技術を失わない工夫が要る。",
        exampleVi: "giữ nghề"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "廃止する窓口に多言語の応対例が残っています。あなたは開発予算の見直しを担当する部長代理です。各部門の責任者が出席する会議で、何を比較し、何を今回の判断から外すかを説明してください。自分の部門に有利な案件を先に選んだと思われないよう、他の部門が同じ基準で再評価できる言い方を工夫しましょう。結論を一文で述べてから、その基準を実際に当てはめた例か、判断が分かれる条件を一つ加えてください。",
        promptVi: "Đóng quầy",
        modelJa:
          "窓口の件数は評価から外し、応対例の再利用を進めます。外国語の例から電話研修に取り込みます。",
        modelVi: "Dùng đào tạo."
      },
      {
        promptJa:
          "中止した展示会の担当に次の仕事を割り当てます。執行役員から対応を任されました。何を続けるかに加えて、その選択によって何を諦めるか、あるいは何を別の部署で生かせるかを述べてください。人員や予算に限りがあることを前提に、実行に移せる具体的な提案を二文程度でまとめましょう。人を動かす場合は受け入れ側の仕事を、判断を保留する場合は再検討に必要な情報を示してください。",
        promptVi: "Hủy triển lãm",
        modelJa:
          "出展者との調整経験を生かし、担当者を仕入先との交渉に振り向けます。会場の予約取消しは総務に引き継ぎます。",
        modelVi: "Chuyển đàm phán."
      }
    ]
  },
  "j1-w08-review": {
    dialogue: [
      turn(
        officer,
        "五件のうち二件は決まった。残りの三件は全部、続けるのか。",
        "ごけんのうちにけんはきまった。のこりのさんけんはぜんぶ、つづけるのか。",
        "Ba dự án còn lại đều tiếp?"
      ),
      turn(
        deputy,
        "二件は続けますが、最後の一件は試験だけに絞ります。",
        "にけんはつづけますが、さいごのいっけんはしけんだけにしぼります。",
        "Giữ hai, một chỉ thử."
      ),
      turn(
        officer,
        "試験だけ残す理由を聞かせてくれ。",
        "しけんだけのこすりゆうをきかせてくれ。",
        "Sao giữ khâu thử?"
      ),
      turn(
        deputy,
        "成長は期待できますが、実際に買うという会社がまだ一社もありません。",
        "せいちょうはきたいできますが、じっさいにかうというかいしゃがまだいっしゃもありません。",
        "Có triển vọng, chưa có khách mua."
      ),
      turn(
        officer,
        "試験にいくら使ったかは見たのか。",
        "しけんにいくらつかったかはみたのか。",
        "Đã chi bao nhiêu?"
      ),
      turn(
        deputy,
        "過去の費用は切り離し、次の試験に必要な金額だけを出しました。",
        "かこのひようはきりはなし、つぎのしけんにひつようなきんがくだけをだしました。",
        "Chỉ tính lần thử tới."
      ),
      turn(
        officer,
        "人を増やさずにできる範囲か。",
        "ひとをふやさずにできるはんいか。",
        "Đủ người chứ?"
      ),
      turn(
        deputy,
        "はい。検査の案件で使った方法をそのまま使えます。",
        "はい。けんさのあんけんでつかったほうほうをそのままつかえます。",
        "Dùng lại cách kiểm tra."
      ),
      turn(
        officer,
        "では、続ける条件を一つ決めておこう。",
        "では、つづけるじょうけんをひとつきめておこう。",
        "Đặt điều kiện đi."
      ),
      turn(
        deputy,
        "三月末までに注文が入らなければ、試験も打ち切ります。",
        "さんがつまつまでにちゅうもんがはいらなければ、しけんもうちきります。",
        "Hết tháng ba chưa có đơn thì dừng."
      )
    ],
    vocabulary: {
      事業ポートフォリオ: {
        collocationJa: "事業ポートフォリオを組み替える",
        collocationVi: "đổi danh mục",
        exampleJa: "縮小後の事業ポートフォリオを取締役に示した。",
        exampleVi: "trình lại"
      },
      機会費用: {
        collocationJa: "機会費用を見積もる",
        collocationVi: "tính cơ hội mất",
        exampleJa: "機会費用を含めると二案の順位が逆転した。",
        exampleVi: "đảo hạng"
      },
      埋没費用: {
        collocationJa: "埋没費用を除く",
        collocationVi: "trừ phí chìm",
        exampleJa: "埋没費用を除いた二案の差はわずかだ。",
        exampleVi: "chênh ít"
      },
      継続基準: {
        collocationJa: "継続基準を設ける",
        collocationVi: "đặt tiêu chí",
        exampleJa: "試作に限って継続基準を満たした。",
        exampleVi: "chỉ thử"
      },
      資源制約: {
        collocationJa: "資源制約を踏まえる",
        collocationVi: "xét giới hạn",
        exampleJa: "年度末には資源制約が一段と厳しくなる。",
        exampleVi: "cuối năm"
      },
      選択と集中: {
        collocationJa: "選択と集中を進める",
        collocationVi: "tập trung",
        exampleJa: "一律削減と選択と集中では結果が違う。",
        exampleVi: "khác cắt đều"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "雑誌の連載を縮小するか打ち切るかで意見が割れました。あなたは開発予算の見直しを担当する部長代理です。各部門の責任者が出席する会議で、何を比較し、何を今回の判断から外すかを説明してください。自分の部門に有利な案件を先に選んだと思われないよう、他の部門が同じ基準で再評価できる言い方を工夫しましょう。結論を一文で述べてから、その基準を実際に当てはめた例か、判断が分かれる条件を一つ加えてください。",
        promptVi: "Giảm hay dừng?",
        modelJa: "過去の掲載回数は度外視します。次号の予約が百件に届けば月一回に縮小して続けます。",
        modelVi: "Đủ 100 thì giữ."
      },
      {
        promptJa:
          "二つの試験店の一方にしか店長を置けません。執行役員から対応を任されました。何を続けるかに加えて、その選択によって何を諦めるか、あるいは何を別の部署で生かせるかを述べてください。人員や予算に限りがあることを前提に、実行に移せる具体的な提案を二文程度でまとめましょう。人を動かす場合は受け入れ側の仕事を、判断を保留する場合は再検討に必要な情報を示してください。",
        promptVi: "Một quản lý",
        modelJa:
          "売上の伸びと自立度で比較し、伸びていても指導が要る店に店長を振り向けます。もう一店は本部が遠隔で支援します。",
        modelVi: "Ưu tiên nơi cần kèm."
      }
    ]
  },
  "j1-w08-checkpoint": {
    dialogue: [
      turn(
        officer,
        "予算は二割減ったが、工場から一人、戻してほしいと連絡があったよ。",
        "よさんはにわりへったが、こうじょうからひとり、もどしてほしいとれんらくがあったよ。",
        "Xưởng xin lại một người."
      ),
      turn(
        deputy,
        "小型の機械の試験に入った二人のうち、一人でしょうか。",
        "こがたのきかいのしけんにはいったふたりのうち、ひとりでしょうか。",
        "Một trong hai người thử máy?"
      ),
      turn(
        officer,
        "そうだ。経験のあるほうを来週から、と言っている。",
        "そうだ。けいけんのあるほうをらいしゅうから、といっている。",
        "Người có kinh nghiệm, tuần sau."
      ),
      turn(
        deputy,
        "それでは納期を守れません。ほかの三件と同じ基準で考え直しましょう。",
        "それではのうきをまもれません。ほかのさんけんとおなじきじゅんでかんがえなおしましょう。",
        "Sẽ trễ, xin xét cùng chuẩn."
      ),
      turn(
        officer,
        "もう研修にもお金を使ったしな。",
        "もうけんしゅうにもおかねをつかったしな。",
        "Đã tốn phí đào tạo."
      ),
      turn(
        deputy,
        "その費用は判断から外します。問題は傷を見つけられる人が残るかです。",
        "そのひようははんだんからはずします。もんだいはきずをみつけられるひとがのこるかです。",
        "Cần giữ người biết tìm lỗi."
      ),
      turn(
        officer,
        "若手が一人でできるようになれば、戻せるか。",
        "わかてがひとりでできるようになれば、もどせるか。",
        "Người trẻ làm được thì trả?"
      ),
      turn(
        deputy,
        "はい。次の試験を若手だけに任せられるか、金曜日に確認します。",
        "はい。つぎのしけんをわかてだけにまかせられるか、きんようびにかくにんします。",
        "Thứ sáu sẽ kiểm tra."
      ),
      turn(
        officer,
        "それまでは応援の話を待ってもらおう。",
        "それまではおうえんのはなしをまってもらおう。",
        "Xin xưởng chờ."
      ),
      turn(
        deputy,
        "私から工場に、判断の理由と返事の時期を伝えます。",
        "わたしからこうじょうに、はんだんのりゆうとへんじのじきをつたえます。",
        "Tôi báo lý do và hẹn trả lời."
      )
    ],
    vocabulary: {
      事業ポートフォリオ: {
        collocationJa: "事業ポートフォリオを組み替える",
        collocationVi: "đổi danh mục",
        exampleJa: "事業ポートフォリオに空いた枠をあえて残した。",
        exampleVi: "để trống"
      },
      機会費用: {
        collocationJa: "機会費用を見積もる",
        collocationVi: "tính cơ hội mất",
        exampleJa: "欠員を放置する機会費用を試算した。",
        exampleVi: "thiếu người"
      },
      埋没費用: {
        collocationJa: "埋没費用を除く",
        collocationVi: "trừ phí chìm",
        exampleJa: "埋没費用と今後の解約料を混同してはいけない。",
        exampleVi: "tách phí hủy"
      },
      継続基準: {
        collocationJa: "継続基準を設ける",
        collocationVi: "đặt tiêu chí",
        exampleJa: "次の審査で使う継続基準を議事録に残す。",
        exampleVi: "lưu chuẩn"
      },
      資源制約: {
        collocationJa: "資源制約を踏まえる",
        collocationVi: "xét giới hạn",
        exampleJa: "資源制約が解消するまで新規募集を控える。",
        exampleVi: "chờ gỡ"
      },
      選択と集中: {
        collocationJa: "選択と集中を進める",
        collocationVi: "tập trung",
        exampleJa: "選択と集中の効果を半年後に測る。",
        exampleVi: "đo sau"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "新旧二つの製品に同じ広告費を付けるよう求められました。あなたは開発予算の見直しを担当する部長代理です。各部門の責任者が出席する会議で、何を比較し、何を今回の判断から外すかを説明してください。自分の部門に有利な案件を先に選んだと思われないよう、他の部門が同じ基準で再評価できる言い方を工夫しましょう。結論を一文で述べてから、その基準を実際に当てはめた例か、判断が分かれる条件を一つ加えてください。",
        promptVi: "Chia đều?",
        modelJa:
          "販売年数を度外視して追加の注文数で比較します。同じ額で注文が倍になるなら新製品に重点を置きます。",
        modelVi: "So đơn tăng thêm."
      },
      {
        promptJa:
          "保守要員を新規開発に戻せるか判断してください。執行役員から対応を任されました。何を続けるかに加えて、その選択によって何を諦めるか、あるいは何を別の部署で生かせるかを述べてください。人員や予算に限りがあることを前提に、実行に移せる具体的な提案を二文程度でまとめましょう。人を動かす場合は受け入れ側の仕事を、判断を保留する場合は再検討に必要な情報を示してください。",
        promptVi: "Trả kỹ sư?",
        modelJa:
          "代わりの担当が単独で故障に対応できれば開発に一人を戻します。難しければ過去の修理記録を使って訓練を続けます。",
        modelVi: "Chờ người thay tự xử lý."
      }
    ]
  }
};
