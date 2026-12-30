# J4 full-form original visual batch — BJT-843

Compile only the 16 independently approved free practice v3 images:
Q3/5/9/11, Q31–36, Q38, Q40, and Q42–45. Exact template UUID
`1dcfa5ef-76eb-445a-9019-f8289204f426`, slug `bjt-j4-practice-v3`,
level J4 and published practice status are required; no user/CLI input can
select book, form, asset, path or audience. The reviewed manifest is SHA-256
`043800beb0a71224b76c537ce5f6596cc9279c0b6a0508aac555742c2372b03b`;
the pinned printable was `f8bbd96bf4d82c65a5a86c0c61a3494420bc184438ab862b8b9ddb985a1dfd7a`.
Verified source was production `488fc4355f25ee9abf06d155e636ab92c38279fc`,
tree `8c2658f9c4c59a7d2fd1fc770afb492b8ada8817`. The matching tested local
commit reproduces that exact tree; publish against the actual upstream parent.

Artwork is original Kiokoto code-native scenes and documents, no stock or
logos. As checked at 327px in a 375px viewport, Q11 shows a projector,
phone and rear screen edge only; status isn't visible. The 12 sign/document
rasters use Noto Sans CJK JP under the [SIL Open Font License 1.1](https://github.com/notofonts/noto-cjk/blob/main/Sans/LICENSE).
No font binary, learner data, reused transcript, or outdated archived
art is embedded. The approved private preflight packet preserves the exact
renderer, license, archive provenance, source anchors, and previews.
Q37, Q39, Q41 and dense RC passages are not in this batch.

The only production operation is the checked-in Oracle deployment hook
under its existing production lock after an exact public serving SHA and
fresh main comparison. The new durable one-time marker
`j4-original-visuals-bjt843-v1` is claimed before check/apply and is never
automatically retried after any attempted/failing run. All four prior J5
markers and eighteen image bindings remain unchanged; the old opt-in
operators remain available. Never seed production for this change.

The operator is `/app/asset-ingest -bjt-j4-visual-stills check|apply|undo`
for an authorized operator when needed. It accepts only exact UUIDs and
canonical digests (prompt/scenario/section/options/correct key), exact old
alt and actual SQL NULL pending image URL, not an empty string, inside
the existing serializable checks/row locks. Apply binds only new image
metadata; undo checks the new exact URL/alt, restores actual NULL and old
alt, blocks rights and does not delete files or marker. No prompt, option,
correct answer, learner, audio or paid form updates. Any claim of live
release requires CI/Oracle success, the exact serving SHA and primary readback
of all 16 new J4 plus 18 original J5 WebP bytes and unchanged all eighty J4
source rows except those sixteen image fields.
