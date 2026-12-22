import { links } from '../data';
import { GitHubIcon, LinkedInIcon, MailIcon } from './icons';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <>
      <div className="contact reveal" id="contact">
        <div className="eyebrow">Next release: your team?</div>
        <h2>
          Let’s automate
          <br />
          something great.
        </h2>
        <p>
          Based in the Sofia Metropolitan Area, Bulgaria. The fastest way to
          reach me is email — or connect on LinkedIn and see the code on GitHub.
        </p>
        <div className="ctas">
          <a className="btn primary" href={`mailto:${links.email}`}>
            <MailIcon />
            {links.email}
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
        </div>
      </div>

      <footer>
        <span>
          © {year} Nenko Ivanov · Sofia Metropolitan Area, Bulgaria
        </span>
        <span>
          <a href={`mailto:${links.email}`}>Email</a> ·{' '}
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>{' '}
          ·{' '}
          <a href={links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>{' '}
          · <a href={links.portfolio}>vodorod-11.github.io</a>
        </span>
      </footer>
    </>
  );
}
