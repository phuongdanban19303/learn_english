---
id: SPEC-004
status: approved
related_story: "[[US-004-Unit7-Data-Audio-And-Navigation]]"
created_at: 2026-12-08 11:25
tags: [spec, technical, unit7, data, audio]
---

# Feature Specification: SPEC-004 — Kho Dữ Liệu Unit 7, 21 Audio/Full Transcript & Điều Hướng Unit 6 ↔ Unit 7

### 1. Mục tiêu kỹ thuật (Technical Goal)
- Sao chép toàn bộ 21 file MP3 gốc từ `document/unit7/` sang `public/audio/unit7/` (`sb_07_01.mp3`–`sb_07_17.mp3`, `wb_07_01.mp3`–`wb_07_04.mp3`).
- Xây dựng module dữ liệu chuẩn hóa `src/data/unit7Data.js` chứa 100% nội dung Student's Book (pp. 67–76), Workbook (pp. 40–45), lý thuyết ngữ pháp chuyên sâu kèm ví dụ, đáp án + giải thích chi tiết tiếng Việt cho từng câu hỏi, và toàn bộ 21 transcript nguyên văn từ các file `.vtt` kèm bản dịch tiếng Việt.
- Nâng cấp `src/components/AudioTrackCard.jsx` hỗ trợ prop `defaultShowTranscript = true` (mặc định mở sẵn toàn bộ Transcript cho các bài nghe Unit 7, vẫn cho phép bấm nút ẩn/hiện).
- Cập nhật `src/App.jsx`, `src/components/Navbar.jsx`, `src/components/AiTutorModal.jsx` để chuyển đổi mượt mà giữa **Unit 7: Changes** (mặc định) và **Unit 6: Problems & Advice**.

### 2. Hợp đồng dữ liệu & Interface (Contract)
- **Thư mục Audio (`public/audio/unit7/`):**
  - Student's Book: `sb_07_01.mp3` → `sb_07_17.mp3` (17 file)
  - Workbook: `wb_07_01.mp3` → `wb_07_04.mp3` (4 file)
- **Cấu trúc `export const unit7Data` (`src/data/unit7Data.js`):**
  - `meta`: thông tin Unit 7, CEFR B1, 4 mục tiêu Can Do Objectives.
  - `grammarTheory`: mảng chuyên đề ngữ pháp chi tiết (`7A Comparatives & Superlatives + as...as`, `7B used to / didn't use to`, `7C Describing symptoms, Doctor's questions, Concern/Relief & Intonation`, `7D Ordering events linkers`, `Wordpower: change`), mỗi chuyên đề gồm: `title`, `formula`, `rules[]`, `exceptions[]`, `examples[{ en, vi, note }]`, `commonMistakes[{ wrong, right, reason }]`.
  - `vocabulary`: danh sách từ vựng trọng tâm (`get` collocations, Health collocations, At the doctor's, Wordpower `change`) kèm `word`, `ipa`, `meaning`, `category`, `example`, `bookRef`, `image`.
  - `audioTracks`: map 21 track (`sb_07_01`..`sb_07_17`, `wb_07_01`..`wb_07_04`), mỗi track có `id`, `title`, `bookRef`, `subtitle`, `audioSrc`, `transcript: [{ speaker, gender, text, vi }]`.
  - `studentsBook`: đầy đủ toàn bộ bài tập từ p. 67 đến p. 76 (mỗi item có `id`, `prompt`/`question`, `options` hoặc `acceptedAnswers`, `answer`, `explanation`).
  - `workbook`: đầy đủ toàn bộ bài tập từ p. 40 đến p. 45 (mỗi item có `id`, `prompt`/`question`, `options` hoặc `acceptedAnswers`, `answer`, `explanation`).
- **Component `AudioTrackCard`:**
  - Thêm prop `defaultShowTranscript = false` (`useState(Boolean(defaultShowTranscript))`). Khi `Unit7Hub` / `Unit7WorkbookView` truyền `defaultShowTranscript={true}`, khung Transcript toàn bộ hiển thị ngay lập tức không bị ẩn.
- **Component `App` & `Navbar`:**
  - State `activeUnit` (`'unit7' | 'unit6'`, mặc định `'unit7'`).
  - Validate đầu vào của callback `onSelectUnit`: chỉ chấp nhận `'unit6'` hoặc `'unit7'`.

### 3. Ràng buộc & Edge Cases
- Không cắt bớt nội dung của bất kỳ file `.vtt` nào — 100% câu thoại phải có trong `transcript` của từng track (đặc biệt các track dài như `07.03` Steven Adams & Selena Gomez, `07.10`/`07.12` Leo at the doctor's, `07.17` Jeff/Silvia/Lucas, `WB 07.04` School Reunion).
- Không sửa/xóa `unit6Data.js` hay `public/audio/unit6/`.
- Ảnh minh họa Unit 7 (Getting Started p.67 câu cá 2 thế hệ, 7B Health 1970s vs Today, 7C Leo khám bác sĩ, 7D Sam chạy bộ) lưu cục bộ trong `public/extracted_images/` hoặc có `FALLBACK_HERO_IMG` + `onerror = null`.

### 4. Definition of Done (DoD)
- Toàn bộ 21 file MP3 tồn tại tại `public/audio/unit7/`.
- Unit test trong `tests/unit/unit7DataAndAudio.test.js` kiểm tra đủ 21 audio tracks có `transcript.length > 0`, đủ 5 chuyên đề `grammarTheory` có `examples.length >= 3`, và mọi câu hỏi bài tập đều có `explanation` không rỗng.
- `npm test`, `npm run lint`, `npm run build` PASS 100%.
