---
name: test
description: Quy trình TDD chuẩn RED -> GREEN -> REFACTOR cho mọi tính năng mới hoặc sửa bug.
---

<!--
TÀI LIỆU NÀY LÀ GÌ?
Là Skill `/test` trong thư mục `.agent/skills/test/` — ép AI tuân thủ quy trình TDD.
TÁC DỤNG:
- Ngăn AI viết code xong rồi mới viết test qua loa để hợp thức hóa bug.
- Bắt buộc viết test FAIL trước (RED), code tối thiểu cho PASS (GREEN), rồi dọn code sạch (REFACTOR).
-->

# Skill: `/test` — Quy Trình TDD (RED → GREEN → REFACTOR)

> **Nguyên tắc sắt đá:** Không có dòng code production nào được viết nếu chưa có một bài test thất bại (RED) chứng minh tính năng đó chưa tồn tại.

## Bước 1: RED — Viết Test Thất Bại Trước
1. Dựa vào `./docs/03-Specs/SPEC-###` (mục Hợp đồng & Edge Cases), viết Unit Test bằng `assert` vào `./tests/`.
2. Chạy lệnh `npm test` (hoặc `node tests/...`).
3. **Xác nhận RED:** Bắt buộc phải thấy test **FAIL** đúng với lý do mong đợi.

## Bước 2: GREEN — Viết Code Tối Thiểu Để Test Xanh
1. Viết code vào `./src/` vừa đủ để toàn bộ test case ở Bước 1 chuyển sang **PASS**.
2. Không viết thừa tính năng ngoài Spec, không tối ưu sớm.
3. Chạy lại `npm test` và xác nhận tất cả đều PASS.

## Bước 3: REFACTOR — Dọn Sạch Code Smell
1. Kiểm tra lại code theo `AGENTS.md`: Guard Clauses (<= 2 tầng if/else), không Magic Numbers, không biến 1 ký tự, tách riêng pure logic với side-effect.
2. Chỉnh sửa cho sạch đẹp, chạy lại `npm test` lần cuối xác nhận vẫn **GREEN 100%**, và cập nhật `./docs/05-Testing/TR-###`.
