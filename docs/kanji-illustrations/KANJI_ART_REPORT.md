# Kanji Art Report — Microsoft Fluent Emoji 3D (MIT)

- **Endpoint:** `GET /api/content/kanji/groups`
- **Source:** [microsoft/fluentui-emoji](https://github.com/microsoft/fluentui-emoji) (3D PNG assets)
- **Pinned commit:** `e8a613a0baedbca8f144fa70950714f2583318a8`
- **License:** MIT — Copyright (c) Microsoft Corporation (full notice in [FLUENT-EMOJI-MIT-ASSETS.md](./FLUENT-EMOJI-MIT-ASSETS.md))
- **Coverage:** **20 / 20 cards** across 2 groups (`an-uong`: 10/10, `dong-vat`: 10/10); 0 cards left on placeholder
- **Go registry:** `apps/api-go/internal/httpserver/kanji_illustration_assets.go`
- **Prisma migration:** `packages/database/prisma/migrations/20261207120000_kanji_group_member_illustrations/migration.sql` (idempotent SQL `UPDATE` joined by `content.kanji.character`)
- **URL verification date:** 2026-12-07 (`curl -sS -I` → `HTTP/2 200` + PNG magic header + SHA-256 verified for all 20 URLs)

## Card → Asset → URL Verification Table

| # | Group | Kanji | Reading | Gloss (VI) | Asset ID | Fluent Emoji 3D | HTTP (`curl -I`) | Bytes | URL |
|---:|---|---|---|---|---|---|---|---:|---|
| 1 | `an-uong` | 米 | こめ | gạo | `fluent-emoji-3d/cooked-rice` | Cooked rice (🍚) | `HTTP/2 200` | 41,496 | https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Cooked%20rice/3D/cooked_rice_3d.png |
| 2 | `an-uong` | 水 | みず | nước | `fluent-emoji-3d/droplet` | Droplet (💧) | `HTTP/2 200` | 19,579 | https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Droplet/3D/droplet_3d.png |
| 3 | `an-uong` | 茶 | ちゃ | trà | `fluent-emoji-3d/teacup-without-handle` | Teacup without handle (🍵) | `HTTP/2 200` | 31,178 | https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Teacup%20without%20handle/3D/teacup_without_handle_3d.png |
| 4 | `an-uong` | 酒 | さけ | rượu | `fluent-emoji-3d/sake` | Sake (🍶) | `HTTP/2 200` | 28,626 | https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Sake/3D/sake_3d.png |
| 5 | `an-uong` | 肉 | にく | thịt | `fluent-emoji-3d/cut-of-meat` | Cut of meat (🥩) | `HTTP/2 200` | 31,113 | https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Cut%20of%20meat/3D/cut_of_meat_3d.png |
| 6 | `an-uong` | 卵 | たまご | trứng | `fluent-emoji-3d/egg` | Egg (🥚) | `HTTP/2 200` | 19,920 | https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Egg/3D/egg_3d.png |
| 7 | `an-uong` | 魚 | さかな | cá | `fluent-emoji-3d/fish` | Fish (🐟) | `HTTP/2 200` | 29,593 | https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Fish/3D/fish_3d.png |
| 8 | `an-uong` | 塩 | しお | muối | `fluent-emoji-3d/salt` | Salt (🧂) | `HTTP/2 200` | 23,027 | https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Salt/3D/salt_3d.png |
| 9 | `an-uong` | 豆 | まめ | đậu | `fluent-emoji-3d/beans` | Beans (🫘) | `HTTP/2 200` | 32,414 | https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Beans/3D/beans_3d.png |
| 10 | `an-uong` | 麦 | むぎ | lúa mì | `fluent-emoji-3d/sheaf-of-rice` | Sheaf of rice (🌾) | `HTTP/2 200` | 21,067 | https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Sheaf%20of%20rice/3D/sheaf_of_rice_3d.png |
| 11 | `dong-vat` | 猫 | ねこ | mèo | `fluent-emoji-3d/cat` | Cat (🐈) | `HTTP/2 200` | 33,603 | https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Cat/3D/cat_3d.png |
| 12 | `dong-vat` | 犬 | いぬ | chó | `fluent-emoji-3d/dog` | Dog (🐕) | `HTTP/2 200` | 33,878 | https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Dog/3D/dog_3d.png |
| 13 | `dong-vat` | 鳥 | とり | chim | `fluent-emoji-3d/bird` | Bird (🐦) | `HTTP/2 200` | 32,043 | https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Bird/3D/bird_3d.png |
| 14 | `dong-vat` | 牛 | うし | bò | `fluent-emoji-3d/cow` | Cow (🐄) | `HTTP/2 200` | 32,994 | https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Cow/3D/cow_3d.png |
| 15 | `dong-vat` | 馬 | うま | ngựa | `fluent-emoji-3d/horse` | Horse (🐎) | `HTTP/2 200` | 36,890 | https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Horse/3D/horse_3d.png |
| 16 | `dong-vat` | 羊 | ひつじ | cừu | `fluent-emoji-3d/ewe` | Ewe (🐑) | `HTTP/2 200` | 31,119 | https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Ewe/3D/ewe_3d.png |
| 17 | `dong-vat` | 豚 | ぶた | lợn, heo | `fluent-emoji-3d/pig` | Pig (🐖) | `HTTP/2 200` | 24,009 | https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Pig/3D/pig_3d.png |
| 18 | `dong-vat` | 兎 | うさぎ | thỏ | `fluent-emoji-3d/rabbit` | Rabbit (🐇) | `HTTP/2 200` | 30,732 | https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Rabbit/3D/rabbit_3d.png |
| 19 | `dong-vat` | 熊 | くま | gấu | `fluent-emoji-3d/bear` | Bear (🐻) | `HTTP/2 200` | 41,872 | https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Bear/3D/bear_3d.png |
| 20 | `dong-vat` | 鶏 | にわとり | gà | `fluent-emoji-3d/rooster` | Rooster (🐓) | `HTTP/2 200` | 37,143 | https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Rooster/3D/rooster_3d.png |

## Semantic Notes & Placeholder Contract

- All 20 active cards represent concrete foods, drinks, or animals with a clear visual match in Microsoft Fluent Emoji 3D.
  - `米` (gạo) uses `Cooked rice` (🍚); `麦` (lúa mì) uses `Sheaf of rice` (🌾, golden stalks of cereal grain — visually verified as grain/wheat stalks).
  - `鶏` (gà) uses full-body `Rooster` (🐓) for visual consistency with the other full-body animal illustrations (`Cat`, `Dog`, `Bird`, `Cow`, `Horse`, `Ewe`, `Pig`, `Rabbit`).
- Placeholder contract remains intact: any card whose `illustration_asset_id` is `NULL`, empty, or not present in `kanjiIllustrationAssets` omits `illustrationUrl` from `GET /api/content/kanji/groups` so web and iOS clients render the Phase 1 radical placeholder instead of a broken image.
- Legacy `test/fluent-emoji-3d/egg` remains registered for backward compatibility with existing tests; production rows use `fluent-emoji-3d/egg`.
