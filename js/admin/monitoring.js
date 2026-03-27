import { adminFetch, logoutAndRedirect, requireSessionOrRedirect } from './auth.js';

const summaryGrid = document.getElementById('summaryGrid');
const visitsTableBody = document.getElementById('visitsTableBody');
const logoutBtn = document.getElementById('logoutBtn');

function renderSummary(summary) {
  const entries = [
    ['Total Visits', summary.totalVisits || 0],
    ['Unique Visitors', summary.uniqueVisitors || 0],
    ['Top Page', Object.entries(summary.byPage || {}).sort((a, b) => b[1] - a[1])[0]?.[0] || '-'],
    ['Top Device', Object.entries(summary.byDevice || {}).sort((a, b) => b[1] - a[1])[0]?.[0] || '-'],
    ['Top Browser', Object.entries(summary.byBrowser || {}).sort((a, b) => b[1] - a[1])[0]?.[0] || '-'],
    ['Top Country', Object.entries(summary.byCountry || {}).sort((a, b) => b[1] - a[1])[0]?.[0] || '-']
  ];

  summaryGrid.innerHTML = '';
  entries.forEach(([label, value]) => {
    const tile = document.createElement('div');
    tile.className = 'metric-tile';
    tile.innerHTML = `<strong>${label}</strong><span>${value}</span>`;
    summaryGrid.appendChild(tile);
  });
}

function renderVisits(visits) {
  visitsTableBody.innerHTML = '';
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
    visitsTableBody.appendChild(row);
  });
}

async function init() {
  const ok = await requireSessionOrRedirect();
  if (!ok) return;

  const analytics = await adminFetch('/admin/analytics');
  renderSummary(analytics.summary || {});
  renderVisits(analytics.recentVisits || []);
}

logoutBtn.addEventListener('click', logoutAndRedirect);
init();
