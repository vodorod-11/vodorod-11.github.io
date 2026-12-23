import { links } from '../data';
import { GitHubIcon, LinkedInIcon, MailIcon } from './icons';

export default function Contact() {
  return (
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
  );
}
