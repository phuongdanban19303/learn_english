---
id: SPEC-006
status: approved
related_story: "[[US-006-Unit7-Workbook-View]]"
created_at: 2026-12-08 11:25
tags: [spec, technical, unit7, workbook]
---

# Feature Specification: SPEC-006 — Giao Diện Unit 7 Workbook View (pp. 40–45)

### 1. Mục tiêu kỹ thuật (Technical Goal)
- Xây dựng component độc lập `src/components/Unit7WorkbookView.jsx` theo chuẩn **Modular Architecture** (`PROJECT_RULES.md` Quy tắc 4) và bảng màu **Soft Dim Slate / Nord** (`SPEC-003`), số hóa tương tác 100% cả 6 trang Sách Bài Tập Unit 7 (`p.40` → `p.45`) kèm 4 file Audio WB gốc (`wb_07_01.mp3`–`wb_07_04.mp3`).

### 2. Hợp đồng từng trang Workbook (100% Tương Tác — Không Lộ Đáp Án Trước Khi Nộp)
- **Trang 40 (7A — I'm the happiest I've ever been):**
  - *1a Grammar:* Bảng dữ liệu so sánh London / New York / Buenos Aires + 8 câu chia tính từ trong ngoặc (tương tác điền/chọn).
  - *1b Grammar (Word Order):* 8 câu sắp xếp từ thành câu hoàn chỉnh — giao diện bấm chọn từng từ ghép thành câu (hoặc chọn phương án sắp xếp chính xác), không hiện sẵn đáp án!
  - *2a Vocabulary:* 8 câu chọn đúng cụm `get` collocation.
  - *2b Vocabulary:* 7 câu hoàn thành câu với cụm `get` chia đúng thì.
- **Trang 41 (7B — I didn't use to eat healthy food):**
  - *1a Vocabulary:* Nối 1–8 với a–h (Health collocations).
  - *1b Vocabulary:* 8 câu điền từ trong hộp (`get, gave up, keeps, stress, put on, allergies, smoker, lack of, healthy`).
  - *2a Grammar:* Đoạn văn *"Twenty years ago, when I was a student..."* với 10 chỗ cần sửa đúng dạng `used to` (tương tác chọn/nhập cho từng chỗ 1–10).
  - *2b Grammar:* 8 câu chia đúng dạng `used to` theo động từ trong ngoặc.
- **Trang 42 (7C — Everyday English):**
  - *1a–1b Useful Language:* Audio `wb_07_01` (Full Transcript) + nối 8 câu bác sĩ với 8 phản hồi a–h.
  - *1c–1d Useful Language:* Audio `wb_07_02` (Full Transcript) + 10 câu hoàn thành từ trong hộp.
  - *1e Conversation Order:* Sắp xếp 8 câu hội thoại bị thương ở tay theo đúng thứ tự 1–8 (tương tác chọn số thứ tự / bấm theo trình tự).
  - *2a Pronunciation:* Audio `wb_07_03` (Full Transcript) + 8 câu chọn ngữ điệu lên ↗ hoặc xuống ↘.
- **Trang 43 (7D — Skills for Writing):**
  - *1a–1b Reading:* Bài blog đầy đủ `NICOLA123` + Ex 1a (chọn ý đúng a–d) + Ex 1b (5 câu True/False).
  - *2a Writing Skills:* Bài *"How I became a top chef"* — điền 6 từ nối thời gian (`first, after, then, a while, soon, the end`).
  - *3a Writing:* Ghi chú blog của Sophia + ô viết bài có **AI Grader** chấm & gợi ý bài mẫu sau khi nộp.
- **Trang 44 (Reading Extension — Remembering the Past):**
  - Bài đọc đầy đủ Kimi Tanaka (100 tuổi — 4 đoạn) + Ex 1a (nối đoạn 1–4 với tiêu đề a–d) + Ex 1b (5 câu chọn dạng đúng hiện tại vs quá khứ) + Ex 1c (5 câu trắc nghiệm đọc hiểu) + Ex 1d (viết đoạn văn thay đổi sau 10 năm).
- **Trang 45 (Listening & Review and Extension):**
  - *2a–2b Listening:* Audio `wb_07_04` (Full Transcript — Lindfield School Reunion) + Ex 2a (ghép 5 tên nhân vật vào bảng 20 years ago vs Now) + Ex 2b (6 câu điền 1 từ vào chỗ trống).
  - *Review p. 45:*
    - *1 Grammar:* 6 câu sửa lỗi sai (tương tác chọn bản sửa đúng hoặc sửa lỗi — KHÔNG hiện sẵn đáp án trước khi nộp!).
    - *2 Vocabulary:* 5 câu sửa lỗi dùng sai từ vựng (tương tác — KHÔNG hiện sẵn đáp án trước khi nộp!).
    - *3 Wordpower `change`:* Nối 1–7 với a–g.

### 3. Ràng buộc & Edge Cases
- Mọi bài tập (kể cả phần *Correct the sentences* ở p.41 và p.45) đều ẩn đáp án trước khi người dùng bấm `Nộp Bài`, sau khi nộp mới hiện đáp án đúng + `💡 Giải thích chi tiết tại sao chọn`.
- Cả 4 `AudioTrackCard` WB (`wb_07_01`–`wb_07_04`) truyền `defaultShowTranscript={true}`.
- Tuân thủ hệ màu Soft Dim Slate / Nord (`#1e242b`, `#27303a`, `#2f3a46`, `#e5e9f0`), `onerror = null` + `FALLBACK_SVG` và `speechService.speakSingleText`.

### 4. Definition of Done (DoD)
- Unit test xác nhận `Unit7WorkbookView.jsx` đủ 6 trang (`p40`–`p45`), đủ 4 WB audio tracks, truyền `defaultShowTranscript`, tuân thủ màu Soft Dim Slate / Nord, có `onerror = null` và `speechService.speakSingleText`.
- `npm test`, `npm run lint`, `npm run build` PASS 100%.
