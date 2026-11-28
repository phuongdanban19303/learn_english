import React, { useState } from 'react';
import { listeningB2Data } from '../data/listeningB2Data';
import { AudioPlayerBar } from './AudioPlayerBar';
import { HintModal } from './HintModal';
import { sfx } from '../services/soundEffects';
import { speechService } from '../services/speechService';
import { ShieldAlert, FileText, CheckCircle2, XCircle, Lightbulb, ArrowRight, Flame, Scale } from 'lucide-react';

export function ListeningB2Game({ onGameComplete, onScoreUpdate }) {
  const [currentActIndex, setCurrentActIndex] = useState(0);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [isDossierOpen, setIsDossierOpen] = useState(false);
  const [isHintModalOpen, setIsHintModalOpen] = useState(false);
  const [score, setScore] = useState(0);
  const [objectionTriggered, setObjectionTriggered] = useState(false);
  const [objectionFeedback, setObjectionFeedback] = useState('');
  const [taskHistory, setTaskHistory] = useState([]);

  const currentAct = listeningB2Data.acts[currentActIndex];
  const currentTask = currentAct.tasks[currentTaskIndex];

  const handleLineChange = (lineIdx) => {
    setCurrentLineIndex(lineIdx);
  };

  const handleObjectionClick = () => {
    sfx.playObjectionAlert();
    const targetIdx = currentAct.objectionTargetLineIndex;
    
    // Check if the current spoken line matches the target contradiction line
    if (Math.abs(currentLineIndex - targetIdx) <= 1) {
      sfx.playCorrect();
      setObjectionTriggered(true);
      setObjectionFeedback('CRITICAL HIT! You caught Julian Vance contradicting his own testimony!');
      const newScore = score + 150;
      setScore(newScore);
      if (onScoreUpdate) onScoreUpdate(newScore);
    } else {
      sfx.playIncorrect();
      setObjectionTriggered(true);
      setObjectionFeedback('Premature objection! Listen closer to find where his statement conflicts with server logs.');
    }

    setTimeout(() => {
      setObjectionTriggered(false);
      setObjectionFeedback('');
    }, 4500);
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
      const pointsGained = currentTask.points || 150;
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
      if (currentActIndex + 1 < listeningB2Data.acts.length) {
        setCurrentActIndex(currentActIndex + 1);
        setCurrentTaskIndex(0);
        setCurrentLineIndex(0);
        setSelectedAnswer(null);
        setIsAnswerSubmitted(false);
      } else {
        sfx.playVictory();
        if (onGameComplete) {
          onGameComplete({
            level: 'B2',
            gameTitle: listeningB2Data.title,
            score,
            totalTasks: 9,
            correctCount: taskHistory.filter(t => t.isCorrect).length + (selectedAnswer === currentTask.correctAnswer ? 1 : 0),
            vocabularyList: listeningB2Data.vocabularyList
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
      
      {/* Top Banner: Interrogation Acts & Evidence Dossier Trigger */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        
        {/* Act Stepper */}
        <div style={{ display: 'flex', gap: '10px', flex: '1 1 500px' }}>
          {listeningB2Data.acts.map((act, idx) => (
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
                flex: 1,
                padding: '10px 14px',
                cursor: 'pointer',
                border: idx === currentActIndex ? '1px solid var(--accent-violet)' : '1px solid var(--border-subtle)',
                background: idx === currentActIndex ? 'rgba(129, 140, 248, 0.15)' : 'var(--bg-card)',
                color: 'var(--text-main)',
                textAlign: 'left'
              }}
            >
              <div style={{ fontSize: '0.7rem', color: idx === currentActIndex ? 'var(--accent-violet)' : 'var(--text-muted)', fontWeight: 600 }}>
                PHASE {act.actNumber}
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {act.title}
              </div>
            </button>
          ))}
        </div>

        {/* Evidence Dossier Toggle */}
        <button
          onClick={() => {
            sfx.playClick();
            setIsDossierOpen(!isDossierOpen);
          }}
          className="btn-secondary"
          style={{
            borderColor: isDossierOpen ? 'var(--accent-amber)' : 'var(--border-subtle)',
            color: isDossierOpen ? 'var(--accent-amber)' : 'var(--text-main)',
            background: isDossierOpen ? 'rgba(245, 158, 11, 0.15)' : 'rgba(30, 41, 59, 0.8)'
          }}
        >
          <FileText size={16} />
          <span>Case Evidence Dossier ({listeningB2Data.dossierEvidence.length})</span>
        </button>

      </div>

      {/* Dossier Expanded Tray */}
      {isDossierOpen && (
        <div className="glass-panel" style={{
          padding: '18px 24px',
          marginBottom: '20px',
          background: 'rgba(20, 28, 48, 0.95)',
          border: '1px solid rgba(245, 158, 11, 0.4)'
        }}>
          <h4 style={{ fontSize: '0.95rem', color: 'var(--accent-amber)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Scale size={18} />
            <span>CONFIDENTIAL CASE EVIDENCE FILES</span>
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
            {listeningB2Data.dossierEvidence.map(ev => (
              <div key={ev.id} style={{
                background: 'rgba(0, 0, 0, 0.35)',
                padding: '12px 14px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(255, 255, 255, 0.08)'
              }}>
                <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-main)', marginBottom: '4px' }}>{ev.title}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{ev.desc}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Audio Player Bar */}
      <AudioPlayerBar
        actTitle={`B2 Phase ${currentAct.actNumber}: ${currentAct.title}`}
        dialogueLines={currentAct.dialogue}
        currentLineIndex={currentLineIndex}
        onLineChange={handleLineChange}
        ambientType="interrogation"
      />

      {/* Objection Buzzer & Live Status Banner */}
      <div className="glass-panel" style={{
        padding: '14px 24px',
        marginBottom: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '14px',
        background: 'linear-gradient(90deg, rgba(239, 68, 68, 0.08) 0%, rgba(15, 23, 42, 0.7) 100%)',
        border: '1px solid rgba(239, 68, 68, 0.3)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'rgba(239, 68, 68, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent-crimson)'
          }}>
            <Flame size={22} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-main)' }}>
              Real-Time Contradiction Buzzer
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Hear Julian make a conflicting statement while audio plays? Slam the Objection button!
            </div>
          </div>
        </div>

        <button
          onClick={handleObjectionClick}
          className="btn-primary btn-objection"
          style={{
            background: 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)',
            padding: '12px 28px',
            fontSize: '1rem',
            fontWeight: 800,
            letterSpacing: '0.05em',
            border: '2px solid rgba(255, 255, 255, 0.3)'
          }}
        >
          <ShieldAlert size={20} />
          <span>OBJECTION!</span>
        </button>
      </div>

      {/* Objection alert message feedback */}
      {objectionFeedback && (
        <div style={{
          padding: '14px 20px',
          borderRadius: 'var(--radius-md)',
          marginBottom: '20px',
          background: objectionFeedback.includes('CRITICAL HIT') ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
          border: objectionFeedback.includes('CRITICAL HIT') ? '1px solid var(--accent-emerald)' : '1px solid var(--accent-crimson)',
          color: 'var(--text-main)',
          fontSize: '0.9rem',
          fontWeight: 600,
          textAlign: 'center'
        }}>
          {objectionFeedback}
        </div>
      )}

      {/* Two Column Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
        
        {/* Left: Interrogation Audio Dialogue Feed */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
            <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>🎙️ Interrogation Transcript Feed</span>
            </h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Click any line to replay</span>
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
              const isJulian = item.speaker.includes('Julian');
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
                    background: isCurrent ? 'rgba(129, 140, 248, 0.2)' : 'rgba(255, 255, 255, 0.03)',
                    border: isCurrent ? '1px solid var(--accent-violet)' : '1px solid transparent',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      color: isJulian ? '#f59e0b' : '#38bdf8'
                    }}>
                      {item.speaker}
                    </span>
                    {isCurrent && (
                      <span style={{ fontSize: '0.7rem', color: 'var(--accent-violet)', fontWeight: 600 }}>
                        ● SPEAKING NOW
                      </span>
                    )}
                  </div>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-main)' }}>
                    "{item.text}"
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: B2 Analysis Tasks & Inference */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <span className="badge-tag badge-b2">
                B2 Analysis {currentTaskIndex + 1} of {currentAct.tasks.length}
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
                  borderColor: 'rgba(129, 140, 248, 0.4)',
                  color: 'var(--accent-violet)'
                }}
              >
                <Lightbulb size={15} />
                <span>Forensic Clues</span>
              </button>
            </div>

            {/* Question */}
            <h4 style={{ fontSize: '1.15rem', marginBottom: '16px', lineHeight: 1.5 }}>
              {currentTask.question}
            </h4>

            {/* Options */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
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
                  bg = 'rgba(129, 140, 248, 0.2)';
                  border = 'var(--accent-violet)';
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

          {/* Footer */}
          <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Value: <strong style={{ color: 'var(--accent-violet)' }}>+{currentTask.points || 150} pts</strong>
            </div>

            {!isAnswerSubmitted ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null}
                className="btn-primary"
                style={{ 
                  background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
                  opacity: selectedAnswer === null ? 0.5 : 1 
                }}
              >
                <span>File Evidence</span>
              </button>
            ) : (
              <button
                onClick={handleNextTask}
                className="btn-primary"
                style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}
              >
                <span>Next Phase</span>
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
