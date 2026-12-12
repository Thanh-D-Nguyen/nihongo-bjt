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
	return sceneTestZIP(t, dir, "grammar", "grammar-scenes-20261210", 2163, func(i int) string {
		switch i {
		case 2:
			return "2"
		case 3:
			return "00000000-0000-4000-8000-000000000003"
		case 4:
			return "grammar-4"
		default:
			return grammarTestID(i)
		}
	}, change)
}

func sceneTestZIP(t *testing.T, dir, kind, batch string, count int, itemID func(int) string, change func([]imageResult) []imageResult) string {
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
	items := make([]imageResult, 0, count)
	for i := 1; i <= count; i++ {
		id := itemID(i)
		name := kind + "/" + id + ".webp"
		add("images/"+name, data)
		items = append(items, imageResult{ID: id, Path: name, QC: "PASS", Bytes: len(data), Width: 2, Height: 2})
	}
	if change != nil {
		items = change(items)
	}
	flagged := 0
	for _, item := range items {
		if item.QC == "FLAGGED_REVIEW" {
			flagged++
		}
	}
	manifest, err := json.Marshal(map[string]any{
		"batchId": batch, "totalCount": count, "completedCount": len(items),
		"passCount": len(items) - flagged, "flaggedCount": flagged, "items": items,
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
		"grammar-n2-99999999999999999999": "", "example-n2-5248": "",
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

func TestExampleSceneIngest(t *testing.T) {
	dir := t.TempDir()
	binary := filepath.Join(dir, "asset-ingest")
	if out, err := exec.Command("go", "build", "-o", binary, ".").CombinedOutput(); err != nil {
		t.Fatalf("build asset-ingest: %v\n%s", err, out)
	}
	index := filepath.Join(dir, "active-grammar.tsv")
	var rows strings.Builder
	for i := 1; i < 2161; i++ {
		fmt.Fprintf(&rows, "%d\t00000000-0000-4000-8000-%012d\n", i, i)
	}
	if err := os.WriteFile(index, []byte(rows.String()), 0600); err != nil {
		t.Fatal(err)
	}
	target := filepath.Join(dir, "example-illustrations")
	itemID := func(i int) string { return fmt.Sprintf("example-n%d-%d", i%5+1, i) }
	zipPath := sceneTestZIP(t, dir, "example", "example-scenes-20261210", 2161, itemID, nil)
	expect := func(t *testing.T, zipPath, want string, success bool, options ...string) {
		t.Helper()
		args := []string{"-zip", zipPath, "-target", target, "-example-index", index}
		out, err := exec.Command(binary, append(args, options...)...).CombinedOutput()
		if (err == nil) != success || !strings.Contains(string(out), want) {
			t.Fatalf("example ingest %v = %v\n%s, want %q", options, err, out, want)
		}
	}
	t.Run("unknown key", func(t *testing.T) {
		expect(t, zipPath, "unknown or inactive example item: \""+itemID(2161)+"\"", false)
		expect(t, zipPath, "unreviewed=[2161] not-missing=[]", false)
	})
	t.Run("missing-list must match exactly", func(t *testing.T) {
		expect(t, zipPath, "unreviewed=[] not-missing=[2160]", false, "-example-missing", "2160,2161", "-apply")
	})
	t.Run("strict factory IDs", func(t *testing.T) {
		for _, invalid := range []string{"grammar-n2-1", "example-n6-1", "example-n2-01", "1"} {
			bad := sceneTestZIP(t, t.TempDir(), "example", "example-scenes-20261210", 2161, func(i int) string {
				if i == 1 {
					return invalid
				}
				return itemID(i)
			}, nil)
			expect(t, bad, fmt.Sprintf("unrecognized example item ID %q", invalid), false, "-example-missing", "2161")
		}
	})
	expect(t, zipPath, "entries=2162 unique=2161 unmatched=1 pending=2161 apply=false", true, "-example-missing", "2161")
	if _, err := os.Stat(target); !os.IsNotExist(err) {
		t.Fatalf("preflight must leave target absent, stat error = %v", err)
	}
	expect(t, zipPath, "entries=2162 unique=2161 unmatched=1 pending=2161 apply=true", true, "-example-missing", "2161", "-apply")
	data, err := os.ReadFile(filepath.Join(target, "00000000-0000-4000-8000-000000000001.webp"))
	if err != nil || hex.EncodeToString(data) != grammarFixtureWebP {
		t.Fatalf("canonical UUID file is missing or differs from source: %v", err)
	}
	expect(t, zipPath, "entries=2162 unique=2161 unmatched=1 pending=0 apply=true", true, "-example-missing", "2161", "-apply")
}

func TestIncludeFlaggedScenes(t *testing.T) {
	dir := t.TempDir()
	binary := filepath.Join(dir, "asset-ingest")
	if out, err := exec.Command("go", "build", "-o", binary, ".").CombinedOutput(); err != nil {
		t.Fatalf("build asset-ingest: %v\n%s", err, out)
	}
	for _, tc := range []struct {
		kind  string
		count int
	}{
		{"grammar", 2163},
		{"example", 2161},
	} {
		t.Run(tc.kind, func(t *testing.T) {
			batch := tc.kind + "-scenes-20261210"
			itemID := func(i int) string { return fmt.Sprintf("%s-n%d-%d", tc.kind, i%5+1, i) }
			fixture := func(qc string) string {
				return sceneTestZIP(t, t.TempDir(), tc.kind, batch, tc.count, itemID, func(items []imageResult) []imageResult {
					items[0].QC = qc
					return items
				})
			}
			target := filepath.Join(t.TempDir(), "media")
			index := filepath.Join(t.TempDir(), "active-grammar.tsv")
			var rows strings.Builder
			for i := 1; i <= tc.count; i++ {
				fmt.Fprintf(&rows, "%d\t00000000-0000-4000-8000-%012d\n", i, i)
			}
			if err := os.WriteFile(index, []byte(rows.String()), 0600); err != nil {
				t.Fatal(err)
			}
			run := func(zipPath string, options ...string) (string, error) {
				args := []string{"-zip", zipPath, "-target", target, "-" + tc.kind + "-index", index, "-apply"}
				out, err := exec.Command(binary, append(args, options...)...).CombinedOutput()
				return string(out), err
			}
			readRegistry := func(suffix string) sceneRegistry {
				t.Helper()
				data, err := os.ReadFile(filepath.Join(target, batch+suffix))
				if err != nil {
					t.Fatal(err)
				}
				var registry sceneRegistry
				if err := json.Unmarshal(data, &registry); err != nil {
					t.Fatal(err)
				}
				return registry
			}
			zipPath := fixture("FLAGGED_REVIEW")
			const uuid = "00000000-0000-4000-8000-000000000001"
			name := uuid + ".webp"
			imagePath := filepath.Join(target, name)
			out, err := run(zipPath)
			if err != nil || !strings.Contains(out, fmt.Sprintf("publishable=%d flagged=1", tc.count-1)) {
				t.Fatalf("default ingest = %v\n%s", err, out)
			}
			if _, err := os.Stat(imagePath); !os.IsNotExist(err) {
				t.Fatalf("default ingest must withhold flagged scene, stat error = %v", err)
			}
			for _, entry := range readRegistry(".registry.json").Entries {
				if entry.File == name || entry.QC == "FLAGGED_REVIEW" {
					t.Fatalf("default registry includes flagged scene: %+v", entry)
				}
			}
			out, err = run(zipPath, "-include-flagged")
			if err != nil || !strings.Contains(out, fmt.Sprintf("publishable=%d flagged=1", tc.count)) || strings.Contains(out, "withheld by factory QC") {
				t.Fatalf("opt-in ingest = %v\n%s", err, out)
			}
			data, err := os.ReadFile(imagePath)
			if err != nil || hex.EncodeToString(data) != grammarFixtureWebP {
				t.Fatalf("opt-in WebP is missing or differs from source: %v", err)
			}
			registry := readRegistry(".include-flagged.registry.json")
			if len(registry.Entries) != tc.count {
				t.Fatalf("opt-in registry has %d entries, want %d", len(registry.Entries), tc.count)
			}
			if entry := registry.Entries[0]; entry.File != name || entry.GrammarID != uuid || entry.ID != itemID(1) || entry.QC != "FLAGGED_REVIEW" {
				t.Fatalf("opt-in registry does not preserve flagged scene provenance: %+v", entry)
			}
			out, err = run(zipPath, "-include-flagged")
			if err != nil || !strings.Contains(out, "pending=0") {
				t.Fatalf("replayed opt-in ingest = %v\n%s", err, out)
			}
			unknownZIP := fixture("UNKNOWN")
			for _, option := range []string{"-include-flagged=false", "-include-flagged"} {
				out, err := run(unknownZIP, option)
				if err == nil || !strings.Contains(out, `unrecognized QC status "UNKNOWN"`) {
					t.Fatalf("ingest with %s must reject unknown QC, got %v\n%s", option, err, out)
				}
			}
		})
	}
}
