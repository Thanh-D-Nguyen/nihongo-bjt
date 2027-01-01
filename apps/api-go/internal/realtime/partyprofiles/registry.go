// Package partyprofiles maintains the process-local party opponent roster.
package partyprofiles

import (
	"sort"
	"sync"
	"time"
)

// Profile exposes only leaderboard fields. Accuracy is a percentage.
type Profile struct {
	ID                                     string `json:"id"`
	DisplayName                            string `json:"displayName"`
	AvatarID                               int    `json:"avatarId"`
	Level                                  string `json:"level"`
	Rating                                 int    `json:"rating"`
	Matches                                int    `json:"matches"`
	Wins                                   int    `json:"wins"`
	IsBot                                  bool   `json:"isBot"`
	Accuracy, ReactionMinMs, ReactionMaxMs int    `json:"-"`
	style                                  string
}

var profileMu sync.RWMutex
var partyProfiles = []Profile{
	{ID: "bot-01", DisplayName: "Minh Anh", AvatarID: 0, Level: "N5", Rating: 943, Matches: 28, Wins: 5, IsBot: true, Accuracy: 49, ReactionMinMs: 1800, ReactionMaxMs: 3000, style: "steady"},
	{ID: "bot-02", DisplayName: "Hải Đăng", AvatarID: 1, Level: "N5", Rating: 1000, Matches: 76, Wins: 15, IsBot: true, Accuracy: 46, ReactionMinMs: 1094, ReactionMaxMs: 2365, style: "fast"},
	{ID: "bot-03", DisplayName: "Thu Hà", AvatarID: 2, Level: "N5", Rating: 1026, Matches: 51, Wins: 11, IsBot: true, Accuracy: 50, ReactionMinMs: 1488, ReactionMaxMs: 2830, style: "streaky"},
	{ID: "bot-04", DisplayName: "Quốc Bảo", AvatarID: 3, Level: "N5", Rating: 1083, Matches: 99, Wins: 22, IsBot: true, Accuracy: 56, ReactionMinMs: 2632, ReactionMaxMs: 4045, style: "cautious"},
	{ID: "bot-05", DisplayName: "Ngọc Lan", AvatarID: 4, Level: "N5", Rating: 1109, Matches: 74, Wins: 17, IsBot: true, Accuracy: 50, ReactionMinMs: 1926, ReactionMaxMs: 3410, style: "comeback"},
	{ID: "bot-06", DisplayName: "Hoài Nam", AvatarID: 5, Level: "N5", Rating: 1135, Matches: 122, Wins: 30, IsBot: true, Accuracy: 50, ReactionMinMs: 1770, ReactionMaxMs: 3325, style: "steady"},
	{ID: "bot-07", DisplayName: "Thanh Trúc", AvatarID: 6, Level: "N4", Rating: 1192, Matches: 97, Wins: 25, IsBot: true, Accuracy: 55, ReactionMinMs: 1064, ReactionMaxMs: 2690, style: "fast"},
	{ID: "bot-08", DisplayName: "Nhật Minh", AvatarID: 7, Level: "N4", Rating: 1218, Matches: 145, Wins: 39, IsBot: true, Accuracy: 59, ReactionMinMs: 1458, ReactionMaxMs: 3155, style: "streaky"},
	{ID: "bot-09", DisplayName: "Bảo Ngân", AvatarID: 8, Level: "N4", Rating: 1275, Matches: 120, Wins: 33, IsBot: true, Accuracy: 61, ReactionMinMs: 2602, ReactionMaxMs: 4370, style: "cautious"},
	{ID: "bot-10", DisplayName: "Đức Huy", AvatarID: 9, Level: "N4", Rating: 1301, Matches: 95, Wins: 27, IsBot: true, Accuracy: 59, ReactionMinMs: 1896, ReactionMaxMs: 3735, style: "comeback"},
	{ID: "bot-11", DisplayName: "Hồng Nhung", AvatarID: 10, Level: "N4", Rating: 1327, Matches: 143, Wins: 42, IsBot: true, Accuracy: 59, ReactionMinMs: 1740, ReactionMaxMs: 3000, style: "steady"},
	{ID: "bot-12", DisplayName: "Gia Khánh", AvatarID: 11, Level: "N4", Rating: 1384, Matches: 118, Wins: 36, IsBot: true, Accuracy: 56, ReactionMinMs: 1034, ReactionMaxMs: 2365, style: "fast"},
	{ID: "bot-13", DisplayName: "Mai Chi", AvatarID: 12, Level: "N3", Rating: 1410, Matches: 166, Wins: 53, IsBot: true, Accuracy: 64, ReactionMinMs: 1428, ReactionMaxMs: 2830, style: "streaky"},
	{ID: "bot-14", DisplayName: "Tuấn Kiệt", AvatarID: 13, Level: "N3", Rating: 1467, Matches: 141, Wins: 46, IsBot: true, Accuracy: 70, ReactionMinMs: 2572, ReactionMaxMs: 4045, style: "cautious"},
	{ID: "bot-15", DisplayName: "Phương Linh", AvatarID: 14, Level: "N3", Rating: 1493, Matches: 189, Wins: 64, IsBot: true, Accuracy: 68, ReactionMinMs: 1866, ReactionMaxMs: 3410, style: "comeback"},
	{ID: "bot-16", DisplayName: "Hữu Phúc", AvatarID: 15, Level: "N3", Rating: 1519, Matches: 164, Wins: 57, IsBot: true, Accuracy: 68, ReactionMinMs: 1710, ReactionMaxMs: 3325, style: "steady"},
	{ID: "bot-17", DisplayName: "Thảo Vy", AvatarID: 16, Level: "N3", Rating: 1576, Matches: 212, Wins: 76, IsBot: true, Accuracy: 61, ReactionMinMs: 1004, ReactionMaxMs: 2690, style: "fast"},
	{ID: "bot-18", DisplayName: "Quang Vinh", AvatarID: 17, Level: "N3", Rating: 1602, Matches: 187, Wins: 69, IsBot: true, Accuracy: 65, ReactionMinMs: 1398, ReactionMaxMs: 3155, style: "streaky"},
	{ID: "bot-19", DisplayName: "Khánh An", AvatarID: 18, Level: "N2", Rating: 1628, Matches: 162, Wins: 61, IsBot: true, Accuracy: 79, ReactionMinMs: 2542, ReactionMaxMs: 4370, style: "cautious"},
	{ID: "bot-20", DisplayName: "Xuân Sơn", AvatarID: 19, Level: "N2", Rating: 1685, Matches: 210, Wins: 81, IsBot: true, Accuracy: 77, ReactionMinMs: 1836, ReactionMaxMs: 3085, style: "comeback"},
	{ID: "bot-21", DisplayName: "Diệu My", AvatarID: 20, Level: "N2", Rating: 1711, Matches: 185, Wins: 74, IsBot: true, Accuracy: 73, ReactionMinMs: 1680, ReactionMaxMs: 3000, style: "steady"},
	{ID: "bot-22", DisplayName: "Thành Đạt", AvatarID: 21, Level: "N2", Rating: 1768, Matches: 233, Wins: 95, IsBot: true, Accuracy: 70, ReactionMinMs: 974, ReactionMaxMs: 2365, style: "fast"},
	{ID: "bot-23", DisplayName: "Bích Ngọc", AvatarID: 22, Level: "N2", Rating: 1794, Matches: 208, Wins: 87, IsBot: true, Accuracy: 74, ReactionMinMs: 1368, ReactionMaxMs: 2830, style: "streaky"},
	{ID: "bot-24", DisplayName: "Trung Hiếu", AvatarID: 23, Level: "N2", Rating: 1820, Matches: 256, Wins: 110, IsBot: true, Accuracy: 80, ReactionMinMs: 2512, ReactionMaxMs: 4045, style: "cautious"},
	{ID: "bot-25", DisplayName: "Yến Nhi", AvatarID: 24, Level: "N1", Rating: 1877, Matches: 231, Wins: 101, IsBot: true, Accuracy: 82, ReactionMinMs: 1806, ReactionMaxMs: 3410, style: "comeback"},
	{ID: "bot-26", DisplayName: "Duy Khang", AvatarID: 25, Level: "N1", Rating: 1903, Matches: 206, Wins: 92, IsBot: true, Accuracy: 82, ReactionMinMs: 1650, ReactionMaxMs: 3325, style: "steady"},
	{ID: "bot-27", DisplayName: "Tú Uyên", AvatarID: 26, Level: "N1", Rating: 1960, Matches: 254, Wins: 116, IsBot: true, Accuracy: 79, ReactionMinMs: 944, ReactionMaxMs: 2690, style: "fast"},
	{ID: "bot-28", DisplayName: "Anh Khoa", AvatarID: 27, Level: "N1", Rating: 1986, Matches: 229, Wins: 107, IsBot: true, Accuracy: 83, ReactionMinMs: 1338, ReactionMaxMs: 3155, style: "streaky"},
	{ID: "bot-29", DisplayName: "Hà My", AvatarID: 28, Level: "N1", Rating: 2012, Matches: 277, Wins: 132, IsBot: true, Accuracy: 85, ReactionMinMs: 2482, ReactionMaxMs: 3720, style: "cautious"},
	{ID: "bot-30", DisplayName: "Thiên Ân", AvatarID: 29, Level: "N1", Rating: 2069, Matches: 252, Wins: 123, IsBot: true, Accuracy: 83, ReactionMinMs: 1776, ReactionMaxMs: 3085, style: "comeback"},
}

func Snapshot() []Profile {
	profileMu.RLock()
	defer profileMu.RUnlock()
	// Preserve the raw sum internally so restore and live results commute.
	ps := append([]Profile(nil), partyProfiles...)
	for i := range ps {
		ps[i].Rating = visibleRating(ps[i].Rating)
	}
	return ps
}

func visibleRating(r int) int { return min(2100, max(900, r)) }

// Leaderboard returns a detached snapshot of process-local standings.
func Leaderboard() []Profile {
	ps := Snapshot()
	sort.SliceStable(ps, func(i, j int) bool { return ps[i].Rating > ps[j].Rating })
	return ps
}

// Online selects six consecutive profiles, rotating once per minute.
func Online(now time.Time) []Profile {
	ps := Snapshot()
	start := int(now.Unix() / 60 % int64(len(ps)))
	users := make([]Profile, 6)
	for i := range users {
		users[i] = ps[(start+i+len(ps))%len(ps)]
	}
	return users
}

// Each room has up to four distinct bots. Live and historical results can overlap.
var recorded = make(map[struct{ room, bot string }]bool)

// Record applies the result for a one-based finishing rank.
func Record(room, id string, rank int) int {
	profileMu.Lock()
	defer profileMu.Unlock()
	for j := range partyProfiles {
		p := &partyProfiles[j]
		if p.ID != id {
			continue
		}
		key := struct{ room, bot string }{room, id}
		if rank < 1 || rank > 4 || recorded[key] {
			return visibleRating(p.Rating)
		}
		recorded[key] = true
		p.Matches++
		if rank == 1 {
			p.Wins++
		}
		p.Rating += []int{12, 4, -4, -12}[rank-1]
		return visibleRating(p.Rating)
	}
	return 0
}
