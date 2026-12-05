# UGC backend notes

## 1. Publication screening

Public creation, private-to-public transitions, sharing, changes to published deck text, and writes to published cards run the same PostgreSQL policy before commit. It evaluates the actual stored titles, descriptions, front and back text, readings, and notes. The policy checks attached primary images regardless of how the asset was selected. Other writers use the same database enforcement. Their existing error mapping still applies when PostgreSQL rejects publication.

V1 uses rules for explicit profanity, directed threats, encouragement of self-harm, and sexual exploitation in English, Japanese, and Vietnamese. It applies NFKC normalization, lowercase, and removes selected zero-width characters. Threat rules cover expressed intent and direct targets, including “I want to kill you” and “I’ll find and hurt you”, while allowing ordinary expressions such as “kill weeds” and “shoot a photo”. The rules can miss new phrases, contextual abuse, transliterations, and other obfuscation. Decks with primary images stay private because the existing rights review does not classify the image itself. Private authoring and rights review still work. The migration withdraws incompatible public decks and links and retains the drafts for their owners.

Create, update, share, and add-card-from-content return HTTP 422 with `code: deck_publication_rejected` and an English fallback in `error`. Clients can localize using the code. The policy rolls back rejected edits, preserving a previously published safe version. Existing tokens for safe decks continue to work.

**Open cross-lane item: the sync write path.** The same database policy also fires on `PUT /api/flashcards/sync/decks/{deckId}` (`syncUpsertDeckHandler`). That handler does not map the rejection, so a sync that publishes rejected text or touches a public deck with a primary image returns an uncoded HTTP 500 instead of 422 `deck_publication_rejected`. Unscreened content still cannot become public, because the transaction rolls back. However, an offline-first client may keep retrying the 500. This lane did not change the handler because the brief keeps sync endpoints with the SYNC lane. Proposed fix after the SYNC lane lands: in `syncUpsertDeckHandler`, check `flashcarddeck.IsPublicationRejected(err)` before the 500 fallback and reuse the 422 response from `handler_flashcard_deck_moderation.go`. Add an HTTP test that syncs a public deck with rejected text.

## 2. Reports

All report writes require a learner session and the existing CSRF origin checks. They accept the existing reason codes `spam`, `abuse`, `sexual`, and `other`. An accepted or duplicate report returns HTTP 200 with `{"success":true}`.

| Method and path | Target |
| --- | --- |
| `POST /api/flashcards/decks/{deckId}/report` | Active public deck |
| `POST /api/public/decks/{token}/report` | Active deck via its current share token |
| `POST /api/flashcards/cards/{cardId}/report` | Active card variant in a visible public deck, or in the deck selected by the optional `shareToken` body field |

Clients can supply `deckId` when reporting a card to identify the exact containing deck they displayed. Report rows record the reporter, containing deck, reason, and creation time. Each target record adds its type, UUID, and submission time. One queue item groups targets by reporter, containing deck, and reason. These records exclude raw share tokens. The admin queue returns the reporter and the list of target records. A moderator removal archives the deck, clears its visibility and link, and records a durable takedown marker on the deck. PostgreSQL prevents reactivation even if reporter erasure cascades the original report. An admin deck transition back to `active` returns HTTP 409. Activating a deck whose content fails screening returns HTTP 422 `deck_publication_rejected`. A learner can report an author's content after blocking that author. Response time for human moderation has no evidence in this lane.

## 3. Author blocks

| Method and path | Behavior |
| --- | --- |
| `GET /api/public/decks/{token}` | Uses the learner cookie or bearer if supplied. A viewer who blocked the author receives HTTP 403. Signed-out preview remains available and responses use `Cache-Control: no-store`. |
| `POST /api/flashcards/decks/clone/{token}` | A learner who blocked the author receives HTTP 403. |
| `POST /api/flashcards/decks/{deckId}/block-author` | Blocks the author of a public deck. |
| `POST /api/public/decks/{token}/block-author` | Blocks the author of an active linked deck, including a private one. |
| `GET /api/flashcards/author-blocks` | Returns `{"blocks":[...]}` with `authorId`, `displayName`, and `createdAt`. |
| `DELETE /api/flashcards/author-blocks/{authorId}` | Removes only the caller’s matching block and returns HTTP 204, including retries. |

The signed-in web preview passes the learner session to the API for the page and its metadata. Signed-in library and preview payloads include `authorId`, a stable moderation identifier separate from the owner’s account UUID. Signed-out previews omit it. Preview samples include the card variant `id`. Existing copies remain learner-owned. The checked-out iOS shared-deck preview uses its anonymous client. It must send the current learner bearer to apply the saved blocks and use the new routes to report or manage blocks.

## 4. Account deletion and Apple token revocation

`POST /api/auth/delete` locks the account, revokes any captured Apple refresh token, and deletes the profile. A PostgreSQL profile-delete trigger runs in the same transaction, including with an older API binary. It deletes owned public, private, and archived decks, their links and associated report rows, and the learner’s flashcard review state. Profile foreign keys also remove sessions, credentials, linked identity rows, and blocks. Hard-deleted source deck IDs and share tokens return HTTP 404. A hash of the deleted owner ID prevents an in-flight deck write from resurrecting the deleted account’s content. Custom cards still in a surviving copy retain their content and lose the original deck lineage. Unreferenced custom cards from the deleted decks are removed.

`POST /api/auth/apple` accepts the fresh `authorizationCode` from the same Apple credential as `idToken` and `nonce`. The server locks the profile across code exchange and storage, verifies the returned identity against the same audience, nonce, and subject, and encrypts the refresh token at rest with AES-256-GCM. Deployment uses `APPLE_OAUTH_CLIENT_SECRETS` (JSON map of audience to client-secret JWT) and `APPLE_OAUTH_TOKEN_KEY` (base64-encoded 32-byte key). Keep the encryption key available for existing ciphertext and rotate the client-secret JWTs before expiry. `authorizationCode` is optional. If the deployment has no client secret for the credential's audience, sign-in proceeds without capturing a token and logs a warning. It does not return HTTP 503. `config.Load` rejects partial or malformed `APPLE_OAUTH_CLIENT_SECRETS`/`APPLE_OAUTH_TOKEN_KEY` at startup, so the API never runs unable to revoke previously captured grants. When Apple revocation fails, deletion returns HTTP 503 and preserves the local account so the user can retry. Apple treats a previously revoked token as success. Admin privacy erasure and learner identity unlink use the same revocation operation. The database prevents old binaries from deleting a stored Apple grant without revocation.

Accounts with no captured Apple credential can still delete their local account. The checked-out iOS client has no authorization-code handoff to this API. Production Apple configuration, a real-device exchange, and real Apple revocation remain unverified. Legacy accounts without credentials follow Apple’s manual revocation guidance. General data retention outside the deck and authentication paths, including object-store bytes, was outside this lane’s verification. [Apple account deletion and token revocation](https://developer.apple.com/documentation/technotes/tn3194-handling-account-deletions-and-revoking-tokens-for-sign-in-with-apple)

## Deployment and rollback

Take a database backup and apply the additive Prisma migration before deploying the Go API. Old and new report writers share the existing reporter/deck/reason uniqueness constraint. An older API can still write and moderate deck reports while the new API records precise targets in the related table. Roll back the API with the expanded schema left in place to preserve target records, moderation state, and Apple credentials. Older binaries cannot remove a stored Apple credential, so use the new API to complete those erasures before a rollback. A schema rollback cannot restore deleted data or revoked Apple grants. The migration does not automatically republish drafts or restore withdrawn share tokens.

## Product decisions to confirm

- The migration also withdraws ownerless (curated) public decks that have primary images. They become private with no owner, so nobody can reach them until an admin republishes them without images or rights review gains an image classifier.
- `GET /api/flashcards/author-blocks` returns each blocked author's `displayName`. Public deck payloads did not expose this field before. It is included so that clients can render the block list.
- The code exchange requires the `id_token` from Apple's `/auth/token` endpoint to carry the same hashed nonce, a fresh `iat`, and a verified email. Only the mock provider exercises this. A real-device exchange must confirm it before clients send `authorizationCode`.
- `learning.deleted_deck_owner` keeps a SHA-256 of each deleted owner ID indefinitely, so that in-flight writes cannot restore that owner's content. Anyone who already knows an account UUID can use it to confirm that the account was deleted. The privacy policy should state this. Alternatively, the table can be pruned after a bounded window.
- The purge also removes custom cards that are linked only by soft-deleted rows in other learners' decks. The cascade then removes those learners' review progress for those cards.
- `moderation_id` uses a volatile default (`gen_random_uuid()`). Adding it rewrites `profile.user_profile` under an exclusive lock, so schedule the migration for a low-traffic window.
- If both Apple OAuth settings are later removed, accounts with a stored grant get HTTP 503 on deletion until the settings are restored. Startup validation only rejects partial or malformed configuration.
