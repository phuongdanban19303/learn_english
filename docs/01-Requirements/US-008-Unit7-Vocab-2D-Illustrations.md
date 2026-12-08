---
id: US-008
status: approved
priority: medium
moscow: should
epic: "[[EPIC-002-Unit7-Changes-Full-Curriculum]]"
source_verified: true
created_at: 2026-12-08 14:15
tags: [requirement, user-story, vocabulary, illustration-2d]
---

# User Story: US-008 — Minh họa 2D trực quan cho 16 thẻ Từ Vựng Unit 7

### 1. Tuyên ngôn (User Statement)
- **Là một:** Người học từ vựng Unit 7
- **Tôi muốn:** Mỗi thẻ trong 16 thẻ từ vựng đều có hình minh họa 2D sắc nét, dễ liên tưởng nghĩa (hài hòa với giao diện Soft Dim Slate / Nord)
- **Để tôi có thể:** Ghi nhớ cụm từ (`get` collocations, Health collocations, At the doctor's) nhanh hơn bằng hình ảnh trực quan thay vì chỉ đọc chữ.

### 2. Bằng chứng nguồn (Source Evidence)
- **Nguồn gốc trong `00-Inbox/`:** [[REQ-05-Unit7-Vocab-2D-Illustrations]]
- **Trích nguyên văn câu gốc:**
  > "phần từ vựng này có thể thêm icon hoặc hình 2d được không"

### 3. Tiêu chí chấp nhận (Acceptance Criteria - Gherkin)
- **Scenario 1 (Mỗi thẻ từ vựng có hình minh họa 2D riêng biệt):**
  - **Given** người dùng mở mục "Kho Từ Vựng Trọng Tâm Unit 7" trong `Unit7Hub`
  - **When** quan sát đủ 16 thẻ từ vựng (`u7v_1` → `u7v_16`)
  - **Then** mỗi thẻ hiển thị một khung banner minh họa vector 2D sắc nét đúng chủ đề từng từ (không trùng lặp, không vỡ ảnh offline, phối màu dịu mắt theo bảng màu Nord).
- **Scenario 2 (Fallback an toàn & giữ nguyên chức năng phát âm):**
  - **Given** truyền một `vocabId` không hợp lệ hoặc `null`/`undefined` vào component minh họa 2D
  - **When** component render
  - **Then** hiển thị hình minh họa 2D mặc định an toàn không crash, đồng thời nút loa 🔊 và IPA/ví dụ trên thẻ hoạt động bình thường.

### 4. Liên kết liên quan (Traceability)
- Epic cha: [[EPIC-002-Unit7-Changes-Full-Curriculum]]
- Feature Spec: [[SPEC-008-Unit7-Vocab-2D-Illustrations]]
