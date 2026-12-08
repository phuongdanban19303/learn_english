---
title: "Yêu cầu nâng cấp thanh tiến trình kéo thả Audio & bỏ phần phân role nhân vật"
date: 2026-12-08
attendees:
  - Product Owner (User)
source_type: chat-request
tags: [inbox, ui, audio-player]
---

# Yêu cầu thô từ người dùng

### 1. Nội dung nguyên văn từ người dùng
> "phần này cũng sửa lại giao diện cho tao 1 chút phần tiến trình nghe cho tao thanh kéo thả lên hoặc xuống để tua như các trình phát video khác đi, không cần phần phân role nhân vật nữa,"

### 2. Quan sát từ ảnh chụp màn hình đính kèm (`AudioTrackCard`)
- Góc trên phải đang có dropdown `Giọng: 🎭 Tự động phân vai giọng` gây thừa/cắt chữ.
- Khi có từ 2 người nói trở lên, xuất hiện hộp `🎭 Nhân vật: ...` phân vai không cần thiết.
- Phần tiến trình hiện dùng `<div>` tĩnh theo số câu và dãy nút `#1 Narrator`, `#2 Narrator`... thay vì thanh kéo thả (`<input type="range">`) kèm mốc thời gian `mm:ss / mm:ss` như trình phát video.
