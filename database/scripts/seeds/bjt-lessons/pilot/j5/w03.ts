import type { PilotLesson } from "../index.js";
import { turn, type PilotSpeaker } from "../turn.js";

// J5 week 3, by slug.
// Before lunch Tanaka asks how Lan's data entry is going. Each lesson is another
// piece of work, so the honest answer is a different one every time.

const newHire: PilotSpeaker = {
  speakerJa: "新入社員",
  speakerVi: "Nhân viên mới",
  voice: "female"
};
const senior: PilotSpeaker = { speakerJa: "先輩", speakerVi: "Tiền bối", voice: "male" };

export const J5_W03: Readonly<Record<string, PilotLesson>> = {
  // The member list: finished, and the next step.
  "j5-w03-l01": {
    dialogue: [
      turn(
        senior,
        "ランさん、朝の作業はどうですか。",
        "ランさん、あさのさぎょうはどうですか。",
        "Lan ơi, việc buổi sáng thế nào rồi?"
      ),
      turn(
        newHire,
        "はい。入力は終わりました。",
        "はい。にゅうりょくはおわりました。",
        "Vâng. Phần nhập dữ liệu đã xong rồi ạ."
      ),
      turn(
        senior,
        "もう終わりましたか。早いですね。",
        "もうおわりましたか。はやいですね。",
        "Xong rồi à? Nhanh nhỉ."
      ),
      turn(
        newHire,
        "はい。お客様の名前を五十人、入力しました。",
        "はい。おきゃくさまのなまえをごじゅうにん、にゅうりょくしました。",
        "Vâng. Em đã nhập tên 50 khách hàng ạ."
      ),
      turn(
        senior,
        "ありがとうございます。電話の番号も入れましたか。",
        "ありがとうございます。でんわのばんごうもいれましたか。",
        "Cảm ơn em. Em nhập cả số điện thoại chưa?"
      ),
      turn(
        newHire,
        "はい、番号も入れました。",
        "はい、ばんごうもいれました。",
        "Vâng, em nhập cả số rồi ạ."
      ),
      turn(
        senior,
        "いいですね。次はチェックをお願いします。",
        "いいですね。つぎはチェックをおねがいします。",
        "Tốt. Tiếp theo em kiểm tra lại giúp anh nhé."
      ),
      turn(
        newHire,
        "わかりました。午後でもいいですか。",
        "わかりました。ごごでもいいですか。",
        "Em hiểu rồi. Buổi chiều có được không ạ?"
      ),
      turn(
        senior,
        "はい、午後でいいですよ。昼休みにしましょう。",
        "はい、ごごでいいですよ。ひるやすみにしましょう。",
        "Ừ, buổi chiều cũng được. Mình nghỉ trưa thôi."
      ),
      turn(
        newHire,
        "はい。では、午後チェックします。",
        "はい。では、ごごチェックします。",
        "Vâng. Vậy chiều em kiểm tra ạ."
      )
    ],
    vocabulary: {
      作業: {
        collocationJa: "朝の作業",
        collocationVi: "công việc buổi sáng",
        exampleJa: "朝の作業は名前の入力でした。",
        exampleVi: "Công việc buổi sáng là nhập tên."
      },
      入力: {
        collocationJa: "名前の入力",
        collocationVi: "việc nhập tên",
        exampleJa: "住所もここに入力してください。",
        exampleVi: "Hãy nhập cả địa chỉ vào đây."
      },
      終わる: {
        collocationJa: "仕事が終わる",
        collocationVi: "công việc xong",
        exampleJa: "会議はもう終わりました。",
        exampleVi: "Cuộc họp đã xong rồi."
      },
      まだ: {
        collocationJa: "まだ十一時",
        collocationVi: "mới 11 giờ",
        exampleJa: "まだ昼休みではありません。",
        exampleVi: "Vẫn chưa đến giờ nghỉ trưa."
      },
      半分: {
        collocationJa: "リストの半分",
        collocationVi: "một nửa danh sách",
        exampleJa: "リストの半分は会社の名前です。",
        exampleVi: "Một nửa danh sách là tên công ty."
      },
      午後: {
        collocationJa: "午後の仕事",
        collocationVi: "công việc buổi chiều",
        exampleJa: "午後は会議が二つあります。",
        exampleVi: "Buổi chiều có hai cuộc họp."
      }
    },
    grammar: {
      "もう～ました": {
        structureJa: "もう＋［動詞ます形の過去］。　例：もう入力しました。",
        contrastJa: "もう終わりました。／もう終わりです。",
        contrastVi:
          'もう終わりました báo việc đã làm xong. もう終わりです nghĩa là "đến đây là hết".',
        pitfallVi:
          'Tiếng Việt có thể nói "xong rồi" mà không cần thì. Tiếng Nhật phải chia quá khứ: không nói 「もう終わります」 khi việc đã xong.'
      },
      "まだ～ていません": {
        structureJa: "まだ＋［動詞て形］＋いません。　例：まだチェックしていません。",
        contrastJa: "チェックしました。／まだチェックしていません。",
        contrastVi: "Câu đầu: đã kiểm tra. Câu sau: chưa kiểm tra nhưng sẽ làm.",
        pitfallVi:
          "Khi được hỏi 「もうしましたか」, đừng đáp 「しませんでした」. Câu đó nghĩa là đã không làm và không nói sẽ làm nữa."
      }
    },
    productionTasks: [
      {
        promptJa: "朝の入力の仕事が全部終わりました。先輩に報告してください。",
        promptVi: "Bạn đã nhập xong toàn bộ dữ liệu buổi sáng. Hãy báo cho tiền bối.",
        modelJa: "田中さん、入力は終わりました。次は何をしますか。",
        modelVi: "Anh Tanaka ơi, phần nhập dữ liệu đã xong rồi ạ. Tiếp theo em làm gì ạ?"
      },
      {
        promptJa:
          "先輩が「電話の番号も入れましたか」と聞きました。番号はこれからです。答えてください。",
        promptVi: "Tiền bối hỏi đã nhập số điện thoại chưa. Bạn chưa làm phần đó. Hãy trả lời.",
        modelJa: "名前はもう入れました。電話の番号はまだ入れていません。",
        modelVi: "Tên thì em nhập rồi. Số điện thoại thì em chưa nhập ạ."
      }
    ]
  },
  // The numbers in a price table: Lan is in the middle of checking them.
  "j5-w03-l02": {
    dialogue: [
      turn(
        senior,
        "ランさん、今、何をしていますか。",
        "ランさん、いま、なにをしていますか。",
        "Lan ơi, em đang làm gì vậy?"
      ),
      turn(
        newHire,
        "数字の作業です。今、確認しています。",
        "すうじのさぎょうです。いま、かくにんしています。",
        "Em đang làm phần số liệu. Bây giờ em đang kiểm tra ạ."
      ),
      turn(
        senior,
        "昨日の入力のチェックですね。",
        "きのうのにゅうりょくのチェックですね。",
        "Kiểm tra phần nhập hôm qua nhỉ."
      ),
      turn(
        newHire,
        "はい。元の紙とパソコンを見ています。",
        "はい。もとのかみとパソコンをみています。",
        "Vâng. Em đang so tờ gốc với máy tính ạ."
      ),
      turn(senior, "間違いはありましたか。", "まちがいはありましたか。", "Có chỗ nào sai không?"),
      turn(
        newHire,
        "一つありました。もう直しました。",
        "ひとつありました。もうなおしました。",
        "Có một chỗ. Em sửa rồi ạ."
      ),
      turn(
        senior,
        "いいですね。どこが違いましたか。",
        "いいですね。どこがちがいましたか。",
        "Tốt. Sai ở đâu vậy?"
      ),
      turn(
        newHire,
        "ここです。九十が十九でした。",
        "ここです。きゅうじゅうがじゅうきゅうでした。",
        "Ở đây ạ. 90 lại thành 19."
      ),
      turn(
        senior,
        "大切なチェックですね。終わったら教えてください。",
        "たいせつなチェックですね。おわったらおしえてください。",
        "Kiểm tra vậy rất quan trọng. Xong thì báo anh nhé."
      ),
      turn(
        newHire,
        "はい。まだ全部は見ていませんから、もう少し待ってください。",
        "はい。まだぜんぶはみていませんから、もうすこしまってください。",
        "Vâng. Em chưa xem hết nên anh chờ em thêm chút ạ."
      )
    ],
    vocabulary: {
      作業: {
        collocationJa: "数字の作業",
        collocationVi: "công việc với số liệu",
        exampleJa: "この作業は二人でします。",
        exampleVi: "Việc này làm hai người."
      },
      入力: {
        collocationJa: "数字を入力する",
        collocationVi: "nhập số",
        exampleJa: "入力の後で、必ず確認します。",
        exampleVi: "Sau khi nhập, tôi luôn kiểm tra lại."
      },
      終わる: {
        collocationJa: "チェックが終わる",
        collocationVi: "kiểm tra xong",
        exampleJa: "チェックが終わったら、電話します。",
        exampleVi: "Kiểm tra xong tôi sẽ gọi điện."
      },
      まだ: {
        collocationJa: "まだ見ている",
        collocationVi: "vẫn đang xem",
        exampleJa: "まだ確認していますから、待ってください。",
        exampleVi: "Tôi vẫn đang kiểm tra, xin chờ một chút."
      },
      半分: {
        collocationJa: "半分を見る",
        collocationVi: "xem một nửa",
        exampleJa: "数字の半分は正しかったです。",
        exampleVi: "Một nửa số liệu là đúng."
      },
      午後: {
        collocationJa: "明日の午後",
        collocationVi: "chiều mai",
        exampleJa: "午後、もう一度数字を見ます。",
        exampleVi: "Buổi chiều tôi sẽ xem lại số liệu một lần nữa."
      }
    },
    grammar: {
      "もう～ました": {
        structureJa: "もう＋［を］＋［動詞］ました。　例：間違いをもう直しました。",
        contrastJa: "もう直しました。／今、直しています。",
        contrastVi: "Câu đầu: đã sửa xong. Câu sau: đang sửa.",
        pitfallVi:
          "Đừng dùng もう cho việc đang làm: 「もう確認しています」 dễ bị hiểu là đã bắt đầu từ trước. Đang làm thì nói 「今、確認しています」."
      },
      "まだ～ていません": {
        structureJa: "まだ＋全部＋［動詞て形］＋いません。　例：まだ全部読んでいません。",
        contrastJa: "まだ見ています。／まだ見ていません。",
        contrastVi:
          "Câu đầu: vẫn đang xem. Câu sau: chưa xem. Chỉ khác ます và ません nhưng nghĩa khác hẳn.",
        pitfallVi:
          "Người Việt hay nghe lướt phần cuối câu. Hãy nói rõ ています hay ていません, vì đuôi câu quyết định nghĩa."
      }
    },
    productionTasks: [
      {
        promptJa:
          "あなたは書類の数字を確認しています。先輩が「今、何をしていますか」と聞きました。",
        promptVi: "Bạn đang kiểm tra số liệu trong tài liệu. Tiền bối hỏi bạn đang làm gì.",
        modelJa: "書類の数字の作業です。今、確認しています。もう少しで終わります。",
        modelVi:
          "Em đang làm phần số liệu trong tài liệu, bây giờ em đang kiểm tra ạ. Sắp xong rồi ạ."
      },
      {
        promptJa: "数字の間違いが一つありました。直しました。先輩に言ってください。",
        promptVi: "Có một chỗ sai số liệu và bạn đã sửa. Hãy báo cho tiền bối.",
        modelJa: "間違いが一つありました。もう直しました。",
        modelVi: "Có một chỗ sai ạ. Em đã sửa rồi."
      }
    ]
  },
  // Phone calls held Lan up: she says so instead of hiding it.
  "j5-w03-l03": {
    dialogue: [
      turn(
        senior,
        "ランさん、住所の入力は終わりましたか。",
        "ランさん、じゅうしょのにゅうりょくはおわりましたか。",
        "Lan ơi, em nhập địa chỉ xong chưa?"
      ),
      turn(
        newHire,
        "すみません。まだ終わっていません。",
        "すみません。まだおわっていません。",
        "Em xin lỗi. Vẫn chưa xong ạ."
      ),
      turn(
        senior,
        "そうですか。何か問題がありましたか。",
        "そうですか。なにかもんだいがありましたか。",
        "Vậy à. Có vấn đề gì không?"
      ),
      turn(
        newHire,
        "朝、電話がたくさんありました。作業の時間が少なかったです。",
        "あさ、でんわがたくさんありました。さぎょうのじかんがすくなかったです。",
        "Buổi sáng có nhiều điện thoại quá nên em có ít thời gian làm ạ."
      ),
      turn(
        senior,
        "そうでしたか。いつごろ終わりそうですか。",
        "そうでしたか。いつごろおわりそうですか。",
        "Ra vậy. Khoảng khi nào thì xong?"
      ),
      turn(
        newHire,
        "午後二時ごろです。残りは二十人です。",
        "ごごにじごろです。のこりはにじゅうにんです。",
        "Khoảng 2 giờ chiều ạ. Còn lại 20 người."
      ),
      turn(
        senior,
        "わかりました。電話はわたしが取ります。",
        "わかりました。でんわはわたしがとります。",
        "Anh hiểu rồi. Điện thoại để anh nghe cho."
      ),
      turn(
        newHire,
        "ありがとうございます。助かります。",
        "ありがとうございます。たすかります。",
        "Em cảm ơn anh. May quá ạ."
      ),
      turn(
        senior,
        "早く言ってくれて、よかったです。",
        "はやくいってくれて、よかったです。",
        "Em nói sớm như vậy là tốt."
      ),
      turn(
        newHire,
        "はい。終わったら、すぐ報告します。",
        "はい。おわったら、すぐほうこくします。",
        "Vâng. Xong là em báo ngay ạ."
      )
    ],
    vocabulary: {
      作業: {
        collocationJa: "作業の時間",
        collocationVi: "thời gian làm việc",
        exampleJa: "電話が多くて、作業ができません。",
        exampleVi: "Nhiều điện thoại quá nên tôi không làm việc được."
      },
      入力: {
        collocationJa: "住所の入力",
        collocationVi: "việc nhập địa chỉ",
        exampleJa: "住所の入力は時間がかかります。",
        exampleVi: "Nhập địa chỉ tốn thời gian."
      },
      終わる: {
        collocationJa: "二時に終わる",
        collocationVi: "xong lúc 2 giờ",
        exampleJa: "この仕事は今日終わりません。",
        exampleVi: "Việc này hôm nay không xong được."
      },
      まだ: {
        collocationJa: "まだ終わっていない",
        collocationVi: "vẫn chưa xong",
        exampleJa: "すみません、まだ半分です。",
        exampleVi: "Xin lỗi, tôi mới được một nửa."
      },
      半分: {
        collocationJa: "半分だけ",
        collocationVi: "chỉ một nửa",
        exampleJa: "午前中は半分だけ入力しました。",
        exampleVi: "Buổi sáng tôi chỉ nhập được một nửa."
      },
      午後: {
        collocationJa: "午後二時ごろ",
        collocationVi: "khoảng 2 giờ chiều",
        exampleJa: "午後は電話が少ないです。",
        exampleVi: "Buổi chiều ít điện thoại."
      }
    },
    grammar: {
      "もう～ました": {
        structureJa: "もう＋［数］＋［動詞］ました。　例：もう三十人入力しました。",
        contrastJa: "もう三十人入力しました。／三十人だけ入力しました。",
        contrastVi: "Câu đầu cho cảm giác đã được nhiều. Câu sau cho cảm giác mới được ít.",
        pitfallVi:
          "Đừng nói 「もう終わりました」 cho đỡ ngại khi việc chưa xong. Hãy nói phần đã làm, rồi phần còn lại."
      },
      "まだ～ていません": {
        structureJa: "まだ＋終わって＋いません。　例：仕事はまだ終わっていません。",
        contrastJa: "まだ終わっていません。／まだ終わりません。",
        contrastVi: "Câu đầu nói trạng thái lúc này: chưa xong. Câu sau nghĩa là còn lâu mới xong.",
        pitfallVi:
          'Lỗi điển hình của người Việt là 「まだ終わりました」, dịch từ "vẫn chưa xong". Sau まだ với nghĩa "chưa" phải là phủ định.'
      }
    },
    productionTasks: [
      {
        promptJa:
          "先輩が「入力は終わりましたか」と聞きました。まだ三十人残っています。正直に答えてください。",
        promptVi: "Tiền bối hỏi đã nhập xong chưa. Bạn còn 30 người. Hãy trả lời thật.",
        modelJa: "すみません、まだ終わっていません。残りは三十人です。",
        modelVi: "Em xin lỗi, vẫn chưa xong ạ. Còn 30 người nữa."
      },
      {
        promptJa: "先輩が「いつごろ終わりそうですか」と聞きました。午後一時ごろです。",
        promptVi: "Tiền bối hỏi khoảng khi nào xong. Bạn nghĩ là khoảng 1 giờ chiều.",
        modelJa: "午後一時ごろ終わります。終わったら報告します。",
        modelVi: "Khoảng 1 giờ chiều sẽ xong ạ. Xong em sẽ báo anh."
      }
    ]
  },
  // A hundred envelopes: progress in numbers.
  "j5-w03-l04": {
    dialogue: [
      turn(
        senior,
        "ランさん、封筒の作業は進んでいますか。",
        "ランさん、ふうとうのさぎょうはすすんでいますか。",
        "Lan ơi, việc làm phong bì có tiến triển không?"
      ),
      turn(
        newHire,
        "はい。半分できました。",
        "はい。はんぶんできました。",
        "Vâng. Em làm được một nửa rồi ạ."
      ),
      turn(
        senior,
        "百枚の半分ですから、五十枚ですね。",
        "ひゃくまいのはんぶんですから、ごじゅうまいですね。",
        "Một nửa của 100 cái, vậy là 50 cái nhỉ."
      ),
      turn(
        newHire,
        "はい。もう五十枚、名前を入れました。",
        "はい。もうごじゅうまい、なまえをいれました。",
        "Vâng. Em đã điền tên được 50 cái ạ."
      ),
      turn(
        senior,
        "いいですね。残りもお願いします。",
        "いいですね。のこりもおねがいします。",
        "Tốt lắm. Phần còn lại cũng nhờ em nhé."
      ),
      turn(
        newHire,
        "はい。でも、切手はまだ貼っていません。",
        "はい。でも、きってはまだはっていません。",
        "Vâng. Nhưng em chưa dán tem ạ."
      ),
      turn(
        senior,
        "切手は午後でいいですよ。まず名前です。",
        "きってはごごでいいですよ。まずなまえです。",
        "Tem thì để chiều cũng được. Làm tên trước đã."
      ),
      turn(
        newHire,
        "わかりました。田中さん、これを見てください。",
        "わかりました。たなかさん、これをみてください。",
        "Em hiểu rồi. Anh Tanaka xem giúp em cái này ạ."
      ),
      turn(
        senior,
        "きれいですね。このやり方でいいですよ。",
        "きれいですね。このやりかたでいいですよ。",
        "Đẹp đấy. Làm theo cách này là được."
      ),
      turn(
        newHire,
        "ありがとうございます。残りの五十枚も同じやり方でします。",
        "ありがとうございます。のこりのごじゅうまいもおなじやりかたでします。",
        "Em cảm ơn anh. 50 cái còn lại em cũng làm như vậy ạ."
      )
    ],
    vocabulary: {
      作業: {
        collocationJa: "封筒の作業",
        collocationVi: "việc làm phong bì",
        exampleJa: "作業のやり方を教えてください。",
        exampleVi: "Hãy chỉ tôi cách làm."
      },
      入力: {
        collocationJa: "残りの入力",
        collocationVi: "phần nhập còn lại",
        exampleJa: "封筒の名前は、パソコンで入力しました。",
        exampleVi: "Tên trên phong bì tôi nhập bằng máy tính."
      },
      終わる: {
        collocationJa: "半分終わる",
        collocationVi: "xong một nửa",
        exampleJa: "五十枚終わりました。あと五十枚です。",
        exampleVi: "Đã xong 50 cái. Còn 50 cái nữa."
      },
      まだ: {
        collocationJa: "まだ五十枚ある",
        collocationVi: "vẫn còn 50 cái",
        exampleJa: "切手はまだ買っていません。",
        exampleVi: "Tôi vẫn chưa mua tem."
      },
      半分: {
        collocationJa: "半分できる",
        collocationVi: "làm được một nửa",
        exampleJa: "百枚の半分は五十枚です。",
        exampleVi: "Một nửa của 100 cái là 50 cái."
      },
      午後: {
        collocationJa: "午後にする",
        collocationVi: "làm vào buổi chiều",
        exampleJa: "午後、郵便局へ行きます。",
        exampleVi: "Buổi chiều tôi đi bưu điện."
      }
    },
    grammar: {
      "もう～ました": {
        structureJa: "もう＋半分＋［動詞］ました。　例：もう半分読みました。",
        contrastJa: "もう半分できました。／まだ半分です。",
        contrastVi: 'Cùng là một nửa: もう nghe tích cực "đã được", まだ nghe như "mới được".',
        pitfallVi:
          "「できました」 đã là quá khứ của 「できます」. Đừng nói 「半分できます」 khi muốn báo là đã làm được một nửa."
      },
      "まだ～ていません": {
        structureJa: "［物］は＋まだ＋［動詞て形］＋いません。　例：封筒はまだ出していません。",
        contrastJa: "切手はまだ貼っていません。／切手は貼りません。",
        contrastVi: "Câu đầu: chưa dán nhưng sẽ dán. Câu sau: quyết định không dán.",
        pitfallVi:
          "Khi so sánh hai phần việc, dùng は cho phần chưa làm: 「名前は入れました。切手はまだです。」 Dùng を cho cả hai sẽ mất ý so sánh."
      }
    },
    productionTasks: [
      {
        promptJa: "二百枚の封筒に名前を書きます。今、百枚終わりました。先輩に報告してください。",
        promptVi: "Bạn viết tên lên 200 phong bì và đã xong 100. Hãy báo tiến độ.",
        modelJa: "半分できました。残りは百枚です。",
        modelVi: "Em làm được một nửa rồi ạ. Còn 100 cái nữa."
      },
      {
        promptJa: "名前はもう書きました。切手はこれからです。二つとも言ってください。",
        promptVi: "Bạn đã viết tên, còn tem thì chưa dán. Hãy nói cả hai điều.",
        modelJa: "名前はもう書きました。でも、切手はまだ貼っていません。",
        modelVi: "Tên thì em viết rồi ạ. Nhưng tem thì em chưa dán."
      }
    ]
  },
  // Tanaka needs the table at four; Lan gives him a time.
  "j5-w03-l05": {
    dialogue: [
      turn(
        senior,
        "ランさん、売上の資料はいつできますか。",
        "ランさん、うりあげのしりょうはいつできますか。",
        "Lan ơi, khi nào thì xong tài liệu doanh số?"
      ),
      turn(
        newHire,
        "午後三時までに終わります。",
        "ごごさんじまでにおわります。",
        "Em sẽ xong trước 3 giờ chiều ạ."
      ),
      turn(
        senior,
        "三時ですね。四時の会議で使いますから、助かります。",
        "さんじですね。よじのかいぎでつかいますから、たすかります。",
        "3 giờ nhỉ. Anh cần dùng cho cuộc họp 4 giờ nên tốt quá."
      ),
      turn(
        newHire,
        "はい。入力はもう終わりました。",
        "はい。にゅうりょくはもうおわりました。",
        "Vâng. Phần nhập thì em đã xong rồi ạ."
      ),
      turn(
        senior,
        "では、何がまだですか。",
        "では、なにがまだですか。",
        "Vậy còn phần nào chưa xong?"
      ),
      turn(
        newHire,
        "グラフをまだ作っていません。半分は昼休みの前に作ります。",
        "グラフをまだつくっていません。はんぶんはひるやすみのまえにつくります。",
        "Em chưa làm biểu đồ ạ. Em sẽ làm một nửa trước giờ nghỉ trưa."
      ),
      turn(
        senior,
        "一人で大丈夫ですか。",
        "ひとりでだいじょうぶですか。",
        "Em làm một mình được không?"
      ),
      turn(
        newHire,
        "はい、大丈夫です。難しい時は、田中さんに聞きます。",
        "はい、だいじょうぶです。むずかしいときは、たなかさんにききます。",
        "Vâng, được ạ. Khi nào khó em sẽ hỏi anh."
      ),
      turn(
        senior,
        "わかりました。三時に確認します。",
        "わかりました。さんじにかくにんします。",
        "Được. 3 giờ anh sẽ kiểm tra."
      ),
      turn(
        newHire,
        "はい。三時までにメールで送ります。",
        "はい。さんじまでにメールでおくります。",
        "Vâng. Em sẽ gửi email trước 3 giờ ạ."
      )
    ],
    vocabulary: {
      作業: {
        collocationJa: "午後の作業",
        collocationVi: "công việc buổi chiều",
        exampleJa: "グラフの作業は一時間で終わります。",
        exampleVi: "Phần làm biểu đồ sẽ xong trong một tiếng."
      },
      入力: {
        collocationJa: "売上の入力",
        collocationVi: "việc nhập doanh số",
        exampleJa: "売上の数字を三時までに入力します。",
        exampleVi: "Tôi sẽ nhập số liệu doanh số trước 3 giờ."
      },
      終わる: {
        collocationJa: "三時までに終わる",
        collocationVi: "xong trước 3 giờ",
        exampleJa: "会議は五時に終わります。",
        exampleVi: "Cuộc họp kết thúc lúc 5 giờ."
      },
      まだ: {
        collocationJa: "グラフはまだ",
        collocationVi: "biểu đồ thì chưa",
        exampleJa: "表はできました。グラフはまだです。",
        exampleVi: "Bảng đã xong. Biểu đồ thì chưa."
      },
      半分: {
        collocationJa: "昼までに半分",
        collocationVi: "một nửa trước buổi trưa",
        exampleJa: "昼休みの前に、半分作りました。",
        exampleVi: "Trước giờ nghỉ trưa tôi đã làm được một nửa."
      },
      午後: {
        collocationJa: "午後三時まで",
        collocationVi: "đến 3 giờ chiều",
        exampleJa: "午後四時から会議です。",
        exampleVi: "Từ 4 giờ chiều có họp."
      }
    },
    grammar: {
      "もう～ました": {
        structureJa: "［A］は＋もう＋［動詞］ました。　例：表はもう作りました。",
        contrastJa: "もう送りました。／三時に送ります。",
        contrastVi: "Câu đầu: việc đã xong. Câu sau: kế hoạch sắp tới, nên dùng ます.",
        pitfallVi:
          'Trong tiếng Nhật, もう đứng trước động từ. Đừng đặt ở cuối câu theo kiểu tiếng Việt "gửi rồi": 「送りましたもう」 là sai.'
      },
      "まだ～ていません": {
        structureJa:
          "［A］はもう～ました。［B］はまだ～ていません。　例：表は作りました。グラフはまだ作っていません。",
        contrastJa: "三時までに終わります。／三時まで作業します。",
        contrastVi: "までに là hạn chót: xong trước 3 giờ. まで là làm liên tục đến 3 giờ.",
        pitfallVi:
          '"Đến 3 giờ" trong tiếng Việt có thể là cả hai nghĩa. Hứa hạn chót mà quên に (「三時まで終わります」) là sai.'
      }
    },
    productionTasks: [
      {
        promptJa:
          "先輩が「資料はいつできますか」と聞きました。二時までにできます。答えてください。",
        promptVi: "Tiền bối hỏi khi nào xong tài liệu. Bạn sẽ xong trước 2 giờ. Hãy trả lời.",
        modelJa: "午後二時までに終わります。できたら、メールで送ります。",
        modelVi: "Em sẽ xong trước 2 giờ chiều ạ. Xong em gửi qua email."
      },
      {
        promptJa:
          "入力は終わりました。グラフはまだです。三時までに全部できます。まとめて報告してください。",
        promptVi:
          "Phần nhập đã xong, biểu đồ thì chưa, trước 3 giờ sẽ xong hết. Hãy báo cáo gộp lại.",
        modelJa: "入力はもう終わりました。グラフはまだ作っていません。午後三時までに終わります。",
        modelVi: "Phần nhập đã xong rồi ạ. Biểu đồ thì em chưa làm. Em sẽ xong trước 3 giờ chiều."
      }
    ]
  },
  // Three jobs on one list: done, in progress, not started.
  "j5-w03-review": {
    dialogue: [
      turn(
        senior,
        "ランさん、昼休みの前に進捗を教えてください。",
        "ランさん、ひるやすみのまえにしんちょくをおしえてください。",
        "Lan ơi, trước giờ nghỉ trưa em cho anh biết tiến độ nhé."
      ),
      turn(
        newHire,
        "はい。作業は三つあります。まず、名前の入力は終わりました。",
        "はい。さぎょうはみっつあります。まず、なまえのにゅうりょくはおわりました。",
        "Vâng. Em có ba việc. Trước hết, phần nhập tên đã xong ạ."
      ),
      turn(
        senior,
        "早いですね。住所はどうですか。",
        "はやいですね。じゅうしょはどうですか。",
        "Nhanh nhỉ. Còn địa chỉ thì sao?"
      ),
      turn(
        newHire,
        "住所は半分できました。今、確認しています。",
        "じゅうしょははんぶんできました。いま、かくにんしています。",
        "Địa chỉ thì được một nửa ạ. Bây giờ em đang kiểm tra."
      ),
      turn(
        senior,
        "三つ目は、会議のメモですね。",
        "みっつめは、かいぎのメモですね。",
        "Việc thứ ba là bản ghi chép cuộc họp nhỉ."
      ),
      turn(
        newHire,
        "はい。メモはまだ終わっていません。",
        "はい。メモはまだおわっていません。",
        "Vâng. Bản ghi chép thì vẫn chưa xong ạ."
      ),
      turn(
        senior,
        "わかりました。いつまでにできますか。",
        "わかりました。いつまでにできますか。",
        "Anh hiểu rồi. Đến khi nào thì xong được?"
      ),
      turn(
        newHire,
        "住所もメモも、午後三時までに終わります。",
        "じゅうしょもメモも、ごごさんじまでにおわります。",
        "Cả địa chỉ và bản ghi chép, em sẽ xong trước 3 giờ chiều ạ."
      ),
      turn(
        senior,
        "いいですね。とてもわかりやすい報告です。",
        "いいですね。とてもわかりやすいほうこくです。",
        "Tốt lắm. Báo cáo rất dễ hiểu."
      ),
      turn(
        newHire,
        "ありがとうございます。三時にもう一度、報告します。",
        "ありがとうございます。さんじにもういちど、ほうこくします。",
        "Em cảm ơn anh. 3 giờ em sẽ báo lại một lần nữa ạ."
      )
    ],
    vocabulary: {
      作業: {
        collocationJa: "三つの作業",
        collocationVi: "ba công việc",
        exampleJa: "今日の作業は、入力とメモです。",
        exampleVi: "Công việc hôm nay là nhập dữ liệu và ghi chép."
      },
      入力: {
        collocationJa: "入力とチェック",
        collocationVi: "nhập và kiểm tra",
        exampleJa: "入力が終わったら、次はチェックです。",
        exampleVi: "Nhập xong thì tiếp theo là kiểm tra."
      },
      終わる: {
        collocationJa: "全部終わる",
        collocationVi: "xong tất cả",
        exampleJa: "三つの仕事が全部終わりました。",
        exampleVi: "Cả ba việc đã xong hết."
      },
      まだ: {
        collocationJa: "まだしていない",
        collocationVi: "vẫn chưa làm",
        exampleJa: "三つ目の仕事は、まだしていません。",
        exampleVi: "Việc thứ ba tôi vẫn chưa làm."
      },
      半分: {
        collocationJa: "仕事の半分",
        collocationVi: "một nửa công việc",
        exampleJa: "昼休みまでに半分終わります。",
        exampleVi: "Đến giờ nghỉ trưa sẽ xong một nửa."
      },
      午後: {
        collocationJa: "今日の午後",
        collocationVi: "chiều nay",
        exampleJa: "午後の最初に、もう一度話しましょう。",
        exampleVi: "Đầu giờ chiều chúng ta nói chuyện lại nhé."
      }
    },
    grammar: {
      "もう～ました": {
        structureJa: "質問：もう～ましたか。　はい、もう～ました。　例：もう昼ご飯を食べましたか。",
        contrastJa: "もう食べましたか。／食べましたか。",
        contrastVi:
          'Có もう là hỏi "đã… chưa". Không có もう chỉ hỏi "có ăn không" vào một lúc nào đó.',
        pitfallVi:
          'Người Việt hay dịch "chưa" cuối câu hỏi thành まだ: 「食べましたまだか」 là sai. Hỏi "đã… chưa" thì dùng もう～ましたか.'
      },
      "まだ～ていません": {
        structureJa:
          "質問：もう～ましたか。　いいえ、まだ～ていません。　例：いいえ、まだ食べていません。",
        contrastJa: "いいえ、まだです。／いいえ、まだ終わっていません。",
        contrastVi:
          "Hai câu cùng ý. まだです ngắn gọn; câu đủ động từ rõ hơn khi báo cáo công việc.",
        pitfallVi: "Trả lời cụt 「まだ。」 với tiền bối nghe cộc lốc. Ít nhất hãy nói 「まだです」."
      }
    },
    productionTasks: [
      {
        promptJa: "仕事は二つです。コピーは終わりました。入力は半分です。先輩に報告してください。",
        promptVi: "Bạn có hai việc: photo đã xong, nhập dữ liệu được một nửa. Hãy báo cáo.",
        modelJa: "コピーはもう終わりました。入力は半分できました。",
        modelVi: "Photo thì xong rồi ạ. Nhập dữ liệu thì em được một nửa."
      },
      {
        promptJa:
          "先輩が「入力はいつまでにできますか」と聞きました。時間を決めて、答えてください。",
        promptVi: "Tiền bối hỏi phần nhập khi nào xong. Hãy tự chọn giờ và trả lời.",
        modelJa: "午後四時までに終わります。終わったら、すぐ連絡します。",
        modelVi: "Em sẽ xong trước 4 giờ chiều ạ. Xong là em báo ngay."
      }
    ]
  },
  // Tanaka is about to go out and must know what will be ready when he is back.
  "j5-w03-checkpoint": {
    dialogue: [
      turn(
        senior,
        "ランさん、わたしは今から外出します。お客様のリストは、もうできましたか。",
        "ランさん、わたしはいまからがいしゅつします。おきゃくさまのリストは、もうできましたか。",
        "Lan ơi, bây giờ anh phải ra ngoài. Danh sách khách hàng xong chưa em?"
      ),
      turn(
        newHire,
        "すみません、まだ終わっていません。入力は半分できました。",
        "すみません、まだおわっていません。にゅうりょくははんぶんできました。",
        "Em xin lỗi, vẫn chưa xong ạ. Em nhập được một nửa rồi."
      ),
      turn(
        senior,
        "そうですか。五時にお客様に送ります。間に合いますか。",
        "そうですか。ごじにおきゃくさまにおくります。まにあいますか。",
        "Vậy à. 5 giờ anh phải gửi cho khách. Có kịp không?"
      ),
      turn(
        newHire,
        "はい。午後三時までに終わります。",
        "はい。ごごさんじまでにおわります。",
        "Kịp ạ. Em sẽ xong trước 3 giờ chiều."
      ),
      turn(
        senior,
        "チェックも入っていますか。",
        "チェックもはいっていますか。",
        "Đã tính cả kiểm tra chưa?"
      ),
      turn(
        newHire,
        "はい。二時までに入力します。それから確認します。",
        "はい。にじまでににゅうりょくします。それからかくにんします。",
        "Vâng. Em nhập xong trước 2 giờ, sau đó em kiểm tra ạ."
      ),
      turn(
        senior,
        "わかりました。三時に会社に戻ります。",
        "わかりました。さんじにかいしゃにもどります。",
        "Anh hiểu rồi. 3 giờ anh quay lại công ty."
      ),
      turn(
        newHire,
        "はい。作業が早く終わったら、電話で連絡します。",
        "はい。さぎょうがはやくおわったら、でんわでれんらくします。",
        "Vâng. Nếu xong sớm em sẽ gọi điện báo anh ạ."
      ),
      turn(
        senior,
        "お願いします。では、行ってきます。",
        "おねがいします。では、いってきます。",
        "Nhờ em nhé. Vậy anh đi đây."
      ),
      turn(newHire, "行ってらっしゃい。", "いってらっしゃい。", "Anh đi ạ.")
    ],
    vocabulary: {
      作業: {
        collocationJa: "作業を続ける",
        collocationVi: "tiếp tục công việc",
        exampleJa: "田中さんが戻るまで作業を続けます。",
        exampleVi: "Tôi tiếp tục công việc đến khi anh Tanaka quay lại."
      },
      入力: {
        collocationJa: "リストの入力",
        collocationVi: "việc nhập danh sách",
        exampleJa: "二時までに入力、三時までに確認です。",
        exampleVi: "Trước 2 giờ thì nhập, trước 3 giờ thì kiểm tra."
      },
      終わる: {
        collocationJa: "早く終わる",
        collocationVi: "xong sớm",
        exampleJa: "早く終わったら、連絡してください。",
        exampleVi: "Nếu xong sớm thì hãy báo tôi."
      },
      まだ: {
        collocationJa: "まだ外にいる",
        collocationVi: "vẫn đang ở ngoài",
        exampleJa: "田中さんはまだ会社に戻っていません。",
        exampleVi: "Anh Tanaka vẫn chưa quay lại công ty."
      },
      半分: {
        collocationJa: "残りの半分",
        collocationVi: "một nửa còn lại",
        exampleJa: "残りの半分は午後にします。",
        exampleVi: "Một nửa còn lại tôi làm vào buổi chiều."
      },
      午後: {
        collocationJa: "午後の外出",
        collocationVi: "việc ra ngoài buổi chiều",
        exampleJa: "午後五時にお客様へ送ります。",
        exampleVi: "5 giờ chiều tôi gửi cho khách."
      }
    },
    grammar: {
      "もう～ました": {
        structureJa: "［人］は＋もう＋［動詞］ました。　例：田中さんはもう出かけました。",
        contrastJa: "もう戻りました。／もうすぐ戻ります。",
        contrastVi: "もう戻りました: đã về rồi. もうすぐ戻ります: sắp về.",
        pitfallVi:
          'もう và もうすぐ rất dễ lẫn. Nghe もうすぐ thì việc chưa xảy ra, đừng hiểu thành "đã".'
      },
      "まだ～ていません": {
        structureJa:
          "まだ＋［動詞て形］＋いません。でも、［時間］までに～ます。　例：まだ送っていません。でも、五時までに送ります。",
        contrastJa: "まだ送っていません。／まだ送ってはいけません。",
        contrastVi: "Câu đầu: tôi chưa gửi. Câu sau: chưa được phép gửi.",
        pitfallVi:
          "Chỉ nói 「まだ終わっていません」 rồi im lặng sẽ làm tiền bối lo. Luôn thêm thời điểm sẽ xong."
      }
    },
    productionTasks: [
      {
        promptJa:
          "先輩はもうすぐ外出します。リストは半分です。三時までにできます。短く報告してください。",
        promptVi:
          "Tiền bối sắp ra ngoài. Danh sách mới xong một nửa, trước 3 giờ sẽ xong. Hãy báo ngắn gọn.",
        modelJa: "リストは半分できました。まだ確認していません。三時までに終わります。",
        modelVi: "Danh sách em làm được một nửa ạ. Em chưa kiểm tra. Em sẽ xong trước 3 giờ."
      },
      {
        promptJa: "二時半に全部終わりました。先輩に電話で報告してください。",
        promptVi: "2 giờ rưỡi bạn đã xong hết. Hãy gọi điện báo cho tiền bối.",
        modelJa: "田中さん、お疲れ様です。リストの入力と確認は、もう終わりました。",
        modelVi: "Anh Tanaka ơi, em Lan đây ạ. Em nhập và kiểm tra danh sách xong hết rồi ạ."
      }
    ]
  }
};
