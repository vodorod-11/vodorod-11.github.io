import { links } from '../data';
import RouteCard from './RouteCard';
import Stats from './Stats';
import { ArrowDownIcon, GitHubIcon, LinkedInIcon, MailIcon } from './icons';

interface HeroProps {
  onSelectStop: (targets: string[]) => void;
}

export default function Hero({ onSelectStop }: HeroProps) {
  return (
    <div className="hero">
      <svg className="hero-contours" viewBox="0 0 720 520" fill="none" aria-hidden="true">
        <g stroke="rgba(212,169,78,.35)" strokeWidth="1">
          <path d="M-40 470 C140 400 210 300 360 300 C520 300 560 180 760 130" />
          <path d="M-40 510 C160 440 230 340 370 340 C530 340 580 220 760 175" />
          <path d="M-40 430 C130 365 200 262 355 262 C515 262 545 145 760 92" />
          <path d="M-40 390 C120 330 190 228 350 226 C510 224 535 112 760 55" />
          <path d="M60 520 C200 470 270 400 400 395 C540 390 610 300 760 265" />
        </g>
        <path
          d="M40 452 C200 392 300 300 430 268 C560 236 640 170 712 96"
          stroke="rgba(232,200,122,.75)"
          strokeWidth="2"
          strokeDasharray="2 9"
          strokeLinecap="round"
        />
        <g fill="#e8c87a">
          <circle cx="40" cy="452" r="4" />
          <circle cx="300" cy="302" r="4" />
          <circle cx="520" cy="238" r="4" />
          <circle cx="712" cy="96" r="5" />
        </g>
      </svg>

      <div className="hero-grid">
        <div>
          <div className="eyebrow">Sofia Metropolitan Area, Bulgaria</div>
          <h1>
            Nenko
            <br />
            <span className="grad">Ivanov</span>
          </h1>
          <p className="role">
            Senior Platform Engineer <span>· Gameloft Sofia</span>
          </p>
          <p className="pitch">
            A seasoned software developer with a deep passion for DevOps. I ship
            AAA games and automate the pipelines behind them — 7+ years of CI/CD,
            infrastructure automation and tool development, from Assassin’s Creed
            to Disney Speedstorm and a bank’s Kubernetes migration.
          </p>
          <div className="ctas">
            <a className="btn primary" href={`mailto:${links.email}`}>
              <MailIcon />
              Email me
            </a>
            <a
              className="btn"
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon />
              LinkedIn
            </a>
            <a
              className="btn"
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon />
              GitHub
            </a>
            <a className="btn" href="#experience">
              <ArrowDownIcon />
              Experience
            </a>
          </div>
          <div className="hero-meta">
            <span>
              <b>Now</b> Gameloft Sofia
            </span>
            <span>
              <b>Focus</b> CI/CD · Kubernetes · Python
            </span>
            <span>
              <b>BG</b> native · <b>EN</b> C1
            </span>
          </div>
        </div>

        <RouteCard onSelectStop={onSelectStop} />
      </div>

      <Stats />
    </div>
  );
}
