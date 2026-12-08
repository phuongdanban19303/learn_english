import React, { useState } from 'react';
import { unit7Data } from '../data/unit7Data';
import { speechService } from '../services/speechService';
import { sfx } from '../services/soundEffects';
import { aiService } from '../services/aiEvaluationService';
import { AudioTrackCard } from './AudioTrackCard';
import { InteractiveExerciseBlock } from './InteractiveExerciseBlock';
import { Sparkles, Send, Volume2 } from 'lucide-react';

const FALLBACK_SVG = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgODAwIDQwMCI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iIzI3MzAzYSIvPjx0ZXh0IHg9IjUwJSIgeT0iNDglIiBmaWxsPSIjZTVlOWYwIiBmb250LXNpemU9IjIyIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9ImJvbGQiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkNhbWJyaWRnZSBFbXBvd2VyIEIxPC90ZXh0Pjx0ZXh0IHg9IjUwJSIgeT0iNTglIiBmaWxsPSIjZGZhMDkyIiBmb250LXNpemU9IjE1IiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgdGV4dC1hbmNob3I9Im1pZGRsZSI+VW5pdCA3IFdvcmtib29rIChwcC4gNDAtNDUpPC90ZXh0Pjwvc3ZnPg==";

export function Unit7WorkbookView({ onScoreUpdate }) {
  const [currentPage, setCurrentPage] = useState('p40');
  const [sophiaBlog, setSophiaBlog] = useState('');
  const [sophiaFeedback, setSophiaFeedback] = useState(null);
  const [kimiEssay, setKimiEssay] = useState('');
  const [kimiFeedback, setKimiFeedback] = useState(null);

  const wb = unit7Data.workbook;
  const tracks = unit7Data.audioTracks;

  const pages = [
    { id: 'p40', label: 'Trang 40 (7A)', sub: 'Comparatives & get' },
    { id: 'p41', label: 'Trang 41 (7B)', sub: 'Health & used to' },
    { id: 'p42', label: 'Trang 42 (7C)', sub: 'Doctor & WB 07.01–03' },
    { id: 'p43', label: 'Trang 43 (7D)', sub: 'NICOLA123 & Top Chef' },
    { id: 'p44', label: 'Trang 44 (Reading)', sub: 'Kimi Tanaka (100 yrs)' },
    { id: 'p45', label: 'Trang 45 (Review)', sub: 'WB 07.04 & Review' }
  ];

  const handleGrade = (text, prompt, setFb) => {
    if (!text.trim()) return;
    sfx.playCorrect();
    const res = aiService.evaluateWriting(text, prompt);
    setFb(res);
    if (typeof onScoreUpdate === 'function') onScoreUpdate(30);
  };

  return (
    <div style={{ animation: 'fadeIn 0.3s ease' }}>
      {/* HEADER BANNER WORKBOOK */}
      <div
        className="glass-panel"
        style={{
          padding: '24px',
          marginBottom: '20px',
          background: 'linear-gradient(135deg, #342b2d 0%, #2b2933 100%)',
          border: '1px solid #9e675d',
          borderRadius: '16px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
              <span className="badge-tag" style={{ background: '#99503b', color: '#eef4f7', fontWeight: 800 }}>
                📕 SÁCH BÀI TẬP WORKBOOK UNIT 7
              </span>
              <span style={{ color: '#e6aba0', fontSize: '0.82rem', fontWeight: 700 }}>
                TRỌN BỘ 6 TRANG (p. 40 – p. 45)
              </span>
            </div>
            <h2 style={{ fontSize: '1.5rem', color: 'var(--text-main)', margin: 0, fontWeight: 800 }}>
              100% Bài Tập Tương Tác Workbook Unit 7: Changes
            </h2>
            <p style={{ color: 'var(--text-body)', fontSize: '0.88rem', margin: '6px 0 0 0' }}>
              Đầy đủ 100% bài tập từ p. 40 đến p. 45 kèm 4 Audio WB gốc (07.01–07.04) hiện sẵn Full Transcript. Tất cả câu hỏi đều ẩn đáp án trước khi nộp và giải thích chi tiết sau khi chấm.
            </p>
          </div>

          <div style={{ background: '#473130', border: '1px solid #9e675d', borderRadius: '12px', padding: '12px 20px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.74rem', color: '#e6aba0', fontWeight: 700, textTransform: 'uppercase' }}>Quy Mô Workbook</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#dfa092' }}>6 TRANG • 100%</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Tự làm + Giải thích chi tiết</div>
          </div>
        </div>

        {/* PAGE SELECTOR */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))', gap: '8px', marginTop: '18px' }}>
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
                  border: isCur ? '1px solid #c98578' : '1px solid #3a4654',
                  borderRadius: '10px',
                  padding: '10px 12px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{ fontWeight: 800, fontSize: '0.86rem' }}>{p.label}</div>
                <div style={{ fontSize: '0.74rem', color: isCur ? '#edd7d3' : 'var(--text-muted)', marginTop: '2px' }}>
                  {p.sub}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================== PAGE 40 (7A) ==================== */}
      {currentPage === 'p40' && (
        <div>
          <div className="glass-panel" style={{ padding: '20px', borderRadius: '16px', marginBottom: '20px' }}>
            <span className="badge-tag" style={{ background: '#4c8fa8', color: '#eef4f7', marginBottom: '8px' }}>WORKBOOK p. 40 • 7A</span>
            <h3 style={{ margin: '4px 0 12px 0', color: 'var(--text-main)' }}>
              Bảng dữ liệu so sánh: London, New York &amp; Buenos Aires (Dùng cho bài 1a)
            </h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
                <thead>
                  <tr style={{ background: '#2f3a46', color: '#8abfd1' }}>
                    <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #425060' }}>Chỉ số</th>
                    <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #425060' }}>London</th>
                    <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #425060' }}>New York</th>
                    <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #425060' }}>Buenos Aires</th>
                  </tr>
                </thead>
                <tbody>
                  {wb.p40_7A.cityTable.map((row, idx) => (
                    <tr key={idx} style={{ background: idx % 2 === 0 ? '#27303a' : '#2c3642', color: 'var(--text-body)' }}>
                      <td style={{ padding: '9px 10px', border: '1px solid #3a4654', fontWeight: 700, color: 'var(--text-main)' }}>{row.metric}</td>
                      <td style={{ padding: '9px 10px', border: '1px solid #3a4654' }}>{row.london}</td>
                      <td style={{ padding: '9px 10px', border: '1px solid #3a4654' }}>{row.newYork}</td>
                      <td style={{ padding: '9px 10px', border: '1px solid #3a4654' }}>{row.buenosAires}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <InteractiveExerciseBlock
            badge="WB p. 40 • 1a Grammar"
            title="1a. Dựa vào bảng trên, chia dạng đúng của tính từ trong ngoặc (8 câu)"
            items={wb.p40_7A.grammar1a}
            points={30}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="WB p. 40 • 1b Grammar"
            title="1b. Sắp xếp các từ thành câu so sánh hoàn chỉnh (8 câu)"
            items={wb.p40_7A.grammar1b}
            points={35}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="WB p. 40 • 2a Vocabulary"
            title="2a. Chọn cụm từ đúng với động từ get (8 câu)"
            items={wb.p40_7A.vocab2a}
            points={25}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="WB p. 40 • 2b Vocabulary"
            title="2b. Hoàn thành 7 câu với dạng đúng của cụm động từ get"
            items={wb.p40_7A.vocab2b}
            points={25}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
        </div>
      )}

      {/* ==================== PAGE 41 (7B) ==================== */}
      {currentPage === 'p41' && (
        <div>
          <InteractiveExerciseBlock
            badge="WB p. 41 • 1a Vocabulary"
            title="1a. Nối 1–8 với a–h tạo thành câu đúng về Sức khỏe (Health collocations)"
            items={wb.p41_7B.vocab1a}
            points={30}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="WB p. 41 • 1b Vocabulary"
            title="1b. Hoàn thành 8 câu bằng từ vựng trong hộp"
            items={wb.p41_7B.vocab1b}
            points={25}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="WB p. 41 • 2a Grammar"
            title="2a. Sửa 10 cụm dùng sai 'used to' trong đoạn văn 'Twenty years ago, when I was a student...'"
            description="Tự chọn phương án sửa đúng cho từng cụm in đậm (1–10) trước khi nộp bài:"
            items={wb.p41_7B.grammar2a}
            points={35}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="WB p. 41 • 2b Grammar"
            title="2b. Hoàn thành 8 câu với dạng đúng của used to (khẳng định, phủ định, câu hỏi)"
            items={wb.p41_7B.grammar2b}
            points={30}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
        </div>
      )}

      {/* ==================== PAGE 42 (7C) ==================== */}
      {currentPage === 'p42' && (
        <div>
          <AudioTrackCard track={tracks.wb_07_01} defaultShowTranscript={true} />
          <InteractiveExerciseBlock
            badge="WB p. 42 • 1a & 1b"
            title="1a. Nối 8 câu nói của bác sĩ với phản hồi phù hợp của bệnh nhân (a–h)"
            items={wb.p42_7C.useful1a}
            points={30}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />

          <AudioTrackCard track={tracks.wb_07_02} defaultShowTranscript={true} />
          <InteractiveExerciseBlock
            badge="WB p. 42 • 1c & 1d"
            title="1c. Hoàn thành 10 câu giao tiếp tại phòng khám với từ trong hộp"
            items={wb.p42_7C.useful1c}
            points={30}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />

          <InteractiveExerciseBlock
            badge="WB p. 42 • 1e"
            title="1e. Sắp xếp đúng thứ tự 8 câu hội thoại khám chấn thương tay"
            description="Câu 1 mở đầu là: 'So, what brings you here today?' — Hãy chọn đúng câu tiếp theo từ vị trí số 2 đến số 8:"
            items={wb.p42_7C.order1e}
            points={30}
            onScoreUpdate={onScoreUpdate}
          />

          <AudioTrackCard track={tracks.wb_07_03} defaultShowTranscript={true} />
          <InteractiveExerciseBlock
            badge="WB p. 42 • 2a Pronunciation"
            title="2a. Nghe WB Audio 07.03 và chọn ngữ điệu đi lên (↗) hay đi xuống (↘) ở cuối câu"
            items={wb.p42_7C.pron2a}
            points={30}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
        </div>
      )}

      {/* ==================== PAGE 43 (7D) ==================== */}
      {currentPage === 'p43' && (
        <div>
          <div className="glass-panel" style={{ padding: '20px', borderRadius: '16px', marginBottom: '20px' }}>
            <span className="badge-tag" style={{ background: '#4c8fa8', color: '#eef4f7', marginBottom: '8px' }}>WB p. 43 • 7D READING</span>
            <h3 style={{ margin: '4px 0 10px 0', color: 'var(--text-main)' }}>{wb.p43_7D.nicolaBrief.title}</h3>
            <ul style={{ margin: 0, paddingLeft: '18px', color: 'var(--text-body)', fontSize: '0.88rem', lineHeight: 1.65, display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {wb.p43_7D.nicolaBrief.points.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>
          </div>

          <InteractiveExerciseBlock
            badge="WB p. 43 • 1a Reading"
            title="1a. Chọn 1 nhận định ĐÚNG về blog của Nicola"
            items={wb.p43_7D.reading1a}
            points={15}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="WB p. 43 • 1b Reading"
            title="1b. Đánh dấu True (T) hay False (F) — 5 câu về Nicola"
            items={wb.p43_7D.reading1b}
            points={25}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="WB p. 43 • 2a Writing Skills"
            title="2a. 'How I became a top chef' — Điền 6 từ nối trình tự thời gian"
            items={wb.p43_7D.writing2aChef}
            points={25}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />

          <div className="glass-panel" style={{ padding: '20px', borderRadius: '16px', marginBottom: '20px' }}>
            <span className="badge-tag" style={{ background: '#2b404c', color: '#a9d3e0', border: '1px solid #4c7c8e', marginBottom: '8px' }}>WB p. 43 • 3a WRITING</span>
            <h3 style={{ margin: '4px 0 8px 0', color: 'var(--text-main)' }}>3a. Viết bài blog của Sophia (Đổi từ xe buýt sang xe đạp đi làm)</h3>
            <div style={{ background: '#2f3a46', border: '1px solid #425060', borderRadius: '10px', padding: '12px', fontSize: '0.84rem', color: 'var(--text-body)', marginBottom: '12px' }}>
              📝 <strong>Ghi chú gốc:</strong> {wb.p43_7D.writing3aNotes}
            </div>
            <textarea
              rows={5}
              value={sophiaBlog}
              onChange={(e) => setSophiaBlog(e.target.value)}
              placeholder="Two years ago, I used to go to work by bus... At first, I was frightened on the road... After that, ... In the end, ..."
              style={{ width: '100%', background: '#1e242b', border: '1px solid #48586a', borderRadius: '10px', padding: '12px', color: 'var(--text-main)', fontSize: '0.88rem', marginBottom: '10px', fontFamily: 'inherit' }}
            />
            <button
              onClick={() => handleGrade(sophiaBlog, 'Sophia cycling blog using time linkers and used to', setSophiaFeedback)}
              disabled={!sophiaBlog.trim()}
              style={{ background: !sophiaBlog.trim() ? '#3a4654' : 'linear-gradient(135deg, #3c7d94, #2d5f73)', color: '#eef4f7', border: '1px solid #6ba6b8', borderRadius: '10px', padding: '9px 16px', fontWeight: 700, cursor: !sophiaBlog.trim() ? 'not-allowed' : 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <Sparkles size={15} />
              <span>Chấm Bài Viết Sophia (+30 pts)</span>
              <Send size={13} />
            </button>
            {sophiaFeedback && (
              <div style={{ marginTop: '12px', background: '#253c34', border: '1px solid #4c7f65', borderRadius: '10px', padding: '12px', fontSize: '0.84rem', color: 'var(--text-body)' }}>
                <strong style={{ color: '#c8e6d5' }}>🎯 Nhận xét:</strong> {sophiaFeedback.feedback || sophiaFeedback.summary}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== PAGE 44 (READING EXTENSION) ==================== */}
      {currentPage === 'p44' && (
        <div>
          <div className="glass-panel" style={{ padding: '20px', borderRadius: '16px', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', marginBottom: '14px' }}>
              <img
                src="/extracted_images/unit7_p67_fishing.jpg"
                alt="Remembering the Past"
                style={{ width: '110px', height: '110px', objectFit: 'cover', borderRadius: '10px', border: '1px solid #425060' }}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = FALLBACK_SVG;
                }}
              />
              <div style={{ flex: 1 }}>
                <span className="badge-tag" style={{ background: '#4c8fa8', color: '#eef4f7', marginBottom: '6px' }}>WB p. 44 • READING EXTENSION</span>
                <h3 style={{ margin: '2px 0 6px 0', color: 'var(--text-main)' }}>{wb.p44_ReadingExt.kimiBrief.title}</h3>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '10px' }}>
              {wb.p44_ReadingExt.kimiBrief.paragraphs.map((p) => (
                <div key={p.num} style={{ background: '#2f3a46', border: '1px solid #425060', borderRadius: '10px', padding: '12px', fontSize: '0.85rem', color: 'var(--text-body)', lineHeight: 1.55 }}>
                  <div style={{ fontWeight: 800, color: '#8abfd1', marginBottom: '4px' }}>Paragraph {p.num}</div>
                  {p.summary}
                </div>
              ))}
            </div>
          </div>

          <InteractiveExerciseBlock
            badge="WB p. 44 • 1a"
            title="1a. Nối 4 đoạn văn (1–4) với 4 tiêu đề (a–d)"
            items={wb.p44_ReadingExt.reading1a}
            points={20}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="WB p. 44 • 1b"
            title="1b. Chọn dạng đúng (Hiện tại vs Quá khứ) theo quan điểm cụ Kimi"
            items={wb.p44_ReadingExt.reading1b}
            points={25}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="WB p. 44 • 1c"
            title="1c. 5 Câu hỏi trắc nghiệm đọc hiểu chi tiết bài Remembering the Past"
            items={wb.p44_ReadingExt.reading1c}
            points={25}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />

          <div className="glass-panel" style={{ padding: '20px', borderRadius: '16px', marginBottom: '20px' }}>
            <h3 style={{ margin: '0 0 8px 0', color: 'var(--text-main)' }}>1d. Viết đoạn văn về sự thay đổi trong cuộc sống của bạn sau 10 năm qua</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem', margin: '0 0 10px 0' }}>
              Gợi ý: giáo dục/công việc, nơi sống, sức khỏe &amp; thể chất (dùng <em>used to</em> và <em>comparatives</em>).
            </p>
            <textarea
              rows={4}
              value={kimiEssay}
              onChange={(e) => setKimiEssay(e.target.value)}
              placeholder="Ten years ago, I used to live in ... Now my life is much busier and healthier..."
              style={{ width: '100%', background: '#1e242b', border: '1px solid #48586a', borderRadius: '10px', padding: '12px', color: 'var(--text-main)', fontSize: '0.88rem', marginBottom: '10px', fontFamily: 'inherit' }}
            />
            <button
              onClick={() => handleGrade(kimiEssay, '10 years personal change essay using used to', setKimiFeedback)}
              disabled={!kimiEssay.trim()}
              style={{ background: !kimiEssay.trim() ? '#3a4654' : 'linear-gradient(135deg, #3c7d94, #2d5f73)', color: '#eef4f7', border: '1px solid #6ba6b8', borderRadius: '10px', padding: '9px 16px', fontWeight: 700, cursor: !kimiEssay.trim() ? 'not-allowed' : 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <Sparkles size={15} />
              <span>Nộp &amp; Nhận Xét (+30 pts)</span>
            </button>
            {kimiFeedback && (
              <div style={{ marginTop: '12px', background: '#253c34', border: '1px solid #4c7f65', borderRadius: '10px', padding: '12px', fontSize: '0.84rem', color: 'var(--text-body)' }}>
                <strong style={{ color: '#c8e6d5' }}>🎯 Nhận xét:</strong> {kimiFeedback.feedback || kimiFeedback.summary}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== PAGE 45 (LISTENING & REVIEW) ==================== */}
      {currentPage === 'p45' && (
        <div>
          <AudioTrackCard track={tracks.wb_07_04} defaultShowTranscript={true} />

          <InteractiveExerciseBlock
            badge="WB p. 45 • 2a Listening"
            title="2a. Nghe buổi họp lớp 20 năm — Ghép đúng tên 5 nhân vật vào bảng '20 years ago vs Now'"
            items={wb.p45_ListeningReview.listening2a}
            points={25}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="WB p. 45 • 2b Listening"
            title="2b. Nghe lại WB Audio 07.04 và hoàn thành 6 câu thông tin chi tiết"
            items={wb.p45_ListeningReview.listening2b}
            points={25}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="WB p. 45 • Review 1 Grammar"
            title="Review 1 — Grammar: Tự tìm và chọn bản sửa đúng cho 6 câu sai ngữ pháp"
            items={wb.p45_ListeningReview.reviewGrammar1}
            points={30}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="WB p. 45 • Review 2 Vocabulary"
            title="Review 2 — Vocabulary: Tự tìm và chọn cụm từ sửa đúng cho 5 câu sai từ vựng"
            items={wb.p45_ListeningReview.reviewVocab2}
            points={25}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />
          <InteractiveExerciseBlock
            badge="WB p. 45 • Review 3 Wordpower"
            title="Review 3 — Wordpower 'change': Nối 1–7 với a–g tạo câu hoàn chỉnh"
            items={wb.p45_ListeningReview.reviewWordpower3}
            points={30}
            columns={2}
            onScoreUpdate={onScoreUpdate}
          />

          <div style={{ textAlign: 'right', marginTop: '8px' }}>
            <button
              onClick={() => {
                sfx.playClick();
                speechService.speakSingleText('Congratulations! You have completed Unit 7 Workbook.');
              }}
              style={{ background: '#2f3a46', border: '1px solid #48586a', borderRadius: '10px', padding: '8px 14px', color: '#8abfd1', fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <Volume2 size={15} />
              <span>Nghe lời chúc hoàn thành Unit 7</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
