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
