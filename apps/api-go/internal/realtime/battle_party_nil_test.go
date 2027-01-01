package realtime

import (
	"context"
	"errors"
	"testing"

	"github.com/jackc/puddle/v2"
)

func TestPartyWithoutPool(t *testing.T) {
	defer func() {
		if cause := recover(); cause != nil {
			t.Fatalf("party storage panicked without a pool (%v)", cause)
		}
	}()
	ctx := context.Background()
	const room = "670af351-b6e6-48c7-a16f-51519f16df13"
	for _, store := range []*PostgresBattleStore{{}, nil} {
		if err := store.ListPartyStandings(ctx, nil); !errors.Is(err, puddle.ErrClosedPool) {
			t.Fatalf("ListPartyStandings returned %v, want terminal pool error", err)
		}
		if _, err := store.LoadParty(ctx, room); !errors.Is(err, puddle.ErrClosedPool) {
			t.Errorf("LoadParty returned %v, want unavailable pool", err)
		}
		if err := store.SaveParty(ctx, room, nil); !errors.Is(err, puddle.ErrClosedPool) {
			t.Errorf("SaveParty returned %v, want closed pool", err)
		}
		if _, err := store.PartyVocabulary(ctx); !errors.Is(err, puddle.ErrClosedPool) {
			t.Errorf("PartyVocabulary returned %v, want closed pool", err)
		}
		h := &BattleHandler{}
		h.SetStore(store)
		// Exercise the same restore loop synchronously to verify it returns.
		h.restorePartyProfiles(store)
	}
}
