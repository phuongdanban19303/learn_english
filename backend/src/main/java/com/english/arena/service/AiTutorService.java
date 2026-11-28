package com.english.arena.service;

public class AiTutorService {

    public String answerQuestion(String question, String context) {
        if (question == null || question.trim().isEmpty()) {
            return "Xin chào! Mình là Trợ lý AI Backend Java. Bạn có câu hỏi nào về Unit 5 (Empower B1) không?";
        }

        String q = question.toLowerCase();

        if (q.contains("must") && (q.contains("have to") || q.contains("khác"))) {
            return """
                   📌 **Khác biệt cốt lõi giữa 'must' và 'have to' (Cambridge Empower B1):**
                   1. **must + V**: Thể hiện nghĩa vụ xuất phát từ người nói có thẩm quyền (Speaker in charge) hoặc quy định luật lệ nghiêm ngặt.
                      • Ví dụ trong sách: *'Architects must wear helmets at all times on site.'*
                   2. **have to + V**: Thể hiện sự bắt buộc do hoàn cảnh bên ngoài hoặc yêu cầu khách quan của công việc.
                      • Ví dụ trong sách: *'I'm a software engineer. I have to work long hours.'*
                   3. **Lưu ý đặc biệt**: Ở thể phủ định, nghĩa khác nhau hoàn toàn:
                      • *mustn't* = CẤM ĐOÁN (không được phép làm).
                      • *don't have to* = KHÔNG BẮT BUỘC (làm hay không tùy bạn).
                   """;
        }

        if (q.contains("mustn't") || q.contains("don't have to") || (q.contains("phủ định") && q.contains("must"))) {
            return """
                   ⚠️ **Bẫy ngữ pháp cực kỳ quan trọng trong Unit 5: mustn't vs don't have to:**
                   • **mustn't = CẤM TUYỆT ĐỐI (Prohibition)**: Bạn không có sự lựa chọn nào khác.
                     - Ví dụ: *'Designers mustn't make copies of their artwork.'*
                   • **don't have to = KHÔNG CẦN THIẾT (Lack of necessity)**: Bạn có toàn quyền lựa chọn.
                     - Ví dụ: *'Tomorrow's Sunday, so I don't have to get up early.'* (Chủ nhật được nghỉ, bạn thích dậy sớm hay ngủ nướng là tùy bạn).
                   """;
        }

        if (q.contains("will") || q.contains("might")) {
            return """
                   🔮 **Sự khác nhau giữa 'will' và 'might' (Dự đoán nghề nghiệp tương lai 5B):**
                   • **will / won't**: Dự đoán chắc chắn 100% theo nhận định của người nói.
                     - Ví dụ: *'I'm sure I will make some really useful contacts at the fair.'*
                   • **might / might not**: Khả năng có thể xảy ra nhưng chỉ khoảng 50% (không chắc chắn).
                     - Ví dụ: *'I might work abroad after I graduate.'* (Có thể đi, có thể không).
                   """;
        }

        if (q.contains("phát âm") || q.contains("pronunciation") || q.contains("should") || q.contains("would")) {
            return """
                   🎙️ **Mẹo phát âm chuẩn modal verbs (Audio 05.17 - Empower B1):**
                   • Trong các từ **should**, **would**, **could**, chữ 'l' là âm câm (silent), không được phát âm.
                   • Nguyên âm là âm **/ʊ/** (ngắn, môi hơi tròn và thả lỏng):
                     - *would* đọc là /wʊd/ (đồng âm với 'wood').
                     - *should* đọc là /ʃʊd/.
                     - *could* đọc là /kʊd/.
                   """;
        }

        if (q.contains("thư xin việc") || q.contains("job application") || q.contains("email") || q.contains("5d")) {
            return """
                   ✉️ **Bố cục 7 phần chuẩn của thư xin việc (Mẫu Penny Longwell - 5D):**
                   1. Salutation: *Dear Sir/Madam,*
                   2. Lý do ứng tuyển: *I am writing to apply for the job of... which you advertised online.*
                   3. Tình trạng học vấn: *I am a second-year student... and I am available to work part-time.*
                   4. Kinh nghiệm & kỹ năng: *I already have a lot of experience working in a team...*
                   5. Đính kèm CV: *I attach a copy of my CV, with details of my past employment.*
                   6. Hỏi thông tin: *Could you please send me information about the working hours?*
                   7. Kết thư: *I look forward to hearing from you. Yours faithfully, [Tên]*
                   """;
        }

        return "Cảm ơn bạn đã hỏi về '" + question + "'. Trong giáo trình Cambridge Empower B1 - Unit 5, kiến thức này được ứng dụng trực tiếp vào giao tiếp nghề nghiệp và xin việc làm. Hãy tiếp tục thực hành bài tập trên giao diện nhé!";
    }

    public String explainAnswer(String question, String chosen, String correct, String rule) {
        boolean isCorrect = correct.equalsIgnoreCase(chosen);
        if (isCorrect) {
            return "Chính xác! Bạn đã hiểu đúng quy tắc ngữ pháp: " + rule;
        } else {
            return "Chưa chính xác! Bạn đã chọn '" + chosen + "'. Tuy nhiên đáp án đúng là '" + correct + "'. Lý do: " + rule;
        }
    }
}

