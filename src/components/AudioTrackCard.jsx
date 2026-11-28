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
  ChevronUp, 
  FastForward,
  Music
} from 'lucide-react';
import { speechService } from '../services/speechService';
import { sfx } from '../services/soundEffects';

export function AudioTrackCard({
  track,
  trackCode = "AUDIO 05.15",
  bookRef = "Student's Book p. 52",
  title = "Hội Thoại Giữa Rachel & Tina",
  subtitle = "Lắng nghe bài nghe và theo dõi lời thoại:",
  dialogue = [],
  audioSrc = "",
  isVideo = false
}) {
  const actualTrackCode = track?.id || track?.trackCode || trackCode;
  const actualBookRef = track?.bookRef || bookRef;
  const actualTitle = track?.title || title;
  const actualSubtitle = track?.subtitle || track?.focus || subtitle;
  const actualDialogue = (track?.transcript && track.transcript.length > 0)
    ? track.transcript
    : (dialogue && dialogue.length > 0 ? dialogue : []);
  const actualAudioSrc = track?.audioSrc || audioSrc || "";

  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [availableVoices, setAvailableVoices] = useState([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState('');
  const [hasRealAudio, setHasRealAudio] = useState(Boolean(actualAudioSrc));
  const audioRef = useRef(null);

  useEffect(() => {
    setHasRealAudio(Boolean(actualAudioSrc));
  }, [actualAudioSrc]);

  // Check if track is a video episode (e.g. 05.13 or explicit prop)
  const isVideoEpisode = isVideo || actualTrackCode.includes('05.13') || actualTitle.toLowerCase().includes('tiệm hoa');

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

  // 1. PLAY / PAUSE / RESUME TOGGLE
  const handlePlayPause = () => {
    sfx.playClick();
    if (actualAudioSrc && hasRealAudio && audioRef.current) {
      if (isPlaying && !isPaused) {
        audioRef.current.pause();
        setIsPaused(true);
      } else if (isPlaying && isPaused) {
        audioRef.current.play().catch(() => {});
        setIsPaused(false);
      } else {
        setIsPlaying(true);
        setIsPaused(false);
        audioRef.current.playbackRate = playbackRate;
        audioRef.current.play().catch((err) => {
          console.warn("Audio playback failed, falling back to TTS:", err);
          setHasRealAudio(false);
          playWithTTS();
        });
      }
      return;
    }

    playWithTTS();
  };

  const playWithTTS = () => {
    if (isPlaying && !isPaused) {
      speechService.pause();
      setIsPaused(true);
    } else if (isPlaying && isPaused) {
      speechService.resume();
      setIsPaused(false);
    } else {
      setIsPlaying(true);
      setIsPaused(false);
      speechService.setRate(playbackRate);
      const startIdx = currentLineIndex >= 0 && currentLineIndex < actualDialogue.length ? currentLineIndex : 0;
      speechService.playDialogue(
        actualDialogue,
        startIdx,
        (lineIdx) => {
          setCurrentLineIndex(lineIdx);
        },
        (status) => {
          setIsPlaying(status.isPlaying);
          setIsPaused(status.isPaused);
          if (status.ended) {
            setIsPlaying(false);
            setIsPaused(false);
            setCurrentLineIndex(0);
          }
        }
      );
    }
  };

  // 2. STOP (DỪNG HẲN & VỀ VỊ TRÍ ĐẦU)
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

  // 3. REWIND (TUA LÙI 1 CÂU)
  const handleRewind = () => {
    sfx.playClick();
    if (currentLineIndex > 0) {
      const targetIdx = currentLineIndex - 1;
      handleJumpToLine(targetIdx);
    } else {
      handleJumpToLine(0);
    }
  };

  // 4. FORWARD (TUA TỚI 1 CÂU)
  const handleForward = () => {
    sfx.playClick();
    if (currentLineIndex < actualDialogue.length - 1) {
      const targetIdx = currentLineIndex + 1;
      handleJumpToLine(targetIdx);
    }
  };

  // 5. JUMP TO ARBITRARY LINE (CLICK TRÊN THANH TIẾN TRÌNH HOẶC PILL)
  const handleJumpToLine = (index) => {
    sfx.playClick();
    const clamped = Math.max(0, Math.min(index, actualDialogue.length - 1));
    setCurrentLineIndex(clamped);
    setIsPlaying(true);
    setIsPaused(false);

    if (actualAudioSrc && hasRealAudio && audioRef.current && audioRef.current.duration) {
      const targetTime = (clamped / actualDialogue.length) * audioRef.current.duration;
      audioRef.current.currentTime = targetTime;
      audioRef.current.playbackRate = playbackRate;
      audioRef.current.play().catch(() => {});
      return;
    }

    speechService.setRate(playbackRate);
    speechService.jumpToLine(clamped);
  };

  // 6. REPLAY FROM SCRATCH
  const handleReplay = () => {
    sfx.playClick();
    if (actualAudioSrc && hasRealAudio && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.playbackRate = playbackRate;
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
      setIsPaused(false);
      setCurrentLineIndex(0);
      return;
    }
    speechService.stop();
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

  const currentLine = actualDialogue[currentLineIndex] || actualDialogue[0] || { text: "", speaker: "" };
  const uniqueSpeakers = [...new Set(actualDialogue.map(l => l.speaker).filter(Boolean))];
  const totalLines = actualDialogue.length || 1;
  const progressPercent = Math.min(100, Math.max(0, ((currentLineIndex + 1) / totalLines) * 100));

  return (
    <div style={{
      background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.9) 100%)',
      border: isPlaying ? '1px solid #38bdf8' : '1px solid rgba(56, 189, 248, 0.25)',
      boxShadow: isPlaying ? '0 0 24px rgba(56, 189, 248, 0.25)' : '0 4px 20px rgba(0, 0, 0, 0.3)',
      borderRadius: '14px',
      padding: '20px 24px',
      marginBottom: '18px',
      transition: 'all 0.3s ease'
    }}>
      {/* Hidden Native Audio Element for Real Audio Playback */}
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
            console.warn("Audio file failed to load:", actualAudioSrc, e);
            setHasRealAudio(false);
          }}
        />
      )}

      {/* Top Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '10px',
            background: isPlaying ? 'linear-gradient(135deg, #0284c7, #38bdf8)' : 'rgba(56, 189, 248, 0.15)',
            color: isPlaying ? '#ffffff' : '#38bdf8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: isPlaying ? '0 0 14px rgba(56, 189, 248, 0.5)' : 'none'
          }}>
            {isVideoEpisode ? <Video size={22} /> : <Headphones size={22} />}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{
                background: isVideoEpisode ? 'rgba(236, 72, 153, 0.2)' : 'rgba(56, 189, 248, 0.2)',
                color: isVideoEpisode ? '#f472b6' : '#38bdf8',
                fontSize: '0.74rem',
                fontWeight: 800,
                padding: '2px 8px',
                borderRadius: '4px',
                letterSpacing: '0.05em',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                {isVideoEpisode && <Video size={12} />}
                <span>{actualTrackCode}</span>
              </span>
              <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>• {actualBookRef}</span>
              {isVideoEpisode && (
                <span style={{
                  background: 'rgba(168, 85, 247, 0.2)',
                  color: '#c084fc',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  padding: '1px 6px',
                  borderRadius: '4px'
                }}>
                  🎬 Video Tập Phim B1
                </span>
              )}
              {actualAudioSrc && (
                <span style={{
                  background: 'rgba(34, 197, 94, 0.2)',
                  color: '#4ade80',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  padding: '1px 6px',
                  borderRadius: '4px'
                }}>
                  🎧 File Audio Gốc (MP3)
                </span>
              )}
            </div>
            <h4 style={{ fontSize: '1.15rem', color: '#f8fafc', margin: '3px 0 0 0', fontWeight: 700 }}>
              {actualTitle}
            </h4>
          </div>
        </div>

        {/* Controls: Voice selector & Speed */}
        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          {availableVoices.length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Giọng đọc:</span>
              <select
                value={selectedVoiceName}
                onChange={handleVoiceChange}
                style={{
                  background: 'rgba(30, 41, 59, 0.9)',
                  color: '#e2e8f0',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                  borderRadius: '6px',
                  padding: '3px 8px',
                  fontSize: '0.76rem',
                  maxWidth: '190px',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                <option value="">🎭 Tự động phân vai giọng (Chuẩn từng nhân vật)</option>
                {availableVoices.map((v) => (
                  <option key={v.name} value={v.name}>
                    {v.name.replace(/Microsoft |Google /g, '')}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Speed Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8', marginRight: '2px' }}>Tốc độ:</span>
            {[0.8, 1.0, 1.2].map((r) => (
              <button
                key={r}
                onClick={() => handleRateChange(r)}
                style={{
                  background: playbackRate === r ? '#0284c7' : 'rgba(30, 41, 59, 0.8)',
                  color: playbackRate === r ? '#ffffff' : '#94a3b8',
                  border: `1px solid ${playbackRate === r ? '#38bdf8' : 'rgba(56, 189, 248, 0.15)'}`,
                  borderRadius: '6px',
                  padding: '3px 8px',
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

      <p style={{ color: '#94a3b8', fontSize: '0.86rem', margin: '0 0 12px 0' }}>
        {actualSubtitle}
      </p>

      {/* Multi-speaker Cast Badges */}
      {uniqueSpeakers.length >= 2 && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px',
          marginBottom: '14px',
          padding: '8px 12px',
          background: 'rgba(56, 189, 248, 0.08)',
          border: '1px solid rgba(56, 189, 248, 0.2)',
          borderRadius: '8px'
        }}>
          <span style={{ fontSize: '0.74rem', color: '#38bdf8', fontWeight: 800 }}>
            🎭 Phân vai lồng tiếng:
          </span>
          {uniqueSpeakers.map((spk, idx) => {
            const config = speechService.getSpeakerConfig(spk);
            const isFemale = config.gender === 'female';
            return (
              <span
                key={idx}
                style={{
                  background: isFemale ? 'rgba(236, 72, 153, 0.18)' : 'rgba(59, 130, 246, 0.18)',
                  border: `1px solid ${isFemale ? 'rgba(236, 72, 153, 0.4)' : 'rgba(59, 130, 246, 0.4)'}`,
                  color: isFemale ? '#f472b6' : '#60a5fa',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: '12px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <span>{isFemale ? '👩' : '👨'}</span>
                <span>{spk}</span>
                <span style={{ fontSize: '0.68rem', opacity: 0.85 }}>({config.label.includes('(') ? config.label.split('(')[1].replace(')', '') : (config.pitch > 1.05 ? 'Cao/Sáng' : 'Trầm')})</span>
              </span>
            );
          })}
        </div>
      )}

      {/* Main Player Bar: Full Controls + Progress Scrubber */}
      <div style={{
        background: 'rgba(15, 23, 42, 0.85)',
        border: '1px solid rgba(56, 189, 248, 0.25)',
        borderRadius: '12px',
        padding: '14px 18px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        {/* Buttons Row */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          {/* Audio Action Buttons: Play/Pause/Resume, Stop, Rewind, Forward, Replay */}
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            {/* Play / Pause / Resume */}
            <button
              onClick={handlePlayPause}
              style={{
                background: isPlaying && !isPaused
                  ? 'linear-gradient(135deg, #f59e0b, #d97706)'
                  : 'linear-gradient(135deg, #0284c7, #2563eb)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                padding: '8px 16px',
                fontSize: '0.88rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: isPlaying && !isPaused ? '0 4px 14px rgba(245, 158, 11, 0.4)' : '0 4px 14px rgba(2, 132, 199, 0.4)',
                transition: 'all 0.15s ease'
              }}
            >
              {isPlaying && !isPaused ? <Pause size={17} /> : <Play size={17} />}
              <span>{isPlaying && !isPaused ? 'Tạm Dừng' : isPaused ? 'Tiếp Tục Nghe' : `Phát (${actualTrackCode})`}</span>
            </button>

            {/* Dừng Hẳn (Stop) */}
            <button
              onClick={handleStop}
              title="Dừng hẳn và về đầu"
              disabled={!isPlaying && !isPaused}
              style={{
                background: isPlaying || isPaused ? 'rgba(239, 68, 68, 0.2)' : 'rgba(30, 41, 59, 0.5)',
                color: isPlaying || isPaused ? '#f87171' : '#64748b',
                border: `1px solid ${isPlaying || isPaused ? 'rgba(239, 68, 68, 0.4)' : 'rgba(255, 255, 255, 0.05)'}`,
                borderRadius: '8px',
                padding: '8px 12px',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: isPlaying || isPaused ? 'pointer' : 'not-allowed',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <Square size={15} />
              <span>Dừng Hẳn</span>
            </button>

            {/* Tua Lùi 1 câu */}
            <button
              onClick={handleRewind}
              title="Tua về câu trước (Rewind)"
              style={{
                background: 'rgba(30, 41, 59, 0.8)',
                color: '#cbd5e1',
                border: '1px solid rgba(56, 189, 248, 0.25)',
                borderRadius: '8px',
                padding: '8px 12px',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <SkipBack size={15} />
              <span>Tua Lùi</span>
            </button>

            {/* Tua Tới 1 câu */}
            <button
              onClick={handleForward}
              title="Tua tới câu kế tiếp (Forward)"
              style={{
                background: 'rgba(30, 41, 59, 0.8)',
                color: '#cbd5e1',
                border: '1px solid rgba(56, 189, 248, 0.25)',
                borderRadius: '8px',
                padding: '8px 12px',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <span>Tua Tới</span>
              <SkipForward size={15} />
            </button>

            {/* Phát Lại Từ Đầu */}
            <button
              onClick={handleReplay}
              title="Phát lại từ câu đầu tiên"
              style={{
                background: 'rgba(30, 41, 59, 0.8)',
                color: '#cbd5e1',
                border: '1px solid rgba(56, 189, 248, 0.25)',
                borderRadius: '8px',
                padding: '8px 12px',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <RotateCcw size={15} />
              <span>Về Đầu</span>
            </button>
          </div>

          {/* Right: Equalizer indicator & Transcript Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {isPlaying && !isPaused && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '3px', background: 'rgba(56, 189, 248, 0.1)', padding: '4px 8px', borderRadius: '6px' }}>
                <span style={{ fontSize: '0.72rem', color: '#38bdf8', fontWeight: 800, marginRight: '4px' }}>ĐANG PHÁT</span>
                <div style={{ width: '3px', height: '14px', background: '#38bdf8', borderRadius: '2px', animation: 'pulse 0.8s infinite' }} />
                <div style={{ width: '3px', height: '20px', background: '#38bdf8', borderRadius: '2px', animation: 'pulse 1.1s infinite' }} />
                <div style={{ width: '3px', height: '12px', background: '#38bdf8', borderRadius: '2px', animation: 'pulse 0.7s infinite' }} />
              </div>
            )}

            {isPaused && (
              <span style={{ fontSize: '0.75rem', color: '#f59e0b', fontWeight: 800, background: 'rgba(245, 158, 11, 0.15)', padding: '4px 8px', borderRadius: '6px' }}>
                ⏸ TẠM DỪNG
              </span>
            )}

            <button
              onClick={() => {
                sfx.playClick();
                setShowTranscript(!showTranscript);
              }}
              style={{
                background: showTranscript ? 'rgba(56, 189, 248, 0.2)' : 'transparent',
                color: '#38bdf8',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                borderRadius: '8px',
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

        {/* ========================================================================= */}
        {/* INTERACTIVE PROGRESS BAR & SCRUBBER (CLICK ĐỂ TUA TRỰC TIẾP ĐẾN BẤT KỲ CÂU NÀO) */}
        {/* ========================================================================= */}
        <div style={{
          paddingTop: '6px',
          borderTop: '1px solid rgba(255, 255, 255, 0.07)'
        }}>
          {/* Header Info */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.76rem',
            marginBottom: '6px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#38bdf8', fontWeight: 800 }}>
                📊 Tiến trình: Câu {Math.min(actualDialogue.length, currentLineIndex + 1)} / {actualDialogue.length} ({Math.round(progressPercent)}%)
              </span>
              {currentLine && (
                <span style={{ color: '#94a3b8' }}>
                  • Người nói: <b style={{ color: currentLine.gender === 'female' ? '#f472b6' : '#60a5fa' }}>{currentLine.speaker}</b>
                </span>
              )}
            </div>
            <span style={{ color: '#64748b', fontSize: '0.7rem' }}>
              (Nhấp chuột vào thanh hoặc số câu để tua ngay)
            </span>
          </div>

          {/* Clickable Progress Bar Track */}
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
              background: 'rgba(30, 41, 59, 0.9)',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              borderRadius: '6px',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden'
            }}
            title="Nhấn để tua đến vị trí câu tương ứng"
          >
            <div style={{
              width: `${progressPercent}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #0284c7 0%, #38bdf8 100%)',
              borderRadius: '6px',
              boxShadow: '0 0 10px rgba(56, 189, 248, 0.5)',
              transition: 'width 0.25s ease'
            }} />
          </div>

          {/* Quick Sentence Pills (Tua nhanh qua từng câu thoại) */}
          <div style={{
            display: 'flex',
            gap: '6px',
            marginTop: '8px',
            overflowX: 'auto',
            paddingBottom: '2px'
          }}>
            {actualDialogue.map((line, idx) => {
              const isCurrent = currentLineIndex === idx;
              const isPast = currentLineIndex > idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleJumpToLine(idx)}
                  title={`Tua đến câu ${idx + 1}: [${line.speaker}] "${line.text}"`}
                  style={{
                    background: isCurrent
                      ? '#0284c7'
                      : isPast
                        ? 'rgba(56, 189, 248, 0.18)'
                        : 'rgba(30, 41, 59, 0.7)',
                    color: isCurrent ? '#ffffff' : isPast ? '#38bdf8' : '#94a3b8',
                    border: `1px solid ${isCurrent ? '#38bdf8' : isPast ? 'rgba(56, 189, 248, 0.3)' : 'rgba(255, 255, 255, 0.08)'}`,
                    borderRadius: '6px',
                    padding: '2px 8px',
                    fontSize: '0.72rem',
                    fontWeight: isCurrent ? 800 : 600,
                    cursor: 'pointer',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <span>#{idx + 1}</span>
                  <span style={{ fontSize: '0.66rem', opacity: 0.85 }}>{line.speaker}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Currently Playing Line Banner */}
      {(isPlaying || isPaused) && currentLine && (
        <div style={{
          marginTop: '14px',
          padding: '14px 18px',
          background: 'rgba(2, 132, 199, 0.12)',
          borderLeft: '4px solid #38bdf8',
          borderRadius: '8px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span style={{
              background: currentLine.gender === 'female' ? '#ec4899' : '#3b82f6',
              color: 'white',
              fontSize: '0.72rem',
              fontWeight: 800,
              padding: '2px 8px',
              borderRadius: '4px',
              textTransform: 'uppercase'
            }}>
              {currentLine.speaker}
            </span>
            <span style={{ fontSize: '0.76rem', color: '#94a3b8' }}>
              (Câu {currentLineIndex + 1}/{actualDialogue.length})
            </span>
            {isPaused && (
              <span style={{ fontSize: '0.7rem', color: '#f59e0b', fontWeight: 700 }}>
                [ĐANG TẠM DỪNG]
              </span>
            )}
          </div>
          <div style={{ fontSize: '1.02rem', fontWeight: 600, color: '#f8fafc', lineHeight: 1.5 }}>
            "{currentLine.text}"
          </div>
          {currentLine.vi && (
            <div style={{ fontSize: '0.84rem', color: '#94a3b8', marginTop: '4px', fontStyle: 'italic' }}>
              👉 {currentLine.vi}
            </div>
          )}
        </div>
      )}

      {/* Transcript Drawer */}
      {showTranscript && (
        <div style={{
          marginTop: '16px',
          padding: '16px',
          background: 'rgba(15, 23, 42, 0.85)',
          border: '1px solid rgba(56, 189, 248, 0.2)',
          borderRadius: '10px',
          maxHeight: '360px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(56, 189, 248, 0.15)', paddingBottom: '8px', marginBottom: '4px' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#38bdf8' }}>
              📜 AUDIOSCRIPT TOÀN BỘ ({actualDialogue.length} CÂU THOẠI)
            </span>
            <span style={{ fontSize: '0.74rem', color: '#94a3b8' }}>
              Bấm biểu tượng loa 🔊 ở mỗi câu để nghe lại riêng câu đó
            </span>
          </div>

          {actualDialogue.map((line, idx) => {
            const isLineActive = currentLineIndex === idx;
            return (
              <div
                key={idx}
                style={{
                  padding: '10px 14px',
                  borderRadius: '8px',
                  background: isLineActive ? 'rgba(56, 189, 248, 0.15)' : 'rgba(30, 41, 59, 0.45)',
                  border: isLineActive ? '1px solid #38bdf8' : '1px solid rgba(255, 255, 255, 0.05)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: '12px'
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{
                      background: line.gender === 'female' ? 'rgba(236, 72, 153, 0.2)' : 'rgba(59, 130, 246, 0.2)',
                      color: line.gender === 'female' ? '#f472b6' : '#60a5fa',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      padding: '1px 6px',
                      borderRadius: '4px'
                    }}>
                      {line.speaker}
                    </span>
                    <span style={{ fontSize: '0.72rem', color: '#64748b' }}>#{idx + 1}</span>
                  </div>
                  <div style={{ fontSize: '0.92rem', color: '#f8fafc', fontWeight: 600, lineHeight: 1.4 }}>
                    {line.text}
                  </div>
                  {line.vi && (
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '3px', fontStyle: 'italic' }}>
                      {line.vi}
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <button
                    onClick={() => handleJumpToLine(idx)}
                    title="Tua và phát từ câu này"
                    style={{
                      background: 'rgba(56, 189, 248, 0.15)',
                      border: '1px solid rgba(56, 189, 248, 0.3)',
                      borderRadius: '6px',
                      padding: '4px 8px',
                      color: '#38bdf8',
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
                      background: 'rgba(56, 189, 248, 0.15)',
                      border: 'none',
                      borderRadius: '50%',
                      width: '32px',
                      height: '32px',
                      color: '#38bdf8',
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
