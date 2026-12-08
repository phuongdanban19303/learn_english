<!--
===============================================================================
TÀI LIỆU NÀY LÀ GÌ?
Đây là file "Hiến pháp" (`AGENTS.md`) của khung dự án AI-Driven SDLC Template.
TÁC DỤNG:
- Là file luật bắt buộc mà mọi AI Coding Agent (Antigravity, Cursor, Copilot...)
  đọc đầu tiên khi mở workspace ở bất kỳ dự án mới nào.
- Khóa 4 nguyên tắc chống AI làm ẩu: Spec-First (`1 US = 1 SPEC`), TDD,
  No-Placeholder, Input Validation.
- Quy định chuẩn Clean Code, Context Hygiene và 3 Checkpoints Người–AI.
===============================================================================
-->

# AGENTS.md — Hiến Pháp & Luật Chơi Dự Án (AI-Driven Template)

---

## 1. Bối Cảnh Dự Án (Project Context)
- **Tên dự án:** `Adult English Arena (Empower B1) — Game_tieng_anh`
- **Tech Stack:**
  - **Frontend:** React 19 + Vite 8 (`./src/`), Lucide icons, Web Speech API (`SpeechSynthesis`), HTML5 Audio + VTT (`./public/audio/`), Oxlint (`npm run lint`)
  - **Backend:** Java 21 LTS (`./backend/`, package `com.english.arena`, port `8080` — AI Tutor / Grader)
  - **Testing:** `node --test` (`./tests/unit/`, `./tests/integration/`, chạy qua `npm test`)
- **Tài liệu quy tắc & đặc tả hiện có (đọc song song khi làm tính năng học liệu):**
  - `./PROJECT_RULES.md`: Bộ quy tắc bắt buộc về phủ kín 100% E-book (Student's Book + Workbook), Audio–Exercise pairing, chống vỡ ảnh, TTS/Audio gốc và checklist 5 bước trước bàn giao.
  - `./.gemini/rules/project_rules.md`: Quy tắc workspace cho Antigravity.
  - `./SPECIFICATION.md` & `./USER_STORIES_AND_PLAN.md`: SRS/GDD & User Stories hiện có của Unit 5–6.
- **Bộ não tri thức dự án (Obsidian Vault):** `./docs/`
  - Dữ liệu thô từ khách hàng: `./docs/00-Inbox/`
  - Yêu cầu nghiệp vụ: `./docs/01-Requirements/` (`EPIC-###`, `US-###`, MoSCoW)
  - Quyết định kiến trúc & Blueprint: `./docs/02-Design/` (`ADR-###`, `Blueprint`)
  - Đặc tả kỹ thuật: `./docs/03-Specs/` (`SPEC-###` theo chuẩn `1 US = 1 SPEC`)
  - Kế hoạch & Review code: `./docs/04-Development/` (`PLAN-###`, báo cáo review)
  - Báo cáo kiểm thử: `./docs/05-Testing/` (`TR-###`)
  - Vận hành & Bảo trì: `./docs/06-Maintenance/`
- **Quy tắc vệ sinh ngữ cảnh (Context Hygiene):** Bắt đầu truy vấn từ `./docs/_MOC.md`. Chỉ đọc đúng file `US-###`, `ADR-###`, `SPEC-###` và file mã nguồn (`./src/`, `./backend/src/`) liên quan trực tiếp tới task hiện tại; không nạp toàn bộ `./docs/` gây loãng ngữ cảnh.

---

## 2. Hard Rules (Luật Bất Khả Xâm Phạm)
Mọi AI Agent **BẮT BUỘC** tuân thủ 4 điều luật sau, không có ngoại lệ:

1. **Spec-First (Có Spec duyệt mới được code — `1 US = 1 SPEC`):**
   - TUYỆT ĐỐI KHÔNG viết code production vào `./src/` nếu chưa có file `SPEC-###` trong `./docs/03-Specs/` mang trạng thái `status: approved`.
   - Mỗi `SPEC-###` chỉ phục vụ đúng 1 `US-###` (Vertical Slice), không gom nhiều User Story vào 1 Spec.
   - Nếu `SPEC-###` đang là `status: draft` hoặc `reviewed` (hoặc chưa có Spec), Agent **PHẢI TỪ CHỐI** sinh code và dừng lại yêu cầu người dùng phê duyệt Spec trước.
2. **TDD (Test-Driven Development):**
   - Luôn viết Unit Test vào `./tests/` (xác nhận RED/fail trước) trước khi viết code tối thiểu ở `./src/` (GREEN), sau đó Refactor.
   - Không báo cáo hoàn thành nếu chưa chạy `npm test` và xác nhận test PASS 100%.
3. **No-Placeholder (Cấm viết code giữ chỗ):**
   - Cấm tuyệt đối các dòng `// TODO`, `// TBD`, `// implement later`, hoặc hàm rỗng chưa cài đặt logic.
4. **Input Validation (Bắt buộc kiểm tra đầu vào):**
   - Mọi hàm public hoặc API endpoint nhận dữ liệu từ bên ngoài đều phải kiểm tra kiểu dữ liệu, giá trị `null`/`undefined`, chuỗi rỗng và các trường hợp biên.

---

## 3. Chuẩn Clean Code & Bảo Mật
- **Guard Clauses:** Thoát sớm (`return` / `throw` sớm), tuyệt đối không lồng quá 2 tầng `if/else`.
- **No Magic Numbers:** Mọi con số hoặc chuỗi cố định có ý nghĩa nghiệp vụ phải đặt thành hằng số (`const`).
- **Tên rõ nghĩa:** Cấm đặt tên biến 1 ký tự (`o`, `u`, `p`, `x`...) trừ biến đếm vòng lặp ngắn.
- **Single Responsibility:** Tách riêng tính toán thuần (pure domain logic) khỏi side-effect (lưu DB, ghi log, gửi thông báo).
- **Bảo mật PII:** Không ghi SĐT/email/tên khách hàng vào log rõ; không lộ `error.stack` ra response API.

---

## 4. Quy Trình Git & Bảo Mật Kho Mã
- Làm việc trên branch riêng cho từng tính năng (`feature/...`), không commit trực tiếp lên `main` khi chưa được duyệt.
- **Atomic Commits:** Mỗi commit chỉ chứa một thay đổi logic rõ ràng (`feat:`, `fix:`, `test:`, `docs:`).
- CẤM tự ý chạy `git push --force`, xóa nhánh, hoặc đọc/sửa/commit file `.env` chứa bí mật.

---

## 5. Ranh Giới Người–AI (Human-in-the-loop Checkpoints)
Agent **PHẢI DỪNG LẠI** và xin xác nhận của con người tại 3 điểm kiểm soát sau:

1. **Checkpoint 1 — Duyệt Spec:** Sau khi tạo hoặc cập nhật `SPEC-###` trong `./docs/03-Specs/` ở trạng thái `draft`, dừng lại chờ con người đọc và đổi `status: approved`.
2. **Checkpoint 2 — Duyệt Plan:** Trước khi sửa hoặc tạo nhiều file code cùng lúc, phải tạo/trình bày `PLAN-###` (task <= 5 phút) trong `./docs/04-Development/` khớp phạm vi Spec và chờ người dùng đồng ý.
3. **Checkpoint 3 — Duyệt Diff / Merge:** Sau khi code và chạy `npm test` PASS xong, dừng lại để con người xem `git diff` trước khi merge vào `main`.

---

## 6. Phối Hợp Với Quy Tắc Học Liệu (`PROJECT_RULES.md`)
- Mọi tính năng mới hoặc chỉnh sửa logic dùng quy trình **Spec-First → Plan → TDD** ở trên (`docs/` + `tests/` + `AGENTS.md`).
- Riêng nội dung bài học, giao diện Audio/TTS, hình ảnh minh họa và kiểm tra phủ kín E-book Empower B1 **bắt buộc tuân thủ thêm 5 quy tắc trong `./PROJECT_RULES.md`** (Ghép cặp Audio–Bài tập, Zero Broken Images, Dual E-Book 100%, Modular Architecture, Pre-Delivery Self-Check).
