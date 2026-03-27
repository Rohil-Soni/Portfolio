export function initPerformanceMode() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = navigator.connection?.saveData === true;
  const weakCpu = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4;
  const lowMemory = typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 4;

  const perfLite = reducedMotion || saveData || weakCpu || lowMemory;

  if (perfLite) {
    document.body.classList.add('perf-lite');
  }

  if (reducedMotion) {
    document.body.classList.add('reduced-motion');
  }

  return { perfLite, reducedMotion };
}
