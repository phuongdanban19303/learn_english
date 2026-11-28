import React, { useState } from 'react';
import { listeningB1Data } from '../data/listeningB1Data';
import { AudioPlayerBar } from './AudioPlayerBar';
import { HintModal } from './HintModal';
import { sfx } from '../services/soundEffects';
import { speechService } from '../services/speechService';
import { CheckCircle2, XCircle, Lightbulb, ArrowRight, ShieldCheck, HelpCircle, Eye, EyeOff } from 'lucide-react';

export function ListeningB1Game({ onGameComplete, onScoreUpdate }) {
  const [currentActIndex, setCurrentActIndex] = useState(0);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(true);
  const [isHintModalOpen, setIsHintModalOpen] = useState(false);
  const [score, setScore] = useState(0);
  const [taskHistory, setTaskHistory] = useState([]);

  const currentAct = listeningB1Data.acts[currentActIndex];
  const currentTask = currentAct.tasks[currentTaskIndex];

  const handleLineChange = (lineIdx) => {
    setCurrentLineIndex(lineIdx);
  };

  const handleSelectOption = (idx) => {
    if (isAnswerSubmitted) return;
    sfx.playClick();
    setSelectedAnswer(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;
    setIsAnswerSubmitted(true);

    const isCorrect = selectedAnswer === currentTask.correctAnswer;
    if (isCorrect) {
      sfx.playCorrect();
      const pointsGained = currentTask.points || 100;
      const newScore = score + pointsGained;
      setScore(newScore);
      if (onScoreUpdate) onScoreUpdate(newScore);
    } else {
      sfx.playIncorrect();
    }

    setTaskHistory(prev => [...prev, {
      taskId: currentTask.id,
      isCorrect,
      actNumber: currentAct.actNumber
    }]);
  };

  const handleNextTask = () => {
    sfx.playClick();
    if (currentTaskIndex + 1 < currentAct.tasks.length) {
      setCurrentTaskIndex(currentTaskIndex + 1);
      setSelectedAnswer(null);
      setIsAnswerSubmitted(false);
    } else {
      // Completed all tasks in current act
      if (currentActIndex + 1 < listeningB1Data.acts.length) {
        setCurrentActIndex(currentActIndex + 1);
        setCurrentTaskIndex(0);
        setCurrentLineIndex(0);
        setSelectedAnswer(null);
        setIsAnswerSubmitted(false);
      } else {
        // Completed all 3 acts of B1
        sfx.playVictory();
        if (onGameComplete) {
          onGameComplete({
            level: 'B1',
            gameTitle: listeningB1Data.title,
            score,
            totalTasks: 9,
            correctCount: taskHistory.filter(t => t.isCorrect).length + (selectedAnswer === currentTask.correctAnswer ? 1 : 0),
            vocabularyList: listeningB1Data.vocabularyList
          });
        }
      }
    }
  };

  const handleReplayTargetLine = (lineIdx) => {
    if (lineIdx !== undefined && lineIdx >= 0) {
      setCurrentLineIndex(lineIdx);
      speechService.playDialogue(
        currentAct.dialogue,
        lineIdx,
        (idx) => setCurrentLineIndex(idx)
      );
    }
  };

  const handleDeductPoints = (pts) => {
    setScore(prev => Math.max(0, prev - pts));
  };

  const targetLineText = currentTask?.hints?.targetLineIndex !== undefined
    ? currentAct.dialogue[currentTask.hints.targetLineIndex]?.text
    : '';

  return (
    <div style={{ maxWidth: '1080px', margin: '0 auto', padding: '0 16px' }}>
      
      {/* Act Stepper Navigation */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
        {listeningB1Data.acts.map((act, idx) => (
          <button
            key={act.actNumber}
            onClick={() => {
              if (idx !== currentActIndex) {
                sfx.playClick();
                setCurrentActIndex(idx);
                setCurrentTaskIndex(0);
                setCurrentLineIndex(0);
                setSelectedAnswer(null);
                setIsAnswerSubmitted(false);
              }
            }}
            className="glass-panel"
            style={{
              flex: '1 1 200px',
              padding: '12px 18px',
              cursor: 'pointer',
              border: idx === currentActIndex ? '1px solid var(--accent-cyan)' : '1px solid var(--border-subtle)',
              background: idx === currentActIndex ? 'rgba(56, 189, 248, 0.12)' : 'var(--bg-card)',
              color: 'var(--text-main)',
              textAlign: 'left'
            }}
          >
            <div style={{ fontSize: '0.75rem', color: idx === currentActIndex ? 'var(--accent-cyan)' : 'var(--text-muted)', fontWeight: 600 }}>
              ACT {act.actNumber}
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 600 }}>{act.title}</div>
          </button>
        ))}
      </div>

      {/* Audio Player Bar */}
      <AudioPlayerBar
        actTitle={`B1 Act ${currentAct.actNumber}: ${currentAct.title}`}
        dialogueLines={currentAct.dialogue}
        currentLineIndex={currentLineIndex}
        onLineChange={handleLineChange}
        ambientType="cafe"
      />

      {/* Main Grid: Dialogue Transcript on Left, Investigation Tasks on Right */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
        
        {/* Left Column: Live Audio Eavesdrop Transcript */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
            <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>☕ Cafe Wiretap Transcript</span>
            </h3>
            <button
              onClick={() => {
                sfx.playClick();
                setShowTranscript(!showTranscript);
              }}
              className="btn-secondary"
              style={{ padding: '6px 12px', fontSize: '0.8rem' }}
            >
              {showTranscript ? <EyeOff size={15} /> : <Eye size={15} />}
              <span>{showTranscript ? 'Blur Text' : 'Reveal Text'}</span>
            </button>
          </div>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            maxHeight: '440px',
            overflowY: 'auto',
            paddingRight: '6px'
          }}>
            {currentAct.dialogue.map((item, idx) => {
              const isCurrent = idx === currentLineIndex;
              return (
                <div
                  key={idx}
                  onClick={() => {
                    sfx.playClick();
                    handleReplayTargetLine(idx);
                  }}
                  style={{
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-md)',
                    background: isCurrent ? 'rgba(56, 189, 248, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                    border: isCurrent ? '1px solid var(--accent-cyan)' : '1px solid transparent',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  title="Click to replay this specific sentence"
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      color: item.speaker === 'Sarah' ? '#f472b6' : '#60a5fa'
                    }}>
                      {item.speaker}
                    </span>
                    {isCurrent && (
                      <span style={{ fontSize: '0.7rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>
                        ● SPEAKING NOW
                      </span>
                    )}
                  </div>
                  <p className={showTranscript ? '' : 'blurred-text'} style={{ fontSize: '0.92rem', color: 'var(--text-main)' }}>
                    "{item.text}"
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Interactive Tasks & Questions */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            
            {/* Task Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <span className="badge-tag badge-b1">
                Challenge {currentTaskIndex + 1} of {currentAct.tasks.length}
              </span>
              <button
                onClick={() => {
                  sfx.playClueReveal();
                  setIsHintModalOpen(true);
                }}
                className="btn-secondary"
                style={{
                  padding: '6px 12px',
                  fontSize: '0.8rem',
                  borderColor: 'rgba(245, 158, 11, 0.4)',
                  color: 'var(--accent-amber)'
                }}
              >
                <Lightbulb size={15} />
                <span>Need Clues?</span>
              </button>
            </div>

            {/* Question Title */}
            <h4 style={{ fontSize: '1.15rem', marginBottom: '14px', lineHeight: 1.5 }}>
              {currentTask.question}
            </h4>

            {/* Task Statement (if Fact vs Rumor) */}
            {currentTask.statement && (
              <div style={{
                padding: '12px 16px',
                background: 'rgba(30, 41, 59, 0.5)',
                borderRadius: 'var(--radius-md)',
                marginBottom: '16px',
                borderLeft: '4px solid var(--accent-cyan)',
                fontSize: '0.9rem',
                fontStyle: 'italic'
              }}>
                "{currentTask.statement}"
              </div>
            )}

            {/* Task Options */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '12px' }}>
              {currentTask.options.map((opt, oIdx) => {
                const isSelected = selectedAnswer === oIdx;
                const isCorrect = oIdx === currentTask.correctAnswer;
                let bg = 'rgba(255, 255, 255, 0.04)';
                let border = 'var(--border-subtle)';

                if (isAnswerSubmitted) {
                  if (isCorrect) {
                    bg = 'rgba(16, 185, 129, 0.2)';
                    border = 'var(--accent-emerald)';
                  } else if (isSelected && !isCorrect) {
                    bg = 'rgba(239, 68, 68, 0.2)';
                    border = 'var(--accent-crimson)';
                  }
                } else if (isSelected) {
                  bg = 'rgba(56, 189, 248, 0.15)';
                  border = 'var(--accent-cyan)';
                }

                return (
                  <button
                    key={oIdx}
                    onClick={() => handleSelectOption(oIdx)}
                    disabled={isAnswerSubmitted}
                    style={{
                      padding: '14px 18px',
                      borderRadius: 'var(--radius-md)',
                      background: bg,
                      border: `1px solid ${border}`,
                      color: 'var(--text-main)',
                      fontSize: '0.92rem',
                      textAlign: 'left',
                      cursor: isAnswerSubmitted ? 'default' : 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <span>{opt}</span>
                    {isAnswerSubmitted && isCorrect && <CheckCircle2 size={18} color="var(--accent-emerald)" />}
                    {isAnswerSubmitted && isSelected && !isCorrect && <XCircle size={18} color="var(--accent-crimson)" />}
                  </button>
                );
              })}
            </div>

          </div>

          {/* Action Footer */}
          <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Points: <strong style={{ color: 'var(--accent-cyan)' }}>+{currentTask.points || 100}</strong>
            </div>

            {!isAnswerSubmitted ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null}
                className="btn-primary"
                style={{ opacity: selectedAnswer === null ? 0.5 : 1 }}
              >
                <span>Submit Verification</span>
              </button>
            ) : (
              <button
                onClick={handleNextTask}
                className="btn-primary"
                style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}
              >
                <span>Next Clue</span>
                <ArrowRight size={16} />
              </button>
            )}
          </div>

        </div>

      </div>

      {/* Hint Modal */}
      <HintModal
        isOpen={isHintModalOpen}
        onClose={() => setIsHintModalOpen(false)}
        hints={currentTask.hints}
        targetLineText={targetLineText}
        onReplayTargetLine={handleReplayTargetLine}
        onDeductPoints={handleDeductPoints}
      />

    </div>
  );
}
