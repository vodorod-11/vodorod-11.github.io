import { useEffect } from 'react';
import { reducedMotion } from '../lib/motion';

/** Reveal-on-scroll for `.reveal` elements (visible by default without JS). */
export function useReveal() {
  useEffect(() => {
    // Prerendered pages keep .reveal blocks hidden until the app is live
    // (see ".js:not(.hydrated) .reveal" in base.css).
    document.documentElement.classList.add('hydrated');
    const reveals = document.querySelectorAll('.reveal');
    if (reducedMotion() || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    reveals.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
