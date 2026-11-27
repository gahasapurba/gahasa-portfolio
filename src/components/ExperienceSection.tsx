import { useState } from 'react';
import { PERSONAL_DATA } from '../data/personalData';
import { Briefcase, Users } from 'lucide-react';
import TimelineCard from './experience/TimelineCard';
import TabButton from './experience/TabButton';

type Tab = 'work' | 'org';

export default function ExperienceSection() {
  const [activeTab, setActiveTab] = useState<Tab>('work');

  return (
    <section id="experience" style={{ borderTop: '1px solid var(--border-subtle)' }}>
      <div className="container">
        <div className="section-tag">Trajectory & Leadership</div>
        <h2 className="section-title">Experiences & Milestones</h2>
        <p className="section-desc">
          From fintech engineering internships and core mobile banking development to wholesale banking architecture and campus democratic leadership.
        </p>

        {/* Tab Switcher */}
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2.5rem' }}>
          <TabButton active={activeTab === 'work'} onClick={() => setActiveTab('work')} gradient={['#f59e0b', '#d97706']}>
            <Briefcase size={16} />
            <span>Professional Work ({PERSONAL_DATA.workExperiences.length})</span>
          </TabButton>

          <TabButton active={activeTab === 'org'} onClick={() => setActiveTab('org')} gradient={['#38bdf8', '#0284c7']}>
            <Users size={16} />
            <span>Organizational & Leadership ({PERSONAL_DATA.organizationalExperiences.length})</span>
          </TabButton>
        </div>

        {/* Work Experiences Tab */}
        {activeTab === 'work' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {PERSONAL_DATA.workExperiences.map((exp, idx) => (
              <TimelineCard
                key={idx}
                role={exp.role}
                badge={exp.badge}
                tone={exp.isCurrent ? 'gold' : 'cyan'}
                bulletTone="gold"
                primaryOrg={exp.company}
                secondaryOrg={exp.department}
                period={exp.period}
                location={exp.location}
                description={exp.description}
                bullets={exp.bullets}
                tags={exp.tags}
              />
            ))}
          </div>
        )}

        {/* Organizational Experiences Tab */}
        {activeTab === 'org' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {PERSONAL_DATA.organizationalExperiences.map((org, idx) => (
              <TimelineCard
                key={idx}
                role={org.role}
                badge={org.badge}
                tone="cyan"
                bulletTone="cyan"
                primaryOrg={org.organization}
                secondaryOrg={org.institution}
                period={org.period}
                location={org.location}
                description={org.description}
                bullets={org.bullets}
                tags={org.tags}
              />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
