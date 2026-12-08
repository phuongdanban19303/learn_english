import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  Square,
  RotateCcw,
  Volume2,
  Headphones,
  Video,
  FileText,
  ChevronDown,
  ChevronUp,
  Rewind,
  FastForward
} from 'lucide-react';
import { speechService } from '../services/speechService';
import { sfx } from '../services/soundEffects';
import { formatAudioTime, clampSeekTime } from '../utils/audioTime';

const SEEK_STEP_SECONDS = 5;
const PLAYBACK_RATES = [0.8, 1.0, 1.2];

export function AudioTrackCard({
  track,
  trackCode = 'AUDIO 07.01',
  bookRef = "Student's Book",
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
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [showTranscript, setShowTranscript] = useState(Boolean(defaultShowTranscript));
  const [hasRealAudio, setHasRealAudio] = useState(Boolean(actualAudioSrc));
  const audioRef = useRef(null);

  useEffect(() => {
    setHasRealAudio(Boolean(actualAudioSrc));
    setCurrentTime(0);
    setDuration(0);
    setCurrentLineIndex(0);
    setIsPlaying(false);
    setIsPaused(false);
  }, [actualAudioSrc]);

  useEffect(() => {
    return () => {
      speechService.stop();
    };
  }, []);

  const isVideoEpisode = isVideo || actualTrackCode.includes('06.15') || actualTrackCode.includes('06.18') || actualTrackCode.includes('07.10') || actualTrackCode.includes('07.12');

  const syncLineFromTime = (timeSec, totalDuration) => {
    if (actualDialogue.length === 0 || totalDuration <= 0) return;
    const ratio = Math.min(1, Math.max(0, timeSec / totalDuration));
    const nextIdx = Math.min(actualDialogue.length - 1, Math.floor(ratio * actualDialogue.length));
    setCurrentLineIndex(nextIdx);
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
        return;
      }
      if (isPlaying && isPaused) {
        audioRef.current.play().catch(() => {});
        setIsPaused(false);
        return;
      }
      setIsPlaying(true);
      setIsPaused(false);
      audioRef.current.playbackRate = playbackRate;
      audioRef.current.play().catch((err) => {
        console.warn('Audio playback failed, falling back to TTS:', err);
        setHasRealAudio(false);
        playWithTTS();
      });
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
    setCurrentTime(0);
    setCurrentLineIndex(0);
  };

  const handleSeekBySeconds = (deltaSeconds) => {
    sfx.playClick();
    if (actualAudioSrc && hasRealAudio && audioRef.current) {
      const totalDur = audioRef.current.duration || duration;
      const nextTime = clampSeekTime((audioRef.current.currentTime || 0) + deltaSeconds, totalDur);
      audioRef.current.currentTime = nextTime;
      setCurrentTime(nextTime);
      syncLineFromTime(nextTime, totalDur);
      return;
    }

    const step = deltaSeconds < 0 ? -1 : 1;
    const nextIdx = Math.max(0, Math.min(actualDialogue.length - 1, currentLineIndex + step));
    handleJumpToLine(nextIdx);
  };

  const handleSliderChange = (e) => {
    const rawValue = parseFloat(e.target.value);
    if (!Number.isFinite(rawValue)) return;

    if (actualAudioSrc && hasRealAudio && audioRef.current) {
      const totalDur = audioRef.current.duration || duration;
      const nextTime = clampSeekTime(rawValue, totalDur);
      audioRef.current.currentTime = nextTime;
      setCurrentTime(nextTime);
      syncLineFromTime(nextTime, totalDur);
      return;
    }

    const targetIdx = Math.max(0, Math.min(actualDialogue.length - 1, Math.round(rawValue)));
    handleJumpToLine(targetIdx);
  };

  const handleJumpToLine = (targetIndex) => {
    sfx.playClick();
    if (targetIndex < 0 || targetIndex >= actualDialogue.length) return;
    setCurrentLineIndex(targetIndex);

    if (actualAudioSrc && hasRealAudio && audioRef.current) {
      const totalDur = audioRef.current.duration || duration;
      if (totalDur > 0 && actualDialogue.length > 0) {
        const nextTime = clampSeekTime((targetIndex / actualDialogue.length) * totalDur, totalDur);
        audioRef.current.currentTime = nextTime;
        setCurrentTime(nextTime);
      }
      audioRef.current.playbackRate = playbackRate;
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
      setIsPaused(false);
      return;
    }

    playWithTTS(targetIndex);
  };

  const handleReplay = () => {
    sfx.playClick();
    if (actualAudioSrc && hasRealAudio && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.playbackRate = playbackRate;
      audioRef.current.play().catch(() => {});
      setCurrentTime(0);
      setCurrentLineIndex(0);
      setIsPlaying(true);
      setIsPaused(false);
      return;
    }
    playWithTTS(0);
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
    speechService.speakSingleText(line.text, line.gender || 'female', playbackRate);
  };

  const currentLine = actualDialogue[currentLineIndex] || actualDialogue[0] || { text: '' };
  const totalLines = actualDialogue.length || 1;
  const useRealSlider = Boolean(actualAudioSrc && hasRealAudio);
  const sliderMax = useRealSlider ? (duration > 0 ? duration : 100) : Math.max(1, totalLines - 1);
  const sliderValue = useRealSlider ? Math.min(currentTime, sliderMax) : Math.min(currentLineIndex, sliderMax);
  const playedPercent = sliderMax > 0 ? Math.min(100, Math.max(0, (sliderValue / sliderMax) * 100)) : 0;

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
          preload="metadata"
          onLoadedMetadata={() => {
            if (audioRef.current && Number.isFinite(audioRef.current.duration)) {
              setDuration(audioRef.current.duration);
            }
          }}
          onEnded={() => {
            setIsPlaying(false);
            setIsPaused(false);
            setCurrentTime(0);
            setCurrentLineIndex(0);
          }}
          onTimeUpdate={() => {
            if (!audioRef.current) return;
            const cur = audioRef.current.currentTime || 0;
            const dur = audioRef.current.duration || duration;
            setCurrentTime(cur);
            if (dur > 0 && dur !== duration) {
              setDuration(dur);
            }
            syncLineFromTime(cur, dur);
          }}
          onError={(e) => {
            console.warn('Audio file failed to load:', actualAudioSrc, e);
            setHasRealAudio(false);
          }}
        />
      )}

      {/* Top Header (Clean — No Role/Voice Selector Clutter) */}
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

        {/* Speed Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 600, marginRight: '2px' }}>Tốc độ:</span>
          {PLAYBACK_RATES.map((r) => (
            <button
              key={r}
              onClick={() => handleRateChange(r)}
              style={{
                background: playbackRate === r ? '#2d5868' : '#2f3a46',
                color: playbackRate === r ? '#eef4f7' : 'var(--text-muted)',
                border: `1px solid ${playbackRate === r ? '#6ba6b8' : '#48586a'}`,
                borderRadius: '8px',
                padding: '4px 10px',
                fontSize: '0.76rem',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              {r}x
            </button>
          ))}
        </div>
      </div>

      <p style={{ color: 'var(--text-body)', fontSize: '0.88rem', margin: '0 0 12px 0' }}>
        {actualSubtitle}
      </p>

      {/* Main Player Controls + Video-style Draggable Scrubber */}
      <div style={{
        background: '#2f3a46',
        border: '1px solid #425060',
        borderRadius: '12px',
        padding: '14px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px'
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
              <span>{isPlaying && !isPaused ? 'Tạm Dừng' : isPaused ? 'Tiếp Tục' : 'Phát Audio'}</span>
            </button>

            <button
              onClick={handleStop}
              disabled={!isPlaying && !isPaused && currentTime === 0}
              style={{
                background: isPlaying || isPaused || currentTime > 0 ? '#3f272a' : '#27303a',
                color: isPlaying || isPaused || currentTime > 0 ? '#f2cfd1' : '#64748b',
                border: `1px solid ${isPlaying || isPaused || currentTime > 0 ? '#8f4c50' : '#3a4654'}`,
                borderRadius: '10px',
                padding: '8px 12px',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: isPlaying || isPaused || currentTime > 0 ? 'pointer' : 'not-allowed',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <Square size={14} />
              <span>Dừng</span>
            </button>

            <button
              onClick={() => handleSeekBySeconds(-SEEK_STEP_SECONDS)}
              title="Tua lùi 5 giây"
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
              <Rewind size={14} />
              <span>-5s</span>
            </button>

            <button
              onClick={() => handleSeekBySeconds(SEEK_STEP_SECONDS)}
              title="Tua tới 5 giây"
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
              <span>+5s</span>
              <FastForward size={14} />
            </button>

            <button
              onClick={handleReplay}
              title="Phát lại từ đầu"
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

        {/* Video-style Draggable Range Scrubber */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingTop: '8px', borderTop: '1px solid #3a4654' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#a9d3e0', fontVariantNumeric: 'tabular-nums', minWidth: '44px' }}>
              {useRealSlider ? formatAudioTime(currentTime) : `#${currentLineIndex + 1}`}
            </span>

            <input
              type="range"
              className="audio-scrubber"
              aria-label="Thanh kéo thả tua tiến trình bài nghe"
              min={0}
              max={sliderMax}
              step={useRealSlider ? 0.1 : 1}
              value={sliderValue}
              onChange={handleSliderChange}
              style={{
                background: `linear-gradient(to right, #4c8fa8 0%, #68a381 ${playedPercent}%, #1e242b ${playedPercent}%, #1e242b 100%)`
              }}
            />

            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums', minWidth: '44px', textAlign: 'right' }}>
              {useRealSlider ? formatAudioTime(duration) : `/${totalLines}`}
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.73rem', color: 'var(--text-muted)' }}>
            <span>Tiến trình: {Math.round(playedPercent)}%</span>
            <span>Kéo thả thanh trượt trái / phải để tua nhanh đến vị trí mong muốn</span>
          </div>
        </div>
      </div>

      {/* Currently Playing Line Banner */}
      {(isPlaying || isPaused) && currentLine?.text && (
        <div style={{
          marginTop: '12px',
          padding: '12px 16px',
          background: '#2b404c',
          borderLeft: '4px solid #6ba6b8',
          borderRadius: '10px'
        }}>
          <div style={{ fontSize: '0.76rem', color: '#a9d3e0', fontWeight: 700, marginBottom: '4px' }}>
            Đang phát (Câu {currentLineIndex + 1}/{actualDialogue.length})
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

      {/* Full Transcript Drawer */}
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
                  <div style={{ fontSize: '0.92rem', color: 'var(--text-main)', fontWeight: 600, lineHeight: 1.45 }}>
                    <span style={{ color: '#8abfd1', fontWeight: 800, marginRight: '6px' }}>#{idx + 1}</span>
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
