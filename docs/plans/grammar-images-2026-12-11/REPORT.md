# Kiokoto · Ảnh ngữ pháp trên Production

Task `GRAMIMG-301`. Nhánh `fc-grammar-img`, base `ef72ce06`.

## Khảo sát và triển khai

- Client iOS ở `603ad27` đọc `imageUrl` tùy chọn từ chi tiết ngữ pháp và danh sách ngữ pháp theo cấp. Go trả trường này trên cả `/api/content/grammar`, `/api/content/grammar/{id}` và `/api/levels/{code}/grammar`. API bỏ trường khi ảnh vắng mặt hoặc WebP không hợp lệ. Test HTTP so sánh toàn bộ nội dung cũ và kiểm tra trường mới.
- Ảnh từ vựng và audio đợt AUDIO-1 dùng `asset-ingest`, thư mục staging trên volume OCI và các URL dưới `/api/media/`. Ảnh kanji dùng chung bộ phục vụ WebP, với tên ảnh và đường dẫn có thể truy về mục gốc. Lane này mở rộng `/app/asset-ingest` và dùng lại bộ phục vụ WebP cho `GET` và `HEAD /api/media/grammar-illustrations/{uuid}.webp`. OCI lưu file ở `/srv/kotobawork/data/media/grammar-illustrations`. `WEB_PUBLIC_URL` cung cấp origin HTTPS. Luồng phát hành đi từ CI của push `main` sang Deploy Oracle.
- Notebook Asset Factory đóng gói `results_manifest.json` và `images/<relFile>`. Ingest kiểm tra batch, 2.163 dòng hoàn thành, số QC, ID và đường dẫn duy nhất, thông tin byte/kích thước WebP, rồi giải mã ảnh đủ điều kiện bằng FFmpeg. Bản ghi `FLAGGED_REVIEW` được nêu theo ID. Sidecar provenance ghi batch, giấy phép, SHA-256 của manifest và ánh xạ ảnh đã duyệt. Dry-run mặc định. Apply xuất bản từng file nguyên tử, giữ file giống byte ở lần chạy lại và báo lỗi nếu có file khác byte trùng tên.
- Cột đầu của TSV là `source_key` từ provenance import và cột hai là UUID của hàng grammar active. Tên ảnh hosting dùng UUID. Ingest hỗ trợ source key số hoặc UUID, có thể kèm tiền tố `grammar-`. PostgreSQL chỉ được đọc khi tạo TSV. Đối chiếu source key theo mã định danh chính xác.
- Tệp gốc `grammar.json` có 2.163 ID duy nhất. Truy vấn đọc Production trả 2.149 mục active và 2.149 source key trùng tệp gốc. 14 source key vắng trong Production là `5101,5243,5251,5269,5318,5450,5457,5469,5494,5497,5553,5629,5642,5651`. Ingest báo từng ID vắng và chỉ tiếp tục khi tập đó khớp chính xác `-grammar-missing`. Nếu archive dùng những source key này và toàn bộ ảnh qua QC thì dự kiến xuất bản 2.149 ảnh. Số chênh lệch của chính archive còn chờ dry-run.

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

### NOT_VERIFIED

- Chưa ingest ảnh lên Production: chờ coordinator cung cấp `complete.zip` (BLOCKED-DATA ở trên). Do đó chưa có URL ảnh mẫu, mã HTTP ảnh thật hay tỉ lệ mục có `imageUrl` trên Production.
- Số `publishable` thật (dự kiến 2.149 nếu mọi ảnh qua QC) chỉ biết sau dry-run trên archive thật.
- Ảnh `example-scenes-20261210` chưa được làm trong lane này.
- Ingest `complete.zip` (coordinator đã stage) chưa chạy; coordinator tự ingest sau deploy. Lane này không ingest. Do đó chưa có số `publishable`, URL ảnh mẫu hay `HEAD` trả `image/webp` trên Production.
- Việc FFmpeg có trong container `oci-api-1` chỉ suy ra từ Dockerfile; chưa chạy `ffmpeg -version` trong container Production.
