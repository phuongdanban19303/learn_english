---
id: PLAN-002
status: approved
related_spec: "[[SPEC-002-Bright-Cheerful-Clean-UI]]"
related_story: "[[US-002-Bright-Cheerful-Clean-UI]]"
created_at: 2026-12-07 16:22
tags: [plan, ui-redesign]
---

# Plan: PLAN-002 — Triển khai SPEC-002 (Giao diện tone sáng vui tươi, gọn gàng)

> Kiểm tra phạm vi: Khớp 100% `SPEC-002-Bright-Cheerful-Clean-UI` (`status: approved`).

### Danh sách Task nguyên tử (<= 5 phút / task)

- **Task 1 (TDD RED — Viết test kiểm tra hệ thống theme sáng & không sót màu nền tối):**
  - **File tác động:** `tests/unit/lightThemeUi.test.js`
  - **Hành động:** Viết unit test kiểm tra `src/index.css` định nghĩa bảng màu sáng (`--bg-primary`, `--text-main`, `--bg-card`) và kiểm tra các component `Navbar.jsx`, `Unit6Hub.jsx`, `Unit6WorkbookView.jsx`, `AudioTrackCard.jsx`, `AiTutorModal.jsx` không còn dùng màu nền tối cũ (`#070a12`, `#0f172a`, `rgba(15, 23, 42`) làm nền card/panel, đồng thời vẫn giữ `FALLBACK_HERO_IMG`/`FALLBACK_SVG` + `onerror = null` và `speakSingleText`.
  - **Verify:** Chạy `node --test` → Xác nhận **FAIL (RED)** trước khi sửa UI.

- **Task 2 (GREEN — Xây dựng Design System sáng vui tươi trong `src/index.css` & `Navbar.jsx`):**
  - **File tác động:** `src/index.css`, `src/components/Navbar.jsx`, `src/App.css`
  - **Hành động:**
    - Chuyển CSS variables sang nền sáng dịu mắt (trắng + pastel xanh trời/kem ấm), bóng đổ nhẹ, bo tròn gọn, nút `.btn-primary` / `.btn-secondary` và `.badge-b1` sắc nét.
    - Cập nhật `Navbar.jsx` thành thanh Header sáng gọn đẹp: logo gradient xanh trời – xanh ngọc, pill "Unit 6: Problems & Advice" và huy hiệu điểm vàng hổ phách tươi sáng.
  - **Verify:** Chạy `npm run build` để kiểm tra không lỗi CSS/JSX.

- **Task 3 (GREEN — Redesign `AudioTrackCard.jsx` & `AiTutorModal.jsx` sang tone sáng):**
  - **File tác động:** `src/components/AudioTrackCard.jsx`, `src/components/AiTutorModal.jsx`
  - **Hành động:** Chuyển khung Audio Player, thanh progress/scrubber, nút điều khiển, khung transcript song ngữ và cửa sổ chat AI Tutor sang nền trắng/pastel tương phản cao, gọn mắt.
  - **Verify:** Chạy `npm run build`.

- **Task 4 (GREEN — Redesign `Unit6Hub.jsx` sang tone sáng vui tươi, gọn gàng):**
  - **File tác động:** `src/components/Unit6Hub.jsx`
  - **Hành động:** Cập nhật hero banner, nút chuyển đổi `📘 Sách Học Sinh` ↔ `📕 Sách Bài Tập`, 6 tab điều hướng, thẻ từ vựng, thẻ ngữ pháp, bài đọc, bài tập điền từ/trắc nghiệm/nối câu và kết quả chấm điểm sang bảng màu sáng vui tươi; giữ nguyên 100% dữ liệu, hình ảnh, fallback SVG và nút loa 🔊.
  - **Verify:** Chạy `npm run build`.

- **Task 5 (GREEN — Redesign `Unit6WorkbookView.jsx` sang tone sáng vui tươi, gọn gàng):**
  - **File tác động:** `src/components/Unit6WorkbookView.jsx`
  - **Hành động:** Cập nhật banner Workbook (accent cam san hô/hồng đào tươi sáng), thanh chọn trang `p.34 – p.39`, preview trang sách và toàn bộ 26 bài tập sang nền sáng sạch sẽ; giữ nguyên 100% bài tập & Audio WB 06.01–06.05.
  - **Verify:** Chạy `node --test` → **PASS 100%**.

- **Task 6 (REFACTOR & VERIFY — Kiểm tra toàn diện & Pre-Delivery Check):**
  - **File tác động:** `docs/05-Testing/TR-001-UI-Light-And-Cleanup.md`
  - **Hành động:** Chạy `npm test`, `npm run lint`, `npm run build`; rà lại 5 tiêu chí trong `PROJECT_RULES.md` và ghi báo cáo vào `TR-001`.
  - **Verify:** Tất cả test, lint và build đều PASS 100%.
