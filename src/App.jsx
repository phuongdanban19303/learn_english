import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Unit6Hub } from './components/Unit6Hub';
import { Unit5Hub } from './components/Unit5Hub';
import { ListeningB1Game } from './components/ListeningB1Game';
import { ListeningB2Game } from './components/ListeningB2Game';
import { SummaryModal } from './components/SummaryModal';
import { sfx } from './services/soundEffects';

export function App() {
  const [activeSkill, setActiveSkill] = useState('unit6'); // Default to Unit 6 Empower B1
  const [activeLevel, setActiveLevel] = useState('B1');
  const [totalScore, setTotalScore] = useState(() => {
    const saved = localStorage.getItem('adult_english_score');
    return saved ? parseInt(saved, 10) : 150;
  });
  const [summaryResult, setSummaryResult] = useState(null);
  const [gameKey, setGameKey] = useState(0);

  useEffect(() => {
    localStorage.setItem('adult_english_score', totalScore.toString());
  }, [totalScore]);

  const handleScoreUpdate = (pts) => {
    setTotalScore(prev => prev + pts);
  };

  const handleGameComplete = (resultData) => {
    setSummaryResult(resultData);
    setTotalScore(prev => prev + resultData.score);
  };

  const handleReplayGame = () => {
    sfx.playClick();
    setSummaryResult(null);
    setGameKey(prev => prev + 1);
  };

  const handleSwitchLevel = () => {
    sfx.playClick();
    const nextLevel = activeLevel === 'B1' ? 'B2' : 'B1';
    setActiveLevel(nextLevel);
    setSummaryResult(null);
    setGameKey(prev => prev + 1);
  };

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '60px' }}>
      
      {/* Navigation Header */}
      <Navbar
        activeSkill={activeSkill}
        onSelectSkill={(skill) => setActiveSkill(skill)}
        activeLevel={activeLevel}
        onSelectLevel={(lvl) => {
          setActiveLevel(lvl);
          setGameKey(prev => prev + 1);
        }}
        totalScore={totalScore}
      />

      {/* Main Content Area */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 16px' }}>
        
        {/* PRIMARY TRACK: CAMBRIDGE EMPOWER B1 - UNIT 6 (FULL 4 SKILLS & REAL AUDIO) */}
        {activeSkill === 'unit6' && (
          <Unit6Hub onScoreUpdate={handleScoreUpdate} />
        )}

        {/* SECONDARY TRACK: CAMBRIDGE EMPOWER B1 - UNIT 5 */}
        {activeSkill === 'unit5' && (
          <Unit5Hub onScoreUpdate={handleScoreUpdate} />
        )}

        {/* SECONDARY TRACK: LISTENING DETECTIVE CASE STUDIES */}
        {activeSkill === 'listening' && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '28px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span className={`badge-tag ${activeLevel === 'B1' ? 'badge-b1' : 'badge-b2'}`}>
                  CEFR {activeLevel} INTERMEDIATE LISTENING
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>• ~10 mins per case</span>
              </div>
              <h1 style={{ fontSize: '2.2rem', color: 'var(--text-main)', letterSpacing: '-0.02em' }}>
                {activeLevel === 'B1' 
                  ? 'Cafe Eavesdrop: The Office Scandal' 
                  : 'The Interrogation Room: Crypto AI Heist'}
              </h1>
              <p style={{ maxWidth: '640px', margin: '8px auto 0 auto', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                {activeLevel === 'B1'
                  ? 'Listen to an urgent cafe conversation between Sarah & Mark. Identify who leaked the confidential Q3 product roadmap.'
                  : 'Cross-examine lead architect Julian Vance. Catch contradictions in his testimony and expose his evasive tactics.'}
              </p>
            </div>

            {/* Active Game Component */}
            {activeLevel === 'B1' ? (
              <ListeningB1Game
                key={`b1-${gameKey}`}
                onGameComplete={handleGameComplete}
                onScoreUpdate={handleScoreUpdate}
              />
            ) : (
              <ListeningB2Game
                key={`b2-${gameKey}`}
                onGameComplete={handleGameComplete}
                onScoreUpdate={handleScoreUpdate}
              />
            )}
          </div>
        )}

      </main>

      {/* Summary / Debrief Modal */}
      {summaryResult && (
        <SummaryModal
          result={summaryResult}
          onClose={() => setSummaryResult(null)}
          onReplay={handleReplayGame}
          onSwitchLevel={handleSwitchLevel}
        />
      )}

    </div>
  );
}

export default App;
