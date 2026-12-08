---
id: US-005
status: approved
priority: high
moscow: must
epic: "[[EPIC-002-Unit7-Changes-Full-Curriculum]]"
source_verified: true
created_at: 2026-12-08 11:25
tags: [requirement, user-story, unit7, students-book]
---

# User Story: US-005 — Giao diện Học Tương Tác Unit 7 Student's Book (pp. 67–76) & Lý Thuyết Ngữ Pháp Chi Tiết

### 1. Tuyên ngôn (User Statement)
- **Là một:** Người học Unit 7: Changes (Student's Book pp. 67–76)
- **Tôi muốn:** Có phần lý thuyết ngữ pháp chi tiết kèm nhiều ví dụ minh họa và 100% bài tập từ Getting Started, 7A, 7B, 7C, 7D đến Review & Extension đều cho phép tự làm trước khi chấm điểm và giải thích chi tiết lý do chọn đáp án
- **Để tôi có thể:** Hiểu sâu bản chất ngữ pháp, chủ động luyện tập mọi câu hỏi trong sách mà không bị lộ đáp án trước.

### 2. Bằng chứng nguồn (Source Evidence)
- **Nguồn gốc trong `00-Inbox/`:** [[REQ-03-Unit7-Full-Curriculum]]
- **Trích nguyên văn câu gốc:**
  > "các bài tập phải có phần để làm chứ không hiện đáp án ra luôn, và phải có phần giải thích tại sao chọn, Phần lý thuyết về ngữ pháp cũng cần chi tiết hơn và có ví dụ nữa nhé"

### 3. Tiêu chí chấp nhận (Acceptance Criteria - Gherkin)
- **Scenario 1 (Lý thuyết ngữ pháp chi tiết có ví dụ):**
  - **Given** người dùng mở các tab 7A, 7B, 7C, 7D hoặc Review của Unit 7
  - **When** đọc phần Lý thuyết Ngữ pháp
  - **Then** hiển thị bảng công thức đầy đủ, cách dùng, trường hợp bất quy tắc/ngoại lệ, lưu ý phát âm, bảng so sánh dễ nhầm lẫn và ví dụ song ngữ Anh–Việt có nút loa 🔊 nghe phát âm.
- **Scenario 2 (100% bài tập tương tác, ẩn đáp án trước khi nộp & giải thích chi tiết):**
  - **Given** người dùng làm bất kỳ bài tập nào trong Student's Book pp. 67–76
  - **When** chưa bấm "Nộp Bài"
  - **Then** không hiển thị đáp án đúng; chỉ sau khi chọn/nhập câu trả lời và bấm "Nộp Bài" mới chấm điểm (+XP), tô màu đúng/sai (Sage/Coral-Red) và hiện hộp giải thích chi tiết lý do chọn đáp án.

### 4. Liên kết liên quan (Traceability)
- Epic cha: [[EPIC-002-Unit7-Changes-Full-Curriculum]]
- Feature Spec: [[SPEC-005-Unit7-Students-Book-Hub]]
