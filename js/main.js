import { initPerformanceMode } from './modules/performance.js';
import { initCursor } from './modules/cursor.js';
import { initParticles } from './modules/particles.js';
import { initCardVisibility, initCardHoverGlow } from './modules/cards.js';
import { initStatsCounter } from './modules/stats.js';
import { initHeroParallax } from './modules/parallax.js';

async function initPortfolioApp() {
  const { perfLite } = initPerformanceMode();

  initCursor();
  initParticles();
  initCardVisibility();
  initCardHoverGlow();
  initStatsCounter();

  if (!perfLite) {
    initHeroParallax();
  }
}

initPortfolioApp();
