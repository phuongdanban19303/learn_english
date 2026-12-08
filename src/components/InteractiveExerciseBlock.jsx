import React, { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, Volume2, BookOpen, Lightbulb, AlertTriangle } from 'lucide-react';
import { speechService } from '../services/speechService';
import { sfx } from '../services/soundEffects';

export function InteractiveExerciseBlock({
  title,
  badge,
  description,
  items = [],
  points = 25,
  onScoreUpdate,
  columns = 1
}) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  if (!Array.isArray(items) || items.length === 0) return null;

  const isChoiceCorrect = (item, chosen) => {
    if (typeof item.correct === 'number') {
      return chosen === item.correct;
    }
    return chosen === item.answer;
  };

  const getCorrectLabel = (item) => {
    if (typeof item.correct === 'number' && Array.isArray(item.options)) {
      return item.options[item.correct];
    }
    return item.answer;
  };

  const correctCount = submitted
    ? items.reduce((acc, item) => acc + (isChoiceCorrect(item, answers[item.id]) ? 1 : 0), 0)
    : 0;

  const handleSubmit = () => {
    setSubmitted(true);
    const score = items.reduce((acc, item) => acc + (isChoiceCorrect(item, answers[item.id]) ? 1 : 0), 0);
    if (score >= Math.ceil(items.length / 2)) {
      sfx.playCorrect();
    } else {
      sfx.playIncorrect();
    }
    if (typeof onScoreUpdate === 'function') {
      const earned = Math.round((score / items.length) * points);
      onScoreUpdate(earned);
    }
  };

  const handleReset = () => {
    sfx.playClick();
    setSubmitted(false);
    setAnswers({});
  };

  const handleSpeak = (text) => {
    if (!text) return;
    sfx.playClick();
    speechService.speakSingleText(text);
  };

  const answeredCount = Object.keys(answers).length;

  return (
    <div className="glass-panel" style={{ padding: '22px', borderRadius: '16px', marginBottom: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
        <div>
          {badge && (
            <span
              className="badge-tag"
              style={{
                background: '#2b404c',
                color: '#a9d3e0',
                border: '1px solid #4c7c8e',
                fontSize: '0.72rem',
                marginBottom: '6px'
              }}
            >
              {badge}
            </span>
          )}
          <h3 style={{ margin: '4px 0 0 0', color: 'var(--text-main)', fontSize: '1.14rem', fontWeight: 800 }}>
            {title}
          </h3>
          {description && (
            <p style={{ margin: '6px 0 0 0', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              {description}
            </p>
          )}
        </div>

        <div style={{ fontSize: '0.8rem', color: '#8abfd1', fontWeight: 700, background: '#2f3a46', padding: '5px 12px', borderRadius: '10px', border: '1px solid #425060' }}>
          Đã chọn: {answeredCount} / {items.length}
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: columns > 1 ? `repeat(auto-fit, minmax(320px, 1fr))` : '1fr',
          gap: '12px'
        }}
      >
        {items.map((item) => {
          const chosen = answers[item.id];
          const isRight = submitted && isChoiceCorrect(item, chosen);
          const promptText = item.prompt || item.question || '';
          const correctText = getCorrectLabel(item);

          return (
            <div
              key={item.id}
              style={{
                background: '#2f3a46',
                padding: '14px 16px',
                borderRadius: '12px',
                border: submitted
                  ? (isRight ? '1px solid #4c7f65' : '1px solid #8f4c50')
                  : '1px solid #425060'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px', marginBottom: '10px' }}>
                <div style={{ color: 'var(--text-main)', fontWeight: 700, fontSize: '0.93rem', lineHeight: 1.5 }}>
                  {promptText}
                </div>
                <button
                  onClick={() => handleSpeak(promptText.replace(/^\d+\.\s*/, '').replace(/______/g, 'blank'))}
                  title="Nghe phát âm câu hỏi"
                  style={{
                    background: '#27303a',
                    border: '1px solid #48586a',
                    borderRadius: '50%',
                    width: '30px',
                    height: '30px',
                    color: '#8abfd1',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Volume2 size={15} />
                </button>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {(item.options || []).map((opt, idx) => {
                  const val = typeof item.correct === 'number' ? idx : opt;
                  const isSel = chosen === val;
                  const isOptCorrect = typeof item.correct === 'number' ? idx === item.correct : opt === item.answer;

                  let bg = '#33404e';
                  let border = '1px solid #48586a';
                  let textColor = 'var(--text-body)';

                  if (!submitted && isSel) {
                    bg = '#2b404c';
                    border = '2px solid #6ba6b8';
                    textColor = '#eef4f7';
                  } else if (submitted && isOptCorrect) {
                    bg = '#253c34';
                    border = '2px solid #68a381';
                    textColor = '#c8e6d5';
                  } else if (submitted && isSel && !isOptCorrect) {
                    bg = '#3f272a';
                    border = '2px solid #c26a6d';
                    textColor = '#f2cfd1';
                  }

                  return (
                    <button
                      key={idx}
                      disabled={submitted}
                      onClick={() => {
                        sfx.playClick();
                        setAnswers(prev => ({ ...prev, [item.id]: val }));
                      }}
                      style={{
                        padding: '8px 13px',
                        borderRadius: '9px',
                        background: bg,
                        border,
                        color: textColor,
                        fontSize: '0.85rem',
                        fontWeight: isSel || (submitted && isOptCorrect) ? 700 : 500,
                        textAlign: 'left',
                        cursor: submitted ? 'default' : 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div
                  style={{
                    marginTop: '12px',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    background: isRight ? '#23352f' : '#352427',
                    border: isRight ? '1px solid #4c7f65' : '1px solid #8f4c50',
                    fontSize: '0.84rem',
                    lineHeight: 1.55
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontWeight: 800, color: isRight ? '#a3cfb6' : '#f2cfd1' }}>
                      {isRight ? <CheckCircle size={16} /> : <XCircle size={16} />}
                      {isRight ? 'Chính xác!' : `Chưa đúng — Đáp án chuẩn: ${correctText}`}
                    </span>
                    <button
                      onClick={() => handleSpeak(correctText)}
                      title="Nghe phát âm đáp án đúng"
                      style={{
                        background: '#27303a',
                        border: '1px solid #48586a',
                        borderRadius: '8px',
                        padding: '3px 8px',
                        color: '#a9d3e0',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <Volume2 size={13} />
                      <span>Nghe</span>
                    </button>
                  </div>
                  <div style={{ color: 'var(--text-body)' }}>
                    <strong style={{ color: '#d0a45c' }}>💡 Giải thích tại sao chọn:</strong> {item.explanation}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Action Bar */}
      <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          {!submitted ? (
            <button
              onClick={handleSubmit}
              disabled={answeredCount === 0}
              style={{
                background: answeredCount === 0 ? '#3a4654' : 'linear-gradient(135deg, #3c7d94 0%, #2d5f73 100%)',
                color: answeredCount === 0 ? 'var(--text-muted)' : '#eef4f7',
                border: answeredCount === 0 ? '1px solid #48586a' : '1px solid #6ba6b8',
                borderRadius: '10px',
                padding: '9px 18px',
                fontWeight: 800,
                fontSize: '0.88rem',
                cursor: answeredCount === 0 ? 'not-allowed' : 'pointer'
              }}
            >
              Nộp Bài &amp; Xem Giải Thích (+{points} pts)
            </button>
          ) : (
            <>
              <div
                style={{
                  background: correctCount === items.length ? '#253c34' : '#3b3324',
                  border: `1px solid ${correctCount === items.length ? '#4c7f65' : '#8c6d3b'}`,
                  color: correctCount === items.length ? '#c8e6d5' : '#f3dfb8',
                  padding: '8px 14px',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '0.88rem'
                }}
              >
                Kết quả: {correctCount} / {items.length} câu đúng
              </div>
              <button
                onClick={handleReset}
                style={{
                  background: '#33404e',
                  color: 'var(--text-body)',
                  border: '1px solid #48586a',
                  borderRadius: '10px',
                  padding: '8px 14px',
                  fontWeight: 700,
                  fontSize: '0.86rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <RotateCcw size={15} />
                <span>Làm Lại</span>
              </button>
            </>
          )}
        </div>

        {!submitted && (
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Hãy chọn câu trả lời rồi bấm Nộp Bài để xem đáp án và lời giải thích chi tiết.
          </span>
        )}
      </div>
    </div>
  );
}

export function GrammarTheoryPanel({ topic }) {
  if (!topic) return null;

  const handleSpeak = (text) => {
    sfx.playClick();
    speechService.speakSingleText(text);
  };

  return (
    <div
      className="glass-panel"
      style={{
        padding: '22px',
        borderRadius: '16px',
        marginBottom: '20px',
        background: 'linear-gradient(135deg, #27303a 0%, #24333d 100%)',
        border: '1px solid #4c7c8e'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', flexWrap: 'wrap' }}>
        <span className="badge-tag" style={{ background: '#2b404c', color: '#a9d3e0', border: '1px solid #4c7c8e' }}>
          <BookOpen size={13} />
          <span>LÝ THUYẾT NGỮ PHÁP • {topic.lesson}</span>
        </span>
      </div>

      <h3 style={{ margin: '0 0 10px 0', color: 'var(--text-main)', fontSize: '1.22rem', fontWeight: 800 }}>
        {topic.title}
      </h3>

      <p style={{ margin: '0 0 14px 0', color: 'var(--text-body)', fontSize: '0.92rem', lineHeight: 1.6 }}>
        {topic.summary}
      </p>

      {/* Formula Box */}
      <div
        style={{
          background: '#1e242b',
          border: '1px solid #4c7c8e',
          borderLeft: '4px solid #6ba6b8',
          borderRadius: '10px',
          padding: '12px 16px',
          marginBottom: '16px',
          fontSize: '0.9rem',
          color: '#c8e4ee',
          fontWeight: 700
        }}
      >
        📐 Công thức chuẩn: {topic.formula}
      </div>

      {/* Detailed Rules */}
      <div style={{ marginBottom: '16px' }}>
        <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#8abfd1', marginBottom: '8px' }}>
          📌 Quy tắc chi tiết cần nhớ:
        </div>
        <ul style={{ margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px', color: 'var(--text-body)', fontSize: '0.88rem', lineHeight: 1.6 }}>
          {topic.rules.map((rule, idx) => (
            <li key={idx}>{rule}</li>
          ))}
        </ul>
      </div>

      {/* Exceptions / Notes */}
      {Array.isArray(topic.exceptions) && topic.exceptions.length > 0 && (
        <div
          style={{
            background: '#3b3324',
            border: '1px solid #8c6d3b',
            borderRadius: '10px',
            padding: '12px 14px',
            marginBottom: '16px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.84rem', fontWeight: 800, color: '#f3dfb8', marginBottom: '6px' }}>
            <Lightbulb size={15} />
            <span>Trường hợp đặc biệt &amp; Bất quy tắc:</span>
          </div>
          <ul style={{ margin: 0, paddingLeft: '18px', color: '#ead8b8', fontSize: '0.85rem', lineHeight: 1.55, display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {topic.exceptions.map((ex, idx) => (
              <li key={idx}>{ex}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Examples */}
      <div style={{ marginBottom: '16px' }}>
        <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#a3cfb6', marginBottom: '8px' }}>
          💬 Ví dụ minh họa song ngữ (Bấm 🔊 để nghe):
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px' }}>
          {topic.examples.map((ex, idx) => (
            <div
              key={idx}
              style={{
                background: '#2f3a46',
                border: '1px solid #425060',
                borderRadius: '10px',
                padding: '10px 12px',
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: '8px'
              }}
            >
              <div>
                <div style={{ color: 'var(--text-main)', fontWeight: 700, fontSize: '0.88rem' }}>{ex.en}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '3px' }}>{ex.vi}</div>
                {ex.note && (
                  <div style={{ color: '#8abfd1', fontSize: '0.74rem', marginTop: '4px', fontWeight: 600 }}>
                    → {ex.note}
                  </div>
                )}
              </div>
              <button
                onClick={() => handleSpeak(ex.en)}
                title="Nghe phát âm ví dụ"
                style={{
                  background: '#27303a',
                  border: '1px solid #48586a',
                  borderRadius: '50%',
                  width: '30px',
                  height: '30px',
                  color: '#8abfd1',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <Volume2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Common Mistakes */}
      {Array.isArray(topic.commonMistakes) && topic.commonMistakes.length > 0 && (
        <div style={{ background: '#352427', border: '1px solid #8f4c50', borderRadius: '10px', padding: '12px 14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.84rem', fontWeight: 800, color: '#f2cfd1', marginBottom: '8px' }}>
            <AlertTriangle size={15} />
            <span>Lỗi sai thường gặp cần tránh:</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {topic.commonMistakes.map((m, idx) => (
              <div key={idx} style={{ fontSize: '0.84rem', lineHeight: 1.5, color: 'var(--text-body)' }}>
                <span style={{ color: '#e5a3a6', textDecoration: 'line-through', marginRight: '8px' }}>❌ {m.wrong}</span>
                <span style={{ color: '#a3cfb6', fontWeight: 700 }}>✅ {m.right}</span>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.79rem', marginTop: '2px' }}>↳ {m.reason}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
