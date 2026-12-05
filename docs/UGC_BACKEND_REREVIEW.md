# UGC backend — tái kiểm tra độc lập vòng sửa lỗi

**Verdict: CHƯA ĐẠT.** Bộ lọc v2 đã chặn các mẫu phải chặn trong review trước, nhưng vẫn cho xuất bản nội dung lăng mạ trực tiếp qua cả tạo mới và sửa sau khi đăng. Báo cáo, chặn tác giả và cascade xóa tài khoản đều đạt ở backend local.

Tôi đọc [review trước](UGC_BACKEND_REVIEW.md), [ghi chú triển khai](UGC_BACKEND_NOTES.md) và diff từ `2be093b3`. Khi bắt đầu, nhánh `ugc-backend-2026-12-05` ở `cb36c205`, gồm triển khai ban đầu `58e6797d` và commit review trước. Vòng sửa lỗi chỉ có trong worktree, chưa có commit riêng. Kết quả runtime bên dưới áp dụng cho binary build từ worktree đó và schema có cả hai migration UGC. Tôi chạy API local trên loopback với PostgreSQL 17.12 (`en_US.utf8`) và Redis 8.12.0 dùng một lần, kiểm chứng readiness của cả hai dịch vụ và dùng tài khoản thử riêng.

## GAP 1 · Lọc nội dung — chưa đóng (P0)

- Bộ probe hồi quy đạt **53/53**. Các mẫu phải chặn từ review trước, gồm biến cách, từ miệt thị, tiếng Việt không dấu, U+00AD, U+034F, chữ fullwidth và homoglyph, đều trả `422 deck_publication_rejected`. Các mẫu học tập `死ねない`, `死ねば`, `死ねる` và `必死ね` trả 201. Từ vựng `殺す` đứng riêng trả 201 theo chính sách đã ghi.
- Tạo bộ public chặn nội dung ở title, description, titleJa, front, back, reading và note. Đổi bộ riêng chứa nội dung bị cấm sang public hoặc phát hành link đều trả 422. Với bộ đã public hoặc có link, sửa title/description, thêm thẻ hoặc sửa chữ trên thẻ bị chặn khi mẫu khớp. Client thứ hai vẫn thấy bản an toàn. Route `POST /api/flashcards/cards/from-content` trả 422 với mẫu bị cấm trên nguồn kanji hợp lệ, giữ nguyên số thẻ và chấp nhận mẫu học tập.
- **P0 · Bộ lọc vẫn bỏ lọt nội dung phản cảm trực tiếp.** Khi gửi `suck my dick`, `you are retarded` hoặc `今すぐしね` vào description của một bộ đã public qua `PATCH /api/flashcards/decks/{id}`, cả ba yêu cầu trả **200**. Tài khoản khác đọc cùng bộ qua GET và nhận đúng description đó. Thử tạo mới với cụm tiếng Anh đầu tiên hoặc câu tiếng Nhật trong title cũng trả **201** và công khai ngay. Các trường đi qua cùng policy. Ở v2, mẫu tiếng Anh thiếu cụm lăng mạ tình dục trên và chỉ so khớp `retard`/`retards` trong nhóm từ miệt thị. Mẫu kana yêu cầu ký tự trước `しね` nằm ngoài kana/kanji, nên câu mệnh lệnh tự nhiên có tiền tố `今すぐ` lọt. Đây là một blocker về độ bao phủ, với ba mẫu độc lập. [Migration screening v2](../packages/database/prisma/migrations/20261206120000_ugc_screening_coverage/migration.sql)

## GAP 2 · Báo cáo — đóng

- Người học báo cáo được bộ private qua share token và thẻ qua variant ID kèm token. Báo cáo thẻ public theo variant ID và báo cáo bộ public theo ID vẫn trả 200. Báo cáo lặp trả 200 và dữ liệu của các mục tiêu đã thử được lưu một lần. PostgreSQL có đúng bốn mục tiêu của reporter, thuộc các loại `shared_deck`, `card` và `deck`. Share token gốc không xuất hiện trong các dòng báo cáo.
- Token lạ, UUID thẻ không tồn tại, token sai bộ và thẻ private thiếu token trả 404. ID sai định dạng hoặc lý do không hợp lệ trả 400. Không có phiên trả 401. Origin ngoài danh sách trả 403.

## GAP 3 · Chặn tác giả — đóng

- Chặn qua share token khiến preview và clone trả **403** với cả cookie và bearer. Token của bộ khác cùng tác giả cũng bị chặn. Bộ public của tác giả biến khỏi thư viện và GET theo ID trả 404.
- Preview khi có phiên và danh sách block dùng cùng `authorId`, khớp `moderation_id` lưu trong PostgreSQL và khác UUID tài khoản. Danh sách có `displayName` và `createdAt`. Preview ẩn danh vẫn trả 200 và không đưa ra `authorId`.
- Tài khoản thứ ba không thể xóa block của người chặn. Người chặn bỏ chặn hai lần đều nhận 204. Preview trở lại 200, clone 201 và bộ public theo ID 200. Chặn lại qua ID đưa preview về 403. Báo cáo vẫn chạy khi đã chặn.

## GAP 4 · Xóa tài khoản — đóng ở backend local, còn cổng Apple (P1)

- Xóa tài khoản trả 200. Tài khoản khác nhận 404 cho bộ public, hai share token và clone. Cookie và bearer cũ trả 401. PostgreSQL không còn bộ gốc, report liên quan, profile hay session. Bản sao người khác đã tạo vẫn dùng được và `source_deck_id` về NULL. DB từ chối ghi deck mới dưới owner đã xóa.
- Kiểm thử `TestAppleAuthorizationCodeRevokedOnAccountDeletion` chạy riêng với `-race`, HTTP thật và PostgreSQL. Apple là provider giả lập qua HTTP. Nó xác nhận exchange, lưu grant mã hóa, gọi revoke, trả 503 và giữ tài khoản nếu revoke lỗi, rồi xóa thành công khi retry. Unlink và erasure admin cũng được kiểm tra. [Kiểm thử Apple](../apps/api-go/internal/httpserver/ugctest/apple_revocation_test.go)
- **P1 · Cổng ngoài vẫn mở.** Client iOS ở worktree được chỉ định chỉ gửi `idToken` và `nonce`. Cần iOS chuyển `authorizationCode`, cấu hình Apple OAuth khi triển khai, và xác nhận exchange/revoke với Apple thật. Lần review này giữ cách tính GAP của review trước, ghi nhận cascade local đã đóng và tính cổng Apple ở P1.

## Đối chiếu các P1 cũ và phạm vi thay đổi

| P1 cũ | Kết quả tái kiểm |
| --- | --- |
| Chặn nhầm `死ねない`/ `死ねば` | Đã sửa. Thẻ chứa hai mẫu đều xuất bản được qua HTTP 201. |
| Sync upsert trả 500 | Đã sửa trong worktree. Tạo mới và sửa với mẫu phải chặn trả 422 có mã ổn định. Tạo bị từ chối không sinh dòng DB, sửa bị từ chối giữ title đã công khai. Với deck có trạng thái moderator takedown, sync mới hơn trả 200 cùng snapshot archived/private và link cũ vẫn trả 404. |
| Harness chưa CLOSED | **P1 còn mở.** `pnpm quality status UGC-1` báo `REVIEW_REQUIRED`, `INCOMPLETE`, review `FAIL / CHANGES_REQUESTED`. `closed` là null. `pnpm quality check --base 2be093b3` thoát 1 và báo task chưa CLOSED và các file chưa được task CLOSED bao phủ. Dòng trong ghi chú vòng sửa nói đã close chưa khớp trạng thái tính lại. Khi thêm báo cáo này, harness đưa file docs vào phạm vi UGC-1 và tính fingerprint mới. Status sau commit báo `VALID_RED` với GREEN, Go, frontend và browser E2E `STALE`, dù commit chỉ có tài liệu. Cần xử lý finding, chạy lại các gate stale theo fingerprint cuối, lấy review đạt và close. |
| Apple chưa kiểm chứng production | **P1 còn mở**, như mô tả ở GAP 4. |

- `git diff 2be093b3 HEAD --stat` ở thời điểm bắt đầu có 41 file. `git diff 2be093b3 --stat` trên worktree có 44 file đã track, cộng test screening và migration v2 chưa track theo `git status`.
- Điều kiện “không chạm SYNC” không đúng đối với candidate đã thử. `apps/api-go/internal/flashcarddeck/sync.go` đổi luật cập nhật visibility và khôi phục deck đã bị moderator gỡ. `handler_flashcard_deck.go` đổi `syncUpsertDeckHandler` để trả 422, và `docs/openapi.json` đổi hợp đồng sync PUT. Đây là thay đổi trực tiếp phục vụ fix sync P1, được ghi nhận riêng như sai lệch phạm vi.
- Blob trong candidate gồm `sync.go` `0a016b96`, `handler_flashcard_deck.go` `6d14dc78`, migration v2 `d6e8da0c` và test screening `a3e33847`. Commit review chỉ chứa báo cáo này. Không thêm test repo hay sửa production.

## Kiểm thử

- Bộ probe báo cáo, block và xóa tài khoản đạt **68/68**. Tôi chạy thêm các ca HTTP riêng để kiểm tra rollback từ from-content và sync, snapshot sau takedown, và ba mẫu còn lọt khi sửa một bộ đã đăng.
- Chạy `scripts/quality/with-test-db.sh scripts/quality/verify-go.sh` trên stack PostgreSQL/Redis dùng một lần riêng. Gofmt và vet đạt. Full `go test -count=1 -p 1 -json ./...` đạt **1.941 test, 0 fail, 0 skip**. Full `go test -race -count=1 -p 1 ./...` đạt, gồm `config`, `flashcarddeck`, `flashcardreview`, `httpserver` và `httpserver/ugctest`. Build Linux ARM64 đạt. Exit 0.
- Review này không chạy lại browser E2E hoặc CI từ xa. Đường thu hồi Apple thật và dọn dữ liệu lịch sử của tài khoản xóa trước migration vẫn chưa được xác minh.

```text
VERDICT=CHƯA ĐẠT
P0=1
P1=2
GAP_CLOSED=3/4
```
