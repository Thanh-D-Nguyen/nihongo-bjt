package realtime

import (
	"context"
	"encoding/json"
	"fmt"
	"strings"
	"testing"
	"time"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/realtime/partyprofiles"
)

type partyRecorder struct {
	*fakeBattleStore
	saved chan json.RawMessage
}

func (s partyRecorder) SaveParty(_ context.Context, _ string, b json.RawMessage) error {
	s.saved <- b
	return nil
}

type partyTimer struct {
	at  time.Time
	run func()
}
type partyFixture struct {
	h       *BattleHandler
	now     time.Time
	timers  []partyTimer
	players []*Conn
	room    *PartyRoomState
	saved   chan json.RawMessage
}

func (f *partyFixture) advance(ms int) {
	end := f.now.Add(time.Duration(ms) * time.Millisecond)
	for {
		next := -1
		for i, timer := range f.timers {
			if !timer.at.After(end) && (next < 0 || timer.at.Before(f.timers[next].at)) {
				next = i
			}
		}
		if next < 0 {
			f.now = end
			return
		}
		timer := f.timers[next]
		f.timers = append(f.timers[:next], f.timers[next+1:]...)
		f.now = timer.at
		timer.run()
	}
}
func newParty(t *testing.T, n int) *partyFixture {
	h := NewBattleHandler(NewHub(), nil)
	f := &partyFixture{h: h, now: time.Unix(100, 0), saved: make(chan json.RawMessage, 1)}
	h.SetStore(partyRecorder{newFakeBattleStore(), f.saved})
	h.partyNow = func() time.Time { return f.now }
	h.partyAfter = func(d time.Duration, run func()) *time.Timer {
		f.timers = append(f.timers, partyTimer{f.now.Add(d), run})
		return nil
	}
	for i := 0; i < n; i++ {
		id := fmt.Sprint(i)
		c := &Conn{ID: id, UserID: id, Send: make(chan []byte, 160)}
		f.players = append(f.players, c)
		h.HandleMessage(c, &Message{Event: "battle:party_join", Data: json.RawMessage("{}")})
	}
	f.room = h.parties["0"]
	if f.room == nil {
		t.Fatal("no party")
	}
	return f
}
func (f *partyFixture) answer(c *Conn, n, opt int, id string) {
	data := fmt.Sprintf(`{"roomId":%q,"round":%d,"optionIndex":%d,"clientAnswerId":%q}`, f.room.id, n, opt, id)
	f.h.HandleMessage(c, &Message{Event: "battle:party_answer", Data: json.RawMessage(data)})
}
func partyEvent(t *testing.T, c *Conn, name string) json.RawMessage {
	t.Helper()
	for len(c.Send) > 0 {
		m, err := Decode(<-c.Send)
		if err != nil {
			t.Fatal(err)
		}
		if m.Event == "battle:party_"+name {
			return m.Data
		}
	}
	t.Fatalf("missing %s", name)
	return nil
}

func TestPartyBotFillAndPersistence(t *testing.T) {
	f := newParty(t, 1)
	r, c := f.room, f.players[0]
	f.advance(9999)
	if len(r.seats) != 1 {
		t.Fatal("early fill")
	}
	f.advance(1)
	if len(r.seats) != 4 || r.round != 1 {
		t.Fatal("queue deadline")
	}
	for _, s := range r.seats[1:] {
		if !s.IsBot || strings.HasPrefix(s.DisplayName, "Bot • ") || s.accuracy < 45 || s.accuracy > 88 {
			t.Fatalf("expected party profile %+v", s)
		}
	}
	q := partyEvent(t, c, "question")
	if strings.Contains(string(q), "correct") || strings.Contains(string(q), "answer") {
		t.Fatal(string(q))
	}
	f.advance(500)
	f.answer(c, 1, r.cards[0].correct, "first")
	a := partyEvent(t, c, "answered")
	var fields map[string]any
	if json.Unmarshal(a, &fields) != nil || len(fields) != 3 || fields["userId"] != "0" || fields["roomId"] != r.id || fields["round"] != float64(1) {
		t.Fatal(string(a))
	}
	f.advance(899)
	for _, s := range r.seats[1:] {
		if s.option != nil {
			t.Fatal("early bot")
		}
	}
	f.advance(3601)
	var result struct {
		Round   int
		Results []struct {
			ElapsedMs *int
			Score     int
		}
	}
	if err := json.Unmarshal(partyEvent(t, c, "round_result"), &result); err != nil {
		t.Fatal(err)
	}
	if result.Round != 1 || len(result.Results) != 4 || result.Results[0].Score != 150 {
		t.Fatal("early settlement missing")
	}
	for _, bot := range result.Results[1:] {
		if bot.ElapsedMs == nil || *bot.ElapsedMs < 900 || *bot.ElapsedMs > 4500 {
			t.Fatal("bot delay")
		}
	}
	f.advance(80000)
	if r.round != 8 || r.phase != "finished" || len(f.h.parties) != 0 {
		t.Fatal("finish")
	}
	if strings.Contains(string(partyEvent(t, c, "finished")), "suspicious") {
		t.Fatal("private flag in standings")
	}
	select {
	case data := <-f.saved:
		var rows []struct {
			UserID      string
			Score, Rank int
			Suspicious  bool
		}
		if json.Unmarshal(data, &rows) != nil || len(rows) != 4 {
			t.Fatal(string(data))
		}
		found := false
		for i, row := range rows {
			if row.Rank != i+1 || i > 0 && rows[i-1].Score < row.Score {
				t.Fatal("ranking")
			}
			if row.UserID == "0" && row.Suspicious && row.Score == 150 {
				found = true
			}
		}
		if !found {
			t.Fatal(string(data))
		}
	case <-time.After(time.Second):
		t.Fatal("missing persistence")
	}
}

func TestPartyValidationAndTimeout(t *testing.T) {
	f := newParty(t, 4)
	r, c := f.room, f.players[0]
	if r.round != 1 {
		t.Fatal("four humans should start immediately")
	}
	f.answer(c, 1, 0, "early")
	f.advance(1100)
	f.answer(c, 2, 0, "wrong")
	f.answer(c, 1, -1, "negative")
	f.answer(c, 1, 4, "high")
	f.answer(c, 1, 0, "")
	f.answer(&Conn{UserID: "outsider"}, 1, 0, "other")
	f.answer(&Conn{UserID: c.UserID}, 1, 0, "stale")
	if r.seats[0].option != nil {
		t.Fatal("invalid accepted")
	}
	correct := r.cards[0].correct
	f.answer(c, 1, correct, "once")
	f.answer(c, 1, (correct+1)%4, "twice")
	f.advance(6399)
	if r.question == nil {
		t.Fatal("early timeout")
	}
	f.advance(1)
	if r.question != nil || r.seats[0].Score != 146 || r.seats[0].suspicious {
		t.Fatal("timeout scoring")
	}
	if !strings.Contains(string(partyEvent(t, c, "round_result")), `"optionIndex":null`) {
		t.Fatal("missing unanswered")
	}
	f.advance(1799)
	if r.round != 1 {
		t.Fatal("short reveal")
	}
	f.advance(1)
	if r.round != 2 || !r.start.After(f.now) {
		t.Fatal("next start")
	}
	f.advance(500)
	f.answer(c, 2, 0, "once")
	if r.seats[0].option != nil {
		t.Fatal("reused answer ID")
	}
}

func TestPartyReconnectAndLeave(t *testing.T) {
	f := newParty(t, 4)
	f.advance(900)
	r := f.room
	f.answer(f.players[0], 1, 0, "a")
	f.h.OnDisconnect(f.players[0])
	next := &Conn{ID: "new", UserID: "0", Send: make(chan []byte, 30)}
	f.h.OnConnect(next)
	data := string(partyEvent(t, next, "resync"))
	if !strings.Contains(data, `"answeredUserIds":["0"]`) || strings.Contains(data, "correct") || !strings.Contains(data, `"question":{`) {
		t.Fatal(data)
	}
	f.h.OnDisconnect(f.players[0])
	if r.seats[0].conn != next {
		t.Fatal("stale disconnect")
	}
	f.h.OnDisconnect(f.players[1])
	f.answer(f.players[2], 1, 0, "b")
	f.h.HandleMessage(f.players[3], &Message{Event: "battle:party_leave", Data: json.RawMessage(fmt.Sprintf(`{"roomId":%q}`, r.id))})
	if r.question != nil || f.h.parties["3"] != nil {
		t.Fatal("departure blocked settlement")
	}
	partyEvent(t, next, "round_result")
}

func TestPartyPoints(t *testing.T) {
	for ms, want := range map[int64]int{0: 150, 70: 150, 71: 149, 3500: 125, 6999: 100, 7000: 100, 8000: 100} {
		if got := partyPoints(ms); got != want {
			t.Errorf("%d: %d", ms, got)
		}
	}
}

func TestPartyPool(t *testing.T) {
	rows, err := newFakeBattleStore().PartyVocabulary(context.Background())
	if err != nil {
		t.Fatal(err)
	}
	rows = append(rows, [3]string{"空", "Mèo", "N5"}, [3]string{"山", "núi", "N4"}, [3]string{"水", "", "N5"}, [3]string{"青い青い青", "xanh", "N5"}, [3]string{"犬", "cún", "N5"}, [3]string{"川", "sông; cá", "N5"})
	if p := filterParty(rows); len(p.words) != 5 {
		t.Fatalf("%v", p.words)
	}
	// Accent folding matches mưa with mùa, so include a fifth N4 choice.
	rows = append(rows, [3]string{"火", "lửa", "N4"}, [3]string{"雨", "mưa", "N4"}, [3]string{"冬", "mùa đông", "N4"}, [3]string{"雪", "tuyết", "N4"})
	p := filterParty(rows)
	cards := p.deck()
	requirePartyPrompts(t, cards)
	for _, card := range cards {
		seen := map[string]bool{}
		for _, w := range p.words {
			if w.meaning != card.prompt {
				continue
			}
			if card.options[card.correct] != w.word {
				t.Fatal("wrong answer")
			}
			for _, opt := range card.options {
				if seen[opt] || opt == "" {
					t.Fatal("invalid option")
				}
				seen[opt] = true
				for _, v := range p.words {
					if v.word == opt && v.level != w.level {
						t.Fatal("mixed level")
					}
				}
			}
		}
		if len(seen) != 4 {
			t.Fatal("missing prompt")
		}
	}
}

func TestPartyEmptyRooms(t *testing.T) {
	f := newParty(t, 1)
	f.h.OnDisconnect(f.players[0])
	f.advance(10000)
	if f.h.waiting != nil || len(f.h.parties) != 0 || f.room.round != 0 {
		t.Fatal("empty queue started")
	}
	f = newParty(t, 4)
	for _, c := range f.players {
		f.h.OnDisconnect(c)
	}
	f.advance(20000)
	if len(f.h.parties) != 0 || f.room.round != 1 || len(f.saved) != 0 {
		t.Fatal("empty match continued")
	}
}

func TestPartyQueueReservation(t *testing.T) {
	f := newParty(t, 3)
	f.h.OnDisconnect(f.players[0])
	fourth := &Conn{ID: "fourth", UserID: "fourth", Send: make(chan []byte, 32)}
	f.h.HandleMessage(fourth, &Message{Event: "battle:party_join"})
	if f.h.parties["0"] != f.room || f.room.round != 0 {
		t.Fatal("lost waiting reservation")
	}
	next := &Conn{ID: "again", UserID: "0", Send: make(chan []byte, 32)}
	f.h.OnConnect(next)
	partyEvent(t, next, "resync")
	if f.room.round != 1 || len(f.room.seats) != 4 {
		t.Fatal("four active seats did not start")
	}
}

func TestPartyBotRoomGrace(t *testing.T) {
	f := newParty(t, 1)
	f.advance(10000)
	f.h.OnDisconnect(f.players[0])
	f.advance(7000)
	if f.room.round != 1 || f.room.question != nil {
		t.Fatal("unattended bot room advanced")
	}
	next := &Conn{ID: "again", UserID: "0", Send: make(chan []byte, 32)}
	f.h.OnConnect(next)
	partyEvent(t, next, "resync")
	if f.room.round != 2 || f.room.question == nil {
		t.Fatal("did not resume")
	}
	f.h.OnDisconnect(next)
	f.advance(20000)
	if f.room.round != 2 || len(f.h.parties) != 0 || len(f.saved) != 0 {
		t.Fatal("unattended bot room not retired")
	}
}

func TestPartyAmbiguousDistractors(t *testing.T) {
	for _, pair := range [][2][3]string{
		{{"赤", "màu đỏ", "N5"}, {"赤い", "đỏ", "N5"}},
		{{"道", "con ĐƯỜNG dài", "N5"}, {"路", "duong", "N5"}},
		{{"走る", "chạy", "N5"}, {"走り", "cuộc đua", "N5"}},
	} {
		a, b := pair[0], pair[1]
		rows := [][3]string{a, b, {"犬", "chó", "N5"}, {"猫", "mèo", "N5"}, {"魚", "cá", "N5"}}
		// With only two safe alternatives neither member can be a prompt.
		if got := len(filterParty(rows[:4]).words); got != 2 {
			t.Errorf("filterParty(%v) = %d playable prompts, want 2", pair, got)
		}
		// Exactly eight playable words force both conflicting prompts into every deck.
		rows = append(rows, [3]string{"火", "lửa", "N5"}, [3]string{"雨", "mưa", "N5"}, [3]string{"雪", "tuyết", "N5"})
		p := filterParty(rows)
		if len(p.words) != 8 {
			t.Fatalf("filterParty(%v) = %d playable prompts, want 8", pair, len(p.words))
		}
		// Keep the test compilable on the pre-task implementation for RED replay.
		ordered, ok := any(p).(interface {
			deckWithOrder(func(int) []int) [8]partyCard
		})
		if !ok {
			t.Fatal("missing deterministic deck selection")
		}
		// Both members of the pair precede every safe candidate.
		cards := ordered.deckWithOrder(func(n int) []int {
			indices := make([]int, n)
			for i := range indices {
				indices[i] = i
			}
			return indices
		})
		prompts := requirePartyPrompts(t, cards)
		if !prompts[a[1]] || !prompts[b[1]] {
			t.Fatal("missing conflicting prompt")
		}
		for _, card := range cards {
			if card.prompt != a[1] && card.prompt != b[1] {
				continue
			}
			for i, opt := range card.options {
				if opt == "" || (i != card.correct && (opt == a[0] || opt == b[0])) {
					t.Errorf("deck(%v) = %+v, want only safe alternatives", pair, card)
				}
			}
		}
	}
}

func requirePartyPrompts(t *testing.T, cards [8]partyCard) map[string]bool {
	t.Helper()
	seen := map[string]bool{}
	for _, card := range cards {
		if card.prompt == "" || seen[card.prompt] {
			t.Fatalf("empty or repeated prompt %q", card.prompt)
		}
		seen[card.prompt] = true
	}
	return seen
}

func TestPartyConcurrentConnections(t *testing.T) {
	for _, event := range []string{"battle:party_join", "battle:party_resync"} {
		f := newParty(t, 4)
		owner := f.players[0]
		other := &Conn{UserID: owner.UserID, ID: "other", Send: make(chan []byte, 16)}
		f.h.OnConnect(other)
		if f.room.seat(owner.UserID).conn != owner || len(other.Send) != 0 {
			t.Fatal("unrelated socket stole seat")
		}
		f.answer(owner, 1, 0, "original")
		f.h.HandleMessage(other, &Message{Event: event})
		partyEvent(t, other, "resync")
		f.h.OnDisconnect(owner)
		if f.room.seat(owner.UserID).conn != other {
			t.Fatal("lost explicit takeover")
		}
	}
}

func TestPartyRevealReconnect(t *testing.T) {
	f := newParty(t, 4)
	f.advance(7501)
	result := partyEvent(t, f.players[1], "round_result")
	f.h.OnDisconnect(f.players[0])
	c := &Conn{UserID: "0", Send: make(chan []byte, 16)}
	f.h.OnConnect(c)
	for i := 0; i < 2; i++ {
		partyEvent(t, c, "resync")
		if got := partyEvent(t, c, "round_result"); string(got) != string(result) {
			t.Fatal(string(got))
		}
		if i == 0 {
			f.h.HandleMessage(c, &Message{Event: "battle:party_resync"})
		}
	}
	f.advance(1800)
	next := &Conn{UserID: "0", Send: make(chan []byte, 16)}
	f.h.HandleMessage(next, &Message{Event: "battle:party_resync"})
	partyEvent(t, next, "resync")
	if len(next.Send) != 0 {
		t.Fatal("stale reveal")
	}
}

func TestPartyFinishedReconnect(t *testing.T) {
	f := newParty(t, 4)
	f.advance(75000)
	final := partyEvent(t, f.players[0], "finished")
	c := &Conn{UserID: "0", Send: make(chan []byte, 16)}
	f.h.OnConnect(c)
	partyEvent(t, c, "resync")
	if got := partyEvent(t, c, "finished"); string(got) != string(final) {
		t.Fatal(string(got))
	}
	f.h.HandleMessage(c, &Message{Event: "battle:party_join"})
	partyEvent(t, c, "lobby")
}

type partyRetryStore struct {
	*fakeBattleStore
	failures int
	calls    chan string
}

func (s *partyRetryStore) SaveParty(_ context.Context, id string, data json.RawMessage) error {
	s.calls <- id + string(data)
	if s.failures > 0 {
		s.failures--
		return fmt.Errorf("injected write failure")
	}
	return nil
}

func TestPartyFinishRetry(t *testing.T) {
	for _, failures := range []int{1, 4} {
		t.Run(fmt.Sprint(failures), func(t *testing.T) {
			f := newParty(t, 4)
			s := &partyRetryStore{newFakeBattleStore(), failures, make(chan string, 1)}
			f.room.store = s
			f.advance(75000)
			partyEvent(t, f.players[0], "finished")
			var first string
			for i := 0; i < failures+1; i++ {
				select {
				case got := <-s.calls:
					if i == 3 {
						f.advance(15000)
						c := &Conn{UserID: "0", Send: make(chan []byte, 8)}
						f.h.OnConnect(c)
						partyEvent(t, c, "finished")
					}
					if i == 0 {
						first = got
					}
					if got != first || !strings.HasPrefix(got, f.room.id+"[") {
						t.Fatal("changed retry payload")
					}
				case <-time.After(2 * time.Second):
					t.Fatalf("missing attempt %d", i+1)
				}
			}
			select {
			case <-s.calls:
				t.Fatal("unexpected retry")
			case <-time.After(500 * time.Millisecond):
			}
			f.advance(15000)
			c := &Conn{UserID: "0", Send: make(chan []byte, 8)}
			f.h.OnConnect(c)
			if len(c.Send) != 0 {
				t.Fatal("finished replay retained after recovery and expiry")
			}
		})
	}
}

func TestPartyProfileWire(t *testing.T) {
	type seat struct {
		UserID, Level, DisplayName string
		AvatarID                   *int
		Rating                     int
		IsBot                      bool
	}
	f := newParty(t, 1)
	f.advance(10000)
	var lobby struct{ Seats []seat }
	for len(lobby.Seats) < 4 {
		if err := json.Unmarshal(partyEvent(t, f.players[0], "lobby"), &lobby); err != nil {
			t.Fatal(err)
		}
	}
	seen := map[string]seat{}
	for _, s := range lobby.Seats[1:] {
		_, duplicate := seen[s.UserID]
		if !s.IsBot || duplicate || s.Level == "" || s.AvatarID == nil || s.Rating < 900 || s.DisplayName == "" {
			t.Fatal(s)
		}
		seen[s.UserID] = s
	}
	before := map[string]partyprofiles.Profile{}
	for _, p := range partyprofiles.Snapshot() {
		before[p.ID] = p
	}
	f.advance(100000)
	var end struct{ Standings []seat }
	if json.Unmarshal(partyEvent(t, f.players[0], "finished"), &end) != nil || len(end.Standings) != 4 {
		t.Fatal(end)
	}

	after := map[string]partyprofiles.Profile{}
	for _, p := range partyprofiles.Snapshot() {
		after[p.ID] = p
	}
	for i, s := range end.Standings {
		if initial, ok := seen[s.UserID]; ok {
			prev, next := before[s.UserID], after[s.UserID]
			wins := prev.Wins
			if i == 0 {
				wins++
			}
			if prev.Rating != initial.Rating || next.Matches != prev.Matches+1 || next.Wins != wins || s.Rating != next.Rating {
				t.Fatalf("wire and profile disagree: %+v -> %+v, seat %+v", prev, next, s)
			}
			expected := min(2100, max(900, initial.Rating+[]int{12, 4, -4, -12}[i]))
			// At a visible limit, hidden overflow can absorb part or all of
			// an inward delta. The registry still determines the exact wire value.
			if initial.Rating == 2100 {
				expected = max(expected, min(2100, next.Rating))
			}
			if initial.Rating == 900 {
				expected = min(expected, max(900, next.Rating))
			}
			if !s.IsBot || s.Level != initial.Level || s.AvatarID == nil || *s.AvatarID != *initial.AvatarID || s.Rating != expected {
				t.Fatal(s)
			}
			delete(seen, s.UserID)
		}
	}
	if len(seen) != 0 {
		t.Fatal(seen)
	}
}
func TestPartyProfileChallenge(t *testing.T) {
	f := newParty(t, 1)
	c := f.players[0]
	f.h.HandleMessage(c, &Message{Event: "battle:challenge_user", Data: json.RawMessage(`{"targetUserId":"bot-01"}`)})
	if e := waitForEvent(t, c, "battle:lobby_error", time.Second); !strings.Contains(string(e.Data), "invalid_payload") {
		t.Fatal(string(e.Data))
	}
}

type historyFixture struct {
	*fakeBattleStore
	room     string
	data     json.RawMessage
	events   chan []byte
	attempts int
	restored chan struct{}
}

func (s *historyFixture) SaveParty(context.Context, string, json.RawMessage) error {
	s.events <- []byte("save")
	return nil
}
func (s *historyFixture) ListPartyStandings(_ context.Context, visit func(string, json.RawMessage)) error {
	visit(s.room, s.data)
	s.attempts++
	if s.restored == nil {
		return nil
	}
	if s.attempts == 1 {
		return fmt.Errorf("interrupted scan")
	}
	visit(s.room, s.data)
	close(s.restored)
	return nil
}
func (s *historyFixture) LoadParty(_ context.Context, id string) (json.RawMessage, error) {
	if id != s.room {
		return nil, nil
	}
	return s.data, nil
}
func TestPartySaveOrder(t *testing.T) {
	f := newParty(t, 4)
	c := f.players[0]
	f.room.store = &historyFixture{fakeBattleStore: newFakeBattleStore(), events: c.Send}
	f.advance(75000)
	saved := false
	for len(c.Send) > 0 {
		e := string(<-c.Send)
		if e == "save" {
			saved = true
		}
		if strings.Contains(e, "battle:party_finished") {
			if !saved {
				t.Fatal("finish preceded save")
			}
			return
		}
	}
	t.Fatal("missing finish")
}
func TestPartyRestoreProfiles(t *testing.T) {
	h := NewBattleHandler(NewHub(), nil)
	p := partyprofiles.Snapshot()[0]
	s := &historyFixture{fakeBattleStore: newFakeBattleStore(), restored: make(chan struct{}), room: fmt.Sprint(time.Now().UnixNano()), data: json.RawMessage(`[{"userId":"bot-01","isBot":true,"rank":1},{"userId":"bot-02","isBot":true,"rank":5}]`)}
	h.SetStore(s)
	select {
	case <-s.restored:
		q := partyprofiles.Snapshot()[0]
		if q.Matches != p.Matches+1 || q.Wins != p.Wins+1 || q.Rating != min(2100, p.Rating+12) {
			t.Fatal("duplicate or missing result", p, q)
		}
	case <-time.After(2 * time.Second):
		t.Fatal("history not restored")
	}
}
func TestPartyReplayFromStore(t *testing.T) {
	f := newParty(t, 4)
	f.advance(75000)
	h := NewBattleHandler(NewHub(), nil)
	h.SetStore(&historyFixture{fakeBattleStore: newFakeBattleStore(), room: f.room.id, data: <-f.saved})
	for _, user := range []string{"0", "outsider"} {
		c := &Conn{UserID: user, Send: make(chan []byte, 8)}
		h.HandleMessage(c, &Message{Event: "battle:party_resync", Data: json.RawMessage(fmt.Sprintf(`{"roomId":%q}`, f.room.id))})
		if user != "0" {
			partyEvent(t, c, "error")
			continue
		}
		for _, name := range []string{"resync", "finished"} {
			got := string(partyEvent(t, c, name))
			if strings.Contains(got, "suspicious") || !strings.Contains(got, f.room.id) {
				t.Fatal(got)
			}
		}
	}
}

type isolatedSaveStore struct {
	*fakeBattleStore
	entered, resume chan struct{}
}

func (s isolatedSaveStore) SaveParty(context.Context, string, json.RawMessage) error {
	close(s.entered)
	<-s.resume
	return nil
}

func TestPartySaveIsolation(t *testing.T) {
	f := newParty(t, 4)
	s := isolatedSaveStore{newFakeBattleStore(), make(chan struct{}), make(chan struct{})}
	f.room.store = s
	done := make(chan struct{})
	go func() {
		f.h.mu.Lock()
		f.h.partyFinish(f.room)
		f.h.mu.Unlock()
		close(done)
	}()
	<-s.entered
	other := &Conn{ID: "other", UserID: "other", Send: make(chan []byte, 8)}
	reconnect := &Conn{ID: "new", UserID: "0", Send: make(chan []byte, 8)}
	joined := make(chan struct{})
	go func() {
		f.h.HandleMessage(other, &Message{Event: "battle:party_join", Data: json.RawMessage("{}")})
		f.h.OnDisconnect(f.players[0])
		f.h.OnConnect(reconnect)
		f.h.HandleMessage(f.players[1], &Message{Event: "battle:party_join", Data: json.RawMessage("{}")})
		close(joined)
	}()
	select {
	case <-joined:
		if len(other.Send) == 0 || len(reconnect.Send) != 0 {
			t.Error("join missing or premature replay")
		}
		for _, c := range f.players {
			for len(c.Send) > 0 {
				m, _ := Decode(<-c.Send)
				if m.Event == "battle:party_finished" {
					t.Error("early finished")
				}
			}
		}
	case <-time.After(time.Second):
		t.Error("blocked unrelated join")
	}
	close(s.resume)
	<-done
	<-joined
	partyEvent(t, reconnect, "finished")
	partyEvent(t, f.players[2], "finished")
	if len(f.players[1].Send) != 0 {
		t.Error("stale finish after rejoin")
	}
}

func TestLobbyMinuteRefresh(t *testing.T) {
	f := newParty(t, 1)
	f.timers = nil
	c := f.players[0]
	f.h.hub.Register(c)
	f.h.ensureLobbyMember(c)
	f.h.broadcastLobbyPresence()
	for len(c.Send) > 0 {
		<-c.Send
	}
	if len(f.timers) != 1 {
		t.Fatalf("expected one lobby refresh, got %d", len(f.timers))
	}
	f.advance(20000)
	if len(c.Send) != 1 || len(f.timers) != 1 {
		t.Fatal("missing recurring presence")
	}
	m, err := Decode(<-c.Send)
	if err != nil || m.Event != "battle:lobby_presence" || !strings.Contains(string(m.Data), partyprofiles.Online(f.now)[0].DisplayName) || strings.Contains(string(m.Data), partyprofiles.Online(f.now.Add(-time.Minute))[0].DisplayName) {
		t.Fatal("wrong rotation")
	}
	f.h.OnDisconnect(c)
	f.advance(60000)
	if len(f.timers) != 0 {
		t.Fatal("empty lobby kept scheduling")
	}
}
