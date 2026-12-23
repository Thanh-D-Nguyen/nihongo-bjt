# WEB-648 pilot split from CI-648 — status 2026-12-23

Owner decision (2026-12-23 09:57 JST): ship the WEB-648 pilot (5 lessons
j5–j1-w01-l01, dialogue player, validators) separately from CI-648. The CI-648
harness shell-guard changes stay on `lane/dialogue-player-20261223` and are to
be finished later with a real shell parser; the gate was not weakened and no
guard point-fix was shipped with the pilot.

## What shipped to main

Branch `lane/pilot-web648-split-20261223` from `origin/main` 87c7add8,
WEB-648 files only (player, validators, Go dialogue-audio fallback, task
record) — no `scripts/quality/harness/*` changes:

- 5eba1301 fix5 split (numeric readings, malformed guards, playback recovery)
- 64eea1eb complete compound readings, spaced counters (review round 1)
- e2e8a2b0 fail closed on unknown compounds, deletion sweep (round 2)
- ba886a86 reject unsupported Latin tokens in readings (round 3)
- ee21cfa5 canonical compound readings, normalized speaker labels (round 4)
- 1dfd3dca canonical speaker identity in dialogue player (round 5)
- 709bb7c0 no legacy audio fallback for missing dialogue clips (round 6)
- c2052cd2 fresh-session review APPROVE evidence (round 7, Codex Sơn pool)
- 57c41127 WEB-648 CLOSED VERIFIED; suite_go/suite_frontend ci_gate evidence
  from CI run 51222752310 (checks + go-checks success at c2052cd2)

Independent review was adversarial and fresh-session each round
(implementer: Codex personal pool; reviewer: Codex globalaccess/Sơn pool;
the ent2 pool was not used). Rounds 1–6 returned CHANGES_REQUESTED with
reproducible probes; round 7 approved with zero open findings.

## Known structural limitation: lifecycle RED replay

CI run 51224826094 (57c41127) passed the lifecycle check but failed the
RED/GREEN replay step: the closing range c2052cd2..57c41127 contains only
`tasks/WEB-648.json`, so replay filters the revertible production paths to
that diff, finds an empty revert set, and fails before running any RED
target. The same applies to any task requiring RED replay whose code
reached `main` in an earlier push than its closing commit (including the
ci_gate flow, which needs a CI run before close). This is a
harness replay-base limitation, not a code or evidence defect: RED was
recorded against the task start_head, GREEN/review/suites are machine
evidence at the closed fingerprint. Fixing the replay base belongs to the
CI-648 follow-up with a real shell parser; do not weaken the gate to pass.

## CI-648 remaining

Open on `lane/dialogue-player-20261223` (HEAD e918da07): shell-guard bypasses
found in re-review round 2 (3 P1 + 1 P2: expansion after option, redirect
adjacent to write tool, glob write-tool destination, quoted `--mode`).
Next step is a parser-based rewrite with regression tests for those probes,
reviewed independently before merge.
