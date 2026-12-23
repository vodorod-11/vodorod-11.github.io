import { useEffect, useState } from 'react';
import { reducedMotion } from '../lib/motion';

/**
 * Eased count-up from 0 to `target` after mount (instant under reduced
 * motion). Starts at 0 so the final number never flashes before the
 * animation, and the effect is restartable, so it also completes under
 * StrictMode's mount → cleanup → mount cycle in development.
 */
export function useCountUp(target: number): number {
  const [value, setValue] = useState(() => (reducedMotion() ? target : 0));

  useEffect(() => {
    if (reducedMotion()) {
      setValue(target);
      return;
    }
    setValue(0);
    let raf = 0;
    const timer = window.setTimeout(() => {
      let start: number | null = null;
      const dur = 1200;
      const tick = (ts: number) => {
        if (start === null) start = ts;
        const p = Math.min(1, (ts - start) / dur);
        setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, 350);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [target]);

  return value;
}
