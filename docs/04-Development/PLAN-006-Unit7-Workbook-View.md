---
id: PLAN-006
status: approved
related_spec: "[[SPEC-006-Unit7-Workbook-View]]"
related_story: "[[US-006-Unit7-Workbook-View]]"
created_at: 2026-12-08 11:28
tags: [plan, unit7, workbook]
---

# Plan: PLAN-006 — Triển khai SPEC-006 (Giao diện Unit 7 Workbook View pp. 40–45)

> Kiểm tra phạm vi: Khớp 100% `SPEC-006-Unit7-Workbook-View` (`status: approved`).

### Danh sách Task nguyên tử (<= 5 phút / task)

- **Task 1 (GREEN — Dựng `Unit7WorkbookView.jsx` cho trang 40, 41, 42):**
  - **File tác động:** `src/components/Unit7WorkbookView.jsx`
  - **Hành động:** Dựng Header Workbook Unit 7 (Nord Terracotta theme), thanh chọn 6 trang (`p40`–`p45`) và đầy đủ bài tập tương tác p.40 (bảng 3 thành phố 1a, sắp xếp câu 1b, `get` collocations 2a–2b), p.41 (Health collocations 1a–1b, sửa 10 lỗi `used to` 2a, chia 8 câu `used to` 2b), p.42 (WB Audio `07.01`–`07.03` kèm Full Transcript, Ex 1a–1e, Pronunciation 2a). Không hiện đáp án trước khi nộp; giải thích chi tiết sau khi nộp.
  - **Verify:** Chạy `npm run build`.

- **Task 2 (GREEN — Hoàn thiện trang 43, 44, 45 của `Unit7WorkbookView.jsx`):**
  - **File tác động:** `src/components/Unit7WorkbookView.jsx`
  - **Hành động:** Dựng đầy đủ p.43 (blog `NICOLA123` Ex 1a–1b, *How I became a top chef* Ex 2a, Writing Sophia Ex 3a + AI Grader), p.44 (Reading Extension Kimi Tanaka 100 tuổi Ex 1a–1d), p.45 (WB Audio `07.04` họp lớp 20 năm Ex 2a–2b + Review p.45: Grammar sửa 6 câu, Vocabulary sửa 5 câu, Wordpower `change` nối 7 câu).
  - **Verify:** Chạy `node --test` → **PASS 100%**.

- **Task 3 (REFACTOR & VERIFY — Kiểm tra toàn diện & Báo cáo TR-003):**
  - **File tác động:** `docs/05-Testing/TR-003-Unit7-Full-Curriculum.md`, `docs/_MOC.md`
  - **Hành động:** Chạy `node --test`, `npm run lint`, `npm run build`; đối chiếu 5 quy tắc `PROJECT_RULES.md` + 4 yêu cầu người dùng (100% 2 sách, Full Transcript hiện sẵn, mọi bài tập tự làm không lộ đáp án + giải thích chi tiết, lý thuyết ngữ pháp chuyên sâu có ví dụ).
  - **Verify:** Tất cả test, lint và build đều PASS 100%, dừng tại Checkpoint 3.
