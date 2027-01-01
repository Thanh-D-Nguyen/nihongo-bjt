package realtime

import (
	"context"
	"encoding/json"
	"errors"
	"sort"
	"time"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/puddle/v2"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/realtime/partyprofiles"
)

type partyHistory interface {
	ListPartyStandings(context.Context, func(string, json.RawMessage)) error
	LoadParty(context.Context, string) (json.RawMessage, error)
}

func (s *PostgresBattleStore) ListPartyStandings(ctx context.Context, visit func(string, json.RawMessage)) error {
	if s == nil || s.db == nil {
		return puddle.ErrClosedPool
	}
	rows, err := s.db.Query(ctx, `SELECT room_id::text, standings FROM learning.battle_party_session ORDER BY finished_at, room_id`)
	if err != nil {
		return err
	}
	defer rows.Close()
	for rows.Next() {
		var room string
		var data json.RawMessage
		if err := rows.Scan(&room, &data); err != nil {
			return err
		}
		visit(room, data)
	}
	return rows.Err()
}
func (s *PostgresBattleStore) LoadParty(ctx context.Context, id string) (json.RawMessage, error) {
	if s == nil || s.db == nil {
		return nil, puddle.ErrClosedPool
	}
	if uuid.Validate(id) != nil {
		return nil, nil
	}
	var data json.RawMessage
	err := s.db.QueryRow(ctx, `SELECT standings FROM learning.battle_party_session WHERE room_id=$1`, id).Scan(&data)
	if errors.Is(err, pgx.ErrNoRows) {
		return nil, nil
	}
	return data, err
}

// Leaderboards can show seed or partial results until the asynchronous scan completes.
func (h *BattleHandler) restorePartyProfiles(store partyHistory) {
	for delay := 100 * time.Millisecond; ; delay = min(delay*2, 30*time.Second) {
		ctx, cancel := context.WithTimeout(context.Background(), time.Minute)
		err := store.ListPartyStandings(ctx, func(room string, data json.RawMessage) {
			var rows []struct {
				UserID string
				IsBot  bool
				Rank   int
			}
			if err := json.Unmarshal(data, &rows); err != nil {
				h.logger.Error("decode party history", "roomId", room, "error", err)
				return
			}
			for _, row := range rows {
				if row.IsBot {
					partyprofiles.Record(room, row.UserID, row.Rank)
				}
			}
		})
		cancel()
		if err == nil || errors.Is(err, puddle.ErrClosedPool) {
			return
		}
		h.logger.Error("restore party history", "error", err)
		time.Sleep(delay)
	}
}

type publicStanding struct {
	partySeat
	Rank         int `json:"rank"`
	CorrectCount int `json:"correctCount"`
}

func loadPartyReplay(store partyHistory, room, user string) (*partyFinishSnapshot, error) {
	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
	defer cancel()
	data, err := store.LoadParty(ctx, room)
	if err != nil || data == nil {
		return nil, err
	}
	var rows []publicStanding
	if err := json.Unmarshal(data, &rows); err != nil {
		return nil, err
	}
	seats := make([]partySeat, len(rows))
	standings := make([]map[string]any, len(rows))
	member := false
	for i, row := range rows {
		seats[i] = row.partySeat
		standings[i] = row.standing(row.Rank, row.CorrectCount)
		if !row.IsBot && row.UserID == user {
			member = true
		}
	}
	if !member {
		return nil, nil
	}
	sort.Slice(seats, func(i, j int) bool { return seats[i].Seat < seats[j].Seat })
	raw, err := json.Marshal(seats)
	if err != nil {
		return nil, err
	}
	return &partyFinishSnapshot{id: room, seats: raw, payload: map[string]any{"roomId": room, "standings": standings}}, nil
}
