---
name: plan
description: Chia nhỏ một SPEC-### thành các bước thực thi ngắn (<= 5 phút/task), không placeholder.
---

<!--
TÀI LIỆU NÀY LÀ GÌ?
Là Skill `/plan` trong thư mục `.agent/skills/plan/` — hướng dẫn AI lập kế hoạch code theo từng task nhỏ.
TÁC DỤNG:
- Tránh tình trạng AI tự ý sửa hàng loạt file cùng lúc khó kiểm soát.
- Kiểm tra độ khớp phạm vi (`Spec == Plan`) trước khi chia task.
- Lưu kế hoạch thành `PLAN-###` vào `./docs/04-Development/` và dừng ở Checkpoint 2 chờ người duyệt.
-->

# Skill: `/plan` — Lập Kế Hoạch Triển Khai (Task Breakdown)

## Quy trình bắt buộc
1. **Kiểm tra điều kiện tiên quyết & độ khớp phạm vi (`Spec == Plan`):**
   - Đọc file `./docs/03-Specs/SPEC-###` mục tiêu. Nếu `status` chưa là `approved`, đánh dấu rõ đây là **Plan dự kiến** và **cấm viết code production** cho đến khi Spec được duyệt.
   - Kiểm tra xem phạm vi người dùng muốn code có khớp 100% với `SPEC-###` không. Nếu người dùng chỉ muốn làm 1 Story nhỏ trong khi `SPEC-###` đang gộp nhiều Story $\rightarrow$ **DỪNG LẠI báo lệch phạm vi và tách `SPEC` ra theo chuẩn `1 US = 1 SPEC` trước**, tuyệt đối không lập Plan làm dở dang một phần của Spec.
2. **Chia nhỏ thành các task nguyên tử (<= 5 phút/task):**
   - Mỗi task chỉ làm 1 việc rõ ràng (ví dụ: viết test RED cho validation, cài đặt validator, viết test happy path, cài đặt logic chính, refactor).
   - Mỗi task phải nêu rõ: **File tác động**, **Hành động cụ thể**, và **Cách kiểm chứng (Verify command)**.
3. **Cấm Placeholder:** Không viết task chung chung kiểu "implement logic" hay `// TODO`.
4. **Lưu & Checkpoint 2:** Lưu kế hoạch vào `./docs/04-Development/PLAN-###-<Ten>.md` và trình bày cho con người duyệt trước khi viết code.
