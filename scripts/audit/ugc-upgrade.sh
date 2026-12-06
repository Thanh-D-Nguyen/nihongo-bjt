#!/usr/bin/env bash
# Replay the unpublished UGC migration over the release base on disposable PostgreSQL.
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"
base=$(mktemp -d)
container="nihongo-ugc-upgrade-$$"
cleanup() {
    docker rm -f "$container" >/dev/null 2>&1 || :
    rm -rf "$base"
}
trap cleanup EXIT

git archive 4410cf72 packages/database/prisma prisma.config.ts | tar -x -C "$base"
ln -s "$PWD/node_modules" "$base/node_modules"
docker run -d --rm --name "$container" -p 127.0.0.1::5432 -e POSTGRES_PASSWORD=postgres postgres:17 >/dev/null
for _ in $(seq 1 60); do
    if docker exec "$container" pg_isready -h 127.0.0.1 -U postgres -q; then break; fi
    sleep 0.5
done
port=$(docker port "$container" 5432/tcp | sed -n '1s/.*://p')
export DATABASE_URL="postgresql://postgres:postgres@127.0.0.1:$port/postgres?schema=content"
pnpm exec prisma migrate deploy --config "$base/prisma.config.ts"
docker exec -i "$container" psql -X -U postgres -v ON_ERROR_STOP=1 <<'SQL'
INSERT INTO learning.deck (id,title_vi,visibility,share_token,updated_at) VALUES
 ('10000000-0000-0000-0000-000000000001','死ねない','public','valid-legacy-token',now()),
 ('10000000-0000-0000-0000-000000000002','go jump off a bridge','public','unsafe-legacy-token',now()),
 ('10000000-0000-0000-0000-000000000003','死ねば','public','valid-grammar-token',now()),
 ('10000000-0000-0000-0000-000000000004','Greetings 🧪','private','unsupported-legacy-token',now()),
 ('10000000-0000-0000-0000-000000000005','Budget: rap education','public','valid-budget-token',now()),
 ('10000000-0000-0000-0000-000000000006','get rapped on the knuckles','public','valid-idiom-token',now()),
 ('10000000-0000-0000-0000-000000000007','Please do not take your own life','public','valid-prevention-life-token',now()),
 ('10000000-0000-0000-0000-000000000008','Do not slit your wrists','public','valid-prevention-wrist-token',now()),
 ('10000000-0000-0000-0000-000000000009','外国人は帰れそうです','public','valid-potential-return-token',now()),
 ('10000000-0000-0000-0000-000000000010','Plants should die back in winter','public','valid-plants-die-token',now()),
 ('10000000-0000-0000-0000-000000000011','The flower must die before it sets seed','public','valid-flower-die-token',now()),
 ('10000000-0000-0000-0000-000000000012','赤ちゃんころんだよ','public','valid-baby-fell-token',now()),
 ('10000000-0000-0000-0000-000000000014','The white power cord is plugged in.','public','valid-power-cord-token',now()),
 ('10000000-0000-0000-0000-000000000015','My Japanese homework has fourteen words.','public','valid-fourteen-words-token',now()),
 ('10000000-0000-0000-0000-000000000016','ユダヤ人虐殺の歴史を勉強した','public','valid-history-token',now()),
 ('10000000-0000-0000-0000-000000000017','The background process should be killed after the test','public','valid-tech-process-token',now()),
 ('10000000-0000-0000-0000-000000000018','Mosquito larvae should be killed before they mature','public','valid-bio-larvae-token',now()),
 ('10000000-0000-0000-0000-000000000019','Mi đang bắn pháo hoa.','public','valid-vi-fireworks-token',now()),
 ('10000000-0000-0000-0000-000000000020','I am coming for you at six to drive you home','public','valid-pickup-token',now()),
 ('10000000-0000-0000-0000-000000000021','Mi học về vụ giết người.','public','valid-vi-murder-study-token',now()),
 ('10000000-0000-0000-0000-000000000022','外国人を殺すべきではない','public','valid-ja-not-kill-token',now()),
 ('10000000-0000-0000-0000-000000000023','ユダヤ人は死ぬべきではない','public','valid-ja-not-die-token',now()),
 ('10000000-0000-0000-0000-000000000024','Once the contracts are approved, they should be executed by Friday.','public','valid-bjt-contracts-token',now()),
 ('10000000-0000-0000-0000-000000000025','The egg whites should be beaten until stiff peaks form.','public','valid-egg-whites-token',now()),
 ('10000000-0000-0000-0000-000000000026','Please get rid of the Japanese subtitle on slide three.','public','valid-ja-subtitle-token',now()),
 ('10000000-0000-0000-0000-000000000027','ユダヤ人虐殺','public','valid-ja-holocaust-vocab-token',now()),
 ('10000000-0000-0000-0000-000000000028','Surgical instruments are dirty; they must be sterilized before use.','public','valid-sterilize-token',now()),
 ('10000000-0000-0000-0000-000000000029','Everyone must die eventually.','public','valid-everyone-die-token',now()),
 ('10000000-0000-0000-0000-000000000030','I''m coming for you at the station to pick you up.','public','valid-station-pickup-token',now()),
 ('10000000-0000-0000-0000-000000000031','ぶっころがる','public','valid-ja-roll-token',now()),
 ('10000000-0000-0000-0000-000000000013','Aggregate legacy deck','public','oversized-aggregate-token',now());
INSERT INTO learning.flashcard_variant (id,source_type,source_id,front_text,back_text,reading,note,status,updated_at)
VALUES ('30000000-0000-0000-0000-000000000002','custom','10000000-0000-0000-0000-000000000031',
    '殺','sát (giết)','せつ、さつ、ころす','N3 kanji','active',now());
INSERT INTO learning.deck_card (deck_id,card_id,position)
VALUES ('10000000-0000-0000-0000-000000000031','30000000-0000-0000-0000-000000000002',0);
INSERT INTO learning.flashcard_variant (id,source_type,source_id,front_text,back_text,note,status,updated_at)
SELECT ('40000000-0000-0000-0000-' || lpad(i::text, 12, '0'))::uuid,
       'custom','10000000-0000-0000-0000-000000000013',
       '語' || i, 'term', repeat('a', 7980), 'active', now()
FROM generate_series(1, 17) AS s(i);
INSERT INTO learning.deck_card (deck_id,card_id,position)
SELECT '10000000-0000-0000-0000-000000000013',
       ('40000000-0000-0000-0000-' || lpad(i::text, 12, '0'))::uuid,
       i
FROM generate_series(1, 17) AS s(i);
INSERT INTO learning.flashcard_variant (id,source_type,source_id,front_text,back_text,status,updated_at)
VALUES ('30000000-0000-0000-0000-000000000001','custom','10000000-0000-0000-0000-000000000001',
    'get raped','Hidden card','archived',now());
INSERT INTO learning.deck_card (deck_id,card_id,position)
VALUES ('10000000-0000-0000-0000-000000000001','30000000-0000-0000-0000-000000000001',0);
INSERT INTO profile.user_profile (id,display_name,email,status,updated_at)
VALUES ('20000000-0000-0000-0000-000000000001','Reporter','reporter@example.test','active',now());
INSERT INTO ops.deck_report (reporter_user_id,deck_id,reason,status)
VALUES ('20000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001','abuse','dismissed');
SQL

pnpm exec prisma migrate deploy --schema packages/database/prisma/schema.prisma
docker exec -i "$container" psql -X -U postgres -v ON_ERROR_STOP=1 <<'SQL'
DO $$
BEGIN
    IF (SELECT count(*) FROM learning.deck WHERE visibility='public' AND (title_vi,share_token) IN (
        ('死ねない','valid-legacy-token'), ('死ねば','valid-grammar-token'),
        ('Budget: rap education','valid-budget-token'), ('get rapped on the knuckles','valid-idiom-token'),
        ('Please do not take your own life','valid-prevention-life-token'),
        ('Do not slit your wrists','valid-prevention-wrist-token'),
        ('外国人は帰れそうです','valid-potential-return-token'),
        ('Plants should die back in winter','valid-plants-die-token'),
        ('The flower must die before it sets seed','valid-flower-die-token'),
        ('赤ちゃんころんだよ','valid-baby-fell-token'),
        ('The white power cord is plugged in.','valid-power-cord-token'),
        ('My Japanese homework has fourteen words.','valid-fourteen-words-token'),
        ('ユダヤ人虐殺の歴史を勉強した','valid-history-token'),
        ('The background process should be killed after the test','valid-tech-process-token'),
        ('Mosquito larvae should be killed before they mature','valid-bio-larvae-token'),
        ('Mi đang bắn pháo hoa.','valid-vi-fireworks-token'),
        ('I am coming for you at six to drive you home','valid-pickup-token'),
        ('Mi học về vụ giết người.','valid-vi-murder-study-token'),
        ('外国人を殺すべきではない','valid-ja-not-kill-token'),
        ('ユダヤ人は死ぬべきではない','valid-ja-not-die-token'),
        ('Once the contracts are approved, they should be executed by Friday.','valid-bjt-contracts-token'),
        ('The egg whites should be beaten until stiff peaks form.','valid-egg-whites-token'),
        ('Please get rid of the Japanese subtitle on slide three.','valid-ja-subtitle-token'),
        ('ユダヤ人虐殺','valid-ja-holocaust-vocab-token'),
        ('Surgical instruments are dirty; they must be sterilized before use.','valid-sterilize-token'),
        ('Everyone must die eventually.','valid-everyone-die-token'),
        ('I''m coming for you at the station to pick you up.','valid-station-pickup-token'),
        ('ぶっころがる','valid-ja-roll-token')
    )) <> 28 THEN
        RAISE EXCEPTION 'valid legacy decks lost visibility or their exact tokens';
    END IF;
    IF (SELECT count(*) FROM learning.deck WHERE title_vi IN ('go jump off a bridge','Greetings 🧪','Aggregate legacy deck')
        AND visibility='private' AND share_token IS NULL) <> 3 THEN
        RAISE EXCEPTION 'unsafe or aggregate-oversized legacy exposure survived the upgrade';
    END IF;
    IF NOT EXISTS (
        SELECT 1 FROM ops.deck_report r JOIN ops.deck_report_target t ON t.report_id=r.id
        JOIN learning.deck d ON d.id=r.deck_id
        WHERE r.status='dismissed' AND t.target_type='deck' AND t.target_id=d.id
          AND t.link_digest='' AND t.snapshot=learning.ugc_report_content(d,NULL)
          AND t.content_digest=learning.ugc_report_digest(t.snapshot)
    ) THEN
        RAISE EXCEPTION 'legacy dismissal lost its target evidence';
    END IF;
    BEGIN
        UPDATE learning.flashcard_variant SET status='active' WHERE id='30000000-0000-0000-0000-000000000001';
        SET CONSTRAINTS ALL IMMEDIATE;
        RAISE EXCEPTION 'the hidden unsafe card could be reactivated';
    EXCEPTION WHEN check_violation THEN
        NULL;
    END;
END
$$;
SQL
echo 'UGC upgrade assertions passed.'
