import { test, beforeEach, afterEach, mock } from 'node:test';
import assert from 'node:assert/strict';
import { setupDom, fire } from './dom.js';

setupDom();
const { createToaster, toast: defaultToast } = await import('../src/index.js');

let toast;
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
const item = (id) => $(`.tt[data-id="${id}"]`);

function reduceMotion(on) {
  window.matchMedia = (q) => ({ matches: on && q.includes('reduce'), media: q });
}

beforeEach((t) => {
  t.mock.timers.enable({ apis: ['setTimeout', 'Date'] });
  document.documentElement.removeAttribute('dir');
  document.body.innerHTML = '';
  reduceMotion(true);
  toast = createToaster();
});

afterEach(() => {
  toast.destroy();
});

test('shows a toast with message, title, type and icon', () => {
  const id = toast.success('Profile saved', { title: 'Done' });
  const node = item(id);
  assert.ok(node);
  assert.equal(node.dataset.type, 'success');
  assert.equal(node.querySelector('.tt-title').textContent, 'Done');
  assert.equal(node.querySelector('.tt-msg').textContent, 'Profile saved');
  assert.ok(node.querySelector('.tt-icon svg'));
  assert.equal(node.querySelector('.tt-icon').getAttribute('aria-hidden'), 'true');
});

test('has a shortcut for every type and a plain default', () => {
  for (const type of ['success', 'error', 'info', 'warning', 'loading']) {
    assert.equal(item(toast[type](type)).dataset.type, type);
  }
  const plain = item(toast('Plain'));
  assert.equal(plain.dataset.type, 'default');
  assert.equal(plain.querySelector('.tt-icon'), null);
  assert.ok(item(toast.loading('Wait')).querySelector('.tt-spin'));
});

test('renders messages as text, never as HTML', () => {
  const id = toast('<img src=x onerror=alert(1)>');
  assert.equal(item(id).querySelector('img'), null);
  assert.equal(item(id).querySelector('.tt-msg').textContent, '<img src=x onerror=alert(1)>');
});

test('accepts a DOM node as the message and custom or hidden icons', () => {
  const strong = document.createElement('strong');
  strong.textContent = 'Bold';
  const a = toast(strong, { icon: '🎉' });
  assert.equal(item(a).querySelector('.tt-msg strong').textContent, 'Bold');
  assert.equal(item(a).querySelector('.tt-icon').textContent, '🎉');
  const b = toast.success('No icon', { icon: false });
  assert.equal(item(b).querySelector('.tt-icon'), null);
});

test('creates one labelled region per position', () => {
  toast('a');
  toast('b', { position: 'top-center' });
  toast('c', { position: 'top-center' });
  const regions = $$('.tt-region');
  assert.equal(regions.length, 2);
  for (const r of regions) {
    assert.equal(r.tagName, 'SECTION');
    assert.equal(r.getAttribute('aria-label'), 'Notifications');
    assert.equal(r.getAttribute('aria-keyshortcuts'), 'Alt+T');
  }
  const top = $('.tt-region[data-position="top-center"]');
  // Newest first at the top, newest last at the bottom.
  assert.equal(top.querySelector('.tt-msg').textContent, 'c');
  assert.equal($('.tt-region[data-position="bottom-right"] .tt-msg').textContent, 'a');
});

test('falls back to the default position for unknown values', () => {
  toast('x', { position: 'middle' });
  assert.ok($('.tt-region[data-position="bottom-right"]'));
});

test('auto-dismisses after the per-type duration', (t) => {
  const ok = toast.success('ok');
  const bad = toast.error('bad');
  t.mock.timers.tick(4000);
  assert.equal(item(ok), null);
  assert.ok(item(bad));
  t.mock.timers.tick(2000);
  assert.equal(item(bad), null);
});

test('respects custom, global and persistent durations', (t) => {
  const custom = toast('custom', { duration: 1000 });
  const sticky = toast('sticky', { persistent: true });
  const zero = toast('zero', { duration: 0 });
  const loading = toast.loading('loading');
  t.mock.timers.tick(1000);
  assert.equal(item(custom), null);
  t.mock.timers.tick(60000);
  assert.ok(item(sticky) && item(zero) && item(loading));

  toast.destroy();
  toast = createToaster({ duration: 500 });
  const g = toast.error('global');
  t.mock.timers.tick(500);
  assert.equal(item(g), null);
});

test('pauses on hover and resumes with the remaining time', (t) => {
  const id = toast('hover me', { duration: 1000 });
  const region = $('.tt-region');
  t.mock.timers.tick(600);
  fire(region, 'mouseenter');
  t.mock.timers.tick(5000);
  assert.ok(item(id), 'still visible while hovered');
  fire(region, 'mouseleave');
  t.mock.timers.tick(399);
  assert.ok(item(id));
  t.mock.timers.tick(1);
  assert.equal(item(id), null);
});

test('pauses while a toast has keyboard focus', (t) => {
  const id = toast('focus me', { duration: 1000 });
  item(id).focus();
  t.mock.timers.tick(5000);
  assert.ok(item(id));
  document.body.focus();
  item(id).blur();
  t.mock.timers.tick(1000);
  assert.equal(item(id), null);
});

test('closing a toast with its close button does not leave later toasts paused', (t) => {
  const first = toast('one');
  const button = item(first).querySelector('.tt-close');
  // A mouse click focuses the button; nothing had the focus before.
  button.focus();
  button.click();
  assert.equal(item(first), null, 'the first toast is gone');

  const second = toast('two', { duration: 1000 });
  t.mock.timers.tick(1000);
  assert.equal(toast.isActive(second), false, 'the second toast closes on time');
});

test('pauses while the page is hidden', (t) => {
  const id = toast('bg tab', { duration: 1000 });
  Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true });
  fire(document, 'visibilitychange');
  t.mock.timers.tick(5000);
  assert.ok(item(id));
  Object.defineProperty(document, 'visibilityState', { value: 'visible', configurable: true });
  fire(document, 'visibilitychange');
  t.mock.timers.tick(1000);
  assert.equal(item(id), null);
});

test('announces polite types in a status region and errors in an alert region', (t) => {
  toast.success('Saved', { title: 'Profile' });
  t.mock.timers.tick(60);
  const polite = $('.tt-sr[aria-live="polite"]');
  assert.equal(polite.getAttribute('role'), 'status');
  assert.equal(polite.textContent, 'Profile: Saved');

  toast.error('Payment failed');
  toast.warning('Low disk');
  t.mock.timers.tick(60);
  const assertive = $('.tt-sr[aria-live="assertive"]');
  assert.equal(assertive.getAttribute('role'), 'alert');
  assert.equal(assertive.textContent, 'Low disk');
});

test('ariaLive option overrides or silences the announcement', (t) => {
  toast.info('Urgent info', { ariaLive: 'assertive' });
  t.mock.timers.tick(60);
  assert.equal($('.tt-sr[aria-live="assertive"]').textContent, 'Urgent info');
  toast.info('Quiet', { ariaLive: 'off' });
  t.mock.timers.tick(60);
  assert.notEqual($('.tt-sr[aria-live="polite"]').textContent, 'Quiet');
});

test('the close button is labelled and dismisses', () => {
  const onDismiss = mock.fn();
  const id = toast('closable', { onDismiss });
  const btn = item(id).querySelector('.tt-close');
  assert.equal(btn.getAttribute('aria-label'), 'Dismiss notification');
  assert.equal(btn.type, 'button');
  btn.click();
  assert.equal(item(id), null);
  assert.deepEqual(onDismiss.mock.calls[0].arguments, [id]);
});

test('labels can be translated', () => {
  toast.configure({ labels: { region: 'اطلاعات', close: 'بند کریں' } });
  const id = toast('سلام');
  assert.equal($('.tt-region').getAttribute('aria-label'), 'اطلاعات');
  assert.equal(item(id).querySelector('.tt-close').getAttribute('aria-label'), 'بند کریں');
});

test('closeButton: false hides the button', () => {
  const id = toast('no close', { closeButton: false });
  assert.equal(item(id).querySelector('.tt-close'), null);
});

test('click anywhere dismisses unless disabled', () => {
  const a = toast('click me');
  fire(item(a).querySelector('.tt-msg'), 'click');
  assert.equal(item(a), null);
  const b = toast('stay', { dismissOnClick: false });
  fire(item(b), 'click');
  assert.ok(item(b));
});

test('clicks on links inside a toast do not dismiss it', () => {
  const link = document.createElement('a');
  link.href = '#undo';
  link.textContent = 'Undo';
  const id = toast(link);
  fire(link, 'click');
  assert.ok(item(id));
});

test('a long swipe dismisses, a short one snaps back', () => {
  const a = toast('swipe away');
  const node = item(a);
  fire(node, 'pointerdown', { clientX: 100 });
  fire(node, 'pointermove', { clientX: 180 });
  assert.equal(node.style.transform, 'translateX(80px)');
  fire(node, 'pointerup', { clientX: 180 });
  fire(node, 'click');
  assert.equal(item(a), null);
  assert.ok(node.hasAttribute('data-swiped'));

  const b = toast('stay put');
  const other = item(b);
  fire(other, 'pointerdown', { clientX: 100 });
  fire(other, 'pointermove', { clientX: 80 });
  fire(other, 'pointerup', { clientX: 80 });
  fire(other, 'click'); // the click after a drag is ignored
  assert.ok(item(b));
  assert.equal(other.style.transform, '');
});

test('swipe can be turned off', () => {
  const id = toast('no swipe', { swipeToDismiss: false, dismissOnClick: false });
  fire(item(id), 'pointerdown', { clientX: 0 });
  fire(item(id), 'pointermove', { clientX: 300 });
  fire(item(id), 'pointerup', { clientX: 300 });
  assert.ok(item(id));
});

test('toasts are focusable and Escape dismisses the focused one', () => {
  const id = toast('esc');
  const node = item(id);
  assert.equal(node.tabIndex, 0);
  node.focus();
  fire(node, 'keydown', { key: 'Escape' });
  assert.equal(item(id), null);
});

test('Alt+T focuses the newest toast and focus returns when it closes', () => {
  const button = document.createElement('button');
  document.body.appendChild(button);
  button.focus();
  toast('older', { persistent: true });
  const id = toast('newest', { persistent: true });
  fire(document, 'keydown', { key: 't', code: 'KeyT', altKey: true });
  assert.equal(document.activeElement, item(id));

  // Dismissing moves focus to the neighbouring toast, then back to the button.
  fire(item(id), 'keydown', { key: 'Escape' });
  assert.equal(document.activeElement.querySelector('.tt-msg').textContent, 'older');
  fire(document.activeElement, 'keydown', { key: 'Delete' });
  assert.equal(document.activeElement, button);
});

test('the hotkey is configurable and can be disabled', () => {
  toast.configure({ hotkey: false });
  toast('x', { persistent: true });
  fire(document, 'keydown', { key: 't', code: 'KeyT', altKey: true });
  assert.notEqual(document.activeElement.className, 'tt');
});

test('configure keeps aria-keyshortcuts on open regions in step with the hotkey', () => {
  toast('x', { persistent: true });
  const region = $('.tt-region');
  assert.equal(region.getAttribute('aria-keyshortcuts'), 'Alt+T');
  toast.configure({ hotkey: 'ctrl+shift+k' });
  assert.equal(region.getAttribute('aria-keyshortcuts'), 'Ctrl+Shift+K');
  toast.configure({ hotkey: false });
  assert.equal(region.hasAttribute('aria-keyshortcuts'), false);
});

test('maxVisible drops the oldest toast by default', () => {
  toast.configure({ maxVisible: 2 });
  const first = toast('1');
  toast('2');
  toast('3');
  assert.equal(item(first), null);
  assert.equal($$('.tt').length, 2);
});

test('overflow: queue waits for a free slot', (t) => {
  toast.configure({ maxVisible: 1, overflow: 'queue' });
  const a = toast('a', { duration: 1000 });
  const b = toast('b', { duration: 1000 });
  assert.equal($$('.tt').length, 1);
  assert.equal(item(b), null);
  assert.ok(toast.isActive(b));
  t.mock.timers.tick(1000);
  assert.equal(item(a), null);
  assert.ok(item(b), 'queued toast is shown');
  t.mock.timers.tick(999);
  assert.ok(item(b), 'its timer started when it became visible');
  t.mock.timers.tick(1);
  assert.equal(item(b), null);
});

test('update changes an open toast and re-arms its timer', (t) => {
  const id = toast.loading('Uploading');
  assert.equal(toast.update(id, { type: 'success', message: 'Uploaded' }), true);
  assert.equal(item(id).dataset.type, 'success');
  assert.equal(item(id).querySelector('.tt-msg').textContent, 'Uploaded');
  t.mock.timers.tick(4000);
  assert.equal(item(id), null);
  assert.equal(toast.update(id, { message: 'gone' }), false);
});

test('update keeps the keyboard focus inside the toast', () => {
  const id = toast.loading('Uploading');
  item(id).querySelector('.tt-close').focus();
  toast.update(id, { type: 'success', message: 'Uploaded' });
  assert.equal(document.activeElement, item(id).querySelector('.tt-close'), 'on the new close button');

  toast.update(id, { closeButton: false });
  assert.equal(document.activeElement, item(id), 'on the toast when the button is gone');

  const field = document.createElement('input');
  toast.update(id, { message: field });
  field.focus();
  toast.update(id, { title: 'Rename' });
  assert.equal(document.activeElement, field, 'on a control that is still in the message');
});

test('showing with an existing id updates instead of duplicating', () => {
  toast('Saving', { id: 'save', type: 'loading' });
  toast('Saved', { id: 'save', type: 'success' });
  assert.equal($$('.tt').length, 1);
  assert.equal(item('save').querySelector('.tt-msg').textContent, 'Saved');
});

test('promise shows loading, then success with the resolved value', async (t) => {
  const p = Promise.resolve({ name: 'report.pdf' });
  const returned = toast.promise(p, { loading: 'Uploading', success: (v) => `Uploaded ${v.name}`, error: 'Failed' });
  assert.equal(returned, p);
  const node = $('.tt');
  assert.equal(node.dataset.type, 'loading');
  assert.equal(node.querySelector('.tt-msg').textContent, 'Uploading');
  await p;
  await Promise.resolve();
  assert.equal(node.dataset.type, 'success');
  assert.equal(node.querySelector('.tt-msg').textContent, 'Uploaded report.pdf');
  t.mock.timers.tick(4000);
  assert.equal($('.tt'), null);
});

test('promise shows the error message on rejection', async () => {
  const p = toast.promise(() => Promise.reject(new Error('timeout')), {
    loading: 'Saving',
    error: (e) => `Could not save: ${e.message}`,
  });
  await assert.rejects(p);
  await Promise.resolve();
  const node = $('.tt');
  assert.equal(node.dataset.type, 'error');
  assert.equal(node.querySelector('.tt-msg').textContent, 'Could not save: timeout');
});

test('promise dismisses when the message is empty', async () => {
  await toast.promise(Promise.resolve(1), { loading: 'Working', success: null });
  await Promise.resolve();
  assert.equal($('.tt'), null);
});

test('dismiss() without an id clears everything', () => {
  toast('a');
  toast('b', { position: 'top-left' });
  toast.dismiss();
  assert.equal($$('.tt').length, 0);
});

test('waits for the exit animation unless reduced motion is on', (t) => {
  reduceMotion(false);
  const id = toast('animated');
  toast.dismiss(id);
  assert.equal(item(id).dataset.state, 'closing');
  t.mock.timers.tick(250);
  assert.equal(item(id), null);
});

test('follows <html dir="rtl"> and maps logical positions', () => {
  document.documentElement.setAttribute('dir', 'rtl');
  toast('شکریہ', { position: 'top-end' });
  toast('سلام', { position: 'bottom-start' });
  const top = $('.tt-region[data-position="top-left"]');
  assert.ok(top, 'top-end is the left side in RTL');
  assert.equal(top.dir, 'rtl');
  assert.ok($('.tt-region[data-position="bottom-right"]'));
});

test('dir option forces a direction, per toast dir and lang are applied', () => {
  toast.configure({ dir: 'rtl' });
  const id = toast('آپ کا پیغام بھیج دیا گیا', { lang: 'ur' });
  assert.equal($('.tt-region').dir, 'rtl');
  assert.equal(item(id).lang, 'ur');
  const mixed = toast('Hello', { dir: 'ltr' });
  assert.equal(item(mixed).dir, 'ltr');
});

test('themes are set on the region and can be changed later', () => {
  toast('x');
  assert.equal($('.tt-region').dataset.theme, 'auto');
  toast.configure({ theme: 'dark' });
  assert.equal($('.tt-region').dataset.theme, 'dark');
});

test('injects the stylesheet once, with a CSP nonce', () => {
  document.getElementById('tiny-toast-css')?.remove();
  toast.destroy();
  toast = createToaster({ nonce: 'abc123' });
  toast('a');
  createToaster().show('b');
  const styles = $$('#tiny-toast-css');
  assert.equal(styles.length, 1);
  assert.equal(styles[0].getAttribute('nonce'), 'abc123');
  assert.match(styles[0].textContent, /--tt-bg/);
  assert.match(styles[0].textContent, /prefers-reduced-motion/);
});

test('injectStyles: false leaves styling to the page', () => {
  document.getElementById('tiny-toast-css')?.remove();
  toast.destroy();
  toast = createToaster({ injectStyles: false });
  toast('a');
  assert.equal($('#tiny-toast-css'), null);
});

test('destroy removes regions, announcers and listeners', (t) => {
  toast('a');
  t.mock.timers.tick(60);
  toast.destroy();
  assert.equal($('.tt-region'), null);
  assert.equal($('.tt-sr'), null);
});

test('the default export is a ready-to-use toaster', () => {
  const id = defaultToast.info('default instance');
  assert.ok(item(id));
  defaultToast.destroy();
});
