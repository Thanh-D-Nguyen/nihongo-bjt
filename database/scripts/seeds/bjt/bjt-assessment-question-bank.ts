/**
 * BJT assessment question bank used by seed-bjt-assessment.ts (bjt-production-* exams).
 * Kept free of side effects so tests can read the seeded questions without a database.
 */
import { shortExamQuestionsFor } from "./bjt-short-exam-questions.js";

export const BJT_LEVELS = ["BJT-J5", "BJT-J4", "BJT-J3", "BJT-J2", "BJT-J1", "BJT-J1+"] as const;

export type BusinessSituation =
  | "meeting"
  | "phone"
  | "presentation"
  | "email_chat"
  | "report_document"
  | "schedule"
  | "internal_coordination"
  | "sales_customer"
  | "hr_interview";

/* ------------------------------------------------------------------ */
/* Original BJT-style Question Bank                                   */
/* ------------------------------------------------------------------ */

export interface SeedQuestion {
  prompt: string;
  scenario: string | null;
  explanationVi: string;
  skillTag: string;
  difficulty: "easy" | "standard" | "hard" | "elite";
  businessSituation: BusinessSituation;
  stimulusKind: string;
  options: { key: string; text: string; isCorrect: boolean }[];
  /** Overrides the seed provenance as source_type (the J5 / J4 short exams match their migration). */
  sourceType?: string;
  tags: string[];
}

/** Business situation and stimulus kind recorded for the J5 / J4 short-exam questions of each section. */
const SHORT_EXAM_SECTION_META: Record<string, { businessSituation: BusinessSituation; stimulusKind: string }> = {
  LC_SCENE: { businessSituation: "meeting", stimulusKind: "conversation" },
  LC_STATEMENT: { businessSituation: "phone", stimulusKind: "conversation" },
  LC_INTEGRATED: { businessSituation: "meeting", stimulusKind: "conversation" },
  LR_SITUATION: { businessSituation: "internal_coordination", stimulusKind: "email" },
  LR_DOCUMENT: { businessSituation: "report_document", stimulusKind: "chart" },
  LR_INTEGRATED: { businessSituation: "internal_coordination", stimulusKind: "document" },
  RC_VOCAB_GRAMMAR: { businessSituation: "report_document", stimulusKind: "text" },
  RC_EXPRESSION: { businessSituation: "email_chat", stimulusKind: "text" },
  RC_INTEGRATED: { businessSituation: "report_document", stimulusKind: "document" }
};

export function getQuestionsForSection(sectionCode: string, level: string): SeedQuestion[] {
  // Reports #85 and #86: J5 and J4 get their own level-fit short exams; J3 to J1+ keep the shared set below.
  const shortExam = shortExamQuestionsFor(level, sectionCode);
  if (shortExam) {
    const meta = SHORT_EXAM_SECTION_META[sectionCode];
    if (!meta) return [];
    return shortExam.map((q) => ({
      businessSituation: meta.businessSituation,
      difficulty: q.difficulty,
      explanationVi: q.explanationVi,
      options: q.options,
      prompt: q.prompt,
      scenario: q.scenario,
      skillTag: q.skillTag,
      stimulusKind: meta.stimulusKind,
      sourceType: "nihongo-bjt-short-exam-v2",
      tags: ["bjt", sectionCode.toLowerCase(), "short-exam-v2"]
    }));
  }
  const lvlIdx = BJT_LEVELS.indexOf(level as (typeof BJT_LEVELS)[number]);
  const diff = lvlIdx <= 1 ? "easy" : lvlIdx <= 3 ? "standard" : lvlIdx <= 4 ? "hard" : "elite";

  const pool: Record<string, () => SeedQuestion[]> = {
    LC_SCENE: () => [
      {
        prompt:
          "会議室で上司が「この案件の進捗はどうなっていますか」と聞いています。適切な応答を選んでください。",
        scenario: "社内会議。上司が部下にプロジェクトの進捗を確認している場面。",
        explanationVi:
          "Trong cuộc họp nội bộ, khi cấp trên hỏi về tiến độ dự án, câu trả lời phù hợp nhất là báo cáo tình trạng hiện tại một cách ngắn gọn và rõ ràng.",
        skillTag: "progress_reporting",
        difficulty: diff,
        businessSituation: "meeting",
        stimulusKind: "conversation",
        options: [
          {
            key: "A",
            text: "はい、現在80%まで完了しております。来週中に最終報告をまとめる予定です。",
            isCorrect: true
          },
          { key: "B", text: "すみません、ちょっと分かりません。", isCorrect: false },
          { key: "C", text: "申し訳ございません、その件につきましては担当外でございますので、他の者にお尋ねください。", isCorrect: false },
          { key: "D", text: "お疲れさまです。会議は何時に始まりますか。", isCorrect: false }
        ],
        tags: ["bjt", sectionCode.toLowerCase(), "business_meeting"]
      },
      {
        prompt:
          "受付で来客が「営業部の田中さんとの打ち合わせで参りました」と言っています。適切な対応を選んでください。",
        scenario: "会社の受付。外部のお客様が来社した場面。",
        explanationVi:
          "Khi khách đến công ty và nói mục đích, nhân viên lễ tân cần xác nhận thông tin và hướng dẫn khách ngồi chờ một cách lịch sự.",
        skillTag: "visitor_reception",
        difficulty: diff,
        businessSituation: "sales_customer",
        stimulusKind: "conversation",
        options: [
          { key: "A", text: "田中様はただいま席を外していらっしゃいますので、恐れ入りますが、また日を改めてお越しくださいませ。", isCorrect: false },
          {
            key: "B",
            text: "少々お待ちください。田中に確認いたしますので、こちらにおかけになってお待ちいただけますか。",
            isCorrect: true
          },
          { key: "C", text: "大変恐れ入りますが、田中の携帯電話の番号をご存じでしたら、こちらにお教えいただけますでしょうか。", isCorrect: false },
          { key: "D", text: "すみません、営業部はどこですか。", isCorrect: false }
        ],
        tags: ["bjt", sectionCode.toLowerCase(), "reception"]
      },
      {
        prompt:
          "同僚が「来週の出張の交通手段、もう手配しましたか」と聞いています。適切な応答を選んでください。",
        scenario: "オフィスでの日常会話。出張準備について確認している場面。",
        explanationVi:
          "Khi đồng nghiệp hỏi về việc sắp xếp phương tiện di chuyển cho chuyến công tác, câu trả lời nên thể hiện tình trạng chuẩn bị hiện tại.",
        skillTag: "travel_arrangement",
        difficulty: diff,
        businessSituation: "internal_coordination",
        stimulusKind: "conversation",
        options: [
          { key: "A", text: "実は、来週の出張は気が進まないので、課長に行かなくていいか相談してみます。", isCorrect: false },
          {
            key: "B",
            text: "はい、新幹線のチケットは予約済みです。ホテルも確保しました。",
            isCorrect: true
          },
          { key: "C", text: "出張って何ですか。", isCorrect: false },
          { key: "D", text: "はい、来週の会議資料はもう印刷して、課長の机の上に置いておきました。", isCorrect: false }
        ],
        tags: ["bjt", sectionCode.toLowerCase(), "business_travel"]
      }
    ],
    LC_STATEMENT: () => [
      {
        prompt:
          "電話で取引先に「納期を一週間延ばしていただけないでしょうか」と依頼する際、最も適切な表現を選んでください。",
        scenario: "取引先との電話。納期の変更を依頼する場面。",
        explanationVi:
          "Khi yêu cầu đối tác gia hạn thời hạn giao hàng qua điện thoại, cần sử dụng kính ngữ và thể hiện sự lịch sự, đồng thời giải thích lý do.",
        skillTag: "deadline_negotiation",
        difficulty: diff,
        businessSituation: "phone",
        stimulusKind: "conversation",
        options: [
          { key: "A", text: "納期を延ばせ。", isCorrect: false },
          {
            key: "B",
            text: "大変恐れ入りますが、製造工程の見直しにより、納期を一週間ほど延長させていただけないかとご相談申し上げたく存じます。",
            isCorrect: true
          },
          {
            key: "C",
            text: "誠に恐縮ではございますが、弊社の生産計画の都合により、納期を一週間前倒しにしていただきますよう、お願い申し上げます。",
            isCorrect: false
          },
          { key: "D", text: "一週間遅れますが、問題ないですよね。", isCorrect: false }
        ],
        tags: ["bjt", sectionCode.toLowerCase(), "negotiation", "keigo"]
      },
      {
        prompt:
          "上司への報告で「先方から見積もりの修正依頼がありました」と伝える場合、最も適切な表現を選んでください。",
        scenario: "上司への業務報告。見積もり修正の連絡を伝える場面。",
        explanationVi:
          "Khi báo cáo với cấp trên về yêu cầu sửa đổi báo giá từ đối tác, cần truyền đạt chính xác nội dung và đề xuất bước tiếp theo.",
        skillTag: "quotation_reporting",
        difficulty: diff,
        businessSituation: "report_document",
        stimulusKind: "conversation",
        options: [
          {
            key: "A",
            text: "ご報告いたします。A社様より見積書の一部修正のご依頼をいただきました。修正箇所を確認の上、本日中に対応させていただきます。",
            isCorrect: true
          },
          { key: "B", text: "ご報告いたします。A社様より、見積書の金額で正式にご了承をいただきましたので、早速本日中に契約書を作成して先方にお送りいたします。", isCorrect: false },
          { key: "C", text: "A社が文句を言っています。", isCorrect: false },
          { key: "D", text: "見積もりの件、よく分かりません。", isCorrect: false }
        ],
        tags: ["bjt", sectionCode.toLowerCase(), "reporting", "keigo"]
      },
      {
        prompt: "会議で自分の提案を述べる際、最も適切なビジネス表現を選んでください。",
        scenario: "チーム会議で新しいプロジェクト案を提案する場面。",
        explanationVi:
          "Khi trình bày đề xuất trong cuộc họp, cần sử dụng biểu hiện lịch sự và logic rõ ràng để thuyết phục người nghe.",
        skillTag: "proposal_presentation",
        difficulty: diff,
        businessSituation: "meeting",
        stimulusKind: "conversation",
        options: [
          { key: "A", text: "恐れ入りますが、本日は特に申し上げることはございませんので、今回も皆様のご意見に従わせていただきたく存じます。", isCorrect: false },
          {
            key: "B",
            text: "一つ提案がございます。市場調査の結果を踏まえ、新規顧客層へのアプローチを強化してはいかがでしょうか。",
            isCorrect: true
          },
          { key: "C", text: "別に意見はありません。", isCorrect: false },
          { key: "D", text: "本日の議題とは関係ございませんが、来月の社内イベントの会場について、一つご相談させていただけますでしょうか。", isCorrect: false }
        ],
        tags: ["bjt", sectionCode.toLowerCase(), "presentation", "proposal"]
      }
    ],
    LC_INTEGRATED: () => [
      {
        prompt:
          "部門間の調整会議で、経理部と営業部の意見が対立しています。司会者の発言として最も適切なものを選んでください。",
        scenario:
          "部門間調整会議。予算配分について意見が分かれている場面。複数の発言者の立場を理解する必要がある。",
        explanationVi:
          "Trong cuộc họp điều phối giữa các phòng ban, khi có ý kiến trái ngược, người chủ trì cần tổng hợp ý kiến và đề xuất hướng giải quyết trung lập.",
        skillTag: "meeting_facilitation",
        difficulty: diff,
        businessSituation: "meeting",
        stimulusKind: "conversation",
        options: [
          {
            key: "A",
            text: "双方のご意見を整理させていただきます。まず、共通の目標を確認した上で、具体的な数字を基に調整案を検討してまいりましょう。",
            isCorrect: true
          },
          { key: "B", text: "恐れ入りますが、司会として申し上げますと、今回は経理部のご意見が正しいと存じますので、経理部の案で決定させていただきます。", isCorrect: false },
          { key: "C", text: "この議題は来月に延期しましょう。", isCorrect: false },
          { key: "D", text: "皆さん、落ち着いてください。", isCorrect: false }
        ],
        tags: ["bjt", sectionCode.toLowerCase(), "facilitation", "cross_department"]
      },
      {
        prompt:
          "プロジェクトの進捗会議で、開発チームとマーケティングチームがそれぞれ報告しています。最も重要な課題を正しく把握しているのはどれですか。",
        scenario:
          "プロジェクト進捗会議。開発側は技術的遅延を報告し、マーケティング側はローンチ日の変更不可を主張している。",
        explanationVi:
          "Khi hai đội báo cáo tiến độ với các quan điểm khác nhau, cần nắm bắt vấn đề cốt lõi: sự xung đột giữa delay kỹ thuật và deadline marketing.",
        skillTag: "integrated_comprehension",
        difficulty: diff,
        businessSituation: "meeting",
        stimulusKind: "conversation",
        options: [
          { key: "A", text: "開発の遅延とローンチ日程の調整が必要であること。", isCorrect: true },
          { key: "B", text: "マーケティング予算が不足していること。", isCorrect: false },
          { key: "C", text: "開発チームの人員が足りないこと。", isCorrect: false },
          { key: "D", text: "会議の時間が長すぎること。", isCorrect: false }
        ],
        tags: ["bjt", sectionCode.toLowerCase(), "project_management"]
      }
    ],
    LR_SITUATION: () => [
      {
        prompt:
          "以下の社内メールと電話メッセージの内容を合わせて、最も適切な対応を選んでください。\n\nメール：「本日15時の会議室Aでの打ち合わせは、会議室Bに変更になりました。」\n電話：「申し訳ありません、会議の開始時間が30分遅れて15時半からになります。」",
        scenario: "社内の会議変更連絡。メールと電話で異なる情報が伝えられている。",
        explanationVi:
          "Khi nhận thông tin thay đổi từ cả email và điện thoại, cần tổng hợp: phòng họp đổi sang B, giờ bắt đầu lùi 30 phút thành 15:30.",
        skillTag: "information_integration",
        difficulty: diff,
        businessSituation: "internal_coordination",
        stimulusKind: "email",
        options: [
          { key: "A", text: "15時に会議室Aに行く。", isCorrect: false },
          { key: "B", text: "15時半に会議室Bに行く。", isCorrect: true },
          { key: "C", text: "15時に会議室Bに行く。", isCorrect: false },
          { key: "D", text: "15時半に元の会議室Aに行く。", isCorrect: false }
        ],
        tags: ["bjt", sectionCode.toLowerCase(), "schedule_change"]
      },
      {
        prompt:
          "掲示板のお知らせと部長の口頭指示を合わせて読んでください。\n\n掲示板：「来月より、出張申請は新システム経由で提出してください。」\n部長：「来月からの新システムだが、最初の2週間は旧システムも並行で使えるようにしておく。」",
        scenario: "社内システム変更に関する掲示と上司の補足説明。",
        explanationVi:
          "Khi kết hợp thông tin từ bảng thông báo và chỉ thị miệng, cần hiểu: hệ thống mới bắt đầu tháng sau, nhưng 2 tuần đầu vẫn dùng song song hệ thống cũ.",
        skillTag: "policy_comprehension",
        difficulty: diff,
        businessSituation: "internal_coordination",
        stimulusKind: "document",
        options: [
          { key: "A", text: "来月の初日から旧システムは使えなくなり、新システムでしか申請できない。", isCorrect: false },
          {
            key: "B",
            text: "来月の最初の2週間は、新旧どちらのシステムも使用可能である。",
            isCorrect: true
          },
          { key: "C", text: "新システムの導入は再来月に延期された。", isCorrect: false },
          { key: "D", text: "新システムは導入されず、出張申請はこれまでどおり旧システムのみで行う。", isCorrect: false }
        ],
        tags: ["bjt", sectionCode.toLowerCase(), "system_transition"]
      }
    ],
    LR_DOCUMENT: () => [
      {
        prompt:
          "以下の売上グラフと営業部からの説明を読んで、正しい分析を選んでください。\n\nグラフ：第1四半期の売上は前年比15%増、第2四半期は5%減。\n説明：「第2四半期の減少は、主力製品のリニューアル準備期間と重なったためです。」",
        scenario: "四半期売上レポートの分析。グラフデータと営業部の説明を統合する。",
        explanationVi:
          "Khi phân tích biểu đồ doanh thu kết hợp giải thích từ phòng kinh doanh: Q1 tăng 15%, Q2 giảm 5% do trùng với giai đoạn chuẩn bị ra mắt sản phẩm mới.",
        skillTag: "data_analysis",
        difficulty: diff,
        businessSituation: "report_document",
        stimulusKind: "chart",
        options: [
          { key: "A", text: "第1四半期の売上増加は一時的なものにすぎず、年間を通じて売上は減少傾向にある。", isCorrect: false },
          {
            key: "B",
            text: "第2四半期の減少は主力製品リニューアルの影響であり、一時的と考えられる。",
            isCorrect: true
          },
          { key: "C", text: "第2四半期の減少は営業部の説明と矛盾しており、主力製品の販売不振が今後も続くと考えられる。", isCorrect: false },
          { key: "D", text: "第1四半期も第2四半期も売上は減少した。", isCorrect: false }
        ],
        tags: ["bjt", sectionCode.toLowerCase(), "sales_analysis", "chart_reading"]
      },
      {
        prompt:
          "以下の求人広告と人事部の補足説明を読んで、応募条件を正しく理解しているものを選んでください。\n\n求人：「営業職募集。要：ビジネス日本語能力。経験3年以上。」\n人事：「今回は日本語ネイティブでなくても、BJT J2以上あれば書類選考を通します。」",
        scenario: "採用情報。求人広告と人事担当者の補足情報を統合。",
        explanationVi:
          "Kết hợp thông tin tuyển dụng và bổ sung từ phòng nhân sự: yêu cầu 3 năm kinh nghiệm + tiếng Nhật (không cần native, BJT J2 trở lên là đủ qua vòng hồ sơ).",
        skillTag: "recruitment_comprehension",
        difficulty: diff,
        businessSituation: "hr_interview",
        stimulusKind: "document",
        options: [
          { key: "A", text: "日本語ネイティブのみが応募できる。", isCorrect: false },
          { key: "B", text: "日本語ネイティブでなくても、BJT J2以上があれば、営業の経験年数に関係なく書類選考を通る。", isCorrect: false },
          {
            key: "C",
            text: "経験3年以上かつBJT J2以上であれば、日本語ネイティブでなくても書類選考対象になる。",
            isCorrect: true
          },
          { key: "D", text: "BJT J1+のみが応募可能である。", isCorrect: false }
        ],
        tags: ["bjt", sectionCode.toLowerCase(), "recruitment", "hr"]
      }
    ],
    LR_INTEGRATED: () => [
      {
        prompt:
          "プロジェクト計画書、チャットログ、週次報告メールの3つの情報源を統合して、現在のプロジェクト状況を最も正確に表しているものを選んでください。\n\n計画書：「フェーズ2は4月15日完了予定」\nチャット：「テスト環境の構築が遅れていて、フェーズ2は4月20日頃になりそう」\nメール：「クライアントには4月22日に中間報告を行います」",
        scenario: "複数の情報源からプロジェクト進捗を判断する場面。",
        explanationVi:
          "Tổng hợp 3 nguồn thông tin: kế hoạch ban đầu (15/4), chat nội bộ (delay đến ~20/4), email (báo cáo khách hàng 22/4). Tình trạng thực tế: phase 2 đang trễ ~5 ngày.",
        skillTag: "multi_source_integration",
        difficulty: diff,
        businessSituation: "internal_coordination",
        stimulusKind: "document",
        options: [
          {
            key: "A",
            text: "テスト環境の遅れは解消され、フェーズ2は予定どおり4月15日に完了する見込みである。",
            isCorrect: false
          },
          {
            key: "B",
            text: "フェーズ2は約5日遅延しており、クライアント報告は完了後に設定されている。",
            isCorrect: true
          },
          { key: "C", text: "プロジェクトは中止になった。", isCorrect: false },
          { key: "D", text: "チャットでの遅延報告を受けて、クライアントへの中間報告は中止されることになった。", isCorrect: false }
        ],
        tags: ["bjt", sectionCode.toLowerCase(), "project_tracking"]
      },
      {
        prompt:
          "新製品発表会の案内状、会場レイアウト図、当日のタイムスケジュールを参照して、正しい情報を選んでください。\n\n案内状：「5月10日14時開始。会場：東京国際フォーラム ホールC」\nレイアウト：「受付はホールC入口左側。プレス席は最前列」\nスケジュール：「13:30開場、14:00開会挨拶、14:20製品デモ、15:00質疑応答」",
        scenario: "新製品発表会に関する複数資料を参照する場面。",
        explanationVi:
          "Kết hợp thư mời, sơ đồ hội trường và lịch trình: lễ tân bên trái, ghế báo chí hàng đầu, 13:30 mở cửa, 14:00 khai mạc, 14:20 demo, 15:00 Q&A.",
        skillTag: "event_planning_comprehension",
        difficulty: diff,
        businessSituation: "presentation",
        stimulusKind: "document",
        options: [
          {
            key: "A",
            text: "受付は13時30分から始まり、ホールC入口の左側にある。",
            isCorrect: true
          },
          { key: "B", text: "開会挨拶は行わず、14時ちょうどから製品のデモンストレーションが始まる。", isCorrect: false },
          { key: "C", text: "プレス席は最後列に設定されている。", isCorrect: false },
          { key: "D", text: "会場は東京国際フォーラム ホールAである。", isCorrect: false }
        ],
        tags: ["bjt", sectionCode.toLowerCase(), "event_coordination"]
      }
    ],
    RC_VOCAB_GRAMMAR: () => [
      {
        prompt:
          "「本プロジェクトの（　　）を踏まえ、次期計画を策定いたします。」空欄に入る最も適切な語を選んでください。",
        scenario: null,
        explanationVi:
          "Từ 成果 (seika - thành quả/kết quả) là phù hợp nhất trong ngữ cảnh kinh doanh khi nói về việc dựa trên kết quả dự án để lập kế hoạch tiếp theo.",
        skillTag: "business_vocabulary",
        difficulty: diff,
        businessSituation: "report_document",
        stimulusKind: "text",
        options: [
          { key: "A", text: "成果", isCorrect: true },
          { key: "B", text: "趣味", isCorrect: false },
          { key: "C", text: "天気", isCorrect: false },
          { key: "D", text: "食事", isCorrect: false }
        ],
        tags: ["bjt", sectionCode.toLowerCase(), "vocabulary", "business_japanese"]
      },
      {
        prompt:
          "「弊社（　　）、本件についてご説明させていただきます。」空欄に入る最も適切な表現を選んでください。",
        scenario: null,
        explanationVi:
          "Trong keigo kinh doanh, 'としましては' (toshimashitewa) là cách nói khiêm nhường khi đại diện công ty trình bày quan điểm.",
        skillTag: "keigo_usage",
        difficulty: diff,
        businessSituation: "presentation",
        stimulusKind: "text",
        options: [
          { key: "A", text: "としましては", isCorrect: true },
          { key: "B", text: "でいいから", isCorrect: false },
          { key: "C", text: "なんだけど", isCorrect: false },
          { key: "D", text: "におかれましては", isCorrect: false }
        ],
        tags: ["bjt", sectionCode.toLowerCase(), "keigo", "grammar"]
      },
      {
        prompt:
          "「ご多忙のところ恐れ入りますが、ご（　　）のほどよろしくお願い申し上げます。」空欄に入る最も適切な語を選んでください。",
        scenario: null,
        explanationVi:
          "'検討' (kentou - xem xét) là từ phù hợp nhất: 'xin vui lòng xem xét'. Đây là biểu hiện chuẩn trong email/thư kinh doanh.",
        skillTag: "business_correspondence",
        difficulty: diff,
        businessSituation: "email_chat",
        stimulusKind: "text",
        options: [
          { key: "A", text: "旅行", isCorrect: false },
          { key: "B", text: "検討", isCorrect: true },
          { key: "C", text: "散歩", isCorrect: false },
          { key: "D", text: "休憩", isCorrect: false }
        ],
        tags: ["bjt", sectionCode.toLowerCase(), "email", "vocabulary"]
      }
    ],
    RC_EXPRESSION: () => [
      {
        prompt:
          "ビジネスメールで「ご査収ください」という表現の意味として最も適切なものを選んでください。",
        scenario:
          "取引先からの納品確認メール。添付ファイルとともに「ご査収ください」と記載されている。",
        explanationVi:
          "'ご査収ください' (gosashuu kudasai) có nghĩa là 'xin hãy kiểm tra và nhận'. Đây là biểu hiện thường dùng khi gửi tài liệu/file đính kèm trong email kinh doanh.",
        skillTag: "business_expression",
        difficulty: diff,
        businessSituation: "email_chat",
        stimulusKind: "text",
        options: [
          { key: "A", text: "内容を確認の上、お受け取りください。", isCorrect: true },
          { key: "B", text: "すぐに返信してください。", isCorrect: false },
          { key: "C", text: "添付ファイルを削除してください。", isCorrect: false },
          { key: "D", text: "内容に問題があれば、修正してから送り返してください。", isCorrect: false }
        ],
        tags: ["bjt", sectionCode.toLowerCase(), "email_expression", "keigo"]
      },
      {
        prompt:
          "社内報に「当社は持続可能な経営を目指し、ESG投資の観点から事業戦略を見直してまいります」と書かれています。この文の趣旨を最も正確に表しているものを選んでください。",
        scenario: "社内報の経営方針記事。",
        explanationVi:
          "Bài viết nội bộ nói về việc công ty sẽ xem xét lại chiến lược kinh doanh từ góc độ ESG (Môi trường, Xã hội, Quản trị) để hướng tới kinh doanh bền vững.",
        skillTag: "reading_comprehension",
        difficulty: diff,
        businessSituation: "report_document",
        stimulusKind: "text",
        options: [
          {
            key: "A",
            text: "会社は環境・社会・ガバナンスの視点を取り入れた経営戦略に移行する方針である。",
            isCorrect: true
          },
          { key: "B", text: "会社はESG投資をやめる方針である。", isCorrect: false },
          { key: "C", text: "この記事は会社の方針ではなく、社内報を担当する一従業員の個人的な意見にすぎない。", isCorrect: false },
          { key: "D", text: "会社はESG投資を新たな収益源とし、短期的な投資利益を最優先にする方針を発表した。", isCorrect: false }
        ],
        tags: ["bjt", sectionCode.toLowerCase(), "corporate_communication"]
      }
    ],
    RC_INTEGRATED: () => [
      {
        prompt:
          "以下の社内規定と業務フロー図を参照して、新規取引先との契約手続きについて正しいものを選んでください。\n\n規定：「新規取引は、信用調査完了後、部長承認を経て契約締結とする。100万円以上の案件は役員承認も必要。」\n業務フロー：信用調査→部長承認→（100万以上の場合）役員承認→契約書作成→双方署名",
        scenario: "新規取引先との契約プロセスに関する社内規定と業務フロー。",
        explanationVi:
          "Kết hợp nội quy và sơ đồ quy trình: mọi hợp đồng mới cần điều tra tín dụng + duyệt trưởng phòng. Trên 100 vạn yên cần thêm duyệt ban giám đốc.",
        skillTag: "regulation_comprehension",
        difficulty: diff,
        businessSituation: "report_document",
        stimulusKind: "document",
        options: [
          { key: "A", text: "金額にかかわらず、すべての新規取引で部長承認と役員承認の両方が必要である。", isCorrect: false },
          { key: "B", text: "信用調査は契約締結後に行えばよい。", isCorrect: false },
          { key: "C", text: "100万円未満の案件は部長承認のみで契約可能である。", isCorrect: true },
          { key: "D", text: "契約書の作成は信用調査の前に行う。", isCorrect: false }
        ],
        tags: ["bjt", sectionCode.toLowerCase(), "contract_process", "regulation"]
      },
      {
        prompt:
          "年次報告書の財務データと社長メッセージを統合して、会社の現状を最も正確に理解しているものを選んでください。\n\n財務データ：売上高12%増、営業利益率8.5%（前年7.2%）、海外売上比率が35%→42%に上昇。\n社長メッセージ：「海外展開の加速により、為替リスクへの対応が今後の重要課題です。」",
        scenario: "年次報告書。財務データと社長メッセージの統合読解。",
        explanationVi:
          "Kết hợp dữ liệu tài chính (doanh thu +12%, lợi nhuận tăng, tỷ lệ doanh thu nước ngoài tăng 35→42%) và thông điệp chủ tịch (mở rộng quốc tế nhanh → rủi ro tỷ giá).",
        skillTag: "financial_comprehension",
        difficulty: diff,
        businessSituation: "report_document",
        stimulusKind: "document",
        options: [
          {
            key: "A",
            text: "業績は好調だが、海外展開に伴う為替リスク管理が今後の経営課題である。",
            isCorrect: true
          },
          {
            key: "B",
            text: "会社の業績は悪化しており、海外事業から撤退する予定である。",
            isCorrect: false
          },
          {
            key: "C",
            text: "国内売上のみで成長しており、海外展開は行っていない。",
            isCorrect: false
          },
          {
            key: "D",
            text: "営業利益率が低下しているため、コスト削減が最優先課題である。",
            isCorrect: false
          }
        ],
        tags: ["bjt", sectionCode.toLowerCase(), "annual_report", "financial_analysis"]
      }
    ]
  };

  const fn = pool[sectionCode];
  if (!fn) return [];
  return fn();
}
