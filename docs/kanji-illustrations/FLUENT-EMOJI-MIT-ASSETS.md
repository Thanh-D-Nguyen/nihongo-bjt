# Kanji illustrations — Microsoft Fluent Emoji 3D (MIT) provenance record

All 20 kanji cards served by `GET /api/content/kanji/groups` across the two
active thematic groups (`an-uong` and `dong-vat`) use 3D PNG artwork from
**Microsoft Fluent Emoji**, licensed under the MIT License and pinned to an
immutable upstream commit.

- **Source repository:** https://github.com/microsoft/fluentui-emoji
- **Pinned upstream commit:** `e8a613a0baedbca8f144fa70950714f2583318a8`
- **License:** MIT — Copyright (c) Microsoft Corporation (verbatim text below)
- **Go registry:** `apps/api-go/internal/httpserver/kanji_illustration_assets.go`
- **Database assignment migration:** `packages/database/prisma/migrations/20261207120000_kanji_group_member_illustrations/migration.sql`
- **Verified:** 2026-12-07 via `curl -I` (HTTP/2 200) and SHA-256 checksums on downloaded PNG payloads.

## Registered assets (20/20 cards)

| Group | Pos | Kanji | Reading | Gloss (VI) | Asset ID | Fluent Emoji 3D path | Bytes | SHA-256 |
|---|---:|---|---|---|---|---|---:|---|
| `an-uong` | 1 | 米 | こめ | gạo | `fluent-emoji-3d/cooked-rice` | `assets/Cooked rice/3D/cooked_rice_3d.png` | 41,496 | `8fb8d0a253eec06e8f0bc7cea6f77cbe16454d689d29609349da33f18d04bf56` |
| `an-uong` | 2 | 水 | みず | nước | `fluent-emoji-3d/droplet` | `assets/Droplet/3D/droplet_3d.png` | 19,579 | `e5d71667f30307af984a42f204871b8eef0d3c3af7501e637b50472822c994da` |
| `an-uong` | 3 | 茶 | ちゃ | trà | `fluent-emoji-3d/teacup-without-handle` | `assets/Teacup without handle/3D/teacup_without_handle_3d.png` | 31,178 | `dfe2e8975bab243637c9d05a2453850c99fe4a4b9c762f55fd8b631dfadff954` |
| `an-uong` | 4 | 酒 | さけ | rượu | `fluent-emoji-3d/sake` | `assets/Sake/3D/sake_3d.png` | 28,626 | `99e99389f6ffd5adec9416e7eac74a7194c817a06db9bf841b3265a8b154a518` |
| `an-uong` | 5 | 肉 | にく | thịt | `fluent-emoji-3d/cut-of-meat` | `assets/Cut of meat/3D/cut_of_meat_3d.png` | 31,113 | `6e7acfe4aa38cf292fcdd75036685f9636aff6123c132f33ed8d3a2883447abc` |
| `an-uong` | 6 | 卵 | たまご | trứng | `fluent-emoji-3d/egg` | `assets/Egg/3D/egg_3d.png` | 19,920 | `efc307f317a1b758eb43152e1354fb407b3cb587f849db15c9ac0f9fcb025400` |
| `an-uong` | 7 | 魚 | さかな | cá | `fluent-emoji-3d/fish` | `assets/Fish/3D/fish_3d.png` | 29,593 | `d219342f1f416f2a89b5f6d412743bc809ac75d3be3d8cff0bc0cf5af5e288fa` |
| `an-uong` | 8 | 塩 | しお | muối | `fluent-emoji-3d/salt` | `assets/Salt/3D/salt_3d.png` | 23,027 | `075ecfcb32f8fb57d8c0b990c6951b7ebf06a496960044eed320cf5afb745652` |
| `an-uong` | 9 | 豆 | まめ | đậu | `fluent-emoji-3d/beans` | `assets/Beans/3D/beans_3d.png` | 32,414 | `63511015219fdcad64c1df0e03d48c9ce6e19538029fb158669a829699416716` |
| `an-uong` | 10 | 麦 | むぎ | lúa mì | `fluent-emoji-3d/sheaf-of-rice` | `assets/Sheaf of rice/3D/sheaf_of_rice_3d.png` | 21,067 | `9b0ecc450838f858af68fc29eba95c14dec269785a2258b3c5520e312d5eeabb` |
| `dong-vat` | 1 | 猫 | ねこ | mèo | `fluent-emoji-3d/cat` | `assets/Cat/3D/cat_3d.png` | 33,603 | `5d3fcbbfb0be45d9be0ade47fe4eb1b97d33130fe67d46a8db697e434f13289b` |
| `dong-vat` | 2 | 犬 | いぬ | chó | `fluent-emoji-3d/dog` | `assets/Dog/3D/dog_3d.png` | 33,878 | `27ce5eadb088d9c7a5658b6c3b6aa4484c7a75983e8e1a9988845a54f90f1bcb` |
| `dong-vat` | 3 | 鳥 | とり | chim | `fluent-emoji-3d/bird` | `assets/Bird/3D/bird_3d.png` | 32,043 | `eeb6e0a3a54f7b5ec2b32995a1062ba3380eebd5f9a00d7158f3cfbb978c31a2` |
| `dong-vat` | 4 | 牛 | うし | bò | `fluent-emoji-3d/cow` | `assets/Cow/3D/cow_3d.png` | 32,994 | `38ab704ca4ffc464f7ac13ab05fe525c2e0e628d2a3e1fb12d51af4114b7d110` |
| `dong-vat` | 5 | 馬 | うま | ngựa | `fluent-emoji-3d/horse` | `assets/Horse/3D/horse_3d.png` | 36,890 | `ff0729b37bc624b02e115e2e5b52c1e92461a3764751a65ce676f4ee26cef72d` |
| `dong-vat` | 6 | 羊 | ひつじ | cừu | `fluent-emoji-3d/ewe` | `assets/Ewe/3D/ewe_3d.png` | 31,119 | `e82c2a988e7e6310a7cb444ed1db508a038831b7bcdb07ac9581ad1db8624499` |
| `dong-vat` | 7 | 豚 | ぶた | lợn, heo | `fluent-emoji-3d/pig` | `assets/Pig/3D/pig_3d.png` | 24,009 | `a99ba267149dd19533d06385704da9961b8b1079bb45ae580d7f405f41c958b6` |
| `dong-vat` | 8 | 兎 | うさぎ | thỏ | `fluent-emoji-3d/rabbit` | `assets/Rabbit/3D/rabbit_3d.png` | 30,732 | `7562dc09000d602286688df3adf20a082250b7d944348cc5c76639fc5a9c9ca4` |
| `dong-vat` | 9 | 熊 | くま | gấu | `fluent-emoji-3d/bear` | `assets/Bear/3D/bear_3d.png` | 41,872 | `8f108a036c28d25378e3970eea68d00fbf155228b349707f0456e557013a87c9` |
| `dong-vat` | 10 | 鶏 | にわとり | gà | `fluent-emoji-3d/rooster` | `assets/Rooster/3D/rooster_3d.png` | 37,143 | `c17448ec2b1e094f062e19f186c17747582b0980faab5852a24155920edc8198` |

> **Note on `麦` (lúa mì):** Unicode/Fluent Emoji has no separate "wheat" glyph; `Sheaf of rice` (🌾, CLDR keywords `ear, grain, rice`) depicts golden stalks of cereal grain and is the standard visual match for `麦`, while `米` (gạo) uses `Cooked rice` (🍚).
>
> **Note on `test/fluent-emoji-3d/egg`:** The legacy Phase 2 technique-test ID remains in the Go registry as an alias to `Egg/3D/egg_3d.png` for backward compatibility with existing tests; production database rows use `fluent-emoji-3d/egg`. See [TEST-ASSET-FLUENT-EMOJI.md](./TEST-ASSET-FLUENT-EMOJI.md).

## MIT License (verbatim from the source repository at the pinned commit)

    MIT License

    Copyright (c) Microsoft Corporation.

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE
