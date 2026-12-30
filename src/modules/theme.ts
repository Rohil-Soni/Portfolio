export function initThemeToggle(): void {
  const button = document.querySelector<HTMLButtonElement>('#themeToggle');
  if (!button) return;

  const root = document.documentElement;
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  // A chosen theme (data-theme) wins; otherwise follow the OS setting.
  const isDark = (): boolean =>
    root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches;

  const syncButton = (): void => {
    button.setAttribute('aria-pressed', String(isDark()));
  };

  button.addEventListener('click', () => {
    const theme = isDark() ? 'light' : 'dark';
    root.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Storage is blocked: the choice lasts until the page is reloaded.
    }
    syncButton();
  });

  systemDark.addEventListener('change', syncButton);
  syncButton();
  button.hidden = false;
}