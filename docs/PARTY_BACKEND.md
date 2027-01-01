# Mưa Chữ party backend — operations notes

Tasks KIO-123/702/703/704/705/706/707 closed VERIFIED (2027-01-01).

## Surface

- WebSocket `/ws/battle`: `battle:party_join|leave|answer|resync`, `battle:ping`.
  Server emits `battle:party_lobby|question|answered|round_result|finished|resync|error`.
  4 seats, 8 rounds, 7s/round, bot-fill after the 10s queue deadline.
- `GET /api/battle/bots?view=leaderboard` — public 30 opponent profiles, rating desc.
- `GET /api/battle/leaderboard` (learner session) — learner items (bot/pvp/party)
  plus the same 30 profiles.

## Durability

- Standings persist to `learning.battle_party_session` (Go migration 007 and the
  matching Prisma migration create the same table). The first save attempt runs
  before `battle:party_finished` is emitted, outside the shared battle mutex;
  failures keep a pending registry entry plus capped-backoff retry, and finished
  replay is retained while pending.
- Profile rating/matches/wins are rebuilt at startup from persisted standings
  (async scan, idempotent per room). Ratings accumulate unclamped internally and
  clamp to 900–2100 only when published, so live/restore order cannot diverge.
- Finished replay after restart loads persisted standings by room id for members.

## Accepted residuals

- Database outage plus process death before retry success loses that room's
  standings (an outbox in the same unavailable database cannot help).
- Leaderboards may show seeded/partial profile stats until the startup scan ends.
- Matchmaking queue and profile registry are process-local (single API replica).
- Deduplication state grows with historical bot participation.
- Seeded profile history is owner-approved product spec; `isBot` stays honest
  in payloads and internal data.
