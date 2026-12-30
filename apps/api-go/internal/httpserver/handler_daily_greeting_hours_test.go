package httpserver

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"net/url"
	"testing"
	"time"
)

// Report #51: the "greeting for the time of day" showed お疲れさまです all
// afternoon. Daytime is こんにちは; お疲れさまです belongs to the end of the
// working day. Every UTC offset is checked so every hour of the day is covered.
func TestDailyHomeGreetingFollowsTheHour(t *testing.T) {
	for offset := -12; offset <= 14; offset++ {
		zone := "Etc/GMT"
		if offset > 0 {
			zone = fmt.Sprintf("Etc/GMT-%d", offset)
		} else if offset < 0 {
			zone = fmt.Sprintf("Etc/GMT+%d", -offset)
		}
		location, err := time.LoadLocation(zone)
		if err != nil {
			t.Fatal(err)
		}
		hour := time.Now().In(location).Hour()
		want := "こんばんは"
		switch {
		case hour >= 5 && hour < 11:
			want = "おはようございます"
		case hour >= 11 && hour < 17:
			want = "こんにちは"
		case hour >= 17 && hour < 22:
			want = "お疲れさまです"
		}
		rr := httptest.NewRecorder()
		dailyHomeHandler(nil, testLogger()).ServeHTTP(rr, httptest.NewRequest(http.MethodGet, "/api/daily/home?timeZone="+url.QueryEscape(zone), nil))
		var payload struct {
			Greeting struct {
				Japanese string `json:"japanese"`
			} `json:"greeting"`
		}
		if err := json.Unmarshal(rr.Body.Bytes(), &payload); err != nil {
			t.Fatal(err)
		}
		if payload.Greeting.Japanese != want {
			t.Fatalf("greeting at %02d:00 (%s) = %s; want %s", hour, zone, payload.Greeting.Japanese, want)
		}
	}
}
