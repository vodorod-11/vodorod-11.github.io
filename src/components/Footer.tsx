import { useSyncExternalStore } from 'react';
import { links } from '../data';
import { subscribeNever } from '../hooks/useHydrated';

/** Site footer — rendered outside <main> so it is the page's contentinfo landmark. */
export default function Footer() {
  // The prerendered HTML carries the build year; the browser swaps in the
  // current year after hydration if the calendar has moved on since.
  const year = useSyncExternalStore(
    subscribeNever,
    () => new Date().getFullYear(),
    () => __BUILD_YEAR__,
  );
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
