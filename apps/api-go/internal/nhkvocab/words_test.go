package nhkvocab

import "testing"

func TestLemmaCandidates(t *testing.T) {
	for _, tc := range []struct{ kanji, okurigana, want string }{
		{"決", "まりました", "決まる"},
		{"食", "べました", "食べる"},
		{"開", "いた", "開く"},
		{"飲", "みます", "飲む"},
		{"下", "がりました", "下がる"},
		{"高", "かった", "高い"},
		{"見", "ました", "見る"},
		{"読", "んだ", "読む"},
	} {
		found := false
		for _, c := range LemmaCandidates(tc.kanji, tc.okurigana) {
			if c == tc.want {
				found = true
				break
			}
		}
		if !found {
			t.Errorf("LemmaCandidates(%q, %q)=%v, want it to include %q", tc.kanji, tc.okurigana, LemmaCandidates(tc.kanji, tc.okurigana), tc.want)
		}
	}
}

func TestMonthWord(t *testing.T) {
	for _, o := range Occurrences("４月と12月、月が出た") {
		word, reading, meaning, ok := MonthWord(o)
		switch o.Digits {
		case "4":
			if !ok || word != "4月" || reading != "しがつ" || meaning != "tháng 4" {
				t.Errorf("4月 → %q %q %q %v", word, reading, meaning, ok)
			}
		case "12":
			if !ok || word != "12月" || reading != "じゅうにがつ" {
				t.Errorf("12月 → %q %q %v", word, reading, ok)
			}
		default:
			if ok {
				t.Errorf("月 with no number must stay 月, got %q", word)
			}
		}
	}
}

func TestNeedsRebuild(t *testing.T) {
	body := "4月から値段が決まりました。店でお茶を飲みます。"
	meaning := func(s string) *string { return &s }
	for _, tc := range []struct {
		name    string
		entries []Entry
		want    bool
	}{
		{"lone kanji of a verb", []Entry{{Word: "決", Meaning: meaning("lá phiếu")}}, true},
		{"month as moon", []Entry{{Word: "月", Meaning: meaning("mặt trăng")}}, true},
		{"row without meaning", []Entry{{Word: "値段"}}, true},
		{"row with a blank meaning", []Entry{{Word: "値段", Meaning: meaning(" ")}}, true},
		{"noun before a particle", []Entry{{Word: "店", Meaning: meaning("cửa hàng")}}, false},
		{"dictionary forms", []Entry{{Word: "決まる", Meaning: meaning("được quyết định")}, {Word: "4月", Meaning: meaning("tháng 4")}}, false},
		{"empty list", nil, false},
	} {
		if got := NeedsRebuild(tc.entries, body); got != tc.want {
			t.Errorf("%s: NeedsRebuild=%v want %v", tc.name, got, tc.want)
		}
	}
}
