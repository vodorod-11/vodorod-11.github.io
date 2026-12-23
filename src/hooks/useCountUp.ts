import { useEffect, useState } from 'react';
import { reducedMotion } from '../lib/motion';
import { useHydrated } from './useHydrated';

/**
 * Eased count-up from 0 to `target` once the app is running in the browser.
 * The prerendered HTML (and reduced-motion users) get the final number, so
 * the page reads correctly without JavaScript.
 */
export function useCountUp(target: number): number {
  const hydrated = useHydrated();
  const animate = hydrated && !reducedMotion();
  /** Eased progress, 0 → 1. */
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!animate) return;
    let raf = 0;
    const timer = window.setTimeout(() => {
      let start: number | null = null;
      const dur = 1200;
      const tick = (ts: number) => {
        if (start === null) start = ts;
        const p = Math.min(1, (ts - start) / dur);
        setProgress(1 - Math.pow(1 - p, 3));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, 350);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [animate]);

  return animate ? Math.round(target * progress) : target;
}
