import React from 'react';
import { Trophy, Sparkles, BookOpenCheck } from 'lucide-react';
import { sfx } from '../services/soundEffects';

  export function Navbar({ activeUnit = 'unit7', onSelectUnit, totalScore }) {
    const handleSelect = (unitId) => {
      if (unitId !== 'unit6' && unitId !== 'unit7') return;
      sfx.playClick();
      if (typeof onSelectUnit === 'function') {
        onSelectUnit(unitId);
      }
    };

    return (
      <header
        className="glass-panel"
        style={{
          margin: '16px auto 24px auto',
          maxWidth: '1180px',
          padding: '14px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
          background: 'linear-gradient(135deg, #27303a 0%, #242f3b 100%)',
          border: '1px solid #3a4654'
        }}
      >
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #4c8fa8 0%, #68a381 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 6px 16px rgba(10, 14, 20, 0.32)'
            }}
          >
            <Sparkles size={22} color="#eef4f7" />
          </div>
          <div>
            <div style={{ fontSize: '1.15rem', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--text-main)' }}>
              CAMBRIDGE EMPOWER B1
            </div>
            <div style={{ fontSize: '0.76rem', color: '#8abfd1', fontWeight: 700, letterSpacing: '0.04em' }}>
              HỌC TIẾNG ANH TƯƠNG TÁC • UNIT 6 &amp; UNIT 7
            </div>
          </div>
        </div>

            {/* Unit Switcher (Unit 7 & Unit 6) */}
      <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: '#1e242b',
              padding: '5px',
              borderRadius: '14px',
              border: '1px solid #3a4654',
              flexWrap: 'wrap'
            }}
          >
            <button
              onClick={() => handleSelect('unit7')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: activeUnit === 'unit7' ? 'linear-gradient(135deg, #3c7d94 0%, #2d5f73 100%)' : 'transparent',
                border: activeUnit === 'unit7' ? '1px solid #6ba6b8' : '1px solid transparent',
                color: activeUnit === 'unit7' ? '#eef4f7' : 'var(--text-muted)',
                borderRadius: '10px',
                padding: '7px 14px',
                fontWeight: 700,
            fontSize: '0.84rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              <BookOpenCheck size={16} />
          <span>Unit 7: Changes</span>
          <span
            style={{
              fontSize: '0.66rem',
              background: '#253c34',
              color: '#c8e6d5',
              border: '1px solid #4c7f65',
              padding: '1px 6px',
              borderRadius: '6px',
              fontWeight: 800
            }}
          >
            NEW
          </span>
        </button>

        <button
          onClick={() => handleSelect('unit6')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: activeUnit === 'unit6' ? 'linear-gradient(135deg, #3c7d94 0%, #2d5f73 100%)' : 'transparent',
            border: activeUnit === 'unit6' ? '1px solid #6ba6b8' : '1px solid transparent',
            color: activeUnit === 'unit6' ? '#eef4f7' : 'var(--text-muted)',
            borderRadius: '10px',
            padding: '7px 14px',
            fontWeight: 700,
            fontSize: '0.84rem',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
        >
        <BookOpenCheck size={16} />
        <span>Unit 6: Problems &amp; Advice</span>
      </button>
      </div >

      {/* Score Badge */ }
      < div
    style = {{
      display: 'flex',
        alignItems: 'center',
          gap: '8px',
            background: '#3b3324',
              border: '1px solid #8c6d3b',
                padding: '7px 16px',
                  borderRadius: 'var(--radius-full)',
                    color: '#f3dfb8',
                      fontWeight: 800,
                        fontSize: '0.9rem',
                          boxShadow: '0 4px 12px rgba(10, 14, 20, 0.28)'
    }
  }
      >
        <Trophy size={16} color="#d0a45c" />
        <span>{totalScore} pts</span>
      </div >
    </header >
  );
}
