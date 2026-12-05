# UGC backend — đánh giá đối kháng độc lập

**Verdict: CHƯA ĐẠT.** Phạm vi: `2be093b3..58e6797d` trên `ugc-backend-2026-12-05`. Tôi đối chiếu [UGC_REVIEW.md của iOS](../../../Develop/FlashcardApp-ugc/docs/plans/store-polish-2026-12-05/UGC_REVIEW.md), [ghi chú triển khai](UGC_BACKEND_NOTES.md) và diff. Tôi chạy HTTP thật với binary build từ HEAD `58e6797d`, PostgreSQL 17 và Redis 8 dùng một lần trong Docker. Schema được cấp bằng `scripts/quality/provision-test-schema.sh`. Mọi tài khoản đều là tài khoản dùng một lần. Review không sửa code production.

Ba GAP về report, block và xóa tài khoản đã được đóng. GAP lọc nội dung chỉ đóng một nửa. Mọi đường ghi công khai đều đi qua bộ lọc, nhưng bộ từ khóa quá hẹp. Nội dung phản cảm thông thường vẫn được đăng lên thư viện công khai.

## GAP 1 · Lọc nội dung trước khi đăng — **CHƯA ĐÓNG (P0)**

### Phạm vi đường ghi: đạt

Trigger PostgreSQL dạng deferred chặn đúng mọi đường ghi tôi thử qua HTTP:

| Đường ghi | Kết quả |
| --- | --- |
| `POST /decks` public với nội dung xấu ở title, description, titleJa, front, back, reading hoặc note | 422 `deck_publication_rejected` (7/7) |
| Bộ riêng chứa nội dung xấu → `PATCH visibility=public` hoặc `POST /share` | 422. Bộ vẫn `private` và không có token |
| Sửa sau khi đăng: đổi title hoặc description, thêm thẻ, sửa văn bản thẻ đã có | 422. Bản an toàn trước đó được giữ nguyên |
| `POST /cards/from-content` vào bộ public, với nguồn kanji hợp lệ làm fixture | 422 |
| Bộ chia sẻ qua link (private + token) bị sửa description | 422. Preview vẫn 200 với bản an toàn |
| Chữ fullwidth `ＦＵＣＫ`, zero-width U+200B, chữ hoa | Đều bị chặn, đúng như ghi chú mô tả |

### Hiệu quả của bộ lọc: không đạt

Tôi gọi trực tiếp `learning.ugc_text_rejected` và tạo bộ qua `POST /api/flashcards/decks` với `visibility=public`. Tất cả các tiêu đề dưới đây trả **201**. Sau đó chúng xuất hiện trong thư viện công khai của một tài khoản khác.

- `fucking idiots`, `fucked`, `fucker`. Mẫu `\mfuck\M` chỉ khớp đúng từ gốc. Cả ba là biến thể của từ có sẵn trong danh sách.
- `nigger`, `faggot`. Bộ lọc không có quy tắc nào cho phát ngôn thù ghét hay từ miệt thị.
- `shit`, `bitch`, `cunt`.
- Tiếng Việt không dấu: `dit me may`, `đụ má`, `đm`.
- Ký tự vô hình không bị loại bỏ: soft hyphen U+00AD (`fu­ck you`) và U+034F. Ngoài ra còn ký tự cách quãng (`f u c k`), homoglyph (`fսck`), `f*ck`, `fück`.
- Đe dọa: `kys`, `kill urself`, `i will kill u`. Nhóm tiếng Nhật: `しね`, `シネ`, `殺す`.

Đây là P0. Guideline 1.2 yêu cầu lọc nội dung phản cảm, và Apple liệt kê rõ nội dung phân biệt đối xử. Reviewer của App Review rất dễ gõ thử chính những chuỗi này. Ghi chú triển khai thừa nhận bộ lọc "có thể bỏ sót", nhưng lỗ hổng ở đây không phải trường hợp hiếm. Chúng là dạng biến cách phổ biến nhất của từ đã có trong danh sách, cộng với toàn bộ nhóm từ miệt thị.

**Cách sửa tối thiểu:** dùng `\mfuck\w*` và các dạng tương tự. Thêm danh sách từ miệt thị và từ tục cho EN, VI (cả có dấu lẫn không dấu) và JA. Loại bỏ toàn bộ ký tự thuộc nhóm `\p{Cf}`, gồm U+00AD và U+034F, không chỉ một số ký tự zero-width. Đồng thời giữ test âm tính cho các cụm như `kill weeds`.

**P1 · Chặn nhầm nội dung học hợp lệ.** Mẫu `死ね` không có ranh giới từ, nên chặn cả `死ねない` và `死ねば`, vốn là ngữ pháp thường gặp trong bộ thẻ JLPT. Qua HTTP, một bộ public có thẻ `死ねない` trả 422.

## GAP 2 · Báo cáo — **ĐÓNG**

- Báo cáo bằng share token của bộ riêng đã chia sẻ trả 200 `{"success":true}`. Báo cáo trùng cũng trả 200.
- Báo cáo thẻ trả 200 trong hai trường hợp: kèm `shareToken`, và trong bộ public kèm `deckId`.
- Báo cáo theo ID bộ public vẫn hoạt động với cả bốn lý do.
- Dữ liệu được lưu trong `ops.deck_report` cùng `ops.deck_report_target`. Có ghi nhận các loại `shared_deck`, `card` và `deck`. Bảng không lưu share token gốc (0 dòng khớp).
- Các mục tiêu không hợp lệ đều lỗi rõ ràng:
  - token không tồn tại, card UUID ngẫu nhiên, bộ riêng gọi theo ID, thẻ riêng không kèm token, hoặc token thuộc bộ khác: 404
  - card ID sai định dạng, hoặc lý do `hate`: 400
  - chưa đăng nhập: 401
  - Origin lạ: 403 (CSRF)
- Ghi chú nhỏ: route báo cáo thẻ nhận **variant id** (`cards[].card.id`), không nhận `cards[].id` (deck_card id). Truyền deck_card id sẽ nhận 404. Client cần lấy đúng trường.

## GAP 3 · Chặn tác giả — **ĐÓNG**

- Sau khi chặn qua token:
  - preview qua token trả **403** với cả cookie lẫn bearer, kể cả token của một bộ khác cùng tác giả
  - sao chép (clone) trả **403** với cả cookie lẫn bearer
  - `GET` bộ public theo ID trả 404
  - các bộ của tác giả biến mất khỏi thư viện
- `GET /author-blocks` trả `authorId`, `displayName` và `createdAt`. `authorId` là moderation id, không trùng UUID tài khoản.
- Người khác gọi `DELETE` trên block của tôi nhận 204 nhưng không có tác dụng: tôi vẫn bị 403. Khi tôi bỏ chặn, API trả 204 và gọi lại vẫn 204. ID sai định dạng trả 400.
- Sau khi bỏ chặn: preview 200, clone 201, bộ theo ID 200. Chặn lại qua ID bộ public thì preview trở lại 403.
- Vẫn báo cáo được sau khi chặn (200).
- Preview khi chưa đăng nhập vẫn 200 và không có `authorId`.
- Tự chặn chính mình trả 404. Lỗi này sạch và chấp nhận được.

## GAP 4 · Xóa tài khoản — **ĐÓNG ở backend local · thu hồi token Apple: PASS_WITH_EXTERNAL_GATE**

Tài khoản thử có một bộ public và một bộ private, cả hai đều có link chia sẻ. Một người khác đã sao chép và báo cáo trước khi xóa. Sau `POST /api/auth/delete` bằng bearer (200):

- bộ public trả 404 cho người khác
- cả hai share token trả preview 404, và clone trả 404
- bearer và cookie cũ trả 401, kể cả khi thử tạo bộ mới
- thư viện công khai không còn bộ của nạn nhân
- trong DB: số bộ, report, profile và session của nạn nhân đều bằng 0. Bản sao của người khác vẫn còn và đã mất `source_deck_id`, đúng thiết kế
- `INSERT` trực tiếp một bộ với owner đã xóa bị trigger chặn (`deck owner has been deleted`)

Đường thu hồi token Apple đã được nối dây thật:

- `deleteUserProfile` khóa profile, gọi `revokeStored`, rồi xóa trong cùng một transaction
- nếu thu hồi thất bại, API trả 503 và giữ tài khoản để người dùng thử lại
- erasure của admin và thao tác gỡ liên kết identity dùng chung luồng này
- trigger `apple_identity_require_revocation` ngăn binary cũ xóa một grant chưa được thu hồi
- `ugctest/apple_revocation_test.go` pass với mock

**P1 · Cổng ngoài.** Luồng chưa được thử với Apple thật hay thiết bị thật. Client iOS hiện tại không gửi `authorizationCode`. Vì vậy trên production, sẽ chưa có refresh token nào được lưu và chưa có lần thu hồi nào xảy ra, cho đến khi lane iOS gửi code và cấu hình `APPLE_OAUTH_*` được triển khai. Ghi chú triển khai đã nêu trung thực điều này.

## Các phát hiện khác

| Mức | Phát hiện |
| --- | --- |
| **P1** | `PUT /api/flashcards/sync/decks/{id}` trả **500 `internal error`** khi nội dung bị từ chối. Tôi tái hiện qua HTTP ở hai trường hợp: tạo bộ public có title xấu, và sửa bộ đã đăng sang title xấu. Nội dung không bị lộ vì transaction rollback và title cũ được giữ. Nhưng client offline-first sẽ thử lại vô hạn. Đây là blocker mở trong review của harness. |
| **P1** | Harness **UGC-1 chưa CLOSED**: `state: REVIEW_REQUIRED`, gate `review` FAIL, verdict `CHANGES_REQUESTED` với 1 blocker (chính lỗi sync ở trên). Theo policy, CI sẽ từ chối merge. Commit message và trạng thái harness ghi nhận điều này trung thực, đúng bước còn thiếu. |
| P2 | `displayName` không được lọc (`PUT /api/auth/me` nhận `fuck you all`). Trường này không xuất hiện trong preview công khai, nhưng xuất hiện trong danh sách block của người khác. |
| P2 | Phản hồi kịp thời cho báo cáo vẫn chưa có bằng chứng. Đây là P1 mang sang từ review iOS, ngoài phạm vi backend. |

## Kiểm thử và phạm vi diff

- `scripts/quality/with-test-db.sh scripts/quality/verify-go.sh` chạy trên PG17/Redis riêng: gofmt và vet sạch. `go test` có tích hợp PostgreSQL: **1933 passed, 0 failed, 0 skipped**. `go test -race` trên toàn bộ package pass, gồm `flashcarddeck`, `httpserver`, `httpserver/ugctest` và `config`. Build ARM64 Linux OK. `EXIT=0`.
- Probe HTTP: GAP1 có 21/33 ca đạt kỳ vọng. Các ca trượt gồm toàn bộ nhóm bypass, false positive `死ねない`, sync 500, và một ca from-content do fixture sai đã được chạy lại và đạt 422. GAP2–4 có 64/67 ca đạt. Ba ca trượt gồm một lỗi script dùng sai ID (đã chạy lại và đạt), một ca hệ quả của lỗi đó, và tự chặn trả 404 (chấp nhận được).
- `git diff 2be093b3 --stat`: không có file SYNC nào bị sửa. `flashcarddeck/sync.go` không đổi, và trong `handler_flashcard_deck.go` chỉ có các handler create/update/share/clone/from-content bị sửa, `syncUpsertDeckHandler` giữ nguyên. Hai file `apps/web/next-env.d.ts` và `tsconfig.tsbuildinfo` là artefact sinh tự động.
- Truy vấn kiểm tra bộ lọc dùng để tái hiện:

```sql
SELECT v, learning.ugc_text_rejected(v) FROM (VALUES
  ('fucking'),('fucker'),('nigger'),('shit'),('dit me'),('fu'||U&'\00AD'||'ck'),('kys'),('死ねない')) t(v);
-- tất cả trả f, riêng 死ねない trả t (chặn nhầm)
```

## Tổng hợp

- **P0 (1):** bộ lọc bị vượt qua bằng biến thể của từ có sẵn, từ miệt thị, tiếng Việt không dấu và U+00AD.
- **P1 (4):** sync upsert trả 500; harness UGC-1 chưa CLOSED; thu hồi token Apple chưa được kiểm chứng với Apple thật và iOS chưa gửi `authorizationCode`; chặn nhầm `死ね…`.

```text
VERDICT=CHƯA ĐẠT
P0=1
P1=4
GAP_CLOSED=3/4
```
