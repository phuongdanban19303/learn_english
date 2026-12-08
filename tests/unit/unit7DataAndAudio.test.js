import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..', '..');

const EXPECTED_SB_TRACKS = Array.from({ length: 17 }, (_, i) => `sb_07_${String(i + 1).padStart(2, '0')}`);
const EXPECTED_WB_TRACKS = Array.from({ length: 4 }, (_, i) => `wb_07_${String(i + 1).padStart(2, '0')}`);
const ALL_EXPECTED_TRACKS = [...EXPECTED_SB_TRACKS, ...EXPECTED_WB_TRACKS];

function collectQuestionExplanations(node, results = []) {
  if (!node || typeof node !== 'object') return results;
  if (Array.isArray(node)) {
    for (const item of node) {
      collectQuestionExplanations(item, results);
    }
    return results;
  }
  if (('answer' in node || 'correct' in node) && ('prompt' in node || 'question' in node || 'sentence' in node || 'statement' in node || 'wrong' in node)) {
    results.push({
      id: node.id || node.num || node.question || node.prompt || 'unknown',
      hasExplanation: typeof node.explanation === 'string' && node.explanation.trim().length > 10,
    });
  }
  for (const val of Object.values(node)) {
    collectQuestionExplanations(val, results);
  }
  return results;
}

describe('SPEC-004: Unit 7 Data, 21 Audio MP3s, Full Transcripts & Navigation', () => {
  it('all 21 real MP3 audio files exist in public/audio/unit7/', () => {
    for (const trackId of ALL_EXPECTED_TRACKS) {
      const mp3Path = path.join(ROOT, 'public', 'audio', 'unit7', `${trackId}.mp3`);
      assert.equal(fs.existsSync(mp3Path), true, `Missing MP3 file: ${mp3Path}`);
      const stat = fs.statSync(mp3Path);
      assert.ok(stat.size > 1000, `MP3 file looks empty: ${mp3Path}`);
    }
  });

  it('unit7Data.js exports all 21 audio tracks with non-empty full transcripts', async () => {
    const dataPath = path.join(ROOT, 'src', 'data', 'unit7Data.js');
    assert.equal(fs.existsSync(dataPath), true, 'src/data/unit7Data.js must exist');
    const { unit7Data } = await import(`file:///${dataPath.replace(/\\/g, '/')}`);
    assert.ok(unit7Data && unit7Data.audioTracks, 'unit7Data.audioTracks must exist');

    for (const trackId of ALL_EXPECTED_TRACKS) {
      const track = unit7Data.audioTracks[trackId];
      assert.ok(track, `Missing audioTrack entry: ${trackId}`);
      assert.equal(track.audioSrc, `/audio/unit7/${trackId}.mp3`);
      assert.ok(Array.isArray(track.transcript) && track.transcript.length > 0, `Empty transcript for ${trackId}`);
      for (const line of track.transcript) {
        assert.ok(typeof line.text === 'string' && line.text.trim().length > 0, `Empty line text in ${trackId}`);
      }
    }
  });

  it('unit7Data.js provides detailed grammar theory with formulas, rules, exceptions and >= 3 examples each', async () => {
    const dataPath = path.join(ROOT, 'src', 'data', 'unit7Data.js');
    const { unit7Data } = await import(`file:///${dataPath.replace(/\\/g, '/')}`);
    assert.ok(Array.isArray(unit7Data.grammarTheory) && unit7Data.grammarTheory.length >= 5);
    for (const topic of unit7Data.grammarTheory) {
      assert.ok(topic.title && topic.formula, `Grammar topic missing title/formula: ${topic.id}`);
      assert.ok(Array.isArray(topic.rules) && topic.rules.length >= 2, `Grammar topic needs detailed rules: ${topic.id}`);
      assert.ok(Array.isArray(topic.examples) && topic.examples.length >= 3, `Grammar topic needs >= 3 examples: ${topic.id}`);
      for (const ex of topic.examples) {
        assert.ok(ex.en && ex.vi, `Grammar example must have English and Vietnamese: ${topic.id}`);
      }
    }
  });

  it('every interactive exercise item across Student Book and Workbook includes a detailed explanation', async () => {
    const dataPath = path.join(ROOT, 'src', 'data', 'unit7Data.js');
    const { unit7Data } = await import(`file:///${dataPath.replace(/\\/g, '/')}`);
    const sbItems = collectQuestionExplanations(unit7Data.studentsBook);
    const wbItems = collectQuestionExplanations(unit7Data.workbook);

    assert.ok(sbItems.length >= 80, `Expected >= 80 Student Book items, got ${sbItems.length}`);
    assert.ok(wbItems.length >= 80, `Expected >= 80 Workbook items, got ${wbItems.length}`);

    const missing = [...sbItems, ...wbItems].filter((item) => !item.hasExplanation);
    assert.equal(
      missing.length,
      0,
      `Found items without detailed explanations: ${missing.map((m) => m.id).join(', ')}`
    );
  });

  it('AudioTrackCard supports defaultShowTranscript and App/Navbar support Unit 7 <-> Unit 6 switching', () => {
    const card = fs.readFileSync(path.join(ROOT, 'src/components/AudioTrackCard.jsx'), 'utf8');
    const app = fs.readFileSync(path.join(ROOT, 'src/App.jsx'), 'utf8');
    const nav = fs.readFileSync(path.join(ROOT, 'src/components/Navbar.jsx'), 'utf8');

    assert.match(card, /defaultShowTranscript/);
    assert.match(app, /Unit7Hub/);
    assert.match(app, /Unit6Hub/);
    assert.match(nav, /Unit 7/i);
    assert.match(nav, /Unit 6/i);
  });
});
