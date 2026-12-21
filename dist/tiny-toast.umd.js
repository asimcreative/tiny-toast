/*! tiny-toast v1.0.3 | MIT License | (c) 2026 Muhammad Asim Saleem | https://github.com/asimcreative/tiny-toast */
(function (root, factory) {
  if (typeof exports === 'object' && typeof module !== 'undefined') module.exports = factory();
  else if (typeof define === 'function' && define.amd) define(factory);
  else (root = typeof globalThis !== 'undefined' ? globalThis : root || self).tinyToast = factory();
})(this, function () {
var __lib = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // umd-entry.js
  var umd_entry_exports = {};
  __export(umd_entry_exports, {
    default: () => umd_entry_default
  });

  // src/styles.js
  var dark = "--tt-bg:#151b26;--tt-fg:#eef2f7;--tt-muted:#a3adbd;--tt-border:rgba(255,255,255,.1);--tt-shadow:0 12px 32px -12px rgba(0,0,0,.7);--tt-success:#4ade80;--tt-error:#f87171;--tt-warning:#fbbf24;--tt-info:#60a5fa;--tt-loading:#a3adbd;--tt-focus:#60a5fa;color-scheme:dark";
  var css = `
.tt-region{--tt-bg:#fff;--tt-fg:#111827;--tt-muted:#4b5563;--tt-border:rgba(17,24,39,.12);--tt-shadow:0 12px 32px -14px rgba(17,24,39,.35);--tt-radius:12px;--tt-width:360px;--tt-gap:10px;--tt-offset:16px;--tt-z:2147483000;--tt-success:#15803d;--tt-error:#dc2626;--tt-warning:#b45309;--tt-info:#2563eb;--tt-loading:#6b7280;--tt-focus:#2563eb;position:fixed;z-index:var(--tt-z);width:min(var(--tt-width),calc(100vw - 2 * var(--tt-offset)));margin:0;padding:0;pointer-events:none;font-family:var(--tt-font,inherit);font-size:var(--tt-font-size,14px);line-height:1.45}
.tt-region[data-theme=dark]{${dark}}
@media (prefers-color-scheme:dark){.tt-region[data-theme=auto]{${dark}}}
.tt-region[data-position^=top]{top:var(--tt-offset)}
.tt-region[data-position^=bottom]{bottom:var(--tt-offset)}
.tt-region[data-position$=left]{left:var(--tt-offset)}
.tt-region[data-position$=right]{right:var(--tt-offset)}
.tt-region[data-position$=center]{left:50%;transform:translateX(-50%)}
.tt-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:var(--tt-gap)}
.tt{--tt-accent:var(--tt-border);--tt-y:8px;position:relative;pointer-events:auto;display:flex;align-items:flex-start;gap:10px;margin:0;padding:12px;padding-inline:14px 12px;background:var(--tt-bg);color:var(--tt-fg);border:1px solid var(--tt-border);border-inline-start:4px solid var(--tt-accent);border-radius:var(--tt-radius);box-shadow:var(--tt-shadow);text-align:start;touch-action:pan-y;transition:transform .2s ease,opacity .2s ease;animation:tt-in .24s cubic-bezier(.2,.8,.2,1)}
.tt-region[data-position^=top] .tt{--tt-y:-8px}
.tt[data-type=success]{--tt-accent:var(--tt-success)}
.tt[data-type=error]{--tt-accent:var(--tt-error)}
.tt[data-type=warning]{--tt-accent:var(--tt-warning)}
.tt[data-type=info]{--tt-accent:var(--tt-info)}
.tt[data-type=loading]{--tt-accent:var(--tt-loading)}
.tt-icon{flex:none;display:grid;place-items:center;width:20px;height:20px;color:var(--tt-accent)}
.tt-icon svg{display:block;width:20px;height:20px}
.tt-body{flex:1;min-width:0;overflow-wrap:anywhere}
.tt-title{margin:0 0 2px;font-weight:600}
.tt-msg{margin:0}
.tt-title+.tt-msg{color:var(--tt-muted)}
.tt-close{flex:none;display:grid;place-items:center;width:24px;height:24px;margin:-2px 0;margin-inline-end:-4px;padding:0;border:0;border-radius:6px;background:none;color:inherit;opacity:.6;cursor:pointer;font:inherit}
.tt-close:hover{opacity:1}
.tt-close svg{width:14px;height:14px}
.tt:focus-visible,.tt-close:focus-visible{outline:2px solid var(--tt-focus);outline-offset:2px}
.tt:focus:not(:focus-visible){outline:none}
.tt[data-dragging]{transition:none;cursor:grabbing}
.tt[data-state=closing]{animation:tt-out .2s ease forwards;pointer-events:none}
.tt[data-swiped][data-state=closing]{animation:none}
.tt-spin{width:14px;height:14px;border:2px solid currentColor;border-inline-end-color:transparent;border-radius:50%;animation:tt-spin .7s linear infinite}
.tt-sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
@keyframes tt-in{from{opacity:0;transform:translateY(var(--tt-y)) scale(.97)}}
@keyframes tt-out{to{opacity:0;transform:scale(.95)}}
@keyframes tt-spin{to{transform:rotate(360deg)}}
@media (max-width:480px){.tt-region{left:var(--tt-offset);right:var(--tt-offset);width:auto;transform:none}}
@media (prefers-reduced-motion:reduce){.tt,.tt[data-state=closing]{animation:none;transition:none}.tt-spin{animation-duration:2s}}
`;

  // src/icons.js
  var svg = (paths) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + paths + "</svg>";
  var icons = {
    success: svg('<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.5 2.5L16 9.5"/>'),
    error: svg('<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>'),
    warning: svg('<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4M12 17h.01"/>'),
    info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),
    loading: '<span class="tt-spin"></span>',
    close: svg('<path d="M18 6 6 18M6 6l12 12"/>')
  };

  // src/timer.js
  function createTimer(fn, ms) {
    let left = ms;
    let start = Date.now();
    let id = setTimeout(fn, ms);
    let paused = false;
    let done = false;
    return {
      pause() {
        if (paused || done) return;
        paused = true;
        clearTimeout(id);
        left -= Date.now() - start;
      },
      resume() {
        if (!paused || done) return;
        paused = false;
        start = Date.now();
        id = setTimeout(fn, Math.max(0, left));
      },
      clear() {
        done = true;
        clearTimeout(id);
      },
      remaining() {
        return Math.max(0, paused ? left : left - (Date.now() - start));
      }
    };
  }

  // src/gestures.js
  function swipeable(node, onSwipe) {
    let startX = null;
    let dx = 0;
    let moved = false;
    function down(e) {
      if (e.button > 0 || e.target.closest && e.target.closest("button,a,input,select,textarea")) return;
      startX = e.clientX;
      dx = 0;
      moved = false;
      try {
        node.setPointerCapture(e.pointerId);
      } catch (err) {
      }
    }
    function move(e) {
      if (startX === null) return;
      dx = e.clientX - startX;
      if (!moved && Math.abs(dx) < 6) return;
      moved = true;
      node.setAttribute("data-dragging", "");
      const width = node.offsetWidth || 300;
      node.style.transform = "translateX(" + dx + "px)";
      node.style.opacity = String(Math.max(0.2, 1 - Math.abs(dx) / width));
    }
    function up() {
      if (startX === null) return;
      startX = null;
      node.removeAttribute("data-dragging");
      if (!moved) return;
      const width = node.offsetWidth;
      const limit = width ? Math.min(width / 3, 90) : 50;
      if (Math.abs(dx) >= limit) {
        node.setAttribute("data-swiped", "");
        node.style.transform = "translateX(" + (dx > 0 ? 110 : -110) + "%)";
        node.style.opacity = "0";
        onSwipe(dx > 0 ? 1 : -1);
      } else {
        node.style.transform = "";
        node.style.opacity = "";
      }
    }
    node.addEventListener("pointerdown", down);
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerup", up);
    node.addEventListener("pointercancel", up);
    return {
      // True when the last pointer interaction was a drag, so the click that
      // follows pointerup should not count as "click to dismiss".
      moved: () => moved
    };
  }

  // src/index.js
  var POSITIONS = ["top-left", "top-center", "top-right", "bottom-left", "bottom-center", "bottom-right"];
  var TYPES = ["success", "error", "info", "warning", "loading"];
  var DURATIONS = { default: 4e3, success: 4e3, info: 4e3, warning: 5e3, error: 6e3, loading: 0 };
  var ASSERTIVE = { error: 1, warning: 1 };
  var DEFAULTS = {
    position: "bottom-right",
    duration: null,
    maxVisible: 3,
    overflow: "dismiss",
    closeButton: true,
    dismissOnClick: true,
    swipeToDismiss: true,
    pauseOnHover: true,
    pauseOnFocus: true,
    theme: "auto",
    dir: "auto",
    hotkey: "alt+t",
    className: "",
    injectStyles: true,
    nonce: "",
    root: null,
    labels: { region: "Notifications", close: "Dismiss notification" }
  };
  var uid = 0;
  function merge(base, extra) {
    const out = { ...base, ...extra };
    out.labels = { ...base.labels, ...extra && extra.labels };
    return out;
  }
  function el(tag, className) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    return node;
  }
  function hotkeyMatches(e, combo) {
    const keys = combo.toLowerCase().split("+");
    const key = keys.pop();
    const hit = (e.key || "").toLowerCase() === key || e.code === "Key" + key.toUpperCase();
    return hit && ["alt", "ctrl", "shift", "meta"].every((m) => !!e[m + "Key"] === keys.indexOf(m) > -1);
  }
  function hovered(node) {
    try {
      return node.matches(":hover");
    } catch (e) {
      return false;
    }
  }
  function reducedMotion() {
    return typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function injectStyles(nonce) {
    if (document.getElementById("tiny-toast-css")) return;
    const style = el("style");
    style.id = "tiny-toast-css";
    if (nonce) style.setAttribute("nonce", nonce);
    style.textContent = css;
    document.head.appendChild(style);
  }
  function createToaster(options) {
    let cfg = merge(DEFAULTS, options);
    const toasts = /* @__PURE__ */ new Map();
    let regions = {};
    let docHidden = false;
    let onVisibility = null;
    let announcers = null;
    let onKey = null;
    let lastFocus = null;
    function isPaused(pos) {
      const r = regions[pos];
      return docHidden || !!r && (r.hover || r.focus);
    }
    function sync(pos) {
      const paused = isPaused(pos);
      toasts.forEach((t) => {
        if (t.pos === pos && t.timer) paused ? t.timer.pause() : t.timer.resume();
      });
    }
    function direction() {
      if (cfg.dir === "rtl" || cfg.dir === "ltr") return cfg.dir;
      const d = (document.documentElement.getAttribute("dir") || document.body && document.body.getAttribute("dir") || "").toLowerCase();
      return d === "rtl" ? "rtl" : "ltr";
    }
    function resolvePosition(p) {
      if (typeof p !== "string") return null;
      const rtl = direction() === "rtl";
      p = p.replace("start", rtl ? "right" : "left").replace("end", rtl ? "left" : "right");
      return POSITIONS.indexOf(p) > -1 ? p : null;
    }
    function newest() {
      const list = Array.from(toasts.values()).filter((t) => !t.queued);
      return list.length ? list[list.length - 1].node : null;
    }
    function listen() {
      if (onVisibility) return;
      onKey = (e) => {
        if (!cfg.hotkey || !hotkeyMatches(e, cfg.hotkey)) return;
        const node = newest();
        if (node) {
          e.preventDefault();
          node.focus();
        }
      };
      document.addEventListener("keydown", onKey);
      onVisibility = () => {
        docHidden = document.visibilityState === "hidden";
        Object.keys(regions).forEach(sync);
      };
      document.addEventListener("visibilitychange", onVisibility);
    }
    function keyshortcuts(node) {
      if (cfg.hotkey) node.setAttribute("aria-keyshortcuts", cfg.hotkey.replace(/\b\w/g, (c) => c.toUpperCase()));
      else node.removeAttribute("aria-keyshortcuts");
    }
    function region(pos) {
      if (regions[pos]) return regions[pos];
      if (cfg.injectStyles) injectStyles(cfg.nonce);
      const node = el("section", ("tt-region " + cfg.className).trim());
      node.setAttribute("aria-label", cfg.labels.region);
      keyshortcuts(node);
      node.dataset.position = pos;
      node.dataset.theme = cfg.theme;
      node.dir = direction();
      const list = el("ol", "tt-list");
      node.appendChild(list);
      const r = { node, list, hover: false, focus: false };
      node.addEventListener("mouseenter", () => {
        r.hover = cfg.pauseOnHover;
        sync(pos);
      });
      node.addEventListener("mouseleave", () => {
        r.hover = false;
        sync(pos);
      });
      node.addEventListener("focusin", (e) => {
        if (e.relatedTarget && !node.contains(e.relatedTarget)) lastFocus = e.relatedTarget;
        r.focus = cfg.pauseOnFocus;
        sync(pos);
      });
      node.addEventListener("focusout", (e) => {
        if (!node.contains(e.relatedTarget)) {
          r.focus = false;
          sync(pos);
        }
      });
      (cfg.root || document.body).appendChild(node);
      regions[pos] = r;
      listen();
      return r;
    }
    function durationOf(o) {
      if (o.persistent) return 0;
      let ms = o.duration;
      if (ms == null) ms = cfg.duration != null && o.type !== "loading" ? cfg.duration : DURATIONS[o.type];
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
      const active = document.activeElement;
      const refocus = active !== node && node.contains(active);
      node.className = ("tt " + (o.className || "")).trim();
      node.dataset.type = o.type;
      if (o.dir) node.dir = o.dir;
      else node.removeAttribute("dir");
      if (o.lang) node.lang = o.lang;
      else node.removeAttribute("lang");
      node.textContent = "";
      const icon = o.icon === void 0 ? icons[o.type] : o.icon;
      if (icon) {
        const box = el("span", "tt-icon");
        box.setAttribute("aria-hidden", "true");
        if (o.icon === void 0) box.innerHTML = icon;
        else if (icon.nodeType) box.appendChild(icon);
        else box.textContent = icon;
        node.appendChild(box);
      }
      const body = el("div", "tt-body");
      if (o.title) {
        const title = el("p", "tt-title");
        title.textContent = o.title;
        body.appendChild(title);
      }
      const msg = el("p", "tt-msg");
      if (o.message && o.message.nodeType) msg.appendChild(o.message);
      else msg.textContent = o.message == null ? "" : String(o.message);
      body.appendChild(msg);
      node.appendChild(body);
      if (pick(t, "closeButton")) {
        const btn = el("button", "tt-close");
        btn.type = "button";
        btn.setAttribute("aria-label", cfg.labels.close);
        btn.innerHTML = icons.close;
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          dismiss(t.id);
        });
        node.appendChild(btn);
      }
      if (refocus) {
        const close = active.className === "tt-close" && node.querySelector(".tt-close");
        (node.contains(active) ? active : close || node).focus();
      }
    }
    function announce(t) {
      const o = t.opts;
      const level = o.ariaLive || (ASSERTIVE[o.type] ? "assertive" : "polite");
      if (level === "off") return;
      if (!announcers) {
        announcers = {};
        ["polite", "assertive"].forEach((kind) => {
          const node2 = el("div", "tt-sr");
          node2.setAttribute("role", kind === "polite" ? "status" : "alert");
          node2.setAttribute("aria-live", kind);
          node2.setAttribute("aria-atomic", "true");
          node2.style.cssText = "position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap";
          (cfg.root || document.body).appendChild(node2);
          announcers[kind] = node2;
        });
      }
      const node = announcers[level];
      const text = o.message && o.message.nodeType ? o.message.textContent : o.message;
      node.textContent = "";
      setTimeout(() => {
        node.textContent = [o.title, text].filter(Boolean).join(": ");
      }, 60);
    }
    function pick(t, key) {
      return t.opts[key] === void 0 ? cfg[key] : t.opts[key];
    }
    function bind(t) {
      const node = t.node;
      const swipe = pick(t, "swipeToDismiss") ? swipeable(node, () => dismiss(t.id)) : null;
      node.tabIndex = 0;
      node.addEventListener("keydown", (e) => {
        if (e.key === "Escape" || e.key === "Delete" && e.target === node) {
          e.preventDefault();
          dismiss(t.id);
        }
      });
      node.addEventListener("click", (e) => {
        if (swipe && swipe.moved()) return;
        if (e.target.closest && e.target.closest("a,button,input,select,textarea")) return;
        if (pick(t, "dismissOnClick")) dismiss(t.id);
      });
    }
    function show(message, opts) {
      opts = opts || {};
      if (opts.id != null && toasts.has(String(opts.id))) {
        update(opts.id, { ...opts, message });
        return String(opts.id);
      }
      const id = opts.id != null ? String(opts.id) : "tt-" + ++uid;
      const pos = resolvePosition(opts.position) || resolvePosition(cfg.position) || "bottom-right";
      const t = { id, pos, opts: { ...opts, type: opts.type || "default", message }, node: el("li") };
      t.node.dataset.id = id;
      toasts.set(id, t);
      render(t);
      bind(t);
      if (cfg.overflow === "queue" && visibleIn(pos) > limit()) {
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
      toasts.forEach((t) => {
        if (t.pos === pos && !t.queued) n++;
      });
      return n;
    }
    function mount(t) {
      const r = region(t.pos);
      if (t.pos.indexOf("top") === 0) r.list.prepend(t.node);
      else r.list.appendChild(t.node);
      announce(t);
      arm(t);
    }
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
      if (id === void 0) {
        Array.from(toasts.keys()).forEach(dismiss);
        return;
      }
      const t = toasts.get(String(id));
      if (!t) return;
      toasts.delete(t.id);
      if (t.timer) t.timer.clear();
      if (typeof t.opts.onDismiss === "function") t.opts.onDismiss(t.id);
      if (t.queued) return;
      const node = t.node;
      const r = regions[t.pos];
      if (node.contains(document.activeElement)) {
        const items = Array.from(r.list.children).filter((n) => n.dataset.state !== "closing");
        const at = items.indexOf(node);
        const next = items[at + 1] || items[at - 1];
        if (next) next.focus();
        else if (lastFocus && lastFocus.isConnected) lastFocus.focus();
        else document.activeElement.blur();
      }
      node.dataset.state = "closing";
      let removed = false;
      const done = () => {
        if (removed) return;
        removed = true;
        node.remove();
        if (r.hover && !hovered(r.node)) r.hover = false;
        if (r.focus && !r.node.contains(document.activeElement)) r.focus = false;
        sync(t.pos);
      };
      if (reducedMotion()) done();
      else {
        node.addEventListener("animationend", done);
        setTimeout(done, 250);
      }
      fill(t.pos);
    }
    function promise(input, msgs, opts) {
      msgs = msgs || {};
      opts = opts || {};
      const p = typeof input === "function" ? input() : input;
      const id = show(msgs.loading == null ? "Loading\u2026" : msgs.loading, { ...opts, type: "loading" });
      const settle = (type, msg, value) => {
        const text = typeof msg === "function" ? msg(value) : msg;
        if (text == null || text === false) dismiss(id);
        else update(id, { ...opts, type, message: text, duration: opts.duration });
      };
      Promise.resolve(p).then(
        (value) => settle("success", msgs.success, value),
        (err) => settle("error", msgs.error, err)
      );
      return p;
    }
    function configure(next) {
      cfg = merge(cfg, next);
      Object.keys(regions).forEach((pos) => {
        regions[pos].node.dataset.theme = cfg.theme;
        regions[pos].node.dir = direction();
        regions[pos].node.setAttribute("aria-label", cfg.labels.region);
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
        document.removeEventListener("visibilitychange", onVisibility);
        document.removeEventListener("keydown", onKey);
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
  var toast = createToaster();
  var src_default = toast;

  // umd-entry.js
  src_default.toast = src_default;
  src_default.default = src_default;
  src_default.createToaster = createToaster;
  var umd_entry_default = src_default;
  return __toCommonJS(umd_entry_exports);
})();
return __lib.default;
});
