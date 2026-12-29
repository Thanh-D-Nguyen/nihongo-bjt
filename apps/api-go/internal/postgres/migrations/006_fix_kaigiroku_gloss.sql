-- Migration: 006_fix_kaigiroku_gloss
-- 会議録 (かいぎろく) was glossed "vụ kiện; nghi thức" (lawsuit; ceremony) --
-- a mashup of 訴訟/儀式 glosses. Correct meaning: biên bản cuộc họp
-- (meeting minutes), matching 議事録. Audited neighbours on 2026-12-29 via the
-- public lexeme API: 会議 (cuộc họp; hội nghị), 会議室 (phòng họp),
-- 議事録 (biên bản cuộc họp), 訴訟 (kiện tụng) and 儀式 (nghi thức; nghi lễ)
-- are correct; only 会議録 carries the wrong gloss. The entry exists only in
-- the production database (no seed file in this repo contains it), so this
-- guarded, idempotent data-only migration is the source fix: the deploy
-- migration runner applies it, and re-running it is a no-op once the gloss is
-- correct. No schema change, and no learner history is deleted.

UPDATE content.lexeme
SET short_meaning_vi = 'biên bản cuộc họp',
    updated_at = NOW()
WHERE headword = '会議録'
  AND short_meaning_vi IN ('vụ kiện; nghi thức', 'vụ kiện, nghi thức');

UPDATE content.lexeme_sense s
SET meaning_vi = 'biên bản cuộc họp'
FROM content.lexeme l
WHERE s.lexeme_id = l.id
  AND l.headword = '会議録'
  AND s.meaning_vi IN ('vụ kiện; nghi thức', 'vụ kiện, nghi thức');

-- Retire cached generated exercises that embedded the wrong gloss (either
-- variant) by renaming their generation_key. The exercise rows themselves --
-- and every learner answer/review record pointing at them -- are preserved;
-- freeing the key lets persistExerciseDrafts generate a fresh exercise with
-- the corrected gloss instead of reusing the cached wrong one.
UPDATE exercise.exercise e
SET generation_key = e.generation_key || ':retired-kaigiroku-20261229'
FROM content.lexeme l
WHERE e.source_type = 'lexeme'
  AND e.source_id = l.id
  AND l.headword = '会議録'
  AND e.generation_key IS NOT NULL
  AND e.generation_key NOT LIKE '%:retired-kaigiroku-20261229'
  AND (
    e.choices::text ILIKE '%vụ kiện; nghi thức%'
    OR e.choices::text ILIKE '%vụ kiện, nghi thức%'
    OR e.correct_answer::text ILIKE '%vụ kiện; nghi thức%'
    OR e.correct_answer::text ILIKE '%vụ kiện, nghi thức%'
    OR e.prompt::text ILIKE '%vụ kiện; nghi thức%'
    OR e.prompt::text ILIKE '%vụ kiện, nghi thức%'
  );

-- Correct the wrong gloss inside already-generated exercises for this lexeme
-- so scheduled SRS reviews (which join by exercise id and display the stored
-- choices/explanation) stop presenting the incorrect answer. Rows and every
-- learner answer/review record pointing at them are preserved.
UPDATE exercise.exercise e
SET choices = replace(replace(e.choices::text,
        'vụ kiện; nghi thức', 'biên bản cuộc họp'),
        'vụ kiện, nghi thức', 'biên bản cuộc họp')::jsonb,
    correct_answer = replace(replace(e.correct_answer::text,
        'vụ kiện; nghi thức', 'biên bản cuộc họp'),
        'vụ kiện, nghi thức', 'biên bản cuộc họp')::jsonb,
    prompt = replace(replace(e.prompt::text,
        'vụ kiện; nghi thức', 'biên bản cuộc họp'),
        'vụ kiện, nghi thức', 'biên bản cuộc họp')::jsonb,
    explanation = CASE WHEN e.explanation IS NULL THEN NULL
        ELSE replace(replace(e.explanation,
        'vụ kiện; nghi thức', 'biên bản cuộc họp'),
        'vụ kiện, nghi thức', 'biên bản cuộc họp') END
FROM content.lexeme l
WHERE e.source_type = 'lexeme'
  AND e.source_id = l.id
  AND l.headword = '会議録'
  AND (
    e.choices::text ILIKE '%vụ kiện; nghi thức%'
    OR e.choices::text ILIKE '%vụ kiện, nghi thức%'
    OR e.correct_answer::text ILIKE '%vụ kiện; nghi thức%'
    OR e.correct_answer::text ILIKE '%vụ kiện, nghi thức%'
    OR e.prompt::text ILIKE '%vụ kiện; nghi thức%'
    OR e.prompt::text ILIKE '%vụ kiện, nghi thức%'
    OR e.explanation ILIKE '%vụ kiện; nghi thức%'
    OR e.explanation ILIKE '%vụ kiện, nghi thức%'
  );

