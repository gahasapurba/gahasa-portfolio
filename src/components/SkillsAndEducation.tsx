import { PERSONAL_DATA } from '../data/personalData';
import ExperienceRow from './experience/ExperienceRow';
import SectionHead from './ui/SectionHead';

const SKILL_GROUPS = [
  { title: 'Backend', note: 'Java · Spring Boot', skills: PERSONAL_DATA.skills.backend },
  { title: 'Frontend', note: 'React · TypeScript', skills: PERSONAL_DATA.skills.frontend },
  { title: 'Domain & delivery', note: 'Banking · Security · CI/CD', skills: PERSONAL_DATA.skills.architecture },
];

export default function SkillsAndEducation() {
  return (
    <section id="skills" className="container section" aria-labelledby="skills-title">
      <SectionHead id="skills-title" title="Skills" />
      <ul className="skill-groups">
        {SKILL_GROUPS.map((g) => (
          <li key={g.title} className="skill-group">
            <h3>
              {g.title}
              <span>{g.note}</span>
            </h3>
            <ul className="chips">
              {g.skills.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <div className="subhead">
        <SectionHead id="education-title" title="Education" />
      </div>
      <ul className="rows" aria-labelledby="education-title">
        {PERSONAL_DATA.education.map((edu) => (
          <ExperienceRow
            key={edu.institution}
            period={edu.period}
            role={edu.institution}
            badge={edu.honor}
            org={edu.degree}
            meta={edu.location}
            description={edu.award ? `${edu.award}. ${edu.details}` : edu.details}
            bullets={[]}
            tags={[]}
          />
        ))}
      </ul>

      {PERSONAL_DATA.recommendations.length > 0 && (
        <>
          <div className="subhead">
            <SectionHead id="recommendation-title" title="Recommendation" />
          </div>
          {PERSONAL_DATA.recommendations.map((rec) => (
            <figure key={rec.author} className="quote">
              <blockquote>“{rec.text}”</blockquote>
              <figcaption>
                <strong>{rec.author}</strong>
                {rec.role}, {rec.company} · {rec.relation} · LinkedIn recommendation, {rec.date} ·{' '}
                <a href={PERSONAL_DATA.linkedin} target="_blank" rel="noreferrer">
                  View on LinkedIn
                </a>
              </figcaption>
            </figure>
          ))}
        </>
      )}
    </section>
  );
}
