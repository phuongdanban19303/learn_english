const SECONDS_PER_MINUTE = 60;
const FALLBACK_TIME_LABEL = '00:00';

export function formatAudioTime(totalSeconds) {
  if (typeof totalSeconds !== 'number' || !Number.isFinite(totalSeconds) || totalSeconds <= 0) {
    return FALLBACK_TIME_LABEL;
  }

  const wholeSeconds = Math.floor(totalSeconds);
  const minutes = Math.floor(wholeSeconds / SECONDS_PER_MINUTE);
  const seconds = wholeSeconds % SECONDS_PER_MINUTE;

  const paddedMinutes = String(minutes).padStart(2, '0');
  const paddedSeconds = String(seconds).padStart(2, '0');
  return `${paddedMinutes}:${paddedSeconds}`;
}

export function clampSeekTime(targetSeconds, durationSeconds) {
  if (typeof durationSeconds !== 'number' || !Number.isFinite(durationSeconds) || durationSeconds <= 0) {
    return 0;
  }
  if (typeof targetSeconds !== 'number' || !Number.isFinite(targetSeconds)) {
    return 0;
  }
  if (targetSeconds < 0) return 0;
  if (targetSeconds > durationSeconds) return durationSeconds;
  return targetSeconds;
}
