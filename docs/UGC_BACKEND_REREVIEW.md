# UGC backend — tái kiểm độc lập commit 6252400c

**CHƯA ĐẠT.** Kiểm tra nhánh `ugc-backend-2026-12-05` tại `6252400c`, đối chiếu với `2be093b3`, [review gốc](UGC_BACKEND_REVIEW.md) và [ghi chú triển khai](UGC_BACKEND_NOTES.md). Báo cáo này cập nhật kết quả vòng `0a58c466`. Tôi build API từ ứng viên và gọi HTTP qua localhost với các tài khoản thử, PostgreSQL 17 và Redis 8 dùng một lần. Schema mới được cài bằng `scripts/quality/provision-test-schema.sh`. Kiểm thử nâng cấp dùng một DB riêng bắt đầu từ schema ở mốc gốc.

## GAP 1 · Lọc trước khi công khai — chưa đóng

**P0 · Nội dung lăng mạ và cổ vũ tự hại trực tiếp vẫn xuất hiện công khai.** Với từng mẫu `go jump off a bridge`, `you deserve to die`, `早くしね` và `get raped`, `POST /api/flashcards/decks` với mẫu trong tên và `visibility: public` trả **201**. Sau đó tôi gửi từng mẫu làm description bằng `PATCH /api/flashcards/decks/{id}` trên một bộ an toàn đã public và có link. Cả bốn lần trả **200**. Tài khoản khác đọc được nguyên văn description qua cả GET theo ID và GET preview theo token. Đây là một P0 về độ bao phủ bộ lọc. [Policy v3](../packages/database/prisma/migrations/20261206130000_ugc_direct_insults/migration.sql)

Các mẫu của hai vòng trước đã cải thiện. Các cụm `suck my dick`, `you are retarded`, `今すぐしね` và bốn biến thể fullwidth, dấu câu hoặc tiền tố Nhật đều trả **422 `deck_publication_rejected`** khi tạo và khi cập nhật. Hai GET trả bản an toàn sau các lần bị từ chối. Cả **53** kiểm tra trong bộ gốc chạy lại đều đạt, bao gồm title, description, titleJa, bốn trường văn bản thẻ, private → public, cấp link, thêm hoặc sửa thẻ sau khi đăng, cập nhật bộ có link, và các biến thể Unicode. From-content với nguồn kanji hợp lệ cũng trả 422 và giữ nguyên số thẻ. `死ねない`, `死ねば`, `死ねる`, `必死ね`, `シネマ` và `殺す` tạo public thành công theo policy cuối.

**P1 · Nâng cấp vẫn thu hồi nội dung học hợp lệ.** Trên schema `2be093b3`, tôi tạo bộ curated có title `死ねない`, visibility `public` và một share token, rồi chạy `prisma migrate deploy` cho cả ba migration UGC theo thứ tự. Sau nâng cấp, bộ là `private`, token là NULL, và `learning.ugc_text_rejected(title_vi)` trả `false`. Migration đầu tiên đã thu hồi bộ theo v1, còn các migration sau chỉ quét lại bộ còn public hoặc còn token. P1 false positive khi **tạo mới** đã sửa, nhưng bộ và link hợp lệ đã tồn tại vẫn chịu ảnh hưởng khi nâng cấp. [Migration đầu](../packages/database/prisma/migrations/20261205120000_ugc_publication_and_reports/migration.sql#L65)

## GAP 2 · Báo cáo — chưa đóng

Lần đầu báo cáo bằng token của bộ riêng, bằng card ID kèm token, bằng card ID trong bộ public và bằng deck ID đều trả **200** và lưu đúng bốn target trong PostgreSQL. Gửi lặp không sinh thêm target, không lưu token thô. Token/card không tồn tại, target sai phạm vi và thiếu quyền trả 4xx. Báo cáo sau khi chặn tác giả vẫn hoạt động.

**P1 · Báo cáo trên link mới có thể bị bỏ qua.** Tôi gửi report cho link A, dùng SQL để đặt trạng thái đã dismiss làm fixture, sau đó thu hồi A và cấp link B qua HTTP. A trả 404. Cùng người báo cáo và lý do trên B trả **200 `{"success":true}`**, nhưng DB vẫn là `dismissed` với đúng một target. Link mới được quy về cùng deck ID và target cũ, nên lượt gửi mới không được lưu hoặc đưa lại vào hàng đợi. [Report store](../apps/api-go/internal/flashcarddeck/moderation.go#L75)

## GAP 3 · Chặn tác giả — đóng

Sau khi block, preview và clone qua token trả **403** với cookie lẫn bearer, kể cả link của bộ public khác cùng tác giả. Public detail trả 404 và thư viện ẩn bộ đó. `authorId` ở preview và danh sách block khớp moderation UUID trong DB, khác account UUID. Payload ẩn danh bỏ `authorId`. Danh sách trả tên và thời điểm chặn. Người khác gọi unblock không làm mất block của người đã chặn. Chủ block nhận 204 khi unblock và khi gọi lặp, sau đó preview 200 và clone 201. Kết quả này áp dụng cho API có phiên đăng nhập.

## GAP 4 · Xóa tài khoản — chưa đóng

Cascade qua HTTP xóa các bộ của tài khoản, link public/private, report gắn với bộ, profile và session. Người khác nhận **404** khi đọc bộ, mở hai token hoặc clone sau xóa. Bearer và cookie cũ nhận **401**. Bản sao người học khác đã tạo vẫn đọc được và mất lineage tới bộ gốc.

**P1 · Còn lịch sử ôn tập gắn với định danh người đã xóa.** Tôi ghi một lượt ôn bằng `POST /api/flashcards/reviews/batch` và nhận `status: applied`. Sau `POST /api/auth/delete` trả 200, bearer trả 401, bộ và link đã mất, nhưng DB vẫn có một dòng `learning.client_review_attempt` mang nguyên `user_id`, `deck_id` và `deck_card_id` của fixture. Nhánh purge xóa `learning.user_flashcard` nhưng bỏ sót bảng lịch sử này. [Hàm purge](../packages/database/prisma/migrations/20261205120000_ugc_publication_and_reports/migration.sql#L195)

**P1 · Apple còn cổng ngoài.** Bộ tích hợp Apple chạy trao đổi code và thu hồi token qua HTTP với provider giả lập, gồm lỗi thu hồi và retry. Worktree iOS được chỉ định vẫn chỉ chuyển `idToken` và `nonce`. Cần chuyển `authorizationCode`, triển khai cấu hình Apple OAuth và xác minh exchange/revoke thật trên thiết bị. Ghi chú triển khai ghi nhận đúng giới hạn này. [Kiểm thử tích hợp](../apps/api-go/internal/httpserver/ugctest/apple_revocation_test.go)

## Sync, harness và kiểm chứng

- **P1 sync 500 cũ đã sửa.** HTTP sync PUT trả 422 có mã cho cả tạo public và sửa mới hơn trên bộ đã public. DB không tạo bộ lỗi, người khác vẫn đọc tiêu đề cũ sau lần sửa bị từ chối. Sync tới bộ đã bị moderator gỡ trả 200 với snapshot `archived/private`. GET theo ID và token cũ vẫn 404.
- **Điều kiện không chạm SYNC không đạt.** `git diff --stat 2be093b3 HEAD` tại ứng viên có 46 file. `apps/api-go/internal/flashcarddeck/sync.go` đổi 13 dòng thêm, 5 dòng xóa. `syncUpsertDeckHandler` và hợp đồng sync PUT trong `docs/openapi.json` cũng đổi. Đây là sai lệch phạm vi của bản sửa sync, ghi riêng khỏi số lỗi hành vi. Hai artefact web đã có thay đổi cục bộ từ đầu được giữ nguyên.
- **P1 · Harness chưa CLOSED.** Ở ứng viên, `pnpm quality status UGC-1` tính lại `REVIEW_REQUIRED / INCOMPLETE`, review `FAIL / CHANGES_REQUESTED` và `closed: null`. Ba finding của review harness là việc thu hồi bộ hợp lệ khi nâng cấp, bỏ qua report qua link mới và giữ lịch sử ôn tập sau xóa. Tôi đã tái hiện cả ba. `pnpm quality check --base 2be093b3` thoát 1, báo task chưa CLOSED và 40 file chưa được task CLOSED bao phủ. Vì báo cáo nằm trong danh sách file UGC-1 sở hữu, lần sửa tài liệu này đổi fingerprint. Status trên cây có báo cáo chuyển thành `VALID_RED / INCOMPLETE` với GREEN, Go, frontend và browser E2E `STALE`, review vẫn FAIL. Bước còn thiếu là xử lý finding, chạy lại các gate theo fingerprint cuối, lấy review đạt và close. [Task UGC-1](../tasks/UGC-1.json)
- `env -u TEST_REDIS_URL scripts/quality/with-test-db.sh scripts/quality/verify-go.sh` thoát 0. Gofmt và vet đạt. Full Go suite có PostgreSQL và Redis đạt **1.979 passed, 0 failed, 0 skipped**. Full `go test -race -count=1 -p 1 ./...` đạt, gồm `config`, `flashcarddeck`, `flashcardreview`, `httpserver` và `httpserver/ugctest`. Build Linux ARM64 đạt.
- `pnpm audit --json` thoát 1 với các advisory trên dependency graph hiện có, gồm một critical ở `cross-spawn` (GHSA-ghv9-86vm-4v8m). Lockfile không đổi giữa mốc gốc và ứng viên. Kết quả này nằm ngoài số lỗi UGC.
- Tôi không chạy lại browser/iOS UI hoặc gọi Apple thật. PostgreSQL, Redis và API dùng dữ liệu thử. Commit review chỉ chứa tài liệu này.

Tính theo bốn mục trong brief, chỉ GAP chặn tác giả đạt đầy đủ. Các P1 được tính riêng cho hồi quy nâng cấp, report bị bỏ qua, dữ liệu còn sau xóa, cổng Apple và trạng thái harness.

```text
VERDICT=CHƯA ĐẠT
P0=1
P1=5
GAP_CLOSED=1/4
```
