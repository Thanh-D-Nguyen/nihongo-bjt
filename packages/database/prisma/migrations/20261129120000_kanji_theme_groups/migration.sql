-- Kanji illustrated thematic card grid — Phase 1 (SPEC 4.2).
-- Additive only: two new tables in the content schema.
-- No existing table is altered, so rollback is simply dropping the two tables
-- (kanji_group_member first, then kanji_theme_group).

CREATE TABLE content.kanji_theme_group (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug VARCHAR(64) NOT NULL,
    title_vi TEXT NOT NULL,
    title_ja TEXT,
    day_index INTEGER NOT NULL,
    sort_order INTEGER NOT NULL,
    status VARCHAR(32) NOT NULL DEFAULT 'active',
    created_at TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE UNIQUE INDEX uq_kanji_theme_group_slug ON content.kanji_theme_group (slug);
CREATE INDEX idx_kanji_theme_group_day ON content.kanji_theme_group (day_index);

CREATE TABLE content.kanji_group_member (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    group_id UUID NOT NULL REFERENCES content.kanji_theme_group (id) ON DELETE CASCADE,
    kanji_id UUID NOT NULL REFERENCES content.kanji (id) ON DELETE CASCADE,
    position INTEGER NOT NULL,
    card_reading TEXT,
    gloss_vi TEXT,
    illustration_asset_id TEXT,
    created_at TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE UNIQUE INDEX uq_kanji_group_member_group_kanji ON content.kanji_group_member (group_id, kanji_id);
-- One kanji belongs to at most one primary theme group at a time (SPEC 4.2).
CREATE UNIQUE INDEX uq_kanji_group_member_kanji ON content.kanji_group_member (kanji_id);
CREATE INDEX idx_kanji_group_member_group ON content.kanji_group_member (group_id);
