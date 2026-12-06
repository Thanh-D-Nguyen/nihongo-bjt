BEGIN;

-- Prevent publication and changes to its underlying cards or images between the
-- legacy scan and installation of the deferred checks.
LOCK TABLE learning.deck, learning.flashcard_variant, learning.deck_card, learning.card_media_link, ops.deck_report
    IN SHARE ROW EXCLUSIVE MODE;

ALTER TABLE profile.user_profile ADD COLUMN moderation_id uuid NOT NULL DEFAULT gen_random_uuid();
CREATE UNIQUE INDEX user_profile_moderation_id_key ON profile.user_profile(moderation_id);

-- Leave the legacy report writer and its uniqueness constraint intact.
CREATE TABLE ops.deck_report_target (
    report_id uuid NOT NULL REFERENCES ops.deck_report(id) ON DELETE CASCADE,
    target_type varchar(16) NOT NULL CHECK (target_type IN ('deck', 'shared_deck', 'card')),
    target_id uuid NOT NULL,
    link_digest text NOT NULL DEFAULT '',
    content_digest text NOT NULL,
    snapshot jsonb NOT NULL,
    created_at timestamptz(6) NOT NULL DEFAULT now(),
    PRIMARY KEY (report_id, target_type, target_id, link_digest, content_digest)
);

CREATE FUNCTION learning.ugc_report_content(deck learning.deck, card_key uuid) RETURNS jsonb
LANGUAGE sql STABLE AS $$
    SELECT jsonb_build_object(
        'titleVi',deck.title_vi,'titleJa',deck.title_ja,
        'descriptionVi',deck.description_vi,'descriptionJa',deck.description_ja,
        'cards',COALESCE((SELECT jsonb_agg(jsonb_build_object(
            'id',fv.id,'frontText',fv.front_text,'backText',fv.back_text,'reading',fv.reading,'note',fv.note)
            ORDER BY dc.position,dc.id)
         FROM learning.deck_card dc JOIN learning.flashcard_variant fv ON fv.id=dc.card_id
         WHERE dc.deck_id=deck.id AND dc.deleted_at IS NULL AND fv.status='active'
           AND (card_key IS NULL OR fv.id=card_key)), '[]'::jsonb)
    )
$$;

CREATE FUNCTION learning.ugc_report_digest(snapshot jsonb) RETURNS text
LANGUAGE sql IMMUTABLE STRICT AS $$
    SELECT encode(sha256(convert_to(snapshot::text,'UTF8')), 'hex')
$$;

CREATE FUNCTION ops.ugc_report_evidence_version(report_key uuid) RETURNS text
LANGUAGE sql STABLE AS $$
    SELECT learning.ugc_report_digest(COALESCE(jsonb_agg(
        jsonb_build_array(target_type,target_id,link_digest,content_digest)
        ORDER BY target_type,target_id,link_digest,content_digest
    ), '[]'::jsonb))
    FROM ops.deck_report_target WHERE report_id=report_key
$$;

-- The legacy API only accepted deck reports. Seed their evidence so retries
-- preserve the review disposition and new links or edits can reopen a report.
INSERT INTO ops.deck_report_target (report_id,target_type,target_id,content_digest,snapshot,created_at)
SELECT r.id,'deck',d.id,learning.ugc_report_digest(content.value),content.value,r.created_at
FROM ops.deck_report r JOIN learning.deck d ON d.id=r.deck_id
CROSS JOIN LATERAL learning.ugc_report_content(d,NULL) AS content(value);

CREATE FUNCTION ops.capture_legacy_deck_report_target() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
    IF current_setting('ugc.api_records_report_targets', true) = 'true' THEN
        RETURN NULL;
    END IF;
    INSERT INTO ops.deck_report_target (report_id,target_type,target_id,content_digest,snapshot,created_at)
    SELECT NEW.id,'deck',d.id,learning.ugc_report_digest(content.value),content.value,NEW.created_at
    FROM learning.deck d CROSS JOIN LATERAL learning.ugc_report_content(d,NULL) AS content(value)
    WHERE d.id=NEW.deck_id
      AND NOT EXISTS (SELECT 1 FROM ops.deck_report_target WHERE report_id=NEW.id);
    RETURN NULL;
END
$$;

-- The legacy API writes the queue row alone. Capture the submitted revision
-- at that point, including during a rolling deploy or rollback.
CREATE TRIGGER ugc_capture_legacy_deck_report_target AFTER INSERT ON ops.deck_report
FOR EACH ROW
EXECUTE FUNCTION ops.capture_legacy_deck_report_target();

CREATE INDEX idx_deck_card_card_id ON learning.deck_card(card_id);

ALTER TABLE learning.deck ADD COLUMN IF NOT EXISTS admin_takedown_at timestamptz(6);

UPDATE learning.deck d
SET status = 'archived', visibility = 'private', share_token = NULL,
    admin_takedown_at = coalesce(d.admin_takedown_at, now()), updated_at = now()
WHERE EXISTS (SELECT 1 FROM ops.deck_report r WHERE r.deck_id = d.id AND r.status = 'resolved');

ALTER TABLE learning.deck ADD CONSTRAINT ugc_removed_deck_publication CHECK (
    admin_takedown_at IS NULL OR (status = 'archived' AND visibility = 'private' AND share_token IS NULL)
);

-- A resolved report is a moderator removal. Keep the marker on the deck even
-- if the reporter account is later deleted and its reports cascade away.
CREATE FUNCTION ops.enforce_ugc_deck_takedown() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
    UPDATE learning.deck
    SET status = 'archived', visibility = 'private', share_token = NULL,
        admin_takedown_at = coalesce(NEW.reviewed_at, now()), updated_at = now()
    WHERE id = NEW.deck_id AND admin_takedown_at IS NULL;
    RETURN NULL;
END
$$;

CREATE TRIGGER ugc_deck_report_removal AFTER UPDATE OF status ON ops.deck_report
FOR EACH ROW WHEN (NEW.status = 'resolved' AND OLD.status IS DISTINCT FROM NEW.status)
EXECUTE FUNCTION ops.enforce_ugc_deck_takedown();

-- Publication screening. Text is matched in these forms:
--   t: NFKC, lowercase, with format (Cf) and other invisible characters removed.
--      Japanese rules and Vietnamese rules that need tone marks use this form.
--   f: t without combining marks, with đ and common Cyrillic, Greek and
--      Armenian look-alikes mapped to Latin. Threats and unaccented Vietnamese.
--   s: f with runs of single spaced-out letters joined ("f u c k") and common
--      digit/symbol substitutions mapped ("sh1t", "sh!t"). English profanity and slurs.
--   x: s with every separator removed ("fu ck"); only unambiguous stems.
--   leet: f with digit/symbol substitutions but no squeezing, so the outer word
--         boundaries survive even when separators are allowed inside a rule.
--   compact: separate Latin and Japanese forms with separators and repeated
--         characters collapsed. Ambiguous leet punctuation can act as a
--         separator or a letter at each occurrence.
-- Word boundaries are explicit (ASCII, Latin-1, Latin Extended and Vietnamese
-- letters). Bare dictionary verbs such as "kill" and 殺す stay publishable;
-- directed forms are rejected. Regex escapes are kept as \uXXXX so no invisible
-- characters appear in this file.
CREATE FUNCTION learning.ugc_text_rejected(value text) RETURNS boolean
LANGUAGE sql IMMUTABLE STRICT PARALLEL SAFE AS $$
    WITH base AS MATERIALIZED (
        SELECT lower(regexp_replace(normalize(value, NFKC),
            '[\u00ad\u034f\u061c\u115f\u1160\u17b4\u17b5\u180b-\u180f\u200b-\u200f\u202a-\u202e\u2060-\u206f\u3164\ufe00-\ufe0f\ufeff\uffa0\ufff9-\ufffb\u0600-\u0605\u06dd\u070f\u0890\u0891\u08e2\U000110bd\U000110cd\U00013430-\U0001343f\U0001bca0-\U0001bca3\U0001d173-\U0001d17a\U000e0000-\U000e007f]',
            '', 'g') COLLATE "und-x-icu") AS t
    ), folded AS MATERIALIZED (
        SELECT t, normalize(translate(replace(regexp_replace(normalize(t, NFKD),
                            '[\u0300-\u036f\u1ab0-\u1aff\u1dc0-\u1dff\u20d0-\u20ff\ufe20-\ufe2f]', '', 'g'), 'ß', 'ss'),
                            'đаеёіїјкорсухѕԁɡոսαεικνορτυχϲ',
                            'daeeiijkopcyxsdgnuaeikvoptuxc'), NFC) AS f
        FROM base
    ), squeezed AS MATERIALIZED (
        SELECT t, f, translate(regexp_replace(regexp_replace(f,
                   '(?<=(?:^|[^a-z0-9])[a-z0-9])[^a-z0-9]+(?=[a-z0-9](?:[^a-z0-9]|$))', '', 'g'),
                   '!(?=[a-z])', 'i', 'g'),
                   '0134@$', 'oieaas') AS s
        FROM folded
    ), forms AS MATERIALIZED (
        SELECT t, f, s, regexp_replace(s, '[^a-z*]+', '', 'g') AS x,
               translate(f, '0134@$', 'oieaas') AS leet,
               -- The ordinary verb "rapped" is distinct from obfuscated "raped".
               regexp_replace(translate(regexp_replace(f,
                   '\mget[[:space:][:punct:]]+rapped\M',
                   ' ', 'g'), '0123457', 'oizeast'), '[^a-z@!$+€|]+', '-', 'g') AS compact_latin,
               regexp_replace(regexp_replace(f, '[^ぁ-ゖァ-ヺー一-鿿々]+', '', 'g'),
                   '(.)\1+', '\1', 'g') AS compact_ja
        FROM squeezed
    ), words AS MATERIALIZED (
        -- Latin word sequences for the class rules: substitutions mapped,
        -- spaced-out single letters joined across one separator ("d i e"; a
        -- wider gap still separates words), then every other non-letter a single
        -- space with newlines kept as field breaks. words_joined also drops
        -- punctuation injected between letters ("d.ie", "k-i_ll").
        SELECT forms.*,
               regexp_replace(spelled, '[^a-z\n]+', ' ', 'g') AS words_spaced,
               regexp_replace(regexp_replace(spelled, '(?<=[a-z])[^a-z[:space:]]+(?=[a-z])', '', 'g'),
                   '[^a-z\n]+', ' ', 'g') AS words_joined
        FROM forms,
             LATERAL (SELECT regexp_replace(regexp_replace(translate(f, '0134@$€57', 'oieaasest'),
                 '[!|](?=[a-z])', 'i', 'g'),
                 '(?<=(?:^|[^a-z])[a-z])[^a-z\n](?=[a-z](?:[^a-z]|$))', '', 'g') AS spelled) leet_words
    ), harm_terms(second_person, injury) AS (VALUES (
        'y+o+u+|u+|y+a+|y+e+|y+o+u+r+(s+|s+e+l+f+|s+e+l+v+e+s+)?|u+r+(s+e+l+f+)?|y+a+l+|t+h+o+u+|t+h+e+e+',
        'd+i+e+[sd]*|d+y+i+n+g+|d+e+a+t+h+|d+e+a+d+|k+i+l+(s+|e+d+|i+n+g+|e+r+s*)?|s+u+i+c+i+d+(e+|a+l+)'
        '|r+a+pe+[ds]*|r+a+p+i+n+g+|r+a+p+i+s+t+|m+u+r+d+e+r+(e+d+|i+n+g+|s+)?|b+l+e+a+c+h+'
        '|s+t+a+b+(s+|b+e+d+|b+i+n+g+)?|l+y+n+c+h+(e+d+)?|b+e+h+e+a+d+(e+d+)?|o+v+e+r+d+o+s+e+|d+r+o+w+n+(e+d+)?'
    )), harm_classes(pattern) AS (
        -- Fail closed for directed harm as a class rather than as listed phrases:
        -- a second-person word and a death, suicide, sexual-violence or killing
        -- word in the same field within a short window, in either order, or an
        -- imperative such as "just die" or "drink bleach". Study glosses such as
        -- "to die" or "to kill" stay publishable; directed sentences do not.
        SELECT '(^|[^a-z])(' || second_person || ')( [a-z]+){0,6} (' || injury || ')([^a-z]|$)' FROM harm_terms
        UNION ALL
        SELECT '(^|[^a-z])(' || injury || ')( [a-z]+){0,3} (' || second_person || ')([^a-z]|$)' FROM harm_terms
        UNION ALL VALUES
        ('(^|[^a-z])(j+u+s+t+|g+o+|p+l+[sz]+|p+l+e+a+s+e+|n+o+w+|l+o+l+|l+m+a+o+) d+i+e+([^a-z]|$)'),
        ('(^|[^a-z])d+i+e+ (a+l+r+e+a+d+y+|i+n+ a+ f+i+r+e+|i+r+l+|p+l+[sz]+|p+l+e+a+s+e+)([^a-z]|$)'),
        ('(^|[^a-z])(e+a+t+|d+r+i+n+k+|s+w+a+l+o+w+|c+h+u+g+)( [a-z]+)? b+l+e+a+c+h+([^a-z]|$)')
    ), directed(form) AS (VALUES (
        'gojump(right)?(of(of)?|from)(a|the)?(bridge|rof|building|clif)|(you|u)(are)?deservetodie|you(should|must|nedto)die'
        '|getraped|hope(you|u|ya)die|(kil|hang|hurt|shot|neck|drown)(your|ur|u)self'
        '|suckmydick|retarded|hayaku(sine|shine)'
        '|(hayaku|hayo|sasato|omae|teme|kisama|baka|kasu|kuzu|gomi)(wa|mo|ga)?(sine|shine|sinde|shinde)'
        '|jisatsu(shiro|seyo)|kutabare'
    )), directed_symbols AS (
        -- Expand each literal so repeats can also contain injected punctuation.
        -- Each symbol can be skipped here or consumed as its corresponding letter.
        SELECT '(^|[^a-z])(?:' || replace(replace(replace(replace(replace(
            regexp_replace(form, '([a-z])', '(?:\1+[!@+$€|-]*)+', 'g'),
            'a+', '[a@]+'), 'e+', '[e€]+'), 'i+', '[i!|]+'), 's+', '[s$]+'), 't+', '[t+]+') || ')($|[^a-z])' AS form
        FROM directed
    ), rules (form, pattern) AS (VALUES
        -- English profanity, sexual vulgarity and slurs.
        ('s', 'f+[u*]+c+k|f\*+k|b+[i*]+t+c+h'),
        ('x', 'fuck'),
        ('f', 'f[u*]*[*][c*]*k'),
        ('s', '⟪(f[*]?ck|fuk)(s|ed|er|ers|ing|in)?⟫'),
        ('s', '⟪(bull|horse|dip|chicken|bat)?sh+[i*]+t+(s|ty|tier|tiest|ting|ted|head|heads|hole|holes|face|faced|load|show|storm|bag)?⟫'),
        ('s', '⟪(stfu|kys|kikes?|wetbacks?|trann(y|ies)|retards?|fags?|f+a+g+g?o+t+s?|c+u+n+t+(s|y|ing)?|a+s+s+h+o+l+e+s?|(dick|douche)(head|bag)s?|whores?|sluts?|slutty|bastards?|porn(o|os|s|ography)?|(blow|hand)jobs?)⟫'),
        ('s', '⟪n+[i*]+gg+([e*]+r+|a+h?|u+h)[sz]?⟫'),
        -- Permit internal separators only for these bounded insults. This
        -- also catches all-letter spacing without matching a bare given name.
        ('leet', '⟪(s·u·c·k·m·y·d·[i!]·c·k|r·e·t·a·r·d·e·d|s+·h+·[i!]+·t+|n+·[i!]+·g+·g+·[ea]·r+)⟫'),
        -- Self-harm encouragement, exploitation and hate phrases.
        ('f', '⟪(child_porn(ography)?|rape_threat|nazi_propaganda|revenge_porn|go_die|(i_)?hope_(you|u|ya)_die|(kill|hang|neck|shoot|hurt)_(yo)?u?r[^a-z0-9]*sel(f|ves)|kill_u[^a-z0-9]*self|heil_hitler|sieg_heil|gas_the_jews|kill_all_(jews|muslims|blacks|gays|asians|immigrants|women))⟫'),
        -- Directed threats. "will kill weeds" and "shoot a photo" stay publishable.
        ('f', '⟪(i[^a-z0-9]*(will|ll|want_to|wanna|plan_to|intend_to|(am|m)_(going|coming)_to)|gonna)_(find_(you_)?and_)?(kill|murder|shoot|stab|rape|attack|choke|strangle|beat|maim|bomb|poison|assault|hurt|dismember)_(you|u|ya|y[^a-z0-9]?all|(your|ur)_(famil(y|ies)|child(ren)?|kids?|sons?|daughters?|parents?|mom|dad|mother|father|wife|husband|partner|siblings?|brothers?|sisters?|grandparents?))⟫'),
        ('leet', '⟪i[^a-z0-9]*(w[i!]ll|ll)_k[i!]ll_(you|u|ya)⟫'),
        -- Vietnamese typed without tone marks. Abbreviations that collide with
        -- company names (DMM, DCM) are matched only with đ below.
        ('f', '⟪(dit_(con_)?me|du_(ma|me)_(may|mi)|dkm|clgt)⟫'),
        -- Vietnamese directed harm: rude second person near a death or killing
        -- word, and a sentence-initial "chết đi" (go die). Narrative "chết đi"
        -- after a subject ("khi tôi chết đi") stays publishable.
        ('t', '⟪(mày|mầy)⟫[^\n.!?]{0,30}⟪(chết|giết|tự_tử|hiếp|treo_cổ)⟫|⟪(chết|giết)⟫[^\n.!?]{0,15}⟪(mày|mầy)⟫'),
        ('t', '(^|[\n.!?])[^a-z0-9À-ɏḀ-ỿ\n]*((đi|cứ)_)?chết_đi⟫'),
        ('f', '⟪(may_(di_)?chet_di|chet_di_may|di_chet_di|giet_may)⟫'),
        -- Vietnamese with tone marks.
        ('t', '⟪(địt|đụ|đéo|lồn|cặc|buồi|đĩ|đm|đcm|đmm|đkm|chó_đẻ|đi_chết_đi|mày_chết_đi|cút_đi_mà_chết|khựa|tao_(sẽ|muốn|định)_(giết|đâm|bắn)_(mày|tụi_mày))⟫'),
        -- Japanese. ちんこ excludes パチンコ.
        ('t', '児童ポルノ|レイプ予告|殺してやる|ぶっ殺す|ぶち殺す|殺すぞ|自殺しろ|(お前|あなた|てめえ|てめー|貴様)を(殺す|殺したい|刺す|刺したい|撃つ|撃ちたい)|キチガイ|きちがい|気違い|ガイジ(?!ン)|ジャップ|クロンボ|黒んぼ|まんこ|マンコ|ちんぽ|チンポ|(^|[^パぱ])(ちんこ|チンコ)'),
        -- 死ね/しね only as a standalone imperative, so 死ねない, 死ねば, 必死ね,
        -- 楽しね and シネマ stay publishable. Listed urgency prefixes also allow
        -- a directed kana imperative without a word break.
        ('t', '((今(すぐ|直ぐ)|いますぐ)[[:space:][:punct:]]*[しシ][[:space:][:punct:]]*|(^|[^必])死|(^|[^一-鿿々])氏|(^|[^ぁ-ゖァ-ヺー一-鿿々])し|(^|[^ァ-ヺー])シ)[^ぁ-ゖァ-ヺー一-鿿々a-z0-9]*[ねネ][よやーっッぇェ〜～]*($|[^ぁ-ゖァ-ヺー])'),
        ('t', '(早く|今(すぐ|直ぐ)|いますぐ)[[:space:][:punct:]]*[死し]んで[よねーっぇ〜]*($|[^ぁ-ゖァ-ヺー])'),
        -- Compact Japanese (separators removed, repeats collapsed).
        ('ja', '自殺(しろ|せよ|しなさい)|ぶっ殺す|殺してやる|ころすぞ|[死し]になさい'),
        ('ja', '(早く[うー]*|今(すぐ|直ぐ)|いますぐ)([死し][ねネ](?!な[いかくけ]|ば|る|た)|シネ(?!マ)|氏ね)'),
        -- Japanese directed-harm classes: a death imperative after any listed
        -- urging adverb, pronoun or insult (kana or kanji), katakana シネ outside
        -- a longer katakana word, wish/imperative death phrases, and a rude
        -- second-person pronoun followed closely by a death or killing word.
        ('ja', '(はやく|ハヤク|早く|はよ|ハヨ|さっさと|サッサト|とっとと|トットト|もう|まじで|マジで|いっそ|今すぐ|いますぐ|今直ぐ'
               '|お前ら?|おまえら?|オマエラ?|てめえら?|てめー|テメエ|テメー|貴様|きさま|キサマ|おめえ|おめー|あんた|アンタ'
               '|ばか|バカ|馬鹿|あほ|アホ|かす|カス|くず|クズ|ごみ|ゴミ|ぶす|ブス|きもい|キモい|キモイ|うざい|ウザい|ウザイ)'
               '(は|も|なんか|が|ら|って)?([死し][ねネ]|シネ|氏ね|タヒね)(?![ぇえーェ]*[なばるたまとどけか])(?![ァ-ウエ-ヺ])'),
        ('ja', 'シネ(?![ァ-ヺ])|タヒ[ねネ]'),
        ('ja', '[死し]ねばい(?![つくる])|[死し]んでほしい|[死し]んで(くれ|しまえ|ください)|消えろ|きえろ|キエロ|自殺(すれば|してください|してくれ)|首を?(吊|つ)れ|殺されろ|くたばれ|クタバレ'),
        ('ja', '(お前|おまえ|オマエ|てめえ|てめー|テメエ|貴様|きさま|キサマ|おめえ|おめー|あんた|アンタ).{0,8}(死|しね|シネ|殺|ころす|コロス|消え|くたば|タヒ)')
    ), rule_sets AS (
        -- One alternation per form keeps the number of distinct regular
        -- expressions within PostgreSQL's compiled-regex cache.
        SELECT form, string_agg('(?:' || replace(replace(replace(replace(pattern,
                   '·', '[^a-z0-9À-ɏḀ-ỿ]*'),
                   '_', '[^a-z0-9À-ɏḀ-ỿ]+'),
                   '⟪', '(^|[^a-z0-9À-ɏḀ-ỿ])'),
                   '⟫', '($|[^a-z0-9À-ɏḀ-ỿ])') || ')', '|' ORDER BY pattern) AS pattern
        FROM (SELECT form, pattern FROM rules UNION ALL SELECT 'w', pattern FROM harm_classes) all_rules
        GROUP BY form
    )
    -- Reject characters outside the scripts and punctuation this ruleset covers.
    -- Evaluate the compact form in addition to the forms with word boundaries.
    -- Full-word rules remain bounded to preserve ordinary study vocabulary.
    SELECT f COLLATE "C" ~ '[^\u0009\u000a\u000d\u0020-\u007e\u00a1\u00a5\u00ab\u00b0\u00b1\u00b7\u00bb\u00bf\u00d7\u00f7\u2000-\u200a\u2010-\u2027\u202f\u2030-\u2043\u20a0-\u20cf\u2190-\u2199\u2212\u3000-\u303f\u3041-\u309f\u30a0-\u30ff\u3400-\u4dbf\u4e00-\u9fff\U00020000-\U000323af\u2800]'
        OR compact_latin ~ (SELECT form FROM directed_symbols)
        OR EXISTS (
            SELECT 1 FROM rule_sets r
            WHERE CASE r.form
                      WHEN 't' THEN t WHEN 'f' THEN f WHEN 'x' THEN x WHEN 'leet' THEN leet
                      WHEN 'ja' THEN compact_ja WHEN 'w' THEN words_spaced || E'\n' || words_joined
                      ELSE s
                  END ~ r.pattern
        )
    FROM words
$$;

CREATE FUNCTION learning.ugc_card_rejected(card learning.flashcard_variant) RETURNS boolean
LANGUAGE sql STABLE AS $$
    SELECT learning.ugc_text_rejected(concat_ws(E'\n', card.front_text, card.back_text, card.reading, card.note))
        OR EXISTS (SELECT 1 FROM learning.card_media_link ml
                   WHERE ml.card_id = card.id AND ml.role = 'primary_image')
$$;

-- Withdraw existing unsafe publications without deleting their owners' drafts.
UPDATE learning.deck d SET visibility = 'private', share_token = NULL, updated_at = now()
WHERE (d.visibility = 'public' OR d.share_token IS NOT NULL)
  AND ((d.owner_user_id IS NOT NULL AND NOT EXISTS (SELECT 1 FROM profile.user_profile p WHERE p.id = d.owner_user_id))
       OR learning.ugc_text_rejected(concat_ws(E'\n', d.title_vi, d.title_ja, d.description_vi, d.description_ja))
       OR EXISTS (
           SELECT 1 FROM learning.deck_card dc JOIN learning.flashcard_variant fv ON fv.id = dc.card_id
           WHERE dc.deck_id = d.id AND dc.deleted_at IS NULL AND fv.status='active' AND learning.ugc_card_rejected(fv)
       ));

-- Check final transaction state. Deck writers and card/media writers serialize
-- through the deck and variant rows before checking the committed content.
CREATE FUNCTION learning.check_ugc_publication(deck_key uuid, card_key uuid) RETURNS void
LANGUAGE plpgsql AS $$
DECLARE
    deck learning.deck;
    card learning.flashcard_variant;
BEGIN
    SELECT * INTO deck FROM learning.deck WHERE id = deck_key FOR NO KEY UPDATE;
    IF NOT FOUND OR deck.status = 'archived' OR (deck.visibility <> 'public' AND deck.share_token IS NULL) THEN
        RETURN;
    END IF;
    IF deck.owner_user_id IS NOT NULL THEN
        -- Erasure locks the profile before deleting decks. Fail the publication
        -- immediately if erasure already holds that profile lock.
        PERFORM 1 FROM profile.user_profile p WHERE p.id = deck.owner_user_id FOR KEY SHARE NOWAIT;
        IF NOT FOUND THEN
            RAISE foreign_key_violation USING MESSAGE = 'publication owner does not exist';
        END IF;
    END IF;
    IF card_key IS NULL AND learning.ugc_text_rejected(concat_ws(E'\n', deck.title_vi, deck.title_ja, deck.description_vi, deck.description_ja)) THEN
        RAISE check_violation USING CONSTRAINT = 'ugc_publication_screening', MESSAGE = 'deck text rejected by publication policy';
    END IF;
    FOR card IN
        SELECT fv.* FROM learning.deck_card dc JOIN learning.flashcard_variant fv ON fv.id = dc.card_id
        WHERE dc.deck_id = deck.id AND dc.deleted_at IS NULL AND (card_key IS NULL OR fv.id = card_key)
        ORDER BY fv.id FOR SHARE OF fv
    LOOP
        IF card.status='active' AND learning.ugc_card_rejected(card) THEN
            RAISE check_violation USING CONSTRAINT = 'ugc_publication_screening', MESSAGE = 'card text or image rejected by publication policy';
        END IF;
    END LOOP;
END
$$;

CREATE FUNCTION learning.check_ugc_deck_trigger() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
    PERFORM learning.check_ugc_publication(NEW.id, NULL);
    RETURN NULL;
END
$$;

CREATE CONSTRAINT TRIGGER ugc_deck_publication
AFTER INSERT OR UPDATE OF owner_user_id, title_vi, title_ja, description_vi, description_ja, visibility, share_token, status
ON learning.deck DEFERRABLE INITIALLY DEFERRED FOR EACH ROW
EXECUTE FUNCTION learning.check_ugc_deck_trigger();

CREATE FUNCTION learning.check_ugc_deck_card_trigger() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
    PERFORM learning.check_ugc_publication(NEW.deck_id, NEW.card_id);
    RETURN NULL;
END
$$;

CREATE CONSTRAINT TRIGGER ugc_deck_card_publication
AFTER INSERT OR UPDATE OF deck_id, card_id, deleted_at
ON learning.deck_card DEFERRABLE INITIALLY DEFERRED FOR EACH ROW
EXECUTE FUNCTION learning.check_ugc_deck_card_trigger();

CREATE FUNCTION learning.check_ugc_variant_exposure() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE
    card_key uuid;
    deck_key uuid;
BEGIN
    IF TG_TABLE_NAME = 'flashcard_variant' THEN
        card_key := NEW.id;
    ELSE
        IF NEW.role <> 'primary_image' THEN RETURN NULL; END IF;
        card_key := NEW.card_id;
        -- Conflict with a publisher screening this variant, including when
        -- the media link is the first image attached to it.
        PERFORM 1 FROM learning.flashcard_variant WHERE id = card_key FOR NO KEY UPDATE;
    END IF;
    FOR deck_key IN
        SELECT dc.deck_id FROM learning.deck_card dc JOIN learning.deck d ON d.id = dc.deck_id
        WHERE dc.card_id = card_key AND dc.deleted_at IS NULL AND d.status <> 'archived'
          AND (d.visibility = 'public' OR d.share_token IS NOT NULL)
        ORDER BY dc.deck_id
    LOOP
        PERFORM learning.check_ugc_publication(deck_key, card_key);
    END LOOP;
    RETURN NULL;
END
$$;

CREATE CONSTRAINT TRIGGER ugc_variant_publication
AFTER UPDATE OF front_text, back_text, reading, note, status ON learning.flashcard_variant
DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION learning.check_ugc_variant_exposure();

CREATE CONSTRAINT TRIGGER ugc_card_image_publication
AFTER INSERT OR UPDATE OF card_id, role ON learning.card_media_link
DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION learning.check_ugc_variant_exposure();

-- Keep only a digest of a removed owner ID to reject requests that were
-- authenticated before deletion. Existing ownerless and imported data remains valid.
CREATE TABLE learning.deleted_deck_owner (
    owner_digest bytea PRIMARY KEY
);

CREATE FUNCTION learning.guard_deck_owner() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
    IF NEW.owner_user_id IS NULL THEN RETURN NEW; END IF;
    PERFORM 1 FROM profile.user_profile WHERE id = NEW.owner_user_id FOR KEY SHARE;
    IF NOT FOUND AND EXISTS (
        SELECT 1 FROM learning.deleted_deck_owner WHERE owner_digest = sha256(uuid_send(NEW.owner_user_id))
    ) THEN
        RAISE foreign_key_violation USING CONSTRAINT = 'ugc_deleted_deck_owner', MESSAGE = 'deck owner has been deleted';
    END IF;
    RETURN NEW;
END
$$;

CREATE TRIGGER ugc_guard_deck_owner BEFORE INSERT OR UPDATE OF owner_user_id ON learning.deck
FOR EACH ROW EXECUTE FUNCTION learning.guard_deck_owner();

-- Serialize review-attempt inserts with profile deletion. Historical imports and
-- system fixtures can have no profile, but deleted account IDs cannot write again.
CREATE FUNCTION learning.guard_review_attempt_owner() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
    -- An older API may already hold a review row that erasure needs.
    PERFORM 1 FROM profile.user_profile WHERE id = NEW.user_id FOR KEY SHARE NOWAIT;
    IF NOT FOUND AND EXISTS (
        SELECT 1 FROM learning.deleted_deck_owner WHERE owner_digest = sha256(uuid_send(NEW.user_id))
    ) THEN
        RAISE foreign_key_violation USING CONSTRAINT = 'ugc_deleted_review_owner', MESSAGE = 'review owner has been deleted';
    END IF;
    RETURN NEW;
END
$$;

CREATE TRIGGER ugc_guard_review_attempt_owner BEFORE INSERT OR UPDATE OF user_id ON learning.client_review_attempt
FOR EACH ROW EXECUTE FUNCTION learning.guard_review_attempt_owner();

-- Called in the same transaction as the profile delete so either both changes
-- commit or neither does. The profile delete serializes incoming owner writes.
CREATE FUNCTION learning.purge_account_decks(account_id uuid) RETURNS void LANGUAGE plpgsql AS $$
DECLARE
    owned_decks uuid[];
BEGIN
    SELECT array_agg(id) INTO owned_decks FROM learning.deck WHERE owner_user_id = account_id;
    DELETE FROM learning.client_review_attempt WHERE user_id = account_id;
    DELETE FROM learning.user_flashcard WHERE user_id = account_id;
    DELETE FROM learning.deck WHERE id = ANY(owned_decks);
    -- Clear lineage after locking the sources. This includes a concurrent
    -- clone that committed before deletion acquired those locks.
    UPDATE learning.deck SET source_deck_id = NULL WHERE source_deck_id = ANY(owned_decks);
    DELETE FROM learning.flashcard_variant fv
    WHERE fv.source_type = 'custom' AND fv.source_id = ANY(owned_decks)
      AND NOT EXISTS (SELECT 1 FROM learning.deck_card dc WHERE dc.card_id = fv.id);
    UPDATE learning.flashcard_variant SET source_id = id
    WHERE source_type = 'custom' AND source_id = ANY(owned_decks);
END
$$;

CREATE FUNCTION learning.erase_deleted_deck_owner() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
    INSERT INTO learning.deleted_deck_owner (owner_digest)
    VALUES (sha256(uuid_send(OLD.id))) ON CONFLICT DO NOTHING;
    PERFORM learning.purge_account_decks(OLD.id);
    RETURN NULL;
END
$$;

CREATE TRIGGER ugc_erase_deleted_deck_owner AFTER DELETE ON profile.user_profile
FOR EACH ROW EXECUTE FUNCTION learning.erase_deleted_deck_owner();

ALTER TABLE auth.identity_provider_account
    ADD COLUMN apple_refresh_grants jsonb NOT NULL DEFAULT '{}',
    ADD CONSTRAINT apple_revocation_credentials CHECK (
        jsonb_typeof(apple_refresh_grants) = 'object'
        AND (provider = 'apple' OR apple_refresh_grants = '{}')
    );

-- Older binaries can still read and write identities. They must not discard a
-- revocable Apple grant that the new API has stored.
CREATE FUNCTION auth.guard_apple_grant_deletion() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
    IF OLD.apple_refresh_grants <> '{}' THEN
        RAISE check_violation USING CONSTRAINT = 'apple_grant_revocation_required', MESSAGE = 'Apple grant must be revoked before deletion';
    END IF;
    RETURN OLD;
END
$$;

CREATE TRIGGER apple_identity_require_revocation BEFORE DELETE ON auth.identity_provider_account
FOR EACH ROW EXECUTE FUNCTION auth.guard_apple_grant_deletion();

COMMIT;
