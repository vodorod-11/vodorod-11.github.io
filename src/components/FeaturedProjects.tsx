import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import type { MouseEvent } from 'react';
import { projects } from '../data';
import type { Project } from '../data';
import { ChevronIcon } from './icons';
import SideQuests from './SideQuests';

function MigrationArt() {
  return (
    <figure className="proj-art">
      <svg
        viewBox="0 0 520 150"
        role="img"
        aria-label="Diagram of the migration route: GitLab CI/CD pipelines moving from OKD to a new Kubernetes environment"
      >
        <path
          d="M70 78 H450"
          stroke="rgba(232,200,122,.7)"
          strokeWidth="2"
          strokeDasharray="2 9"
          strokeLinecap="round"
          fill="none"
        />
        <g
          fontFamily="IBM Plex Mono, monospace"
          fontSize="13"
          fill="#cdb88f"
          textAnchor="middle"
        >
          <text x="70" y="132">
            GitLab CI/CD
          </text>
          <text x="260" y="132">
            OKD pipelines
          </text>
          <text x="450" y="132">
            Kubernetes
          </text>
        </g>
        <g transform="rotate(45 70 78)">
          <rect x="56" y="64" width="28" height="28" rx="4" fill="#1c1409" stroke="#d4a94e" strokeWidth="2.5" />
        </g>
        <circle cx="70" cy="78" r="4.5" fill="#d4a94e" />
        <g transform="rotate(45 260 78)">
          <rect x="246" y="64" width="28" height="28" rx="4" fill="#1c1409" stroke="#d4a94e" strokeWidth="2.5" />
        </g>
        <circle cx="260" cy="78" r="4.5" fill="#d4a94e" />
        <g transform="rotate(45 450 78)">
          <rect x="434" y="62" width="32" height="32" rx="4" fill="#d4a94e" stroke="#e8c87a" strokeWidth="2.5" />
        </g>
        <circle cx="450" cy="78" r="5" fill="#1c1206" />
        <path
          d="M436 78 h-14 m0 0 7-6 m-7 6 7 6"
          stroke="#e8c87a"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(14 0)"
        />
        <g
          fontFamily="Cinzel, Georgia, serif"
          fontSize="12"
          letterSpacing="3"
          fill="#a68c5f"
          textAnchor="middle"
        >
          <text x="260" y="30">
            THE MIGRATION ROUTE
          </text>
        </g>
      </svg>
      <figcaption>
        No screenshot for this one — the route from OKD to Kubernetes, charted
        instead.
      </figcaption>
    </figure>
  );
}

/** True from the first print request on, so a printout gets every screenshot. */
function usePrintRequested(): boolean {
  const [requested, setRequested] = useState(false);

  useEffect(() => {
    // Synchronous, so the images are in the DOM before the print snapshot.
    const onBeforePrint = () => flushSync(() => setRequested(true));
    window.addEventListener('beforeprint', onBeforePrint);
    return () => window.removeEventListener('beforeprint', onBeforePrint);
  }, []);

  return requested;
}

function ProjectCard({
  project,
  open,
  forceMedia,
  onToggle,
}: {
  project: Project;
  open: boolean;
  /** Mount the screenshots even if the card was never opened (print). */
  forceMedia: boolean;
  onToggle: () => void;
}) {
  const moreId = `${project.id}-more`;

  // Screenshots are mounted the first time the briefing opens and then kept,
  // so collapsed cards do not download images nobody has asked to see.
  const [mediaMounted, setMediaMounted] = useState(open || forceMedia);
  if ((open || forceMedia) && !mediaMounted) setMediaMounted(true);
  const figures = mediaMounted ? project.figures : undefined;

  const handleCardClick = (ev: MouseEvent<HTMLElement>) => {
    if ((ev.target as HTMLElement).closest('.proj-toggle, a')) return;
    if (window.getSelection && String(window.getSelection())) return;
    onToggle();
  };

  return (
    <article
      className={`proj reveal ${open ? 'open' : 'collapsed'}`}
      onClick={handleCardClick}
    >
      <div className="p-kicker">{project.kicker}</div>
      <h3>{project.title}</h3>
      <div className="p-org">{project.org}</div>
      <p>{project.summary}</p>
      <div className="tags">
        {project.tags.map((tag) => (
          <span className="tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>
      <div className="proj-more" id={moreId}>
        <div className="proj-more-inner">
          {project.migrationArt && <MigrationArt />}
          {figures && figures.length === 1 && (
            <figure className="proj-fig">
              <img
                src={figures[0].src}
                width={1280}
                height={720}
                decoding="async"
                alt={figures[0].alt}
              />
              <figcaption>{figures[0].caption}</figcaption>
            </figure>
          )}
          {figures && figures.length > 1 && (
            <div className="proj-figs">
              {figures.map((fig) => (
                <figure className="proj-fig" key={fig.src}>
                  <img
                    src={fig.src}
                    width={1280}
                    height={720}
                    decoding="async"
                    alt={fig.alt}
                  />
                  <figcaption>{fig.caption}</figcaption>
                </figure>
              ))}
            </div>
          )}
          <dl className="p-rows">
            {project.rows.map((row) => (
              <div className="p-row" key={row.label}>
                <dt>{row.label}</dt>
                <dd>
                  {row.segments.map((seg, i) =>
                    seg.bold ? (
                      <b key={i}>{seg.text}</b>
                    ) : (
                      <span key={i}>{seg.text}</span>
                    ),
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <button
        type="button"
        className="proj-toggle"
        aria-expanded={open}
        aria-controls={moreId}
        onClick={onToggle}
      >
        <span className="toggle-label">
          {open ? 'Close quest briefing' : 'Open quest briefing'}
        </span>
        <span className="chev" aria-hidden="true">
          <ChevronIcon />
        </span>
      </button>
    </article>
  );
}

export default function FeaturedProjects() {
  const [openId, setOpenId] = useState<string | null>(null);
  const printRequested = usePrintRequested();

  return (
    <section id="projects" aria-labelledby="projects-h">
      <div className="reveal">
        <div className="eyebrow">Chapter I · Selected work</div>
        <div className="sec-head">
          <h2 id="projects-h">Featured projects</h2>
        </div>
        <p className="sec-sub">
          Release engineering, platform engineering, tools development and cloud
          migration — the work behind the titles. Select a card to open the full
          quest briefing.
        </p>
        <hr className="sec-rule" />
      </div>
      <div className="proj-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            open={openId === project.id}
            forceMedia={printRequested}
            onToggle={() =>
              setOpenId((cur) => (cur === project.id ? null : project.id))
            }
          />
        ))}
      </div>
      <SideQuests />
    </section>
  );
}
