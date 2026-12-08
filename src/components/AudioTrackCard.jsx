import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  Square,
  SkipBack,
  SkipForward,
  RotateCcw,
  Volume2,
  Headphones,
  Video,
  FileText,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { speechService } from '../services/speechService';
import { sfx } from '../services/soundEffects';

export function AudioTrackCard({
  track,
  trackCode = 'AUDIO 06.01',
  bookRef = "Student's Book p. 58",
  title = 'Bài Nghe Cambridge Empower B1',
  subtitle = 'Lắng nghe bài nghe và làm bài tập tương tác phía dưới:',
  dialogue = [],
  audioSrc = '',
  isVideo = false,
  defaultShowTranscript = false
}) {
  const actualTrackCode = track?.id || track?.trackCode || trackCode;
  const actualBookRef = track?.bookRef || bookRef;
  const actualTitle = track?.title || title;
  const actualSubtitle = track?.subtitle || track?.focus || subtitle;
  const actualDialogue = (track?.transcript && track.transcript.length > 0)
    ? track.transcript
    : (dialogue && dialogue.length > 0 ? dialogue : []);
  const actualAudioSrc = track?.audioSrc || audioSrc || '';

  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [showTranscript, setShowTranscript] = useState(Boolean(defaultShowTranscript));
  const [availableVoices, setAvailableVoices] = useState([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState('');
  const [hasRealAudio, setHasRealAudio] = useState(Boolean(actualAudioSrc));
  const audioRef = useRef(null);

  useEffect(() => {
    setHasRealAudio(Boolean(actualAudioSrc));
  }, [actualAudioSrc]);

  const isVideoEpisode = isVideo || actualTrackCode.includes('06.15') || actualTrackCode.includes('06.18') || actualTitle.toLowerCase().includes('tiệm hoa');

  useEffect(() => {
    const updateVoices = () => {
      const voices = speechService.getAvailableEnglishVoices();
      setAvailableVoices(voices);
    };

    updateVoices();
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }

    return () => {
      speechService.stop();
    };
  }, []);

  const handleVoiceChange = (e) => {
    const vName = e.target.value;
    setSelectedVoiceName(vName);
    speechService.setPreferredVoice(vName || null);
  };

  const playWithTTS = (forcedIndex = null) => {
    if (forcedIndex === null && isPlaying && !isPaused) {
      speechService.pause();
      setIsPaused(true);
      return;
    }
    if (forcedIndex === null && isPlaying && isPaused) {
      speechService.resume();
      setIsPaused(false);
      return;
    }

    const startIdx = forcedIndex !== null
      ? forcedIndex
      : (currentLineIndex >= 0 && currentLineIndex < actualDialogue.length ? currentLineIndex : 0);

    setIsPlaying(true);
    setIsPaused(false);
    speechService.setRate(playbackRate);
    speechService.playDialogue(
      actualDialogue,
      startIdx,
      (lineIdx) => {
        setCurrentLineIndex(lineIdx);
      },
      (status) => {
        if (status.ended) {
          setIsPlaying(false);
          setIsPaused(false);
          setCurrentLineIndex(0);
        }
      }
    );
  };

  const handlePlayPause = () => {
    sfx.playClick();
    if (actualAudioSrc && hasRealAudio && audioRef.current) {
      if (isPlaying && !isPaused) {
        audioRef.current.pause();
        setIsPaused(true);
      } else if (isPlaying && isPaused) {
        audioRef.current.play().catch(() => { });
        setIsPaused(false);
      } else {
        setIsPlaying(true);
        setIsPaused(false);
        audioRef.current.playbackRate = playbackRate;
        audioRef.current.play().catch((err) => {
          console.warn('Audio playback failed, falling back to TTS:', err);
          setHasRealAudio(false);
          playWithTTS();
        });
      }
      return;
    }

    playWithTTS();
  };

  const handleStop = () => {
    sfx.playClick();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    speechService.stop();
    setIsPlaying(false);
    setIsPaused(false);
    setCurrentLineIndex(0);
  };

  const handleJumpToLine = (targetIndex) => {
    sfx.playClick();
    if (targetIndex < 0 || targetIndex >= actualDialogue.length) return;
    setCurrentLineIndex(targetIndex);

    if (actualAudioSrc && hasRealAudio && audioRef.current) {
      const dur = audioRef.current.duration || 0;
      if (dur > 0 && actualDialogue.length > 0) {
        audioRef.current.currentTime = (targetIndex / actualDialogue.length) * dur;
      }
      audioRef.current.playbackRate = playbackRate;
      audioRef.current.play().catch(() => { });
      setIsPlaying(true);
      setIsPaused(false);
      return;
    }

    playWithTTS(targetIndex);
  };

  const handleRewind = () => {
    const prevIdx = Math.max(0, currentLineIndex - 1);
    handleJumpToLine(prevIdx);
  };

  const handleForward = () => {
    const nextIdx = Math.min(actualDialogue.length - 1, currentLineIndex + 1);
    handleJumpToLine(nextIdx);
  };

  const handleReplay = () => {
    handleJumpToLine(0);
  };

  const handleRateChange = (newRate) => {
    sfx.playClick();
    setPlaybackRate(newRate);
    if (audioRef.current) {
      audioRef.current.playbackRate = newRate;
    }
    speechService.setRate(newRate);
  };

  const handleSpeakSingleLine = (line) => {
    sfx.playClick();
    speechService.speakSingleText(line.text, line.gender || 'female', playbackRate, line.speaker);
  };

  const currentLine = actualDialogue[currentLineIndex] || actualDialogue[0] || { text: '', speaker: '' };
  const uniqueSpeakers = [...new Set(actualDialogue.map(l => l.speaker).filter(Boolean))];
  const totalLines = actualDialogue.length || 1;
  const progressPercent = Math.min(100, Math.max(0, ((currentLineIndex + 1) / totalLines) * 100));

  return (
    <div style={{
      background: 'linear-gradient(135deg, #27303a 0%, #24303c 100%)',
      border: isPlaying ? '2px solid #6ba6b8' : '1px solid #3f5062',
      boxShadow: isPlaying
        ? '0 10px 28px rgba(76, 143, 168, 0.22)'
        : '0 8px 22px rgba(10, 14, 20, 0.3)',
      borderRadius: '16px',
      padding: '18px 22px',
      marginBottom: '18px',
      transition: 'all 0.25s ease'
    }}>
      {actualAudioSrc && (
        <audio
          ref={audioRef}
          src={actualAudioSrc}
          preload="auto"
          onEnded={() => {
            setIsPlaying(false);
            setIsPaused(false);
            setCurrentLineIndex(0);
          }}
          onTimeUpdate={() => {
            if (audioRef.current && actualDialogue.length > 0) {
              const dur = audioRef.current.duration || 1;
              const cur = audioRef.current.currentTime || 0;
              const ratio = Math.min(1, Math.max(0, cur / dur));
              const idx = Math.min(actualDialogue.length - 1, Math.floor(ratio * actualDialogue.length));
              setCurrentLineIndex(idx);
            }
          }}
          onError={(e) => {
            console.warn('Audio file failed to load:', actualAudioSrc, e);
            setHasRealAudio(false);
          }}
        />
      )}

      {/* Top Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: isPlaying ? 'linear-gradient(135deg, #4c8fa8, #376c82)' : '#2b404c',
            color: isPlaying ? '#eef4f7' : '#8abfd1',
            border: '1px solid #4c7c8e',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {isVideoEpisode ? <Video size={22} /> : <Headphones size={22} />}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{
                background: isVideoEpisode ? '#4a2f3d' : '#2b404c',
                color: isVideoEpisode ? '#eab8ca' : '#a9d3e0',
                border: `1px solid ${isVideoEpisode ? '#85536b' : '#4c7c8e'}`,
                fontSize: '0.74rem',
                fontWeight: 800,
                padding: '2px 8px',
                borderRadius: '6px',
                letterSpacing: '0.04em',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                {isVideoEpisode && <Video size={12} />}
                <span>{actualTrackCode}</span>
              </span>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>• {actualBookRef}</span>
              {actualAudioSrc && (
                <span style={{
                  background: '#253c34',
                  color: '#c8e6d5',
                  border: '1px solid #4c7f65',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: '6px'
                }}>
                  🎧 Audio Gốc (MP3)
                </span>
              )}
            </div>
            <h4 style={{ fontSize: '1.08rem', color: 'var(--text-main)', margin: '4px 0 0 0', fontWeight: 800 }}>
              {actualTitle}
            </h4>
          </div>
        </div>

        {/* Voice & Speed Controls */}
        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          {availableVoices.length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Giọng:</span>
              <select
                value={selectedVoiceName}
                onChange={handleVoiceChange}
                style={{
                  background: '#2f3a46',
                  color: 'var(--text-body)',
                  border: '1px solid #48586a',
                  borderRadius: '8px',
                  padding: '4px 8px',
                  fontSize: '0.76rem',
                  maxWidth: '185px',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                <option value="">🎭 Tự động phân vai giọng</option>
                {availableVoices.map((v) => (
                  <option key={v.name} value={v.name}>
                    {v.name.replace(/Microsoft |Google /g, '')}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, marginRight: '2px' }}>Tốc độ:</span>
            {[0.8, 1.0, 1.2].map((r) => (
              <button
                key={r}
                onClick={() => handleRateChange(r)}
                style={{
                  background: playbackRate === r ? '#2d5868' : '#2f3a46',
                  color: playbackRate === r ? '#eef4f7' : 'var(--text-muted)',
                  border: `1px solid ${playbackRate === r ? '#6ba6b8' : '#48586a'}`,
                  borderRadius: '8px',
                  padding: '4px 9px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {r}x
              </button>
            ))}
          </div>
        </div>
      </div>

      <p style={{ color: 'var(--text-body)', fontSize: '0.88rem', margin: '0 0 12px 0' }}>
        {actualSubtitle}
      </p>

      {/* Multi-speaker Cast Badges */}
      {uniqueSpeakers.length >= 2 && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px',
          marginBottom: '12px',
          padding: '8px 12px',
          background: '#2f3a46',
          border: '1px solid #425060',
          borderRadius: '10px'
        }}>
          <span style={{ fontSize: '0.74rem', color: '#8abfd1', fontWeight: 800 }}>
            🎭 Nhân vật:
          </span>
          {uniqueSpeakers.map((spk, idx) => {
            const config = speechService.getSpeakerConfig(spk);
            const isFemale = config.gender === 'female';
            return (
              <span
                key={idx}
                style={{
                  background: isFemale ? '#442e3b' : '#2c3d52',
                  border: `1px solid ${isFemale ? '#7d526a' : '#4c6d91'}`,
                  color: isFemale ? '#e8c2d6' : '#c0d6ee',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  padding: '2px 9px',
                  borderRadius: '12px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <span>{isFemale ? '👩' : '👨'}</span>
                <span>{spk}</span>
              </span>
            );
          })}
        </div>
      )}

      {/* Main Player Controls */}
      <div style={{
        background: '#2f3a46',
        border: '1px solid #425060',
        borderRadius: '12px',
        padding: '14px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <button
              onClick={handlePlayPause}
              style={{
                background: isPlaying && !isPaused
                  ? 'linear-gradient(135deg, #b8843f, #94631e)'
                  : 'linear-gradient(135deg, #3c7d94, #2d5f73)',
                color: '#eef4f7',
                border: isPlaying && !isPaused ? '1px solid #d0a45c' : '1px solid #5c9eb5',
                borderRadius: '10px',
                padding: '8px 16px',
                fontSize: '0.86rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              {isPlaying && !isPaused ? <Pause size={16} /> : <Play size={16} />}
              <span>{isPlaying && !isPaused ? 'Tạm Dừng' : isPaused ? 'Tiếp Tục' : `Phát (${actualTrackCode})`}</span>
            </button>

            <button
              onClick={handleStop}
              disabled={!isPlaying && !isPaused}
              style={{
                background: isPlaying || isPaused ? '#3f272a' : '#27303a',
                color: isPlaying || isPaused ? '#f2cfd1' : '#64748b',
                border: `1px solid ${isPlaying || isPaused ? '#8f4c50' : '#3a4654'}`,
                borderRadius: '10px',
                padding: '8px 12px',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: isPlaying || isPaused ? 'pointer' : 'not-allowed',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <Square size={14} />
              <span>Dừng</span>
            </button>

            <button
              onClick={handleRewind}
              style={{
                background: '#33404e',
                color: 'var(--text-body)',
                border: '1px solid #48586a',
                borderRadius: '10px',
                padding: '8px 11px',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <SkipBack size={14} />
              <span>Tua Lùi</span>
            </button>

            <button
              onClick={handleForward}
              style={{
                background: '#33404e',
                color: 'var(--text-body)',
                border: '1px solid #48586a',
                borderRadius: '10px',
                padding: '8px 11px',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <span>Tua Tới</span>
              <SkipForward size={14} />
            </button>

            <button
              onClick={handleReplay}
              style={{
                background: '#33404e',
                color: 'var(--text-body)',
                border: '1px solid #48586a',
                borderRadius: '10px',
                padding: '8px 11px',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <RotateCcw size={14} />
              <span>Về Đầu</span>
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {isPlaying && !isPaused && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '3px', background: '#2b404c', padding: '4px 10px', borderRadius: '8px' }}>
                <span style={{ fontSize: '0.72rem', color: '#8abfd1', fontWeight: 800, marginRight: '4px' }}>ĐANG PHÁT</span>
                <div style={{ width: '3px', height: '14px', background: '#72adc0', borderRadius: '2px', animation: 'pulse 0.8s infinite' }} />
                <div style={{ width: '3px', height: '18px', background: '#72adc0', borderRadius: '2px', animation: 'pulse 1.1s infinite' }} />
                <div style={{ width: '3px', height: '12px', background: '#72adc0', borderRadius: '2px', animation: 'pulse 0.7s infinite' }} />
              </div>
            )}

            <button
              onClick={() => {
                sfx.playClick();
                setShowTranscript(!showTranscript);
              }}
              style={{
                background: showTranscript ? '#2d5868' : '#27303a',
                color: showTranscript ? '#eef4f7' : '#a9d3e0',
                border: `1px solid ${showTranscript ? '#6ba6b8' : '#4c7c8e'}`,
                borderRadius: '10px',
                padding: '7px 12px',
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <FileText size={15} />
              <span>{showTranscript ? 'Ẩn Lời Thoại' : 'Xem Lời Thoại'}</span>
              {showTranscript ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>
        </div>

        {/* Interactive Progress Scrubber */}
        <div style={{ paddingTop: '8px', borderTop: '1px solid #3a4654' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.76rem', marginBottom: '6px', flexWrap: 'wrap', gap: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#8abfd1', fontWeight: 800 }}>
                📊 Tiến trình: Câu {Math.min(actualDialogue.length, currentLineIndex + 1)} / {actualDialogue.length} ({Math.round(progressPercent)}%)
              </span>
              {currentLine?.speaker && (
                <span style={{ color: 'var(--text-muted)' }}>
                  • Người nói: <b style={{ color: currentLine.gender === 'female' ? '#e8c2d6' : '#c0d6ee' }}>{currentLine.speaker}</b>
                </span>
              )}
            </div>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>
              (Bấm thanh tiến trình hoặc câu bên dưới để tua nhanh)
            </span>
          </div>

          <div
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const clickX = e.clientX - rect.left;
              const pct = Math.max(0, Math.min(1, clickX / rect.width));
              const targetIdx = Math.min(actualDialogue.length - 1, Math.floor(pct * actualDialogue.length));
              handleJumpToLine(targetIdx);
            }}
            style={{
              height: '10px',
              background: '#1e242b',
              borderRadius: '6px',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden',
              border: '1px solid #3a4654'
            }}
          >
            <div style={{
              width: `${progressPercent}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #4c8fa8 0%, #68a381 100%)',
              borderRadius: '6px',
              transition: 'width 0.25s ease'
            }} />
          </div>

          <div style={{ display: 'flex', gap: '6px', marginTop: '8px', overflowX: 'auto', paddingBottom: '2px' }}>
            {actualDialogue.map((line, idx) => {
              const isCurrent = currentLineIndex === idx;
              const isPast = currentLineIndex > idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleJumpToLine(idx)}
                  style={{
                    background: isCurrent ? '#2d5868' : isPast ? '#273b45' : '#27303a',
                    color: isCurrent ? '#eef4f7' : isPast ? '#a9d3e0' : 'var(--text-muted)',
                    border: `1px solid ${isCurrent ? '#6ba6b8' : isPast ? '#4c7c8e' : '#3a4654'}`,
                    borderRadius: '8px',
                    padding: '3px 9px',
                    fontSize: '0.72rem',
                    fontWeight: isCurrent ? 800 : 600,
                    cursor: 'pointer',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <span>#{idx + 1}</span>
                  <span style={{ fontSize: '0.68rem', opacity: 0.9 }}>{line.speaker}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Currently Playing Line Banner */}
      {(isPlaying || isPaused) && currentLine && (
        <div style={{
          marginTop: '12px',
          padding: '12px 16px',
          background: '#2b404c',
          borderLeft: '4px solid #6ba6b8',
          borderRadius: '10px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span style={{
              background: currentLine.gender === 'female' ? '#7d526a' : '#3d6387',
              color: '#eef4f7',
              fontSize: '0.72rem',
              fontWeight: 800,
              padding: '2px 8px',
              borderRadius: '6px',
              textTransform: 'uppercase'
            }}>
              {currentLine.speaker}
            </span>
            <span style={{ fontSize: '0.76rem', color: '#a9d3e0', fontWeight: 700 }}>
              (Câu {currentLineIndex + 1}/{actualDialogue.length})
            </span>
          </div>
          <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', lineHeight: 1.5 }}>
            "{currentLine.text}"
          </div>
          {currentLine.vi && (
            <div style={{ fontSize: '0.84rem', color: 'var(--text-body)', marginTop: '4px', fontStyle: 'italic' }}>
              👉 {currentLine.vi}
            </div>
          )}
        </div>
      )}

      {/* Transcript Drawer */}
      {showTranscript && (
        <div style={{
          marginTop: '14px',
          padding: '16px',
          background: '#222a33',
          border: '1px solid #3f5062',
          borderRadius: '12px',
          maxHeight: '340px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #3a4654', paddingBottom: '8px', flexWrap: 'wrap', gap: '6px' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#8abfd1' }}>
              📜 AUDIOSCRIPT TOÀN BỘ ({actualDialogue.length} CÂU)
            </span>
            <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              Bấm biểu tượng 🔊 để nghe riêng từng câu
            </span>
          </div>

          {actualDialogue.map((line, idx) => {
            const isLineActive = currentLineIndex === idx;
            return (
              <div
                key={idx}
                style={{
                  padding: '10px 14px',
                  borderRadius: '10px',
                  background: isLineActive ? '#2d4452' : '#2f3a46',
                  border: isLineActive ? '1px solid #6ba6b8' : '1px solid #3f4e5e',
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: '12px'
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{
                      background: line.gender === 'female' ? '#442e3b' : '#2c3d52',
                      color: line.gender === 'female' ? '#e8c2d6' : '#c0d6ee',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      padding: '1px 7px',
                      borderRadius: '6px'
                    }}>
                      {line.speaker}
                    </span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>#{idx + 1}</span>
                  </div>
                  <div style={{ fontSize: '0.92rem', color: 'var(--text-main)', fontWeight: 600, lineHeight: 1.45 }}>
                    {line.text}
                  </div>
                  {line.vi && (
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '3px', fontStyle: 'italic' }}>
                      {line.vi}
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <button
                    onClick={() => handleJumpToLine(idx)}
                    style={{
                      background: '#2b404c',
                      border: '1px solid #4c7c8e',
                      borderRadius: '8px',
                      padding: '4px 9px',
                      color: '#c8e4ee',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    Tua đến đây
                  </button>
                  <button
                    onClick={() => handleSpeakSingleLine(line)}
                    title="Nghe riêng câu này"
                    style={{
                      background: '#2b404c',
                      border: '1px solid #4c7c8e',
                      borderRadius: '50%',
                      width: '32px',
                      height: '32px',
                      color: '#a9d3e0',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    <Volume2 size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
