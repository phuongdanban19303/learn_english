---
id: PLAN-005
status: approved
related_spec: "[[SPEC-005-Unit7-Students-Book-Hub]]"
related_story: "[[US-005-Unit7-Students-Book-Hub]]"
created_at: 2026-12-08 11:28
tags: [plan, unit7, students-book]
---

# Plan: PLAN-005 — Triển khai SPEC-005 (Giao diện Unit 7 Student's Book Hub pp. 67–76)

> Kiểm tra phạm vi: Khớp 100% `SPEC-005-Unit7-Students-Book-Hub` (`status: approved`).

### Danh sách Task nguyên tử (<= 5 phút / task)

- **Task 1 (TDD RED — Viết test kiểm tra Unit7Hub coverage, ẩn đáp án trước khi nộp & Nord theme):**
  - **File tác động:** `tests/unit/unit7UiComponents.test.js`
  - **Hành động:** Viết unit test xác nhận `Unit7Hub.jsx` tồn tại, có đủ Book Switcher & 6 tab (`7A`, `7B`, `7C`, `7D`, `Review`, `Workbook`), truyền `defaultShowTranscript`, tuân thủ màu Soft Dim Slate / Nord (không có `#ffffff`/`#0ea5e9`/`#f43f5e`), có `onerror = null` và `speechService.speakSingleText`.
  - **Verify:** Chạy `node --test` → Xác nhận **FAIL (RED)**.

- **Task 2 (GREEN — Tạo khung `Unit7Hub.jsx`, Hero Banner, Book Switcher, Tabs & Tab 1 Getting Started + 7A):**
  - **File tác động:** `src/components/Unit7Hub.jsx`
  - **Hành động:** Dựng Hero Banner Unit 7 (Nord theme), Book Switcher (`📘 Sách Học Sinh` ↔ `📕 Sách Bài Tập`), lưới 6 tab gọn, toàn bộ Tab 1: Getting Started p.67, 6 trích dẫn người nổi tiếng (Ex 1b, 1c), Lý thuyết chuyên sâu Comparatives/Superlatives/`as...as` + ví dụ + Audio `07.01`, Ex 2a, 2b, 2d (`07.02`), Steven Adams & Selena Gomez (`07.03`, Ex 3c), Vocabulary `get` collocations (`07.04`, Ex 4a).
  - **Verify:** Chạy `npm run build`.

- **Task 3 (GREEN — Hoàn thiện Tab 2 `7B Health & used to` & Tab 3 `7C Everyday English`):**
  - **File tác động:** `src/components/Unit7Hub.jsx`
  - **Hành động:** Dựng đầy đủ bài đọc *Health: 1970s and TODAY* + Ex 1b–1d, Vocabulary Health collocations (`07.07`, Ex 2a–2b), Lý thuyết chuyên sâu `used to` + phát âm `07.08` + Ex 3b, 3e; và toàn bộ 7C: Vocabulary triệu chứng, Listening Leo Part 1 & 2 (`07.10`, `07.12`), Useful Language (`07.11`), Concern & Relief (`07.13`), Doctors' Questions (`07.14`, `07.15`), Pronunciation ngữ điệu ↗/↘ (`07.16`).
  - **Verify:** Chạy `npm run build`.

- **Task 4 (GREEN — Hoàn thiện Tab 4 `7D Skills for Writing` & Tab 5 `Review & Extension p.76`):**
  - **File tác động:** `src/components/Unit7Hub.jsx`
  - **Hành động:** Dựng Listening Jeff/Silvia/Lucas (`07.17`, Ex 1b–1c), Reading blog Sam *Living to Change* (Ex 2a–2b), Lý thuyết chi tiết Linking words + Ex 3a–3d + AI Writing Grader, và toàn bộ Review p.76 (Ex 1a, 1b, 2a, 2b, 3a, 3b, 3c Wordpower `change`). Mọi bài tập chỉ hiện đáp án & giải thích sau khi bấm Nộp Bài.
  - **Verify:** Chạy `node --test` và `npm run build`.
