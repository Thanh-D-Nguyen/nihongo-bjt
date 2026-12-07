package httpserver

import (
	"net/url"
	"os"
	"path/filepath"
	"strings"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/kanjiart"
)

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

// kanjiOriginalIllustrations is an optional character-keyed static registry
// for original self-hosted illustrations (character -> kanjiIllustrationAsset).
// Production live switches use content.kanji.image_path (populated by the
// idempotent ingestion CLI only after WebP files are verified on host storage)
// so the API never advertises 404 URLs before files exist on disk.
var kanjiOriginalIllustrations = map[string]kanjiIllustrationAsset{}

// kanjiIllustrationBaseURL returns the public URL prefix (no trailing slash)
// used when turning a portable content.kanji.image_path value
// ("kanji-illustrations/u7c73.webp") into a client-loadable illustrationUrl.
//
// Precedence:
//  1. KANJI_ILLUSTRATION_BASE_URL (explicit CDN / Cloudflare R2 / custom host)
//  2. WEB_PUBLIC_URL + "/api/media/kanji-illustrations" (same-origin absolute
//     HTTPS URL so both Web and native iOS/Android clients load it directly)
//  3. "/api/media/kanji-illustrations" (same-origin relative fallback for local
//     dev and tests without WEB_PUBLIC_URL)
func kanjiIllustrationBaseURL(cfg *config.Config) string {
	var explicit, webPublic string
	if cfg != nil {
		explicit = strings.TrimSpace(cfg.KanjiIllustrationBaseURL)
		webPublic = strings.TrimSpace(cfg.WebPublicURL)
	}
	if explicit == "" {
		explicit = strings.TrimSpace(os.Getenv("KANJI_ILLUSTRATION_BASE_URL"))
	}
	if explicit != "" {
		return strings.TrimRight(explicit, "/")
	}
	if webPublic == "" {
		webPublic = strings.TrimSpace(os.Getenv("WEB_PUBLIC_URL"))
	}
	if webPublic != "" {
		return strings.TrimRight(webPublic, "/") + kanjiart.RoutePrefix
	}
	return kanjiart.RoutePrefix
}

// kanjiIllustrationDirectory returns the filesystem directory containing
// self-hosted original Kanji WebP illustrations.
func kanjiIllustrationDirectory(cfg *config.Config) string {
	if cfg != nil && strings.TrimSpace(cfg.KanjiIllustrationDir) != "" {
		return strings.TrimSpace(cfg.KanjiIllustrationDir)
	}
	if env := strings.TrimSpace(os.Getenv("KANJI_ILLUSTRATION_DIR")); env != "" {
		return env
	}
	if cfg != nil && strings.TrimSpace(cfg.MediaBasePath) != "" {
		return filepath.Join(strings.TrimSpace(cfg.MediaBasePath), "kanji-illustrations")
	}
	if mediaBase := strings.TrimSpace(os.Getenv("MEDIA_BASE_PATH")); mediaBase != "" {
		return filepath.Join(mediaBase, "kanji-illustrations")
	}
	return "/srv/kotobawork/data/media/kanji-illustrations"
}

func isTemporaryEmojiAssetID(assetID string) bool {
	return strings.HasPrefix(assetID, "fluent-emoji-3d/") ||
		strings.HasPrefix(assetID, "test/fluent-emoji-3d/")
}

// resolveKanjiImagePathURL turns a stored content.kanji.image_path (or custom
// self-hosted asset reference) into a public URL. Fails closed (returns nil) on
// empty, malformed, or path-traversal values.
func resolveKanjiImagePathURL(imagePath *string, baseURL string) *string {
	if imagePath == nil {
		return nil
	}
	raw := strings.TrimSpace(*imagePath)
	if raw == "" {
		return nil
	}
	if strings.HasPrefix(raw, kanjiart.PathPrefix) {
		filename := strings.TrimPrefix(raw, kanjiart.PathPrefix)
		if !kanjiart.IsValidFilename(filename) {
			return nil
		}
		prefix := strings.TrimRight(strings.TrimSpace(baseURL), "/")
		if prefix == "" {
			prefix = kanjiart.RoutePrefix
		}
		resolved := prefix + "/" + filename
		return &resolved
	}
	if asset, ok := kanjiIllustrationAssets[raw]; ok && asset.URL != "" {
		resolved := asset.URL
		return &resolved
	}
	if strings.HasPrefix(raw, "https://") {
		u, err := url.Parse(raw)
		if err == nil && u.Scheme == "https" && u.Host != "" && u.User == nil {
			resolved := u.String()
			return &resolved
		}
	}
	return nil
}

// resolveKanjiIllustrationURL resolves the illustrationUrl for a kanji item or
// theme-group card, always prioritizing original self-hosted artwork over
// temporary Fluent Emoji 3D fallbacks:
//  1. Original content.kanji.image_path (e.g. "kanji-illustrations/u7c73.webp")
//  2. Non-emoji member illustration_asset_id override on kanji_group_member
//  3. Static character-keyed original registry entry (kanjiOriginalIllustrations)
//  4. Temporary Fluent Emoji 3D fallback via groupAssetID
//  5. nil (clients fall back to the Phase 1 radical placeholder)
func resolveKanjiIllustrationURL(character string, imagePath *string, groupAssetID *string, baseURL string) *string {
	if resolved := resolveKanjiImagePathURL(imagePath, baseURL); resolved != nil {
		return resolved
	}
	if groupAssetID != nil {
		id := strings.TrimSpace(*groupAssetID)
		if id != "" && !isTemporaryEmojiAssetID(id) {
			if resolved := resolveKanjiImagePathURL(&id, baseURL); resolved != nil {
				return resolved
			}
		}
	}
	if character != "" {
		if asset, ok := kanjiOriginalIllustrations[character]; ok && asset.URL != "" {
			if strings.HasPrefix(asset.URL, kanjiart.PathPrefix) {
				p := asset.URL
				if resolved := resolveKanjiImagePathURL(&p, baseURL); resolved != nil {
					return resolved
				}
			} else {
				resolved := asset.URL
				return &resolved
			}
		}
	}
	return kanjiIllustrationURL(groupAssetID)
}

// kanjiIllustrationURL resolves an assetId to its public URL, or nil when
// the id is empty or unknown (clients fall back to the placeholder).
func kanjiIllustrationURL(assetID *string) *string {
	if assetID == nil || *assetID == "" {
		return nil
	}
	raw := strings.TrimSpace(*assetID)
	if strings.HasPrefix(raw, kanjiart.PathPrefix) {
		return resolveKanjiImagePathURL(&raw, kanjiIllustrationBaseURL(nil))
	}
	asset, ok := kanjiIllustrationAssets[raw]
	if !ok {
		return nil
	}
	resolved := asset.URL
	return &resolved
}
