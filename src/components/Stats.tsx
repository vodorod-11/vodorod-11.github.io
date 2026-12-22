import { useEffect, useRef, useState } from 'react';
import { stats } from '../data';

function Counter({ target }: { target: number }) {
  const [value, setValue] = useState(target);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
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

  return <span>{value}</span>;
}

export default function Stats() {
  return (
    <div className="stats reveal">
      {stats.map((stat) => (
        <div className="stat" key={stat.label}>
          {stat.display ? (
            <div
              className="num"
              style={{ fontSize: 'clamp(24px,3vw,34px)', paddingTop: 8 }}
            >
              CI/CD<em>·</em>K8s<em>·</em>Py
            </div>
          ) : (
            <div className="num">
              <Counter target={stat.count ?? 0} />
              {stat.suffix && <em>{stat.suffix}</em>}
            </div>
          )}
          <div className="lab">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
