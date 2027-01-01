package partyprofiles

import (
	"fmt"
	"strings"
	"testing"
	"time"
)

func TestPartyProfiles(t *testing.T) {
	ps := Leaderboard()
	if len(ps) != 30 {
		t.Fatal(len(ps))
	}
	names, avatars := map[string]bool{}, map[int]bool{}
	byID := map[string]Profile{}
	for i, p := range ps {
		if p.ID != fmt.Sprintf("bot-%02d", p.AvatarID+1) || !p.IsBot || p.DisplayName == "" || names[p.DisplayName] || avatars[p.AvatarID] || p.AvatarID < 0 || p.AvatarID >= 30 || p.Rating < 900 || p.Rating > 2100 || i > 0 && ps[i-1].Rating < p.Rating || p.Wins < 0 || p.Wins > p.Matches || p.Accuracy < 45 || p.Accuracy > 88 || p.ReactionMinMs < 900 || p.ReactionMaxMs > 4500 || p.ReactionMinMs > p.ReactionMaxMs || len(p.Level) != 2 || !strings.Contains("N1 N2 N3 N4 N5", p.Level) || !strings.Contains("steady fast streaky cautious comeback", p.style) {
			t.Fatalf("invalid profile %+v", p)
		}
		names[p.DisplayName], avatars[p.AvatarID], byID[p.ID] = true, true, p
	}
	a, b := Online(time.Unix(0, 0)), Online(time.Unix(60, 0))
	if len(a) == 0 || len(a) >= 30 || a[0].ID == b[0].ID || !a[0].IsBot || a[0].Rating != byID[a[0].ID].Rating {
		t.Fatal(a, b)
	}

	p := ps[10]
	rating := Record(t.Name(), p.ID, 1)
	Record(t.Name(), p.ID, 1)
	Record("invalid", p.ID, 0)
	Record("invalid", p.ID, 5)
	for _, q := range Leaderboard() {
		if q.ID == p.ID {
			if q.Matches != p.Matches+1 || q.Wins != p.Wins+1 || q.Rating != rating || rating != p.Rating+12 {
				t.Fatal(q)
			}
			return
		}
	}
	t.Fatal("missing winner")
}

func TestPartyRatingOrder(t *testing.T) {
	original := partyProfiles[0]
	defer func() { partyProfiles[0] = original }()
	for _, start := range []int{2099, 901} {
		for _, first := range []int{1, 4} {
			partyProfiles[0] = original
			partyProfiles[0].Rating = start
			for _, rank := range []int{first, 5 - first} {
				room := fmt.Sprintf("boundary-%d-%d-%d", start, first, rank)
				defer delete(recorded, struct{ room, bot string }{room, original.ID})
				got := Record(room, original.ID, rank)
				if got < 900 || got > 2100 || Snapshot()[0].Rating != got {
					t.Fatal(got)
				}
			}
			p := Snapshot()[0]
			if p.Rating != start || p.Matches != original.Matches+2 || p.Wins != original.Wins+1 {
				t.Errorf("rating order changed result at %d: %+v", start, p)
			}
		}
	}
}
