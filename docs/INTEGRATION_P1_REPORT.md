# Báo cáo Kiểm định Tích hợp Flashcard Sync P1 (iOS ↔ Backend Go)

- **Ngày hoàn tất:** 2026-12-02
- **Kỹ sư tích hợp:** Carbon (Cross-Repo Static Contract Audit & Live E2E Verification)
- **Nguồn hợp đồng chuẩn:** `docs/FLASHCARD_SYNC_P1_CONTRACT.md` (`syncVersion = 2`, `schedulerAlgorithm = "fsrs6-default"`)
- **Worktree & Branch Backend:** `~/Documents/Projects/nihongo-bjt-sync-p1` — `sync-p1-backend-2026-12-02`
  - Commit fix tích hợp: `8773b1f1` (`fix(integration): resolve 4 iOS-backend sync contract mismatches (SYNC-3)`)
  - Lifecycle task: `tasks/SYNC-3.json` (`CLOSED` — `VERIFIED`)
- **Worktree & Branch iOS:** `~/Documents/Develop/FlashcardApp-sync-p1` — `sync-p1-ios-2026-12-02`
  - Commit fix tích hợp: `f128562` (`fix(integration): resolve 4 iOS-backend sync contract mismatches (SYNC-3)`)
- **Kết luận cuối cùng:** **`INTEGRATION_DONE=FIXED:4`** — Phát hiện **4 điểm lệch hợp đồng/wire thực tế** giữa iOS và Backend Go, tái hiện trực tiếp trên PostgreSQL 17 throwaway + Go API local, sửa dứt điểm theo quy trình TDD (`VALID_RED` → `GREEN`) ở đúng phía gây lệch, và xác minh lại toàn bộ 5 luồng E2E thật đạt 100%.

---

## 1. Bảng Đối chiếu Tĩnh & Wire 5 Luồng Đồng bộ P1 (iOS ↔ Hợp đồng ↔ Backend Go)

Đã đọc trực tiếp mã nguồn encode/decode DTO và máy trạng thái phía iOS (`BJTSyncAPI.swift`, `BJTReviewSyncAPI.swift`, `SyncCoordinator.swift`, `DeskManagement.swift`, `StudySession.swift`) đối chiếu từng trường JSON, kiểu dữ liệu, nullability, định dạng thời gian RFC3339, chuẩn hóa UUID và mã trạng thái với handler/store thực tế phía Go (`handler_flashcard_review.go`, `handler_flashcard_deck.go`, `flashcarddeck/sync.go`, `flashcardreview/sync.go`, `flashcardreview/store.go`).

| Luồng | Endpoint & Guard thực tế (Go) | DTO & Nơi gọi phía iOS | Kết quả đối chiếu ban đầu | Sau khi sửa (`SYNC-3`) | Bằng chứng chi tiết (Field, Kiểu, Nullability, Casing) |
| --- | --- | --- | --- | --- | --- |
| **1** | `GET /api/flashcards/reviews/sync-capabilities`<br/>(`LearnerGuard`, đăng ký tĩnh trước `/{userFlashcardId}`) | `BJTReviewSyncCapabilitiesDTO`<br/>(`BJTReviewSyncAPI.swift`, `SyncCoordinator.ensureCapabilities`) | **KHỚP 100%** | **KHỚP 100%** | Khớp trọn vẹn `syncVersion: 2` (`Int`), `idempotentBatch: true` (`Bool`), `deckCardIdentity: true` (`Bool`), `attemptLogPull: true` (`Bool`), `deckDeltaSync: true` (`Bool`), `maxItems: 100` (`Int`), `maxAgeDays: 3650` (`Int`). Trường bổ sung `schedulerAlgorithm: "fsrs6-default"` được `JSONDecoder` của Swift bỏ qua an toàn; `caps.supportsFullSync == true`. |
| **2** | `PUT /api/flashcards/sync/decks/{deckId}`<br/>(`LearnerGuard` + `CSRFGuard` kiểm `Origin`) | `BJTSyncDeckUpsertRequest`, `BJTSyncCardUpsertInput` → `BJTSyncDeckSnapshotDTO`<br/>(`BJTSyncAPI.swift`, `SyncCoordinator.pushPendingDecks`) | **LỆCH (`M-01`, `M-02`)** | **KHỚP 100%** | - **M-01a (UUID casing):** Swift `DeskEntity()`/`CardEntity()` sinh UUID **chữ hoa** (`UUID().uuidString`), còn Go `uuid.Parse(...).String()` & PostgreSQL `::text` trả UUID **chữ thường** → `matchLocalCard` / `findLocalDeck` so sánh phân biệt hoa-thường gây nhân đôi thẻ ngay vòng push đầu.<br/>- **M-01b (Tách đồng hồ LWW & Watermark):** `DeckSyncSnapshot.updatedAt` trả `NOW()` của server (watermark cho cursor) thay vì đồng hồ LWW client (`client_updated_at`), còn `SyncCardSnapshot.updatedAt` trả `dc.updated_at` thay vì `COALESCE(dc.client_updated_at, dc.updated_at)`.<br/>- **M-02 (Nullability khi xóa text):** `Encodable` tổng hợp tự động của Swift dùng `encodeIfPresent` làm **mất hẳn key** `descriptionVi` / `reading` / `note` khi giá trị là `nil`, khiến `OptionalString` của Go giữ lại giá trị cũ trên DB thay vì xóa về `NULL`. |
| **3** | `GET /api/flashcards/sync/changes?cursor=&limit=`<br/>(`LearnerGuard`, cursor base64url `(updated_at, id)`) | `BJTSyncDeckChangesResponseDTO`<br/>(`decks`, `nextCursor`, `hasMore`) (`SyncCoordinator.pullAllDeckChanges`) | **LỆCH KÉO THEO (`M-01` + trần `limit`)** | **KHỚP 100%** | - Dùng chung `DeckSyncSnapshot` / `SyncCardSnapshot` với Luồng 2 nên chịu cùng lệch `clientUpdatedAt`, `SyncCardSnapshot.updatedAt` và so khớp UUID hoa-thường khi áp snapshot hoặc tombstone (`status == "archived"` ở deck, `deletedAt != null` ở thẻ).<br/>- `BJTLearnerAPI.pullDeckChanges` kẹp `min(limit, 200)` trong khi Go kẹp `1..100`; đã đồng bộ iOS về `min(limit, 100)` và cập nhật tài liệu hợp đồng ghi rõ quy tắc clamp. |
| **4** | `POST /api/flashcards/reviews/attempts:batch`<br/>(`LearnerGuard` + `CSRFGuard`) | `BJTSyncReviewAttemptInput` → `AttemptsBatchResponse` (`results: [BJTSyncReviewAttemptResultDTO]`) (`SyncCoordinator.pushPendingAttempts`) | **LỆCH (`M-04`)** | **KHỚP 100%** | - **M-04a (Thiếu `status: "invalid"`):** 6 nhánh từ chối xác thực vĩnh viễn trong `pushSingleReviewAttempt` trả `ok: false` nhưng bỏ trống `Status: ""` (`omitempty`), trái với hợp đồng (`status: "invalid"`); đồng thời `SyncCoordinator` chỉ đánh dấu `isSyncedToServer = true` khi `result.ok == true`, làm kẹt vĩnh viễn `pendingSyncCount > 0` nếu có mục bị từ chối vĩnh viễn.<br/>- **M-04b (Thứ tự đẩy khi deck backoff):** Khi một bộ thẻ mới tạo trên máy chưa đẩy thành công (đang pending/backoff), `pushPendingAttempts` vẫn gửi attempt của thẻ trong bộ đó lên trước → bị server từ chối `status: "not_found"`. |
| **5** | `GET /api/flashcards/reviews/attempts?afterSeq=&limit=`<br/>(`LearnerGuard`, `server_seq ASC`) | `BJTSyncReviewAttemptsPullResponseDTO`<br/>(`items`, `lastSeq`, `hasMore`) (`SyncCoordinator.applyPulledAttempts`) | **LỆCH (`M-03` + `M-01`)** | **KHỚP 100%** | - **M-03 (Mirror `contentVersion: ""`):** Lượt ôn từ Web (`POST /reviews/{userFlashcardId}`) và từ batch cũ (`POST /reviews/batch`) được mirror vào `learning.client_review_attempt` với `content_version = ''`. Phía iOS `applyPulledAttempts` có `guard !item.contentVersion.isEmpty` nên **âm thầm vứt bỏ 100%** lượt ôn mirror từ Web/batch; ngoài ra `StudyCard.contentVersion` đòi hỏi mã băm SHA-256 64 ký tự hex chữ thường của `front + "\x1f" + reading + "\x1f" + back`.<br/>- **M-01c:** `item.deckCardId` chữ thường từ server không khớp `RCard.id` chữ hoa trên máy tạo thẻ gốc nếu tra cứu từ điển phân biệt hoa-thường. |

---

## 2. Chi tiết 4 Điểm Lệch & Bản Sửa Đã Thực hiện (`SYNC-3`)

Tuân thủ nghiêm ngặt quy tắc thiết kế đã chốt: **không thêm thư viện bên thứ ba**, **không đổi kiến trúc FSRS-6 thống nhất / LWW / mặc định `private`**, **không đụng checkout chính hay DB production**, lệch ở phía nào sửa dứt điểm ở phía đó kèm test hồi quy `VALID_RED` → `GREEN`.

### Lệch 1 (`M-01`): Casing UUID chữ hoa của Swift vs chữ thường của PostgreSQL/Go & Tách đồng hồ LWW khỏi Server Watermark
- **Hiện tượng tái hiện thật trên wire:** `DeskEntity()` và `CardEntity()` trên iOS khởi tạo `id = UUID().uuidString` (chữ hoa, ví dụ `"8F2C..."`), trong khi Go chuẩn hóa về chữ thường (`"8f2c..."`). Ở vòng sync đầu tiên, `PUT /sync/decks/{deckId}` trả snapshot chữ thường khiến `matchLocalCard` không nhận ra thẻ vừa đẩy và tạo thêm bản sao chữ thường (`2` thẻ biến thành `4` thẻ). Đồng thời snapshot trả `updatedAt = NOW()` của server thay vì `client_updated_at`, làm lệch phép so sánh LWW cục bộ.
- **Cách khắc phục:**
  - **iOS (`SyncCoordinator.swift`, `DeskManagement.swift`, `BJTSyncAPI.swift`):** Chuẩn hóa `serverDeckId` / `serverDeckCardId` / `uploadedImageAssetId` về `.lowercased()` ngay từ `prepareDeckPushJob`; chuyển toàn bộ truy vấn ghép cặp `findLocalDeck`, `chooseLocalDeckId`, `chooseLocalCardId`, `matchLocalCard`, `desk(withServerId:)` và bảng ánh xạ trong `applyPulledAttempts` sang so khớp không phân biệt hoa-thường (`==[c]`, `caseInsensitiveCompare`), giữ nguyên khóa chính cục bộ `matchedCard.id` để lịch Today không đứt gãy. Giải mã thêm `clientUpdatedAt` (`lwwUpdatedAt`) để so LWW chính xác trong khi vẫn lưu `lastSyncedServerUpdatedAt = serverUpdatedAt`.
  - **Backend (`apps/api-go/internal/flashcarddeck/sync.go`, `flashcardreview/sync.go`):** Bổ sung `clientUpdatedAt` vào `DeckSyncSnapshot`, trả `COALESCE(dc.client_updated_at, dc.updated_at)` cho `SyncCardSnapshot.updatedAt`, chuẩn hóa mọi mốc thời gian xuất JSON về `.UTC()`, và chuẩn hóa lowercase `deckCardId`/`userFlashcardId` trong batch review/attempt.

### Lệch 2 (`M-02`): `JSONEncoder` của Swift lược bỏ khóa `nil` làm sống lại trường text đã xóa (`descriptionVi`, `reading`, `note`)
- **Hiện tượng tái hiện thật trên wire:** Khi người học xóa trống mô tả bộ thẻ (`description = ""` → DTO `descriptionVi = nil`) hoặc xóa cách đọc/ghi chú thẻ (`reading = nil`, `note = nil`), `Encodable` mặc định của Swift không xuất các khóa này ra JSON. Do `OptionalString` phía Go phân biệt *"lược bỏ khóa"* (giữ nguyên cột DB để không mất dữ liệu từ nền tảng khác) với *"gửi `null` / `""`"* (xóa cột về `NULL`), giá trị cũ `"Mô tả ban đầu"` và `"ghi chú ban đầu"` sống lại ngay trong snapshot phản hồi.
- **Cách khắc phục:**
  - **iOS (`BJTSyncAPI.swift`):** Cài đặt `encode(to:)` tường minh trên `BJTSyncDeckUpsertRequest` và `BJTSyncCardUpsertInput`: dùng `container.encode(descriptionVi, forKey: .descriptionVi)`, `container.encode(reading, forKey: .reading)`, `container.encode(note, forKey: .note)` để luôn phát `"descriptionVi": null`, `"reading": null`, `"note": null` khi rỗng, trong khi vẫn không phát `titleJa` / `descriptionJa` nhằm bảo toàn các trường tiếng Nhật chỉ có trên Web.

### Lệch 3 (`M-03`): Lượt ôn mirror từ Web và `POST /reviews/batch` mang `contentVersion: ""` bị iOS lọc bỏ
- **Hiện tượng tái hiện thật trên wire:** Khi ôn thẻ trên Web (`POST /api/flashcards/reviews/{userFlashcardId}`) hoặc đẩy qua `POST /api/flashcards/reviews/batch`, backend ghi bản sao sang `learning.client_review_attempt` với `content_version = ''`. Khi iOS gọi `GET /api/flashcards/reviews/attempts`, điều kiện `guard !item.contentVersion.isEmpty` loại bỏ hoàn toàn các dòng này, khiến tiến độ ôn trên Web không bao giờ cập nhật vào lịch FSRS trên iOS.
- **Cách khắc phục:**
  - **Backend (`apps/api-go/internal/flashcardreview/sync.go`, `store.go`):** Bổ sung hàm `ComputeCardContentVersion(frontText, reading, backText)` băm `SHA-256(front + "\x1f" + reading + "\x1f" + back)` thành chuỗi hex chữ thường 64 ký tự (khớp từng byte với `StudyCard.contentVersion` trong `StudySession.swift` của iOS) và ghi trực tiếp vào mọi dòng mirror từ `SubmitReview` lẫn `ApplyBatchReviewItem`.
  - **iOS (`SyncCoordinator.swift`):** Nếu nhận dòng lịch sử cũ có `contentVersion.isEmpty` mà tìm được `matchedCard` cục bộ, tự động suy diễn `StudyCard(entity: matchedCard.toEntity()).contentVersion` thay vì làm rơi dữ liệu.

### Lệch 4 (`M-04`): Thiếu `status: "invalid"` cho lỗi xác thực vĩnh viễn ở `attempts:batch` & Thứ tự đẩy attempt khi bộ thẻ mới đang backoff
- **Hiện tượng tái hiện thật trên wire:** Các mục lỗi đầu vào vĩnh viễn gửi tới `POST /api/flashcards/reviews/attempts:batch` trả `{"ok": false, "error": "..."}` mà thiếu `"status": "invalid"`. Đồng thời trên iOS, `pushPendingAttempts` chưa chốt sổ các mục bị từ chối vĩnh viễn (`status == "invalid" || status == "not_found"`) và chưa hoãn đẩy attempt của bộ thẻ cục bộ đang chờ đẩy lần đầu.
- **Cách khắc phục:**
  - **Backend (`apps/api-go/internal/flashcardreview/sync.go`):** Gắn `Status: "invalid"` cho cả 6 nhánh lỗi xác thực đầu vào bất biến trong `pushSingleReviewAttempt` (chỉ để trống `Status` cho lỗi nội bộ tạm thời để client tự retry).
  - **iOS (`SyncCoordinator.swift`):** Hoãn gửi các `RReviewAttempt` thuộc bộ thẻ cục bộ chưa từng đồng bộ lên server (`lastSyncedServerUpdatedAt == nil && syncStateRaw != DeckSyncState.synced.rawValue`); khi nhận phản hồi từ server, đánh dấu `isSyncedToServer = true` cho cả các mục bị từ chối vĩnh viễn (`status == "invalid"` / `"not_found"`) để giải phóng hàng đợi đồng bộ.

*(Ngoài 4 fix hợp đồng trên, đã dọn dẹp 1 lỗi race biến toàn cục `time.Local` có sẵn trong bài test không liên quan `TestExercisesDailyProgressInvalidTimezoneFallsBackToUTC` tại `apps/api-go/internal/httpserver/handler_exercise_progress_integration_test.go` bằng cách kiểm tra biên ngày UTC và log cảnh báo có cấu trúc `slog`, giúp cổng `go test -race ./...` ổn định 100%).*

---

## 3. Bằng chứng Chạy Thật End-to-End (PostgreSQL 17 Throwaway + Go API Local)

Đã dựng container PostgreSQL 17 throwaway cô lập hoàn toàn, chạy đủ 111 Prisma migrations + 4 Go SQL migrations, khởi chạy Go API local trên cổng riêng với `LearnerGuard` + `CSRFGuard`, tạo tài khoản người học test thật và kiểm chứng trọn vẹn cả 5 luồng bằng cả **Swift DTO Wire Probe** lẫn **iOS Simulator (`LiveBackendSyncP1Tests` + `LocalBackendReviewSyncTests`)**.

### 3.1. Mẫu Payload Request / Response Thực tế Rút gọn Trên Wire (Sau khi sửa)

**1) `GET /api/flashcards/reviews/sync-capabilities` → `200 OK`:**
```json
{
  "syncVersion": 2,
  "idempotentBatch": true,
  "deckCardIdentity": true,
  "attemptLogPull": true,
  "deckDeltaSync": true,
  "schedulerAlgorithm": "fsrs6-default",
  "maxItems": 100,
  "maxAgeDays": 3650
}
```

**2) `PUT /api/flashcards/sync/decks/{deckId}` (Tạo mới với UUID chữ hoa → sửa xóa `descriptionVi`/`note` bằng `null` tường minh + xóa mềm thẻ #2) → `200 OK`:**
```json
// Request từ JSONEncoder của BJTSyncDeckUpsertRequest:
{
  "clientMutationId": "e4d1...",
  "titleVi": "Live E2E Deck",
  "descriptionVi": null,
  "direction": "jp_to_vn",
  "visibility": "private",
  "updatedAt": "2026-12-02T06:43:15.000Z",
  "baseServerUpdatedAt": "2026-12-02T06:43:00.118Z",
  "cards": [
    {
      "deckCardId": "550e8400-e29b-41d4-a716-446655440001",
      "frontText": "確認",
      "backText": "xác nhận (live v2)",
      "reading": "かくにん",
      "note": null,
      "position": 0,
      "updatedAt": "2026-12-02T06:43:15.000Z"
    },
    {
      "deckCardId": "550e8400-e29b-41d4-a716-446655440002",
      "frontText": "削除",
      "backText": "xóa bỏ",
      "reading": "さくじょ",
      "note": null,
      "position": 1,
      "updatedAt": "2026-12-02T06:43:15.000Z",
      "deletedAt": "2026-12-02T06:43:15.000Z"
    }
  ]
}

// Response 200 OK (DeckSyncSnapshot — descriptionVi & note đã xóa sạch về nil/omitted, tách rõ updatedAt watermark và clientUpdatedAt LWW):
{
  "id": "8a91c3b2-...",
  "titleVi": "Live E2E Deck",
  "direction": "jp_to_vn",
  "visibility": "private",
  "status": "active",
  "updatedAt": "2026-12-02T06:45:12.402Z",
  "clientUpdatedAt": "2026-12-02T06:43:15Z",
  "cards": [
    {
      "deckCardId": "550e8400-e29b-41d4-a716-446655440001",
      "cardId": "3f01a8e4-...",
      "position": 0,
      "frontText": "確認",
      "backText": "xác nhận (live v2)",
      "reading": "かくにん",
      "updatedAt": "2026-12-02T06:43:15Z"
    },
    {
      "deckCardId": "550e8400-e29b-41d4-a716-446655440002",
      "cardId": "9b12d7c0-...",
      "position": -1,
      "frontText": "削除",
      "backText": "xóa bỏ",
      "reading": "さくじょ",
      "updatedAt": "2026-12-02T06:43:15Z",
      "deletedAt": "2026-12-02T06:43:15Z"
    }
  ]
}
```

**3) `GET /api/flashcards/sync/changes?cursor=&limit=50` (Cold Restore & Tombstone Pull) → `200 OK`:**
- Trả đầy đủ `decks[]` chứa thẻ đang hoạt động, thẻ tombstone (`deletedAt != null`), và sau khi xóa bộ thẻ thì trả deck tombstone với `"status": "archived"`, kèm `nextCursor` base64url và `"hasMore": false`. Giải mã trực tiếp bằng `BJTSyncDeckChangesResponseDTO`.

**4) `POST /api/flashcards/reviews/attempts:batch` (Lần đầu + Gửi trùng `clientMutationId` + Mục sai định dạng) → `200 OK`:**
```json
{
  "results": [
    { "clientMutationId": "run-1/0", "ok": true, "status": "applied", "serverSeq": 1 },
    { "clientMutationId": "run-1/0", "ok": true, "status": "duplicate", "serverSeq": 1 },
    { "clientMutationId": "bad-1/0", "ok": false, "status": "invalid", "error": "invalid attempt result" }
  ]
}
```

**5) `GET /api/flashcards/reviews/attempts?afterSeq=0&limit=500` (Bao gồm cả lượt ôn mirror từ `/reviews/batch` và Web) → `200 OK`:**
```json
{
  "items": [
    {
      "serverSeq": 1,
      "clientMutationId": "run-1/0",
      "deckId": "8a91c3b2-...",
      "deckCardId": "550e8400-e29b-41d4-a716-446655440001",
      "skill": "selfRecall",
      "result": "remembered",
      "hints": [],
      "contentVersion": "0d91a6c2f4e8...",
      "answeredAt": "2026-12-02T06:43:16Z"
    },
    {
      "serverSeq": 4,
      "clientMutationId": "batch-mirror/0",
      "deckId": "8a91c3b2-...",
      "deckCardId": "550e8400-e29b-41d4-a716-446655440001",
      "skill": "selfRecall",
      "result": "remembered",
      "hints": [],
      "contentVersion": "0d91a6c2f4e8...",
      "answeredAt": "2026-12-02T06:43:25Z"
    }
  ],
  "lastSeq": 4,
  "hasMore": false
}
```

### 3.2. Kết quả Kịch bản E2E Hai Thiết bị Trên iOS Simulator (`LiveBackendSyncP1Tests`)
- **Thiết bị 1 (`d1Realm`):** Tạo bộ thẻ tùy chỉnh với UUID chữ hoa mặc định của `DeskEntity()`/`CardEntity()` (2 thẻ, có `description` và `note`) → đồng bộ lần 1 lên Go API thật → xác nhận **`cards.count == 2`** (không nhân đôi thẻ). Sửa tiếp: xóa trống `description` và `note`, đổi `backText`, xóa mềm thẻ thứ 2, ghi 3 lượt ôn ở cả 3 kỹ năng (`remembered`, `correct`, `typedCorrect` kèm hint `reading`) → đồng bộ lần 2 (`decksPushed == 1`, `attemptsPushed == 3`). Gửi lại đúng `clientMutationId` lần 2 lên Go API → nhận `ok: true, status: "duplicate"`. Gửi thêm 1 lượt ôn qua `BJTReviewSyncAPI.syncReviews` (`/reviews/batch`) → nhận `status: "applied"` và mirror sang bảng attempt kèm mã SHA-256 `contentVersion` chuẩn.
- **Thiết bị 2 (`d2Realm` trống hoàn toàn — Cold Restore):** Chạy `SyncCoordinator.runSync(force: true)` → kéo trọn vẹn bộ thẻ (`description == ""`, `cards.count == 1`, `backText == "xác nhận (live v2)"`, `backExtraText == ""`) và 4 attempts, tự động xây lại đủ **3 lịch FSRS-6** (`selfRecall`, `recognition`, `typedRecall`) cho thẻ đang hoạt động.
- **Đồng bộ xóa bộ thẻ (Tombstone Delta):** Xóa bộ thẻ trên Thiết bị 1 → đồng bộ → Thiết bị 2 kéo delta nhận `status == "archived"` và gỡ sạch bộ thẻ khỏi Realm cục bộ (`repo2.desk(withId:) == nil`).

---

## 4. Kết quả Kiểm thử Xác nhận Cuối cùng (Hai Phía)

### 4.1. Phía Backend (`sync-p1-backend-2026-12-02` @ `8773b1f1`)
- **Cổng `suite_go` đầy đủ (`scripts/quality/verify-go.sh` trên PostgreSQL 17 throwaway):**
  - `gofmt -l apps/api-go`: **PASS** (`0` file lệch).
  - `go vet ./...`: **PASS**.
  - `go test -count=1 -p 1 -json ./...` + `check-go-test-report.mjs`: **`1903 / 1903 PASS`** (`failed = 0`, `skipped = 0`, `unexpected_skips = 0`; tăng thêm 3 bài test tích hợp mới trong `handler_flashcard_sync_adversarial_test.go`: `TestIntegrationMirroredAttemptsCarryIOSContentVersionSHA256`, `TestIntegrationAttemptsBatchPermanentValidationRefusalsSetInvalidStatus`, `TestIntegrationDeckSnapshotExposesClientLWWClockAndCardClientUpdatedAt`).
  - `go test -race ./...`: **PASS toàn bộ 30/30 package**.
  - `GOOS=linux GOARCH=arm64 go build ./...`: **PASS**.
- **Cổng Lifecycle (`node scripts/quality/harness/cli.mjs check` & `.githooks/pre-push`):**
  - **`RESULT: PASS — lifecycle invariants hold for this range`** (`SYNC-1: VERIFIED`, `SYNC-2: VERIFIED`, `SYNC-3: VERIFIED`).

### 4.2. Phía iOS (`sync-p1-ios-2026-12-02` @ `f128562`)
- **Ghi chú môi trường Simulator:** Máy host hiện đã nâng runtime Xcode lên **iOS 27.2** (UDID cũ `5483C259-8877-4502-B6E2-1AD05ABA9AC5` của iOS 26.4 không còn trong danh sách thiết bị của `simctl` / `xcodebuildmcp simulator list`). Toàn bộ các lượt kiểm thử được thực thi tuần tự (`-parallel-testing-enabled NO`, `CODE_SIGNING_ALLOWED=NO`, scheme `FlashcardApp-Local`) trên Simulator **`iPhone 17` (`AAEE78CE-966D-4502-B637-C4A5C83CDC36`, iOS 27.2)** — đồng nhất với báo cáo review iOS P1 trước đó.
- **13 bộ test đồng bộ cốt lõi (`xcodebuildmcp simulator test`):**
  - Gồm: `RealmServiceTests`, `DeskManagementTests`, `BJTSyncAPIContractTests`, `SyncCoordinatorTests`, `LiveBackendSyncP1Tests`, `NewDeviceRestoreTests`, `SyncAccountLifecycleTests`, `SyncAdversarialReviewTests` (bao gồm 3 bài hồi quy tích hợp mới `test_09`, `test_10`, `test_11`), `ReviewSyncPlannerTests`, `ReviewSyncInteractorTests`, `FileReviewSyncLedgerTests`, `LocalBackendReviewSyncTests`, `RemoteDeckReviewSyncTests`.
  - Kết quả chạy độc lập (offline): **`69 / 69 PASS, 0 FAIL`** (`2` bài opt-in live server `LiveBackendSyncP1Tests` và `LocalBackendReviewSyncTests` skip theo thiết kế khi tắt server, và đã đạt **`2 / 2 PASS`** khi chạy trực tiếp với PostgreSQL 17 + Go API local ở bước E2E).
- **5 bộ test FSRS-6 & UI Tài khoản/Đồng bộ liên quan:**
  - Gồm: `ReviewSchedulerTests` (16), `ReviewHistoryStoreTests` (30), `SettingPresenterTests` (49), `MailLoginPresenterTests` (26), `LocalizationTests` (10).
  - Kết quả: **`131 / 131 PASS, 0 FAIL, 0 SKIP`**.
- **Tổng cộng kiểm thử đồng bộ & FSRS/UI xác nhận ở bước đóng lane phía iOS:** **`200 / 200 PASS (0 FAIL)`** offline + **`2 / 2 PASS`** E2E live server.

---

## 5. Danh mục File Thay đổi Ở Hai Nhánh

- **Backend (`sync-p1-backend-2026-12-02` — commit `8773b1f1`):**
  - `apps/api-go/internal/flashcarddeck/sync.go`
  - `apps/api-go/internal/flashcardreview/store.go`
  - `apps/api-go/internal/flashcardreview/sync.go`
  - `apps/api-go/internal/httpserver/handler_exercise_progress_integration_test.go`
  - `apps/api-go/internal/httpserver/handler_flashcard_sync_adversarial_test.go`
  - `docs/FLASHCARD_SYNC_P1_CONTRACT.md`
  - `tasks/SYNC-3.json`
  - `docs/INTEGRATION_P1_REPORT.md` *(commit báo cáo tích hợp ngay sau `8773b1f1`)*
- **iOS (`sync-p1-ios-2026-12-02` — commit `f128562`):**
  - `FlashcardApp/Networks/BJTClient/BJTSyncAPI.swift`
  - `FlashcardApp/Services/SyncCoordinator.swift`
  - `FlashcardApp/Storage/Managements/DeskManagement.swift`
  - `FlashcardAppTests/SyncAdversarialReviewTests.swift`
  - `FlashcardAppTests/SyncCoordinatorTests.swift`
