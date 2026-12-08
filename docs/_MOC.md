---
id: MOC-GAME-TIENG-ANH
project: "Adult English Arena (Empower B1) - Game_tieng_anh"
description: Bản đồ điều hướng tri thức dự án (Map of Content)
last_updated: 2026-12-08
---

<!--
===============================================================================
TÀI LIỆU NÀY LÀ GÌ?
File `_MOC.md` (Map of Content) — bản đồ mục lục trung tâm của Vault `./docs/`.
TÁC DỤNG:
- Là điểm xuất phát đầu tiên cho cả lập trình viên và AI Agent (Context Hygiene).
- Liên kết xuyên suốt chuỗi truy xuất ngược:
  `00-Inbox` -> `01-Requirements` -> `02-Design` -> `03-Specs` -> `04-Development` -> `05-Testing`.
===============================================================================
-->

# 🗺️ BẢN ĐỒ TRI THỨC DỰ ÁN (`_MOC`)

> Khi bắt đầu dự án mới, thêm các `[[wikilink]]` tương ứng vào từng phân hệ bên dưới để Obsidian Graph View hiển thị đầy đủ bản đồ liên kết.

## 📥 0. Dữ liệu thô đầu vào (`00-Inbox/`)
- [[REQ-01-UI-Light-And-Cleanup]] — Yêu cầu làm mới giao diện sáng vui tươi & xóa bỏ Unit 5, Case Study Game
- [[REQ-02-Calm-Eye-Friendly-Theme]] — Yêu cầu giao diện nền dịu mắt, màu trầm tính và nổi bật nội dung chính
- [[REQ-03-Unit7-Full-Curriculum]] — Yêu cầu triển khai trọn bộ Unit 7 (Changes) từ 2 e-book & 21 file Audio
- [[REQ-04-AudioPlayer-Range-Scrubber-Cleanup]] — Yêu cầu thanh kéo thả tua Audio & bỏ phần phân vai nhân vật
- [[REQ-05-Unit7-Vocab-2D-Illustrations]] — Yêu cầu thêm minh họa 2D trực quan cho 16 thẻ Từ Vựng Unit 7

## 📌 1. Yêu cầu & Nghiệp vụ (`01-Requirements/`)
- Tài liệu gốc hiện có ở thư mục gốc: `../PROJECT_RULES.md`, `../SPECIFICATION.md`, `../USER_STORIES_AND_PLAN.md`
- [[EPIC-001-Light-UI-And-Scope-Cleanup]]
  - [[US-001-Remove-Unit5-And-CaseStudy]]
  - [[US-002-Bright-Cheerful-Clean-UI]]
  - [[US-003-Calm-Eye-Friendly-Theme]]
- [[EPIC-002-Unit7-Changes-Full-Curriculum]]
  - [[US-004-Unit7-Data-Audio-And-Navigation]]
  - [[US-005-Unit7-Students-Book-Hub]]
  - [[US-006-Unit7-Workbook-View]]
  - [[US-007-AudioPlayer-Scrubber-And-Clean-UI]]
  - [[US-008-Unit7-Vocab-2D-Illustrations]]

## 📐 2. Thiết kế & Kiến trúc (`02-Design/`)
- *(Chưa có — thêm `[[ADR-001-...]]` và `[[Architecture-Blueprint]]` khi có quyết định kiến trúc mới.)*

## ⚙️ 3. Đặc tả kỹ thuật (`03-Specs/` — Chuẩn `1 US = 1 SPEC`)
- [[SPEC-001-Remove-Unit5-And-CaseStudy]] *(status: approved)*
- [[SPEC-002-Bright-Cheerful-Clean-UI]] *(status: approved)*
- [[SPEC-003-Calm-Eye-Friendly-Theme]] *(status: approved — Phương án B)*
- [[SPEC-004-Unit7-Data-Audio-And-Navigation]] *(status: approved)*
- [[SPEC-005-Unit7-Students-Book-Hub]] *(status: approved)*
- [[SPEC-006-Unit7-Workbook-View]] *(status: approved)*
- [[SPEC-007-AudioPlayer-Scrubber-And-Clean-UI]] *(status: approved)*
- [[SPEC-008-Unit7-Vocab-2D-Illustrations]] *(status: approved)*

## 💻 4. Phát triển, Kiểm thử & Vận hành (`04-Development/`, `05-Testing/`, `06-Maintenance/`)
- [[PLAN-001-Remove-Unit5-And-CaseStudy]] *(status: draft — Checkpoint 2)*
- [[PLAN-002-Bright-Cheerful-Clean-UI]] *(status: approved)*
- [[PLAN-003-Calm-Eye-Friendly-Theme]] *(status: approved)*
- [[TR-002-Calm-Slate-Theme]] *(status: passed)*
- [[PLAN-004-Unit7-Data-Audio-And-Navigation]] *(status: approved)*
- [[PLAN-005-Unit7-Students-Book-Hub]] *(status: approved)*
- [[PLAN-006-Unit7-Workbook-View]] *(status: approved)*
- [[TR-003-Unit7-Full-Curriculum]] *(status: passed)*
- [[PLAN-007-AudioPlayer-Scrubber-And-Clean-UI]] *(status: approved)*
- [[TR-004-AudioPlayer-Scrubber]] *(status: passed)*
- [[PLAN-008-Unit7-Vocab-2D-Illustrations]] *(status: approved)*
- [[TR-005-Unit7-Vocab-2D]] *(status: passed)*
