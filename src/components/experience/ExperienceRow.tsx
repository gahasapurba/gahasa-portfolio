interface ExperienceRowProps {
  period: string;
  role: string;
  badge?: string;
  org: string;
  meta: string;
  description: string;
  bullets: string[];
  tags: string[];
  current?: boolean;
}

export default function ExperienceRow({ period, role, badge, org, meta, description, bullets, tags, current = false }: ExperienceRowProps) {
  return (
    <li className={`row${current ? ' is-current' : ''}`}>
      <div className="row-when">{period}</div>
      <div>
        <h3>
          {role}
          {badge && <span className="row-badge">{badge}</span>}
        </h3>
        <div className="row-org">{org}</div>
        <div className="row-meta">{meta}</div>
        <p>{description}</p>
        {bullets.length > 0 && (
          <ul className="row-bullets">
            {bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
        {tags.length > 0 && (
          <ul className="tags" aria-label="Skills">
            {tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}
