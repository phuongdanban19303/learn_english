---
id: US-{{title}}
status: draft # draft | reviewed | approved
priority: medium # low | medium | high | critical
moscow: must # must | should | could | wont
epic: "[[EPIC-xxx]]"
source_verified: false
created_at: <% tp.file.creation_date("YYYY-MM-DD HH:mm") %>
tags: [requirement, user-story]
---

<!--
TÀI LIỆU NÀY LÀ GÌ?
Khuôn mẫu User Story (`T_User_Story.md`) trong `docs/99-Templates/`.
TÁC DỤNG:
Chuẩn hóa yêu cầu theo mẫu Là một/Tôi muốn/Để, bắt buộc trích câu gốc chống AI bịa và ép viết Acceptance Criteria đo được dạng Given/When/Then.
-->

# User Story: {{title}}

### 1. Tuyên ngôn (User Statement)
- **Là một:** ...
- **Tôi muốn:** ...
- **Để tôi có thể:** ...

### 2. Bằng chứng nguồn (Source Evidence - Chống AI bịa)
- **Nguồn gốc trong `00-Inbox/`:** [[Meeting-...]]
- **Trích câu gốc làm bằng chứng:**
  > "..."

### 3. Tiêu chí chấp nhận (Acceptance Criteria - Gherkin)
- **Scenario 1 (Happy Path):** ...
  - **Given** ...
  - **When** ...
  - **Then** ...
- **Scenario 2 (Biên / Lỗi):** ...
  - **Given** ...
  - **When** ...
  - **Then** ...

### 4. Liên kết liên quan (Traceability)
- Epic cha: [[EPIC-xxx]]
- Feature Spec: [[SPEC-xxx]]
