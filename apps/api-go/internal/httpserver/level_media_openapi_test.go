package httpserver

import (
	"encoding/json"
	"os"
	"path/filepath"
	"reflect"
	"testing"
)

// Media and study fields the level cards emit must be documented with the
// real type and nullability (review JFIVE-522: imageAlt, exampleImageAlt,
// illustrationAlt, tip and strokeCount were emitted but undocumented).
var levelMediaFields = map[string]string{
	"imageUrl": "string", "imageAlt": "string",
	"exampleImageUrl": "string", "exampleImageAlt": "string",
	"illustrationUrl": "string", "illustrationAlt": "string",
	"tip": "string", "strokeCount": "integer", "glossSource": "string",
}

// emitted marshals v twice: zero (keys that are always present, null when
// unset) and with every pointer set (keys that appear only when present).
func emitted(t *testing.T, v any) (always, present map[string]any) {
	t.Helper()
	decode := func(value any) map[string]any {
		raw, err := json.Marshal(value)
		if err != nil {
			t.Fatal(err)
		}
		var out map[string]any
		if err := json.Unmarshal(raw, &out); err != nil {
			t.Fatal(err)
		}
		return out
	}
	full := reflect.New(reflect.TypeOf(v)).Elem()
	for i := 0; i < full.NumField(); i++ {
		if f := full.Field(i); f.Kind() == reflect.Pointer && f.CanSet() {
			f.Set(reflect.New(f.Type().Elem()))
		}
	}
	return decode(v), decode(full.Interface())
}

func TestLevelCardMediaFieldsAreDocumentedInOpenAPI(t *testing.T) {
	contents, err := os.ReadFile(filepath.Join("..", "..", "..", "..", "docs", "openapi.json"))
	if err != nil {
		t.Fatal(err)
	}
	type property struct {
		Type     string `json:"type"`
		Nullable bool   `json:"nullable"`
	}
	var doc struct {
		Paths map[string]map[string]struct {
			Responses map[string]struct {
				Content map[string]struct {
					Schema struct {
						Items struct {
							Properties map[string]property `json:"properties"`
							Required   []string            `json:"required"`
						} `json:"items"`
					} `json:"schema"`
				} `json:"content"`
			} `json:"responses"`
		} `json:"paths"`
	}
	if err := json.Unmarshal(contents, &doc); err != nil {
		t.Fatal(err)
	}
	for path, card := range map[string]any{
		"/api/levels/{code}/kanji":   levelKanjiCard{},
		"/api/levels/{code}/grammar": levelGrammarCard{},
	} {
		schema := doc.Paths[path]["get"].Responses["200"].Content["application/json"].Schema.Items
		required := map[string]bool{}
		for _, name := range schema.Required {
			required[name] = true
		}
		always, present := emitted(t, card)
		for key, wantType := range levelMediaFields {
			if _, ok := present[key]; !ok {
				continue
			}
			prop, documented := schema.Properties[key]
			if !documented {
				t.Errorf("%s: emitted %q is not documented", path, key)
				continue
			}
			if prop.Type != wantType {
				t.Errorf("%s: %q documented as %q, emitted as %s", path, key, prop.Type, wantType)
			}
			if value, alwaysThere := always[key]; alwaysThere && value == nil && !prop.Nullable {
				t.Errorf("%s: %q is emitted as null but not nullable", path, key)
			}
			if _, alwaysThere := always[key]; alwaysThere && len(schema.Required) > 0 && !required[key] {
				t.Errorf("%s: %q is always emitted but not listed in required", path, key)
			}
		}
	}
}
