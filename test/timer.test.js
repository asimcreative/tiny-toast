import { test, mock } from 'node:test';
import assert from 'node:assert/strict';
import { createTimer } from '../src/timer.js';

test('fires after the delay', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'] });
  const fn = mock.fn();
  createTimer(fn, 1000);
  t.mock.timers.tick(999);
  assert.equal(fn.mock.callCount(), 0);
  t.mock.timers.tick(1);
  assert.equal(fn.mock.callCount(), 1);
});

test('pause keeps the remaining time and resume continues from it', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'] });
  const fn = mock.fn();
  const timer = createTimer(fn, 1000);
  t.mock.timers.tick(400);
  timer.pause();
  assert.equal(timer.remaining(), 600);
  t.mock.timers.tick(5000);
  assert.equal(fn.mock.callCount(), 0);
  timer.resume();
  t.mock.timers.tick(599);
  assert.equal(fn.mock.callCount(), 0);
  t.mock.timers.tick(1);
  assert.equal(fn.mock.callCount(), 1);
});

test('clear cancels for good, even after a pause', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'] });
  const fn = mock.fn();
  const timer = createTimer(fn, 100);
  timer.pause();
  timer.clear();
  timer.resume();
  t.mock.timers.tick(1000);
  assert.equal(fn.mock.callCount(), 0);
});
