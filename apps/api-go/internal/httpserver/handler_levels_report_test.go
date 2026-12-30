package httpserver

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
)

// Report #39 and #10: lessons list kanji counted from their own words, and
// beginner lesson titles carry furigana for the words the dictionary knows.
func TestLevelLessons_CountKanjiAndGiveTitleFurigana(t *testing.T) {
	db := testPool(t)
	lessonID, lexemeID := newUUID(t), newUUID(t)
	slug := "report-kanji-" + lessonID[:8]
	t.Cleanup(func() {
		_, _ = db.Exec(context.Background(), `DELETE FROM curriculum.bjt_lesson WHERE id=$1`, lessonID)
		_, _ = db.Exec(context.Background(), `DELETE FROM content.lexeme WHERE id=$1`, lexemeID)
	})
	if _, err := db.Exec(context.Background(), `INSERT INTO content.lexeme (id,headword,reading,jlpt_level,status,created_at,updated_at)
		VALUES ($1,'鱻驫','せんひょう','N5','active',now(),now())`, lexemeID); err != nil {
		t.Fatalf("seed lexeme: %v", err)
	}
	if _, err := db.Exec(context.Background(), `INSERT INTO curriculum.bjt_lesson
		(id,level_code,sort_order,slug,title_vi,title_ja,lesson_content,status,published_at,updated_at)
		VALUES ($1,'J5',987654,$2,'Bài kiểm thử','鱻驫のテスト',
		'{"vocabulary":[{"japanese":"鱻驫","reading":"せんひょう"},{"japanese":"驫馫","reading":"ひょうきん"}]}'::jsonb,'published',now(),now())`, lessonID, slug); err != nil {
		t.Fatalf("seed lesson: %v", err)
	}
	router := NewRouter(withLevelReadLimiter(Dependencies{Config: &config.Config{}, Logger: testLogger(), DBPool: db, RateLimiter: levelTestRateLimiter(t)}, levelTestRateLimiter(t)))
	rr := httptest.NewRecorder()
	router.ServeHTTP(rr, httptest.NewRequest(http.MethodGet, "/api/levels/J5/lessons", nil))
	if rr.Code != http.StatusOK {
		t.Fatalf("lessons status = %d: %s", rr.Code, rr.Body.String())
	}
	var rows []struct {
		ID              string `json:"id"`
		KanjiCount      int    `json:"kanjiCount"`
		TitleJaFurigana []struct {
			Text    string `json:"text"`
			Reading string `json:"reading"`
		} `json:"titleJaFurigana"`
	}
	if err := json.Unmarshal(rr.Body.Bytes(), &rows); err != nil {
		t.Fatalf("decode lessons: %v", err)
	}
	for _, row := range rows {
		if row.ID != lessonID {
			continue
		}
		if row.KanjiCount != 3 {
			t.Fatalf("lesson kanji count = %d; want 3 distinct kanji from its words", row.KanjiCount)
		}
		found := false
		for _, segment := range row.TitleJaFurigana {
			if segment.Text == "鱻驫" && segment.Reading == "せんひょう" {
				found = true
			}
		}
		if !found {
			t.Fatalf("title furigana = %+v; want 鱻驫 read せんひょう", row.TitleJaFurigana)
		}
		return
	}
	t.Fatalf("seeded lesson missing from %s", rr.Body.String())
}

// Report #40: a level code with "+" sent encoded in the path is still found.
func TestLevelLessons_AcceptsEncodedPlusCode(t *testing.T) {
	db := testPool(t)
	router := NewRouter(withLevelReadLimiter(Dependencies{Config: &config.Config{}, Logger: testLogger(), DBPool: db, RateLimiter: levelTestRateLimiter(t)}, levelTestRateLimiter(t)))
	for _, path := range []string{"/api/levels/J1%2B/lessons", "/api/levels/J1%2B"} {
		rr := httptest.NewRecorder()
		router.ServeHTTP(rr, httptest.NewRequest(http.MethodGet, path, nil))
		if rr.Code != http.StatusOK {
			t.Fatalf("%s status = %d: %s", path, rr.Code, rr.Body.String())
		}
	}
}
