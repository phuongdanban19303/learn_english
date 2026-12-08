---
id: TR-005
title: Test Report — Unit 7 Vocabulary 2D Flat Vector Illustrations
spec: "[[SPEC-008-Unit7-Vocab-2D-Illustrations]]"
plan: "[[PLAN-008-Unit7-Vocab-2D-Illustrations]]"
status: passed
date: 2026-12-08
---

# 🧪 Báo Cáo Kiểm Thử (`TR-005`) — Minh Họa 2D Cho 16 Thẻ Từ Vựng Unit 7

## 1. Phạm Vi Kiểm Thử
- **Đặc tả:** [[SPEC-008-Unit7-Vocab-2D-Illustrations]]
- **Kế hoạch:** [[PLAN-008-Unit7-Vocab-2D-Illustrations]]
- **Tệp mã nguồn đã tạo / chỉnh sửa:**
  - `src/components/VocabIllustration2D.jsx` (mới — 16 minh họa vector 2D phẳng cho `u7v_1`..`u7v_16` + fallback mặc định an toàn, bảng màu Nord/Soft Dim Slate, hỗ trợ `role="img"` và `aria-label`).
  - `src/components/Unit7Hub.jsx` (tích hợp `<VocabIllustration2D vocabId={v.id} label={v.word} />` vào đầu mỗi thẻ trong Kho Từ Vựng Trọng Tâm Unit 7).
  - `tests/unit/vocabIllustration2D.test.js` (mới — TDD RED -> GREEN).

## 2. Kết Quả Kiểm Thử Tự Động

| Hạng mục | Lệnh chạy | Kết quả | Chi tiết |
| :--- | :--- | :--- | :--- |
| **TDD RED (trước khi code)** | `node --test tests/unit/vocabIllustration2D.test.js` | **RED (2/2 fail)** | Xác nhận kiểm thử báo lỗi đúng trước khi tạo `VocabIllustration2D.jsx`. |
| **Unit Tests toàn dự án** | `node --test` | **PASS (19/19)** | 6/6 suites PASS (`SPEC-001`, `SPEC-003`, `SPEC-004`, `SPEC-005/006`, `SPEC-007`, `SPEC-008`), 0 fail. |
| **Static Lint (file thay đổi)** | `npx oxlint src/components/VocabIllustration2D.jsx src/components/Unit7Hub.jsx` | **PASS** | `0 warnings, 0 errors` (đã loại bỏ cảnh báo Fast Refresh `only-export-components`). |
| **Production Build** | `npm run build` | **PASS** | Vite 8.3.5 build thành công trong `1.17s` (`dist/assets/index-B8QKEl_Q.js` — 205.26 kB gzip). |

## 3. Kiểm Tra Quy Tắc (`AGENTS.md` & `PROJECT_RULES.md`)
- [x] **Zero Broken Images:** Sử dụng inline SVG vector 2D tự vẽ, không phụ thuộc ảnh ngoài, có nhánh `default` fallback cho `vocabId` lạ hoặc rỗng.
- [x] **Soft Dim Slate / Nord Palette:** Không chứa mã màu chói (`#ffffff`, `#070a12`, `#0ea5e9`, `#f43f5e`).
- [x] **Input Validation:** Xử lý an toàn khi `vocabId` hoặc `label` bị `null`/`undefined`/chuỗi rỗng.
- [x] **No-Placeholder:** Đủ 16 cảnh minh họa riêng biệt khớp 100% ngữ nghĩa từng từ vựng Unit 7 (`u7v_1` đến `u7v_16`).

## 4. Trạng Thái Bàn Giao
- **Kết luận:** Đạt chuẩn bàn giao **Checkpoint 3** — chờ người dùng tải lại trình duyệt (F5) và duyệt diff trước khi commit/merge.
