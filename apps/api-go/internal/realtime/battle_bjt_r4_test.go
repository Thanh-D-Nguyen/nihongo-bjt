package realtime

import (
	"context"
	"encoding/json"
	"strings"
	"testing"
	"time"
)

func TestBJTR4_BattleDocuments(t *testing.T) {
	db := realtimeTestPool(t)
	store := NewPostgresBattleStore(db)
	ctx := context.Background()
	const image = "/api/media/7d3c3f3e-1111-4c4c-8888-000000000452/stream"
	const audio = "/api/media/7d3c3f3e-1111-4c4c-8888-000000000451/stream"
	for _, tc := range []struct {
		game, section, scenario, want, alt, url string
		recording                               *string
	}{
		{"speed_duel", "RC_INTEGRATED", "議事録「賛成5名、反対2名」", "議事録「賛成5名、反対2名」", "議決に参加した7名", image, nil},
		{"listening_challenge", "LR_DOCUMENT", "月額3万円・5ユーザー「音声のみ」", "月額3万円・5ユーザー「…」", "追加ユーザー1名4千円", image, strPtrR4(audio)},
		{"speed_duel", "RC_INTEGRATED", "行政指導文書", "行政指導文書", "60日以内、90日以内", "https://invalid.example/image", nil},
	} {
		seed := seedPublishedBattleQuestions(t, db, 1)
		if _, err := db.Exec(ctx, `UPDATE assessment.bjt_test_section SET code=$1 WHERE test_id=$2`, tc.section, seed.testID); err != nil {
			t.Fatal(err)
		}
		if _, err := db.Exec(ctx, `UPDATE assessment.bjt_question SET scenario=$1,image_url=$2,image_alt=$3,audio_url=$4,audio_script='非公開' WHERE id=$5`, tc.scenario, tc.url, tc.alt, tc.recording, seed.questionIDs[0]); err != nil {
			t.Fatal(err)
		}
		pool, err := store.loadPoolForGame(ctx, tc.game)
		if err != nil {
			t.Fatal(err)
		}
		found := false
		for _, q := range pool {
			if q.QuestionID != seed.questionIDs[0] {
				continue
			}
			found = true
			wantURL := image
			if tc.url != image {
				wantURL = ""
			}
			checkBattleDocument(t, q, tc.want, tc.alt, wantURL)
			checkBattleDocument(t, q.clientBody("room"), tc.want, tc.alt, wantURL)
			room := &PvpRoomState{Questions: []BattleQuestionPayload{q}, GameType: tc.game, RoundStart: time.Now(), UserID: "p1", OpponentUserID: "p2"}
			for _, status := range []string{"question", "resolving"} {
				room.Status = status
				for _, viewer := range []string{"p1", "p2"} {
					sync := NewBattleHandler(NewHub(), nil).buildPvpResyncLocked(room, viewer)
					if sync.Question == nil {
						t.Fatal("missing resync question")
					}
					checkBattleDocument(t, sync.Question.Question, tc.want, tc.alt, wantURL)
				}
			}
		}
		if !found {
			t.Errorf("loadPoolForGame(%s) omitted %s", tc.game, seed.questionIDs[0])
		}
	}
}

func strPtrR4(s string) *string { return &s }

func checkBattleDocument(t *testing.T, question any, scenario, alt, url string) {
	t.Helper()
	data, err := json.Marshal(question)
	if err != nil {
		t.Fatal(err)
	}
	var doc struct{ Scenario, ImageAlt, ImageURL string }
	if err := json.Unmarshal(data, &doc); err != nil {
		t.Fatal(err)
	}
	if strings.Contains(string(data), "音声のみ") || strings.Contains(string(data), "非公開") {
		t.Errorf("pre-answer %T leaked speech: %s", question, data)
	}
	if doc.Scenario != scenario || doc.ImageAlt != alt || doc.ImageURL != url {
		t.Errorf("pre-answer %T got %+v, want %q, %q, %q", question, doc, scenario, alt, url)
	}
}
