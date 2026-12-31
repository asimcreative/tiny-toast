# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## 1.0.4 - 2026-12-31

Published from GitHub Actions with npm provenance, so npm shows where and how this version was built.

## 1.0.3 - 2026-12-21

Published to npm as `@asimcreative/tiny-toast`.

### Fixed

- `toast.configure({ hotkey })` now updates `aria-keyshortcuts` on stacks that are already open. Before, a changed hotkey kept announcing the old shortcut, and `hotkey: false` left a shortcut advertised that no longer worked.
- After a toast was closed with its close button, later toasts in the same position could stay open forever. The focused button was removed without a `focusout` event, so the stack still counted as focused and its timers stayed paused.
- Updating a toast (also when a `toast.promise()` settles) dropped the keyboard focus to the page when it was on the close button or on a control in the message. The focus now stays inside the toast.

## 1.0.2 - 2026-12-17

### Fixed

- Demo page: the "Your configuration" code panel in the playground now runs the full height of the controls next to it, so the two columns end on the same line instead of leaving a large empty area under the code. The Accessibility card next to the options table is stretched the same way. On narrow screens the columns still stack.

### Changed

- Rebuilt `dist/` for the new version banner. No library code changes.

## 1.0.1 - 2026-12-16

### Changed

- The README and demo page now install from GitHub (`npm install github:asimcreative/tiny-toast`) because the package is not on npm yet. The npm badge and npm link are gone, and the CDN snippet now points to the file in this repository through jsDelivr's GitHub endpoint.
- Rebuilt `dist/` for the new version banner. No code changes.

## 1.0.0 - 2026-12-16

First release.

### Added

- `toast()` plus `success`, `error`, `info`, `warning` and `loading` shortcuts.
- `toast.promise()` for loading, success and error states, with message functions.
- `update`, `dismiss`, `isActive`, `configure` and `destroy`, and `createToaster()` for independent instances.
- Six positions and logical `start`/`end` positions that follow the page direction.
- Per-type durations, custom durations and persistent toasts.
- Close button, click to dismiss and swipe to dismiss.
- `maxVisible` stacking limit with `overflow: 'dismiss' | 'queue'`.
- Polite and assertive live region announcements by type, `ariaLive` override.
- `Alt+T` hotkey, `Escape` to dismiss and focus restore.
- Pause on hover, on focus and while the page is hidden.
- Right-to-left support, per-toast `dir` and `lang`, translatable labels.
- Light, dark and system themes with CSS variables; reduced motion support.
- ESM, UMD and CSS builds, TypeScript declarations and a demo page.
