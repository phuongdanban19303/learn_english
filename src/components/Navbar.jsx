import React from 'react';
import { Headphones, Mic, BookOpen, Trophy, Sparkles, Volume2, Lock, GraduationCap } from 'lucide-react';
import { sfx } from '../services/soundEffects';

export function Navbar({ activeSkill, onSelectSkill, activeLevel, onSelectLevel, totalScore }) {
  return (
    <header className="glass-panel" style={{
      margin: '16px auto 24px auto',
      maxWidth: '1200px',
      padding: '12px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '16px'
    }}>
      
      {/* Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          width: '42px',
          height: '42px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #0284c7 0%, #6366f1 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 20px rgba(56, 189, 248, 0.4)'
        }}>
          <Sparkles size={22} color="white" />
        </div>
        <div>
          <div style={{ fontSize: '1.15rem', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--text-main)' }}>
            CAMBRIDGE ARENA
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--accent-cyan)', fontWeight: 600, letterSpacing: '0.05em' }}>
            EMPOWER B1 INTERMEDIATE
          </div>
        </div>
      </div>

      {/* Main Track Nav */}
      <div style={{ display: 'flex', gap: '8px', background: 'rgba(15, 23, 42, 0.6)', padding: '4px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', flexWrap: 'wrap' }}>
        
        {/* Unit 6: Problems & Advice (Primary / New) */}
        <button
          onClick={() => {
            sfx.playClick();
            onSelectSkill('unit6');
          }}
          style={{
            background: activeSkill === 'unit6' ? 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)' : 'transparent',
            color: activeSkill === 'unit6' ? '#ffffff' : 'var(--text-main)',
            border: activeSkill === 'unit6' ? '1px solid #38bdf8' : 'none',
            borderRadius: '8px',
            padding: '8px 16px',
            fontWeight: 700,
            fontSize: '0.86rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'all 0.2s ease',
            boxShadow: activeSkill === 'unit6' ? '0 4px 12px rgba(2, 132, 199, 0.4)' : 'none'
          }}
        >
          <GraduationCap size={18} />
          <span>Unit 6: Problems & Advice (Trọn Bộ)</span>
          <span style={{ fontSize: '0.65rem', background: '#38bdf8', color: '#0f172a', padding: '1px 6px', borderRadius: '4px', fontWeight: 800 }}>NEW</span>
        </button>

        {/* Unit 5 Full Mastery */}
        <button
          onClick={() => {
            sfx.playClick();
            onSelectSkill('unit5');
          }}
          style={{
            background: activeSkill === 'unit5' ? 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)' : 'transparent',
            color: activeSkill === 'unit5' ? '#ffffff' : 'var(--text-main)',
            border: activeSkill === 'unit5' ? '1px solid #38bdf8' : 'none',
            borderRadius: '8px',
            padding: '8px 16px',
            fontWeight: 700,
            fontSize: '0.86rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'all 0.2s ease',
            boxShadow: activeSkill === 'unit5' ? '0 4px 12px rgba(2, 132, 199, 0.4)' : 'none'
          }}
        >
          <GraduationCap size={18} />
          <span>Unit 5: Work & Jobs</span>
        </button>

        {/* Listening Detective Mini-game */}
        <button
          onClick={() => {
            sfx.playClick();
            onSelectSkill('listening');
          }}
          style={{
            background: activeSkill === 'listening' ? 'var(--accent-cyan)' : 'transparent',
            color: activeSkill === 'listening' ? '#090d16' : 'var(--text-muted)',
            border: 'none',
            borderRadius: '8px',
            padding: '8px 16px',
            fontWeight: 700,
            fontSize: '0.85rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'all 0.2s ease'
          }}
        >
          <Headphones size={16} />
          <span>Case Study Game</span>
        </button>

      </div>

      {/* Level Selector & Score Badge */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        
        {/* Total Score Badge */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(245, 158, 11, 0.12)',
          border: '1px solid rgba(245, 158, 11, 0.3)',
          padding: '6px 14px',
          borderRadius: 'var(--radius-full)',
          color: 'var(--accent-amber)',
          fontWeight: 700,
          fontSize: '0.9rem'
        }}>
          <Trophy size={16} />
          <span>{totalScore} pts</span>
        </div>

      </div>

    </header>
  );
}
