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

func TestPartyStoreAndUpgrade(t *testing.T) {
	db := realtimeTestPool(t)
	ctx := context.Background()
	store := NewPostgresBattleStore(db)
	if _, err := store.PartyVocabulary(ctx); err != nil {
		t.Fatal(err)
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
	var flagged bool
	if err := db.QueryRow(ctx, "SELECT (standings->0->>'suspicious')::boolean FROM learning.battle_party_session WHERE room_id=$1", id).Scan(&flagged); err != nil || !flagged {
		t.Fatalf("stored flag %v, %v", flagged, err)
	}
	sessions := session.NewStore(db)
	f := newUpgradeFixture(t, sessions)
	f.srv.SetBattleStore(newFakeBattleStore())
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
	if err := c.CloseNow(); err != nil {
		t.Fatal(err)
	}
	next, resp, err := f.dial(t, "/ws/battle", header)
	requireUpgraded(t, resp, err)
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
