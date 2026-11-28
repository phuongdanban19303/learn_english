package com.english.arena.service;

import java.util.*;

public class WritingGraderService {

    public static class GradingResult {
        public int score;
        public String cefrLevel;
        public boolean passed;
        public int taskAchievement;
        public int grammarAccuracy;
        public int vocabulary;
        public int structure;
        public String summary;
        public List<String> suggestions = new ArrayList<>();

        public String toJson() {
            StringBuilder sb = new StringBuilder();
            sb.append("{");
            sb.append("\"score\":").append(score).append(",");
            sb.append("\"cefrLevel\":\"").append(cefrLevel).append("\",");
            sb.append("\"passed\":").append(passed).append(",");
            sb.append("\"criteria\":{");
            sb.append("\"taskAchievement\":").append(taskAchievement).append(",");
            sb.append("\"grammarAccuracy\":").append(grammarAccuracy).append(",");
            sb.append("\"vocabulary\":").append(vocabulary).append(",");
            sb.append("\"structure\":").append(structure);
            sb.append("},");
            sb.append("\"summary\":\"").append(escapeJson(summary)).append("\",");
            sb.append("\"corrections\":[");
            for (int i = 0; i < suggestions.size(); i++) {
                sb.append("{\"issue\":\"Gợi ý hoàn thiện\",\"suggestion\":\"").append(escapeJson(suggestions.get(i))).append("\"}");
                if (i < suggestions.size() - 1) sb.append(",");
            }
            sb.append("]");
            sb.append("}");
            return sb.toString();
        }

        private String escapeJson(String s) {
            if (s == null) return "";
            return s.replace("\\", "\\\\").replace("\"", "\\\"").replace("\n", "\\n").replace("\r", "");
        }
    }

    public GradingResult evaluate(String text, String targetCompany) {
        GradingResult res = new GradingResult();
        if (text == null || text.trim().split("\\s+").length < 20) {
            res.score = 40;
            res.cefrLevel = "A2";
            res.passed = false;
            res.taskAchievement = 35;
            res.grammarAccuracy = 40;
            res.vocabulary = 40;
            res.structure = 40;
            res.summary = "Bài viết quá ngắn. Thư xin việc chuẩn cần tối thiểu 60-120 từ theo mẫu giáo trình.";
            res.suggestions.add("Bổ sung đầy đủ 7 phần theo mẫu của Penny Longwell (Student's Book trang 54).");
            return res;
        }

        String lower = text.toLowerCase();

        // 1. Task Achievement
        int ta = 60;
        boolean hasSalutation = lower.contains("dear");
        boolean hasReason = lower.contains("writing to apply") || lower.contains("apply for");
        boolean hasExperience = lower.contains("experience") || lower.contains("worked") || lower.contains("student");
        boolean hasCv = lower.contains("attach") || lower.contains("cv") || lower.contains("resume");
        boolean hasClosing = lower.contains("look forward to") || lower.contains("faithfully") || lower.contains("sincerely");

        if (hasSalutation) ta += 8;
        if (hasReason) ta += 10;
        if (hasExperience) ta += 8;
        if (hasCv) ta += 7;
        if (hasClosing) ta += 7;
        res.taskAchievement = Math.min(100, ta);

        // 2. Grammar Accuracy
        int gr = 65;
        if (lower.contains("can")) gr += 10;
        if (lower.contains("have to") || lower.contains("has to")) gr += 10;
        if (lower.contains("will") || lower.contains("would like to") || lower.contains("might")) gr += 10;
        res.grammarAccuracy = Math.min(100, gr);

        // 3. Vocabulary
        int voc = 65;
        String[] keywords = {"team", "skills", "training", "customer", "available", "position", "opportunity", "learn"};
        for (String kw : keywords) {
            if (lower.contains(kw)) voc += 4;
        }
        res.vocabulary = Math.min(100, voc);

        // 4. Structure
        int st = 60;
        if (hasSalutation && hasClosing) st += 20;
        if (text.contains("\n")) st += 15;
        res.structure = Math.min(100, st);

        res.score = (int) Math.round(res.taskAchievement * 0.3 + res.grammarAccuracy * 0.3 + res.vocabulary * 0.2 + res.structure * 0.2);
        res.passed = res.score >= 65;
        res.cefrLevel = res.score >= 85 ? "B2" : res.score >= 65 ? "B1" : "A2";

        if (res.passed) {
            res.summary = "Chúc mừng! Bài viết đạt chuẩn CEFR " + res.cefrLevel + " với cấu trúc rõ ràng và từ vựng chuẩn xác.";
        } else {
            res.summary = "Bài viết đang ở mức " + res.cefrLevel + ". Cần bổ sung thêm một số cấu trúc thư tín trang trọng.";
        }

        if (!hasSalutation) res.suggestions.add("Nên bắt đầu bằng lời chào trang trọng: 'Dear Sir/Madam,'");
        if (!hasReason) res.suggestions.add("Nên nêu rõ vị trí ứng tuyển: 'I am writing to apply for the position of...'");
        if (!hasCv) res.suggestions.add("Nên đính kèm hồ sơ: 'I attach a copy of my CV, with details of my past employment.'");
        if (!hasClosing) res.suggestions.add("Nên kết thư lịch sự: 'I look forward to hearing from you. Yours faithfully,'");

        return res;
    }
}

