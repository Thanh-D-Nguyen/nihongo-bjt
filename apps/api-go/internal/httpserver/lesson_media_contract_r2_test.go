package httpserver

import (
	"encoding/json"
	"os"
	"path/filepath"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/ttsaudio"
)

// Review J5 R2 P2.2: every glossSource the handler really emits, including
// JSON null, must validate against the documented kanji card schema.
func TestKanjiGlossSourceOpenAPIAcceptsEveryEmittedValue(t *testing.T) {
	contents, err := os.ReadFile(filepath.Join("..", "..", "..", "..", "docs", "openapi.json"))
	if err != nil {
		t.Fatal(err)
	}
	var doc struct {
		Paths map[string]map[string]struct {
			Responses map[string]struct {
				Content map[string]struct {
					Schema struct {
						Items struct {
							Properties map[string]struct {
								Type     string `json:"type"`
								Nullable bool   `json:"nullable"`
								Enum     []any  `json:"enum"`
							} `json:"properties"`
						} `json:"items"`
					} `json:"schema"`
				} `json:"content"`
			} `json:"responses"`
		} `json:"paths"`
	}
	if err := json.Unmarshal(contents, &doc); err != nil {
		t.Fatal(err)
	}
	schema, ok := doc.Paths["/api/levels/{code}/kanji"]["get"].Responses["200"].Content["application/json"].Schema.Items.Properties["glossSource"]
	if !ok || schema.Type != "string" || len(schema.Enum) == 0 {
		t.Fatalf("glossSource schema missing or untyped: %+v", schema)
	}
	str := func(s string) *string { return &s }
	for _, tc := range []struct {
		name           string
		hanViet, gloss *string
	}{
		{"gloss", str("TRIỀU"), str("buổi sáng")},
		{"han_viet", str("TRIỀU"), nil},
		{"null", nil, nil},
	} {
		t.Run(tc.name, func(t *testing.T) {
			card := levelKanjiCard{Character: "月", MeaningVi: tc.hanViet}
			setKanjiCardGloss(&card, tc.gloss)
			raw, err := json.Marshal(card)
			if err != nil {
				t.Fatal(err)
			}
			var payload map[string]any
			if err := json.Unmarshal(raw, &payload); err != nil {
				t.Fatal(err)
			}
			value, present := payload["glossSource"]
			if !present {
				t.Fatalf("payload %s has no glossSource", raw)
			}
			// OpenAPI 3.0.3: nullable does not bypass enum, so null must be listed.
			if value == nil && !schema.Nullable {
				t.Errorf("payload %s: null glossSource but schema is not nullable", raw)
			}
			if _, isString := value.(string); value != nil && !isString {
				t.Errorf("payload %s: glossSource is not a string", raw)
			}
			listed := false
			for _, allowed := range schema.Enum {
				listed = listed || allowed == value
			}
			if !listed {
				t.Errorf("payload %s: glossSource %v not in enum %v", raw, value, schema.Enum)
			}
		})
	}
}

// Review J5 R2 P2.3: without a local clip, an activity keeps its stored URL
// only with generated status, provider provenance and an HTTPS URL that has a
// host; examples keep any HTTPS URL with a host.
func TestLessonAudioFallbackRequiresProvenanceAndHost(t *testing.T) {
	r := ttsaudio.Resolver{Dir: t.TempDir(), BaseURL: "/api/media/tts-audio"}
	const legacy = "https://cdn.example/legacy.mp3"
	data, err := lessonAudio(json.RawMessage(`{
		"activities":[
			{"id":"valid","audioScript":"はい。","audioAssetStatus":"generated","audioProvider":"provider","audioUrl":"`+legacy+`"},
			{"id":"no-status","audioScript":"はい。","audioProvider":"provider","audioUrl":"`+legacy+`"},
			{"id":"null-status","audioScript":"はい。","audioAssetStatus":null,"audioProvider":"provider","audioUrl":"`+legacy+`"},
			{"id":"no-provider","audioScript":"はい。","audioAssetStatus":"generated","audioUrl":"`+legacy+`"},
			{"id":"blank-provider","audioScript":"はい。","audioAssetStatus":"generated","audioProvider":"  ","audioUrl":"`+legacy+`"},
			{"id":"no-host","audioScript":"はい。","audioAssetStatus":"generated","audioProvider":"provider","audioUrl":"https://"},
			{"id":"path-only","audioScript":"はい。","audioAssetStatus":"generated","audioProvider":"provider","audioUrl":"https:///a.mp3"},
			{"id":"unparsable","audioScript":"はい。","audioAssetStatus":"generated","audioProvider":"provider","audioUrl":"https://cdn.example/%zz"}
		],
		"examples":[
			{"japanese":"はい。","audioUrl":"`+legacy+`"},
			{"japanese":"はい。","audioUrl":"https://"},
			{"japanese":"はい。","audioUrl":"https:///a.mp3"},
			{"japanese":"はい。","audioUrl":"http://cdn.example/a.mp3"}
		]}`), r)
	if err != nil {
		t.Fatal(err)
	}
	var got map[string][]map[string]any
	if err := json.Unmarshal(data, &got); err != nil {
		t.Fatal(err)
	}
	for _, row := range got["activities"] {
		id := row["id"].(string)
		var want any
		if id == "valid" {
			want = legacy
		}
		if row["audioUrl"] != want {
			t.Errorf("activity %s audioUrl = %v, want %v", id, row["audioUrl"], want)
		}
	}
	for i, want := range []any{legacy, nil, nil, nil} {
		if got["examples"][i]["audioUrl"] != want {
			t.Errorf("example %d audioUrl = %v, want %v", i, got["examples"][i]["audioUrl"], want)
		}
	}
}
