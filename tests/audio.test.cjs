'use strict';
// Tests for the procedural-audio helpers in game.js.
// Run: node --test tests/audio.test.cjs
//
// NOTE: these tests require('../game.js') because after integration the
// audio helpers live in game.js and are exported from its module.exports
// block. They WILL FAIL until the coordinator pastes the audio section
// (/tmp/skyflick-audio-section.cjs) into game.js and adds
// hitFrequency, chainFrequencies, decoyFrequency, createSfx to its
// exports. That failure is expected pre-integration — it is not a bug
// in this test file. The section logic itself was verified standalone
// (temp test requiring /tmp/skyflick-audio-section.cjs) before delivery.
const test = require('node:test');
const assert = require('node:assert/strict');
const g = require('../game.js');

test('hitFrequency rises with combo, 520 at 0, 1040 at 12, capped above 12', () => {
  assert.equal(g.hitFrequency(0), 520);
  assert.equal(g.hitFrequency(12), 1040);
  assert.equal(g.hitFrequency(100), 1040);
  for (let c = 0; c < 12; c++) {
    assert.ok(g.hitFrequency(c) < g.hitFrequency(c + 1), 'combo ' + c + ' < combo ' + (c + 1));
  }
});

test('chainFrequencies is the [660, 830, 990] arpeggio, rising', () => {
  assert.deepEqual(g.chainFrequencies(), [660, 830, 990]);
  const f = g.chainFrequencies();
  assert.ok(f[0] < f[1] && f[1] < f[2]);
});

test('decoyFrequency is 110, lower than the base hit blip', () => {
  assert.equal(g.decoyFrequency(), 110);
  assert.ok(g.decoyFrequency() < g.hitFrequency(0));
});

test('createSfx in Node: safe no-ops, toggle flips enabled, disabled hit does not throw', () => {
  const sfx = g.createSfx();
  assert.equal(sfx.enabled, true);
  // Every method must be callable in Node (no window/AudioContext) without throwing.
  assert.doesNotThrow(() => sfx.hit(0));
  assert.doesNotThrow(() => sfx.hit(12));
  assert.doesNotThrow(() => sfx.miss());
  assert.doesNotThrow(() => sfx.chain());
  assert.doesNotThrow(() => sfx.decoy());
  assert.doesNotThrow(() => sfx.start());
  assert.doesNotThrow(() => sfx.end());
  assert.doesNotThrow(() => sfx.overdrive());
  // toggle() flips enabled.
  sfx.toggle();
  assert.equal(sfx.enabled, false);
  sfx.toggle();
  assert.equal(sfx.enabled, true);
  // Disabled: hit() still must not throw (and must not create audio).
  sfx.setEnabled(false);
  assert.equal(sfx.enabled, false);
  assert.doesNotThrow(() => sfx.hit(5));
  assert.doesNotThrow(() => sfx.chain());
  sfx.setEnabled(true);
  assert.equal(sfx.enabled, true);
});
