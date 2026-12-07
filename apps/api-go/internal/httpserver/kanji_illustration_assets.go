package httpserver

// Kanji illustration asset registry (SPEC 2.4 / 4.2): the single place that
// turns an illustrationAssetId stored on kanji_group_member into the public
// URL clients load. Every entry carries provenance (source, license, pinned
// upstream revision) because media requires provenance/license metadata.
// An assetId with no registry entry resolves to no URL: clients then render
// the Phase 1 typographic placeholder — never a broken image.
//
// Current illustrations use Microsoft Fluent Emoji 3D (MIT License, Copyright
// (c) Microsoft Corporation) pinned at upstream commit
// e8a613a0baedbca8f144fa70950714f2583318a8. Full provenance, SHA-256 digests,
// and the verbatim MIT license notice live in
// docs/kanji-illustrations/FLUENT-EMOJI-MIT-ASSETS.md.
type kanjiIllustrationAsset struct {
	URL     string
	Source  string
	License string
	Note    string
}

const (
	fluentEmojiPinnedCommit = "e8a613a0baedbca8f144fa70950714f2583318a8"
	fluentEmojiRawBase      = "https://raw.githubusercontent.com/microsoft/fluentui-emoji/" + fluentEmojiPinnedCommit + "/assets/"
)

var kanjiIllustrationAssets = map[string]kanjiIllustrationAsset{
	// Group 1: an-uong (Ăn uống / 食べ物・飲み物)
	"fluent-emoji-3d/cooked-rice": {
		URL:     fluentEmojiRawBase + "Cooked%20rice/3D/cooked_rice_3d.png",
		Source:  "microsoft/fluentui-emoji assets/Cooked rice/3D/cooked_rice_3d.png @ " + fluentEmojiPinnedCommit,
		License: "MIT",
		Note:    "Kanji 米 (こめ, gạo); Microsoft Fluent Emoji 3D Cooked rice.",
	},
	"fluent-emoji-3d/droplet": {
		URL:     fluentEmojiRawBase + "Droplet/3D/droplet_3d.png",
		Source:  "microsoft/fluentui-emoji assets/Droplet/3D/droplet_3d.png @ " + fluentEmojiPinnedCommit,
		License: "MIT",
		Note:    "Kanji 水 (みず, nước); Microsoft Fluent Emoji 3D Droplet.",
	},
	"fluent-emoji-3d/teacup-without-handle": {
		URL:     fluentEmojiRawBase + "Teacup%20without%20handle/3D/teacup_without_handle_3d.png",
		Source:  "microsoft/fluentui-emoji assets/Teacup without handle/3D/teacup_without_handle_3d.png @ " + fluentEmojiPinnedCommit,
		License: "MIT",
		Note:    "Kanji 茶 (ちゃ, trà); Microsoft Fluent Emoji 3D Teacup without handle.",
	},
	"fluent-emoji-3d/sake": {
		URL:     fluentEmojiRawBase + "Sake/3D/sake_3d.png",
		Source:  "microsoft/fluentui-emoji assets/Sake/3D/sake_3d.png @ " + fluentEmojiPinnedCommit,
		License: "MIT",
		Note:    "Kanji 酒 (さけ, rượu); Microsoft Fluent Emoji 3D Sake.",
	},
	"fluent-emoji-3d/cut-of-meat": {
		URL:     fluentEmojiRawBase + "Cut%20of%20meat/3D/cut_of_meat_3d.png",
		Source:  "microsoft/fluentui-emoji assets/Cut of meat/3D/cut_of_meat_3d.png @ " + fluentEmojiPinnedCommit,
		License: "MIT",
		Note:    "Kanji 肉 (にく, thịt); Microsoft Fluent Emoji 3D Cut of meat.",
	},
	"fluent-emoji-3d/egg": {
		URL:     fluentEmojiRawBase + "Egg/3D/egg_3d.png",
		Source:  "microsoft/fluentui-emoji assets/Egg/3D/egg_3d.png @ " + fluentEmojiPinnedCommit,
		License: "MIT",
		Note:    "Kanji 卵 (たまご, trứng); Microsoft Fluent Emoji 3D Egg.",
	},
	"fluent-emoji-3d/fish": {
		URL:     fluentEmojiRawBase + "Fish/3D/fish_3d.png",
		Source:  "microsoft/fluentui-emoji assets/Fish/3D/fish_3d.png @ " + fluentEmojiPinnedCommit,
		License: "MIT",
		Note:    "Kanji 魚 (さかな, cá); Microsoft Fluent Emoji 3D Fish.",
	},
	"fluent-emoji-3d/salt": {
		URL:     fluentEmojiRawBase + "Salt/3D/salt_3d.png",
		Source:  "microsoft/fluentui-emoji assets/Salt/3D/salt_3d.png @ " + fluentEmojiPinnedCommit,
		License: "MIT",
		Note:    "Kanji 塩 (しお, muối); Microsoft Fluent Emoji 3D Salt.",
	},
	"fluent-emoji-3d/beans": {
		URL:     fluentEmojiRawBase + "Beans/3D/beans_3d.png",
		Source:  "microsoft/fluentui-emoji assets/Beans/3D/beans_3d.png @ " + fluentEmojiPinnedCommit,
		License: "MIT",
		Note:    "Kanji 豆 (まめ, đậu); Microsoft Fluent Emoji 3D Beans.",
	},
	"fluent-emoji-3d/sheaf-of-rice": {
		URL:     fluentEmojiRawBase + "Sheaf%20of%20rice/3D/sheaf_of_rice_3d.png",
		Source:  "microsoft/fluentui-emoji assets/Sheaf of rice/3D/sheaf_of_rice_3d.png @ " + fluentEmojiPinnedCommit,
		License: "MIT",
		Note:    "Kanji 麦 (むぎ, lúa mì); Microsoft Fluent Emoji 3D Sheaf of rice (golden grain/wheat stalk).",
	},

	// Group 2: dong-vat (Động vật / 動物)
	"fluent-emoji-3d/cat": {
		URL:     fluentEmojiRawBase + "Cat/3D/cat_3d.png",
		Source:  "microsoft/fluentui-emoji assets/Cat/3D/cat_3d.png @ " + fluentEmojiPinnedCommit,
		License: "MIT",
		Note:    "Kanji 猫 (ねこ, mèo); Microsoft Fluent Emoji 3D Cat.",
	},
	"fluent-emoji-3d/dog": {
		URL:     fluentEmojiRawBase + "Dog/3D/dog_3d.png",
		Source:  "microsoft/fluentui-emoji assets/Dog/3D/dog_3d.png @ " + fluentEmojiPinnedCommit,
		License: "MIT",
		Note:    "Kanji 犬 (いぬ, chó); Microsoft Fluent Emoji 3D Dog.",
	},
	"fluent-emoji-3d/bird": {
		URL:     fluentEmojiRawBase + "Bird/3D/bird_3d.png",
		Source:  "microsoft/fluentui-emoji assets/Bird/3D/bird_3d.png @ " + fluentEmojiPinnedCommit,
		License: "MIT",
		Note:    "Kanji 鳥 (とり, chim); Microsoft Fluent Emoji 3D Bird.",
	},
	"fluent-emoji-3d/cow": {
		URL:     fluentEmojiRawBase + "Cow/3D/cow_3d.png",
		Source:  "microsoft/fluentui-emoji assets/Cow/3D/cow_3d.png @ " + fluentEmojiPinnedCommit,
		License: "MIT",
		Note:    "Kanji 牛 (うし, bò); Microsoft Fluent Emoji 3D Cow.",
	},
	"fluent-emoji-3d/horse": {
		URL:     fluentEmojiRawBase + "Horse/3D/horse_3d.png",
		Source:  "microsoft/fluentui-emoji assets/Horse/3D/horse_3d.png @ " + fluentEmojiPinnedCommit,
		License: "MIT",
		Note:    "Kanji 馬 (うま, ngựa); Microsoft Fluent Emoji 3D Horse.",
	},
	"fluent-emoji-3d/ewe": {
		URL:     fluentEmojiRawBase + "Ewe/3D/ewe_3d.png",
		Source:  "microsoft/fluentui-emoji assets/Ewe/3D/ewe_3d.png @ " + fluentEmojiPinnedCommit,
		License: "MIT",
		Note:    "Kanji 羊 (ひつじ, cừu); Microsoft Fluent Emoji 3D Ewe.",
	},
	"fluent-emoji-3d/pig": {
		URL:     fluentEmojiRawBase + "Pig/3D/pig_3d.png",
		Source:  "microsoft/fluentui-emoji assets/Pig/3D/pig_3d.png @ " + fluentEmojiPinnedCommit,
		License: "MIT",
		Note:    "Kanji 豚 (ぶた, lợn, heo); Microsoft Fluent Emoji 3D Pig.",
	},
	"fluent-emoji-3d/rabbit": {
		URL:     fluentEmojiRawBase + "Rabbit/3D/rabbit_3d.png",
		Source:  "microsoft/fluentui-emoji assets/Rabbit/3D/rabbit_3d.png @ " + fluentEmojiPinnedCommit,
		License: "MIT",
		Note:    "Kanji 兎 (うさぎ, thỏ); Microsoft Fluent Emoji 3D Rabbit.",
	},
	"fluent-emoji-3d/bear": {
		URL:     fluentEmojiRawBase + "Bear/3D/bear_3d.png",
		Source:  "microsoft/fluentui-emoji assets/Bear/3D/bear_3d.png @ " + fluentEmojiPinnedCommit,
		License: "MIT",
		Note:    "Kanji 熊 (くま, gấu); Microsoft Fluent Emoji 3D Bear.",
	},
	"fluent-emoji-3d/rooster": {
		URL:     fluentEmojiRawBase + "Rooster/3D/rooster_3d.png",
		Source:  "microsoft/fluentui-emoji assets/Rooster/3D/rooster_3d.png @ " + fluentEmojiPinnedCommit,
		License: "MIT",
		Note:    "Kanji 鶏 (にわとり, gà); Microsoft Fluent Emoji 3D Rooster.",
	},

	// Legacy Phase 2 technique-test alias retained for backward compatibility
	// with existing contract tests (see docs/kanji-illustrations/TEST-ASSET-FLUENT-EMOJI.md).
	"test/fluent-emoji-3d/egg": {
		URL:     fluentEmojiRawBase + "Egg/3D/egg_3d.png",
		Source:  "microsoft/fluentui-emoji assets/Egg/3D/egg_3d.png @ " + fluentEmojiPinnedCommit,
		License: "MIT",
		Note:    "Legacy Phase 2 technique-test alias for 卵; production rows use fluent-emoji-3d/egg.",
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
