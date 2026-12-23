import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";

// J1 week 9, by slug.

const deputy: PilotSpeaker = { speakerJa: "部長代理", speakerVi: "Phó phòng", voice: "female" };
const officer: PilotSpeaker = {
  speakerJa: "執行役員",
  speakerVi: "Giám đốc điều hành",
  voice: "male"
};

const grammar = {
  "～を最優先とする": {
    structureJa:
      "名詞＋を最優先とする。複数の作業が同時に必要になり、順番が問題となる場面で、他の判断に先立つ基準を示す。動作を置くなら「全員が避難できたことを確かめるのを最優先とします」と言えるが、緊急の連絡では「避難の確認を最優先とします」と短くすると伝わりやすい。続けて「確認が取れるまで、建物には戻らないでください」のように、後回しにする行動とその期限を示せば、部署ごとの解釈の違いを減らせる。",
    contrastJa:
      "「安全を重視します」は安全に大きな比重を置く方針。「安全を最優先とします」は納期と安全の両方を守れないときに、どちらを先に取るかまで明らかにする。「安全が第一です」と比べると、対策本部の決定を正式に伝える響きがある。二つの作業を同時に最優先と言わず、両立しない場合の判断を示すことが重要になる。なお「復旧を最優先に進める」では「最優先に」が動作の進め方を説明する。単独で方針を宣言するなら、文末を「最優先とします」で結ぶ。",
    contrastVi: "Ưu tiên cao nhất.",
    pitfallVi: "Tránh xếp hai việc cùng nhất."
  },
  "～ごとに更新する": {
    structureJa:
      "時間の長さを表す数詞＋ごとに更新する。一定の間隔を置いて、新しい情報を反映させることを約束する。「午前九時を起点に三時間ごとに更新する」なら、次は正午、その次は午後三時になる。何を更新するかは「在庫表を」のように目的語にしても、「在庫表は」のように話題にしてもよい。変化がない場合も最終確認の時刻を残すと、確認して変化がなかったのか、確認自体が遅れているのかが区別できる。",
    contrastJa:
      "「二時間以内に更新します」は一度の更新の期限。「二時間後に更新します」は次の一回の時点。「二時間ごとに更新します」は同じ間隔で繰り返す取り決め。「情報が入り次第、更新します」では時刻を固定しない。定時の報告と緊急の連絡を併用する場合は「ただし、危険が判明した場合は直ちに知らせます」と例外を明示する。「工場ごとに更新する」のように場所を表す名詞に付くと、時間の間隔ではなく、更新する単位を表す。例えば「各工場の在庫を二時間ごとに更新する」なら、工場別の数字が同じ間隔で並ぶため、どの工場に応援を頼むか判断しやすくなる。",
    contrastVi: "Lặp định kỳ.",
    pitfallVi: "Đừng nhầm với sau hai giờ."
  }
};
export const J1_W09: Readonly<Record<string, PilotLesson>> = {
  "j1-w09-l01": {
    dialogue: [
      turn(
        officer,
        "地震で工場が止まった。出荷の前に、まず何を確認する。",
        "じしんでこうじょうがとまった。しゅっかのまえに、まずなにをかくにんする。",
        "Động đất, kiểm gì trước?"
      ),
      turn(
        deputy,
        "従業員の安全確認を最優先とします。",
        "じゅうぎょういんのあんぜんかくにんをさいゆうせんとします。",
        "Ưu tiên an toàn nhân viên."
      ),
      turn(
        officer,
        "夜の担当はもう帰ったのか。",
        "よるのたんとうはもうかえったのか。",
        "Ca đêm về chưa?"
      ),
      turn(
        deputy,
        "名簿では三人です。二人とは連絡が取れました。",
        "めいぼではさんにんです。ふたりとはれんらくがとれました。",
        "Ba người, đã liên lạc hai."
      ),
      turn(
        officer,
        "残る一人は工場の中か。",
        "のこるひとりはこうじょうのなかか。",
        "Một người còn trong xưởng?"
      ),
      turn(
        deputy,
        "まだ分かりません。今、ご家族にも連絡しています。",
        "まだわかりません。いま、ごかぞくにもれんらくしています。",
        "Chưa rõ, đang gọi nhà."
      ),
      turn(
        officer,
        "資料を取りに中へ戻りたいという人がいるそうだ。",
        "しりょうをとりになかへもどりたいというひとがいるそうだ。",
        "Có người muốn quay lấy hồ sơ."
      ),
      turn(
        deputy,
        "安全が確認できるまでは、誰も戻さないよう伝えました。",
        "あんぜんがかくにんできるまでは、だれももどさないようつたえました。",
        "Đã dặn chờ an toàn."
      ),
      turn(
        officer,
        "では、出荷の判断は私が引き取ろう。",
        "では、しゅっかのはんだんはわたしがひきとろう。",
        "Để tôi lo xuất hàng."
      ),
      turn(
        deputy,
        "助かります。もう一人の安否が分かり次第、ご報告します。",
        "たすかります。もうひとりのあんぴがわかりしだい、ごほうこくします。",
        "Có tin sẽ báo ngay."
      )
    ],
    vocabulary: {
      対策本部: {
        collocationJa: "対策本部を設ける",
        collocationVi: "lập ban",
        exampleJa: "対策本部の最初の仕事は人員の把握だった。",
        exampleVi: "kiểm người"
      },
      指揮系統: {
        collocationJa: "指揮系統を一本化する",
        collocationVi: "thống nhất lệnh",
        exampleJa: "避難の指揮系統を全員で確認した。",
        exampleVi: "lệnh sơ tán"
      },
      安否確認: {
        collocationJa: "安否確認を急ぐ",
        collocationVi: "hỏi an nguy",
        exampleJa: "夜勤者も安否確認の対象に加えた。",
        exampleVi: "cả ca đêm"
      },
      事実ログ: {
        collocationJa: "事実ログに残す",
        collocationVi: "ghi sự kiện",
        exampleJa: "避難を始めた時刻を事実ログに記した。",
        exampleVi: "giờ rời"
      },
      供給継続: {
        collocationJa: "供給継続を図る",
        collocationVi: "duy trì cung ứng",
        exampleJa: "安全を確保してから供給継続を検討する。",
        exampleVi: "sau an toàn"
      },
      復旧見通し: {
        collocationJa: "復旧見通しを示す",
        collocationVi: "dự báo phục hồi",
        exampleJa: "復旧見通しより先に避難の完了を報告した。",
        exampleVi: "báo sơ tán"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "大雨で配送車が二台戻らず、営業は荷物の状況を聞いています。災害対応を取りまとめる部長代理として、部門の責任者に最初の指示を出してください。情報が全部そろうまで待つことはできません。今すぐ動いてよい人と、確認を待つべき人の区別がつくよう、優先事項や判断を下す条件を先に伝えます。その後に、担当する人が誰に何を報告するか、または次にどんな情報を待つかを一つ具体的に加えてください。緊急の電話でも一度で伝わる長さにまとめましょう。",
        promptVi: "Xe chưa về",
        modelJa:
          "運転手の安否確認を最優先とします。配車担当は本人と連絡が取れ次第、本部に知らせてください。",
        modelVi: "Hỏi tài xế trước."
      },
      {
        promptJa:
          "停電した店舗で売上の集計を求められました。執行役員から状況を聞かれた部長代理として、事実と判断を分けて報告してください。今の段階で確かめられないことは、無理に断定する必要はありません。代わりに、誰の確認を待つのか、どの時点で改めて知らせるのか、どんな変化があれば予定を早めるのかのいずれかを明示しましょう。報告を受けた人が、推測をそのまま外部に伝えたり、同じ問い合わせを現場に繰り返したりせずに済む答え方を考えてください。",
        promptVi: "Mất điện",
        modelJa:
          "停電は確認済みです。今はお客様の避難を最優先とし、人数が分かった時点で店長から報告を受けます。",
        modelVi: "Chờ số người."
      }
    ]
  },
  "j1-w09-l02": {
    dialogue: [
      turn(
        officer,
        "営業は明日には動くと言い、工場は一週間かかると言ったそうだ。",
        "えいぎょうはあしたにはうごくといい、こうじょうはいっしゅうかんかかるといったそうだ。",
        "Bên nói mai, bên nói một tuần."
      ),
      turn(
        deputy,
        "同じお客様に二つの回答が届いてしまいました。",
        "おなじおきゃくさまにふたつのかいとうがとどいてしまいました。",
        "Một khách nhận hai tin."
      ),
      turn(
        officer,
        "これ以上、話が広がらないようにできるか。",
        "これいじょう、はなしがひろがらないようにできるか。",
        "Ngăn lan tin được chứ?"
      ),
      turn(
        deputy,
        "対外発信は広報責任者に一本化します。",
        "たいがいはっしんはこうほうせきにんしゃにいっぽんかします。",
        "Chỉ trưởng truyền thông phát ngôn."
      ),
      turn(
        officer,
        "工場からの連絡も止めてしまうのか。",
        "こうじょうからのれんらくもとめてしまうのか。",
        "Ngừng cả tin từ xưởng?"
      ),
      turn(
        deputy,
        "いいえ。工場から対策本部への報告は続けてもらいます。",
        "いいえ。こうじょうからたいさくほんぶへのほうこくはつづけてもらいます。",
        "Xưởng vẫn báo ban ứng phó."
      ),
      turn(
        officer,
        "すでに伝えた日付はどうする。",
        "すでにつたえたひづけはどうする。",
        "Còn ngày đã báo?"
      ),
      turn(
        deputy,
        "広報から、どちらも確認が取れていないと訂正します。",
        "こうほうから、どちらもかくにんがとれていないとていせいします。",
        "Đính chính cả hai chưa rõ."
      ),
      turn(
        officer,
        "営業には、電話があったらどう答えるように伝えたんだ。",
        "えいぎょうには、でんわがあったらどうこたえるようにつたえたんだ。",
        "Kinh doanh trả lời sao?"
      ),
      turn(
        deputy,
        "お名前と用件を伺い、広報から折り返すとお伝えするように、と。",
        "おなまえとようけんをうかがい、こうほうからおりかえすとおつたえするように、と。",
        "Ghi tên, việc, hẹn gọi lại."
      )
    ],
    vocabulary: {
      対策本部: {
        collocationJa: "対策本部を設ける",
        collocationVi: "lập ban",
        exampleJa: "発表文は対策本部が承認した。",
        exampleVi: "duyệt tin"
      },
      指揮系統: {
        collocationJa: "指揮系統を一本化する",
        collocationVi: "thống nhất lệnh",
        exampleJa: "外部の窓口と内部の指揮系統は区別する。",
        exampleVi: "tách đầu mối"
      },
      安否確認: {
        collocationJa: "安否確認を急ぐ",
        collocationVi: "hỏi an nguy",
        exampleJa: "安否確認の途中で氏名は公表しない。",
        exampleVi: "giữ kín"
      },
      事実ログ: {
        collocationJa: "事実ログに残す",
        collocationVi: "ghi sự kiện",
        exampleJa: "発表した文面を事実ログに添えた。",
        exampleVi: "đính tin"
      },
      供給継続: {
        collocationJa: "供給継続を図る",
        collocationVi: "duy trì cung ứng",
        exampleJa: "供給継続の条件を顧客に説明した。",
        exampleVi: "báo điều kiện"
      },
      復旧見通し: {
        collocationJa: "復旧見通しを示す",
        collocationVi: "dự báo phục hồi",
        exampleJa: "未承認の復旧見通しが顧客に伝わった。",
        exampleVi: "lọt tin"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "取材の電話が各支店に殺到しています。災害対応を取りまとめる部長代理として、部門の責任者に最初の指示を出してください。情報が全部そろうまで待つことはできません。今すぐ動いてよい人と、確認を待つべき人の区別がつくよう、優先事項や判断を下す条件を先に伝えます。その後に、担当する人が誰に何を報告するか、または次にどんな情報を待つかを一つ具体的に加えてください。緊急の電話でも一度で伝わる長さにまとめましょう。",
        promptVi: "Báo chí gọi",
        modelJa:
          "取材への回答は本社の広報部長に一本化します。支店では連絡先を控えて本社に回してください。",
        modelVi: "Chuyển về trụ sở."
      },
      {
        promptJa:
          "顧客に誤った再開日を案内したことが判明しました。執行役員から状況を聞かれた部長代理として、事実と判断を分けて報告してください。今の段階で確かめられないことは、無理に断定する必要はありません。代わりに、誰の確認を待つのか、どの時点で改めて知らせるのか、どんな変化があれば予定を早めるのかのいずれかを明示しましょう。報告を受けた人が、推測をそのまま外部に伝えたり、同じ問い合わせを現場に繰り返したりせずに済む答え方を考えてください。",
        promptVi: "Sai ngày mở",
        modelJa:
          "案内の誤りを確認しました。訂正は営業責任者に一本化し、先方に届いたかを正午にご報告します。",
        modelVi: "Trưa báo kết quả."
      }
    ]
  },
  "j1-w09-l03": {
    dialogue: [
      turn(
        officer,
        "このメモには機械が壊れたとある。誰が見たんだ。",
        "このメモにはきかいがこわれたとある。だれがみたんだ。",
        "Ai thấy máy hỏng?"
      ),
      turn(
        deputy,
        "音を聞いた人はいますが、機械を見た人はいません。",
        "おとをきいたひとはいますが、きかいをみたひとはいません。",
        "Chỉ nghe tiếng."
      ),
      turn(
        officer,
        "では、壊れたと書いてはいけないね。",
        "では、こわれたとかいてはいけないね。",
        "Vậy chưa ghi hỏng."
      ),
      turn(
        deputy,
        "確認済み事実と推測を分けて記録します。",
        "かくにんずみじじつとすいそくをわけてきろくします。",
        "Tách sự thật và suy đoán."
      ),
      turn(officer, "音についてはどう残す。", "おとについてはどうのこす。", "Ghi tiếng động sao?"),
      turn(
        deputy,
        "七時に大きな音を聞いた、と本人の言葉で残します。",
        "しちじにおおきなおとをきいた、とほんにんのことばでのこします。",
        "Ghi nguyên lời, tiếng lớn lúc bảy giờ."
      ),
      turn(
        officer,
        "原因のほうは、まだ分からないわけだ。",
        "げんいんのほうは、まだわからないわけだ。",
        "Nguyên nhân chưa rõ?"
      ),
      turn(
        deputy,
        "はい。原因は確認中とし、確認を頼んだ相手も書きます。",
        "はい。げんいんはかくにんちゅうとし、かくにんをたのんだあいてもかきます。",
        "Ghi đang kiểm và người phụ trách."
      ),
      turn(
        officer,
        "最初のメモは消さずに残しておいてくれ。",
        "さいしょのメモはけさずにのこしておいてくれ。",
        "Giữ bản ghi đầu."
      ),
      turn(
        deputy,
        "承知しました。訂正の時刻と理由も記録しておきます。",
        "しょうちしました。ていせいのじこくとりゆうもきろくしておきます。",
        "Ghi giờ và lý do sửa."
      )
    ],
    vocabulary: {
      対策本部: {
        collocationJa: "対策本部を設ける",
        collocationVi: "lập ban",
        exampleJa: "対策本部に届く情報には時刻を付ける。",
        exampleVi: "ghi giờ"
      },
      指揮系統: {
        collocationJa: "指揮系統を一本化する",
        collocationVi: "thống nhất lệnh",
        exampleJa: "指揮系統を無視した指示が届いた。",
        exampleVi: "vượt cấp"
      },
      安否確認: {
        collocationJa: "安否確認を急ぐ",
        collocationVi: "hỏi an nguy",
        exampleJa: "安否確認の結果は本人の連絡と伝聞を分けた。",
        exampleVi: "tách nguồn"
      },
      事実ログ: {
        collocationJa: "事実ログに残す",
        collocationVi: "ghi sự kiện",
        exampleJa: "訂正前の数字も事実ログで追える。",
        exampleVi: "tra số cũ"
      },
      供給継続: {
        collocationJa: "供給継続を図る",
        collocationVi: "duy trì cung ứng",
        exampleJa: "供給継続を裏付ける在庫の記録がない。",
        exampleVi: "thiếu số kho"
      },
      復旧見通し: {
        collocationJa: "復旧見通しを示す",
        collocationVi: "dự báo phục hồi",
        exampleJa: "復旧見通しには推定の根拠を添える。",
        exampleVi: "ghi căn cứ"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "倉庫から煙が見えるという電話だけが入りました。災害対応を取りまとめる部長代理として、部門の責任者に最初の指示を出してください。情報が全部そろうまで待つことはできません。今すぐ動いてよい人と、確認を待つべき人の区別がつくよう、優先事項や判断を下す条件を先に伝えます。その後に、担当する人が誰に何を報告するか、または次にどんな情報を待つかを一つ具体的に加えてください。緊急の電話でも一度で伝わる長さにまとめましょう。",
        promptVi: "Tin có khói",
        modelJa:
          "通報内容と火災の有無は分けて記録してください。受付は通報の時刻と場所を直ちに本部へ伝えてください。",
        modelVi: "Tách tin và thực tế."
      },
      {
        promptJa:
          "道路が通れるという情報の出どころが不明です。執行役員から状況を聞かれた部長代理として、事実と判断を分けて報告してください。今の段階で確かめられないことは、無理に断定する必要はありません。代わりに、誰の確認を待つのか、どの時点で改めて知らせるのか、どんな変化があれば予定を早めるのかのいずれかを明示しましょう。報告を受けた人が、推測をそのまま外部に伝えたり、同じ問い合わせを現場に繰り返したりせずに済む答え方を考えてください。",
        promptVi: "Tin thông đường",
        modelJa:
          "通行可能という話は未確認です。道路管理者から回答が届き次第、確認時刻とともに記録を更新します。",
        modelVi: "Chờ đơn vị quản lý."
      }
    ]
  },
  "j1-w09-l04": {
    dialogue: [
      turn(
        officer,
        "復旧はいつかと、工場に何度も電話が入っている。",
        "ふっきゅうはいつかと、こうじょうになんどもでんわがはいっている。",
        "Xưởng liên tục bị hỏi ngày chạy lại."
      ),
      turn(
        deputy,
        "このままでは、確認の仕事が進みません。",
        "このままでは、かくにんのしごとがすすみません。",
        "Cản trở kiểm tra."
      ),
      turn(
        officer,
        "次の連絡の時刻を決めておこうか。",
        "つぎのれんらくのじこくをきめておこうか。",
        "Hẹn giờ báo nhé?"
      ),
      turn(
        deputy,
        "復旧見通しは二時間ごとに更新します。",
        "ふっきゅうみとおしはにじかんごとにこうしんします。",
        "Cứ hai giờ cập nhật."
      ),
      turn(
        officer,
        "今が八時だから、次は十時だね。",
        "いまがはちじだから、つぎはじゅうじだね。",
        "Giờ tám, lần sau mười?"
      ),
      turn(
        deputy,
        "はい。その次は十二時です。広報からお知らせします。",
        "はい。そのつぎはじゅうにじです。こうほうからおしらせします。",
        "Sau đó mười hai, truyền thông báo."
      ),
      turn(
        officer,
        "新しい情報がなければ、一回、休んでもいいのか。",
        "あたらしいじょうほうがなければ、いっかい、やすんでもいいのか。",
        "Không tin mới thì bỏ lượt?"
      ),
      turn(
        deputy,
        "いいえ。変化がないことと、最後に確認した時刻を伝えます。",
        "いいえ。へんかがないことと、さいごにかくにんしたじこくをつたえます。",
        "Vẫn báo giờ kiểm và tình hình."
      ),
      turn(
        officer,
        "危険が分かった場合も十時まで待つのか。",
        "きけんがわかったばあいもじゅうじまでまつのか。",
        "Có nguy hiểm cũng chờ?"
      ),
      turn(
        deputy,
        "その場合は例外です。すぐに全員に知らせます。",
        "そのばあいはれいがいです。すぐにぜんいんにしらせます。",
        "Ngoại lệ, báo ngay."
      )
    ],
    vocabulary: {
      対策本部: {
        collocationJa: "対策本部を設ける",
        collocationVi: "lập ban",
        exampleJa: "夜間も対策本部に担当を置いた。",
        exampleVi: "trực đêm"
      },
      指揮系統: {
        collocationJa: "指揮系統を一本化する",
        collocationVi: "thống nhất lệnh",
        exampleJa: "交代時に指揮系統を図で示した。",
        exampleVi: "bàn giao"
      },
      安否確認: {
        collocationJa: "安否確認を急ぐ",
        collocationVi: "hỏi an nguy",
        exampleJa: "安否確認の集計を定時に配信する。",
        exampleVi: "báo đều"
      },
      事実ログ: {
        collocationJa: "事実ログに残す",
        collocationVi: "ghi sự kiện",
        exampleJa: "事実ログの最終更新は正午だった。",
        exampleVi: "lúc trưa"
      },
      供給継続: {
        collocationJa: "供給継続を図る",
        collocationVi: "duy trì cung ứng",
        exampleJa: "供給継続の可否は朝夕に見直す。",
        exampleVi: "xét hai lần"
      },
      復旧見通し: {
        collocationJa: "復旧見通しを示す",
        collocationVi: "dự báo phục hồi",
        exampleJa: "復旧見通しが変わらなくても時刻は改める。",
        exampleVi: "đổi giờ"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "予約サイトの障害について利用者への告知時刻を決めます。災害対応を取りまとめる部長代理として、部門の責任者に最初の指示を出してください。情報が全部そろうまで待つことはできません。今すぐ動いてよい人と、確認を待つべき人の区別がつくよう、優先事項や判断を下す条件を先に伝えます。その後に、担当する人が誰に何を報告するか、または次にどんな情報を待つかを一つ具体的に加えてください。緊急の電話でも一度で伝わる長さにまとめましょう。",
        promptVi: "Lỗi đặt chỗ",
        modelJa:
          "障害情報は九時から一時間ごとに更新します。運用担当は復旧を確認したら定時を待たずに広報へ知らせてください。",
        modelVi: "Khôi phục báo ngay."
      },
      {
        promptJa:
          "午後一時から三時間おきに物流状況を確認します。執行役員から状況を聞かれた部長代理として、事実と判断を分けて報告してください。今の段階で確かめられないことは、無理に断定する必要はありません。代わりに、誰の確認を待つのか、どの時点で改めて知らせるのか、どんな変化があれば予定を早めるのかのいずれかを明示しましょう。報告を受けた人が、推測をそのまま外部に伝えたり、同じ問い合わせを現場に繰り返したりせずに済む答え方を考えてください。",
        promptVi: "Theo dõi hàng",
        modelJa:
          "午後一時現在、配送は停止中です。状況は三時間ごとに更新し、次は午後四時にご報告します。",
        modelVi: "Bốn giờ báo tiếp."
      }
    ]
  },
  "j1-w09-l05": {
    dialogue: [
      turn(
        officer,
        "工場が止まったままなら、いつ別の工場に頼む。",
        "こうじょうがとまったままなら、いつべつのこうじょうにたのむ。",
        "Khi nào nhờ xưởng khác?"
      ),
      turn(
        deputy,
        "在庫がなくなってからでは、間に合いません。",
        "ざいこがなくなってからでは、まにあいません。",
        "Hết kho là muộn."
      ),
      turn(officer, "では、どこで切り替えるんだ。", "では、どこできりかえるんだ。", "Ngưỡng nào?"),
      turn(
        deputy,
        "代替供給の発動基準を在庫三日分とします。",
        "だいたいきょうきゅうのはつどうきじゅんをざいこみっかぶんとします。",
        "Kích hoạt khi còn đủ ba ngày."
      ),
      turn(
        officer,
        "三日という数字には理由があるのか。",
        "みっかというすうじにはりゆうがあるのか。",
        "Sao ba ngày?"
      ),
      turn(
        deputy,
        "先方の準備に二日、こちらに届くまでにもう一日かかります。",
        "せんぽうのじゅんびにふつか、こちらにとどくまでにもういちにちかかります。",
        "Chuẩn bị hai, vận chuyển một."
      ),
      turn(
        officer,
        "今の在庫はどれくらいだ。",
        "いまのざいこはどれくらいだ。",
        "Kho hiện còn bao nhiêu?"
      ),
      turn(
        deputy,
        "今朝の時点では四日分です。ただ、大口の注文が入りました。",
        "けさのじてんではよっかぶんです。ただ、おおぐちのちゅうもんがはいりました。",
        "Sáng đủ bốn ngày, vừa có đơn lớn."
      ),
      turn(
        officer,
        "その注文を入れると、もう三日分ではないか。",
        "そのちゅうもんをいれると、もうみっかぶんではないか。",
        "Tính vào còn ba ngày?"
      ),
      turn(
        deputy,
        "はい。今、数を確認して、基準に達していればすぐに手配します。",
        "はい。いま、かずをかくにんして、きじゅんにたっしていればすぐにてはいします。",
        "Kiểm đủ ngưỡng thì đặt ngay."
      )
    ],
    vocabulary: {
      対策本部: {
        collocationJa: "対策本部を設ける",
        collocationVi: "lập ban",
        exampleJa: "対策本部が他工場への要請を決めた。",
        exampleVi: "xin hỗ trợ"
      },
      指揮系統: {
        collocationJa: "指揮系統を一本化する",
        collocationVi: "thống nhất lệnh",
        exampleJa: "倉庫まで指揮系統が届いていなかった。",
        exampleVi: "sót kho"
      },
      安否確認: {
        collocationJa: "安否確認を急ぐ",
        collocationVi: "hỏi an nguy",
        exampleJa: "応援先でも安否確認を済ませた。",
        exampleVi: "cả nơi hỗ trợ"
      },
      事実ログ: {
        collocationJa: "事実ログに残す",
        collocationVi: "ghi sự kiện",
        exampleJa: "出荷を止めた理由を事実ログに追記した。",
        exampleVi: "lý do dừng"
      },
      供給継続: {
        collocationJa: "供給継続を図る",
        collocationVi: "duy trì cung ứng",
        exampleJa: "別の港を使って供給継続を図った。",
        exampleVi: "đổi cảng"
      },
      復旧見通し: {
        collocationJa: "復旧見通しを示す",
        collocationVi: "dự báo phục hồi",
        exampleJa: "復旧見通しが立たず別の工場に頼った。",
        exampleVi: "nhờ xưởng khác"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "予備の車を手配する条件は欠車二台です。災害対応を取りまとめる部長代理として、部門の責任者に最初の指示を出してください。情報が全部そろうまで待つことはできません。今すぐ動いてよい人と、確認を待つべき人の区別がつくよう、優先事項や判断を下す条件を先に伝えます。その後に、担当する人が誰に何を報告するか、または次にどんな情報を待つかを一つ具体的に加えてください。緊急の電話でも一度で伝わる長さにまとめましょう。",
        promptVi: "Thiếu xe",
        modelJa:
          "二台が出せなくなった時点で予備車を手配してください。配車係は欠車の台数を本部に報告してください。",
        modelVi: "Thiếu hai thì điều."
      },
      {
        promptJa:
          "代わりの倉庫を使うには空きが一割を切る必要があります。執行役員から状況を聞かれた部長代理として、事実と判断を分けて報告してください。今の段階で確かめられないことは、無理に断定する必要はありません。代わりに、誰の確認を待つのか、どの時点で改めて知らせるのか、どんな変化があれば予定を早めるのかのいずれかを明示しましょう。報告を受けた人が、推測をそのまま外部に伝えたり、同じ問い合わせを現場に繰り返したりせずに済む答え方を考えてください。",
        promptVi: "Kho dự phòng",
        modelJa:
          "空きは現在二割です。一割を下回れば別の倉庫に切り替えます。次の入荷直後にもう一度確認します。",
        modelVi: "Đo sau nhập."
      }
    ]
  },
  "j1-w09-review": {
    dialogue: [
      turn(
        officer,
        "夜の担当に代わる前に、朝からの動きを整理してくれ。",
        "よるのたんとうにかわるまえに、あさからのうごきをせいりしてくれ。",
        "Tóm tắt để giao ca."
      ),
      turn(
        deputy,
        "最後の一人からも連絡があり、三人とも無事です。",
        "さいごのひとりからもれんらくがあり、さんにんともぶじです。",
        "Cả ba đã an toàn."
      ),
      turn(
        officer,
        "それはよかった。機械の件はどうなった。",
        "それはよかった。きかいのけんはどうなった。",
        "Còn máy móc?"
      ),
      turn(
        deputy,
        "大きな音の原因はまだ不明です。故障とは書いていません。",
        "おおきなおとのげんいんはまだふめいです。こしょうとはかいていません。",
        "Chưa rõ tiếng động, chưa ghi hỏng."
      ),
      turn(
        officer,
        "では、今夜の出荷を約束したという話は何だ。",
        "では、こんやのしゅっかをやくそくしたというはなしはなんだ。",
        "Sao nghe hứa giao tối nay?"
      ),
      turn(
        deputy,
        "営業のメモに残った古い予定です。広報から訂正しました。",
        "えいぎょうのメモにのこったふるいよていです。こうほうからていせいしました。",
        "Lịch cũ, đã đính chính."
      ),
      turn(
        officer,
        "次の更新まで、あとどれくらいある。",
        "つぎのこうしんまで、あとどれくらいある。",
        "Bao lâu nữa cập nhật?"
      ),
      turn(
        deputy,
        "あと一時間です。それまでに、別の工場から返事が来ます。",
        "あといちじかんです。それまでに、べつのこうじょうからへんじがきます。",
        "Một giờ, chờ xưởng khác trả lời."
      ),
      turn(
        officer,
        "返事が遅れても、時刻は変えないでくれ。",
        "へんじがおくれても、じこくはかえないでくれ。",
        "Trễ vẫn đúng hẹn."
      ),
      turn(
        deputy,
        "はい。回答を待っている段階なら、そのままお知らせします。",
        "はい。かいとうをまっているだんかいなら、そのままおしらせします。",
        "Vẫn chờ thì báo đang chờ."
      )
    ],
    vocabulary: {
      対策本部: {
        collocationJa: "対策本部を設ける",
        collocationVi: "lập ban",
        exampleJa: "二つの部署から対策本部に異なる数字が届いた。",
        exampleVi: "lệch số"
      },
      指揮系統: {
        collocationJa: "指揮系統を一本化する",
        collocationVi: "thống nhất lệnh",
        exampleJa: "臨時の指揮系統を支店にも伝えた。",
        exampleVi: "báo chi nhánh"
      },
      安否確認: {
        collocationJa: "安否確認を急ぐ",
        collocationVi: "hỏi an nguy",
        exampleJa: "安否確認の未回答者に別の手段で連絡した。",
        exampleVi: "đổi kênh"
      },
      事実ログ: {
        collocationJa: "事実ログに残す",
        collocationVi: "ghi sự kiện",
        exampleJa: "電話の相手を事実ログで確かめた。",
        exampleVi: "tra người gọi"
      },
      供給継続: {
        collocationJa: "供給継続を図る",
        collocationVi: "duy trì cung ứng",
        exampleJa: "供給継続に必要な車両を確保した。",
        exampleVi: "giữ xe"
      },
      復旧見通し: {
        collocationJa: "復旧見通しを示す",
        collocationVi: "dự báo phục hồi",
        exampleJa: "朝の復旧見通しを夕方に訂正した。",
        exampleVi: "đính chính"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "台風のため夜勤を中止し、翌朝の担当に連絡を引き継ぎます。災害対応を取りまとめる部長代理として、部門の責任者に最初の指示を出してください。情報が全部そろうまで待つことはできません。今すぐ動いてよい人と、確認を待つべき人の区別がつくよう、優先事項や判断を下す条件を先に伝えます。その後に、担当する人が誰に何を報告するか、または次にどんな情報を待つかを一つ具体的に加えてください。緊急の電話でも一度で伝わる長さにまとめましょう。",
        promptVi: "Giao ca bão",
        modelJa:
          "通勤の安全を最優先とし、夜勤は中止します。朝の担当は出勤の可否を確認して本部に報告してください。",
        modelVi: "Hủy ca đêm."
      },
      {
        promptJa:
          "取引先が未確認の復旧時刻を公表しそうです。執行役員から状況を聞かれた部長代理として、事実と判断を分けて報告してください。今の段階で確かめられないことは、無理に断定する必要はありません。代わりに、誰の確認を待つのか、どの時点で改めて知らせるのか、どんな変化があれば予定を早めるのかのいずれかを明示しましょう。報告を受けた人が、推測をそのまま外部に伝えたり、同じ問い合わせを現場に繰り返したりせずに済む答え方を考えてください。",
        promptVi: "Tin chưa chắc",
        modelJa:
          "復旧時刻はまだ推測です。広報から先方に発表を待つよう依頼し、一時間ごとに情報を更新します。",
        modelVi: "Xin hoãn công bố."
      }
    ]
  },
  "j1-w09-checkpoint": {
    dialogue: [
      turn(
        officer,
        "別の工場から、明日なら出せると返事があった。すぐに頼むか。",
        "べつのこうじょうから、あしたならだせるとへんじがあった。すぐにたのむか。",
        "Xưởng khác mai giao được, đặt chứ?"
      ),
      turn(
        deputy,
        "その前に在庫を確認しました。大口の注文を引くと三日分です。",
        "そのまえにざいこをかくにんしました。おおぐちのちゅうもんをひくとみっかぶんです。",
        "Trừ đơn lớn còn ba ngày."
      ),
      turn(
        officer,
        "では、切り替える条件はそろったわけだ。",
        "では、きりかえるじょうけんはそろったわけだ。",
        "Đủ điều kiện rồi."
      ),
      turn(
        deputy,
        "はい。ただし、明日なら出せるというのは先方の見通しです。",
        "はい。ただし、あしたならだせるというのはせんぽうのみとおしです。",
        "Nhưng mai xuất mới là dự kiến."
      ),
      turn(
        officer,
        "お客様には、まだ届く日を言えないな。",
        "おきゃくさまには、まだとどくひをいえないな。",
        "Chưa thể hẹn ngày nhận."
      ),
      turn(
        deputy,
        "ええ。手配した事実だけを広報から伝えてもらいます。",
        "ええ。てはいしたじじつだけをこうほうからつたえてもらいます。",
        "Chỉ báo đã đặt qua truyền thông."
      ),
      turn(
        officer,
        "こちらの工場に人を戻す必要はあるか。",
        "こちらのこうじょうにひとをもどすひつようはあるか。",
        "Cần người về xưởng cũ?"
      ),
      turn(
        deputy,
        "いいえ。安全の確認が先です。作業は再開しません。",
        "いいえ。あんぜんのかくにんがさきです。さぎょうはさいかいしません。",
        "Chờ an toàn, chưa làm lại."
      ),
      turn(
        officer,
        "次の報告には、先方の状況も入れてほしい。",
        "つぎのほうこくには、せんぽうのじょうきょうもいれてほしい。",
        "Lần tới thêm tin bên kia."
      ),
      turn(
        deputy,
        "承知しました。二時間後に、出荷の可否と確認の時刻をお伝えします。",
        "しょうちしました。にじかんごに、しゅっかのかひとかくにんのじこくをおつたえします。",
        "Hai giờ nữa báo khả năng xuất."
      )
    ],
    vocabulary: {
      対策本部: {
        collocationJa: "対策本部を設ける",
        collocationVi: "lập ban",
        exampleJa: "対策本部の解散後も記録は残す。",
        exampleVi: "giữ hồ sơ"
      },
      指揮系統: {
        collocationJa: "指揮系統を一本化する",
        collocationVi: "thống nhất lệnh",
        exampleJa: "通常の指揮系統に戻す時刻を決めた。",
        exampleVi: "hẹn giờ"
      },
      安否確認: {
        collocationJa: "安否確認を急ぐ",
        collocationVi: "hỏi an nguy",
        exampleJa: "安否確認の名簿から重複を除いた。",
        exampleVi: "lọc trùng"
      },
      事実ログ: {
        collocationJa: "事実ログに残す",
        collocationVi: "ghi sự kiện",
        exampleJa: "次の班は事実ログを読んでから作業に入る。",
        exampleVi: "đọc trước"
      },
      供給継続: {
        collocationJa: "供給継続を図る",
        collocationVi: "duy trì cung ứng",
        exampleJa: "供給継続のために休日の出荷を依頼した。",
        exampleVi: "giao ngày nghỉ"
      },
      復旧見通し: {
        collocationJa: "復旧見通しを示す",
        collocationVi: "dự báo phục hồi",
        exampleJa: "復旧見通しを確定した納期と混同しない。",
        exampleVi: "chưa hẹn giao"
      }
    },
    grammar,
    productionTasks: [
      {
        promptJa:
          "代替便の予約は取れましたが、出発は未定です。災害対応を取りまとめる部長代理として、部門の責任者に最初の指示を出してください。情報が全部そろうまで待つことはできません。今すぐ動いてよい人と、確認を待つべき人の区別がつくよう、優先事項や判断を下す条件を先に伝えます。その後に、担当する人が誰に何を報告するか、または次にどんな情報を待つかを一つ具体的に加えてください。緊急の電話でも一度で伝わる長さにまとめましょう。",
        promptVi: "Chuyến thay thế",
        modelJa:
          "予約済みと出発未定を分けて案内します。窓口を旅行担当に絞り、搭乗が始まれば全員に連絡してください。",
        modelVi: "Tách đặt và khởi hành."
      },
      {
        promptJa:
          "応援の要請基準に達しましたが、道路の安全が未確認です。執行役員から状況を聞かれた部長代理として、事実と判断を分けて報告してください。今の段階で確かめられないことは、無理に断定する必要はありません。代わりに、誰の確認を待つのか、どの時点で改めて知らせるのか、どんな変化があれば予定を早めるのかのいずれかを明示しましょう。報告を受けた人が、推測をそのまま外部に伝えたり、同じ問い合わせを現場に繰り返したりせずに済む答え方を考えてください。",
        promptVi: "Đủ ngưỡng hỗ trợ",
        modelJa:
          "基準に達したので応援を要請しました。ただし安全を最優先とし、道路の確認が取れるまで出発を見合わせます。",
        modelVi: "Chờ đường an toàn."
      }
    ]
  }
};
