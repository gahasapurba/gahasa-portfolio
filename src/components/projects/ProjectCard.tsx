import { ExternalLink, Lock } from 'lucide-react';
import confetti from 'canvas-confetti';
import type { Project } from '../../types';

function celebrate() {
  confetti({
    particleCount: 40,
    spread: 60,
    origin: { y: 0.7 },
    colors: ['#f59e0b', '#38bdf8']
  });
}

export default function ProjectCard({ project: p }: { project: Project }) {
  return (
    <div
      className="glass-panel"
      style={{
        padding: '1.75rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div>
        {/* Optional Project Screenshot Thumbnail */}
        {p.image && (
          <div
            style={{
              width: '100%',
              height: '180px',
              borderRadius: '12px',
              overflow: 'hidden',
              marginBottom: '1.25rem',
              border: '1px solid var(--border-subtle)',
              background: 'var(--panel-inner-bg)'
            }}
          >
            <img
              src={p.image}
              alt={p.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                transition: 'transform 0.4s ease'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            />
          </div>
        )}

        {/* Header Tag & Metrics */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
          <span className="badge badge-gold">{p.category}</span>
          <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--cyan-accent)' }}>
            {p.metrics}
          </span>
        </div>

        <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.35rem' }}>
          {p.title}
        </h3>
        <div style={{ fontSize: '0.85rem', color: 'var(--gold-light)', fontFamily: 'var(--font-mono)', marginBottom: '0.9rem' }}>
          {p.subtitle}
        </div>

        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
          {p.description}
        </p>

        {/* Highlights */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem', background: 'var(--panel-inner-bg)', padding: '1rem', borderRadius: '10px' }}>
          {p.highlights.map((h, hIdx) => (
            <div key={hIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <span style={{ color: 'var(--gold-light)', fontWeight: 'bold' }}>&bull;</span>
              <span>{h}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        {/* Tech Badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
          {p.tech.map((t, tIdx) => (
            <span key={tIdx} className="badge badge-ghost" style={{ fontSize: '0.7rem' }}>
              {t}
            </span>
          ))}
        </div>

        {/* Card Action Link */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-faint)', fontFamily: 'var(--font-mono)' }}>
            {p.links.badge}
          </span>

          {p.links.internal || (!p.links.demo && !p.links.github) ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-faint)', fontSize: '0.8rem' }}>
              <Lock size={12} />
              <span>{p.links.internal ? 'Enterprise Internal' : 'Private Repository'}</span>
            </div>
          ) : (
            <a
              href={p.links.demo ?? p.links.github ?? undefined}
              target="_blank"
              rel="noreferrer"
              onClick={celebrate}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: 'var(--gold-light)',
                textDecoration: 'none',
                fontSize: '0.85rem',
                fontWeight: 600
              }}
            >
              <span>{p.links.demo ? 'Live Demo' : 'Repository'}</span>
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
