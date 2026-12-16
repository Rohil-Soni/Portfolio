import { getPublishedProjects } from '../data/projects';

export function animateCounter(el: HTMLElement, target: number, suffix = ''): void {
  let current = 0;
  const step = target / 60;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = `${Math.floor(current)}${suffix}`;
  }, 20);
}

export function initStatsCounter(): void {
  const statsSection = document.querySelector('.stats-section');
  if (!statsSection) return;

  const shipped = statsSection.querySelector<HTMLElement>('[data-stat="projects"]');
  if (shipped) shipped.dataset.target = String(getPublishedProjects().length);

  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const nums = entry.target.querySelectorAll<HTMLElement>('[data-target]');
          nums.forEach((num) => {
            const target = Number(num.dataset.target);
            const suffix = num.dataset.suffix || '';
            animateCounter(num, target, suffix);
          });
          statsObserver.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );

  statsObserver.observe(statsSection);
}