# tiny-toast: toast notifications in vanilla JavaScript

tiny-toast is a free, open-source toast notification library for websites that shows success, error, info, warning, loading and promise toasts without any framework. It is built by [Muhammad Asim Saleem](https://www.asimsaleem.dev), has no dependencies and works from npm or a single script tag.

Success, error, info, warning, loading and promise toasts with swipe to dismiss, stacking limits, screen reader announcements, pause on hover and right-to-left (Urdu) support, all under 6 kB min+gzip.

[![CI](https://github.com/asimcreative/tiny-toast/actions/workflows/ci.yml/badge.svg)](https://github.com/asimcreative/tiny-toast/actions/workflows/ci.yml) [![npm](https://img.shields.io/npm/v/@asimcreative/tiny-toast.svg)](https://www.npmjs.com/package/@asimcreative/tiny-toast) [![size](https://img.shields.io/badge/min%2Bgzip-under%206%20kB-00a67d.svg)](#size) [![dependencies](https://img.shields.io/badge/dependencies-0-00a67d.svg)](package.json) [![types](https://img.shields.io/badge/types-included-3178c6.svg)](types/index.d.ts) [![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**Live demo and playground:** https://asimcreative.github.io/tiny-toast/

**Install:** `npm install @asimcreative/tiny-toast`

[![tiny-toast demo page showing a success toast and a loading toast in the bottom-right corner](docs/screenshot.webp)](https://asimcreative.github.io/tiny-toast/)

```js
import toast from '@asimcreative/tiny-toast';

toast.success('Profile saved');
toast.promise(saveSettings(), {
  loading: 'Saving…',
  success: 'Settings saved',
  error: (err) => `Could not save: ${err.message}`,
});
```

## Features

- Five types plus a plain toast: `success`, `error`, `info`, `warning`, `loading`
- `toast.promise()` turns a loading toast into success or error when the promise settles
- Six positions, plus logical `top-start`, `bottom-end` and friends that flip in RTL
- Auto-dismiss per type, custom durations or persistent toasts
- Dismiss with the close button, a click anywhere or a swipe (mouse, touch and pen)
- Stacking limit per position: drop the oldest or queue the new one
- Announced through `aria-live` regions: polite for most types, assertive for errors and warnings
- Keyboard: `Alt+T` jumps to the newest toast, `Escape` closes it, focus is restored
- Timers pause on hover, on focus and while the tab is hidden
- Right to left: follows `<html dir="rtl">`, with per-toast `dir` and `lang`
- Light, dark and system themes; every colour and size is a CSS variable
- Respects `prefers-reduced-motion`
- No dependencies, TypeScript declarations included, works as an ES or CommonJS module or from a script tag

## Install

```bash
npm install @asimcreative/tiny-toast
```

```js
import toast, { createToaster } from '@asimcreative/tiny-toast';
```

CommonJS also works: `const toast = require('@asimcreative/tiny-toast');`

### Script tag

```html
<script src="https://cdn.jsdelivr.net/gh/asimcreative/tiny-toast@v1.0.4/dist/tiny-toast.min.js"></script>
<script>
  tinyToast.success('Saved');
</script>
```

The UMD build exposes a global `tinyToast` (the default toaster, with `tinyToast.createToaster` attached). An ES module build is at `dist/tiny-toast.min.mjs`.

Styles are injected into `<head>` the first time a toast is shown. To ship them with your own CSS instead, pass `injectStyles: false` and include `dist/tiny-toast.css` (also exported as `@asimcreative/tiny-toast/css`).

## Usage

```js
// Types
toast('Link copied');                 // plain, no icon
toast.success('Payment received');
toast.error('Card declined', { title: 'Payment failed' });
toast.info('A new version is available', { persistent: true });
toast.warning('Your session ends in 2 minutes');
const id = toast.loading('Uploading invoice.pdf…');

// Update or dismiss later
toast.update(id, { type: 'success', message: 'Invoice uploaded' });
toast.dismiss(id);
toast.dismiss(); // everything

// The same id updates instead of stacking a duplicate
toast('Saving draft…', { id: 'draft', type: 'loading' });
toast('Draft saved', { id: 'draft', type: 'success' });
```

### Promise helper

```js
const user = await toast.promise(
  fetch('/api/user').then((r) => r.json()),
  {
    loading: 'Loading your profile…',
    success: (data) => `Welcome back, ${data.name}`,
    error: (err) => `Could not load your profile: ${err.message}`,
  },
  { position: 'top-center' }
);
```

`toast.promise()` returns the promise you passed in (or the one your function returned), so you can still `await` it and handle errors. Pass a function instead of a promise to start the work lazily. If a message resolves to `null`, `undefined` or `false`, the toast is dismissed instead.

### Urdu and right to left

On a page with `<html dir="rtl">` toasts flip automatically: the icon, the accent border and the close button swap sides, and text aligns to the start.

```js
toast.configure({
  position: 'bottom-end', // the left side in RTL
  labels: { region: 'اطلاعات', close: 'اطلاع بند کریں' },
});

toast.success('آپ کی تبدیلیاں محفوظ ہو گئیں', { title: 'کامیاب', lang: 'ur' });
```

For an Urdu message on an English page, pass `{ dir: 'rtl', lang: 'ur' }` (or `dir: 'auto'` to let the browser decide from the text). To use a Nastaliq font for Urdu toasts:

```css
.tt[lang="ur"] { --tt-font: "Noto Nastaliq Urdu", serif; line-height: 2; }
```

### Several toasters

The default export is a ready-made toaster. `createToaster(options)` makes independent ones, each with its own options, regions and stack:

```js
const chat = createToaster({ position: 'bottom-left', maxVisible: 5, hotkey: 'alt+m' });
chat.info('Sara: are you free at 3?');
```

## API

| Method | Returns | Description |
| --- | --- | --- |
| `toast(message, options?)` | `id` | Show a plain toast. Same as `toast.show()`. |
| `toast.success / error / info / warning / loading(message, options?)` | `id` | Show a toast of that type. |
| `toast.promise(promise \| fn, { loading, success, error }, options?)` | `Promise` | Loading toast that settles into success or error. |
| `toast.update(id, patch)` | `boolean` | Change the message, type or any option of an open toast. Re-arms the timer. `false` if it is gone. |
| `toast.dismiss(id?)` | | Dismiss one toast, or all of them. |
| `toast.isActive(id)` | `boolean` | Whether the toast is visible or queued. |
| `toast.configure(options)` | toaster | Change global options. Open regions update their theme, direction, labels and `aria-keyshortcuts`. |
| `toast.destroy()` | | Remove every toast, region, live region and listener. |
| `createToaster(options?)` | toaster | A new, independent toaster. |

`message` can be a string, a number or a DOM node. Strings are always inserted as text, never as HTML.

## Options

### Global options (`configure`, `createToaster`)

| Option | Default | Description |
| --- | --- | --- |
| `position` | `'bottom-right'` | `top-left`, `top-center`, `top-right`, `bottom-left`, `bottom-center`, `bottom-right`, or logical `top-start`, `top-end`, `bottom-start`, `bottom-end`. |
| `duration` | `null` | Default auto-dismiss time in ms for every type except loading. `null` uses the per-type defaults below. |
| `maxVisible` | `3` | Visible toasts per position. `0` means no limit. |
| `overflow` | `'dismiss'` | Past `maxVisible`: `'dismiss'` drops the oldest, `'queue'` waits for a free slot. |
| `closeButton` | `true` | Show a close button. |
| `dismissOnClick` | `true` | Dismiss when the toast is clicked (links and buttons inside it are ignored). |
| `swipeToDismiss` | `true` | Dismiss with a horizontal swipe. |
| `pauseOnHover` | `true` | Pause timers while the pointer is over the stack. |
| `pauseOnFocus` | `true` | Pause timers while a toast has keyboard focus. |
| `theme` | `'auto'` | `'light'`, `'dark'` or `'auto'` (follows `prefers-color-scheme`). |
| `dir` | `'auto'` | `'auto'` follows `<html dir>`. Or force `'ltr'` / `'rtl'`. |
| `hotkey` | `'alt+t'` | Shortcut that focuses the newest toast. `false` to disable. |
| `labels` | English | `{ region: 'Notifications', close: 'Dismiss notification' }` for translations. |
| `className` | `''` | Extra class on each region. |
| `injectStyles` | `true` | Inject the default stylesheet. |
| `nonce` | `''` | CSP nonce for the injected `<style>` tag. |
| `root` | `document.body` | Element the regions are appended to. |

Default durations: 4 s for plain, success and info, 5 s for warning, 6 s for error. Loading toasts stay until you update or dismiss them.

### Per-toast options

| Option | Description |
| --- | --- |
| `id` | Custom id. Showing a toast with an id that is already open updates it. |
| `type` | `'default'`, `'success'`, `'error'`, `'info'`, `'warning'` or `'loading'`. |
| `title` | Bold first line. |
| `duration` | Auto-dismiss time in ms. `0` or `Infinity` keeps it open. |
| `persistent` | `true` keeps it open until dismissed. |
| `position` | Override the global position for this toast. |
| `icon` | Text (an emoji), a DOM node, or `false` for no icon. |
| `closeButton`, `dismissOnClick`, `swipeToDismiss` | Override the global setting. |
| `ariaLive` | `'polite'`, `'assertive'` or `'off'`. Overrides the type default. |
| `dir`, `lang` | Direction and language of this toast, e.g. `{ dir: 'rtl', lang: 'ur' }`. |
| `className` | Extra class on the toast. |
| `onDismiss(id)` | Called when the toast is dismissed for any reason. |

## Theming

Override any variable on `.tt-region` (or on `.tt` for single toasts):

```css
.tt-region {
  --tt-bg: #0f172a;
  --tt-fg: #f8fafc;
  --tt-muted: #94a3b8;
  --tt-border: rgba(255, 255, 255, 0.08);
  --tt-radius: 6px;
  --tt-width: 380px;
  --tt-gap: 8px;
  --tt-offset: 24px;
  --tt-font: "Inter", system-ui, sans-serif;
  --tt-font-size: 15px;
  --tt-success: #10b981;
  --tt-error: #ef4444;
  --tt-warning: #f59e0b;
  --tt-info: #3b82f6;
  --tt-loading: #94a3b8;
  --tt-focus: #3b82f6;
  --tt-z: 9999;
}
```

Class names: `.tt-region` (one per position, `data-position`, `data-theme`), `.tt-list`, `.tt` (`data-type`, `data-state="closing"` while leaving), `.tt-icon`, `.tt-body`, `.tt-title`, `.tt-msg`, `.tt-close`.

## Accessibility

- Toasts are announced through two persistent, visually hidden live regions: `role="status"` with `aria-live="polite"` for plain, success, info and loading toasts, and `role="alert"` with `aria-live="assertive"` for errors and warnings. Updates (for example a loading toast turning into success) are announced too. Override per toast with `ariaLive`.
- Each stack is a `<section>` landmark labelled "Notifications" with `aria-keyshortcuts`, and the toasts are list items.
- Toasts are focusable. `Alt+T` (configurable) moves focus to the newest one, `Escape` or `Delete` dismisses it, and focus moves to the next toast or back to where it was before.
- The close button is a real `<button>` with a translatable label.
- Timers pause on hover, on focus and while the tab is hidden, which helps with WCAG 2.2.1 (Timing Adjustable). Use `persistent: true` for anything the user must act on.
- Animations and transitions are removed under `prefers-reduced-motion: reduce`.
- Colour is never the only signal: every type has its own icon and the title or message carries the meaning.

## Browser support

All evergreen browsers: Chrome, Edge, Firefox and Safari (including iOS Safari and Chrome for Android) from 2020 onward. The code targets ES2018 and uses Pointer Events, `Element.closest` and CSS custom properties and logical properties. Internet Explorer is not supported.

## Size

The minified UMD build (`dist/tiny-toast.min.js`, styles included) is **under 6 kB min+gzip**, about 5.6 kB at release. The ES module build is a little smaller. `npm test` fails if a build goes over the budget.

## Development

```bash
npm install
npm test        # node:test + jsdom
npm run build   # writes dist/ with esbuild
```

Source is in `src/` as plain ES modules. `dist/` is committed so the demo page and CDN links work straight from the repository; run `npm run build` after changing `src/`.

## Contributing

Issues and pull requests are welcome. Please keep it small and dependency-free: add a test for any behaviour change, run `npm test` and `npm run build`, and keep the size budget in mind. For larger changes, open an issue first to talk it through.

## FAQ

### Is tiny-toast free?

Yes. It is open source under the MIT licence, so you can use it in personal and commercial projects for free.

### How do I show a toast notification in JavaScript?

Import it (or load the script tag build) and call `toast.success('Profile saved')`. There are also `error`, `info`, `warning` and `loading` helpers and a plain `toast()`.

### Can it show a loading toast while a request runs?

Yes. `toast.promise()` shows a loading toast and turns it into a success or error toast when your promise settles (see [Promise helper](#promise-helper)).

### Are the toasts accessible to screen readers?

Yes. Toasts are announced through ARIA live regions, polite for most types and assertive for errors and warnings. Alt+T jumps to the newest toast and Escape closes it.

### Does it support right-to-left languages such as Urdu?

Yes. It follows `<html dir="rtl">` automatically, and each toast can set its own `dir` and `lang` for mixed pages.

### How big is it, and does it need jQuery?

It has no dependencies. The minified build with styles included is under 6 kB min+gzip, and a test fails if a build goes over that budget.

## License

[MIT](LICENSE) © 2026 [Muhammad Asim Saleem](https://www.asimsaleem.dev)
