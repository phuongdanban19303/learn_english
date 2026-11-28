package com.english.arena;

import com.english.arena.service.AiTutorService;
import com.english.arena.service.WritingGraderService;
import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpExchange;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.Executors;

public class MainServer {
    private static final int PORT = 8080;
    private static final AiTutorService tutorService = new AiTutorService();
    private static final WritingGraderService graderService = new WritingGraderService();

    public static void main(String[] args) throws IOException {
        HttpServer server = HttpServer.create(new InetSocketAddress(PORT), 0);
        server.setExecutor(Executors.newVirtualThreadPerTaskExecutor()); // Java 21 Virtual Threads!

        // 1. Health check
        server.createContext("/api/health", exchange -> {
            sendResponse(exchange, 200, "{\"status\":\"UP\",\"javaVersion\":\"" + System.getProperty("java.version") + "\"}");
        });

        // 2. AI Chatbot endpoint
        server.createContext("/api/ai/chat", exchange -> {
            if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
                sendOptions(exchange);
                return;
            }
            if (!"POST".equalsIgnoreCase(exchange.getRequestMethod())) {
                sendResponse(exchange, 405, "{\"error\":\"Method Not Allowed\"}");
                return;
            }

            String body = readRequestBody(exchange);
            String question = extractJsonField(body, "question");
            String context = extractJsonField(body, "context");

            String reply = tutorService.answerQuestion(question, context);
            String jsonResponse = "{\"reply\":\"" + escapeJson(reply) + "\"}";
            sendResponse(exchange, 200, jsonResponse);
        });

        // 3. AI Writing Grader endpoint
        server.createContext("/api/ai/grade-writing", exchange -> {
            if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
                sendOptions(exchange);
                return;
            }
            if (!"POST".equalsIgnoreCase(exchange.getRequestMethod())) {
                sendResponse(exchange, 405, "{\"error\":\"Method Not Allowed\"}");
                return;
            }

            String body = readRequestBody(exchange);
            String text = extractJsonField(body, "text");
            String company = extractJsonField(body, "company");

            WritingGraderService.GradingResult result = graderService.evaluate(text, company);
            sendResponse(exchange, 200, result.toJson());
        });

        // 4. AI Explanation endpoint
        server.createContext("/api/ai/explain", exchange -> {
            if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
                sendOptions(exchange);
                return;
            }
            if (!"POST".equalsIgnoreCase(exchange.getRequestMethod())) {
                sendResponse(exchange, 405, "{\"error\":\"Method Not Allowed\"}");
                return;
            }

            String body = readRequestBody(exchange);
            String question = extractJsonField(body, "question");
            String chosen = extractJsonField(body, "chosen");
            String correct = extractJsonField(body, "correct");
            String rule = extractJsonField(body, "rule");

            String explanation = tutorService.explainAnswer(question, chosen, correct, rule);
            String jsonResponse = "{\"explanation\":\"" + escapeJson(explanation) + "\"}";
            sendResponse(exchange, 200, jsonResponse);
        });

        System.out.println("=================================================");
        System.out.println(" English Arena Java 21 Backend Server Started!");
        System.out.println(" Listening on: http://localhost:" + PORT);
        System.out.println(" Java Runtime: " + System.getProperty("java.version"));
        System.out.println(" Threading Model: Java 21 Virtual Threads");
        System.out.println("=================================================");
        server.start();
    }

    private static void sendOptions(HttpExchange exchange) throws IOException {
        exchange.getResponseHeaders().set("Access-Control-Allow-Origin", "*");
        exchange.getResponseHeaders().set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        exchange.getResponseHeaders().set("Access-Control-Allow-Headers", "Content-Type, Authorization");
        exchange.sendResponseHeaders(204, -1);
    }

    private static void sendResponse(HttpExchange exchange, int status, String response) throws IOException {
        exchange.getResponseHeaders().set("Content-Type", "application/json; charset=UTF-8");
        exchange.getResponseHeaders().set("Access-Control-Allow-Origin", "*");
        exchange.getResponseHeaders().set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        exchange.getResponseHeaders().set("Access-Control-Allow-Headers", "Content-Type, Authorization");

        byte[] bytes = response.getBytes(StandardCharsets.UTF_8);
        exchange.sendResponseHeaders(status, bytes.length);
        try (OutputStream os = exchange.getResponseBody()) {
            os.write(bytes);
        }
    }

    private static String readRequestBody(HttpExchange exchange) throws IOException {
        try (InputStream is = exchange.getRequestBody()) {
            return new String(is.readAllBytes(), StandardCharsets.UTF_8);
        }
    }

    private static String extractJsonField(String json, String field) {
        if (json == null) return "";
        String key = "\"" + field + "\"";
        int start = json.indexOf(key);
        if (start == -1) return "";
        int colon = json.indexOf(":", start + key.length());
        if (colon == -1) return "";
        int firstQuote = json.indexOf("\"", colon);
        if (firstQuote == -1) return "";
        
        // Find closing quote taking escaped quotes into account
        int idx = firstQuote + 1;
        while (idx < json.length()) {
            if (json.charAt(idx) == '"' && json.charAt(idx - 1) != '\\') {
                return json.substring(firstQuote + 1, idx);
            }
            idx++;
        }
        return "";
    }

    private static String escapeJson(String s) {
        if (s == null) return "";
        return s.replace("\\", "\\\\").replace("\"", "\\\"").replace("\n", "\\n").replace("\r", "");
    }
}
