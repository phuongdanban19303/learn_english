---
id: SPEC-001
status: approved
related_story: "[[US-001-Remove-Unit5-And-CaseStudy]]"
created_at: 2026-12-07 16:20
tags: [spec, technical, cleanup]
---

# Feature Specification: SPEC-001 — Xóa bỏ Unit 5 và Case Study Game

### 1. Mục tiêu kỹ thuật (Technical Goal)
- Loại bỏ hoàn toàn Unit 5 (`Unit5Hub`) và Case Study Game (`ListeningB1Game`, `ListeningB2Game`) khỏi `App.jsx`, `Navbar.jsx` và dọn sạch các file chỉ thuộc riêng 2 phân hệ này trong `src/` mà không ảnh hưởng tới `Unit6Hub` hay các service dùng chung.

### 2. Phạm vi thay đổi file & Contract (Contract)
- **Cập nhật điều hướng & Root App:**
  - `src/App.jsx`:
    - Chỉ render `<Navbar />` và `<Unit6Hub onScoreUpdate={handleScoreUpdate} />`.
    - Bỏ state `activeSkill`, `activeLevel`, `summaryResult`, `gameKey` và các import `Unit5Hub`, `ListeningB1Game`, `ListeningB2Game`, `SummaryModal`.
  - `src/components/Navbar.jsx`:
    - Bỏ các nút chọn `Unit 5: Work & Jobs` và `Case Study Game`.
    - Chỉ hiển thị nhận diện thương hiệu gọn gàng (`Cambridge Empower B1 • Unit 6`) và huy hiệu điểm `totalScore`.
- **Dọn bỏ file không còn sử dụng (chỉ thuộc Unit 5 & Case Study):**
  - `src/components/Unit5Hub.jsx`
  - `src/components/GrammarTheorySection.jsx`
  - `src/data/unit5Data.js`
  - `src/components/ListeningB1Game.jsx`, `src/components/ListeningB2Game.jsx`
  - `src/data/listeningB1Data.js`, `src/data/listeningB2Data.js`
  - `src/components/AudioPlayerBar.jsx`, `src/components/HintModal.jsx`, `src/components/SummaryModal.jsx`
- **Giữ nguyên tuyệt đối (Shared & Unit 6):**
  - `src/components/Unit6Hub.jsx`, `src/components/Unit6WorkbookView.jsx`, `src/components/AudioTrackCard.jsx`, `src/components/AiTutorModal.jsx`
  - `src/data/unit6Data.js`, `src/services/*`

### 3. Ràng buộc & Edge Cases
- Không được xóa nhầm component dùng chung bởi Unit 6 (`AiTutorModal`, `AudioTrackCard`, `speechService`, `soundEffects`, `aiEvaluationService`).
- Nếu người dùng cũ còn key `adult_english_score` trong `localStorage`, vẫn đọc và cộng điểm bình thường không gây crash khi khởi động.
- Không còn import chết trỏ tới các file đã xóa.

### 4. Definition of Done (DoD)
- Unit test trong `tests/` xác nhận `App` / `Navbar` không còn tham chiếu Unit 5 hay Case Study Game.
- `npm test` PASS 100%, `npm run build` PASS 100%, `npm run lint` không phát sinh lỗi mới.
- Mở ứng dụng vào thẳng Unit 6 với Header gọn sạch.
