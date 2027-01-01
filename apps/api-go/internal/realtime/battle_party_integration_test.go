package realtime

import (
	"context"
	"encoding/json"
	"errors"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"github.com/google/uuid"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/session"
)

type partyPoolStore struct {
	*fakeBattleStore
	calls atomic.Int32
	fail  error
}

func (s *partyPoolStore) PartyVocabulary(ctx context.Context) ([][3]string, error) {
	s.calls.Add(1)
	if s.fail != nil {
		return nil, s.fail
	}
	return s.fakeBattleStore.PartyVocabulary(ctx)
}

func TestPartyCache(t *testing.T) {
	s := &partyPoolStore{fakeBattleStore: newFakeBattleStore(), fail: context.DeadlineExceeded}
	var c partyCache
	var wg sync.WaitGroup
	for i := 0; i < 20; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			if _, err := c.load(s); !errors.Is(err, context.DeadlineExceeded) {
				t.Errorf("refresh error %v", err)
			}
		}()
	}
	wg.Wait()
	if s.calls.Load() != 1 {
		t.Fatalf("outage caused %d queries", s.calls.Load())
	}
	s.fail = nil
	c.expires = time.Time{}
	for i := 0; i < 2; i++ {
		if _, err := c.load(s); err != nil {
			t.Fatal(err)
		}
	}
	if s.calls.Load() != 2 {
		t.Fatal("cache miss after recovery")
	}
	c.expires = time.Time{}
	if _, err := c.load(s); err != nil || s.calls.Load() != 3 {
		t.Fatal("expired snapshot did not refresh")
	}
}

// Restrict the real query result to this run's glosses, even on a populated DB.
type partyFixtureStore struct {
	*PostgresBattleStore
	answers map[string]string
}

func (s partyFixtureStore) PartyVocabulary(ctx context.Context) ([][3]string, error) {
	rows, err := s.PostgresBattleStore.PartyVocabulary(ctx)
	if err != nil {
		return nil, err
	}
	var fixture [][3]string
	for _, row := range rows {
		if word, ok := s.answers[row[1]]; ok && word == row[0] {
			fixture = append(fixture, row)
		}
	}
	return fixture, nil
}

func TestPartyStoreAndUpgrade(t *testing.T) {
	db := realtimeTestPool(t)
	ctx := context.Background()
	store := NewPostgresBattleStore(db)
	answers := map[string]string{}
	for meaning, word := range map[string]string{"sương": "霧", "sấm": "雷", "sóng": "波", "cát": "砂", "đá": "岩", "rừng": "森", "đảo": "島", "trăng": "月"} {
		// A distinct Latin suffix per gloss avoids both collisions and shared tokens.
		suffix := uuid.New()
		for i, b := range suffix {
			suffix[i] = 'a' + b%26
		}
		answers[meaning+" "+string(suffix[:])] = word
	}
	for meaning, word := range answers {
		key := uuid.NewString()
		if _, err := db.Exec(ctx, "INSERT INTO content.lexeme(id,headword,short_meaning_vi,jlpt_level,status,updated_at) VALUES($1,$2,$3,'N5','active',now())", key, word, meaning); err != nil {
			t.Fatal(err)
		}
		t.Cleanup(func() {
			if _, err := db.Exec(ctx, "DELETE FROM content.lexeme WHERE id=$1", key); err != nil {
				t.Error(err)
			}
		})
	}
	id := uuid.NewString()
	t.Cleanup(func() {
		if _, err := db.Exec(ctx, "DELETE FROM learning.battle_party_session WHERE room_id=$1", id); err != nil {
			t.Error(err)
		}
	})
	for _, data := range []string{`[{"suspicious":true},{},{},{}]`, `[{},{},{},{}]`} {
		if err := store.SaveParty(ctx, id, json.RawMessage(data)); err != nil {
			t.Fatal(err)
		}
	}
	loaded, err := store.LoadParty(ctx, id)
	if err != nil || loaded == nil {
		t.Fatalf("load standings: %s %v", loaded, err)
	}
	found := false
	if err := store.ListPartyStandings(ctx, func(room string, data json.RawMessage) {
		if room == id && string(data) == string(loaded) {
			found = true
		}
	}); err != nil || !found {
		t.Fatalf("scan standings: found=%v err=%v", found, err)
	}
	var flagged bool
	if err := db.QueryRow(ctx, "SELECT (standings->0->>'suspicious')::boolean FROM learning.battle_party_session WHERE room_id=$1", id).Scan(&flagged); err != nil || !flagged {
		t.Fatalf("stored flag %v, %v", flagged, err)
	}
	sessions := session.NewStore(db)
	f := newUpgradeFixture(t, sessions)
	f.srv.SetBattleStore(partyFixtureStore{store, answers})
	user, raw := seedLearnerSession(t, db, sessions)
	header := cookieHeader("bjt_web_session", raw, trustedTestOrigin)
	c, resp, err := f.dial(t, "/ws/battle", header)
	requireUpgraded(t, resp, err)
	writeEvent(t, c, `{"event":"battle:party_join","data":{}}`)
	lobby, _ := readUntilEvent(t, c, "battle:party_lobby")
	var before, after struct {
		RoomID string
		Seats  []partySeat
	}
	if err := json.Unmarshal(lobby.Data, &before); err != nil {
		t.Fatal(err)
	}
	h := f.srv.BattleHandler()
	h.mu.Lock()
	cards := h.parties[user].cards
	h.mu.Unlock()
	requirePartyPrompts(t, cards)
	for _, card := range cards {
		if answers[card.prompt] != card.options[card.correct] {
			t.Fatalf("wrong answer %+v", card)
		}
		seen := map[string]bool{}
		for _, opt := range card.options {
			if opt == "" || seen[opt] {
				t.Fatalf("invalid options %+v", card)
			}
			seen[opt] = true
		}
	}
	if err := c.CloseNow(); err != nil {
		t.Fatal(err)
	}
	next, resp, err := f.dial(t, "/ws/battle", header)
	requireUpgraded(t, resp, err)
	writeEvent(t, next, `{"event":"battle:party_resync","data":{}}`)
	msg, _ := readUntilEvent(t, next, "battle:party_resync")
	if err := json.Unmarshal(msg.Data, &after); err != nil {
		t.Fatal(err)
	}
	if before.RoomID == "" || before.RoomID != after.RoomID || len(after.Seats) != 1 || after.Seats[0].UserID != user || !after.Seats[0].Connected {
		t.Fatal(string(msg.Data))
	}
}

func TestPartyRepeatJoinDuringVocabularyOutage(t *testing.T) {
	f := newParty(t, 4)
	c := f.players[0]
	store := &partyPoolStore{fakeBattleStore: newFakeBattleStore(), fail: errors.New("injected vocabulary outage")}
	f.h.SetStore(store)
	f.h.partyCache.expires = time.Time{}
	for len(c.Send) > 0 {
		<-c.Send
	}

	f.h.HandleMessage(c, &Message{Event: "battle:party_join"})
	if len(c.Send) != 1 {
		t.Fatalf("expected only a resync, got %d events", len(c.Send))
	}
	raw := <-c.Send
	msg, err := Decode(raw)
	if err != nil || msg.Event != "battle:party_resync" {
		t.Fatalf("expected repeat join resync, got %s (%v)", raw, err)
	}
	var state struct {
		RoomID string
		Round  int
	}
	if err := json.Unmarshal(msg.Data, &state); err != nil || state.RoomID != f.room.id || state.Round != 1 {
		t.Fatalf("expected original room in round 1, got %s (%v)", msg.Data, err)
	}
	if calls := store.calls.Load(); calls != 0 {
		t.Fatalf("repeat join loaded vocabulary %d times", calls)
	}
}

type blockedPartyStore struct {
	*fakeBattleStore
	entered, release chan struct{}
}

func (s *blockedPartyStore) PartyVocabulary(ctx context.Context) ([][3]string, error) {
	close(s.entered)
	select {
	case <-s.release:
		return nil, errors.New("injected outage")
	case <-ctx.Done():
		return nil, ctx.Err()
	}
}

func TestPartyMembershipDuringFailedLoad(t *testing.T) {
	f := newParty(t, 1)
	s := &blockedPartyStore{newFakeBattleStore(), make(chan struct{}), make(chan struct{})}
	f.h.SetStore(s)
	pool := f.h.partyCache.pool
	f.h.partyCache.expires = time.Time{}
	pending := &Conn{UserID: "second", ID: "pending", Send: make(chan []byte, 8)}
	done := make(chan struct{})
	go func() { defer close(done); f.h.HandleMessage(pending, &Message{Event: "battle:party_join"}) }()
	select {
	case <-s.entered:
	case <-time.After(time.Second):
		t.Fatal("load did not start")
	}
	// Simulate a connection that already obtained its pool before cache expiry.
	other := &Conn{UserID: pending.UserID, ID: "other", Send: make(chan []byte, 8)}
	f.h.mu.Lock()
	f.h.partyJoin(other, pool, f.now)
	f.h.mu.Unlock()
	close(s.release)
	select {
	case <-done:
	case <-time.After(time.Second):
		t.Fatal("join did not return")
	}
	if len(pending.Send) != 1 {
		t.Fatalf("expected only resync, got %d events", len(pending.Send))
	}
	var state struct{ RoomID string }
	if err := json.Unmarshal(partyEvent(t, pending, "resync"), &state); err != nil || state.RoomID != f.room.id {
		t.Fatalf("resync %+v %v", state, err)
	}
	if f.h.parties[pending.UserID] != f.room || len(f.room.seats) != 2 || f.room.seat(pending.UserID).conn != pending {
		t.Fatal("membership duplicated or lost")
	}
}
