# Antigravity Project Rules: English Learning Web App (Empower B1)
Apply to all interactions within this workspace.

- **Curriculum Source (COMPREHENSIVE 100% COVERAGE, NO SKIPPING)**:
  - Source files: `document/627_1- Empower 2nd B1 Student's Book.PDF.pdf` (Unit 5, pp. 47-56) and `document/627_5- Empower 2nd B1 Workbook.pdf` (Unit 5, pp. 32-33).
  - ALL exercises, reading passages, characters, audio dialogues (05.03, 05.04, 05.07, 05.13, 05.15, 05.16, 05.17), job adverts, wordpower (job vs work), and grammar drills must be implemented completely without omission or skipping.
- **Vocabulary Visuals**:
  - MUST use high-quality external professional photography (Unsplash/sharp visuals) for all individual job vocabulary cards. NEVER use full-page ebook screenshots for vocabulary cards.
- **Audio & Listening Player (MANDATORY)**:
  - All speaker buttons must invoke working SpeechSynthesis TTS (`speakSingleText`) with native English voice and zero silent failures.
  - EVERY listening exercise with an audio track code (e.g. 05.13, 05.15, 05.16, 05.07) MUST have an interactive Audio Player Card directly above the exercise questions/checklist.
  - Audio Player MUST include: Play/Pause, Replay, Speed controls (0.8x/1.0x/1.2x), live spoken line indicator with speaker roles (Rachel, Tina, etc.), toggleable Audioscript with Vietnamese translation, and individual sentence playback buttons. NEVER present audio questions without an interactive audio player.
- **AI Feature Requirements**:
  1. Speaking AI evaluation (pronunciation accuracy, fluency, structure check).
  2. In-lesson AI Tutor / Chatbot for asking questions on lesson material.
  3. AI Writing Grader (scoring & line-by-line feedback for job application/description).
  4. Detailed answer explanation on submission (mandatory explanations for wrong answers).
- **Tech Stack**:
  - Frontend: React (Vite) + Lucide icons + Web Speech API.
  - Backend: Java (Java 21 LTS / Virtual Threads) running on port 8080.
