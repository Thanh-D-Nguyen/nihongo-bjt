# Learner session lifetime

Password login, registration, Google and Apple sign-in now issue Go learner sessions with a 90-day lifetime. A successful lookup with less than 45 days left moves `auth.session.expires_at` to 90 days from that lookup. PostgreSQL checks that the session is still active and eligible when updating the row. A successful write moves the row outside the renewal window for 45 days, so it satisfies the once-per-day limit without a schema change or a write on every request. Already-issued sessions can renew as long as they have yet to expire. Admin sessions keep their separate 24-hour lifetime.

Browser renewal preserves `HttpOnly`, the configured `Secure` flag, `SameSite=Lax` and path `/`. The web `/api/auth/me` proxy forwards the renewed cookie. A session-bound expiry marker lets subsequent requests confirm receipt and suppress duplicate cookie writes. Native bearer requests can renew the database session directly.

## Verification

- Both regression targets failed before the fix and passed afterward. They cover the login TTL and the database renewal threshold, including a short-lived legacy session and repeated use.
- The Go HTTP tests cover renewal through cookies and bearer tokens, matching cookie and database expiry, preserved cookie attributes and suppression of repeat cookie writes.
- Local Chromium against Next.js, the Go API and disposable PostgreSQL verified registration, password login through the form, server and browser renewal after setting an earlier expiry, no duplicate renewal headers on the next request, logout and a subsequent 401.
- The clean PostgreSQL 17 and Redis run recorded zero failures or skips in the following Go packages. Counts include subtests.

  | Go package | Passed |
  | --- | ---: |
  | `internal/session` | 55 |
  | `internal/authn` | 116 |
  | `internal/httpserver` | 2,076 |
  | `internal/httpserver/passwordresetcontract` | 4 |
  | `internal/httpserver/ugctest` | 1 |

- Commands included `go test -json -count=1 -p 1 ./...` through `pnpm quality verify` and the focused PostgreSQL-backed session and HTTP package runs. The complete Go test run passed 2,747 tests and subtests with zero skips.

- The canonical Go gate also passed formatting, vet, the full PostgreSQL race suite and the Linux ARM64 build. The frontend gate passed type checking, the lint debt ratchet, 810 tests and the production build. Independent review approved the change with zero open findings. The lifecycle task `AUTH-901` closed as VERIFIED.

## Security and revocation

- A copied token has a longer replay window. Repeated use can keep it alive until revoked. PostgreSQL stores the token digest and checks expiry, revocation and account status on each session lookup. An expired or revoked session cannot renew.
- Logout revokes the current session and clears both browser cookies. Password change/reset and account disablement retain account-wide revocation. Account deletion retains the existing revocation and erasure behavior. To invalidate a known token, revoke its owning session row. To invalidate all tokens for an account, use the existing account-wide revocation path.
- If the original browser cookie has already expired, the user must sign in again. Simultaneous responses sent before a browser receives the first successful renewal can still repeat the same cookie update.
- The installed Kiokoto mobile client also computes a 24-hour local expiry in `go_native_auth_repository.dart`. Its auth controller can discard the token before calling the API. This backend change does not remove the client cutoff.

A rollback can restore the previous Go and web code without a migration. Existing rows retain their stored expiry and remain revocable.
