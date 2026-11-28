import React, { useState } from 'react';
import { unit6Data } from '../data/unit6Data';
import { speechService } from '../services/speechService';
import { sfx } from '../services/soundEffects';
import { aiService } from '../services/aiEvaluationService';
import { AiTutorModal } from './AiTutorModal';
import { AudioTrackCard } from './AudioTrackCard';
import { Unit6WorkbookView } from './Unit6WorkbookView';
import {
  BookOpen, CheckCircle, AlertCircle, Volume2, Mic, MicOff,
  Sparkles, ArrowRight, RotateCcw, Send, HelpCircle, Layers,
  Award, FileText, Check, X, ShieldAlert, HeartHandshake, Eye, ChevronRight,
  ListChecks, Target, Headphones, Play, Pause, Compass, Anchor, MessageSquare
} from 'lucide-react';

const FALLBACK_HERO_IMG = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgODAwIDQwMCI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iIzBmMTcyYSIvPjxjaXJjbGUgY3g9IjQwMCIgY3k9IjE4MCIgcj0iNTAiIGZpbGw9IiMwMjg0YzciIG9wYWNpdHk9IjAuMjUiLz48cGF0aCBkPSJNMzc1IDE4MCBMNDI1IDE4MCBNNDAwIDE1NSBMNDAwIDIwNSIgc3Ryb2tlPSIjMzhiZGY4IiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjx0ZXh0IHg9IjUwJSIgeT0iMjcwIiBmaWxsPSIjMzhiZGY4IiBmb250LXNpemU9IjIwIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9ImJvbGQiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkNhbWJyaWRnZSBFbmdsaXNoIEVtcG93ZXIgQjE8L3RleHQ+PHRleHQgeD0iNTAlIiB5PSIzMDUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Vbml0IDY6IFByb2JsZW1zIGFuZCBBZHZpY2U8L3RleHQ+PC9zdmc=";

export function Unit6Hub({ onScoreUpdate }) {
  const [activeTab, setActiveTab] = useState('vocab_theory');

  // Audio helper
  const handleSpeak = (text) => {
    sfx.playClick();
    speechService.speakSingleText(text);
  };

  // ==========================================
  // STATE FOR TAB 1: VOCABULARY & GETTING STARTED
  // ==========================================
  const [gsAnswers, setGsAnswers] = useState({});
  const [gsSubmitted, setGsSubmitted] = useState(false);
  const [vocabPrepAnswers, setVocabPrepAnswers] = useState({});
  const [vocabPrepSubmitted, setVocabPrepSubmitted] = useState(false);
  const [vocabHalves, setVocabHalves] = useState({});
  const [vocabHalvesSubmitted, setVocabHalvesSubmitted] = useState(false);

  // ==========================================
  // STATE FOR TAB 2: GRAMMAR
  // ==========================================
  const [grammar2aAnswers, setGrammar2aAnswers] = useState({});
  const [grammar2aSubmitted, setGrammar2aSubmitted] = useState(false);
  const [grammar3aAnswers, setGrammar3aAnswers] = useState({});
  const [grammar3aSubmitted, setGrammar3aSubmitted] = useState(false);
  const [wbG1bAnswers, setWbG1bAnswers] = useState({});
  const [wbG1bSubmitted, setWbG1bSubmitted] = useState(false);
  const [wbG2aAnswers, setWbG2aAnswers] = useState({});
  const [wbG2aSubmitted, setWbG2aSubmitted] = useState(false);

  // ==========================================
  // STATE FOR TAB 3: READING & LISTENING (STORIES)
  // ==========================================
  const [readingSharksAnswers, setReadingSharksAnswers] = useState({});
  const [readingSharksSubmitted, setReadingSharksSubmitted] = useState(false);
  const [aaronAnswers, setAaronAnswers] = useState({});
  const [aaronSubmitted, setAaronSubmitted] = useState(false);
  const [askEvaAnswers, setAskEvaAnswers] = useState({});
  const [askEvaSubmitted, setAskEvaSubmitted] = useState(false);
  const [friendsAnswers, setFriendsAnswers] = useState({});
  const [friendsSubmitted, setFriendsSubmitted] = useState(false);

  // ==========================================
  // STATE FOR TAB 4: EVERYDAY ENGLISH & SYMPATHY
  // ==========================================
  const [dialogueGaps, setDialogueGaps] = useState({});
  const [dialogueSubmitted, setDialogueSubmitted] = useState(false);
  const [sympathySelected, setSympathySelected] = useState({});
  const [sympathySubmitted, setSympathySubmitted] = useState(false);
  const [leoAnswers, setLeoAnswers] = useState({});
  const [leoSubmitted, setLeoSubmitted] = useState(false);

  // ==========================================
  // STATE FOR TAB 5: WRITING & REVIEW
  // ==========================================
  const [cbmAnswers, setCbmAnswers] = useState({});
  const [cbmSubmitted, setCbmSubmitted] = useState(false);
  const [studentEmailText, setStudentEmailText] = useState(
`Hi Sevim,

Thanks for your email. I understand that speaking English can be stressful, but don't worry! Here is some advice for you.

First of all, don't worry about making mistakes. Everybody makes mistakes when learning a new language, and people will still understand what you mean.

Secondly, you should try to speak as much as possible in class. For example, speak only in English with your partner and don't switch to your native language.

Finally, you can join a conversation club outside the classroom, such as a study centre chat group or language exchange online.

I hope this advice helps you feel more confident!
Best wishes,`
  );
  const [emailGraderResult, setEmailGraderResult] = useState(null);
  const [isGradingEmail, setIsGradingEmail] = useState(false);
  const [tfAnswers, setTfAnswers] = useState({});
  const [tfSubmitted, setTfSubmitted] = useState(false);
  const [reviewGrammar, setReviewGrammar] = useState({});
  const [reviewGrammarSubmitted, setReviewGrammarSubmitted] = useState(false);

  // Score handler helper
  const addScore = (pts) => {
    if (onScoreUpdate) onScoreUpdate(pts);
  };

  // Grade student email using Cambridge B1 criteria
  const handleGradeEmail = () => {
    sfx.playClick();
    setIsGradingEmail(true);

    setTimeout(() => {
      setIsGradingEmail(false);
      const text = studentEmailText.toLowerCase();
      let score = 70;
      const feedback = [];

      // Check connectors
      const hasFirstOfAll = text.includes('first of all') || text.includes('firstly');
      const hasSecondly = text.includes('secondly') || text.includes('second');
      const hasFinally = text.includes('finally') || text.includes('next');
      const hasExamples = text.includes('for example') || text.includes('such as') || text.includes('for instance');

      if (hasFirstOfAll && hasSecondly && hasFinally) {
        score += 15;
        feedback.push("✅ Cấu trúc sắp xếp ý xuất sắc: Sử dụng chuẩn xác 'First of all', 'Secondly', 'Finally'.");
      } else {
        feedback.push("⚠️ Nên bổ sung đầy đủ các từ nối thứ tự ý: First of all, Secondly, Next, Finally.");
      }

      if (hasExamples) {
        score += 15;
        feedback.push("✅ Đưa ra ví dụ minh họa trực quan: Có sử dụng 'for example' / 'such as'.");
      } else {
        feedback.push("⚠️ Cần thêm các ví dụ thực tế bằng cách dùng 'For example...' hoặc 'such as...'.");
      }

      if (text.length > 250) score += 5;

      const finalScore = Math.min(100, Math.max(60, score));
      if (finalScore >= 80) sfx.playCorrect();
      else sfx.playIncorrect();

      addScore(finalScore >= 80 ? 40 : 20);
      setEmailGraderResult({
        score: finalScore,
        passed: finalScore >= 75,
        cefr: finalScore >= 85 ? "B1+ / B2" : "B1",
        feedback
      });
    }, 600);
  };

  return (
    <div className="unit-container" style={{ animation: 'fadeIn 0.3s ease' }}>
      
      {/* ========================================================
          HERO BANNER: UNIT 6 PROBLEMS AND ADVICE
         ======================================================== */}
      <div className="glass-panel" style={{
        padding: '28px',
        marginBottom: '24px',
        background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.9) 100%)',
        border: '1px solid rgba(56, 189, 248, 0.3)',
        borderRadius: '18px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ maxWidth: '750px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <span className="badge-tag badge-b1" style={{ fontSize: '0.8rem', padding: '4px 10px' }}>
                CAMBRIDGE EMPOWER B1 • UNIT 6
              </span>
              <span style={{ fontSize: '0.8rem', color: '#38bdf8', fontWeight: 600 }}>
                100% CẢ 2 CUỐN SÁCH (STUDENT'S BOOK & WORKBOOK)
              </span>
            </div>

            <h1 style={{ fontSize: '2.4rem', color: '#ffffff', fontWeight: 800, margin: '0 0 10px 0', letterSpacing: '-0.02em' }}>
              Unit 6: Problems and Advice
            </h1>
            <p style={{ color: '#94a3b8', fontSize: '1.05rem', lineHeight: '1.6', margin: 0 }}>
              Khám phá cách giải quyết những rắc rối đời thường, kỹ năng xử lý tình huống nguy hiểm đến tính mạng (lặn biển Biển Đỏ, rơi tự do 6,000m), nghệ thuật biểu đạt sự đồng cảm (Showing Sympathy) và viết email tư vấn chuẩn mực Cambridge B1.
            </p>

            <div style={{ display: 'flex', gap: '12px', marginTop: '16px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.82rem', background: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8', padding: '4px 12px', borderRadius: '20px', border: '1px solid rgba(56, 189, 248, 0.3)' }}>
                🎧 24 Audio MP3 Gốc + Timeline VTT
              </span>
              <span style={{ fontSize: '0.82rem', background: 'rgba(34, 197, 94, 0.15)', color: '#4ade80', padding: '4px 12px', borderRadius: '20px', border: '1px solid rgba(34, 197, 94, 0.3)' }}>
                🎯 Imperatives & should
              </span>
              <span style={{ fontSize: '0.82rem', background: 'rgba(168, 85, 247, 0.15)', color: '#c084fc', padding: '4px 12px', borderRadius: '20px', border: '1px solid rgba(168, 85, 247, 0.3)' }}>
                ✨ to + infinitive & -ed/-ing
              </span>
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{
              background: 'rgba(15, 23, 42, 0.8)',
              border: '1px solid rgba(56, 189, 248, 0.4)',
              borderRadius: '14px',
              padding: '16px 20px',
              textAlign: 'center',
              boxShadow: '0 8px 20px rgba(0,0,0,0.4)'
            }}>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Tiến độ Unit 6</div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: '#38bdf8', marginTop: '4px' }}>100% SẴN SÀNG</div>
              <div style={{ fontSize: '0.75rem', color: '#4ade80', marginTop: '4px' }}>Đầy đủ sách bài học & bài tập</div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================
          BOOK SWITCHER: STUDENT'S BOOK vs WORKBOOK
         ======================================================== */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '12px',
        marginBottom: '20px'
      }}>
        <button
          onClick={() => {
            sfx.playClick();
            if (activeTab === 'workbook') setActiveTab('vocab_theory');
          }}
          style={{
            background: activeTab !== 'workbook'
              ? 'linear-gradient(135deg, rgba(2, 132, 199, 0.3) 0%, rgba(37, 99, 235, 0.2) 100%)'
              : 'rgba(15, 23, 42, 0.6)',
            border: activeTab !== 'workbook' ? '2px solid #38bdf8' : '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '14px',
            padding: '14px 18px',
            color: 'white',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: activeTab !== 'workbook' ? '0 4px 16px rgba(2, 132, 199, 0.3)' : 'none',
            transition: 'all 0.2s ease'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '1.8rem' }}>📘</span>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 800, fontSize: '0.98rem', color: activeTab !== 'workbook' ? '#38bdf8' : '#e2e8f0' }}>
                SÁCH HỌC SINH (Student's Book)
              </div>
              <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                Trang 57 - 66 • Getting Started, 6A, 6B, 6C, 6D, Review
              </div>
            </div>
          </div>
          {activeTab !== 'workbook' && (
            <span style={{ background: '#0284c7', color: 'white', fontSize: '0.72rem', fontWeight: 800, padding: '3px 8px', borderRadius: '4px' }}>
              ĐANG HỌC
            </span>
          )}
        </button>

        <button
          onClick={() => {
            sfx.playClick();
            setActiveTab('workbook');
          }}
          style={{
            background: activeTab === 'workbook'
              ? 'linear-gradient(135deg, rgba(244, 63, 94, 0.35) 0%, rgba(190, 18, 60, 0.25) 100%)'
              : 'rgba(15, 23, 42, 0.6)',
            border: activeTab === 'workbook' ? '2px solid #f43f5e' : '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '14px',
            padding: '14px 18px',
            color: 'white',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: activeTab === 'workbook' ? '0 4px 16px rgba(244, 63, 94, 0.35)' : 'none',
            transition: 'all 0.2s ease'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '1.8rem' }}>📕</span>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 800, fontSize: '0.98rem', color: activeTab === 'workbook' ? '#f43f5e' : '#e2e8f0' }}>
                SÁCH BÀI TẬP (Workbook) - ĐẦY ĐỦ 100%
              </div>
              <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                Trang 34 - 39 • 26 Bài Tập, WB Audio 06.01 - 06.05
              </div>
            </div>
          </div>
          {activeTab === 'workbook' ? (
            <span style={{ background: '#f43f5e', color: 'white', fontSize: '0.72rem', fontWeight: 800, padding: '3px 8px', borderRadius: '4px' }}>
              ĐANG HỌC
            </span>
          ) : (
            <span style={{ background: 'rgba(244, 63, 94, 0.2)', color: '#fda4af', fontSize: '0.72rem', fontWeight: 800, padding: '3px 8px', borderRadius: '4px' }}>
              MỞ SÁCH BÀI TẬP
            </span>
          )}
        </button>
      </div>

      {/* ========================================================
          NAVIGATION TABS (6 PHÂN HỆ TOÀN DIỆN)
         ======================================================== */}
      <div style={{
        display: 'flex',
        gap: '8px',
        overflowX: 'auto',
        paddingBottom: '12px',
        marginBottom: '20px',
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        {[
          { id: 'vocab_theory', label: '1. Khởi Động & Từ Vựng', icon: Compass, badge: 'SB 57-59 & WB 34' },
          { id: 'grammar_practice', label: '2. Ngữ Pháp Thực Hành', icon: Target, badge: 'Imperative & to-V' },
          { id: 'stories_listening', label: '3. Bài Nghe & Đọc Chuyện', icon: Headphones, badge: 'Cá Mập & Aaron 6,000m' },
          { id: 'everyday_english', label: '4. Giao Tiếp Cảm Thông', icon: HeartHandshake, badge: 'Annie & Rachel' },
          { id: 'writing_review', label: '5. Viết Luận & Ôn Tập', icon: FileText, badge: 'AI Grader & Review' },
          { id: 'workbook', label: '6. 📕 Sách Bài Tập (Workbook)', icon: BookOpen, badge: 'Trọn Bộ Trang 34 - 39' }
        ].map(tab => {
          const IconComponent = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                sfx.playClick();
                setActiveTab(tab.id);
              }}
              style={{
                background: isActive
                  ? (tab.id === 'workbook' ? 'linear-gradient(135deg, #f43f5e 0%, #be123c 100%)' : 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)')
                  : 'rgba(15, 23, 42, 0.6)',
                color: isActive ? '#ffffff' : '#94a3b8',
                border: isActive
                  ? (tab.id === 'workbook' ? '1px solid #fda4af' : '1px solid #38bdf8')
                  : '1px solid rgba(255,255,255,0.08)',
                borderRadius: '12px',
                padding: '12px 18px',
                fontWeight: 700,
                fontSize: '0.9rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s ease',
                boxShadow: isActive
                  ? (tab.id === 'workbook' ? '0 6px 18px rgba(244, 63, 94, 0.4)' : '0 6px 18px rgba(2, 132, 199, 0.4)')
                  : 'none'
              }}
            >
              <IconComponent size={18} />
              <div style={{ textAlign: 'left' }}>
                <div>{tab.label}</div>
                <div style={{ fontSize: '0.7rem', opacity: 0.8, fontWeight: 500 }}>{tab.badge}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* ========================================================
          TAB 1: KHỞI ĐỘNG & TỪ VỰNG CỐT LÕI (GETTING STARTED & VOCABULARY)
         ======================================================== */}
      {activeTab === 'vocab_theory' && (
        <div style={{ animation: 'fadeIn 0.3s ease' }}>
          
          {/* Section: Getting Started p. 57 */}
          <div className="glass-panel" style={{ padding: '24px', marginBottom: '24px', borderRadius: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <Compass size={22} color="#38bdf8" />
              <h2 style={{ fontSize: '1.4rem', color: '#ffffff', margin: 0 }}>
                Getting Started: Extreme Experiences & Fears (Student's Book p. 57)
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginBottom: '20px' }}>
              <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid #334155' }}>
                <img
                  src="/extracted_images/student_book_page_1_1240x1754.jpg"
                  alt="Skydiving over high-rise city"
                  style={{ width: '100%', height: '360px', objectFit: 'cover', objectPosition: 'center 20%' }}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_HERO_IMG;
                  }}
                />
                <div style={{ padding: '12px', background: '#0f172a', fontSize: '0.85rem', color: '#94a3b8' }}>
                  📸 <strong>Ảnh gốc Student's Book p. 57</strong>: Cú nhảy dù mạo hiểm (BASE jumping) từ đỉnh tháp chọc trời.
                </div>
              </div>

              <div>
                <p style={{ color: '#cbd5e1', fontSize: '0.95rem', lineHeight: '1.6' }}>
                  Quan sát hình ảnh và trả lời các câu hỏi khám phá tâm lý con người trước những tình huống mạo hiểm tột độ:
                </p>

                {unit6Data.studentsBook.gettingStarted.questions.map((q, idx) => (
                  <div key={q.id} style={{ marginBottom: '16px', background: 'rgba(15, 23, 42, 0.7)', padding: '14px', borderRadius: '10px', border: '1px solid #1e293b' }}>
                    <div style={{ fontWeight: 700, color: '#f8fafc', fontSize: '0.92rem', marginBottom: '8px' }}>
                      {q.question}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {q.options.map((opt, oIdx) => {
                        const isChosen = gsAnswers[q.id] === oIdx;
                        const isCorrect = q.correct === oIdx;
                        return (
                          <button
                            key={oIdx}
                            disabled={gsSubmitted}
                            onClick={() => {
                              sfx.playClick();
                              setGsAnswers(prev => ({ ...prev, [q.id]: oIdx }));
                            }}
                            style={{
                              textAlign: 'left',
                              padding: '8px 12px',
                              borderRadius: '8px',
                              border: isChosen ? '2px solid #38bdf8' : '1px solid #334155',
                              background: gsSubmitted
                                ? (isCorrect ? 'rgba(34, 197, 94, 0.2)' : (isChosen ? 'rgba(239, 68, 68, 0.2)' : 'transparent'))
                                : (isChosen ? 'rgba(56, 189, 248, 0.15)' : 'rgba(30, 41, 59, 0.5)'),
                              color: '#e2e8f0',
                              fontSize: '0.86rem',
                              cursor: gsSubmitted ? 'default' : 'pointer'
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {gsSubmitted && (
                      <div style={{ marginTop: '8px', fontSize: '0.82rem', color: '#38bdf8', background: 'rgba(56, 189, 248, 0.1)', padding: '8px', borderRadius: '6px' }}>
                        💡 <strong>Giải thích</strong>: {q.explanation}
                      </div>
                    )}
                  </div>
                ))}

                {!gsSubmitted ? (
                  <button
                    onClick={() => {
                      sfx.playCorrect();
                      setGsSubmitted(true);
                      addScore(30);
                    }}
                    style={{
                      background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '10px 20px',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    Nộp Bài Khởi Động (+30 Điểm)
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      sfx.playClick();
                      setGsSubmitted(false);
                      setGsAnswers({});
                    }}
                    style={{ background: '#334155', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer' }}
                  >
                    Làm Lại
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Section: Vocabulary Flashcards With Images */}
          <div className="glass-panel" style={{ padding: '24px', marginBottom: '24px', borderRadius: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <h2 style={{ fontSize: '1.4rem', color: '#ffffff', margin: 0 }}>
                  Từ Vựng Trọng Tâm Unit 6 (Ảnh Chụp Sắc Nét & IPA Chuẩn)
                </h2>
                <p style={{ color: '#94a3b8', fontSize: '0.9rem', margin: '4px 0 0 0' }}>
                  Bao gồm: Verbs with Dependent Prepositions, -ed/-ing Adjectives và Cụm từ Lặn Biển Mạo Hiểm
                </p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
              {unit6Data.vocabulary.map(v => (
                <div
                  key={v.id}
                  style={{
                    background: '#0f172a',
                    border: '1px solid #1e293b',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.2s ease, border-color 0.2s ease'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.borderColor = '#38bdf8';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = '#1e293b';
                  }}
                >
                  <img
                    src={v.image}
                    alt={v.word}
                    style={{ width: '100%', height: '180px', objectFit: 'cover' }}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = FALLBACK_HERO_IMG;
                    }}
                  />
                  <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                      <div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#f8fafc' }}>{v.word}</div>
                        <div style={{ fontSize: '0.85rem', color: '#38bdf8', fontFamily: 'monospace' }}>{v.ipa}</div>
                      </div>
                      <button
                        onClick={() => handleSpeak(v.word)}
                        style={{
                          background: 'rgba(56, 189, 248, 0.15)',
                          border: 'none',
                          color: '#38bdf8',
                          width: '36px',
                          height: '36px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer'
                        }}
                      >
                        <Volume2 size={18} />
                      </button>
                    </div>

                    <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#4ade80', marginBottom: '8px' }}>
                      {v.meaning}
                    </div>

                    <p style={{ fontSize: '0.82rem', color: '#94a3b8', lineHeight: '1.5', margin: '0 0 10px 0', flex: 1 }}>
                      {v.description}
                    </p>

                    <div style={{ background: '#1e293b', padding: '10px', borderRadius: '8px', fontSize: '0.82rem', color: '#cbd5e1' }}>
                      <em>"{v.example}"</em>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section: 6A Vocabulary 3a & 3c (Verbs with Prepositions Exercises) */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px' }}>
            <h3 style={{ fontSize: '1.25rem', color: '#ffffff', marginBottom: '6px' }}>
              Luyện Tập 6A: Giới Từ Đi Kèm Động Từ (Student's Book p. 59 3a & 3c)
            </h3>
            <p style={{ color: '#94a3b8', fontSize: '0.88rem', marginBottom: '18px' }}>
              Điền giới từ thích hợp: <code>at, about (x2), with, to, on</code>
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '14px', marginBottom: '20px' }}>
              {unit6Data.studentsBook.unit6A.vocab3a.map(item => (
                <div key={item.id} style={{ background: '#0f172a', padding: '12px 16px', borderRadius: '10px', border: '1px solid #1e293b' }}>
                  <div style={{ color: '#e2e8f0', fontSize: '0.9rem', marginBottom: '8px' }}>{item.prompt}</div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {['with', 'to', 'at', 'on', 'about'].map(prep => {
                      const isSelected = vocabPrepAnswers[item.id] === prep;
                      const isCorrect = prep === item.answer;
                      return (
                        <button
                          key={prep}
                          disabled={vocabPrepSubmitted}
                          onClick={() => {
                            sfx.playClick();
                            setVocabPrepAnswers(prev => ({ ...prev, [item.id]: prep }));
                          }}
                          style={{
                            padding: '6px 12px',
                            borderRadius: '6px',
                            border: isSelected ? '2px solid #38bdf8' : '1px solid #334155',
                            background: vocabPrepSubmitted
                              ? (isCorrect ? 'rgba(34, 197, 94, 0.3)' : (isSelected ? 'rgba(239, 68, 68, 0.3)' : 'transparent'))
                              : (isSelected ? '#0284c7' : '#1e293b'),
                            color: 'white',
                            fontSize: '0.82rem',
                            cursor: vocabPrepSubmitted ? 'default' : 'pointer'
                          }}
                        >
                          {prep}
                        </button>
                      );
                    })}
                  </div>
                  {vocabPrepSubmitted && (
                    <div style={{ marginTop: '6px', fontSize: '0.78rem', color: '#4ade80' }}>
                      Đáp án đúng: <strong>{item.answer}</strong> ({item.explanation})
                    </div>
                  )}
                </div>
              ))}
            </div>

            {!vocabPrepSubmitted ? (
              <button
                onClick={() => {
                  sfx.playCorrect();
                  setVocabPrepSubmitted(true);
                  addScore(30);
                }}
                style={{
                  background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '10px 20px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Kiểm Tra Đáp Án Giới Từ (+30 Điểm)
              </button>
            ) : (
              <button
                onClick={() => {
                  sfx.playClick();
                  setVocabPrepSubmitted(false);
                  setVocabPrepAnswers({});
                }}
                style={{ background: '#334155', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer' }}
              >
                Làm Lại
              </button>
            )}

            {/* Audio Track 06.05 Real Audio Player for 3c */}
            <div style={{ marginTop: '28px' }}>
              <AudioTrackCard track={unit6Data.audioTracks.sb_06_05} />

              {/* BÀI TẬP TƯƠNG TÁC 3c & 3d: GHÉP 2 VẾ CÂU LỜI KHUYÊN */}
              <div style={{
                marginTop: '20px',
                padding: '20px',
                background: 'rgba(15, 23, 42, 0.8)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                borderRadius: '14px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Layers size={20} color="#38bdf8" />
                    <h3 style={{ margin: 0, color: '#f8fafc', fontSize: '1.15rem', fontWeight: 800 }}>
                      Bài Tập 3c & 3d: Ghép Nửa Câu Tạo 8 Lời Khuyên Hoàn Chỉnh (Student's Book p. 59)
                    </h3>
                  </div>
                  <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                    Lắng nghe Audio 06.05 phía trên và chọn nửa câu (a–h) phù hợp
                  </span>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                  gap: '12px',
                  marginBottom: '18px'
                }}>
                  {unit6Data.studentsBook.unit6A.vocab3c.map((item) => {
                    const chosen = vocabHalves[item.id];
                    const isCorrect = chosen === item.half2Id;
                    return (
                      <div
                        key={item.id}
                        style={{
                          background: 'rgba(30, 41, 59, 0.7)',
                          border: vocabHalvesSubmitted
                            ? (isCorrect ? '1px solid #4ade80' : '1px solid #f87171')
                            : '1px solid rgba(255, 255, 255, 0.1)',
                          borderRadius: '10px',
                          padding: '14px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '10px'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <span style={{ color: '#38bdf8', fontWeight: 700, fontSize: '0.94rem' }}>
                            {item.half1} _______
                          </span>
                          <button
                            onClick={() => handleSpeak(`${item.half1} ${item.half2}`)}
                            title="Nghe câu hoàn chỉnh"
                            style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
                          >
                            <Volume2 size={16} />
                          </button>
                        </div>

                        {/* Options a-h selector */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          {[
                            { letter: 'a', text: 'for the sales to buy expensive things.' },
                            { letter: 'b', text: "for friends' meals when you go out." },
                            { letter: 'c', text: 'on things you really need.' },
                            { letter: 'd', text: 'from friends, because it creates problems.' },
                            { letter: 'e', text: 'of ways to save energy.' },
                            { letter: 'f', text: 'for a few days off.' },
                            { letter: 'g', text: 'at work or school full of energy.' },
                            { letter: 'h', text: 'to a doctor about how you feel.' }
                          ].map(opt => {
                            const isSelected = chosen === opt.letter;
                            const isOptionCorrect = opt.letter === item.half2Id;
                            return (
                              <button
                                key={opt.letter}
                                disabled={vocabHalvesSubmitted}
                                onClick={() => {
                                  sfx.playClick();
                                  setVocabHalves(prev => ({ ...prev, [item.id]: opt.letter }));
                                }}
                                style={{
                                  padding: '7px 10px',
                                  borderRadius: '6px',
                                  border: isSelected ? '2px solid #38bdf8' : '1px solid rgba(255, 255, 255, 0.08)',
                                  background: vocabHalvesSubmitted
                                    ? (isOptionCorrect ? 'rgba(34, 197, 94, 0.35)' : (isSelected ? 'rgba(239, 68, 68, 0.35)' : '#1e293b'))
                                    : (isSelected ? '#0284c7' : '#1e293b'),
                                  color: 'white',
                                  fontSize: '0.82rem',
                                  fontWeight: isSelected ? 700 : 500,
                                  textAlign: 'left',
                                  cursor: vocabHalvesSubmitted ? 'default' : 'pointer',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '8px'
                                }}
                              >
                                <span style={{
                                  background: isSelected ? 'white' : 'rgba(255,255,255,0.1)',
                                  color: isSelected ? '#0284c7' : '#cbd5e1',
                                  borderRadius: '4px',
                                  padding: '1px 6px',
                                  fontWeight: 800,
                                  fontSize: '0.75rem'
                                }}>
                                  {opt.letter}
                                </span>
                                <span>{opt.text}</span>
                              </button>
                            );
                          })}
                        </div>

                        {vocabHalvesSubmitted && (
                          <div style={{
                            marginTop: '4px',
                            padding: '8px',
                            background: isCorrect ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                            borderRadius: '6px',
                            fontSize: '0.82rem',
                            color: isCorrect ? '#4ade80' : '#fca5a5',
                            fontWeight: 600
                          }}>
                            {isCorrect
                              ? `✅ Chính xác: "${item.half1} ${item.half2}"`
                              : `❌ Đáp án đúng là (${item.half2Id}): "${item.half1} ${item.half2}"`}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  {!vocabHalvesSubmitted ? (
                    <button
                      onClick={() => {
                        sfx.playCorrect();
                        setVocabHalvesSubmitted(true);
                        addScore(30);
                      }}
                      style={{
                        background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '10px 22px',
                        fontWeight: 800,
                        cursor: 'pointer',
                        boxShadow: '0 4px 14px rgba(2, 132, 199, 0.4)'
                      }}
                    >
                      Nộp Bài Ghép Câu 3c (+30 Điểm)
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        sfx.playClick();
                        setVocabHalvesSubmitted(false);
                        setVocabHalves({});
                      }}
                      style={{ background: '#334155', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 18px', cursor: 'pointer', fontWeight: 600 }}
                    >
                      Làm Lại
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ========================================================
          TAB 2: NGỮ PHÁP THỰC HÀNH (IMPERATIVES, SHOULD, TO + INFINITIVE)
         ======================================================== */}
      {activeTab === 'grammar_practice' && (
        <div style={{ animation: 'fadeIn 0.3s ease' }}>
          
          {/* Theory Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginBottom: '24px' }}>
            <div className="glass-panel" style={{ padding: '20px', borderRadius: '16px', borderLeft: '4px solid #38bdf8' }}>
              <h3 style={{ color: '#38bdf8', fontSize: '1.2rem', marginTop: 0 }}>
                1. Imperatives (Câu Mệnh Lệnh)
              </h3>
              <p style={{ color: '#cbd5e1', fontSize: '0.88rem', lineHeight: '1.6' }}>
                • <strong>Khẳng định</strong>: Dùng động từ nguyên mẫu không 'to' (Infinitive) để đưa ra lời khuyên mạnh mẽ hoặc hướng dẫn trực tiếp.<br />
                <em>Ví dụ: "Turn on the TV while you clean." / "Eat a healthy breakfast."</em><br />
                • <strong>Phủ định</strong>: Dùng <code>Don't + verb</code> (KHÔNG dùng 'Don't you' hay 'Not verb').<br />
                <em>Ví dụ: "Don't borrow money from friends." / "Don't stay up late."</em>
              </p>
            </div>

            <div className="glass-panel" style={{ padding: '20px', borderRadius: '16px', borderLeft: '4px solid #22c55e' }}>
              <h3 style={{ color: '#4ade80', fontSize: '1.2rem', marginTop: 0 }}>
                2. Should / Shouldn't (Lời Khuyên)
              </h3>
              <p style={{ color: '#cbd5e1', fontSize: '0.88rem', lineHeight: '1.6' }}>
                • Dùng <code>should + infinitive</code> để khuyên ai đó nên làm gì vì đó là ý hay.<br />
                <em>Ví dụ: "You should try to drink less coffee."</em><br />
                • Dùng <code>shouldn't + infinitive</code> (không dùng 'to' và không dùng đuôi '-ing').<br />
                <em>Ví dụ: "You shouldn't work for hours without a break."</em><br />
                • <strong>Hỏi ý kiến</strong>: <em>"What do you think I should do?"</em>
              </p>
            </div>

            <div className="glass-panel" style={{ padding: '20px', borderRadius: '16px', borderLeft: '4px solid #c084fc' }}>
              <h3 style={{ color: '#c084fc', fontSize: '1.2rem', marginTop: 0 }}>
                3. Uses of to + infinitive (4 Cách Dùng)
              </h3>
              <p style={{ color: '#cbd5e1', fontSize: '0.88rem', lineHeight: '1.6' }}>
                1. <strong>Chỉ mục đích</strong>: <em>"I looked at my watch to see how deep we were."</em><br />
                2. <strong>Sau động từ nhất định</strong>: <em>"I wanted to get out."</em> (want, decide, hope, try, need)<br />
                3. <strong>Sau tính từ</strong>: <em>"I was happy to be alive." / "It's difficult to find."</em><br />
                4. <strong>Sau từ để hỏi</strong>: <em>"I didn't know what to do or where to go."</em>
              </p>
            </div>
          </div>

          {/* Exercise: 6A Grammar 2a (Student's Book p. 58) */}
          <div className="glass-panel" style={{ padding: '24px', marginBottom: '24px', borderRadius: '16px' }}>
            <h3 style={{ fontSize: '1.2rem', color: '#ffffff', marginBottom: '8px' }}>
              Bài Tập 1: Điền Dạng Động Từ Chuẩn (Student's Book p. 58 - 2a)
            </h3>
            <p style={{ color: '#94a3b8', fontSize: '0.88rem', marginBottom: '16px' }}>
              Chọn động từ chính xác dựa theo bài học "How to Deal with Life's Little Problems":
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
              {unit6Data.studentsBook.unit6A.grammar2a.map(item => (
                <div key={item.id} style={{ background: '#0f172a', padding: '14px', borderRadius: '10px', border: '1px solid #1e293b' }}>
                  <div style={{ color: '#e2e8f0', fontSize: '0.92rem', marginBottom: '8px' }}>{item.sentence}</div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {item.options.map(opt => {
                      const isChosen = grammar2aAnswers[item.id] === opt;
                      const isCorrect = opt === item.correct;
                      return (
                        <button
                          key={opt}
                          disabled={grammar2aSubmitted}
                          onClick={() => {
                            sfx.playClick();
                            setGrammar2aAnswers(prev => ({ ...prev, [item.id]: opt }));
                          }}
                          style={{
                            padding: '6px 14px',
                            borderRadius: '6px',
                            border: isChosen ? '2px solid #38bdf8' : '1px solid #334155',
                            background: grammar2aSubmitted
                              ? (isCorrect ? 'rgba(34, 197, 94, 0.3)' : (isChosen ? 'rgba(239, 68, 68, 0.3)' : 'transparent'))
                              : (isChosen ? '#0284c7' : '#1e293b'),
                            color: 'white',
                            fontSize: '0.85rem',
                            cursor: grammar2aSubmitted ? 'default' : 'pointer'
                          }}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {grammar2aSubmitted && (
                    <div style={{ marginTop: '6px', fontSize: '0.8rem', color: '#38bdf8' }}>
                      💡 Quy tắc: {item.rule} — {item.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {!grammar2aSubmitted ? (
              <button
                onClick={() => {
                  sfx.playCorrect();
                  setGrammar2aSubmitted(true);
                  addScore(25);
                }}
                style={{
                  background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '10px 20px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Nộp Bài 2a (+25 Điểm)
              </button>
            ) : (
              <button
                onClick={() => {
                  sfx.playClick();
                  setGrammar2aSubmitted(false);
                  setGrammar2aAnswers({});
                }}
                style={{ background: '#334155', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer' }}
              >
                Làm Lại
              </button>
            )}

            {/* Pronunciation 6A: Audio 06.03 & 06.04 */}
            <div style={{ marginTop: '24px' }}>
              <h4 style={{ color: '#38bdf8', fontSize: '1.05rem', margin: '0 0 10px 0' }}>
                🎙️ Luyện Phát Âm: Âm Dài /u:/ vs Âm Ngắn /ʊ/ (Student's Book p. 58 - 2d & 2e)
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '14px', marginBottom: '16px' }}>
                <AudioTrackCard track={unit6Data.audioTracks.sb_06_03} />
                <AudioTrackCard track={unit6Data.audioTracks.sb_06_04} />
              </div>

              {/* BÀI TẬP PHÂN LOẠI ÂM /u:/ VS /ʊ/ */}
              <div style={{
                padding: '16px',
                background: 'rgba(15, 23, 42, 0.75)',
                border: '1px solid rgba(56, 189, 248, 0.25)',
                borderRadius: '12px'
              }}>
                <div style={{ color: '#f8fafc', fontWeight: 700, fontSize: '0.95rem', marginBottom: '10px' }}>
                  Bài Tập 2d & 2e: Phân loại chuẩn xác các từ vựng vào nhóm âm dài /u:/ hay âm ngắn /ʊ/:
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '8px' }}>
                  {[
                    { word: 'cool', correct: '/u:/' },
                    { word: 'look', correct: '/ʊ/' },
                    { word: 'choose', correct: '/u:/' },
                    { word: 'cook', correct: '/ʊ/' },
                    { word: 'soup', correct: '/u:/' },
                    { word: 'book', correct: '/ʊ/' },
                    { word: 'food', correct: '/u:/' },
                    { word: 'would', correct: '/ʊ/' },
                    { word: 'group', correct: '/u:/' },
                    { word: 'should', correct: '/ʊ/' }
                  ].map((item) => {
                    const isLong = item.correct === '/u:/';
                    return (
                      <div key={item.word} style={{
                        background: '#0f172a',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        border: '1px solid #334155',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                      }}>
                        <span style={{ color: '#f8fafc', fontWeight: 700, fontSize: '0.9rem' }}>{item.word}</span>
                        <span style={{
                          background: isLong ? 'rgba(56, 189, 248, 0.2)' : 'rgba(236, 72, 153, 0.2)',
                          color: isLong ? '#38bdf8' : '#f472b6',
                          padding: '2px 8px',
                          borderRadius: '4px',
                          fontSize: '0.78rem',
                          fontWeight: 800
                        }}>
                          {item.correct}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Exercise: 6B Grammar 3a: Uses of to + infinitive */}
          <div className="glass-panel" style={{ padding: '24px', marginBottom: '24px', borderRadius: '16px' }}>
            <h3 style={{ fontSize: '1.2rem', color: '#ffffff', marginBottom: '8px' }}>
              Bài Tập 2: Bốn Cách Dùng Của "to + infinitive" (Student's Book p. 61 - 3a)
            </h3>
            <p style={{ color: '#94a3b8', fontSize: '0.88rem', marginBottom: '16px' }}>
              Điền: <code>to do, to get, to be, to see</code> và ghép đúng quy tắc ngữ pháp:
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '14px', marginBottom: '16px' }}>
              {unit6Data.studentsBook.unit6B.grammar3a.map(item => (
                <div key={item.id} style={{ background: '#0f172a', padding: '14px', borderRadius: '10px', border: '1px solid #1e293b' }}>
                  <div style={{ color: '#e2e8f0', fontSize: '0.92rem', marginBottom: '8px' }}>{item.sentence}</div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {item.options.map(opt => {
                      const isChosen = grammar3aAnswers[item.id] === opt;
                      const isCorrect = opt === item.correct;
                      return (
                        <button
                          key={opt}
                          disabled={grammar3aSubmitted}
                          onClick={() => {
                            sfx.playClick();
                            setGrammar3aAnswers(prev => ({ ...prev, [item.id]: opt }));
                          }}
                          style={{
                            padding: '6px 14px',
                            borderRadius: '6px',
                            border: isChosen ? '2px solid #38bdf8' : '1px solid #334155',
                            background: grammar3aSubmitted
                              ? (isCorrect ? 'rgba(34, 197, 94, 0.3)' : (isChosen ? 'rgba(239, 68, 68, 0.3)' : 'transparent'))
                              : (isChosen ? '#0284c7' : '#1e293b'),
                            color: 'white',
                            fontSize: '0.85rem',
                            cursor: grammar3aSubmitted ? 'default' : 'pointer'
                          }}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {grammar3aSubmitted && (
                    <div style={{ marginTop: '8px', fontSize: '0.8rem', color: '#c084fc' }}>
                      📌 <strong>Mục đích sử dụng</strong>: {item.usage} ({item.explanation})
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Audio 06.09 to check */}
            <AudioTrackCard track={unit6Data.audioTracks.sb_06_09} />
          </div>

          {/* Exercise: Workbook p. 34 Grammar 1b (Sửa 8 câu sai) */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px' }}>
            <h3 style={{ fontSize: '1.2rem', color: '#ffffff', marginBottom: '8px' }}>
              Bài Tập 3: Sửa Lỗi Sai Ngữ Pháp (Workbook p. 34 - 1b)
            </h3>
            <p style={{ color: '#94a3b8', fontSize: '0.88rem', marginBottom: '16px' }}>
              Đọc các câu sai phổ biến và bấm nút xem bản sửa chuẩn mực theo quy tắc Cambridge:
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {unit6Data.workbook.unit6A_wb.grammar1b.map((item, idx) => {
                const isRevealed = wbG1bAnswers[item.id];
                return (
                  <div key={item.id} style={{ background: '#0f172a', padding: '12px 16px', borderRadius: '10px', border: '1px solid #1e293b', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                    <div>
                      <div style={{ color: '#ef4444', fontSize: '0.9rem', textDecoration: 'line-through' }}>
                        ❌ {item.wrong}
                      </div>
                      {isRevealed && (
                        <div style={{ color: '#4ade80', fontSize: '0.92rem', fontWeight: 700, marginTop: '4px' }}>
                          ✅ {item.correct}
                          <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 400, marginLeft: '8px' }}>({item.rule})</span>
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => {
                        sfx.playClick();
                        setWbG1bAnswers(prev => ({ ...prev, [item.id]: !prev[item.id] }));
                        addScore(5);
                      }}
                      style={{
                        background: isRevealed ? '#1e293b' : 'rgba(56, 189, 248, 0.15)',
                        color: isRevealed ? '#94a3b8' : '#38bdf8',
                        border: '1px solid rgba(56, 189, 248, 0.3)',
                        borderRadius: '6px',
                        padding: '6px 12px',
                        fontSize: '0.82rem',
                        cursor: 'pointer'
                      }}
                    >
                      {isRevealed ? 'Ẩn Sửa Lỗi' : 'Xem Câu Sửa Đúng'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* ========================================================
          TAB 3: BÀI NGHE & ĐỌC CHUYỆN (SHARKS, AARON, ASK EVA, FRIENDS)
         ======================================================== */}
      {activeTab === 'stories_listening' && (
        <div style={{ animation: 'fadeIn 0.3s ease' }}>
          
          {/* Story 1: Caroline - Sharks Saved My Life */}
          <div className="glass-panel" style={{ padding: '24px', marginBottom: '28px', borderRadius: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <span className="badge-tag badge-b1" style={{ fontSize: '0.75rem' }}>6B READING & AUDIO (pp. 60-61)</span>
                <h2 style={{ fontSize: '1.5rem', color: '#ffffff', margin: '6px 0 0 0' }}>
                  Sharks Saved My Life: Trải Nghiệm Lặn Biển Nghẹt Thở
                </h2>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginBottom: '20px' }}>
              <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid #334155' }}>
                <img
                  src="/extracted_images/student_book_page_4_1240x1754.jpg"
                  alt="Scuba diver swimming with sharks"
                  style={{ width: '100%', height: '240px', objectFit: 'cover', objectPosition: 'center 70%' }}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_HERO_IMG;
                  }}
                />
                <div style={{ padding: '16px', background: '#0f172a', maxHeight: '280px', overflowY: 'auto', fontSize: '0.88rem', color: '#cbd5e1', lineHeight: '1.6' }}>
                  {unit6Data.studentsBook.unit6B.readingArticle.textPart1}
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: '1.1rem', color: '#38bdf8', marginTop: 0 }}>
                  Đoạn Kết: Audio 06.08 (Lắng Nghe Đàn Cá Mập Đã Cứu Caroline Thế Nào)
                </h3>
                <AudioTrackCard track={unit6Data.audioTracks.sb_06_08} />

                {/* Comprehension Questions */}
                <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {unit6Data.studentsBook.unit6B.readingQuestions.map((q, idx) => (
                    <div key={q.id} style={{ background: '#0f172a', padding: '12px', borderRadius: '8px', border: '1px solid #1e293b' }}>
                      <div style={{ fontWeight: 700, color: '#f8fafc', fontSize: '0.88rem', marginBottom: '6px' }}>
                        {idx + 1}. {q.question}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {q.options.map((opt, oIdx) => {
                          const isChosen = readingSharksAnswers[q.id] === oIdx;
                          const isCorrect = q.correct === oIdx;
                          return (
                            <button
                              key={oIdx}
                              disabled={readingSharksSubmitted}
                              onClick={() => {
                                sfx.playClick();
                                setReadingSharksAnswers(prev => ({ ...prev, [q.id]: oIdx }));
                              }}
                              style={{
                                textAlign: 'left',
                                padding: '6px 10px',
                                borderRadius: '6px',
                                border: isChosen ? '2px solid #38bdf8' : '1px solid #334155',
                                background: readingSharksSubmitted
                                  ? (isCorrect ? 'rgba(34, 197, 94, 0.25)' : (isChosen ? 'rgba(239, 68, 68, 0.25)' : 'transparent'))
                                  : (isChosen ? 'rgba(56, 189, 248, 0.2)' : '#1e293b'),
                                color: '#e2e8f0',
                                fontSize: '0.82rem',
                                cursor: readingSharksSubmitted ? 'default' : 'pointer'
                              }}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {readingSharksSubmitted && (
                        <div style={{ marginTop: '6px', fontSize: '0.78rem', color: '#4ade80' }}>
                          💡 {q.explanation}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {!readingSharksSubmitted ? (
                  <button
                    onClick={() => {
                      sfx.playCorrect();
                      setReadingSharksSubmitted(true);
                      addScore(30);
                    }}
                    style={{
                      marginTop: '12px',
                      background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '10px 18px',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    Nộp Bài Đọc & Nghe Cá Mập (+30 Điểm)
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      sfx.playClick();
                      setReadingSharksSubmitted(false);
                      setReadingSharksAnswers({});
                    }}
                    style={{ marginTop: '12px', background: '#334155', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer' }}
                  >
                    Làm Lại
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Story 2: Aaron's Skydiving Interview at 6,000 metres (Audio 06.11) */}
          <div className="glass-panel" style={{ padding: '24px', marginBottom: '28px', borderRadius: '16px' }}>
            <span className="badge-tag badge-b1" style={{ fontSize: '0.75rem' }}>6B LISTENING (p. 61)</span>
            <h2 style={{ fontSize: '1.4rem', color: '#ffffff', margin: '6px 0 16px 0' }}>
              Aaron's Incredible Story: Rơi Tự Do Dưới Thân Máy Bay Ở 6,000 Mét
            </h2>

            <AudioTrackCard track={unit6Data.audioTracks.sb_06_11} />

            <div style={{ marginTop: '16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
              {unit6Data.studentsBook.unit6B.listeningAaron.map(item => (
                <div key={item.id} style={{ background: '#0f172a', padding: '14px', borderRadius: '10px', border: '1px solid #1e293b' }}>
                  <div style={{ fontWeight: 700, color: '#f8fafc', fontSize: '0.9rem', marginBottom: '8px' }}>
                    {item.question}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {item.options.map((opt, oIdx) => {
                      const isChosen = aaronAnswers[item.id] === oIdx;
                      const isCorrect = item.correct === oIdx;
                      return (
                        <button
                          key={oIdx}
                          disabled={aaronSubmitted}
                          onClick={() => {
                            sfx.playClick();
                            setAaronAnswers(prev => ({ ...prev, [item.id]: oIdx }));
                          }}
                          style={{
                            textAlign: 'left',
                            padding: '8px 12px',
                            borderRadius: '6px',
                            border: isChosen ? '2px solid #38bdf8' : '1px solid #334155',
                            background: aaronSubmitted
                              ? (isCorrect ? 'rgba(34, 197, 94, 0.25)' : (isChosen ? 'rgba(239, 68, 68, 0.25)' : 'transparent'))
                              : (isChosen ? 'rgba(56, 189, 248, 0.2)' : '#1e293b'),
                            color: '#e2e8f0',
                            fontSize: '0.82rem',
                            cursor: aaronSubmitted ? 'default' : 'pointer'
                          }}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {aaronSubmitted && (
                    <div style={{ marginTop: '8px', fontSize: '0.8rem', color: '#4ade80' }}>
                      💡 {item.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {!aaronSubmitted ? (
              <button
                onClick={() => {
                  sfx.playCorrect();
                  setAaronSubmitted(true);
                  addScore(25);
                }}
                style={{
                  marginTop: '16px',
                  background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '10px 18px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Nộp Bài Nghe Aaron (+25 Điểm)
              </button>
            ) : (
              <button
                onClick={() => {
                  sfx.playClick();
                  setAaronSubmitted(false);
                  setAaronAnswers({});
                }}
                style={{ marginTop: '16px', background: '#334155', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer' }}
              >
                Làm Lại
              </button>
            )}
          </div>

          {/* Story 3: Workbook p. 38 Reading Extension "Ask Eva" */}
          <div className="glass-panel" style={{ padding: '24px', marginBottom: '28px', borderRadius: '16px' }}>
            <span className="badge-tag badge-b1" style={{ fontSize: '0.75rem' }}>WORKBOOK p. 38 READING EXTENSION</span>
            <h2 style={{ fontSize: '1.4rem', color: '#ffffff', margin: '6px 0 12px 0' }}>
              Chuyên Mục "Ask Eva": Nỗi Lo Bị Mất Việc Của Thợ Tóc Jade
            </h2>

            <div style={{ background: '#0f172a', padding: '16px', borderRadius: '12px', border: '1px solid #1e293b', whiteSpace: 'pre-line', fontSize: '0.88rem', color: '#cbd5e1', lineHeight: '1.6', marginBottom: '16px' }}>
              {unit6Data.workbook.readingAskEva.story}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
              {unit6Data.workbook.readingAskEva.questions.map(q => (
                <div key={q.id} style={{ background: '#0f172a', padding: '12px', borderRadius: '8px', border: '1px solid #1e293b' }}>
                  <div style={{ fontWeight: 700, color: '#f8fafc', fontSize: '0.88rem', marginBottom: '6px' }}>{q.question}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {q.options.map((opt, oIdx) => {
                      const isChosen = askEvaAnswers[q.id] === oIdx;
                      const isCorrect = q.correct === oIdx;
                      return (
                        <button
                          key={oIdx}
                          disabled={askEvaSubmitted}
                          onClick={() => {
                            sfx.playClick();
                            setAskEvaAnswers(prev => ({ ...prev, [q.id]: oIdx }));
                          }}
                          style={{
                            textAlign: 'left',
                            padding: '6px 10px',
                            borderRadius: '6px',
                            border: isChosen ? '2px solid #38bdf8' : '1px solid #334155',
                            background: askEvaSubmitted
                              ? (isCorrect ? 'rgba(34, 197, 94, 0.25)' : (isChosen ? 'rgba(239, 68, 68, 0.25)' : 'transparent'))
                              : (isChosen ? 'rgba(56, 189, 248, 0.2)' : '#1e293b'),
                            color: '#e2e8f0',
                            fontSize: '0.82rem',
                            cursor: askEvaSubmitted ? 'default' : 'pointer'
                          }}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {askEvaSubmitted && (
                    <div style={{ marginTop: '6px', fontSize: '0.78rem', color: '#4ade80' }}>
                      💡 {q.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {!askEvaSubmitted ? (
              <button
                onClick={() => {
                  sfx.playCorrect();
                  setAskEvaSubmitted(true);
                  addScore(25);
                }}
                style={{
                  marginTop: '14px',
                  background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '10px 18px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Nộp Bài Ask Eva (+25 Điểm)
              </button>
            ) : (
              <button
                onClick={() => {
                  sfx.playClick();
                  setAskEvaSubmitted(false);
                  setAskEvaAnswers({});
                }}
                style={{ marginTop: '14px', background: '#334155', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer' }}
              >
                Làm Lại
              </button>
            )}
          </div>

          {/* Story 4: Workbook p. 39 Listening Extension (WB Audio 06.05) */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px' }}>
            <span className="badge-tag badge-b1" style={{ fontSize: '0.75rem' }}>WORKBOOK p. 39 LISTENING EXTENSION</span>
            <h2 style={{ fontSize: '1.4rem', color: '#ffffff', margin: '6px 0 12px 0' }}>
              Ba Bạn Học Ôn Thi: Ellie, Maya và Owen (Workbook Audio 06.05)
            </h2>

            <AudioTrackCard track={unit6Data.audioTracks.wb_06_05} />

            <div style={{ marginTop: '16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
              {unit6Data.workbook.listeningFriends.questions.map(q => (
                <div key={q.id} style={{ background: '#0f172a', padding: '12px', borderRadius: '8px', border: '1px solid #1e293b' }}>
                  <div style={{ fontWeight: 700, color: '#f8fafc', fontSize: '0.88rem', marginBottom: '6px' }}>{q.question}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {q.options.map((opt, oIdx) => {
                      const isChosen = friendsAnswers[q.id] === oIdx;
                      const isCorrect = q.correct === oIdx;
                      return (
                        <button
                          key={oIdx}
                          disabled={friendsSubmitted}
                          onClick={() => {
                            sfx.playClick();
                            setFriendsAnswers(prev => ({ ...prev, [q.id]: oIdx }));
                          }}
                          style={{
                            textAlign: 'left',
                            padding: '6px 10px',
                            borderRadius: '6px',
                            border: isChosen ? '2px solid #38bdf8' : '1px solid #334155',
                            background: friendsSubmitted
                              ? (isCorrect ? 'rgba(34, 197, 94, 0.25)' : (isChosen ? 'rgba(239, 68, 68, 0.25)' : 'transparent'))
                              : (isChosen ? 'rgba(56, 189, 248, 0.2)' : '#1e293b'),
                            color: '#e2e8f0',
                            fontSize: '0.82rem',
                            cursor: friendsSubmitted ? 'default' : 'pointer'
                          }}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {friendsSubmitted && (
                    <div style={{ marginTop: '6px', fontSize: '0.78rem', color: '#4ade80' }}>
                      💡 {q.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {!friendsSubmitted ? (
              <button
                onClick={() => {
                  sfx.playCorrect();
                  setFriendsSubmitted(true);
                  addScore(25);
                }}
                style={{
                  marginTop: '14px',
                  background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '10px 18px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Nộp Bài Nghe 3 Bạn Ôn Thi (+25 Điểm)
              </button>
            ) : (
              <button
                onClick={() => {
                  sfx.playClick();
                  setFriendsSubmitted(false);
                  setFriendsAnswers({});
                }}
                style={{ marginTop: '14px', background: '#334155', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer' }}
              >
                Làm Lại
              </button>
            )}
          </div>

        </div>
      )}

      {/* ========================================================
          TAB 4: GIAO TIẾP & PHÁT ÂM (EVERYDAY ENGLISH & SYMPATHY)
         ======================================================== */}
      {activeTab === 'everyday_english' && (
        <div style={{ animation: 'fadeIn 0.3s ease' }}>
          
          {/* Section: Showing Sympathy (Rachel & Annie) */}
          <div className="glass-panel" style={{ padding: '24px', marginBottom: '24px', borderRadius: '16px' }}>
            <span className="badge-tag badge-b1" style={{ fontSize: '0.75rem' }}>6C CONVERSATION SKILLS (p. 62)</span>
            <h2 style={{ fontSize: '1.4rem', color: '#ffffff', margin: '6px 0 10px 0' }}>
              Nghệ Thuật Bày Tỏ Cảm Thông (Showing Sympathy)
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '16px' }}>
              Nghe Audio 06.12 (Rachel & Annie - Annie nhận tin sắp bị sa thải) và Audio 06.13 luyện ngữ điệu:
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginBottom: '20px' }}>
              <AudioTrackCard track={unit6Data.audioTracks.sb_06_12} />
              <AudioTrackCard track={unit6Data.audioTracks.sb_06_13} />
            </div>

            <h3 style={{ fontSize: '1.1rem', color: '#38bdf8', marginBottom: '12px' }}>
              5 Cụm Từ Bày Tỏ Cảm Thông Chuẩn Cambridge:
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', marginBottom: '20px' }}>
              {unit6Data.studentsBook.unit6C.sympathyPhrases.map(p => (
                <div key={p.id} style={{ background: '#0f172a', padding: '14px', borderRadius: '10px', border: '1px solid #1e293b' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontWeight: 800, color: '#f8fafc', fontSize: '0.95rem' }}>{p.phrase}</div>
                    <button
                      onClick={() => handleSpeak(p.phrase)}
                      style={{ background: 'none', border: 'none', color: '#38bdf8', cursor: 'pointer' }}
                    >
                      <Volume2 size={16} />
                    </button>
                  </div>
                  <div style={{ color: '#4ade80', fontSize: '0.85rem', marginTop: '4px' }}>{p.meaning}</div>
                  <div style={{ color: '#94a3b8', fontSize: '0.75rem', marginTop: '4px' }}>Mức độ: {p.severity}</div>
                </div>
              ))}
            </div>

            {/* Part 2: Rachel Gives Advice */}
            <h3 style={{ fontSize: '1.1rem', color: '#ffffff', marginBottom: '10px' }}>
              Rachel Khuyên Annie Về Công Việc & Đồng Nghiệp (Audio 06.14):
            </h3>
            <AudioTrackCard track={unit6Data.audioTracks.sb_06_14} />
          </div>

          {/* Section: Useful Language 5d (Dialogue Completion) */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px' }}>
            <span className="badge-tag badge-b1" style={{ fontSize: '0.75rem' }}>6C USEFUL LANGUAGE (p. 63 - 5d)</span>
            <h2 style={{ fontSize: '1.4rem', color: '#ffffff', margin: '6px 0 10px 0' }}>
              Hoàn Thành Đoạn Hội Thoại Tư Vấn Việc Làm (9 Chỗ Trống)
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '0.88rem', marginBottom: '16px' }}>
              Áp dụng các cấu trúc: <code>What do you think I should do?</code>, <code>I think you should...</code>, <code>I don't think that's a good idea.</code>
            </p>

            <div style={{ background: '#0f172a', padding: '20px', borderRadius: '12px', border: '1px solid #1e293b', marginBottom: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
                {unit6Data.studentsBook.unit6C.dialogueCompletion.map(item => (
                  <div key={item.gap} style={{ background: '#1e293b', padding: '12px', borderRadius: '8px' }}>
                    <div style={{ color: '#cbd5e1', fontSize: '0.88rem', marginBottom: '6px' }}>
                      Vị trí ({item.gap}): <em>{item.prompt}</em>
                    </div>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {item.options.map(opt => {
                        const isChosen = dialogueGaps[item.gap] === opt;
                        const isCorrect = opt === item.answer;
                        return (
                          <button
                            key={opt}
                            disabled={dialogueSubmitted}
                            onClick={() => {
                              sfx.playClick();
                              setDialogueGaps(prev => ({ ...prev, [item.gap]: opt }));
                            }}
                            style={{
                              padding: '6px 12px',
                              borderRadius: '6px',
                              border: isChosen ? '2px solid #38bdf8' : '1px solid #334155',
                              background: dialogueSubmitted
                                ? (isCorrect ? 'rgba(34, 197, 94, 0.3)' : (isChosen ? 'rgba(239, 68, 68, 0.3)' : 'transparent'))
                                : (isChosen ? '#0284c7' : '#0f172a'),
                              color: 'white',
                              fontSize: '0.82rem',
                              cursor: dialogueSubmitted ? 'default' : 'pointer'
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {!dialogueSubmitted ? (
              <button
                onClick={() => {
                  sfx.playCorrect();
                  setDialogueSubmitted(true);
                  addScore(35);
                }}
                style={{
                  background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '10px 20px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Nộp Bài Hội Thoại 5d (+35 Điểm)
              </button>
            ) : (
              <button
                onClick={() => {
                  sfx.playClick();
                  setDialogueSubmitted(false);
                  setDialogueGaps({});
                }}
                style={{ background: '#334155', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer' }}
              >
                Làm Lại
              </button>
            )}

            {/* Part 3: Leo's problem Audio 06.18 */}
            <div style={{ marginTop: '24px' }}>
              <AudioTrackCard track={unit6Data.audioTracks.sb_06_18} />

              {/* BÀI TẬP TƯƠNG TÁC CHO AUDIO 06.18 */}
              <div style={{
                marginTop: '16px',
                padding: '18px',
                background: 'rgba(15, 23, 42, 0.8)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                borderRadius: '12px'
              }}>
                <h4 style={{ color: '#38bdf8', margin: '0 0 12px 0', fontSize: '1.05rem', fontWeight: 800 }}>
                  Câu Hỏi Hiểu Bài: Rắc Rối Thứ 2 Của Annie (Audio 06.18 - Student's Book p. 63)
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {[
                    {
                      id: "leo_q1",
                      q: "1. What is Annie's second problem in Part 3?",
                      options: [
                        "Leo didn't answer her phone call and hasn't replied to her text message.",
                        "She lost her phone on the bus.",
                        "Leo got fired from his company."
                      ],
                      correct: 0,
                      explanation: "Annie gọi điện và nhắn tin cho Leo để tâm sự việc cô mất việc nhưng anh ấy không nghe máy và chưa trả lời."
                    },
                    {
                      id: "leo_q2",
                      q: "2. What is Annie worried about?",
                      options: [
                        "She worries that Leo is not interested in her any more.",
                        "She worries that Leo is sick in hospital.",
                        "She worries that Leo moved to another city."
                      ],
                      correct: 0,
                      explanation: "Annie lo lắng: 'Maybe he’s not interested in me any more. Oh, I don’t know.'"
                    },
                    {
                      id: "leo_q3",
                      q: "3. How does Rachel reassure and comfort Annie?",
                      options: [
                        "Rachel tells her Leo is probably just busy at work, and everything will be fine.",
                        "Rachel tells her to break up with Leo immediately.",
                        "Rachel tells her to call the police."
                      ],
                      correct: 0,
                      explanation: "Rachel trấn an: 'Oh, you shouldn’t worry. He’s probably just busy at work! Everything will be fine.'"
                    }
                  ].map((item) => {
                    const chosen = leoAnswers[item.id];
                    return (
                      <div key={item.id} style={{ background: 'rgba(30, 41, 59, 0.7)', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
                        <div style={{ color: '#f8fafc', fontWeight: 700, fontSize: '0.9rem', marginBottom: '8px' }}>
                          {item.q}
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          {item.options.map((opt, oIdx) => {
                            const isSel = chosen === oIdx;
                            const isCorr = oIdx === item.correct;
                            return (
                              <button
                                key={oIdx}
                                disabled={leoSubmitted}
                                onClick={() => {
                                  sfx.playClick();
                                  setLeoAnswers(prev => ({ ...prev, [item.id]: oIdx }));
                                }}
                                style={{
                                  padding: '7px 12px',
                                  borderRadius: '6px',
                                  border: isSel ? '2px solid #38bdf8' : '1px solid #334155',
                                  background: leoSubmitted
                                    ? (isCorr ? 'rgba(34, 197, 94, 0.35)' : (isSel ? 'rgba(239, 68, 68, 0.35)' : '#1e293b'))
                                    : (isSel ? '#0284c7' : '#1e293b'),
                                  color: 'white',
                                  textAlign: 'left',
                                  fontSize: '0.84rem',
                                  cursor: leoSubmitted ? 'default' : 'pointer'
                                }}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {leoSubmitted && (
                          <div style={{ marginTop: '6px', fontSize: '0.8rem', color: '#94a3b8' }}>
                            💡 {item.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div style={{ marginTop: '14px', display: 'flex', gap: '10px' }}>
                  {!leoSubmitted ? (
                    <button
                      onClick={() => {
                        sfx.playCorrect();
                        setLeoSubmitted(true);
                        addScore(25);
                      }}
                      style={{ background: 'linear-gradient(135deg, #0284c7, #2563eb)', color: 'white', border: 'none', borderRadius: '8px', padding: '9px 18px', fontWeight: 700, cursor: 'pointer' }}
                    >
                      Nộp Bài Audio 06.18 (+25 Điểm)
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        sfx.playClick();
                        setLeoSubmitted(false);
                        setLeoAnswers({});
                      }}
                      style={{ background: '#334155', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer' }}
                    >
                      Làm Lại
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ========================================================
          TAB 5: VIẾT LUẬN & ÔN TẬP (WRITING, AI GRADER & REVIEW)
         ======================================================== */}
      {activeTab === 'writing_review' && (
        <div style={{ animation: 'fadeIn 0.3s ease' }}>

          {/* Section: 6D Listening: Chloe, Bob and Marisa (Audio 06.19) */}
          <div className="glass-panel" style={{ padding: '24px', marginBottom: '24px', borderRadius: '16px' }}>
            <span className="badge-tag badge-b1" style={{ fontSize: '0.75rem' }}>6D LISTENING (p. 64 - Audio 06.19)</span>
            <h2 style={{ fontSize: '1.4rem', color: '#ffffff', margin: '6px 0 10px 0' }}>
              Áp Lực Công Việc & Học Tập: Chloe, Bob và Marisa
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '0.88rem', marginBottom: '16px' }}>
              Nghe 3 nhân vật tâm sự về các rắc rối trong công việc và thi cử để chuẩn bị ý tưởng viết email tư vấn:
            </p>
            <AudioTrackCard track={unit6Data.audioTracks.sb_06_19} />

            {/* BÀI TẬP TƯƠNG TÁC CHO AUDIO 06.19 (CHLOE, BOB, MARISA) */}
            <div style={{
              marginTop: '16px',
              padding: '18px',
              background: 'rgba(15, 23, 42, 0.8)',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              borderRadius: '12px'
            }}>
              <h4 style={{ color: '#38bdf8', margin: '0 0 12px 0', fontSize: '1.05rem', fontWeight: 800 }}>
                Bài Tập 1b & 1c: Phân Loại Rắc Rối Của Từng Nhân Vật (Student's Book p. 64)
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px' }}>
                {[
                  { id: "cbm_1", statement: "1. Who is studying for an exam?", correct: "Marisa" },
                  { id: "cbm_2", statement: "2. Who is learning a foreign language (Polish)?", correct: "Bob" },
                  { id: "cbm_3", statement: "3. Who was promoted to manager without training?", correct: "Chloe" },
                  { id: "cbm_4", statement: "4. Who has trouble relaxing in their free time?", correct: "Chloe" },
                  { id: "cbm_5", statement: "5. Who feels confused and not improving?", correct: "Bob" },
                  { id: "cbm_6", statement: "6. Who is afraid of failing university exams?", correct: "Marisa" }
                ].map((item) => {
                  const chosen = cbmAnswers[item.id];
                  const isCorrect = chosen === item.correct;
                  return (
                    <div key={item.id} style={{ background: 'rgba(30, 41, 59, 0.7)', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
                      <div style={{ color: '#f8fafc', fontWeight: 700, fontSize: '0.88rem', marginBottom: '8px' }}>
                        {item.statement}
                      </div>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        {["Chloe", "Bob", "Marisa"].map((name) => {
                          const isSel = chosen === name;
                          return (
                            <button
                              key={name}
                              disabled={cbmSubmitted}
                              onClick={() => {
                                sfx.playClick();
                                setCbmAnswers(prev => ({ ...prev, [item.id]: name }));
                              }}
                              style={{
                                padding: '5px 12px',
                                borderRadius: '6px',
                                border: isSel ? '2px solid #38bdf8' : '1px solid #334155',
                                background: cbmSubmitted
                                  ? (name === item.correct ? 'rgba(34, 197, 94, 0.4)' : (isSel ? 'rgba(239, 68, 68, 0.4)' : '#1e293b'))
                                  : (isSel ? '#0284c7' : '#1e293b'),
                                color: 'white',
                                fontSize: '0.82rem',
                                fontWeight: 700,
                                cursor: cbmSubmitted ? 'default' : 'pointer'
                              }}
                            >
                              {name}
                            </button>
                          );
                        })}
                      </div>
                      {cbmSubmitted && (
                        <div style={{ marginTop: '6px', fontSize: '0.78rem', color: isCorrect ? '#4ade80' : '#f87171' }}>
                          {isCorrect ? `✅ Đúng: ${item.correct}` : `❌ Sai: Đáp án là ${item.correct}`}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div style={{ marginTop: '14px', display: 'flex', gap: '10px' }}>
                {!cbmSubmitted ? (
                  <button
                    onClick={() => {
                      sfx.playCorrect();
                      setCbmSubmitted(true);
                      addScore(30);
                    }}
                    style={{ background: 'linear-gradient(135deg, #0284c7, #2563eb)', color: 'white', border: 'none', borderRadius: '8px', padding: '9px 18px', fontWeight: 700, cursor: 'pointer' }}
                  >
                    Nộp Bài 1b & 1c (+30 Điểm)
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      sfx.playClick();
                      setCbmSubmitted(false);
                      setCbmAnswers({});
                    }}
                    style={{ background: '#334155', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer' }}
                  >
                    Làm Lại
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Section: 6D Skills for Writing (Theory of Linking & Ordering) */}
          <div className="glass-panel" style={{ padding: '24px', marginBottom: '24px', borderRadius: '16px' }}>
            <span className="badge-tag badge-b1" style={{ fontSize: '0.75rem' }}>6D SKILLS FOR WRITING (p. 64-65)</span>
            <h2 style={{ fontSize: '1.4rem', color: '#ffffff', margin: '6px 0 10px 0' }}>
              Quy Tắc Viết Thư / Email Tư Vấn: Từ Nối Trật Tự & Ví Dụ
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px', marginBottom: '16px' }}>
              <div style={{ background: '#0f172a', padding: '16px', borderRadius: '12px', borderLeft: '4px solid #38bdf8' }}>
                <h4 style={{ color: '#38bdf8', margin: '0 0 8px 0' }}>Sắp xếp trật tự ý (Ordering Ideas)</h4>
                <div style={{ fontSize: '0.85rem', color: '#cbd5e1', lineHeight: '1.6' }}>
                  • <code>First of all,</code> don't worry about making mistakes.<br />
                  • <code>Secondly,</code> remember that the only way to learn is by speaking.<br />
                  • <code>Next,</code> you should think about extra speaking practice.<br />
                  • <code>Finally,</code> you can also practise speaking online.
                </div>
              </div>

              <div style={{ background: '#0f172a', padding: '16px', borderRadius: '12px', borderLeft: '4px solid #4ade80' }}>
                <h4 style={{ color: '#4ade80', margin: '0 0 8px 0' }}>Đưa ra ví dụ cụ thể (Giving Examples)</h4>
                <div style={{ fontSize: '0.85rem', color: '#cbd5e1', lineHeight: '1.6' }}>
                  • <code>For example,</code> it's a good idea to use only English in class.<br />
                  • Join a conversation group, <code>such as</code> the chat groups in the study centre.<br />
                  • <code>For instance,</code> there are a lot of websites where you can find partners.
                </div>
              </div>
            </div>

            {/* True/False from Sevim & Eliza's Email */}
            <h3 style={{ fontSize: '1.1rem', color: '#ffffff', marginBottom: '10px' }}>
              Đọc Hiểu Email Cô Eliza Gửi Sevim (5 Câu True / False - p. 64)
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
              {unit6Data.studentsBook.unit6D.readingTF.map(item => (
                <div key={item.id} style={{ background: '#0f172a', padding: '10px 14px', borderRadius: '8px', border: '1px solid #1e293b', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                  <div style={{ color: '#e2e8f0', fontSize: '0.88rem' }}>{item.statement}</div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {[true, false].map(val => {
                      const isChosen = tfAnswers[item.id] === val;
                      const isCorrect = val === item.answer;
                      return (
                        <button
                          key={val.toString()}
                          disabled={tfSubmitted}
                          onClick={() => {
                            sfx.playClick();
                            setTfAnswers(prev => ({ ...prev, [item.id]: val }));
                          }}
                          style={{
                            padding: '4px 12px',
                            borderRadius: '6px',
                            border: isChosen ? '2px solid #38bdf8' : '1px solid #334155',
                            background: tfSubmitted
                              ? (isCorrect ? 'rgba(34, 197, 94, 0.3)' : (isChosen ? 'rgba(239, 68, 68, 0.3)' : 'transparent'))
                              : (isChosen ? '#0284c7' : '#1e293b'),
                            color: 'white',
                            fontSize: '0.8rem',
                            fontWeight: 700,
                            cursor: tfSubmitted ? 'default' : 'pointer'
                          }}
                        >
                          {val ? 'TRUE' : 'FALSE'}
                        </button>
                      );
                    })}
                  </div>
                  {tfSubmitted && (
                    <div style={{ width: '100%', fontSize: '0.78rem', color: '#38bdf8', marginTop: '4px' }}>
                      💡 {item.correction}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {!tfSubmitted ? (
              <button
                onClick={() => {
                  sfx.playCorrect();
                  setTfSubmitted(true);
                  addScore(25);
                }}
                style={{
                  background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '8px 16px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Nộp Bài Đọc True/False (+25 Điểm)
              </button>
            ) : (
              <button
                onClick={() => {
                  sfx.playClick();
                  setTfSubmitted(false);
                  setTfAnswers({});
                }}
                style={{ background: '#334155', color: 'white', border: 'none', borderRadius: '8px', padding: '6px 14px', cursor: 'pointer' }}
              >
                Làm Lại
              </button>
            )}
          </div>

          {/* Section: AI Writing Grader (Write an Email Giving Advice) */}
          <div className="glass-panel" style={{ padding: '24px', marginBottom: '24px', borderRadius: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <Sparkles size={22} color="#38bdf8" />
              <h2 style={{ fontSize: '1.4rem', color: '#ffffff', margin: 0 }}>
                Thực Hành Viết Email Tư Vấn & Chấm Điểm AI (Student's Book p. 65 - 4b)
              </h2>
            </div>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '16px' }}>
              Viết một email gửi cho Sevim (hoặc bạn Kento - Workbook p. 37) để khuyên bạn ấy cải thiện kỹ năng tiếng Anh. Bắt buộc vận dụng các từ nối <code>First of all</code>, <code>Secondly</code>, <code>Finally</code> và đưa ra ví dụ bằng <code>for example</code>, <code>such as</code>.
            </p>

            <textarea
              value={studentEmailText}
              onChange={e => setStudentEmailText(e.target.value)}
              rows={12}
              style={{
                width: '100%',
                background: '#0f172a',
                border: '1px solid #334155',
                borderRadius: '12px',
                padding: '16px',
                color: '#f8fafc',
                fontSize: '0.95rem',
                lineHeight: '1.6',
                fontFamily: 'inherit',
                marginBottom: '16px',
                boxSizing: 'border-box'
              }}
            />

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <button
                disabled={isGradingEmail}
                onClick={handleGradeEmail}
                style={{
                  background: 'linear-gradient(135deg, #0284c7 0%, #6366f1 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '10px',
                  padding: '12px 24px',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  cursor: isGradingEmail ? 'wait' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <Sparkles size={18} />
                <span>{isGradingEmail ? 'AI Đang Đọc & Đánh Giá...' : 'Nộp Bài Cho AI Chấm Điểm (CEFR B1)'}</span>
              </button>
            </div>

            {/* AI Grading Report */}
            {emailGraderResult && (
              <div style={{ marginTop: '20px', background: '#0f172a', border: '1px solid #38bdf8', borderRadius: '12px', padding: '18px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#38bdf8' }}>
                    Kết Quả Đánh Giá Bài Viết Email
                  </div>
                  <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#4ade80' }}>
                    {emailGraderResult.score} / 100 ({emailGraderResult.cefr})
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {emailGraderResult.feedback.map((fb, idx) => (
                    <div key={idx} style={{ fontSize: '0.88rem', color: '#cbd5e1' }}>{fb}</div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Section: Unit 6 Review & Extension Student's Book p. 66 */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px' }}>
            <span className="badge-tag badge-b1" style={{ fontSize: '0.75rem' }}>STUDENT'S BOOK p. 66 REVIEW</span>
            <h2 style={{ fontSize: '1.4rem', color: '#ffffff', margin: '6px 0 12px 0' }}>
              Ôn Tập Tổng Hợp Unit 6 (Grammar, Vocabulary & Wordpower)
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '14px', marginBottom: '16px' }}>
              {unit6Data.studentsBook.reviewAndExtension.grammar1a.map(item => (
                <div key={item.id} style={{ background: '#0f172a', padding: '12px 14px', borderRadius: '8px', border: '1px solid #1e293b' }}>
                  <div style={{ color: '#e2e8f0', fontSize: '0.88rem', marginBottom: '8px' }}>{item.prompt}</div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {['should', 'shouldn\'t'].map(ans => {
                      const isChosen = reviewGrammar[item.id] === ans;
                      const isCorrect = ans === item.answer;
                      return (
                        <button
                          key={ans}
                          disabled={reviewGrammarSubmitted}
                          onClick={() => {
                            sfx.playClick();
                            setReviewGrammar(prev => ({ ...prev, [item.id]: ans }));
                          }}
                          style={{
                            padding: '6px 14px',
                            borderRadius: '6px',
                            border: isChosen ? '2px solid #38bdf8' : '1px solid #334155',
                            background: reviewGrammarSubmitted
                              ? (isCorrect ? 'rgba(34, 197, 94, 0.3)' : (isChosen ? 'rgba(239, 68, 68, 0.3)' : 'transparent'))
                              : (isChosen ? '#0284c7' : '#1e293b'),
                            color: 'white',
                            fontSize: '0.82rem',
                            fontWeight: 700,
                            cursor: reviewGrammarSubmitted ? 'default' : 'pointer'
                          }}
                        >
                          {ans}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {!reviewGrammarSubmitted ? (
              <button
                onClick={() => {
                  sfx.playCorrect();
                  setReviewGrammarSubmitted(true);
                  addScore(30);
                }}
                style={{
                  background: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '10px 20px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Nộp Bài Ôn Tập (+30 Điểm)
              </button>
            ) : (
              <button
                onClick={() => {
                  sfx.playClick();
                  setReviewGrammarSubmitted(false);
                  setReviewGrammar({});
                }}
                style={{ background: '#334155', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer' }}
              >
                Làm Lại
              </button>
            )}
          </div>

        </div>
      )}

      {/* ========================================================
          TAB 6: WORKBOOK TRỌN BỘ TRANG 34 - 39 (100% ĐẦY ĐỦ BÀI TẬP)
         ======================================================== */}
      {activeTab === 'workbook' && (
        <Unit6WorkbookView onScoreUpdate={addScore} />
      )}

      {/* ========================================================
          AI TUTOR FLOATING BUTTON (CAMBRIDGE B1 ASSISTANT)
         ======================================================== */}
      <AiTutorModal currentTab={`Unit 6: Problems and Advice (${activeTab})`} />

    </div>
  );
}

