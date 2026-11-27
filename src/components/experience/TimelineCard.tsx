import { Calendar, MapPin, CheckCircle2 } from 'lucide-react';

type Tone = 'gold' | 'cyan';

const BORDER_COLOR: Record<Tone, string> = {
  gold: 'var(--gold-primary)',
  cyan: 'var(--cyan-accent)',
};

const BULLET_COLOR: Record<Tone, string> = {
  gold: 'var(--gold-light)',
  cyan: 'var(--cyan-accent)',
};

interface TimelineCardProps {
  role: string;
  badge: string;
  /** Warna garis kiri & badge. */
  tone: Tone;
  /** Warna ikon centang pada poin. */
  bulletTone: Tone;
  primaryOrg: string;
  secondaryOrg: string;
  period: string;
  location: string;
  description: string;
  bullets: string[];
  tags: string[];
}

export default function TimelineCard({
  role,
  badge,
  tone,
  bulletTone,
  primaryOrg,
  secondaryOrg,
  period,
  location,
  description,
  bullets,
  tags,
}: TimelineCardProps) {
  return (
    <div
      className="glass-panel"
      style={{
        padding: '2.25rem',
        borderLeft: `4px solid ${BORDER_COLOR[tone]}`,
        position: 'relative'
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.25rem' }}>
        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem', marginBottom: '0.35rem' }}>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-main)' }}>
              {role}
            </h3>
            <span className={`badge badge-${tone}`}>
              {badge}
            </span>
          </div>
          <div style={{ fontSize: '1.05rem', color: 'var(--text-main)', fontWeight: 600 }}>
            {primaryOrg} &bull; <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>{secondaryOrg}</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-faint)', fontSize: '0.85rem', fontFamily: 'var(--font-mono)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Calendar size={14} />
            <span>{period}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <MapPin size={14} />
            <span>{location}</span>
          </div>
        </div>
      </div>

      <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
        {description}
      </p>

      {/* Bullet points */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.5rem' }}>
        {bullets.map((b, bIdx) => (
          <div key={bIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
            <CheckCircle2 size={16} color={BULLET_COLOR[bulletTone]} style={{ marginTop: '0.2rem', flexShrink: 0 }} />
            <span style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>{b}</span>
          </div>
        ))}
      </div>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {tags.map((t, tIdx) => (
          <span key={tIdx} className="badge badge-ghost" style={{ fontSize: '0.75rem' }}>
            #{t}
          </span>
        ))}
      </div>
    </div>
  );
}
