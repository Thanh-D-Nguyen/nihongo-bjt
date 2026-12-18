package main

import (
	"archive/zip"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"
)

func TestBJT832ReadOnlyMediaPreflight(t *testing.T) {
	dir := t.TempDir()
	binary := filepath.Join(dir, "asset-ingest")
	if out, err := exec.Command("go", "build", "-o", binary, ".").CombinedOutput(); err != nil {
		t.Fatalf("build asset-ingest: %v: %s", err, out)
	}
	makeClip := func(name string, args ...string) []byte {
		t.Helper()
		path := filepath.Join(dir, name)
		args = append([]string{"-v", "error", "-nostdin", "-threads", "1"}, args...)
		if out, err := exec.Command("ffmpeg", append(args, path)...).CombinedOutput(); err != nil {
			t.Fatalf("test fixture: %v: %s", err, out)
		}
		data, err := os.ReadFile(path)
		if err != nil {
			t.Fatal(err)
		}
		return data
	}
	mp3 := makeClip("sample.mp3", "-f", "lavfi", "-i", "sine=frequency=400:duration=0.2", "-c:a", "libmp3lame")
	webp := makeClip("sample.webp", "-f", "lavfi", "-i", "color=s=24x24", "-frames:v", "1", "-c:v", "libwebp")
	mp4 := makeClip("sample.mp4", "-f", "lavfi", "-i", "color=s=32x32:d=1", "-f", "lavfi", "-i", "sine=frequency=400:duration=1",
		"-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", "-movflags", "+faststart", "-shortest")
	vtt := []byte("WEBVTT\n\n00:00:00.100 --> 00:00:00.800\nおはようございます。\n")
	type fixtureFile struct {
		Path  string `json:"path"`
		Bytes int    `json:"bytes"`
		SHA   string `json:"sha256"`
	}
	const template = "3ca718ee-10db-42c6-b455-f1a10e78babf"
	const qid = "1c1d4e8f-37a9-480a-a953-96e76a05b9ff"
	const slug = "bjt-j5-practice-v3"
	const question = `{"id":"` + qid + `","prompt":"正しい選択肢はどれですか。","scenario":"ホテルです。","options":[{"key":"B","text":"SECRET_ANSWER_SENTINEL"},{"key":"A","text":"別の選択肢"}],"correctKey":"B"}`
	inventory := filepath.Join(dir, "live.json")
	const validInventory = `{"id":"` + template + `","slug":"` + slug + `","type":"practice","level":"J5","sections":[{"code":"LC_SCENE","questions":[` + question + `]}]}`
	writeInventory := func(body string) {
		t.Helper()
		if err := os.WriteFile(inventory, []byte(body), 0600); err != nil {
			t.Fatal(err)
		}
	}
	makeZIP := func(name, mutation string) string {
		t.Helper()
		path := filepath.Join(dir, name+".zip")
		f, err := os.Create(path)
		if err != nil {
			t.Fatal(err)
		}
		z := zip.NewWriter(f)
		write := func(name string, data []byte) {
			t.Helper()
			w, e := z.Create(name)
			if e != nil {
				t.Fatal(e)
			}
			if _, e = w.Write(data); e != nil {
				t.Fatal(e)
			}
		}
		files := []fixtureFile{}
		for _, item := range []struct {
			name string
			data []byte
		}{
			{"audio/sample.mp3", mp3}, {"visuals/sample.webp", webp}, {"visuals/sample.mp4", mp4}, {"visuals/sample.ja.vtt", vtt},
		} {
			if item.name == "visuals/sample.ja.vtt" && mutation == "no captions" {
				continue
			}
			if item.name == "visuals/sample.ja.vtt" && mutation == "bad timing" {
				item.data = []byte("WEBVTT\n\n00:00:00.200 --> 00:00:03.000\n日本語\n")
			}
			file := fixtureFile{item.name, len(item.data), fmt.Sprintf("%x", sha256.Sum256(item.data))}
			if item.name == "audio/sample.mp3" && mutation == "checksum" {
				file.SHA = strings.Repeat("0", 64)
			}
			if item.name == "audio/sample.mp3" && mutation == "path" {
				file.Path = "audio/../sample.mp3"
			}
			files = append(files, file)
			write(file.Path, item.data)
		}
		source := `{"template":"` + slug + `","source":"https://kiokoto.com/api/quiz/templates/` + template + `/printable","questions":[` +
			strings.Replace(question, `"id":`, `"section":"LC_SCENE","id":`, 1) + `]}`
		write("source-questions.json", []byte(source))
		plan := map[string]any{"status": "offline-pilot-not-published", "sourceTemplate": slug, "source": "https://kiokoto.com/api/quiz/templates/" + template + "/printable",
			"audioAttribution": "Fixture credit", "audioLicense": "https://creativecommons.org/licenses/by/3.0/", "visualProvenance": "Original fixture",
			"questions": []any{map[string]any{"questionId": qid, "section": "LC_SCENE", "originalPromptJa": "正しい選択肢はどれですか。",
				"draftPromptJa": "音声を聞いてください。", "audioScriptJa": "おはようございます。", "explanationVi": "Giải thích thử.", "answerKeyUnchanged": "B", "altJa": "場面です。", "files": files}}}
		if mutation == "no credit" {
			plan["audioAttribution"] = ""
		}
		manifest, err := json.Marshal(plan)
		if err != nil {
			t.Fatal(err)
		}
		write("manifest.json", manifest)
		if err = z.Close(); err != nil {
			t.Fatal(err)
		}
		if err = f.Close(); err != nil {
			t.Fatal(err)
		}
		return path
	}
	writeInventory(validInventory)
	archive := makeZIP("valid", "")
	run := func(z string, extra ...string) (string, error) {
		t.Helper()
		cmd := exec.Command(binary, append([]string{"-zip", z, "-bjt-plan", inventory}, extra...)...)
		out, err := cmd.CombinedOutput()
		return string(out), err
	}
	out, err := run(archive)
	if err != nil || !strings.Contains(out, `"mode":"dry-run"`) || !strings.Contains(out, `"publishable":false`) || !strings.Contains(out, `"fileCount":4`) {
		t.Fatalf("J5 media preflight must validate the unbound draft read-only: %v: %s", err, out)
	}
	if strings.Contains(out, "SECRET_ANSWER_SENTINEL") {
		t.Fatal("preflight echoed answer text")
	}
	for _, mutation := range []string{"checksum", "path", "no captions", "bad timing", "no credit"} {
		if out, err := run(makeZIP("invalid-"+strings.ReplaceAll(mutation, " ", "-"), mutation)); err == nil {
			t.Errorf("accepted invalid %s draft: %s", mutation, out)
		}
	}
	reordered := strings.Replace(validInventory, `{"key":"B","text":"SECRET_ANSWER_SENTINEL"},{"key":"A","text":"別の選択肢"}`, `{"key":"A","text":"別の選択肢"},{"key":"B","text":"SECRET_ANSWER_SENTINEL"}`, 1)
	writeInventory(reordered)
	if out, err := run(archive); reordered == validInventory || err != nil {
		t.Errorf("option order should not invalidate content: %v: %s", err, out)
	}
	for _, change := range []struct{ before, after string }{
		{`"type":"practice"`, `"type":"official"`}, {"SECRET_ANSWER_SENTINEL", "changed choice"}, {"ホテルです。", "changed scenario"}, {`"correctKey":"B"`, `"correctKey":"A"`},
	} {
		writeInventory(strings.Replace(validInventory, change.before, change.after, 1))
		if out, err := run(archive); err == nil {
			t.Errorf("accepted changed snapshot: %s", out)
		}
	}
	writeInventory(validInventory)
	oversized := filepath.Join(dir, "oversized.zip")
	body, err := os.ReadFile(archive)
	if err != nil {
		t.Fatal(err)
	}
	f, err := os.Create(oversized)
	if err != nil {
		t.Fatal(err)
	}
	if _, err := f.WriteAt(body, 25<<20); err != nil {
		t.Fatal(err)
	}
	if err := f.Close(); err != nil {
		t.Fatal(err)
	}
	if out, err := run(oversized); err == nil || !strings.Contains(out, "J5 pilot ZIP exceeds 24 MiB") {
		t.Errorf("oversized ZIP must be rejected before parsing: %v: %s", err, out)
	}
	target := filepath.Join(dir, "must-not-exist")
	if out, err := run(archive, "-apply", "-target", target); err == nil {
		t.Errorf("apply unexpectedly accepted: %s", out)
	}
	if _, err := os.Stat(target); !os.IsNotExist(err) {
		t.Fatalf("read-only validation touched target: %v", err)
	}
}
