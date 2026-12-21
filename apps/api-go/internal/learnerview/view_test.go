package learnerview

import (
	"strings"
	"testing"
)

// Prompts 240, 502 and 515 are verbatim from export-v2; p440 reproduces its nested-quote shape.
const (
	p240 = "取締役会で議長が「本件に関しまして、反対のご意見がなければ、原案通り承認とさせていただきます」と述べています。出席者が静かに頷いています。"
	p502 = "課長と社員が話しています。課長：「来週の大阪出張、2泊3日で行ってくれ。月曜に支社でミーティング、火曜にA社訪問、水曜は報告書を書いて戻ってきて」社員：「承知しました。ホテルの予約はどうしましょう」課長：「総務に頼んで」。社員が総務に頼むことは？"
	p515 = "売上グラフを見ながら説明を聞いています。「第1四半期は横ばいでしたが、第2四半期から上昇トレンドに入り、第3四半期で過去最高を記録しました。第4四半期は若干下降しています」。最も売上が高かった時期は？"
	p440 = "取引先から「貴社との基本契約について、来期より支払条件を「月末締め翌月末払い」から「月末締め翌々月末払い」に変更したい」と連絡がありました。"
)

func TestBJTR2_F2PreAnswerMasksSpeech(t *testing.T) {
	for _, tc := range []struct {
		section, in, want string
		leaks             []string
	}{
		{"LC_SCENE", p240, "取締役会で議長が「…」と述べています。出席者が静かに頷いています。", []string{"原案通り承認"}},
		{"LC_INTEGRATED", p502, "課長と社員が話しています。課長：「…」社員：「…」課長：「…」。社員が総務に頼むことは？", []string{"総務に頼んで", "ホテルの予約"}},
		{"LR_DOCUMENT", p515, "売上グラフを見ながら説明を聞いています。「…」。最も売上が高かった時期は？", []string{"過去最高", "第3四半期"}},
		{"LR_INTEGRATED", p440, "取引先から「…」と連絡がありました。", []string{"翌々月末払い"}},
	} {
		got := PreAnswer(tc.section, true, tc.in)
		if got != tc.want {
			t.Errorf("%s: got %q, want %q", tc.section, got, tc.want)
		}
		for _, leak := range tc.leaks {
			if strings.Contains(got, leak) {
				t.Errorf("%s: pre-answer text leaks %q", tc.section, leak)
			}
		}
	}
}

func TestBJTR2_F2PreAnswerKeepsTextWithoutPlayableAudio(t *testing.T) {
	// Reading sections and questions whose recording is unavailable keep their only source of the content.
	for _, tc := range []struct {
		section string
		audio   bool
	}{{"RC_EXPRESSION", true}, {"LC_SCENE", false}, {"", true}} {
		if got := PreAnswer(tc.section, tc.audio, p240); got != p240 {
			t.Errorf("%s audio=%v: got %q", tc.section, tc.audio, got)
		}
	}
	if got := PreAnswer("LC_SCENE", true, "「未完の引用"); got != "「…" {
		t.Errorf("unterminated quote: got %q", got)
	}
}

func TestBJTR2_F1PositionalOptionKey(t *testing.T) {
	for i, want := range []string{"A", "B", "C", "D", "E"} {
		if got := OptionKey(i); got != want {
			t.Errorf("OptionKey(%d) = %q, want %q", i, got, want)
		}
	}
	if OptionKey(-1) != "" || OptionKey(26) != "" {
		t.Error("out-of-range positions must not produce a key")
	}
}

func TestBJTR3_Explanation(t *testing.T) {
	for in, want := range map[string]string{
		"phòng A đã được đặt. Đáp án là C室 (lựa chọn B).":                           "phòng A đã được đặt. Đáp án là C室.",
		"Đáp án A nhắc lại. B, C và D lần lượt nói về":                              "Đáp án D nhắc lại. C, B và A lần lượt nói về",
		"công ty A lúc 10:00 (C). A họp sáng":                                       "công ty A lúc 10:00 (B). D họp sáng",
		"phòng họp C cùng tầng 5, nên đáp án là (A). B là phòng cũ":                 "phòng họp C cùng tầng 5, nên đáp án là (D). C là phòng cũ",
		"A dưới 100 vạn và hoàn thành trong 2 tháng; B quá chậm, C vượt ngân sách.": "A dưới 100 vạn và hoàn thành trong 2 tháng; B quá chậm, C vượt ngân sách.",
	} {
		if got := Explanation(in, []string{"D", "C", "B", "A"}); got != want {
			t.Errorf("Explanation(%q) = %q, want %q", in, got, want)
		}
	}
}

func TestBJTR4_StandaloneExplanationLabels(t *testing.T) {
	for _, tc := range []struct {
		order, text, want string
	}{
		{"DCBA", "Cà, Bảy, Cấp, Có, Bây, Cửa, Bình (B). A sai.", "Cà, Bảy, Cấp, Có, Bây, Cửa, Bình (C). D sai."},
		{"DCBA", "C\u0300a, B\u0309ay, C室, 株A, ÁB, B２, A_1 (D). A/B.", "C\u0300a, B\u0309ay, C室, 株A, ÁB, B２, A_1 (A). D/C."},
		{"DCBA", "Đáp án Cà ri. A và B là tên phòng.", "Đáp án Cà ri. A và B là tên phòng."},
		{"CBAD", "Đáp án là C室 (lựa chọn B).", "Đáp án là C室."},                                                                                              // 31
		{"DBCA", "Đáp án là C室 (lựa chọn B).", "Đáp án là C室."},                                                                                              // 111
		{"ACDB", "Đáp án A nhắc lại đúng nội dung câu hỏi; B, C và D lần lượt nói về", "Đáp án A nhắc lại đúng nội dung câu hỏi; D, B và C lần lượt nói về"}, // 650
	} {
		if got := Explanation(tc.text, strings.Split(tc.order, "")); got != tc.want {
			t.Errorf("Explanation(%q, %s) = %q, want %q", tc.text, tc.order, got, tc.want)
		}
	}
}
