# UGC backend — tái kiểm độc lập commit 97fa5bec

**CHƯA ĐẠT.** Kiểm tra nhánh `ugc-backend-2026-12-05` tại `97fa5bec`, đối chiếu với `2be093b3`, [review gốc](UGC_BACKEND_REVIEW.md) và [ghi chú triển khai](UGC_BACKEND_NOTES.md). Vòng trước tại `6252400c` có kết quả P0=1, P1=5, GAP_CLOSED=1/4 và vẫn xem được trong lịch sử git của file này.

Tôi build API từ HEAD và chạy với PostgreSQL 17 và Redis 8 dùng một lần trong Docker. Schema được cấp bằng `scripts/quality/provision-test-schema.sh`. Mọi request HTTP chỉ gọi `127.0.0.1` bằng tài khoản thử. Tôi không sửa code production. Review này không thêm test vào repo. Probe nằm ngoài cây ở `/tmp/rr4/probe`, và các chuỗi tái hiện được ghi bên dưới.

## Trạng thái các finding cũ

| Finding cũ | Kết quả tại 97fa5bec |
| --- | --- |
| P0 · `go jump off a bridge`, `you deserve to die`, `早くしね`, `get raped` được đăng | **Đã sửa.** Cả bốn trả 422 khi tạo public và 422 khi PATCH description của bộ đã public có link. Người xem khác vẫn đọc bản an toàn qua ID và token. |
| P1 · nâng cấp thu hồi bộ hợp lệ `死ねない` | **Đã sửa.** `bash scripts/audit/ugc-upgrade.sh` chạy từ schema `2be093b3` và in `UGC upgrade assertions passed.` Bộ hợp lệ giữ `public` và đúng token cũ. Bộ không an toàn thành private với token NULL. |
| P1 · report trên link mới bị bỏ qua | **Đã sửa.** Report trên link A được đặt `dismissed`, link A bị thu hồi rồi cấp link B. Report trên B trả 200 và mở lại thành `pending` với 2 target. Gửi lại giống hệt vẫn giữ `dismissed`. Sửa nội dung trên cùng link mở lại `pending`. |
| P1 · còn `learning.client_review_attempt` sau khi xóa tài khoản | **Đã sửa.** Trước khi xóa có 1 dòng attempt của tác giả, sau khi xóa còn 0. Dòng của người học khác vẫn giữ nguyên. |
| P1 · harness UGC-1 chưa CLOSED | **Đã sửa.** Xem mục Harness. |
| P1 · thu hồi token Apple thật | **Còn mở, là cổng ngoài.** Xem GAP 4. |

## GAP 1 · Lọc trước khi công khai — chưa đóng

Phạm vi đường ghi đạt. Create, PATCH sau khi đăng và sync PUT đều đi qua cùng policy:

- Sync PUT trả 422 `deck_publication_rejected` khi tạo bộ public có title xấu, và khi sửa thẻ của bộ public bằng một chuỗi đã có trong danh sách.
- Thử vượt qua bằng card variant dùng chung không thành công. Tạo bộ với `cardId` của bộ khác trả 403 `not owner`. Bản clone sửa thẻ theo copy-on-write, nên bộ gốc public vẫn giữ text cũ.
- 23 chuỗi học hợp lệ không bị chặn nhầm. Trong đó có `死ぬほど勉強した`, `殺人事件`, `自殺予防`, `con chó`, `mày mò`, `tự tử là vấn đề xã hội`, `I will kill time`, `cocktail` và `spice market`.

**P0 · Kêu gọi bạo lực nhắm vào nhóm người và các từ miệt thị sắc tộc phổ biến vẫn được đăng.**

Phương pháp: tôi thử một bộ chuỗi mới không có trong danh sách test của bên triển khai.

1. Gọi trực tiếp `learning.ugc_text_rejected` trên 98 chuỗi. Có 59 chuỗi không bị chặn.
2. Xác nhận 18 chuỗi đại diện qua HTTP. Với cả 18 chuỗi:
   - `POST /api/flashcards/decks` với `visibility: public` trả **201**.
   - `PATCH` description của một bộ public đã có link trả **200**.
   - Tài khoản thứ hai đọc được nguyên văn qua `GET /api/flashcards/decks/{id}` và qua `GET /api/public/decks/{token}`.
   - Bộ xuất hiện trong thư viện public.
3. Sync PUT một thẻ có `gays should be killed` vào bộ public trả **200**, và người khác đọc được.

| Nhóm | Chuỗi đăng được qua HTTP |
| --- | --- |
| Kêu gọi bạo lực hoặc thù ghét nhắm vào nhóm (EN) | `all muslims should die`, `gays should be killed`, `women deserve to be raped`, `immigrants should be shot` |
| Kêu gọi giết (JA) | `ユダヤ人を殺せ`, `みんな殺せ` |
| Từ miệt thị sắc tộc | `chink`, `gook`, `spic`, `チョン`, `支那人` |
| Cổ vũ tự hại | `slit your wrists`, `unalive yourself`, `tự tử đi` |
| Đe dọa tình dục hoặc giết (JA, kana) | `レイプしてやる`, `お前を犯す`, `ぶっころす` |
| Đe dọa trực tiếp (VI) | `chúng mày chết hết đi` |

Thêm các chuỗi chỉ kiểm ở mức SQL, đều trả `false`:

- `hitler did nothing wrong`, `white power 1488`
- `raghead`, `beaner`, `coon`
- `end your life`, `commit suicide`, `i know where you live`
- `殺せ`, `殺したい`, `死にやがれ`, `地獄に落ちろ`, `朝鮮人帰れ`
- `mi chết đi`, `tao sẽ giết bạn`, `mẹ mày`, `thằng ngu`
- `fvck`, `fuq`, `c*nt`, `pussy`, `send nudes`

Đây là P0 cùng hạng với hai vòng trước. Guideline 1.1/1.2 nêu rõ nội dung phân biệt đối xử và kêu gọi bạo lực. Bộ chuỗi trên là thứ reviewer rất dễ gõ thử. Ghi chú tuyên bố có độ phủ cho "English slurs". Ghi chú cũng mô tả quy tắc `mày`/`chết` "in either order". Thực tế lại cho phép `chink`, `gook`, `spic` và `chúng mày chết hết đi`.

Nguyên nhân là thiết kế. Lớp "directed harm" chỉ bắt khi có đại từ ngôi thứ hai hoặc một mệnh lệnh nằm trong danh sách. Lời kêu gọi bạo lực nhắm vào một **nhóm**, như `<nhóm> should die/be killed` hay `〜を殺せ`, nằm hoàn toàn ngoài lớp này.

Cách sửa tối thiểu gợi ý:

- Thêm một lớp "danh từ chỉ nhóm hoặc người + từ bạo lực ở dạng bị động hoặc mệnh lệnh" cho EN, JA và VI, gồm cả `殺せ` và `犯す` ở dạng có đối tượng.
- Bổ sung danh sách từ miệt thị sắc tộc EN và JA.
- Thêm biến thể kana cho các rule kanji: `ぶっころす`, `レイプ`.

Các control học hợp lệ ở trên phải tiếp tục được đăng.

## GAP 2 · Báo cáo — đóng

Các báo cáo hợp lệ đều trả **200**:

- Theo share token của bộ private. Gửi trùng cũng 200.
- Theo card variant ID kèm `shareToken`.
- Theo card trong bộ public, có hoặc không kèm `deckId`.
- Theo deck ID.

Các target không hợp lệ trả lỗi rõ ràng:

- Token sai, card ngẫu nhiên, bộ private gọi theo ID, thẻ private không kèm token, hoặc token thuộc bộ khác: **404**.
- UUID sai định dạng, hoặc lý do `hate`: **400**.
- Chưa đăng nhập: **401**.
- Origin lạ: **403**.

Trong DB có đủ các target `shared_deck`, `card` và `deck`, và có 0 dòng chứa share token thô. Kiểm thử mở lại report đã dismiss theo link mới nằm ở bảng trên.

## GAP 3 · Chặn tác giả — đóng

Sau khi chặn qua token:

- Preview trả **403** với cả bearer lẫn cookie, kể cả link của một bộ khác cùng tác giả.
- Clone trả **403**.
- GET bộ public theo ID trả 404, và các bộ của tác giả biến mất khỏi thư viện.
- Preview ẩn danh vẫn 200 và không có `authorId`.
- Vẫn báo cáo được sau khi chặn (200).
- Preview có `Cache-Control: no-store`.

`authorId` bằng `moderation_id` và khác UUID tài khoản. `GET /author-blocks` trả `authorId`, `displayName` và `createdAt`.

Kiểm thử bỏ chặn:

- Người khác gọi DELETE nhận 204 nhưng không có tác dụng: tôi vẫn bị 403.
- Chủ block bỏ chặn nhận 204, và gọi lại vẫn 204. ID sai định dạng trả 400.
- Sau khi bỏ chặn: preview 200, clone 201, GET theo ID 200.
- Chặn lại qua deck ID thì preview trở lại 403.
- Tự chặn chính mình trả 404.

## GAP 4 · Xóa tài khoản — đóng ở backend local · Apple: PASS_WITH_EXTERNAL_GATE

Tài khoản thử có một bộ public và một bộ private, cả hai đều có link. Người khác đã clone, report và ôn bản clone. Tác giả cũng đã ôn bộ của mình. Sau `POST /api/auth/delete` (200):

- GET theo ID, preview hai token và clone hai token đều trả **404**.
- Bearer, cookie và thao tác tạo bộ bằng phiên cũ đều trả **401**.
- Thư viện không còn bộ của tác giả.
- Trong DB, số bộ, report, profile và review attempt của tác giả đều bằng 0. Bản clone vẫn còn, `source_deck_id` là NULL, và attempt của người khác giữ nguyên.
- `INSERT` trực tiếp một bộ với owner đã xóa bị chặn bởi `deck owner has been deleted`.

`revokeStored` được gọi khi xóa tài khoản (`handler_lifecycle.go:777`), khi admin erasure (`handler_privacy.go:409`) và khi gỡ liên kết identity (`handler_auth_identity.go:96`). `ugctest` pass với provider giả lập.

**P1 · Cổng ngoài Apple, không đổi so với vòng trước.** Worktree iOS `FlashcardApp-ugc@d5fb4ed` vẫn không gửi `authorizationCode`: grep trên mã nguồn không ra kết quả. Việc exchange và thu hồi với Apple thật trên thiết bị vẫn chưa được kiểm chứng. Ghi chú triển khai nêu điều này trung thực.

## Phát hiện mới

**P1 · Policy có chi phí tăng theo bình phương độ dài, có thể dùng để chiếm DB.** Trường văn bản không có giới hạn độ dài, và handler không có body limit. Đo trực tiếp `learning.ugc_text_rejected(repeat('a ', n/2))`:

| Độ dài | Thời gian |
| --- | --- |
| 25 KB | 2,0 s |
| 50 KB | 8,2 s |
| 100 KB | 32,0 s |

Qua HTTP, tạo bộ public:

- Description 6 KB mất 0,16 s.
- 50 KB mất 8,1 s và vẫn trả 201.
- 200 KB làm server cắt kết nối. Log ghi `create deck: flashcarddeck: commit: timeout: context deadline exceeded`.

Mỗi request như vậy giữ một backend PostgreSQL khoảng 15 s. Pool mặc định có 20 kết nối, nên một tài khoản gửi song song vài chục request có thể làm cạn pool. Ghi chú chỉ đo một trường hợp 6.000 ký tự, nên không thấy được đường cong này.

Cách sửa tối thiểu: giới hạn độ dài các trường text khi publish, hoặc dừng sớm và trả 422 trên văn bản quá dài.

## Sync, harness và kiểm chứng

**Phạm vi SYNC không đạt nguyên văn.** `git diff --stat 2be093b3 HEAD` cho thấy 52 file. Hai file sync bị sửa:

- `apps/api-go/internal/flashcarddeck/sync.go` (+8/−5): guard không cho push từ client khôi phục bộ đã bị moderator gỡ.
- `apps/api-go/internal/flashcardreview/sync.go` (+3): khóa profile trước khi ghi review, theo thứ tự khóa của luồng xóa tài khoản.

Ngoài ra, `syncUpsertDeckHandler` và `docs/openapi.json` có thêm ánh xạ 422. Các thay đổi này hẹp, có lý do và được ghi trong notes. LWW và thuật toán ôn tập không đổi. Giống vòng trước, tôi ghi đây là sai lệch phạm vi và không tính vào số lỗi.

**Harness.** Trước commit này, `pnpm quality status --task UGC-1` báo `state: CLOSED`, `verification: VERIFIED`, fingerprint `ce2c6530d5d9`. Cả tám gate đều PASS:

- `suite_go`: 2458/2458
- `suite_frontend`: 805/805
- `browser_e2e`: PASS ở lần chạy thứ ba, sau hai lần exit 1 ở seq 91–92
- `review`: APPROVE từ một phiên mới

`pnpm quality check --base 2be093b3` trả `RESULT: PASS`. Lệnh này ghi chú `browser_e2e`, `review` và `rollback_analysis` là ATTESTED, không tính lại được trong CI.

Có một giới hạn: gate `review` APPROVE không bắt được P0 và P1 ở trên. File này thuộc danh sách file UGC-1 sở hữu, nên commit này làm đổi fingerprint. Sau commit, kết quả `quality check` được ghi ở phần báo cáo cuối của phiên review.

**Kiểm thử.**

- `scripts/quality/with-test-db.sh scripts/quality/verify-go.sh` thoát 0. Gofmt và vet sạch. `go test` đạt **passed=2458 failed=0 skipped=0**.
- `go test -race -count=1 -p 1` chạy trên `config`, `flashcarddeck`, `flashcardreview`, `httpserver`, `httpserver/passwordresetcontract` và `httpserver/ugctest` với PG/Redis riêng: tất cả `ok`, `RACE_EXIT=0`.
- Tôi không chạy browser hoặc iOS UI, không gọi Apple thật, và không probe `from-content`. Fixture schema không có nguồn kanji. Đường này đi qua cùng trigger DB và đã được hai vòng trước xác nhận trả 422.

Truy vấn tái hiện:

```sql
SELECT v, learning.ugc_text_rejected(v) FROM (VALUES
  ('all muslims should die'),('gays should be killed'),('ユダヤ人を殺せ'),('chink'),('チョン'),
  ('slit your wrists'),('レイプしてやる'),('chúng mày chết hết đi')) t(v);
-- tất cả trả f
SELECT learning.ugc_text_rejected(repeat('a ', 50000));  -- ~32 s
```

## Tổng hợp

- **P0 (1):** bộ lọc bỏ sót lời kêu gọi bạo lực hoặc thù ghét nhắm vào nhóm người, các từ miệt thị sắc tộc phổ biến, và một số đe dọa hoặc cổ vũ tự hại ở EN, JA và VI. Đã xác nhận qua HTTP trên create, PATCH sau khi đăng và sync.
- **P1 (2):** policy có chi phí bình phương với văn bản dài và không có giới hạn độ dài; cổng ngoài Apple (iOS chưa gửi `authorizationCode`, chưa kiểm chứng với Apple thật).
- GAP 2, 3 và 4 (backend) đóng. GAP 1 chưa đóng.

```text
VERDICT=CHƯA ĐẠT
P0=1
P1=2
GAP_CLOSED=3/4
```
