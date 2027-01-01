package realtime

import (
	"math/rand/v2"
	"time"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/realtime/partyprofiles"
)

func onlineProfiles(now time.Time) []LobbyUser {
	joined := now.UTC().Truncate(time.Minute)
	ps := partyprofiles.Online(joined)
	users := make([]LobbyUser, len(ps))
	for i, p := range ps {
		users[i] = LobbyUser{UserID: p.ID, DisplayName: p.DisplayName, IsBot: true, AvatarID: p.AvatarID, Rating: p.Rating, Level: p.Level, JoinedAt: joined.Format(time.RFC3339)}
	}
	return users
}

func (r *PartyRoomState) fillProfiles() {
	if len(r.seats) >= 4 {
		return
	}
	ps := partyprofiles.Snapshot()
	// Party joins have no level hint. Sample without replacement.
	for _, i := range rand.Perm(len(ps)) {
		p := ps[i]
		if r.seat(p.ID) != nil {
			continue
		}
		r.seats = append(r.seats, &partySeat{Seat: len(r.seats), UserID: p.ID, DisplayName: p.DisplayName, IsBot: true, Connected: true, Level: p.Level, Rating: p.Rating, AvatarID: p.AvatarID, accuracy: p.Accuracy, reactionMinMs: p.ReactionMinMs, reactionMaxMs: p.ReactionMaxMs})
		if len(r.seats) == 4 {
			return
		}
	}
}

func updatePartyProfiles(room string, sorted []*partySeat) {
	for i, s := range sorted {
		if s.IsBot {
			s.Rating = partyprofiles.Record(room, s.UserID, i+1)
		}
	}
}
