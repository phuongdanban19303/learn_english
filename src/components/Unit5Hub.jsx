import React, { useState } from 'react';
import { unit5Data } from '../data/unit5Data';
import { speechService } from '../services/speechService';
import { sfx } from '../services/soundEffects';
import { aiService } from '../services/aiEvaluationService';
import { AiTutorModal } from './AiTutorModal';
import { AudioTrackCard } from './AudioTrackCard';
import { GrammarTheorySection } from './GrammarTheorySection';
import {
  BookOpen, CheckCircle, AlertCircle, Volume2, Mic, MicOff,
  Sparkles, ArrowRight, RotateCcw, Send, HelpCircle, Layers,
  Award, FileText, Check, X, ShieldAlert, Briefcase, Eye, ChevronRight,
  ListChecks, Target, Headphones, Play, Pause
} from 'lucide-react';

export function Unit5Hub({ onScoreUpdate }) {
  const [activeTab, setActiveTab] = useState('vocab_theory');

  // Audio helper
  const handleSpeak = (text) => {
    sfx.playClick();
    speechService.speakSingleText(text);
  };

  // ==========================================
  // STATE FOR TAB 2: GRAMMAR EXERCISES
  // ==========================================
  // Exercise 1: Fill in Blanks (SB p.49/50)
  const [fillAnswers, setFillAnswers] = useState({});
  const [fillSubmitted, setFillSubmitted] = useState(false);

  // Exercise 2: Workbook p. 33 Grammar Sửa 6 câu sai
  const [gcSelected, setGcSelected] = useState({});
  const [gcSubmitted, setGcSubmitted] = useState(false);

  // Exercise 3: Audio 05.07 Career Predictions 5B
  const [speakerAttitudes, setSpeakerAttitudes] = useState({});
  const [speakerAttitudesSubmitted, setSpeakerAttitudesSubmitted] = useState(false);
  const [worryChoiceMap, setWorryChoiceMap] = useState({});
  const [worrySubmitted, setWorrySubmitted] = useState(false);
  const [willMightChoices, setWillMightChoices] = useState({});
  const [willMightSubmitted, setWillMightSubmitted] = useState(false);
  const [showGrammarInTab2, setShowGrammarInTab2] = useState(false);

  // Exercise 4: Career Expansion
  const [expansionText, setExpansionText] = useState('');
  const [expansionFeedback, setExpansionFeedback] = useState(null);

  // ==========================================
  // STATE FOR TAB 3: LISTENING & EVERYDAY ENGLISH
  // ==========================================
  const [selectedStress, setSelectedStress] = useState({});
  const [audio13Choices, setAudio13Choices] = useState({});
  const [audio13Submitted, setAudio13Submitted] = useState(false);
  const [reassuranceChoices, setReassuranceChoices] = useState({});
  const [reassuranceSubmitted, setReassuranceSubmitted] = useState(false);
  const [audio16Answers, setAudio16Answers] = useState({});
  const [audio16TypeAnswers, setAudio16TypeAnswers] = useState({});
  const [audio16Submitted, setAudio16Submitted] = useState(false);
  const [tinaChecks, setTinaChecks] = useState({});
  const [tinaSubmitted, setTinaSubmitted] = useState(false);

  // ==========================================
  // STATE FOR TAB 4: SPEAKING (AI SPEECH RECOGNITION)
  // ==========================================
  const [isRecording, setIsRecording] = useState(false);
  const [spokenTranscript, setSpokenTranscript] = useState('');
  const [speakingResult, setSpeakingResult] = useState(null);

  // ==========================================
  // STATE FOR TAB 5: READING EXERCISES
  // ==========================================
  // Coolest jobs experience matching
  const [expChoices, setExpChoices] = useState({});
  const [expSubmitted, setExpSubmitted] = useState(false);

  // Workbook p.32 Where to now? 1c Multiple choice
  const [wbReadingChoices, setWbReadingChoices] = useState({});
  const [wbReadingSubmitted, setWbReadingSubmitted] = useState(false);
  const [highlightedModals, setHighlightedModals] = useState(true);

  // ==========================================
  // STATE FOR TAB 6: WRITING (5D)
  // ==========================================
  const [selectedAd, setSelectedAd] = useState(unit5Data.writing5D.jobAdverts[0]);
  const [tfChoices, setTfChoices] = useState({});
  const [tfSubmitted, setTfSubmitted] = useState(false);
  const [prepChoices, setPrepChoices] = useState({});
  const [prepSubmitted, setPrepSubmitted] = useState(false);
  const [studentApplicationText, setStudentApplicationText] = useState(
`Dear Sir/Madam,

I am writing to apply for the job of barista at the Cuba Coffee Company, which you advertised online.

I am a second-year student at this university, and I am available to work part-time. I have experience working in a team and helping customers.

I attach a copy of my CV. Could you please send me information about the working hours?

I look forward to hearing from you.
Yours faithfully,
`
  );
  const [writingEvaluation, setWritingEvaluation] = useState(null);
  const [isEvaluatingWriting, setIsEvaluatingWriting] = useState(false);

  // ==========================================
  // STATE FOR TAB 7: WORDPOWER & VOCABULARY CORRECTION (WB P. 33)
  // ==========================================
  const [wpChoices, setWpChoices] = useState({});
  const [wpSubmitted, setWpSubmitted] = useState(false);
  const [vcChoices, setVcChoices] = useState({});
  const [vcSubmitted, setVcSubmitted] = useState(false);

  // --- WRITING EVALUATION HANDLER ---
  const handleEvaluateWriting = async () => {
    sfx.playClick();
    setIsEvaluatingWriting(true);
    try {
      const result = await aiService.evaluateJobApplication(studentApplicationText, selectedAd.title);
      setWritingEvaluation(result);
      setIsEvaluatingWriting(false);
      if (result.passed) {
        sfx.playCorrect();
        if (onScoreUpdate) onScoreUpdate(50);
      } else {
        sfx.playError();
      }
    } catch (e) {
      setIsEvaluatingWriting(false);
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '90px' }}>
      
      {/* HEADER BANNER */}
      <div className="glass-panel" style={{
        padding: '22px 28px',
        marginBottom: '20px',
        borderRadius: '16px',
        background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.9) 100%)',
        border: '1px solid rgba(56, 189, 248, 0.25)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span className="badge-tag badge-b1">CAMBRIDGE EMPOWER B1</span>
            <span style={{ fontSize: '0.8rem', color: '#38bdf8', fontWeight: 600 }}>UNIT 5: WORK AND JOBS</span>
            <span style={{ fontSize: '0.72rem', background: 'rgba(34, 197, 94, 0.2)', color: '#86efac', padding: '2px 8px', borderRadius: '4px', fontWeight: 700 }}>BÀI TẬP TƯƠNG TÁC ĐẦY ĐỦ</span>
          </div>
          <h1 style={{ fontSize: '1.95rem', margin: '2px 0 6px 0', color: '#f8fafc', letterSpacing: '-0.02em' }}>
            Unit 5 Interactive Learning Hub
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '0.88rem', margin: 0, maxWidth: '780px', lineHeight: 1.5 }}>
            Chọn đáp án trực tiếp trên từng bài tập, bấm Nộp bài để nhận điểm, xem giải thích chi tiết cho câu sai và tra cứu trợ lý AI.
          </p>
        </div>
      </div>

      {/* COMPREHENSIVE TAB NAVIGATION */}
      <div style={{
        display: 'flex',
        gap: '8px',
        overflowX: 'auto',
        paddingBottom: '8px',
        marginBottom: '24px'
      }}>
        {[
          { key: 'vocab_theory', label: '1. Từ Vựng & Lý Thuyết', icon: BookOpen },
          { key: 'grammar_all', label: '2. Bài Tập Ngữ Pháp (Sửa Lỗi WB p.33)', icon: FileText },
          { key: 'listening_all', label: '3. Nghe & Everyday English (5C)', icon: Volume2 },
          { key: 'speaking_all', label: '4. Luyện Nói & AI Chấm Âm', icon: Mic },
          { key: 'reading_all', label: '5. Toàn Bộ Bài Đọc (SB & WB p.32)', icon: Layers },
          { key: 'writing_all', label: '6. Viết Thư Xin Việc (5D & AI Grader)', icon: Award },
          { key: 'wordpower_all', label: '7. Wordpower (job vs work) & Sửa Từ', icon: ListChecks }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => {
                sfx.playClick();
                setActiveTab(tab.key);
              }}
              style={{
                background: isActive ? 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)' : 'rgba(30, 41, 59, 0.65)',
                color: isActive ? '#ffffff' : '#cbd5e1',
                border: isActive ? '1px solid #38bdf8' : '1px solid rgba(56, 189, 248, 0.15)',
                borderRadius: '10px',
                padding: '9px 15px',
                fontSize: '0.86rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s ease',
                boxShadow: isActive ? '0 4px 14px rgba(2, 132, 199, 0.35)' : 'none'
              }}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: TỪ VỰNG ẢNH ĐẸP & LÝ THUYẾT (CÓ AUDIO NÓI CHUẨN) */}
      {/* ========================================================================= */}
      {activeTab === 'vocab_theory' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          
          {/* Section: 12 Vocabulary Cards with Beautiful External Unsplash Photos */}
          <div>
            <div style={{ marginBottom: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <span className="badge-tag badge-b1">TỪ VỰNG NGHỀ NGHIỆP CỐT LÕI (5A & 5B)</span>
                <h3 style={{ fontSize: '1.35rem', color: '#f8fafc', margin: '4px 0' }}>
                  Ảnh Minh Họa Nghề Nghiệp Thực Tế (Bấm Loa Để Nghe Phát Âm)
                </h3>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '20px' }}>
              {unit5Data.vocabulary.map((vocab) => (
                <div key={vocab.id} className="glass-panel" style={{
                  borderRadius: '14px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  border: '1px solid rgba(56, 189, 248, 0.2)'
                }}>
                  <div style={{ position: 'relative', height: '160px', overflow: 'hidden' }}>
                    <img
                      src={vocab.image}
                      alt={vocab.word}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{
                      position: 'absolute',
                      bottom: '8px',
                      left: '8px',
                      background: 'rgba(15, 23, 42, 0.85)',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      fontSize: '0.72rem',
                      color: '#38bdf8',
                      fontWeight: 700
                    }}>
                      {vocab.bookRef}
                    </div>
                  </div>

                  <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#f8fafc', textTransform: 'capitalize' }}>
                        {vocab.word}
                      </span>
                      <button
                        onClick={() => handleSpeak(vocab.word + ". " + vocab.example)}
                        title="Nghe phát âm chuẩn"
                        style={{
                          background: 'rgba(56, 189, 248, 0.15)',
                          border: 'none',
                          borderRadius: '50%',
                          width: '32px',
                          height: '32px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#38bdf8',
                          cursor: 'pointer'
                        }}
                      >
                        <Volume2 size={18} />
                      </button>
                    </div>

                    <div style={{ fontSize: '0.78rem', color: '#94a3b8', fontFamily: 'monospace', marginBottom: '6px' }}>
                      {vocab.ipa}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: '#38bdf8', fontWeight: 600, marginBottom: '8px' }}>
                      {vocab.meaning}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: 1.5, marginBottom: '12px', flex: 1 }}>
                      {vocab.description}
                    </div>
                    <div style={{
                      background: 'rgba(15, 23, 42, 0.6)',
                      borderLeft: '3px solid #38bdf8',
                      padding: '8px 10px',
                      borderRadius: '0 6px 6px 0',
                      fontSize: '0.8rem',
                      color: '#f1f5f9',
                      fontStyle: 'italic'
                    }}>
                      "{vocab.example}"
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Getting Started 5 (Page 47) */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '14px' }}>
            <span className="badge-tag badge-b1">STUDENT'S BOOK P. 47: GETTING STARTED</span>
            <h3 style={{ fontSize: '1.25rem', color: '#f8fafc', margin: '6px 0 12px 0' }}>
              Unit 5 Opening: The High-Altitude Window Cleaner
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '14px' }}>
              {unit5Data.gettingStarted.discussion.map((item, idx) => (
                <div key={idx} style={{ background: 'rgba(15, 23, 42, 0.7)', padding: '14px', borderRadius: '10px', border: '1px solid rgba(56, 189, 248, 0.2)' }}>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#38bdf8', marginBottom: '6px' }}>
                    ❓ {item.q}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                    👉 {item.a}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Comprehensive Grammar Theory (Unit 5A, 5B, 5C) */}
          <GrammarTheorySection />

        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: TOÀN BỘ BÀI TẬP NGỮ PHÁP (TƯƠNG TÁC CHỌN ĐÁP ÁN + NỘP BÀI) */}
      {/* ========================================================================= */}
      {activeTab === 'grammar_all' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>

          {/* Quick Grammar Cheat Sheet Bar */}
          <div className="glass-panel" style={{ padding: '16px 20px', borderRadius: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <BookOpen size={20} color="#38bdf8" />
                <div>
                  <h4 style={{ margin: 0, fontSize: '0.98rem', color: '#f8fafc', fontWeight: 700 }}>
                    Tra Cứu Nhanh Lý Thuyết Ngữ Pháp Trọng Tâm (5A & 5B)
                  </h4>
                  <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                    Xem bảng quy tắc must / have to / can / will / might trước khi làm bài tập
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  sfx.playClick();
                  setShowGrammarInTab2(!showGrammarInTab2);
                }}
                className="btn-secondary"
                style={{ padding: '6px 14px', fontSize: '0.82rem' }}
              >
                <span>{showGrammarInTab2 ? 'Thu Gọn Lý Thuyết' : 'Mở Bảng Lý Thuyết'}</span>
              </button>
            </div>
            {showGrammarInTab2 && (
              <div style={{ marginTop: '16px', borderTop: '1px solid rgba(56, 189, 248, 0.2)', paddingTop: '16px' }}>
                <GrammarTheorySection />
              </div>
            )}
          </div>
          
          {/* EXERCISE 1: WORKBOOK P. 33 - SỬA LỖI SAI NGỮ PHÁP 6 CÂU (INTERACTIVE FIXER) */}
          <div className="glass-panel" style={{ padding: '26px', borderRadius: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <span className="badge-tag badge-b1">BÀI TẬP TƯƠNG TÁC: WORKBOOK P. 33 (1 GRAMMAR)</span>
                <h3 style={{ fontSize: '1.3rem', color: '#f8fafc', margin: '4px 0 0 0' }}>
                  Sửa Lỗi Sai Ngữ Pháp Thực Tế (Bấm chọn từ đúng để sửa câu)
                </h3>
                <p style={{ color: '#94a3b8', fontSize: '0.86rem', margin: '4px 0 0 0' }}>
                  Mỗi câu dưới đây có một lỗi sai ngữ pháp. Hãy bấm vào phương án đúng để sửa lại câu!
                </p>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                {gcSubmitted ? (
                  <button
                    onClick={() => {
                      sfx.playClick();
                      setGcSelected({});
                      setGcSubmitted(false);
                    }}
                    className="btn-secondary"
                    style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                  >
                    <RotateCcw size={16} />
                    <span>Làm Lại</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      sfx.playClick();
                      setGcSubmitted(true);
                      let correctCount = 0;
                      unit5Data.workbookUnit5.grammarCorrections.forEach(item => {
                        if (gcSelected[item.id] === item.correctChoice) correctCount++;
                      });
                      if (onScoreUpdate) onScoreUpdate(correctCount * 15);
                      if (correctCount >= 4) sfx.playCorrect();
                      else sfx.playError();
                    }}
                    className="btn-primary"
                    style={{ padding: '8px 20px', fontSize: '0.85rem' }}
                  >
                    <CheckCircle size={16} />
                    <span>Nộp Bài & Chấm Điểm</span>
                  </button>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {unit5Data.workbookUnit5.grammarCorrections.map((item, idx) => {
                const userChoice = gcSelected[item.id];
                const isCorrect = userChoice === item.correctChoice;

                return (
                  <div key={item.id} style={{
                    background: 'rgba(15, 23, 42, 0.75)',
                    padding: '18px',
                    borderRadius: '12px',
                    border: gcSubmitted 
                      ? (isCorrect ? '1px solid #22c55e' : '1px solid #ef4444')
                      : (userChoice ? '1px solid #38bdf8' : '1px solid rgba(56, 189, 248, 0.2)')
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span style={{ fontWeight: 800, color: '#38bdf8', fontSize: '0.88rem' }}>
                        CÂU {idx + 1}:
                      </span>
                      <button
                        onClick={() => handleSpeak(item.correct)}
                        title="Nghe câu đúng chuẩn"
                        style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
                      >
                        <Volume2 size={16} />
                      </button>
                    </div>

                    {/* Sentence with highlight on the error */}
                    <div style={{ fontSize: '1rem', color: '#f8fafc', marginBottom: '14px', lineHeight: 1.5 }}>
                      "{item.incorrect}"
                    </div>

                    {/* Interactive Selection Pills */}
                    <div style={{ marginBottom: '10px' }}>
                      <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '6px' }}>
                        👉 Chọn cụm từ chính xác để thay thế cho <strong>"{item.errorPart}"</strong>:
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {item.options.map((opt) => {
                          const isChosen = userChoice === opt;
                          let pillBg = 'rgba(30, 41, 59, 0.8)';
                          let pillBorder = 'rgba(56, 189, 248, 0.25)';
                          let pillColor = '#e2e8f0';

                          if (gcSubmitted) {
                            if (opt === item.correctChoice) {
                              pillBg = 'rgba(34, 197, 94, 0.2)';
                              pillBorder = '#22c55e';
                              pillColor = '#86efac';
                            } else if (isChosen && !isCorrect) {
                              pillBg = 'rgba(239, 68, 68, 0.2)';
                              pillBorder = '#ef4444';
                              pillColor = '#fca5a5';
                            }
                          } else if (isChosen) {
                            pillBg = '#0284c7';
                            pillBorder = '#38bdf8';
                            pillColor = '#ffffff';
                          }

                          return (
                            <button
                              key={opt}
                              disabled={gcSubmitted}
                              onClick={() => {
                                sfx.playClick();
                                setGcSelected(prev => ({ ...prev, [item.id]: opt }));
                              }}
                              style={{
                                background: pillBg,
                                border: `1px solid ${pillBorder}`,
                                color: pillColor,
                                padding: '8px 16px',
                                borderRadius: '8px',
                                fontSize: '0.88rem',
                                fontWeight: 700,
                                cursor: gcSubmitted ? 'default' : 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                transition: 'all 0.15s ease'
                              }}
                            >
                              <span>{opt}</span>
                              {gcSubmitted && opt === item.correctChoice && <Check size={14} color="#22c55e" />}
                              {gcSubmitted && isChosen && !isCorrect && <X size={14} color="#ef4444" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Feedback and Explanation on submission */}
                    {gcSubmitted && (
                      <div style={{
                        marginTop: '12px',
                        padding: '12px 16px',
                        borderRadius: '8px',
                        background: isCorrect ? 'rgba(34, 197, 94, 0.08)' : 'rgba(239, 68, 68, 0.08)',
                        borderLeft: `4px solid ${isCorrect ? '#22c55e' : '#ef4444'}`
                      }}>
                        <div style={{ fontWeight: 800, fontSize: '0.88rem', color: isCorrect ? '#86efac' : '#fca5a5', marginBottom: '4px' }}>
                          {isCorrect ? '✅ ĐÁP ÁN CHÍNH XÁC' : `❌ CHƯA ĐÚNG (Đáp án đúng: "${item.correctChoice}")`}
                        </div>
                        <div style={{ fontSize: '0.86rem', color: '#e2e8f0', marginBottom: '4px' }}>
                          👉 <strong>Câu hoàn chỉnh:</strong> "{item.correct}"
                        </div>
                        <div style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                          💡 <strong>Giải thích lý do:</strong> {item.explanation}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* EXERCISE 2: ĐIỀN MODAL VERBS VÀO CHỖ TRỐNG (SB P. 49) */}
          <div className="glass-panel" style={{ padding: '26px', borderRadius: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <span className="badge-tag badge-b1">BÀI TẬP ĐIỀN TỪ: STUDENT'S BOOK P. 49 & 50</span>
                <h3 style={{ fontSize: '1.25rem', color: '#f8fafc', margin: '4px 0 0 0' }}>
                  Điền must, have to, can, will, might vào ngữ cảnh nghề nghiệp
                </h3>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                {fillSubmitted ? (
                  <button onClick={() => { setFillAnswers({}); setFillSubmitted(false); }} className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                    <RotateCcw size={16} />
                    <span>Làm Lại</span>
                  </button>
                ) : (
                  <button onClick={() => { setFillSubmitted(true); sfx.playCorrect(); }} className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.85rem' }}>
                    <CheckCircle size={16} />
                    <span>Nộp Bài</span>
                  </button>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {(unit5Data.grammarExercises?.fillInBlanks || []).map((q, idx) => {
                const userChoice = fillAnswers[q.id];
                const isCorrect = userChoice === q.correct;

                return (
                  <div key={q.id} style={{
                    background: 'rgba(15, 23, 42, 0.7)',
                    padding: '16px',
                    borderRadius: '10px',
                    border: fillSubmitted ? (isCorrect ? '1px solid #22c55e' : '1px solid #ef4444') : '1px solid rgba(56, 189, 248, 0.2)'
                  }}>
                    <div style={{ fontSize: '0.94rem', fontWeight: 600, color: '#f8fafc', marginBottom: '10px' }}>
                      <span style={{ color: '#38bdf8', marginRight: '6px' }}>{idx + 1}.</span>
                      {q.question}
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                      {q.options.map((opt) => (
                        <button
                          key={opt}
                          disabled={fillSubmitted}
                          onClick={() => {
                            sfx.playClick();
                            setFillAnswers(prev => ({ ...prev, [q.id]: opt }));
                          }}
                          style={{
                            background: fillSubmitted && opt === q.correct ? '#22c55e' : userChoice === opt ? '#0284c7' : 'rgba(30, 41, 59, 0.8)',
                            color: 'white',
                            border: '1px solid rgba(56, 189, 248, 0.25)',
                            padding: '6px 14px',
                            borderRadius: '6px',
                            fontSize: '0.84rem',
                            fontWeight: 600,
                            cursor: fillSubmitted ? 'default' : 'pointer'
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>

                    {fillSubmitted && (
                      <div style={{ marginTop: '8px', fontSize: '0.82rem', color: isCorrect ? '#86efac' : '#fca5a5' }}>
                        💡 {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* EXERCISE 3: AUDIO 05.07 - JOB FAIR PREDICTIONS (SB P. 50) */}
          <AudioTrackCard
            trackCode="AUDIO 05.07"
            bookRef="Student's Book p. 50"
            title="Ngày Hội Việc Làm: Sara, Marco & Kate Dự Đoán Tương Lai"
            subtitle="Nghe 3 bạn trẻ chia sẻ cảm xúc và dự đoán về khả năng tìm việc làm (will / won't / might)."
            dialogue={unit5Data.careerPredictions5B.audio0507Dialogue}
          />

          {/* EXERCISE 3A: NGHE AUDIO 05.07 & PHÂN LOẠI THÁI ĐỘ CỦA 3 NHÂN VẬT (SB P. 50 MỤC 2) */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <span className="badge-tag badge-b1">BÀI TẬP 2: STUDENT'S BOOK P. 50 (AUDIO 05.07)</span>
                <h3 style={{ fontSize: '1.25rem', color: '#f8fafc', margin: '4px 0 0 0' }}>
                  Phân Loại Thái Độ Của Sara, Marco & Kate
                </h3>
                <p style={{ color: '#94a3b8', fontSize: '0.85rem', margin: '4px 0 0 0' }}>
                  Nghe bài nghe Audio 05.07 ở trên và chọn xem ai là người lạc quan nhất, ai bi quan nhất, và ai thực tế.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                {speakerAttitudesSubmitted ? (
                  <button
                    onClick={() => {
                      sfx.playClick();
                      setSpeakerAttitudes({});
                      setSpeakerAttitudesSubmitted(false);
                    }}
                    className="btn-secondary"
                    style={{ padding: '6px 14px', fontSize: '0.82rem' }}
                  >
                    <RotateCcw size={14} />
                    <span>Làm Lại</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      sfx.playClick();
                      setSpeakerAttitudesSubmitted(true);
                      sfx.playCorrect();
                    }}
                    className="btn-primary"
                    style={{ padding: '6px 18px', fontSize: '0.82rem' }}
                  >
                    <CheckCircle size={16} />
                    <span>Nộp Bài & Chấm Điểm</span>
                  </button>
                )}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '14px' }}>
              {[
                {
                  id: "most_positive",
                  question: "1. Who is the MOST POSITIVE person about finding a job? (Tự tin & lạc quan nhất)",
                  options: ["Marco", "Sara", "Kate"],
                  correct: "Marco",
                  quote: "I'm sure I'll make some really useful contacts. I might even get a job today!",
                  explanation: "Marco dùng 'I'm sure I'll' và hào hứng tin rằng hôm nay mình có thể nhận được việc ngay."
                },
                {
                  id: "least_positive",
                  question: "2. Who is the LEAST POSITIVE / MOST NERVOUS person? (Lo lắng & bi quan nhất)",
                  options: ["Sara", "Marco", "Kate"],
                  correct: "Sara",
                  quote: "It won't be easy to find a job I'll enjoy... I don't think I'll get an interview.",
                  explanation: "Sara dùng 'It won't be easy' và nghĩ rằng mình sẽ chẳng được gọi phỏng vấn."
                },
                {
                  id: "realistic",
                  question: "3. Who has a REALISTIC & BALANCED attitude? (Thực tế & cân bằng)",
                  options: ["Kate", "Sara", "Marco"],
                  correct: "Kate",
                  quote: "I might not get my perfect job right away, but I'm sure I'll find some kind of work.",
                  explanation: "Kate biết rằng có thể chưa có ngay việc hoàn hảo ('might not'), nhưng tin chắc sẽ tìm được việc tích lũy kinh nghiệm ('sure I'll')."
                }
              ].map((item) => {
                const userChoice = speakerAttitudes[item.id];
                const isCorrect = userChoice === item.correct;

                return (
                  <div key={item.id} style={{
                    background: 'rgba(15, 23, 42, 0.7)',
                    padding: '16px 18px',
                    borderRadius: '10px',
                    border: speakerAttitudesSubmitted
                      ? (isCorrect ? '1.5px solid #22c55e' : '1.5px solid #ef4444')
                      : (userChoice ? '1.5px solid #38bdf8' : '1px solid rgba(56, 189, 248, 0.2)')
                  }}>
                    <div style={{ fontSize: '0.94rem', fontWeight: 700, color: '#f8fafc', marginBottom: '10px' }}>
                      {item.question}
                    </div>

                    <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
                      {item.options.map((opt) => {
                        const isChosen = userChoice === opt;
                        let btnBg = 'rgba(30, 41, 59, 0.8)';
                        let btnBorder = 'rgba(56, 189, 248, 0.25)';
                        let btnColor = '#cbd5e1';

                        if (speakerAttitudesSubmitted) {
                          if (opt === item.correct) {
                            btnBg = 'rgba(34, 197, 94, 0.2)';
                            btnBorder = '#22c55e';
                            btnColor = '#86efac';
                          } else if (isChosen && !isCorrect) {
                            btnBg = 'rgba(239, 68, 68, 0.2)';
                            btnBorder = '#ef4444';
                            btnColor = '#fca5a5';
                          }
                        } else if (isChosen) {
                          btnBg = '#0284c7';
                          btnBorder = '#38bdf8';
                          btnColor = '#ffffff';
                        }

                        return (
                          <button
                            key={opt}
                            disabled={speakerAttitudesSubmitted}
                            onClick={() => {
                              sfx.playClick();
                              setSpeakerAttitudes(prev => ({ ...prev, [item.id]: opt }));
                            }}
                            style={{
                              background: btnBg,
                              border: `1px solid ${btnBorder}`,
                              color: btnColor,
                              padding: '6px 16px',
                              borderRadius: '6px',
                              fontSize: '0.85rem',
                              fontWeight: 700,
                              cursor: speakerAttitudesSubmitted ? 'default' : 'pointer'
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {speakerAttitudesSubmitted && (
                      <div style={{
                        padding: '10px 12px',
                        borderRadius: '6px',
                        background: isCorrect ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                        fontSize: '0.82rem',
                        color: isCorrect ? '#86efac' : '#fca5a5'
                      }}>
                        <div>💬 <em>"{item.quote}"</em></div>
                        <div style={{ marginTop: '4px' }}>💡 <strong>Giải thích:</strong> {item.explanation}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* EXERCISE 3B: BÀI TẬP DỰ ĐOÁN TƯƠNG LAI WILL VS MIGHT (SB P. 50 MỤC 3) */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <span className="badge-tag badge-b1">BÀI TẬP 3: STUDENT'S BOOK P. 50 (GRAMMAR WILL & MIGHT)</span>
                <h3 style={{ fontSize: '1.25rem', color: '#f8fafc', margin: '4px 0 0 0' }}>
                  Điền will (Chắc Chắn 100%) vs might (Khả Năng ~50%)
                </h3>
                <p style={{ color: '#94a3b8', fontSize: '0.85rem', margin: '4px 0 0 0' }}>
                  Dựa vào ngữ cảnh mức độ chắc chắn để chọn will hoặc might phù hợp.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                {willMightSubmitted ? (
                  <button
                    onClick={() => {
                      sfx.playClick();
                      setWillMightChoices({});
                      setWillMightSubmitted(false);
                    }}
                    className="btn-secondary"
                    style={{ padding: '6px 14px', fontSize: '0.82rem' }}
                  >
                    <RotateCcw size={14} />
                    <span>Làm Lại</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      sfx.playClick();
                      setWillMightSubmitted(true);
                      sfx.playCorrect();
                    }}
                    className="btn-primary"
                    style={{ padding: '6px 18px', fontSize: '0.82rem' }}
                  >
                    <CheckCircle size={16} />
                    <span>Nộp Bài</span>
                  </button>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {(unit5Data.careerPredictions5B?.willMightDrills || []).map((drill, idx) => {
                const userChoice = willMightChoices[drill.id];
                const isCorrect = userChoice === drill.correct;

                return (
                  <div key={drill.id} style={{
                    background: 'rgba(15, 23, 42, 0.7)',
                    padding: '16px 18px',
                    borderRadius: '10px',
                    border: willMightSubmitted
                      ? (isCorrect ? '1.5px solid #22c55e' : '1.5px solid #ef4444')
                      : (userChoice ? '1.5px solid #38bdf8' : '1px solid rgba(56, 189, 248, 0.2)')
                  }}>
                    <div style={{ fontSize: '0.94rem', fontWeight: 600, color: '#f8fafc', marginBottom: '10px' }}>
                      <span style={{ color: '#38bdf8', marginRight: '6px' }}>{idx + 1}.</span>
                      {drill.sentence}
                    </div>

                    <div style={{ display: 'flex', gap: '8px' }}>
                      {drill.options.map((opt) => {
                        const isChosen = userChoice === opt;
                        let btnBg = 'rgba(30, 41, 59, 0.8)';
                        let btnBorder = 'rgba(56, 189, 248, 0.25)';
                        let btnColor = '#cbd5e1';

                        if (willMightSubmitted) {
                          if (opt === drill.correct) {
                            btnBg = 'rgba(34, 197, 94, 0.2)';
                            btnBorder = '#22c55e';
                            btnColor = '#86efac';
                          } else if (isChosen && !isCorrect) {
                            btnBg = 'rgba(239, 68, 68, 0.2)';
                            btnBorder = '#ef4444';
                            btnColor = '#fca5a5';
                          }
                        } else if (isChosen) {
                          btnBg = '#0284c7';
                          btnBorder = '#38bdf8';
                          btnColor = '#ffffff';
                        }

                        return (
                          <button
                            key={opt}
                            disabled={willMightSubmitted}
                            onClick={() => {
                              sfx.playClick();
                              setWillMightChoices(prev => ({ ...prev, [drill.id]: opt }));
                            }}
                            style={{
                              background: btnBg,
                              border: `1px solid ${btnBorder}`,
                              color: btnColor,
                              padding: '6px 18px',
                              borderRadius: '6px',
                              fontSize: '0.85rem',
                              fontWeight: 700,
                              cursor: willMightSubmitted ? 'default' : 'pointer'
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {willMightSubmitted && (
                      <div style={{
                        marginTop: '10px',
                        fontSize: '0.82rem',
                        color: isCorrect ? '#86efac' : '#fca5a5'
                      }}>
                        💡 {drill.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* EXERCISE 3C: GHÉP 3 NỖI LO TÌM VIỆC & PHẢN HỒI TÍCH CỰC (SB P. 50 MỤC 1B) */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px' }}>
            <span className="badge-tag badge-b1">BÀI TẬP 1B: STUDENT'S BOOK P. 50 (JOB WORRIES)</span>
            <h3 style={{ fontSize: '1.25rem', color: '#f8fafc', margin: '4px 0 6px 0' }}>
              3 Nỗi Lo Lắng Khi Đi Tìm Việc & Cách Phản Hồi Tích Cực
            </h3>
            <p style={{ color: '#94a3b8', fontSize: '0.85rem', margin: '0 0 16px 0' }}>
              Bấm chọn xem mỗi nỗi lo tương ứng với tình huống nào trong thực tế.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '14px' }}>
              {unit5Data.careerPredictions5B.worriesMatching.map((w) => (
                <div key={w.id} style={{ background: 'rgba(15, 23, 42, 0.7)', padding: '16px', borderRadius: '10px', border: '1px solid rgba(56, 189, 248, 0.2)' }}>
                  <div style={{ fontWeight: 800, color: '#f87171', fontSize: '0.94rem', marginBottom: '6px' }}>
                    😰 {w.worry}
                  </div>
                  <div style={{ fontSize: '0.84rem', color: '#38bdf8', fontWeight: 600, marginBottom: '8px' }}>
                    📍 Tình huống: {w.situation}
                  </div>
                  <div style={{ background: 'rgba(34, 197, 94, 0.08)', borderLeft: '3px solid #22c55e', padding: '8px 12px', borderRadius: '0 6px 6px 0', fontSize: '0.82rem', color: '#86efac' }}>
                    💪 <strong>Lời khuyên tích cực:</strong> {w.positiveResponse}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: BÀI TẬP NGHE & EVERYDAY ENGLISH (5C - FLORIST SHOP & PRONUNCIATION) */}
      {/* ========================================================================= */}
      {activeTab === 'listening_all' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>

          {/* AUDIO 05.13: ANNIE'S BAD NEWS & REASSURANCE PHRASES */}
          <AudioTrackCard
            trackCode="AUDIO 05.13"
            bookRef="Student's Book p. 52 (Mục 2)"
            title="Hội Thoại 1: Rachel Nhận Tin Nhắn Từ Annie (Tiệm Hoa)"
            subtitle="Nghe cuộc trò chuyện ban đầu giữa Rachel & Tina khi Annie báo tin buồn sắp mất việc, và cách Tina an ủi Rachel."
            dialogue={unit5Data.everydayEnglish5C.audio0513Dialogue}
          />

          {/* EXERCISE 1C: CÂU HỎI NGHE HIỂU AUDIO 05.13 (STUDENT'S BOOK P. 52 MỤC 1C) */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <span className="badge-tag badge-b1">BÀI TẬP 1C: STUDENT'S BOOK P. 52 (AUDIO 05.13)</span>
                <h3 style={{ fontSize: '1.25rem', color: '#f8fafc', margin: '4px 0 0 0' }}>
                  Câu Hỏi Nghe Hiểu Hội Thoại Rachel & Tina (4 Câu)
                </h3>
                <p style={{ color: '#94a3b8', fontSize: '0.85rem', margin: '4px 0 0 0' }}>
                  Dựa vào bài nghe Audio 05.13 ở trên, chọn câu trả lời đúng nhất cho các tình huống dưới đây.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                {audio13Submitted ? (
                  <button
                    onClick={() => {
                      sfx.playClick();
                      setAudio13Choices({});
                      setAudio13Submitted(false);
                    }}
                    className="btn-secondary"
                    style={{ padding: '6px 14px', fontSize: '0.82rem' }}
                  >
                    <RotateCcw size={14} />
                    <span>Làm Lại</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      sfx.playClick();
                      setAudio13Submitted(true);
                      sfx.playCorrect();
                    }}
                    className="btn-primary"
                    style={{ padding: '6px 18px', fontSize: '0.82rem' }}
                  >
                    <CheckCircle size={16} />
                    <span>Nộp Bài & Chấm Điểm 1c</span>
                  </button>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {unit5Data.everydayEnglish5C.audio0513Questions.map((q, idx) => {
                const userChoice = audio13Choices[q.id];
                const isCorrect = userChoice === q.correct;

                return (
                  <div key={q.id} style={{
                    background: 'rgba(15, 23, 42, 0.7)',
                    padding: '16px 18px',
                    borderRadius: '10px',
                    border: audio13Submitted
                      ? (isCorrect ? '1.5px solid #22c55e' : '1.5px solid #ef4444')
                      : (userChoice ? '1.5px solid #38bdf8' : '1px solid rgba(56, 189, 248, 0.2)')
                  }}>
                    <div style={{ fontSize: '0.96rem', fontWeight: 700, color: '#f8fafc', marginBottom: '10px' }}>
                      {q.question}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {q.options.map((opt) => {
                        const isSelected = userChoice === opt;
                        let btnBg = 'rgba(30, 41, 59, 0.7)';
                        let btnBorder = 'rgba(56, 189, 248, 0.2)';
                        let btnColor = '#cbd5e1';

                        if (audio13Submitted) {
                          if (opt === q.correct) {
                            btnBg = 'rgba(34, 197, 94, 0.2)';
                            btnBorder = '#22c55e';
                            btnColor = '#86efac';
                          } else if (isSelected && !isCorrect) {
                            btnBg = 'rgba(239, 68, 68, 0.2)';
                            btnBorder = '#ef4444';
                            btnColor = '#fca5a5';
                          }
                        } else if (isSelected) {
                          btnBg = '#0284c7';
                          btnBorder = '#38bdf8';
                          btnColor = '#ffffff';
                        }

                        return (
                          <button
                            key={opt}
                            disabled={audio13Submitted}
                            onClick={() => {
                              sfx.playClick();
                              setAudio13Choices(prev => ({ ...prev, [q.id]: opt }));
                            }}
                            style={{
                              background: btnBg,
                              border: `1px solid ${btnBorder}`,
                              color: btnColor,
                              padding: '8px 14px',
                              borderRadius: '8px',
                              fontSize: '0.86rem',
                              fontWeight: 600,
                              textAlign: 'left',
                              cursor: audio13Submitted ? 'default' : 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              transition: 'all 0.15s ease'
                            }}
                          >
                            <span>{opt}</span>
                            {audio13Submitted && opt === q.correct && <Check size={16} color="#22c55e" />}
                            {audio13Submitted && isSelected && !isCorrect && <X size={16} color="#ef4444" />}
                          </button>
                        );
                      })}
                    </div>

                    {audio13Submitted && (
                      <div style={{
                        marginTop: '10px',
                        padding: '10px 14px',
                        borderRadius: '6px',
                        background: isCorrect ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                        fontSize: '0.84rem',
                        color: isCorrect ? '#86efac' : '#fca5a5'
                      }}>
                        💡 <strong>Giải thích:</strong> {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* EXERCISE 2A: CONVERSATION SKILLS - REASSURANCE (STUDENT'S BOOK P. 52 MỤC 2A) */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <span className="badge-tag badge-b1">BÀI TẬP 2A: STUDENT'S BOOK P. 52 (REASSURANCE)</span>
                <h3 style={{ fontSize: '1.25rem', color: '#f8fafc', margin: '4px 0 0 0' }}>
                  Kỹ Năng Giao Tiếp: Các Câu Trấn An Người Khác (Giving Reassurance)
                </h3>
                <p style={{ color: '#94a3b8', fontSize: '0.85rem', margin: '4px 0 0 0' }}>
                  Chọn câu trấn an phù hợp nhất của Tina để đáp lại từng nỗi lo lắng của Rachel.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                {reassuranceSubmitted ? (
                  <button
                    onClick={() => {
                      sfx.playClick();
                      setReassuranceChoices({});
                      setReassuranceSubmitted(false);
                    }}
                    className="btn-secondary"
                    style={{ padding: '6px 14px', fontSize: '0.82rem' }}
                  >
                    <RotateCcw size={14} />
                    <span>Làm Lại</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      sfx.playClick();
                      setReassuranceSubmitted(true);
                      sfx.playCorrect();
                    }}
                    className="btn-primary"
                    style={{ padding: '6px 18px', fontSize: '0.82rem' }}
                  >
                    <CheckCircle size={16} />
                    <span>Nộp Bài & Chấm Điểm 2a</span>
                  </button>
                )}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '14px' }}>
              {unit5Data.everydayEnglish5C.reassuranceMatching.map((item) => {
                const userChoice = reassuranceChoices[item.id];
                const isCorrect = userChoice === item.correct;

                return (
                  <div key={item.id} style={{
                    background: 'rgba(15, 23, 42, 0.7)',
                    padding: '16px 18px',
                    borderRadius: '10px',
                    border: reassuranceSubmitted
                      ? (isCorrect ? '1.5px solid #22c55e' : '1.5px solid #ef4444')
                      : (userChoice ? '1.5px solid #38bdf8' : '1px solid rgba(56, 189, 248, 0.2)')
                  }}>
                    <div style={{ fontSize: '0.94rem', fontWeight: 700, color: '#f8fafc', marginBottom: '8px' }}>
                      Rachel: <span style={{ color: '#38bdf8' }}>{item.worryStatement}</span>
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#94a3b8', marginBottom: '10px' }}>
                      👉 Chọn câu trấn an của Tina:
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {item.options.map((opt) => {
                        const isSelected = userChoice === opt;
                        let btnBg = 'rgba(30, 41, 59, 0.7)';
                        let btnBorder = 'rgba(56, 189, 248, 0.2)';
                        let btnColor = '#cbd5e1';

                        if (reassuranceSubmitted) {
                          if (opt === item.correct) {
                            btnBg = 'rgba(34, 197, 94, 0.2)';
                            btnBorder = '#22c55e';
                            btnColor = '#86efac';
                          } else if (isSelected && !isCorrect) {
                            btnBg = 'rgba(239, 68, 68, 0.2)';
                            btnBorder = '#ef4444';
                            btnColor = '#fca5a5';
                          }
                        } else if (isSelected) {
                          btnBg = '#0284c7';
                          btnBorder = '#38bdf8';
                          btnColor = '#ffffff';
                        }

                        return (
                          <button
                            key={opt}
                            disabled={reassuranceSubmitted}
                            onClick={() => {
                              sfx.playClick();
                              setReassuranceChoices(prev => ({ ...prev, [item.id]: opt }));
                            }}
                            style={{
                              background: btnBg,
                              border: `1px solid ${btnBorder}`,
                              color: btnColor,
                              padding: '6px 12px',
                              borderRadius: '6px',
                              fontSize: '0.82rem',
                              fontWeight: 600,
                              cursor: reassuranceSubmitted ? 'default' : 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px'
                            }}
                          >
                            <span>{opt}</span>
                            {reassuranceSubmitted && opt === item.correct && <Check size={14} color="#22c55e" />}
                            {reassuranceSubmitted && isSelected && !isCorrect && <X size={14} color="#ef4444" />}
                          </button>
                        );
                      })}
                    </div>

                    {reassuranceSubmitted && (
                      <div style={{
                        marginTop: '10px',
                        fontSize: '0.82rem',
                        color: isCorrect ? '#86efac' : '#fca5a5'
                      }}>
                        💡 <strong>Giải thích:</strong> {item.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section: Audio 05.16 - Offers & Suggestions at the florist shop (Rachel & Tina) */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <span className="badge-tag badge-b1">AUDIO 05.16: STUDENT'S BOOK P. 53 (TOÀN BỘ 9 CÂU)</span>
                <h3 style={{ fontSize: '1.25rem', color: '#f8fafc', margin: '4px 0 0 0' }}>
                  Phân Loại Lời Đề Nghị (Offer) vs Lời Gợi Ý (Suggestion)
                </h3>
                <p style={{ color: '#94a3b8', fontSize: '0.85rem', margin: '4px 0 0 0' }}>
                  Bấm chọn xem mỗi câu là <strong>Lời đề nghị giúp (Offer)</strong> hay <strong>Lời gợi ý hoạt động (Suggestion)</strong>.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                {audio16Submitted ? (
                  <button onClick={() => { setAudio16TypeAnswers({}); setAudio16Submitted(false); }} className="btn-secondary" style={{ padding: '6px 14px', fontSize: '0.82rem' }}>
                    <RotateCcw size={14} />
                    <span>Làm Lại</span>
                  </button>
                ) : (
                  <button onClick={() => { setAudio16Submitted(true); sfx.playCorrect(); }} className="btn-primary" style={{ padding: '6px 18px', fontSize: '0.82rem' }}>
                    <CheckCircle size={14} />
                    <span>Nộp Bài</span>
                  </button>
                )}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '14px' }}>
              {unit5Data.everydayEnglish5C.audio0516Phrases.map((phrase, idx) => {
                const userType = audio16TypeAnswers[phrase.id];
                const expectedType = phrase.type.includes('Offer') ? 'Offer' : 'Suggestion';
                const isCorrect = userType === expectedType;

                return (
                  <div key={phrase.id} style={{
                    background: 'rgba(15, 23, 42, 0.7)',
                    padding: '16px',
                    borderRadius: '10px',
                    border: audio16Submitted ? (isCorrect ? '1px solid #22c55e' : '1px solid #ef4444') : '1px solid rgba(56, 189, 248, 0.2)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <span style={{ fontSize: '0.8rem', color: '#38bdf8', fontWeight: 800 }}>CÂU {idx + 1}</span>
                      <button
                        onClick={() => handleSpeak(phrase.fullText)}
                        style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
                      >
                        <Volume2 size={16} />
                      </button>
                    </div>
                    <div style={{ fontSize: '0.94rem', fontWeight: 600, color: '#f8fafc', marginBottom: '10px' }}>
                      "{phrase.fullText}"
                    </div>

                    {/* Interactive Selection Buttons */}
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {['Offer', 'Suggestion'].map((type) => (
                        <button
                          key={type}
                          disabled={audio16Submitted}
                          onClick={() => {
                            sfx.playClick();
                            setAudio16TypeAnswers(prev => ({ ...prev, [phrase.id]: type }));
                          }}
                          style={{
                            background: audio16Submitted && type === expectedType ? '#22c55e' : userType === type ? '#0284c7' : 'rgba(30, 41, 59, 0.8)',
                            color: 'white',
                            border: '1px solid rgba(56, 189, 248, 0.25)',
                            padding: '6px 14px',
                            borderRadius: '6px',
                            fontSize: '0.82rem',
                            fontWeight: 700,
                            cursor: audio16Submitted ? 'default' : 'pointer'
                          }}
                        >
                          {type === 'Offer' ? 'Lời Đề Nghị (O)' : 'Lời Gợi Ý (S)'}
                        </button>
                      ))}
                    </div>

                    {audio16Submitted && (
                      <div style={{ marginTop: '8px', fontSize: '0.8rem', color: isCorrect ? '#86efac' : '#fca5a5' }}>
                        {isCorrect ? '✅ Chính xác!' : `❌ Đáp án đúng là: ${expectedType}.`}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section: Audio 05.15 Tina's tasks checklist WITH DEDICATED AUDIO PLAYER */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px' }}>
            <div style={{ marginBottom: '16px' }}>
              <span className="badge-tag badge-b1">BÀI NGHE TRỌNG TÂM: STUDENT'S BOOK P. 52 (MỤC 3)</span>
              <h3 style={{ fontSize: '1.35rem', color: '#f8fafc', margin: '4px 0 6px 0' }}>
                AUDIO 05.15: Những Việc Tina Sẽ Làm Trước Khi Về Nhà
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '0.88rem', margin: 0 }}>
                🎧 Bấm nút <strong>"Phát File Nghe (AUDIO 05.15)"</strong> bên dưới để nghe toàn bộ hội thoại giữa Rachel & Tina, sau đó tích chọn các công việc Tina sẽ làm!
              </p>
            </div>

            {/* Embedded Audio Player for Audio 05.15 */}
            <AudioTrackCard
              trackCode="AUDIO 05.15"
              bookRef="Student's Book p. 52 (Mục 3)"
              title="Hội Thoại 2: Tina Lên Danh Sách Công Việc Để Rachel Về Sớm"
              subtitle="Nghe kỹ từng câu Rachel dặn dò để biết việc nào Tina CẦN LÀM và việc nào KHÔNG ĐƯỢC CHẠM VÀO."
              dialogue={unit5Data.everydayEnglish5C.audio0515Dialogue}
            />

            {/* Checklist of Tasks */}
            <div style={{ marginTop: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '10px' }}>
                <h4 style={{ fontSize: '1.05rem', color: '#38bdf8', margin: 0, fontWeight: 700 }}>
                  📋 Tích chọn những việc Tina SẼ LÀM trước khi về (Tích vào ô để chọn):
                </h4>
                <button
                  onClick={() => {
                    sfx.playClick();
                    setTinaSubmitted(!tinaSubmitted);
                  }}
                  className="btn-primary"
                  style={{ padding: '6px 16px', fontSize: '0.84rem' }}
                >
                  <span>{tinaSubmitted ? 'Ẩn Kết Quả' : 'Kiểm Tra & Chấm Điểm Đáp Án'}</span>
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '12px' }}>
                {unit5Data.everydayEnglish5C.tinaTasksChecklist.map((task, idx) => {
                  const isChecked = Boolean(tinaChecks[idx]);
                  const isCorrect = task.willDo === isChecked;

                  return (
                    <div
                      key={idx}
                      onClick={() => {
                        if (!tinaSubmitted) {
                          sfx.playClick();
                          setTinaChecks(prev => ({ ...prev, [idx]: !prev[idx] }));
                        }
                      }}
                      style={{
                        background: isChecked ? 'rgba(2, 132, 199, 0.2)' : 'rgba(15, 23, 42, 0.6)',
                        padding: '14px 16px',
                        borderRadius: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: tinaSubmitted ? 'default' : 'pointer',
                        border: tinaSubmitted 
                          ? (isCorrect ? '1.5px solid #22c55e' : '1.5px solid #ef4444') 
                          : (isChecked ? '1.5px solid #38bdf8' : '1px solid rgba(56, 189, 248, 0.2)'),
                        transition: 'all 0.15s ease'
                      }}
                    >
                      <span style={{ fontSize: '0.92rem', color: '#f8fafc', fontWeight: 600 }}>
                        {idx + 1}. {task.task}
                      </span>
                      <span style={{
                        fontSize: '0.8rem',
                        fontWeight: 800,
                        color: isChecked ? '#38bdf8' : '#94a3b8',
                        background: isChecked ? 'rgba(56, 189, 248, 0.15)' : 'rgba(30, 41, 59, 0.6)',
                        padding: '4px 10px',
                        borderRadius: '6px'
                      }}>
                        {isChecked ? '☑️ SẼ LÀM' : '⬜ CHƯA CHỌN'}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Explanations drawer on submit */}
              {tinaSubmitted && (
                <div style={{
                  marginTop: '16px',
                  padding: '16px 20px',
                  borderRadius: '10px',
                  background: 'rgba(15, 23, 42, 0.85)',
                  border: '1px solid rgba(56, 189, 248, 0.25)'
                }}>
                  <div style={{ fontWeight: 800, color: '#38bdf8', marginBottom: '10px', fontSize: '0.94rem' }}>
                    💡 GIẢI THÍCH CHI TIẾT THEO HỘI THOẠI AUDIO 05.15:
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.86rem', color: '#cbd5e1' }}>
                    <div>✅ <strong>1. Finish off the flowers</strong>: Tina hỏi <em>"Shall I finish off those flowers?"</em> & Rachel đồng ý <em>"Yes, please. That would be great."</em> (Sẽ làm).</div>
                    <div>✅ <strong>2. Start the order for Mrs Thompson</strong>: Rachel yêu cầu <em>"You could start with that order for Mrs Thompson..."</em> (Sẽ làm).</div>
                    <div>❌ <strong>3. Start the order for the birthday party</strong>: Rachel dặn <em>"Maybe you shouldn't worry about that today. Leave that for tomorrow."</em> (Không làm).</div>
                    <div>✅ <strong>4. Put the alarm on</strong>: Rachel nhắc <em>"Don't forget to put the alarm on when you leave tonight."</em> (Sẽ làm).</div>
                    <div>✅ <strong>5. Take out the rubbish</strong>: Tina chủ động đề nghị <em>"Do you want me to take out the rubbish when I leave?"</em> & Rachel cảm ơn (Sẽ làm).</div>
                    <div>❌ <strong>6. Take the order for the wedding</strong>: Rachel bảo <em>"Don't worry about the wedding order at all. I'll take care of that tomorrow morning."</em> (Không làm).</div>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: LUYỆN NÓI & AI CHẤM PHÁT ÂM (WEB SPEECH RECOGNITION) */}
      {/* ========================================================================= */}
      {activeTab === 'speaking_all' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          
          <div className="glass-panel" style={{ padding: '26px', borderRadius: '14px' }}>
            <span className="badge-tag badge-b1">AI SPEAKING CHECKER</span>
            <h3 style={{ fontSize: '1.3rem', color: '#f8fafc', margin: '4px 0 8px 0' }}>
              Hội thoại Phỏng vấn Công việc & Nghĩa vụ Nơi Làm Việc (5A Speaking)
            </h3>
            <p style={{ color: '#94a3b8', fontSize: '0.88rem', marginBottom: '20px' }}>
              Đóng vai ứng viên (Candidate). Bấm <strong>"Nói câu này (Bật Mic)"</strong>, đọc to câu thoại. AI sẽ nhận diện giọng nói và chấm điểm độ chính xác.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {(unit5Data.speaking?.dialogueRoleplay?.lines || []).map((line, idx) => {
                const isUser = line.speaker === 'B';
                return (
                  <div key={idx} style={{
                    background: isUser ? 'rgba(2, 132, 199, 0.1)' : 'rgba(15, 23, 42, 0.7)',
                    border: isUser ? '1px solid #38bdf8' : '1px solid var(--border-subtle)',
                    borderRadius: '12px',
                    padding: '16px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ fontSize: '0.78rem', fontWeight: 800, color: isUser ? '#38bdf8' : '#c084fc', textTransform: 'uppercase' }}>
                        {isUser ? '👤 BẠN (CANDIDATE)' : '🎙️ NGƯỜI PHỎNG VẤN (INTERVIEWER)'}
                      </span>
                      <button
                        onClick={() => handleSpeak(line.text)}
                        style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem' }}
                      >
                        <Volume2 size={16} />
                        <span>Nghe mẫu</span>
                      </button>
                    </div>

                    <div style={{ fontSize: '1.05rem', color: '#f8fafc', fontWeight: 600, marginBottom: '8px' }}>
                      "{line.text}"
                    </div>

                    {isUser && (
                      <div>
                        <button
                          onClick={() => {
                            if (isRecording) {
                              aiService.stopListening();
                              setIsRecording(false);
                            } else {
                              setIsRecording(true);
                              setSpokenTranscript('');
                              setSpeakingResult(null);
                              aiService.startListening(
                                (res) => {
                                  setSpokenTranscript(res.text);
                                  if (res.isFinal) {
                                    setIsRecording(false);
                                    const evalRes = aiService.evaluateSpeechAccuracy(res.text, line.text, line.targetMustCan);
                                    setSpeakingResult(evalRes);
                                  }
                                },
                                (err) => { setIsRecording(false); alert('Lỗi mic: ' + err); },
                                () => setIsRecording(false)
                              );
                            }
                          }}
                          style={{
                            background: isRecording ? '#ef4444' : '#0284c7',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            padding: '8px 16px',
                            fontSize: '0.84rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px'
                          }}
                        >
                          {isRecording ? <MicOff size={16} /> : <Mic size={16} />}
                          <span>{isRecording ? 'Dừng ghi âm' : 'Nói câu này (Bật Mic)'}</span>
                        </button>

                        {spokenTranscript && (
                          <div style={{ marginTop: '8px', fontSize: '0.86rem', color: '#cbd5e1' }}>
                            🗣️ AI nhận diện: "{spokenTranscript}"
                          </div>
                        )}

                        {speakingResult && (
                          <div style={{ marginTop: '8px', padding: '10px', borderRadius: '6px', background: 'rgba(34, 197, 94, 0.1)', border: '1px solid #22c55e', fontSize: '0.84rem', color: '#86efac' }}>
                            Độ chuẩn xác: <strong>{speakingResult.score}%</strong>. {speakingResult.assessment} ({speakingResult.modalComment})
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 5: TOÀN BỘ BÀI ĐỌC HIỂU (THE COOLEST JOBS & WHERE TO NOW? WORKBOOK P. 32) */}
      {/* ========================================================================= */}
      {activeTab === 'reading_all' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          
          {/* Part 1: The Coolest Jobs - Interactive Experience Matching (SB p. 48) */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <span className="badge-tag badge-b1">BÀI TẬP 5A 2D (STUDENT'S BOOK P. 48)</span>
                <h3 style={{ fontSize: '1.25rem', color: '#f8fafc', margin: '4px 0 0 0' }}>
                  Ghép Kinh Nghiệm Cũ Phù Hợp Với 4 Nghề Độc Lạ (Bấm chọn nghề)
                </h3>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                {expSubmitted ? (
                  <button onClick={() => { setExpChoices({}); setExpSubmitted(false); }} className="btn-secondary" style={{ padding: '6px 14px', fontSize: '0.82rem' }}>
                    <RotateCcw size={14} />
                    <span>Làm Lại</span>
                  </button>
                ) : (
                  <button onClick={() => { setExpSubmitted(true); sfx.playCorrect(); }} className="btn-primary" style={{ padding: '6px 18px', fontSize: '0.82rem' }}>
                    <CheckCircle size={14} />
                    <span>Nộp Bài</span>
                  </button>
                )}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
              {unit5Data.coolestJobsExercises.matchExperience.map((item, idx) => {
                const userChoice = expChoices[item.id];
                const isCorrect = userChoice === item.correct;

                return (
                  <div key={item.id} style={{
                    background: 'rgba(15, 23, 42, 0.7)',
                    padding: '16px',
                    borderRadius: '10px',
                    border: expSubmitted ? (isCorrect ? '1px solid #22c55e' : '1px solid #ef4444') : '1px solid rgba(56, 189, 248, 0.2)'
                  }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f8fafc', marginBottom: '10px' }}>
                      {idx + 1}. {item.profile}
                    </div>

                    {/* Interactive Selection Buttons */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '8px' }}>
                      {item.options.map((opt) => (
                        <button
                          key={opt}
                          disabled={expSubmitted}
                          onClick={() => {
                            sfx.playClick();
                            setExpChoices(prev => ({ ...prev, [item.id]: opt }));
                          }}
                          style={{
                            background: expSubmitted && opt === item.correct ? '#22c55e' : userChoice === opt ? '#0284c7' : 'rgba(30, 41, 59, 0.8)',
                            color: 'white',
                            border: '1px solid rgba(56, 189, 248, 0.25)',
                            padding: '6px 12px',
                            borderRadius: '6px',
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            cursor: expSubmitted ? 'default' : 'pointer'
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>

                    {expSubmitted && (
                      <div style={{ fontSize: '0.8rem', color: isCorrect ? '#86efac' : '#fca5a5' }}>
                        💡 {item.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Part 2: Workbook p. 32 "Where to now?" Full Reading & Interactive Questions */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '14px' }}>
            <span className="badge-tag badge-b1">BÀI ĐỌC EXTENSION: WORKBOOK P. 32</span>
            <h3 style={{ fontSize: '1.35rem', color: '#f8fafc', margin: '4px 0 12px 0' }}>
              Where to now? - Experiences of Young Professionals (Malcolm, Cara, Freya, James)
            </h3>

            {/* Profiles */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px', marginBottom: '24px' }}>
              {unit5Data.workbookUnit5.whereToNowProfiles.map((p, idx) => (
                <div key={idx} style={{
                  background: 'rgba(15, 23, 42, 0.7)',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  border: '1px solid rgba(56, 189, 248, 0.2)'
                }}>
                  <div style={{ height: '140px', overflow: 'hidden' }}>
                    <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ padding: '14px' }}>
                    <div style={{ fontWeight: 800, color: '#38bdf8', fontSize: '1rem', marginBottom: '2px' }}>{p.name}</div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginBottom: '8px' }}>{p.job}</div>
                    <div style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: 1.55 }}>
                      "{p.quote}"
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 1c Interactive Comprehension Questions */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
              <h4 style={{ fontSize: '1.1rem', color: '#f8fafc', margin: 0 }}>
                Câu hỏi đọc hiểu Workbook p. 32 (Ex 1c - Bấm chọn người phù hợp)
              </h4>
              <div style={{ display: 'flex', gap: '8px' }}>
                {wbReadingSubmitted ? (
                  <button onClick={() => { setWbReadingChoices({}); setWbReadingSubmitted(false); }} className="btn-secondary" style={{ padding: '6px 14px', fontSize: '0.8rem' }}>
                    <RotateCcw size={14} />
                    <span>Làm Lại</span>
                  </button>
                ) : (
                  <button onClick={() => { setWbReadingSubmitted(true); sfx.playCorrect(); }} className="btn-primary" style={{ padding: '6px 18px', fontSize: '0.8rem' }}>
                    <CheckCircle size={14} />
                    <span>Nộp Bài</span>
                  </button>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {unit5Data.workbookUnit5.comprehension1c.map((item) => {
                const userChoice = wbReadingChoices[item.id];
                const isCorrect = userChoice === item.correct;

                return (
                  <div key={item.id} style={{
                    background: 'rgba(15, 23, 42, 0.6)',
                    padding: '14px 16px',
                    borderRadius: '8px',
                    border: wbReadingSubmitted ? (isCorrect ? '1px solid #22c55e' : '1px solid #ef4444') : '1px solid var(--border-subtle)'
                  }}>
                    <div style={{ fontSize: '0.92rem', color: '#f8fafc', fontWeight: 600, marginBottom: '8px' }}>
                      {item.q}
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {item.options.map((opt) => (
                        <button
                          key={opt}
                          disabled={wbReadingSubmitted}
                          onClick={() => {
                            sfx.playClick();
                            setWbReadingChoices(prev => ({ ...prev, [item.id]: opt }));
                          }}
                          style={{
                            background: wbReadingSubmitted && opt === item.correct ? '#22c55e' : userChoice === opt ? '#0284c7' : 'rgba(30, 41, 59, 0.8)',
                            color: 'white',
                            border: '1px solid rgba(56, 189, 248, 0.25)',
                            padding: '6px 14px',
                            borderRadius: '6px',
                            fontSize: '0.84rem',
                            fontWeight: 600,
                            cursor: wbReadingSubmitted ? 'default' : 'pointer'
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>

                    {wbReadingSubmitted && (
                      <div style={{ marginTop: '8px', fontSize: '0.82rem', color: isCorrect ? '#86efac' : '#fca5a5' }}>
                        💡 {item.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 6: VIẾT THƯ XIN VIỆC & AI GRADER (STUDENT'S BOOK P. 54-55) */}
      {/* ========================================================================= */}
      {activeTab === 'writing_all' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          
          {/* Part 1: Interactive True / False for Penny's letter */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <span className="badge-tag badge-b1">BÀI TẬP 5D 2 (STUDENT'S BOOK P. 54)</span>
                <h3 style={{ fontSize: '1.25rem', color: '#f8fafc', margin: '4px 0 0 0' }}>
                  Đọc Thư Penny Longwell: Bấm chọn Đúng (TRUE) hay Sai (FALSE)
                </h3>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                {tfSubmitted ? (
                  <button onClick={() => { setTfChoices({}); setTfSubmitted(false); }} className="btn-secondary" style={{ padding: '6px 14px', fontSize: '0.82rem' }}>
                    <RotateCcw size={14} />
                    <span>Làm Lại</span>
                  </button>
                ) : (
                  <button onClick={() => { setTfSubmitted(true); sfx.playCorrect(); }} className="btn-primary" style={{ padding: '6px 18px', fontSize: '0.82rem' }}>
                    <CheckCircle size={14} />
                    <span>Nộp Bài</span>
                  </button>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {unit5Data.writing5D.pennyEmailTrueFalse.map((item) => {
                const userChoice = tfChoices[item.id];
                const isCorrect = userChoice === item.answer;

                return (
                  <div key={item.id} style={{
                    background: 'rgba(15, 23, 42, 0.6)',
                    padding: '14px 16px',
                    borderRadius: '8px',
                    border: tfSubmitted ? (isCorrect ? '1px solid #22c55e' : '1px solid #ef4444') : '1px solid var(--border-subtle)'
                  }}>
                    <div style={{ fontSize: '0.9rem', color: '#f8fafc', marginBottom: '8px' }}>{item.statement}</div>
                    
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {[true, false].map((val) => (
                        <button
                          key={val.toString()}
                          disabled={tfSubmitted}
                          onClick={() => {
                            sfx.playClick();
                            setTfChoices(prev => ({ ...prev, [item.id]: val }));
                          }}
                          style={{
                            background: tfSubmitted && val === item.answer ? '#22c55e' : userChoice === val ? '#0284c7' : 'rgba(30, 41, 59, 0.8)',
                            color: 'white',
                            border: '1px solid rgba(56, 189, 248, 0.25)',
                            padding: '6px 14px',
                            borderRadius: '6px',
                            fontSize: '0.82rem',
                            fontWeight: 700,
                            cursor: tfSubmitted ? 'default' : 'pointer'
                          }}
                        >
                          {val ? 'TRUE' : 'FALSE'}
                        </button>
                      ))}
                    </div>

                    {tfSubmitted && (
                      <div style={{ marginTop: '8px', fontSize: '0.82rem', color: isCorrect ? '#86efac' : '#fca5a5' }}>
                        💡 {item.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Part 2: Interactive Missing Prepositions in job applications */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <span className="badge-tag badge-b1">BÀI TẬP 5D 3C: ĐIỀN GIỚI TỪ TRONG THƯ XIN VIỆC</span>
                <h3 style={{ fontSize: '1.25rem', color: '#f8fafc', margin: '4px 0 0 0' }}>
                  Bấm chọn giới từ còn thiếu cho từng câu
                </h3>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                {prepSubmitted ? (
                  <button onClick={() => { setPrepChoices({}); setPrepSubmitted(false); }} className="btn-secondary" style={{ padding: '6px 14px', fontSize: '0.82rem' }}>
                    <RotateCcw size={14} />
                    <span>Làm Lại</span>
                  </button>
                ) : (
                  <button onClick={() => { setPrepSubmitted(true); sfx.playCorrect(); }} className="btn-primary" style={{ padding: '6px 18px', fontSize: '0.82rem' }}>
                    <CheckCircle size={14} />
                    <span>Nộp Bài</span>
                  </button>
                )}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
              {unit5Data.writing5D.prepositionsExercise.map((p) => {
                const userChoice = prepChoices[p.id];
                const isCorrect = userChoice === p.correct;

                return (
                  <div key={p.id} style={{
                    background: 'rgba(15, 23, 42, 0.6)',
                    padding: '14px',
                    borderRadius: '8px',
                    border: prepSubmitted ? (isCorrect ? '1px solid #22c55e' : '1px solid #ef4444') : '1px solid var(--border-subtle)'
                  }}>
                    <div style={{ fontSize: '0.88rem', color: '#f8fafc', marginBottom: '8px' }}>{p.sentence}</div>
                    
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {p.options.map((opt) => (
                        <button
                          key={opt}
                          disabled={prepSubmitted}
                          onClick={() => {
                            sfx.playClick();
                            setPrepChoices(prev => ({ ...prev, [p.id]: opt }));
                          }}
                          style={{
                            background: prepSubmitted && opt === p.correct ? '#22c55e' : userChoice === opt ? '#0284c7' : 'rgba(30, 41, 59, 0.8)',
                            color: 'white',
                            border: '1px solid rgba(56, 189, 248, 0.25)',
                            padding: '6px 12px',
                            borderRadius: '6px',
                            fontSize: '0.82rem',
                            fontWeight: 600,
                            cursor: prepSubmitted ? 'default' : 'pointer'
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>

                    {prepSubmitted && (
                      <div style={{ marginTop: '8px', fontSize: '0.8rem', color: isCorrect ? '#86efac' : '#fca5a5' }}>
                        💡 {p.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Part 3: Live Writing Editor with AI Grader */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '14px' }}>
            <span className="badge-tag badge-b1">VIẾT THƯ ỨNG TUYỂN & GỬI AI BACKEND CHẤM</span>
            <h3 style={{ fontSize: '1.35rem', color: '#f8fafc', margin: '4px 0 12px 0' }}>
              Soạn thảo thư ứng tuyển vào: {selectedAd.position} ({selectedAd.title})
            </h3>

            <textarea
              rows={10}
              value={studentApplicationText}
              onChange={(e) => setStudentApplicationText(e.target.value)}
              style={{
                width: '100%',
                background: 'rgba(15, 23, 42, 0.85)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '8px',
                padding: '14px',
                color: '#f8fafc',
                fontSize: '0.92rem',
                lineHeight: 1.6,
                outline: 'none',
                fontFamily: 'inherit',
                marginBottom: '12px'
              }}
            />

            <button
              disabled={isEvaluatingWriting}
              onClick={handleEvaluateWriting}
              className="btn-primary"
              style={{ padding: '10px 22px', fontSize: '0.92rem' }}
            >
              <Award size={18} />
              <span>{isEvaluatingWriting ? 'AI Đang Chấm...' : 'Gửi AI Backend Chấm Điểm (CEFR B1)'}</span>
            </button>

            {writingEvaluation && (
              <div style={{ marginTop: '16px', padding: '18px', borderRadius: '10px', background: 'rgba(15, 23, 42, 0.9)', border: '1px solid #38bdf8' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#38bdf8', marginBottom: '6px' }}>
                  Điểm tổng: {writingEvaluation.score}/100 (CEFR {writingEvaluation.cefrLevel})
                </div>
                <div style={{ fontSize: '0.88rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                  {writingEvaluation.summary}
                </div>
              </div>
            )}
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 7: WORDPOWER (JOB VS WORK) & WORKBOOK P. 33 VOCABULARY CORRECTION */}
      {/* ========================================================================= */}
      {activeTab === 'wordpower_all' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          
          {/* Part 1: Wordpower - job vs work (Workbook p. 33 - Toàn bộ 9 câu tương tác) */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <span className="badge-tag badge-b1">WORDPOWER (WORKBOOK P. 33 - TOÀN BỘ 9 CÂU)</span>
                <h3 style={{ fontSize: '1.25rem', color: '#f8fafc', margin: '4px 0 0 0' }}>
                  Phân Biệt "Job" vs "Work" (Bấm chọn từ đúng cho từng câu)
                </h3>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                {wpSubmitted ? (
                  <button onClick={() => { setWpChoices({}); setWpSubmitted(false); }} className="btn-secondary" style={{ padding: '6px 14px', fontSize: '0.82rem' }}>
                    <RotateCcw size={14} />
                    <span>Làm Lại</span>
                  </button>
                ) : (
                  <button onClick={() => { setWpSubmitted(true); sfx.playCorrect(); }} className="btn-primary" style={{ padding: '6px 18px', fontSize: '0.82rem' }}>
                    <CheckCircle size={14} />
                    <span>Nộp Bài</span>
                  </button>
                )}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '12px' }}>
              {unit5Data.workbookUnit5.wordpowerJobWork.map((item, idx) => {
                const userChoice = wpChoices[item.id];
                const isCorrect = userChoice === item.correct;

                return (
                  <div key={item.id} style={{
                    background: 'rgba(15, 23, 42, 0.7)',
                    padding: '14px',
                    borderRadius: '10px',
                    border: wpSubmitted ? (isCorrect ? '1px solid #22c55e' : '1px solid #ef4444') : '1px solid rgba(56, 189, 248, 0.2)'
                  }}>
                    <div style={{ fontSize: '0.9rem', color: '#f8fafc', fontWeight: 600, marginBottom: '8px' }}>
                      {idx + 1}. {item.sentence}
                    </div>

                    <div style={{ display: 'flex', gap: '8px' }}>
                      {item.options.map((opt) => (
                        <button
                          key={opt}
                          disabled={wpSubmitted}
                          onClick={() => {
                            sfx.playClick();
                            setWpChoices(prev => ({ ...prev, [item.id]: opt }));
                          }}
                          style={{
                            background: wpSubmitted && opt === item.correct ? '#22c55e' : userChoice === opt ? '#0284c7' : 'rgba(30, 41, 59, 0.8)',
                            color: 'white',
                            border: '1px solid rgba(56, 189, 248, 0.25)',
                            padding: '6px 14px',
                            borderRadius: '6px',
                            fontSize: '0.84rem',
                            fontWeight: 700,
                            cursor: wpSubmitted ? 'default' : 'pointer'
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>

                    {wpSubmitted && (
                      <div style={{ marginTop: '8px', fontSize: '0.82rem', color: isCorrect ? '#86efac' : '#fca5a5' }}>
                        💡 {item.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Part 2: Vocabulary & Spelling Correction (Workbook p. 33 - Toàn bộ 6 câu tương tác) */}
          <div className="glass-panel" style={{ padding: '24px', borderRadius: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <span className="badge-tag badge-b1">SỬA LỖI CHÍNH TẢ & TỪ VỰNG (WORKBOOK P. 33)</span>
                <h3 style={{ fontSize: '1.25rem', color: '#f8fafc', margin: '4px 0 0 0' }}>
                  Chọn từ viết đúng chính tả cho từng nghề nghiệp
                </h3>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                {vcSubmitted ? (
                  <button onClick={() => { setVcChoices({}); setVcSubmitted(false); }} className="btn-secondary" style={{ padding: '6px 14px', fontSize: '0.82rem' }}>
                    <RotateCcw size={14} />
                    <span>Làm Lại</span>
                  </button>
                ) : (
                  <button onClick={() => { setVcSubmitted(true); sfx.playCorrect(); }} className="btn-primary" style={{ padding: '6px 18px', fontSize: '0.82rem' }}>
                    <CheckCircle size={14} />
                    <span>Nộp Bài</span>
                  </button>
                )}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
              {unit5Data.workbookUnit5.vocabularyCorrections.map((item, idx) => {
                const userChoice = vcChoices[item.id];
                const isCorrect = userChoice === item.correctChoice;

                return (
                  <div key={item.id} style={{
                    background: 'rgba(15, 23, 42, 0.7)',
                    padding: '16px',
                    borderRadius: '10px',
                    border: vcSubmitted ? (isCorrect ? '1px solid #22c55e' : '1px solid #ef4444') : '1px solid rgba(168, 85, 247, 0.25)'
                  }}>
                    <div style={{ fontSize: '0.8rem', color: '#c084fc', fontWeight: 800, marginBottom: '4px' }}>CÂU {idx + 1}</div>
                    <div style={{ fontSize: '0.9rem', color: '#f8fafc', marginBottom: '8px' }}>
                      "{item.incorrect}"
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '8px' }}>
                      {item.options.map((opt) => (
                        <button
                          key={opt}
                          disabled={vcSubmitted}
                          onClick={() => {
                            sfx.playClick();
                            setVcChoices(prev => ({ ...prev, [item.id]: opt }));
                          }}
                          style={{
                            background: vcSubmitted && opt === item.correctChoice ? '#22c55e' : userChoice === opt ? '#0284c7' : 'rgba(30, 41, 59, 0.8)',
                            color: 'white',
                            border: '1px solid rgba(56, 189, 248, 0.25)',
                            padding: '6px 12px',
                            borderRadius: '6px',
                            fontSize: '0.82rem',
                            fontWeight: 700,
                            cursor: vcSubmitted ? 'default' : 'pointer'
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>

                    {vcSubmitted && (
                      <div style={{ fontSize: '0.82rem', color: isCorrect ? '#86efac' : '#fca5a5' }}>
                        💡 {item.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* FLOATING IN-LESSON AI TUTOR MODAL */}
      <AiTutorModal currentTab={activeTab} />

    </div>
  );
}
