import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..', '..');

const DISALLOWED_HARSH_COLORS = [
  /#070a12/i,
  /#ffffff/i,
  /#0ea5e9/i,
  /#f43f5e/i,
];

describe('SPEC-008: Unit 7 Vocabulary 2D Flat Vector Illustrations', () => {
  it('VocabIllustration2D.jsx covers all 16 Unit 7 vocabulary IDs with accessible Nord-themed SVGs', async () => {
    const compPath = path.join(ROOT, 'src/components/VocabIllustration2D.jsx');
    assert.equal(fs.existsSync(compPath), true, 'src/components/VocabIllustration2D.jsx must exist');

    const dataPath = path.join(ROOT, 'src/data/unit7Data.js');
    const { unit7Data } = await import(`file:///${dataPath.replace(/\\/g, '/')}`);
    const content = fs.readFileSync(compPath, 'utf8');

    assert.match(content, /role="img"/);
    assert.match(content, /aria-label/);

    for (const vocab of unit7Data.vocabulary) {
      assert.match(
        content,
        new RegExp(`['"]${vocab.id}['"]|case\\s+['"]${vocab.id}['"]`),
        `Missing dedicated 2D illustration for vocabulary ID: ${vocab.id} (${vocab.word})`
      );
    }

    for (const pattern of DISALLOWED_HARSH_COLORS) {
      assert.doesNotMatch(content, pattern, `Found disallowed harsh color (${pattern}) in VocabIllustration2D.jsx`);
    }
  });

  it('Unit7Hub.jsx imports and renders VocabIllustration2D inside vocabulary cards', () => {
    const hub = fs.readFileSync(path.join(ROOT, 'src/components/Unit7Hub.jsx'), 'utf8');
    assert.match(hub, /VocabIllustration2D/);
    assert.match(hub, /<VocabIllustration2D\s+vocabId=\{v\.id\}/);
  });
});
