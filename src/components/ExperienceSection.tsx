import { useState } from 'react';
import { PERSONAL_DATA } from '../data/personalData';
import ExperienceRow from './experience/ExperienceRow';
import SectionHead from './ui/SectionHead';
import Tabs from './ui/Tabs';

type Tab = 'work' | 'org';

const TAB_ITEMS = [
  { id: 'work' as const, label: `Professional (${PERSONAL_DATA.workExperiences.length})` },
  { id: 'org' as const, label: `Leadership & Organizations (${PERSONAL_DATA.organizationalExperiences.length})` },
];

export default function ExperienceSection() {
  const [tab, setTab] = useState<Tab>('work');

  return (
    <section id="experience" className="container section" aria-labelledby="experience-title">
      <SectionHead id="experience-title" title="Experience">
        <Tabs label="Experience type" items={TAB_ITEMS} value={tab} onChange={setTab} panelIdPrefix="experience" />
      </SectionHead>

      <div id="experience-panel" role="tabpanel" aria-labelledby={`experience-tab-${tab}`}>
      <ul className="rows">
        {tab === 'work'
          ? PERSONAL_DATA.workExperiences.map((exp) => (
              <ExperienceRow
                key={exp.company + exp.period}
                current={exp.isCurrent}
                period={exp.period}
                role={exp.role}
                badge={exp.isCurrent ? 'Current' : exp.badge === exp.role ? undefined : exp.badge}
                org={`${exp.company} · ${exp.department}`}
                meta={`${exp.type} · ${exp.location}`}
                description={exp.description}
                bullets={exp.bullets}
                tags={exp.tags}
              />
            ))
          : PERSONAL_DATA.organizationalExperiences.map((org, i) => (
              <ExperienceRow
                key={org.organization + org.period}
                current={i === 0 && /present/i.test(org.period)}
                period={org.period}
                role={org.role}
                org={org.organization}
                meta={`${org.institution} · ${org.location}`}
                description={org.description}
                bullets={org.bullets}
                tags={org.tags}
              />
            ))}
      </ul>
      </div>
    </section>
  );
}
