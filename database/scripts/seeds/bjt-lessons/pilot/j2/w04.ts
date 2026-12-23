import type { PilotLesson } from "../index.js";

export const J2_W04: Readonly<Record<string, PilotLesson>> = {
  "j2-w04-l01": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "急ぎの報告とは何ですか。",
        reading: "いそぎのほうこくとはなんですか。",
        vietnamese: "Có gì khẩn?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "個人情報を誤送信した疑いがあります。",
        reading: "こじんじょうほうをごそうしんしたうたがいがあります。",
        vietnamese: "Nghi gửi nhầm dữ liệu cá nhân."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "どの資料を送ったのですか。",
        reading: "どのしりょうをおくったのですか。",
        vietnamese: "Tài liệu nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "氏名と電話番号の入った名簿です。",
        reading: "しめいとでんわばんごうのはいっためいぼです。",
        vietnamese: "Danh sách tên và số."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "何を見て気づきましたか。",
        reading: "なにをみてきづきましたか。",
        vietnamese: "Sao phát hiện?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "送信の履歴に別の会社の名前がありました。",
        reading: "そうしんのりれきにべつのかいしゃのなまえがありました。",
        vietnamese: "Thấy tên công ty khác."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "添付したのは確かですか。",
        reading: "てんぷしたのはたしかですか。",
        vietnamese: "Chắc đã đính kèm?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "そこはまだ確認中です。",
        reading: "そこはまだかくにんちゅうです。",
        vietnamese: "Đang kiểm tra."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "確認を待たずに担当部門に知らせてください。",
        reading: "かくにんをまたずにたんとうぶもんにしらせてください。",
        vietnamese: "Báo ngay bộ phận phụ trách."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、事実と未確認の点を分けて報告します。",
        reading: "はい、じじつとみかくにんのてんをわけてほうこくします。",
        vietnamese: "Tách phần chưa rõ."
      }
    ],
    vocabulary: {
      誤送信: {
        collocationJa: "誤送信に気づく／誤送信を防ぐ／誤送信の経緯を調べる",
        collocationVi: "phát hiện",
        exampleJa: "宛先の違いから誤送信に気づいた。",
        exampleVi: "sai địa chỉ"
      },
      個人情報: {
        collocationJa: "個人情報を含む／個人情報を保護する／個人情報の取り扱い",
        collocationVi: "chứa dữ liệu riêng",
        exampleJa: "名簿から不要な個人情報を除いた。",
        exampleVi: "bỏ dữ liệu thừa"
      },
      封じ込め: {
        collocationJa: "封じ込めを図る／被害の封じ込めに当たる／封じ込めを優先する",
        collocationVi: "khoanh vùng",
        exampleJa: "誤りを発見した部署が被害の封じ込めに動いた。",
        exampleVi: "xử lý tại chỗ"
      },
      エスカレーション: {
        collocationJa: "エスカレーションを行う／エスカレーションの基準／上司へのエスカレーション",
        collocationVi: "báo cấp trên",
        exampleJa: "疑いの段階でエスカレーションを行った。",
        exampleVi: "báo khi mới nghi"
      },
      証跡: {
        collocationJa: "証跡を保全する／証跡を残す／操作の証跡をたどる",
        collocationVi: "giữ dấu vết",
        exampleJa: "送信時の証跡を確認した。",
        exampleVi: "xem lúc gửi"
      },
      初動: {
        collocationJa: "初動を急ぐ／初動が遅れる／初動の手順を確認する",
        collocationVi: "xử lý sớm",
        exampleJa: "発見から初動までに五分かかった。",
        exampleVi: "mất năm phút"
      }
    },
    grammar: {
      "～疑いがあります": {
        structureJa:
          "動詞の普通形＋疑いがあります。過去の行為について報告する場合は「送った疑いがあります」のようにタ形を使う。好ましくない事態を示す具体的な手掛かりがあるものの、まだ断定できない段階で用いる。記録から確認できた事実とこれから調べる点を別の文にすると、聞き手は何を根拠にどこまで判断してよいかが分かる。人物の責任を決めつける言い方は避ける。",
        contrastJa:
          "名簿の送付の際に宛先を誤った疑いがあります。（調査中）／名簿の送付の際に宛先を誤ったことが判明しました。（記録で確認済み）",
        contrastVi: "nghi hay đã rõ",
        pitfallVi: "Không kết tội khi chưa rõ"
      },
      "～にかかわらず": {
        structureJa:
          "名詞、または対立する二つの表現＋にかかわらず。「開封の有無にかかわらず」と「開封したかどうかにかかわらず」は同じ条件を表す。結果がどちらであっても同じ措置を取ることを明言する。何を待たずにどこまで対応するかを具体的に述べる。結果次第で判断が変わる措置は別の文で示し、すべてを無条件に進めるような誤解を避ける。",
        contrastJa:
          "名簿の送付の後は返信の有無にかかわらず記録を残します。（どちらでも実施）／名簿の送付の後は返信の内容に応じて対応を変えます。（条件で変化）",
        contrastVi: "bất kể hay tùy",
        pitfallVi: "にかかわらず khác にもかかわらず"
      }
    },
    productionTasks: [
      {
        promptJa:
          "社外の人が会議資料を見られる設定に気づきました。閲覧はまだ確認できません。上司に報告してください",
        promptVi: "Nêu nghi vấn",
        modelJa: "会議資料を社外に公開した疑いがあります。実際の閲覧の有無は調査中です。",
        modelVi: "nghi lộ tài liệu"
      },
      {
        promptJa:
          "別の部署の印刷機から社員の名簿が出たという連絡です。何が疑われるか伝えてください",
        promptVi: "Nêu nghi vấn",
        modelJa: "社員の個人情報を別の部署の印刷機に送った疑いがあります。",
        modelVi: "nghi in nhầm"
      }
    ]
  },
  "j2-w04-l02": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "相手はもうファイルを開いたのですか。",
        reading: "あいてはもうファイルをひらいたのですか。",
        vietnamese: "Họ mở chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "開封の有無にかかわらず初動を開始します。",
        reading: "かいふうのうむにかかわらずしょどうをかいしします。",
        vietnamese: "Dù mở chưa vẫn xử lý."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "最初に何を止めますか。",
        reading: "さいしょになにをとめますか。",
        vietnamese: "Dừng gì trước?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "名簿の共有を止め、リンクを無効にします。",
        reading: "めいぼのきょうゆうをとめ、リンクをむこうにします。",
        vietnamese: "Khóa liên kết."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "添付のファイルも消えますか。",
        reading: "てんぷのファイルもきえますか。",
        vietnamese: "Bản đính kèm thì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "添付した分はこちらでは消せません。",
        reading: "てんぷしたぶんはこちらではけせません。",
        vietnamese: "Ta không xóa được."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、先方に直接お願いしましょう。",
        reading: "では、せんぽうにちょくせつおねがいしましょう。",
        vietnamese: "Nhờ bên nhận nhé."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "電話で削除を依頼し、結果を記録します。",
        reading: "でんわでさくじょをいらいし、けっかをきろくします。",
        vietnamese: "Gọi nhờ xóa, ghi lại."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "担当者が不在でも報告をお願いします。",
        reading: "たんとうしゃがふざいでもほうこくをおねがいします。",
        vietnamese: "Vắng cũng báo nhé."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "連絡が取れない場合もすぐにお知らせします。",
        reading: "れんらくがとれないばあいもすぐにおしらせします。",
        vietnamese: "Sẽ báo ngay."
      }
    ],
    vocabulary: {
      誤送信: {
        collocationJa: "誤送信に気づく／誤送信を防ぐ／誤送信の経緯を調べる",
        collocationVi: "phát hiện",
        exampleJa: "開封前でも誤送信は報告する。",
        exampleVi: "báo ngay"
      },
      個人情報: {
        collocationJa: "個人情報を含む／個人情報を保護する／個人情報の取り扱い",
        collocationVi: "chứa dữ liệu riêng",
        exampleJa: "個人情報を含む資料の共有を止めた。",
        exampleVi: "dừng chia sẻ"
      },
      封じ込め: {
        collocationJa: "封じ込めを図る／被害の封じ込めに当たる／封じ込めを優先する",
        collocationVi: "khoanh vùng",
        exampleJa: "リンクを無効にして情報流出の封じ込めを図った。",
        exampleVi: "khóa liên kết"
      },
      エスカレーション: {
        collocationJa: "エスカレーションを行う／エスカレーションの基準／上司へのエスカレーション",
        collocationVi: "báo cấp trên",
        exampleJa: "休日のエスカレーションが遅れてしまった。",
        exampleVi: "chậm ngày nghỉ"
      },
      証跡: {
        collocationJa: "証跡を保全する／証跡を残す／操作の証跡をたどる",
        collocationVi: "giữ dấu vết",
        exampleJa: "操作を中断して証跡を保全した。",
        exampleVi: "ngừng thao tác"
      },
      初動: {
        collocationJa: "初動を急ぐ／初動が遅れる／初動の手順を確認する",
        collocationVi: "xử lý sớm",
        exampleJa: "夜間の初動を当番が担う。",
        exampleVi: "ca trực lo"
      }
    },
    grammar: {
      "～疑いがあります": {
        structureJa:
          "動詞の普通形＋疑いがあります。過去の行為について報告する場合は「送った疑いがあります」のようにタ形を使う。好ましくない事態を示す具体的な手掛かりがあるものの、まだ断定できない段階で用いる。記録から確認できた事実とこれから調べる点を別の文にすると、聞き手は何を根拠にどこまで判断してよいかが分かる。人物の責任を決めつける言い方は避ける。",
        contrastJa:
          "共有の停止の際に宛先を誤った疑いがあります。（調査中）／共有の停止の際に宛先を誤ったことが判明しました。（記録で確認済み）",
        contrastVi: "nghi hay đã rõ",
        pitfallVi: "Không kết tội khi chưa rõ"
      },
      "～にかかわらず": {
        structureJa:
          "名詞、または対立する二つの表現＋にかかわらず。「開封の有無にかかわらず」と「開封したかどうかにかかわらず」は同じ条件を表す。結果がどちらであっても同じ措置を取ることを明言する。何を待たずにどこまで対応するかを具体的に述べる。結果次第で判断が変わる措置は別の文で示し、すべてを無条件に進めるような誤解を避ける。",
        contrastJa:
          "共有の停止の後は返信の有無にかかわらず記録を残します。（どちらでも実施）／共有の停止の後は返信の内容に応じて対応を変えます。（条件で変化）",
        contrastVi: "bất kể hay tùy",
        pitfallVi: "にかかわらず khác にもかかわらず"
      }
    },
    productionTasks: [
      {
        promptJa: "紛失した端末が使われたか未確認です。調査を待たずに取る措置を示してください",
        promptVi: "Xử lý ngay",
        modelJa: "使用の有無にかかわらず初動を開始し、端末からの接続を止めます。",
        modelVi: "chặn kết nối"
      },
      {
        promptJa: "休日に異常な操作が見つかりました。曜日に左右されない対応を宣言してください",
        promptVi: "Xử lý ngay",
        modelJa: "平日か休日かにかかわらず、直ちに当番に連絡して初動を開始します。",
        modelVi: "gọi ca trực"
      }
    ]
  },
  "j2-w04-l03": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "先方への連絡は済みましたか。",
        reading: "せんぽうへのれんらくはすみましたか。",
        vietnamese: "Đã liên hệ chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "送信先へ削除依頼を行いました。",
        reading: "そうしんさきへさくじょいらいをおこないました。",
        vietnamese: "Đã yêu cầu xóa."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "メールだけですか。",
        reading: "メールだけですか。",
        vietnamese: "Chỉ qua thư?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "電話でも担当の方にお伝えしました。",
        reading: "でんわでもたんとうのかたにおつたえしました。",
        vietnamese: "Đã gọi nữa."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "すでに保存した分はどうなりますか。",
        reading: "すでにほぞんしたぶんはどうなりますか。",
        vietnamese: "Còn bản đã lưu?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "保存したファイルも含めて削除をお願いしています。",
        reading: "ほぞんしたファイルもふくめてさくじょをおねがいしています。",
        vietnamese: "Đã nhờ xóa cả."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "削除が済んだという回答はありますか。",
        reading: "さくじょがすんだというかいとうはありますか。",
        vietnamese: "Có xác nhận chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "いいえ、依頼を受けたという返事だけです。",
        reading: "いいえ、いらいをうけたというへんじだけです。",
        vietnamese: "Mới nhận yêu cầu."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "完了とは書けませんね。",
        reading: "かんりょうとはかけませんね。",
        vietnamese: "Chưa thể ghi xong."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "記録には回答待ちと明記いたします。",
        reading: "きろくにはかいとうまちとめいきいたします。",
        vietnamese: "Ghi chờ phản hồi."
      }
    ],
    vocabulary: {
      誤送信: {
        collocationJa: "誤送信に気づく／誤送信を防ぐ／誤送信の経緯を調べる",
        collocationVi: "phát hiện",
        exampleJa: "誤送信のお詫びに削除のお願いを添えた。",
        exampleVi: "kèm yêu cầu xóa"
      },
      個人情報: {
        collocationJa: "個人情報を含む／個人情報を保護する／個人情報の取り扱い",
        collocationVi: "chứa dữ liệu riêng",
        exampleJa: "返信には個人情報を書かないよう依頼した。",
        exampleVi: "không ghi lại"
      },
      封じ込め: {
        collocationJa: "封じ込めを図る／被害の封じ込めに当たる／封じ込めを優先する",
        collocationVi: "khoanh vùng",
        exampleJa: "相手の協力が封じ込めの鍵となった。",
        exampleVi: "cần hợp tác"
      },
      エスカレーション: {
        collocationJa: "エスカレーションを行う／エスカレーションの基準／上司へのエスカレーション",
        collocationVi: "báo cấp trên",
        exampleJa: "返信がない場合のエスカレーションの手順を調べた。",
        exampleVi: "tra quy trình"
      },
      証跡: {
        collocationJa: "証跡を保全する／証跡を残す／操作の証跡をたどる",
        collocationVi: "giữ dấu vết",
        exampleJa: "削除完了の返信を証跡として残した。",
        exampleVi: "lưu xác nhận"
      },
      初動: {
        collocationJa: "初動を急ぐ／初動が遅れる／初動の手順を確認する",
        collocationVi: "xử lý sớm",
        exampleJa: "初動で送った依頼文を見直した。",
        exampleVi: "rà thư yêu cầu"
      }
    },
    grammar: {
      "～疑いがあります": {
        structureJa:
          "動詞の普通形＋疑いがあります。過去の行為について報告する場合は「送った疑いがあります」のようにタ形を使う。好ましくない事態を示す具体的な手掛かりがあるものの、まだ断定できない段階で用いる。記録から確認できた事実とこれから調べる点を別の文にすると、聞き手は何を根拠にどこまで判断してよいかが分かる。人物の責任を決めつける言い方は避ける。",
        contrastJa:
          "削除の依頼の際に宛先を誤った疑いがあります。（調査中）／削除の依頼の際に宛先を誤ったことが判明しました。（記録で確認済み）",
        contrastVi: "nghi hay đã rõ",
        pitfallVi: "Không kết tội khi chưa rõ"
      },
      "～にかかわらず": {
        structureJa:
          "名詞、または対立する二つの表現＋にかかわらず。「開封の有無にかかわらず」と「開封したかどうかにかかわらず」は同じ条件を表す。結果がどちらであっても同じ措置を取ることを明言する。何を待たずにどこまで対応するかを具体的に述べる。結果次第で判断が変わる措置は別の文で示し、すべてを無条件に進めるような誤解を避ける。",
        contrastJa:
          "削除の依頼の後は返信の有無にかかわらず記録を残します。（どちらでも実施）／削除の依頼の後は返信の内容に応じて対応を変えます。（条件で変化）",
        contrastVi: "bất kể hay tùy",
        pitfallVi: "にかかわらず khác にもかかわらず"
      }
    },
    productionTasks: [
      {
        promptJa:
          "誤って古い図面を取引先に送りました。依頼したことと、まだ分からないことを区別してください",
        promptVi: "Báo yêu cầu",
        modelJa: "送信先へ旧図面の削除依頼を行いました。削除の完了はまだ確認できておりません。",
        modelVi: "chưa xác nhận"
      },
      {
        promptJa: "共有先に複製が残っています。複製も対象にしたことを報告してください",
        promptVi: "Báo yêu cầu",
        modelJa: "共有先へ保存済みの複製も含めて削除依頼を行いました。",
        modelVi: "xóa cả bản sao"
      }
    ]
  },
  "j2-w04-l04": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "こちらの送信記録も消すのですか。",
        reading: "こちらのそうしんきろくもけすのですか。",
        vietnamese: "Xóa cả lịch sử gửi?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "いいえ。証跡を保全し、情報管理部へ報告します。",
        reading: "いいえ。しょうせきをほぜんし、じょうほうかんりぶへほうこくします。",
        vietnamese: "Giữ chứng cứ và báo."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "何を残す必要がありますか。",
        reading: "なにをのこすひつようがありますか。",
        vietnamese: "Cần giữ gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "送信の時刻と宛先、添付の記録です。",
        reading: "そうしんのじこくとあてさき、てんぷのきろくです。",
        vietnamese: "Giờ, nơi nhận, tệp."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "元の記録は変更しないでくださいね。",
        reading: "もとのきろくはへんこうしないでくださいね。",
        vietnamese: "Giữ nguyên bản gốc."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、調査にはコピーを使います。",
        reading: "はい、ちょうさにはコピーをつかいます。",
        vietnamese: "Dùng bản sao."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "保管する場所は決まっていますか。",
        reading: "ほかんするばしょはきまっていますか。",
        vietnamese: "Lưu ở đâu?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "担当者だけが利用できる場所に保管します。",
        reading: "たんとうしゃだけがりようできるばしょにほかんします。",
        vietnamese: "Nơi hạn chế truy cập."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "操作した人の名前も必要ですよ。",
        reading: "そうさしたひとのなまえもひつようですよ。",
        vietnamese: "Ghi người thao tác."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "作業の時刻と担当者を合わせて記録いたします。",
        reading: "さぎょうのじこくとたんとうしゃをあわせてきろくいたします。",
        vietnamese: "Ghi cả giờ."
      }
    ],
    vocabulary: {
      誤送信: {
        collocationJa: "誤送信に気づく／誤送信を防ぐ／誤送信の経緯を調べる",
        collocationVi: "phát hiện",
        exampleJa: "履歴から誤送信の時刻を割り出した。",
        exampleVi: "xác định giờ"
      },
      個人情報: {
        collocationJa: "個人情報を含む／個人情報を保護する／個人情報の取り扱い",
        collocationVi: "chứa dữ liệu riêng",
        exampleJa: "記録の中の個人情報を閲覧できる人を限った。",
        exampleVi: "hạn chế xem"
      },
      封じ込め: {
        collocationJa: "封じ込めを図る／被害の封じ込めに当たる／封じ込めを優先する",
        collocationVi: "khoanh vùng",
        exampleJa: "封じ込めの経過を時刻順に記録した。",
        exampleVi: "ghi diễn biến"
      },
      エスカレーション: {
        collocationJa: "エスカレーションを行う／エスカレーションの基準／上司へのエスカレーション",
        collocationVi: "báo cấp trên",
        exampleJa: "エスカレーションの時刻も記録に残した。",
        exampleVi: "ghi giờ báo"
      },
      証跡: {
        collocationJa: "証跡を保全する／証跡を残す／操作の証跡をたどる",
        collocationVi: "giữ dấu vết",
        exampleJa: "元の証跡には手を加えなかった。",
        exampleVi: "giữ nguyên"
      },
      初動: {
        collocationJa: "初動を急ぐ／初動が遅れる／初動の手順を確認する",
        collocationVi: "xử lý sớm",
        exampleJa: "初動の記録と履歴を照合した。",
        exampleVi: "đối chiếu"
      }
    },
    grammar: {
      "～疑いがあります": {
        structureJa:
          "動詞の普通形＋疑いがあります。過去の行為について報告する場合は「送った疑いがあります」のようにタ形を使う。好ましくない事態を示す具体的な手掛かりがあるものの、まだ断定できない段階で用いる。記録から確認できた事実とこれから調べる点を別の文にすると、聞き手は何を根拠にどこまで判断してよいかが分かる。人物の責任を決めつける言い方は避ける。",
        contrastJa:
          "記録の保存の際に宛先を誤った疑いがあります。（調査中）／記録の保存の際に宛先を誤ったことが判明しました。（記録で確認済み）",
        contrastVi: "nghi hay đã rõ",
        pitfallVi: "Không kết tội khi chưa rõ"
      },
      "～にかかわらず": {
        structureJa:
          "名詞、または対立する二つの表現＋にかかわらず。「開封の有無にかかわらず」と「開封したかどうかにかかわらず」は同じ条件を表す。結果がどちらであっても同じ措置を取ることを明言する。何を待たずにどこまで対応するかを具体的に述べる。結果次第で判断が変わる措置は別の文で示し、すべてを無条件に進めるような誤解を避ける。",
        contrastJa:
          "記録の保存の後は返信の有無にかかわらず記録を残します。（どちらでも実施）／記録の保存の後は返信の内容に応じて対応を変えます。（条件で変化）",
        contrastVi: "bất kể hay tùy",
        pitfallVi: "にかかわらず khác にもかかわらず"
      }
    },
    productionTasks: [
      {
        promptJa: "不審な接続の記録を発見しました。元の記録の扱いと報告先を伝えてください",
        promptVi: "Giữ chứng cứ",
        modelJa: "元の接続記録を変更せずに証跡を保全し、情報管理部へ報告します。",
        modelVi: "giữ bản gốc"
      },
      {
        promptJa: "入館証の不正利用が疑われます。履歴をどう扱い誰に知らせるか答えてください",
        promptVi: "Giữ chứng cứ",
        modelJa: "入館の履歴を証跡として保全し、警備の責任者へ報告いたします。",
        modelVi: "báo an ninh"
      }
    ]
  },
  "j2-w04-l05": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "名簿にある全員に今すぐ連絡しますか。",
        reading: "めいぼにあるぜんいんにいますぐれんらくしますか。",
        vietnamese: "Báo hết ngay?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "顧客連絡の要否は法務と判断します。",
        reading: "こきゃくれんらくのようひはほうむとはんだんします。",
        vietnamese: "Cùng pháp chế xét."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "判断には何が必要ですか。",
        reading: "はんだんにはなにがひつようですか。",
        vietnamese: "Cần gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "情報の種類と対象の人数を整理しています。",
        reading: "じょうほうのしゅるいとたいしょうのにんずうをせいりしています。",
        vietnamese: "Loại dữ liệu và số người."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "先方の回答も伝えましょう。",
        reading: "せんぽうのかいとうもつたえましょう。",
        vietnamese: "Báo cả phản hồi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "削除を依頼した時刻も添えます。",
        reading: "さくじょをいらいしたじこくもそえます。",
        vietnamese: "Kèm giờ yêu cầu."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "文面は誰が準備しますか。",
        reading: "ぶんめんはだれがじゅんびしますか。",
        vietnamese: "Ai soạn thư?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "私が事実だけをまとめて案を作ります。",
        reading: "わたしがじじつだけをまとめてあんをつくります。",
        vietnamese: "Tôi soạn theo sự việc."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "判断が出るまで送信は控えてください。",
        reading: "はんだんがでるまでそうしんはひかえてください。",
        vietnamese: "Chờ quyết định."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "承認を受けてから送るようにいたします。",
        reading: "しょうにんをうけてからおくるようにいたします。",
        vietnamese: "Duyệt rồi gửi."
      }
    ],
    vocabulary: {
      誤送信: {
        collocationJa: "誤送信に気づく／誤送信を防ぐ／誤送信の経緯を調べる",
        collocationVi: "phát hiện",
        exampleJa: "誤送信の影響を顧客別に調べた。",
        exampleVi: "rà từng khách"
      },
      個人情報: {
        collocationJa: "個人情報を含む／個人情報を保護する／個人情報の取り扱い",
        collocationVi: "chứa dữ liệu riêng",
        exampleJa: "流出した可能性のある個人情報の種類を報告した。",
        exampleVi: "báo loại dữ liệu"
      },
      封じ込め: {
        collocationJa: "封じ込めを図る／被害の封じ込めに当たる／封じ込めを優先する",
        collocationVi: "khoanh vùng",
        exampleJa: "封じ込めの状況を法務に伝えた。",
        exampleVi: "báo pháp chế"
      },
      エスカレーション: {
        collocationJa: "エスカレーションを行う／エスカレーションの基準／上司へのエスカレーション",
        collocationVi: "báo cấp trên",
        exampleJa: "エスカレーションの基準を法務と共有した。",
        exampleVi: "thống nhất tiêu chí"
      },
      証跡: {
        collocationJa: "証跡を保全する／証跡を残す／操作の証跡をたどる",
        collocationVi: "giữ dấu vết",
        exampleJa: "顧客への説明に必要な証跡を整理した。",
        exampleVi: "lọc chứng cứ"
      },
      初動: {
        collocationJa: "初動を急ぐ／初動が遅れる／初動の手順を確認する",
        collocationVi: "xử lý sớm",
        exampleJa: "初動の段階から法務が参加した。",
        exampleVi: "pháp chế tham gia"
      }
    },
    grammar: {
      "～疑いがあります": {
        structureJa:
          "動詞の普通形＋疑いがあります。過去の行為について報告する場合は「送った疑いがあります」のようにタ形を使う。好ましくない事態を示す具体的な手掛かりがあるものの、まだ断定できない段階で用いる。記録から確認できた事実とこれから調べる点を別の文にすると、聞き手は何を根拠にどこまで判断してよいかが分かる。人物の責任を決めつける言い方は避ける。",
        contrastJa:
          "顧客への通知の際に宛先を誤った疑いがあります。（調査中）／顧客への通知の際に宛先を誤ったことが判明しました。（記録で確認済み）",
        contrastVi: "nghi hay đã rõ",
        pitfallVi: "Không kết tội khi chưa rõ"
      },
      "～にかかわらず": {
        structureJa:
          "名詞、または対立する二つの表現＋にかかわらず。「開封の有無にかかわらず」と「開封したかどうかにかかわらず」は同じ条件を表す。結果がどちらであっても同じ措置を取ることを明言する。何を待たずにどこまで対応するかを具体的に述べる。結果次第で判断が変わる措置は別の文で示し、すべてを無条件に進めるような誤解を避ける。",
        contrastJa:
          "顧客への通知の後は返信の有無にかかわらず記録を残します。（どちらでも実施）／顧客への通知の後は返信の内容に応じて対応を変えます。（条件で変化）",
        contrastVi: "bất kể hay tùy",
        pitfallVi: "にかかわらず khác にもかかわらず"
      }
    },
    productionTasks: [
      {
        promptJa: "配送先を誤った可能性があります。購入者への連絡を一人で決めずに進めてください",
        promptVi: "Xét thông báo",
        modelJa: "購入者への連絡の要否は、配送記録を確認したうえで法務と判断します。",
        modelVi: "xét cùng pháp chế"
      },
      {
        promptJa:
          "会員情報の一部が表示されました。誰に知らせるかも含めて判断の手順を述べてください",
        promptVi: "Xét thông báo",
        modelJa: "会員への連絡の要否と対象範囲は、表示された内容を整理して法務と判断します。",
        modelVi: "xét cả phạm vi"
      }
    ]
  },
  "j2-w04-review": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "名簿がほかの会社にも渡ったのですか。",
        reading: "めいぼがほかのかいしゃにもわたったのですか。",
        vietnamese: "Lan sang nơi khác?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "転送された疑いがあります。先方に確認を求めました。",
        reading: "てんそうされたうたがいがあります。せんぽうにかくにんをもとめました。",
        vietnamese: "Nghi chuyển tiếp."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "返事が来るまで待ちますか。",
        reading: "へんじがくるまでまちますか。",
        vietnamese: "Chờ trả lời?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "いえ、回答の有無にかかわらず封じ込めを進めます。",
        reading: "いえ、かいとうのうむにかかわらずふうじこめをすすめます。",
        vietnamese: "Khoanh vùng ngay."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "最初の送信先には何を頼みましたか。",
        reading: "さいしょのそうしんさきにはなにをたのみましたか。",
        vietnamese: "Đã nhờ gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "削除と転送先の確認を依頼しました。",
        reading: "さくじょとてんそうさきのかくにんをいらいしました。",
        vietnamese: "Xóa và rà nơi nhận."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "新しい記録は残しましたか。",
        reading: "あたらしいきろくはのこしましたか。",
        vietnamese: "Lưu dấu vết chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、証跡を残して情報管理部に追加の報告をしました。",
        reading: "はい、しょうせきをのこしてじょうほうかんりぶについかのほうこくをしました。",
        vietnamese: "Đã lưu và báo thêm."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "お客様への影響も変わりますね。",
        reading: "おきゃくさまへのえいきょうもかわりますね。",
        vietnamese: "Ảnh hưởng cũng đổi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "連絡の範囲は法務と改めて検討します。",
        reading: "れんらくのはんいはほうむとあらためてけんとうします。",
        vietnamese: "Xét lại phạm vi."
      }
    ],
    vocabulary: {
      誤送信: {
        collocationJa: "誤送信に気づく／誤送信を防ぐ／誤送信の経緯を調べる",
        collocationVi: "phát hiện",
        exampleJa: "転送設定が誤送信を招いた。",
        exampleVi: "do chuyển tiếp"
      },
      個人情報: {
        collocationJa: "個人情報を含む／個人情報を保護する／個人情報の取り扱い",
        collocationVi: "chứa dữ liệu riêng",
        exampleJa: "複製された資料にも個人情報が残る。",
        exampleVi: "bản sao còn dữ liệu"
      },
      封じ込め: {
        collocationJa: "封じ込めを図る／被害の封じ込めに当たる／封じ込めを優先する",
        collocationVi: "khoanh vùng",
        exampleJa: "転送先にも連絡して封じ込めを続けた。",
        exampleVi: "liên hệ nơi nhận tiếp"
      },
      エスカレーション: {
        collocationJa: "エスカレーションを行う／エスカレーションの基準／上司へのエスカレーション",
        collocationVi: "báo cấp trên",
        exampleJa: "別の会社への転送が分かり、再度エスカレーションを行った。",
        exampleVi: "báo lần nữa"
      },
      証跡: {
        collocationJa: "証跡を保全する／証跡を残す／操作の証跡をたどる",
        collocationVi: "giữ dấu vết",
        exampleJa: "転送の証跡が新たに見つかった。",
        exampleVi: "thấy chuyển tiếp"
      },
      初動: {
        collocationJa: "初動を急ぐ／初動が遅れる／初動の手順を確認する",
        collocationVi: "xử lý sớm",
        exampleJa: "初動の遅れで被害が広がった。",
        exampleVi: "chậm gây lan rộng"
      }
    },
    grammar: {
      "～疑いがあります": {
        structureJa:
          "動詞の普通形＋疑いがあります。過去の行為について報告する場合は「送った疑いがあります」のようにタ形を使う。好ましくない事態を示す具体的な手掛かりがあるものの、まだ断定できない段階で用いる。記録から確認できた事実とこれから調べる点を別の文にすると、聞き手は何を根拠にどこまで判断してよいかが分かる。人物の責任を決めつける言い方は避ける。",
        contrastJa:
          "転送の確認の際に宛先を誤った疑いがあります。（調査中）／転送の確認の際に宛先を誤ったことが判明しました。（記録で確認済み）",
        contrastVi: "nghi hay đã rõ",
        pitfallVi: "Không kết tội khi chưa rõ"
      },
      "～にかかわらず": {
        structureJa:
          "名詞、または対立する二つの表現＋にかかわらず。「開封の有無にかかわらず」と「開封したかどうかにかかわらず」は同じ条件を表す。結果がどちらであっても同じ措置を取ることを明言する。何を待たずにどこまで対応するかを具体的に述べる。結果次第で判断が変わる措置は別の文で示し、すべてを無条件に進めるような誤解を避ける。",
        contrastJa:
          "転送の確認の後は返信の有無にかかわらず記録を残します。（どちらでも実施）／転送の確認の後は返信の内容に応じて対応を変えます。（条件で変化）",
        contrastVi: "bất kể hay tùy",
        pitfallVi: "にかかわらず khác にもかかわらず"
      }
    },
    productionTasks: [
      {
        promptJa:
          "社内限定の資料が外部に渡ったかもしれません。疑いと直ちに取る措置を述べてください",
        promptVi: "Ngăn lan rộng",
        modelJa: "社外に転送された疑いがあります。閲覧の有無にかかわらず共有を停止します。",
        modelVi: "ngừng chia sẻ"
      },
      {
        promptJa: "転送先が新たに分かりました。削除の依頼と記録の扱いを報告してください",
        promptVi: "Ngăn lan rộng",
        modelJa: "転送先にも削除を依頼しました。転送の証跡を保全し、情報管理部に報告します。",
        modelVi: "báo nơi mới"
      }
    ]
  },
  "j2-w04-checkpoint": {
    dialogue: [
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "今回の訓練では何を想定しますか。",
        reading: "こんかいのくんれんではなにをそうていしますか。",
        vietnamese: "Diễn tập gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "名簿を別の会社に送った疑いがある場面です。",
        reading: "めいぼをべつのかいしゃにおくったうたがいがあるばめんです。",
        vietnamese: "Nghi gửi nhầm danh sách."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "開封の確認が取れなければどうしますか。",
        reading: "かいふうのかくにんがとれなければどうしますか。",
        vietnamese: "Chưa rõ đã mở?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "それでも初動を開始し、すぐに削除をお願いします。",
        reading: "それでもしょどうをかいしし、すぐにさくじょをおねがいします。",
        vietnamese: "Vẫn yêu cầu xóa."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "削除の依頼だけで終わりですか。",
        reading: "さくじょのいらいだけでおわりですか。",
        vietnamese: "Chỉ yêu cầu thôi?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "完了の確認まで行い、記録を保全します。",
        reading: "かんりょうのかくにんまでおこない、きろくをほぜんします。",
        vietnamese: "Xác minh và lưu."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "どこに報告するかも確認しましょう。",
        reading: "どこにほうこくするかもかくにんしましょう。",
        vietnamese: "Báo nơi nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "まず情報管理部です。顧客への連絡は法務と協議します。",
        reading: "まずじょうほうかんりぶです。こきゃくへのれんらくはほうむときょうぎします。",
        vietnamese: "Báo quản lý, bàn pháp chế."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "訓練の後で何を見直しますか。",
        reading: "くんれんのあとでなにをみなおしますか。",
        vietnamese: "Sau đó rà gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "発見から報告までの時間と連絡の順序を見直します。",
        reading: "はっけんからほうこくまでのじかんとれんらくのじゅんじょをみなおします。",
        vietnamese: "Thời gian và trình tự."
      }
    ],
    vocabulary: {
      誤送信: {
        collocationJa: "誤送信に気づく／誤送信を防ぐ／誤送信の経緯を調べる",
        collocationVi: "phát hiện",
        exampleJa: "誤送信の訓練で連絡先の誤りを見つけた。",
        exampleVi: "diễn tập"
      },
      個人情報: {
        collocationJa: "個人情報を含む／個人情報を保護する／個人情報の取り扱い",
        collocationVi: "chứa dữ liệu riêng",
        exampleJa: "訓練には実際の個人情報を使わない。",
        exampleVi: "dùng dữ liệu giả"
      },
      封じ込め: {
        collocationJa: "封じ込めを図る／被害の封じ込めに当たる／封じ込めを優先する",
        collocationVi: "khoanh vùng",
        exampleJa: "封じ込めの完了を誰が判断するか決めた。",
        exampleVi: "chỉ định người xét"
      },
      エスカレーション: {
        collocationJa: "エスカレーションを行う／エスカレーションの基準／上司へのエスカレーション",
        collocationVi: "báo cấp trên",
        exampleJa: "訓練後にエスカレーションの順番を改めた。",
        exampleVi: "đổi thứ tự"
      },
      証跡: {
        collocationJa: "証跡を保全する／証跡を残す／操作の証跡をたどる",
        collocationVi: "giữ dấu vết",
        exampleJa: "証跡の保管場所を訓練で確認した。",
        exampleVi: "xác minh nơi lưu"
      },
      初動: {
        collocationJa: "初動を急ぐ／初動が遅れる／初動の手順を確認する",
        collocationVi: "xử lý sớm",
        exampleJa: "訓練で初動の速さを測った。",
        exampleVi: "đo thời gian"
      }
    },
    grammar: {
      "～疑いがあります": {
        structureJa:
          "動詞の普通形＋疑いがあります。過去の行為について報告する場合は「送った疑いがあります」のようにタ形を使う。好ましくない事態を示す具体的な手掛かりがあるものの、まだ断定できない段階で用いる。記録から確認できた事実とこれから調べる点を別の文にすると、聞き手は何を根拠にどこまで判断してよいかが分かる。人物の責任を決めつける言い方は避ける。",
        contrastJa:
          "訓練の実施の際に宛先を誤った疑いがあります。（調査中）／訓練の実施の際に宛先を誤ったことが判明しました。（記録で確認済み）",
        contrastVi: "nghi hay đã rõ",
        pitfallVi: "Không kết tội khi chưa rõ"
      },
      "～にかかわらず": {
        structureJa:
          "名詞、または対立する二つの表現＋にかかわらず。「開封の有無にかかわらず」と「開封したかどうかにかかわらず」は同じ条件を表す。結果がどちらであっても同じ措置を取ることを明言する。何を待たずにどこまで対応するかを具体的に述べる。結果次第で判断が変わる措置は別の文で示し、すべてを無条件に進めるような誤解を避ける。",
        contrastJa:
          "訓練の実施の後は返信の有無にかかわらず記録を残します。（どちらでも実施）／訓練の実施の後は返信の内容に応じて対応を変えます。（条件で変化）",
        contrastVi: "bất kể hay tùy",
        pitfallVi: "にかかわらず khác にもかかわらず"
      }
    },
    productionTasks: [
      {
        promptJa:
          "顧客の住所を含むファイルの送り先が違います。最初の報告と相手への依頼を続けて述べてください",
        promptVi: "Diễn tập",
        modelJa: "住所を誤送信した疑いがあります。開封の有無にかかわらず送信先へ削除を依頼します。",
        modelVi: "nhờ xóa ngay"
      },
      {
        promptJa:
          "訓練中に削除完了の連絡が届きました。証跡と本人への通知をどう扱うか説明してください",
        promptVi: "Diễn tập",
        modelJa:
          "返信を証跡として保全し、情報管理部へ報告します。ご本人への通知の要否は法務と判断します。",
        modelVi: "lưu và xét báo"
      }
    ]
  }
};
