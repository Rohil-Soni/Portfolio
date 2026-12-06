interface NavigatorWithHints extends Navigator {
  connection?: {saveData?: boolean};
  deviceMemory?: number;
}

export interface PerformanceMode {
  perfLite: Boolean;
  reduceMotion: Boolean;
}

export function initPreformanceMode(): PerformanceMode {
  const nav = navigator as NavigatorWithHints;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveDate = nav.connection?.saveData ?? false;
  const weakCpu = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4;
  const lowMemory = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4;

  const perfLite = reduceMotion || saveDate || weakCpu || lowMemory;

  if(perfLite) {
    document.body.classList.add('pref-lite');  
  }

  if(reduceMotion) {
    document.body.classList.add('reduce-motion');
  }
  ``
  return { perfLite, reduceMotion };
}