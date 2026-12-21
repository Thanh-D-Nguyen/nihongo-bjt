package bjtbundle

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"os"
	"os/exec"
	"path/filepath"
	"strconv"
	"strings"
	"testing"
)

func TestBJTRequirements(t *testing.T) {
	for _, tc := range []struct {
		section, prompt, alt string
		audio, image         bool
	}{
		{"LC_SCENE", "文", "", true, true}, {"LC_STATEMENT", "文", "", true, false},
		{"LC_STATEMENT", "文", "絵", true, true}, {"LR_DOCUMENT", "文", "", true, true},
		{"RC_INTEGRATED", "文", "", false, true}, {"RC_EXPRESSION", "社内報に「文」", "", false, true},
		{"RC_EXPRESSION", "文\n本文", "", false, true}, {"RC_VOCAB_GRAMMAR", "文", "", false, false},
	} {
		q := bundleSource{Section: tc.section, Prompt: tc.prompt, Alt: tc.alt}
		if a, b := q.required(); a != tc.audio || b != tc.image {
			t.Errorf("%v: got %v %v", tc, a, b)
		}
	}
}

func TestBJTMediaValidation(t *testing.T) {
	dir := t.TempDir()
	id := "f390a4e8-f1ef-4196-ba26-ada8673ad125"
	if err := os.Mkdir(filepath.Join(dir, "visuals"), 0700); err != nil {
		t.Fatal(err)
	}
	// Lossless 1200 x 680 test image. The runtime only needs a decoder.
	data, err := base64.StdEncoding.DecodeString("UklGRkIAAABXRUJQVlA4TDUAAAAvr8SpAAcQEf0PACjS//8U0f/U//73v//973//+9///ve///3vf//73//+97///e9///vfUAA=")
	if err != nil {
		t.Fatal(err)
	}
	path := "visuals/" + id + ".webp"
	if err = os.WriteFile(filepath.Join(dir, path), data, 0600); err != nil {
		t.Fatal(err)
	}
	f := bundleFile{Path: path, Bytes: len(data), SHA256: bundleSHA(data), Width: 1200, Height: 680, Alt: "表", Prompt: "表の組版", License: "original-generated", Provider: "fixture", Model: "webp"}
	if err = f.verify(dir, id, false, ""); err != nil {
		t.Fatal(err)
	}
	src := bundleSource{ID: id, Section: "RC_INTEGRATED", Prompt: "資料"}
	m := bundleRow{ID: id, Section: src.Section, ImageRequired: true, Image: &f}
	var b bytes.Buffer
	if err = checkBundleRows(dir, []bundleSource{src}, []bundleRow{m}, &b); err != nil || !strings.Contains(b.String(), `"ImageValid":1`) {
		t.Fatal(err, b.String())
	}
	copyID := "899aae61-2377-44fe-800a-3a6238e93e18"
	other := f
	other.Path = "visuals/" + copyID + ".webp"
	if err = os.WriteFile(filepath.Join(dir, other.Path), data, 0600); err != nil {
		t.Fatal(err)
	}
	q2, m2 := src, m
	q2.ID, m2.ID, m2.Image, q2.Prompt = copyID, copyID, &other, "別の資料"
	if err = checkBundleRows(dir, []bundleSource{src, q2}, []bundleRow{m, m2}, &b); err == nil || !strings.Contains(err.Error(), "duplicate hash") {
		t.Fatal("unrelated hash reuse")
	}
	for _, change := range []func(*bundleFile){
		func(x *bundleFile) { x.Width = 1100 }, func(x *bundleFile) { x.Width = 900 }, func(x *bundleFile) { x.SHA256 = "wrong" },
		func(x *bundleFile) { x.Path = "../" + path }, func(x *bundleFile) { x.License = "" },
	} {
		bad := f
		change(&bad)
		if bad.verify(dir, id, false, "") == nil {
			t.Fatal("accepted invalid visual")
		}
	}
}

func TestBJTRejectSilentOrShort(t *testing.T) {
	for _, sound := range []string{"anullsrc", "sine=frequency=440"} {
		data, err := exec.Command("ffmpeg", "-v", "error", "-f", "lavfi", "-i", sound, "-af", "volume=4dB", "-t", "2", "-f", "mp3", "-").Output()
		if err != nil {
			t.Fatal(err)
		}
		if strings.HasPrefix(sound, "sine") {
			if err = checkSpoken(data, "音声の測定", 2, -18.2); err != nil {
				t.Fatal(err)
			}
		} else if checkSpoken(data, "音声の測定", 2, -18.2) == nil {
			t.Fatal("accepted silence")
		}
		if err = checkSpoken(data, strings.Repeat("あ", 90), 2, -18); err == nil {
			t.Fatal("accepted silence or truncated clip")
		}
	}
}

func TestBJTCountAndDrift(t *testing.T) {
	const id = "f390a4e8-f1ef-4196-ba26-ada8673ad125"
	src := bundleSource{ID: id, Section: "LC_SCENE", Test: "sample"}
	row := bundleRow{ID: id, Section: src.Section, Test: src.Test, AudioRequired: true, ImageRequired: true}
	var b bytes.Buffer
	if err := checkBundleRows("", []bundleSource{src}, []bundleRow{row}, &b); err == nil || !strings.Contains(b.String(), `"AudioValid":0`) {
		t.Fatal("missing items not reported")
	}
	row.AudioRequired = false
	if err := checkBundleRows("", []bundleSource{src}, []bundleRow{row}, &b); err == nil || !strings.Contains(err.Error(), "drift") {
		t.Fatal("requirement drift accepted")
	}
	src.Section = "RC_VOCAB_GRAMMAR"
	row.Section = src.Section
	row.ImageRequired = false
	if err := checkBundleRows("", []bundleSource{src}, []bundleRow{row}, &b); err != nil {
		t.Fatal(err)
	}
}

func TestBJTBundleWrongSnapshot(t *testing.T) {
	dir := t.TempDir()
	var b bytes.Buffer
	path := filepath.Join(dir, "manifest.json")
	if Validate(dir, path, &b) == nil {
		t.Fatal("missing manifest")
	}
	data, err := json.Marshal(make([]bundleRow, 846))
	if err != nil {
		t.Fatal(err)
	}
	if err = os.WriteFile(path, data, 0600); err != nil {
		t.Fatal(err)
	}
	if err = Validate(dir, path, &b); err == nil || !strings.Contains(err.Error(), "wrong published") {
		t.Fatal("unanchored export")
	}
	if err = Validate(dir, "", &b); err == nil {
		t.Fatal("missing source")
	}
	if checkSpoken(nil, "テスト", 5, -18) == nil || checkSpoken(nil, "no Japanese", 5, -18) == nil {
		t.Fatal("bad clip")
	}
}

func TestBJTUnknownMetadata(t *testing.T) {
	for _, raw := range []string{`{"status":"unexpected"}`, `{"audio":{"rightsStatus":"maybe"}}`} {
		var m bundleRow
		if err := json.Unmarshal([]byte(raw), &m); err != nil {
			t.Fatal(err)
		}
		m.ID = "q"
		m.Section = "LC_STATEMENT"
		m.AudioRequired = true
		if err := checkBundleRows("", []bundleSource{{ID: "q", Section: m.Section}}, []bundleRow{m}, new(bytes.Buffer)); err == nil || !(strings.Contains(err.Error(), "rights") || strings.Contains(err.Error(), "status")) {
			t.Errorf("unrecognized metadata %s: got %v", raw, err)
		}
	}
}

func TestBJTPinAndIdentity(t *testing.T) {
	root := t.TempDir()
	path := filepath.Join(root, "manifest.json")
	rows := make([]bundleRow, 846)
	for i := range rows {
		rows[i].Index = i
	}
	raw, err := json.Marshal(rows)
	if err != nil {
		t.Fatal(err)
	}
	if err = os.WriteFile(path, raw, 0600); err != nil {
		t.Fatal(err)
	}
	for _, pin := range []string{"", strings.Repeat("a", 64)} {
		if err := Validate(root, path, new(bytes.Buffer), pin); err == nil || !strings.Contains(err.Error(), "wrong published") {
			t.Fatalf("bad SHA %q: %v", pin, err)
		}
	}
	// Correct override passes the source check, but never authorizes new anchors.
	if err := Validate(root, path, new(bytes.Buffer), strings.ToUpper(bundleSHA(raw))); err == nil || !strings.Contains(err.Error(), "UUID order") {
		t.Fatalf("overridden snapshot with duplicate UUIDs: %v", err)
	}
	rows[0].Section = "changed"
	if err := checkAnchors(make([]bundleSource, 846), rows); err == nil {
		t.Fatal("accepted section drift")
	}
	if err := checkAnchors(make([]bundleSource, 845), rows); err == nil {
		t.Fatal("accepted short source")
	}
}

func TestBJTNarrationAndRights(t *testing.T) {
	root := t.TempDir()
	f := &bundleFile{Provider: "ElevenLabs", Path: "audio/q.mp3", Model: "model", License: "original-generated"}
	m := bundleRow{ID: "q", Section: "LC_STATEMENT", AudioRequired: true, Audio: f}
	for _, status := range []string{"ready", "recorded", "awaiting-narration"} {
		m.Status = status
		err := checkBundleRows(root, []bundleSource{{ID: "q", Section: m.Section}}, []bundleRow{m}, new(bytes.Buffer))
		if err == nil || !strings.Contains(err.Error(), "media directory") {
			t.Fatalf("status %q should still check MP3, got %v", status, err)
		}
	}
	for _, v := range []string{"VERIFIED", "NOT_VERIFIED", "unrecognized"} {
		side := *f
		side.RightsStatus = json.RawMessage(`"` + v + `"`)
		data, err := json.Marshal([]bundleRow{{ID: m.ID, Section: m.Section, Audio: &side}})
		if err != nil {
			t.Fatal(err)
		}
		if err = os.WriteFile(filepath.Join(root, "audio-manifest.json"), data, 0600); err != nil {
			t.Fatal(err)
		}
		n, err := audioRights(root, []bundleRow{m})
		if (err != nil) != (v == "unrecognized") || n.VerifiedAudio != 0 {
			t.Fatalf("rights %q: verified %+v err %v", v, n, err)
		}
	}
}

func TestBJTP1_4Evidence(t *testing.T) {
	root := t.TempDir()
	const audio = `{"provider":"ElevenLabs","license":"ElevenLabs commercial","model":"M","voices":{"N":"v"},"signature":"abc","rightsStatus":"VERIFIED"}`
	for _, change := range []string{"none", "absent", "missingMain", "missingSide", "commercial", "M", "v", "abc", "duplicate"} {
		t.Run(change, func(t *testing.T) {
			main, side := audio, audio
			missing := func(s string) string { return strings.Replace(s, `,"rightsStatus":"VERIFIED"`, "", 1) }
			switch change {
			case "missingMain":
				main = missing(main)
			case "missingSide":
				side = missing(side)
			case "none", "absent", "duplicate":
			default:
				side = strings.Replace(side, change+`"`, change+`x"`, 1)
			}
			row := func(s string) string { return `{"id":"q","audio":` + s + `}` }
			data := "[" + row(side) + "]"
			if change == "absent" {
				data = "[]"
			}
			if change == "duplicate" {
				data = "[" + row(side) + "," + row(side) + "]"
			}
			var m bundleRow
			if err := json.Unmarshal([]byte(row(main)), &m); err != nil {
				t.Fatal(err)
			}
			if err := os.WriteFile(filepath.Join(root, "audio-manifest.json"), []byte(data), 0600); err != nil {
				t.Fatal(err)
			}
			n, err := audioRights(root, []bundleRow{m})
			if (n.VerifiedAudio == 1 && err == nil) != (change == "none") {
				t.Fatalf("audioRights(%s)=%+v,%v; only identical verified pair should qualify", change, n, err)
			}
		})
	}
}

func TestBJTP1_4ImageAndCounts(t *testing.T) {
	root := t.TempDir()
	img := &bundleFile{Provider: "kiokoto-editorial", License: "original-generated"}
	for _, status := range []string{"", " nOt_VerIfIeD ", "VERIFIED"} {
		if status != "" {
			img.RightsStatus = json.RawMessage(`"` + status + `"`)
		}
		e, err := audioRights(root, []bundleRow{{Image: img}})
		if err != nil || (e.VerifiedImages == 1) != (status == "VERIFIED") {
			t.Fatalf("image evidence(%q)=%+v,%v", status, e, err)
		}
	}
	p := Plan{Complete: true, Evidence: Evidence{"sha", 504, 504, 600}}
	if reasons := p.Blockers(); len(reasons) != 0 {
		t.Fatal(reasons)
	}
	p.SidecarRows--
	if len(p.Blockers()) == 0 {
		t.Error("503 sidecar rows allowed")
	}
}

func TestBJTP1_1LC(t *testing.T) {
	const id = "f390a4e8-f1ef-4196-ba26-ada8673ad125"
	var q bundleSource
	if err := json.Unmarshal([]byte(`{"options":[{"key":"B","text":"△△"},{"key":"A","text":"USB","is_correct":true},{"key":"C","text":"○○"},{"key":"D","text":"資料→表"}]}`), &q); err != nil {
		t.Fatal(err)
	}
	q.ID, q.Section = id, "LC_SCENE"
	for i, texts := range [][]string{{"ユーエスビー", "さんかくさんかく", "まるまる", "資料、表"}, {"資料、表", "さんかくさんかく", "ユーエスビー", "まるまる"}} {
		var turns []map[string]string
		for j, text := range texts {
			texts[j] = string(rune('1'+j)) + "番。" + text + "。"
			turns = append(turns, map[string]string{"text": texts[j]})
		}
		data, err := json.Marshal(map[string]any{"turns": turns, "script": strings.Join(texts, "\n")})
		var m bundleRow
		if err != nil || json.Unmarshal(data, &m) != nil {
			t.Fatal("invalid fixture")
		}
		m.ID, m.Section = id, q.Section
		p, err := stagePlan([]bundleSource{q}, []bundleRow{m}, "sha")
		if err != nil {
			t.Fatal(err)
		}
		if strings.Contains(strings.Join(p.Blockers(), " "), "LC") != (i == 0) {
			t.Errorf("LC order %d: blockers %v, want reject ABCD only", i, p.Blockers())
		}
	}
}

func TestBJTP1_4FullInventory(t *testing.T) {
	root := t.TempDir()
	rows := make([]bundleRow, 846)
	for i := range rows {
		rows[i].ID, rows[i].Index = strconv.Itoa(i), i
		if i < 504 {
			rows[i].Audio = &bundleFile{Provider: "ElevenLabs", License: "ElevenLabs commercial", Model: "eleven_flash_v2_5", Voices: map[string]string{"N": "v"}, RightsStatus: json.RawMessage(`"VERIFIED"`)}
		}
		if i < 600 {
			rows[i].Image = &bundleFile{Provider: "kiokoto-editorial", License: "original-generated", RightsStatus: json.RawMessage(`"VERIFIED"`)}
		}
	}
	for _, n := range []int{504, 503, 0} {
		data, err := json.Marshal(rows[:n])
		if err != nil || os.WriteFile(filepath.Join(root, "audio-manifest.json"), data, 0600) != nil {
			t.Fatal("write inventory")
		}
		e, err := audioRights(root, rows)
		p := Plan{Complete: true, Evidence: e}
		if err != nil || e.VerifiedAudio != n || e.VerifiedImages != 600 || e.SidecarSHA != bundleSHA(data) || (len(p.Blockers()) == 0) != (n == 504) {
			t.Fatalf("inventory(%d)=%+v %v blockers %v", n, e, err, p.Blockers())
		}
	}
}
