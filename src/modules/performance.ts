interface NavigatorWithHints extends Navigator {
  connection?: { saveData?: boolean };
  deviceMemory?: number;
}

export interface PerformanceMode {
  perfLite: boolean;
  reducedMotion: boolean;
}

export function initPerformanceMode(): PerformanceMode {
  const nav = navigator as NavigatorWithHints;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = nav.connection?.saveData === true;
  const weakCpu = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4;
  const lowMemory = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4;

  const perfLite = reducedMotion || saveData || weakCpu || lowMemory;

  if (perfLite) {
    document.body.classList.add('perf-lite');
  }

  if (reducedMotion) {
    document.body.classList.add('reduced-motion');
  }

  return { perfLite, reducedMotion };
}