import { useEffect, useRef, useState } from 'react';
import { reducedMotion } from '../lib/motion';

/** Eased count-up to `target` once mounted (instant under reduced motion). */
export function useCountUp(target: number): number {
  const [value, setValue] = useState(target);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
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
        if (!start) start = ts;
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
