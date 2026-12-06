export function initCursor(): void {
  const supportsPrecisePointer = window.matchMedia('(pointer:fine)').matches;
  if (!supportsPrecisePointer || document.body.classList.contains('perf-lite')) {
    return;
  }

  const cursor = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursorRing');

  if (!cursor || !cursorRing) return;

  document.body.classList.add('has-custom-cursor');

  document.addEventListener('mousemove', (e) => {
    const x = e.clientX;
    const y = e.clientY;
    cursor.style.left = `${x}px`;
    cursor.style.top = `${y}px`;
    cursorRing.style.left = `${x}px`;
    cursorRing.style.top = `${y}px`;
  });
}
