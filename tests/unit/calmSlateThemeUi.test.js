import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..', '..');

const NORD_THEME_FILES = [
  'src/components/Navbar.jsx',
  'src/components/AudioTrackCard.jsx',
  'src/components/AiTutorModal.jsx',
  'src/components/Unit6Hub.jsx',
  'src/components/Unit6WorkbookView.jsx',
];

const DISALLOWED_HARSH_COLORS = [
  /#070a12/i,
  /#ffffff/i,
  /#f4f8ff/i,
  /#f8fbff/i,
  /#f8fafc/i,
  /#f0f9ff/i,
  /#0ea5e9/i,
  /#f43f5e/i,
];

describe('SPEC-003: Calm Eye-Friendly Soft Dim Slate / Nord Theme', () => {
  it('src/index.css defines Soft Dim Slate / Nord palette variables', () => {
    const css = fs.readFileSync(path.join(ROOT, 'src/index.css'), 'utf8');
    assert.match(css, /--bg-primary:\s*#1e242b/i);
    assert.match(css, /--bg-card:\s*#27303a/i);
    assert.match(css, /--text-main:\s*#e5e9f0/i);
    assert.doesNotMatch(css, /--bg-primary:\s*#f4f8ff/i);
  });

  it('UI components do not contain glaring pure-white surfaces or neon accents', () => {
    for (const relPath of NORD_THEME_FILES) {
      const content = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
      const stripped = content.replace(/data:image\/svg\+xml[^"']*/g, '');
      for (const pattern of DISALLOWED_HARSH_COLORS) {
        assert.doesNotMatch(
          stripped,
          pattern,
          `Found disallowed harsh/glaring color (${pattern}) in ${relPath}`
        );
      }
    }
  });

  it('preserves image fallback protection (onerror = null) and TTS speakSingleText', () => {
    const hub = fs.readFileSync(path.join(ROOT, 'src/components/Unit6Hub.jsx'), 'utf8');
    const wb = fs.readFileSync(path.join(ROOT, 'src/components/Unit6WorkbookView.jsx'), 'utf8');
    assert.match(hub, /onerror\s*=\s*null/);
    assert.match(wb, /onerror\s*=\s*null/);
    assert.match(hub, /speechService\.speakSingleText/);
    assert.match(wb, /speechService\.speakSingleText/);
  });
});
