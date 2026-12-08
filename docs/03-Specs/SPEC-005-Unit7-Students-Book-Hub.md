---
id: SPEC-005
status: approved
related_story: "[[US-005-Unit7-Students-Book-Hub]]"
created_at: 2026-12-08 11:25
tags: [spec, technical, unit7, students-book]
---

# Feature Specification: SPEC-005 — Giao Diện Unit 7 Student's Book Hub (pp. 67–76)

### 1. Mục tiêu kỹ thuật (Technical Goal)
- Xây dựng component `src/components/Unit7Hub.jsx` theo hệ màu **Soft Dim Slate / Nord** (`SPEC-003`), bao phủ 100% nội dung và bài tập của **Student's Book Unit 7 (pp. 67–76)** với Book Switcher (`📘 Sách Học Sinh` ↔ `📕 Sách Bài Tập`) và lưới 6 tab gọn gàng không tràn ngang.

### 2. Hợp đồng tính năng & Bài tập tương tác (100% Phủ Kín pp. 67–76)
- **Tab 1 — Khởi Động & 7A: Life-Changing Events (pp. 67–69):**
  - *Getting Started (p. 67):* Hình minh họa 2 thế hệ đi câu cá + bài tập tương tác trả lời câu hỏi 1a–1b.
  - *7A Reading (pp. 68–69):* Hiển thị đầy đủ 6 trích dẫn nguyên văn (a. Michelle Obama, b. Chris Hemsworth, c. Jane Goodall, d. Beyoncé, e. Dwayne 'The Rock' Johnson, f. Pink); bài tập Ex 1b (nối 1–6 với a–f) & Ex 1c (phân loại trích dẫn).
  - *7A Grammar — Lý thuyết chuyên sâu Comparatives & Superlatives + `as...as` + `less/least` + bất quy tắc + ví dụ* (kèm Audio `sb_07_01` + Full Transcript).
  - *7A Grammar Exercises:* Ex 2a (hoàn thành 6 ô bảng so sánh), Ex 2b (nối 2 câu Jane Goodall), Ex 2d (8 câu điền/chọn dạng đúng của tính từ/trạng từ + Audio `sb_07_02` + Full Transcript).
  - *7A Listening (p. 69):* Hồ sơ Steven Adams & Selena Gomez + Audio `sb_07_03` (Full Transcript) + Ex 3c (8 câu phân loại `SA` / `SG` / `B`).
  - *7A Vocabulary `get` collocations (p. 69):* Thẻ từ vựng có IPA & loa 🔊 + Audio `sb_07_04` (Full Transcript) + Ex 4a (5 câu hoàn thành cụm `get` + chia đúng thì) + Vocabulary Focus 7A (`get a place, get engaged, get married, get rich, get a job, get old, get on well, get in touch, get to know, get better, get ill`).
- **Tab 2 — 7B: Health & Lifestyle Changes (`used to`, pp. 70–71):**
  - *7B Reading:* Bài đọc đầy đủ *"Health: 1970s and TODAY"* (4 mục: Food and drink, Healthcare, Exercise, Technology + 3 biểu đồ số liệu 1970s vs Today).
  - *7B Reading Exercises:* Ex 1b–1c (4 câu True/False), Ex 1d (8 câu hỏi đọc hiểu trắc nghiệm/tương tác).
  - *7B Vocabulary Health collocations:* Ex 2a (phân loại 10 cụm nổi bật vào Food / Exercise / Health problems), Ex 2b (9 câu điền cụm từ + Audio `sb_07_07` + Full Transcript).
  - *7B Grammar — Lý thuyết chuyên sâu `used to` (Khẳng định / Phủ định `didn't use to` / Nghi vấn `Did...use to?` / Phân biệt với Past Simple & Present Simple / Phát âm `/juːstə/` kèm Audio `sb_07_08` + nhiều ví dụ & lỗi sai thường gặp).*
  - *7B Grammar Exercises:* Ex 3b (hoàn thành quy tắc `used to` / `didn't use to`), Ex 3e (6 câu điền đúng dạng `used to` với động từ trong hộp).
- **Tab 3 — 7C: Everyday English — At the Doctor's (pp. 72–73):**
  - *7C Vocabulary:* 7 vấn đề sức khỏe & 7 hành động chữa trị (bài tập ghép tình huống bệnh ↔ cách xử lý).
  - *7C Listening Part 1:* Audio `sb_07_10` (Full Transcript) + Ex 2a–2b (câu hỏi tương tác về vấn đề lưng của Leo).
  - *7C Useful Language — Describing symptoms:* Audio `sb_07_11` (Full Transcript) + Ex 3a (5 câu điền triệu chứng) + Ex 3c (ghép 8 cụm mở rộng).
  - *7C Listening Part 2:* Audio `sb_07_12` (Full Transcript) + Ex 4a (chọn ✓ / ✗ 5 lời khuyên bác sĩ) + Ex 4b (6 câu True/False kèm chọn lý do sửa câu sai).
  - *7C Conversation Skills & Doctors' Questions:* Lý thuyết Showing concern & relief (`Phew`, `Oh dear`, `What a relief`) + Audio `sb_07_13` + Ex 5a; Ex 6a (nối 7 câu hỏi bác sĩ với câu trả lời của Leo + Audio `sb_07_14`); Ex 6b (nghe 6 câu hỏi của bác sĩ `sb_07_15` chọn đáp án a hoặc b).
  - *7C Pronunciation — Intonation for asking questions:* Lý thuyết ngữ điệu lên ↗ / xuống ↘ + Audio `sb_07_16` (Full Transcript) + Ex 7a (4 câu chọn ↗ / ↘) + Ex 7b (chọn quy tắc lên/xuống).
- **Tab 4 — 7D: Skills for Writing — Living to Change (pp. 74–75):**
  - *7D Listening:* Audio `sb_07_17` (Full Transcript — Jeff, Silvia, Lucas) + Ex 1b–1c (bảng bài tập tương tác cho 3 nhân vật).
  - *7D Reading:* Bài blog đầy đủ của Sam (*"Living to Change"*) + Ex 2a (3 câu hỏi hiểu ý) + Ex 2b (6 câu True/False).
  - *7D Writing Skills — Lý thuyết chi tiết Linking: ordering events (`to begin with, at first, after that, after a while, then, soon, in the end`) + ví dụ.*
  - *7D Exercises:* Ex 3a (điền quy tắc), Ex 3b (`soon` vs `after a while`), Ex 3c (6 câu bỏ cà phê), Ex 3d (6 câu học bơi).
  - *7D Writing Studio:* Viết blog thay đổi bản thân có **AI Grader** chấm điểm & nhận xét chuẩn B1.
- **Tab 5 — Review & Extension (p. 76):**
  - Ex 1a (4 bộ so sánh hơn & nhất), Ex 1b (6 chỗ trống `used to` về cửa hàng 30 năm trước), Ex 2a (5 câu `get` collocations), Ex 2b (nối 5 câu Health), Ex 3a (7 câu phân biệt `change` là Noun hay Verb), Ex 3b (nối nghĩa a–g), Ex 3c (7 câu điền cụm từ `change`).
- **Tab 6 — 📕 Sách Bài Tập (Workbook):** Render `<Unit7WorkbookView />` (`SPEC-006`).

### 3. Ràng buộc & Edge Cases
- **TUYỆT ĐỐI KHÔNG hiện đáp án trước khi nộp bài:** Mọi bài tập đều có trạng thái `submitted = false` mặc định, nút `Nộp Bài (+XP)` và nút `Làm Lại`.
- **Bắt buộc giải thích chi tiết sau khi nộp:** Khi `submitted === true`, mỗi câu đều hiển thị rõ kết quả đúng/sai, đáp án đúng (nếu làm sai) và khung `💡 Giải thích:` chỉ rõ lý do ngữ pháp/ngữ cảnh.
- **Audio–Exercise Pairing & Full Transcript:** Mọi `AudioTrackCard` trong `Unit7Hub` đều truyền `defaultShowTranscript={true}` và đặt ngay phía trên bài tập tương ứng.
- **Zero Broken Images & TTS:** Mọi `<img>` có `onerror = null` + `FALLBACK_HERO_IMG`; mọi nút loa 🔊 gọi `speechService.speakSingleText`.

### 4. Definition of Done (DoD)
- Unit test kiểm tra `Unit7Hub.jsx` bao phủ đủ 5 tab Student's Book + tab Workbook, truyền `defaultShowTranscript`, tuân thủ màu Soft Dim Slate / Nord, có `onerror = null` và `speechService.speakSingleText`.
- `npm test`, `npm run lint`, `npm run build` PASS 100%.
