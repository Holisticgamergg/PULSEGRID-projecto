/**
 * Leading+trailing throttle: fires immediately on first call, then at most
 * once per limitMs, always delivering the last value received in the window.
 * Satisfies the spec requirement of max 10 events/second per slider.
 */
export function createTrailingThrottle<T extends unknown[]>(
  fn: (...args: T) => void,
  limitMs: number,
): (...args: T) => void {
  let lastFired = 0;
  let timer: ReturnType<typeof setTimeout> | null = null;
  let pending: T | null = null;

  return (...args: T): void => {
    pending = args;
    const now = Date.now();
    const since = now - lastFired;

    if (since >= limitMs) {
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
      }
      lastFired = now;
      pending = null;
      fn(...args);
    } else if (timer === null) {
      timer = setTimeout(() => {
        timer = null;
        lastFired = Date.now();
        if (pending !== null) {
          fn(...pending);
          pending = null;
        }
      }, limitMs - since);
    }
  };
}
