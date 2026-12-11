package main

import (
	"archive/zip"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"
)

func TestGrammarSceneIngest(t *testing.T) {
	dir := t.TempDir()
	binary := filepath.Join(dir, "asset-ingest")
	if out, err := exec.Command("go", "build", "-o", binary, ".").CombinedOutput(); err != nil {
		t.Fatalf("build asset-ingest: %v\n%s", err, out)
	}
	zipPath := grammarTestZIP(t, dir, nil)
	index := filepath.Join(dir, "active-grammar.tsv")
	var rows strings.Builder
	for i := 1; i <= 2162; i++ {
		fmt.Fprintf(&rows, "%d\t00000000-0000-4000-8000-%012d\n", i, i)
	}
	if err := os.WriteFile(index, []byte(rows.String()), 0600); err != nil {
		t.Fatal(err)
	}
	target := filepath.Join(dir, "media")
	run := func(zipPath string, opts ...string) (string, error) {
		args := []string{"-zip", zipPath, "-target", target, "-grammar-index", index}
		out, err := exec.Command(binary, append(args, opts...)...).CombinedOutput()
		return string(out), err
	}
	out, err := run(zipPath)
	if err == nil || !strings.Contains(out, "unknown or inactive grammar item") || !strings.Contains(out, grammarTestID(2163)) {
		t.Fatalf("ingest must report unknown grammar IDs, got %v\n%s", err, out)
	}
	expect := func(t *testing.T, zipPath, want string, opts ...string) {
		t.Helper()
		out, err := run(zipPath, opts...)
		if (err == nil) != strings.HasPrefix(want, "entries=") || !strings.Contains(out, want) {
			t.Fatalf("ingest %v = %v\n%s, want %q", opts, err, out, want)
		}
	}
	t.Run("validation", func(t *testing.T) {
		for _, tc := range []struct {
			name, want string
			change     func([]imageResult) []imageResult
		}{
			{"incomplete", "expected 2163 completed", func(items []imageResult) []imageResult { return items[:2162] }},
			{"duplicate", "duplicate grammar item", func(items []imageResult) []imageResult {
				items[1].ID = items[0].ID
				return items
			}},
			{"unsafe path", "unsafe image path", func(items []imageResult) []imageResult {
				items[0].Path = "../grammar-1.webp"
				return items
			}},
			{"dimension mismatch", "invalid media", func(items []imageResult) []imageResult {
				items[0].Width = 99
				return items
			}},
		} {
			t.Run(tc.name, func(t *testing.T) {
				expect(t, grammarTestZIP(t, t.TempDir(), tc.change), tc.want, "-grammar-missing", "2163", "-apply")
			})
		}
		expect(t, zipPath, "missing IDs differ from -grammar-missing: unreviewed=[] not-missing=[2162]", "-grammar-missing", "2163,2162", "-apply")
	})
	expect(t, zipPath, "entries=2164 unique=2163 unmatched=1 pending=2163 apply=false", "-grammar-missing", "2163")
	if _, err := os.Stat(target); !os.IsNotExist(err) {
		t.Fatalf("preflight and failed apply must leave target absent, stat error = %v", err)
	}
	expect(t, zipPath, "entries=2164 unique=2163 unmatched=1 pending=2163 apply=true", "-grammar-missing", "2163", "-apply")
	filename := filepath.Join(target, "00000000-0000-4000-8000-000000000001.webp")
	data, err := os.ReadFile(filename)
	if err != nil || hex.EncodeToString(data) != grammarFixtureWebP {
		t.Fatalf("canonical UUID file is missing or differs from source: %v", err)
	}
	expect(t, zipPath, "entries=2164 unique=2163 unmatched=1 pending=0 apply=true", "-grammar-missing", "2163", "-apply")
	if err := os.WriteFile(filename, []byte("existing conflicting asset"), 0600); err != nil {
		t.Fatal(err)
	}
	expect(t, zipPath, "different media already exists", "-grammar-missing", "2163", "-apply")
}

const grammarFixtureWebP = "524946463c000000574542505650382030000000d001009d012a0200020002003425a00274ba01f80003b000fef0e8f7ff20b96175c8d7ff203fe32a7c654ff8f2000000"

func grammarTestZIP(t *testing.T, dir string, change func([]imageResult) []imageResult) string {
	t.Helper()
	data, err := hex.DecodeString(grammarFixtureWebP)
	if err != nil {
		t.Fatal(err)
	}
	file, err := os.Create(filepath.Join(dir, "complete.zip"))
	if err != nil {
		t.Fatal(err)
	}
	defer file.Close()
	z := zip.NewWriter(file)
	add := func(path string, data []byte) {
		t.Helper()
		w, err := z.CreateHeader(&zip.FileHeader{Name: path, Method: zip.Store})
		if err != nil {
			t.Fatal(err)
		}
		if _, err := w.Write(data); err != nil {
			t.Fatal(err)
		}
	}
	items := make([]imageResult, 0, 2163)
	for i := 1; i <= 2163; i++ {
		id := grammarTestID(i)
		switch i {
		case 2:
			id = "2"
		case 3:
			id = "00000000-0000-4000-8000-000000000003"
		case 4:
			id = "grammar-4"
		}
		name := "grammar/" + id + ".webp"
		add("images/"+name, data)
		items = append(items, imageResult{ID: id, Path: name, QC: "PASS", Bytes: len(data), Width: 2, Height: 2})
	}
	if change != nil {
		items = change(items)
	}
	manifest, err := json.Marshal(map[string]any{
		"batchId": "grammar-scenes-20261210", "totalCount": 2163, "completedCount": len(items),
		"passCount": len(items), "flaggedCount": 0, "items": items,
	})
	if err != nil {
		t.Fatal(err)
	}
	add("results_manifest.json", manifest)
	if err := z.Close(); err != nil {
		t.Fatal(err)
	}
	return file.Name()
}

// grammarTestID returns the image factory item ID for source key n:
// grammar-n<level>-<source key>, as emitted in results_manifest.json.
func grammarTestID(n int) string {
	return fmt.Sprintf("grammar-n%d-%d", n%5+1, n)
}

func TestGrammarItemKey(t *testing.T) {
	const uuid = "00000000-0000-4000-8000-000000000003"
	for id, want := range map[string]string{
		"grammar-n2-5248": "5248", "grammar-n1-1": "1", "grammar-n5-2163": "2163",
		"5248": "5248", "grammar-5248": "5248", uuid: uuid, "grammar-" + uuid: uuid,
		"grammar-n0-5248": "", "grammar-n6-5248": "", "grammar-N2-5248": "", "grammar-n2-0": "",
		"grammar-n2-05248": "", "grammar-n2-": "", "grammar-n2": "", "grammar-n2-5248-1": "",
		"grammar-n2-5248.webp": "", "grammar-n2-" + uuid: "", "n2-5248": "", "0": "", "": "",
		"grammar-n2-99999999999999999999": "",
	} {
		if got := grammarItemKey(id); got != want {
			t.Errorf("grammarItemKey(%q) = %q, want %q", id, got, want)
		}
	}
	if _, err := readGrammarIndex(strings.NewReader("grammar-n2-5248\t" + uuid + "\n")); err == nil {
		t.Error("index must reject level-prefixed source keys")
	}
	if index, err := readGrammarIndex(strings.NewReader("5248\t" + uuid + "\n")); err != nil || index["5248"] != uuid {
		t.Errorf("index must accept numeric source keys: %v %v", index, err)
	}
}
