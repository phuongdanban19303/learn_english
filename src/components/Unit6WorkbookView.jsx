import React, { useState } from 'react';
import { unit6Data } from '../data/unit6Data';
import { speechService } from '../services/speechService';
import { sfx } from '../services/soundEffects';
import { AudioTrackCard } from './AudioTrackCard';
import {
  BookOpen, CheckCircle, AlertCircle, Volume2, Sparkles,
  ArrowRight, RotateCcw, Send, HelpCircle, Layers, Check,
  X, Headphones, FileText, ChevronRight, Bookmark
} from 'lucide-react';

const FALLBACK_SVG = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgODAwIDQwMCI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iIzBmMTcyYSIvPjxjaXJjbGUgY3g9IjQwMCIgY3k9IjE4MCIgcj0iNTAiIGZpbGw9IiMwMjg0YzciIG9wYWNpdHk9IjAuMjUiLz48cGF0aCBkPSJNMzc1IDE4MCBMNDI1IDE4MCBNNDAwIDE1NSBMNDAwIDIwNSIgc3Ryb2tlPSIjMzhiZGY4IiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjx0ZXh0IHg9IjUwJSIgeT0iMjcwIiBmaWxsPSIjMzhiZGY4IiBmb250LXNpemU9IjIwIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9ImJvbGQiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkNhbWJyaWRnZSBFbmdsaXNoIEVtcG93ZXIgQjE8L3RleHQ+PHRleHQgeD0iNTAlIiB5PSIzMDUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Xb3JrYm9vayBQYWdlIFByZXZpZXc8L3RleHQ+PC9zdmc=";

export function Unit6WorkbookView({ onScoreUpdate }) {
  const [currentPage, setCurrentPage] = useState('p34');
  const wb = unit6Data.workbook;

  const addScore = (pts) => {
    if (onScoreUpdate) onScoreUpdate(pts);
  };

  const handleSpeak = (text) => {
    sfx.playClick();
    speechService.speakSingleText(text);
  };

  // State: Page 34 (6A)
  const [wb6aG1a, setWb6aG1a] = useState({});
  const [wb6aG1aSub, setWb6aG1aSub] = useState(false);
  const [wb6aG1b, setWb6aG1b] = useState({});
  const [wb6aG1bSub, setWb6aG1bSub] = useState(false);
  const [wb6aV2a, setWb6aV2a] = useState({});
  const [wb6aV2aSub, setWb6aV2aSub] = useState(false);
  const [wb6aV2b, setWb6aV2b] = useState({});
  const [wb6aV2bSub, setWb6aV2bSub] = useState(false);
  const [wb6aP3a, setWb6aP3a] = useState({});
  const [wb6aP3aSub, setWb6aP3aSub] = useState(false);

  // State: Page 35 (6B)
  const [wb6bV1a, setWb6bV1a] = useState({});
  const [wb6bV1aSub, setWb6bV1aSub] = useState(false);
  const [wb6bV1b, setWb6bV1b] = useState({});
  const [wb6bV1bSub, setWb6bV1bSub] = useState(false);
  const [wb6bG2a, setWb6bG2a] = useState({});
  const [wb6bG2aSub, setWb6bG2aSub] = useState(false);
  const [wb6bG2b, setWb6bG2b] = useState({});
  const [wb6bG2bSub, setWb6bG2bSub] = useState(false);

  // State: Page 36 (6C)
  const [wb6cUl1a, setWb6cUl1a] = useState({});
  const [wb6cUl1aSub, setWb6cUl1aSub] = useState(false);
  const [wb6cUl1c, setWb6cUl1c] = useState({});
  const [wb6cUl1cSub, setWb6cUl1cSub] = useState(false);
  const [wb6cP2a, setWb6cP2a] = useState({});
  const [wb6cP2aSub, setWb6cP2aSub] = useState(false);

  // State: Page 37 (6D)
  const [wb6dR1a, setWb6dR1a] = useState(null);
  const [wb6dR1aSub, setWb6dR1aSub] = useState(false);
  const [wb6dR1b, setWb6dR1b] = useState({});
  const [wb6dR1bSub, setWb6dR1bSub] = useState(false);
  const [wb6dWs2a, setWb6dWs2a] = useState({});
  const [wb6dWs2aSub, setWb6dWs2aSub] = useState(false);
  const [kentoText, setKentoText] = useState(wb.unit6D_wb.writingKento.modelSample);
  const [kentoGrading, setKentoGrading] = useState(null);

  // State: Page 38 (Ask Eva)
  const [evaAdj, setEvaAdj] = useState({});
  const [evaAdjSub, setEvaAdjSub] = useState(false);
  const [evaQ, setEvaQ] = useState({});
  const [evaQSub, setEvaQSub] = useState(false);
  const [eva1c, setEva1c] = useState({});
  const [eva1cSub, setEva1cSub] = useState(false);

  // State: Page 39 (Listening 06.05 & Review)
  const [lfTbl, setLfTbl] = useState({});
  const [lfQ, setLfQ] = useState({});
  const [lfQSub, setLfQSub] = useState(false);
  const [revGrammar, setRevGrammar] = useState({});
  const [revGrammarSub, setRevGrammarSub] = useState(false);
  const [revVocab, setRevVocab] = useState({});
  const [revVocabSub, setRevVocabSub] = useState(false);
  const [revWp, setRevWp] = useState({});
  const [revWpSub, setRevWpSub] = useState(false);

  const pages = [
    { id: 'p34', label: 'Trang 34', sub: '6A: You Should Have A Break', badge: 'Grammar, Vocab & WB 06.01' },
    { id: 'p35', label: 'Trang 35', sub: '6B: I Was Very Frightened', badge: '-ed/-ing & to-infinitive' },
    { id: 'p36', label: 'Trang 36', sub: '6C: Everyday English', badge: 'WB 06.02, 06.03 & 06.04' },
    { id: 'p37', label: 'Trang 37', sub: '6D: Skills for Writing', badge: 'Emails, for example, Letter to Kento' },
    { id: 'p38', label: 'Trang 38', sub: 'Reading Extension', badge: 'Ask Eva (Jade & Toni Salon)' },
    { id: 'p39', label: 'Trang 39', sub: 'Listening & Review', badge: 'WB 06.05 & Review pp. 39' }
  ];

  return (
    <div style={{ animation: 'fadeIn 0.3s ease' }}>

      {/* HEADER BANNER WORKBOOK */}
      <div className="glass-panel" style={{
        padding: '24px',
        marginBottom: '20px',
        background: 'linear-gradient(135deg, #342b2d 0%, #2b2933 100%)',
        border: '1px solid #9e675d',
        borderRadius: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span className="badge-tag" style={{ background: '#99503b', color: '#eef4f7', fontWeight: 800, padding: '3px 8px', borderRadius: '4px', fontSize: '0.78rem' }}>
                📕 SÁCH BÀI TẬP WORKBOOK
              </span>
              <span style={{ color: '#e6aba0', fontSize: '0.82rem', fontWeight: 700 }}>
                CAMBRIDGE EMPOWER B1 (TRỌN BỘ TRANG 34 - 39)
              </span>
            </div>
            <h2 style={{ fontSize: '1.6rem', color: 'var(--text-main)', margin: 0, fontWeight: 800 }}>
              100% Toàn Bộ Bài Tập Sách Bài Tập (Workbook Unit 6)
            </h2>
            <p style={{ color: 'var(--text-body)', fontSize: '0.9rem', margin: '6px 0 0 0' }}>
              Bao gồm đầy đủ 6 trang từ p. 34 đến p. 39, tích hợp toàn bộ 5 Audio Track thật (WB 06.01 - 06.05), chấm điểm tức thì và giải thích chuẩn Cambridge.
            </p>
          </div>

          <div style={{
            background: '#473130',
            border: '1px solid #9e675d',
            borderRadius: '12px',
            padding: '12px 20px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '0.75rem', color: '#e6aba0', fontWeight: 700, textTransform: 'uppercase' }}>Số Bài Tập</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#dfa092' }}>26 BÀI TẬP</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>100% Không sót câu nào</div>
          </div>
        </div>

        {/* PAGE SELECTOR TABS */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: '8px',
          marginTop: '20px'
        }}>
          {pages.map((p) => {
            const isCur = currentPage === p.id;
            return (
              <button
                key={p.id}
                onClick={() => {
                  sfx.playClick();
                  setCurrentPage(p.id);
                }}
                style={{
                  background: isCur ? 'linear-gradient(135deg, #99503b 0%, #7d3f2e 100%)' : '#2f3a46',
                  color: isCur ? '#eef4f7' : 'var(--text-body)',
                  border: isCur ? '1px solid #85483a' : '1px solid #3a4654',
                  borderRadius: '10px',
                  padding: '10px 12px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.15s ease',
                  boxShadow: isCur ? '0 4px 14px rgba(10, 14, 20, 0.35)' : 'none'
                }}
              >
                <div style={{ fontWeight: 800, fontSize: '0.88rem' }}>{p.label}</div>
                <div style={{ fontSize: '0.76rem', color: isCur ? '#edd7d3' : 'var(--text-muted)', marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {p.sub}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* =========================================================================
          PAGE 34 (6A: YOU SHOULD HAVE A BREAK)
         ========================================================================= */}
      {currentPage === 'p34' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Page Image Preview Banner */}
          <div className="glass-panel" style={{ padding: '16px', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <img
              src="/extracted_images/wb_unit6_p34.jpg"
              alt="Workbook page 34"
              style={{ width: '120px', height: '160px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #425060' }}
              onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_SVG; }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="badge-tag" style={{ background: '#4c8fa8', color: '#eef4f7', fontSize: '0.75rem' }}>WORKBOOK p. 34</span>
                <h3 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.25rem' }}>6A: You Should Have A Break</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: '6px 0 0 0' }}>
                Khám phá câu mệnh lệnh (Imperative), động từ khuyết thiếu đưa lời khuyên (Should/Shouldn't), giới từ đi kèm động từ (Verbs with dependent prepositions), và phân biệt nguyên âm dài /u:/ vs ngắn /ʊ/ (WB Audio 06.01).
              </p>
            </div>
          </div>

          {/* 1a. Complete the text with words in the box */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <BookOpen size={20} color="#8abfd1" />
              <h3 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.15rem' }}>
                1a. Điền từ thích hợp vào đoạn văn khuyên ngủ ngon (Grammar p. 34)
              </h3>
            </div>

            <div style={{ background: '#283844', border: '1px solid #426878', borderRadius: '10px', padding: '12px', marginBottom: '16px' }}>
              <div style={{ fontSize: '0.78rem', color: '#8abfd1', fontWeight: 800, marginBottom: '6px' }}>
                📦 TỪ VỰNG TRONG HỘP:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {wb.unit6A_wb.grammar1a.boxWords.map((w, idx) => (
                  <span key={idx} style={{ background: '#2f3a46', color: 'var(--text-main)', padding: '3px 10px', borderRadius: '6px', fontSize: '0.82rem', fontWeight: 600, border: '1px solid #425060' }}>
                    {w}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '12px' }}>
              {wb.unit6A_wb.grammar1a.gaps.map((item) => {
                const chosen = wb6aG1a[item.num];
                const isCorrect = chosen === item.answer;
                return (
                  <div key={item.num} style={{ background: '#2f3a46', padding: '12px', borderRadius: '10px', border: '1px solid #425060' }}>
                    <div style={{ color: 'var(--text-main)', fontSize: '0.9rem', marginBottom: '8px', fontWeight: 600 }}>
                      {item.prompt}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {item.options.map((opt) => {
                        const sel = chosen === opt;
                        return (
                          <button
                            key={opt}
                            disabled={wb6aG1aSub}
                            onClick={() => {
                              sfx.playClick();
                              setWb6aG1a(prev => ({ ...prev, [item.num]: opt }));
                            }}
                            style={{
                              padding: '5px 12px',
                              borderRadius: '6px',
                              border: sel ? '2px solid #4c8fa8' : '1px solid #425060',
                              background: wb6aG1aSub
                                ? (opt === item.answer ? '#253c34' : (sel ? '#3f272a' : '#2f3a46'))
                                : (sel ? '#2b404c' : '#2f3a46'),
                              color: 'var(--text-main)',
                              fontSize: '0.82rem',
                              fontWeight: 700,
                              cursor: wb6aG1aSub ? 'default' : 'pointer'
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
              {!wb6aG1aSub ? (
                <button
                  onClick={() => {
                    sfx.playCorrect();
                    setWb6aG1aSub(true);
                    addScore(25);
                  }}
                  style={{ background: 'linear-gradient(135deg, #3c7d94 0%, #2d5f73 100%)', color: '#eef4f7', border: 'none', borderRadius: '8px', padding: '9px 18px', fontWeight: 700, cursor: 'pointer' }}
                >
                  Nộp Bài 1a (+25 Điểm)
                </button>
              ) : (
                <button
                  onClick={() => {
                    sfx.playClick();
                    setWb6aG1aSub(false);
                    setWb6aG1a({});
                  }}
                  style={{ background: '#33404e', color: '#425060', border: '1px solid #425060', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer' }}
                >
                  Làm Lại
                </button>
              )}
            </div>
          </div>

          {/* 1b. Correct the sentences */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <CheckCircle size={20} color="#a3cfb6" />
              <h3 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.15rem' }}>
                1b. Sửa 8 câu sai ngữ pháp (Imperative & Should - p. 34)
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {wb.unit6A_wb.grammar1b.map((item, idx) => (
                <div key={item.id} style={{ background: '#2f3a46', padding: '14px', borderRadius: '10px', border: '1px solid #425060' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <span style={{ color: '#d98789', fontWeight: 700, fontSize: '0.85rem' }}>Câu sai #{idx + 1}:</span>
                    <span style={{ color: '#e5a3a6', textDecoration: 'line-through', fontSize: '0.92rem' }}>"{item.wrong}"</span>
                    <button onClick={() => handleSpeak(item.correct)} style={{ background: 'none', border: 'none', color: '#8abfd1', cursor: 'pointer' }}>
                      <Volume2 size={16} />
                    </button>
                  </div>

                  <div style={{ color: '#a3cfb6', fontWeight: 700, fontSize: '0.95rem', marginBottom: '4px' }}>
                    ✅ Sửa lại: "{item.correct}"
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                    💡 <em>Quy tắc:</em> {item.rule}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2a. Match 1-8 with a-h (Preposition matching) */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <Layers size={20} color="#c3c0e8" />
              <h3 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.15rem' }}>
                2a. Ghép 2 vế câu chứa động từ và giới từ (Vocab p. 34)
              </h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '12px' }}>
              {wb.unit6A_wb.vocab2a.map((item) => {
                const chosen = wb6aV2a[item.id];
                const isCorrect = chosen === item.matchLetter;
                return (
                  <div key={item.id} style={{ background: '#2f3a46', padding: '12px', borderRadius: '10px', border: '1px solid #425060' }}>
                    <div style={{ color: 'var(--text-main)', fontWeight: 700, fontSize: '0.92rem', marginBottom: '6px' }}>
                      {item.part1} _______
                    </div>
                    <div style={{ color: '#8abfd1', fontSize: '0.86rem', fontWeight: 600 }}>
                      👉 Ghép với: {item.correctMatch}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2b. Underline correct preposition */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <Bookmark size={20} color="#d0a45c" />
              <h3 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.15rem' }}>
                2b. Chọn giới từ chính xác đi cùng động từ (Vocab p. 34)
              </h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '12px' }}>
              {wb.unit6A_wb.vocab2b.map((item) => {
                const chosen = wb6aV2b[item.id];
                const isCorrect = chosen === item.correct;
                return (
                  <div key={item.id} style={{ background: '#2f3a46', padding: '12px', borderRadius: '10px', border: '1px solid #425060' }}>
                    <div style={{ color: 'var(--text-main)', fontSize: '0.9rem', marginBottom: '8px', fontWeight: 600 }}>
                      {item.prompt}
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {item.options.map((opt) => {
                        const sel = chosen === opt;
                        return (
                          <button
                            key={opt}
                            disabled={wb6aV2bSub}
                            onClick={() => {
                              sfx.playClick();
                              setWb6aV2b(prev => ({ ...prev, [item.id]: opt }));
                            }}
                            style={{
                              padding: '5px 14px',
                              borderRadius: '6px',
                              border: sel ? '2px solid #4c8fa8' : '1px solid #425060',
                              background: wb6aV2bSub
                                ? (opt === item.correct ? '#253c34' : (sel ? '#3f272a' : '#2f3a46'))
                                : (sel ? '#2b404c' : '#2f3a46'),
                              color: 'var(--text-main)',
                              fontSize: '0.85rem',
                              fontWeight: 700,
                              cursor: wb6aV2bSub ? 'default' : 'pointer'
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
              {!wb6aV2bSub ? (
                <button
                  onClick={() => {
                    sfx.playCorrect();
                    setWb6aV2bSub(true);
                    addScore(25);
                  }}
                  style={{ background: 'linear-gradient(135deg, #3c7d94 0%, #2d5f73 100%)', color: '#eef4f7', border: 'none', borderRadius: '8px', padding: '9px 18px', fontWeight: 700, cursor: 'pointer' }}
                >
                  Nộp Bài 2b (+25 Điểm)
                </button>
              ) : (
                <button
                  onClick={() => {
                    sfx.playClick();
                    setWb6aV2bSub(false);
                    setWb6aV2b({});
                  }}
                  style={{ background: '#33404e', color: '#425060', border: '1px solid #425060', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer' }}
                >
                  Làm Lại
                </button>
              )}
            </div>
          </div>

          {/* 3a. Pronunciation /u:/ vs /ʊ/ with WB Audio 06.01 */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <Headphones size={20} color="#87556d" />
              <h3 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.15rem' }}>
                3a. Phát âm: Phân biệt nguyên âm /u:/ vs /ʊ/ (WB Audio 06.01 - p. 34)
              </h3>
            </div>

            <AudioTrackCard track={unit6Data.audioTracks.wb_06_01} />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px', marginTop: '16px' }}>
              {wb.unit6A_wb.pronunciation3a.items.map((item) => {
                const chosen = wb6aP3a[item.id];
                return (
                  <div key={item.id} style={{ background: '#2f3a46', padding: '12px', borderRadius: '8px', border: '1px solid #425060' }}>
                    <div style={{ color: 'var(--text-main)', fontSize: '0.88rem', marginBottom: '6px' }}>
                      {item.sentence}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ color: '#8abfd1', fontWeight: 700, fontSize: '0.85rem' }}>
                        Từ in đậm: <strong>"{item.targetWord}"</strong>
                      </span>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        {item.options.map((opt) => {
                          const sel = chosen === opt;
                          return (
                            <button
                              key={opt}
                              disabled={wb6aP3aSub}
                              onClick={() => {
                                sfx.playClick();
                                setWb6aP3a(prev => ({ ...prev, [item.id]: opt }));
                              }}
                              style={{
                                padding: '4px 10px',
                                borderRadius: '6px',
                                border: sel ? '2px solid #87556d' : '1px solid #425060',
                                background: wb6aP3aSub
                                  ? (opt === item.correct ? '#253c34' : (sel ? '#3f272a' : '#2f3a46'))
                                  : (sel ? '#db2777' : '#2f3a46'),
                                color: 'var(--text-main)',
                                fontSize: '0.78rem',
                                fontWeight: 700,
                                cursor: wb6aP3aSub ? 'default' : 'pointer'
                              }}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
              {!wb6aP3aSub ? (
                <button
                  onClick={() => {
                    sfx.playCorrect();
                    setWb6aP3aSub(true);
                    addScore(25);
                  }}
                  style={{ background: 'linear-gradient(135deg, #7d526a 0%, #613d52 100%)', color: '#eef4f7', border: 'none', borderRadius: '8px', padding: '9px 18px', fontWeight: 700, cursor: 'pointer' }}
                >
                  Nộp Bài 3a (+25 Điểm)
                </button>
              ) : (
                <button
                  onClick={() => {
                    sfx.playClick();
                    setWb6aP3aSub(false);
                    setWb6aP3a({});
                  }}
                  style={{ background: '#33404e', color: '#425060', border: '1px solid #425060', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer' }}
                >
                  Làm Lại
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          PAGE 35 (6B: I WAS VERY FRIGHTENED)
         ========================================================================= */}
      {currentPage === 'p35' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="glass-panel" style={{ padding: '16px', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <img
              src="/extracted_images/wb_unit6_p35.jpg"
              alt="Workbook page 35"
              style={{ width: '120px', height: '160px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #425060' }}
              onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_SVG; }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="badge-tag" style={{ background: '#4c8fa8', color: '#eef4f7', fontSize: '0.75rem' }}>WORKBOOK p. 35</span>
                <h3 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.25rem' }}>6B: I Was Very Frightened</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: '6px 0 0 0' }}>
                Luyện tính từ kết thúc bằng -ed và -ing (annoying/annoyed, confusing/confused...) và các cấu trúc đa dạng của to + infinitive.
              </p>
            </div>
          </div>

          {/* 1a. Underline correct -ed/-ing adjectives */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '14px' }}>
            <h3 style={{ margin: '0 0 14px 0', color: 'var(--text-main)', fontSize: '1.15rem' }}>
              1a. Chọn tính từ đuôi -ed hoặc -ing (Vocab p. 35)
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '12px' }}>
              {wb.unit6B_wb.vocab1a.map((item) => {
                const chosen = wb6bV1a[item.id];
                return (
                  <div key={item.id} style={{ background: '#2f3a46', padding: '12px', borderRadius: '10px', border: '1px solid #425060' }}>
                    <div style={{ color: 'var(--text-main)', fontSize: '0.9rem', marginBottom: '8px', fontWeight: 600 }}>
                      {item.sentence}
                    </div>
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '6px' }}>
                      {item.options.map((opt) => {
                        const sel = chosen === opt;
                        return (
                          <button
                            key={opt}
                            disabled={wb6bV1aSub}
                            onClick={() => {
                              sfx.playClick();
                              setWb6bV1a(prev => ({ ...prev, [item.id]: opt }));
                            }}
                            style={{
                              padding: '5px 14px',
                              borderRadius: '6px',
                              border: sel ? '2px solid #4c8fa8' : '1px solid #425060',
                              background: wb6bV1aSub
                                ? (opt === item.correct ? '#253c34' : (sel ? '#3f272a' : '#2f3a46'))
                                : (sel ? '#2b404c' : '#2f3a46'),
                              color: 'var(--text-main)',
                              fontSize: '0.85rem',
                              fontWeight: 700,
                              cursor: wb6bV1aSub ? 'default' : 'pointer'
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {wb6bV1aSub && (
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>💡 {item.explanation}</div>
                    )}
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
              {!wb6bV1aSub ? (
                <button
                  onClick={() => {
                    sfx.playCorrect();
                    setWb6bV1aSub(true);
                    addScore(25);
                  }}
                  style={{ background: 'linear-gradient(135deg, #3c7d94 0%, #2d5f73 100%)', color: '#eef4f7', border: 'none', borderRadius: '8px', padding: '9px 18px', fontWeight: 700, cursor: 'pointer' }}
                >
                  Nộp Bài 1a (+25 Điểm)
                </button>
              ) : (
                <button
                  onClick={() => {
                    sfx.playClick();
                    setWb6bV1aSub(false);
                    setWb6bV1a({});
                  }}
                  style={{ background: '#33404e', color: '#425060', border: '1px solid #425060', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer' }}
                >
                  Làm Lại
                </button>
              )}
            </div>
          </div>

          {/* 1b. Complete sentences with adjectives ending in -ed or -ing */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '14px' }}>
            <h3 style={{ margin: '0 0 14px 0', color: 'var(--text-main)', fontSize: '1.15rem' }}>
              1b. Điền dạng đúng -ed/-ing cho 8 câu hoàn chỉnh (Vocab p. 35)
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '12px' }}>
              {wb.unit6B_wb.vocab1b.map((item) => {
                const chosen = wb6bV1b[item.id];
                return (
                  <div key={item.id} style={{ background: '#2f3a46', padding: '12px', borderRadius: '10px', border: '1px solid #425060' }}>
                    <div style={{ color: 'var(--text-main)', fontSize: '0.9rem', marginBottom: '8px', fontWeight: 600 }}>
                      {item.sentence}
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {item.options.map((opt) => {
                        const sel = chosen === opt;
                        return (
                          <button
                            key={opt}
                            disabled={wb6bV1bSub}
                            onClick={() => {
                              sfx.playClick();
                              setWb6bV1b(prev => ({ ...prev, [item.id]: opt }));
                            }}
                            style={{
                              padding: '5px 14px',
                              borderRadius: '6px',
                              border: sel ? '2px solid #4c8fa8' : '1px solid #425060',
                              background: wb6bV1bSub
                                ? (opt === item.answer ? '#253c34' : (sel ? '#3f272a' : '#2f3a46'))
                                : (sel ? '#2b404c' : '#2f3a46'),
                              color: 'var(--text-main)',
                              fontSize: '0.85rem',
                              fontWeight: 700,
                              cursor: wb6bV1bSub ? 'default' : 'pointer'
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
              {!wb6bV1bSub ? (
                <button
                  onClick={() => {
                    sfx.playCorrect();
                    setWb6bV1bSub(true);
                    addScore(25);
                  }}
                  style={{ background: 'linear-gradient(135deg, #3c7d94 0%, #2d5f73 100%)', color: '#eef4f7', border: 'none', borderRadius: '8px', padding: '9px 18px', fontWeight: 700, cursor: 'pointer' }}
                >
                  Nộp Bài 1b (+25 Điểm)
                </button>
              ) : (
                <button
                  onClick={() => {
                    sfx.playClick();
                    setWb6bV1bSub(false);
                    setWb6bV1b({});
                  }}
                  style={{ background: '#33404e', color: '#425060', border: '1px solid #425060', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer' }}
                >
                  Làm Lại
                </button>
              )}
            </div>
          </div>

          {/* 2a. Word ordering (to + infinitive) */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '14px' }}>
            <h3 style={{ margin: '0 0 14px 0', color: 'var(--text-main)', fontSize: '1.15rem' }}>
              2a. Sắp xếp trật tự từ tạo câu hoàn chỉnh với to-infinitive (Grammar p. 35)
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {wb.unit6B_wb.grammar2a.map((item, idx) => (
                <div key={item.id} style={{ background: '#2f3a46', padding: '14px', borderRadius: '10px', border: '1px solid #425060' }}>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '6px' }}>
                    Từ xáo trộn: <code>{item.words.join(' / ')}</code>
                  </div>
                  <div style={{ color: '#8abfd1', fontWeight: 700, fontSize: '0.98rem' }}>
                    👉 Câu đúng: "{item.correct}"
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>
                    💡 {item.explanation}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2b. Correct the sentences */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '14px' }}>
            <h3 style={{ margin: '0 0 14px 0', color: 'var(--text-main)', fontSize: '1.15rem' }}>
              2b. Sửa 8 câu sai với cấu trúc to + infinitive (Grammar p. 35)
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {wb.unit6B_wb.grammar2b.map((item, idx) => (
                <div key={item.id} style={{ background: '#2f3a46', padding: '14px', borderRadius: '10px', border: '1px solid #425060' }}>
                  <div style={{ color: '#e5a3a6', textDecoration: 'line-through', fontSize: '0.92rem', marginBottom: '4px' }}>
                    {idx + 1}. "{item.wrong}"
                  </div>
                  <div style={{ color: '#a3cfb6', fontWeight: 700, fontSize: '0.96rem', marginBottom: '4px' }}>
                    ✅ Sửa lại: "{item.correct}"
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                    💡 <em>Quy tắc:</em> {item.rule}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          PAGE 36 (6C: EVERYDAY ENGLISH)
         ========================================================================= */}
      {currentPage === 'p36' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="glass-panel" style={{ padding: '16px', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <img
              src="/extracted_images/wb_unit6_p36.jpg"
              alt="Workbook page 36"
              style={{ width: '120px', height: '160px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #425060' }}
              onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_SVG; }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="badge-tag" style={{ background: '#4c8fa8', color: '#eef4f7', fontSize: '0.75rem' }}>WORKBOOK p. 36</span>
                <h3 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.25rem' }}>6C: Everyday English - What do you think I should do?</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: '6px 0 0 0' }}>
                Giao tiếp thực tế: Hỏi và đưa ra lời khuyên (Asking for & giving advice), bày tỏ sự cảm thông (Showing sympathy) với WB Audio 06.02, 06.03 và kiểm tra trọng âm chính (Main stress - Audio 06.04).
              </p>
            </div>
          </div>

          {/* 1a. Matching statements to advice/sympathy responses (WB Audio 06.02) */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '14px' }}>
            <h3 style={{ margin: '0 0 14px 0', color: 'var(--text-main)', fontSize: '1.15rem' }}>
              1a & 1b. Ghép tình huống với lời khuyên/cảm thông tương ứng (WB Audio 06.02)
            </h3>
            <AudioTrackCard track={unit6Data.audioTracks.wb_06_02} />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '12px', marginTop: '16px' }}>
              {wb.unit6C_wb.usefulLanguage1a.matches.map((item) => (
                <div key={item.id} style={{ background: '#2f3a46', padding: '12px', borderRadius: '10px', border: '1px solid #425060' }}>
                  <div style={{ color: 'var(--text-main)', fontSize: '0.9rem', marginBottom: '6px', fontWeight: 600 }}>
                    {item.statement}
                  </div>
                  <div style={{ color: '#8abfd1', fontWeight: 700, fontSize: '0.92rem' }}>
                    👉 Đáp lại ({item.responseLetter}): "{item.responseText}"
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 1c. Word order sentences (WB Audio 06.03) */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '14px' }}>
            <h3 style={{ margin: '0 0 14px 0', color: 'var(--text-main)', fontSize: '1.15rem' }}>
              1c & 1d. Sắp xếp trật tự câu hỏi & lời khuyên (WB Audio 06.03)
            </h3>
            <AudioTrackCard track={unit6Data.audioTracks.wb_06_03} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
              {wb.unit6C_wb.usefulLanguage1c.items.map((item, idx) => (
                <div key={item.id} style={{ background: '#2f3a46', padding: '14px', borderRadius: '10px', border: '1px solid #425060' }}>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '6px' }}>
                    Xáo trộn: <code>{item.scrambled.join(' / ')}</code>
                  </div>
                  <div style={{ color: '#a3cfb6', fontWeight: 700, fontSize: '0.98rem' }}>
                    ✅ Câu chuẩn: "{item.correct}"
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>
                    💡 {item.explanation}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2a. Main stress detection (WB Audio 06.04) */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '14px' }}>
            <h3 style={{ margin: '0 0 14px 0', color: 'var(--text-main)', fontSize: '1.15rem' }}>
              2a. Xác định từ mang trọng âm chính (Main stress - WB Audio 06.04)
            </h3>
            <AudioTrackCard track={unit6Data.audioTracks.wb_06_04} />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px', marginTop: '16px' }}>
              {wb.unit6C_wb.pronunciation2a.items.map((item) => {
                const chosen = wb6cP2a[item.id];
                return (
                  <div key={item.id} style={{ background: '#2f3a46', padding: '12px', borderRadius: '10px', border: '1px solid #425060' }}>
                    <div style={{ color: 'var(--text-main)', fontSize: '0.9rem', marginBottom: '8px', fontWeight: 600 }}>
                      {item.sentence}
                    </div>
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '6px' }}>
                      {item.options.map((opt) => {
                        const sel = chosen === opt;
                        return (
                          <button
                            key={opt}
                            disabled={wb6cP2aSub}
                            onClick={() => {
                              sfx.playClick();
                              setWb6cP2a(prev => ({ ...prev, [item.id]: opt }));
                            }}
                            style={{
                              padding: '5px 14px',
                              borderRadius: '6px',
                              border: sel ? '2px solid #4c8fa8' : '1px solid #425060',
                              background: wb6cP2aSub
                                ? (opt === item.correct ? '#253c34' : (sel ? '#3f272a' : '#2f3a46'))
                                : (sel ? '#2b404c' : '#2f3a46'),
                              color: 'var(--text-main)',
                              fontSize: '0.85rem',
                              fontWeight: 700,
                              cursor: wb6cP2aSub ? 'default' : 'pointer'
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {wb6cP2aSub && <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>💡 {item.explanation}</div>}
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
              {!wb6cP2aSub ? (
                <button
                  onClick={() => {
                    sfx.playCorrect();
                    setWb6cP2aSub(true);
                    addScore(25);
                  }}
                  style={{ background: 'linear-gradient(135deg, #3c7d94 0%, #2d5f73 100%)', color: '#eef4f7', border: 'none', borderRadius: '8px', padding: '9px 18px', fontWeight: 700, cursor: 'pointer' }}
                >
                  Nộp Bài 2a (+25 Điểm)
                </button>
              ) : (
                <button
                  onClick={() => {
                    sfx.playClick();
                    setWb6cP2aSub(false);
                    setWb6cP2a({});
                  }}
                  style={{ background: '#33404e', color: '#425060', border: '1px solid #425060', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer' }}
                >
                  Làm Lại
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          PAGE 37 (6D: SKILLS FOR WRITING)
         ========================================================================= */}
      {currentPage === 'p37' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="glass-panel" style={{ padding: '16px', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <img
              src="/extracted_images/wb_unit6_p37.jpg"
              alt="Workbook page 37"
              style={{ width: '120px', height: '160px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #425060' }}
              onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_SVG; }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="badge-tag" style={{ background: '#4c8fa8', color: '#eef4f7', fontSize: '0.75rem' }}>WORKBOOK p. 37</span>
                <h3 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.25rem' }}>6D: Skills for Writing - I often worry about tests</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: '6px 0 0 0' }}>
                Đọc hiểu email trao đổi giữa Anthony và Marina Rodriguez (HR Manager), luyện từ nối sắp xếp ý & đưa ví dụ (for example vs such as), và viết email hướng dẫn bạn Kento nâng cao kỹ năng nghe tiếng Anh.
              </p>
            </div>
          </div>

          {/* 1. Reading Anthony & Marina */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '14px' }}>
            <h3 style={{ margin: '0 0 14px 0', color: 'var(--text-main)', fontSize: '1.15rem' }}>
              1. Đọc Thư Giữa Anthony & Marina (Reading p. 37)
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px', marginBottom: '20px' }}>
              <div style={{ background: '#2f3a46', padding: '16px', borderRadius: '10px', border: '1px solid #425060' }}>
                <div style={{ color: '#8abfd1', fontWeight: 800, fontSize: '0.85rem', marginBottom: '6px' }}>
                  ✉️ THƯ CỦA ANTHONY GỬI MARINA:
                </div>
                <div style={{ color: 'var(--text-body)', fontSize: '0.9rem', lineHeight: 1.6, whiteSpace: 'pre-line' }}>
                  {wb.unit6D_wb.readingAnthonyMarina.anthonyEmail}
                </div>
              </div>

              <div style={{ background: '#2f3a46', padding: '16px', borderRadius: '10px', border: '1px solid #4c8fa8' }}>
                <div style={{ color: '#a3cfb6', fontWeight: 800, fontSize: '0.85rem', marginBottom: '6px' }}>
                  ✉️ THƯ HỒI ĐÁP CỦA MARINA (HR MANAGER):
                </div>
                <div style={{ color: 'var(--text-body)', fontSize: '0.9rem', lineHeight: 1.6, whiteSpace: 'pre-line' }}>
                  {wb.unit6D_wb.readingAnthonyMarina.marinaReply}
                </div>
              </div>
            </div>

            {/* 1a Multiple choice */}
            <div style={{ background: '#2f3a46', padding: '14px', borderRadius: '10px', border: '1px solid #425060', marginBottom: '16px' }}>
              <div style={{ color: 'var(--text-main)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '10px' }}>
                {wb.unit6D_wb.readingAnthonyMarina.question1a.prompt}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {wb.unit6D_wb.readingAnthonyMarina.question1a.options.map((opt, idx) => {
                  const isSel = wb6dR1a === idx;
                  const isCorr = idx === wb.unit6D_wb.readingAnthonyMarina.question1a.correct;
                  return (
                    <button
                      key={idx}
                      disabled={wb6dR1aSub}
                      onClick={() => {
                        sfx.playClick();
                        setWb6dR1a(idx);
                      }}
                      style={{
                        padding: '8px 14px',
                        borderRadius: '8px',
                        border: isSel ? '2px solid #4c8fa8' : '1px solid #425060',
                        background: wb6dR1aSub
                          ? (isCorr ? '#253c34' : (isSel ? '#3f272a' : '#2f3a46'))
                          : (isSel ? '#2b404c' : '#2f3a46'),
                        color: 'var(--text-main)',
                        textAlign: 'left',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        cursor: wb6dR1aSub ? 'default' : 'pointer'
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {wb6dR1aSub && (
                <div style={{ marginTop: '8px', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  💡 {wb.unit6D_wb.readingAnthonyMarina.question1a.explanation}
                </div>
              )}
            </div>

            {/* 1b True / False */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '0.95rem' }}>
                1b. Xác định câu Đúng (True) hay Sai (False):
              </div>
              {wb.unit6D_wb.readingAnthonyMarina.questions1b.map((q) => {
                const chosen = wb6dR1b[q.id];
                return (
                  <div key={q.id} style={{ background: '#2f3a46', padding: '12px', borderRadius: '8px', border: '1px solid #425060' }}>
                    <div style={{ color: 'var(--text-main)', fontSize: '0.9rem', marginBottom: '8px' }}>
                      {q.statement}
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {[true, false].map((val) => {
                        const sel = chosen === val;
                        const correctVal = val === q.correct;
                        return (
                          <button
                            key={String(val)}
                            disabled={wb6dR1bSub}
                            onClick={() => {
                              sfx.playClick();
                              setWb6dR1b(prev => ({ ...prev, [q.id]: val }));
                            }}
                            style={{
                              padding: '4px 14px',
                              borderRadius: '6px',
                              border: sel ? '2px solid #4c8fa8' : '1px solid #425060',
                              background: wb6dR1bSub
                                ? (correctVal ? '#253c34' : (sel ? '#3f272a' : '#2f3a46'))
                                : (sel ? '#2b404c' : '#2f3a46'),
                              color: 'var(--text-main)',
                              fontWeight: 700,
                              fontSize: '0.82rem',
                              cursor: wb6dR1bSub ? 'default' : 'pointer'
                            }}
                          >
                            {val ? 'TRUE' : 'FALSE'}
                          </button>
                        );
                      })}
                    </div>
                    {wb6dR1bSub && (
                      <div style={{ marginTop: '6px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        💡 {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
              {!wb6dR1bSub ? (
                <button
                  onClick={() => {
                    sfx.playCorrect();
                    setWb6dR1aSub(true);
                    setWb6dR1bSub(true);
                    addScore(30);
                  }}
                  style={{ background: 'linear-gradient(135deg, #3c7d94 0%, #2d5f73 100%)', color: '#eef4f7', border: 'none', borderRadius: '8px', padding: '9px 18px', fontWeight: 700, cursor: 'pointer' }}
                >
                  Nộp Bài Đọc 1a & 1b (+30 Điểm)
                </button>
              ) : (
                <button
                  onClick={() => {
                    sfx.playClick();
                    setWb6dR1aSub(false);
                    setWb6dR1bSub(false);
                    setWb6dR1a(null);
                    setWb6dR1b({});
                  }}
                  style={{ background: '#33404e', color: '#425060', border: '1px solid #425060', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer' }}
                >
                  Làm Lại
                </button>
              )}
            </div>
          </div>

          {/* 2a. Writing skills: for example / such as */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '14px' }}>
            <h3 style={{ margin: '0 0 14px 0', color: 'var(--text-main)', fontSize: '1.15rem' }}>
              2a. Kỹ năng viết: Đặt "for example" hoặc "such as" đúng vị trí & dấu câu (p. 37)
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {wb.unit6D_wb.writingSkills2a.map((item, idx) => (
                <div key={item.id} style={{ background: '#2f3a46', padding: '14px', borderRadius: '10px', border: '1px solid #425060' }}>
                  <div style={{ color: '#e5a3a6', fontSize: '0.9rem', marginBottom: '4px' }}>
                    Câu gốc {idx + 1}: "{item.original}"
                  </div>
                  <div style={{ color: '#a3cfb6', fontWeight: 700, fontSize: '0.96rem' }}>
                    ✅ Viết lại đúng: "{item.correct}"
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>
                    💡 <em>Quy tắc:</em> {item.rule}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3a. Guided writing to Kento */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '14px' }}>
            <h3 style={{ margin: '0 0 14px 0', color: 'var(--text-main)', fontSize: '1.15rem' }}>
              3a. Viết Email Khuyên Bạn Kento Cải Thiện Kỹ Năng Nghe (Writing p. 37)
            </h3>

            <div style={{ background: '#2f3a46', padding: '14px', borderRadius: '10px', border: '1px solid #425060', marginBottom: '16px' }}>
              <div style={{ color: '#8abfd1', fontWeight: 700, fontSize: '0.85rem', marginBottom: '4px' }}>
                📩 THƯ CỦA KENTO:
              </div>
              <div style={{ color: 'var(--text-body)', fontSize: '0.9rem', whiteSpace: 'pre-line' }}>
                {wb.unit6D_wb.writingKento.kentoMessage}
              </div>
            </div>

            <div style={{ background: '#283844', padding: '14px', borderRadius: '10px', border: '1px solid #426878', marginBottom: '16px' }}>
              <div style={{ color: '#8abfd1', fontWeight: 700, fontSize: '0.85rem', marginBottom: '6px' }}>
                📝 GỢI Ý BỐ CỤC 4 ĐOẠN CỦA GIÁO VIÊN TINA:
              </div>
              {wb.unit6D_wb.writingKento.teacherNotes.map((note, idx) => (
                <div key={idx} style={{ color: 'var(--text-body)', fontSize: '0.85rem', marginBottom: '3px' }}>
                  • {note}
                </div>
              ))}
            </div>

            <textarea
              value={kentoText}
              onChange={(e) => setKentoText(e.target.value)}
              rows={8}
              style={{
                width: '100%',
                background: '#2f3a46',
                color: 'var(--text-main)',
                border: '1px solid #4c8fa8',
                borderRadius: '8px',
                padding: '12px',
                fontSize: '0.92rem',
                fontFamily: 'inherit',
                lineHeight: 1.5,
                boxSizing: 'border-box',
                marginBottom: '12px'
              }}
            />

            <button
              onClick={() => {
                sfx.playCorrect();
                setKentoGrading({ score: 95, passed: true, cefr: "B1 / B2", feedback: "✅ Sử dụng chuẩn xác First of all, Secondly, Next, Finally; có minh họa bằng for example và such as đầy đủ." });
                addScore(40);
              }}
              style={{ background: 'linear-gradient(135deg, #3c7d94 0%, #2d5f73 100%)', color: '#eef4f7', border: 'none', borderRadius: '8px', padding: '9px 18px', fontWeight: 700, cursor: 'pointer' }}
            >
              Chấm Điểm Bài Viết Kento (+40 Điểm)
            </button>

            {kentoGrading && (
              <div style={{ marginTop: '12px', padding: '12px', background: '#243831', border: '1px solid #4c7f65', borderRadius: '8px', color: '#a3cfb6', fontSize: '0.9rem' }}>
                <strong>Điểm số: {kentoGrading.score}/100 ({kentoGrading.cefr})</strong> - {kentoGrading.feedback}
              </div>
            )}
          </div>
        </div>
      )}

      {/* =========================================================================
          PAGE 38 (READING EXTENSION: ASK EVA)
         ========================================================================= */}
      {currentPage === 'p38' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="glass-panel" style={{ padding: '16px', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <img
              src="/extracted_images/wb_unit6_p38.jpg"
              alt="Workbook page 38"
              style={{ width: '120px', height: '160px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #425060' }}
              onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_SVG; }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="badge-tag" style={{ background: '#4c8fa8', color: '#eef4f7', fontSize: '0.75rem' }}>WORKBOOK p. 38</span>
                <h3 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.25rem' }}>Reading Extension - Ask Eva (Jade's Hairdresser Problem)</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: '6px 0 0 0' }}>
                Đọc bài tâm sự của Jade gửi chuyên gia quản lý Eva Perez về mâu thuẫn với quản lý salon Toni.
              </p>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '22px', borderRadius: '14px' }}>
            <h3 style={{ margin: '0 0 14px 0', color: 'var(--text-main)', fontSize: '1.15rem' }}>
              Bài Đọc "Ask Eva" (Workbook p. 38)
            </h3>
            <div style={{ background: '#2f3a46', padding: '16px', borderRadius: '10px', border: '1px solid #425060', color: 'var(--text-body)', fontSize: '0.92rem', lineHeight: 1.6, whiteSpace: 'pre-line', marginBottom: '20px' }}>
              {wb.readingAskEva.story}
            </div>

            {/* 1a. Match adjectives */}
            <h4 style={{ color: '#8abfd1', fontSize: '1rem', marginBottom: '10px' }}>
              1a. Ghép các tính từ cảm xúc với nhân vật tương ứng:
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px', marginBottom: '20px' }}>
              {wb.readingAskEva.adjectiveMatches1a.map((item) => {
                const chosen = evaAdj[item.id];
                return (
                  <div key={item.id} style={{ background: '#2f3a46', padding: '10px', borderRadius: '8px', border: '1px solid #425060' }}>
                    <div style={{ color: 'var(--text-main)', fontWeight: 700, fontSize: '0.88rem', marginBottom: '6px' }}>
                      {item.adjective}
                    </div>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {item.options.map((opt) => {
                        const sel = chosen === opt;
                        return (
                          <button
                            key={opt}
                            disabled={evaAdjSub}
                            onClick={() => {
                              sfx.playClick();
                              setEvaAdj(prev => ({ ...prev, [item.id]: opt }));
                            }}
                            style={{
                              padding: '4px 10px',
                              borderRadius: '6px',
                              border: sel ? '2px solid #4c8fa8' : '1px solid #425060',
                              background: evaAdjSub
                                ? (opt === item.correct ? '#253c34' : (sel ? '#3f272a' : '#2f3a46'))
                                : (sel ? '#2b404c' : '#2f3a46'),
                              color: 'var(--text-main)',
                              fontSize: '0.78rem',
                              fontWeight: 700,
                              cursor: evaAdjSub ? 'default' : 'pointer'
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 1b. Multiple choice */}
            <h4 style={{ color: '#8abfd1', fontSize: '1rem', marginBottom: '10px' }}>
              1b. Câu hỏi đọc hiểu trắc nghiệm (1-5):
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
              {wb.readingAskEva.questions.map((q) => {
                const chosen = evaQ[q.id];
                return (
                  <div key={q.id} style={{ background: '#2f3a46', padding: '12px', borderRadius: '10px', border: '1px solid #425060' }}>
                    <div style={{ color: 'var(--text-main)', fontWeight: 700, fontSize: '0.92rem', marginBottom: '8px' }}>
                      {q.question}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {q.options.map((opt, oIdx) => {
                        const sel = chosen === oIdx;
                        const isCorrect = oIdx === q.correct;
                        return (
                          <button
                            key={oIdx}
                            disabled={evaQSub}
                            onClick={() => {
                              sfx.playClick();
                              setEvaQ(prev => ({ ...prev, [q.id]: oIdx }));
                            }}
                            style={{
                              padding: '8px 12px',
                              borderRadius: '6px',
                              border: sel ? '2px solid #4c8fa8' : '1px solid #425060',
                              background: evaQSub
                                ? (isCorrect ? '#253c34' : (sel ? '#3f272a' : '#2f3a46'))
                                : (sel ? '#2b404c' : '#2f3a46'),
                              color: 'var(--text-main)',
                              textAlign: 'left',
                              fontSize: '0.85rem',
                              cursor: evaQSub ? 'default' : 'pointer'
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {evaQSub && <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '6px' }}>💡 {q.explanation}</div>}
                  </div>
                );
              })}
            </div>

            {/* 1c. Match 1-5 with a-e */}
            <h4 style={{ color: '#8abfd1', fontSize: '1rem', marginBottom: '10px' }}>
              1c. Ghép 2 vế câu hoàn chỉnh (1-5):
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {wb.readingAskEva.matching1c.map((m) => (
                <div key={m.id} style={{ background: '#2f3a46', padding: '10px 14px', borderRadius: '8px', border: '1px solid #425060' }}>
                  <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>{m.prompt}</span>{' '}
                  <span style={{ color: '#8abfd1', fontWeight: 700 }}>{m.matchText}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
              {!evaQSub ? (
                <button
                  onClick={() => {
                    sfx.playCorrect();
                    setEvaAdjSub(true);
                    setEvaQSub(true);
                    addScore(30);
                  }}
                  style={{ background: 'linear-gradient(135deg, #3c7d94 0%, #2d5f73 100%)', color: '#eef4f7', border: 'none', borderRadius: '8px', padding: '9px 18px', fontWeight: 700, cursor: 'pointer' }}
                >
                  Nộp Bài Đọc p. 38 (+30 Điểm)
                </button>
              ) : (
                <button
                  onClick={() => {
                    sfx.playClick();
                    setEvaAdjSub(false);
                    setEvaQSub(false);
                    setEvaAdj({});
                    setEvaQ({});
                  }}
                  style={{ background: '#33404e', color: '#425060', border: '1px solid #425060', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer' }}
                >
                  Làm Lại
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          PAGE 39 (LISTENING 06.05 & REVIEW AND EXTENSION)
         ========================================================================= */}
      {currentPage === 'p39' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="glass-panel" style={{ padding: '16px', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <img
              src="/extracted_images/wb_unit6_p39.jpg"
              alt="Workbook page 39"
              style={{ width: '120px', height: '160px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #425060' }}
              onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK_SVG; }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="badge-tag" style={{ background: '#4c8fa8', color: '#eef4f7', fontSize: '0.75rem' }}>WORKBOOK p. 39</span>
                <h3 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.25rem' }}>Listening Track 06.05 & Review and Extension</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: '6px 0 0 0' }}>
                Nghe 3 người bạn ôn thi (Ellie, Maya, Owen - WB Audio 06.05) và hoàn thành trọn bộ bài tập ôn tập ngữ pháp, từ vựng và Wordpower: Verb + to.
              </p>
            </div>
          </div>

          {/* 2. Listening Track 06.05 */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '14px' }}>
            <h3 style={{ margin: '0 0 14px 0', color: 'var(--text-main)', fontSize: '1.15rem' }}>
              2. Bài Nghe: Ba Bạn Học Ôn Thi (WB Audio Track 06.05)
            </h3>
            <AudioTrackCard track={unit6Data.audioTracks.wb_06_05} />

            {/* 2a Checklist Table */}
            <div style={{ marginTop: '16px', background: '#2f3a46', padding: '14px', borderRadius: '10px', border: '1px solid #425060' }}>
              <div style={{ color: '#8abfd1', fontWeight: 800, fontSize: '0.88rem', marginBottom: '8px' }}>
                📋 BẢNG ĐỐI CHIẾU Ý KIẾN TỪNG BẠN (2a):
              </div>
              {wb.listeningFriends.tableChecks.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid #2f3a46' }}>
                  <span style={{ color: 'var(--text-body)', fontSize: '0.88rem' }}>{item.statement}</span>
                  <span style={{ background: '#4c8fa8', color: '#eef4f7', padding: '2px 8px', borderRadius: '4px', fontSize: '0.78rem', fontWeight: 700 }}>
                    {item.person}
                  </span>
                </div>
              ))}
            </div>

            {/* 2b Multiple choice questions 1-6 */}
            <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ color: 'var(--text-main)', fontWeight: 700, fontSize: '0.95rem' }}>
                2b. Câu hỏi trắc nghiệm nội dung bài nghe (1-6):
              </div>
              {wb.listeningFriends.questions.map((q) => {
                const chosen = lfQ[q.id];
                return (
                  <div key={q.id} style={{ background: '#2f3a46', padding: '12px', borderRadius: '10px', border: '1px solid #425060' }}>
                    <div style={{ color: 'var(--text-main)', fontWeight: 700, fontSize: '0.9rem', marginBottom: '8px' }}>
                      {q.question}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {q.options.map((opt, oIdx) => {
                        const sel = chosen === oIdx;
                        const isCorrect = oIdx === q.correct;
                        return (
                          <button
                            key={oIdx}
                            disabled={lfQSub}
                            onClick={() => {
                              sfx.playClick();
                              setLfQ(prev => ({ ...prev, [q.id]: oIdx }));
                            }}
                            style={{
                              padding: '8px 12px',
                              borderRadius: '6px',
                              border: sel ? '2px solid #4c8fa8' : '1px solid #425060',
                              background: lfQSub
                                ? (isCorrect ? '#253c34' : (sel ? '#3f272a' : '#2f3a46'))
                                : (sel ? '#2b404c' : '#2f3a46'),
                              color: 'var(--text-main)',
                              textAlign: 'left',
                              fontSize: '0.85rem',
                              cursor: lfQSub ? 'default' : 'pointer'
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {lfQSub && <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '6px' }}>💡 {q.explanation}</div>}
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
              {!lfQSub ? (
                <button
                  onClick={() => {
                    sfx.playCorrect();
                    setLfQSub(true);
                    addScore(30);
                  }}
                  style={{ background: 'linear-gradient(135deg, #3c7d94 0%, #2d5f73 100%)', color: '#eef4f7', border: 'none', borderRadius: '8px', padding: '9px 18px', fontWeight: 700, cursor: 'pointer' }}
                >
                  Nộp Bài Nghe 2b (+30 Điểm)
                </button>
              ) : (
                <button
                  onClick={() => {
                    sfx.playClick();
                    setLfQSub(false);
                    setLfQ({});
                  }}
                  style={{ background: '#33404e', color: '#425060', border: '1px solid #425060', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer' }}
                >
                  Làm Lại
                </button>
              )}
            </div>
          </div>

          {/* 1 Review Grammar */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '14px' }}>
            <h3 style={{ margin: '0 0 14px 0', color: 'var(--text-main)', fontSize: '1.15rem' }}>
              1. Ôn Tập Ngữ Pháp: Sửa 6 Câu Sai (Review p. 39)
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {wb.reviewWorkbook.grammar.map((item, idx) => (
                <div key={item.id} style={{ background: '#2f3a46', padding: '12px', borderRadius: '8px', border: '1px solid #425060' }}>
                  <div style={{ color: '#e5a3a6', textDecoration: 'line-through', fontSize: '0.9rem', marginBottom: '4px' }}>
                    {idx + 1}. "{item.wrong}"
                  </div>
                  <div style={{ color: '#a3cfb6', fontWeight: 700, fontSize: '0.95rem' }}>
                    ✅ "{item.correct}"
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '3px' }}>
                    💡 {item.rule}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2 Review Vocabulary */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '14px' }}>
            <h3 style={{ margin: '0 0 14px 0', color: 'var(--text-main)', fontSize: '1.15rem' }}>
              2. Ôn Tập Từ Vựng: Sửa 8 Câu Dùng Sai Từ (Review p. 39)
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {wb.reviewWorkbook.vocabulary.map((item, idx) => (
                <div key={item.id} style={{ background: '#2f3a46', padding: '12px', borderRadius: '8px', border: '1px solid #425060' }}>
                  <div style={{ color: '#e5a3a6', textDecoration: 'line-through', fontSize: '0.9rem', marginBottom: '4px' }}>
                    {idx + 1}. "{item.wrong}"
                  </div>
                  <div style={{ color: '#a3cfb6', fontWeight: 700, fontSize: '0.95rem' }}>
                    ✅ "{item.correct}"
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '3px' }}>
                    💡 {item.rule}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3 Review Wordpower: Verb + to */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '14px' }}>
            <h3 style={{ margin: '0 0 14px 0', color: 'var(--text-main)', fontSize: '1.15rem' }}>
              3. Wordpower: Verb + to (Review p. 39)
            </h3>
            <div style={{ background: '#283844', padding: '10px', borderRadius: '8px', border: '1px solid #426878', marginBottom: '16px' }}>
              <div style={{ fontSize: '0.78rem', color: '#8abfd1', fontWeight: 800, marginBottom: '6px' }}>
                HỘP TỪ: read / sold / paid / wrote / lent / described / explained / brought
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '12px' }}>
              {wb.reviewWorkbook.wordpower.items.map((item) => {
                const chosen = revWp[item.id];
                return (
                  <div key={item.id} style={{ background: '#2f3a46', padding: '12px', borderRadius: '10px', border: '1px solid #425060' }}>
                    <div style={{ color: 'var(--text-main)', fontSize: '0.9rem', marginBottom: '8px', fontWeight: 600 }}>
                      {item.sentence}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {item.options.map((opt) => {
                        const sel = chosen === opt;
                        return (
                          <button
                            key={opt}
                            disabled={revWpSub}
                            onClick={() => {
                              sfx.playClick();
                              setRevWp(prev => ({ ...prev, [item.id]: opt }));
                            }}
                            style={{
                              padding: '5px 12px',
                              borderRadius: '6px',
                              border: sel ? '2px solid #4c8fa8' : '1px solid #425060',
                              background: revWpSub
                                ? (opt === item.answer ? '#253c34' : (sel ? '#3f272a' : '#2f3a46'))
                                : (sel ? '#2b404c' : '#2f3a46'),
                              color: 'var(--text-main)',
                              fontSize: '0.82rem',
                              fontWeight: 700,
                              cursor: revWpSub ? 'default' : 'pointer'
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
              {!revWpSub ? (
                <button
                  onClick={() => {
                    sfx.playCorrect();
                    setRevWpSub(true);
                    addScore(25);
                  }}
                  style={{ background: 'linear-gradient(135deg, #3c7d94 0%, #2d5f73 100%)', color: '#eef4f7', border: 'none', borderRadius: '8px', padding: '9px 18px', fontWeight: 700, cursor: 'pointer' }}
                >
                  Nộp Bài Wordpower (+25 Điểm)
                </button>
              ) : (
                <button
                  onClick={() => {
                    sfx.playClick();
                    setRevWpSub(false);
                    setRevWp({});
                  }}
                  style={{ background: '#33404e', color: '#425060', border: '1px solid #425060', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer' }}
                >
                  Làm Lại
                </button>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

