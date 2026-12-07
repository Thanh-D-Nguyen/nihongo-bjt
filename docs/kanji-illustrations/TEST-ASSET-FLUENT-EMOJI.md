# Kanji illustration — technique-test asset record

> **Update (2026-12-07):** All 20 kanji group cards now use verified Microsoft
> Fluent Emoji 3D (MIT) assets under `fluent-emoji-3d/*`; see
> [FLUENT-EMOJI-MIT-ASSETS.md](./FLUENT-EMOJI-MIT-ASSETS.md) and
> [KANJI_ART_REPORT.md](./KANJI_ART_REPORT.md). The `test/fluent-emoji-3d/egg`
> entry remains in the Go registry as a legacy compatibility alias for existing
> tests while production database rows use `fluent-emoji-3d/egg`.

**Status: LEGACY TECHNIQUE-TEST ALIAS.** This asset originally proved the Phase
2 illustration pipeline (assetId → API `illustrationUrl` → web + iOS rendering
with placeholder fallback) for the first card 卵. Production illustrations will
eventually be replaced with original watercolor artwork per SPEC 2.4.

## Asset

| Field | Value |
|---|---|
| Asset ID | `test/fluent-emoji-3d/egg` |
| Used for | Kanji 卵 (たまご, "trứng"), group `an-uong` |
| Artwork | Microsoft Fluent Emoji, "Egg" — 3D style |
| Source repo | https://github.com/microsoft/fluentui-emoji |
| Source path | `assets/Egg/3D/egg_3d.png` |
| Pinned upstream commit | `e8a613a0baedbca8f144fa70950714f2583318a8` (last commit touching that path) |
| Served URL | https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0baedbca8f144fa70950714f2583318a8/assets/Egg/3D/egg_3d.png |
| File | PNG, 256×256 RGBA, 19,920 bytes |
| SHA-256 (verified 2026-12-01) | `efc307f317a1b758eb43152e1354fb407b3cb587f849db15c9ac0f9fcb025400` |
| License | MIT — Copyright (c) Microsoft Corporation (full text below) |
| Registry | `apps/api-go/internal/httpserver/kanji_illustration_assets.go` |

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
