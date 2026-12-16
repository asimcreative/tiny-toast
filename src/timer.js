// A setTimeout that can be paused and resumed, keeping the time that was
// left. Used for auto-dismiss so hovering or focusing a toast stops the clock.

export function createTimer(fn, ms) {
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
    },
  };
}
