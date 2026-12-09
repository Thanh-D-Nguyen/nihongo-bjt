package main

import (
	"encoding/json"
	"os"
	"path/filepath"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/ttsaudio"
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

func TestSentenceCreditsFollowPublishedManifestRow(t *testing.T) {
	first := audioItem{ID: "first", Folder: "clips"}
	first.Example.Sentence = "会議です。"
	duplicate := first
	duplicate.ID = "duplicate"
	duplicate.Example.Source = json.RawMessage(`{"author":"Later source"}`)
	credited := audioItem{ID: "credited", Folder: "clips"}
	credited.Example.Sentence = "明日です。"
	credited.Example.Source = json.RawMessage(`{"author":"Published source"}`)
	assets, err := audioClips("audio-vocab", []audioItem{first, duplicate, credited})
	if err != nil {
		t.Fatal(err)
	}
	credits := make(map[string]struct{ Author string })
	if err := json.Unmarshal(assets[0].generated, &credits); err != nil {
		t.Fatal(err)
	}
	if _, ok := credits[ttsaudio.KokoroFilename("sentence", first.Example.Sentence)]; ok {
		t.Error("a duplicate source must not be credited for the first row's clip")
	}
	if got := credits[ttsaudio.KokoroFilename("sentence", credited.Example.Sentence)].Author; got != "Published source" {
		t.Errorf("published clip credit = %q, want Published source", got)
	}
}

func TestImageQCRequiresImagePayload(t *testing.T) {
	// An extended 1×1 WebP canvas with no image chunk.
	canvasOnly := []byte("RIFF\x16\x00\x00\x00WEBPVP8X\x0a\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00")
	result := imageResult{Bytes: len(canvasOnly), Width: 1, Height: 1}
	if result.valid(canvasOnly) {
		t.Error("QC accepted an extended WebP without image payload")
	}
}

func TestWordClipsKeepDistinctCanonicalReadings(t *testing.T) {
	items := []audioItem{
		{ID: "single", Folder: "clips", Word: "毎月", Reading: "まいげつ"},
		{ID: "multiple", Folder: "clips", Word: "毎月", Reading: "まいげつ; まいつき"},
	}
	assets, err := audioClips("audio-vocab", items)
	if err != nil {
		t.Fatal(err)
	}
	for i, clip := range []asset{assets[1], assets[3]} {
		if want := ttsaudio.KokoroFilename("word", items[i].Word, items[i].Reading); clip.name != want {
			t.Errorf("asset for %q = %q, want %q", items[i].Reading, clip.name, want)
		}
	}
}
