---
id: EPIC-002
status: approved
priority: high
moscow: must
created_at: 2026-12-08 11:25
tags: [requirement, epic, unit7]
---

# Epic: EPIC-002 — Triển khai trọn bộ Unit 7: Changes (Student's Book + Workbook + 21 Audio MP3/VTT)

### 1. Mục tiêu nghiệp vụ (Business Goal)
- Số hóa 100% nội dung kiến thức, lý thuyết ngữ pháp chuyên sâu kèm ví dụ, toàn bộ bài tập tương tác và 21 bài nghe gốc (kèm full transcript hiển thị sẵn) của **Cambridge Empower Pre-intermediate / B1 — Unit 7: Changes** từ cả 2 cuốn sách (`stuendent_book_unit7.pdf` và `worksbook_unit7.pdf`).
- Bảo đảm **100% bài tập đều có giao diện để người học tự làm** (không lộ sẵn đáp án), chỉ chấm điểm và hiển thị **giải thích chi tiết lý do chọn đáp án** sau khi nộp bài.

### 2. Bằng chứng nguồn (Source Evidence)
- **Tài liệu nguồn:** [[REQ-03-Unit7-Full-Curriculum]]
- **Trích nguyên văn câu gốc:**
  > "làm tao unit7 nhé , nhớ phải lấy hết tất cả các thông tin trong 2 sách ebook ra nhé, Phần bài nghe phải hiện toàn bộ Transcript ra, các bài tập phải có phần để làm chứ không hiện đáp án ra luôn, và phải có phần giải thích tại sao chọn, Phần lý thuyết về ngữ pháp cũng cần chi tiết hơn và có ví dụ nữa nhé"

### 3. Phạm vi (Scope)
- **Trong phạm vi (In Scope):**
  - Kho dữ liệu `unit7Data.js`, 21 file MP3/VTT gốc trong `public/audio/unit7/`, hiển thị toàn bộ transcript mặc định trên `AudioTrackCard`, và bộ chuyển đổi Unit 6 ↔ Unit 7 trên `Navbar`/`App` (`US-004` / `SPEC-004`).
  - Toàn bộ giao diện học tập & bài tập tương tác 100% của **Student's Book Unit 7 (pp. 67–76)** kèm lý thuyết ngữ pháp chi tiết có ví dụ (`US-005` / `SPEC-005`).
  - Toàn bộ giao diện bài tập tương tác 100% của **Workbook Unit 7 (pp. 40–45)** kèm WB Audio 07.01–07.04 (`US-006` / `SPEC-006`).
- **Ngoài phạm vi (Out of Scope / Won't):**
  - Không thay đổi nội dung bài tập hay audio của Unit 6.
  - Không thay đổi hệ màu Soft Dim Slate / Nord đã chốt ở `SPEC-003`.

### 4. Danh sách User Stories phân rã (Traceability — `1 US = 1 SPEC`)
- [[US-004-Unit7-Data-Audio-And-Navigation]] → [[SPEC-004-Unit7-Data-Audio-And-Navigation]]
- [[US-005-Unit7-Students-Book-Hub]] → [[SPEC-005-Unit7-Students-Book-Hub]]
- [[US-006-Unit7-Workbook-View]] → [[SPEC-006-Unit7-Workbook-View]]
