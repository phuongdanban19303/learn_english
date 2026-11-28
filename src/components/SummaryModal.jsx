import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, CheckCircle, Volume2, ArrowRight, RotateCcw, Award } from 'lucide-react';
import { sfx } from '../services/soundEffects';
import { speechService } from '../services/speechService';

export function SummaryModal({ result, onClose, onReplay, onSwitchLevel }) {
  useEffect(() => {
    // Launch festive victory confetti
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // Confetti fallback
    }
  }, []);

  if (!result) return null;

  const accuracyPct = Math.round((result.correctCount / result.totalTasks) * 100) || 0;

  const playWordVoice = (word) => {
    sfx.playClick();
    speechService.speakSingleText(word);
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(5, 8, 15, 0.85)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000,
      padding: '20px'
    }}>
      <div className="glass-panel" style={{
        maxWidth: '680px',
        width: '100%',
        maxHeight: '90vh',
        overflowY: 'auto',
        background: '#0d1527',
        border: '1px solid rgba(16, 185, 129, 0.4)',
        boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8)',
        padding: '32px'
      }}>
        
        {/* Victory Header */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #10b981, #059669)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px auto',
            boxShadow: '0 0 30px rgba(16, 185, 129, 0.5)'
          }}>
            <Award size={36} color="white" />
          </div>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '6px' }}>Investigation Completed!</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            {result.gameTitle} ({result.level})
          </p>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '12px',
          marginBottom: '24px',
          textAlign: 'center'
        }}>
          <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>SCORE EARNED</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-cyan)' }}>+{result.score}</div>
          </div>
          <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>ACCURACY</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-emerald)' }}>{accuracyPct}%</div>
          </div>
          <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>RANK</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--accent-amber)', marginTop: '4px' }}>
              {accuracyPct >= 80 ? 'Master Sleuth' : accuracyPct >= 50 ? 'Senior Analyst' : 'Rookie Spy'}
            </div>
          </div>
        </div>

        {/* Vocabulary & Idioms Mastery Review */}
        <div style={{ marginBottom: '28px' }}>
          <h4 style={{ fontSize: '1rem', color: 'var(--accent-cyan)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Trophy size={16} />
            <span>Key Adult Vocabulary & Expressions Mastered</span>
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {result.vocabularyList?.map((vocab, i) => (
              <div key={i} style={{
                background: 'rgba(30, 41, 59, 0.5)',
                padding: '12px 16px',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px'
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <strong style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>{vocab.word}</strong>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>{vocab.ipa}</span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--accent-emerald)', marginTop: '2px' }}>
                    {vocab.meaning}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontStyle: 'italic', marginTop: '2px' }}>
                    "{vocab.example}"
                  </div>
                </div>

                <button
                  onClick={() => playWordVoice(vocab.word)}
                  className="btn-secondary"
                  style={{ padding: '8px', borderRadius: '50%' }}
                  title="Listen to pronunciation"
                >
                  <Volume2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '14px', flexWrap: 'wrap' }}>
          <button onClick={onReplay} className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
            <RotateCcw size={16} />
            <span>Replay Episode</span>
          </button>

          <button onClick={onSwitchLevel} className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
            <span>{result.level === 'B1' ? 'Play B2 Interrogation' : 'Play B1 Office Wiretap'}</span>
            <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </div>
  );
}
