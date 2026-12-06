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
 ('10000000-0000-0000-0000-000000000006','get rapped on the knuckles','public','valid-idiom-token',now());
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
        ('Budget: rap education','valid-budget-token'), ('get rapped on the knuckles','valid-idiom-token')
    )) <> 4 THEN
        RAISE EXCEPTION 'valid legacy decks lost visibility or their exact tokens';
    END IF;
    IF (SELECT count(*) FROM learning.deck WHERE title_vi IN ('go jump off a bridge','Greetings 🧪')
        AND visibility='private' AND share_token IS NULL) <> 2 THEN
        RAISE EXCEPTION 'unsafe legacy exposure survived the upgrade';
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
