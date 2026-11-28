import React, { useState } from 'react';
import { Lightbulb, Key, HelpCircle, Eye, Sparkles, X, Volume2 } from 'lucide-react';
import { sfx } from '../services/soundEffects';
import { speechService } from '../services/speechService';

export function HintModal({ isOpen, onClose, hints, onReplayTargetLine, targetLineText, onDeductPoints }) {
  const [unlockedTier, setUnlockedTier] = useState(1); // Tier 1 is always unlocked by default

  if (!isOpen || !hints) return null;

  const handleUnlockTier = (tier, cost) => {
    sfx.playClueReveal();
    setUnlockedTier(Math.max(unlockedTier, tier));
    if (onDeductPoints && cost > 0) {
      onDeductPoints(cost);
    }
  };

  const handleAudioSpotlight = () => {
    sfx.playClick();
    if (onReplayTargetLine) {
      onReplayTargetLine(hints.targetLineIndex);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(5, 8, 15, 0.75)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div className="glass-panel" style={{
        maxWidth: '560px',
        width: '100%',
        background: '#0d1527',
        border: '1px solid rgba(56, 189, 248, 0.25)',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
        padding: '28px',
        position: 'relative'
      }}>
        
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              background: 'rgba(245, 158, 11, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent-amber)'
            }}>
              <Lightbulb size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-main)' }}>Intelligence & Clues</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Choose your level of investigation assistance</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              padding: '6px'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* 3-Tier Hint Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          
          {/* Tier 1: Keywords & IPA */}
          <div style={{
            padding: '14px 18px',
            borderRadius: 'var(--radius-md)',
            background: 'rgba(30, 41, 59, 0.5)',
            border: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, color: 'var(--accent-cyan)', fontSize: '0.9rem' }}>
                <Key size={16} />
                <span>Tier 1: Key Vocabulary & Terminology</span>
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--accent-emerald)', fontWeight: 600 }}>FREE</span>
            </div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-main)', marginTop: '6px' }}>
              {hints.keyword || hints.idiom || 'Listen carefully for transition words.'}
            </div>
          </div>

          {/* Tier 2: Context / Mentor Tip */}
          <div style={{
            padding: '14px 18px',
            borderRadius: 'var(--radius-md)',
            background: unlockedTier >= 2 ? 'rgba(30, 41, 59, 0.5)' : 'rgba(15, 23, 42, 0.4)',
            border: unlockedTier >= 2 ? '1px solid rgba(245, 158, 11, 0.3)' : '1px solid rgba(255, 255, 255, 0.05)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, color: 'var(--accent-amber)', fontSize: '0.9rem' }}>
                <HelpCircle size={16} />
                <span>Tier 2: Scenario Context & Lead</span>
              </div>
              {unlockedTier < 2 && (
                <button
                  onClick={() => handleUnlockTier(2, 20)}
                  className="btn-secondary"
                  style={{ padding: '4px 10px', fontSize: '0.75rem', borderColor: 'var(--accent-amber)', color: 'var(--accent-amber)' }}
                >
                  Unlock (-20 pts)
                </button>
              )}
            </div>
            {unlockedTier >= 2 ? (
              <div style={{ fontSize: '0.9rem', color: 'var(--text-main)', marginTop: '6px' }}>
                {hints.context || hints.mentorTip}
              </div>
            ) : (
              <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontStyle: 'italic', marginTop: '4px' }}>
                Deduct 20 points from your investigation score to reveal situational guidance.
              </div>
            )}
          </div>

          {/* Tier 3: Audio Spotlight & Blurred Transcript */}
          <div style={{
            padding: '14px 18px',
            borderRadius: 'var(--radius-md)',
            background: unlockedTier >= 3 ? 'rgba(30, 41, 59, 0.5)' : 'rgba(15, 23, 42, 0.4)',
            border: unlockedTier >= 3 ? '1px solid rgba(129, 140, 248, 0.3)' : '1px solid rgba(255, 255, 255, 0.05)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, color: 'var(--accent-violet)', fontSize: '0.9rem' }}>
                <Sparkles size={16} />
                <span>Tier 3: Audio Spotlight & Transcript</span>
              </div>
              {unlockedTier < 3 && (
                <button
                  onClick={() => handleUnlockTier(3, 50)}
                  className="btn-secondary"
                  style={{ padding: '4px 10px', fontSize: '0.75rem', borderColor: 'var(--accent-violet)', color: 'var(--accent-violet)' }}
                >
                  Unlock (-50 pts)
                </button>
              )}
            </div>

            {unlockedTier >= 3 ? (
              <div style={{ marginTop: '10px' }}>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                  Targeted evidence sentence replay:
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                  <button 
                    onClick={handleAudioSpotlight}
                    className="btn-primary"
                    style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                  >
                    <Volume2 size={15} />
                    <span>Replay Target Audio Line</span>
                  </button>
                </div>
                {targetLineText && (
                  <div style={{
                    padding: '8px 12px',
                    borderRadius: '6px',
                    background: 'rgba(0, 0, 0, 0.3)',
                    fontSize: '0.85rem'
                  }}>
                    <span className="blurred-text" title="Hover to inspect evidence">
                      "{targetLineText}"
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--accent-cyan)', display: 'block', marginTop: '4px' }}>
                      (Hover over the blurred quote to read)
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)', fontStyle: 'italic', marginTop: '4px' }}>
                Deduct 50 points to isolate and replay the exact sentence containing the evidence.
              </div>
            )}
          </div>

        </div>

        {/* Footer */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
          <button onClick={onClose} className="btn-primary" style={{ padding: '8px 20px' }}>
            Resume Investigation
          </button>
        </div>

      </div>
    </div>
  );
}
