const SESSION_KEY = 'adminSessionToken';

export function setSessionToken(token) {
  sessionStorage.setItem(SESSION_KEY, token);
}

export function getSessionToken() {
  return sessionStorage.getItem(SESSION_KEY) || '';
}

export function clearSessionToken() {
  sessionStorage.removeItem(SESSION_KEY);
}

export async function adminFetch(path, options = {}) {
  const token = getSessionToken();
  const headers = {
    ...(options.headers || {}),
    'x-admin-session': token
  };

  const response = await fetch(path, {
    ...options,
    headers
  });

  if (response.status === 401) {
    clearSessionToken();
  }

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || 'Request failed');
  }

  return response.json();
}

export async function requireSessionOrRedirect() {
  const token = getSessionToken();
  if (!token) {
    window.location.href = '/admin/login';
    return false;
  }

  try {
    await adminFetch('/admin/session');
    return true;
  } catch {
    window.location.href = '/admin/login';
    return false;
  }
}

export async function logoutAndRedirect() {
  try {
    await adminFetch('/admin/logout', { method: 'POST' });
  } catch {
    // ignore
  }
  clearSessionToken();
  window.location.href = '/admin/login';
}
