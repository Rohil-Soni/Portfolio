import './css/modules/fonts.css';
import './css/modules/variables.css';
import './css/modules/base.css';
import './css/modules/cursor.css';
import './css/modules/animations.css';
import './css/modules/hero.css';
import './css/modules/particles.css';
import './css/modules/section.css';
import './css/modules/stats.css';
import './css/modules/contact-footer.css';
import './css/modules/effects.css';
import './css/modules/projects.css';
import './css/modules/contact.css';
import './css/modules/responsive.css';

import { initPerformanceMode } from './modules/performance';
import { initCursor } from './modules/cursor';
import { initStatsCounter } from './modules/stats';
import { initProjects } from './modules/projects';
import { initContactForm } from './modules/contact';
import { initThemeToggle } from './modules/theme';

async function initPortfolioApp(): Promise<void> {
  const { perfLite } = initPerformanceMode();
  
  initThemeToggle();
  initCursor();
  initStatsCounter();
  initProjects();
  initContactForm();

    // Decorative effects: weak devices and slow connections never download them.
  if (!perfLite) {
    const [{ initParticles }, { initHeroParallax }] = await Promise.all([
      import('./modules/particles'),
      import('./modules/parallax'),
    ]);
    initParticles();
    initHeroParallax();
  }
}

void initPortfolioApp();