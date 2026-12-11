# Kiokoto · Lane (c) perf/jank theo tab: báo cáo khảo sát

Lane `fc-perf-jank`, 2026-12-12. Nhánh `fc-perf-jank` từ `main` = `b75f1ff0`.

**Trạng thái: WAITING_FOR_DECISION.** Chưa sửa code app nào. Brief đặt lane trong repo `nihongo-bjt` (`apps/mobile`), nhưng code cho thấy app "Kiokoto" là một repo khác. Cần coordinator/owner chọn đích trước khi sửa.

## Lệch đích: app Kiokoto nằm ở repo FlashcardApp

| Bằng chứng | `nihongo-bjt/apps/mobile` | `FlashcardApp` (`~/Documents/Develop/FlashcardApp`) |
|---|---|---|
| Công nghệ | Flutter (Dart), go_router `StatefulShellRoute` | UIKit/VIPER Swift (`Modules/*`) |
| Tên app hiển thị | `CFBundleDisplayName` = `KotobaWorks` (`apps/mobile/ios/Runner/Info.plist:10`); chuỗi l10n dùng "KotobaWorks" | chuỗi app dùng "Kiokoto" (vd `Modules/Card/CardPresenter.swift`: "This is not a Kiokoto deck link") |
| Hoạt động gần đây | commit cuối chạm `apps/mobile/lib`: 2026-11-25 (`fa2da52b`); commit `c8d4f191` ghi "from now do not update dart" | `origin/main` = `e462cc6` 2026-12-11 "prepare App Store package"; `603ad27` "support grammar and example images" |
| Liên kết lane trước | — | `docs/plans/grammar-images-2026-12-11/REPORT.md` dẫn "Client iOS ở `603ad27`"; commit này chỉ có trong FlashcardApp, không có trong `nihongo-bjt` |
| Tên lane/simulator | — | worktree `orca/workspaces/FlashcardApp/fc-*`; simulator "Kiokoto App Store Lane", "Polish2 Lane", "Session Image Lane" |

Brief cũng dùng từ vựng SwiftUI/SwiftPM (`body`, `ForEach`, `.task`, `.build/`), không khớp Flutter. Lane không sửa code ở repo nào vì hai lý do. Tối ưu `apps/mobile` là tối ưu sai app. Còn brief chỉ cho tự động push trong `nihongo-bjt`, không cho FlashcardApp.

### Quyết định cần coordinator

1. **Làm trên FlashcardApp (khuyến nghị).** Cần tạo worktree/branch mới trong FlashcardApp, theo AGENTS.md/CLAUDE.md của repo đó, và cho phép push hoặc mở PR ở đó.
2. **Làm trên `nihongo-bjt/apps/mobile` (Flutter KotobaWorks).** Chỉ hợp lý nếu app Flutter vẫn còn được phát hành. Cần làm rõ "do not update dart" nghĩa là không nâng Dart SDK hay đóng băng toàn bộ app Flutter.

## Khảo sát read-only FlashcardApp @ `e462cc6` (chưa đo, chưa sửa)

Tab thật lấy từ `Modules/Main/MainPresenter.swift:114-125`: Today, Dictionary, Card, Discover, Setting.

| Tab | View gốc | Nghi phạm (chỉ đọc code) | Bằng chứng |
|---|---|---|---|
| Today | `TodayViewController` / `TodayPresenter` | Mỗi lần `viewWillAppear` gọi `reload()` đồng bộ trên main: `interactor.reloadSnapshot` đọc kho dữ liệu, rồi `life/streak/radar.refresh()` và `StudySnapshotRefresher.scheduleRefresh()` | `Today/TodayViewController.swift:26-29`, `Today/TodayPresenter.swift:328-347,745-748` |
| Today | `TodayLifeCard`, `TodayStreak` | Tạo `DateFormatter` mới mỗi lần gọi; chi phí thật phụ thuộc số lần gọi trong một lần render, chưa đo | `Today/TodayLifeCard.swift:78`, `Today/TodayStreak.swift:39,45` |
| Card | `CardViewController` / `CardPresenter` | Mỗi lần `viewWillAppear` gọi `reload()` (lọc + sort danh sách deck, `localizedStandardCompare` khi sort theo tên) và `loadServerData()` | `Card/Views/CardViewController.swift:81-84`, `Card/CardPresenter.swift:245,367-368,420-425,450-453` |
| Dictionary | `DictionaryViewController` | `tableView.reloadData()` toàn bảng ở 4 chỗ; cần đo khi gõ tìm kiếm | `Dictionary/DictionaryViewController.swift:236,250,317,346` |
| Discover | `DiscoverViewController` | Chưa thấy nghi phạm khi lướt code; cần đọc `viewWillAppear`/`viewDidAppear` và hero views | `Discover/DiscoverViewController.swift:57-63` |
| Setting | `SettingViewController` / `SettingPresenter` | Mỗi lần xuất hiện gọi `refreshCurrentUser()` qua mạng, tự hủy ở `viewWillDisappear`. Đây là refresh chủ đích, ít khả năng gây jank | `Setting/SettingPresenter.swift:199-215` |

Đây mới là danh sách nghi phạm. Chưa có số đo (Instruments Time Profiler/hitches hoặc signpost) nên chưa nghi phạm nào đủ bằng chứng để sửa. Nếu chọn phương án 1, bước tiếp theo là profile build Release trên simulator hoặc máy thật cho Today và Card trước tiên.

## Ghi chú phụ nếu chọn phương án 2 (Flutter)

- Home: `homeDashboardProvider` chờ tuần tự `fetchDecks` → `pending` → `dailyLessonProvider` → `studySummaryProvider` (`apps/mobile/lib/features/home/presentation/home_dashboard_controller.dart:14-39`). Ba nguồn độc lập nên thời gian tới nội dung bằng tổng độ trễ. Chạy song song sẽ rút ngắn thời gian tải. Đây là độ trễ tải, không phải jank khung hình.
- Learn: `ListView(children: …)` dựng sẵn mọi `LessonCard` (`apps/mobile/lib/features/learn/presentation/learn_page.dart:84-136`). Element/layout vẫn lười, nên chỉ đáng sửa nếu số bài học lớn, và cần đo trước.

## Đã làm trong lane

- `docs/plans/grammar-images-2026-12-11/REPORT.md`: ghi CI #221, Deploy Oracle #86 (cả hai SUCCESS @ `b75f1ff0`, đã kiểm lại bằng `gh run view`), số dry-run/apply/API/ảnh mẫu do coordinator xác minh. Bỏ NOT_VERIFIED về ingest.
- Báo cáo này.

## NOT_VERIFIED

- Toàn bộ mục tiêu perf/jank: chưa đo, chưa sửa, chưa có before/after.
- Bảng nghi phạm FlashcardApp chỉ dựa trên đọc code, chưa xác nhận bằng profiler.
- Độ mượt trên máy thật: chờ owner.
