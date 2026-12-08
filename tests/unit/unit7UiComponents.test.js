import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..', '..');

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

describe('SPEC-005 & SPEC-006: Unit 7 Hub & Workbook UI Components', () => {
  it('Unit7Hub.jsx covers Student Book tabs, Book Switcher, defaultShowTranscript, Nord palette, fallback images & TTS', () => {
    const hubPath = path.join(ROOT, 'src/components/Unit7Hub.jsx');
    assert.equal(fs.existsSync(hubPath), true, 'src/components/Unit7Hub.jsx must exist');
    const hub = fs.readFileSync(hubPath, 'utf8');
    const stripped = hub.replace(/data:image\/svg\+xml[^"']*/g, '');

    assert.match(hub, /Unit7WorkbookView/);
    assert.match(hub, /defaultShowTranscript/);
    assert.match(hub, /onerror\s*=\s*null/);
    assert.match(hub, /speechService\.speakSingleText/);
    assert.match(hub, /SÁCH HỌC SINH/i);
    assert.match(hub, /SÁCH BÀI TẬP/i);

    for (const pattern of DISALLOWED_HARSH_COLORS) {
      assert.doesNotMatch(stripped, pattern, `Found disallowed color (${pattern}) in Unit7Hub.jsx`);
    }
  });

  it('Unit7WorkbookView.jsx covers all 6 pages (p40-p45), 4 WB audios with defaultShowTranscript, Nord palette & TTS', () => {
    const wbPath = path.join(ROOT, 'src/components/Unit7WorkbookView.jsx');
    assert.equal(fs.existsSync(wbPath), true, 'src/components/Unit7WorkbookView.jsx must exist');
    const wb = fs.readFileSync(wbPath, 'utf8');
    const stripped = wb.replace(/data:image\/svg\+xml[^"']*/g, '');

    for (const pg of ['p40', 'p41', 'p42', 'p43', 'p44', 'p45']) {
      assert.match(wb, new RegExp(`['"]${pg}['"]`), `Missing page switcher for ${pg}`);
    }
    for (const tr of ['wb_07_01', 'wb_07_02', 'wb_07_03', 'wb_07_04']) {
      assert.match(wb, new RegExp(tr), `Missing WB audio track ${tr}`);
    }
    assert.match(wb, /defaultShowTranscript/);
    assert.match(wb, /onerror\s*=\s*null/);
    assert.match(wb, /speechService\.speakSingleText/);

    for (const pattern of DISALLOWED_HARSH_COLORS) {
      assert.doesNotMatch(stripped, pattern, `Found disallowed color (${pattern}) in Unit7WorkbookView.jsx`);
    }
  });
});
