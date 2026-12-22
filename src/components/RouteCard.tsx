import { routeStops } from '../data';

interface RouteCardProps {
  /** Scroll to the quest-log card(s) for a stop and flash them gold. */
  onSelectStop: (targets: string[]) => void;
}

export default function RouteCard({ onSelectStop }: RouteCardProps) {
  return (
    <aside className="route-card" aria-label="Career route summary">
      <div className="rc-head">
        <span className="rc-title">The route so far</span>
        <span className="rc-coords">42.70° N, 23.32° E</span>
      </div>
      <ol className="route">
        {routeStops.map((stop) => (
          <li key={stop.where} className={stop.current ? 'here' : undefined}>
            <button
              type="button"
              className="route-stop"
              aria-label={stop.ariaLabel}
              onClick={() => onSelectStop(stop.targets)}
            >
              <span className="stop" aria-hidden="true" />
              <span className="r-when">{stop.when}</span>
              <span className="r-where">{stop.where}</span>
              <span className="r-what">{stop.what}</span>
            </button>
          </li>
        ))}
      </ol>
      <p className="rc-hint">
        <b>◆</b> Select a stop to jump to its quest-log entry
      </p>
      <div className="rc-foot">
        <span>
          <b>Current quest</b> Disney Speedstorm
        </span>
        <span>
          <b>Party</b> Platform &amp; release engineering
        </span>
      </div>
    </aside>
  );
}
