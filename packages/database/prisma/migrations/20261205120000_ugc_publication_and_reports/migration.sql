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
    created_at timestamptz(6) NOT NULL DEFAULT now(),
    PRIMARY KEY (report_id, target_type, target_id)
);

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

CREATE FUNCTION learning.ugc_text_rejected(value text) RETURNS boolean
LANGUAGE sql IMMUTABLE STRICT AS $$
    SELECT normalized ~ '\m(child[[:space:][:punct:]]+porn(ography)?|kill[[:space:][:punct:]]+yourself|rape[[:space:][:punct:]]+threat|nazi[[:space:][:punct:]]+propaganda|revenge[[:space:][:punct:]]+porn|fuck|motherfucker|địt[[:space:][:punct:]]+mẹ|go[[:space:][:punct:]]+die|i hope you die|cút đi mà chết)\M'
        OR normalized ~ '\m(i[[:space:][:punct:]]*(will|ll|want to|plan to|intend to|(am|m) (going|coming) to)|gonna)[[:space:][:punct:]]+(find[[:space:][:punct:]]+(you[[:space:][:punct:]]+)?and[[:space:][:punct:]]+)?(kill|murder|shoot|stab|rape|attack|choke|strangle|beat|maim|bomb|poison|assault|hurt|dismember)[[:space:][:punct:]]+(you|your family)\M'
        OR normalized ~ '\mtao (sẽ|muốn|định) (giết|đâm|bắn) (mày|tụi mày)\M'
        OR normalized ~ '児童ポルノ|死ね|レイプ予告|(?:お前|あなた|てめえ)を(?:殺す|殺したい|刺す|刺したい|撃つ|撃ちたい)|殺してやる'
    FROM (SELECT lower(regexp_replace(normalize(value, NFKC), U&'[\200B-\200D\2060\FEFF]', '', 'g')) AS normalized) text_value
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
           WHERE dc.deck_id = d.id AND dc.deleted_at IS NULL AND learning.ugc_card_rejected(fv)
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
        PERFORM 1 FROM profile.user_profile p WHERE p.id = deck.owner_user_id FOR KEY SHARE;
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
        IF learning.ugc_card_rejected(card) THEN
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
AFTER UPDATE OF front_text, back_text, reading, note ON learning.flashcard_variant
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

-- Called in the same transaction as the profile delete so either both changes
-- commit or neither does. The profile delete serializes incoming owner writes.
CREATE FUNCTION learning.purge_account_decks(account_id uuid) RETURNS void LANGUAGE plpgsql AS $$
DECLARE
    owned_decks uuid[];
BEGIN
    SELECT array_agg(id) INTO owned_decks FROM learning.deck WHERE owner_user_id = account_id;
    DELETE FROM learning.user_flashcard WHERE user_id = account_id;
    DELETE FROM learning.deck WHERE id = ANY(owned_decks);
    -- Clear lineage after locking the sources. This includes a concurrent
    -- clone that committed before deletion acquired those locks.
    UPDATE learning.deck SET source_deck_id = NULL WHERE source_deck_id = ANY(owned_decks);
    DELETE FROM learning.flashcard_variant fv
    WHERE fv.source_type = 'custom' AND fv.source_id = ANY(owned_decks)
      AND NOT EXISTS (SELECT 1 FROM learning.deck_card dc WHERE dc.card_id = fv.id AND dc.deleted_at IS NULL);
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
    ADD COLUMN apple_client_id text,
    ADD COLUMN apple_refresh_token bytea,
    ADD CONSTRAINT apple_revocation_credential_pair CHECK (
        (apple_client_id IS NULL AND apple_refresh_token IS NULL)
        OR (provider = 'apple' AND apple_client_id IS NOT NULL AND apple_refresh_token IS NOT NULL)
    );

-- Older binaries can still read and write identities. They must not discard a
-- revocable Apple grant that the new API has stored.
CREATE FUNCTION auth.guard_apple_grant_deletion() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
    IF OLD.apple_refresh_token IS NOT NULL THEN
        RAISE check_violation USING CONSTRAINT = 'apple_grant_revocation_required', MESSAGE = 'Apple grant must be revoked before deletion';
    END IF;
    RETURN OLD;
END
$$;

CREATE TRIGGER apple_identity_require_revocation BEFORE DELETE ON auth.identity_provider_account
FOR EACH ROW EXECUTE FUNCTION auth.guard_apple_grant_deletion();

COMMIT;
