---
name: review-api-vn
description: Checklist review API/Service theo chuẩn dự án Việt Nam (validate input, mã lỗi tiếng Việt rõ ràng, bảo mật, Clean Code).
---

<!--
TÀI LIỆU NÀY LÀ GÌ?
Là Skill `/review-api-vn` — bộ checklist kiểm toán code API & Service trước khi merge.
TÁC DỤNG:
- Giúp con người và AI rà chéo 4 mặt: Validate input, Mã lỗi tiếng Việt, Bảo mật PII/SQLi, Clean Code.
- Lưu báo cáo review vào `./docs/04-Development/` trước Checkpoint 3.
-->

# Skill: `/review-api-vn` — Checklist Review Code Chuẩn Dự Án VN

Khi review một endpoint hoặc hàm service, kiểm tra lần lượt đủ 4 hạng mục dưới đây và ghi rõ **ĐẠT** / **CHƯA ĐẠT**:

## 1. Validate Input (Kiểm tra đầu vào)
- [ ] Có kiểm tra `null` / `undefined` cho `req.body` hoặc tham số đầu vào không?
- [ ] Có kiểm tra kiểu dữ liệu (`typeof`), chuỗi rỗng (`.trim().length === 0`), số âm/bằng 0 hoặc quá độ dài cho phép không?

## 2. Mã lỗi & Thông báo Tiếng Việt rõ ràng
- [ ] Có trả đúng HTTP Status Code (`400`, `401`, `403`, `404`, `409`, `500`) thay vì trả chung chung `200` hay `500` không?
- [ ] Thông báo lỗi (`message`) có viết bằng tiếng Việt có dấu, rõ ràng và có mã lỗi hằng số (`INVALID_INPUT`, `ORDER_NOT_FOUND`...) không?

## 3. Bảo mật & Chống lộ thông tin nhạy cảm
- [ ] Có trả nguyên `error.stack`, câu SQL, hoặc biến môi trường ra response không?
- [ ] Có nối chuỗi SQL trực tiếp hay ghi PII (SĐT, tên khách) vào application log không?

## 4. Clean Code (`AGENTS.md`)
- [ ] Có dùng Guard Clauses, loại bỏ Magic Numbers, không đặt tên biến 1 ký tự và tách thuần logic khỏi side-effect không?

## 5. Lưu báo cáo
- [ ] Lưu kết quả review vào `./docs/04-Development/` trước **Checkpoint 3 (Duyệt Diff / Merge)**.
