// Shared jsdom setup. The library reads `window` and `document` from the
// global scope at call time, so each test file installs its own DOM.
import { JSDOM } from 'jsdom';

export function setupDom(html = '<!doctype html><html><head></head><body></body></html>') {
  const dom = new JSDOM(html, { url: 'https://example.test/', pretendToBeVisual: true });
  globalThis.window = dom.window;
  globalThis.document = dom.window.document;
  return dom;
}

export function fire(node, type, init = {}) {
  const Ctor = /^(pointer|mouse|click)/.test(type) ? window.MouseEvent : type.startsWith('key') ? window.KeyboardEvent : window.Event;
  node.dispatchEvent(new Ctor(type, { bubbles: type !== 'mouseenter' && type !== 'mouseleave', cancelable: true, ...init }));
}
