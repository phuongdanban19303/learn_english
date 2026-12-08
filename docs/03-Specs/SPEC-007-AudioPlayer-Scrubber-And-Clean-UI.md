---
id: SPEC-007
status: approved
related_story: "[[US-007-AudioPlayer-Scrubber-And-Clean-UI]]"
created_at: 2026-12-08 14:10
tags: [spec, technical, audio-player, ui]
---

# Feature Specification: SPEC-007 — Thanh Kéo Thả Tua Audio & Gọn Giao Diện AudioTrackCard

### 1. Mục tiêu kỹ thuật (Technical Goal)
- Nâng cấp `src/components/AudioTrackCard.jsx` (và style slider trong `src/index.css`) để thay thanh tiến trình tĩnh theo câu bằng **thanh kéo thả `<input type="range">` mượt mà** hiển thị thời lượng thực `mm:ss / mm:ss` như trình phát video/podcast, đồng thời gỡ bỏ hoàn toàn UI phân vai nhân vật (`Giọng: Tự động phân vai giọng`, hộp `🎭 Nhân vật`, dãy pill `#1 Narrator...`, dòng `• Người nói`).

### 2. Hợp đồng giao diện & Hành vi (Contract)
- **Thanh kéo thả (Video-style Scrubber trong `AudioTrackCard.jsx`):**
  - Theo dõi state `currentTime` (giây) và `duration` (giây) từ sự kiện `onLoadedMetadata` và `onTimeUpdate` của thẻ `<audio>`.
  - Hiển thị `<input type="range" className="audio-scrubber" min={0} max={duration || 100} step={0.1} value={...} />` với phần đã phát tô màu Frost Teal (`#4c8fa8` → `#68a381`) trên nền rãnh `#1e242b` và nút tròn kéo thả (thumb) nổi rõ.
  - Khi người dùng kéo thả (`onChange` / `onInput`):
    - Với MP3 gốc: cập nhật trực tiếp `audioRef.current.currentTime = nextTime` và đồng bộ `currentLineIndex` tương ứng theo tỷ lệ `nextTime / duration`.
    - Với chế độ TTS dự phòng (không có MP3): thanh range kéo theo chỉ số câu `0 .. totalLines - 1` và nhảy câu tương ứng.
  - Hiển thị đồng hồ thời gian dạng `mm:ss / mm:ss` (dùng helper thuần `formatAudioTime(seconds)` có validate input `null`/`NaN`/âm -> `'00:00'`).
  - Nút `Tua Lùi` / `Tua Tới`: với MP3 gốc tua lùi `-5s` / tua tới `+5s` (clamp trong `[0, duration]`); với TTS lùi/tới 1 câu.
- **Lược bỏ phần phân vai nhân vật:**
  - Gỡ dropdown `Giọng:` / `Tự động phân vai giọng` ở góc phải trên (chỉ giữ cụm `Tốc độ: 0.8x | 1x | 1.2x`).
  - Gỡ khối `🎭 Nhân vật:` (`uniqueSpeakers`).
  - Gỡ dãy nút `#1 Narrator`, `#2 Narrator` bên dưới thanh tiến trình và dòng `• Người nói: ...`.
  - Giữ nguyên: Play/Pause, Dừng, Tua Lùi (`-5s`), Tua Tới (`+5s`), Về Đầu, nút Ẩn/Xem Lời Thoại (`defaultShowTranscript`), khung `AUDIOSCRIPT TOÀN BỘ` (Anh–Việt + nút `Tua đến đây` + nút loa 🔊 nghe từng câu).
- **Bảo toàn hệ màu Soft Dim Slate / Nord (`SPEC-003`) & `PROJECT_RULES.md`.**

### 3. Ràng buộc & Edge Cases
- Hàm `formatAudioTime(seconds)` phải xử lý an toàn `NaN`, `Infinity`, `null`, `undefined`, số âm -> trả về `'00:00'`.
- Khi audio chưa tải metadata (`duration === 0`), thanh range không bị `NaN` và vẫn khóa an toàn ở `0`.
- Không làm ảnh hưởng tới `Unit6Hub`, `Unit6WorkbookView`, `Unit7Hub`, `Unit7WorkbookView`.

### 4. Definition of Done (DoD)
- Unit test trong `tests/unit/audioTrackCardScrubber.test.js` kiểm tra:
  - `formatAudioTime` xử lý chuẩn các trường hợp bình thường & biên (`0`, `65`, `NaN`, `-5`, `null`).
  - `AudioTrackCard.jsx` có `<input` `type="range"` để kéo thả tua, hiển thị `formatAudioTime`, và **không còn** `Tự động phân vai giọng`, `Phân vai lồng tiếng`, `Nhân vật:`.
- `npm test`, `npm run lint`, `npm run build` PASS 100%.
