package httpserver

// Kanji illustration asset registry (SPEC 2.4 / 4.2): the single place that
// turns an illustrationAssetId stored on kanji_group_member into the public
// URL clients load. Every entry carries provenance (source, license, pinned
// upstream revision) because media requires provenance/license metadata.
// An assetId with no registry entry resolves to no URL: clients then render
// the Phase 1 typographic placeholder — never a broken image.
//
// Production illustrations will be original watercolor artwork, self-hosted,
// and registered here the same way. The only entry today is a TECHNIQUE TEST
// asset for the Phase 2 first card and must not ship as production art.
type kanjiIllustrationAsset struct {
	URL     string
	Source  string
	License string
	Note    string
}

var kanjiIllustrationAssets = map[string]kanjiIllustrationAsset{
	// TECHNIQUE TEST ONLY — Microsoft Fluent Emoji 3D "Egg", used to prove
	// the illustration pipeline end to end for the first card 卵.
	// Source: microsoft/fluentui-emoji, assets/Egg/3D/egg_3d.png, pinned at
	// commit e8a613a0baedbca8f144fa70950714f2583318a8.
	// License: MIT (Copyright (c) Microsoft Corporation) — the full MIT
	// notice and provenance record live in
	// docs/kanji-illustrations/TEST-ASSET-FLUENT-EMOJI.md.
	"test/fluent-emoji-3d/egg": {
		URL:     "https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Egg/3D/egg_3d.png",
		Source:  "microsoft/fluentui-emoji assets/Egg/3D/egg_3d.png @ e8a613a0baedbca8f144fa70950714f2583318a8",
		License: "MIT",
		Note:    "Technique test only; replace with original watercolor art before production.",
	},
}

// kanjiIllustrationURL resolves an assetId to its public URL, or nil when
// the id is empty or unknown (clients fall back to the placeholder).
func kanjiIllustrationURL(assetID *string) *string {
	if assetID == nil || *assetID == "" {
		return nil
	}
	asset, ok := kanjiIllustrationAssets[*assetID]
	if !ok {
		return nil
	}
	url := asset.URL
	return &url
}
