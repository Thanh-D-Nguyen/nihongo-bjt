package httpserver

import "testing"

// TestKanjiIllustrationURLResolution covers the Phase 2 asset registry:
// the technique-test egg resolves to its pinned upstream URL; nil, empty
// and unknown ids resolve to nil so clients render the placeholder.
func TestKanjiIllustrationURLResolution(t *testing.T) {
	if got := kanjiIllustrationURL(nil); got != nil {
		t.Fatalf("nil assetId should resolve to nil, got %v", *got)
	}
	empty := ""
	if got := kanjiIllustrationURL(&empty); got != nil {
		t.Fatalf("empty assetId should resolve to nil, got %v", *got)
	}
	unknown := "kanji-illustration/does-not-exist"
	if got := kanjiIllustrationURL(&unknown); got != nil {
		t.Fatalf("unknown assetId should resolve to nil, got %v", *got)
	}
	egg := "test/fluent-emoji-3d/egg"
	got := kanjiIllustrationURL(&egg)
	if got == nil {
		t.Fatal("test egg assetId should resolve to a URL")
	}
	want := "https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Egg/3D/egg_3d.png"
	if *got != want {
		t.Fatalf("egg URL mismatch:\n got %s\nwant %s", *got, want)
	}
}
