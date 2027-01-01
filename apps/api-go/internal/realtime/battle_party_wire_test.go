package realtime

import (
	"context"
	"encoding/json"
	"testing"
)

func (f *fakeBattleStore) PartyVocabulary(context.Context) ([][3]string, error) {
	var rows [][3]string
	for i, w := range []string{"犬", "猫", "魚", "鳥", "牛", "馬", "猿", "豚"} {
		rows = append(rows, [3]string{w, []string{"chó", "mèo", "cá", "chim", "bò", "ngựa", "khỉ", "lợn"}[i], "N5"})
	}
	return rows, nil
}
func (f *fakeBattleStore) SaveParty(context.Context, string, json.RawMessage) error { return nil }

func TestPartyProtocol(t *testing.T) {
	h := NewBattleHandler(NewHub(), nil)
	h.SetStore(newFakeBattleStore())
	c := &Conn{ID: "c", UserID: "u", Send: make(chan []byte, 32)}
	defer h.OnDisconnect(c)
	for _, pair := range [][3]string{{"party_join", "{}", "party_lobby"}, {"ping", `{"ts":42}`, "pong"}} {
		h.HandleMessage(c, &Message{Event: "battle:" + pair[0], Data: json.RawMessage(pair[1])})
		select {
		case raw := <-c.Send:
			msg, err := Decode(raw)
			if err != nil || msg.Event != "battle:"+pair[2] {
				t.Fatalf("unexpected response %s", raw)
			}
			var data struct {
				TS, ServerNowMs int64
				Phase, RoomID   string
			}
			if err := json.Unmarshal(msg.Data, &data); err != nil {
				t.Fatal(err)
			}
			if pair[0] == "ping" && (data.TS != 42 || data.ServerNowMs == 0) {
				t.Fatal(string(raw))
			}
			if pair[0] == "party_join" && (data.Phase != "waiting" || data.RoomID == "") {
				t.Fatal(string(raw))
			}
		default:
			t.Fatalf("missing party response for %s", pair[0])
		}
	}
}
