---
id: US-004
status: approved
priority: high
moscow: must
epic: "[[EPIC-002-Unit7-Changes-Full-Curriculum]]"
source_verified: true
created_at: 2026-12-08 11:25
tags: [requirement, user-story, unit7, audio, data]
---

# User Story: US-004 — Nạp 100% dữ liệu Unit 7, 21 Audio/Full Transcript & Chuyển đổi Unit 6 ↔ Unit 7

### 1. Tuyên ngôn (User Statement)
- **Là một:** Người học Cambridge Empower B1
- **Tôi muốn:** Có toàn bộ dữ liệu bài học/bài tập Unit 7 kèm 21 file audio MP3 gốc hiển thị sẵn toàn bộ Transcript (Anh–Việt) và chuyển đổi nhanh giữa Unit 6 và Unit 7 trên thanh điều hướng
- **Để tôi có thể:** Học đầy đủ mọi tài liệu từ 2 cuốn e-book mà không bị thiếu câu hỏi hay phải đoán lời thoại bài nghe.

### 2. Bằng chứng nguồn (Source Evidence)
- **Nguồn gốc trong `00-Inbox/`:** [[REQ-03-Unit7-Full-Curriculum]]
- **Trích nguyên văn câu gốc:**
  > "nhớ phải lấy hết tất cả các thông tin trong 2 sách ebook ra nhé, Phần bài nghe phải hiện toàn bộ Transcript ra"

### 3. Tiêu chí chấp nhận (Acceptance Criteria - Gherkin)
- **Scenario 1 (21 Audio MP3 gốc & Full Transcript hiển thị mặc định):**
  - **Given** người dùng mở bất kỳ bài nghe nào của Unit 7 (SB 07.01–07.17, WB 07.01–07.04)
  - **When** `AudioTrackCard` được hiển thị
  - **Then** trình phát sử dụng đúng file `.mp3` tại `public/audio/unit7/` và **hiển thị sẵn toàn bộ lời thoại Transcript** (Anh + Việt + nút 🔊 nghe từng câu) ngay trên giao diện (có thể thu gọn nếu muốn).
- **Scenario 2 (Dữ liệu 100% đầy đủ & chuyển đổi Unit 6 ↔ Unit 7):**
  - **Given** người dùng đang ở giao diện chính
  - **When** chọn tab `Unit 7: Changes` hoặc `Unit 6: Problems & Advice` trên `Navbar`
  - **Then** nội dung chuyển mượt mà giữa 2 Unit, giữ nguyên tổng điểm và giao diện Soft Dim Slate / Nord.

### 4. Liên kết liên quan (Traceability)
- Epic cha: [[EPIC-002-Unit7-Changes-Full-Curriculum]]
- Feature Spec: [[SPEC-004-Unit7-Data-Audio-And-Navigation]]
