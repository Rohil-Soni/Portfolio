export function initParticles(): void {
  const particlesContainer = document.getElementById('particles');
  if (!particlesContainer) return;

  if (document.body.classList.contains('perf-lite')) {
    particlesContainer.style.display = 'none';
    return;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const particleCount = reducedMotion ? 10 : 20;
  const colorCount = 5; // --particle-1 to --particle-5 in variables.css

  for (let i = 0; i < particleCount; i += 1) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    const size = Math.random() * 3 + 1;
    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
            background: var(--particle-${Math.floor(Math.random() * colorCount) + 1});
      animation-duration: ${Math.random() * 18 + 10}s;
      animation-delay: ${Math.random() * 10}s;
      --dx: ${(Math.random() - 0.5) * 120}px;
      box-shadow: 0 0 ${size * 3}px currentColor;
    `;

    particlesContainer.appendChild(particle);
  }
}
