-- Report: public decks (2026-12-19). Four system decks did not show on the public decks screen.
--
-- 1. 00000000-0000-4000-8000-fc0000000001 "BJT Từ vựng kinh doanh cơ bản" and
--    00000000-0000-4000-8000-fc0000000002 "Keigo trong email business" showed 0 cards. seed-learning-practice.ts
--    stored their cards with status 'published', but the app counts and lists only 'active' cards, and each card
--    linked a made-up Unsplash image (seed/nihongo-bjt-learning-seed-v1/...) that the publication rules reject
--    for public decks. The cards become active, the made-up image links go, and a deck that has no cards at all
--    gets its seed cards. The descriptions stop promising an image on every card.
-- 2. "Tự giới thiệu & Chào hỏi nơi công sở" and "Ứng xử qua điện thoại công sở" were withdrawn to private by
--    20261205120000_ugc_publication_and_reports, because three of their cards use ○ (U+25CB), a character the
--    publication text filter rejects. ○ becomes 〇 (U+3007, the same placeholder in Japanese text), and the decks
--    become public again unless an admin took them down or a report against them was resolved.
--
-- Only system decks (owner_user_id IS NULL) are touched. A user's clone of a system deck links the same card
-- rows, so its copies of the three cards get 〇 too. Anything that would still fail the publication rules is
-- skipped (card stays hidden, deck stays private) instead of failing the deploy. A deck that already holds some
-- of its seed cards keeps them as they are. Every step is guarded, so a second run changes nothing.
-- Rollback: set the cards back to 'published', put ○ back in the three cards (seed-flashcard-decks-workplace.ts),
-- set the two decks private and restore the two descriptions quoted below.

-- 1a. Remove the made-up seed image links from the cards of the two BJT seed decks.
DELETE FROM learning.card_media_link ml
USING learning.deck_card dc, media.asset a
WHERE ml.card_id = dc.card_id
  AND dc.deck_id IN ('00000000-0000-4000-8000-fc0000000001', '00000000-0000-4000-8000-fc0000000002')
  AND ml.asset_id = a.id
  AND ml.role = 'primary_image'
  AND a.provider = 'unsplash'
  AND a.object_key LIKE 'seed/nihongo-bjt-learning-seed-v1/%';

-- 1b. Their cards were stored as 'published'; the app shows 'active' cards.
UPDATE learning.flashcard_variant fv
SET status = 'active', updated_at = CURRENT_TIMESTAMP
FROM learning.deck_card dc
WHERE dc.card_id = fv.id
  AND dc.deck_id IN ('00000000-0000-4000-8000-fc0000000001', '00000000-0000-4000-8000-fc0000000002')
  AND dc.deleted_at IS NULL
  AND fv.status = 'published'
  AND fv.admin_takedown_at IS NULL
  AND fv.source_type IN ('bjt_vocabulary', 'bjt_keigo')
  -- A card that would still fail the publication rules (another image, rejected text) stays hidden
  -- rather than failing the deploy.
  AND NOT learning.ugc_card_rejected(fv);

-- 1c. A deck that never got its cards gets the seed cards (same text as seed-learning-practice.ts).
WITH seed_cards (deck_id, position, front_text, back_text, reading, source_type) AS (VALUES
  ('00000000-0000-4000-8000-fc0000000001'::uuid, 0, '会議', 'cuộc họp / meeting', 'かいぎ', 'bjt_vocabulary'),
  ('00000000-0000-4000-8000-fc0000000001'::uuid, 1, '報告書', 'báo cáo / report', 'ほうこくしょ', 'bjt_vocabulary'),
  ('00000000-0000-4000-8000-fc0000000001'::uuid, 2, '納期', 'hạn giao hàng / delivery deadline', 'のうき', 'bjt_vocabulary'),
  ('00000000-0000-4000-8000-fc0000000001'::uuid, 3, '取引先', 'đối tác kinh doanh / business partner', 'とりひきさき', 'bjt_vocabulary'),
  ('00000000-0000-4000-8000-fc0000000001'::uuid, 4, '経費', 'chi phí / expense', 'けいひ', 'bjt_vocabulary'),
  ('00000000-0000-4000-8000-fc0000000001'::uuid, 5, '議事録', 'biên bản họp / meeting minutes', 'ぎじろく', 'bjt_vocabulary'),
  ('00000000-0000-4000-8000-fc0000000001'::uuid, 6, '売上', 'doanh thu / sales revenue', 'うりあげ', 'bjt_vocabulary'),
  ('00000000-0000-4000-8000-fc0000000001'::uuid, 7, '人事', 'nhân sự / human resources', 'じんじ', 'bjt_vocabulary'),
  ('00000000-0000-4000-8000-fc0000000001'::uuid, 8, '出張', 'công tác / business trip', 'しゅっちょう', 'bjt_vocabulary'),
  ('00000000-0000-4000-8000-fc0000000001'::uuid, 9, '契約', 'hợp đồng / contract', 'けいやく', 'bjt_vocabulary'),
  ('00000000-0000-4000-8000-fc0000000001'::uuid, 10, '請求書', 'hóa đơn / invoice', 'せいきゅうしょ', 'bjt_vocabulary'),
  ('00000000-0000-4000-8000-fc0000000001'::uuid, 11, '研修', 'đào tạo / training', 'けんしゅう', 'bjt_vocabulary'),
  ('00000000-0000-4000-8000-fc0000000001'::uuid, 12, '残業', 'làm thêm giờ / overtime', 'ざんぎょう', 'bjt_vocabulary'),
  ('00000000-0000-4000-8000-fc0000000001'::uuid, 13, '有給休暇', 'nghỉ phép có lương / paid leave', 'ゆうきゅうきゅうか', 'bjt_vocabulary'),
  ('00000000-0000-4000-8000-fc0000000001'::uuid, 14, '昇進', 'thăng chức / promotion', 'しょうしん', 'bjt_vocabulary'),
  ('00000000-0000-4000-8000-fc0000000001'::uuid, 15, '退職', 'nghỉ việc / resignation', 'たいしょく', 'bjt_vocabulary'),
  ('00000000-0000-4000-8000-fc0000000001'::uuid, 16, '面接', 'phỏng vấn / interview', 'めんせつ', 'bjt_vocabulary'),
  ('00000000-0000-4000-8000-fc0000000001'::uuid, 17, '名刺', 'danh thiếp / business card', 'めいし', 'bjt_vocabulary'),
  ('00000000-0000-4000-8000-fc0000000001'::uuid, 18, '敬語', 'kính ngữ / honorific language', 'けいご', 'bjt_vocabulary'),
  ('00000000-0000-4000-8000-fc0000000001'::uuid, 19, '挨拶', 'chào hỏi / greeting', 'あいさつ', 'bjt_vocabulary'),
  ('00000000-0000-4000-8000-fc0000000002'::uuid, 0, 'お世話になっております', 'Cảm ơn quý vị đã giúp đỡ (opening business email)', 'おせわになっております', 'bjt_keigo'),
  ('00000000-0000-4000-8000-fc0000000002'::uuid, 1, 'ご確認ください', 'Xin vui lòng xác nhận / Please confirm', 'ごかくにんください', 'bjt_keigo'),
  ('00000000-0000-4000-8000-fc0000000002'::uuid, 2, '恐れ入りますが', 'Xin lỗi làm phiền nhưng... / I''m sorry to trouble you but...', 'おそれいりますが', 'bjt_keigo'),
  ('00000000-0000-4000-8000-fc0000000002'::uuid, 3, '承知いたしました', 'Tôi đã hiểu / Understood (humble)', 'しょうちいたしました', 'bjt_keigo'),
  ('00000000-0000-4000-8000-fc0000000002'::uuid, 4, 'ご検討のほどよろしくお願いいたします', 'Kính mong quý vị xem xét / Please kindly consider', 'ごけんとうのほどよろしくおねがいいたします', 'bjt_keigo'),
  ('00000000-0000-4000-8000-fc0000000002'::uuid, 5, 'お手数をおかけしますが', 'Xin lỗi đã gây phiền phức / Sorry for the trouble', 'おてすうをおかけしますが', 'bjt_keigo'),
  ('00000000-0000-4000-8000-fc0000000002'::uuid, 6, 'ご査収ください', 'Xin vui lòng kiểm tra và nhận / Please review and accept', 'ごさしゅうください', 'bjt_keigo'),
  ('00000000-0000-4000-8000-fc0000000002'::uuid, 7, 'お忙しいところ恐縮ですが', 'Biết quý vị đang bận nhưng... / I know you''re busy but...', 'おいそがしいところきょうしゅくですが', 'bjt_keigo'),
  ('00000000-0000-4000-8000-fc0000000002'::uuid, 8, 'ご連絡いただけますでしょうか', 'Có thể liên hệ cho tôi được không? / Could you contact me?', 'ごれんらくいただけますでしょうか', 'bjt_keigo'),
  ('00000000-0000-4000-8000-fc0000000002'::uuid, 9, '何卒よろしくお願い申し上げます', 'Kính mong nhận được sự giúp đỡ / Most sincerely yours', 'なにとぞよろしくおねがいもうしあげます', 'bjt_keigo')
), empty_decks AS (
  SELECT d.id FROM learning.deck d
  WHERE d.id IN ('00000000-0000-4000-8000-fc0000000001', '00000000-0000-4000-8000-fc0000000002')
    AND d.owner_user_id IS NULL
    AND NOT EXISTS (SELECT 1 FROM learning.deck_card dc WHERE dc.deck_id = d.id)
), new_cards AS (
  INSERT INTO learning.flashcard_variant (source_type, source_id, front_text, back_text, reading, status, updated_at)
  SELECT s.source_type, s.deck_id, s.front_text, s.back_text, s.reading, 'active', CURRENT_TIMESTAMP
  FROM seed_cards s JOIN empty_decks e ON e.id = s.deck_id
  RETURNING id, source_id, front_text
)
INSERT INTO learning.deck_card (deck_id, card_id, position, updated_at)
SELECT n.source_id, n.id, s.position, CURRENT_TIMESTAMP
FROM new_cards n JOIN seed_cards s ON s.deck_id = n.source_id AND s.front_text = n.front_text;

-- 1d. The descriptions promised an image on every card.
UPDATE learning.deck SET
  description_vi = '20 từ vựng kinh doanh thiết yếu cho BJT J5-J3.',
  description_ja = 'BJT J5〜J3向けビジネス基本語彙20語。',
  updated_at = CURRENT_TIMESTAMP
WHERE id = '00000000-0000-4000-8000-fc0000000001' AND owner_user_id IS NULL
  AND description_vi = '20 từ vựng kinh doanh thiết yếu cho BJT J5-J3. Mỗi thẻ có hình ảnh minh họa.'
  AND description_ja = 'BJT J5〜J3向けビジネス基本語彙20語。各カードにイメージ付き。';
UPDATE learning.deck SET
  description_vi = '10 mẫu câu kính ngữ thường dùng trong email kinh doanh.',
  description_ja = 'ビジネスメールで使う敬語フレーズ10選。',
  updated_at = CURRENT_TIMESTAMP
WHERE id = '00000000-0000-4000-8000-fc0000000002' AND owner_user_id IS NULL
  AND description_vi = '10 mẫu câu kính ngữ thường dùng trong email kinh doanh. Mỗi thẻ có hình minh họa.'
  AND description_ja = 'ビジネスメールで使う敬語フレーズ10選。各カードにイメージ付き。';

-- 2a. ○ (U+25CB) is rejected by the publication filter; 〇 (U+3007) is the usual placeholder in Japanese.
UPDATE learning.flashcard_variant fv SET
  front_text = replace(fv.front_text, '○', '〇'),
  back_text = replace(fv.back_text, '○', '〇'),
  reading = replace(fv.reading, '○', '〇'),
  updated_at = CURRENT_TIMESTAMP
FROM learning.deck_card dc JOIN learning.deck d ON d.id = dc.deck_id
WHERE dc.card_id = fv.id
  AND d.owner_user_id IS NULL
  AND d.title_vi IN ('Tự giới thiệu & Chào hỏi nơi công sở', 'Ứng xử qua điện thoại công sở')
  AND d.status = 'active'
  AND d.admin_takedown_at IS NULL
  AND fv.source_type = 'seed_workplace'
  AND concat_ws(E'\n', fv.front_text, fv.back_text, fv.reading) LIKE '%○%';

-- 2b. Publish the two withdrawn decks again, unless an admin removed them or a report was upheld.
UPDATE learning.deck d SET visibility = 'public', updated_at = CURRENT_TIMESTAMP
WHERE d.owner_user_id IS NULL
  AND d.title_vi IN ('Tự giới thiệu & Chào hỏi nơi công sở', 'Ứng xử qua điện thoại công sở')
  AND d.visibility = 'private'
  AND d.status = 'active'
  AND d.admin_takedown_at IS NULL
  AND NOT EXISTS (SELECT 1 FROM ops.deck_report r WHERE r.deck_id = d.id AND r.status = 'resolved')
  -- Only the seeded deck (it holds the seed cards), and only when every card now passes the publication rules,
  -- so unexpected content keeps the deck private instead of failing the deploy.
  AND EXISTS (SELECT 1 FROM learning.deck_card dc JOIN learning.flashcard_variant fv ON fv.id = dc.card_id
              WHERE dc.deck_id = d.id AND dc.deleted_at IS NULL AND fv.status = 'active' AND fv.source_type = 'seed_workplace')
  AND NOT EXISTS (SELECT 1 FROM learning.deck_card dc JOIN learning.flashcard_variant fv ON fv.id = dc.card_id
                  WHERE dc.deck_id = d.id AND dc.deleted_at IS NULL AND fv.status = 'active' AND learning.ugc_card_rejected(fv))
  AND NOT learning.ugc_text_rejected(concat_ws(E'\n', d.title_vi, d.title_ja, d.description_vi, d.description_ja));
