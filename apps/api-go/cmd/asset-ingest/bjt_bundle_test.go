package main

import (
	"flag"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"
)

func TestBJTBundleIncomplete(t *testing.T) {
	if os.Getenv("BJT_BUNDLE_TEST_CHILD") == "1" {
		flag.CommandLine = flag.NewFlagSet("asset-ingest", flag.ExitOnError)
		os.Args = []string{"asset-ingest", "-bjt-bundle", os.Getenv("BJT_TEST_ROOT")}
		main()
		return
	}
	root := t.TempDir()
	if err := os.WriteFile(filepath.Join(root, "manifest.json"), []byte("[]"), 0600); err != nil {
		t.Fatal(err)
	}
	cmd := exec.Command(os.Args[0], "-test.run=^TestBJTBundleIncomplete$")
	cmd.Env = append(os.Environ(), "BJT_BUNDLE_TEST_CHILD=1", "BJT_TEST_ROOT="+root, "DATABASE_URL=")
	output, err := cmd.CombinedOutput()
	if err == nil || !strings.Contains(string(output), "expected 846 questions") {
		t.Fatalf("incomplete bundle must be rejected before database access, got %s", output)
	}
}

func TestBJTIngestRequiresValidManifest(t *testing.T) {
	if os.Getenv("BJT_INGEST_CHILD") == "1" {
		flag.CommandLine = flag.NewFlagSet("asset-ingest", flag.ExitOnError)
		os.Args = []string{"asset-ingest", "-bjt-ingest", "dry-run", "-bjt-bundle", os.Getenv("BJT_TEST_ROOT"), "-bjt-source", "missing"}
		main()
		return
	}
	root := t.TempDir()
	if err := os.WriteFile(filepath.Join(root, "manifest.json"), []byte("[]"), 0600); err != nil {
		t.Fatal(err)
	}
	cmd := exec.Command(os.Args[0], "-test.run=^TestBJTIngestRequiresValidManifest$")
	cmd.Env = append(os.Environ(), "BJT_INGEST_CHILD=1", "BJT_TEST_ROOT="+root, "DATABASE_URL=")
	b, err := cmd.CombinedOutput()
	if err == nil || !strings.Contains(string(b), "expected 846 questions") {
		t.Fatalf("ingest dry-run for empty manifest = %s, want rejection before database access", b)
	}
}
