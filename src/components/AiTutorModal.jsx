import React, { useState, useEffect, useRef } from 'react';
import { Bot, X, Send, Sparkles, Key, RefreshCw, AlertCircle, CheckCircle2 } from 'lucide-react';
import { aiService } from '../services/aiEvaluationService';
import { sfx } from '../services/soundEffects';

export function AiTutorModal({ currentTab }) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [savedKey, setSavedKey] = useState('');
  const [isTestingKey, setIsTestingKey] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef(null);

  const isUnit7 = typeof currentTab === 'string' && currentTab.includes('Unit 7');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: isUnit7
        ? 'Chào bạn! Mình là Trợ lý AI Cambridge Empower B1 (Unit 7: Changes). Bạn cần hỏi gì về Comparatives/Superlatives, used to, đi khám bác sĩ 7C, từ nối thời gian 7D hay Wordpower change không?'
        : 'Chào bạn! Mình là Trợ lý AI Cambridge Empower B1 (Unit 6: Problems & Advice). Bạn cần hỏi gì về Imperative, should / shouldn\'t, to + V, câu cảm thông hay bài viết email khuyên bạn 6D không?'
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

  const handleTestApiKey = async (keyOverride) => {
    const key = (keyOverride !== undefined ? keyOverride : apiKeyInput).trim();
    if (!key) {
      setTestResult({
        success: false,
        message: 'Chưa có key! Hãy dán mã API key từ Google AI Studio (bắt đầu bằng AQ... hoặc AIzaSy...).'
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

  const handleSaveApiKey = () => {
    sfx.playClick();
    const cleanKey = apiKeyInput.trim();
    aiService.setApiKey(cleanKey);
    setSavedKey(cleanKey);
    sfx.playCorrect();
    handleTestApiKey(cleanKey);
  };

  const quickQuestions = isUnit7
    ? [
      'Phân biệt Comparatives, Superlatives và not as ... as (Unit 7A)?',
      'Khi nào dùng used to và didn\'t use to (Unit 7B)?',
      'Quy tắc ngữ điệu lên ↗ / xuống ↘ khi bác sĩ đặt câu hỏi (7C)?',
      'Cách dùng To begin with, Soon, After a while, In the end (7D)?'
    ]
    : [
      'Phân biệt Imperative với should / shouldn\'t trong Unit 6A?',
      'Khi nào dùng Tính từ + to + V (safe to swim, easy to do)?',
      'Các mẫu câu hỏi thăm & động viên (Showing sympathy) ở 6C?',
      'Cách dùng linking words however, although, also trong bài viết 6D?'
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
    } catch {
      const fallbackReply = aiService.askTutor(text, currentTab);
      setMessages(prev => [...prev, { sender: 'bot', text: fallbackReply }]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <>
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
          background: 'linear-gradient(135deg, #3c7d94 0%, #2d5f73 100%)',
          color: '#eef4f7',
          border: '1px solid #6ba6b8',
          borderRadius: '50px',
          padding: '12px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          boxShadow: '0 10px 26px rgba(10, 14, 20, 0.4)',
          cursor: 'pointer',
          fontWeight: 800,
          fontSize: '0.94rem',
          transition: 'transform 0.2s ease'
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      >
        <Bot size={22} />
        <span>Hỏi Trợ Lý AI</span>
        <span style={{
          width: '9px',
          height: '9px',
          borderRadius: '50%',
          background: '#68a381',
          display: 'inline-block'
        }} />
      </button>

      {isOpen && (
        <div style={{
          position: 'fixed',
          bottom: '84px',
          right: '24px',
          width: '420px',
          maxWidth: 'calc(100vw - 32px)',
          height: '560px',
          maxHeight: 'calc(100vh - 120px)',
          background: '#27303a',
          border: '1px solid #48586a',
          borderRadius: '20px',
          boxShadow: '0 22px 48px rgba(10, 14, 20, 0.55)',
          zIndex: 10000,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}>
          {/* Header */}
          <div style={{
            padding: '14px 18px',
            background: '#2f3a46',
            borderBottom: '1px solid #3a4654',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #4c8fa8 0%, #68a381 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#eef4f7'
              }}>
                <Bot size={20} />
              </div>
              <div>
                <div style={{ fontSize: '0.94rem', fontWeight: 800, color: 'var(--text-main)' }}>
                  AI Trợ Giảng {isUnit7 ? 'Unit 7' : 'Unit 6'}
                </div>
                <div style={{ fontSize: '0.74rem', color: '#8abfd1', fontWeight: 600 }}>
                  Empower B1 • Sẵn sàng giải đáp
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                onClick={() => {
                  sfx.playClick();
                  setShowKeyModal(!showKeyModal);
                }}
                style={{
                  background: savedKey ? '#253c34' : '#27303a',
                  border: `1px solid ${savedKey ? '#4c7f65' : '#4c7c8e'}`,
                  color: savedKey ? '#c8e6d5' : '#a9d3e0',
                  borderRadius: '8px',
                  padding: '4px 9px',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <Key size={13} />
                <span>{savedKey ? 'API Key: ĐÃ LƯU' : 'Cài API Key'}</span>
              </button>

              <button
                onClick={() => setIsOpen(false)}
                style={{ background: '#27303a', border: '1px solid #48586a', borderRadius: '8px', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* API Key Drawer */}
          {showKeyModal && (
            <div style={{ background: '#222a33', padding: '12px 16px', borderBottom: '1px solid #3a4654' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-main)', fontWeight: 700 }}>
                  🔑 Cấu Hình Google Gemini API Key
                </span>
                <span style={{ fontSize: '0.7rem', color: '#8ab89f', fontWeight: 700 }}>Miễn phí 100%</span>
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginBottom: '8px', lineHeight: 1.4 }}>
                1. Mở <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" style={{ color: '#8abfd1', textDecoration: 'underline' }}>aistudio.google.com/app/apikey</a> • 2. Copy mã (<code>AIzaSy...</code>)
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
                    background: '#1e242b',
                    border: '1px solid #48586a',
                    borderRadius: '8px',
                    padding: '6px 10px',
                    fontSize: '0.78rem',
                    color: 'var(--text-main)',
                    outline: 'none'
                  }}
                />
                <button
                  onClick={handleSaveApiKey}
                  style={{
                    background: '#2d5868',
                    border: '1px solid #6ba6b8',
                    borderRadius: '8px',
                    color: '#eef4f7',
                    padding: '6px 10px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  Lưu &amp; Thử
                </button>
                <button
                  onClick={() => handleTestApiKey()}
                  disabled={isTestingKey}
                  style={{
                    background: isTestingKey ? '#3a4654' : '#2d5a47',
                    border: `1px solid ${isTestingKey ? '#48586a' : '#4c7f65'}`,
                    borderRadius: '8px',
                    color: '#eef4f7',
                    padding: '6px 10px',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    cursor: isTestingKey ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  {isTestingKey ? <RefreshCw size={12} /> : <CheckCircle2 size={12} />}
                  <span>{isTestingKey ? 'Đang test...' : 'Test'}</span>
                </button>
              </div>
              {testResult && (
                <div style={{
                  padding: '8px 10px',
                  borderRadius: '8px',
                  fontSize: '0.74rem',
                  lineHeight: 1.4,
                  background: testResult.success ? '#253c34' : '#3f272a',
                  border: `1px solid ${testResult.success ? '#4c7f65' : '#8f4c50'}`,
                  color: testResult.success ? '#c8e6d5' : '#f2cfd1',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '6px'
                }}>
                  {testResult.success ? <CheckCircle2 size={15} /> : <AlertCircle size={15} />}
                  <div style={{ whiteSpace: 'pre-line' }}>{testResult.message}</div>
                </div>
              )}
            </div>
          )}

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', background: '#1e242b' }}>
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
                    background: '#2d5868',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: '2px'
                  }}>
                    <Bot size={16} color="#eef4f7" />
                  </div>
                )}
                <div style={{
                  background: msg.sender === 'user' ? '#2d5868' : '#27303a',
                  color: msg.sender === 'user' ? '#eef4f7' : 'var(--text-main)',
                  padding: '10px 14px',
                  borderRadius: msg.sender === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                  fontSize: '0.86rem',
                  lineHeight: 1.55,
                  whiteSpace: 'pre-wrap',
                  border: msg.sender === 'bot' ? '1px solid #3a4654' : '1px solid #4c7c8e'
                }}>
                  {msg.text}
                </div>
              </div>
            ))}

            {isThinking && (
              <div style={{ display: 'flex', gap: '8px', alignSelf: 'flex-start' }}>
                <div style={{
                  background: '#27303a',
                  color: '#8abfd1',
                  padding: '8px 14px',
                  borderRadius: '14px',
                  fontSize: '0.82rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  border: '1px solid #3a4654'
                }}>
                  <Sparkles size={14} />
                  <span>AI đang trả lời...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div style={{
            padding: '8px 12px',
            background: '#27303a',
            borderTop: '1px solid #3a4654',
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
                  background: '#2f3a46',
                  border: '1px solid #48586a',
                  color: '#a9d3e0',
                  padding: '5px 11px',
                  borderRadius: '14px',
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  cursor: isThinking ? 'not-allowed' : 'pointer',
                  flexShrink: 0
                }}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div style={{ padding: '12px', background: '#27303a', borderTop: '1px solid #3a4654', display: 'flex', gap: '8px' }}>
            <input
              type="text"
              placeholder={isThinking ? 'Đang xử lý câu hỏi...' : 'Hỏi ngữ pháp, dịch câu hoặc bài tập Unit 6...'}
              disabled={isThinking}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !isThinking && handleSendMessage()}
              style={{
                flex: 1,
                background: '#1e242b',
                border: '1px solid #48586a',
                borderRadius: '10px',
                padding: '9px 12px',
                color: 'var(--text-main)',
                fontSize: '0.86rem',
                outline: 'none'
              }}
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={isThinking || !inputMessage.trim()}
              style={{
                background: isThinking || !inputMessage.trim() ? '#3a4654' : '#2d5868',
                border: `1px solid ${isThinking || !inputMessage.trim() ? '#48586a' : '#6ba6b8'}`,
                borderRadius: '10px',
                padding: '9px 14px',
                color: '#eef4f7',
                cursor: isThinking || !inputMessage.trim() ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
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
