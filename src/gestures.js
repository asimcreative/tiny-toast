// Horizontal swipe to dismiss using Pointer Events (mouse, touch and pen).
// Works the same in LTR and RTL: a swipe either way past the threshold
// dismisses, anything shorter snaps back.

export function swipeable(node, onSwipe) {
  let startX = null;
  let dx = 0;
  let moved = false;

  function down(e) {
    if (e.button > 0 || (e.target.closest && e.target.closest('button,a,input,select,textarea'))) return;
    startX = e.clientX;
    dx = 0;
    moved = false;
    try { node.setPointerCapture(e.pointerId); } catch (err) { /* not supported */ }
  }

  function move(e) {
    if (startX === null) return;
    dx = e.clientX - startX;
    if (!moved && Math.abs(dx) < 6) return;
    moved = true;
    node.setAttribute('data-dragging', '');
    const width = node.offsetWidth || 300;
    node.style.transform = 'translateX(' + dx + 'px)';
    node.style.opacity = String(Math.max(0.2, 1 - Math.abs(dx) / width));
  }

  function up() {
    if (startX === null) return;
    startX = null;
    node.removeAttribute('data-dragging');
    if (!moved) return;
    const width = node.offsetWidth;
    const limit = width ? Math.min(width / 3, 90) : 50;
    if (Math.abs(dx) >= limit) {
      node.setAttribute('data-swiped', '');
      node.style.transform = 'translateX(' + (dx > 0 ? 110 : -110) + '%)';
      node.style.opacity = '0';
      onSwipe(dx > 0 ? 1 : -1);
    } else {
      node.style.transform = '';
      node.style.opacity = '';
    }
  }

  node.addEventListener('pointerdown', down);
  node.addEventListener('pointermove', move);
  node.addEventListener('pointerup', up);
  node.addEventListener('pointercancel', up);

  return {
    // True when the last pointer interaction was a drag, so the click that
    // follows pointerup should not count as "click to dismiss".
    moved: () => moved,
  };
}
