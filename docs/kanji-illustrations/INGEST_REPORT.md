# KANJI-INGEST — Báo cáo ngày 2026-12-08

## API cấp độ

`GET /api/levels/{code}/kanji` (`J5`–`J1`, `J1+`) trả thêm `glossVi` từ `content.kanji.meaning_vi`. Nếu cột này là `NULL`, API trả `glossVi: null`. `illustrationUrl` dùng bộ phân giải của API kanji hiện có, ưu tiên `image_path` và bỏ trường này nếu không có URL hợp lệ. Cấu hình hosting dùng `KANJI_ILLUSTRATION_BASE_URL`, sau đó `WEB_PUBLIC_URL`, rồi đường dẫn cùng origin. Các trường `meaningVi`, `components`, `examples`, bộ lọc và phân trang giữ nguyên hợp đồng hiện tại.

## Nguồn ảnh và dry-run

| Batch | WebP local | Đã xác thực và dự kiến nạp | Trạng thái QC / tải |
| --- | ---: | ---: | --- |
| N5 | 79 | 79 | Toàn bộ ảnh local đạt QC |
| N4 | 167 | 164 | 3 ảnh `FAIL` |
| N3 | 366 | 361 | 5 ảnh `FAIL`. Dùng bản local, chưa đối chiếu với ZIP trên Drive |
| N2 | 135 | 0 | Toàn bộ bản local là `PENDING_VISUAL_QC`. Chưa tải ZIP hoàn chỉnh |
| N1 | 0 | 0 | Chưa có bản local hoặc ZIP |
| **Tổng** | **747** | **604** | **8 `FAIL`, 135 chờ QC** |

`BLOCKED=drive-download-n3-n2-n1` — Máy chưa có `rclone` hoặc `gdrive` đã cấu hình, cũng chưa có thư mục Drive đồng bộ. Google Cloud có phiên đăng nhập, nhưng Drive API trả `403 ACCESS_TOKEN_SCOPE_INSUFFICIENT`. Cần quyền đọc Drive cho các thư mục chứa `complete.zip` hoặc bản ZIP local.

## Cách chạy

Script dùng CLI hosting và registry từ [KANJI_HOST_REPORT.md](KANJI_HOST_REPORT.md). Với manifest có `pipeline`, CLI chỉ nhận ảnh `qcStatus: PASS` và đọc file WebP có tên mã Unicode từ thư mục được chỉ định. Điều này cho phép dùng nguyên manifest giữa macOS, Colab và máy hosting, kể cả khi trường `file` chứa đường dẫn tuyệt đối trên máy sinh ảnh. CLI so sánh số byte, chiều rộng và chiều cao với manifest khi có các trường đó, rồi ghi nhận checkpoint, giấy phép, SHA-256 và kích thước trong registry khi apply. Lần apply tiếp theo bỏ qua các file, mục registry và đường dẫn DB đã khớp.

```bash
bash scripts/ingest-kanji-illustrations.sh \
  --source-dir "$HOME/kanji-art/n5" \
  --manifest "$HOME/kanji-art/manifests/n5_results_manifest.json" \
  --target-dir /tmp/kanji-media-preview \
  --no-db --dry-run --json
```

Dry-run thực tế dùng thư mục đích tạm. CLI dự kiến thêm 604 ảnh và cập nhật registry, đồng thời không tạo thư mục đích. Mọi lần chạy trên art gốc trong lane đều dùng `--no-db --dry-run`. Việc cập nhật `content.kanji.image_path` và publishing lên hosting chờ đợt triển khai riêng theo runbook.

## Kiểm thử

- `pnpm quality red` và `pnpm quality green` với PostgreSQL loopback dùng schema chuẩn. Kiểm thử HTTP chạy qua router thật, kiểm tra gloss, URL và phân trang. Kiểm thử CLI xác nhận dùng file đã qua QC từ thư mục staging khi đường dẫn cũ vẫn tồn tại, đồng thời từ chối ảnh lệch số byte hoặc kích thước so với manifest.
- `go run ./cmd/route-contract -root ../.. -check` kiểm tra OpenAPI và route inventory.
- Bộ kiểm thử ingest hiện có kiểm tra apply hai lần trên thư mục và PostgreSQL thử nghiệm. Lần thứ hai không thay đổi file, registry hay hàng DB.
