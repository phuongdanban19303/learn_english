---
id: PLAN-008
status: approved
related_spec: "[[SPEC-008-Unit7-Vocab-2D-Illustrations]]"
related_story: "[[US-008-Unit7-Vocab-2D-Illustrations]]"
created_at: 2026-12-08 14:21
tags: [plan, vocabulary, illustration-2d]
---

# Plan: PLAN-008 — Triển khai SPEC-008 (16 hình minh họa 2D cho từ vựng Unit 7)

### Danh sách Task nguyên tử (<= 5 phút / task)
- **Task 1 (TDD RED):** Viết `tests/unit/vocabIllustration2D.test.js` kiểm tra đủ 16 ID `u7v_1`–`u7v_16` khớp `unit7Data.vocabulary`, có `role="img"` / `aria-label`, không dùng màu cấm Nord, và `Unit7Hub.jsx` render `<VocabIllustration2D`. Chạy `node --test` xác nhận FAIL (RED).
- **Task 2 (GREEN — VocabIllustration2D.jsx):** Vẽ đủ 16 hình vector 2D phẳng (Nord palette, có fallback an toàn cho `vocabId` không hợp lệ).
- **Task 3 (GREEN — Unit7Hub.jsx):** Gắn `<VocabIllustration2D vocabId={v.id} label={v.word} />` vào phần đầu mỗi thẻ từ vựng Unit 7.
- **Task 4 (Verify):** Chạy `node --test`, `npm run lint`, `npm run build` PASS 100%, lưu `docs/05-Testing/TR-005-Unit7-Vocab-2D.md`.
