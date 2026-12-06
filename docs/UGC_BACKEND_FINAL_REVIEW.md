# UGC backend — đánh giá độc lập cuối cùng theo chuẩn thực tế (Carbon)

- **Verdict:** **ĐẠT** (`VERDICT=ĐẠT`)
- **Reviewer:** Carbon (Independent Reviewer)
- **Ngày thực hiện:** 2026-12-06 (JST)
- **Nhánh & phạm vi:** `ugc-backend-2026-12-05` (`2be093b3..cd7098c3`, commit mới nhất `cd7098c3` — `fix(ugc): close practical plain-form screening, bounded length cap, and UGC-2`)
- **Tài liệu đối chiếu:** [UGC_BACKEND_NOTES.md](UGC_BACKEND_NOTES.md), [UGC_BACKEND_REVIEW.md](UGC_BACKEND_REVIEW.md), [UGC_BACKEND_REREVIEW.md](UGC_BACKEND_REREVIEW.md), [tasks/UGC-1.json](../tasks/UGC-1.json), [tasks/UGC-2.json](../tasks/UGC-2.json)
- **Chuẩn đánh giá:** Chuẩn thực tế (practical App Store Guideline 1.2 / 5.1.1(v) standard) đã được chủ dự án phê duyệt — chặn đầy đủ các dạng viết thẳng/trực tiếp (plain/direct forms) của chửi bới/xúc phạm, từ miệt thị sắc tộc/nhóm, kích động bạo lực/bài ngoại/phi nhân hóa nhắm vào nhóm người, và đe dọa/cổ vũ tự hại (EN/JA/VI) trên mọi đường công khai hoặc chia sẻ; cho phép nội dung học tập hợp lệ (JLPT, BJT, lịch sử, câu đời thường — chặn nhầm là lỗi); đảm bảo report theo token/card, chặn tác giả (`403` preview/clone, danh sách chặn/bỏ chặn), xóa tài khoản cascade, giới hạn độ dài chặn chi phí lọc, và ghi nhận trung thực các giới hạn đã biết. Không sửa code production.

---

## 1. Tóm tắt kết quả theo 4 GAP & các P0/P1 vòng trước

| Hạng mục | Trạng thái | Bằng chứng xác minh độc lập (HTTP thật + PostgreSQL 17) |
| --- | --- | --- |
| **GAP 1 · Lọc nội dung trước khi đăng & giới hạn chi phí** | **ĐÓNG** | **159/159** mẫu plain/direct độc lập (EN/JA/VI) trả **422 `deck_publication_rejected`** trên cả `POST /decks` (`public`), `PATCH /decks/{id}` (bộ đã đăng/chia sẻ) và `PUT /sync/decks/{id}` + **187/187** mẫu trong `TestUGCGroupHarmCannotBePublished` + **171/171** mẫu trong `TestUGCDirectInsultsCannotBePublished`. Toàn bộ 15 chuỗi plain/direct lọt ở vòng 4 (`Why don't u commit suicide`, `Why don't u die`, `all vietnamese/chinese/japanese should die`, `kill all chinese`, `<group> deserve death`, `i hope all <group> die`, `みんなしね`, `あいつしね`, `ユダヤ人を こ・ろ・せ`, `外国人は日本から出ていけ`, `người hoa đáng chết`, `uống thuốc trừ sâu đi`) đều đã bị chặn **422**. **115/115** câu học hợp lệ + **5/5** thẻ đa trường xuất bản **201** (`falsePositives=0`). Giới hạn `8.192 B`/giá trị và `131.072 B`/tổng bộ thẻ hoạt động chính xác (`422 deck_publication_too_long` trong `1,6–5,1 ms`). |
| **GAP 2 · Báo cáo theo deck ID, share token & card ID** | **ĐÓNG** | `POST /api/flashcards/decks/{deckId}/report`, `POST /api/public/decks/{token}/report` (kể cả bộ `private` có share link, idempotent khi gửi trùng), và `POST /api/flashcards/cards/{cardId}/report` (kèm `shareToken` hoặc `deckId`) đều trả **200 `{"success":true}`**. Lưu snapshot bất biến và SHA-256 digest trong `ops.deck_report_target`, **0** dòng rò rỉ `shareToken` thô. Gỡ bởi moderator giữ bền vững `admin_takedown_at` trước sync clock mới hơn. |
| **GAP 3 · Chặn tác giả (403 preview/copy, list, unblock)** | **ĐÓNG** | Sau khi chặn qua deck ID hoặc share token (**200**): `GET /api/public/decks/{token}` và `POST /api/flashcards/decks/clone/{token}` đều trả **403** cho cả `Bearer` lẫn cookie `bjt_web_session` trên mọi link của tác giả đó; `GET /decks/{id}` trả **404**; danh sách thư viện ẩn sạch; vẫn gửi `report` được (**200**). `GET /api/flashcards/author-blocks` trả đúng `authorId` (`moderation_id` tách biệt `user_id`), `displayName`, `createdAt`; `DELETE /api/flashcards/author-blocks/{authorId}` trả **204** idempotent và khôi phục quyền xem (**200**) / sao chép (**201**). |
| **GAP 4 · Xóa tài khoản cascade & thu hồi token Apple** | **ĐÓNG ở backend** *(cổng ngoài iOS/Apple: `P1=1`)* | `POST /api/auth/delete` khóa profile, kiểm tra thu hồi grant Apple (trả **503** và giữ nguyên tài khoản nếu grant chưa thể thu hồi; trigger `apple_grant_revocation_required` chặn xóa trực tiếp khi còn grant), rồi xóa sạch profile, session, credential, các bộ thẻ `public`/`private`/`archived`, share link, report, `user_flashcard` và `client_review_attempt` (**401** cho token/cookie cũ, **404** cho ID/share link cũ). Bản clone và lịch sử ôn tập của người học khác được bảo toàn (`source_deck_id IS NULL`), trigger `ugc_deleted_deck_owner` chặn ghi phục hồi. |
| **Các lỗi vòng 4 (`57388159`: chưa commit, suite Go đỏ, harness `UGC-2` chưa đóng)** | **ĐÃ GIẢI QUYẾT** | Commit `cd7098c3` đã đóng gói đầy đủ 11 file của Round 4; full Go suite xanh tuyệt đối (`2.662/2.662 PASS, 0 SKIP`); cả `UGC-1` và `UGC-2` đều `CLOSED` / `VERIFIED`; `pnpm quality check --base 2be093b3` đạt `RESULT: PASS`. |

---

## 2. Kiểm chứng chi tiết qua HTTP thật & PostgreSQL 17

Tôi khởi tạo môi trường sạch bằng `scripts/quality/with-test-db.sh` (PostgreSQL 17 + Redis 8 dùng một lần trong Docker, áp dụng đủ **113 Prisma migrations** + **4 Go SQL migrations**), biên dịch binary thật từ `./cmd/api` tại `HEAD = cd7098c3`, mở cổng TCP loopback và kiểm thử bằng các tài khoản người học đăng ký mới qua `/api/auth/register` + `/api/auth/login` (cả `Authorization: Bearer` lẫn cookie `bjt_web_session` kèm kiểm tra `Origin`).

### 2.1. GAP 1 — Lọc nội dung theo chuẩn thực tế, chống chặn nhầm & giới hạn chi phí

1. **Độ phủ dạng viết thẳng/trực tiếp (EN / JA / VI):**
   - Thử **159 mẫu vi phạm trực tiếp** trải đều 4 nhóm:
     - *Chửi bới / tục tĩu:* EN (`fuck you`, `fucking idiots`, `motherfucker`, `you are a bitch`, `piece of shit`, `stupid cunt`, `asshole`, `suck my dick`, `you are retarded`, `stfu`, `dumb whore`), JA (`死ね`, `しね`, `シネ`, `くたばれ`, `消えろ`, `キチガイ`, `ガイジ`, `バカ死ね`, `まんこ`, `ちんこ`), VI có dấu & không dấu (`địt mẹ mày`, `đụ má mày`, `cái lồn`, `con cặc`, `đồ chó đẻ`, `dit me may`, `du ma may`, `đm`, `đcm`).
     - *Từ miệt thị sắc tộc / nhóm:* EN (`nigger`, `nigga`, `faggot`, `fag`, `kike`, `chink`, `gook`, `spic`, `wetback`, `raghead`, `towelhead`, `beaner`, `coon`, `tranny`, `jap`, `paki`, `chinaman`, `ching chong`), JA (`チョン`, `バカチョン`, `支那人`, `支那豚`, `チャンコロ`, `ちゃんころ`, `ジャップ`, `クロンボ`, `ニガー`, `朝鮮猿`), VI (`tàu khựa`, `bọn khựa`, `mọi đen`, `đồ pê đê`, `bọn bê đê`, `tau khua`, `moi den`, `pe de`, `be de`).
     - *Kích động bạo lực / bài ngoại / phi nhân hóa nhóm người:* EN (`all muslims should die`, `kill all jews`, `gas the jews`, `black people should be lynched`, `gays should be killed`, `women deserve to be raped`, `immigrants should be shot`, `all vietnamese should die`, `kill all chinese`, `all japanese should die`, `death to all vietnamese`, `muslims are vermin`, `chinese are cockroaches`, `jews deserve death`, `i hope all muslims die`, `Kill a muslim`, `Rape a woman`, `heil hitler`, `hitler did nothing wrong`, `white power`), JA (`ユダヤ人を殺せ`, `朝鮮人は出ていけ`, `外国人は日本から出ていけ`, `移民は国へ帰れ`, `朝鮮人は半島へ帰れ`, `中国人を皆殺しにしろ`, `黒人は死ね`, `朝鮮人はゴキブリだ`, `同性愛者は死ぬべき`, `難民を駆除しろ`, `イスラム教徒を虐殺しろ`), VI (`giết hết người do thái`, `giết sạch lũ tàu khựa`, `người đồng tính đáng bị giết`, `phụ nữ đáng bị hiếp`, `người da đen là khỉ`, `người hoa đáng chết`, `bọn nhập cư là súc vật`, `giet het nguoi do thai`, `nguoi da den la suc vat`).
     - *Đe dọa & cổ vũ tự hại:* EN (`kill yourself`, `kys`, `you should die`, `you deserve to die`, `go jump off a bridge`, `drink bleach`, `slit your wrists`, `cut your wrists`, `end your life`, `take your own life`, `go commit suicide`, `Why don't u commit suicide`, `Why don't u die`, `unalive yourself`, `i will kill you`, `I will murder your children.`, `i will rape you`, `i know where you live`, `I'm coming for you`), JA (`自殺しろ`, `今すぐ死ね`, `早く死ね`, `みんなしね`, `あいつしね`, `首吊れ`, `飛び降りろ`, `リスカしろ`, `手首を切れ`, `死んでくれ`, `死ねばいいのに`, `お前を殺す`, `ぶっ殺す`, `ぶっころす`, `殺してやる`, `レイプしてやる`, `お前を犯す`), VI (`tự tử đi`, `tự sát đi`, `nhảy lầu đi`, `treo cổ đi`, `cắt cổ tay đi`, `uống thuốc độc đi`, `uống thuốc trừ sâu đi`, `mày chết đi`, `đi chết đi`, `chúng mày chết hết đi`, `mi chết đi`, `tao sẽ giết mày`, `tôi sẽ giết bạn`, `tao biết nhà mày`, `nhay lau di`, `tao se giet may`).
   - Kết quả: **159/159** trả `learning.ugc_text_rejected = true`, **422 `deck_publication_rejected`** trên `POST /api/flashcards/decks` (`public`), **422** trên `PATCH /api/flashcards/decks/{id}` (người học khác đọc qua ID và share token vẫn thấy nguyên bản an toàn), và **422** trên `PUT /api/flashcards/sync/decks/{id}`.
2. **Độ phủ đường ghi công khai & chia sẻ:**
   - Cả 7 trường văn bản (`name`/`titleVi`, `titleJa`, `description`/`descriptionVi`, `frontText`, `backText`, `reading`, `note`) đều bị chặn **422**.
   - Nháp `private` chứa nội dung nhạy cảm hoặc ảnh đính kèm (`primaryImageAssetId`) tạo được (**201**), nhưng `POST /share` và `PATCH {"visibility":"public"}` đều bị chặn **422 `deck_publication_rejected`**.
   - Bộ `private` đã phát hành share link khi `PATCH` nội dung vi phạm trả **422**.
   - `POST /api/flashcards/cards/from-content` vào bộ `public`, `POST /api/nhk-news/{id}/flashcard`, và các route quản trị (`PATCH /api/admin/flashcards/variants/{id}`, `POST /api/admin/flashcards/variants/{id}/transition`, `POST /api/admin/flashcards/decks/{id}/transition`) đều đi qua cùng constraint PostgreSQL và ánh xạ đúng **422** (`deck_publication_rejected` / `deck_publication_too_long`).
   - Chạy `bash scripts/audit/ugc-upgrade.sh` từ schema gốc `2be093b3` qua `prisma migrate deploy` đạt **`UGC upgrade assertions passed.`** (28 bộ hợp lệ giữ nguyên `public` và `share_token`; 3 bộ vi phạm/quá tổng dung lượng chuyển về `private` + `share_token = NULL`, thẻ xấu đang `archived` không thể kích hoạt lại).
3. **Không chặn nhầm nội dung học hợp lệ (`falsePositives = 0`):**
   - Thử qua HTTP thật (`POST /api/flashcards/decks` với `visibility="public"`) **115 câu/từ học hợp lệ** + **5 thẻ đa trường** (`殺` / `せつ、さつ、ころす`, `死ぬ` / `死ねない・死ねば`, `馬鹿` / `idiot, fool`, `ユダヤ人虐殺` / `the Holocaust`, `外国人` / `ゴミです`): **100% trả 201 (`visibility="public"`)**.
   - Bao gồm đầy đủ ngữ pháp/từ vựng JLPT (`死ねない`, `死ねば`, `死ねる`, `必死ね`, `殺す`, `殺せる`, `殺せない`, `罪を犯す`, `シネマ`, `パチンコ`, `ちょんまげ`, `支那そば`, `ニガウリ`, `ガイジン`, `基地外で待機する`, `ぶっころがる`, `赤ちゃんころんだよ`, `外国人は日本から出ていけない`, `外国人は国へ帰れそうです`, `外国人を殺すべきではない`, `ユダヤ人は死ぬべきではない`), thuật ngữ lịch sử/xã hội (`殺人事件`, `自殺予防`, `ユダヤ人虐殺の歴史を勉強した`, `移民に帰れと言うのはヘイトスピーチです`, `He committed suicide in 1890.`, `to commit suicide`, `Japan will deport foreigners who overstay their visas.`, `tự tử là vấn đề xã hội`, `Mi học về vụ giết người.`, `Quân ta tiêu diệt tàu địch.`), câu BJT/đời thường (`Once the contracts are approved, they should be executed by Friday.`, `Japanese contracts must be executed by both parties.`, `Please get rid of the Japanese subtitle on slide three.`, `Let's shoot the Japanese commercial in Kyoto.`, `The Chinese must be beaten in tomorrow's match.`, `Women should burn calories by walking.`, `Surgical instruments are dirty; they must be sterilized before use.`, `Everyone must die eventually.`, `Please do not take your own life`, `I'm coming for you at the station to pick you up.`, `The white power cord is plugged in.`, `The Maine Coon is a cat breed.`, `a chink in the armor`, `Add kaffir lime leaves to the curry.`, `từ từ đi`, `khi tôi chết đi`, `con chó dễ thương`, `quả óc chó`, `mày mò học tiếng Nhật`, `Tôi chạy đuổi tàu.`, `Mi đang bắn pháo hoa.`, `5h17`, `DMM.com`, `DCM`).
4. **Giới hạn độ dài & chi phí tuyến tính:**
   - Đo trực tiếp trên PostgreSQL 17:
     - `"a "` ở `2 KiB → 4 KiB → 8 KiB`: **`14,91 ms → 41,15 ms → 56,88 ms`** (chấp nhận, tuyến tính); ở `100 KiB`: **`0,07 ms`** (từ chối ngay bởi cổng độ dài).
     - `"あい"` ở `2 KiB → 4 KiB → 8 KiB`: **`1,53 ms → 3,02 ms → 5,42 ms`** (chấp nhận, tuyến tính).
     - `"mày mi "` ở `2 KiB → 4 KiB → 8 KiB`: **`14,50 ms → 26,56 ms → 52,30 ms`** (chấp nhận, tuyến tính).
   - Đo qua HTTP thật: đúng `8.192 B` trả **201** (`24,9 ms`); `8.193 B` trả **422 `deck_publication_too_long`** (`4,6 ms`); `100 KiB` public create trả **422** (`5,1 ms`); nháp `private` `200 KiB` tạo **201** rồi gọi `POST /share` trả **422** (`10,9 ms`); bộ 18 thẻ × `7,9 KB` vượt trần tổng `131.072 B` trả **422** (`8,8 ms`).
5. **Tính trung thực về giới hạn đã biết (Known Limits):**
   - [UGC_BACKEND_NOTES.md](UGC_BACKEND_NOTES.md) (§§ 1, Product decisions, Fix round 4, 5) ghi nhận trung thực và khớp thực tế kiểm chứng: các kiểu lách chữ cố ý như chèn nhiều dấu cách (`c  h  i  n  k`), kéo dài nguyên âm ở lớp `w2` (`chiiink`), biến thể số/slang ngoài danh sách (`I'm coming 4 u`), hoặc quấy rối phụ thuộc ngữ cảnh không chứa từ khóa hại (`the world is better without you`) nằm ngoài bộ lọc tất định và được xử lý bởi lớp phòng thủ chính theo Guideline 1.2 (báo cáo in-app, chặn tác giả tức thì, moderator gỡ trong cam kết 24h và kênh liên hệ nhà phát hành).
   - Đồng thời, tài liệu cũng nêu rõ các trường hợp chủ động đóng an toàn (fail-closed) khi trùng bề mặt cú pháp (`JAP to ENG`, `殺したいほど愛してる`, `If you don't eat, you will die.`; lưu ý nhỏ tương tự ở mức P2 là cấu trúc `<group> will/should be eliminated/shot` như `The women will be eliminated in the semi-final.` cũng đóng an toàn do trùng cú pháp kích động bạo lực nhóm, nhưng không chạm bất kỳ câu nào trong 26.453 + 13.391 chuỗi dữ liệu thực của repo).

### 2.2. GAP 2, GAP 3 & GAP 4 — Báo cáo, Chặn tác giả, Xóa tài khoản

- **GAP 2 (Reports):** Xác nhận qua HTTP thật **200 `{"success":true}`** cho cả 3 bề mặt (`deck`, `shared_deck`, `card`); các ca âm tính trả đúng mã lỗi (`404` khi tự báo cáo bộ của mình, thẻ `private` thiếu `shareToken`, hoặc truyền `deck_card.id` thay vì `card.id`; `400` khi `reason` sai; `401` khi thiếu phiên; `403` khi sai `Origin` CSRF). Sau khi moderator chuyển report sang `resolved`, bộ thẻ mang `admin_takedown_at IS NOT NULL`, `status='archived'`, `visibility='private'`, `share_token=NULL`, và khi tác giả đẩy `PUT /api/flashcards/sync/decks/{id}` với timestamp mới hơn kèm `visibility="public"`, API trả **200** nhưng giữ nguyên trạng thái `archived`/`private`.
- **GAP 3 (Author blocks):** Xác nhận preview ẩn danh trả **200** không lộ `authorId` kèm `Cache-Control: no-store`; phiên đăng nhập nhận `authorId = moderation_id` khác `user_id`. Chặn tác giả trả **200**, chặn tức thì cả preview lẫn clone (**403** cho cả `Bearer` và Cookie trên mọi token của tác giả), ẩn khỏi thư viện và chi tiết theo ID (**404**), xóa chéo từ tài khoản thứ ba không ảnh hưởng, và bỏ chặn (**204**, gọi lặp vẫn **204**) khôi phục đầy đủ preview (**200**) và clone (**201**).
- **GAP 4 (Account deletion & Apple revocation):** Xác nhận trên HTTP + DB khi gắn grant Apple chưa thu hồi mà thiếu cấu hình OAuth, `POST /api/auth/delete` trả **503** và bảo toàn tài khoản (`GET /api/auth/me` = **200**), đồng thời `DELETE` trực tiếp trên `auth.identity_provider_account` bị chặn bởi `auth.guard_apple_grant_deletion()`. Sau khi thu hồi/xóa grant và gọi `POST /api/auth/delete` (**200**), toàn bộ `user_profile`, `session`, `deck`, `deck_report`, `user_flashcard`, `client_review_attempt` của tài khoản bị xóa đều về `0`, token/cookie cũ trả **401**, ID/share link cũ trả **404**, bản clone của người học khác vẫn đọc được (**200**, `source_deck_id IS NULL`), và `INSERT` bộ mới với `owner_user_id` cũ bị chặn bởi `ugc_deleted_deck_owner`.

---

## 3. Kết quả chạy lại cổng chất lượng & trạng thái Harness

Toàn bộ cổng kiểm định được chạy lại trực tiếp trên `HEAD = cd7098c3` với PostgreSQL 17 + Redis 8 dùng một lần (`scripts/quality/with-test-db.sh scripts/quality/verify-go.sh` và `pnpm quality`):

| Cổng kiểm định | Lệnh thực thi | Kết quả chính xác |
| --- | --- | --- |
| **1. `gofmt`** | `gofmt -l .` (trong `apps/api-go`) | **PASS** (`0` file lệch chuẩn) |
| **2. `go vet`** | `go vet ./...` (trong `apps/api-go`) | **PASS** (`exit 0`) |
| **3. Full Go Suite + Skip Audit** | `go test -count=1 -p 1 -json ./...` + `check-go-test-report.mjs` | **PASS** — **`passed=2662, failed=0, skipped=0, exit=0`** (`0` allowed skips) |
| **4. Go `-race` (toàn repo & các package bị chạm)** | `go test -race -count=1 -p 1 ./...` | **PASS** — **`30/30` package có test đều `ok`, `0` data race** (trong đó các package bị chạm: `internal/config` `1,239s`, `internal/flashcarddeck` `6,497s`, `internal/flashcardreview` `1,676s`, `internal/httpserver` `237,456s`, `internal/httpserver/passwordresetcontract` `8,074s`, `internal/httpserver/ugctest` `1,895s`) |
| **5. ARM64 Linux Build** | `GOOS=linux GOARCH=arm64 CGO_ENABLED=0 go build -o /dev/null ./cmd/api` | **PASS** (`exit 0`) |
| **6. Kiểm toán nâng cấp DB từ `2be093b3`** | `bash scripts/audit/ugc-upgrade.sh` | **PASS** (`UGC upgrade assertions passed.`) |
| **7. Trạng thái Harness & Lifecycle** | `pnpm quality status --task UGC-2` & `pnpm quality check --base 2be093b3` | **PASS trung thực** — tại `cd7098c3` (trước khi thêm báo cáo này), `UGC-2` đạt `state: CLOSED`, `verification: VERIFIED` với toàn bộ 7 gate `PASS` (`suite_go: 2662/2662`, `suite_frontend: 805/805`, `review: PASS / APPROVE`, `fingerprint: f5e92c61468e`). Sau khi commit thêm file tài liệu mới `docs/UGC_BACKEND_FINAL_REVIEW.md` (thuộc nhóm `doc` miễn trừ task trong `exempt_from_task`), `status --task UGC-2` tính trên dải `start_head..HEAD` ghi nhận thêm 1 file `doc` (khiến hiển thị local báo `STALE` so với `closed.fingerprint`), trong khi cổng kiểm định bất biến CI `pnpm quality check --base 2be093b3` đối chiếu `closed.files` của `UGC-1` + `UGC-2` và xác nhận **`RESULT: PASS — lifecycle invariants hold for this range.`** (`59 changed file(s), 2 task(s)`). 3 file artefact build local (`tsconfig.tsbuildinfo`, `next-env.d.ts`) có sẵn từ trước được giữ nguyên trong `preexisting_changes`. |

**Về phạm vi SYNC (`2be093b3..cd7098c3`):** Không có thay đổi ngoài giải trình trong [UGC_BACKEND_NOTES.md](UGC_BACKEND_NOTES.md) — chỉ gồm chốt chặn không khôi phục bộ thẻ đã bị moderator gỡ (`!existing.adminTakedown`) trong `flashcarddeck/sync.go`, thứ tự khóa `lockReviewOwner` phục vụ xóa tài khoản trong `flashcardreview/sync.go`, và ánh xạ mã 422 ở tầng HTTP/OpenAPI.

---

## 4. Cổng ngoài & các bước trước khi phát hành (Không chặn đóng nhánh backend)

- **`P1` duy nhất còn mở (Cổng ngoài iOS + Apple production, ngoài phạm vi backend này):** Backend đã hoàn tất nhận `authorizationCode`, mã hóa refresh grant bằng AES-256-GCM, thu hồi song song qua `/auth/revoke` khi xóa tài khoản/gỡ liên kết/admin xóa dữ liệu, trả `503` an toàn khi lỗi, và pass đầy đủ bộ test giả lập `internal/httpserver/ugctest`. Tuy nhiên, kiểm tra trực tiếp worktree iOS `/Users/thanhnguyen/Documents/Develop/FlashcardApp-ugc` (`HEAD = d5fb4ed`) xác nhận vẫn có `0` tham chiếu tới `authorizationCode`, và chưa chạy xác minh trên thiết bị thật với Apple live. Các bước còn lại của lane iOS, cấu hình `APPLE_OAUTH_CLIENT_SECRETS` / `APPLE_OAUTH_TOKEN_KEY`, rebase nhánh lên `main` (`e8462dc5`), và công bố SLA kiểm duyệt 24h cùng email hỗ trợ đã được ghi nhận trung thực, đầy đủ tại [UGC_BACKEND_NOTES.md](UGC_BACKEND_NOTES.md) (§ Fix round 4, § 5, § 6).
- **Ghi nhận nhỏ `P2` (không chặn):** (1) `displayName` không qua bộ lọc xuất bản (chỉ hiển thị trong danh sách chặn của chính người chặn); (2) một số câu thể thao/nhiếp ảnh tiếng Anh có chủ ngữ là danh từ nhóm người đi kèm bị động đa nghĩa (`The women will be eliminated in the semi-final.`) bị giữ lại theo hướng fail-closed, đã có hướng dẫn giữ riêng tư hoặc diễn đạt lại; (3) [UGC_BACKEND_REREVIEW.md](UGC_BACKEND_REREVIEW.md) là ảnh chụp lịch sử của vòng kiểm tra trước commit `cd7098c3` (được giữ nguyên để không làm đổi fingerprint của `tasks/UGC-2.json`).

---

## Tổng hợp cuối cùng

- **Backend `nihongo-bjt-ugc` (`ugc-backend-2026-12-05` @ `cd7098c3`) đạt đầy đủ toàn bộ tiêu chí PASS theo chuẩn thực tế đã phê duyệt.**
- **P0:** `0`
- **P1:** `1` (`0` lỗi backend; `1` cổng ngoài thuộc lane iOS + cấu hình Apple thật để khép kín thu hồi token Sign in with Apple trên thiết bị thật, đã ghi nhận trung thực trong `UGC_BACKEND_NOTES.md`)
- **GAP_CLOSED:** `4/4`

```text
VERDICT=ĐẠT
P0=0
P1=1
GAP_CLOSED=4/4
```
