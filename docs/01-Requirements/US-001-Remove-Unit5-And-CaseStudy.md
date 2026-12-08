---
id: US-001
status: approved
priority: high
moscow: must
epic: "[[EPIC-001-Light-UI-And-Scope-Cleanup]]"
source_verified: true
created_at: 2026-12-07 16:20
tags: [requirement, user-story, cleanup]
---

# User Story: US-001 — Xóa bỏ Unit 5 và Case Study Game

### 1. Tuyên ngôn (User Statement)
- **Là một:** Người học / Chủ dự án
- **Tôi muốn:** Xóa bỏ hoàn toàn Unit 5 và phần Case Study Game khỏi ứng dụng
- **Để tôi có thể:** Tập trung học trực tiếp vào Unit 6 trên một thanh điều hướng gọn gàng, không còn mục dư thừa.

### 2. Bằng chứng nguồn (Source Evidence)
- **Nguồn gốc trong `00-Inbox/`:** [[REQ-01-UI-Light-And-Cleanup]]
- **Trích nguyên văn câu gốc:**
  > "với cả xóa bỏ unit 5 với cả xóa bỏ phần case study game nữa"

### 3. Tiêu chí chấp nhận (Acceptance Criteria - Gherkin)
- **Scenario 1 (Điều hướng gọn nhẹ, không còn Unit 5 & Case Study):**
  - **Given** người dùng mở ứng dụng tại trang chủ
  - **When** trang tải xong thanh Header/Navbar và nội dung chính
  - **Then** không hiển thị nút/tab "Unit 5: Work & Jobs" hay "Case Study Game", giao diện hiển thị trực tiếp Unit 6: Problems & Advice.
- **Scenario 2 (Sạch mã nguồn & build ổn định):**
  - **Given** các component/data riêng của Unit 5 và Case Study đã được dọn dẹp
  - **When** chạy `npm run build` và `npm test`
  - **Then** không phát sinh lỗi import thiếu file, bundle gọn hơn và Unit 6 hoạt động bình thường.

### 4. Liên kết liên quan (Traceability)
- Epic cha: [[EPIC-001-Light-UI-And-Scope-Cleanup]]
- Feature Spec: [[SPEC-001-Remove-Unit5-And-CaseStudy]]
