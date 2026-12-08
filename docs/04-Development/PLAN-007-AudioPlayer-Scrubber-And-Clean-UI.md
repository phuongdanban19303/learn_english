---
id: PLAN-007
status: approved
related_spec: "[[SPEC-007-AudioPlayer-Scrubber-And-Clean-UI]]"
related_story: "[[US-007-AudioPlayer-Scrubber-And-Clean-UI]]"
created_at: 2026-12-08 14:12
tags: [plan, audio-player, ui]
---

# Plan: PLAN-007 — Triển khai SPEC-007 (Thanh kéo thả Audio & Gỡ phân vai nhân vật)

### Danh sách Task nguyên tử (<= 5 phút / task)
- **Task 1 (TDD RED):** Viết `tests/unit/audioTrackCardScrubber.test.js` kiểm tra `formatAudioTime`, `clampSeekTime`, `<input type="range">` scrubber và xác nhận không còn UI phân vai nhân vật. Chạy `node --test` xác nhận FAIL (RED).
- **Task 2 (GREEN — Pure Utils & Slider CSS):** Tạo `src/utils/audioTime.js` (validate input đầy đủ) và thêm style `.audio-scrubber` (Nord theme) vào `src/index.css`.
- **Task 3 (GREEN — AudioTrackCard.jsx):** Thay thanh tiến trình bằng `<input type="range">` kéo thả mượt kèm đồng hồ `mm:ss / mm:ss`, tua `-5s`/`+5s`, gỡ dropdown chọn giọng, hộp phân vai và dãy pill `#1 Narrator...`.
- **Task 4 (Verify):** Chạy `node --test`, `npm run lint`, `npm run build` PASS 100%, lưu `docs/05-Testing/TR-004-AudioPlayer-Scrubber.md`.
