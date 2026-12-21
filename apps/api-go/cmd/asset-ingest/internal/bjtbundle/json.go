package bjtbundle

import (
	"bytes"
	"encoding/json"
	"fmt"
	"strings"
	"unicode"
)

// DecodeJSON checks every object, including raw provenance and unknown fields,
// before encoding/json can merge duplicate fields or replace earlier evidence.
func DecodeJSON(raw []byte, dst any) error {
	d := json.NewDecoder(bytes.NewReader(raw))
	d.UseNumber()
	if err := checkValue(d); err != nil {
		return err
	}
	return json.Unmarshal(raw, dst)
}

func checkValue(d *json.Decoder) error {
	token, err := d.Token()
	if err != nil {
		return err
	}
	delim, ok := token.(json.Delim)
	if !ok {
		return nil
	}
	seen := map[string]bool{}
	for d.More() {
		if delim == '{' {
			token, err := d.Token()
			if err != nil {
				return err
			}
			key, ok := token.(string)
			if !ok {
				return fmt.Errorf("invalid JSON object key %v", token)
			}
			// Walk the same Unicode simple-fold cycle used by encoding/json.
			folded := strings.Map(func(r rune) rune {
				for next := unicode.SimpleFold(r); next > r; next = unicode.SimpleFold(r) {
					r = next
				}
				return unicode.SimpleFold(r)
			}, key)
			if seen[folded] {
				return fmt.Errorf("duplicate JSON key %q", key)
			}
			seen[folded] = true
		}
		if err := checkValue(d); err != nil {
			return err
		}
	}
	_, err = d.Token()
	return err
}
