-- Email apology scenario fixes from the kiokoto.com test report.
--
-- Data-only and idempotent: every UPDATE matches the old value, so it is safe
-- on an empty database (0 rows) and a second run changes nothing.
--
-- Rollback: every old value is named below, so a reverse UPDATE restores it.
--
--   #103  Step 2 asked the learner to write the email's opening, but every
--         choice is a recipient line (宛名). The step now asks for that.
--   #104  Step 3 choices had no Vietnamese translation, while steps 1 and 2
--         repeated the Japanese inside theirs. Every choice now carries a
--         Vietnamese-only translation, shown under the Japanese. The client
--         is "ông/bà" throughout, except 2B, whose さん the step teaches is too
--         familiar, so its translation keeps the casual "anh/chị".

-- #103
UPDATE content.scenario_step st
SET situation_vi = 'Tiếp theo, hãy ghi tên người nhận (宛名) ở đầu email. Tanaka-san là trưởng phòng kinh doanh (営業部長) của công ty ABC. Chọn cách ghi tên người nhận phù hợp.',
    situation_ja = '次はメールの宛名です。田中さんはABC株式会社の営業部長です。適切な宛名を選んでください。'
FROM content.business_scenario s
WHERE st.scenario_id = s.id AND s.slug = 'email-late-meeting' AND st.step_order = 2
  AND st.situation_vi = 'Tốt lắm! Bây giờ hãy viết phần mở đầu email. Tanaka-san là trưởng phòng kinh doanh (営業部長). Chọn cách xưng hô phù hợp.'
  AND st.situation_ja = '次はメールの書き出しです。田中さんは営業部長です。';

-- #104
UPDATE content.scenario_choice c
SET text_vi = v.new_vi
FROM content.scenario_step st
JOIN content.business_scenario s ON s.id = st.scenario_id,
(VALUES
  (1, 'A', '件名: 遅刻のお詫び (Xin lỗi về việc đến muộn)', 'Tiêu đề: Xin lỗi vì đã đến muộn'),
  (1, 'B', '件名: すみません (Xin lỗi)', 'Tiêu đề: Xin lỗi'),
  (1, 'C', '件名: 会議について (Về cuộc họp)', 'Tiêu đề: Về cuộc họp'),
  (2, 'A', 'ABC株式会社 営業部長 田中様 (Công ty ABC, Trưởng phòng KD, Tanaka-sama)', 'Công ty ABC, Trưởng phòng Kinh doanh, ông/bà Tanaka (様)'),
  (2, 'B', '田中さんへ (Gửi Tanaka-san)', 'Gửi anh/chị Tanaka (さん)'),
  (2, 'C', '田中部長殿 (Trưởng phòng Tanaka)', 'Gửi Trưởng phòng Tanaka (殿)'),
  (3, 'A', '今後このようなことがないよう十分注意いたします。何卒よろしくお願い申し上げます。', 'Từ nay tôi sẽ hết sức chú ý để việc này không lặp lại. Rất mong ông/bà thông cảm và tiếp tục giúp đỡ.'),
  (3, 'B', 'すみませんでした。よろしくお願いします。', 'Tôi xin lỗi. Mong ông/bà giúp đỡ.'),
  (3, 'C', '以上、よろしくお願いいたします。', 'Trên đây là nội dung của tôi, rất mong ông/bà giúp đỡ.')
) AS v(step_order, choice_key, old_vi, new_vi)
WHERE c.step_id = st.id AND s.slug = 'email-late-meeting'
  AND st.step_order = v.step_order AND c.choice_key = v.choice_key
  AND c.text_vi = v.old_vi;
