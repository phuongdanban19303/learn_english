---
id: US-003
status: approved
priority: high
moscow: must
epic: "[[EPIC-001-Light-UI-And-Scope-Cleanup]]"
source_verified: true
created_at: 2026-12-08 11:10
tags: [requirement, user-story, ui-redesign, eye-friendly]
---

# User Story: US-003 — Giao diện nền dịu mắt, màu trầm tính và nổi bật nội dung chính

### 1. Tuyên ngôn (User Statement)
- **Là một:** Người học tiếng Anh trên web trong thời gian dài
- **Tôi muốn:** Giao diện dùng nền dịu không chói mắt và bảng màu trầm tính có phân cấp rõ ràng
- **Để tôi có thể:** Học tập thoải mái mắt hơn mà vẫn tập trung ngay vào phần nội dung bài học, câu hỏi và bài nghe chính.

### 2. Bằng chứng nguồn (Source Evidence - Chống AI bịa)
- **Nguồn gốc trong `00-Inbox/`:** [[REQ-02-Calm-Eye-Friendly-Theme]]
- **Trích nguyên văn câu gốc:**
  > "Mày sửa lại giao diện cho nó nền nào không bị đau mắt, dùng màu trầm tính, nhưng vẫn đảm bảo làm nổi bật nội dung chính"

### 3. Tiêu chí chấp nhận (Acceptance Criteria - Gherkin)
- **Scenario 1 (Nền dịu mắt, màu trầm & phân cấp nổi bật nội dung chính):**
  - **Given** người dùng mở bất kỳ màn hình học nào (Header, Student's Book, Workbook, AudioTrackCard, AiTutorModal)
  - **When** quan sát màu nền tổng thể, khối card bài học và các màu nhấn
  - **Then** toàn bộ giao diện không dùng nền trắng tinh `#ffffff` gây chói hoặc màu rực/neon (`#0ea5e9`, `#f43f5e`), chuyển sang bảng màu trầm tính dịu mắt, đồng thời khối card nội dung chính nổi tách biệt rõ ràng so với nền trang và giữ độ tương phản chữ đạt chuẩn dễ đọc (WCAG AA+).
- **Scenario 2 (Bảo toàn 100% học liệu & quy tắc `PROJECT_RULES.md`):**
  - **Given** người dùng làm bài tập ở cả Student's Book và Workbook, nghe Audio/TTS và xem hình minh họa
  - **When** thực hiện toàn bộ luồng học và nộp bài
  - **Then** mọi bài tập Unit 6, Audio–Exercise pairing, ảnh minh họa (`onerror = null` fallback), nút loa 🔊 (`speechService.speakSingleText`) và giải thích đáp án hoạt động bình thường với trạng thái đúng/sai rõ ràng bằng màu trầm hài hòa.

### 4. Liên kết liên quan (Traceability)
- Epic cha: [[EPIC-001-Light-UI-And-Scope-Cleanup]]
- Feature Spec: [[SPEC-003-Calm-Eye-Friendly-Theme]]
