export function initHeroParallax(): void {
  const grid = document.querySelector<HTMLElement>('.hero-grid');
  if (!grid) return;

  let ticking = false;

  const update = () => {
    grid.style.transform = `translateY(${window.scrollY * 0.3}px)`;
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
}
