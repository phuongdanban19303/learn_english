---
name: spec
description: Tạo file đặc tả kỹ thuật (SPEC-###) trong docs/03-Specs/ theo nguyên tắc 1 US = 1 SPEC ở trạng thái draft.
---

<!--
TÀI LIỆU NÀY LÀ GÌ?
Là Skill `/spec` trong thư mục `.agent/skills/spec/` — hướng dẫn từng bước cho AI Agent viết Đặc tả kỹ thuật.
TÁC DỤNG:
- Đảm bảo AI không nhảy cóc từ User Story sang viết code ngay.
- Khóa chặt nguyên tắc **1 User Story = 1 SPEC (Vertical Slice)** để tránh gom nhiều US vào 1 Spec gây loãng ngữ cảnh và lệch DoD.
- Ép AI đọc US-###, ADR-### và template chuẩn để viết đủ API Contract, Edge Cases, DoD rồi dừng ở Checkpoint 1.
-->

# Skill: `/spec` — Viết Đặc Tả Kỹ Thuật (Spec-First, 1 US = 1 SPEC)

## Quy trình bắt buộc
1. **Quy tắc sắt `1 US = 1 SPEC` (Vertical Slice):**
   - Mỗi `SPEC-###` chỉ phục vụ **đúng 1 User Story (`US-###`)** duy nhất.
   - Trường `related_story` trong frontmatter chỉ được trỏ tới 1 `[[US-###]]` mục tiêu.
   - CẤM tự ý gom nhiều `US-###` vào chung 1 file Spec (trừ khi người dùng yêu cầu rõ bằng văn bản).
2. **Đọc ngữ cảnh gốc:** Đọc đúng 1 User Story (`./docs/01-Requirements/US-###`) mục tiêu, các quyết định kiến trúc (`./docs/02-Design/ADR-###`) liên quan và template `./docs/99-Templates/T_Feature_Spec.md`.
3. **Xác định mã tiếp theo:** Kiểm tra `./docs/03-Specs/` để lấy số `SPEC-###` kế tiếp.
4. **Soạn thảo đặc tả đầy đủ cho đúng US mục tiêu:**
   - **Hợp đồng API / Interface:** Method, Endpoint, Request/Response payload và HTTP Status Code rõ ràng.
   - **Ràng buộc & Edge Cases:** Liệt kê cụ thể các lỗi validation (`null`, rỗng, sai kiểu, số lượng <= 0, trạng thái không hợp lệ...).
   - **Definition of Done (DoD):** Tiêu chí test và clean code khớp 100% phạm vi của Story đó.
5. **Đặt trạng thái an toàn:** Luôn đặt `status: draft` trong frontmatter.
6. **Checkpoint 1:** Dừng lại và yêu cầu con người rà soát, đổi sang `status: approved` trước khi sang bước `/plan` hoặc code.
