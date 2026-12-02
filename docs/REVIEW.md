# Backend P1 Flashcard Sync — Báo cáo Review Đối Kháng Độc Lập (Carbon)

- **Reviewer:** Carbon (Independent Adversarial Reviewer)
- **Ngày thực hiện:** 2026-12-02
- **Nhánh kiểm định:** `sync-p1-backend-2026-12-02` (so với `main` @ `66be798234a27832ad2c980fc0c7483206a8d035`)
- **Commit đầu vào (implement lane):** `d127f2d58c515367f0868c21dabb558a352fe691` (`SYNC-1`)
- **Commit sửa lỗi review (`fix(review)`):** `0fbe2ae200dd0db5c2dc5b8ee6f73d2e448bf4a7` ([SYNC-2.json](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/tasks/SYNC-2.json))
- **Tài liệu chuẩn đối chiếu:**
  - Thiết kế tổng thể: [SYNC_DESIGN.md](file:///Users/thanhnguyen/Documents/Develop/FlashcardApp/docs/plans/sync-2026-12-02/SYNC_DESIGN.md) (Phần B, C.2, C.5 P1, Phụ lục quyết định — Quyết định 1: FSRS-6 thống nhất cả Web)
  - Cài đặt tham chiếu iOS: [ReviewScheduler.swift](file:///Users/thanhnguyen/Documents/Develop/FlashcardApp/FlashcardApp/Entities/ReviewScheduler.swift), [BJTReviewSyncAPI.swift](file:///Users/thanhnguyen/Documents/Develop/FlashcardApp/FlashcardApp/Networks/BJTClient/BJTReviewSyncAPI.swift), [ReviewSync.swift](file:///Users/thanhnguyen/Documents/Develop/FlashcardApp/FlashcardApp/Interactors/ReviewSync.swift), [FSRSReferenceVectors.swift](file:///Users/thanhnguyen/Documents/Develop/FlashcardApp/FlashcardAppTests/FSRSReferenceVectors.swift)
  - Hợp đồng backend P1: [FLASHCARD_SYNC_P1_CONTRACT.md](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/docs/FLASHCARD_SYNC_P1_CONTRACT.md)

---

## 1. Kết luận tổng thể (Executive Verdict)

- **Verdict:** **ĐẠT** (sau khi tự khắc phục toàn bộ **6 phát hiện P1** theo quy trình TDD `VALID_RED` → `GREEN` tại commit `0fbe2ae2`).
- **Tổng hợp phát hiện:** `P0 = 0` · `P1 = 6` (**đã sửa 6/6**) · `P2 = 4` (ghi nhận cho Phase 2 / bước mở PR).
- **Tổng hợp kiểm thử tự chạy:** `2681/2681` PASS (`Go: 1900/1900` kèm `-race` xanh toàn bộ và `0` skip; `Web Vitest: 781/781`).

---

## 2. Đối chiếu từng yêu cầu trong Brief Implement & `SYNC_DESIGN.md`

| Hạng mục | Đặc tả yêu cầu (`SYNC_DESIGN.md`) | Hiện trạng sau review (`0fbe2ae2`) | Kết quả |
|---|---|---|---|
| **1. `UpdateDeck` giữ nguyên `deck_card.id`** | Sửa 1 thẻ, đổi thứ tự, thêm thẻ mới hoặc xóa 1 thẻ qua `PATCH /api/flashcards/decks/{deckId}` không được xóa trắng-tạo lại `learning.deck_card`; bảo toàn `deck_card.id` của mọi thẻ còn lại và khôi phục an toàn thẻ đã xóa mềm. | [store.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/flashcarddeck/store.go#L353-L619) khớp theo `deckCardId` → `cardId`, cập nhật tại chỗ, đẩy thẻ bị loại sang vùng vị trí âm khi đánh dấu `deleted_at = NOW()`. Đã sửa thêm lỗi P1 **F-04** khi khôi phục thẻ custom xóa mềm kèm `cardId`. | **ĐẠT** |
| **2. Migration PostgreSQL thuần cộng thêm (Additive)** | Bổ sung `client_deck_key`, `client_updated_at`, `client_card_key`, `deleted_at`, `client_mutation_id`, bảng `learning.client_review_attempt`, cột FSRS-6 (`scheduler_algorithm`, `stability`, `difficulty`, `last_reviewed_at`) mà không phá Web hiện hữu hay xóa cột SM-2. | [20261202100000_flashcard_sync_fsrs6/migration.sql](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/packages/database/prisma/migrations/20261202100000_flashcard_sync_fsrs6/migration.sql) và [20261202110000_backfill_user_flashcard_fsrs6/migration.sql](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/packages/database/prisma/migrations/20261202110000_backfill_user_flashcard_fsrs6/migration.sql) hoàn toàn additive, idempotent (`IF NOT EXISTS`), có partial unique index bảo vệ `uq_deck_card_position WHERE deleted_at IS NULL` và `uq_review_event_user_mutation`. | **ĐẠT** |
| **3. `sync-capabilities` + `reviews/batch` idempotent** | Đăng ký `GET /api/flashcards/reviews/sync-capabilities` (không bị route động che khuất) và `POST /api/flashcards/reviews/batch` tương thích ngược [BJTReviewSyncAPI.swift](file:///Users/thanhnguyen/Documents/Develop/FlashcardApp/FlashcardApp/Networks/BJTClient/BJTReviewSyncAPI.swift) (`IOSK-18`), dedupe theo `(user_id, client_mutation_id)`. | [server.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/httpserver/server.go#L492-L499) tách rõ method-specific route; [sync.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/flashcardreview/sync.go#L140-L312) dedupe qua `ON CONFLICT (user_id, client_mutation_id) DO NOTHING`. Đã sửa thêm P1 **F-02** trả `status` xác định cho lỗi từ chối vĩnh viễn và mirror `superseded` sang `client_review_attempt`. | **ĐẠT** |
| **4. Push Upsert + Pull Delta có Tombstone + Attempt Log** | `PUT /api/flashcards/sync/decks/{deckId}` (LWW cấp thẻ, edit-wins, giữ thẻ server không gửi kèm), `GET /api/flashcards/sync/changes` (cursor `(updated_at, id)`, trả `status="archived"` và `deletedAt` tombstone, ẩn `clientDeckKey` ngoại lai), `POST /api/flashcards/reviews/attempts:batch` + `GET /api/flashcards/reviews/attempts`. | [flashcarddeck/sync.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/flashcarddeck/sync.go) tách đồng hồ `client_updated_at` (LWW) khỏi `updated_at` (watermark cursor), canonicalize lowercase UUID cho Swift `UUID(uuidString:)`. Đã sửa thêm 3 lỗi P1: **F-01** (xóa trường text nullable), **F-03** (race `23505` khi push đồng thời), **F-05** (NHK incremental save không tăng watermark). | **ĐẠT** |
| **5. FSRS-6 Go thống nhất cả Web (Quyết định 1)** | Thuật toán FSRS-6 chuẩn 21 trọng số `DefaultW`, `DECAY = -w[20]`, `FACTOR = 0.9^(1/DECAY) - 1`, `desiredRetention = 0.9`, phục vụ cả Web `/flashcards` (`POST /api/flashcards/reviews/{id}`) và Sync API. | [fsrs.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/flashcardreview/fsrs.go) khớp tuyệt đối với iOS [ReviewScheduler.swift](file:///Users/thanhnguyen/Documents/Develop/FlashcardApp/FlashcardApp/Entities/ReviewScheduler.swift) và vector chuẩn `py-fsrs 6.3.2`. Đã sửa thêm P1 **F-06** chặn lệch đồng hồ tương lai ở endpoint đơn thẻ Web. | **ĐẠT** |
| **6. Chuyển đổi SM-2 → FSRS-6 không reset lịch** | Giữ nguyên `due_at`, suy diễn `D0 = clamp(11 - 3.0*(EF - 1.3), 1, 10)` và `S0 = max(I, 0.5)` (hoặc `elapsed / ((R^(-1/DECAY)-1)/FACTOR)` khi `R` thực tế hợp lý), không đẩy lùi đột ngột hay reset về thẻ mới. | Backfill SQL [migration.sql](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/packages/database/prisma/migrations/20261202110000_backfill_user_flashcard_fsrs6/migration.sql) và fallback runtime `MigrateSM2ToFSRS` trong [fsrs.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/flashcardreview/fsrs.go#L221-L276) đồng nhất công thức, bảo toàn 100% `due_at`. | **ĐẠT** |

---

## 3. Kiểm chứng FSRS-6 Go khớp bản iOS & Chuyển đổi SM-2 → FSRS-6

### 3.1. Đối chiếu trực tiếp với `ReviewScheduler.swift` (Swift 6.4.2 vs Go 1.23)

Tôi đã biên dịch và chạy trực tiếp [ReviewScheduler.swift](file:///Users/thanhnguyen/Documents/Develop/FlashcardApp/FlashcardApp/Entities/ReviewScheduler.swift) của repo `FlashcardApp` trên cùng các chuỗi ôn tập mẫu, sau đó cố định kết quả vào bài test tự động `TestFSRS6MatchesIOSReviewSchedulerSampleCases` trong [fsrs_test.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/flashcardreview/fsrs_test.go#L140-L246).

- **21 tham số mặc định `DefaultFSRSWeights`:** Khớp chính xác từng chữ số thập phân với `ReviewScheduler.defaultWeights` (`[0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542]`, `desiredRetention = 0.9`, `maximumIntervalDays = 36500`).
- **Sai số giữa Go và Swift qua 13 bước ôn tập:** `|ΔStability| < 1e-11`, `|ΔDifficulty| < 1e-11`, `IntervalDays` trùng khớp **13/13 bước (100%)**:

| Kịch bản | Chuỗi đánh giá & thời điểm | Khoảng cách ngày (`IntervalDays`) iOS Swift vs Go | `(Stability, Difficulty)` bước cuối |
|---|---|---|---|
| `standard_good_streak` | `good @ t0` → `good @ +2d` → `good @ +13d` → `good @ +59d` | `2d → 11d → 46d → 163d` (khớp 100%) | `S = 162.862202495062`, `D = 2.097455365520` |
| `lapse_and_hard_recovery` | `good @ t0` → `good @ +2d` → `again @ +13d` → `hard @ +14d` → `good @ +16d` | `2d → 11d → 2d → 3d → 5d` (khớp 100%) | `S = 5.465882339006`, `D = 8.241049474122` |
| `same_day_then_overdue` | `again @ t0` → `good @ +1h` (same-day) → `good @ +90d` → `easy @ +300d` | `1d → 1d → 6d → 105d` (khớp 100%) | `S = 104.839078419257`, `D = 5.170190020117` |

### 3.2. Kiểm chứng chuyển đổi SM-2 → FSRS-6 cho thẻ `EF = 1.3` và thẻ `interval = 90` ngày

Được kiểm chứng cả ở tầng công thức lẫn tầng tích hợp PostgreSQL thật (`migration SQL` + `SubmitReview`) trong [sm2_migration_test.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/flashcardreview/sm2_migration_test.go#L94-L163):

| Ca kiểm định | Trạng thái SM-2 ban đầu | Sau chuyển đổi FSRS-6 (chưa ôn) | Sau lần ôn kế tiếp (`good` đúng hạn) | Đánh giá |
|---|---|---|---|---|
| **Thẻ khó tối đa (`EF = 1.3`)** | `EF = 1.3`, `interval = 6d`, `reps = 4`, `lapses = 3`, `due_at = T + 2d` | `D = 10.0` (clamp trần hợp lệ), `S = 6.0`, **`due_at = T + 2d` (giữ nguyên tuyệt đối)** | `IntervalDays = 10d` (`> 6d`, tăng thận trọng do `D = 10`, không reset về `1d`) | **ĐẠT** |
| **Thẻ trưởng thành (`interval = 90d`)** | `EF = 2.5`, `interval = 90d`, `reps = 9`, `lapses = 0`, `due_at = T + 30d` | `D = 7.4`, `S = 90.0`, **`due_at = T + 30d` (giữ nguyên tuyệt đối)** | `IntervalDays = 183d` (xấp xỉ `2.03×` chu kỳ 90 ngày, không reset và không vọt phi lý) | **ĐẠT** |

---

## 4. Bảng phân loại phát hiện (Findings Classification)

### 4.1. Thống kê theo mức độ
- **P0 (Chặn bảo mật / mất dữ liệu nghiêm trọng / hỏng schema):** `0`
- **P1 (Lỗi đúng đắn đồng bộ / vi phạm hợp đồng iOS-Web / race condition gây lỗi 500):** `6` — **Đã tự sửa toàn bộ 6/6 kèm test hồi quy viết trước (`VALID_RED`) tại commit `0fbe2ae2`**.
- **P2 ( Hạng mục thuộc Phase 2 hoặc cải tiến đóng gói CI/giới hạn tải):** `4` — **Chỉ ghi nhận theo đúng quy định**.

### 4.2. Chi tiết các phát hiện P1 (Đã sửa tại `0fbe2ae2`)

| Mã | Mức | Vị trí file | Mô tả lỗi & Tác động thực tế | Giải pháp khắc phục & Test hồi quy (`VALID_RED` → `GREEN`) |
|---|---|---|---|---|
| **F-01** | **P1** (Đã sửa) | [flashcarddeck/sync.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/flashcarddeck/sync.go#L20-L83) | `UpsertSyncDeck` dùng `*string` thuần cho `titleJa`, `descriptionVi`, `descriptionJa`, `reading`, `note`, khiến server không phân biệt được "client lược bỏ key JSON" với "client gửi `null` để xóa nội dung", làm sống lại ghi chú/mô tả cũ đã xóa trên iOS; gửi `""` lại lưu chuỗi rỗng thay vì `NULL`. | Bổ sung kiểu `OptionalString` (`Set` + `Value *string`): không gửi key giữ nguyên giá trị cũ; gửi `null` hoặc chuỗi trắng xóa về `NULL`. Test: `TestAdversarialSyncDeckClearsNullableTextFields` ([handler_flashcard_sync_adversarial_test.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/httpserver/handler_flashcard_sync_adversarial_test.go#L20-L103)). |
| **F-02** | **P1** (Đã sửa) | [flashcardreview/sync.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/flashcardreview/sync.go#L148-L312) | (a) iOS [ReviewSync.swift](file:///Users/thanhnguyen/Documents/Develop/FlashcardApp/FlashcardApp/Interactors/ReviewSync.swift#L151) chỉ chốt sổ (`markDone`) một mục lỗi khi `result.status != nil`; `ApplyBatchReviewItem` để `Status: ""` (`omitempty`) cho các lỗi từ chối vĩnh viễn (`card not found`, `invalid rating`, `older than 365 days`) khiến client iOS retry vô hạn các mục chết. (b) Nhánh `superseded` không mirror sang `learning.client_review_attempt`, làm thiết bị thứ hai mất lịch sử lượt ôn khi kéo `/attempts`. | Trả `Status: "not_found"` / `"invalid"` cho mọi từ chối vĩnh viễn (chỉ giữ `Status: ""` cho `"internal error"` tạm thời để iOS retry an toàn) và gọi `insertMirroredSelfRecallAttempt` ở cả nhánh `superseded`. Test: `TestAdversarialBatchReviewRefusalStatusAndSupersededAttemptMirror` ([handler_flashcard_sync_adversarial_test.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/httpserver/handler_flashcard_sync_adversarial_test.go#L105-L185)). |
| **F-03** | **P1** (Đã sửa) | [flashcarddeck/sync.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/flashcarddeck/sync.go#L215-L222) | `SELECT ... FOR UPDATE` không khóa được dòng chưa tồn tại. Khi mobile retry đồng thời lần push đầu tiên của cùng `deckId` hoặc 2 thiết bị cùng khởi tạo `"dictionary-saved"` (`clientDeckKey`), transaction đua nhau gây lỗi `500 Internal Server Error` (`SQLSTATE 23505` trên `deck_pkey` / `uq_deck_owner_client_key`). | Tuần tự hóa an toàn chống deadlock bằng khóa tư vấn hai tầng phạm vi transaction `pg_advisory_xact_lock` theo thứ tự cố định `deckID` → `userID`. Test: `TestAdversarialConcurrentSyncDeckFirstPushAndKeyMerge` ([handler_flashcard_sync_adversarial_test.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/httpserver/handler_flashcard_sync_adversarial_test.go#L187-L263)). |
| **F-04** | **P1** (Đã sửa) | [flashcarddeck/store.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/flashcarddeck/store.go#L386-L433), [store.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/flashcarddeck/store.go#L708-L725) | Khi thẻ custom bị xóa mềm, `flashcard_variant.status` chuyển sang `'archived'`. Nếu sau đó client gửi `PATCH /api/flashcards/decks/{deckId}` khôi phục thẻ đó kèm `{deckCardId, cardId}`, `loadDeckCard` lọc cứng `fv.status='active'` và trả sai `403 ErrNotOwner`; còn nếu chỉ gửi `deckCardId` thì tạo `card_id` mới làm đứt lịch FSRS trên `user_flashcard`. | Cho phép `loadDeckCard` nạp cả variant custom `'archived'` thuộc chính `deckID`, gắn lại `existingCardID` từ tombstone và kích hoạt lại `fv.status='active'` tại chỗ, bảo toàn cả `deck_card.id`, `card_id` và tiến độ FSRS. Test: `TestAdversarialPatchSingleCardPreservesAllRemainingIDsAndRevivesWithCardID` ([update_identity_test.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/flashcarddeck/update_identity_test.go#L334-L414)). |
| **F-05** | **P1** (Đã sửa) | [handler_nhk_news.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/httpserver/handler_nhk_news.go#L380-L425) | Khi người dùng lưu thêm từ vựng mới vào bộ thẻ NHK đã có sẵn (`POST /api/nhk-news/articles/{id}/flashcards`), handler không cập nhật `learning.deck.updated_at` nên `GET /api/flashcards/sync/changes?cursor=...` bỏ sót hoàn toàn thẻ mới; đồng thời tính `position` bằng `COUNT(*)` gây nổ `23505 uq_deck_card_position` nếu vị trí thẻ có khoảng trống (`[0, 2]`). | Đổi sang `COALESCE(MAX(position)+1, 0)` cho thẻ đang active và cập nhật `client_updated_at = NOW(), updated_at = NOW()` trên `learning.deck`. Test: `TestAdversarialNHKIncrementalSaveDeltaWatermarkAndPositionGap` ([handler_flashcard_sync_adversarial_test.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/httpserver/handler_flashcard_sync_adversarial_test.go#L265-L343)). |
| **F-06** | **P1** (Đã sửa) | [flashcardreview/store.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/flashcardreview/store.go#L170-L185) | Endpoint đơn thẻ Web `POST /api/flashcards/reviews/{userFlashcardId}` nhận trực tiếp `reviewedAt` ở tương lai xa mà không kẹp trần `+60s` như batch sync. Một trình duyệt sai giờ hệ thống (+1 năm) sẽ ghi `last_reviewed_at` ở năm sau, khiến mọi lượt ôn hợp lệ từ iOS bị đánh rớt thành `"superseded"`. | Kẹp trần `input.ReviewedAt` tối đa `serverNow + 60s` (`maxFutureReviewSkew`) trong `SubmitReview`. Test: `TestAdversarialSingleReviewClampsFutureReviewedAtSkew` ([handler_flashcard_sync_adversarial_test.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/httpserver/handler_flashcard_sync_adversarial_test.go#L345-L382)). |

### 4.3. Ghi nhận các phát hiện P2 (Không sửa trong phạm vi P1)

| Mã | Mức | Vị trí file | Ghi nhận & Khuyến nghị cho Phase 2 / PR |
|---|---|---|---|
| **F-07** | **P2** | `apps/api-go/internal/httpserver/handler_lifecycle.go` | Luồng xóa tài khoản `POST /api/auth/delete` chưa xóa dữ liệu `learning.deck`, `learning.user_flashcard`, `learning.client_review_attempt`. Đã được lên lịch đúng trong `SYNC_DESIGN.md` Mục C.5 P2 ("Privacy, xóa tài khoản, vận hành") và ghi rõ tại Mục 7.3 của [FLASHCARD_SYNC_P1_CONTRACT.md](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/docs/FLASHCARD_SYNC_P1_CONTRACT.md). |
| **F-08** | **P2** | `apps/api-go/internal/httpserver/handler_flashcard_review.go` | `GET /api/flashcards/reviews/due` hiện bỏ qua query param tùy chọn `deckId` mà giao diện Web truyền khi bấm ôn riêng 1 bộ thẻ (nợ kỹ thuật sẵn có từ trước trên Web, không ảnh hưởng đồng bộ iOS). |
| **F-09** | **P2** | [flashcarddeck/sync.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/flashcarddeck/sync.go#L171) | Body HTTP đã giới hạn `2 MiB`, nhưng `UpsertSyncDeck` chưa đặt trần tường minh cho `len(input.Cards)` (khuyến nghị giới hạn ví dụ `<= 5000` thẻ/deck ở P2 để tránh giao dịch SQL kéo dài). |
| **F-10** | **P2** | [tasks/SYNC-1.json](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/tasks/SYNC-1.json), [update_identity_test.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/flashcarddeck/update_identity_test.go), [handler_flashcard_sync_test.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/httpserver/handler_flashcard_sync_test.go) | Task `SYNC-2` pass trọn vẹn cả `pnpm quality check` lẫn `pnpm quality replay` (`✓ SYNC-2 red`, `✓ SYNC-2 green`, `✓ SYNC-2 final_green`), và `pnpm quality check` trên toàn nhánh báo `PASS` cho cả `SYNC-1` + `SYNC-2`. Tuy nhiên trong commit lịch sử `d127f2d5` (`SYNC-1`), sau khi ghi nhận `VALID_RED` so với `main`, lane implement đã viết thêm các hàm test gọi kiểu mới (`DeckCardID`, `UpsertSyncDeck`, `SyncCapabilities`) vào chung package `./internal/flashcarddeck` và `./internal/httpserver`. Khi bước CI `pnpm quality replay` revert code sản phẩm của `d127f2d5` về `main`, Go biên dịch toàn bộ `*_test.go` trong package nên `SYNC-1 red` gặp `BUILD_FAIL`. Khuyến nghị trước khi merge PR vào `main`: tách các hàm test gọi API mới của `SYNC-1` sang subpackage tích hợp riêng (giống mẫu `./internal/httpserver/passwordresetcontract`) hoặc re-record task khi squash PR. |

---

## 5. Bằng chứng kiểm thử tự chạy (Self-Executed Test Evidence)

### 5.1. Ma trận các ca đối kháng bắt buộc theo đề bài

| Ca kiểm thử đối kháng yêu cầu | Hàm kiểm thử đã tự viết & chạy trên PostgreSQL 17 thật | Kết quả |
|---|---|---|
| 1. Gửi trùng `clientMutationId` hai lần (áp dụng đúng 1 lần, không nhân đôi FSRS `repetitions` hay `review_event`) | `TestAdversarialPullDeltaTombstonesAndCrossUserIsolation` ([handler_flashcard_sync_adversarial_test.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/httpserver/handler_flashcard_sync_adversarial_test.go#L417-L448)) + `TestReviewBatchIdempotencyByDeckCardIDAndSupersession` ([handler_flashcard_sync_test.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/httpserver/handler_flashcard_sync_test.go#L45-L195)) | **PASS** (`status="applied"` lần 1, `status="duplicate"` lần 2, `eventCount = 1`, `repetitions` chỉ tăng 1) |
| 2. `PATCH` sửa 1 thẻ rồi kiểm tra toàn bộ `deck_card.id` còn lại giữ nguyên tuyệt đối | `TestAdversarialPatchSingleCardPreservesAllRemainingIDsAndRevivesWithCardID` — tạo 5 thẻ, `PATCH` sửa đúng 1 thẻ ở giữa, đối chiếu từng ID của cả 5 thẻ ([update_identity_test.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/flashcarddeck/update_identity_test.go#L334-L414)) | **PASS** (5/5 `deck_card.id` và 5/5 `card_id` bất biến 100%) |
| 3. Pull delta sau khi xóa thẻ và sau khi xóa deck (tombstone xuất hiện qua `cursor`) | `TestAdversarialPullDeltaTombstonesAndCrossUserIsolation` ([handler_flashcard_sync_adversarial_test.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/httpserver/handler_flashcard_sync_adversarial_test.go#L450-L490)) | **PASS** (`deletedAt != nil` cho thẻ xóa mềm; `status="archived"` cho deck đã xóa) |
| 4. User A đọc/ghi dữ liệu của User B (phải bị chặn hoàn toàn trên mọi endpoint) | `TestAdversarialPullDeltaTombstonesAndCrossUserIsolation` ([handler_flashcard_sync_adversarial_test.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/httpserver/handler_flashcard_sync_adversarial_test.go#L492-L545)) kiểm tra: `GET/PATCH/DELETE /decks/{id}` (`403`), `PUT /sync/decks/{id}` (`403`), `POST /reviews/batch` (`ok=false, status="not_found"`), `POST /reviews/attempts:batch` (`ok=false, status="not_found"`), `GET /sync/changes` & `GET /reviews/attempts` (rỗng, không rò rỉ dữ liệu B sang A) | **PASS** (Chặn 100%) |
| 5. Chuyển đổi SM-2 → FSRS-6 cho thẻ `EF = 1.3` và thẻ `interval = 90` ngày | `TestSM2ToFSRSMigrationFormulaAndSQLBackfill` (`adversarial EF=1.3 and interval=90d preserve due dates without schedule reset`) ([sm2_migration_test.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/flashcardreview/sm2_migration_test.go#L94-L163)) | **PASS** (`due_at` giữ nguyên 100%, `interval` kế tiếp lần lượt `10d` và `183d`) |
| 6. FSRS-6 Go khớp bản iOS (`ReviewScheduler.swift`) | `TestFSRS6MatchesIOSReviewSchedulerSampleCases` ([fsrs_test.go](file:///Users/thanhnguyen/Documents/Projects/nihongo-bjt-sync-p1/apps/api-go/internal/flashcardreview/fsrs_test.go#L140-L246)) | **PASS** (Khớp 21 tham số và 13/13 bước tính khoảng cách ngày) |

### 5.2. Kết quả chạy toàn bộ các cổng kiểm định trên nhánh sau khi sửa (`0fbe2ae2`)

1. **Backend Go Gate (`scripts/quality/with-test-db.sh pnpm quality verify --suite suite_go`):**
   - `gofmt -l apps/api-go`: `0` file lệch chuẩn.
   - `go vet ./...`: `PASS`.
   - `go test -count=1 -p 1 -json ./...` (với PostgreSQL 17 + toàn bộ 111 Prisma migrations + 4 Go SQL migrations + kiểm toán skip `check-go-test-report.mjs`):
     `discovered=1900, executed=1900, passed=1900, failed=0, skipped=0` (**1900/1900 PASS**).
   - `go test -race ./...`: **PASS toàn bộ 30/30 package có test** (bao gồm `internal/flashcarddeck`, `internal/flashcardreview`, `internal/httpserver` với bài test đua đồng thời `TestAdversarialConcurrentSyncDeckFirstPushAndKeyMerge`).
   - Cross-compile `GOOS=linux GOARCH=arm64 go build ./...`: **PASS**.
2. **Frontend Web Debt & Unit Test Gate (`node scripts/quality/check-frontend-debt.mjs`):**
   - Vitest: `files=188, tests=781, failing=0, skipped=0` (**781/781 PASS**), không phát sinh nợ lint/test mới.
3. **Engineering Lifecycle Gate (`pnpm quality check` & `pnpm quality replay`):**
   - `pnpm quality check`: `PASS — lifecycle invariants hold for this range` (`SYNC-1: VERIFIED`, `SYNC-2: VERIFIED`).
   - `pnpm quality replay` cho `SYNC-2`:
     - `✓ SYNC-2 red: 6 target(s) fail against base production code (5 file(s) reverted)`
     - `✓ SYNC-2 green: 6 target(s) pass on the final code`
     - `✓ SYNC-2 final_green`: 6/6 target `PASS`.

---

`VERDICT=ĐẠT P0=0 P1=6 FIXED=6 TESTS=2681/2681`
