---
id: EPIC-001
status: approved
priority: high
moscow: must
created_at: 2026-12-07 16:20
tags: [requirement, epic]
---

# Epic: Làm gọn phạm vi Unit 6 & Thiết kế lại giao diện sáng vui tươi

### 1. Mục tiêu nghiệp vụ (Business Goal)
- Tập trung toàn bộ trải nghiệm học tập vào **Cambridge Empower B1 — Unit 6 (Problems & Advice)**, loại bỏ sự phân tâm từ Unit 5 và Case Study Game.
- Thay thế giao diện tối Cyber-Detective hiện tại bằng hệ thống giao diện **nền sáng, màu sắc vui tươi, bố cục gọn gàng và dễ đọc**.

### 2. Bằng chứng nguồn (Source Evidence)
- **Tài liệu nguồn:** [[REQ-01-UI-Light-And-Cleanup]]
- **Trích nguyên văn câu gốc:**
  > "mày sửa lại tao cái giao diện cho nó đẹp mắt hơn, dùng tone mày sáng vui tươi, Giao diện gọn gàng đẹp mắt, với cả xóa bỏ unit 5 với cả xóa bỏ phần case study game nữa"

### 3. Phạm vi (Scope)
- **Trong phạm vi (In Scope):**
  - Gỡ bỏ Unit 5 và Case Study Game khỏi ứng dụng (`US-001`).
  - Thiết kế lại toàn bộ UI/UX của Unit 6 (Theme CSS, Navbar, Hub, Workbook, AudioTrackCard, AiTutorModal) sang tone sáng vui tươi, gọn gàng (`US-002`).
- **Ngoài phạm vi (Out of Scope / Won't):**
  - Không thay đổi nội dung bài tập, đáp án, kịch bản nghe hay file audio gốc của Unit 6 trong `src/data/unit6Data.js` và `public/audio/unit6/`.
  - Không thay đổi logic backend Java trong `./backend/`.

### 4. Danh sách User Stories phân rã (Traceability)
- [[US-001-Remove-Unit5-And-CaseStudy]]
- [[US-002-Bright-Cheerful-Clean-UI]]
