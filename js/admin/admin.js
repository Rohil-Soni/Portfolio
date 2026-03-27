const els = {
  adminToken: document.getElementById('adminToken'),
  loginBtn: document.getElementById('loginBtn'),
  authStatus: document.getElementById('authStatus'),
  saveContentBtn: document.getElementById('saveContentBtn'),
  saveStatus: document.getElementById('saveStatus'),
  navFields: document.getElementById('navFields'),
  contactFields: document.getElementById('contactFields'),
  summaryGrid: document.getElementById('summaryGrid'),
  visitsTableBody: document.getElementById('visitsTableBody')
};

const state = {
  token: sessionStorage.getItem('adminToken') || '',
  content: null
};

const fieldIds = [
  'title',
  'heroTag',
  'heroName',
  'heroSubPrefix',
  'heroSubHighlight',
  'heroSubSuffix',
  'statsProjects',
  'statsDomains',
  'statsDownloads',
  'statsDownloadsSuffix',
  'statsYears',
  'footerPrefix',
  'footerHighlight',
  'footerSuffix'
];

function setAuthStatus(text, isError = false) {
  els.authStatus.textContent = text;
  els.authStatus.style.color = isError ? '#9a2f2f' : '';
}

async function adminFetch(path, options = {}) {
  const headers = {
    ...(options.headers || {}),
    'x-admin-token': state.token
  };

  const response = await fetch(path, {
    ...options,
    headers
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || 'Request failed');
  }

  return response.json();
}

function makeInput(id, label, value = '') {
  const wrapper = document.createElement('label');
  wrapper.textContent = label;
  const input = document.createElement('input');
  input.id = id;
  input.value = value;
  wrapper.appendChild(input);
  return wrapper;
}

function buildDynamicFields(content) {
  els.navFields.innerHTML = '';
  els.contactFields.innerHTML = '';

  const nav = content.navLabels || [];
  nav.forEach((label, i) => {
    els.navFields.appendChild(makeInput(`nav-${i}`, `Nav ${i + 1}`, label));
  });

  const contacts = content.contactLinks || [];
  contacts.forEach((item, i) => {
    els.contactFields.appendChild(makeInput(`contact-label-${i}`, `Contact ${i + 1} Label`, item.label || ''));
    els.contactFields.appendChild(makeInput(`contact-href-${i}`, `Contact ${i + 1} Link`, item.href || '#'));
  });
}

function fillContentForm(content) {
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

  buildDynamicFields(content);
}

function collectContentForm() {
  const navCount = state.content?.navLabels?.length || 0;
  const contactCount = state.content?.contactLinks?.length || 0;

  const navLabels = Array.from({ length: navCount }, (_, i) => {
    return document.getElementById(`nav-${i}`)?.value || '';
  });

  const contactLinks = Array.from({ length: contactCount }, (_, i) => ({
    label: document.getElementById(`contact-label-${i}`)?.value || '',
    href: document.getElementById(`contact-href-${i}`)?.value || '#'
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
    footer: {
      prefix: document.getElementById('footerPrefix').value,
      highlight: document.getElementById('footerHighlight').value,
      suffix: document.getElementById('footerSuffix').value
    }
  };
}

function renderSummary(summary) {
  const entries = [
    ['Total Visits', summary.totalVisits || 0],
    ['Unique Visitors', summary.uniqueVisitors || 0],
    ['Top Page', Object.entries(summary.byPage || {}).sort((a, b) => b[1] - a[1])[0]?.[0] || '-'],
    ['Top Device', Object.entries(summary.byDevice || {}).sort((a, b) => b[1] - a[1])[0]?.[0] || '-'],
    ['Top Browser', Object.entries(summary.byBrowser || {}).sort((a, b) => b[1] - a[1])[0]?.[0] || '-'],
    ['Top Country', Object.entries(summary.byCountry || {}).sort((a, b) => b[1] - a[1])[0]?.[0] || '-']
  ];

  els.summaryGrid.innerHTML = '';
  entries.forEach(([label, value]) => {
    const tile = document.createElement('div');
    tile.className = 'card';
    tile.innerHTML = `<strong>${label}</strong><div>${value}</div>`;
    els.summaryGrid.appendChild(tile);
  });
}

function renderVisits(visits) {
  els.visitsTableBody.innerHTML = '';
  visits.forEach((visit) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${new Date(visit.timestamp).toLocaleString()}</td>
      <td>${visit.path}</td>
      <td>${visit.deviceType}</td>
      <td>${visit.browser}</td>
      <td>${visit.os}</td>
      <td>${visit.country}</td>
      <td>${visit.visitorId}</td>
    `;
    els.visitsTableBody.appendChild(row);
  });
}

async function loadAdminData() {
  const [content, analytics] = await Promise.all([
    adminFetch('/admin/content'),
    adminFetch('/admin/analytics')
  ]);

  state.content = content;
  fillContentForm(content);
  renderSummary(analytics.summary || {});
  renderVisits(analytics.recentVisits || []);
}

async function connect() {
  state.token = els.adminToken.value.trim();
  if (!state.token) {
    setAuthStatus('Enter admin token first', true);
    return;
  }

  try {
    await loadAdminData();
    sessionStorage.setItem('adminToken', state.token);
    els.saveContentBtn.disabled = false;
    setAuthStatus('Connected');
  } catch (error) {
    els.saveContentBtn.disabled = true;
    setAuthStatus(error.message, true);
  }
}

async function saveContent() {
  try {
    const payload = collectContentForm();
    await adminFetch('/admin/content', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    els.saveStatus.textContent = 'Saved successfully.';
    state.content = payload;
  } catch (error) {
    els.saveStatus.textContent = `Save failed: ${error.message}`;
  }
}

els.loginBtn.addEventListener('click', connect);
els.saveContentBtn.addEventListener('click', saveContent);

if (state.token) {
  els.adminToken.value = state.token;
  connect();
}

for (const id of fieldIds) {
  const node = document.getElementById(id);
  if (node) {
    node.addEventListener('input', () => {
      els.saveStatus.textContent = '';
    });
  }
}
