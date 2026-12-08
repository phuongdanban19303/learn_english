---
id: US-002
status: approved
priority: high
moscow: must
epic: "[[EPIC-001-Light-UI-And-Scope-Cleanup]]"
source_verified: true
created_at: 2026-12-07 16:20
tags: [requirement, user-story, ui-redesign]
---

# User Story: US-002 — Thiết kế lại giao diện tone sáng vui tươi, gọn gàng

### 1. Tuyên ngôn (User Statement)
- **Là một:** Người học tiếng Anh trên web
- **Tôi muốn:** Toàn bộ giao diện sử dụng tone màu sáng, vui tươi, tương phản rõ ràng và bố cục gọn gàng, đẹp mắt
- **Để tôi có thể:** Học tập thoải mái mắt trong thời gian dài, hứng thú hơn và dễ thao tác giữa Sách Học Sinh, Sách Bài Tập và Audio Player.

### 2. Bằng chứng nguồn (Source Evidence)
- **Nguồn gốc trong `00-Inbox/`:** [[REQ-01-UI-Light-And-Cleanup]]
- **Trích nguyên văn câu gốc:**
  > "mày sửa lại tao cái giao diện cho nó đẹp mắt hơn, dùng tone mày sáng vui tươi, Giao diện gọn gàng đẹp mắt"

### 3. Tiêu chí chấp nhận (Acceptance Criteria - Gherkin)
- **Scenario 1 (Đồng bộ Design System sáng vui tươi):**
  - **Given** người dùng mở bất kỳ màn hình nào (Header, 5 tab Student's Book, 6 trang Workbook, Audio Player, AI Tutor Modal)
  - **When** quan sát nền, thẻ card, chữ, badge và nút bấm
  - **Then** toàn bộ sử dụng nền sáng (trắng / xanh nhạt / kem ấm), điểm nhấn màu tươi (Sky Blue, Emerald, Amber, Coral), không còn nền đen tối hoặc chữ trắng bị chìm trên nền sáng.
- **Scenario 2 (Bố cục gọn gàng & bảo toàn chức năng học liệu):**
  - **Given** người dùng chuyển qua lại giữa Sách Học Sinh và Sách Bài Tập, làm bài tập, phát Audio/TTS và nộp bài
  - **When** thực hiện đầy đủ luồng học
  - **Then** mọi quy tắc trong `PROJECT_RULES.md` (100% bài tập, Audio–Exercise pairing, Zero Broken Images, TTS/Audio gốc) đều hoạt động nguyên vẹn với bố cục gọn gàng, khoảng cách thoáng và dễ nhìn.

### 4. Liên kết liên quan (Traceability)
- Epic cha: [[EPIC-001-Light-UI-And-Scope-Cleanup]]
- Feature Spec: [[SPEC-002-Bright-Cheerful-Clean-UI]]
