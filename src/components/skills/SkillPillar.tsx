import type { ReactNode } from 'react';

interface SkillPillarProps {
  icon: ReactNode;
  iconBackground: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export default function SkillPillar({ icon, iconBackground, title, subtitle, skills }: SkillPillarProps) {
  return (
    <div className="glass-panel" style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <div style={{ width: '38px', height: '38px', borderRadius: '8px', background: iconBackground, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {icon}
        </div>
        <div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-main)' }}>{title}</h3>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>{subtitle}</span>
        </div>
      </div>

      <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', listStyle: 'none' }}>
        {skills.map((skill) => (
          <li key={skill} className="badge badge-ghost" style={{ fontSize: '0.8rem', fontFamily: 'var(--font-sans)', color: 'var(--text-main)' }}>
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}
