import { certifications, education, interests, languages } from '../data';
import type { EducationItem } from '../data';

function EduCard({ title, items }: { title: string; items: EducationItem[] }) {
  return (
    <div className="card reveal">
      <h3>{title}</h3>
      {items.map((item) => (
        <div className="edu-item" key={item.title}>
          <div className="e-title">{item.title}</div>
          <div className="e-sub">{item.sub}</div>
          {item.when && <div className="e-when">{item.when}</div>}
        </div>
      ))}
    </div>
  );
}

export default function Background() {
  return (
    <section id="education" aria-labelledby="edu-h">
      <div className="reveal">
        <div className="eyebrow">Chapter IV · Background</div>
        <div className="sec-head">
          <h2 id="edu-h">Education, certifications &amp; languages</h2>
        </div>
        <hr className="sec-rule" />
      </div>
      <div className="edu-grid">
        <div>
          <EduCard title="Education" items={education} />
          <div style={{ marginTop: 16 }}>
            <EduCard title="Certifications" items={certifications} />
          </div>
        </div>
        <div>
          <div className="card reveal">
            <h3>Languages</h3>
            {languages.map((lang) => (
              <div className="lang" key={lang.name}>
                <div className="lang-top">
                  <b>{lang.name}</b>
                  <span>{lang.level}</span>
                </div>
                <div
                  className="lang-bar"
                  role="img"
                  aria-label={lang.ariaLabel}
                >
                  <i style={{ width: `${lang.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="card reveal" style={{ marginTop: 16 }}>
            <h3>Interests</h3>
            <div className="interests">
              {interests.map((interest) => (
                <span className="tag" key={interest}>
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
