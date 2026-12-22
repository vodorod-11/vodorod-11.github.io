import { useState } from 'react';
import { skillGroups } from '../data';
import type { SkillGroupId } from '../data';

type Filter = 'all' | SkillGroupId;

const tabs: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All skills' },
  { id: 'programming', label: 'Programming' },
  { id: 'devops', label: 'DevOps Tools' },
  { id: 'systems', label: 'Systems & Automation' },
  { id: 'languages', label: 'Languages' },
];

function GroupIcon({ id }: { id: SkillGroupId }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    'aria-hidden': true,
  };
  switch (id) {
    case 'programming':
      return (
        <svg {...common} strokeLinejoin="round">
          <path d="m8 6-6 6 6 6M16 6l6 6-6 6" />
        </svg>
      );
    case 'devops':
      return (
        <svg {...common}>
          <circle cx="5" cy="6" r="2.5" />
          <circle cx="19" cy="6" r="2.5" />
          <circle cx="12" cy="18" r="2.5" />
          <path d="M7.5 6h9M6.2 8.2 10.4 15.8M17.8 8.2l-4.2 7.6" />
        </svg>
      );
    case 'systems':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="7" rx="2" />
          <rect x="3" y="13" width="18" height="7" rx="2" />
          <path d="M7 7.5h.01M7 16.5h.01" />
        </svg>
      );
    case 'languages':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      );
  }
}

export default function Skills() {
  const [filter, setFilter] = useState<Filter>('all');

  return (
    <section id="skills" aria-labelledby="skills-h">
      <div className="reveal">
        <div className="eyebrow">Chapter III · Toolbox</div>
        <div className="sec-head">
          <h2 id="skills-h">Skills</h2>
        </div>
        <p className="sec-sub">
          Filter by area — drawn from LinkedIn, the CV and the roles above.
        </p>
        <hr className="sec-rule" />
      </div>
      <div className="tabs" role="tablist" aria-label="Filter skills by category">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={filter === tab.id}
            onClick={() => setFilter(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="skill-groups">
        {skillGroups.map((group) => {
          const show = filter === 'all' || filter === group.id;
          return (
            <div
              key={group.id}
              className="skill-group reveal"
              hidden={!show}
            >
              <h3>
                <span className="ico" aria-hidden="true">
                  <GroupIcon id={group.id} />
                </span>
                {group.title}
              </h3>
              <div className="tags">
                {group.skills.map((skill) => (
                  <span className="tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <p className="skill-note">
        {'// interests: DevOps automation · software development · CI/CD optimization · cloud platforms · Python programming'}
      </p>
    </section>
  );
}
