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
        vietnamese: "Báo gấp chuyện gì vậy?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "個人情報を誤送信した疑いがあります。",
        reading: "こじんじょうほうをごそうしんしたうたがいがあります。",
        vietnamese: "Nghi đã gửi nhầm dữ liệu cá nhân."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "どの資料を送ったのですか。",
        reading: "どのしりょうをおくったのですか。",
        vietnamese: "Đã gửi tài liệu nào?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "氏名と電話番号の入った名簿です。",
        reading: "しめいとでんわばんごうのはいっためいぼです。",
        vietnamese: "Danh sách có tên và số điện thoại."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "何を見て気づきましたか。",
        reading: "なにをみてきづきましたか。",
        vietnamese: "Nhờ đâu mà nhận ra?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "送信の履歴に別の会社の名前がありました。",
        reading: "そうしんのりれきにべつのかいしゃのなまえがありました。",
        vietnamese: "Lịch sử gửi có tên công ty khác."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "添付したのは確かですか。",
        reading: "てんぷしたのはたしかですか。",
        vietnamese: "Chắc là đã đính kèm chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "そこはまだ確認中です。",
        reading: "そこはまだかくにんちゅうです。",
        vietnamese: "Điểm đó còn đang kiểm tra."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "確認を待たずに担当部門に知らせてください。",
        reading: "かくにんをまたずにたんとうぶもんにしらせてください。",
        vietnamese: "Đừng chờ, báo ngay nơi phụ trách."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、事実と未確認の点を分けて報告します。",
        reading: "はい、じじつとみかくにんのてんをわけてほうこくします。",
        vietnamese: "Vâng, tôi tách sự thật và điểm chưa rõ."
      }
    ],
    vocabulary: {
      誤送信: {
        collocationJa: "誤送信に気づく／誤送信を防ぐ／誤送信の経緯を調べる",
        collocationVi: "thấy / ngừa / tra vụ gửi nhầm",
        exampleJa: "宛先の違いから誤送信に気づいた。",
        exampleVi: "sai địa chỉ"
      },
      個人情報: {
        collocationJa: "個人情報を含む／個人情報を保護する／個人情報の取り扱い",
        collocationVi: "có / bảo vệ / xử lý tin cá nhân",
        exampleJa: "名簿から不要な個人情報を除いた。",
        exampleVi: "bỏ dữ liệu thừa"
      },
      封じ込め: {
        collocationJa: "封じ込めを図る／被害の封じ込めに当たる／封じ込めを優先する",
        collocationVi: "cố chặn / chặn thiệt hại / ưu tiên",
        exampleJa: "誤りを発見した部署が被害の封じ込めに動いた。",
        exampleVi: "xử lý tại chỗ"
      },
      エスカレーション: {
        collocationJa: "エスカレーションを行う／エスカレーションの基準／上司へのエスカレーション",
        collocationVi: "báo lên / tiêu chí / báo sếp",
        exampleJa: "疑いの段階でエスカレーションを行った。",
        exampleVi: "báo khi mới nghi"
      },
      証跡: {
        collocationJa: "証跡を保全する／証跡を残す／操作の証跡をたどる",
        collocationVi: "giữ / lưu / lần dấu thao tác",
        exampleJa: "送信時の証跡を確認した。",
        exampleVi: "xem lúc gửi"
      },
      初動: {
        collocationJa: "初動を急ぐ／初動が遅れる／初動の手順を確認する",
        collocationVi: "làm gấp / chậm / soát bước đầu",
        exampleJa: "発見から初動までに五分かかった。",
        exampleVi: "mất năm phút"
      }
    },
    grammar: {
      "～疑いがあります": {
        structureJa:
          "動詞の普通形に付け、よくないことが起きたと考えられる手掛かりがあるが、まだ断定できない段階で使う。すでに起きたかもしれないことなら「送った疑いがあります」とタ形になる。何を見てそう考えたのかを次の文で示すと、聞き手は確かさの程度を判断できる。うれしい出来事には使わない。例：履歴に別の会社の名前があり、宛先を間違えた疑いがあります。",
        contrastJa:
          "名簿を誤って送った疑いがあります。（手掛かりはあるが調査中）／名簿を誤って送りました。（事実として確認済み）",
        contrastVi: "còn nghi / đã rõ",
        pitfallVi: "Chỉ dùng cho việc xấu"
      },
      "～にかかわらず": {
        structureJa:
          "名詞に付けて、その条件がどうであっても結果は同じだと述べる。「有無」「大小」「時間」のように幅のある名詞と相性がよい。急ぎの報告では、待つ必要がないことを短く伝えられる。何を確認しなくても動くのかをはっきりさせるため、後ろには必ず具体的な行動を置く。例：添付の有無にかかわらず、担当部門にすぐ知らせます。",
        contrastJa:
          "確認の結果にかかわらず、今すぐ報告します。（待たずに動く）／確認の結果によって、報告の内容を決めます。（結果を待つ）",
        contrastVi: "làm ngay / chờ",
        pitfallVi: "Nêu tiếp việc sẽ làm"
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
        vietnamese: "Bên kia đã mở tệp chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "開封の有無にかかわらず初動を開始します。",
        reading: "かいふうのうむにかかわらずしょどうをかいしします。",
        vietnamese: "Mở hay chưa vẫn xử lý bước đầu."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "最初に何を止めますか。",
        reading: "さいしょになにをとめますか。",
        vietnamese: "Trước tiên dừng cái gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "名簿の共有を止め、リンクを無効にします。",
        reading: "めいぼのきょうゆうをとめ、リンクをむこうにします。",
        vietnamese: "Ngừng chia sẻ, vô hiệu liên kết."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "添付のファイルも消えますか。",
        reading: "てんぷのファイルもきえますか。",
        vietnamese: "Tệp đính kèm cũng mất chứ?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "添付した分はこちらでは消せません。",
        reading: "てんぷしたぶんはこちらではけせません。",
        vietnamese: "Phần đó bên ta không xóa được."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "では、先方に直接お願いしましょう。",
        reading: "では、せんぽうにちょくせつおねがいしましょう。",
        vietnamese: "Vậy nhờ thẳng bên nhận."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "電話で削除を依頼し、結果を記録します。",
        reading: "でんわでさくじょをいらいし、けっかをきろくします。",
        vietnamese: "Tôi gọi nhờ xóa rồi ghi kết quả."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "担当者が不在でも報告をお願いします。",
        reading: "たんとうしゃがふざいでもほうこくをおねがいします。",
        vietnamese: "Người phụ trách vắng cũng báo nhé."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "連絡が取れない場合もすぐにお知らせします。",
        reading: "れんらくがとれないばあいもすぐにおしらせします。",
        vietnamese: "Không liên lạc được tôi cũng báo ngay."
      }
    ],
    vocabulary: {
      誤送信: {
        collocationJa: "誤送信に気づく／誤送信を防ぐ／誤送信の経緯を調べる",
        collocationVi: "thấy / ngừa / tra vụ gửi nhầm",
        exampleJa: "開封前でも誤送信は報告する。",
        exampleVi: "báo ngay"
      },
      個人情報: {
        collocationJa: "個人情報を含む／個人情報を保護する／個人情報の取り扱い",
        collocationVi: "có / bảo vệ / xử lý tin cá nhân",
        exampleJa: "個人情報を含む資料の共有を止めた。",
        exampleVi: "dừng chia sẻ"
      },
      封じ込め: {
        collocationJa: "封じ込めを図る／被害の封じ込めに当たる／封じ込めを優先する",
        collocationVi: "cố chặn / chặn thiệt hại / ưu tiên",
        exampleJa: "リンクを無効にして情報流出の封じ込めを図った。",
        exampleVi: "khóa liên kết"
      },
      エスカレーション: {
        collocationJa: "エスカレーションを行う／エスカレーションの基準／上司へのエスカレーション",
        collocationVi: "báo lên / tiêu chí / báo sếp",
        exampleJa: "休日のエスカレーションが遅れてしまった。",
        exampleVi: "chậm ngày nghỉ"
      },
      証跡: {
        collocationJa: "証跡を保全する／証跡を残す／操作の証跡をたどる",
        collocationVi: "giữ / lưu / lần dấu thao tác",
        exampleJa: "操作を中断して証跡を保全した。",
        exampleVi: "ngừng thao tác"
      },
      初動: {
        collocationJa: "初動を急ぐ／初動が遅れる／初動の手順を確認する",
        collocationVi: "làm gấp / chậm / soát bước đầu",
        exampleJa: "夜間の初動を当番が担う。",
        exampleVi: "ca trực lo"
      }
    },
    grammar: {
      "～疑いがあります": {
        structureJa:
          "「可能性があります」は、よいことにも悪いことにも使える中立の言い方で、根拠が弱くてもよい。「疑いがあります」は、不正や事故のような問題について、調べる必要があるという警告を含む。相手がファイルを開いたかどうかは責める話ではないため、「開いた可能性があります」のほうが合う。例：共有のリンクが外部に広まった疑いがあります。",
        contrastJa:
          "相手がすでに開いた可能性があります。（中立の推測）／名簿が外部に渡った疑いがあります。（調査が必要な問題）",
        contrastVi: "khả năng / nghi vấn",
        pitfallVi: "Đoán thường: 可能性"
      },
      "～にかかわらず": {
        structureJa:
          "形がよく似た「にもかかわらず」は「〜なのに」という意味で、予想と違う結果への驚きや不満を表す。「にかかわらず」は「〜に関係なく」である。「開封したにもかかわらず」なら、開いたことは事実になってしまう。一文字の「も」で事実の内容が変わるので、報告書では必ず読み返して確かめる。例：開封の有無にかかわらず、先方に削除をお願いします。",
        contrastJa:
          "開封の有無にかかわらず、連絡します。（どちらでも行う）／連絡したにもかかわらず、返事がありません。（予想に反する）",
        contrastVi: "bất kể / mặc dù",
        pitfallVi: "Thêm も là đổi nghĩa"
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
        vietnamese: "Liên hệ bên kia xong chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "送信先へ削除依頼を行いました。",
        reading: "そうしんさきへさくじょいらいをおこないました。",
        vietnamese: "Đã yêu cầu nơi nhận xóa."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "メールだけですか。",
        reading: "メールだけですか。",
        vietnamese: "Chỉ qua thư thôi à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "電話でも担当の方にお伝えしました。",
        reading: "でんわでもたんとうのかたにおつたえしました。",
        vietnamese: "Đã gọi cả người phụ trách."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "すでに保存した分はどうなりますか。",
        reading: "すでにほぞんしたぶんはどうなりますか。",
        vietnamese: "Bản họ đã lưu thì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "保存したファイルも含めて削除をお願いしています。",
        reading: "ほぞんしたファイルもふくめてさくじょをおねがいしています。",
        vietnamese: "Đã nhờ xóa cả tệp đã lưu."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "削除が済んだという回答はありますか。",
        reading: "さくじょがすんだというかいとうはありますか。",
        vietnamese: "Họ báo xóa xong chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "いいえ、依頼を受けたという返事だけです。",
        reading: "いいえ、いらいをうけたというへんじだけです。",
        vietnamese: "Chưa, mới báo đã nhận yêu cầu."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "完了とは書けませんね。",
        reading: "かんりょうとはかけませんね。",
        vietnamese: "Vậy chưa thể ghi là xong."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "記録には回答待ちと明記いたします。",
        reading: "きろくにはかいとうまちとめいきいたします。",
        vietnamese: "Tôi ghi rõ đang chờ trả lời."
      }
    ],
    vocabulary: {
      誤送信: {
        collocationJa: "誤送信に気づく／誤送信を防ぐ／誤送信の経緯を調べる",
        collocationVi: "thấy / ngừa / tra vụ gửi nhầm",
        exampleJa: "誤送信のお詫びに削除のお願いを添えた。",
        exampleVi: "kèm yêu cầu xóa"
      },
      個人情報: {
        collocationJa: "個人情報を含む／個人情報を保護する／個人情報の取り扱い",
        collocationVi: "có / bảo vệ / xử lý tin cá nhân",
        exampleJa: "返信には個人情報を書かないよう依頼した。",
        exampleVi: "không ghi lại"
      },
      封じ込め: {
        collocationJa: "封じ込めを図る／被害の封じ込めに当たる／封じ込めを優先する",
        collocationVi: "cố chặn / chặn thiệt hại / ưu tiên",
        exampleJa: "相手の協力が封じ込めの鍵となった。",
        exampleVi: "cần hợp tác"
      },
      エスカレーション: {
        collocationJa: "エスカレーションを行う／エスカレーションの基準／上司へのエスカレーション",
        collocationVi: "báo lên / tiêu chí / báo sếp",
        exampleJa: "返信がない場合のエスカレーションの手順を調べた。",
        exampleVi: "tra quy trình"
      },
      証跡: {
        collocationJa: "証跡を保全する／証跡を残す／操作の証跡をたどる",
        collocationVi: "giữ / lưu / lần dấu thao tác",
        exampleJa: "削除完了の返信を証跡として残した。",
        exampleVi: "lưu xác nhận"
      },
      初動: {
        collocationJa: "初動を急ぐ／初動が遅れる／初動の手順を確認する",
        collocationVi: "làm gấp / chậm / soát bước đầu",
        exampleJa: "初動で送った依頼文を見直した。",
        exampleVi: "rà thư yêu cầu"
      }
    },
    grammar: {
      "～疑いがあります": {
        structureJa:
          "調べた結果、問題がなかったときは「疑いはありません」よりも「事実は確認されませんでした」と書くのが普通である。疑いが消えたことを言うなら「疑いが晴れた」を使う。先方から削除の回答が来ていない段階で、疑いがなくなったように書くと、対応を途中で止めてしまうおそれがある。例：先方の端末に名簿が残っている疑いがあります。",
        contrastJa:
          "データが残っている疑いがあります。（まだ調べる）／データが残っている事実は確認されませんでした。（調べ終わった）",
        contrastVi: "còn tra / tra xong",
        pitfallVi: "Chưa trả lời, chưa kết luận"
      },
      "～にかかわらず": {
        structureJa:
          "「を問わず」も同じ意味だが、「昼夜を問わず」「経験を問わず」のように決まった組み合わせが多く、募集や案内でよく見る。「にかかわらず」は「回答の時期にかかわらず」のように、その場の条件を自由に入れられる。社内の対応を説明するときは後者のほうが使いやすい。例：相手の返事の内容にかかわらず、依頼した時刻を残します。",
        contrastJa:
          "返事の有無にかかわらず、明日もう一度連絡します。（その場の条件）／受付は昼夜を問わず行っています。（決まった言い方）",
        contrastVi: "tùy cảnh / cụm cố định",
        pitfallVi: "昼夜 đi với を問わず"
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
        vietnamese: "Xóa cả lịch sử gửi bên ta à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "いいえ。証跡を保全し、情報管理部へ報告します。",
        reading: "いいえ。しょうせきをほぜんし、じょうほうかんりぶへほうこくします。",
        vietnamese: "Không. Giữ chứng cứ, báo phòng quản lý thông tin."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "何を残す必要がありますか。",
        reading: "なにをのこすひつようがありますか。",
        vietnamese: "Cần giữ lại gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "送信の時刻と宛先、添付の記録です。",
        reading: "そうしんのじこくとあてさき、てんぷのきろくです。",
        vietnamese: "Giờ gửi, nơi nhận, bản đính kèm."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "元の記録は変更しないでくださいね。",
        reading: "もとのきろくはへんこうしないでくださいね。",
        vietnamese: "Đừng sửa bản gốc nhé."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、調査にはコピーを使います。",
        reading: "はい、ちょうさにはコピーをつかいます。",
        vietnamese: "Vâng, điều tra dùng bản sao."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "保管する場所は決まっていますか。",
        reading: "ほかんするばしょはきまっていますか。",
        vietnamese: "Đã định nơi lưu chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "担当者だけが利用できる場所に保管します。",
        reading: "たんとうしゃだけがりようできるばしょにほかんします。",
        vietnamese: "Nơi chỉ người phụ trách dùng được."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "操作した人の名前も必要ですよ。",
        reading: "そうさしたひとのなまえもひつようですよ。",
        vietnamese: "Cần cả tên người thao tác."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "作業の時刻と担当者を合わせて記録いたします。",
        reading: "さぎょうのじこくとたんとうしゃをあわせてきろくいたします。",
        vietnamese: "Tôi ghi cả giờ làm và người phụ trách."
      }
    ],
    vocabulary: {
      誤送信: {
        collocationJa: "誤送信に気づく／誤送信を防ぐ／誤送信の経緯を調べる",
        collocationVi: "thấy / ngừa / tra vụ gửi nhầm",
        exampleJa: "履歴から誤送信の時刻を割り出した。",
        exampleVi: "xác định giờ"
      },
      個人情報: {
        collocationJa: "個人情報を含む／個人情報を保護する／個人情報の取り扱い",
        collocationVi: "có / bảo vệ / xử lý tin cá nhân",
        exampleJa: "記録の中の個人情報を閲覧できる人を限った。",
        exampleVi: "hạn chế xem"
      },
      封じ込め: {
        collocationJa: "封じ込めを図る／被害の封じ込めに当たる／封じ込めを優先する",
        collocationVi: "cố chặn / chặn thiệt hại / ưu tiên",
        exampleJa: "封じ込めの経過を時刻順に記録した。",
        exampleVi: "ghi diễn biến"
      },
      エスカレーション: {
        collocationJa: "エスカレーションを行う／エスカレーションの基準／上司へのエスカレーション",
        collocationVi: "báo lên / tiêu chí / báo sếp",
        exampleJa: "エスカレーションの時刻も記録に残した。",
        exampleVi: "ghi giờ báo"
      },
      証跡: {
        collocationJa: "証跡を保全する／証跡を残す／操作の証跡をたどる",
        collocationVi: "giữ / lưu / lần dấu thao tác",
        exampleJa: "元の証跡には手を加えなかった。",
        exampleVi: "giữ nguyên"
      },
      初動: {
        collocationJa: "初動を急ぐ／初動が遅れる／初動の手順を確認する",
        collocationVi: "làm gấp / chậm / soát bước đầu",
        exampleJa: "初動の記録と履歴を照合した。",
        exampleVi: "đối chiếu"
      }
    },
    grammar: {
      "～疑いがあります": {
        structureJa:
          "名詞には「の」を入れて「誤送信の疑い」のように続ける。「疑いで」とすると「情報漏えいの疑いで調べる」のように理由を表し、報道で聞くような重い響きになる。社内の人について話すときは、人を主語にせず、「記録に変更の疑いがある」と物や出来事を主語にすると、決めつけを避けられる。例：送信の記録に、時刻を書き換えた疑いがあります。／添付の記録が一部消された疑いがあります。",
        contrastJa:
          "記録が変更された疑いがあります。（出来事を主語にする）／担当者が記録を変更した疑いがあります。（人に疑いを向ける）",
        contrastVi: "nói việc / chỉ người",
        pitfallVi: "Tránh lấy người làm chủ ngữ"
      },
      "～にかかわらず": {
        structureJa:
          "「どうか」を使えば、文の形のまま条件にできる。「調査に使うかどうかにかかわらず、元の記録は残す」のように、名詞が見つからないときに便利である。二つの場合をどちらも含むと示せるので、「使わないなら消してもよい」という勝手な判断を防げる。例：問題が見つかるかどうかにかかわらず、証跡は一年間保管します。",
        contrastJa:
          "必要かどうかにかかわらず、記録は残します。（どちらでも残す）／必要かどうかを確認してから、記録を残します。（選んで残す）",
        contrastVi: "giữ hết / chọn rồi giữ",
        pitfallVi: "かどうか đứng trước に"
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
        vietnamese: "Báo ngay mọi người có tên à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "顧客連絡の要否は法務と判断します。",
        reading: "こきゃくれんらくのようひはほうむとはんだんします。",
        vietnamese: "Có báo hay không, tôi xét cùng pháp chế."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "判断には何が必要ですか。",
        reading: "はんだんにはなにがひつようですか。",
        vietnamese: "Cần gì để xét?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "情報の種類と対象の人数を整理しています。",
        reading: "じょうほうのしゅるいとたいしょうのにんずうをせいりしています。",
        vietnamese: "Đang gom loại dữ liệu và số người."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "先方の回答も伝えましょう。",
        reading: "せんぽうのかいとうもつたえましょう。",
        vietnamese: "Báo cả trả lời của bên nhận."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "削除を依頼した時刻も添えます。",
        reading: "さくじょをいらいしたじこくもそえます。",
        vietnamese: "Tôi ghi kèm giờ yêu cầu xóa."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "文面は誰が準備しますか。",
        reading: "ぶんめんはだれがじゅんびしますか。",
        vietnamese: "Ai soạn nội dung thư?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "私が事実だけをまとめて案を作ります。",
        reading: "わたしがじじつだけをまとめてあんをつくります。",
        vietnamese: "Tôi soạn bản nháp, chỉ nêu sự thật."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "判断が出るまで送信は控えてください。",
        reading: "はんだんがでるまでそうしんはひかえてください。",
        vietnamese: "Chưa quyết thì khoan gửi."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "承認を受けてから送るようにいたします。",
        reading: "しょうにんをうけてからおくるようにいたします。",
        vietnamese: "Vâng, duyệt xong mới gửi."
      }
    ],
    vocabulary: {
      誤送信: {
        collocationJa: "誤送信に気づく／誤送信を防ぐ／誤送信の経緯を調べる",
        collocationVi: "thấy / ngừa / tra vụ gửi nhầm",
        exampleJa: "誤送信の影響を顧客別に調べた。",
        exampleVi: "rà từng khách"
      },
      個人情報: {
        collocationJa: "個人情報を含む／個人情報を保護する／個人情報の取り扱い",
        collocationVi: "có / bảo vệ / xử lý tin cá nhân",
        exampleJa: "流出した可能性のある個人情報の種類を報告した。",
        exampleVi: "báo loại dữ liệu"
      },
      封じ込め: {
        collocationJa: "封じ込めを図る／被害の封じ込めに当たる／封じ込めを優先する",
        collocationVi: "cố chặn / chặn thiệt hại / ưu tiên",
        exampleJa: "封じ込めの状況を法務に伝えた。",
        exampleVi: "báo pháp chế"
      },
      エスカレーション: {
        collocationJa: "エスカレーションを行う／エスカレーションの基準／上司へのエスカレーション",
        collocationVi: "báo lên / tiêu chí / báo sếp",
        exampleJa: "エスカレーションの基準を法務と共有した。",
        exampleVi: "thống nhất tiêu chí"
      },
      証跡: {
        collocationJa: "証跡を保全する／証跡を残す／操作の証跡をたどる",
        collocationVi: "giữ / lưu / lần dấu thao tác",
        exampleJa: "顧客への説明に必要な証跡を整理した。",
        exampleVi: "lọc chứng cứ"
      },
      初動: {
        collocationJa: "初動を急ぐ／初動が遅れる／初動の手順を確認する",
        collocationVi: "làm gấp / chậm / soát bước đầu",
        exampleJa: "初動の段階から法務が参加した。",
        exampleVi: "pháp chế tham gia"
      }
    },
    grammar: {
      "～疑いがあります": {
        structureJa:
          "これから起きるかもしれない悪いことには「おそれがあります」を使う。「疑いがあります」は、すでに起きたこと、または今起きていることについて言う。お客様への連絡を考えるときは、起きたことの疑いと、これからの影響のおそれを分けて書くと、法務も判断しやすい。例：対象の名簿に、住所が含まれていた疑いがあります。／宛先の会社で、名簿が複数の社員に見られた疑いがあります。",
        contrastJa:
          "電話番号が知られた疑いがあります。（すでに起きたこと）／不審な電話がかかってくるおそれがあります。（これから起きること）",
        contrastVi: "đã xảy ra / sắp xảy ra",
        pitfallVi: "Tương lai dùng おそれ"
      },
      "～にかかわらず": {
        structureJa:
          "反対の意味を表すのは「によって」や「に応じて」である。「人数によって連絡の方法を変える」と「人数にかかわらず全員に連絡する」では、方針がまったく違う。まだ法務が判断していないことを「にかかわらず」で言い切ると、決定したように聞こえるので、決まるまでは使わない。例：人数の多少にかかわらず、連絡の要否は法務に相談します。／先方の回答の内容にかかわらず、判断が出るまで送信は控えます。",
        contrastJa:
          "人数にかかわらず、全員に連絡します。（一律に行う）／情報の種類に応じて、連絡の要否を決めます。（場合で変える）",
        contrastVi: "như nhau / tùy loại",
        pitfallVi: "Chưa quyết, đừng khẳng định"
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
        vietnamese: "Danh sách lan sang công ty khác à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "転送された疑いがあります。先方に確認を求めました。",
        reading: "てんそうされたうたがいがあります。せんぽうにかくにんをもとめました。",
        vietnamese: "Nghi đã bị chuyển tiếp. Tôi đang nhờ họ xác nhận."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "返事が来るまで待ちますか。",
        reading: "へんじがくるまでまちますか。",
        vietnamese: "Chờ họ trả lời à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "いえ、回答の有無にかかわらず封じ込めを進めます。",
        reading: "いえ、かいとうのうむにかかわらずふうじこめをすすめます。",
        vietnamese: "Không, trả lời hay chưa vẫn khoanh vùng."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "最初の送信先には何を頼みましたか。",
        reading: "さいしょのそうしんさきにはなにをたのみましたか。",
        vietnamese: "Đã nhờ nơi nhận đầu điều gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "削除と転送先の確認を依頼しました。",
        reading: "さくじょとてんそうさきのかくにんをいらいしました。",
        vietnamese: "Xóa và rà nơi đã chuyển tiếp."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "新しい記録は残しましたか。",
        reading: "あたらしいきろくはのこしましたか。",
        vietnamese: "Đã lưu bản ghi mới chưa?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "はい、証跡を残して情報管理部に追加の報告をしました。",
        reading: "はい、しょうせきをのこしてじょうほうかんりぶについかのほうこくをしました。",
        vietnamese: "Rồi, giữ dấu vết và báo thêm phòng quản lý."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "お客様への影響も変わりますね。",
        reading: "おきゃくさまへのえいきょうもかわりますね。",
        vietnamese: "Ảnh hưởng tới khách cũng đổi nhỉ."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "連絡の範囲は法務と改めて検討します。",
        reading: "れんらくのはんいはほうむとあらためてけんとうします。",
        vietnamese: "Phạm vi báo khách tôi bàn lại với pháp chế."
      }
    ],
    vocabulary: {
      誤送信: {
        collocationJa: "誤送信に気づく／誤送信を防ぐ／誤送信の経緯を調べる",
        collocationVi: "thấy / ngừa / tra vụ gửi nhầm",
        exampleJa: "転送設定が誤送信を招いた。",
        exampleVi: "do chuyển tiếp"
      },
      個人情報: {
        collocationJa: "個人情報を含む／個人情報を保護する／個人情報の取り扱い",
        collocationVi: "có / bảo vệ / xử lý tin cá nhân",
        exampleJa: "複製された資料にも個人情報が残る。",
        exampleVi: "bản sao còn dữ liệu"
      },
      封じ込め: {
        collocationJa: "封じ込めを図る／被害の封じ込めに当たる／封じ込めを優先する",
        collocationVi: "cố chặn / chặn thiệt hại / ưu tiên",
        exampleJa: "転送先にも連絡して封じ込めを続けた。",
        exampleVi: "liên hệ nơi nhận tiếp"
      },
      エスカレーション: {
        collocationJa: "エスカレーションを行う／エスカレーションの基準／上司へのエスカレーション",
        collocationVi: "báo lên / tiêu chí / báo sếp",
        exampleJa: "別の会社への転送が分かり、再度エスカレーションを行った。",
        exampleVi: "báo lần nữa"
      },
      証跡: {
        collocationJa: "証跡を保全する／証跡を残す／操作の証跡をたどる",
        collocationVi: "giữ / lưu / lần dấu thao tác",
        exampleJa: "転送の証跡が新たに見つかった。",
        exampleVi: "thấy chuyển tiếp"
      },
      初動: {
        collocationJa: "初動を急ぐ／初動が遅れる／初動の手順を確認する",
        collocationVi: "làm gấp / chậm / soát bước đầu",
        exampleJa: "初動の遅れで被害が広がった。",
        exampleVi: "chậm gây lan rộng"
      }
    },
    grammar: {
      "～疑いがあります": {
        structureJa:
          "受け身の「転送された疑いがあります」は、誰がしたのか分からないとき、または相手を名指ししたくないときに役立つ。「先方が転送した疑いがあります」と言うと、協力をお願いしている相手を責めることになる。先方の行動を確かめたいなら、疑いを口にせず「転送の有無を教えてください」と尋ねる。例：名簿がさらに別の会社へ転送された疑いがあります。／転送の記録が残っていないため、いつ転送されたのかは分かりませんが、複数の会社に渡った疑いがあります。／最初の送信先のほかにも、名簿が社外の人に共有された疑いがあります。",
        contrastJa:
          "名簿が転送された疑いがあります。（社内への報告）／名簿を転送されたかどうか、教えていただけますか。（先方への質問）",
        contrastVi: "báo nội bộ / hỏi đối tác",
        pitfallVi: "Đừng nói 疑い với đối tác"
      },
      "～にかかわらず": {
        structureJa:
          "二つの対応が同時に進むときに、互いを待たないことを示せる。「回答の有無にかかわらず封じ込めを進める」なら、返事を待つ人と作業をする人に分かれて動ける。ただし、完了の判断まで待たずにするという意味ではない。どの作業が対象なのかを名詞で限っておく。例：転送先の数にかかわらず、一社ずつ電話で確認します。／先方が削除を終えたかどうかにかかわらず、情報管理部への追加の報告は今日のうちに済ませます。",
        contrastJa:
          "回答の有無にかかわらず、共有は止めます。（待たない作業）／回答を受けてから、完了と記録します。（待つ作業）",
        contrastVi: "không chờ / phải chờ",
        pitfallVi: "Nói rõ việc nào không chờ"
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
        vietnamese: "Lần này diễn tập cảnh gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "名簿を別の会社に送った疑いがある場面です。",
        reading: "めいぼをべつのかいしゃにおくったうたがいがあるばめんです。",
        vietnamese: "Nghi đã gửi danh sách sang công ty khác."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "開封の確認が取れなければどうしますか。",
        reading: "かいふうのかくにんがとれなければどうしますか。",
        vietnamese: "Không rõ họ đã mở thì sao?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "それでも初動を開始し、すぐに削除をお願いします。",
        reading: "それでもしょどうをかいしし、すぐにさくじょをおねがいします。",
        vietnamese: "Vẫn xử lý bước đầu, nhờ xóa ngay."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "削除の依頼だけで終わりですか。",
        reading: "さくじょのいらいだけでおわりですか。",
        vietnamese: "Nhờ xóa là xong à?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "完了の確認まで行い、記録を保全します。",
        reading: "かんりょうのかくにんまでおこない、きろくをほぜんします。",
        vietnamese: "Phải xác nhận xóa xong và giữ bản ghi."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "どこに報告するかも確認しましょう。",
        reading: "どこにほうこくするかもかくにんしましょう。",
        vietnamese: "Rà cả nơi cần báo nhé."
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "まず情報管理部です。顧客への連絡は法務と協議します。",
        reading: "まずじょうほうかんりぶです。こきゃくへのれんらくはほうむときょうぎします。",
        vietnamese: "Trước là phòng quản lý thông tin; báo khách thì bàn pháp chế."
      },
      {
        speakerJa: "部門長",
        speakerVi: "Trưởng bộ phận",
        voice: "female",
        japanese: "訓練の後で何を見直しますか。",
        reading: "くんれんのあとでなにをみなおしますか。",
        vietnamese: "Diễn tập xong xem lại gì?"
      },
      {
        speakerJa: "プロジェクトリーダー",
        speakerVi: "Trưởng dự án",
        voice: "male",
        japanese: "発見から報告までの時間と連絡の順序を見直します。",
        reading: "はっけんからほうこくまでのじかんとれんらくのじゅんじょをみなおします。",
        vietnamese: "Thời gian từ phát hiện tới báo cáo, thứ tự liên lạc."
      }
    ],
    vocabulary: {
      誤送信: {
        collocationJa: "誤送信に気づく／誤送信を防ぐ／誤送信の経緯を調べる",
        collocationVi: "thấy / ngừa / tra vụ gửi nhầm",
        exampleJa: "誤送信の訓練で連絡先の誤りを見つけた。",
        exampleVi: "diễn tập"
      },
      個人情報: {
        collocationJa: "個人情報を含む／個人情報を保護する／個人情報の取り扱い",
        collocationVi: "có / bảo vệ / xử lý tin cá nhân",
        exampleJa: "訓練には実際の個人情報を使わない。",
        exampleVi: "dùng dữ liệu giả"
      },
      封じ込め: {
        collocationJa: "封じ込めを図る／被害の封じ込めに当たる／封じ込めを優先する",
        collocationVi: "cố chặn / chặn thiệt hại / ưu tiên",
        exampleJa: "封じ込めの完了を誰が判断するか決めた。",
        exampleVi: "chỉ định người xét"
      },
      エスカレーション: {
        collocationJa: "エスカレーションを行う／エスカレーションの基準／上司へのエスカレーション",
        collocationVi: "báo lên / tiêu chí / báo sếp",
        exampleJa: "訓練後にエスカレーションの順番を改めた。",
        exampleVi: "đổi thứ tự"
      },
      証跡: {
        collocationJa: "証跡を保全する／証跡を残す／操作の証跡をたどる",
        collocationVi: "giữ / lưu / lần dấu thao tác",
        exampleJa: "証跡の保管場所を訓練で確認した。",
        exampleVi: "xác minh nơi lưu"
      },
      初動: {
        collocationJa: "初動を急ぐ／初動が遅れる／初動の手順を確認する",
        collocationVi: "làm gấp / chậm / soát bước đầu",
        exampleJa: "訓練で初動の速さを測った。",
        exampleVi: "đo thời gian"
      }
    },
    grammar: {
      "～疑いがあります": {
        structureJa:
          "書き言葉では「送信ミスが疑われます」という形もよく使う。「私は〜を疑っています」と言うと、話し手個人の不信感になり、相手との関係を悪くする。訓練で報告の文を練習するときは、個人の感情が入らない「疑いがあります」か「疑われます」を選ぶとよい。例：訓練では、名簿を別の会社に送った疑いがある場面から始めます。",
        contrastJa:
          "送信先を誤った疑いがあります。（客観的な報告）／担当者の説明を疑っています。（個人の不信感）",
        contrastVi: "khách quan / nghi riêng",
        pitfallVi: "Báo cáo tránh 疑っています"
      },
      "～にかかわらず": {
        structureJa:
          "「のいかんにかかわらず」は「どのようであっても」という、さらに硬い形で、規程や契約書に出てくる。口頭でも、会見で会社の方針を正式に述べるときには「理由のいかんにかかわらず」と言うことがある。口頭の訓練で使うと堅苦しいので、「結果にかかわらず」で十分である。手順書を読む側と、現場で声に出す側とで、同じ内容を違う硬さで言えるようにしておくと実際の場面で迷わない。例：発見した時刻にかかわらず、十分以内に最初の報告をします。／開封の確認が取れるかどうかにかかわらず、削除の依頼を先に送ります。",
        contrastJa:
          "理由のいかんにかかわらず、直ちに報告すること。（規程の文）／理由が分からなくても、すぐに報告してください。（現場の声かけ）",
        contrastVi: "quy định / lời nói",
        pitfallVi: "いかん rất trang trọng, thường gặp trong văn bản"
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
