# Example sentence illustrations — backend (FCEX-1201)

Commit `4973f5a2` exposes published example-sentence illustrations:
`imageUrl` on linked lexeme examples and example search results, served
GET/HEAD from `/api/media/example-sentence-illustrations/{UUID}.webp`
only when a valid WebP asset exists for that exact sentence UUID.
Absent or corrupt media leaves `imageUrl` absent.

Verification (coordinator, 2026-12-12): `quality green` PASS;
`quality verify --suite suite_go` with throwaway PostgreSQL/Redis
2768/2768 PASS, ALL GO GATES PASSED; FCEX-1201 CLOSED as VERIFIED
in `f3899d62`.

Note: the code and the task closure landed in two pushes, so the CI
RED/GREEN replay for the closure push reverted to a base that already
contained the fix and could not reproduce RED. The substantive CI jobs
(checks, go-checks, lifecycle check, harness self-test) passed; only
the replay step failed. This report commit does not touch the task
record, so the next CI range replays nothing and deploy can proceed.
