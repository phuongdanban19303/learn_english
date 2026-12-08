import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..', '..');

describe('SPEC-007: AudioTrackCard Draggable Range Scrubber & Clean UI', () => {
  it('audioTime utils format time safely and clamp seek bounds', async () => {
    const utilPath = path.join(ROOT, 'src', 'utils', 'audioTime.js');
    assert.equal(fs.existsSync(utilPath), true, 'src/utils/audioTime.js must exist');
    const { formatAudioTime, clampSeekTime } = await import(`file:///${utilPath.replace(/\\/g, '/')}`);

    assert.equal(formatAudioTime(0), '00:00');
    assert.equal(formatAudioTime(5), '00:05');
    assert.equal(formatAudioTime(65), '01:05');
    assert.equal(formatAudioTime(125.9), '02:05');
    assert.equal(formatAudioTime(-10), '00:00');
    assert.equal(formatAudioTime(NaN), '00:00');
    assert.equal(formatAudioTime(null), '00:00');
    assert.equal(formatAudioTime(undefined), '00:00');
    assert.equal(formatAudioTime(Infinity), '00:00');

    assert.equal(clampSeekTime(-5, 100), 0);
    assert.equal(clampSeekTime(150, 100), 100);
    assert.equal(clampSeekTime(42.5, 100), 42.5);
    assert.equal(clampSeekTime(10, 0), 0);
    assert.equal(clampSeekTime(NaN, 100), 0);
  });

  it('AudioTrackCard.jsx renders a draggable range slider and removes role/voice-casting UI', () => {
    const card = fs.readFileSync(path.join(ROOT, 'src/components/AudioTrackCard.jsx'), 'utf8');
    assert.match(card, /type="range"/);
    assert.match(card, /formatAudioTime/);
    assert.match(card, /onLoadedMetadata/);
    assert.doesNotMatch(card, /Tự động phân vai giọng/);
    assert.doesNotMatch(card, /🎭 Nhân vật/);
    assert.doesNotMatch(card, /Người nói:/);
    assert.doesNotMatch(card, /selectedVoiceName/);
  });

  it('index.css defines custom draggable .audio-scrubber styles', () => {
    const css = fs.readFileSync(path.join(ROOT, 'src/index.css'), 'utf8');
    assert.match(css, /\.audio-scrubber/);
  });
});
