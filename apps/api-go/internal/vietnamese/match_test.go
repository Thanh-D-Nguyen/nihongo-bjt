package vietnamese

import (
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/search"
)

func TestRankExactMatches(t *testing.T) {
	desc := func(s string) *string { return &s }
	docs := []search.SearchResult{
		{ID: "example", Kind: "example", Title: "英国議会", Description: desc("họp nghị viện Anh")},
		{ID: "box", Kind: "lexeme", Title: "匣", Description: desc("hộp")},
		{ID: "fit", Kind: "lexeme", Title: "合法化", Description: desc("hợp pháp hóa")},
		{ID: "later", Kind: "lexeme", Title: "集まり", Description: desc("sự tụ tập; cuộc họp mặt")},
		{ID: "meeting", Kind: "lexeme", Title: "会議", Description: desc("cuộc họp; hội nghị")},
		{ID: "exact", Kind: "lexeme", Title: "会合", Description: desc("Họp")},
		{ID: "chop", Kind: "lexeme", Title: "x", Description: desc("chọp")},
	}
	got := RankExactMatches("họp", docs)
	ids := make([]string, 0, len(got))
	for _, r := range got {
		ids = append(ids, r.ID)
	}
	want := []string{"exact", "meeting", "example", "later"}
	if len(ids) != len(want) {
		t.Fatalf("ids=%v want %v", ids, want)
	}
	for i := range want {
		if ids[i] != want[i] {
			t.Fatalf("ids=%v want %v", ids, want)
		}
	}
}

func TestHasToneMarks(t *testing.T) {
	for q, want := range map[string]bool{"họp": true, "đi": true, "Hộp": true, "hop": false, "meeting": false, "会議": false, "食べる": false, "かいぎ": false, "べ": false, "cafe": false} {
		if got := HasToneMarks(q); got != want {
			t.Errorf("HasToneMarks(%q)=%v want %v", q, got, want)
		}
	}
}
