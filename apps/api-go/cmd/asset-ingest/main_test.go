package main

import (
	"os"
	"path/filepath"
	"testing"
)

func TestAssetPublisherIsIdempotentAndPreservesConflictingFiles(t *testing.T) {
	dir := t.TempDir()
	const name = "asset.mp3"
	first := []byte("approved asset")
	for range 2 {
		if err := publish(dir, name, first); err != nil {
			t.Fatal(err)
		}
	}
	if err := publish(dir, name, []byte("different asset")); err == nil {
		t.Fatal("a conflicting asset must fail without overwriting the existing file")
	}
	data, err := os.ReadFile(filepath.Join(dir, name))
	if err != nil || string(data) != string(first) {
		t.Fatalf("published bytes = %q (%v)", data, err)
	}
}
