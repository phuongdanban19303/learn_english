# TÀI LIỆU ĐẶC TẢ YÊU CẦU & THIẾT KẾ PHẦN MỀM (SRS & GDD)
## DỰ ÁN: ADULT ENGLISH ARENA (GAME HỌC TIẾNG ANH CHO NGƯỜI LỚN)

---

## 1. TỔNG QUAN DỰ ÁN (PROJECT OVERVIEW)

### 1.1. Mục tiêu
Xây dựng ứng dụng web game học tiếng Anh tương tác cao, thiết kế theo phong cách hiện đại, trưởng thành (Adult-oriented Gamification). Thay vì các mini-game hoạt hình dành cho trẻ em, dự án hướng tới đối tượng người lớn (sinh viên, người đi làm, người chuẩn bị thi IELTS/TOEIC/VSTEP) với các chủ đề thực tế: công sở, drama văn phòng, phá án, podcast tranh luận, đàm phán thương thuyết.

### 1.2. Định vị trình độ ngôn ngữ
- **CEFR B1 (Intermediate)**: Nắm bắt các ý chính trong hội thoại công việc, xã hội, mua sắm, du lịch; ngôn ngữ tương đối rõ ràng, tốc độ vừa phải.
- **CEFR B2 (Upper-Intermediate)**: Hiểu các bài nói dài, phức tạp, nắm bắt được ẩn ý (inference), quan điểm, giọng điệu (tone/attitude), các cụm từ cố định (collocations) và thành ngữ (idioms).

### 1.3. Nền tảng & Ràng buộc công nghệ
- **Mô hình**: 100% Thuần Front-End (Client-side Only), không phụ thuộc Server/Backend.
- **Framework/Công cụ**:
  - ReactJS (v18+)
  - Vite (Build tool tốc độ cao)
  - JavaScript (ES6+)
  - CSS: Vanilla CSS / CSS Modules (Glassmorphism, Dark Neon/Cyber-Detective aesthetic, Responsive Web Design)
- **Lưu trữ dữ liệu**: LocalStorage (tiến độ chơi, bảng điểm, streak, cài đặt âm lượng).
- **Công nghệ Âm thanh & Giọng nói**:
  - HTML5 Audio API / Web Audio API cho nhạc nền, sound effects (SFX) và voice clip chuẩn.
  - Web Speech API (`SpeechSynthesis` cho Text-to-Speech đa chất giọng và `webkitSpeechRecognition` cho game Luyện Nói).

---

## 2. KIẾN TRÚC TỔNG THỂ HỆ THỐNG (SYSTEM ARCHITECTURE)

```
[ Web Browser Client ]
 ├── [ UI / Presentation Layer ]
 │    ├── Header / Navbar (Skill Switcher, Streak, Level Indicator)
 │    ├── Audio Player Bar (Speed 0.8x-1.2x, Rewind 5s, Waveform visualizer)
 │    ├── Game Stages & Canvases (B1 Game UI / B2 Game UI)
 │    └── Hint Modal & Interactive Clue Drawer
 ├── [ Game Logic & State Management ]
 │    ├── GameEngine (Timer ~10 mins, Score, Multiplier, Health/Strikes)
 │    ├── HintController (Cung cấp 3 cấp độ gợi ý tiêu hao điểm/token)
 │    └── AudioController (Playback, Cue Syncing, SpeechSynthesis)
 └── [ Local Data Layer ]
      ├── Data Modules (/src/data/listeningB1.js, /src/data/listeningB2.js)
      └── Storage Service (LocalStorage: progress, highscores, audio settings)
```

---

## 3. ĐẶC TẢ CHI TIẾT KỸ NĂNG NGHE (PHASE 1 - TRỌNG TÂM)

### 3.1. Cấu trúc bài nghe & Yêu cầu thời lượng (~10 phút/bài)
Mỗi màn chơi được thiết kế như một **"Episode" (Tập phim/Vụ án)** gồm 3 Hồi (3 Acts/Phân đoạn), kéo dài khoảng 8–10 phút:
1. **Act 1: Setting the Scene (~2.5 phút)**: Giới thiệu bối cảnh, hội thoại mở đầu, làm quen nhân vật/chủ đề.
2. **Act 2: The Twist / Deep Dive (~4.5 phút)**: Tình huống phát sinh cao trào, thông tin chi tiết, xuất hiện mâu thuẫn hoặc tranh luận sâu.
3. **Act 3: The Verdict / Resolution (~3 phút)**: Đưa ra quyết định cuối cùng, giải quyết vấn đề, tổng kết điểm.

---

### 3.2. GAME B1 (CEFR B1): "CAFE EAVESDROP: THE OFFICE DRAMA"
*(Tên tiếng Việt: Kẻ Nghe Lén Quán Cà Phê - Vụ Bê Bối Văn Phòng)*

#### A. Cốt truyện & Trải nghiệm
- **Bối cảnh**: Bạn là một freelancer đang ngồi làm việc tại một quán cà phê sang trọng. Bàn bên cạnh là 2 nhân viên cấp quản lý của một tập đoàn công nghệ lớn đang bàn tán xôn xao về một vụ việc nội bộ bí mật (sắp sa thải hàng loạt, sếp biển thủ, hay tin đồn gián điệp công ty).
- **Không khí**: Tiếng nhạc lofi nhẹ nhàng xen lẫn tiếng ồn quán cafe thực tế (tùy chọn bật/tắt Ambient Sound để tăng độ chân thực).
- **Mục tiêu**: Người chơi "nghe lén" từng đoạn trò chuyện để thu thập bằng chứng, ghép nối sự thật và trả lời các câu hỏi tình huống trước khi hai người kia rời đi.

#### B. Cơ chế gameplay (Gameplay Mechanics)
1. **Nghe theo dòng sự kiện (Timeline Audio Streaming)**:
   - File nghe được chia thành 3 phân đoạn rõ ràng với timeline trực quan.
   - Thanh công cụ phát: Play/Pause, Tua lại 5 giây (`Rewind -5s`), Tùy chỉnh tốc độ (`0.8x`, `1.0x`, `1.2x`).
2. **Mini-tasks tương tác trong game**:
   - **Task 1: Catchphrase Fill-in (Bắt từ khóa then chốt)**: Điền từ bị khuyết (hỗ trợ kéo thả từ vựng hoặc gõ nhanh).
   - **Task 2: Fact or Rumor (Phân biệt Tin đồn vs Sự thật)**: Xác định phát biểu nào là sự thật khách quan, phát biểu nào là suy đoán chủ quan của nhân vật.
   - **Task 3: Who Did What? (Khớp hành động nhân vật)**: Ghép người nói với động cơ và quyết định của họ.
3. **Hệ thống 3 Cấp độ Gợi ý (3-Tier Hint System)**:
   - **Gợi ý 1 - Keyword Radar (Miễn phí)**: Hiển thị 3–4 từ vựng quan trọng kèm phiên âm IPA và nghĩa vắn tắt có xuất hiện trong đoạn đang nghe.
   - **Gợi ý 2 - Context Booster (Trừ 20 điểm)**: Tóm tắt ngữ cảnh tình huống của phân đoạn hiện tại bằng tiếng Anh đơn giản (Simple English Recap).
   - **Gợi ý 3 - Audio Spotlight & Blurred Transcript (Trừ 50 điểm)**:
     - Tự động tua đoạn audio chứa câu trả lời trực tiếp (dài 15 giây).
     - Hiển thị transcript mờ đục, người chơi di chuột đến đâu chữ hiện rõ đến đó.

---

### 3.3. GAME B2 (CEFR B2): "THE SUSPECT INTERROGATION & PODCAST FACT-CHECKER"
*(Tên tiếng Việt: Thẩm Vấn Nghi Phạm & Vạch Trần Lời Khai Man)*

#### A. Cốt truyện & Trải nghiệm
- **Bối cảnh**: Bạn là Thanh tra Cảnh sát hoặc Trưởng ban Điều tra Báo chí. Bạn đang nghe đoạn ghi âm thẩm vấn một nhân chứng/nghi phạm trong một vụ án tài chính hoặc cuộc tranh luận podcast nảy lửa về công nghệ gây tranh cãi.
- **Độ khó B2**: Nhân vật nói tốc độ tự nhiên, có nối âm, nuốt âm, dùng nhiều cụm động từ (phrasal verbs), thành ngữ (idioms) và lối nói mỉa mai/ngụ ý (sarcasm/implied meaning).
- **Mục tiêu**: Bắt lỗi mâu thuẫn (Catch the Contradiction) trong lời khai, xác định thái độ nhân vật và ghi chép hồ sơ điều tra ("Detective Case File").

#### B. Cơ chế gameplay (Gameplay Mechanics)
1. **Interactive Audio Log with Sound Wave**:
   - Visualizer hiển thị sóng âm thanh sống động.
   - Cho phép người chơi đặt cờ đánh dấu mốc thời gian nghi vấn (Timestamp Bookmarks).
2. **Mini-tasks tương tác phong cách người lớn**:
   - **Task 1: Contradiction Buster (Bắt mâu thuẫn)**: Khi nghe thấy lời khai mâu thuẫn với bằng chứng trong tài liệu (Evidence File bên cạnh màn hình), bấm nút `OBJECTION!` đúng thời điểm để ghi điểm phản biện.
   - **Task 2: Attitude & Tone Analyzer (Giải mã giọng điệu)**: Đoán xem nhân vật đang "Hesitant" (Ngập ngừng), "Sarcastic" (Châm chọc), "Defensive" (Phòng thủ) hay "Confident" (Tự tin).
   - **Task 3: Inference Dossier (Suy luận logic)**: Trả lời các câu hỏi "What does the speaker imply when saying...?" (Người nói ngụ ý điều gì?).
3. **Hệ thống Gợi ý B2 (Deductive Clues)**:
   - **Gợi ý 1 - Idiom & Collocation Glossary (Miễn phí)**: Giải thích các cụm từ đắt giá có trong bài nghe (VD: *cut corners, sweep under the rug, take with a grain of salt*).
   - **Gợi ý 2 - Inspector's Advice (Trừ điểm)**: Nhận xét gợi mở từ cộng sự (VD: *"Chú ý đoạn nghi phạm giải thích về khoảng thời gian từ 9h đến 10h tối"*).
   - **Gợi ý 3 - Evidence Sound Isolation (Trừ điểm cao)**: Bộ lọc âm thanh tăng âm lượng giọng nói của nhân vật chính và làm mờ âm thanh nền gây nhiễu, tua lại đúng 10 giây chứa bằng chứng mâu thuẫn.

---

## 4. ĐẶC TẢ TỔNG QUAN HAI KỸ NĂNG CÒN LẠI (PHASE 2 & PHASE 3)

### 4.1. Kỹ năng Đọc (Reading) - Game: "ESCAPE ROOM: THE CORPORATE WHISTLEBLOWER"
- **Ý tưởng**: Người chơi đóng vai chuyên viên an ninh mạng giải mã các tài liệu rò rỉ (hợp đồng mật, email nội bộ công ty, chat log, báo cáo tài chính) để tìm mật mã mở khóa phòng máy chủ trước khi hết giờ.
- **Kỹ năng rèn luyện**: Skimming (đọc lướt lấy ý chính), Scanning (tìm kiếm số liệu/tên riêng), Vocabulary in context.

### 4.2. Kỹ năng Nói (Speaking) - Game: "THE ELEVATOR PITCH & SALARY NEGOTIATION"
- **Ý tưởng**: Người chơi đối mặt với sếp khó tính hoặc nhà đầu tư thiên thần để thương lượng mức lương mong muốn hoặc gọi vốn cho dự án.
- **Công nghệ**: Dùng `webkitSpeechRecognition` (Web Speech API) trực tiếp trên trình duyệt.
- **Kỹ năng rèn luyện**: Phát âm chuẩn xác, phản xạ hội thoại theo kịch bản tình huống, sử dụng từ vựng thuyết phục (Persuasive Language).

---

## 5. THIẾT KẾ GIAO DIỆN & TRẢI NGHIỆM NGƯỜI DÙNG (UI/UX)

### 5.1. Phong cách hình ảnh
- **Chủ đề chính**: Dark Modern / Sleek Glassmorphism (Tông màu xám than `#0F172A`, xanh neon `#38BDF8`, vàng hổ phách `#F59E0B` và tím thạch anh `#818CF8`).
- **Typography**: Phông chữ hiện đại chuẩn Google Fonts (Inter / Outfit / Plus Jakarta Sans).
- **Âm thanh**: Hiệu ứng SFX click nút kiểu máy cơ, âm thanh pass màn, sound cảnh báo khi chọn sai.

### 5.2. Sơ đồ màn hình (Screen Flow)
1. **Home / Skill Hub Screen**: Chọn kỹ năng (Nghe, Nói, Đọc) và Trình độ (B1 / B2).
2. **Briefing Screen (Màn nhận nhiệm vụ)**: Đọc tóm tắt vụ việc, thời gian ước tính (10 phút), mục tiêu điểm số.
3. **Main Gameplay Screen (Màn chơi chính)**:
   - Nửa trên: Audio Controller + Visualizer sóng âm + Các nút tua/tốc độ/hint.
   - Nửa dưới: Khu vực tương tác câu hỏi/nhiệm vụ + Evidence/Clue Box.
4. **Debriefing & Result Screen (Tổng kết)**:
   - Điểm số (Score), Độ chính xác (Accuracy %).
   - Bảng tổng hợp từ vựng mới & thành ngữ đã học trong ván kèm audio phát âm mẫu.
   - Mở khóa tập tiếp theo (Next Episode).

---

## 6. MÔ HÌNH DỮ LIỆU FRONT-END (DATA SCHEMA)

### 6.1. Cấu trúc bài nghe B1 (`listeningB1.js`)
```javascript
export const b1GameData = {
  id: "b1_ep01",
  title: "The Coffee Shop Gossip: Who Leaked the Project?",
  level: "B1",
  duration: "~10 mins",
  description: "Eavesdrop on two colleagues discussing an urgent office leak.",
  acts: [
    {
      actNumber: 1,
      title: "Act 1: The Urgent Meeting",
      audioUrl: "https://.../b1_act1.mp3", // hoặc SpeechSynthesis script
      durationSeconds: 150,
      transcript: "Hey Mark, keep your voice down! Did you hear about...",
      tasks: [
        {
          id: "t1",
          type: "fill_blank",
          question: "Mark was asked to keep his voice down because:",
          options: ["The cafe is too quiet", "The topic is confidential", "His boss is behind him"],
          correctAnswer: 1,
          hints: {
            keyword: "Confidential (adj) /ˌkɒn.fɪˈden.ʃəl/ - bí mật",
            context: "Listen to why Sarah looks worried when looking around.",
            timestampRange: [15, 30]
          }
        }
      ]
    }
  ]
};
```

### 6.2. Cấu trúc bài nghe B2 (`listeningB2.js`)
```javascript
export const b2GameData = {
  id: "b2_ep01",
  title: "The Tech Whistleblower Podcast: AI Ethics or Fraud?",
  level: "B2",
  duration: "~10 mins",
  description: "Examine the statements of a startup CEO accused of faking AI demo metrics.",
  acts: [
    {
      actNumber: 1,
      title: "Act 1: The Accusation",
      audioUrl: "https://.../b2_act1.mp3",
      durationSeconds: 180,
      transcript: "To be frank, the claims that we cut corners are baseless...",
      tasks: [
        {
          id: "b2_t1",
          type: "contradiction_catch",
          prompt: "Identify when the speaker contradicts his earlier investor report.",
          targetTimestamp: 45,
          toleranceWindowSec: 4,
          explanation: "He claims they never used external APIs, but at 0:45 he admits subcontracting.",
          hints: {
            idiom: "Cut corners: làm tắt, làm ẩu để tiết kiệm chi phí.",
            mentorTip: "Look out for transition words like 'Admittedly' or 'Having said that'."
          }
        }
      ]
    }
  ]
};
```

---

## 7. LỘ TRÌNH TRIỂN KHAI (ROADMAP)

- **Giai đoạn 1**: Khởi tạo dự án Vite React, cài đặt hệ thống theme Dark Glassmorphism, xây dựng Audio Player Engine tích hợp Web Audio/Speech API & hệ thống Hint đa tầng.
- **Giai đoạn 2**: Hoàn thiện toàn bộ Game Nghe B1 ("Cafe Eavesdrop") với đầy đủ 3 Hồi (~10 phút), câu hỏi tương tác và giải thích chi tiết.
- **Giai đoạn 3**: Hoàn thiện Game Nghe B2 ("Suspect Interrogation / Podcast Fact-checker") với cơ chế bắt mâu thuẫn thời gian thực (Contradiction Catching) và giải mã ẩn ý.
- **Giai đoạn 4**: Xây dựng Game Đọc (Escape Room) và Game Nói (Salary Negotiation with Speech Recognition).
- **Giai đoạn 5**: Hoàn thiện lưu trữ LocalStorage, streak học tập, test âm thanh và tối ưu trải nghiệm người dùng.
