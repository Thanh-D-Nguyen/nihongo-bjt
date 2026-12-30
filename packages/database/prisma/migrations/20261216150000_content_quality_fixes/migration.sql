-- Content quality fixes from the kiokoto.com test report.
--
-- Data-only and idempotent: every UPDATE matches the old value, so it is safe
-- on an empty database (0 rows) and a second run changes nothing.
--
-- Rollback: the exact-match fixes below name their old text, so a reverse
-- UPDATE can restore them. The two dictionary-wide edits (the "cánh sát"
-- spelling and dropping an item repeated word for word in the same list) keep
-- no copy of the old value; they only remove a misspelling and a duplicate.
--
--   #114  "cánh sát" is not a Vietnamese word; it is a typo for "cảnh sát".
--         Meaning lists that repeat the same item are also de-duplicated.
--   #115  毎晩 is "mỗi tối", not "đêm đêm".
--   #84   同 read "đồng; này", which is neither its meaning nor natural.
--   #55   ばかりに grammar cards said only "Chỉ vì" with no nuance.
--   #107  The life scenario "ask for an English menu" taught learners to avoid
--         Japanese; it now teaches asking how to eat a dish.
--   #102  Every life scenario used the same icon, a description that repeated
--         its title, and the same two feedback lines.
--   #132  The daily-sessions achievement was filed under "social".

-- ---------------------------------------------------------------------------
-- Dictionary meanings (#114, #115, #84)
-- ---------------------------------------------------------------------------

-- Specific entries first, matched on headword and their exact old text.
UPDATE content.lexeme
SET short_meaning_vi = 'mỗi tối; hằng đêm', updated_at = CURRENT_TIMESTAMP
WHERE headword = '毎晩' AND short_meaning_vi = 'đêm đêm; hàng tối; tối tối';

UPDATE content.lexeme_sense s
SET meaning_vi = 'mỗi tối; hằng đêm'
FROM content.lexeme l
WHERE s.lexeme_id = l.id AND l.headword = '毎晩' AND s.meaning_vi = 'đêm đêm; hàng tối; tối tối';

UPDATE content.lexeme
SET short_meaning_vi = 'cảnh sát; công an', updated_at = CURRENT_TIMESTAMP
WHERE headword = '警察' AND short_meaning_vi = 'cánh sát; cảnh sát; thám tử; công an; tuần cảnh; cảnh sát';

UPDATE content.lexeme_sense s
SET meaning_vi = 'cảnh sát; công an'
FROM content.lexeme l
WHERE s.lexeme_id = l.id AND l.headword = '警察'
  AND s.meaning_vi = 'cánh sát; cảnh sát; thám tử; công an; tuần cảnh; cảnh sát';

UPDATE content.lexeme
SET short_meaning_vi = 'cùng, giống nhau; (đứng trước danh từ) … nói trên, … đó', updated_at = CURRENT_TIMESTAMP
WHERE headword = '同' AND short_meaning_vi = 'đồng; này';

UPDATE content.lexeme_sense s
SET meaning_vi = 'cùng, giống nhau; (đứng trước danh từ) … nói trên, … đó'
FROM content.lexeme l
WHERE s.lexeme_id = l.id AND l.headword = '同' AND s.meaning_vi = 'đồng; này';

-- "cánh sát" anywhere is the same typo.
UPDATE content.lexeme
SET short_meaning_vi = replace(replace(short_meaning_vi, 'cánh sát', 'cảnh sát'), 'Cánh sát', 'Cảnh sát'),
    updated_at = CURRENT_TIMESTAMP
WHERE short_meaning_vi LIKE '%cánh sát%' OR short_meaning_vi LIKE '%Cánh sát%';

UPDATE content.lexeme_sense
SET meaning_vi = replace(replace(meaning_vi, 'cánh sát', 'cảnh sát'), 'Cánh sát', 'Cảnh sát')
WHERE meaning_vi LIKE '%cánh sát%' OR meaning_vi LIKE '%Cánh sát%';

UPDATE content.example_sentence
SET translation_vi = replace(replace(translation_vi, 'cánh sát', 'cảnh sát'), 'Cánh sát', 'Cảnh sát'),
    updated_at = CURRENT_TIMESTAMP
WHERE translation_vi LIKE '%cánh sát%' OR translation_vi LIKE '%Cánh sát%';

UPDATE content.lexeme
SET kanji_meaning_vi = replace(replace(kanji_meaning_vi, 'cánh sát', 'cảnh sát'), 'Cánh sát', 'Cảnh sát'),
    updated_at = CURRENT_TIMESTAMP
WHERE kanji_meaning_vi LIKE '%cánh sát%' OR kanji_meaning_vi LIKE '%Cánh sát%';

UPDATE content.kanji_example
SET meaning_vi = replace(replace(meaning_vi, 'cánh sát', 'cảnh sát'), 'Cánh sát', 'Cảnh sát')
WHERE meaning_vi LIKE '%cánh sát%' OR meaning_vi LIKE '%Cánh sát%';

-- A meaning list that names the same item twice ("cảnh sát; …; cảnh sát")
-- keeps the first occurrence. Only rows with a real repeat are touched, and a
-- list with brackets is left alone, because a ';' inside "(bằng xe; bằng tàu)"
-- is not a list separator.
WITH items AS (
  SELECT l.id, btrim(t.item) AS item, t.ord
  FROM content.lexeme l,
       unnest(string_to_array(l.short_meaning_vi, ';')) WITH ORDINALITY AS t(item, ord)
  WHERE l.short_meaning_vi LIKE '%;%' AND l.short_meaning_vi !~ '[(（]'
), dup AS (
  SELECT id FROM items WHERE item <> '' GROUP BY id HAVING count(*) > count(DISTINCT item)
), dedup AS (
  SELECT i.id, string_agg(i.item, '; ' ORDER BY i.first_ord) AS value
  FROM (
    SELECT id, item, min(ord) AS first_ord FROM items
    WHERE id IN (SELECT id FROM dup) AND item <> ''
    GROUP BY id, item
  ) i
  GROUP BY i.id
)
UPDATE content.lexeme l
SET short_meaning_vi = d.value, updated_at = CURRENT_TIMESTAMP
FROM dedup d
WHERE l.id = d.id AND l.short_meaning_vi IS DISTINCT FROM d.value;

WITH items AS (
  SELECT s.id, btrim(t.item) AS item, t.ord
  FROM content.lexeme_sense s,
       unnest(string_to_array(s.meaning_vi, ';')) WITH ORDINALITY AS t(item, ord)
  WHERE s.meaning_vi LIKE '%;%' AND s.meaning_vi !~ '[(（]'
), dup AS (
  SELECT id FROM items WHERE item <> '' GROUP BY id HAVING count(*) > count(DISTINCT item)
), dedup AS (
  SELECT i.id, string_agg(i.item, '; ' ORDER BY i.first_ord) AS value
  FROM (
    SELECT id, item, min(ord) AS first_ord FROM items
    WHERE id IN (SELECT id FROM dup) AND item <> ''
    GROUP BY id, item
  ) i
  GROUP BY i.id
)
UPDATE content.lexeme_sense s
SET meaning_vi = d.value
FROM dedup d
WHERE s.id = d.id AND s.meaning_vi IS DISTINCT FROM d.value;

-- ---------------------------------------------------------------------------
-- Grammar nuance (#55)
-- ---------------------------------------------------------------------------

-- The same text is repeated in grammar_point_detail, which the detail page
-- shows, so both tables are fixed from one list.
UPDATE content.grammar_point_detail d
SET meaning_vi = f.new_text
FROM content.grammar_point g, (VALUES
  ('ばかりに', 'Chỉ vì', 'Chỉ vì … (nên dẫn tới kết quả xấu, đáng tiếc)'),
  ('%ほしいばかりに', 'Chỉ vì muốn', 'Chỉ vì muốn (người khác) … (mà phải làm điều vất vả hoặc không hay)'),
  ('%たいばかりに', 'Chỉ vì muốn ....', 'Chỉ vì quá muốn … (mà phải làm điều vất vả hoặc không hay)')
) AS f(pattern_like, old_text, new_text)
WHERE d.grammar_point_id = g.id AND g.pattern LIKE f.pattern_like
  AND (g.meaning_vi = f.old_text OR g.meaning_vi = f.new_text)
  AND d.meaning_vi = f.old_text;

UPDATE content.grammar_point g
SET meaning_vi = f.new_text, updated_at = CURRENT_TIMESTAMP
FROM (VALUES
  ('ばかりに', 'Chỉ vì', 'Chỉ vì … (nên dẫn tới kết quả xấu, đáng tiếc)'),
  ('%ほしいばかりに', 'Chỉ vì muốn', 'Chỉ vì muốn (người khác) … (mà phải làm điều vất vả hoặc không hay)'),
  ('%たいばかりに', 'Chỉ vì muốn ....', 'Chỉ vì quá muốn … (mà phải làm điều vất vả hoặc không hay)')
) AS f(pattern_like, old_text, new_text)
WHERE g.pattern LIKE f.pattern_like AND g.meaning_vi = f.old_text;

-- ---------------------------------------------------------------------------
-- Life scenarios (#107, #102)
-- ---------------------------------------------------------------------------

-- #107: the English-menu scenario becomes "ask how to eat this dish".
UPDATE content.business_scenario
SET title_vi = 'Hỏi cách ăn một món lạ',
    title_ja = '料理の食べ方を聞く',
    description_vi = 'Hỏi cách ăn một món lạ'
WHERE slug = 'life101-request-english-menu' AND title_vi = 'Hỏi xin thực đơn tiếng Anh';

UPDATE content.scenario_step st
SET situation_vi = 'Tình huống: Hỏi cách ăn một món lạ. Hãy chọn cách diễn đạt phù hợp.',
    situation_ja = '料理の食べ方を聞く。どのように伝えますか。'
FROM content.business_scenario s
WHERE st.scenario_id = s.id AND s.slug = 'life101-request-english-menu'
  AND st.situation_ja = '英語のメニューを頼む。どのように伝えますか。';

-- The same sentence is also a wrong choice in another dining scenario, so it
-- is replaced everywhere it appears.
UPDATE content.scenario_choice c
SET text_ja = 'この料理はどうやって食べればいいですか。',
    text_vi = 'Món này nên ăn như thế nào ạ?'
FROM content.scenario_step st
JOIN content.business_scenario s ON s.id = st.scenario_id
WHERE c.step_id = st.id AND s.slug LIKE 'life101-%'
  AND c.text_ja = '英語のメニューはありますか。';

-- #102: one icon per category instead of the same map for every scenario.
UPDATE content.business_scenario s
SET icon_emoji = v.icon
FROM (VALUES
  ('admin', '🏛️'), ('arrival', '✈️'), ('banking', '🏦'), ('beauty', '💇'),
  ('community', '🏘️'), ('delivery', '📦'), ('dining', '🍽️'), ('emergency', '🚨'),
  ('family', '👪'), ('health', '🏥'), ('housing', '🏠'), ('repair', '🔧'),
  ('shopping', '🛍️'), ('transport', '🚃'), ('utilities', '💡'), ('work', '👷')
) AS v(category, icon)
WHERE s.slug LIKE 'life101-%' AND s.category = v.category AND s.icon_emoji = '🗾';

-- #102: a description that sets the scene instead of repeating the title.
-- A few scenarios sit outside their category's usual place, so they get their
-- own line first.
UPDATE content.business_scenario s
SET description_vi = v.place
FROM (VALUES
  ('life101-community-city-office', 'Tại tòa thị chính.'),
  ('life101-community-lost-item', 'Tại quầy đồ thất lạc ở nhà ga.')
) AS v(slug, place)
WHERE s.slug = v.slug AND s.description_vi = s.title_vi;

UPDATE content.business_scenario s
SET description_vi = v.place
FROM (VALUES
  ('admin', 'Tại quầy thủ tục của phường hoặc cơ quan hành chính.'),
  ('arrival', 'Vừa đến Nhật, tại sân bay hoặc trên đường về chỗ ở.'),
  ('banking', 'Khi làm việc với ngân hàng.'),
  ('beauty', 'Tại tiệm cắt tóc hoặc salon làm đẹp.'),
  ('community', 'Trong cuộc sống hằng ngày ở khu phố.'),
  ('delivery', 'Khi nhận hoặc gửi hàng qua dịch vụ giao hàng.'),
  ('dining', 'Khi đi ăn hoặc đặt bàn ở nhà hàng, quán ăn.'),
  ('emergency', 'Khi có sự cố và cần người giúp ngay.'),
  ('family', 'Khi trao đổi với người thân trong gia đình.'),
  ('health', 'Tại phòng khám, bệnh viện hoặc hiệu thuốc.'),
  ('housing', 'Khi thuê nhà hoặc trao đổi với chủ nhà.'),
  ('repair', 'Khi đồ trong nhà bị hỏng và cần người sửa.'),
  ('shopping', 'Tại cửa hàng, ở quầy hoặc khi hỏi nhân viên.'),
  ('transport', 'Khi đi lại bằng tàu, xe buýt hoặc taxi.'),
  ('utilities', 'Khi đăng ký hoặc hỏi về điện, nước, gas, internet hoặc điện thoại.'),
  ('work', 'Khi trao đổi công việc với cấp trên hoặc đồng nghiệp.')
) AS v(category, place)
WHERE s.slug LIKE 'life101-%' AND s.category = v.category AND s.description_vi = s.title_vi;

-- #102: feedback that names what each sentence actually says.
UPDATE content.scenario_choice c
SET feedback_vi = 'Đúng. Câu 「' || c.text_ja || '」 nghĩa là "' || rtrim(c.text_vi, '.')
  || '", phù hợp với tình huống: ' || s.title_vi || '.'
FROM content.scenario_step st
JOIN content.business_scenario s ON s.id = st.scenario_id
WHERE c.step_id = st.id AND s.slug LIKE 'life101-%' AND c.is_optimal
  AND c.feedback_vi = 'Câu này truyền đạt yêu cầu hoặc thông tin phù hợp với tình huống.';

UPDATE content.scenario_choice c
SET feedback_vi = 'Câu này nghĩa là "' || rtrim(c.text_vi, '.')
  || '", tức là một việc khác. Tình huống cần: ' || s.title_vi || '.'
FROM content.scenario_step st
JOIN content.business_scenario s ON s.id = st.scenario_id
WHERE c.step_id = st.id AND s.slug LIKE 'life101-%' AND NOT c.is_optimal
  AND c.feedback_vi = 'Câu này diễn đạt một nhu cầu khác. Hãy chọn câu phù hợp với tình huống.';

-- ---------------------------------------------------------------------------
-- Achievements (#132)
-- ---------------------------------------------------------------------------

UPDATE gamification.achievement_definition
SET category = 'learning', updated_at = CURRENT_TIMESTAMP
WHERE slug = 'daily-explorer' AND category = 'social';
