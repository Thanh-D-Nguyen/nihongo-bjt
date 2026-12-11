# Kiokoto · Ảnh ngữ pháp trên Production

Task `GRAMIMG-301`. Nhánh `fc-grammar-img`, base `ef72ce06`.

## Khảo sát và triển khai

- Client iOS ở `603ad27` đọc `imageUrl` tùy chọn từ chi tiết ngữ pháp và danh sách ngữ pháp theo cấp. Go trả trường này trên cả `/api/content/grammar`, `/api/content/grammar/{id}` và `/api/levels/{code}/grammar`. API bỏ trường khi ảnh vắng mặt hoặc WebP không hợp lệ. Test HTTP so sánh toàn bộ nội dung cũ và kiểm tra trường mới.
- Ảnh từ vựng và audio đợt AUDIO-1 dùng `asset-ingest`, thư mục staging trên volume OCI và các URL dưới `/api/media/`. Ảnh kanji dùng chung bộ phục vụ WebP, với tên ảnh và đường dẫn có thể truy về mục gốc. Lane này mở rộng `/app/asset-ingest` và dùng lại bộ phục vụ WebP cho `GET` và `HEAD /api/media/grammar-illustrations/{uuid}.webp`. OCI lưu file ở `/srv/kotobawork/data/media/grammar-illustrations`. `WEB_PUBLIC_URL` cung cấp origin HTTPS. Luồng phát hành đi từ CI của push `main` sang Deploy Oracle.
- Notebook Asset Factory đóng gói `results_manifest.json` và `images/<relFile>`. Ingest kiểm tra batch, 2.163 dòng hoàn thành, số QC, ID và đường dẫn duy nhất, thông tin byte/kích thước WebP, rồi giải mã ảnh đủ điều kiện bằng FFmpeg. Bản ghi `FLAGGED_REVIEW` được nêu theo ID. Sidecar provenance ghi batch, giấy phép, SHA-256 của manifest và ánh xạ ảnh đã duyệt. Dry-run mặc định. Apply xuất bản từng file nguyên tử, giữ file giống byte ở lần chạy lại và báo lỗi nếu có file khác byte trùng tên.
- Cột đầu của TSV là `source_key` từ provenance import và cột hai là UUID của hàng grammar active. Tên ảnh hosting dùng UUID. Ingest hỗ trợ source key số hoặc UUID, có thể kèm tiền tố `grammar-`, và từ `GRAMIMG-302` cả dạng ID thật của nhà máy `grammar-n<1–5>-<source key>`. PostgreSQL chỉ được đọc khi tạo TSV. Đối chiếu source key theo mã định danh chính xác.
- Tệp gốc `grammar.json` có 2.163 ID duy nhất. Truy vấn đọc Production trả 2.149 mục active và 2.149 source key trùng tệp gốc. 14 source key vắng trong Production là `5101,5243,5251,5269,5318,5450,5457,5469,5494,5497,5553,5629,5642,5651`. Ingest báo từng ID vắng và chỉ tiếp tục khi tập đó khớp chính xác `-grammar-missing`. Kỳ vọng cũ “xuất bản 2.149 ảnh” giả định mọi ảnh qua QC; manifest thật có 54 ảnh `FLAGGED_REVIEW`, nên kỳ vọng đúng là 2.096 ảnh (xem mục `GRAMIMG-302` bên dưới).

## BLOCKED-DATA

Tìm trên Mac và các ổ gắn kết không thấy bản ZIP hoàn chỉnh. Bốn tài khoản đã đăng nhập gcloud đều nhận HTTP 403 `insufficientPermissions` khi liệt kê [thư mục packages riêng tư](https://drive.google.com/drive/folders/16I40JgJdJ8Xw09xSIgmu4Oz1iMrqZWQC). Cần bản `complete.zip` từ tài khoản có quyền đọc. Dữ liệu fixture chỉ dùng trong test cục bộ.

Khi có ZIP, đặt tên cục bộ là `complete.zip` và stage theo quy trình AUDIO-1.

```bash
ssh kotobawork-prod 'install -d -m 0755 /srv/kotobawork/data/media/staging/grammar-scenes-20261210'
rsync -av --progress --chmod=F644 ./complete.zip kotobawork-prod:/srv/kotobawork/data/media/staging/grammar-scenes-20261210/complete.zip
```

Chạy dry-run trên container của bản phát hành đã xác nhận. Dòng cuối chứa lệnh ingest đầy đủ.

```bash
ssh kotobawork-prod "index=\$(docker exec oci-postgres-1 psql -X -q -v ON_ERROR_STOP=1 -U postgres -d nihongo_bjt -c \"COPY (SELECT coalesce(p.source_key, ''), g.id FROM content.grammar_point g LEFT JOIN content.entity_import_provenance p ON p.entity_id=g.id AND p.entity_type='grammar_point' AND p.source_type='grammar' WHERE g.status='active' ORDER BY g.id) TO STDOUT\") && printf '%s\n' \"\$index\" | docker exec -i oci-api-1 /app/asset-ingest -zip /srv/kotobawork/data/media/staging/grammar-scenes-20261210/complete.zip -target /srv/kotobawork/data/media/grammar-illustrations -grammar-index - -grammar-missing 5101,5243,5251,5269,5318,5450,5457,5469,5494,5497,5553,5629,5642,5651"
```

Đối chiếu dòng `grammar rows=2163`, số `publishable`, và từng ID bị loại. Nếu manifest dùng UUID hoặc quy ước ID khác, đối chiếu với dữ liệu nguồn đã duyệt trước khi cập nhật tập ID cho phép vắng. Khi dry-run đạt các điều kiện này, thêm `-apply` ngay trước dấu nháy kép cuối lệnh. Chạy lại dry-run để kiểm tra `pending=0`. Dòng đếm `entries` bao gồm file provenance, còn `publishable` chỉ đếm ảnh. Sau đó phân trang các cấp J1–J5 với `limit=50`, đếm các UUID có `imageUrl` và lấy ba URL từ ba cấp khác nhau để chạy `curl -fsSI "$url"`. Mỗi ảnh cần HTTP 200 và `Content-Type: image/webp`.

## Ví dụ câu khi nhà máy tạo ảnh hoàn thành

Dùng chung bộ đọc manifest, QC, xác thực WebP và xuất bản file. Thêm định danh batch cùng số hàng đã xác nhận cho `example-scenes-20261210`. Tạo TSV từ provenance của `content.example_sentence` active và ánh xạ bằng UUID. Dùng phân vùng `example-illustrations` trên cùng volume, bộ GET/HEAD hiện tại và `imageUrl` tùy chọn trên DTO câu ví dụ ở dictionary/search theo contract iOS. Sau khi kiểm tra dry-run, xác nhận số ánh xạ và mẫu URL Production trước khi áp dụng quy trình tương tự.

## Kiểm chứng


### Review tiếp quản (2026-12-11, lane salvage)

Đọc lại toàn bộ diff như reviewer độc lập:

- `imageUrl` chỉ được thêm vào 3 DTO (list, detail, level card) với `omitempty`. Các trường cũ không đổi tên hay kiểu. `levelGrammarCard` khớp đúng 5 khóa mà SQL `jsonb_build_object` sinh ra; `pattern` và `meaning_vi` là `NOT NULL` nên giải mã sang `string` không làm `null` thành `""`.
- Dry-run vẫn là mặc định (`-apply` bắt buộc mới ghi). `-grammar-index` và `-vocab-zip` loại trừ nhau; `-grammar-missing` không dùng được khi thiếu `-grammar-index`.
- ID lạ hoặc inactive được in theo từng dòng. **Đã sửa:** khi tập ID vắng không khớp `-grammar-missing`, lỗi trước đây chỉ báo hai con số. Giờ lỗi nêu tên các ID `unreviewed=[…]` và `not-missing=[…]`; test `TestGrammarSceneIngest` khẳng định chuỗi chính xác.
- Idempotent: file trùng byte được bỏ qua (`pending=0` khi chạy lại), file khác byte cùng tên thì lỗi `different media already exists` (đã có test).
- Không nuốt lỗi: lỗi đọc manifest, giải mã, QC lạ, path không an toàn, member ZIP thừa đều trả lỗi.
- Không có helper trùng: `validVocabImagePayload` được đổi tên thành `validHostedWebPPayload` và dùng chung; `hostedImageDirectory`/`hostedImageURL` thay thế logic riêng của vocab, URL vocab giữ nguyên dạng `/api/media/vocab-illustrations/<name>`.

### Full gate (phần Go)

Lệnh: `GOTOOLCHAIN=go1.23.12 scripts/quality/with-test-db.sh bash -c 'pnpm quality green && pnpm quality verify'` (PostgreSQL test thật).

```
PASS       go:./cmd/asset-ingest:TestGrammarSceneIngest
PASS       go:./internal/httpserver:TestPublicGrammarImageContract
=== gofmt / === go vet / === go test (with PostgreSQL integration) + skip audit
RESULT: PASS — 2758 passed, 0 allowed skip(s).
=== ARM64 Linux build
ALL GO GATES PASSED
suite_go: PASS {"discovered":2758,"executed":2758,"passed":2758,"failed":0,"skipped":0}
```

### CI #218 thất bại vì thiếu FFmpeg (task `CI-501`)

- Push `5a4ca3ec` lên `main`, [CI #218](https://github.com/Thanh-D-Nguyen/nihongo-bjt/actions/runs/48811436075) FAILURE nên Deploy Oracle #83 bị skip và Production vẫn chạy image `ef72ce06`.
- Lỗi: `go-checks` fail `TestGrammarSceneIngest` với `cannot decode "images/n5/grammar-1.webp": ffmpeg: exec: "ffmpeg": executable file not found in $PATH`. Bước `RED/GREEN replay` của `lifecycle` chỉ in `GRAMIMG-301 green: go:./cmd/asset-ingest:TestGrammarSceneIngest: FAIL`; cùng nguyên nhân là suy luận (cùng test, cùng runner), log không in thông điệp chi tiết. Runner `ubuntu-latest` không có FFmpeg. Mac có `/opt/homebrew/bin/ffmpeg` nên gate cục bộ 2758/2758 vẫn PASS.
- Tái hiện cục bộ: chạy `go test -run TestGrammarSceneIngest ./cmd/asset-ingest/` với `PATH` không chứa FFmpeg cho đúng lỗi trên (FAIL, không skip). Có FFmpeg thì `ok`.
- Cách sửa: thêm bước `Install FFmpeg` (`sudo apt-get install -y --no-install-recommends ffmpeg` rồi `ffmpeg -version`) vào job `go-checks` trước `verify-go.sh` và vào job `lifecycle` trước `Lifecycle check`/replay. Test không được đổi để skip khi thiếu FFmpeg; gate giải mã thật vẫn fail-closed. Test harness `ci-workflow.test.ts` (“installs FFmpeg before Go tests and RED/GREEN replay”) khóa thứ tự này: VALID_RED trên `ci.yml` cũ, GREEN sau khi sửa.
- Production: `apps/api-go/Dockerfile` runtime `alpine:3.21.3` đã có `apk add ... ffmpeg`, nên `/app/asset-ingest` trong container giải mã được. Không cần sửa Dockerfile. Điều này được xác nhận bằng cách đọc Dockerfile, chưa có test tự động.
- Gate cục bộ CI-501: RED hợp lệ trên `ci.yml` cũ, GREEN sau khi sửa, `suite_harness` 286/286 PASS (0 skip), `go test ./cmd/asset-ingest/` `ok` với FFmpeg cục bộ. Kết quả CI/Deploy trên GitHub sau push được ghi ở mục kế tiếp.

### CI/Deploy sau sửa (commit `95aee667`)

- [CI #219](https://github.com/Thanh-D-Nguyen/nihongo-bjt/actions/runs/48820907467): SUCCESS cả `checks`, `go-checks`, `lifecycle`. Bước `Install FFmpeg` in `ffmpeg version 8.0.1-3ubuntu2` ở cả hai job. `verify-go.sh`: `RESULT: PASS — 2758 passed, 0 allowed skip(s)`. Lifecycle check `CI-501: VERIFIED` PASS; harness self-test PASS; replay `CI-501 red/green` PASS.
- [Deploy Oracle #84](https://github.com/Thanh-D-Nguyen/nihongo-bjt/actions/runs/48822638508): SUCCESS, health `{"checks":{"postgres":"ok","redis":"ok"},"status":"ok","version":"95aee667e485e00c3844c97099efe5a2bf0100ef"}`, `Oracle release ready: 95aee667…`. Deploy GCP #173 skipped (như thường lệ).
- Production sau deploy (curl không xác thực, 2026-12-12 ~01:25 JST):
  - `GET /api/content/grammar?limit=1` → HTTP 200 `application/json`, mảng 50 mục, khóa `category,id,jlptLevel,meaningVi,pattern`, không mục nào có `imageUrl`. Handler bỏ qua `limit` và luôn trả 50 mục; hành vi này có từ `ef72ce06`, không phải regression.
  - `GET /api/levels/J4/grammar` → HTTP 200 `application/json`, mảng 30 mục, khóa `details,id,jlptLevel,meaningVi,pattern`, không mục nào có `imageUrl`.
  - Vắng `imageUrl` là đúng kỳ vọng vì chưa ingest.

### Dry-run thật thất bại vì định dạng ID nhà máy (task `GRAMIMG-302`)

- 2026-12-12 01:24 JST, coordinator chạy lệnh dry-run ở mục BLOCKED-DATA trên Production với `complete.zip` thật đã stage (không ghi gì). Kết quả: `unrecognized grammar item ID "grammar-n2-5248"`, exit 1.
- Đối chiếu của coordinator trên manifest thật:
  - `results_manifest.json`: batch `grammar-scenes-20261210`, total/completed 2163, `passCount` 2109 (`PASS` 1745 + `PASS_RETRY` 364), `flaggedCount` 54.
  - Mọi `itemId` có dạng `grammar-n[1-5]-<số>` (n1 361, n2 555, n3 618, n4 436, n5 193). Số đuôi duy nhất 2163/2163; `relFile` là `grammar/grammar-n<level>-<số>.webp`.
  - Số đuôi chính là `source_key` Production. Đối chiếu index active 2149 hàng: level trong `itemId` khớp `jlpt_level` 2149/2149, mismatch 0. 14 số vắng đúng bằng tập `-grammar-missing`. Trong đó `5101` là `FLAGGED_REVIEW`, 13 số còn lại là `PASS`/`PASS_RETRY`.
- Nguyên nhân: `grammarItemKey` chỉ bỏ tiền tố `grammar-` rồi chấp nhận số hoặc UUID. Phần còn lại `n2-5248` không phải số, nên ingest dừng ở dòng đầu tiên.
- Cách sửa (`apps/api-go/cmd/asset-ingest/grammar.go`): `grammarItemKey` nhận thêm `^grammar-n[1-5]-([0-9]+)$` và trả số đuôi làm source key. Số này phải là số nguyên dương chuẩn: không bằng 0, không có số 0 đứng đầu, không tràn `uint64`. Các dạng cũ (số, UUID, `grammar-<số>`, `grammar-<uuid>`) giữ nguyên. Các dạng `n0`/`n6`/`N2`, thiếu số, thừa đoạn và `grammar-n2-<uuid>` đều bị từ chối. `readGrammarIndex` không đổi: source key trong index phải ở dạng chuẩn (`grammarItemKey(source) == source`). Vì vậy `5248` vẫn hợp lệ, còn `grammar-n2-5248` trong index vẫn bị chặn (có test). Ingest không đối chiếu level trong ID với `jlpt_level`, vì index TSV không có cột level. Coordinator đã đối chiếu thủ công là khớp 2149/2149.
- Test: fixture `TestGrammarSceneIngest` giờ dùng ID thật `grammar-n<level>-<số>` với path `grammar/<id>.webp`. Fixture vẫn giữ ba dạng cũ `2`, UUID và `grammar-4`. Test mới `TestGrammarItemKey` kiểm tra bảng dạng nhận/từ chối và kiểm tra index. RED trên code cũ đúng lỗi thật: `unrecognized grammar item ID "grammar-n2-1"` và `grammarItemKey("grammar-n2-5248") = "", want "5248"`. Sau khi sửa thì GREEN. Gate QC, missing-ID, path và số lượng không đổi.
- Gate cục bộ: `pnpm quality green` PASS 2/2 target. `pnpm quality verify` báo `suite_go` PASS, executed 2759, passed 2759, skipped 0, `ALL GO GATES PASSED` (gồm ARM64 Linux build).
- Kỳ vọng dry-run sau khi sửa: `grammar rows=2163 matched=2149 publishable=2096 flagged=54 missing=14`, rồi `entries=2164 unique=2097 unmatched=67 pending=2097`. `publishable` = 2163 − 54 flagged − 13 pass vắng. `entries`/`unique` tính thêm 1 file provenance. `unmatched` = 54 flagged + 13 pass vắng.

### CI/Deploy/ingest sau `GRAMIMG-302` (commit `b75f1ff0`)

Số liệu dưới đây do coordinator chạy và kiểm độc lập 2026-12-12 02:12–02:37 JST; lane `fc-perf-jank` chỉ chép lại và tự kiểm lại trạng thái hai run bằng `gh run view`.

- [CI #221](https://github.com/Thanh-D-Nguyen/nihongo-bjt/actions/runs/48833715559): SUCCESS, head `b75f1ff0`.
- [Deploy Oracle production #86](https://github.com/Thanh-D-Nguyen/nihongo-bjt/actions/runs/48835272321): SUCCESS, head `b75f1ff0`; image Production là `b75f1ff0`.
- Dry-run trên `complete.zip` thật: `grammar rows=2163 matched=2149 publishable=2096 flagged=54 missing=14`, `entries=2164 unique=2097 unmatched=67 pending=2097` — khớp đúng kỳ vọng ở mục trên.
- Apply: `INGEST_EXIT=0`. Dry-run lại sau apply: `pending=0`.
- API J1–J5 (phân trang): tổng 2149 mục, 2096 mục có `imageUrl` — J1 351/361, J2 532/551, J3 599/614, J4 428/433, J5 186/190.
- 5 ảnh mẫu, mỗi cấp một ảnh: HTTP 200, `Content-Type: image/webp`.

### NOT_VERIFIED

- Ảnh `example-scenes-20261210` chưa được làm.
- Việc FFmpeg có trong container `oci-api-1` chỉ suy ra từ Dockerfile và từ việc apply decode thành công; chưa chạy `ffmpeg -version` trực tiếp trong container Production.
- Hiển thị ảnh trên client iOS/Android thật chưa được owner kiểm.
