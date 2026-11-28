import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, FastForward, Coffee, ShieldAlert } from 'lucide-react';
import { speechService } from '../services/speechService';
import { sfx } from '../services/soundEffects';

export function AudioPlayerBar({ 
  dialogueLines, 
  currentLineIndex, 
  onLineChange, 
  ambientType = 'cafe', 
  actTitle = '', 
  onCompleted 
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [isAmbientOn, setIsAmbientOn] = useState(false);

  useEffect(() => {
    // Stop audio on unmount or when dialogue changes
    return () => {
      speechService.stop();
      sfx.toggleAmbient(false);
    };
  }, [actTitle]);

  const handlePlay = () => {
    sfx.playClick();
    if (isPaused) {
      speechService.resume();
    } else {
      speechService.playDialogue(
        dialogueLines,
        currentLineIndex || 0,
        (lineIdx, item) => {
          if (onLineChange) onLineChange(lineIdx, item);
        },
        (status) => {
          setIsPlaying(status.isPlaying);
          setIsPaused(status.isPaused);
          if (status.ended && onCompleted) {
            onCompleted();
          }
        }
      );
    }
  };

  const handlePause = () => {
    sfx.playClick();
    speechService.pause();
  };

  const handleRewind = () => {
    sfx.playClick();
    speechService.rewindOneLine();
  };

  const handleRateChange = (newRate) => {
    sfx.playClick();
    setPlaybackRate(newRate);
    speechService.setRate(newRate);
  };

  const toggleAmbientSound = () => {
    sfx.playClick();
    const nextState = !isAmbientOn;
    setIsAmbientOn(nextState);
    sfx.toggleAmbient(nextState);
  };

  const activeLine = dialogueLines[currentLineIndex] || dialogueLines[0];

  return (
    <div className="glass-panel" style={{ padding: '16px 24px', marginBottom: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        
        {/* Left: Speaker & Act Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: '240px' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            background: activeLine?.gender === 'female' 
              ? 'linear-gradient(135deg, #ec4899, #8b5cf6)' 
              : 'linear-gradient(135deg, #3b82f6, #06b6d4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold',
            color: 'white',
            boxShadow: isPlaying && !isPaused ? '0 0 16px rgba(56, 189, 248, 0.4)' : 'none',
            transition: 'all 0.3s ease'
          }}>
            {activeLine?.speaker ? activeLine.speaker[0] : 'A'}
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>{actTitle}</span>
              <span>•</span>
              <span style={{ color: 'var(--accent-cyan)' }}>
                Line {Math.min(currentLineIndex + 1, dialogueLines.length)} / {dialogueLines.length}
              </span>
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-main)' }}>
              {activeLine?.speaker || 'Dialogue Player'} 
              <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginLeft: '6px', fontWeight: 400 }}>
                ({activeLine?.gender === 'female' ? 'Voice: Female' : 'Voice: Male'})
              </span>
            </div>
          </div>
        </div>

        {/* Center: Playback Controls & Waveform */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          
          <button 
            onClick={handleRewind}
            className="btn-secondary" 
            title="Rewind previous line"
            style={{ padding: '8px 12px' }}
          >
            <RotateCcw size={16} />
            <span style={{ fontSize: '0.8rem' }}>Prev Line</span>
          </button>

          {!isPlaying || isPaused ? (
            <button 
              onClick={handlePlay} 
              className="btn-primary"
              style={{ width: '48px', height: '48px', borderRadius: '50%', padding: 0 }}
              title="Play audio dialogue"
            >
              <Play size={20} style={{ marginLeft: '3px' }} />
            </button>
          ) : (
            <button 
              onClick={handlePause} 
              className="btn-primary"
              style={{ 
                width: '48px', 
                height: '48px', 
                borderRadius: '50%', 
                padding: 0, 
                background: 'linear-gradient(135deg, #f59e0b, #d97706)' 
              }}
              title="Pause audio dialogue"
            >
              <Pause size={20} />
            </button>
          )}

          {/* Dynamic Waveform Visualizer */}
          <div className={`waveform-bars ${isPlaying && !isPaused ? 'playing' : ''}`}>
            {[...Array(8)].map((_, i) => (
              <div key={i} className="wave-bar" />
            ))}
          </div>

          {/* Speed Selector */}
          <div style={{ display: 'flex', background: 'rgba(30, 41, 59, 0.7)', borderRadius: 'var(--radius-md)', padding: '2px', border: '1px solid var(--border-subtle)' }}>
            {[0.8, 1.0, 1.2].map((rate) => (
              <button
                key={rate}
                onClick={() => handleRateChange(rate)}
                style={{
                  background: playbackRate === rate ? 'var(--accent-cyan)' : 'transparent',
                  color: playbackRate === rate ? '#090d16' : 'var(--text-muted)',
                  border: 'none',
                  borderRadius: '6px',
                  padding: '4px 10px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                {rate}x
              </button>
            ))}
          </div>
        </div>

        {/* Right: Ambient Sound Generator Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={toggleAmbientSound}
            className="btn-secondary"
            style={{
              padding: '8px 14px',
              fontSize: '0.8rem',
              borderColor: isAmbientOn ? 'var(--accent-emerald)' : 'var(--border-subtle)',
              color: isAmbientOn ? 'var(--accent-emerald)' : 'var(--text-muted)',
              background: isAmbientOn ? 'rgba(16, 185, 129, 0.12)' : 'rgba(30, 41, 59, 0.6)'
            }}
            title={ambientType === 'cafe' ? 'Toggle Cafe Ambient Noise' : 'Toggle Interrogation Ambient Noise'}
          >
            {ambientType === 'cafe' ? <Coffee size={15} /> : <ShieldAlert size={15} />}
            <span>{ambientType === 'cafe' ? 'Cafe Ambiance' : 'Room Hum'}: {isAmbientOn ? 'ON' : 'OFF'}</span>
          </button>
        </div>

      </div>

      {/* Progress timeline bar */}
      <div style={{
        marginTop: '14px',
        height: '4px',
        width: '100%',
        background: 'rgba(255, 255, 255, 0.08)',
        borderRadius: '2px',
        overflow: 'hidden'
      }}>
        <div style={{
          height: '100%',
          width: `${((currentLineIndex + 1) / dialogueLines.length) * 100}%`,
          background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-violet))',
          transition: 'width 0.3s ease'
        }} />
      </div>
    </div>
  );
}
