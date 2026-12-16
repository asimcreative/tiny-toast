# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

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
