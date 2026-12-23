import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { roles } from '../data';
import type { Role } from '../data';
import { useHydrated } from '../hooks/useHydrated';
import { reducedMotion } from '../lib/motion';
import { ChevronIcon } from './icons';

interface QuestLogProps {
  /** Ids of quest-log cards currently flashing gold. */
  flashedIds: ReadonlySet<string>;
  /** Ids of quest-log cards currently expanded. */
  expandedIds: ReadonlySet<string>;
  onToggleJob: (id: string) => void;
  onSetAllExpanded: (expand: boolean) => void;
  /** Expand + scroll to + flash a card (mini-nav jump). */
  onJumpToJob: (ids: string[]) => void;
}

function JobCard({
  role,
  open,
  lit,
  flashed,
  onToggle,
}: {
  role: Role;
  open: boolean;
  lit: boolean;
  flashed: boolean;
  onToggle: () => void;
}) {
  const moreId = `${role.id}-details`;

  const handleHeadClick = (ev: MouseEvent<HTMLElement>) => {
    if ((ev.target as HTMLElement).closest('.job-toggle, a')) return;
    if (window.getSelection && String(window.getSelection())) return;
    onToggle();
  };

  return (
    <li
      id={role.id}
      className={[
        'job',
        'reveal',
        role.current ? 'current' : '',
        open ? 'open' : 'collapsed',
        lit || open ? 'lit' : '',
        flashed ? 'quest-flash' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className="node" aria-hidden="true" />
      <div className="job-card">
        <div className="job-head" onClick={handleHeadClick}>
          <div className="job-top">
            <h3>{role.title}</h3>
            {role.current && <span className="now-badge">Current</span>}
            <span className="when">{role.when}</span>
          </div>
          <div className="org">{role.org}</div>
          {role.project && (
            <div className="project">
              Project: <b>{role.project}</b>
            </div>
          )}
          <p className="job-summary">{role.summary}</p>
        </div>
        <div className="job-more" id={moreId}>
          <div className="job-more-inner">
            <ul>
              {role.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        </div>
        <button
          type="button"
          className="job-toggle"
          aria-expanded={open}
          aria-controls={moreId}
          aria-label={`${open ? 'Hide' : 'Show'} details for ${role.title} at ${role.org}`}
          onClick={onToggle}
        >
          <span className="toggle-label">
            {open ? 'Hide quest details' : 'Open quest details'}
          </span>
          <span className="chev" aria-hidden="true">
            <ChevronIcon />
          </span>
        </button>
      </div>
    </li>
  );
}

export default function QuestLog({
  flashedIds,
  expandedIds,
  onToggleJob,
  onSetAllExpanded,
  onJumpToJob,
}: QuestLogProps) {
  const timelineRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const [litIds, setLitIds] = useState<ReadonlySet<string>>(new Set());
  const [activeId, setActiveId] = useState<string | null>(null);
  const allExpanded = expandedIds.size === roles.length;
  // Without motion there is no scroll-driven lighting: every marker is lit.
  const allLit = useHydrated() && reducedMotion();

  // Scroll-linked timeline: gold fill grows down the dashed route,
  // diamond markers light up as their card is reached (and stay lit),
  // and the mini-nav tracks the card currently in view.
  useEffect(() => {
    const timeline = timelineRef.current;
    const fill = fillRef.current;
    if (!timeline || !fill) return;

    if (reducedMotion()) {
      fill.style.transform = 'scaleY(1)';
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = timeline.getBoundingClientRect();
      const vh = window.innerHeight;
      // Fill reaches the viewport's reading line (~55% down).
      const progress = Math.min(
        1,
        Math.max(0, (vh * 0.55 - rect.top) / Math.max(1, rect.height)),
      );
      fill.style.transform = `scaleY(${progress})`;

      const jobs = timeline.querySelectorAll<HTMLElement>('.job');
      const newlyLit: string[] = [];
      let active: string | null = null;
      jobs.forEach((job) => {
        const top = job.getBoundingClientRect().top;
        if (top < vh * 0.65) newlyLit.push(job.id);
        if (top <= vh * 0.55) active = job.id;
      });
      if (newlyLit.length) {
        setLitIds((cur) => {
          if (newlyLit.every((id) => cur.has(id))) return cur;
          const next = new Set(cur);
          newlyLit.forEach((id) => next.add(id));
          return next;
        });
      }
      setActiveId((cur) => (cur === active ? cur : active));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [expandedIds]);

  return (
    <section id="experience" aria-labelledby="exp-h">
      <div className="reveal">
        <div className="eyebrow">Chapter II · The journey so far</div>
        <div className="sec-head">
          <h2 id="exp-h">The quest log</h2>
          <button
            type="button"
            className="quest-expand-all"
            onClick={() => onSetAllExpanded(!allExpanded)}
            aria-expanded={allExpanded}
          >
            {allExpanded ? 'Collapse all' : 'Expand all'}
          </button>
        </div>
        <p className="sec-sub">
          {roles.length} roles since 2018, newest first — enterprise IT support,
          three roles at Ubisoft Sofia, banking and now Gameloft, all in
          service of making releases boringly reliable. Open a quest to read
          its details.
        </p>
        <hr className="sec-rule" />
      </div>
      <div className="quest-layout">
        <div className="timeline-wrap">
          <ol className="timeline" ref={timelineRef}>
            {roles.map((role) => (
              <JobCard
                key={role.id}
                role={role}
                open={expandedIds.has(role.id)}
                lit={allLit || litIds.has(role.id)}
                flashed={flashedIds.has(role.id)}
                onToggle={() => onToggleJob(role.id)}
              />
            ))}
          </ol>
          <span className="timeline-fill" ref={fillRef} aria-hidden="true" />
        </div>
        <nav className="quest-nav" aria-label="Quest log stops">
          <div className="quest-nav-title">Stops</div>
          <ol>
            {roles.map((role) => (
              <li key={role.id}>
                <button
                  type="button"
                  className={[
                    'quest-nav-stop',
                    activeId === role.id ? 'active' : '',
                    allLit || litIds.has(role.id) || expandedIds.has(role.id)
                      ? 'lit'
                      : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  aria-current={activeId === role.id ? 'true' : undefined}
                  aria-label={`Jump to ${role.title} at ${role.org}, ${role.when}`}
                  onClick={() => onJumpToJob([role.id])}
                >
                  <span className="quest-nav-diamond" aria-hidden="true" />
                  {role.navLabel}
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
