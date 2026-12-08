import React, { useState } from 'react';
import { unit7Data } from '../data/unit7Data';
import { speechService } from '../services/speechService';
import { sfx } from '../services/soundEffects';
import { aiService } from '../services/aiEvaluationService';
import { AudioTrackCard } from './AudioTrackCard';
import { AiTutorModal } from './AiTutorModal';
import { Unit7WorkbookView } from './Unit7WorkbookView';
import { InteractiveExerciseBlock, GrammarTheoryPanel } from './InteractiveExerciseBlock';
import { VocabIllustration2D } from './VocabIllustration2D';
import {
  Compass, HeartPulse, Stethoscope, PenTool, Award, BookOpen,
  Volume2, Sparkles, Send
} from 'lucide-react';

const FALLBACK_HERO_IMG = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgODAwIDQwMCI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iIzI3MzAzYSIvPjx0ZXh0IHg9IjUwJSIgeT0iNDglIiBmaWxsPSIjZTVlOWYwIiBmb250LXNpemU9IjIyIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9ImJvbGQiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkNhbWJyaWRnZSBFbXBvd2VyIEIxPC90ZXh0Pjx0ZXh0IHg9IjUwJSIgeT0iNTglIiBmaWxsPSIjOGFiZmQxIiBmb250LXNpemU9IjE1IiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgdGV4dC1hbmNob3I9Im1pZGRsZSI+VW5pdCA3OiBDaGFuZ2VzPC90ZXh0Pjwvc3ZnPg==";

export function Unit7Hub({ onScoreUpdate }) {
  const [activeTab, setActiveTab] = useState('unit7A');
  const [blogDraft, setBlogDraft] = useState('');
  const [blogFeedback, setBlogFeedback] = useState(null);
  const [isGrading, setIsGrading] = useState(false);

  const sb = unit7Data.studentsBook;
  const tracks = unit7Data.audioTracks;

  const handleSpeak = (text) => {
    sfx.playClick();
    speechService.speakSingleText(text);
  };

  const handleGradeBlog = async () => {
    if (!blogDraft.trim() || isGrading) return;
    sfx.playClick();
    setIsGrading(true);
    try {
      const result = await aiService.evaluateWritingAsync(
        blogDraft,
        'Unit 7D Living to Change Blog (use time linkers: to begin with, at first, after that, after a while, then, soon, in the end; used to; comparatives)'
      );
      setBlogFeedback(result);
      if (typeof onScoreUpdate === 'function') onScoreUpdate(40);
      sfx.playCorrect();
    } catch {
      const localResult = aiService.evaluateWriting(blogDraft);
      setBlogFeedback(localResult);
      if (typeof onScoreUpdate === 'function') onScoreUpdate(30);
    } finally {
      setIsGrading(false);
    }
  };

  const tabs = [
    { id: 'unit7A', label: '1. Khởi Động & 7A', icon: Compass, badge: 'SB 67–69 • So Sánh & get' },
    { id: 'unit7B', label: '2. 7B Sức Khỏe & used to', icon: HeartPulse, badge: 'SB 70–71 • 1970s vs Today' },
    { id: 'unit7C', label: '3. 7C Khám Bác Sĩ', icon: Stethoscope, badge: 'SB 72–73 • Audio 07.10–16' },
    { id: 'unit7D', label: '4. 7D Viết Blog & Linkers', icon: PenTool, badge: 'SB 74–75 • Living to Change' },
    { id: 'review', label: '5. Ôn Tập & Wordpower', icon: Award, badge: 'SB 76 • change (N/V)' },
    { id: 'workbook', label: '6. 📕 Sách Bài Tập', icon: BookOpen, badge: 'Workbook Trọn Bộ p. 40–45' }
  ];

  return (
    <div style={{ animation: 'fadeIn 0.3s ease' }}>
      {/* HERO BANNER */}
      <div
        className="glass-panel"
        style={{
          padding: '26px',
          marginBottom: '22px',
          background: 'linear-gradient(135deg, #27303a 0%, #24353f 60%, #243632 100%)',
          border: '1px solid #426878',
          borderRadius: '18px'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '18px' }}>
          <div style={{ maxWidth: '760px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '10px' }}>
              <span className="badge-tag badge-b1">CAMBRIDGE EMPOWER B1 • UNIT 7</span>
              <span style={{ fontSize: '0.8rem', color: '#8abfd1', fontWeight: 700 }}>
                100% CẢ 2 SÁCH • 21 AUDIO MP3 + FULL TRANSCRIPT
              </span>
            </div>

            <h1 style={{ fontSize: '2.2rem', color: 'var(--text-main)', fontWeight: 800, margin: '0 0 10px 0' }}>
              Unit 7: Changes
            </h1>
            <p style={{ color: 'var(--text-body)', fontSize: '0.98rem', lineHeight: 1.65, margin: 0 }}>
              {unit7Data.meta.subtitle}. Mọi bài nghe đều hiển thị sẵn toàn bộ Transcript Anh–Việt; mọi bài tập đều cho bạn tự làm trước khi chấm điểm và hiện giải thích chi tiết lý do chọn đáp án.
            </p>

            <div style={{ display: 'flex', gap: '10px', marginTop: '14px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.8rem', background: '#2b404c', color: '#a9d3e0', padding: '4px 12px', borderRadius: '20px', border: '1px solid #426878' }}>
                🎧 21 Audio MP3 Gốc + Full Transcript
              </span>
              <span style={{ fontSize: '0.8rem', background: '#253c34', color: '#c8e6d5', padding: '4px 12px', borderRadius: '20px', border: '1px solid #4c7f65' }}>
                📐 Comparatives, Superlatives &amp; used to
              </span>
              <span style={{ fontSize: '0.8rem', background: '#3b3324', color: '#f3dfb8', padding: '4px 12px', borderRadius: '20px', border: '1px solid #8c6d3b' }}>
                🩺 At the Doctor’s &amp; Ordering Events
              </span>
            </div>
          </div>

          <div style={{ background: '#2f3a46', border: '1px solid #4c7c8e', borderRadius: '14px', padding: '14px 18px', textAlign: 'center', minWidth: '185px' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Độ Phủ Unit 7</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#8abfd1', marginTop: '4px' }}>100% ĐẦY ĐỦ</div>
            <div style={{ fontSize: '0.74rem', color: '#a3cfb6', marginTop: '2px' }}>SB pp. 67–76 &amp; WB pp. 40–45</div>
          </div>
        </div>
      </div>

      {/* BOOK SWITCHER (PROJECT_RULES Quy tắc 3) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px', marginBottom: '18px' }}>
        <button
          onClick={() => {
            sfx.playClick();
            if (activeTab === 'workbook') setActiveTab('unit7A');
          }}
          style={{
            background: activeTab !== 'workbook' ? 'linear-gradient(135deg, #28424e 0%, #273949 100%)' : '#2f3a46',
            border: activeTab !== 'workbook' ? '2px solid #4c8fa8' : '1px solid #3a4654',
            borderRadius: '14px',
            padding: '14px 18px',
            color: 'var(--text-main)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            transition: 'all 0.2s ease'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '1.7rem' }}>📘</span>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 800, fontSize: '0.96rem', color: activeTab !== 'workbook' ? '#8abfd1' : 'var(--text-body)' }}>
                SÁCH HỌC SINH (Student's Book)
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Trang 67–76 • 17 Audio Gốc (07.01–07.17)
              </div>
            </div>
          </div>
          {activeTab !== 'workbook' && (
            <span style={{ background: '#4c8fa8', color: '#eef4f7', fontSize: '0.72rem', fontWeight: 800, padding: '3px 8px', borderRadius: '6px' }}>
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
            background: activeTab === 'workbook' ? 'linear-gradient(135deg, #49302e 0%, #3d2e29 100%)' : '#2f3a46',
            border: activeTab === 'workbook' ? '2px solid #99503b' : '1px solid #3a4654',
            borderRadius: '14px',
            padding: '14px 18px',
            color: 'var(--text-main)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            transition: 'all 0.2s ease'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '1.7rem' }}>📕</span>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 800, fontSize: '0.96rem', color: activeTab === 'workbook' ? '#dfa092' : 'var(--text-body)' }}>
                SÁCH BÀI TẬP (Workbook) - ĐẦY ĐỦ 100%
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Trang 40–45 • 4 WB Audio (07.01–07.04)
              </div>
            </div>
          </div>
          <span style={{ background: activeTab === 'workbook' ? '#99503b' : '#473130', color: activeTab === 'workbook' ? '#eef4f7' : '#e6aba0', fontSize: '0.72rem', fontWeight: 800, padding: '3px 8px', borderRadius: '6px' }}>
            {activeTab === 'workbook' ? 'ĐANG HỌC' : 'MỞ WORKBOOK'}
          </span>
        </button>
      </div>

      {/* RESPONSIVE 6-TAB GRID */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
          gap: '10px',
          paddingBottom: '14px',
          marginBottom: '22px',
          borderBottom: '1px solid #3a4654'
        }}
      >
        {tabs.map((tab) => {
          const IconComponent = tab.icon;
          const isActive = activeTab === tab.id;
          const isWb = tab.id === 'workbook';
          return (
            <button
              key={tab.id}
              onClick={() => {
                sfx.playClick();
                setActiveTab(tab.id);
              }}
              style={{
                background: isActive
                  ? (isWb ? 'linear-gradient(135deg, #99503b 0%, #7d3f2e 100%)' : 'linear-gradient(135deg, #3c7d94 0%, #2d5f73 100%)')
                  : '#27303a',
                color: isActive ? '#eef4f7' : 'var(--text-body)',
                border: isActive ? (isWb ? '1px solid #c98578' : '1px solid #6ba6b8') : '1px solid #3a4654',
                borderRadius: '12px',
                padding: '11px 14px',
                fontWeight: 700,
                fontSize: '0.86rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '9px',
                transition: 'all 0.2s ease'
              }}
            >
              <IconComponent size={17} />
              <div style={{ textAlign: 'left' }}>
                <div>{tab.label}</div>
                <div style={{ fontSize: '0.68rem', opacity: 0.82, fontWeight: 500 }}>{tab.badge}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* ==================== TAB 1: GETTING STARTED & 7A ==================== */}
      {activeTab === 'unit7A' && (
        <div>
          {/* Getting Started p.67 */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '16px', marginBottom: '20px' }}>
            <span className="badge-tag badge-b1" style={{ marginBottom: '8px' }}>GETTING STARTED • p. 67</span>
            <h2 style={{ fontSize: '1.35rem', margin: '4px 0 14px 0', color: 'var(--text-main)' }}>
              Khởi Động: Học Hỏi &amp; Thay Đổi Qua Các Thế Hệ
            </h2>
            <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid #425060', marginBottom: '16px' }}>
              <img
                src={sb.gettingStarted.image}
                alt="Grandmother teaching granddaughter fly fishing"
                style={{ width: '100%', maxHeight: '340px', objectFit: 'cover', display: 'block' }}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = FALLBACK_HERO_IMG;
                }}
              />
              <div style={{ padding: '10px 14px', background: '#2f3a46', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                📸 {sb.gettingStarted.caption}
              </div>
            </div>
            <InteractiveExerciseBlock
              title="Bài tập Getting Started (1a & 1b — p. 67)"
              description="Quan sát ảnh và chọn câu trả lời phù hợp nhất:"
              items={sb.gettingStarted.questions}
              points={20}
              onScoreUpdate={onScoreUpdate}
            />
          </div>

          {/* 7A Reading: 6 Celebrity Quotes */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '16px', marginBottom: '20px' }}>
            <span className="badge-tag" style={{ background: '#2b404c', color: '#a9d3e0', border: '1px solid #4c7c8e', marginBottom: '8px' }}>
              7A READING • pp. 68–69
            </span>
            <h2 style={{ fontSize: '1.35rem', margin: '4px 0 14px 0', color: 'var(--text-main)' }}>
              6 Trích Dẫn Về Những Thay Đổi Cuộc Đời (a–f)
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '12px', marginBottom: '18px' }}>
              {sb.unit7A.quotes.map((q) => (
                <div key={q.letter} style={{ background: '#2f3a46', border: '1px solid #425060', borderRadius: '12px', padding: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <span style={{ fontWeight: 800, color: '#8abfd1', fontSize: '0.96rem' }}>
                      ({q.letter}) {q.person}
                    </span>
                    <button
                      onClick={() => handleSpeak(q.summaryEn)}
                      style={{ background: '#27303a', border: '1px solid #48586a', borderRadius: '50%', width: '28px', height: '28px', color: '#8abfd1', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                      <Volume2 size={14} />
                    </button>
                  </div>
                  <div style={{ fontSize: '0.76rem', color: '#f3dfb8', background: '#3b3324', border: '1px solid #8c6d3b', display: 'inline-block', padding: '2px 8px', borderRadius: '6px', marginBottom: '8px', fontWeight: 700 }}>
                    Từ khóa so sánh: {q.highlight}
                  </div>
                  <p style={{ margin: '0 0 6px 0', color: 'var(--text-main)', fontSize: '0.86rem', lineHeight: 1.55 }}>{q.summaryEn}</p>
                  <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.82rem', fontStyle: 'italic' }}>{q.summaryVi}</p>
                </div>
              ))}
            </div>

            <InteractiveExerciseBlock
              badge="7A READING 1b"
              title="Ex 1b: Ghép 6 sự kiện cuộc đời với đúng nhân vật (a–f)"
              items={sb.unit7A.reading1b}
              points={25}
              columns={2}
              onScoreUpdate={onScoreUpdate}
            />
            <InteractiveExerciseBlock
              badge="7A READING 1c"
              title="Ex 1c: Phân loại trích dẫn nói về cách sống vs sự thay đổi"
              items={sb.unit7A.reading1c}
              points={15}
              onScoreUpdate={onScoreUpdate}
            />
          </div>

          {/* 7A Grammar Theory + Audio 07.01 */}
          <GrammarTheoryPanel topic={unit7Data.grammarTheory[0]} />
          <AudioTrackCard track={tracks.sb_07_01} defaultShowTranscript={true} />

          <InteractiveExerciseBlock
            badge="7A GRAMMAR 2a"
            title="Ex 2a: Hoàn thành 6 ô bảng Comparatives & Superlatives (p. 68)"
            items={sb.unit7A.grammar2aTable}
            points={25}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="7A GRAMMAR 2b"
            title="Ex 2b: Hiểu nghĩa cấu trúc (not) as ... as từ trích dẫn của Jane Goodall"
            items={sb.unit7A.grammar2b}
            points={15}
            onScoreUpdate={onScoreUpdate}
          />

          <AudioTrackCard track={tracks.sb_07_02} defaultShowTranscript={true} />
          <InteractiveExerciseBlock
            badge="7A GRAMMAR 2d & 2e"
            title="Ex 2d: Chia dạng đúng của tính từ / trạng từ (8 câu — p. 68)"
            description="Làm đủ 8 câu trước rồi bấm Nộp Bài, sau đó đối chiếu với Audio 07.02 ở trên!"
            items={sb.unit7A.grammar2d}
            points={30}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />

          {/* 7A Listening 3b-3c Steven Adams & Selena Gomez */}
          <AudioTrackCard track={tracks.sb_07_03} defaultShowTranscript={true} />
          <InteractiveExerciseBlock
            badge="7A LISTENING 3c • p. 69"
            title="Ex 3c: Nghe câu chuyện Steven Adams & Selena Gomez — Chọn SA, SG hay B (Cả hai)"
            items={sb.unit7A.listening3c}
            points={30}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />

          {/* 7A Vocabulary get collocations */}
          <AudioTrackCard track={tracks.sb_07_04} defaultShowTranscript={true} />
          <InteractiveExerciseBlock
            badge="7A VOCABULARY 4a • p. 69"
            title="Ex 4a: Hoàn thành 5 câu với cụm động từ get (chia đúng thì)"
            items={sb.unit7A.vocab4a}
            points={25}
            onScoreUpdate={onScoreUpdate}
          />

          <AudioTrackCard track={tracks.sb_07_05} defaultShowTranscript={true} />
          <AudioTrackCard track={tracks.sb_07_06} defaultShowTranscript={true} />

          {/* Vocabulary Flashcards Grid */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '16px', marginBottom: '20px' }}>
            <h3 style={{ margin: '0 0 14px 0', color: 'var(--text-main)', fontSize: '1.15rem' }}>
              📚 Kho Từ Vựng Trọng Tâm Unit 7 (IPA + Ví dụ + Loa 🔊)
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
              {unit7Data.vocabulary.map((v) => (
                <div key={v.id} style={{ background: '#2f3a46', border: '1px solid #425060', borderRadius: '12px', padding: '14px' }}>
                  <VocabIllustration2D vocabId={v.id} label={v.word} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                    <div>
                      <div style={{ fontWeight: 800, color: 'var(--text-main)', fontSize: '1.02rem' }}>{v.word}</div>
                      <div style={{ fontSize: '0.78rem', color: '#8abfd1', fontFamily: 'monospace' }}>{v.ipa}</div>
                    </div>
                    <button
                      onClick={() => handleSpeak(`${v.word}. ${v.example}`)}
                      style={{ background: '#27303a', border: '1px solid #48586a', borderRadius: '50%', width: '30px', height: '30px', color: '#8abfd1', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                      <Volume2 size={15} />
                    </button>
                  </div>
                  <div style={{ color: '#a3cfb6', fontWeight: 700, fontSize: '0.86rem', margin: '6px 0' }}>{v.meaning}</div>
                  <div style={{ color: 'var(--text-body)', fontSize: '0.8rem', lineHeight: 1.45 }}>“{v.example}”</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '6px' }}>{v.category} • {v.bookRef}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: 7B HEALTH & USED TO ==================== */}
      {activeTab === 'unit7B' && (
        <div>
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '16px', marginBottom: '20px' }}>
            <span className="badge-tag badge-b1" style={{ marginBottom: '8px' }}>7B READING • pp. 70–71</span>
            <h2 style={{ fontSize: '1.35rem', margin: '4px 0 14px 0', color: 'var(--text-main)' }}>
              Health: 1970s and TODAY — Sức Khỏe 50 Năm Trước vs Ngày Nay
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px', marginBottom: '18px' }}>
              {sb.unit7B.articleSections.map((sec, idx) => (
                <div key={idx} style={{ background: '#2f3a46', border: '1px solid #425060', borderRadius: '12px', padding: '14px' }}>
                  <div style={{ fontWeight: 800, color: '#8abfd1', fontSize: '0.96rem', marginBottom: '6px' }}>{sec.heading}</div>
                  <div style={{ fontSize: '0.78rem', background: '#3b3324', color: '#f3dfb8', border: '1px solid #8c6d3b', padding: '4px 8px', borderRadius: '6px', marginBottom: '8px', fontWeight: 700 }}>
                    📊 {sec.stats}
                  </div>
                  <p style={{ margin: '0 0 6px 0', color: 'var(--text-main)', fontSize: '0.85rem', lineHeight: 1.55 }}>{sec.summaryEn}</p>
                  <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.8rem', fontStyle: 'italic' }}>{sec.summaryVi}</p>
                </div>
              ))}
            </div>

            <InteractiveExerciseBlock
              badge="7B READING 1b–1c"
              title="Ex 1b & 1c: Đánh dấu True (T) hay False (F) về thập niên 1970"
              items={sb.unit7B.reading1b}
              points={20}
              columns={2}
              onScoreUpdate={onScoreUpdate}
            />
            <InteractiveExerciseBlock
              badge="7B READING 1d"
              title="Ex 1d: 8 Câu hỏi đọc hiểu chi tiết bài Health: 1970s and TODAY"
              items={sb.unit7B.reading1d}
              points={35}
              columns={2}
              onScoreUpdate={onScoreUpdate}
            />
          </div>

          <InteractiveExerciseBlock
            badge="7B VOCABULARY 2a"
            title="Ex 2a: Phân loại cụm từ sức khỏe vào 3 nhóm (Food / Exercise / Health problems)"
            items={sb.unit7B.vocab2aCategories}
            points={20}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />

          <AudioTrackCard track={tracks.sb_07_07} defaultShowTranscript={true} />
          <InteractiveExerciseBlock
            badge="7B VOCABULARY 2b • p. 71"
            title="Ex 2b: Hoàn thành 9 câu với cụm từ chủ đề Health collocations"
            items={sb.unit7B.vocab2b}
            points={30}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />

          {/* 7B Grammar Theory used to + Audio 07.08 & 07.09 */}
          <GrammarTheoryPanel topic={unit7Data.grammarTheory[1]} />
          <AudioTrackCard track={tracks.sb_07_08} defaultShowTranscript={true} />
          <AudioTrackCard track={tracks.sb_07_09} defaultShowTranscript={true} />

          <InteractiveExerciseBlock
            badge="7B GRAMMAR 3b"
            title="Ex 3b: Hoàn thành quy tắc khẳng định và phủ định của used to"
            items={sb.unit7B.grammar3bRule}
            points={15}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="7B GRAMMAR 3e • p. 71"
            title="Ex 3e: Hoàn thành 6 câu dùng used to / didn’t use to"
            items={sb.unit7B.grammar3e}
            points={25}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
        </div>
      )}

      {/* ==================== TAB 3: 7C EVERYDAY ENGLISH ==================== */}
      {activeTab === 'unit7C' && (
        <div>
          <GrammarTheoryPanel topic={unit7Data.grammarTheory[2]} />

          <div className="glass-panel" style={{ padding: '22px', borderRadius: '16px', marginBottom: '20px' }}>
            <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid #425060', marginBottom: '16px' }}>
              <img
                src="/extracted_images/unit7_p72_doctor.jpg"
                alt="Leo talking to Dr Evans about his backache"
                style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', display: 'block' }}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = FALLBACK_HERO_IMG;
                }}
              />
              <div style={{ padding: '10px 14px', background: '#2f3a46', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                🩺 Minh họa 7C Everyday English (p. 72): Leo đi khám Bác sĩ Evans vì đau lưng kéo dài.
              </div>
            </div>
            <InteractiveExerciseBlock
              badge="7C VOCABULARY 1a–1b"
              title="Ex 1a & 1b: Ghép triệu chứng sức khỏe với cách xử lý phù hợp"
              items={sb.unit7C.vocab1ab}
              points={20}
              columns={2}
              onScoreUpdate={onScoreUpdate}
            />
          </div>

          <AudioTrackCard track={tracks.sb_07_10} defaultShowTranscript={true} isVideo={true} />
          <InteractiveExerciseBlock
            badge="7C LISTENING PART 1 • 2a–2b"
            title="Ex 2a & 2b: Nghe phần 1 cuộc khám bệnh của Leo và trả lời câu hỏi"
            items={sb.unit7C.listening2ab}
            points={20}
            onScoreUpdate={onScoreUpdate}
          />

          <AudioTrackCard track={tracks.sb_07_11} defaultShowTranscript={true} />
          <InteractiveExerciseBlock
            badge="7C USEFUL LANGUAGE 3a"
            title="Ex 3a: Hoàn thành 5 câu mô tả triệu chứng của Leo"
            items={sb.unit7C.useful3a}
            points={20}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />

          <AudioTrackCard track={tracks.sb_07_12} defaultShowTranscript={true} isVideo={true} />
          <InteractiveExerciseBlock
            badge="7C LISTENING PART 2 • 4a"
            title="Ex 4a: Bác sĩ khuyên Leo NÊN (✓) hay KHÔNG NÊN (✗) làm gì?"
            items={sb.unit7C.listening4a}
            points={25}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="7C LISTENING PART 2 • 4b"
            title="Ex 4b: Đánh dấu True (T) hay False (F) — 6 câu chi tiết đơn thuốc & lối sống"
            items={sb.unit7C.listening4b}
            points={25}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />

          <AudioTrackCard track={tracks.sb_07_13} defaultShowTranscript={true} />
          <InteractiveExerciseBlock
            badge="7C CONVERSATION SKILLS 5a"
            title="Ex 5a: Phân biệt cụm cảm thán Nhẹ nhõm (Relief) vs Lo lắng (Concern)"
            items={sb.unit7C.convSkills5a}
            points={15}
            onScoreUpdate={onScoreUpdate}
          />

          <AudioTrackCard track={tracks.sb_07_14} defaultShowTranscript={true} />
          <InteractiveExerciseBlock
            badge="7C USEFUL LANGUAGE 6a"
            title="Ex 6a: Nối 7 câu hỏi của bác sĩ với câu trả lời tương ứng của Leo"
            items={sb.unit7C.useful6a}
            points={25}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />

          <AudioTrackCard track={tracks.sb_07_15} defaultShowTranscript={true} />
          <InteractiveExerciseBlock
            badge="7C USEFUL LANGUAGE 6b"
            title="Ex 6b: Nghe từng câu hỏi bác sĩ (07.15) và chọn câu trả lời đúng nhất"
            items={sb.unit7C.useful6b}
            points={25}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />

          <AudioTrackCard track={tracks.sb_07_16} defaultShowTranscript={true} />
          <InteractiveExerciseBlock
            badge="7C PRONUNCIATION 7a–7b"
            title="Ex 7a & 7b: Xác định ngữ điệu đi lên (↗) hay đi xuống (↘) ở cuối câu hỏi"
            items={sb.unit7C.pron7ab}
            points={25}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
        </div>
      )}

      {/* ==================== TAB 4: 7D SKILLS FOR WRITING ==================== */}
      {activeTab === 'unit7D' && (
        <div>
          <AudioTrackCard track={tracks.sb_07_17} defaultShowTranscript={true} />
          <InteractiveExerciseBlock
            badge="7D LISTENING 1b–1c • p. 74"
            title="Ex 1b & 1c: Tổng hợp vấn đề & kết quả thay đổi của Jeff, Silvia và Lucas"
            items={sb.unit7D.listening1c}
            points={25}
            onScoreUpdate={onScoreUpdate}
          />

          <div className="glass-panel" style={{ padding: '22px', borderRadius: '16px', marginBottom: '20px' }}>
            <span className="badge-tag badge-b1" style={{ marginBottom: '8px' }}>7D READING • pp. 74–75</span>
            <h2 style={{ fontSize: '1.3rem', margin: '4px 0 12px 0', color: 'var(--text-main)' }}>
              {sb.unit7D.samBlogBrief.title}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '16px', marginBottom: '16px' }}>
              <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid #425060' }}>
                <img
                  src={sb.unit7D.image}
                  alt="Sam running outdoors after quitting smoking"
                  style={{ width: '100%', height: '240px', objectFit: 'cover', display: 'block' }}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_HERO_IMG;
                  }}
                />
              </div>
              <div style={{ background: '#2f3a46', border: '1px solid #425060', borderRadius: '12px', padding: '14px' }}>
                <ul style={{ margin: 0, paddingLeft: '18px', color: 'var(--text-body)', fontSize: '0.88rem', lineHeight: 1.65, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {sb.unit7D.samBlogBrief.points.map((pt, idx) => (
                    <li key={idx}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>

            <InteractiveExerciseBlock
              badge="7D READING 2b"
              title="Ex 2b: Đánh dấu True (T) hay False (F) về hành trình của Sam"
              items={sb.unit7D.reading2b}
              points={25}
              columns={2}
              onScoreUpdate={onScoreUpdate}
            />
          </div>

          <GrammarTheoryPanel topic={unit7Data.grammarTheory[3]} />

          <InteractiveExerciseBlock
            badge="7D WRITING SKILLS 3a–3b"
            title="Ex 3a & 3b: Nắm vững quy tắc dùng từ nối trình tự thời gian"
            items={sb.unit7D.writing3ab}
            points={20}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="7D WRITING SKILLS 3c • p. 75"
            title="Ex 3c: Hoàn thành câu chuyện 'I stopped drinking coffee' với từ nối thời gian"
            items={sb.unit7D.writing3c}
            points={25}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="7D WRITING SKILLS 3d • p. 75"
            title="Ex 3d: Hoàn thành câu chuyện 'Learning to swim' (6 chỗ trống)"
            items={sb.unit7D.writing3dSwim}
            points={25}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />

          {/* AI Writing Studio 7D Ex 4 */}
          <div className="glass-panel" style={{ padding: '22px', borderRadius: '16px', marginBottom: '20px' }}>
            <span className="badge-tag" style={{ background: '#2b404c', color: '#a9d3e0', border: '1px solid #4c7c8e', marginBottom: '8px' }}>
              7D WRITING 4 • AI GRADER
            </span>
            <h3 style={{ margin: '4px 0 8px 0', color: 'var(--text-main)', fontSize: '1.15rem' }}>
              Ex 4: Viết bài blog "Living to Change" về một thay đổi khó khăn của bạn
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.86rem', margin: '0 0 12px 0' }}>
              Hãy sử dụng ít nhất 4 từ nối (<em>To begin with, At first, After that, Soon, After a while, Then, In the end</em>) và cấu trúc <em>used to / comparatives</em>.
            </p>
            <textarea
              rows={6}
              value={blogDraft}
              onChange={(e) => setBlogDraft(e.target.value)}
              placeholder="About two years ago, I used to ... To begin with, I decided to ... After that, ... In the end, ..."
              style={{
                width: '100%',
                background: '#1e242b',
                border: '1px solid #48586a',
                borderRadius: '12px',
                padding: '12px 14px',
                color: 'var(--text-main)',
                fontSize: '0.9rem',
                lineHeight: 1.6,
                outline: 'none',
                marginBottom: '12px',
                fontFamily: 'inherit'
              }}
            />
            <button
              onClick={handleGradeBlog}
              disabled={isGrading || !blogDraft.trim()}
              style={{
                background: isGrading || !blogDraft.trim() ? '#3a4654' : 'linear-gradient(135deg, #3c7d94 0%, #2d5f73 100%)',
                color: '#eef4f7',
                border: '1px solid #6ba6b8',
                borderRadius: '10px',
                padding: '10px 18px',
                fontWeight: 800,
                cursor: isGrading || !blogDraft.trim() ? 'not-allowed' : 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Sparkles size={16} />
              <span>{isGrading ? 'AI đang chấm bài...' : 'Chấm Điểm Blog Với AI (+40 pts)'}</span>
              <Send size={14} />
            </button>

            {blogFeedback && (
              <div style={{ marginTop: '14px', background: '#253c34', border: '1px solid #4c7f65', borderRadius: '12px', padding: '14px', color: 'var(--text-main)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                <div style={{ fontWeight: 800, color: '#c8e6d5', marginBottom: '6px' }}>
                  🎯 Điểm đánh giá B1: {blogFeedback.score || '8.0/10'}
                </div>
                <div style={{ whiteSpace: 'pre-line', color: 'var(--text-body)' }}>
                  {blogFeedback.feedback || blogFeedback.summary || 'Bài viết có bố cục rõ ràng và vận dụng tốt từ nối trình tự thời gian!'}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== TAB 5: REVIEW & EXTENSION p. 76 ==================== */}
      {activeTab === 'review' && (
        <div>
          <GrammarTheoryPanel topic={unit7Data.grammarTheory[4]} />

          <InteractiveExerciseBlock
            badge="REVIEW p. 76 • 1a"
            title="1a. Grammar: Hoàn thành câu so sánh hơn & so sánh nhất (Hotels, Speakers, Fans)"
            items={sb.reviewP76.grammar1a}
            points={25}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="REVIEW p. 76 • 1b"
            title="1b. Grammar: Hoàn thành đoạn văn 'Thirty years ago...' với used to"
            items={sb.reviewP76.grammar1b}
            points={25}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="REVIEW p. 76 • 2a"
            title="2a. Vocabulary: Hoàn thành 5 câu với cụm động từ get"
            items={sb.reviewP76.vocab2a}
            points={20}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="REVIEW p. 76 • 2b"
            title="2b. Vocabulary: Nối 5 vế câu chủ đề Sức khỏe (Health collocations)"
            items={sb.reviewP76.vocab2b}
            points={20}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="WORDPOWER p. 76 • 3a–3b"
            title="3a & 3b. Wordpower 'change': Phân biệt Danh từ (N) vs Động từ (V) & Nghĩa"
            items={sb.reviewP76.wordpower3a}
            points={30}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="WORDPOWER p. 76 • 3c"
            title="3c. Wordpower 'change': Hoàn thành 7 câu với cụm từ phù hợp"
            items={sb.reviewP76.wordpower3c}
            points={30}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
        </div>
      )}

      {/* ==================== TAB 6: WORKBOOK (pp. 40–45) ==================== */}
      {activeTab === 'workbook' && (
        <Unit7WorkbookView onScoreUpdate={onScoreUpdate} />
      )}

      <AiTutorModal currentTab={`Unit 7: Changes (${activeTab})`} />
    </div>
  );
}
