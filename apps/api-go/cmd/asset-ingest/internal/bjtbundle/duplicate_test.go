package bjtbundle

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestBJTR2_P1_4DuplicateJSON(t *testing.T) {
	for _, file := range []string{"manifest.json", "audio-manifest.json", "export.json"} {
		for _, first := range []string{"NOT_VERIFIED", "VERIFIED"} {
			second := "VERIFIED"
			if first == second {
				second = "NOT_VERIFIED"
			}
			for _, key := range []string{"rightsStatus", "RightsStatus"} {
				t.Run(file+"/"+first+"/"+key, func(t *testing.T) {
					root := t.TempDir()
					const row = `{"id":"q","audio":{"provider":"ElevenLabs","model":"M","voices":{"N":"v"},"license":"ElevenLabs commercial","rightsStatus":"VERIFIED"}}`
					data := []byte("[" + strings.Replace(row, `"rightsStatus":"VERIFIED"`, fmt.Sprintf(`"rightsStatus":%q,"%s":%q`, first, key, second), 1) + "]")
					if err := os.WriteFile(filepath.Join(root, file), data, 0600); err != nil {
						t.Fatal(err)
					}
					var err error
					if file == "audio-manifest.json" {
						var m bundleRow
						if err := json.Unmarshal([]byte(row), &m); err != nil {
							t.Fatal(err)
						}
						e, readErr := audioRights(root, []bundleRow{m})
						if e.VerifiedAudio != 0 {
							t.Errorf("duplicate rights verified %d audio, want 0", e.VerifiedAudio)
						}
						err = readErr
					} else {
						if file == "export.json" {
							manifest := "[" + strings.Repeat("{},", 845) + "{}]"
							if err := os.WriteFile(filepath.Join(root, "manifest.json"), []byte(manifest), 0600); err != nil {
								t.Fatal(err)
							}
						}
						_, err = Inspect(root, filepath.Join(root, "export.json"), true, bundleSHA(data))
					}
					if err == nil || !strings.Contains(err.Error(), "duplicate") || !strings.Contains(err.Error(), key) {
						t.Errorf("reading %s: got %v, want duplicate key %q", file, err, key)
					}
				})
			}
		}
	}
}
