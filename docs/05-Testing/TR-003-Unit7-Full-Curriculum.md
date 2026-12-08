---
id: TR-003
status: passed
related_spec: "[[SPEC-004-Unit7-Data-Audio-And-Navigation]], [[SPEC-005-Unit7-Students-Book-Hub]], [[SPEC-006-Unit7-Workbook-View]]"
related_plan: "[[PLAN-004-Unit7-Data-Audio-And-Navigation]], [[PLAN-005-Unit7-Students-Book-Hub]], [[PLAN-006-Unit7-Workbook-View]]"
created_at: 2026-12-08 11:45
tags: [testing, report, unit7]
---

# Test Report: TR-003 — Trọn Bộ Unit 7: Changes (Student's Book + Workbook + 21 Audio MP3/Full Transcript)

### 1. Kết quả kiểm thử tự động (Sau lần sửa code cuối cùng)
- **`node --test` (4 suites):**
  - `SPEC-001` (`appNavigationAndCleanup.test.js`): **4/4 PASS**
  - `SPEC-003` (`calmSlateThemeUi.test.js`): **3/3 PASS**
  - `SPEC-004` (`unit7DataAndAudio.test.js`): **5/5 PASS** (đủ 21 file MP3, đủ 21 Full Transcript, 5 chuyên đề ngữ pháp có ví dụ, 100% câu hỏi có giải thích chi tiết)
  - `SPEC-005 & SPEC-006` (`unit7UiComponents.test.js`): **2/2 PASS**
  - **Tổng cộng: 14/14 tests PASS (`0 fail`).**
- **`npm run lint` (`oxlint`):** **0 errors**, **0 new warnings** (tổng giữ nguyên 157 cảnh báo cũ).
- **`npm run build` (`vite build`):** **PASS** (`✓ built in 1.30s`, `1949 modules transformed`).

### 2. Đối chiếu yêu cầu người dùng & `PROJECT_RULES.md` (5 Quy Tắc)
1. **Phủ kín 100% 2 sách e-book:** Đầy đủ Student's Book pp. 67–76 (Getting Started, 7A, 7B, 7C, 7D, Review & Wordpower) và Workbook pp. 40–45 (6 trang chọn trực tiếp) kèm Book Switcher.
2. **Audio gốc & Full Transcript hiển thị sẵn:** Toàn bộ 21 file MP3 gốc (`sb_07_01`–`sb_07_17`, `wb_07_01`–`wb_07_04`) nằm tại `public/audio/unit7/`, truyền `defaultShowTranscript={true}` trên `AudioTrackCard` để hiển thị sẵn toàn bộ Transcript song ngữ Anh–Việt kèm nút 🔊 nghe riêng từng câu.
3. **100% bài tập tự làm (không lộ đáp án trước khi nộp) + Giải thích chi tiết:** Component dùng chung `InteractiveExerciseBlock.jsx` giữ đáp án ẩn hoàn toàn cho đến khi bấm `Nộp Bài & Xem Giải Thích`, sau đó chấm điểm, tô màu Sage/Coral-Red và hiển thị hộp `💡 Giải thích tại sao chọn` cho từng câu.
4. **Lý thuyết ngữ pháp chi tiết kèm ví dụ:** Component `GrammarTheoryPanel` cung cấp đủ 5 chuyên đề (7A, 7B, 7C, 7D, Wordpower `change`) gồm công thức, quy tắc chi tiết, ngoại lệ/bất quy tắc, lỗi sai thường gặp và ví dụ song ngữ có loa 🔊.
5. **Zero Broken Images & Soft Dim Slate / Nord:** Mọi thẻ `<img>` dùng ảnh cục bộ `public/extracted_images/unit7_*.jpg` kèm `onerror = null` + `FALLBACK_HERO_IMG`/`FALLBACK_SVG`; toàn bộ Unit 7 đồng bộ bảng màu tối trầm dịu mắt `#1e242b` / `#27303a` / `#2f3a46`.
