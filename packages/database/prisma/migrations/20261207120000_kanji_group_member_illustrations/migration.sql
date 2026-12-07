-- Assign verified Microsoft Fluent Emoji 3D (MIT) illustration_asset_id values
-- to all 20 active kanji_group_member rows by joining content.kanji.character.
--
-- Data-only, additive, and idempotent:
-- - Safe on empty databases (updates 0 rows).
-- - Safe to re-run (IS DISTINCT FROM skips already-assigned rows without
--   churning updated_at).
-- - Preserves any future custom/original artwork outside the fluent-emoji-3d/
--   namespace.
--
-- Asset provenance & MIT license: docs/kanji-illustrations/FLUENT-EMOJI-MIT-ASSETS.md
-- Go registry: apps/api-go/internal/httpserver/kanji_illustration_assets.go

UPDATE content.kanji_group_member AS m
SET illustration_asset_id = v.asset_id,
    updated_at = CURRENT_TIMESTAMP
FROM (
    VALUES
        -- Group 1: an-uong (Ăn uống)
        ('米', 'fluent-emoji-3d/cooked-rice'),
        ('水', 'fluent-emoji-3d/droplet'),
        ('茶', 'fluent-emoji-3d/teacup-without-handle'),
        ('酒', 'fluent-emoji-3d/sake'),
        ('肉', 'fluent-emoji-3d/cut-of-meat'),
        ('卵', 'fluent-emoji-3d/egg'),
        ('魚', 'fluent-emoji-3d/fish'),
        ('塩', 'fluent-emoji-3d/salt'),
        ('豆', 'fluent-emoji-3d/beans'),
        ('麦', 'fluent-emoji-3d/sheaf-of-rice'),
        -- Group 2: dong-vat (Động vật)
        ('猫', 'fluent-emoji-3d/cat'),
        ('犬', 'fluent-emoji-3d/dog'),
        ('鳥', 'fluent-emoji-3d/bird'),
        ('牛', 'fluent-emoji-3d/cow'),
        ('馬', 'fluent-emoji-3d/horse'),
        ('羊', 'fluent-emoji-3d/ewe'),
        ('豚', 'fluent-emoji-3d/pig'),
        ('兎', 'fluent-emoji-3d/rabbit'),
        ('熊', 'fluent-emoji-3d/bear'),
        ('鶏', 'fluent-emoji-3d/rooster')
) AS v(character, asset_id)
JOIN content.kanji AS k
  ON k.character = v.character
WHERE m.kanji_id = k.id
  AND (
      m.illustration_asset_id IS NULL
      OR m.illustration_asset_id LIKE 'test/fluent-emoji-3d/%'
      OR m.illustration_asset_id LIKE 'fluent-emoji-3d/%'
  )
  AND m.illustration_asset_id IS DISTINCT FROM v.asset_id;
