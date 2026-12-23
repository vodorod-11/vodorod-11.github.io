import { sideProjects } from '../data';
import { GitHubIcon } from './icons';

/** Personal projects with public code, listed under the featured projects. */
export default function SideQuests() {
  return (
    <>
      {sideProjects.map((project) => (
        <article className="side-quest reveal" key={project.id}>
          <div className="side-quest-body">
            <div className="p-kicker">{project.kicker}</div>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <div className="tags">
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <a
            className="btn"
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
          >
            <GitHubIcon />
            View on GitHub
          </a>
        </article>
      ))}
    </>
  );
}
