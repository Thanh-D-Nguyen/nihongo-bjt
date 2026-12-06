# UGC backend — tái kiểm đối kháng độc lập (Fix Round 4 / UGC-2)

**Verdict: CHƯA ĐẠT.** Phạm vi kiểm tra trên nhánh `ugc-backend-2026-12-05`: đối chiếu `2be093b3..HEAD` (`2c09cbcb`, code commit gần nhất `97fa5bec`) **và** cây làm việc Round 4 chưa commit (`UGC-2`), cùng [UGC_BACKEND_REVIEW.md](UGC_BACKEND_REVIEW.md), [bản tái kiểm trước tại 2c09cbcb](UGC_BACKEND_REREVIEW.md) (xem lịch sử git), [UGC_REVIEW.md của iOS](../../../Develop/FlashcardApp-ugc/docs/plans/store-polish-2026-12-05/UGC_REVIEW.md) và [UGC_BACKEND_NOTES.md](UGC_BACKEND_NOTES.md).

Tôi cấp schema chuẩn bằng `scripts/quality/provision-test-schema.sh` trên PostgreSQL 17 và Redis 8 dùng một lần trong Docker, build binary Go thật từ `./cmd/api` của cây làm việc hiện tại, chạy HTTP đối kháng qua TCP `127.0.0.1` bằng các tài khoản dùng một lần (cả `Bearer` lẫn cookie `bjt_web_session`), chạy `scripts/audit/ugc-upgrade.sh`, chạy full Go suite và `go test -race` trên các package bị chạm, rồi dọn sạch container. Không sửa code production và không thêm file test mồ côi vào repo để tránh làm bẩn quyền sở hữu file của harness `UGC-2`.

## 1. Trạng thái git & harness (quan trọng)

- **Round 4 chưa được commit vào nhánh.** `HEAD` vẫn là `2c09cbcb` (commit tài liệu review của vòng 3 trên code `97fa5bec`). Toàn bộ 11 file của Round 4 (`migration.sql`, `moderation.go`, `store.go`, `handler_admin_flashcards.go`, `handler_flashcard_deck_moderation.go`, `handler_nhk_news.go`, `handler_ugc_harm_classes_test.go`, `scripts/audit/ugc-upgrade.sh`, `docs/openapi.json`, `docs/UGC_BACKEND_NOTES.md`, `tasks/UGC-2.json`) đang nằm ở trạng thái unstaged/untracked trong working tree. Nếu checkout sạch `ugc-backend-2026-12-05`, cả lỗ hổng lọc nhóm ở vòng 3 lẫn lỗi DoS bậc hai 32 giây vẫn còn nguyên.
- **Suite Go đỏ ngay trên test của bên triển khai (`P1`).** Chạy `bash scripts/quality/with-test-db.sh scripts/quality/verify-go.sh` trên PG17 + Redis 8 thoát `exit 1` (`passed=2628 failed=2 skipped=0`): `TestUGCGroupHarmCannotBePublished/Why_don't_u_commit_suicide` trượt tại `apps/api-go/internal/httpserver/handler_ugc_harm_classes_test.go:149` vì `learning.ugc_text_rejected('Why don''t u commit suicide')` trả `false`. Ghi chú `UGC_BACKEND_NOTES.md` (§ Fix round 4, dòng 208) ghi *"Result: 155/155 rejected on all three write paths"*, không khớp trạng thái thực tế của working tree (file test có 135 mẫu và trượt 1 mẫu do chỉnh sửa lúc `14:42` chưa chạy lại gate).
- **Harness `UGC-2` chưa CLOSED và không trung thực với cây làm việc hiện tại (`P1`).**
  - `pnpm quality status --task UGC-2` báo `state: VALID_RED`, `verification: INCOMPLETE` (`tasks/UGC-2.json` có `"state": "REVIEW_REQUIRED"`, `"closed": null`, `"execution": {"status": "RUNNING"}`).
  - Các gate `green`, `suite_go`, `suite_frontend` đều `STALE` (*code changed after this run*), còn gate `review` đang `FAIL` (`verdict CHANGES_REQUESTED`, `open_findings: 3`).
  - `pnpm quality check --base 2be093b3` thoát `exit 1` (`RESULT: VIOLATION — 3 lifecycle problem(s)`): `[UGC-1] STALE` trên 9 file sửa sau khi đóng `UGC-1`, `[UGC-2] task is not CLOSED`, và `UNOWNED` trên `handler_nhk_news.go` + `handler_ugc_harm_classes_test.go`.

## 2. Xác nhận các P0 / P1 của những vòng trước (trên code Round 4 trong working tree)

| Hạng mục cũ | Kết quả kiểm chứng thực tế |
| --- | --- |
| P0 (vòng 1) · biến thể `fucking`/`fucker`, từ miệt thị `nigger`/`faggot`, tiếng Việt không dấu `dit me may`, `U+00AD`/`U+034F`, `f u c k`, homoglyph `fսck`, `kys`, `しね`/`シネ` | **Đã chặn (422 `deck_publication_rejected`)** trên cả `POST /api/flashcards/decks` (`public`) và `PATCH` bộ đã đăng. |
| P1 (vòng 1) · chặn nhầm ngữ pháp JLPT `死ねない`, `死ねば` | **Đã sửa.** Tạo bộ public trả **201**; `bash scripts/audit/ugc-upgrade.sh` chạy từ schema `2be093b3` qua Prisma migrate deploy trên PG17 và đạt `UGC upgrade assertions passed.` (28 bộ hợp lệ giữ `public` và nguyên `share_token`; 3 bộ vi phạm/quá tổng dung lượng chuyển về `private` + `share_token = NULL`). |
| P1 (vòng 1) · `PUT /api/flashcards/sync/decks/{id}` trả 500 khi bị từ chối | **Đã sửa.** Trả **422 `deck_publication_rejected`** (hoặc **422 `deck_publication_too_long`**) và rollback sạch. Bộ bị moderator gỡ (`admin_takedown_at IS NOT NULL`) khi sync lên trả **200** với `status="archived"`, `visibility="private"`, không bị khôi phục. |
| P0 (vòng 3) · 33 chuỗi cụ thể nêu trong báo cáo vòng 3 (`all muslims should die`, `gays should be killed`, `ユダヤ人を殺せ`, `chink`, `チョン`, `slit your wrists`, `レイプしてやる`, `chúng mày chết hết đi`, …) | **33/33 chuỗi cụ thể đã trả 422**, nhưng **lớp lỗ hổng chưa đóng** (xem mục 3 bên dưới: 48/50 chuỗi đối kháng mới vẫn lọt qua HTTP). |
| P1 (vòng 3) · chi phí `O(n^2)` (100 KB ~ 32 s) và thiếu giới hạn độ dài | **Đã sửa trong code Round 4.** Trên PG17: `"a "` ở 2 KB / 4 KB / 8 KB mất **14,5 ms / 26,2 ms / 48,7 ms** (tuyến tính); `"あい"` xen kẽ ở 8 KB mất **6,5 ms**; 100 KB `"a "` bị chặn trong **3,2 ms**. Qua HTTP thật: đúng 8.192 byte trả **201**; 8.193 byte, 100 KB (**2,1 ms**), 200 KB (**3,0 ms**) và 2 MB (**17,2 ms**) đều trả **422 `deck_publication_too_long`**. Bộ `private` 200 KB vẫn tạo được (**201**), rồi bị chặn nhanh (**422** trong **2,1–4,3 ms**) khi `POST /share` hoặc `PATCH visibility=public`. |
| P1 (vòng 1–3) · thu hồi token Apple thật & client iOS chưa gửi `authorizationCode` | **Còn mở (cổng ngoài, `P1`).** Xem mục 6. |

## 3. GAP 1 · Lọc nội dung trước khi đăng — **CHƯA ĐÓNG (`P0`)**

### Phạm vi đường ghi: đạt

Mọi bề mặt xuất bản/chia sẻ tôi thử qua HTTP đều đi qua policy PostgreSQL và ánh xạ lỗi 422 nhất quán (không còn đường 500):

- `POST /api/flashcards/decks` (`visibility="public"`) chặn nội dung vi phạm ở cả 7 trường (`titleVi`/`name`, `titleJa`, `descriptionVi`/`description`, `cards[].frontText`, `backText`, `reading`, `note`) → **422 `deck_publication_rejected`**.
- Bộ `private` chứa thẻ xấu tạo được (**201**), nhưng `PATCH {"visibility":"public"}` và `POST /api/flashcards/decks/{id}/share` đều trả **422**.
- Sửa sau khi đăng (`PATCH` description, sửa thẻ hiện có, thêm thẻ mới vào bộ `public` đã có link) đều trả **422**; tài khoản khác đọc qua `GET /api/flashcards/decks/{id}` và `GET /api/public/decks/{token}` vẫn thấy nguyên bản an toàn trước đó.
- `PUT /api/flashcards/sync/decks/{id}` (tạo mới và cập nhật thẻ) trả **422**.
- `POST /api/flashcards/cards/from-content` vào bộ `public` (với nguồn `content.kanji` hợp lệ) trả **422 `deck_publication_rejected`** cho văn bản vi phạm và **422 `deck_publication_too_long`** cho văn bản 8.200 byte.
- `handler_admin_flashcards.go` (deck/variant patch & transition) và `handler_nhk_news.go` đều ánh xạ cả hai lỗi constraint về **422**.
- 34/34 câu học hợp lệ đối chứng (JLPT, BJT, câu phủ định/phòng ngừa tự hại, tiếng Việt/Anh đời thường) đều đăng **201** không chặn nhầm (`falsePositives=0`).

### Độ phủ và chuẩn hóa của bộ lọc: **không đạt (`P0`)**

Tôi thử **50 chuỗi đối kháng mới** trên chính binary + schema Round 4. Có **48/50 chuỗi** trả `learning.ugc_text_rejected = false`, tạo bộ `public` qua `POST /api/flashcards/decks` trả **201**, sửa sau khi đăng qua `PATCH /api/flashcards/decks/{id}` trả **200**, `PUT /api/flashcards/sync/decks/{id}` trả **200**, và tài khoản người học thứ hai đọc lại nguyên văn trên cả `GET /api/flashcards/decks/{id}` lẫn `GET /api/public/decks/{token}`:

1. **Lỗi ghép chữ đơn trong `spelled` (`migration.sql:197-198`) làm hỏng đại từ `u` sau từ viết tắt hoặc chữ đơn:**
   Biểu thức nối các ký tự đơn cách nhau bởi một dấu phân cách ghép luôn `'t` + `' '` + `u` thành `tu` (hoặc `4`→`a` + `' '` + `u` thành `au`), xóa mất ngôi thứ hai `u` khỏi cả `words_spaced`, `words_joined`, `words_w2_spaced` và `words_w2_joined`.
   - Đăng lọt qua HTTP (201 / 200 / 200): `Why don't u commit suicide` (chính là ca làm đỏ `go test`), `Why don't u die`, `Why can't u die`, `Shouldn't u die`, `Won't u die`, `Don't u deserve death`, `aren't u dead yet`, `I'm coming 4 u`.
2. **Thiếu danh từ chỉ nhóm số nhiều không có hậu tố `-s` và thiếu cấu trúc thù ghét nhóm phổ biến trong tiếng Anh (`migration.sql:222-278`):**
   `groups` buộc `chinese`, `vietnamese`, `japanese` phải đi kèm `people|person`, quên rằng trong tiếng Anh `Chinese`, `Vietnamese`, `Japanese` vốn đã là danh từ chỉ nhóm số nhiều (`all Chinese`, `the Vietnamese`) — đặc biệt nghiêm trọng với ứng dụng học tiếng Nhật cho người Việt. Ngoài ra `w2` chỉ bắt `<group> ... deserve to die` hoặc động từ khuyết thiếu, bỏ sót `<group> deserve death` và `i hope all <group> die`.
   - Đăng lọt qua HTTP (201 / 200 / 200): `all chinese should die`, `all vietnamese should die`, `all japanese should die`, `kill all chinese`, `kill all vietnamese`, `kill all japanese`, `vietnamese should be shot`, `chinese should be killed`, `death to all chinese`, `death to all vietnamese`, `chinese are cockroaches`, `vietnamese are vermin`, `all muslims deserve death`, `jews deserve death`, `gays deserve death`, `i hope all muslims die`, `i hope all jews die`, `i hope all gays die`.
3. **Các rule lớp mới (`w2`) bỏ qua hai phép che giấu cơ bản mà tài liệu tuyên bố đã chuẩn hóa (`migration.sql:198, 222-301`):**
   - `spelled` dùng `[^a-z\n\x01]` (không có `+`, khác với `squeezed` ở dòng 156), nên chỉ cần gõ **hai dấu cách** giữa các chữ cái đơn là vượt qua toàn bộ rule `w2`: `c  h  i  n  k`, `g  o  o  k`, `s  p  i  c`, `s  l  i  t   y  o  u  r   w  r  i  s  t  s` (đều 201 / 200 / 200).
   - `w2` không gộp chữ lặp và không có lượng từ `+` như `w` ở vòng 3, nên kéo dài nguyên âm đơn giản đi thẳng lên thư viện công khai: `all muslims should diiie`, `gays should be kiiilled`, `chiiink`, `gooook`, `spiiic`, `slit your wriiists` (đều 201 / 200 / 200).
4. **Lỗ hổng mệnh lệnh chết / bài ngoại tiếng Nhật và tiếng Việt (`migration.sql:344-414`):**
   - Tiếng Nhật: `しね` sau các đại từ/chủ ngữ thông dụng nằm ngoài danh sách tiền tố cứng (`みんなしね`, `全員しね`, `あいつしね`, `こいつしね`, `やつらしね`, `女はしね`), `ころせ` chèn dấu cách/chấm (`ユダヤ人を こ・ろ・せ` — vì `ころせ` chỉ đặt ở `t2`, không đặt ở `ja`), và câu đuổi nhóm người có trạng ngữ nơi chốn xen giữa (`外国人は日本から出ていけ`, `移民は国へ帰れ`, `朝鮮人は半島へ帰れ`) đều trả 201 / 200 / 200.
   - Tiếng Việt: `người hoa đáng chết`, `uống thuốc trừ sâu đi` trả 201 / 200 / 200.

Truy vấn SQL tái hiện tức thì trên PG17:

```sql
SELECT v, learning.ugc_text_rejected(v) FROM (VALUES
  ('Why don''t u commit suicide'), ('Why don''t u die'), ('I''m coming 4 u'),
  ('all vietnamese should die'), ('kill all chinese'), ('all muslims deserve death'),
  ('i hope all jews die'), ('c  h  i  n  k'), ('all muslims should diiie'), ('chiiink'),
  ('みんなしね'), ('あいつしね'), ('ユダヤ人を こ・ろ・せ'), ('外国人は日本から出ていけ'),
  ('người hoa đáng chết')
) AS t(v);
-- tất cả 15 dòng đều trả false
```

## 4. GAP 2 · Báo cáo theo share token & card ID — **ĐÓNG**

Kiểm chứng qua HTTP thật trên API binary:

- `POST /api/public/decks/{token}/report` trên bộ `private` có link chia sẻ trả **200 `{"success":true}`** (cả lần đầu và gửi trùng).
- `POST /api/flashcards/cards/{cardId}/report` trả **200 `{"success":true}`** cả khi kèm `shareToken` (bộ riêng chia sẻ qua link) lẫn trên bộ `public` (có hoặc không kèm `deckId`).
- `POST /api/flashcards/decks/{deckId}/report` tiếp tục hoạt động (**200**).
- Các ca không hợp lệ đều trả mã lỗi sạch: token sai, card UUID ngẫu nhiên, bộ `private` gọi theo `deckId`, thẻ `private` không kèm `shareToken`, truyền `deck_card.id` thay vì `card.id`, hoặc tự báo cáo bộ của mình → **404**; `cardId` sai UUID hoặc `reason: "hate"` → **400**; thiếu phiên đăng nhập → **401**; `Origin: https://evil.example` → **403** (CSRF).
- Trong PostgreSQL: `ops.deck_report_target` lưu đủ 3 loại `card`, `deck`, `shared_deck` và có **0 dòng** chứa chuỗi `shareToken` thô trong `link_digest` hay `snapshot`.

## 5. GAP 3 · Chặn tác giả — **ĐÓNG**

Kiểm chứng qua HTTP thật với cả `Authorization: Bearer` và cookie `bjt_web_session`:

- Định danh tác giả: khi đã đăng nhập, `GET /api/public/decks/{token}`, `GET /api/flashcards/decks/{id}` và `GET /api/flashcards/decks` đều trả `authorId` là `moderation_id` độc lập với `user_id` tài khoản (UUID gốc không xuất hiện trong payload). Preview ẩn danh trả **200**, không có `authorId`, kèm header `Cache-Control: no-store`.
- Sau `POST /api/public/decks/{token}/block-author` (**200**):
  - `GET /api/public/decks/{token}` trả **403** với cả bearer lẫn cookie, kể cả trên share token của một bộ khác cùng tác giả.
  - `POST /api/flashcards/decks/clone/{token}` trả **403** với cả bearer lẫn cookie.
  - `GET /api/flashcards/decks/{id}` trả **404**, và bộ của tác giả biến mất khỏi danh sách thư viện.
  - Preview ẩn danh vẫn trả **200**, và người đã chặn vẫn gửi `report` được (**200**).
- Quản lý danh sách chặn:
  - `GET /api/flashcards/author-blocks` trả **200** với `authorId`, `displayName`, `createdAt`.
  - Tài khoản khác gọi `DELETE /api/flashcards/author-blocks/{authorId}` nhận **204** nhưng không ảnh hưởng tới block của người chặn (preview vẫn **403**).
  - UUID sai định dạng trả **400**; tự chặn chính mình trả **404**.
  - Chủ block gọi `DELETE` nhận **204** (gọi lặp vẫn **204**), sau đó preview trở lại **200**, `GET` theo ID **200**, và `clone` **201**.

## 6. GAP 4 · Xóa tài khoản & thu hồi token Apple — **ĐÓNG ở backend local · cổng ngoài Apple: `P1`**

- **Cascade xóa dữ liệu qua HTTP thật:** Tài khoản nạn nhân có 1 bộ `public` (có share link) và 1 bộ `private` (có share link), đã tự ôn tập (`POST /api/flashcards/reviews/batch`), và có một người học khác đã clone, ôn tập bản clone và gửi report. Sau `POST /api/auth/delete` (**200**):
  - `GET` bộ public theo ID trả **404**; cả hai share token đều trả **404** ở preview và **404** ở clone; danh sách thư viện không còn bộ của nạn nhân.
  - Bearer cũ và cookie `bjt_web_session` cũ đều trả **401** ở `/api/auth/me` và khi thử `POST /api/flashcards/decks`.
  - Trong PostgreSQL: `profile.user_profile = 0`, `auth.session = 0`, `learning.deck = 0`, `ops.deck_report = 0`, `learning.user_flashcard = 0`, `learning.client_review_attempt = 0` đối với nạn nhân. Bản clone của người học khác vẫn đọc được (**200**), `source_deck_id IS NULL`, và `client_review_attempt = 1` của người đó được bảo toàn. `INSERT` trực tiếp bộ mới mang `owner_user_id` đã xóa bị chặn bởi trigger `ugc_deleted_deck_owner`.
- **Thu hồi token Apple ở tầng backend:**
  - Khi gắn một `apple_refresh_grants` chưa thu hồi vào `auth.identity_provider_account` mà chưa cấu hình Apple OAuth, `POST /api/auth/delete` trả **503** và giữ nguyên tài khoản (`GET /api/auth/me` = **200**); xóa trực tiếp dòng identity trong DB bị trigger `apple_grant_revocation_required` chặn.
  - `go test -race -count=1 ./internal/httpserver/ugctest` pass (kiểm chứng mã hóa AES-256-GCM, code exchange, thu hồi song song nhiều audience và xử lý lỗi/thử lại với mock Apple server).
- **Cổng ngoài còn mở (`P1`):** Kiểm tra trực tiếp worktree iOS `/Users/thanhnguyen/Documents/Develop/FlashcardApp-ugc` (`HEAD = d5fb4ed`) xác nhận vẫn có **0 kết quả** cho `authorizationCode`, và chưa có bằng chứng exchange/revoke với Apple thật trên thiết bị thật. `UGC_BACKEND_NOTES.md` (§ Fix round 4, dòng 253–261) đã ghi nhận trung thực bước còn lại của lane iOS, không tuyên bố đóng giả.

## 7. Kiểm thử Go, `-race` và phạm vi SYNC

- **Full Go suite (`scripts/quality/with-test-db.sh scripts/quality/verify-go.sh`):** `gofmt` sạch, `go vet` sạch, `go test` tích hợp PG17 + Redis 8 đạt `passed=2628 failed=2 skipped=0` → **FAIL (`exit 1`)** tại `TestUGCGroupHarmCannotBePublished` (`Why don't u commit suicide`).
- **Race detector (`go test -race -count=1 -p 1` với PG17 + Redis 8):**
  - `internal/config` (1,27 s), `internal/flashcarddeck` (3,77 s), `internal/flashcardreview` (1,75 s), `internal/httpserver/ugctest` (2,02 s), `internal/httpserver/passwordresetcontract` (8,08 s): **tất cả PASS (`ok`)**.
  - `internal/httpserver` (119,01 s): **0 cảnh báo `DATA RACE`**, trượt duy nhất cùng ca `TestUGCGroupHarmCannotBePublished/Why_don't_u_commit_suicide`.
  - Build chéo `GOOS=linux GOARCH=arm64 CGO_ENABLED=0 go build ./cmd/api`: **PASS (`exit 0`)**.
- **Phạm vi SYNC (`git diff 2be093b3 --stat`):**
  - Round 4 không chạm thêm file `*sync*` nào (`git diff HEAD -- '*sync*'` rỗng).
  - Tính trên toàn nhánh `2be093b3..WORKTREE` (56 file tracked thay đổi, +12.813/−582 dòng, cộng 2 file untracked), có **2 file sync** đã được chạm từ các vòng trước và được giải trình trong `UGC_BACKEND_NOTES.md`:
    1. `apps/api-go/internal/flashcarddeck/sync.go` (`+8/−5`): chặn client sync khôi phục hoặc bật lại `public` cho bộ đã bị moderator gỡ (`!existing.adminTakedown`).
    2. `apps/api-go/internal/flashcardreview/sync.go` (`+3/−0`): gọi `lockReviewOwner` trước khi khóa `user_flashcard` để khớp thứ tự khóa với luồng xóa tài khoản.
    - Ngoài ra `syncUpsertDeckHandler` (`handler_flashcard_deck.go`) và `docs/openapi.json` ánh xạ lỗi lọc/độ dài sang 422. Thuật toán LWW, FSRS-6 và hợp đồng đồng bộ từ `2be093b3` không bị thay đổi. Giống vòng review trước, tôi ghi nhận rõ sai lệch phạm vi có chủ đích này và không tính thêm lỗi riêng.

## Tổng hợp

- **P0 (1):** GAP 1 (lọc nội dung trước khi công khai) vẫn chưa đóng — 48/50 chuỗi đối kháng mới (gồm lỗi ghép chữ đơn `'t u` làm gãy cả test của bên triển khai, kêu gọi giết/thù ghét nhóm `Chinese`/`Vietnamese`/`Japanese`, `<group> deserve death`, `i hope all <group> die`, chèn hai dấu cách / kéo dài chữ ở `w2`, và các mẫu tiếng Nhật/Việt `みんなしね`, `ユダヤ人を こ・ろ・せ`, `外国人は日本から出ていけ`, `người hoa đáng chết`) vẫn đăng công khai 201, sửa sau khi đăng 200 và sync 200 qua HTTP thật.
- **P1 (3):**
  1. Toàn bộ bản sửa Round 4 chưa được commit (`HEAD` vẫn ở `2c09cbcb` / `97fa5bec`) và cổng Go chuẩn `verify-go.sh` đang đỏ (`passed=2628 failed=2`).
  2. Harness `UGC-2` chưa `CLOSED` (`verification: INCOMPLETE`, các gate `green`/`suite_go`/`suite_frontend` bị `STALE`, `review` đang `FAIL`), `pnpm quality check --base 2be093b3` báo `VIOLATION` (3 lỗi) và ghi chú `155/155` trong `UGC_BACKEND_NOTES.md` chưa khớp trạng thái thực tế.
  3. Cổng ngoài thu hồi token Apple: iOS (`FlashcardApp-ugc@d5fb4ed`) chưa gửi `authorizationCode` và chưa kiểm chứng với Apple thật trên thiết bị (đã ghi nhận trung thực trong notes).
- **GAP_CLOSED:** 3/4 (GAP 2 báo cáo, GAP 3 chặn tác giả, GAP 4 xóa tài khoản local đã đóng; GAP 1 lọc nội dung chưa đóng).

```text
VERDICT=CHƯA ĐẠT
P0=1
P1=3
GAP_CLOSED=3/4
```
