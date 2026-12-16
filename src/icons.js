// Small inline SVG icons (24x24 grid, stroke uses currentColor so they pick
// up the per-type accent colour). The loading icon is a CSS spinner.

const svg = (paths) =>
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
  'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
  paths +
  '</svg>';

export const icons = {
  success: svg('<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.5 2.5L16 9.5"/>'),
  error: svg('<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>'),
  warning: svg('<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4M12 17h.01"/>'),
  info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),
  loading: '<span class="tt-spin"></span>',
  close: svg('<path d="M18 6 6 18M6 6l12 12"/>'),
};
