-- Week 1 lesson slugs that match their content (kiokoto.com test report #6).
--
-- The first five lessons of every BJT level kept topic names from an older
-- curriculum, so j5-03-email-writing opened "Tôi đến từ Việt Nam". They now
-- follow the {level}-wNN-lNN pattern every other lesson uses. Rows are renamed
-- in place, so their ids and the learner progress keyed on them stay the same.
-- The web lesson page sends old addresses to the new ones.
--
-- Data-only and idempotent: a row is renamed only while it holds the old slug
-- and the new slug is free, so an empty database changes nothing and a second
-- run changes nothing.
--
-- Rollback: the reverse mapping is {level}-w01-l0N -> {level}-0N-<topic>
-- with the topics listed below in order.

UPDATE curriculum.bjt_lesson l
SET slug = m.new_slug, updated_at = CURRENT_TIMESTAMP
FROM (
  SELECT p.prefix || '-0' || t.n || '-' || t.topic AS old_slug,
         p.prefix || '-w01-l0' || t.n AS new_slug
  FROM (VALUES ('j5'), ('j4'), ('j3'), ('j2'), ('j1'), ('j1plus')) AS p(prefix),
       (VALUES (1, 'greetings-intro'), (2, 'office-daily'), (3, 'email-writing'),
               (4, 'meeting-discussion'), (5, 'numbers-data')) AS t(n, topic)
) AS m
WHERE l.slug = m.old_slug
  AND NOT EXISTS (SELECT 1 FROM curriculum.bjt_lesson taken WHERE taken.slug = m.new_slug);
