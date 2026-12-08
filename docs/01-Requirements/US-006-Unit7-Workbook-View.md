---
id: US-006
status: approved
priority: high
moscow: must
epic: "[[EPIC-002-Unit7-Changes-Full-Curriculum]]"
source_verified: true
created_at: 2026-12-08 11:25
tags: [requirement, user-story, unit7, workbook]
---

# User Story: US-006 — Giao diện Sách Bài Tập Unit 7 Workbook (pp. 40–45) Tương Tác 100%

### 1. Tuyên ngôn (User Statement)
- **Là một:** Người học làm trọn bộ Sách Bài Tập Unit 7 (Workbook pp. 40–45)
- **Tôi muốn:** Làm toàn bộ bài tập của 6 trang Workbook (7A, 7B, 7C, 7D, Reading Extension, Listening & Review Extension) dưới dạng bài tập tương tác thực sự kèm 4 Audio WB gốc (hiển thị toàn bộ Transcript) và giải thích đáp án chi tiết sau khi nộp
- **Để tôi có thể:** Ôn luyện trọn vẹn 100% Workbook mà không bỏ sót câu nào và nắm rõ lý do đúng/sai của từng câu.

### 2. Bằng chứng nguồn (Source Evidence)
- **Nguồn gốc trong `00-Inbox/`:** [[REQ-03-Unit7-Full-Curriculum]]
- **Trích nguyên văn câu gốc:**
  > "nhớ phải lấy hết tất cả các thông tin trong 2 sách ebook ra nhé, Phần bài nghe phải hiện toàn bộ Transcript ra, các bài tập phải có phần để làm chứ không hiện đáp án ra luôn, và phải có phần giải thích tại sao chọn"

### 3. Tiêu chí chấp nhận (Acceptance Criteria - Gherkin)
- **Scenario 1 (Đầy đủ 6 trang Workbook pp. 40–45 & không hiện sẵn đáp án):**
  - **Given** người dùng mở tab Sách Bài Tập Unit 7 và chuyển lần lượt qua p.40 → p.45
  - **When** thực hiện các dạng bài điền từ, sắp xếp từ thành câu, chọn từ đúng, sửa câu sai, nối cột, đánh dấu ngữ điệu ↗/↘, đọc hiểu Kimi Tanaka, nghe họp lớp 20 năm
  - **Then** mọi bài tập đều cho phép thao tác chọn/nhập câu trả lời (không hiện đáp án trước khi nộp), bấm "Nộp Bài" sẽ chấm điểm và hiển thị giải thích chi tiết từng câu.
- **Scenario 2 (Audio Workbook 07.01–07.04 kèm Full Transcript):**
  - **Given** người dùng mở các bài nghe tại p.42 và p.45
  - **When** trình phát Audio hiển thị
  - **Then** phát trực tiếp MP3 gốc `wb_07_01.mp3`–`wb_07_04.mp3` và hiện sẵn toàn bộ Transcript đầy đủ ngay bên dưới trình phát.

### 4. Liên kết liên quan (Traceability)
- Epic cha: [[EPIC-002-Unit7-Changes-Full-Curriculum]]
- Feature Spec: [[SPEC-006-Unit7-Workbook-View]]
