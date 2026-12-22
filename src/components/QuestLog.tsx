import { roles } from '../data';

interface QuestLogProps {
  /** Ids of quest-log cards currently flashing gold. */
  flashedIds: ReadonlySet<string>;
}

export default function QuestLog({ flashedIds }: QuestLogProps) {
  return (
    <section id="experience" aria-labelledby="exp-h">
      <div className="reveal">
        <div className="eyebrow">Chapter II · The journey so far</div>
        <div className="sec-head">
          <h2 id="exp-h">The quest log</h2>
        </div>
        <p className="sec-sub">
          A seasoned software developer with a deep passion for DevOps: 6+ years
          of CI/CD pipelines, infrastructure automation and tool development,
          with a track record of cross-functional collaboration, system
          optimization and making releases boringly reliable.
        </p>
        <hr className="sec-rule" />
      </div>
      <ol className="timeline">
        {roles.map((role) => (
          <li
            key={role.id}
            id={role.id}
            className={[
              'job',
              'reveal',
              role.current ? 'current' : '',
              flashedIds.has(role.id) ? 'quest-flash' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <span className="node" aria-hidden="true" />
            <div className="job-card">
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
              <ul>
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
