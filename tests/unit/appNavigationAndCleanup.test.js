import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..', '..');

const OBSOLETE_FILES = [
  'src/components/Unit5Hub.jsx',
  'src/components/GrammarTheorySection.jsx',
  'src/data/unit5Data.js',
  'src/components/ListeningB1Game.jsx',
  'src/components/ListeningB2Game.jsx',
  'src/data/listeningB1Data.js',
  'src/data/listeningB2Data.js',
  'src/components/AudioPlayerBar.jsx',
  'src/components/HintModal.jsx',
  'src/components/SummaryModal.jsx',
];

describe('SPEC-001: Remove Unit 5 and Case Study Game', () => {
  it('App.jsx only renders Navbar and Unit6Hub without Unit 5 or Case Study references', () => {
    const appContent = fs.readFileSync(path.join(ROOT, 'src/App.jsx'), 'utf8');
    assert.match(appContent, /Unit6Hub/);
    assert.doesNotMatch(appContent, /Unit5Hub/);
    assert.doesNotMatch(appContent, /ListeningB1Game/);
    assert.doesNotMatch(appContent, /ListeningB2Game/);
    assert.doesNotMatch(appContent, /SummaryModal/);
  });

  it('Navbar.jsx does not include Unit 5 or Case Study navigation buttons', () => {
    const navbarContent = fs.readFileSync(path.join(ROOT, 'src/components/Navbar.jsx'), 'utf8');
    assert.doesNotMatch(navbarContent, /Unit 5/i);
    assert.doesNotMatch(navbarContent, /Case Study/i);
  });

  it('AiTutorModal.jsx greets users with Unit 6 context instead of Unit 5', () => {
    const tutorContent = fs.readFileSync(path.join(ROOT, 'src/components/AiTutorModal.jsx'), 'utf8');
    assert.doesNotMatch(tutorContent, /Unit 5/);
    assert.doesNotMatch(tutorContent, /thư xin việc 5D/i);
  });

  it('removes all obsolete Unit 5 and Case Study files from src/', () => {
    for (const relPath of OBSOLETE_FILES) {
      const fullPath = path.join(ROOT, relPath);
      assert.equal(
        fs.existsSync(fullPath),
        false,
        `Expected obsolete file to be removed: ${relPath}`
      );
    }
  });
});
