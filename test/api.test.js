// Keeps the published builds and the TypeScript declarations in step with
// the source API.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const methods = ['show', 'success', 'error', 'info', 'warning', 'loading', 'promise', 'update', 'dismiss', 'isActive', 'configure', 'destroy'];

test('the ESM build exports the toaster and createToaster', async () => {
  const mod = await import('../dist/tiny-toast.mjs');
  assert.equal(typeof mod.default, 'function');
  assert.equal(mod.toast, mod.default);
  assert.equal(typeof mod.createToaster, 'function');
  for (const m of methods) assert.equal(typeof mod.default[m], 'function', m);
});

test('the UMD build works with require()', () => {
  for (const file of ['../dist/tiny-toast.umd.js', '../dist/tiny-toast.min.js']) {
    const toast = require(file);
    assert.equal(typeof toast, 'function');
    assert.equal(typeof toast.createToaster, 'function');
    assert.equal(toast.default, toast);
    for (const m of methods) assert.equal(typeof toast[m], 'function', m);
  }
});

test('the type declarations cover every method', () => {
  const dts = readFileSync(new URL('../types/index.d.ts', import.meta.url), 'utf8');
  for (const m of methods) assert.match(dts, new RegExp(`\\b${m}[(:<]`), m);
  assert.match(dts, /export function createToaster/);
  assert.match(dts, /export default toast/);
});
