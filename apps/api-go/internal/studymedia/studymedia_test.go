package studymedia

import (
	"encoding/json"
	"os"
	"path/filepath"
	"testing"
)

func str(s string) *string { return &s }

func deref(p *string) any {
	if p == nil {
		return nil
	}
	return *p
}

// Moved from httpserver.TestWordAlt (unchanged assertions).
func TestWordAlt(t *testing.T) {
	url, reading, meaning := "/image", "あう", "gặp"
	if alt := WordAlt(&url, "会う", &reading, &meaning); alt == nil || *alt != "Ảnh minh họa cho từ 会う (あう) — gặp" || WordAlt(nil, "会う", nil, nil) != nil {
		t.Fatal(alt)
	}
}

// Review J5 R1 P1-3: Hán Việt is a reading, not a meaning; cards and alt use
// the real gloss only. Moved from httpserver (same cases and expectations).
func TestKanjiCardGlossSeparatesMeaningFromHanViet(t *testing.T) {
	for _, tc := range []struct {
		name            string
		hanViet, gloss  *string
		display, source any
		alt             string
	}{
		{"gloss present", str("TRIỀU"), str(" buổi sáng "), "buổi sáng", "gloss", "Ảnh minh họa kanji 朝 — buổi sáng"},
		{"gloss null", str("TRIỀU"), nil, "TRIỀU", "han_viet", "Ảnh minh họa kanji 朝"},
		{"gloss whitespace", str("TRIỀU"), str(" \t　"), "TRIỀU", "han_viet", "Ảnh minh họa kanji 朝"},
		{"nothing", nil, str(" "), nil, nil, "Ảnh minh họa kanji 朝"},
	} {
		t.Run(tc.name, func(t *testing.T) {
			display, source, meaning := KanjiGloss(tc.gloss, tc.hanViet)
			alt := KanjiAlt(str("/k.webp"), "朝", meaning)
			if deref(display) != tc.display || deref(source) != tc.source || deref(alt) != tc.alt {
				t.Errorf("got glossVi=%v glossSource=%v alt=%v, want %v %v %q", deref(display), deref(source), deref(alt), tc.display, tc.source, tc.alt)
			}
		})
	}
	if got := RealGloss(str("　 ")); got != nil {
		t.Errorf("whitespace gloss = %q, want nil", *got)
	}
}

// Review J5 R2 P2.2: every glossSource value KanjiGloss emits, including JSON
// null, must validate against the documented kanji card schema.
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
	for _, tc := range []struct {
		name           string
		hanViet, gloss *string
	}{
		{"gloss", str("TRIỀU"), str("buổi sáng")},
		{"han_viet", str("TRIỀU"), nil},
		{"null", nil, nil},
	} {
		t.Run(tc.name, func(t *testing.T) {
			_, source, _ := KanjiGloss(tc.gloss, tc.hanViet)
			value := deref(source)
			// OpenAPI 3.0.3: nullable does not bypass enum, so null must be listed.
			if value == nil && !schema.Nullable {
				t.Errorf("%s: null glossSource but schema is not nullable", tc.name)
			}
			listed := false
			for _, allowed := range schema.Enum {
				listed = listed || allowed == value
			}
			if !listed {
				t.Errorf("%s: glossSource %v not in enum %v", tc.name, value, schema.Enum)
			}
		})
	}
}
