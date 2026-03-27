export async function initVisitTracking() {
  const key = `visit-tracked:${window.location.pathname}`;
  if (sessionStorage.getItem(key)) return;

  try {
    await fetch('/api/visit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        path: window.location.pathname,
        title: document.title
      })
    });
    sessionStorage.setItem(key, '1');
  } catch {
    // Ignore analytics failures.
  }
}
