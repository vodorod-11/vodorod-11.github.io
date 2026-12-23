import { useEffect, useRef } from 'react';
import { reducedMotion } from '../lib/motion';

/** Subtle gold ember particles — respects prefers-reduced-motion. */
export default function Embers() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (reducedMotion()) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let raf = 0;

    interface Particle {
      x: number;
      y: number;
      r: number;
      vy: number;
      vx: number;
      a: number;
      ph: number;
    }

    const spawn = (anywhere: boolean): Particle => ({
      x: Math.random() * W,
      y: anywhere ? Math.random() * H : H + 6,
      r: 0.8 + Math.random() * 1.9,
      vy: -(0.18 + Math.random() * 0.45),
      vx: (Math.random() - 0.5) * 0.22,
      a: 0.12 + Math.random() * 0.4,
      ph: Math.random() * Math.PI * 2,
    });

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };

    resize();
    const count = Math.min(46, Math.max(18, Math.floor(window.innerWidth / 32)));
    const parts: Particle[] = Array.from({ length: count }, () => spawn(true));

    const frame = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < parts.length; i++) {
        let p = parts[i];
        p.y += p.vy;
        p.x += p.vx + Math.sin(t / 1600 + p.ph) * 0.12;
        if (p.y < -8 || p.x < -8 || p.x > W + 8) parts[i] = p = spawn(false);
        const tw = 0.65 + 0.35 * Math.sin(t / 700 + p.ph);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232,200,122,${(p.a * tw).toFixed(3)})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    window.addEventListener('resize', resize);
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(frame);
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas id="embers" ref={ref} aria-hidden="true" />;
}
