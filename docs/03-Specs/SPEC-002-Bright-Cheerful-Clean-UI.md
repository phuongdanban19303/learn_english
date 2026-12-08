---
id: SPEC-002
status: approved
related_story: "[[US-002-Bright-Cheerful-Clean-UI]]"
created_at: 2026-12-07 16:20
tags: [spec, technical, ui-redesign]
---

# Feature Specification: SPEC-002 — Giao diện sáng vui tươi & bố cục gọn gàng

### 1. Mục tiêu kỹ thuật (Technical Goal)
- Xây dựng lại hệ thống theme CSS (`src/index.css`) theo phong cách **Light, Bright & Cheerful EdTech** (nền sáng sạch sẽ, bo góc mềm mại, đổ bóng nhẹ, màu nhấn tươi sáng), đồng thời chuyển toàn bộ màu tối gắn cứng trong các component Unit 6 sang dùng biến/bảng màu sáng có độ tương phản cao (WCAG AA trở lên).

### 2. Thiết kế hệ thống màu & Bố cục (Design Contract)
- **Bảng màu chủ đạo (Light & Cheerful Palette trong `src/index.css`):**
  - Nền tổng thể: `#f4f8ff` chuyển sắc nhẹ pastel xanh trời – kem nắng (`#f8fafc` / `#eff6ff` / `#fefce8`), hoàn toàn bỏ nền đen `#070a12`.
  - Bề mặt Card (`.glass-panel` / `.card-surface`): Trắng tinh `#ffffff` hoặc `rgba(255, 255, 255, 0.94)` với viền mảnh `#dbeafe` / `#e2e8f0` và bóng mềm `0 8px 24px -6px rgba(15, 23, 42, 0.08)`.
  - Màu chữ: Chính `#0f172a` (Slate 900), phụ `#475569` (Slate 600), mờ `#64748b`.
  - Màu nhấn vui tươi (Cheerful Accents):
    - Xanh dương tươi (Student's Book / Primary): `#0ea5e9` → `#2563eb`
    - San hô / Hồng cam tươi (Workbook): `#f97316` / `#fb7185`
    - Xanh ngọc (Đúng / Hoàn thành): `#10b981` (nền `#ecfdf5`, viền `#6ee7b7`, chữ `#065f46`)
    - Vàng hổ phách (Điểm XP / Gợi ý): `#f59e0b` (nền `#fffbeb`, chữ `#b45309`)
    - Đỏ tươi (Sai): `#ef4444` (nền `#fef2f2`, chữ `#991b1b`)
- **Cải thiện bố cục gọn gàng:**
  - `Navbar.jsx`: Thanh header 1 hàng gọn đẹp trên nền trắng, brand badge tươi sáng, badge điểm XP nổi bật.
  - `Unit6Hub.jsx`: Hero banner sáng thoáng, Book Switcher (`📘 Sách Học Sinh` vs `📕 Sách Bài Tập`) rõ nét, 5–6 tab điều hướng gọn không rối mắt, khoảng cách card hợp lý.
  - `Unit6WorkbookView.jsx`: Banner tổng quan sáng, thanh chọn trang `p.34 – p.39` dạng pill gọn gàng, vùng câu hỏi/đáp án sạch sẽ dễ đọc.
  - `AudioTrackCard.jsx`: Trình phát audio nền trắng/xanh nhạt dễ thao tác, nút Play/Pause/Rewind/Forward và thanh scrubber rõ tương phản, box Audioscript dễ đọc.
  - `AiTutorModal.jsx`: Nút nổi & cửa sổ chat AI nền sáng gọn mắt.

### 3. Ràng buộc & Edge Cases
- **Chống lỗi mất chữ trên nền sáng:** Mọi vị trí từng hardcode chữ `#ffffff`, `#f8fafc`, `#e2e8f0`, `#cbd5e1` trên nền card tối (`#0f172a`, `#1e293b`, `rgba(15, 23, 42, ...)`) phải được chuyển sang nền sáng + chữ tối tương ứng, trừ các nút/badge dùng nền màu đậm (Primary button) thì giữ chữ trắng `#ffffff`.
- **Tuân thủ `PROJECT_RULES.md` (5 Quy tắc):**
  - Không xóa hoặc ẩn bất kỳ bài tập, AudioTrackCard, ảnh minh họa hay lời giải thích nào của Unit 6 (cả SB & WB).
  - Bảo toàn `FALLBACK_HERO_IMG` / `FALLBACK_SVG` + `onerror = null` trên mọi `<img>`.
  - Bảo toàn `speechService.speakSingleText` trên mọi nút loa 🔊.

### 4. Definition of Done (DoD)
- Không còn màu nền tối `rgba(15, 23, 42` hoặc `#0f172a` làm nền card trong `Unit6Hub.jsx`, `Unit6WorkbookView.jsx`, `AudioTrackCard.jsx`, `AiTutorModal.jsx`, `Navbar.jsx`, `index.css`.
- Unit test kiểm tra helper/theme hoặc render cấu trúc không lỗi, `npm test` PASS 100%, `npm run build` PASS 100%, `npm run lint` sạch lỗi.
- Tự kiểm tra đủ 5 câu hỏi Pre-Delivery trong `PROJECT_RULES.md`.
