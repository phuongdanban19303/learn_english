import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Sparkles, Bot, HelpCircle, User, ArrowRight, Key, Settings, Check, RefreshCw, AlertCircle, CheckCircle2 } from 'lucide-react';
import { aiService } from '../services/aiEvaluationService';
import { sfx } from '../services/soundEffects';

export function AiTutorModal({ currentTab }) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [savedKey, setSavedKey] = useState('');
  const [isTestingKey, setIsTestingKey] = useState(false);
  const [testResult, setTestResult] = useState(null); // { success: boolean, message: string }
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Chào bạn! Mình là Trợ lý AI Giáo trình Cambridge Empower B1. Bạn có thắc mắc gì về ngữ pháp (must / have to / can / will / might), từ vựng nghề nghiệp, hay cách viết thư xin việc Unit 5 không?'
    }
  ]);

  useEffect(() => {
    const k = aiService.getApiKey();
    setSavedKey(k);
    setApiKeyInput(k);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  const handleSaveApiKey = () => {
    sfx.playClick();
    const cleanKey = apiKeyInput.trim();
    aiService.setApiKey(cleanKey);
    setSavedKey(cleanKey);
    sfx.playCorrect();
    // Also run a test automatically
    handleTestApiKey(cleanKey);
  };

  const handleTestApiKey = async (keyOverride) => {
    const key = (keyOverride !== undefined ? keyOverride : apiKeyInput).trim();
    if (!key) {
      setTestResult({
        success: false,
        message: "Chưa có key! Hãy dán mã API key từ Google AI Studio (bắt đầu bằng AQ... hoặc AIzaSy...)."
      });
      return;
    }
    setIsTestingKey(true);
    setTestResult(null);

    const res = await aiService.testGeminiApiKey(key);
    setIsTestingKey(false);
    if (res.success) {
      setTestResult({ success: true, message: res.message });
      sfx.playCorrect();
    } else {
      setTestResult({ success: false, message: res.error });
      sfx.playIncorrect();
    }
  };

  const quickQuestions = [
    "Dịch câu: 'Sếp ơi hôm nay em xin nghỉ ốm' sang tiếng Anh trang trọng",
    "Khác biệt giữa must và have to là gì?",
    "Tại sao lại dùng don't have to thay vì mustn't?",
    "Khi nào dùng will và khi nào dùng might?",
    "Bố cục 7 phần chuẩn của thư xin việc 5D?"
  ];

  const handleSendMessage = async (textToSend) => {
    const text = textToSend || inputMessage;
    if (!text.trim() || isThinking) return;

    sfx.playClick();
    const userMsg = { sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsThinking(true);

    try {
      const botReply = await aiService.askTutorAsync(text, currentTab);
      setMessages(prev => [...prev, { sender: 'bot', text: botReply }]);
      sfx.playCorrect();
    } catch (e) {
      const fallbackReply = aiService.askTutor(text, currentTab);
      setMessages(prev => [...prev, { sender: 'bot', text: fallbackReply }]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => {
          sfx.playClick();
          setIsOpen(!isOpen);
        }}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 9999,
          background: 'linear-gradient(135deg, #0284c7 0%, #6366f1 100%)',
          color: 'white',
          border: 'none',
          borderRadius: '50px',
          padding: '12px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          boxShadow: '0 8px 25px rgba(2, 132, 199, 0.45)',
          cursor: 'pointer',
          fontWeight: 700,
          fontSize: '0.95rem',
          transition: 'transform 0.2s ease'
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <Bot size={22} />
        <span>Hỏi Trợ Lý AI</span>
        <span style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          background: '#22c55e',
          display: 'inline-block'
        }} />
      </button>

      {/* Floating Chat Modal */}
      {isOpen && (
        <div style={{
          position: 'fixed',
          bottom: '80px',
          right: '24px',
          width: '420px',
          maxWidth: 'calc(100vw - 32px)',
          height: '560px',
          maxHeight: 'calc(100vh - 120px)',
          background: '#0f172a',
          border: '1px solid #334155',
          borderRadius: '16px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
          zIndex: 10000,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}>
          {/* Header */}
          <div style={{
            padding: '14px 18px',
            background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
            borderBottom: '1px solid #334155',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #0284c7 0%, #38bdf8 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white'
              }}>
                <Bot size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#f8fafc' }}>
                  AI Trợ Giảng Unit 5 (Empower B1)
                </div>
                <div style={{ fontSize: '0.72rem', color: '#38bdf8' }}>
                  Sẵn sàng giải đáp ngữ pháp & bài tập
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                onClick={() => {
                  sfx.playClick();
                  setShowKeyModal(!showKeyModal);
                }}
                title={savedKey ? "Đã lưu Gemini API Key (Bấm để kiểm tra)" : "Cài đặt Gemini API Key"}
                style={{
                  background: savedKey ? 'rgba(34, 197, 94, 0.2)' : 'rgba(56, 189, 248, 0.15)',
                  border: `1px solid ${savedKey ? '#22c55e' : 'rgba(56, 189, 248, 0.3)'}`,
                  color: savedKey ? '#86efac' : '#38bdf8',
                  borderRadius: '6px',
                  padding: '4px 8px',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <Key size={14} />
                <span>{savedKey ? 'API Key: ĐÃ LƯU' : 'Cài API Key'}</span>
              </button>

              <button
                onClick={() => setIsOpen(false)}
                style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '4px' }}
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* API Key Drawer */}
          {showKeyModal && (
            <div style={{
              background: '#1e293b',
              padding: '12px 16px',
              borderBottom: '1px solid #334155'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                <span style={{ fontSize: '0.82rem', color: '#f8fafc', fontWeight: 700 }}>
                  🔑 Cấu Hình Google Gemini API Key
                </span>
                <span style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Miễn phí 100%</span>
              </div>
              <div style={{ fontSize: '0.74rem', color: '#94a3b8', marginBottom: '8px', lineHeight: 1.4 }}>
                1. Mở trang <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" style={{ color: '#38bdf8', textDecoration: 'underline' }}>aistudio.google.com/app/apikey</a>
                <br />
                2. Bấm <b>"Create API key"</b> rồi copy mã (bắt đầu bằng <code>AIzaSy...</code>)
              </div>
              
              <div style={{ display: 'flex', gap: '6px', marginBottom: '8px' }}>
                <input
                  type="password"
                  placeholder="Dán mã key AIzaSy..."
                  value={apiKeyInput}
                  onChange={(e) => {
                    setApiKeyInput(e.target.value);
                    setTestResult(null);
                  }}
                  style={{
                    flex: 1,
                    background: '#0f172a',
                    border: '1px solid #475569',
                    borderRadius: '6px',
                    padding: '6px 10px',
                    fontSize: '0.78rem',
                    color: '#f8fafc',
                    outline: 'none'
                  }}
                />
                <button
                  onClick={handleSaveApiKey}
                  style={{
                    background: '#0284c7',
                    border: 'none',
                    borderRadius: '6px',
                    color: 'white',
                    padding: '6px 10px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap'
                  }}
                >
                  Lưu & Thử
                </button>
                <button
                  onClick={() => handleTestApiKey()}
                  disabled={isTestingKey}
                  style={{
                    background: isTestingKey ? '#475569' : '#10b981',
                    border: 'none',
                    borderRadius: '6px',
                    color: 'white',
                    padding: '6px 10px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    cursor: isTestingKey ? 'not-allowed' : 'pointer',
                    whiteSpace: 'nowrap',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  {isTestingKey ? <RefreshCw size={12} className="spin" /> : <CheckCircle2 size={12} />}
                  <span>{isTestingKey ? 'Đang test...' : 'Test Key'}</span>
                </button>
              </div>

              {/* Test Result Message Box */}
              {testResult && (
                <div style={{
                  padding: '8px 10px',
                  borderRadius: '6px',
                  fontSize: '0.74rem',
                  lineHeight: 1.4,
                  background: testResult.success ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                  border: `1px solid ${testResult.success ? '#22c55e' : '#ef4444'}`,
                  color: testResult.success ? '#86efac' : '#fca5a5',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '6px'
                }}>
                  {testResult.success ? <CheckCircle2 size={15} style={{ flexShrink: 0, marginTop: '2px' }} /> : <AlertCircle size={15} style={{ flexShrink: 0, marginTop: '2px' }} />}
                  <div style={{ whiteSpace: 'pre-line' }}>{testResult.message}</div>
                </div>
              )}
            </div>
          )}

          {/* Messages list */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            {messages.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  gap: '8px',
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '88%'
                }}
              >
                {msg.sender === 'bot' && (
                  <div style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '8px',
                    background: '#0284c7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: '2px'
                  }}>
                    <Bot size={16} color="white" />
                  </div>
                )}
                <div style={{
                  background: msg.sender === 'user' ? '#0284c7' : '#1e293b',
                  color: msg.sender === 'user' ? '#ffffff' : '#f1f5f9',
                  padding: '10px 14px',
                  borderRadius: msg.sender === 'user' ? '14px 14px 2px 14px' : '14px 14px 14px 2px',
                  fontSize: '0.86rem',
                  lineHeight: 1.55,
                  whiteSpace: 'pre-wrap',
                  border: msg.sender === 'bot' ? '1px solid #334155' : 'none'
                }}>
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Thinking indicator */}
            {isThinking && (
              <div style={{ display: 'flex', gap: '8px', alignSelf: 'flex-start', maxWidth: '85%' }}>
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '8px',
                  background: '#0284c7',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Bot size={16} color="white" />
                </div>
                <div style={{
                  background: '#1e293b',
                  color: '#38bdf8',
                  padding: '8px 14px',
                  borderRadius: '14px 14px 14px 2px',
                  fontSize: '0.82rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  border: '1px solid #334155'
                }}>
                  <Sparkles size={14} className="spin" />
                  <span>AI đang soạn câu trả lời chuyên sâu...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div style={{
            padding: '8px 12px',
            background: 'rgba(15, 23, 42, 0.8)',
            borderTop: '1px solid #1e293b',
            display: 'flex',
            gap: '6px',
            overflowX: 'auto',
            whiteSpace: 'nowrap'
          }}>
            {quickQuestions.map((q, idx) => (
              <button
                key={idx}
                disabled={isThinking}
                onClick={() => handleSendMessage(q)}
                style={{
                  background: 'rgba(56, 189, 248, 0.1)',
                  border: '1px solid rgba(56, 189, 248, 0.25)',
                  color: '#38bdf8',
                  padding: '4px 10px',
                  borderRadius: '12px',
                  fontSize: '0.74rem',
                  cursor: isThinking ? 'not-allowed' : 'pointer',
                  flexShrink: 0
                }}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div style={{
            padding: '12px',
            background: '#1e293b',
            borderTop: '1px solid #334155',
            display: 'flex',
            gap: '8px'
          }}>
            <input
              type="text"
              placeholder={isThinking ? "Đang xử lý câu hỏi..." : "Đặt câu hỏi về bài học, dịch thuật, ngữ pháp..."}
              disabled={isThinking}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !isThinking && handleSendMessage()}
              style={{
                flex: 1,
                background: '#0f172a',
                border: '1px solid #334155',
                borderRadius: '8px',
                padding: '8px 12px',
                color: '#f8fafc',
                fontSize: '0.86rem',
                outline: 'none',
                opacity: isThinking ? 0.7 : 1
              }}
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={isThinking || !inputMessage.trim()}
              style={{
                background: isThinking || !inputMessage.trim() ? '#475569' : '#0284c7',
                border: 'none',
                borderRadius: '8px',
                padding: '8px 14px',
                color: 'white',
                cursor: isThinking || !inputMessage.trim() ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background 0.2s'
              }}
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

