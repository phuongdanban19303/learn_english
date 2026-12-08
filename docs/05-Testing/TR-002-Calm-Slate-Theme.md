---
id: TR-002
status: passed
related_spec: "[[SPEC-003-Calm-Eye-Friendly-Theme]]"
related_plan: "[[PLAN-003-Calm-Eye-Friendly-Theme]]"
created_at: 2026-12-08 11:18
tags: [testing, report, ui-redesign]
---

# Test Report: TR-002 — Giao diện Soft Dim Slate / Nord & Dọn gọn Unit 5 / Case Study

### 1. Kết quả chạy kiểm thử tự động (Sau lần sửa code cuối cùng)
- **`node --test` (`tests/unit/appNavigationAndCleanup.test.js`, `tests/unit/calmSlateThemeUi.test.js`):**
  - Tổng số: **7/7 tests PASS** (`2 suites, 0 fail`).
- **`npm run lint` (`oxlint`):**
  - **0 errors** (157 pre-existing unused-variable warnings across `.gemini/` & `src/`).
- **`npm run build` (`vite build`):**
  - **PASS** (`✓ built in 1.25s`, `1942 modules transformed`, bundle `dist/assets/index-BJcRS_zd.js` `481.97 kB`).

### 2. Checklist tự kiểm tra theo `PROJECT_RULES.md` (5 Quy Tắc)
1. **Audio – Exercise Pairing:** Toàn bộ `AudioTrackCard` ở Student's Book và Workbook (SB 06.01–06.19, WB 06.01–06.05) vẫn gắn đầy đủ bài tập tương tác bên dưới.
2. **Zero Broken Images:** Mọi thẻ `<img>` giữ nguyên `FALLBACK_HERO_IMG` / `FALLBACK_SVG` kèm `onerror = null`; đã thay 2 ảnh minh họa Unit 6 (`unit6_p57_skydiving.jpg` và `unit6_p60_shark_dive.jpg`).
3. **Dual E-Book 100%:** Giữ nguyên 100% nội dung Student's Book pp. 57–66 và Workbook pp. 34–39 kèm Book Switcher.
4. **Modular Architecture:** Giữ nguyên cấu trúc tách riêng `Unit6Hub.jsx`, `Unit6WorkbookView.jsx`, `AudioTrackCard.jsx`, `AiTutorModal.jsx`.
5. **Tương phản Soft Dim Slate / Nord:** Nền `#1e242b`, card nổi khối `#27303a` / `#2f3a46`, chữ `#e5e9f0` / `#cdd5e0`, màu nhấn trầm Frost Teal `#4c8fa8`, Terracotta `#99503b`, Sage `#253c34`/`#a3cfb6`, Coral-Red `#3f272a`/`#e5a3a6`.
