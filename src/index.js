import { css } from './styles.js';
import { icons } from './icons.js';
import { createTimer } from './timer.js';
import { swipeable } from './gestures.js';

const POSITIONS = ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right'];
const TYPES = ['success', 'error', 'info', 'warning', 'loading'];
// Default auto-dismiss time per type in ms. 0 means it stays until dismissed.
const DURATIONS = { default: 4000, success: 4000, info: 4000, warning: 5000, error: 6000, loading: 0 };
// Errors and warnings interrupt the screen reader, everything else waits.
const ASSERTIVE = { error: 1, warning: 1 };

const DEFAULTS = {
  position: 'bottom-right',
  duration: null,
  maxVisible: 3,
  overflow: 'dismiss',
  closeButton: true,
  dismissOnClick: true,
  swipeToDismiss: true,
  pauseOnHover: true,
  pauseOnFocus: true,
  theme: 'auto',
  dir: 'auto',
  hotkey: 'alt+t',
  className: '',
  injectStyles: true,
  nonce: '',
  root: null,
  labels: { region: 'Notifications', close: 'Dismiss notification' },
};

let uid = 0;

function merge(base, extra) {
  const out = { ...base, ...extra };
  out.labels = { ...base.labels, ...(extra && extra.labels) };
  return out;
}

function el(tag, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

function hotkeyMatches(e, combo) {
  const keys = combo.toLowerCase().split('+');
  const key = keys.pop();
  const hit = (e.key || '').toLowerCase() === key || e.code === 'Key' + key.toUpperCase();
  return hit && ['alt', 'ctrl', 'shift', 'meta'].every((m) => !!e[m + 'Key'] === keys.indexOf(m) > -1);
}

function hovered(node) {
  try { return node.matches(':hover'); } catch (e) { return false; }
}

function reducedMotion() {
  return typeof window !== 'undefined' && !!window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function injectStyles(nonce) {
  if (document.getElementById('tiny-toast-css')) return;
  const style = el('style');
  style.id = 'tiny-toast-css';
  if (nonce) style.setAttribute('nonce', nonce);
  style.textContent = css;
  document.head.appendChild(style);
}

export function createToaster(options) {
  let cfg = merge(DEFAULTS, options);
  const toasts = new Map();
  let regions = {};
  let docHidden = false;
  let onVisibility = null;
  let announcers = null;
  let onKey = null;
  let lastFocus = null;

  function isPaused(pos) {
    const r = regions[pos];
    return docHidden || (!!r && (r.hover || r.focus));
  }

  function sync(pos) {
    const paused = isPaused(pos);
    toasts.forEach((t) => {
      if (t.pos === pos && t.timer) paused ? t.timer.pause() : t.timer.resume();
    });
  }

  // 'auto' follows <html dir> (or <body dir>), so an Urdu or Arabic page
  // gets right-to-left toasts without any configuration.
  function direction() {
    if (cfg.dir === 'rtl' || cfg.dir === 'ltr') return cfg.dir;
    const d = (document.documentElement.getAttribute('dir') || (document.body && document.body.getAttribute('dir')) || '').toLowerCase();
    return d === 'rtl' ? 'rtl' : 'ltr';
  }

  // Accepts physical positions plus logical ones: top-start, bottom-end...
  function resolvePosition(p) {
    if (typeof p !== 'string') return null;
    const rtl = direction() === 'rtl';
    p = p.replace('start', rtl ? 'right' : 'left').replace('end', rtl ? 'left' : 'right');
    return POSITIONS.indexOf(p) > -1 ? p : null;
  }

  function newest() {
    const list = Array.from(toasts.values()).filter((t) => !t.queued);
    return list.length ? list[list.length - 1].node : null;
  }

  function listen() {
    if (onVisibility) return;
    // Hotkey (Alt+T by default) jumps to the newest toast so keyboard users
    // can reach notifications without tabbing through the whole page.
    onKey = (e) => {
      if (!cfg.hotkey || !hotkeyMatches(e, cfg.hotkey)) return;
      const node = newest();
      if (node) {
        e.preventDefault();
        node.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    onVisibility = () => {
      docHidden = document.visibilityState === 'hidden';
      Object.keys(regions).forEach(sync);
    };
    document.addEventListener('visibilitychange', onVisibility);
  }

  // Keep aria-keyshortcuts in step with the hotkey option, so assistive
  // technology never advertises a shortcut that no longer works.
  function keyshortcuts(node) {
    if (cfg.hotkey) node.setAttribute('aria-keyshortcuts', cfg.hotkey.replace(/\b\w/g, (c) => c.toUpperCase()));
    else node.removeAttribute('aria-keyshortcuts');
  }

  function region(pos) {
    if (regions[pos]) return regions[pos];
    if (cfg.injectStyles) injectStyles(cfg.nonce);
    const node = el('section', ('tt-region ' + cfg.className).trim());
    node.setAttribute('aria-label', cfg.labels.region);
    keyshortcuts(node);
    node.dataset.position = pos;
    node.dataset.theme = cfg.theme;
    node.dir = direction();
    const list = el('ol', 'tt-list');
    node.appendChild(list);
    const r = { node, list, hover: false, focus: false };
    node.addEventListener('mouseenter', () => { r.hover = cfg.pauseOnHover; sync(pos); });
    node.addEventListener('mouseleave', () => { r.hover = false; sync(pos); });
    node.addEventListener('focusin', (e) => {
      // Remember where focus came from so it can go back there when the
      // last focused toast is dismissed.
      if (e.relatedTarget && !node.contains(e.relatedTarget)) lastFocus = e.relatedTarget;
      r.focus = cfg.pauseOnFocus;
      sync(pos);
    });
    node.addEventListener('focusout', (e) => {
      if (!node.contains(e.relatedTarget)) { r.focus = false; sync(pos); }
    });
    (cfg.root || document.body).appendChild(node);
    regions[pos] = r;
    listen();
    return r;
  }

  function durationOf(o) {
    if (o.persistent) return 0;
    let ms = o.duration;
    if (ms == null) ms = cfg.duration != null && o.type !== 'loading' ? cfg.duration : DURATIONS[o.type];
    return ms > 0 && ms !== Infinity ? ms : 0;
  }

  function arm(t) {
    if (t.timer) t.timer.clear();
    t.timer = null;
    const ms = durationOf(t.opts);
    if (!ms) return;
    t.timer = createTimer(() => dismiss(t.id), ms);
    if (isPaused(t.pos)) t.timer.pause();
  }

  function render(t) {
    const o = t.opts;
    const node = t.node;
    // Re-rendering replaces the content, which would drop the focus of someone
    // who is on the close button or on a control in the message.
    const active = document.activeElement;
    const refocus = active !== node && node.contains(active);
    node.className = ('tt ' + (o.className || '')).trim();
    node.dataset.type = o.type;
    // Per-toast direction and language, e.g. { dir: 'rtl', lang: 'ur' } for
    // an Urdu message on an English page. 'auto' lets the browser decide
    // from the first strong character of the text.
    if (o.dir) node.dir = o.dir;
    else node.removeAttribute('dir');
    if (o.lang) node.lang = o.lang;
    else node.removeAttribute('lang');
    node.textContent = '';

    const icon = o.icon === undefined ? icons[o.type] : o.icon;
    if (icon) {
      const box = el('span', 'tt-icon');
      box.setAttribute('aria-hidden', 'true');
      if (o.icon === undefined) box.innerHTML = icon;
      else if (icon.nodeType) box.appendChild(icon);
      else box.textContent = icon;
      node.appendChild(box);
    }

    const body = el('div', 'tt-body');
    if (o.title) {
      const title = el('p', 'tt-title');
      title.textContent = o.title;
      body.appendChild(title);
    }
    const msg = el('p', 'tt-msg');
    if (o.message && o.message.nodeType) msg.appendChild(o.message);
    else msg.textContent = o.message == null ? '' : String(o.message);
    body.appendChild(msg);
    node.appendChild(body);

    if (pick(t, 'closeButton')) {
      const btn = el('button', 'tt-close');
      btn.type = 'button';
      btn.setAttribute('aria-label', cfg.labels.close);
      btn.innerHTML = icons.close;
      btn.addEventListener('click', (e) => { e.stopPropagation(); dismiss(t.id); });
      node.appendChild(btn);
    }

    if (refocus) {
      const close = active.className === 'tt-close' && node.querySelector('.tt-close');
      (node.contains(active) ? active : close || node).focus();
    }
  }

  // Toasts are announced through two persistent, visually hidden live regions
  // instead of making each toast a live region. Inserting a new live region
  // together with its text is announced unreliably by several screen readers.
  function announce(t) {
    const o = t.opts;
    const level = o.ariaLive || (ASSERTIVE[o.type] ? 'assertive' : 'polite');
    if (level === 'off') return;
    if (!announcers) {
      announcers = {};
      ['polite', 'assertive'].forEach((kind) => {
        const node = el('div', 'tt-sr');
        node.setAttribute('role', kind === 'polite' ? 'status' : 'alert');
        node.setAttribute('aria-live', kind);
        node.setAttribute('aria-atomic', 'true');
        // Inline so it stays hidden even when the stylesheet is not injected.
        node.style.cssText = 'position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap';
        (cfg.root || document.body).appendChild(node);
        announcers[kind] = node;
      });
    }
    const node = announcers[level];
    const text = o.message && o.message.nodeType ? o.message.textContent : o.message;
    node.textContent = '';
    // A short delay makes repeated identical messages announce again.
    setTimeout(() => { node.textContent = [o.title, text].filter(Boolean).join(': '); }, 60);
  }

  function pick(t, key) {
    return t.opts[key] === undefined ? cfg[key] : t.opts[key];
  }

  // Listeners live on the <li> itself so they survive re-renders on update.
  function bind(t) {
    const node = t.node;
    const swipe = pick(t, 'swipeToDismiss')
      ? swipeable(node, () => dismiss(t.id))
      : null;
    node.tabIndex = 0;
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' || (e.key === 'Delete' && e.target === node)) {
        e.preventDefault();
        dismiss(t.id);
      }
    });
    node.addEventListener('click', (e) => {
      if (swipe && swipe.moved()) return;
      if (e.target.closest && e.target.closest('a,button,input,select,textarea')) return;
      if (pick(t, 'dismissOnClick')) dismiss(t.id);
    });
  }

  function show(message, opts) {
    opts = opts || {};
    if (opts.id != null && toasts.has(String(opts.id))) {
      update(opts.id, { ...opts, message });
      return String(opts.id);
    }
    const id = opts.id != null ? String(opts.id) : 'tt-' + ++uid;
    const pos = resolvePosition(opts.position) || resolvePosition(cfg.position) || 'bottom-right';
    const t = { id, pos, opts: { ...opts, type: opts.type || 'default', message }, node: el('li') };
    t.node.dataset.id = id;
    toasts.set(id, t);
    render(t);
    bind(t);
    if (cfg.overflow === 'queue' && visibleIn(pos) > limit()) {
      // Wait for a free slot; the timer starts once the toast is visible.
      t.queued = true;
      return id;
    }
    mount(t);
    let extra = visibleIn(pos) - limit();
    toasts.forEach((other) => {
      if (extra > 0 && other.pos === pos && !other.queued && other !== t) {
        extra--;
        dismiss(other.id);
      }
    });
    return id;
  }

  function limit() {
    return cfg.maxVisible > 0 ? cfg.maxVisible : Infinity;
  }

  function visibleIn(pos) {
    let n = 0;
    toasts.forEach((t) => { if (t.pos === pos && !t.queued) n++; });
    return n;
  }

  function mount(t) {
    const r = region(t.pos);
    if (t.pos.indexOf('top') === 0) r.list.prepend(t.node);
    else r.list.appendChild(t.node);
    announce(t);
    arm(t);
  }

  // Show queued toasts for a position while there is room.
  function fill(pos) {
    toasts.forEach((t) => {
      if (t.queued && t.pos === pos && visibleIn(pos) < limit()) {
        t.queued = false;
        mount(t);
      }
    });
  }

  function update(id, patch) {
    const t = toasts.get(String(id));
    if (!t) return false;
    t.opts = { ...t.opts, ...patch };
    render(t);
    if (!t.queued) {
      announce(t);
      arm(t);
    }
    return true;
  }

  function dismiss(id) {
    if (id === undefined) {
      Array.from(toasts.keys()).forEach(dismiss);
      return;
    }
    const t = toasts.get(String(id));
    if (!t) return;
    toasts.delete(t.id);
    if (t.timer) t.timer.clear();
    if (typeof t.opts.onDismiss === 'function') t.opts.onDismiss(t.id);
    if (t.queued) return;
    const node = t.node;
    const r = regions[t.pos];
    if (node.contains(document.activeElement)) {
      // Move focus to a neighbouring toast, or back to where it came from.
      const items = Array.from(r.list.children).filter((n) => n.dataset.state !== 'closing');
      const at = items.indexOf(node);
      const next = items[at + 1] || items[at - 1];
      if (next) next.focus();
      else if (lastFocus && lastFocus.isConnected) lastFocus.focus();
      else document.activeElement.blur();
    }
    node.dataset.state = 'closing';
    let removed = false;
    const done = () => {
      if (removed) return;
      removed = true;
      node.remove();
      // mouseleave and focusout may never fire if the toast under the pointer
      // or with the focus disappears, so check the real state before keeping
      // timers paused.
      if (r.hover && !hovered(r.node)) r.hover = false;
      if (r.focus && !r.node.contains(document.activeElement)) r.focus = false;
      sync(t.pos);
    };
    if (reducedMotion()) done();
    else {
      node.addEventListener('animationend', done);
      setTimeout(done, 250);
    }
    fill(t.pos);
  }

  // Show a loading toast that turns into success or error when the promise
  // settles. Messages can be strings or functions of the result/error.
  // Returning null, undefined or false from a message dismisses the toast.
  function promise(input, msgs, opts) {
    msgs = msgs || {};
    opts = opts || {};
    const p = typeof input === 'function' ? input() : input;
    const id = show(msgs.loading == null ? 'Loading…' : msgs.loading, { ...opts, type: 'loading' });
    const settle = (type, msg, value) => {
      const text = typeof msg === 'function' ? msg(value) : msg;
      if (text == null || text === false) dismiss(id);
      else update(id, { ...opts, type, message: text, duration: opts.duration });
    };
    Promise.resolve(p).then(
      (value) => settle('success', msgs.success, value),
      (err) => settle('error', msgs.error, err),
    );
    return p;
  }

  function configure(next) {
    cfg = merge(cfg, next);
    Object.keys(regions).forEach((pos) => {
      regions[pos].node.dataset.theme = cfg.theme;
      regions[pos].node.dir = direction();
      regions[pos].node.setAttribute('aria-label', cfg.labels.region);
      keyshortcuts(regions[pos].node);
    });
    return api;
  }

  function destroy() {
    toasts.forEach((t) => t.timer && t.timer.clear());
    toasts.clear();
    Object.keys(regions).forEach((pos) => regions[pos].node.remove());
    regions = {};
    if (announcers) {
      announcers.polite.remove();
      announcers.assertive.remove();
      announcers = null;
    }
    if (onVisibility) {
      document.removeEventListener('visibilitychange', onVisibility);
      document.removeEventListener('keydown', onKey);
    }
    onVisibility = onKey = lastFocus = null;
  }

  const api = (message, opts) => show(message, opts);
  TYPES.forEach((type) => {
    api[type] = (message, opts) => show(message, { ...opts, type });
  });
  api.show = show;
  api.update = update;
  api.dismiss = dismiss;
  api.promise = promise;
  api.configure = configure;
  api.destroy = destroy;
  api.isActive = (id) => toasts.has(String(id));
  return api;
}

export const toast = createToaster();
export default toast;
