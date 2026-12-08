---
id: PLAN-003
status: approved
related_spec: "[[SPEC-003-Calm-Eye-Friendly-Theme]]"
related_story: "[[US-003-Calm-Eye-Friendly-Theme]]"
created_at: 2026-12-08 11:12
tags: [plan, ui-redesign, eye-friendly]
---

# Plan: PLAN-003 — Triển khai SPEC-003 (Giao diện tối trầm dịu mắt Soft Dim Slate / Nord)

> Kiểm tra phạm vi: Khớp 100% `SPEC-003-Calm-Eye-Friendly-Theme` (`status: approved`, Phương án B).

### Danh sách Task nguyên tử (<= 5 phút / task)

- **Task 1 (TDD RED — Viết test kiểm tra bảng màu Soft Dim Slate / Nord):**
  - **File tác động:** `tests/unit/calmSlateThemeUi.test.js` (thay thế `tests/unit/lightThemeUi.test.js`)
  - **Hành động:** Viết unit test kiểm tra `src/index.css` định nghĩa `--bg-primary: #1e242b`, `--bg-card: #27303a`, `--text-main: #e5e9f0`, và kiểm tra `Navbar.jsx`, `AudioTrackCard.jsx`, `AiTutorModal.jsx`, `Unit6Hub.jsx`, `Unit6WorkbookView.jsx` không còn nền sáng chói (`#ffffff`, `#f4f8ff`, `#f8fbff` làm bề mặt card) hay màu rực neon (`#0ea5e9`, `#f43f5e`), đồng thời vẫn giữ `FALLBACK_HERO_IMG`/`FALLBACK_SVG` + `onerror = null` và `speechService.speakSingleText`.
  - **Verify:** Chạy `node --test` → Xác nhận **FAIL (RED)** trước khi sửa code.

- **Task 2 (GREEN — Cập nhật Design System CSS & `Navbar.jsx`):**
  - **File tác động:** `src/index.css`, `src/components/Navbar.jsx`
  - **Hành động:** Áp dụng bảng màu Soft Dim Slate / Nord (`#1e242b` nền, `#27303a` card, `#e5e9f0` chữ, điểm nhấn Frost Teal `#4c8fa8` và Warm Sand `#d0a45c`), bóng đổ mềm giúp nổi khối thanh điều hướng.
  - **Verify:** Chạy `npm run build` để kiểm tra không lỗi CSS/JSX.

- **Task 3 (GREEN — Redesign `AudioTrackCard.jsx` & `AiTutorModal.jsx`):**
  - **File tác động:** `src/components/AudioTrackCard.jsx`, `src/components/AiTutorModal.jsx`
  - **Hành động:** Chuyển khung Audio Player, progress bar, các nút tua/phát, transcript song ngữ và cửa sổ chat AI Tutor sang nền Slate dịu `#27303a` / `#2f3a46`, chữ `#e5e9f0` / `#cdd5e0`, accent Frost Teal & Terracotta trầm dịu mắt.
  - **Verify:** Chạy `npm run build`.

- **Task 4 (GREEN — Redesign `Unit6Hub.jsx` & `Unit6WorkbookView.jsx`):**
  - **File tác động:** `src/components/Unit6Hub.jsx`, `src/components/Unit6WorkbookView.jsx`
  - **Hành động:** Chuyển hero banner, Book Switcher, lưới 6 tab điều hướng (giữ grid không tràn ngang), thẻ từ vựng, ảnh Unit 6 (`unit6_p57_skydiving.jpg`, `unit6_p60_shark_dive.jpg`), toàn bộ bài tập SB & 26 bài tập WB p.34–39 sang bảng màu Soft Dim Slate / Nord (trạng thái đúng Sage `#253c34`/`#c8e6d5`, sai Coral-Red `#3f272a`/`#f2cfd1`), bảo toàn 100% logic, fallback ảnh và nút loa 🔊.
  - **Verify:** Chạy `node --test` → **PASS 100%**.

- **Task 5 (REFACTOR & VERIFY — Kiểm tra toàn diện & Pre-Delivery Check):**
  - **File tác động:** `docs/05-Testing/TR-002-Calm-Slate-Theme.md`
  - **Hành động:** Chạy `npm test`, `npm run lint`, `npm run build`; rà lại 5 tiêu chí trong `PROJECT_RULES.md` và ghi báo cáo vào `TR-002`.
  - **Verify:** Tất cả test, lint và build đều PASS 100%, sẵn sàng Checkpoint 3.
