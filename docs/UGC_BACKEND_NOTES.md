# UGC backend notes

## 1. Publication screening

Public creation, private-to-public transitions, sharing, changes to published deck text, and writes to published cards run the same PostgreSQL policy before commit. It evaluates the actual stored titles, descriptions, front and back text, readings, and notes. The policy checks attached primary images regardless of how the asset was selected. Other writers use the same database enforcement. Their existing error mapping still applies when PostgreSQL rejects publication.

The policy is defined by `learning.ugc_text_rejected` (v3 in migration `20261206130000_ugc_direct_insults`). It matches each text in these forms:

- **Base form.** NFKC, lowercase, and removal of the Unicode 15 format (`Cf`) characters plus other invisible fillers. This includes U+00AD soft hyphen, U+034F, zero-width and bidi controls, variation selectors, Hangul fillers, and tag characters. Format characters added in later Unicode versions are not covered. U+2800 (braille blank) is treated as a separator, not removed. Japanese rules and Vietnamese rules that need tone marks use this form.
- **Folded form.** The base form without combining marks (`fück` → `fuck`, `đụ má` → `du ma`), with `đ` and common Cyrillic, Greek, and Armenian look-alikes (`ѕ`, `о`, `ս`) mapped to Latin. Threats and unaccented Vietnamese use this form.
- **Squeezed form.** The folded form with spaced-out single letters joined (`f u c k`, `f.u.c.k`) and common digit or symbol substitutions mapped (`sh1t`, `n1gga`, `sh!t`, `$hit`). `5` and `7` are deliberately not mapped, so Vietnamese times such as `5h17` stay publishable. English profanity and slurs use this form.
- **Joined form.** The squeezed form with every separator removed (`fu ck`, `f-uck`). Only the unambiguous stem `fuck` uses this form.
- **Leetspeak form with word boundaries preserved.** The folded form with `0/1/3/4/@/$` substituted, without squeezing. The two new English rules allow spaces or punctuation inside the blocked sequence. The sexual phrase also accepts `!` in place of `i`.

The rules cover inflections of English profanity (`fucking`, `fucker`, `motherfucker`, `f*ck`, `f**k`, `shit`, `bitch`, `cunt`), sexual vulgarity (`porn`, `blowjob`, `まんこ`, `ちんこ`, `チンポ`), English slurs, self-harm encouragement (`kys`, `kill urself`, `hope you die`), and directed threats (`i will kill u`). The Vietnamese rules cover profanity with tone marks (`địt`, `đụ`, `đéo`, `lồn`, `cặc`, `đm`) and without them (`dit me`, `du ma may`). The abbreviations `dcm` and `dmm` match only with `đ`, so the company names DCM and DMM stay publishable. The Japanese rules cover the 死ね/しね/シネ/氏ね imperatives, directed killing (`ぶっ殺す`, `殺すぞ`, `殺してやる`), `自殺しろ`, and slurs. Exploitation and hate phrases from v1 remain.

Word boundaries use explicit character ranges (ASCII, Latin-1, Latin Extended, and Vietnamese letters) instead of the locale's word classes. `lower()` still follows the database `LC_CTYPE`. With a UTF-8 libc or ICU ctype, which the canonical test schema and the Docker images use, it lowercases Vietnamese and fullwidth letters. A `C` ctype would leave them uppercase and weaken the non-ASCII rules. Several forms are deliberately allowed:

- Bare dictionary words such as `kill`, `殺す`, and `死ぬ`. The v1 review listed bare `殺す` as a bypass. It stays publishable because it is core JLPT vocabulary. Directed forms are rejected.
- Grammar built on 死ね: `死ねない`, `死ねば`, `死ねる`, and `必死ね`.
- Words that contain a rule as a substring: `楽しね`, `シネマ`, `ガイジン`, `shiitake`, `push it`, `Scunthorpe`, `Fukushima`, `パチンコ`, `porcelain`, `1 dm`, `DMM.com`, `DCM`, `5h17`, and `基地外` (outside the base).
- Vietnamese words that collide only after removing tone marks: `các`, `buổi`, `lon`, `đeo`, `đụng`, `đĩa`, and `quả óc chó` (walnut).

`TestUGCPublicationScreeningCoverage` pins both lists. The tests check 107 samples. Running v2 on 8,500 Japanese, Vietnamese, and English strings from the repository's BJT and vocabulary content produced no rejections.

The rules can still miss new slang, context-dependent abuse, Japanese written phonetically in Latin script, and creative obfuscation. Reports and moderator removal remain the backstop for those. Decks with primary images stay private because the existing rights review does not classify the image itself. Private authoring and rights review still work. The screening migrations withdraw incompatible public decks and links and keep the drafts for their owners.

Create, update, share, and add-card-from-content return HTTP 422 with `code: deck_publication_rejected` and an English fallback in `error`. Clients can localize using the code. The policy rolls back rejected edits, preserving a previously published safe version. Existing tokens for safe decks continue to work.

`PUT /api/flashcards/sync/decks/{deckId}` (`syncUpsertDeckHandler`) maps the same rejection to HTTP 422 `deck_publication_rejected`. This covers a public deck created through sync and a sync that edits a published deck. The whole push rolls back and the previously published version is preserved. Offline-first clients should treat this 422 as terminal for that content and must not retry it unchanged. `TestUGCSyncUpsertPublicationRejected` covers both cases.

A sync push to a deck that a moderator removed (`admin_takedown_at` set) no longer returns 500. The push can carry `visibility: public` or a newer clock that would normally reactivate an archived deck. Sync keeps the server's `archived`/`private` state and returns HTTP 200 with the server snapshot, so the client converges. Title and card edits still apply to the owner's private, archived copy. `TestUGCSyncUpsertRespectsModeratorTakedown` covers this case. The NHK-save and admin variant-edit writers are still screened by the database, but they keep their generic 500 response when it rejects content. Neither path takes arbitrary learner text.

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

Take a database backup and apply the additive Prisma migrations in order before deploying the Go API: `20261205120000_ugc_publication_and_reports`, `20261206120000_ugc_screening_coverage`, then `20261206130000_ugc_direct_insults`. The two follow-up migrations lock deck, card, and deck-card writes while rescreening existing publications. Rolling back that function alone does not republish anything. Old and new report writers share the existing reporter/deck/reason uniqueness constraint. An older API can still write and moderate deck reports while the new API records precise targets in the related table. Roll back the API with the expanded schema left in place to preserve target records, moderation state, and Apple credentials. Older binaries cannot remove a stored Apple credential, so use the new API to complete those erasures before a rollback. A schema rollback cannot restore deleted data or revoked Apple grants. The migration does not automatically republish drafts or restore withdrawn share tokens.

## Product decisions to confirm

- The v2 rules reject the Japanese slur ガイジ, the archaic 氏ね, and English words such as `retard`, `fag`, `tranny`, and `bastard` anywhere in public text. A learner who wants to teach these words as vocabulary can keep the deck private.
- `displayName` is not screened (review P2). It appears only in the blocker's own block list. Screening it would require a separate change to `PUT /api/auth/me`.

- The migration also withdraws ownerless (curated) public decks that have primary images. They become private with no owner, so nobody can reach them until an admin republishes them without images or rights review gains an image classifier.
- `GET /api/flashcards/author-blocks` returns each blocked author's `displayName`. Public deck payloads did not expose this field before. It is included so that clients can render the block list.
- The code exchange requires the `id_token` from Apple's `/auth/token` endpoint to carry the same hashed nonce, a fresh `iat`, and a verified email. Only the mock provider exercises this. A real-device exchange must confirm it before clients send `authorizationCode`.
- `learning.deleted_deck_owner` keeps a SHA-256 of each deleted owner ID indefinitely, so that in-flight writes cannot restore that owner's content. Anyone who already knows an account UUID can use it to confirm that the account was deleted. The privacy policy should state this. Alternatively, the table can be pruned after a bounded window.
- The purge also removes custom cards that are linked only by soft-deleted rows in other learners' decks. The cascade then removes those learners' review progress for those cards.
- `moderation_id` uses a volatile default (`gen_random_uuid()`). Adding it rewrites `profile.user_profile` under an exclusive lock, so schedule the migration for a low-traffic window.
- If both Apple OAuth settings are later removed, accounts with a stored grant get HTTP 503 on deletion until the settings are restored. Startup validation only rejects partial or malformed configuration.

## Fix round (2026-12-06) against `UGC_BACKEND_REVIEW.md`

| Finding | Resolution |
| --- | --- |
| P0 · the filter missed inflections, slurs, unaccented Vietnamese, and U+00AD | v2 policy (§1). Every bypass string listed in the review is rejected at the SQL level except bare `殺す`, which is deliberately allowed (§1). The HTTP tests cover representative cases. |
| P1 · `死ねない` and `死ねば` were rejected | 死ね/しね/シネ match only as a standalone imperative. `死ねない`, `死ねば`, `死ねる`, and `必死ね` publish. |
| P1 · sync upsert returned 500 | Returns 422 `deck_publication_rejected` (§1). `docs/openapi.json` documents the 422 response. The fix-round review found that a sync to a moderator-removed deck also returned 500. It now returns 200 with the server snapshot (§1). |
| P1 · harness UGC-1 was not CLOSED | See the round 2 lifecycle evidence in `tasks/UGC-1.json`. |
| P1 · Apple revocation was not verified against Apple | **External gate, unchanged.** Revocation is wired and mock-tested. Closing it requires the iOS lane to send `authorizationCode`, production `APPLE_OAUTH_CLIENT_SECRETS`/`APPLE_OAUTH_TOKEN_KEY`, and one real-device sign-in followed by deletion. |
| P2 · `displayName` is not screened | Not changed. See the product decisions above. |

Remaining findings from the fix-round independent review. These are not blockers and have not been changed:

- **Leftover private decks.** Decks of accounts deleted before the first UGC migration were made private but not purged. A one-time `learning.purge_account_decks` cleanup would make AC4 retroactive. It deletes data, so it needs an explicit decision.
- **Expired Apple client secret.** The token endpoint returns `invalid_client` when the client-secret JWT has expired. The API maps that to an invalid Apple token. Every sign-in that sends `authorizationCode` would then get 401, and deletion of an account with a stored grant would get 503. This stays dormant until iOS sends codes. Rotate the secrets before they expire.
- **Browser E2E run #55.** It failed because the Next dev server exited once after its upgrade notice and refused connections (`ERR_CONNECTION_REFUSED` on the first navigation). The runner restarts it after that notice. The test itself passed afterwards.

## Fix round 2 against `UGC_BACKEND_REREVIEW.md`

- **Filter.** v2 already screened create and edit writes. Its English wordlist omitted `suck my dick` and the `retarded` inflection, and its Japanese boundary treated the kana after `今すぐ` as embedded in a word. v3 matches the bounded English phrase and inflection after normalization, and recognizes the kana imperative after `今すぐ`, `今直ぐ`, or `いますぐ` while preserving conjugated study text and words such as `シネマ`. The PostgreSQL checks cover public creation, visibility changes, link issuance, and edits to public or linked decks and their cards. The migration also rescans existing publications and clears both visibility and tokens for matches, preserving the owners' private drafts.
- **Regression.** `TestUGCDirectInsultsCannotBePublished` covers all three exact examples on create and edit, plus spacing, punctuation, diacritics, case, supported substitutions, fullwidth normalization, and zero-width characters. It reads the safe description back as a second learner by deck ID and by share token, checks that a matching card in a private draft prevents publication and link issuance, and exercises benign controls.
- **Limits.** The expanded rules recognize specific terms, forms, and Japanese prefixes. They can miss other wording or phonetic and creative obfuscation. The supported English substitutions stay limited, including leaving `5` and `7` as digits. Reports and moderator takedowns cover content outside the wordlist.
- **Lifecycle.** See the harness-owned `tasks/UGC-1.json` for RED, GREEN, current suite accounting, browser evidence, review, and closure status. This is local verification.
- **Apple provider GAP.** The backend account cascade stays closed under the reviewer's four-gap accounting, which tracks real Apple revocation as a separate P1. Complete the provider gate by sending a fresh `authorizationCode` from the iOS Apple credential along with the existing ID token and nonce, deploying with `APPLE_OAUTH_CLIENT_SECRETS` for that audience and `APPLE_OAUTH_TOKEN_KEY`, then signing in on a real iOS device with a dedicated test Apple account. Verify that Apple accepts the code exchange and the API stores an encrypted refresh grant. Delete that account in the app, verify that Apple's revoke call returns success and local deletion completes, and retain redacted exchange/revoke status evidence. The mock integration exercises exchange, revocation, and failure/retry handling. Real Apple evidence is pending.
