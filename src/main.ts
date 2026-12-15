import './css/modules/variables.css';
import './css/modules/base.css';
import './css/modules/cursor.css';
import './css/modules/animations.css';
import './css/modules/hero.css';
import './css/modules/particles.css';
import './css/modules/section.css';
import './css/modules/string-section.css';
import './css/modules/cards.css';
import './css/modules/stats.css';
import './css/modules/contact-footer.css';
import './css/modules/effects.css';
import './css/modules/responsive.css';
import './css/modules/projects.css';

import { initPerformanceMode } from './modules/performance';
import { initCursor } from './modules/cursor';
import { initParticles } from './modules/particles';
import { initCardVisibility, initCardHoverGlow } from './modules/cards';
import { initStatsCounter } from './modules/stats';
import { initHeroParallax } from './modules/parallax';
import { initProjects } from './modules/projects';

async function initPortfolioApp(): Promise<void> {
  const { perfLite } = initPerformanceMode();

  initCursor();
  initParticles();
  initCardVisibility();
  initCardHoverGlow();
  initStatsCounter();
  initProjects();

  if (!perfLite) {
    initHeroParallax();
  }
}

void initPortfolioApp();