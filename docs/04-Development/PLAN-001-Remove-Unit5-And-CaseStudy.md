---
id: PLAN-001
status: approved
related_spec: "[[SPEC-001-Remove-Unit5-And-CaseStudy]]"
related_story: "[[US-001-Remove-Unit5-And-CaseStudy]]"
created_at: 2026-12-07 16:22
tags: [plan, cleanup]
---

# Plan: PLAN-001 — Triển khai SPEC-001 (Xóa bỏ Unit 5 & Case Study Game)

> Kiểm tra phạm vi: Khớp 100% `SPEC-001-Remove-Unit5-And-CaseStudy` (`status: approved`).

### Danh sách Task nguyên tử (<= 5 phút / task)

- **Task 1 (TDD RED — Viết test kiểm tra điều hướng & sạch mã nguồn):**
  - **File tác động:** `tests/unit/appNavigationAndCleanup.test.js`
  - **Hành động:** Viết test đọc/kiểm tra `src/App.jsx`, `src/components/Navbar.jsx`, và xác nhận các file thuộc Unit 5 & Case Study không còn tồn tại / không còn được import trong `src/`.
  - **Verify:** Chạy `node --test` → Xác nhận **FAIL (RED)** trước khi sửa code.

- **Task 2 (GREEN — Gọn hóa `App.jsx` & `Navbar.jsx`):**
  - **File tác động:** `src/App.jsx`, `src/components/Navbar.jsx`, `src/components/AiTutorModal.jsx`
  - **Hành động:**
    - `src/App.jsx`: Chỉ render `Navbar` và `Unit6Hub`, gỡ import và state của Unit 5 & Case Study.
    - `src/components/Navbar.jsx`: Gỡ tab "Unit 5: Work & Jobs" và "Case Study Game", giữ lại brand Cambridge Empower B1 Unit 6 và badge tổng điểm `totalScore`.
    - `src/components/AiTutorModal.jsx`: Cập nhật lời chào & câu hỏi gợi ý mặc định từ Unit 5 sang Unit 6 (Imperative, `should`, `to + V`, bài viết khuyên giải 6D).
  - **Verify:** Chạy `node --test` (kiểm tra phần App/Navbar pass).

- **Task 3 (GREEN — Xóa hẳn file Unit 5 & Case Study khỏi `src/`):**
  - **File tác động (xóa):**
    - `src/components/Unit5Hub.jsx`, `src/components/GrammarTheorySection.jsx`, `src/data/unit5Data.js`
    - `src/components/ListeningB1Game.jsx`, `src/components/ListeningB2Game.jsx`, `src/data/listeningB1Data.js`, `src/data/listeningB2Data.js`
    - `src/components/AudioPlayerBar.jsx`, `src/components/HintModal.jsx`, `src/components/SummaryModal.jsx`
  - **Verify:** Chạy `node --test` → **PASS 100%**, chạy `npm run build` và `npm run lint` xác nhận không còn import gãy.
