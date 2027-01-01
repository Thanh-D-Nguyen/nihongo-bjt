package realtime

import (
	"context"
	"encoding/json"
	"maps"
	"math/rand/v2"
	"sort"
	"strconv"
	"strings"
	"time"

	"github.com/google/uuid"
)

type partySeat struct {
	Seat                         int    `json:"seat"`
	UserID                       string `json:"userId"`
	DisplayName                  string `json:"displayName"`
	IsBot                        bool   `json:"isBot"`
	Connected                    bool   `json:"connected"`
	Score                        int    `json:"score"`
	AvatarID                     int    `json:"avatarId"`
	Level                        string `json:"level"`
	Rating                       int    `json:"rating"`
	reactionMinMs, reactionMaxMs int
	conn                         *Conn
	accuracy, correctCount       int
	suspicious                   bool
	option                       *int
	elapsed                      *int64
	ids                          map[string]bool
}

// PartyRoomState is accessed only under BattleHandler.mu, including timer callbacks.
type PartyRoomState struct {
	paused          bool
	id, phase       string
	deadline, start time.Time
	seats           []*partySeat
	cards           [8]partyCard
	round           int
	reveal          map[string]any
	question        map[string]any
	store           BattleStore
}

func (r *PartyRoomState) seat(id string) *partySeat {
	for _, s := range r.seats {
		if s.UserID == id {
			return s
		}
	}
	return nil
}
func (r *PartyRoomState) emit(event string, data any) {
	for _, s := range r.seats {
		sendConnEvent(s.conn, "battle:party_"+event, data)
	}
}
func (r *PartyRoomState) lobby() {
	r.emit("lobby", map[string]any{"roomId": r.id, "phase": r.phase, "queueDeadlineMs": r.deadline.UnixMilli(), "seats": r.seats})
}
func (h *BattleHandler) partyBind(r *PartyRoomState, c *Conn, now time.Time) {
	s := r.seat(c.UserID)
	changed := !s.Connected
	s.conn, s.Connected = c, true
	ids := []string{}
	for _, p := range r.seats {
		if p.option != nil {
			ids = append(ids, p.UserID)
		}
	}
	sendConnEvent(c, "battle:party_resync", map[string]any{"roomId": r.id, "phase": r.phase, "seats": r.seats, "round": r.round, "totalRounds": 8, "question": r.question, "answeredUserIds": ids, "serverNowMs": now.UnixMilli()})
	if r.reveal != nil {
		sendConnEvent(c, "battle:party_round_result", r.reveal)
	}
	if r.paused {
		r.paused = false
		h.partyRound(r)
		return
	}
	if changed && r.phase == "waiting" && r.ready() {
		h.partyStart(r)
		return
	}
	if changed {
		r.lobby()
	}
}

func partyError(c *Conn, code string) {
	sendConnEvent(c, "battle:party_error", ErrorPayload{Code: code, Message: "battle.party.errors." + code})
}
func (h *BattleHandler) handleParty(c *Conn, msg *Message) {
	var in struct {
		RoomID         string
		Round          int
		OptionIndex    *int
		ClientAnswerID string
		TS             json.RawMessage
	}
	if len(msg.Data) > 0 && json.Unmarshal(msg.Data, &in) != nil {
		partyError(c, "invalid")
		return
	}
	if msg.Event == "battle:ping" {
		sendConnEvent(c, "battle:pong", map[string]any{"ts": in.TS, "serverNowMs": h.partyNow().UnixMilli()})
		return
	}
	if c.UserID == "" {
		partyError(c, "unauthorized")
		return
	}
	var pool partyPool
	var loadErr error
	h.mu.Lock()
	if msg.Event == "battle:party_join" && h.parties[c.UserID] == nil {
		store := h.store
		h.mu.Unlock()
		pool, loadErr = h.partyCache.load(store)
		h.mu.Lock()
	}
	defer h.mu.Unlock()
	select {
	case <-c.done:
		return
	default:
	}
	// Another connection may have joined while vocabulary was loading.
	r := h.parties[c.UserID]
	now := h.partyNow()
	if msg.Event == "battle:party_join" {
		if r != nil {
			h.partyBind(r, c, now)
			return
		}
		if loadErr != nil {
			h.logger.Error("party vocabulary unavailable", "error", loadErr)
			partyError(c, "unavailable")
			return
		}
		h.partyJoin(c, pool, now)
		return
	}
	if r == nil && msg.Event == "battle:party_resync" {
		if final := h.finishedParties[c.UserID]; final != nil && (in.RoomID == "" || in.RoomID == final.id) {
			final.replay(c, now)
			return
		}
		if history, ok := h.store.(partyHistory); ok && in.RoomID != "" {
			h.mu.Unlock()
			final, err := loadPartyReplay(history, in.RoomID, c.UserID)
			h.mu.Lock()
			if err != nil {
				h.logger.Error("load party replay", "error", err)
				partyError(c, "unavailable")
				return
			}
			if final != nil && h.parties[c.UserID] == nil {
				final.replay(c, h.partyNow())
				return
			}
		}
	}
	if r == nil || in.RoomID != r.id && !(msg.Event == "battle:party_resync" && in.RoomID == "") {
		partyError(c, "room")
		return
	}
	if msg.Event == "battle:party_resync" {
		h.partyBind(r, c, now)
		return
	}
	s := r.seat(c.UserID)
	if s.conn != c {
		partyError(c, "seat")
		return
	}
	if msg.Event == "battle:party_leave" {
		h.partyDepart(c, true)
		return
	}
	if s.ids[in.ClientAnswerID] || in.Round == r.round && s.option != nil {
		return
	}
	if in.OptionIndex == nil || *in.OptionIndex < 0 || *in.OptionIndex > 3 || strings.TrimSpace(in.ClientAnswerID) == "" || len(in.ClientAnswerID) > maxClientMessageIDLen || in.Round != r.round || r.question == nil || now.Before(r.start) || now.Sub(r.start) >= 7*time.Second {
		partyError(c, "invalid")
		return
	}
	s.ids[in.ClientAnswerID] = true
	h.partyAnswer(r, s, *in.OptionIndex, now)
}

func (h *BattleHandler) partyJoin(c *Conn, p partyPool, now time.Time) {
	r := h.waiting
	if r == nil {
		r = &PartyRoomState{id: uuid.NewString(), phase: "waiting", deadline: now.Add(10 * time.Second), cards: p.deck(), store: h.store}
		h.waiting = r
		h.partyAfter(10*time.Second, func() {
			h.mu.Lock()
			defer h.mu.Unlock()
			if h.waiting != r {
				return
			}
			h.prunePartyQueue(r)
			if len(r.seats) == 0 {
				h.waiting = nil
				return
			}
			r.fillProfiles()
			h.partyStart(r)
		})
	}
	name := strings.TrimSpace(c.DisplayName)
	if name == "" {
		name = "P" + strconv.Itoa(len(r.seats)+1)
	}
	player := &partySeat{Seat: len(r.seats), UserID: c.UserID, DisplayName: name, Connected: true, conn: c, ids: map[string]bool{}}
	if len(r.seats) < 4 {
		r.seats = append(r.seats, player)
	} else {
		// A full waiting queue has at least one disconnected reservation.
		for i, s := range r.seats {
			if !s.Connected {
				delete(h.parties, s.UserID)
				player.Seat = i
				r.seats[i] = player
				break
			}
		}
	}
	delete(h.finishedParties, c.UserID)
	h.parties[c.UserID] = r
	if r.ready() {
		h.partyStart(r)
	} else {
		r.lobby()
	}
}

func (r *PartyRoomState) ready() bool {
	if len(r.seats) != 4 {
		return false
	}
	for _, s := range r.seats {
		if !s.Connected {
			return false
		}
	}
	return true
}

// Retain disconnected seats for reconnect until matchmaking needs the slot.
func (h *BattleHandler) prunePartyQueue(r *PartyRoomState) {
	active := r.seats[:0]
	for _, s := range r.seats {
		if !s.Connected {
			delete(h.parties, s.UserID)
			continue
		}
		s.Seat = len(active)
		active = append(active, s)
	}
	r.seats = active
}

func (h *BattleHandler) partyDepart(c *Conn, leave bool) {
	r := h.parties[c.UserID]
	if r == nil {
		return
	}
	s := r.seat(c.UserID)
	if s.conn != c {
		return
	}
	s.Connected, s.conn = false, nil
	if leave {
		delete(h.parties, c.UserID)
		if r.phase == "waiting" {
			r.seats = append(r.seats[:s.Seat], r.seats[s.Seat+1:]...)
			for i, p := range r.seats {
				p.Seat = i
			}
			if len(r.seats) == 0 {
				h.waiting = nil
				return
			}
		}
	}
	r.lobby()
	h.partyCheck(r)
}

func (h *BattleHandler) partyStart(r *PartyRoomState) {
	h.waiting = nil
	r.phase = "countdown"
	r.lobby()
	h.partyRound(r)
}

// Give an empty room one reconnect window between rounds. Never play a
// sequence of unattended rounds or persist a partial match as completed.
func (h *BattleHandler) partyResume(r *PartyRoomState) {
	for _, s := range r.seats {
		if s.conn != nil {
			h.partyRound(r)
			return
		}
	}
	r.paused = true
	round := r.round
	h.partyAfter(10*time.Second, func() {
		h.mu.Lock()
		defer h.mu.Unlock()
		if !r.paused || r.round != round {
			return
		}
		for _, s := range r.seats {
			if h.parties[s.UserID] == r {
				delete(h.parties, s.UserID)
			}
		}
	})
}

func (h *BattleHandler) partyRound(r *PartyRoomState) {
	r.reveal = nil
	r.round++
	n := r.round
	card := r.cards[n-1]
	r.start = h.partyNow().Add(500 * time.Millisecond).Truncate(time.Millisecond)
	r.phase = "playing"
	r.question = map[string]any{"roomId": r.id, "round": n, "totalRounds": 8, "promptVi": card.prompt, "options": card.options, "startsAtMs": r.start.UnixMilli(), "durationMs": 7000, "seed": rand.IntN(1 << 30)}
	r.lobby()
	r.emit("question", r.question)
	schedule := func(delay time.Duration, fn func()) {
		h.partyAfter(r.start.Add(delay).Sub(h.partyNow()), func() {
			h.mu.Lock()
			defer h.mu.Unlock()
			if r.round == n && r.question != nil {
				fn()
			}
		})
	}
	schedule(7*time.Second, func() { h.partySettle(r) })
	for _, s := range r.seats {
		s.option, s.elapsed = nil, nil
		if !s.IsBot {
			continue
		}
		delay := s.reactionMinMs + rand.IntN(1+s.reactionMaxMs-s.reactionMinMs)
		schedule(time.Duration(min(4500, max(900, delay)))*time.Millisecond, func() {
			now := h.partyNow()
			if now.Sub(r.start) >= 7*time.Second {
				return
			}
			option := card.correct
			if rand.IntN(100) >= s.accuracy {
				option = (option + 1 + rand.IntN(3)) % 4
			}
			h.partyAnswer(r, s, option, now)
		})
	}
}
func (h *BattleHandler) partyAnswer(r *PartyRoomState, s *partySeat, option int, now time.Time) {
	ms := now.Sub(r.start).Milliseconds()
	s.option, s.elapsed = &option, &ms
	r.emit("answered", map[string]any{"roomId": r.id, "round": r.round, "userId": s.UserID})
	h.partyCheck(r)
}
func (h *BattleHandler) partyCheck(r *PartyRoomState) {
	if r.question == nil {
		return
	}
	for _, s := range r.seats {
		if s.Connected && s.option == nil {
			return
		}
	}
	h.partySettle(r)
}
func partyPoints(ms int64) int { return 100 + int((max(0, 7000-ms)+70)/140) }

func (h *BattleHandler) partySettle(r *PartyRoomState) {
	r.question = nil
	card := r.cards[r.round-1]
	var results []map[string]any
	for _, s := range r.seats {
		correct := s.option != nil && *s.option == card.correct
		suspicious := s.elapsed != nil && *s.elapsed < 600
		s.suspicious = s.suspicious || suspicious
		points := 0
		if correct {
			points = partyPoints(*s.elapsed)
			s.Score += points
			s.correctCount++
		}
		results = append(results, map[string]any{"userId": s.UserID, "seat": s.Seat, "isBot": s.IsBot, "optionIndex": s.option, "correct": correct, "points": points, "elapsedMs": s.elapsed, "score": s.Score, "suspicious": suspicious})
	}
	r.reveal = map[string]any{"roomId": r.id, "round": r.round, "correctIndex": card.correct, "correctText": card.options[card.correct], "results": results}
	r.emit("round_result", r.reveal)
	h.partyAfter(1800*time.Millisecond, func() {
		h.mu.Lock()
		defer h.mu.Unlock()
		if r.round < 8 {
			h.partyResume(r)
			return
		}
		h.partyFinish(r)
	})
}

type partyFinishSnapshot struct {
	// Non-nil during the first save. True requests a full replay on reconnect.
	recipients map[*Conn]bool
	id         string
	seats      json.RawMessage
	payload    map[string]any
}

func (f *partyFinishSnapshot) replay(c *Conn, now time.Time) {
	if f.recipients != nil {
		f.recipients[c] = true
		return
	}
	sendConnEvent(c, "battle:party_resync", map[string]any{"roomId": f.id, "phase": "finished", "round": 8, "totalRounds": 8, "question": nil, "answeredUserIds": []string{}, "seats": f.seats, "serverNowMs": now.UnixMilli()})
	sendConnEvent(c, "battle:party_finished", f.payload)
}

func (s *partySeat) standing(rank, correct int) map[string]any {
	return map[string]any{"avatarId": s.AvatarID, "level": s.Level, "rating": s.Rating, "rank": rank, "userId": s.UserID, "seat": s.Seat, "displayName": s.DisplayName, "isBot": s.IsBot, "score": s.Score, "correctCount": correct}
}

func (h *BattleHandler) partyFinish(r *PartyRoomState) {
	r.phase = "finished"
	sorted := append([]*partySeat(nil), r.seats...)
	sort.SliceStable(sorted, func(i, j int) bool { return sorted[i].Score > sorted[j].Score })
	updatePartyProfiles(r.id, sorted)
	seats, err := json.Marshal(r.seats)
	if err != nil {
		h.logger.Error("encode finished seats", "error", err)
	}
	final := &partyFinishSnapshot{id: r.id, seats: seats, recipients: make(map[*Conn]bool)}
	var members []string
	var standings, private []map[string]any
	for i, s := range sorted {
		if h.parties[s.UserID] == r {
			delete(h.parties, s.UserID)
			h.finishedParties[s.UserID] = final
			members = append(members, s.UserID)
			if s.conn != nil {
				final.recipients[s.conn] = false
			}
		}
		standings = append(standings, s.standing(i+1, s.correctCount))
		row := maps.Clone(standings[i])
		row["suspicious"] = s.suspicious
		private = append(private, row)
	}
	final.payload = map[string]any{"roomId": r.id, "standings": standings}
	data, err := json.Marshal(private)
	if err != nil {
		h.logger.Error("encode party standings", "roomId", r.id, "error", err)
	} else {
		ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
		// The detached room and serialized standings are immutable. Only the
		// snapshot's recipients may change under h.mu while storage is busy.
		h.mu.Unlock()
		err = r.store.SaveParty(ctx, r.id, data)
		h.mu.Lock()
		cancel()
		if err != nil {
			h.logger.Error("persist party standings", "roomId", r.id, "error", err)
			h.pendingParties[r.id] = data
		}
	}
	recipients := final.recipients
	final.recipients = nil
	for c, replay := range recipients {
		if h.finishedParties[c.UserID] != final {
			continue
		}
		if replay {
			final.replay(c, h.partyNow())
		} else {
			sendConnEvent(c, "battle:party_finished", final.payload)
		}
	}

	// Both callbacks run under h.mu. Release replay only after both the
	// reconnect window and persistence have completed.
	expired := false
	release := func() {
		if !expired || h.pendingParties[final.id] != nil {
			return
		}
		for _, id := range members {
			if h.finishedParties[id] == final {
				delete(h.finishedParties, id)
			}
		}
	}
	h.partyAfter(10*time.Second, func() {
		h.mu.Lock()
		defer h.mu.Unlock()
		expired = true
		release()
	})
	if h.pendingParties[r.id] != nil {
		go h.saveParty(r.store, r.id, data, release)
	}
}

// SaveParty ignores duplicate room IDs, including retries after an ambiguous commit.
// Pending writes live for the lifetime of this process during a database outage.
func (h *BattleHandler) saveParty(store BattleStore, id string, data json.RawMessage, release func()) {
	for delay := 100 * time.Millisecond; ; delay = min(2*delay, 30*time.Second) {
		ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
		err := store.SaveParty(ctx, id, data)
		cancel()
		if err == nil {
			h.mu.Lock()
			delete(h.pendingParties, id)
			release()
			h.mu.Unlock()
			return
		}
		h.logger.Error("retry party standings", "roomId", id, "error", err, "delay", delay)
		time.Sleep(delay)
	}
}
