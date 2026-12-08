
# 📜 QUY TẮC PHÁT TRIỂN DỰ ÁN (PROJECT DEVELOPMENT RULES)
> **Liên kết Governance**: Dự án áp dụng khung AI-Driven SDLC tại [`AGENTS.md`](./AGENTS.md) (`Spec-First` trong `docs/03-Specs/`, `Plan` trong `docs/04-Development/`, `TDD` trong `tests/`, và 3 Checkpoints Người–AI). File `PROJECT_RULES.md` này quy định các tiêu chuẩn bắt buộc về **học liệu Empower B1, Audio/TTS, hình ảnh và UI/UX**.

**Dự án**: Adult English Arena / Ứng Dụng Học Tiếng Anh Toàn Diện B1 (Empower B1)  
**Tài liệu tham chiếu chuẩn (BẮT BUỘC)**:  
- **Unit 5**:
  - `document/627_1- Empower 2nd B1 Student's Book.PDF.pdf` (Unit 5, pp. 47-56)
  - `document/627_5- Empower 2nd B1 Workbook.pdf` (Unit 5, pp. 32-33)
- **Unit 6 (MỚI TRIỂN KHAI 100% ĐẦY ĐỦ)**:
  - `document/unit6/unit6_Student's Book.PDF.pdf` (Unit 6, pp. 57-66)
  - `document/unit6/unit6_Workbook.pdf` (Unit 6, pp. 34-39)
  - Kho Audio gốc chuẩn: `public/audio/unit6/sb_06_01.mp3` -> `sb_06_19.mp3` & `wb_06_01.mp3` -> `wb_06_05.mp3` (Kèm timeline VTT)

---

## 1. NGUYÊN TẮC CỐT LÕI (CORE PRINCIPLES)

0. **KẾ HOẠCH TRIỂN KHAI & TIẾN ĐỘ**:
   - **Tạm dừng mở rộng Unit 5**: Dừng bổ sung Unit 5 theo chỉ đạo của người dùng.
   - **Tập trung làm Unit 6 khi có tài liệu**: Ngay khi người dùng tải tài liệu Unit 6 (Student's Book & Workbook), tập trung làm chuẩn chỉ, đầy đủ 100% tất cả bài tập từ đầu đến cuối không bỏ sót câu nào.

1. **BÀI TẬP PHẢI ĐẦY ĐỦ 100% THEO CẢ 2 CUỐN E-BOOK - TUYỆT ĐỐI KHÔNG BỎ SÓT**:
   - Toàn bộ bài tập và kiến thức trong cả 2 cuốn sách (Student's Book trang 47–56 và Workbook trang 32–33) **BẮT BUỘC PHẢI ĐƯỢC CHUYỂN THÀNH BÀI TẬP TƯƠNG TÁC ĐẦY ĐỦ**, có bao nhiêu bài phải làm bấy nhiêu bài:
     - **Student's Book**:
       + *Trang 47 (5 Getting Started)*: 1a Câu hỏi người lau kính; 1b Phân loại nghề thú vị/đáng sợ/nguy hiểm.
       + *Trang 48 (5A Vocabulary & Reading)*: 1c Ghép tiêu chí công việc; 2a & 2c Nối 4 nghề độc lạ; 2d Phân loại kinh nghiệm nghề (chef, gardener, cartoonist...) và câu hỏi đặc điểm.
       + *Trang 49 (5A Grammar & Listening & Speaking)*: 3 Listening (05.03 Alisha, Jason, Megan); 4a Ghép nghĩa modal verbs; 4b Phân biệt quy định nơi làm việc (Architects, Designers); 4d Quy tắc văn phòng, nhà hàng, ngân hàng, trường học; 5 Speaking 12 nghề nghiệp.
       + *Trang 50 (5B Speaking, Listening, Grammar)*: 1b Ghép nỗi lo tìm việc (3 tranh); 2 Listening (05.07 Sara, Marco, Kate); 3a Quy tắc `will` vs `might`; 3c Đáp lại tích cực nỗi lo tìm việc.
       + *Trang 51 (5B Reading & Vocabulary)*: Bài đọc công việc tương lai 2030; Cụm từ công sở (apply for a job, get a promotion, resign, get fired, retire).
       + *Trang 52 (5C Everyday English)*: 1 Listening (05.13 Tiệm hoa Rachel & Tina); 2 Conversation Skills: Trấn an (Reassurance); 3 Listening (05.15 Công việc của Tina).
       + *Trang 53 (5C Useful Language & Pronunciation)*: 4a Hoàn thành 9 câu đề nghị/gợi ý theo Audio 05.16; 4b Đánh dấu Offer (O) hay Suggestion (S); 5 Pronunciation (Audio 05.17 modal verbs nguyên âm /ʊ/).
       + *Trang 54 (5D Skills for Writing)*: 1 4 mẫu quảng cáo việc làm (Cuba Coffee, OWLS Bookshop, Babysitters, Events Assistant); 2 True/False thư xin việc của Penny Longwell.
       + *Trang 55 (5D Writing Skills)*: 3 Bố cục 7 phần của thư xin việc; 3b Phân loại thì hiện tại/quá khứ/kỹ năng; 3c Điền giới từ (apply for, at university, experience in/of, look forward to); 3d Sắp xếp thứ tự các đoạn thư; 4 Viết thư ứng tuyển.
       + *Trang 56 (Unit 5 Review & Extension)*: Toàn bộ bài tập ngữ pháp, từ vựng và Wordpower (`job` vs `work`).
     - **Workbook**:
       + *Trang 32 (Reading & Listening Extension)*: Bài đọc "Where to now?" (Malcolm, Cara, Freya, James); 1a Ghép người với tranh; 1b Bảng kiểm (tick boxes); 1c Câu hỏi đọc hiểu 1-5; 1d Viết đoạn văn về công việc yêu thích.
       + *Trang 33 (Review & Extension)*: 1 Grammar Sửa câu sai 1-6 (mustn't vs don't have to); 2 Vocabulary Sửa lỗi chính tả & từ vựng 1-6; 3 Wordpower job vs work (1-9); 2 Listening (05.04 Josh đánh giá Builder, Hairdresser, IT worker, Bank clerk).

2. **QUY ĐỊNH VỀ HÌNH ẢNH MINH HỌA TỪ VỰNG**:
   - **TỪ VỰNG PHẢI DÙNG ẢNH BÊN NGOÀI CHUYÊN NGHIỆP (Unsplash / High Quality Photography)**:
     - Tuyệt đối KHÔNG cắt ảnh cả trang sách e-book làm ảnh từ vựng.
     - Mỗi thẻ từ vựng nghề nghiệp (*chocolate taster, video game designer, private island caretaker, bed tester, software engineer, architect, factory worker, receptionist, pilot, nurse, police officer, vet...*) phải có một bức ảnh chụp thực tế sắc nét, đẹp mắt tương ứng từ nguồn ảnh chất lượng cao.

3. **QUY ĐỊNH VỀ ÂM THANH & PHÁT ÂM (AUDIO TTS & SFX)**:
   - Toàn bộ các nút loa phát âm (Speech Synthesis) phải hoạt động chuẩn 100%, có method `speakSingleText(text)` để đọc to từ vựng, câu ví dụ, câu thoại, bài nghe.
   - Hỗ trợ giọng đọc tiếng Anh bản xứ chuẩn xác và mượt mà trên mọi trình duyệt.

4. **QUY TẮC BẮT BUỘC CHO TOÀN BỘ CÁC BÀI TẬP NGHE (LISTENING AUDIO TRACKS)**:
   - **BẮT BUỘC PHẢI CÓ AUDIO PLAYER TRỰC QUAN TRÊN GIAO DIỆN**: Tuyệt đối không bao giờ đưa ra bài tập trắc nghiệm hay bảng kiểm checklist nghe (ví dụ Audio 05.13, Audio 05.15, Audio 05.16, Audio 05.07,...) mà thiếu Audio Player đi kèm.
   - Mỗi Audio Track phải có bộ điều khiển chuyên nghiệp:
     + Nút Phát (Play), Tạm dừng (Pause), Phát lại từ đầu (Replay).
     + Nút chọn tốc độ phát (0.8x Chậm, 1.0x Chuẩn, 1.2x Nhanh).
     + Khung hiển thị câu thoại đang phát trực tiếp với avatar/màu sắc phân vai từng nhân vật (Rachel, Tina, Marco, Sara,...).
     + Nút bật/mở rộng Lời thoại (Audioscript / Transcript) song ngữ Anh - Việt.
     + Icon loa 🔊 ở từng câu để người học có thể bấm nghe lại riêng từng câu thoại bất cứ lúc nào.
   - **QUY ĐỊNH BẮT BUỘC VỀ BỘ ĐIỀU KHIỂN & THANH TIẾN TRÌNH AUDIO / VIDEO (PLAYER CONTROLS & PROGRESS BAR)**:
     + Mọi bộ phát nghe Audio / Video hội thoại BẮT BUỘC phải trang bị đầy đủ:
       * **Nút Tạm Dừng & Tiếp Tục (Pause / Resume)**: Tạm dừng đúng câu đang phát và tiếp tục nghe tiếp khi nhấn lại mà không bị nhảy lại từ đầu.
       * **Nút Dừng Hẳn (Stop ⏹)**: Dừng hoàn toàn việc phát âm và reset tiến trình về câu đầu tiên.
       * **Nút Tua Lùi (Rewind ⏮️)**: Nhảy lùi về câu thoại liền trước đó.
       * **Nút Tua Tới (Forward ⏭️)**: Nhảy tiến tới câu thoại kế tiếp.
       * **Thanh Tiến Trình Tương Tác (Interactive Progress Bar / Scrubber)**:
         - Hiển thị trực quan tiến độ bài nghe theo phần trăm (%) và số thứ tự câu (`Câu X / Y`).
         - Cho phép người học **CLICK TRỰC TIẾP VÀO THANH TIẾN TRÌNH** (hoặc click vào từng mốc câu) để **tua / nhảy ngay lập tức đến câu thoại đó** mà không cần đợi phát tuần tự.
   - **QUY ĐỊNH ƯU TIÊN SỬ DỤNG FILE AUDIO GỐC (REAL AUDIO FILES PRIORITY)**:
     + Khi người dùng tải lên các file audio nghe thực tế (file `.mp3`, `.wav`, `.m4a`... trích xuất từ đĩa CD/giáo trình Cambridge):
       * **BẮT BUỘC ƯU TIÊN SỐ 1**: Lấy trực tiếp các file audio thật đó lắp vào đúng bài tập nghe tương ứng (ví dụ: Audio 05.03, 05.07, 05.13, 05.15, 05.16, 05.17, 05.18, và các Unit tiếp theo như Unit 6).
       * **Thư mục lưu trữ chuẩn**: Đặt toàn bộ file audio vào thư mục `public/audio/` (ví dụ: `public/audio/05.13.mp3`, `public/audio/06.01.mp3`...).
       * **CHỈ ĐƯỢC DÙNG AUDIO TỰ SINH (Speech Synthesis / TTS)**: Khi bài nghe đó KHÔNG có file audio thật đi kèm hoặc người dùng chưa tải lên.
       * Khi có file audio thật: Audio Player phát trực tiếp file âm thanh gốc với đầy đủ timeline, thanh tiến trình, tua câu và đồng bộ hiển thị lời thoại (Audioscript).
   - **QUY ĐỊNH BẮT BUỘC VỀ PHÂN VAI GIỌNG ĐỌC (MULTI-SPEAKER VOICE ACTING)**:
     + Với mọi bài nghe hội thoại từ 2 nhân vật trở lên (như Audio 05.13 Rachel & Tina, Audio 05.07 Sara - Marco - Kate, Audio 05.15, hội thoại đóng vai,...), **TUYỆT ĐỐI CẤM DÙNG 1 GIỌNG ĐỌC DUY NHẤT** cho tất cả các nhân vật.
     + **BẮT BUỘC PHẢI PHÂN VAI ĐỘC LẬP TỪNG GIỌNG NÓI**:
       * Mỗi nhân vật phải được gán một profile giọng đọc riêng biệt: giọng khác nhau (`voice`), kết hợp điều chỉnh cao độ (`pitch`) và tốc độ (`rate`) để thể hiện đúng cá tính từng người.
       * Trường hợp máy người dùng chỉ có 1 giọng nữ/1 giọng nam: **BẮT BUỘC phải biến điệu pitch & rate** (ví dụ: Rachel giọng trầm chín chắn `pitch: 0.90`, Tina giọng trẻ năng động `pitch: 1.18`), đảm bảo người nghe phân biệt được rõ ràng 2 người đang nói chuyện với nhau.
       * Khi người dùng bấm nút loa 🔊 ở từng câu thoại lẻ, câu đó phải phát đúng giọng của nhân vật đó.

5. **HỆ THỐNG AI & BACKEND JAVA 21**:
   - Backend Java chạy tại `http://localhost:8080` cung cấp REST API cho AI Chatbot, AI Chấm thư xin việc (Writing Grader) và AI Giải thích đáp án sai.
   - Khi nộp bất kỳ bài tập nào, BẮT BUỘC phải có hộp giải thích chi tiết đáp án đúng và lý do tại sao các phương án khác lại sai.

---

## 2. BỘ QUY TẮC KIỂM TRA & TRIỂN KHAI CHUẨN CHỈ (RIGOROUS QUALITY & VERIFICATION CHECKLIST)
> **YÊU CẦU BẮT BUỘC**: MỖI LẦN VIẾT CODE HAY BẮT ĐẦU MỘT TÁC VỤ MỚI, AGENT BẮT BUỘC PHẢI ĐỌC VÀ TUÂN THỦ NGHIÊM NGẶT 5 QUY TẮC DƯỚI ĐÂY:

### Quy Tắc 1: Ghép Cặp Bài Tập Đi Kèm Audio (Audio - Exercise Pairing Rule)
- **Tuyệt đối không bao giờ để một file Audio đứng trơ trọi một mình** mà thiếu phần bài tập tương tác đi kèm bên dưới.
- Bất kỳ khi nào đặt một component `AudioTrackCard`:
  1. Ngay bên dưới file Audio **bắt buộc phải có bài tập tương tác trực tiếp**: trắc nghiệm, nối 2 vế câu, điền từ, sắp xếp từ, bảng kiểm tra checklist hoặc phân loại âm.
  2. Mỗi bài tập phải có các nút bấm lựa chọn trực quan, tính điểm thưởng (+XP / +Điểm), nút "Nộp Bài", nút "Làm Lại".
  3. Khi nộp bài phải có phản hồi màu sắc (Xanh ✅ / Đỏ ❌), hộp giải thích ngữ pháp/ngữ cảnh chi tiết chuẩn Cambridge và icon loa 🔊 để nghe phát âm riêng từng câu đúng.
  4. Phần mô tả (`subtitle`) của AudioTrackCard phải nêu rõ ràng bài tập cần làm ngay phía dưới, không dùng câu hứa hẹn chung chung.

### Quy Tắc 2: Phòng Tránh Tuyệt Đối Lỗi Vỡ Ảnh (Zero Broken Images Rule)
- **Mọi thẻ `<img>` trên giao diện bắt buộc phải có cơ chế bảo vệ kép**:
  1. Nguồn ảnh chính phải ưu tiên ảnh gốc chất lượng cao trích xuất từ sách lưu trữ cục bộ trong thư mục `public/extracted_images/`.
  2. Bắt buộc phải có thuộc tính `onError`:
     ```jsx
     onError={(e) => {
       e.currentTarget.onerror = null; // Chống loop vô hạn
       e.currentTarget.src = FALLBACK_HERO_IMG; // Ảnh placeholder SVG nội bộ
     }}
     ```
  3. Tuyệt đối không dùng URL ngoài Internet (như Unsplash, imgur...) làm nguồn dự phòng duy nhất vì dễ bị lỗi kết nối/chặn mạng dẫn đến hiện icon ảnh vỡ.

### Quy Tắc 3: Phủ Kín 100% Cả 2 Cuốn Giáo Trình (Dual E-Book Full Coverage)
- Dự án luôn gồm 2 tài liệu song song: **Student's Book (Sách Học Sinh)** và **Workbook (Sách Bài Tập)**.
- Giao diện bài học **bắt buộc phải có thanh điều hướng hoặc nút chuyển đổi 2 cuốn sách (Book Switcher)** rõ ràng ở vị trí dễ nhìn nhất:
  - Nút chuyển đến `📘 Sách Học Sinh (Student's Book)`
  - Nút chuyển đến `📕 Sách Bài Tập (Workbook - Trọn bộ 100%)`
- Trước khi báo cáo hoàn thành bất kỳ Unit nào, phải đối chiếu từng trang PDF của cả 2 cuốn sách để bảo đảm: **Có bao nhiêu trang, bao nhiêu bài tập trong sách thì trên Web phải có bấy nhiêu bài tập tương tác, tuyệt đối không được bỏ sót bất kỳ câu nào.**

### Quy Tắc 4: Kiến Trúc Phân Hệ Module (Modular Architecture)
- Không nhồi nhét toàn bộ các bài tập của cả 2 cuốn sách vào một file duy nhất dẫn đến mã nguồn dài hàng nghìn dòng khó bảo trì.
- Các phân hệ lớn (như Sách Bài Tập Workbook 6 trang) phải tách thành các component chuyên biệt (ví dụ: `Unit6WorkbookView.jsx`), có thanh chọn trang (Trang 34, 35, 36, 37, 38, 39) rõ ràng, logic state tách bạch và dễ kiểm thử.

### Quy Tắc 5: Quy Trình Tự Kiểm Thử Trước Khi Bàn Giao (Pre-Delivery Self-Check)
Trước khi kết thúc câu trả lời hoặc báo cáo với người dùng, Agent phải tự kiểm tra 4 câu hỏi:
1. Có Audio Track nào trên màn hình bị thiếu bài tập bên dưới không?
2. Có thẻ ảnh nào chưa có `FALLBACK_SVG` và `e.currentTarget.onerror = null` không?
3. Bài tập của cả Student's Book và Workbook đã phủ kín 100% các trang chưa?
4. Các nút bấm nộp bài, tính điểm, phát âm TTS và SFX có hoạt động trơn tru không?
Chỉ khi cả 4 tiêu chí đều đạt chuẩn mới được bàn giao cho người dùng.

