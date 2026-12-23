import { Fragment } from 'react';
import { stats } from '../data';
import { useCountUp } from '../hooks/useCountUp';

function Counter({ target }: { target: number }) {
  const value = useCountUp(target);
  return <span>{value}</span>;
}

export default function Stats() {
  return (
    <div className="stats reveal">
      {stats.map((stat) => (
        <div className="stat" key={stat.label}>
          {stat.display ? (
            <div
              className="num"
              style={{ fontSize: 'clamp(24px,3vw,34px)', paddingTop: 8 }}
            >
              {/* "A·B·C" from the data, with the separators in the accent colour. */}
              {stat.display.split('·').map((part, i) => (
                <Fragment key={part}>
                  {i > 0 && <em>·</em>}
                  {part}
                </Fragment>
              ))}
            </div>
          ) : (
            <div className="num">
              <Counter target={stat.count ?? 0} />
              {stat.suffix && <em>{stat.suffix}</em>}
            </div>
          )}
          <div className="lab">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
