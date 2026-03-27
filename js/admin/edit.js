import { adminFetch, logoutAndRedirect, requireSessionOrRedirect } from './auth.js';

const els = {
  saveContentBtn: document.getElementById('saveContentBtn'),
  saveStatus: document.getElementById('saveStatus'),
  navFields: document.getElementById('navFields'),
  contactFields: document.getElementById('contactFields'),
  cardsEditor: document.getElementById('cardsEditor'),
  logoutBtn: document.getElementById('logoutBtn')
};

const state = {
  content: null
};

function makeInput(id, label, value = '') {
  const wrapper = document.createElement('label');
  wrapper.textContent = label;
  const input = document.createElement('input');
  input.id = id;
  input.value = value;
  wrapper.appendChild(input);
  return wrapper;
}

function fillTopFields(content) {
  document.getElementById('title').value = content.title || '';
  document.getElementById('heroTag').value = content.heroTag || '';
  document.getElementById('heroName').value = content.heroName || '';
  document.getElementById('heroSubPrefix').value = content.heroSub?.prefix || '';
  document.getElementById('heroSubHighlight').value = content.heroSub?.highlight || '';
  document.getElementById('heroSubSuffix').value = content.heroSub?.suffix || '';

  document.getElementById('statsProjects').value = content.statsTargets?.projects ?? 0;
  document.getElementById('statsDomains').value = content.statsTargets?.domains ?? 0;
  document.getElementById('statsDownloads').value = content.statsTargets?.downloads ?? 0;
  document.getElementById('statsDownloadsSuffix').value = content.statsTargets?.downloadsSuffix ?? '';
  document.getElementById('statsYears').value = content.statsTargets?.years ?? 0;

  document.getElementById('footerPrefix').value = content.footer?.prefix || '';
  document.getElementById('footerHighlight').value = content.footer?.highlight || '';
  document.getElementById('footerSuffix').value = content.footer?.suffix || '';
}

function buildNavFields(content) {
  els.navFields.innerHTML = '';
  (content.navLabels || []).forEach((label, i) => {
    els.navFields.appendChild(makeInput(`nav-${i}`, `Nav ${i + 1}`, label));
  });
}

function buildContactFields(content) {
  els.contactFields.innerHTML = '';
  (content.contactLinks || []).forEach((item, i) => {
    els.contactFields.appendChild(makeInput(`contact-label-${i}`, `Contact ${i + 1} Label`, item.label || ''));
    els.contactFields.appendChild(makeInput(`contact-href-${i}`, `Contact ${i + 1} Link`, item.href || '#'));
  });
}

function buildCardsEditor(content) {
  els.cardsEditor.innerHTML = '';

  (content.cards || []).forEach((card, i) => {
    const section = document.createElement('section');
    section.className = 'card editor-card';
    section.innerHTML = `<h3>Card ${i + 1}</h3>`;

    const topGrid = document.createElement('div');
    topGrid.className = 'grid two';
    topGrid.appendChild(makeInput(`card-domain-${i}`, 'Domain', card.domain || ''));
    topGrid.appendChild(makeInput(`card-title-${i}`, 'Title', card.title || ''));
    topGrid.appendChild(makeInput(`card-icon-${i}`, 'Icon', card.icon || ''));
    topGrid.appendChild(makeInput(`card-accent-${i}`, 'Accent Color', card.accent || ''));
    topGrid.appendChild(makeInput(`card-desc-${i}`, 'Description', card.desc || ''));

    const skillsInput = makeInput(`card-skills-${i}`, 'Skills (comma separated)', (card.skills || []).join(', '));
    topGrid.appendChild(skillsInput);
    section.appendChild(topGrid);

    const projectsTitle = document.createElement('h4');
    projectsTitle.textContent = 'Projects';
    section.appendChild(projectsTitle);

    (card.projects || []).forEach((project, p) => {
      const pGrid = document.createElement('div');
      pGrid.className = 'grid two';
      pGrid.appendChild(makeInput(`card-${i}-project-${p}-name`, `Project ${p + 1} Name`, project.name || ''));
      pGrid.appendChild(makeInput(`card-${i}-project-${p}-desc`, `Project ${p + 1} Description`, project.desc || ''));
      pGrid.appendChild(makeInput(`card-${i}-project-${p}-status`, `Project ${p + 1} Status`, project.status || ''));
      pGrid.appendChild(makeInput(`card-${i}-project-${p}-icon`, `Project ${p + 1} Icon`, project.icon || ''));
      pGrid.appendChild(makeInput(`card-${i}-project-${p}-href`, `Project ${p + 1} Link`, project.href || '#'));
      section.appendChild(pGrid);
    });

    els.cardsEditor.appendChild(section);
  });
}

function fillForm(content) {
  fillTopFields(content);
  buildNavFields(content);
  buildContactFields(content);
  buildCardsEditor(content);
}

function collectContent() {
  const navLabels = (state.content.navLabels || []).map((_, i) => document.getElementById(`nav-${i}`)?.value || '');

  const contactLinks = (state.content.contactLinks || []).map((_, i) => ({
    label: document.getElementById(`contact-label-${i}`)?.value || '',
    href: document.getElementById(`contact-href-${i}`)?.value || '#'
  }));

  const cards = (state.content.cards || []).map((card, i) => ({
    domain: document.getElementById(`card-domain-${i}`)?.value || '',
    title: document.getElementById(`card-title-${i}`)?.value || '',
    desc: document.getElementById(`card-desc-${i}`)?.value || '',
    icon: document.getElementById(`card-icon-${i}`)?.value || '',
    accent: document.getElementById(`card-accent-${i}`)?.value || '',
    skills: (document.getElementById(`card-skills-${i}`)?.value || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    projects: (card.projects || []).map((_, p) => ({
      name: document.getElementById(`card-${i}-project-${p}-name`)?.value || '',
      desc: document.getElementById(`card-${i}-project-${p}-desc`)?.value || '',
      status: document.getElementById(`card-${i}-project-${p}-status`)?.value || '',
      icon: document.getElementById(`card-${i}-project-${p}-icon`)?.value || '',
      href: document.getElementById(`card-${i}-project-${p}-href`)?.value || '#'
    }))
  }));

  return {
    title: document.getElementById('title').value,
    heroTag: document.getElementById('heroTag').value,
    heroName: document.getElementById('heroName').value,
    heroSub: {
      prefix: document.getElementById('heroSubPrefix').value,
      highlight: document.getElementById('heroSubHighlight').value,
      suffix: document.getElementById('heroSubSuffix').value
    },
    navLabels,
    statsTargets: {
      projects: Number(document.getElementById('statsProjects').value || 0),
      domains: Number(document.getElementById('statsDomains').value || 0),
      downloads: Number(document.getElementById('statsDownloads').value || 0),
      downloadsSuffix: document.getElementById('statsDownloadsSuffix').value,
      years: Number(document.getElementById('statsYears').value || 0)
    },
    contactLinks,
    cards,
    footer: {
      prefix: document.getElementById('footerPrefix').value,
      highlight: document.getElementById('footerHighlight').value,
      suffix: document.getElementById('footerSuffix').value
    }
  };
}

async function saveContent() {
  const payload = collectContent();
  await adminFetch('/admin/content', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  state.content = payload;
  els.saveStatus.textContent = 'Saved successfully.';
}

async function init() {
  const ok = await requireSessionOrRedirect();
  if (!ok) return;

  state.content = await adminFetch('/admin/content');
  fillForm(state.content);

  els.saveContentBtn.addEventListener('click', async () => {
    try {
      await saveContent();
    } catch (error) {
      els.saveStatus.textContent = `Save failed: ${error.message}`;
    }
  });
}

els.logoutBtn.addEventListener('click', logoutAndRedirect);
init();
