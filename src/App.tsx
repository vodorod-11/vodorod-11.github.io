import { useCallback, useEffect, useRef, useState } from 'react';
import Background from './components/Background';
import Embers from './components/Embers';
import FeaturedProjects from './components/FeaturedProjects';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Nav from './components/Nav';
import QuestLog from './components/QuestLog';
import Skills from './components/Skills';

const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function App() {
  const [flashedIds, setFlashedIds] = useState<ReadonlySet<string>>(new Set());
  const flashTimer = useRef<number | undefined>(undefined);
  const scrollTimer = useRef<number | undefined>(undefined);

  const flashJobs = useCallback((ids: string[]) => {
    // Force the reveal state on so flashed cards are never mid-animation.
    ids.forEach((id) => document.getElementById(id)?.classList.add('in'));
    // Clear first so repeat clicks restart the CSS animation.
    setFlashedIds(new Set());
    requestAnimationFrame(() => {
      setFlashedIds(new Set(ids));
      window.clearTimeout(flashTimer.current);
      flashTimer.current = window.setTimeout(() => {
        setFlashedIds(new Set());
      }, 3200);
    });
  }, []);

  const handleSelectStop = useCallback(
    (ids: string[]) => {
      const first = document.getElementById(ids[0]);
      if (!first) return;
      first.scrollIntoView({
        behavior: reducedMotion() ? 'auto' : 'smooth',
        block: ids.length > 1 ? 'start' : 'center',
      });
      // Flash as the scroll lands, not while still travelling.
      window.clearTimeout(scrollTimer.current);
      scrollTimer.current = window.setTimeout(
        () => flashJobs(ids),
        reducedMotion() ? 0 : 550,
      );
      if (window.history?.replaceState) {
        window.history.replaceState(null, '', `#${ids[0]}`);
      }
    },
    [flashJobs],
  );

  // Deep link straight to a quest-log entry flashes it too.
  useEffect(() => {
    if (window.location.hash.startsWith('#job-')) {
      flashJobs([window.location.hash.slice(1)]);
    }
  }, [flashJobs]);

  // Reveal on scroll (content is visible by default without JS).
  useEffect(() => {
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

  return (
    <>
      <div className="ambient" aria-hidden="true" />
      <Embers />
      <Nav />
      <main className="wrap" id="top">
        <Hero onSelectStop={handleSelectStop} />
        <FeaturedProjects />
        <QuestLog flashedIds={flashedIds} />
        <Skills />
        <Background />
        <Footer />
      </main>
    </>
  );
}
