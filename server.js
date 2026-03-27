import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import 'dotenv/config';

import compression from 'compression';
import express from 'express';
import helmet from 'helmet';
import UAParser from 'ua-parser-js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();

const PORT = Number(process.env.PORT || 3000);
const MAX_PORT_ATTEMPTS = 20;
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'change-me-now';
const IP_SALT = process.env.IP_SALT || 'portfolio-salt-change-me';
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;

const adminSessions = new Map();

const DATA_DIR = path.join(__dirname, 'data');
const CONTENT_FILE = path.join(DATA_DIR, 'content.json');
const VISITS_FILE = path.join(DATA_DIR, 'visits.json');

app.disable('x-powered-by');
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false
}));
app.use(compression());
app.use(express.json({ limit: '1mb' }));

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || '0.0.0.0';
}

function hashIp(ip) {
  return crypto.createHash('sha256').update(`${ip}:${IP_SALT}`).digest('hex').slice(0, 16);
}

async function readJson(filePath, fallback) {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

async function writeJson(filePath, value) {
  const json = JSON.stringify(value, null, 2);
  await fs.writeFile(filePath, json, 'utf8');
}

function requireAdmin(req, res, next) {
  const token = req.header('x-admin-session');
  if (!token || !adminSessions.has(token)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const session = adminSessions.get(token);
  if (!session || session.expiresAt < Date.now()) {
    adminSessions.delete(token);
    return res.status(401).json({ error: 'Session expired' });
  }

  session.expiresAt = Date.now() + SESSION_TTL_MS;
  adminSessions.set(token, session);

  next();
}

function sanitizeContentPayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return null;

  const safe = {
    title: String(payload.title || ''),
    heroTag: String(payload.heroTag || ''),
    heroName: String(payload.heroName || ''),
    heroSub: {
      prefix: String(payload.heroSub?.prefix || ''),
      highlight: String(payload.heroSub?.highlight || ''),
      suffix: String(payload.heroSub?.suffix || '')
    },
    navLabels: Array.isArray(payload.navLabels) ? payload.navLabels.map((v) => String(v || '')) : [],
    statsTargets: {
      projects: Number(payload.statsTargets?.projects || 0),
      domains: Number(payload.statsTargets?.domains || 0),
      downloads: Number(payload.statsTargets?.downloads || 0),
      downloadsSuffix: String(payload.statsTargets?.downloadsSuffix || ''),
      years: Number(payload.statsTargets?.years || 0)
    },
    contactLinks: Array.isArray(payload.contactLinks)
      ? payload.contactLinks.map((item) => ({
          label: String(item?.label || ''),
          href: String(item?.href || '#')
        }))
      : [],
    cards: Array.isArray(payload.cards)
      ? payload.cards.map((card) => ({
          domain: String(card?.domain || ''),
          title: String(card?.title || ''),
          desc: String(card?.desc || ''),
          icon: String(card?.icon || ''),
          accent: String(card?.accent || ''),
          skills: Array.isArray(card?.skills) ? card.skills.map((v) => String(v || '')) : [],
          projects: Array.isArray(card?.projects)
            ? card.projects.map((p) => ({
                name: String(p?.name || ''),
                desc: String(p?.desc || ''),
                status: String(p?.status || ''),
                icon: String(p?.icon || ''),
                href: String(p?.href || '#')
              }))
            : []
        }))
      : [],
    footer: {
      prefix: String(payload.footer?.prefix || ''),
      highlight: String(payload.footer?.highlight || ''),
      suffix: String(payload.footer?.suffix || '')
    }
  };

  return safe;
}

function summarizeVisits(visits) {
  const summary = {
    totalVisits: visits.length,
    uniqueVisitors: new Set(visits.map((v) => v.visitorId)).size,
    byPage: {},
    byDevice: {},
    byBrowser: {},
    byOs: {},
    byCountry: {}
  };

  for (const visit of visits) {
    summary.byPage[visit.path] = (summary.byPage[visit.path] || 0) + 1;
    summary.byDevice[visit.deviceType] = (summary.byDevice[visit.deviceType] || 0) + 1;
    summary.byBrowser[visit.browser] = (summary.byBrowser[visit.browser] || 0) + 1;
    summary.byOs[visit.os] = (summary.byOs[visit.os] || 0) + 1;
    summary.byCountry[visit.country] = (summary.byCountry[visit.country] || 0) + 1;
  }

  return summary;
}

app.post('/api/visit', async (req, res) => {
  const pathValue = typeof req.body?.path === 'string' ? req.body.path : '/';
  const titleValue = typeof req.body?.title === 'string' ? req.body.title : '';

  const parser = new UAParser(req.headers['user-agent'] || '');
  const ua = parser.getResult();

  const ip = getClientIp(req);
  const visitorId = hashIp(ip);

  const visit = {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    visitorId,
    path: pathValue,
    title: titleValue,
    deviceType: ua.device.type || 'desktop',
    browser: ua.browser.name || 'Unknown',
    os: ua.os.name || 'Unknown',
    country: (req.headers['cf-ipcountry'] || req.headers['x-vercel-ip-country'] || 'Unknown').toString()
  };

  const visits = await readJson(VISITS_FILE, []);
  visits.push(visit);

  const maxStored = 10000;
  const trimmed = visits.length > maxStored ? visits.slice(visits.length - maxStored) : visits;
  await writeJson(VISITS_FILE, trimmed);

  res.json({ ok: true });
});

app.get('/api/content', async (_req, res) => {
  const content = await readJson(CONTENT_FILE, {});
  res.json(content);
});

app.post('/admin/login', (req, res) => {
  const username = String(req.body?.username || '');
  const password = String(req.body?.password || '');

  if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Invalid username or password' });
  }

  const sessionToken = crypto.randomBytes(24).toString('hex');
  adminSessions.set(sessionToken, {
    username,
    expiresAt: Date.now() + SESSION_TTL_MS
  });

  return res.json({ ok: true, sessionToken });
});

app.get('/admin/session', requireAdmin, (_req, res) => {
  res.json({ ok: true });
});

app.post('/admin/logout', requireAdmin, (req, res) => {
  const token = req.header('x-admin-session');
  if (token) {
    adminSessions.delete(token);
  }
  res.json({ ok: true });
});

app.get('/admin/content', requireAdmin, async (_req, res) => {
  const content = await readJson(CONTENT_FILE, {});
  res.json(content);
});

app.put('/admin/content', requireAdmin, async (req, res) => {
  const payload = sanitizeContentPayload(req.body);
  if (!payload) {
    return res.status(400).json({ error: 'Invalid content payload' });
  }

  await writeJson(CONTENT_FILE, payload);
  res.json({ ok: true });
});

app.get('/admin/analytics', requireAdmin, async (_req, res) => {
  const visits = await readJson(VISITS_FILE, []);
  const sorted = [...visits].sort((a, b) => b.timestamp.localeCompare(a.timestamp));
  res.json({
    summary: summarizeVisits(sorted),
    recentVisits: sorted.slice(0, 200)
  });
});

app.use(express.static(__dirname));

app.get('/admin', (_req, res) => {
  res.redirect('/admin/login');
});

app.get('/admin/login', (_req, res) => {
  res.sendFile(path.join(__dirname, 'admin-login.html'));
});

app.get('/admin/edit', (_req, res) => {
  res.sendFile(path.join(__dirname, 'admin-edit.html'));
});

app.get('/admin/monitoring', (_req, res) => {
  res.sendFile(path.join(__dirname, 'admin-monitoring.html'));
});

function startServer(preferredPort, attemptsLeft = MAX_PORT_ATTEMPTS) {
  const server = app.listen(preferredPort, () => {
    console.log(`Portfolio server running on http://localhost:${preferredPort}`);
  });

  server.on('error', (error) => {
    if (error?.code === 'EADDRINUSE' && attemptsLeft > 0) {
      const nextPort = preferredPort + 1;
      console.warn(`Port ${preferredPort} in use, retrying on ${nextPort}...`);
      startServer(nextPort, attemptsLeft - 1);
      return;
    }

    throw error;
  });
}

startServer(PORT);
