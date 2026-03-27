import { setSessionToken } from './auth.js';

const usernameEl = document.getElementById('username');
const passwordEl = document.getElementById('password');
const loginBtn = document.getElementById('loginBtn');
const loginStatus = document.getElementById('loginStatus');

async function login() {
  const username = usernameEl.value.trim();
  const password = passwordEl.value;

  if (!username || !password) {
    loginStatus.textContent = 'Enter both username and password.';
    return;
  }

  loginStatus.textContent = 'Signing in...';

  try {
    const response = await fetch('/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Login failed' }));
      loginStatus.textContent = error.error || 'Login failed';
      return;
    }

    const data = await response.json();
    setSessionToken(data.sessionToken);
    window.location.href = '/admin/edit';
  } catch {
    loginStatus.textContent = 'Login request failed.';
  }
}

loginBtn.addEventListener('click', login);
passwordEl.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    login();
  }
});
