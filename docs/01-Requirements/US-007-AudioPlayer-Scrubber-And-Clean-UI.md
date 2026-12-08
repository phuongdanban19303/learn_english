---
id: US-007
status: approved
priority: high
moscow: must
epic: "[[EPIC-002-Unit7-Changes-Full-Curriculum]]"
source_verified: true
created_at: 2026-12-08 14:10
tags: [requirement, user-story, audio-player, ui]
---

# User Story: US-007 — Thanh kéo thả tua Audio dạng trình phát video & Bỏ phần phân vai nhân vật

### 1. Tuyên ngôn (User Statement)
- **Là một:** Người học nghe bài Audio trong ứng dụng
- **Tôi muốn:** Có thanh kéo thả (slider/scrubber) mượt như trình phát video để kéo tua tiến/lùi thời gian trực tiếp và lược bỏ toàn bộ phần phân vai/chọn giọng nhân vật thừa thãi
- **Để tôi có thể:** Điều khiển bài nghe trực quan, tua đúng đoạn cần nghe nhanh chóng trên giao diện gọn đẹp.

### 2. Bằng chứng nguồn (Source Evidence)
- **Nguồn gốc trong `00-Inbox/`:** [[REQ-04-AudioPlayer-Range-Scrubber-Cleanup]]
- **Trích nguyên văn câu gốc:**
  > "phần này cũng sửa lại giao diện cho tao 1 chút phần tiến trình nghe cho tao thanh kéo thả lên hoặc xuống để tua như các trình phát video khác đi, không cần phần phân role nhân vật nữa,"

### 3. Tiêu chí chấp nhận (Acceptance Criteria - Gherkin)
- **Scenario 1 (Thanh kéo thả mượt như trình phát video):**
  - **Given** người dùng mở bất kỳ `AudioTrackCard` nào có file MP3 gốc (hoặc TTS)
  - **When** kéo/thả con trượt trên thanh tiến trình (range slider)
  - **Then** audio tua ngay lập tức đến thời điểm tương ứng, hiển thị đồng hồ thời gian `mm:ss / mm:ss` rõ ràng, và vẫn đồng bộ highlight câu đang phát trong khung Audioscript bên dưới.
- **Scenario 2 (Giao diện gọn, bỏ phần phân vai nhân vật):**
  - **Given** người dùng nhìn vào thanh điều khiển của `AudioTrackCard`
  - **When** card được hiển thị
  - **Then** không còn dropdown `Giọng: Tự động phân vai giọng`, không còn hộp `🎭 Nhân vật`, không còn dãy nút `#1 Narrator`, `#2 Narrator` và không còn dòng `• Người nói: ...`; giữ lại đầy đủ Play/Pause, Dừng, Tua lùi (-5s), Tua tới (+5s), Về đầu, Tốc độ (`0.8x / 1x / 1.2x`), nút Ẩn/Hiện Lời thoại và nút loa 🔊 nghe từng câu.

### 4. Liên kết liên quan (Traceability)
- Epic cha: [[EPIC-002-Unit7-Changes-Full-Curriculum]]
- Feature Spec: [[SPEC-007-AudioPlayer-Scrubber-And-Clean-UI]]
