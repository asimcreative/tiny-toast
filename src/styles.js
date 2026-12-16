// Default stylesheet. Injected once on first use (opt out with
// `injectStyles: false` and load dist/tiny-toast.css yourself).
// Every colour and size is a CSS custom property so it can be themed from
// your own stylesheet: .tt-region { --tt-bg: #0b1220; }

const dark =
  '--tt-bg:#151b26;--tt-fg:#eef2f7;--tt-muted:#a3adbd;--tt-border:rgba(255,255,255,.1);' +
  '--tt-shadow:0 12px 32px -12px rgba(0,0,0,.7);--tt-success:#4ade80;--tt-error:#f87171;' +
  '--tt-warning:#fbbf24;--tt-info:#60a5fa;--tt-loading:#a3adbd;--tt-focus:#60a5fa;color-scheme:dark';

export const css = `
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
