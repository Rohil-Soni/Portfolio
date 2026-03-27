import { initPerformanceMode } from './modules/performance.js';
import { initCursor } from './modules/cursor.js';
import { initParticles } from './modules/particles.js';
import { initCardVisibility, initCardHoverGlow } from './modules/cards.js';
import { initStatsCounter } from './modules/stats.js';
import { initHeroParallax } from './modules/parallax.js';
import { initContentOverrides } from './modules/content.js';
import { initVisitTracking } from './modules/tracking.js';

async function initPortfolioApp() {
  await initContentOverrides();

  const { perfLite } = initPerformanceMode();

  initCursor();
  initParticles();
  initCardVisibility();
  initCardHoverGlow();
  initStatsCounter();
  initVisitTracking();

  if (!perfLite) {
    initHeroParallax();
  }
}

initPortfolioApp();
