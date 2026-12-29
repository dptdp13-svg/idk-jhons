import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MODELS, modelId, buildMessages, defaultModel } from '../logic.js';

const bot = { name: 'Rex', persona: 'A grumpy wizard.' };

test('picks the f16 build only when the GPU supports it', () => {
  assert.match(modelId(MODELS[0], true), /q4f16_1-MLC$/);
  assert.match(modelId(MODELS[0], false), /q4f32_1-MLC$/);
});

test('system prompt carries the character, history follows in order', () => {
  const out = buildMessages(bot, [{ role: 'assistant', content: 'hi' }, { role: 'user', content: 'yo' }]);
  assert.equal(out[0].role, 'system');
  assert.match(out[0].content, /Rex/);
  assert.match(out[0].content, /grumpy wizard/);
  assert.deepEqual(out.slice(1).map(m => m.content), ['hi', 'yo']);
});

test('drops oldest messages when too long but always keeps the newest', () => {
  const history = Array.from({ length: 50 }, (_, i) => ({ role: i % 2 ? 'assistant' : 'user', content: `${i} ` + 'x'.repeat(600) }));
  const out = buildMessages(bot, history);
  assert.ok(out.length < 30);
  assert.ok(out.at(-1).content.startsWith('49 '));
});

test('cuts a single oversized message down to the budget', () => {
  const out = buildMessages(bot, [{ role: 'user', content: 'y'.repeat(100000) }]);
  assert.equal(out.length, 2);
  assert.ok(out[1].content.length < 9000);
});

test('without a usable graphics chip, falls back to a processor model', () => {
  assert.equal(defaultModel('hermes3', false), 'cpu1');
  assert.equal(defaultModel(undefined, false), 'cpu1');
  assert.equal(defaultModel('cpu3', false), 'cpu3');
  assert.equal(defaultModel('cpu3', true), 'cpu3');
  assert.equal(defaultModel(undefined, true), 'hermes3');
});
