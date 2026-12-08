---
id: SPEC-008
status: approved
related_story: "[[US-008-Unit7-Vocab-2D-Illustrations]]"
created_at: 2026-12-08 14:15
tags: [spec, technical, vocabulary, illustration-2d]
---

# Feature Specification: SPEC-008 — Hình Minh Họa 2D Vector Cho 16 Thẻ Từ Vựng Unit 7

### 1. Mục tiêu kỹ thuật (Technical Goal)
- Tạo component chuyên biệt `src/components/VocabIllustration2D.jsx` cung cấp **16 hình minh họa vector 2D phẳng (Flat 2D SVG Illustration)** thiết kế riêng cho từng từ vựng `u7v_1` → `u7v_16` của Unit 7, phối màu đồng bộ Soft Dim Slate / Nord (`#1e242b`, `#27303a`, `#4c8fa8`, `#68a381`, `#d0a45c`, `#dfa092`), tải tức thì 100% offline và không bao giờ bị vỡ ảnh.
- Tích hợp `<VocabIllustration2D vocabId={v.id} label={v.word} />` vào phần đầu của từng thẻ trong mục **Kho Từ Vựng Trọng Tâm Unit 7** tại `src/components/Unit7Hub.jsx`.

### 2. Hợp đồng thiết kế 16 hình 2D (`VocabIllustration2D.jsx`)
- **Props:** `{ vocabId, label }` (có Guard Clause kiểm tra `typeof vocabId !== 'string'` hoặc không khớp key -> trả về hình 2D mặc định).
- **Danh sách 16 minh họa 2D riêng biệt:**
  1. `u7v_1` (`get divorced`): Hai chiếc nhẫn / trái tim tách đôi nhẹ nhàng.
  2. `u7v_2` (`get support`): Hai bàn tay nâng đỡ & vầng sáng ấm.
  3. `u7v_3` (`get an offer`): Thư mời chính thức kèm huy hiệu dấu tích xanh.
  4. `u7v_4` (`get paid`): Ví tiền & đồng xu vàng / tờ tiền lương.
  5. `u7v_5` (`get on well with`): Hai nhân vật cười thân thiện & biểu tượng trái tim hòa hợp.
  6. `u7v_6` (`get in touch with`): Điện thoại & 2 bong bóng chat kết nối.
  7. `u7v_7` (`get to know`): Hai nhân vật chào hỏi làm quen cùng tia sáng kết nối.
  8. `u7v_8` (`get engaged / get married`): Nhẫn kim cương & cặp nhẫn cưới lấp lánh.
  9. `u7v_9` (`keep in shape / get fit`): Quả tạ dumbbell & thanh năng lượng thể lực.
  10. `u7v_10` (`have a healthy diet`): Bát salad rau củ, cà rốt và quả táo tươi.
  11. `u7v_11` (`suffer from stress / heart disease`): Đường nhịp tim ECG & đám mây tia sét stress.
  12. `u7v_12` (`allergic to`): Hạt đậu phộng / trứng kèm vòng tròn cảnh báo dị ứng.
  13. `u7v_13` (`lack of sleep / Vitamin D`): Mặt trăng đêm khuya + mặt trời Vitamin D.
  14. `u7v_14` (`put on weight / lose weight`): Cân sức khỏe 2D với mũi tên tăng/giảm.
  15. `u7v_15` (`get a prescription / take pills`): Tờ đơn thuốc `Rx` & viên thuốc con nhộng 2 màu.
  16. `u7v_16` (`a rash / a temperature / the flu`): Nhiệt kế báo sốt & vết phát ban chấm đỏ.
- **Export phụ phục vụ kiểm thử:** `SUPPORTED_VOCAB_2D_IDS` (mảng 16 ID chuẩn).

### 3. Ràng buộc & Edge Cases
- Không dùng mã màu chói/neon (`#ffffff`, `#0ea5e9`, `#f43f5e`), giữ bảng màu Soft Dim Slate / Nord dịu mắt (`#242d37`, `#2b404c`, `#4c8fa8`, `#8abfd1`, `#68a381`, `#a3cfb6`, `#d0a45c`, `#f3dfb8`, `#c26a6d`, `#dfa092`, `#e5e9f0`).
- Mỗi SVG có `role="img"` và `aria-label={label || vocabId}` đảm bảo chuẩn accessibility.
- Không làm vỡ layout grid thẻ từ vựng trên màn hình nhỏ/lớn.

### 4. Definition of Done (DoD)
- Unit test `tests/unit/vocabIllustration2D.test.js` xác nhận đủ 16 ID `u7v_1`–`u7v_16` khớp 100% với `unit7Data.vocabulary`, không chứa màu cấm Nord, và `Unit7Hub.jsx` render `<VocabIllustration2D`.
- `npm test`, `npm run lint`, `npm run build` PASS 100%.
