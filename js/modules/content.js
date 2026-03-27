function setText(selector, value) {
  const el = document.querySelector(selector);
  if (el && typeof value === 'string') {
    el.textContent = value;
  }
}

function setAttr(selector, attr, value) {
  const el = document.querySelector(selector);
  if (el && typeof value === 'string') {
    el.setAttribute(attr, value);
  }
}

function setProjectName(projectNameEl, name, href) {
  if (!projectNameEl || typeof name !== 'string') return;

  if (typeof href === 'string' && href && href !== '#') {
    projectNameEl.innerHTML = '';
    const link = document.createElement('a');
    link.textContent = name;
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.style.color = 'inherit';
    link.style.textDecoration = 'none';
    projectNameEl.appendChild(link);
    return;
  }

  projectNameEl.textContent = name;
}

function applyCardOverrides(content) {
  if (!Array.isArray(content.cards)) return;

  const cards = document.querySelectorAll('.cards-container .card');
  cards.forEach((cardEl, index) => {
    const card = content.cards[index];
    if (!card) return;

    if (card.accent) {
      cardEl.style.setProperty('--accent-color', card.accent);
    }

    const iconEl = cardEl.querySelector('.card-icon');
    const domainEl = cardEl.querySelector('.card-domain');
    const titleEl = cardEl.querySelector('.card-title');
    const descEl = cardEl.querySelector('.card-desc');
    const skillsEl = cardEl.querySelector('.card-skills');

    if (iconEl && typeof card.icon === 'string') iconEl.textContent = card.icon;
    if (domainEl && typeof card.domain === 'string') domainEl.textContent = card.domain;
    if (titleEl && typeof card.title === 'string') titleEl.textContent = card.title;
    if (descEl && typeof card.desc === 'string') descEl.textContent = card.desc;

    if (skillsEl && Array.isArray(card.skills)) {
      skillsEl.innerHTML = '';
      card.skills.forEach((skill) => {
        const chip = document.createElement('span');
        chip.className = 'skill-tag';
        chip.textContent = skill;
        skillsEl.appendChild(chip);
      });
    }

    const projectItems = cardEl.querySelectorAll('.projects-popup .project-item');
    projectItems.forEach((projectEl, projectIndex) => {
      const projectData = card.projects?.[projectIndex];
      if (!projectData) return;

      const pIcon = projectEl.querySelector('.project-item-icon');
      const pName = projectEl.querySelector('.project-item-name');
      const pDesc = projectEl.querySelector('.project-item-desc');
      const pStatus = projectEl.querySelector('.project-item-status');

      if (pIcon && typeof projectData.icon === 'string') pIcon.textContent = projectData.icon;
      if (pName) setProjectName(pName, String(projectData.name || ''), String(projectData.href || '#'));
      if (pDesc && typeof projectData.desc === 'string') pDesc.textContent = projectData.desc;
      if (pStatus && typeof projectData.status === 'string') pStatus.textContent = projectData.status;
    });
  });
}

export async function initContentOverrides() {
  try {
    const response = await fetch('/api/content');
    if (!response.ok) return;

    const content = await response.json();

    if (content.title) {
      document.title = content.title;
    }

    setText('.hero-tag', content.heroTag);
    setText('.hero-name', content.heroName);

    const heroSub = document.querySelector('.hero-sub');
    if (heroSub && content.heroSub) {
      const prefix = content.heroSub.prefix || '';
      const highlight = content.heroSub.highlight || '';
      const suffix = content.heroSub.suffix || '';
      heroSub.innerHTML = `${prefix} · <span>${highlight}</span> · ${suffix}`;
    }

    const nav = document.querySelectorAll('.badge-nav');
    if (Array.isArray(content.navLabels)) {
      nav.forEach((item, i) => {
        if (content.navLabels[i]) {
          item.textContent = content.navLabels[i];
        }
      });
    }

    if (content.statsTargets) {
      const map = [
        ['.stats-grid .stat-box:nth-child(1) .stat-num', content.statsTargets.projects, ''],
        ['.stats-grid .stat-box:nth-child(2) .stat-num', content.statsTargets.domains, ''],
        ['.stats-grid .stat-box:nth-child(3) .stat-num', content.statsTargets.downloads, content.statsTargets.downloadsSuffix || ''],
        ['.stats-grid .stat-box:nth-child(4) .stat-num', content.statsTargets.years, '']
      ];

      map.forEach(([selector, target, suffix]) => {
        const el = document.querySelector(selector);
        if (!el || Number.isNaN(Number(target))) return;
        el.dataset.target = String(target);
        if (suffix) {
          el.dataset.suffix = suffix;
        } else {
          delete el.dataset.suffix;
        }
      });
    }

    if (Array.isArray(content.contactLinks)) {
      const links = document.querySelectorAll('.contact-links .contact-link');
      links.forEach((el, i) => {
        const item = content.contactLinks[i];
        if (!item) return;
        if (item.label) {
          el.textContent = item.label;
        }
        if (item.href) {
          el.setAttribute('href', item.href);
        }
      });
    }

    applyCardOverrides(content);

    const footer = document.querySelector('footer');
    if (footer && content.footer) {
      const prefix = content.footer.prefix || '';
      const highlight = content.footer.highlight || '';
      const suffix = content.footer.suffix || '';
      footer.innerHTML = `${prefix}<span>${highlight}</span>${suffix}`;
    }

    // Optional direct links if present in content payload.
    setAttr('.hero-name', 'aria-label', content.heroName);
  } catch {
    // Ignore content override failures in static-only mode.
  }
}
