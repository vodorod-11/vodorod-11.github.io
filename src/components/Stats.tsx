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
              CI/CD<em>·</em>K8s<em>·</em>Py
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
