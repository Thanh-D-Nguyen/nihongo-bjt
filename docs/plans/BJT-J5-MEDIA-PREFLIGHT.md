# BJT J5 media preflight (BJT-832)

This is a read-only validation of the up-to-three-question J5 practice pilot,
not an uploader, a media publication approval, or a general BJT importer.

1. Capture the current [J5 practice printable JSON](https://kiokoto.com/api/quiz/templates/3ca718ee-10db-42c6-b455-f1a10e78babf/printable).
2. Run the existing asset-ingest CLI with the draft ZIP and that snapshot:

   ```sh
   cd apps/api-go
   go run ./cmd/asset-ingest -zip /path/to/j5-pilot.zip -bjt-plan /path/to/j5-printable.json
   ```

The CLI compares each exact question UUID, source passage and prompt,
option keys/text and correct key, against the ZIP's source anchors. It gives
the printable snapshot and draft manifest SHA-256, plus one question
fingerprint and media-format list per item, without printing the answer texts.
Option ordering in the API snapshot is not treated as content drift.
For declared files, it verifies byte size/hash, decodes the media (requires
FFmpeg and FFprobe), and requires a Japanese VTT matching the draft narration
and clip duration when there is a video. It never contacts a database or writes
a destination; mixing `-apply` or any other ingest mode is an error.

A passing result still says `"publishable":false`. It does not establish that
the speaker sounds natural, the caption lines align with speech, the revised
prompt is answerable on media failure, or the credit is visible after sign-in.
Do not bind the draft to learner questions until those editorial and QA checks
are approved and a scoped publishing action exists. Never re-run the bulk
BJT seed or overwrite learners' attempt history to release media.

For free practice, the Japanese transcript starts closed. A failed clip can be
retried, or the learner can explicitly switch to text. Text must preserve the
same decision evidence without explaining the answer: for the menu, the spoken
arrival time is 15:00, while the menu still shows service ends at 14:00. The
overall practice percentage includes text-assisted answers and is not a
listening score. Do not treat the browser as a verification of how each learner
answered. This recovery is not available during a paid simulation. Include
visible voice-source and license attribution for each released clip, not just
the video credit, and verify mobile fallback before approving the bundle.


## Reviewed practice asset contract

Keep editorial media under the reserved `bjt-practice/` namespace and bind
through same-origin `/api/media/{uuid}/stream` URLs. The asset must be active,
rights-cleared, unowned and explicitly labeled `bjt_free_practice`, with
provenance and license. MP3 requires CC BY 3.0 and nonblank voice attribution;
the web player gets the attribution from that asset, not from a prompt or URL
parameter. WebP and paired MP4/VTT keep the same rights gate. The production
learner API does not return the new attribution for paid or mock questions.

## Original stills batch (BJT-835)

The initial release includes exactly two original WebPs: the J5 convenience
store scene and lunch menu. No narrated draft is included. An authorized
operator must use the exact healthy Oracle release and the existing production
lock. The serving container already supplies the app database and file bucket;
do not extract or paste credentials. Modes:

- `/app/asset-ingest -bjt-stills check` validates only and changes nothing.
- `/app/asset-ingest -bjt-stills apply` reruns all preconditions in one
  transaction and binds only the two missing image fields. It refuses drift;
  running a second time changes zero rows.
- `/app/asset-ingest -bjt-stills undo` restores the two previous image fields
  only while they still match this batch, and blocks its registry entries.
  No prompt, option, answer, score or learner session is modified.

After apply, fetch the exact published question IDs, compare the expected
content fingerprints, then fetch both learner image URLs and check bytes with
SHA-256. A healthy application deployment alone is not a media publication
receipt. This narrow batch is unrelated to publishing new exams or reseeding.

The approved original-stills batch can run once from Oracle deployment under
its existing lock. It waits until public readiness reports the exact validated
serving SHA and rechecks main before claiming the batch. The durable
`j5-original-stills-v1` runtime marker distinguishes attempted and applied.
A failed or interrupted operation is not retried automatically, and undo does
not remove the marker. Reconcile live bindings and blob hashes before any
explicit retry. Batch failure is reported separately after app readiness and
does not roll back a healthy app. No other asset batch is enabled by this hook.

## J5 original documents (questions 37, 39 and 40)

The next image-only batch uses the separate `j5-original-documents-37-39-40-v1`
claim. It does not use or rewrite the first stills batch marker. The deploy
hook now promotes only the three document images when the exact release is
healthy. For an authorized operator on that release, use
`/app/asset-ingest -bjt-document-stills check|apply|undo`.
The old `-bjt-stills` operator remains available for the first two stills.
Verify three question bindings and the corresponding WebP hashes after apply.
Audio, captions, prompts, answers, scores, and sessions are out of scope.

Q38 is excluded pending editorial clarification of whether reception counts as
the first position; the shipped answer and text are not changed by this batch.

## J5 original scenes (questions 2, 3 and 7)

The next bounded, image-only release claims `j5-original-scenes-02-03-07-v1`
under the existing Oracle deploy lock and uses
`/app/asset-ingest -bjt-scene-stills check|apply|undo`. It neither claims nor
changes the original-stills or document markers. It rechecks the public
serving SHA and current main, then verifies exact content/old image state
and hashes under the existing serializable transaction. Read-only check,
CAS binding only image fields, and digest-guarded undo have the identical
semantics of the earlier batches. Old operator modes remain available.
Q4 and Q6 are excluded. Prompt, options, grade, audio, and historical
learner data are not affected. Compare all three live question bindings and
WebP hashes after release; do not retry any failed one-shot automatically.

## J5 original scene and sign stills (questions 5, 9–12, 31–35)

Editorial approval binds to recovered manifest SHA-256
`63348151e4782ffc5ef7b7a26ad3183077622270345197c98b3c43f84af6eae1`
and the ten embedded byte digests, including the revised open-empty-wallet
Q11 (SHA-256 `8298f6a36a0260aeb7bcab39f288fb029d242cfa916faddc3e0d599285c5b973`).
The source serving commit is `09be9c342c590fbae55064ed14a38deed75b7616`,
tree `a586fd0f495c4ca2261e96d7b33546b35d9f64d8`. Isolated local
verification uses a synthetic commit for that exact reconstructed tree
(all changed GitHub blobs checked against their object IDs); the production
commit must use the real upstream commit as its parent.

Kiokoto-original hand-authored Pillow scenes and document graphics; no stock
artwork or logos. The five signs are faithful copies of the prompt's original
stimulus values without a marked answer, typeset in Noto Sans CJK JP under
[SIL Open Font License 1.1](https://github.com/notofonts/noto-cjk/blob/main/Sans/LICENSE).
Only rasterized glyphs are shipped; no font binaries. Editorial QA inspected
scene previews at 375px and signs at 327px content width. The offline, private
artwork checkpoint contains the exact artwork/previews, renderer, snapshot,
font copyright and audit manifest; the application image embeds only WebPs.

The bounded editorial operation `-bjt-visual-stills check|apply|undo` uses
`j5-original-visuals-05-09-12-31-35-v1`, independent of all existing
markers. It runs after exact SHA readiness and current main, inside the
existing Oracle deploy lock, with a durable claim before check/apply.
The transaction rejects a non-NULL pending image URL even when empty, or any
image-alt/source mismatch; bind and undo compare exact snapshots. Failure
does not undo healthy app serving and does not retry automatically. Operator
undo restores the original NULL URL and alt only when the exact bound URL
and alt still match, and blocks the asset rather than deleting its bytes.
Q4, Q6, Q8 and Q38 remain excluded. No prompts, options, grade, audio, learner
data or paid assets change. Validate all ten new and eight prior WebP URLs
and exact hashes after deployment, together with all eighty canonical rows.
