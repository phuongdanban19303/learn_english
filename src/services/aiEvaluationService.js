// AI Evaluation & Tutor Service for Unit 5
// Supports Speech Recognition & Pronunciation Matching, AI Writing Grading,
// and In-Lesson AI Chatbot with Cambridge Empower B1 pedagogical knowledge.
// Connects to Java 21 Backend (http://localhost:8080) with graceful offline fallback.

const JAVA_BACKEND_URL = 'http://localhost:8080';

class AiEvaluationService {
  constructor() {
    this.recognition = null;
    this.isListening = false;
    this.initSpeechRecognition();
  }

  initSpeechRecognition() {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = true;
        this.recognition.lang = 'en-US';
      }
    }
  }

  // 1. SPEECH RECOGNITION & ACCURACY EVALUATION
  startListening(onResult, onError, onEnd) {
    if (!this.recognition) {
      if (onError) onError('Trình duyệt của bạn chưa hỗ trợ Web Speech Recognition API. Hãy thử Google Chrome hoặc Microsoft Edge.');
      return;
    }

    try {
      this.isListening = true;
      this.recognition.onresult = (event) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }

        const text = finalTranscript || interimTranscript;
        if (onResult) onResult({ text, isFinal: Boolean(finalTranscript) });
      };

      this.recognition.onerror = (event) => {
        this.isListening = false;
        if (onError) onError(event.error);
      };

      this.recognition.onend = () => {
        this.isListening = false;
        if (onEnd) onEnd();
      };

      this.recognition.start();
    } catch (err) {
      this.isListening = false;
      if (onError) onError(err.message);
    }
  }

  stopListening() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) {
        // ignore
      }
      this.isListening = false;
    }
  }

  evaluateSpeechAccuracy(spokenText, targetText, requiredModal = '') {
    if (!spokenText || !targetText) return { score: 0, feedback: "Chưa nhận diện được giọng nói." };

    const cleanSpoken = spokenText.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim();
    const cleanTarget = targetText.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim();

    const spokenWords = cleanSpoken.split(/\s+/);
    const targetWords = cleanTarget.split(/\s+/);

    let matchCount = 0;
    const wordFeedback = targetWords.map(word => {
      const isMatched = spokenWords.includes(word);
      if (isMatched) matchCount++;
      return { word, matched: isMatched };
    });

    let score = Math.round((matchCount / targetWords.length) * 100);

    // Check required modal verb
    let modalBonus = 0;
    let modalComment = "";
    if (requiredModal) {
      const modals = requiredModal.split('/').map(m => m.trim().toLowerCase());
      const hasModal = modals.some(m => cleanSpoken.includes(m));
      if (hasModal) {
        modalBonus = 10;
        modalComment = `✅ Sử dụng chính xác cấu trúc mục tiêu (${requiredModal}).`;
      } else {
        modalBonus = -15;
        modalComment = `⚠️ Bạn cần chú ý nói rõ cấu trúc ngữ pháp mục tiêu: "${requiredModal}".`;
      }
    }

    score = Math.max(10, Math.min(100, score + modalBonus));

    let assessment = "Cần luyện tập thêm";
    if (score >= 85) assessment = "Xuất sắc! Phát âm và ngữ điệu rất chuẩn xác.";
    else if (score >= 70) assessment = "Khá tốt! Ngữ điệu tự nhiên, từ vựng rõ ràng.";
    else if (score >= 50) assessment = "Đạt yêu cầu cơ bản. Hãy nghe mẫu và lặp lại rõ từng âm.";

    return {
      score,
      assessment,
      modalComment,
      wordFeedback,
      recognizedText: spokenText
    };
  }

  // 2. AI WRITING GRADER (Calls Java Backend with local fallback)
  async evaluateJobApplication(studentText, targetAdTitle = "Cuba Coffee Barista") {
    // Attempt to call Java Backend first
    try {
      const res = await fetch(`${JAVA_BACKEND_URL}/api/ai/grade-writing`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: studentText, company: targetAdTitle })
      });
      if (res.ok) {
        const javaResult = await res.json();
        javaResult.fromBackend = 'Java 21 (Spring/Virtual Threads)';
        return javaResult;
      }
    } catch (e) {
      console.warn("Java Backend not reached, using local fallback engine:", e);
    }

    // Local Fallback Grader
    if (!studentText || studentText.trim().split(/\s+/).length < 20) {
      return {
        score: 40,
        cefrLevel: "A2",
        passed: false,
        summary: "Bài viết quá ngắn (dưới 20 từ). Một thư xin việc chuẩn cần ít nhất 60-120 từ với đầy đủ các phần.",
        criteria: {
          taskAchievement: 35,
          grammarAccuracy: 45,
          vocabulary: 40,
          structure: 40
        },
        corrections: [
          { issue: "Độ dài bài viết", suggestion: "Mở rộng bài viết theo mẫu 7 phần của Penny Longwell (Student's Book trang 54)." }
        ]
      };
    }

    const lower = studentText.toLowerCase();
    let taScore = 60;
    const hasSalutation = /dear\s+(sir|madam|mr|ms|hiring|manager)/i.test(studentText);
    const hasApplicationReason = /writing\s+to\s+apply\s+for|apply\s+for\s+the\s+job|advertised\s+online/i.test(studentText);
    const hasExperience = /experience|worked|worked\s+as|student|university/i.test(studentText);
    const hasCvAttachment = /attach|attached|cv|resume/i.test(studentText);
    const hasClosing = /look\s+forward\s+to|yours\s+faithfully|yours\s+sincerely|best\s+regards/i.test(studentText);

    if (hasSalutation) taScore += 8;
    if (hasApplicationReason) taScore += 10;
    if (hasExperience) taScore += 8;
    if (hasCvAttachment) taScore += 7;
    if (hasClosing) taScore += 7;
    taScore = Math.min(100, taScore);

    let grScore = 65;
    if (/\bcan\b/i.test(studentText)) grScore += 10;
    if (/\b(have to|has to)\b/i.test(studentText)) grScore += 10;
    if (/\b(will|might|would love to|would like to)\b/i.test(studentText)) grScore += 10;
    grScore = Math.min(100, grScore);

    let vocScore = 65;
    const targetKeywords = ['skills', 'team', 'training', 'learn', 'customer', 'position', 'opportunity', 'available', 'qualification'];
    const matchedKeywords = targetKeywords.filter(k => lower.includes(k));
    vocScore += matchedKeywords.length * 4;
    vocScore = Math.min(100, vocScore);

    let stScore = 60;
    if (hasSalutation && hasClosing) stScore += 20;
    if (studentText.includes('\n')) stScore += 15;
    stScore = Math.min(100, stScore);

    const totalScore = Math.round((taScore * 0.3) + (grScore * 0.3) + (vocScore * 0.2) + (stScore * 0.2));
    const passed = totalScore >= 65;
    const cefrLevel = totalScore >= 85 ? "B2" : totalScore >= 65 ? "B1" : "A2";

    const corrections = [];
    if (!hasSalutation) {
      corrections.push({
        issue: "Thiếu lời chào mở đầu trang trọng",
        suggestion: "Nên bắt đầu bằng: 'Dear Sir/Madam,' hoặc 'Dear Hiring Manager,'"
      });
    }
    if (!hasApplicationReason) {
      corrections.push({
        issue: "Chưa nêu rõ mục đích ứng tuyển",
        suggestion: "Sử dụng câu chuẩn Empower: 'I am writing to apply for the position of... which you advertised online.'"
      });
    }
    if (!hasCvAttachment) {
      corrections.push({
        issue: "Chưa đề cập việc đính kèm hồ sơ CV",
        suggestion: "Thêm câu: 'I attach a copy of my CV, with details of my past employment.'"
      });
    }
    if (!hasClosing) {
      corrections.push({
        issue: "Thiếu lời kết thư lịch sự",
        suggestion: "Kết thúc bằng: 'I look forward to hearing from you. Yours faithfully, [Tên bạn]'."
      });
    }

    return {
      score: totalScore,
      cefrLevel,
      passed,
      targetAd: targetAdTitle,
      criteria: {
        taskAchievement: taScore,
        grammarAccuracy: grScore,
        vocabulary: vocScore,
        structure: stScore
      },
      summary: passed 
        ? `Chúc mừng! Bài viết đạt chuẩn CEFR ${cefrLevel}. Bạn đã thể hiện bố cục thư xin việc rõ ràng và vận dụng tốt các cấu trúc câu giao tiếp công sở.`
        : `Bài viết đang ở mức ${cefrLevel}. Cần bổ sung các thành phần trang trọng của thư xin việc theo mẫu của Penny Longwell.`,
      corrections
    };
  }

  getApiKey() {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('user_gemini_api_key');
      if (saved && saved.trim()) return saved.trim();
    }
    return (import.meta.env.VITE_GEMINI_API_KEY || '').trim();
  }

  setApiKey(key) {
    if (typeof window !== 'undefined') {
      if (key && key.trim()) {
        localStorage.setItem('user_gemini_api_key', key.trim());
      } else {
        localStorage.removeItem('user_gemini_api_key');
      }
    }
  }

  // Helper: Query Google to discover which models are enabled for this key
  async getAvailableGeminiModels(key) {
    const cleanKey = (key || '').trim();
    const isAq = cleanKey.startsWith('AQ.');
    const versions = ['v1beta', 'v1'];

    for (const ver of versions) {
      // For AQ keys, do NOT put ?key= in the query string because Google's gateway returns 404
      const query = isAq ? '' : `?key=${encodeURIComponent(cleanKey)}`;
      try {
        const url = `https://generativelanguage.googleapis.com/${ver}/models${query}`;
        const res = await fetch(url, {
          method: 'GET',
          headers: {
            'x-goog-api-key': cleanKey
          },
          signal: AbortSignal.timeout(6000)
        });
        if (res.ok) {
          const data = await res.json();
          const list = (data.models || [])
            .filter(m => !m.supportedGenerationMethods || m.supportedGenerationMethods.includes('generateContent'))
            .map(m => m.name.replace(/^models\//, ''));
          if (list.length > 0) return { version: ver, models: list };
        }
      } catch (e) {
        // continue
      }
    }
    return null;
  }

  // Live tester for Gemini API Key with informative diagnostics
  async testGeminiApiKey(keyToTest) {
    const key = (keyToTest || this.getApiKey() || '').trim();
    if (!key) {
      return {
        success: false,
        error: "Chưa có API Key. Vui lòng nhập mã key từ Google AI Studio (chuỗi bắt đầu bằng AQ... hoặc AIzaSy...)."
      };
    }

    const isAq = key.startsWith('AQ.');

    // 1. Try to auto-detect supported models from Google
    const detected = await this.getAvailableGeminiModels(key);
    let candidateModels = [
      'gemini-3.5-flash-lite',
      'gemini-3.8-flash',
      'gemini-flash-latest',
      'gemini-flash-lite-latest',
      'gemini-2.5-flash',
      'gemini-2.5-pro'
    ];
    let apiVersion = 'v1beta';

    if (detected && detected.models.length > 0) {
      apiVersion = detected.version;
      const flashModels = detected.models.filter(m => m.includes('flash') || m.includes('pro'));
      if (flashModels.length > 0) {
        // prioritize 3.5-flash-lite if available
        candidateModels = [
          ...flashModels.filter(m => m.includes('3.5') || m.includes('3.8') || m.includes('latest')),
          ...flashModels
        ];
        candidateModels = [...new Set(candidateModels)];
      }
    }

    let lastError = null;

    // We test endpoints: For AQ. keys Google strictly requires header-only (query string ?key= causes HTTP 404)
    const urlStyles = isAq ? ['header-only'] : ['header-only', 'with-query'];

    for (const style of urlStyles) {
      for (const model of candidateModels) {
        for (const ver of [apiVersion, 'v1beta', 'v1']) {
          try {
            const query = style === 'with-query' ? `?key=${encodeURIComponent(key)}` : '';
            const url = `https://generativelanguage.googleapis.com/${ver}/models/${model}:generateContent${query}`;
            const res = await fetch(url, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': key
              },
              body: JSON.stringify({
                contents: [
                  {
                    role: 'user',
                    parts: [{ text: 'Trả lời đúng 1 từ: OK' }]
                  }
                ]
              }),
              signal: AbortSignal.timeout(10000)
            });

            if (res.ok) {
              const data = await res.json();
              const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || 'OK';
              if (typeof window !== 'undefined') {
                localStorage.setItem('gemini_working_model', model);
                localStorage.setItem('gemini_working_version', ver);
                localStorage.setItem('gemini_working_style', style);
              }
              return {
                success: true,
                model,
                version: ver,
                message: `✅ Kết nối thành công tới ${model} (${ver})!\nPhản hồi từ AI: "${reply.trim()}".\nKey Google AI Studio (${key.substring(0, 8)}...) đã sẵn sàng hoạt động.`
              };
            } else {
              const errBody = await res.json().catch(() => ({}));
              const status = res.status;
              const msg = errBody?.error?.message || res.statusText;
              const reason = errBody?.error?.status || '';

              if (status === 400 && (msg.includes('API key not valid') || reason === 'INVALID_ARGUMENT')) {
                return {
                  success: false,
                  status,
                  error: `Mã API Key không hợp lệ (Google báo: API key not valid). Hãy kiểm tra lại toàn bộ chuỗi ký tự key tại aistudio.google.com/app/apikey.`
                };
              } else if (status === 403 || reason === 'PERMISSION_DENIED') {
                return {
                  success: false,
                  status,
                  error: `Truy cập bị từ chối (403 Permission Denied). Chi tiết: ${msg}. Vui lòng kiểm tra quyền truy cập của dự án trên Google AI Studio hoặc kích hoạt Generative Language API trong Google Cloud Console.`
                };
              } else if (status === 429 || reason === 'RESOURCE_EXHAUSTED') {
                return {
                  success: false,
                  status,
                  error: `Hạn mức gọi miễn phí đã tạm thời hết (429 Quota Exceeded). Vui lòng đợi 1-2 phút rồi thử lại.`
                };
              }

              lastError = `[${ver}/${model} via ${style}] HTTP ${status}: ${msg}`;
            }
          } catch (err) {
            lastError = err.name === 'TimeoutError'
              ? "Hết thời gian chờ kết nối tới máy chủ Google (Timeout 10s)."
              : `Lỗi kết nối mạng: ${err.message || 'Không thể gửi request tới Google API.'}`;
          }
        }
      }
    }

    return {
      success: false,
      error: `Không thể kết nối tới Google Gemini. Lỗi: ${lastError}\n(👉 Hãy bấm nút 'Copy cURL quickstart' trong popup Google AI Studio và gửi cho tôi đoạn cURL đó để khớp lệnh chuẩn 100%).`
    };
  }

  async askGemini(question, currentTab = "grammar") {
    const apiKey = this.getApiKey();
    if (!apiKey) return { ok: false, noKey: true, error: "Chưa cấu hình API Key." };

    const isAq = apiKey.startsWith('AQ.');
    let cachedModel = 'gemini-3.5-flash-lite';
    let cachedVersion = 'v1beta';
    let cachedStyle = isAq ? 'header-only' : 'with-query';

    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('gemini_working_model');
      if (saved && !saved.includes('1.5') && !saved.includes('2.0')) {
        cachedModel = saved;
      } else {
        cachedModel = 'gemini-3.5-flash-lite';
        localStorage.setItem('gemini_working_model', cachedModel);
      }
      cachedVersion = localStorage.getItem('gemini_working_version') || 'v1beta';
      cachedStyle = localStorage.getItem('gemini_working_style') || (isAq ? 'header-only' : 'with-query');
    }

    const models = [
      cachedModel,
      'gemini-3.5-flash-lite',
      'gemini-3.8-flash',
      'gemini-flash-latest',
      'gemini-flash-lite-latest',
      'gemini-2.5-flash'
    ];
    const uniqueModels = [...new Set(models)];
    let lastError = null;

    const systemPrompt = `Bạn là Trợ lý AI và Giảng viên tiếng Anh chuyên môn cao cho giáo trình Cambridge English Empower B1 - Unit 5 (Chủ đề: Work & Jobs).
Nhiệm vụ:
1. Giải đáp chi tiết, ân cần, nhiệt tình và thông minh mọi câu hỏi của học viên (dịch thuật, phân tích ngữ pháp, giải thích từ vựng, viết thư xin việc, đóng vai hội thoại).
2. Khi dịch câu hoặc phân tích ngữ pháp, luôn đưa ra cả phong cách trang trọng (Formal) và thông dụng (Informal), giải thích cấu trúc câu và từ loại.
3. Trả lời bằng tiếng Việt chuẩn mực, trình bày rõ ràng với Markdown (gạch đầu dòng, in đậm từ khóa quan trọng).
Ngữ cảnh bài học hiện tại học viên đang xem: ${currentTab}.`;

    const payload = {
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: `${systemPrompt}\n\n[CÂU HỎI CỦA HỌC VIÊN]:\n${question}`
            }
          ]
        }
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1200
      }
    };

    // For AQ. keys Google rejects ?key= query parameter with HTTP 404, must be purely header-only
    const stylesToTry = isAq ? ['header-only'] : ['header-only', 'with-query'];

    for (const style of stylesToTry) {
      for (const model of uniqueModels) {
        for (const ver of [cachedVersion, 'v1beta']) {
          try {
            const query = style === 'with-query' ? `?key=${encodeURIComponent(apiKey)}` : '';
            const url = `https://generativelanguage.googleapis.com/${ver}/models/${model}:generateContent${query}`;
            const res = await fetch(url, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKey
              },
              body: JSON.stringify(payload),
              signal: AbortSignal.timeout(10000)
            });

            if (res.ok) {
              const data = await res.json();
              const reply = data.candidates?.[0]?.content?.parts?.[0]?.text;
              if (reply && reply.trim()) {
                if (typeof window !== 'undefined') {
                  localStorage.setItem('gemini_working_model', model);
                  localStorage.setItem('gemini_working_version', ver);
                  localStorage.setItem('gemini_working_style', style);
                }
                return { ok: true, text: reply.trim(), model, version: ver };
              }
            } else {
              const errData = await res.json().catch(() => ({}));
              const errMsg = errData?.error?.message || `HTTP ${res.status}: ${res.statusText}`;
              lastError = errMsg;
              // If project has API disabled or key invalid, don't spam further attempts
              if (res.status === 400 && errMsg.includes('API key not valid')) {
                return {
                  ok: false,
                  invalidKey: true,
                  error: "Mã API Key không hợp lệ (Google báo: API key not valid). Vui lòng kiểm tra lại mã key."
                };
              }
              if (res.status === 404 && (errMsg.includes('not been used in project') || errMsg.includes('disabled'))) {
                return {
                  ok: false,
                  error: `Google báo lỗi dự án: ${errMsg}. Vui lòng tạo API Key trong dự án mới (Create API key in NEW project) tại Google AI Studio.`
                };
              }
            }
          } catch (err) {
            lastError = err.message;
          }
        }
      }
      // If header-only failed across all models with 404, stop immediately and return clear diagnosis
      if (lastError) break;
    }

    return {
      ok: false,
      error: lastError || "Không nhận được phản hồi từ Google Gemini."
    };
  }

  // 3. IN-LESSON AI CHATBOT (Priority: Real Gemini API -> Java Backend -> Local Cambridge Knowledge)
  async askTutorAsync(question, currentTab = "grammar") {
    const hasKey = !!this.getApiKey();

    // 1. Try Gemini API directly if key is configured
    if (hasKey) {
      const geminiResult = await this.askGemini(question, currentTab);
      if (geminiResult.ok) {
        return geminiResult.text;
      }

      // If key is configured but failed, warn user explicitly so they know why!
      const offlineFallback = this.askTutor(question, currentTab);
      return `⚠️ **Không thể kết nối Google Gemini API**: ${geminiResult.error}
*(Vui lòng bấm nút **API Key** ở góc trên để kiểm tra hoặc nhập lại Key chuẩn).*

---
🤖 **Câu trả lời từ trợ lý ngoại tuyến (Cambridge B1 Offline):**

${offlineFallback}`;
    }

    // 2. Try Java Backend (http://localhost:8080/api/ai/chat)
    try {
      const res = await fetch(`${JAVA_BACKEND_URL}/api/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, context: currentTab }),
        signal: AbortSignal.timeout(3000)
      });
      if (res.ok) {
        const data = await res.json();
        if (data.reply) return data.reply;
      }
    } catch (e) {
      // Backend not running
    }

    // 3. Built-in Cambridge B1 pedagogical knowledge fallback
    const offlineReply = this.askTutor(question, currentTab);
    return offlineReply;
  }

  askTutor(question, currentTab = "grammar") {
    if (!question || !question.trim()) {
      return "Xin chào! Bạn có thắc mắc gì về bài học Unit 5 (ngữ pháp must/have to/can/will/might, từ vựng nghề nghiệp, hay cách viết thư xin việc) không? Hãy hỏi mình nhé!";
    }

    const q = question.toLowerCase();

    if (q.includes("must") && (q.includes("have to") || q.includes("khác"))) {
      return `📌 **Khác biệt giữa 'must' và 'have to' trong Cambridge Empower B1:**
1. **'must'**: Thường dùng khi sự bắt buộc đến từ **người nói có thẩm quyền** (Speaker in charge) hoặc quy định pháp luật nghiêm ngặt.
   • *Ví dụ trong sách*: "Architects must wear helmets at all times on site."
2. **'have to'**: Dùng cho sự bắt buộc đến từ **hoàn cảnh bên ngoài** hoặc tính chất công việc.
   • *Ví dụ trong sách*: "I'm a software engineer. I have to work long hours."
3. **Lưu ý đặc biệt**: Ở thể PHỦ ĐỊNH ('mustn't' vs 'don't have to'), nghĩa của chúng hoàn toàn khác nhau!`;
    }

    if (q.includes("mustn't") || q.includes("don't have to") || (q.includes("phủ định") && q.includes("must"))) {
      return `⚠️ **Bẫy ngữ pháp cực kỳ quan trọng: 'mustn't' vs 'don't have to':**
• **mustn't = CẤM ĐOÁN TUYỆT ĐỐI (Prohibited / You have NO choice)**:
  - *Ví dụ*: "Designers mustn't make copies of artwork." (Cấm sao chép bản vẽ!).
• **don't have to = KHÔNG BẮT BUỘC (Not necessary / You have a choice)**:
  - *Ví dụ*: "Tomorrow's Sunday, so I don't have to get up early." (Chủ nhật được nghỉ, dậy sớm hay ngủ nướng là tùy bạn, không ai bắt ép).`;
    }

    if (q.includes("will") || q.includes("might")) {
      return `🔮 **Sự khác nhau giữa 'will' và 'might' (Bài 5B - Dự đoán tương lai):**
• **will / won't**: Dùng khi bạn **chắc chắn 100%** theo suy đoán của bản thân.
  - *Ví dụ*: "I'm sure I will make some really useful contacts."
• **might / might not**: Dùng khi khả năng chỉ khoảng **50% (không chắc chắn)**.
  - *Ví dụ*: "I might work abroad after I graduate."`;
    }

    if (q.includes("phát âm") || q.includes("pronunciation") || q.includes("should") || q.includes("would")) {
      return `🎙️ **Mẹo phát âm chuẩn modal verbs (Audio 05.17):**
• Trong các từ **'should'**, **'would'**, **'could'**, chữ cái **'l' là âm câm (silent)**, tuyệt đối không được đọc!
• Nguyên âm là âm **/ʊ/** (ngắn, hơi tròn môi, thả lỏng):
  - *would* đọc là /wʊd/ (giống 'wood').
  - *should* đọc là /ʃʊd/.
  - *could* đọc là /kʊd/.`;
    }

    if (q.includes("thư xin việc") || q.includes("job application") || q.includes("email")) {
      return `✉️ **Bố cục 7 phần chuẩn của thư xin việc (Mẫu Penny Longwell - 5D):**
1. **Salutation**: "Dear Sir/Madam,"
2. **Lý do viết thư**: "I am writing to apply for the job of [Vị trí] at [Tên công ty], which you advertised online."
3. **Giới thiệu bản thân & thời gian rảnh**: "I am a student... and I am available to work from next term."
4. **Tại sao muốn ứng tuyển & kinh nghiệm**: "A job at your cafe would be an exciting opportunity... I have experience in..."
5. **Đính kèm CV**: "I attach a copy of my CV..."
6. **Hỏi thêm thông tin**: "Could you please send me information about the working hours?"
7. **Kết thư**: "I look forward to hearing from you. Yours faithfully, [Họ tên]".`;
    }

    return `Cảm ơn bạn đã hỏi về "${question}". Trong giáo trình Cambridge Empower B1 - Unit 5 (Work & Jobs), phần này tập trung vào việc mô tả công việc bằng 'have to/must/can', dự đoán sự nghiệp tương lai bằng 'will/might', và giao tiếp công sở.`;
  }
}

export const aiService = new AiEvaluationService();
