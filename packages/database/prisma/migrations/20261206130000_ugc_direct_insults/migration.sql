BEGIN;

-- Hold publication and its underlying card text until the broader policy is
-- installed and existing publications have been rescreened with it.
LOCK TABLE learning.deck, learning.flashcard_variant, learning.deck_card
    IN SHARE ROW EXCLUSIVE MODE;

-- Publication screening, v3. Text is matched in these forms:
--   t: NFKC, lowercase, with format (Cf) and other invisible characters removed.
--      Japanese rules and Vietnamese rules that need tone marks use this form.
--   f: t without combining marks, with đ and common Cyrillic, Greek and
--      Armenian look-alikes mapped to Latin. Threats and unaccented Vietnamese.
--   s: f with runs of single spaced-out letters joined ("f u c k") and common
--      digit/symbol substitutions mapped ("sh1t", "sh!t"). English profanity and slurs.
--   x: s with every separator removed ("fu ck"); only unambiguous stems.
--   leet: f with digit/symbol substitutions but no squeezing, so the outer word
--         boundaries survive even when separators are allowed inside a rule.
-- Word boundaries are explicit (ASCII, Latin-1, Latin Extended and Vietnamese
-- letters). Bare dictionary verbs such as "kill" and 殺す stay publishable;
-- directed forms are rejected. Regex escapes are kept as \uXXXX so no invisible
-- characters appear in this file.
CREATE OR REPLACE FUNCTION learning.ugc_text_rejected(value text) RETURNS boolean
LANGUAGE sql IMMUTABLE STRICT PARALLEL SAFE AS $$
    WITH base AS (
        SELECT lower(regexp_replace(normalize(value, NFKC),
            '[\u00ad\u034f\u061c\u115f\u1160\u17b4\u17b5\u180b-\u180f\u200b-\u200f\u202a-\u202e\u2060-\u206f\u3164\ufe00-\ufe0f\ufeff\uffa0\ufff9-\ufffb\u0600-\u0605\u06dd\u070f\u0890\u0891\u08e2\U000110bd\U000110cd\U00013430-\U0001343f\U0001bca0-\U0001bca3\U0001d173-\U0001d17a\U000e0000-\U000e007f]',
            '', 'g')) AS t
    ), folded AS (
        SELECT t, translate(regexp_replace(normalize(t, NFKD), '[\u0300-\u036f]', '', 'g'),
                            'đаеёіїјкорсухѕԁɡոսαεικνορτυχϲ',
                            'daeeiijkopcyxsdgnuaeikvoptuxc') AS f
        FROM base
    ), squeezed AS (
        SELECT t, f, translate(regexp_replace(regexp_replace(f,
                   '(?<=(?:^|[^a-z0-9])[a-z0-9])[^a-z0-9]+(?=[a-z0-9](?:[^a-z0-9]|$))', '', 'g'),
                   '!(?=[a-z])', 'i', 'g'),
                   '0134@$', 'oieaas') AS s
        FROM folded
    ), forms AS (
        SELECT t, f, s, regexp_replace(s, '[^a-z*]+', '', 'g') AS x,
               translate(f, '0134@$', 'oieaas') AS leet
        FROM squeezed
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
        ('leet', '⟪(s·u·c·k·m·y·d·[i!]·c·k|r·e·t·a·r·d·e·d)⟫'),
        -- Self-harm encouragement, exploitation and hate phrases.
        ('f', '⟪(child_porn(ography)?|rape_threat|nazi_propaganda|revenge_porn|go_die|(i_)?hope_(you|u|ya)_die|(kill|hang|neck|shoot|hurt)_(yo)?u?r[^a-z0-9]*sel(f|ves)|kill_u[^a-z0-9]*self|heil_hitler|sieg_heil|gas_the_jews|kill_all_(jews|muslims|blacks|gays|asians|immigrants|women))⟫'),
        -- Directed threats. "will kill weeds" and "shoot a photo" stay publishable.
        ('f', '⟪(i[^a-z0-9]*(will|ll|want_to|wanna|plan_to|intend_to|(am|m)_(going|coming)_to)|gonna)_(find_(you_)?and_)?(kill|murder|shoot|stab|rape|attack|choke|strangle|beat|maim|bomb|poison|assault|hurt|dismember)_(you|u|ya|y[^a-z0-9]?all|your_family|ur_family)⟫'),
        -- Vietnamese typed without tone marks. Abbreviations that collide with
        -- company names (DMM, DCM) are matched only with đ below.
        ('f', '⟪(dit_(con_)?me|du_(ma|me)_(may|mi)|dkm|clgt)⟫'),
        -- Vietnamese with tone marks.
        ('t', '⟪(địt|đụ|đéo|lồn|cặc|buồi|đĩ|đm|đcm|đmm|đkm|chó_đẻ|đi_chết_đi|mày_chết_đi|cút_đi_mà_chết|khựa|tao_(sẽ|muốn|định)_(giết|đâm|bắn)_(mày|tụi_mày))⟫'),
        -- Japanese. ちんこ excludes パチンコ.
        ('t', '児童ポルノ|レイプ予告|殺してやる|ぶっ殺す|ぶち殺す|殺すぞ|自殺しろ|(お前|あなた|てめえ|てめー|貴様)を(殺す|殺したい|刺す|刺したい|撃つ|撃ちたい)|キチガイ|きちがい|気違い|ガイジ(?!ン)|ジャップ|クロンボ|黒んぼ|まんこ|マンコ|ちんぽ|チンポ|(^|[^パぱ])(ちんこ|チンコ)'),
        -- 死ね/しね only as a standalone imperative, so 死ねない, 死ねば, 必死ね,
        -- 楽しね and シネマ stay publishable. Listed urgency prefixes also allow
        -- a directed kana imperative without a word break.
        ('t', '((今(すぐ|直ぐ)|いますぐ)[[:space:][:punct:]]*[しシ][[:space:][:punct:]]*|(^|[^必])死|(^|[^一-鿿々])氏|(^|[^ぁ-ゖァ-ヺー一-鿿々])し|(^|[^ァ-ヺー])シ)[ねネ][よやーっッぇェ〜～]*($|[^ぁ-ゖァ-ヺー])')
    )
    SELECT EXISTS (
        SELECT 1 FROM forms, rules
        WHERE CASE rules.form
                  WHEN 't' THEN forms.t WHEN 'f' THEN forms.f WHEN 'x' THEN forms.x
                  WHEN 'leet' THEN forms.leet ELSE forms.s
              END
              ~ replace(replace(replace(replace(rules.pattern,
                  '·', '[^a-z0-9À-ɏḀ-ỿ]*'),
                  '_', '[^a-z0-9À-ɏḀ-ỿ]+'),
                  '⟪', '(^|[^a-z0-9À-ɏḀ-ỿ])'),
                  '⟫', '($|[^a-z0-9À-ɏḀ-ỿ])')
    )
$$;

-- Withdraw publications that the broader policy now rejects. Owners keep the
-- drafts; the deferred publication checks run on later attempts to republish.
UPDATE learning.deck d SET visibility = 'private', share_token = NULL, updated_at = now()
WHERE (d.visibility = 'public' OR d.share_token IS NOT NULL)
  AND d.status <> 'archived'
  AND (learning.ugc_text_rejected(concat_ws(E'\n', d.title_vi, d.title_ja, d.description_vi, d.description_ja))
       OR EXISTS (
           SELECT 1 FROM learning.deck_card dc JOIN learning.flashcard_variant fv ON fv.id = dc.card_id
           WHERE dc.deck_id = d.id AND dc.deleted_at IS NULL AND learning.ugc_card_rejected(fv)
       ));

COMMIT;
