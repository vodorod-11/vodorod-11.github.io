import { links } from '../data';

/** Site footer — rendered outside <main> so it is the page's contentinfo landmark. */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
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
  );
}
