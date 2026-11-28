import React, { useState } from 'react';
import { BookOpen, AlertTriangle, CheckCircle, HelpCircle, Volume2, ChevronDown, ChevronUp, Sparkles, Shield, ArrowRight } from 'lucide-react';
import { speechService } from '../services/speechService';
import { sfx } from '../services/soundEffects';

export function GrammarTheorySection() {
  const [activeSection, setActiveSection] = useState('all');

  const handleSpeak = (text) => {
    sfx.playClick();
    speechService.speakSingleText(text);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Header Banner */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(2, 132, 199, 0.2) 0%, rgba(99, 102, 241, 0.15) 100%)',
        border: '1px solid rgba(56, 189, 248, 0.35)',
        borderRadius: '16px',
        padding: '22px 26px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '14px'
      }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(56, 189, 248, 0.2)', padding: '3px 10px', borderRadius: '20px', color: '#38bdf8', fontSize: '0.78rem', fontWeight: 800, marginBottom: '6px' }}>
            <BookOpen size={14} />
            <span>KHO LÝ THUYẾT NGỮ PHÁP TRỌNG TÂM CAMBRIDGE B1</span>
          </div>
          <h2 style={{ fontSize: '1.45rem', color: '#f8fafc', margin: '4px 0 6px 0', fontWeight: 800 }}>
            Tổng Hợp Toàn Bộ Ngữ Pháp Unit 5: Work & Jobs
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '0.88rem', margin: 0, maxWidth: '750px', lineHeight: 1.5 }}>
            Toàn bộ lý thuyết từ Student's Book (pp. 47-56) & Workbook (pp. 32-33) về <strong>Modal Verbs (must / have to / can / will / might)</strong>, phân biệt <strong>mustn't vs don't have to</strong>, và <strong>Offers vs Suggestions</strong>.
          </p>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* PHẦN 1: 5A GRAMMAR - MUST / HAVE TO / CAN (OBLIGATION & PERMISSION) */}
      {/* ========================================================================= */}
      <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
          <span className="badge-tag badge-b1">5A GRAMMAR (SB P. 49 & WB P. 33)</span>
          <h3 style={{ fontSize: '1.25rem', color: '#f8fafc', margin: 0, fontWeight: 700 }}>
            1. Nghĩa Vụ & Sự Cho Phép: must / have to / can
          </h3>
        </div>

        {/* Comparison Table */}
        <div style={{ overflowX: 'auto', marginBottom: '18px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
            <thead>
              <tr style={{ background: 'rgba(30, 41, 59, 0.8)', borderBottom: '2px solid rgba(56, 189, 248, 0.3)' }}>
                <th style={{ padding: '12px 14px', textAlign: 'left', color: '#38bdf8', fontWeight: 800 }}>Cấu trúc</th>
                <th style={{ padding: '12px 14px', textAlign: 'left', color: '#38bdf8', fontWeight: 800 }}>Bản chất & Ý nghĩa</th>
                <th style={{ padding: '12px 14px', textAlign: 'left', color: '#38bdf8', fontWeight: 800 }}>Ví dụ chuẩn giáo trình</th>
                <th style={{ padding: '12px 14px', textAlign: 'center', color: '#38bdf8', fontWeight: 800 }}>Nghe</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.06)', background: 'rgba(15, 23, 42, 0.4)' }}>
                <td style={{ padding: '12px 14px', fontWeight: 700, color: '#4ade80' }}>must + V-inf</td>
                <td style={{ padding: '12px 14px', color: '#cbd5e1' }}>
                  <strong>Bắt buộc</strong> xuất phát từ <strong>người nói có thẩm quyền</strong> (Sếp, Luật sư, Cán bộ an toàn) hoặc luật định nghiêm ngặt.
                </td>
                <td style={{ padding: '12px 14px', color: '#f8fafc' }}>
                  "Architects <strong>must</strong> wear helmets at all times on site."
                </td>
                <td style={{ padding: '12px 14px', textAlign: 'center' }}>
                  <button onClick={() => handleSpeak("Architects must wear helmets at all times on site.")} style={{ background: 'transparent', border: 'none', color: '#38bdf8', cursor: 'pointer' }}>
                    <Volume2 size={16} />
                  </button>
                </td>
              </tr>

              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.06)', background: 'rgba(15, 23, 42, 0.2)' }}>
                <td style={{ padding: '12px 14px', fontWeight: 700, color: '#38bdf8' }}>have to + V-inf</td>
                <td style={{ padding: '12px 14px', color: '#cbd5e1' }}>
                  <strong>Bắt buộc</strong> do <strong>hoàn cảnh khách quan</strong> bên ngoài hoặc tính chất nghề nghiệp đòi hỏi.
                </td>
                <td style={{ padding: '12px 14px', color: '#f8fafc' }}>
                  "Software engineers <strong>have to</strong> work long hours during system launches."
                </td>
                <td style={{ padding: '12px 14px', textAlign: 'center' }}>
                  <button onClick={() => handleSpeak("Software engineers have to work long hours during system launches.")} style={{ background: 'transparent', border: 'none', color: '#38bdf8', cursor: 'pointer' }}>
                    <Volume2 size={16} />
                  </button>
                </td>
              </tr>

              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.06)', background: 'rgba(15, 23, 42, 0.4)' }}>
                <td style={{ padding: '12px 14px', fontWeight: 700, color: '#60a5fa' }}>can + V-inf</td>
                <td style={{ padding: '12px 14px', color: '#cbd5e1' }}>
                  <strong>Được phép</strong> (Permission) hoặc có khả năng thực hiện điều gì đó tại nơi làm việc.
                </td>
                <td style={{ padding: '12px 14px', color: '#f8fafc' }}>
                  "Self-employed designers <strong>can</strong> choose their own working hours."
                </td>
                <td style={{ padding: '12px 14px', textAlign: 'center' }}>
                  <button onClick={() => handleSpeak("Self-employed designers can choose their own working hours.")} style={{ background: 'transparent', border: 'none', color: '#38bdf8', cursor: 'pointer' }}>
                    <Volume2 size={16} />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* CRITICAL B1 TRAP: MUSTN'T VS DON'T HAVE TO */}
        <div style={{
          background: 'rgba(239, 68, 68, 0.1)',
          borderLeft: '4px solid #ef4444',
          borderRadius: '10px',
          padding: '16px 20px',
          marginBottom: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#f87171', fontWeight: 800, fontSize: '0.96rem', marginBottom: '8px' }}>
            <AlertTriangle size={18} />
            <span>BẪY NGỮ PHÁP QUAN TRỌNG NHẤT B1: Phân Biệt mustn't vs don't have to</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '14px', fontSize: '0.86rem' }}>
            <div style={{ background: 'rgba(15, 23, 42, 0.7)', padding: '12px 14px', borderRadius: '8px' }}>
              <div style={{ color: '#ef4444', fontWeight: 800, marginBottom: '4px' }}>
                ❌ mustn't = CẤM TUYỆT ĐỐI (Prohibition)
              </div>
              <div style={{ color: '#cbd5e1', lineHeight: 1.5 }}>
                Bạn <strong>KHÔNG ĐƯỢC PHÉP</strong> làm điều đó. Nếu làm là vi phạm luật pháp hoặc nội quy.
              </div>
              <div style={{ color: '#fca5a5', marginTop: '6px', fontStyle: 'italic' }}>
                • "You <strong>mustn't</strong> eat in the laboratory. It's against the rules."
              </div>
            </div>

            <div style={{ background: 'rgba(15, 23, 42, 0.7)', padding: '12px 14px', borderRadius: '8px' }}>
              <div style={{ color: '#22c55e', fontWeight: 800, marginBottom: '4px' }}>
                🟢 don't have to = KHÔNG BẮT BUỘC (Not necessary)
              </div>
              <div style={{ color: '#cbd5e1', lineHeight: 1.5 }}>
                Bạn <strong>KHÔNG CẦN THIẾT</strong> phải làm. Bạn có quyền tự do lựa chọn làm hay không.
              </div>
              <div style={{ color: '#86efac', marginTop: '6px', fontStyle: 'italic' }}>
                • "Tomorrow's Sunday, so I <strong>don't have to</strong> get up early."
              </div>
            </div>
          </div>
        </div>

        {/* WORKPLACE RULES COMPARISON: WHO IS SPEAKING? */}
        <div style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '16px', borderRadius: '10px', border: '1px solid rgba(56, 189, 248, 0.2)' }}>
          <div style={{ fontWeight: 700, color: '#38bdf8', marginBottom: '8px', fontSize: '0.9rem' }}>
            👔 Ai Đang Nói? Phân Biệt Ngữ Cảnh Nơi Công Sở (Student's Book p. 49 mục 4b):
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px', fontSize: '0.84rem' }}>
            <div style={{ padding: '10px', borderRadius: '6px', background: 'rgba(30, 41, 59, 0.5)' }}>
              <strong>Sếp nói với nhân viên:</strong><br />
              <span style={{ color: '#fca5a5' }}>"Designers <em>mustn't</em> take copies of artwork away."</span><br />
              <span style={{ color: '#94a3b8' }}>➔ Người có thẩm quyền ra lệnh cấm (dùng <em>mustn't</em>).</span>
            </div>
            <div style={{ padding: '10px', borderRadius: '6px', background: 'rgba(30, 41, 59, 0.5)' }}>
              <strong>Đồng nghiệp nhắc nhở nhau:</strong><br />
              <span style={{ color: '#86efac' }}>"You <em>can't</em> make a copy of your artwork."</span><br />
              <span style={{ color: '#94a3b8' }}>➔ Đồng nghiệp nhắc nhở về điều không được phép (dùng <em>can't</em>).</span>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* PHẦN 2: 5B GRAMMAR - WILL / WON'T VS MIGHT / MIGHT NOT (CAREER PREDICTIONS) */}
      {/* ========================================================================= */}
      <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
          <span className="badge-tag badge-b1">5B GRAMMAR (SB P. 50)</span>
          <h3 style={{ fontSize: '1.25rem', color: '#f8fafc', margin: 0, fontWeight: 700 }}>
            2. Dự Đoán Nghề Nghiệp Tương Lai: will vs might
          </h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '16px', marginBottom: '16px' }}>
          {/* Will */}
          <div style={{
            background: 'rgba(2, 132, 199, 0.12)',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            borderRadius: '12px',
            padding: '16px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontWeight: 800, color: '#38bdf8', fontSize: '1.05rem' }}>will / won't + V-inf</span>
              <span style={{ background: '#0284c7', color: 'white', fontSize: '0.72rem', padding: '2px 8px', borderRadius: '4px', fontWeight: 800 }}>CHẮC CHẮN 100%</span>
            </div>
            <div style={{ fontSize: '0.85rem', color: '#cbd5e1', lineHeight: 1.5, marginBottom: '8px' }}>
              Dùng khi người nói <strong>chắc chắn điều đó sẽ xảy ra</strong> theo nhận định của bản thân.
            </div>
            <div style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '8px 10px', borderRadius: '6px', fontSize: '0.82rem', color: '#f8fafc', fontStyle: 'italic' }}>
              • "I'm sure I <strong>will</strong> make some really useful contacts today."
            </div>
          </div>

          {/* Might */}
          <div style={{
            background: 'rgba(168, 85, 247, 0.12)',
            border: '1px solid rgba(168, 85, 247, 0.3)',
            borderRadius: '12px',
            padding: '16px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontWeight: 800, color: '#c084fc', fontSize: '1.05rem' }}>might / might not + V-inf</span>
              <span style={{ background: '#9333ea', color: 'white', fontSize: '0.72rem', padding: '2px 8px', borderRadius: '4px', fontWeight: 800 }}>KHẢ NĂNG ~50%</span>
            </div>
            <div style={{ fontSize: '0.85rem', color: '#cbd5e1', lineHeight: 1.5, marginBottom: '8px' }}>
              Dùng khi điều đó <strong>có thể xảy ra hoặc không</strong>, người nói không chắc chắn.
            </div>
            <div style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '8px 10px', borderRadius: '6px', fontSize: '0.82rem', color: '#f8fafc', fontStyle: 'italic' }}>
              • "Who knows, I <strong>might</strong> even get a job today!"
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* PHẦN 3: 5C USEFUL LANGUAGE - OFFERS & SUGGESTIONS */}
      {/* ========================================================================= */}
      <div className="glass-panel" style={{ padding: '24px', borderRadius: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
          <span className="badge-tag badge-b1">5C USEFUL LANGUAGE (SB P. 53)</span>
          <h3 style={{ fontSize: '1.25rem', color: '#f8fafc', margin: 0, fontWeight: 700 }}>
            3. Phân Biệt Lời Đề Nghị (Offers) vs Lời Gợi Ý (Suggestions)
          </h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '16px' }}>
          {/* Offers */}
          <div style={{ background: 'rgba(30, 41, 59, 0.6)', padding: '16px', borderRadius: '10px', border: '1px solid rgba(56, 189, 248, 0.2)' }}>
            <div style={{ fontWeight: 800, color: '#38bdf8', marginBottom: '8px', fontSize: '0.95rem' }}>
              🤝 LỜI ĐỀ NGHỊ GIÚP ĐỠ (OFFERS - TÔI LÀM CHO BẠN)
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.84rem', color: '#cbd5e1' }}>
              <div>• <strong>Shall I + V?</strong>: <em>"Shall I finish off those flowers?"</em></div>
              <div>• <strong>I'll + V, if you want</strong>: <em>"I'll finish things here, if you want."</em></div>
              <div>• <strong>Would you like me to + V?</strong>: <em>"Would you like me to prepare the orders?"</em></div>
              <div>• <strong>Do you want me to + V?</strong>: <em>"Do you want me to take out the rubbish?"</em></div>
              <div>• <strong>Why don't I + V?</strong>: <em>"Why don't I deal with this customer?"</em></div>
            </div>
          </div>

          {/* Suggestions */}
          <div style={{ background: 'rgba(30, 41, 59, 0.6)', padding: '16px', borderRadius: '10px', border: '1px solid rgba(168, 85, 247, 0.2)' }}>
            <div style={{ fontWeight: 800, color: '#c084fc', marginBottom: '8px', fontSize: '0.95rem' }}>
              💡 LỜI GỢI Ý HOẠT ĐỘNG (SUGGESTIONS - GỢI Ý CÙNG LÀM)
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.84rem', color: '#cbd5e1' }}>
              <div>• <strong>Why don't you + V?</strong>: <em>"Why don't you tell me what we still need to do?"</em></div>
              <div>• <strong>You could + V</strong>: <em>"You could start with that order for Mrs Thompson."</em></div>
              <div>• <strong>Maybe you should + V</strong>: <em>"Maybe you should start on that big order."</em></div>
              <div>• <strong>How about + V-ing?</strong>: <em>"How about taking her some flowers?"</em></div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

