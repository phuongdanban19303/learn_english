---
id: SPEC-003
status: approved
related_story: "[[US-003-Calm-Eye-Friendly-Theme]]"
created_at: 2026-12-08 11:10
tags: [spec, technical, ui-redesign, eye-friendly]
---

# Feature Specification: SPEC-003 — Giao diện tối trầm dịu mắt (Soft Dim Slate / Nord) & nổi bật nội dung chính

### 1. Mục tiêu kỹ thuật (Technical Goal)
- Thay thế giao diện nền sáng trắng gắt và màu rực hiện tại (`#f4f8ff`, `#ffffff`, `#0ea5e9`, `#f43f5e`) bằng hệ thống theme **Tối trầm dịu mắt (Soft Dim Slate / Nord)** theo lựa chọn **Phương án B** của người dùng: chống đen gắt, triệt tiêu chói sáng, đồng thời tạo phân cấp nổi khối rõ nét giúp nội dung học chính (bài đọc, câu hỏi, trình phát audio) nổi bật tự nhiên.

### 2. Hợp đồng thiết kế & File tác động (Design Contract — Phương án B)
- **Bảng màu Soft Dim Slate / Nord:**
  - **Nền tổng thể (`--bg-primary`):** `#1e242b` (xám xanh trầm, chống đen gắt `#070a12` và chống chói trắng).
  - **Thẻ nội dung chính (`--bg-card`):** `#27303a` với viền `#3a4654` và đổ bóng mềm `0 10px 28px -8px rgba(10, 14, 20, 0.45)`, giúp vùng bài học/bài tập nổi bật rõ trên nền `#1e242b`.
  - **Khung câu hỏi / vùng phụ bên trong card (`--bg-soft`):** `#2f3a46` với viền `#425060`.
  - **Nút lựa chọn chưa chọn:** `#33404e` với viền `#48586a`.
  - **Hệ chữ (Typography):**
    - Chính (`--text-main`): `#e5e9f0` (kem xám dịu, không trắng gắt)
    - Nội dung phụ (`--text-body`): `#cdd5e0`
    - Mờ/chú thích (`--text-muted`): `#94a3b8`
  - **Bảng màu nhấn trầm tính (Muted Calm Accents):**
    - Chính / Student's Book: Calm Frost Teal `#4c8fa8` (nền active `#2d5868`, viền `#6ba6b8`, chữ `#eef4f7`).
    - Sách Bài Tập (Workbook): Muted Terracotta Rose `#b86b5e` (nền active `#593632`, viền `#c98578`, chữ `#f6e8e5`).
    - Trạng thái Đúng / Hoàn thành: Muted Sage `#68a381` (nền `#253c34`, viền `#4c7f65`, chữ `#c8e6d5`).
    - Trạng thái Sai / Lỗi: Muted Coral-Red `#c26a6d` (nền `#3f272a`, viền `#8f4c50`, chữ `#f2cfd1`).
    - Điểm XP / Gợi ý: Muted Warm Sand `#d0a45c` (nền `#3b3324`, viền `#8c6d3b`, chữ `#f3dfb8`).
- **Các file sẽ cập nhật (sau khi Plan được duyệt ở Checkpoint 2):**
  - `src/index.css` (Design tokens Soft Dim Slate / Nord + `.glass-panel` nổi khối dịu mắt)
  - `src/components/Navbar.jsx`
  - `src/components/AudioTrackCard.jsx`
  - `src/components/AiTutorModal.jsx`
  - `src/components/Unit6Hub.jsx`
  - `src/components/Unit6WorkbookView.jsx`
  - `tests/unit/calmSlateThemeUi.test.js` (thay thế `tests/unit/lightThemeUi.test.js` để kiểm tra bảng màu Soft Dim Slate / Nord)

### 3. Ràng buộc & Edge Cases
- Không dùng nền đen gắt `#070a12`, không dùng nền card trắng chói `#ffffff` / `#f4f8ff` / `#f8fbff`, và không dùng màu nhấn neon rực (`#0ea5e9`, `#f43f5e`).
- Mọi nút lựa chọn, thẻ từ vựng, lời thoại Audio, hộp giải thích đúng/sai phải đảm bảo tương phản chữ rõ ràng (WCAG AA+) trên nền `#27303a` / `#2f3a46` / `#33404e` — không bị chữ tối chìm trên nền tối.
- Tuân thủ tuyệt đối 5 quy tắc trong `PROJECT_RULES.md`: không bỏ sót bất kỳ bài tập Unit 6 nào (SB & WB), giữ nguyên Audio–Exercise pairing, giữ `FALLBACK_HERO_IMG`/`FALLBACK_SVG` + `onerror = null`, và giữ `speechService.speakSingleText` trên toàn bộ nút loa 🔊.

### 4. Definition of Done (DoD)
- Unit test trong `tests/unit/` được cập nhật theo TDD (RED → GREEN → REFACTOR) kiểm tra chuẩn Soft Dim Slate / Nord và PASS 100%.
- `npm test`, `npm run lint`, và `npm run build` đều PASS không có lỗi mới.
- Đáp ứng đủ 5 tiêu chí tự kiểm tra trong `PROJECT_RULES.md`.
