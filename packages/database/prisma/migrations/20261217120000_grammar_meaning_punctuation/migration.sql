-- Tidy grammar meaning punctuation and spelling (WEB-490).
--
-- Grammar meanings were typed by hand and carry small errors that show in
-- search and on grammar cards: the misspelling "Gía" for "Giá", doubled
-- spaces, a space before a comma, and no space after a comma
-- ("Dường như sắp …,tưởng chừng như…").
--
-- Data-only and idempotent: rows are updated only when the tidy text differs,
-- so a second run changes nothing. Grammar pictures are named by id, so no
-- asset depends on this text.
--
-- After deploy: search results show the text stored in the Meilisearch index,
-- so the new text appears in search only after a search reindex (admin
-- "Search sync" page). Grammar detail pages read the database and show it at
-- once.
--
-- Rollback: the edits only change spacing and one misspelling, and no copy of
-- the old text is kept; restore from a backup if the old text is ever needed.

UPDATE content.grammar_point AS g
SET meaning_vi = t.tidy, updated_at = CURRENT_TIMESTAMP
FROM (
  SELECT id, btrim(
    -- A comma or semicolon followed directly by a letter gets one space.
    regexp_replace(
      -- No space before a comma or semicolon.
      regexp_replace(
        -- Runs of spaces become one.
        regexp_replace(
          -- "Gía" is not a Vietnamese word; it is "Giá". The lookahead keeps
          -- the next character free, so "Gía Gía" is fixed in one pass.
          regexp_replace(meaning_vi, '(^|[^[:alpha:]])([Gg])ía(?=[^[:alpha:]]|$)', '\1\2iá', 'g'),
          ' {2,}', ' ', 'g'),
        ' +([,;])', '\1', 'g'),
      '([,;])([[:alpha:]])', '\1 \2', 'g')) AS tidy
  FROM content.grammar_point
  WHERE meaning_vi IS NOT NULL
) AS t
WHERE g.id = t.id AND g.meaning_vi <> t.tidy;

UPDATE content.grammar_point_detail AS d
SET meaning_vi = t.tidy
FROM (
  SELECT id, btrim(
    regexp_replace(
      regexp_replace(
        regexp_replace(
          regexp_replace(meaning_vi, '(^|[^[:alpha:]])([Gg])ía(?=[^[:alpha:]]|$)', '\1\2iá', 'g'),
          ' {2,}', ' ', 'g'),
        ' +([,;])', '\1', 'g'),
      '([,;])([[:alpha:]])', '\1 \2', 'g')) AS tidy
  FROM content.grammar_point_detail
  WHERE meaning_vi IS NOT NULL
) AS t
WHERE d.id = t.id AND d.meaning_vi <> t.tidy;
