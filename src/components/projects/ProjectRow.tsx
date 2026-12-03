import { ArrowUpRight, Lock } from 'lucide-react';
import type { Project } from '../../types';

function placeholderLabel(p: Project): string {
  if (p.links.internal) return 'Bank Mandiri internal system';
  if (!p.links.demo && !p.links.github) return 'Private project';
  return p.category;
}

export default function ProjectRow({ project: p }: { project: Project }) {
  const href = p.links.internal ? null : (p.links.demo ?? p.links.github);

  return (
    <li className="project">
      {p.image ? (
        <img
          className="project-media"
          src={p.image}
          alt={`Screenshot of ${p.title}`}
          width={460}
          height={288}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="project-media project-placeholder" aria-hidden="true">
          {placeholderLabel(p)}
        </div>
      )}
      <div>
        <div className="project-cat">{p.category}</div>
        <h3>{p.title}</h3>
        <div className="project-sub">{p.subtitle}</div>
        <p>{p.description}</p>
        <ul className="project-points">
          {p.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        {p.caseStudy && (
          <details className="case-study">
            <summary>
              Case study<span className="sr-only">: {p.title}</span>
            </summary>
            <div className="case-study-body">
              <h4>Problem</h4>
              <p>{p.caseStudy.problem}</p>
              <h4>Approach</h4>
              <ul className="project-points">
                {p.caseStudy.approach.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
              <h4>Outcome</h4>
              <ul className="project-points">
                {p.caseStudy.outcome.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
          </details>
        )}
        <div className="project-foot">
          <span>{p.tech.join(' · ')}</span>
          {href ? (
            <a className="project-link" href={href} target="_blank" rel="noreferrer">
              {p.links.demo ? 'Live demo' : 'Repository'}
              <ArrowUpRight size={15} aria-hidden="true" />
              <span className="sr-only"> ({p.title}, opens in a new tab)</span>
            </a>
          ) : (
            <span className="project-private">
              <Lock size={13} aria-hidden="true" />
              {p.links.internal ? 'Enterprise Internal' : 'Private Repository'}
            </span>
          )}
        </div>
      </div>
    </li>
  );
}
