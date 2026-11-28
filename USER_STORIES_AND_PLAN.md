# 📋 ĐẶC TẢ USER STORIES & KẾ HOẠCH TRIỂN KHAI HỆ THỐNG
## Ứng Dụng Học Tiếng Anh Toàn Diện B1 - Cambridge Empower (Unit 5: Work and Jobs)

---

## MỤC LỤC
1. [Tổng Quan Bài Học (Curriculum Scope)](#1-tổng-quan-bài-học)
2. [Phân Tích Kiến Trúc: Có Cần Code Back-end Không? (Java Backend Analysis)](#2-phân-tích-kiến-trúc-backend)
3. [Danh Sách User Stories Chi Tiết](#3-danh-sách-user-stories-chi-tiết)
   - [Epic 1: Học Lý Thuyết, Từ Vựng Minh Họa & Bài Tập Ngữ Pháp Chuyên Sâu](#epic-1-học-lý-thuyết--từ-vựng-minh-họa)
   - [Epic 2: Luyện Kỹ Năng Nghe & Phát Âm Trọng Âm](#epic-2-luyện-kỹ-năng-nghe--phát-âm-trọng-âm)
   - [Epic 3: Luyện Kỹ Năng Nói & AI Chấm Phát Âm/Ngữ Pháp](#epic-3-luyện-kỹ-năng-nói--ai-chấm-phát-âmngữ-pháp)
   - [Epic 4: Luyện Kỹ Năng Đọc & Phân Tích Cấu Trúc](#epic-4-luyện-kỹ-năng-đọc--phân-tích-cấu-trúc)
   - [Epic 5: Luyện Kỹ Năng Viết & AI Grader Chấm Điểm Thư Xin Việc](#epic-5-luyện-kỹ-năng-viết--ai-grader-chấm-điểm-thư-xin-việc)
   - [Epic 6: Hệ Thống AI Chatbot & Giải Thích Chi Tiết Đáp Án](#epic-6-hệ-thống-ai-chatbot--giải-thích-chi-tiết-đáp-án)
4. [Thiết Kế Kiến Trúc Hệ Thống (Fullstack Architecture)](#4-thiết-kế-kiến-trúc-hệ-thống)
5. [Đặc Tả API Backend (Java Spring Boot 3)](#5-đặc-tả-api-backend-java)
6. [Kế Hoạch Triển Khai Chi Tiết (Implementation Roadmap)](#6-kế-hoạch-triển-khai-chi-tiết)

---

## 1. TỔNG QUAN BÀI HỌC

Bài học được thiết kế chuẩn hóa theo **Cambridge English Empower B1 - Unit 5: Work and Jobs**, chia thành 2 phần lớn theo đúng yêu cầu:

### Phần 1: Lessons 5A & 5B (Cốt lõi Ngôn ngữ & Nghề nghiệp)
1. **Từ vựng (5–7 phút)**: Từ vựng về nghề nghiệp, môi trường làm việc (*software engineer, factory worker, manager, flexible hours, work abroad...*). Kèm mẹo áp dụng đặt câu với mục tiêu nghề nghiệp cá nhân.
2. **Ngữ pháp (5 phút)**:
   - Khả năng & Nghĩa vụ: `must`, `have to`, `can` (khẳng định, phủ định `don't have to` vs `mustn't`, câu hỏi).
   - Dự đoán & Kế hoạch tương lai: `will`, `might`, `won't`.
   - Bài tập vận dụng: Điền từ, đổi thể câu, đặt câu hỏi và mở rộng 4 câu.
3. **Phát âm & Nghe (5 phút)**: Nhấn âm từ nhiều âm tiết (*teacher, factory, engineer, politician*), nghe audio bài 5A/5B nhận biết trọng âm.
4. **Luyện nói (5 phút)**: Hội thoại ngắn phỏng vấn công việc, điều kiện làm việc, đổi vai và biến tấu có AI check độ chính xác.
5. **Đọc & Viết (5–7 phút)**: Đọc văn bản Lesson 5B, highlight modal verbs; viết đoạn văn 3-4 câu mô tả công việc mong muốn.

### Phần 2: Lessons 5C & 5D (Everyday English & Kỹ năng Viết thực tế)
1. **Nghe & Tiếng Anh giao tiếp hàng ngày (10 phút)**: Đưa ra và đáp lại đề nghị, gợi ý (*Offers and Suggestions* như *"Can I help you?"*, *"Would you like...?"*, audio 05.16, 05.17).
2. **Ngôn ngữ hữu ích (5–7 phút)**: Phân biệt đề nghị Trang trọng (Formal) vs Thân mật (Informal).
3. **Trả lời đề nghị (7–10 phút)**: Chấp nhận lịch sự (*"That'd be great, thank you!"*) hoặc từ chối khéo léo (*"No, it's fine, really."*), thực hành đóng vai (roleplay).
4. **Phát âm (5 phút)**: Nguyên âm ngắn /ʊ/ trong các modal verbs (*should, would, could*).
5. **Viết đơn xin việc (5–10 phút)**: Viết thư ứng tuyển / Email xin việc (*Job application letter/email*) theo mẫu quảng cáo tuyển dụng thực tế.

---

## 2. PHÂN TÍCH KIẾN TRÚC: CÓ CẦN CODE BACK-END KHÔNG?

### Đánh giá bài toán:

| Tiêu chí | Phương án 1: Thuần Front-End (Client-Only) | Phương án 2: Fullstack với Backend Java (Spring Boot) |
| :--- | :--- | :--- |
| **Bảo mật API Key của AI** | ❌ **Cực kỳ nguy hiểm**: Buộc phải để API Key (Gemini, OpenAI) ở trình duyệt -> người dùng F12 là lấy cắp được key. | ✅ **Bảo mật tuyệt đối**: API Key lưu ở backend (`application.yml` / biến môi trường), frontend chỉ gọi qua backend proxy. |
| **Chức năng AI Chấm Bài Viết (Writing)** | ⚠️ Phải gọi trực tiếp AI từ client; khó kiểm soát prompt injection, giới hạn token, và rate-limit. | ✅ **Mạnh mẽ & Chuyên nghiệp**: Backend chuẩn hóa System Prompt, phân tích bài viết theo 4 tiêu chí CEFR B1, lưu lịch sử bài viết. |
| **Chức năng AI Kiểm tra Phát âm & Luyện Nói** | ⚠️ Web Speech API chỉ nhận diện text cơ bản, không phân tích được lỗi ngữ âm chuyên sâu hay ngữ điệu. | ✅ Kết hợp Web Speech API (nhanh) với backend AI phân tích độ chính xác cấu trúc ngữ pháp và độ mạch lạc của câu trả lời. |
| **Chức năng AI Giải thích chi tiết đáp án sai** | ⚠️ Phải nhúng toàn bộ logic giải thích tĩnh vào file JS (nặng client) hoặc gọi AI trực tiếp từ browser. | ✅ Backend có cache lời giải thích, tự động gọi AI sinh giải thích theo ngữ cảnh khi người dùng chọn đáp án lạ. |
| **Lưu trữ tiến độ học tập (Progress)** | ⚠️ Chỉ lưu trên `localStorage` (mất khi xóa cache, đổi máy không đồng bộ được). | ✅ Lưu trữ Database (H2 Database cho dev, PostgreSQL/MySQL cho production), đồng bộ điểm số, streak, bài viết đã chấm. |
| **Công nghệ người dùng yêu cầu** | Không tận dụng được môi trường Java có sẵn. | ✅ Máy tính đã có sẵn **Java 21 LTS** (`C:\Program Files\Java\jdk-21`), cực kỳ lý tưởng để dựng **Spring Boot 3 REST API**. |

### 🎯 KẾT LUẬN & ĐỀ XUẤT:
> **BẮT BUỘC NÊN CÓ BACK-END BẰNG JAVA.**  
> Lý do then chốt: Các tính năng AI mà bạn yêu cầu (*AI check nói, AI Chatbot tư vấn bài học, AI chấm bài viết, AI giải thích đáp án sai*) đều yêu cầu gọi AI Model một cách an toàn và có hệ thống prompt chuyên sâu. Code backend bằng **Java 21 + Spring Boot 3** sẽ tạo nên một hệ thống EdTech hoàn chỉnh, bảo mật và chuẩn quy mô doanh nghiệp.
> 
> *Chiến lược triển khai linh hoạt*:
> - **Giai đoạn 1**: Xây dựng toàn bộ giao diện bài học, lý thuyết, hình ảnh minh họa và logic bài tập trên React (có sẵn mock explanation và Web Speech API cho client).
> - **Giai đoạn 2**: Khởi tạo Backend Java Spring Boot 3 gọn gàng, tích hợp Gemini API để xử lý AI Chatbot, AI Writing Evaluator, và AI Auto-Explanation.

---

## 3. DANH SÁCH USER STORIES CHI TIẾT

### EPIC 1: HỌC LÝ THUYẾT & TỪ VỰNG MINH HỌA (THEORY & VOCABULARY)

#### US-01: Học Lý Thuyết Ngữ Pháp Tương Tác
- **Là một**: Người học tiếng Anh trình độ B1.
- **Tôi muốn**: Được xem lý thuyết giải thích chi tiết, trực quan về `must`, `have to`, `can` (nghĩa vụ, bắt buộc, khả năng) và `will`, `might`, `won't` (dự đoán, khả năng tương lai) trước khi làm bài tập.
- **Để**: Tôi hiểu rõ bản chất sự khác nhau giữa `must` vs `have to`, và `mustn't` (cấm đoán) vs `don't have to` (không cần thiết).
- **Tiêu chí chấp nhận (Acceptance Criteria)**:
  - Bảng so sánh trực quan ngữ pháp kèm ví dụ song ngữ Anh - Việt.
  - Có các thẻ ghi nhớ (Cheat Sheet) cho các bẫy ngữ pháp thường gặp trong Empower B1.
  - Có nút nghe phát âm mẫu cho các câu ví dụ chuẩn ngữ điệu.

#### US-02: Học Từ Vựng Nghề Nghiệp Kèm Ảnh Minh Họa
- **Là một**: Người học tiếng Anh.
- **Tôi muốn**: Xem danh sách các từ vựng nghề nghiệp và điều kiện làm việc trong Unit 5 kèm hình ảnh minh họa chất lượng cao, định nghĩa, phiên âm IPA và audio phát âm.
- **Để**: Tôi ghi nhớ nhanh bằng thị giác và liên tưởng thực tế.
- **Tiêu chí chấp nhận (Acceptance Criteria)**:
  - Flashcard hoặc Grid tương tác gồm: Tên nghề, Hình ảnh thực tế, Phiên âm, Ví dụ câu.
  - Mini-task: Nhập 1 câu áp dụng từ vựng đó vào mục tiêu nghề nghiệp cá nhân (có AI gợi ý câu mẫu).

#### US-02B: Bài Tập Ngữ Pháp Thực Hành Chuyên Sâu (Lồng Ghép 100% Từ Vựng Bài Học)
- **Là một**: Người học tiếng Anh.
- **Tôi muốn**: Thực hành làm các bài tập ngữ pháp chuyên sâu về `must`, `have to`, `can` và `will`, `might`, trong đó **toàn bộ câu hỏi đều phải áp dụng các từ vựng nghề nghiệp và bối cảnh công việc đã học trong Unit 5**.
- **Để**: Tôi vừa củng cố vững chắc cấu trúc ngữ pháp, vừa nhuần nhuyễn cách kết hợp từ vựng nghề nghiệp trong giao tiếp thực tế.
- **Tiêu chí chấp nhận (Acceptance Criteria)**:
  - **Dạng 1 - Điền vào chỗ trống (Fill-in-the-blanks)**: Chọn hoặc điền modal verbs thích hợp vào câu mô tả nghĩa vụ/khả năng của các nghề nghiệp cụ thể (*Ví dụ: "A software engineer [has to] update their skills continuously.", "Factory workers [mustn't] enter the danger zone without protective gear."*).
  - **Dạng 2 - Chuyển khẳng định sang phủ định (Positive to Negative)**: Chuyển đổi câu và phân biệt chính xác sự khác nhau cốt lõi giữa `mustn't` (cấm đoán) vs `don't have to` (không bắt buộc), `will` vs `won't`.
  - **Dạng 3 - Tạo câu hỏi (Question Formation)**: Sắp xếp từ hoặc viết câu hỏi phỏng vấn công việc (*"Do you have to work shifts?", "What will you do if you get promoted?"*).
  - **Dạng 4 - Mở rộng viết 4 câu (4-sentence Career Expansion)**: Viết 4 câu tự do sử dụng các cấu trúc trên để mô tả công việc hiện tại hoặc kế hoạch tương lai, có hệ thống phản hồi/chấm điểm.
  - **Phản hồi tức thì**: BẮT BUỘC hiển thị giải thích chi tiết khi nộp bài; các câu làm sai phải chỉ rõ lý do sai (ví dụ: nhầm lẫn giữa cấm đoán và không bắt buộc).

---

### EPIC 2: LUYỆN KỸ NĂNG NGHE & PHÁT ÂM (LISTENING & PRONUNCIATION)

#### US-03: Nhận Diện Trọng Âm Từ Nhiều Âm Tiết
- **Là một**: Người học.
- **Tôi muốn**: Làm bài tập phân biệt trọng âm của các từ vựng nghề nghiệp (nhấn âm 1: *'teacher, 'factory*; nhấn âm 2/3: *en'gineer, poli'tician*).
- **Để**: Tôi phát âm đúng chuẩn và nghe hiểu tự nhiên hơn.
- **Tiêu chí chấp nhận**:
  - Giao diện kéo thả hoặc bấm chọn âm tiết mang trọng âm chính (Primary Stress).
  - Nghe audio phát âm của từ và nhận phản hồi đúng/sai ngay lập tức.

#### US-04: Luyện Nghe Tình Huống Đề Nghị & Gợi Ý (Everyday English 5C)
- **Là một**: Người học.
- **Tôi muốn**: Nghe đoạn hội thoại mô phỏng audio 05.16 & 05.17 về cách đưa ra lời đề nghị giúp đỡ và gợi ý (*Offers & Suggestions*).
- **Để**: Phân biệt ngữ điệu trang trọng (Formal) và thân mật (Informal).
- **Tiêu chí chấp nhận**:
  - Audio Player tích hợp (tốc độ 0.8x, 1.0x, tua lại 5s, waveform).
  - Bài tập điền từ còn thiếu vào transcript hội thoại.
  - Phân loại câu: Formal hay Informal.

---

### EPIC 3: LUYỆN KỸ NĂNG NÓI CÙNG TRỢ LÝ AI (SPEAKING & AI ACCURACY CHECK)

#### US-05: Đóng Vai Hội Thoại & Nhận Diện Giọng Nói (Speaking Roleplay)
- **Là một**: Người học.
- **Tôi muốn**: Thực hành đóng vai trong bài hội thoại phỏng vấn công việc và đề nghị giúp đỡ bằng micrô máy tính.
- **Để**: Tăng phản xạ nói và nói trôi chảy các cấu trúc `must`, `have to`, `can`, `will`, `might`.
- **Tiêu chí chấp nhận**:
  - Trình duyệt bật Web Speech API nhận diện giọng nói khi người học bấm giữ nút Mic.
  - Hệ thống hiển thị đoạn text người học vừa nói và so sánh với câu mẫu.
  - **AI Speaking Evaluator**: Chấm điểm độ tương đồng (Accuracy Score 0-100%), chỉ ra từ phát âm sai hoặc từ bị thiếu.

#### US-06: Luyện Phát Âm Nguyên Âm Modal Verbs (/ʊ/)
- **Là một**: Người học.
- **Tôi muốn**: Luyện tập phát âm chuẩn nguyên âm ngắn /ʊ/ trong các từ `should`, `would`, `could`.
- **Để**: Không bị phát âm sai thành âm dài /uː/ hay đọc rõ chữ "l".
- **Tiêu chí chấp nhận**:
  - So sánh trực quan khẩu hình và cách đọc.
  - Bài tập đọc câu: *"Would you like some tea?"*, *"You should take a break."* có AI phản hồi độ chuẩn.

---

### EPIC 4: LUYỆN KỸ NĂNG ĐỌC & TƯ DUY CẤU TRÚC (READING)

#### US-07: Đọc Hiểu & Tương Tác Văn Bản Lesson 5B
- **Là một**: Người học.
- **Tôi muốn**: Đọc bài đọc về nghề nghiệp trong tương lai (Lesson 5B), có tính năng highlight tương tác để gạch chân các câu chứa modal verbs (`must`, `have to`, `can`, `will`, `might`).
- **Để**: Nâng cao kỹ năng đọc lướt (skimming) và quét thông tin (scanning).
- **Tiêu chí chấp nhận**:
  - Bài đọc trình bày đẹp, kèm hình ảnh minh họa bối cảnh tương lai.
  - Chế độ click vào câu để phân tích loại modal verb được sử dụng.
  - 3-5 câu hỏi trắc nghiệm đọc hiểu (Comprehension Checks) có giải thích chi tiết.

---

### EPIC 5: LUYỆN KỸ NĂNG VIẾT & AI GRADER (WRITING & AI EVALUATION)

#### US-08: Viết Đoạn Văn Mô Tả Công Việc (Job Description)
- **Là một**: Người học.
- **Tôi muốn**: Viết đoạn văn ngắn 3-4 câu mô tả một công việc yêu thích hoặc không thích, sử dụng đúng các cấu trúc nghĩa vụ và khả năng.
- **Để**: Thực hành vận dụng ngữ pháp vào ngữ cảnh viết thực tế.
- **Tiêu chí chấp nhận**:
  - Khung soạn thảo văn bản có đếm từ và hiển thị cấu trúc gợi ý.
  - Nút *"Gửi AI chấm bài"* (Submit to AI Grader).

#### US-09: Viết Đơn / Email Xin Việc Chuẩn (Job Application Letter)
- **Là một**: Người học.
- **Tôi muốn**: Viết một lá thư hoặc email xin việc dựa trên thông tin quảng cáo tuyển dụng mẫu (Job Advertisement).
- **Để**: Nắm vững văn phong chuyên nghiệp, cách mở đầu, giới thiệu kinh nghiệm, và kết thư lịch sự.
- **Tiêu chí chấp nhận**:
  - Mẫu Job Ad mẫu hiển thị bên cạnh để người học đối chiếu.
  - **AI Grader**:
    + Chấm điểm tổng quan theo chuẩn CEFR B1.
    + Nhận xét chi tiết 4 tiêu chí: *Bố cục (Structure), Ngữ pháp (Grammar), Từ vựng công sở (Vocabulary), Văn phong trang trọng (Tone)*.
    + Đưa ra bản sửa lỗi (Corrected Version) và giải thích tại sao nên sửa như vậy.

---

### EPIC 6: TRỢ LÝ AI CHATBOT & HỆ THỐNG GIẢI THÍCH ĐÁP ÁN (AI TUTOR & DETAILED EXPLANATIONS)

#### US-10: AI Chatbot Trợ Giảng Trong Bài Học (In-Lesson AI Tutor)
- **Là một**: Người học.
- **Tôi muốn**: Có một cửa sổ Chatbot AI luôn sẵn sàng ở góc màn hình để hỏi bất kỳ câu hỏi nào về từ vựng, ngữ pháp hoặc thắc mắc về bài tập đang làm.
- **Để**: Tôi được giải đáp ngay tức thì như có gia sư 1-1 mà không cần rời khỏi màn hình học.
- **Tiêu chí chấp nhận**:
  - Nút bật/tắt cửa sổ Chat AI nổi (Floating Widget).
  - Có các câu hỏi gợi ý nhanh (Quick prompts: *"Giải thích giúp tôi khác biệt giữa must và have to"*, *"Cho ví dụ về might"*).
  - AI trả lời ngắn gọn, thân thiện, song ngữ Anh - Việt.

#### US-11: Giải Thích Chi Tiết Từng Câu Hỏi Khi Nộp Bài
- **Là một**: Người học.
- **Tôi muốn**: Khi bấm "Nộp bài" cho bất kỳ phần bài tập trắc nghiệm nào, hệ thống không chỉ báo đúng/sai mà phải giải thích rõ ràng tại sao đáp án đó đúng, và đặc biệt là **tại sao đáp án tôi chọn lại sai**.
- **Để**: Tôi rút kinh nghiệm ngay và không lặp lại lỗi sai đó nữa.
- **Tiêu chí chấp nhận**:
  - Hộp giải thích màu sắc rõ ràng (Xanh: Đúng, Đỏ/Cam: Sai & Cần lưu ý).
  - Trích dẫn trực tiếp quy tắc ngữ pháp trong giáo trình Cambridge Empower B1.

---

## 4. THIẾT KẾ KIẾN TRÚC HỆ THỐNG (FULLSTACK ARCHITECTURE)

```
+-----------------------------------------------------------------------------------+
|                           CLIENT (Browser / React 19 + Vite)                      |
|                                                                                   |
|  [Navbar: Skills & Progress]  [Theory & Flashcards]  [4-Skill Interactive Panels] |
|  [Web Speech API (Mic Input)] [Waveform Audio Player] [In-Lesson AI Chat Widget]  |
+------------------------------------------+----------------------------------------+
                                           | HTTP REST / JSON
                                           v
+-----------------------------------------------------------------------------------+
|                        BACKEND (Java 21 LTS / Spring Boot 3.x)                    |
|                                                                                   |
|  +-------------------------+  +------------------------+  +--------------------+  |
|  |     AI Controller       |  |   Lesson Controller    |  |  User & Progress   |  |
|  | (/api/ai/chat, explain, |  |   (/api/lessons/unit5, |  |  (/api/progress,   |  |
|  |  grade-writing, speech) |  |    quizzes, audios)    |  |   history, scores) |  |
|  +------------+------------+  +-----------+------------+  +---------+----------+  |
|               |                           |                         |             |
|  +------------v------------+  +-----------v------------+  +---------v----------+  |
|  |      AI Client Hub      |  |  Curriculum Data Repo  |  |  H2 / SQLite DB    |  |
|  |  (Gemini API / OpenAI)  |  |  (Empower B1 Units)    |  |  (Learner State)   |  |
|  +-------------------------+  +------------------------+  +--------------------+  |
+-----------------------------------------------------------------------------------+
                                           | HTTPS
                                           v
                        +------------------------------------+
                        | Google Gemini API / AI Cloud LLM   |
                        +------------------------------------+
```

---

## 5. ĐẶC TẢ API BACKEND (JAVA SPRING BOOT 3)

### 1. `POST /api/ai/chat`
- **Mục đích**: AI Chatbot trả lời câu hỏi của học viên trong ngữ cảnh Unit 5.
- **Request Body**:
  ```json
  {
    "lessonContext": "Unit 5A: must vs have to",
    "userMessage": "Tại sao câu này không dùng mustn't mà phải dùng don't have to?"
  }
  ```
- **Response**:
  ```json
  {
    "reply": "Chào bạn! Trong tiếng Anh: 'mustn't' mang nghĩa là cấm đoán (không được phép làm)... còn 'don't have to' mang nghĩa là không bắt buộc (bạn có thể làm hoặc không). Trong ngữ cảnh câu này...",
    "suggestedFollowups": ["Cho thêm ví dụ về mustn't", "Bài tập thực hành tiếp"]
  }
  ```

### 2. `POST /api/ai/grade-writing`
- **Mục đích**: AI chấm bài viết mô tả công việc hoặc thư xin việc.
- **Request Body**:
  ```json
  {
    "taskType": "JOB_APPLICATION",
    "prompt": "Write a job application email for a Junior Web Developer",
    "studentText": "Dear Sir, I want this job because I can code..."
  }
  ```
- **Response**:
  ```json
  {
    "score": 82,
    "cefrLevel": "B1",
    "feedback": {
      "taskAchievement": "Đáp ứng tốt yêu cầu cơ bản của thư xin việc.",
      "grammar": "Sử dụng đúng cấu trúc can và have to, cần chú ý thì hiện tại hoàn thành.",
      "vocabulary": "Từ vựng tương đối phong phú về IT.",
      "structure": "Cần thêm lời kết trang trọng hơn."
    },
    "inlineCorrections": [
      {
        "original": "I want this job",
        "suggestion": "I am writing to apply for the position of",
        "reason": "Văn phong thư xin việc cần trang trọng hơn."
      }
    ],
    "improvedVersion": "Dear Hiring Manager, I am writing to express my interest in..."
  }
  ```

### 3. `POST /api/ai/explain`
- **Mục đích**: Phân tích câu trả lời sai của học viên và sinh lời giải thích cặn kẽ.
- **Request Body**:
  ```json
  {
    "question": "You ______ smoke in the hospital. It's against the law.",
    "options": ["A. don't have to", "B. mustn't", "C. can", "D. might"],
    "userAnswer": "A",
    "correctAnswer": "B"
  }
  ```
- **Response**:
  ```json
  {
    "isCorrect": false,
    "correctAnswer": "B. mustn't",
    "explanation": "Bạn đã chọn đáp án A (don't have to). 'Don't have to' chỉ sự không bắt buộc (làm cũng được mà không làm cũng được). Tuy nhiên, bệnh viện có biển cấm 'against the law' (trái pháp luật), do đó phải dùng 'mustn't' để thể hiện sự cấm đoán tuyệt đối.",
    "ruleSummary": "mustn't = cấm; don't have to = không cần thiết."
  }
  ```

---

## 6. KẾ HOẠCH TRIỂN KHAI CHI TIẾT (IMPLEMENTATION ROADMAP)

### Giai đoạn 1: Chuẩn bị & Xây dựng Giao diện Học Tập Toàn Diện (Frontend React)
- **Bước 1.1**: Thiết kế cấu trúc thư mục dữ liệu chuẩn cho Unit 5 (`src/data/unit5Data.js`) gồm đầy đủ nội dung:
  - Lý thuyết ngữ pháp (Grammar cheatsheets & Vietnamese explanations).
  - Danh mục từ vựng nghề nghiệp kèm hình ảnh minh họa (Visual flashcards).
  - Bộ bài tập thực hành 4 kỹ năng chuẩn theo Empower B1 (Student's Book & Workbook).
  - Dữ liệu audio transcription cho bài 5A, 5B và 5C (Everyday English 05.16, 05.17).
- **Bước 1.2**: Xây dựng UI Component `Unit5LearningHub.jsx` tích hợp tab chuyển đổi linh hoạt:
  - Tab 1: **Lý Thuyết & Từ Vựng Minh Họa** (Flashcards + Audio mẫu).
  - Tab 2: **Ngữ Pháp & Bài Tập Vận Dụng** (Kèm giải thích đáp án chi tiết khi nộp).
  - Tab 3: **Kỹ Năng Nghe & Phát Âm** (Nhận diện trọng âm từ & modal verbs).
  - Tab 4: **Kỹ Năng Nói (AI Check)** (Web Speech API mic input + đối soát câu).
  - Tab 5: **Kỹ Năng Đọc (Interactive Reader)** (Highlight modal verbs & câu hỏi trắc nghiệm).
  - Tab 6: **Kỹ Năng Viết & Thư Xin Việc** (Soạn thảo văn bản + tiêu chí chấm B1).
- **Bước 1.3**: Tích hợp Component **AI Chatbot Trợ Giảng** (Floating Widget) và Modal giải thích kết quả.

### Giai đoạn 2: Khởi tạo Backend Java Spring Boot 3 (API & AI Service)
- **Bước 2.1**: Khởi tạo project Spring Boot 3 (`backend/`) sử dụng Java 21 LTS với Maven/Gradle.
- **Bước 2.2**: Cấu hình các dependencies:
  - `spring-boot-starter-web` (REST APIs)
  - `spring-boot-starter-validation`
  - `lombok`
- **Bước 2.3**: Xây dựng Service kết nối AI (Google Gemini API / OpenAI API):
  - `AiChatService`: Xử lý hội thoại gia sư và thắc mắc ngữ pháp.
  - `AiWritingEvaluatorService`: Phân tích và chấm điểm bài viết theo thang CEFR B1.
  - `AiExplanationService`: Tự động giải thích câu sai dựa trên lý thuyết Empower B1.
- **Bước 2.4**: Kiểm thử các API bằng cURL/Postman.

### Giai đoạn 3: Tích hợp Toàn diện Frontend - Backend (Full Integration)
- **Bước 3.1**: Kết nối Frontend React với các API của Spring Boot.
- **Bước 3.2**: Thiết lập chế độ chạy linh hoạt (Graceful Fallback): Nếu backend Java chưa bật hoặc không có mạng, frontend tự động chuyển sang chế độ Rule-Based Offline Engine để người dùng vẫn học và xem giải thích được bình thường.
- **Bước 3.3**: Kiểm thử End-to-End toàn bộ luồng học từ Lý thuyết -> 4 Kỹ năng -> Nộp bài -> Chấm điểm AI.

