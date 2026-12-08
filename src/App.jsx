import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Unit6Hub } from './components/Unit6Hub';
import { Unit7Hub } from './components/Unit7Hub';

const VALID_UNITS = new Set(['unit6', 'unit7']);

export function App() {
  const [activeUnit, setActiveUnit] = useState('unit7');
  const [totalScore, setTotalScore] = useState(() => {
    const saved = localStorage.getItem('adult_english_score');
    const parsed = saved ? parseInt(saved, 10) : NaN;
    return Number.isFinite(parsed) ? parsed : 150;
  });

  useEffect(() => {
    localStorage.setItem('adult_english_score', totalScore.toString());
  }, [totalScore]);

  const handleSelectUnit = (unitId) => {
    if (typeof unitId !== 'string' || !VALID_UNITS.has(unitId)) return;
    setActiveUnit(unitId);
  };

  const handleScoreUpdate = (pts) => {
    if (typeof pts !== 'number' || !Number.isFinite(pts)) return;
    setTotalScore(prev => prev + pts);
  };

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '64px' }}>
      <Navbar
        activeUnit={activeUnit}
        onSelectUnit={handleSelectUnit}
        totalScore={totalScore}
      />

      <main style={{ maxWidth: '1180px', margin: '0 auto', padding: '0 20px' }}>
        {activeUnit === 'unit7' ? (
          <Unit7Hub onScoreUpdate={handleScoreUpdate} />
        ) : (
          <Unit6Hub onScoreUpdate={handleScoreUpdate} />
        )}
      </main>
    </div>
  );
}

export default App;
