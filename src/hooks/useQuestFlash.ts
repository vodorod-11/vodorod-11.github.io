import { useCallback, useEffect, useRef, useState } from 'react';
import { roles } from '../data/roles';
import { reducedMotion } from '../lib/motion';

/**
 * Quest-log navigation state: which role cards are expanded, which are
 * flashing gold, and route-stop / mini-nav selection (auto-expand the
 * target card(s), smooth-scroll to them, flash as the scroll lands).
 * A deep link straight to a quest-log entry (#job-…) starts expanded
 * and flashes too. The current role starts expanded; the rest start
 * collapsed so the chapter is scannable.
 */
export function useQuestFlash() {
  const [flashedIds, setFlashedIds] = useState<ReadonlySet<string>>(new Set());
  const [expandedIds, setExpandedIds] = useState<ReadonlySet<string>>(() => {
    const initial = new Set(
      roles.filter((role) => role.current).map((role) => role.id),
    );
    if (
      typeof window !== 'undefined' &&
      window.location.hash.startsWith('#job-')
    ) {
      initial.add(window.location.hash.slice(1));
    } 
    return initial;
  });
  const flashTimer = useRef<number | undefined>(undefined);
  const scrollTimer = useRef<number | undefined>(undefined);

  const expandJobs = useCallback((ids: string[]) => {
    setExpandedIds((cur) => {
      if (ids.every((id) => cur.has(id))) return cur;
      const next = new Set(cur);
      ids.forEach((id) => next.add(id));
      return next;
    });
  }, []);

  const toggleJob = useCallback((id: string) => {
    setExpandedIds((cur) => {
      const next = new Set(cur);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const setAllExpanded = useCallback((expand: boolean) => {
    setExpandedIds(
      expand ? new Set(roles.map((role) => role.id)) : new Set(),
    );
  }, []);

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

  const selectStop = useCallback(
    (ids: string[]) => {
      // Expand targets first so the scroll lands on the final layout.
      expandJobs(ids);
      requestAnimationFrame(() => {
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
      });
    },
    [expandJobs, flashJobs],
  );

  // Deep link straight to a quest-log entry flashes it too
  // (it already starts expanded via the state initializer).
  useEffect(() => {
    if (window.location.hash.startsWith('#job-')) {
      flashJobs([window.location.hash.slice(1)]);
    } 
  }, [flashJobs]);

  return {
    flashedIds,
    expandedIds,
    toggleJob,
    setAllExpanded,
    selectStop,
  };
} 
