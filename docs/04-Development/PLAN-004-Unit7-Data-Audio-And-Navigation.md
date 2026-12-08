---
id: PLAN-004
status: approved
related_spec: "[[SPEC-004-Unit7-Data-Audio-And-Navigation]]"
related_story: "[[US-004-Unit7-Data-Audio-And-Navigation]]"
created_at: 2026-12-08 11:28
tags: [plan, unit7, data, audio]
---

# Plan: PLAN-004 — Triển khai SPEC-004 (Dữ liệu Unit 7, 21 Audio MP3/Full Transcript & Chuyển Unit)

> Kiểm tra phạm vi: Khớp 100% `SPEC-004-Unit7-Data-Audio-And-Navigation` (`status: approved`).

### Danh sách Task nguyên tử (<= 5 phút / task)

- **Task 1 (TDD RED — Viết test kiểm tra 21 Audio MP3, Full Transcript, Grammar Theory & Navigation):**
  - **File tác động:** `tests/unit/unit7DataAndAudio.test.js`
  - **Hành động:** Viết unit test xác minh tồn tại đủ 21 file `.mp3` trong `public/audio/unit7/`, module `src/data/unit7Data.js` chứa đủ 21 `audioTracks` với `transcript.length > 0`, đủ 5 chuyên đề `grammarTheory` có >= 3 ví dụ mỗi chuyên đề, mọi câu hỏi bài tập đều có `explanation` không rỗng, `AudioTrackCard.jsx` hỗ trợ `defaultShowTranscript`, và `App.jsx`/`Navbar.jsx` hỗ trợ chuyển đổi `unit7` ↔ `unit6`.
  - **Verify:** Chạy `node --test` → Xác nhận **FAIL (RED)**.

- **Task 2 (GREEN — Sao chép 21 file Audio MP3 & Tạo ảnh minh họa cục bộ Unit 7):**
  - **File tác động:** `public/audio/unit7/sb_07_01.mp3`..`sb_07_17.mp3`, `public/audio/unit7/wb_07_01.mp3`..`wb_07_04.mp3`, `public/extracted_images/unit7_*.jpg`
  - **Hành động:** Copy đủ 17 MP3 Student's Book + 4 MP3 Workbook từ `document/unit7/` sang `public/audio/unit7/`; tạo ảnh minh họa cục bộ Unit 7 (`unit7_p67_fishing.jpg`, `unit7_p70_health.jpg`, `unit7_p72_doctor.jpg`, `unit7_p74_running.jpg`) bảo đảm Zero Broken Images.
  - **Verify:** Kiểm tra đủ 21 file MP3 & 4 ảnh trong `public/`.

- **Task 3 (GREEN — Tạo `src/data/unit7Data.js` đầy đủ 100% 2 sách + 21 Full Transcript):**
  - **File tác động:** `src/data/unit7Data.js`
  - **Hành động:** Parse nguyên văn toàn bộ 21 file `.vtt` kèm dịch tiếng Việt đầy đủ từng câu; biên soạn 5 chuyên đề ngữ pháp chi tiết có công thức, quy tắc, ngoại lệ, lỗi sai thường gặp & nhiều ví dụ; số hóa 100% bài tập Student's Book pp. 67–76 và Workbook pp. 40–45 kèm đáp án + giải thích chi tiết từng câu.
  - **Verify:** Chạy `node --test tests/unit/unit7DataAndAudio.test.js`.

- **Task 4 (GREEN — Nâng cấp `AudioTrackCard.jsx`, `Navbar.jsx`, `App.jsx`, `AiTutorModal.jsx`):**
  - **File tác động:** `src/components/AudioTrackCard.jsx`, `src/components/Navbar.jsx`, `src/App.jsx`, `src/components/AiTutorModal.jsx`, `index.html`
  - **Hành động:** Thêm `defaultShowTranscript = false` cho `AudioTrackCard`; thêm nút chuyển **Unit 7: Changes** ↔ **Unit 6: Problems & Advice** trên `Navbar` & `App` (có validate input `'unit6' | 'unit7'`, mặc định mở Unit 7); cập nhật `AiTutorModal` nhận context động theo Unit đang học.
  - **Verify:** Chạy `node --test` → PASS cho toàn bộ test SPEC-004.
