package httpserver

import (
	"strings"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
)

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

// TestKanjiIllustrationAllTwentyAssetsRegistered verifies that all 20 kanji
// group cards have registered Microsoft Fluent Emoji 3D (MIT) assets pinned to
// commit e8a613a0baedbca8f144fa70950714f2583318a8 with complete provenance.
func TestKanjiIllustrationAllTwentyAssetsRegistered(t *testing.T) {
	const pinnedPrefix = "https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/"
	expected := map[string]string{
		"fluent-emoji-3d/cooked-rice":           pinnedPrefix + "Cooked%20rice/3D/cooked_rice_3d.png",
		"fluent-emoji-3d/droplet":               pinnedPrefix + "Droplet/3D/droplet_3d.png",
		"fluent-emoji-3d/teacup-without-handle": pinnedPrefix + "Teacup%20without%20handle/3D/teacup_without_handle_3d.png",
		"fluent-emoji-3d/sake":                  pinnedPrefix + "Sake/3D/sake_3d.png",
		"fluent-emoji-3d/cut-of-meat":           pinnedPrefix + "Cut%20of%20meat/3D/cut_of_meat_3d.png",
		"fluent-emoji-3d/egg":                   pinnedPrefix + "Egg/3D/egg_3d.png",
		"fluent-emoji-3d/fish":                  pinnedPrefix + "Fish/3D/fish_3d.png",
		"fluent-emoji-3d/salt":                  pinnedPrefix + "Salt/3D/salt_3d.png",
		"fluent-emoji-3d/beans":                 pinnedPrefix + "Beans/3D/beans_3d.png",
		"fluent-emoji-3d/sheaf-of-rice":         pinnedPrefix + "Sheaf%20of%20rice/3D/sheaf_of_rice_3d.png",
		"fluent-emoji-3d/cat":                   pinnedPrefix + "Cat/3D/cat_3d.png",
		"fluent-emoji-3d/dog":                   pinnedPrefix + "Dog/3D/dog_3d.png",
		"fluent-emoji-3d/bird":                  pinnedPrefix + "Bird/3D/bird_3d.png",
		"fluent-emoji-3d/cow":                   pinnedPrefix + "Cow/3D/cow_3d.png",
		"fluent-emoji-3d/horse":                 pinnedPrefix + "Horse/3D/horse_3d.png",
		"fluent-emoji-3d/ewe":                   pinnedPrefix + "Ewe/3D/ewe_3d.png",
		"fluent-emoji-3d/pig":                   pinnedPrefix + "Pig/3D/pig_3d.png",
		"fluent-emoji-3d/rabbit":                pinnedPrefix + "Rabbit/3D/rabbit_3d.png",
		"fluent-emoji-3d/bear":                  pinnedPrefix + "Bear/3D/bear_3d.png",
		"fluent-emoji-3d/rooster":               pinnedPrefix + "Rooster/3D/rooster_3d.png",
	}

	for id, wantURL := range expected {
		assetID := id
		got := kanjiIllustrationURL(&assetID)
		if got == nil {
			t.Fatalf("expected registered URL for %s, got nil", id)
		}
		if *got != wantURL {
			t.Fatalf("URL mismatch for %s:\n got %s\nwant %s", id, *got, wantURL)
		}
		meta, ok := kanjiIllustrationAssets[id]
		if !ok {
			t.Fatalf("registry entry missing for %s", id)
		}
		if meta.License != "MIT" {
			t.Fatalf("asset %s must declare MIT license, got %q", id, meta.License)
		}
		if !strings.Contains(meta.Source, "e8a613a0baedbca8f144fa70950714f2583318a8") {
			t.Fatalf("asset %s Source must pin commit e8a613a0baedbca8f144fa70950714f2583318a8, got %q", id, meta.Source)
		}
	}
}

func TestResolveKanjiIllustrationURLPriorityAndSafety(t *testing.T) {
	base := "https://kiokoto.com/api/media/kanji-illustrations"
	orig := "kanji-illustrations/u7c73.webp"
	emoji := "fluent-emoji-3d/cooked-rice"
	traversal := "kanji-illustrations/../etc/passwd.webp"
	badExt := "kanji-illustrations/u7c73.png"
	httpsDirect := "https://cdn.kiokoto.com/kanji/u7c73.webp"

	// Original image_path beats temporary Fluent Emoji 3D.
	got := resolveKanjiIllustrationURL("米", &orig, &emoji, base)
	if got == nil || *got != base+"/u7c73.webp" {
		t.Fatalf("original image_path must beat emoji, got %v", got)
	}

	// Absent image_path falls back to Fluent Emoji 3D.
	got = resolveKanjiIllustrationURL("米", nil, &emoji, base)
	if got == nil || !strings.Contains(*got, "cooked_rice_3d.png") {
		t.Fatalf("expected Fluent Emoji fallback, got %v", got)
	}

	// Traversal or non-webp image_path fails closed and falls back cleanly.
	if res := resolveKanjiImagePathURL(&traversal, base); res != nil {
		t.Fatalf("traversal path must resolve to nil, got %q", *res)
	}
	if res := resolveKanjiImagePathURL(&badExt, base); res != nil {
		t.Fatalf("non-webp path must resolve to nil, got %q", *res)
	}

	// Direct https URL in image_path is accepted safely.
	if res := resolveKanjiImagePathURL(&httpsDirect, base); res == nil || *res != httpsDirect {
		t.Fatalf("direct https URL mismatch: got %v", res)
	}

	// Base URL resolution precedence: explicit > WEB_PUBLIC_URL > relative.
	t.Setenv("KANJI_ILLUSTRATION_BASE_URL", "")
	t.Setenv("WEB_PUBLIC_URL", "")
	if got := kanjiIllustrationBaseURL(nil); got != "/api/media/kanji-illustrations" {
		t.Fatalf("default base URL=%q want /api/media/kanji-illustrations", got)
	}
	if got := kanjiIllustrationBaseURL(&config.Config{WebPublicURL: "https://kiokoto.com/"}); got != "https://kiokoto.com/api/media/kanji-illustrations" {
		t.Fatalf("web public base URL=%q", got)
	}
	if got := kanjiIllustrationBaseURL(&config.Config{
		WebPublicURL:             "https://kiokoto.com",
		KanjiIllustrationBaseURL: "https://assets.kiokoto.com/kanji/",
	}); got != "https://assets.kiokoto.com/kanji" {
		t.Fatalf("explicit CDN base URL=%q", got)
	}
}
