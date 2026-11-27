import { useState } from 'react';
import { PERSONAL_DATA } from '../data/personalData';
import { PROJECT_CATEGORIES } from '../types';
import type { ProjectCategory } from '../types';
import ProjectCard from './projects/ProjectCard';

type Filter = 'All' | ProjectCategory;

const FILTERS: Filter[] = ['All', ...PROJECT_CATEGORIES];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<Filter>('All');

  const filteredProjects = activeFilter === 'All'
    ? PERSONAL_DATA.projects
    : PERSONAL_DATA.projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" style={{ borderTop: '1px solid var(--border-subtle)' }}>
      <div className="container">
        <div className="section-tag">Engineered Artifacts</div>
        <h2 className="section-title">Featured Projects & Systems</h2>
        <p className="section-desc">
          Architectural solutions ranging from wholesale banking API contracts to high-throughput live event systems, regional e-commerce, and educational platforms.
        </p>

        {/* Filter Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '3rem' }}>
          {FILTERS.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className="btn"
              style={{
                fontSize: '0.85rem',
                padding: '0.45rem 1rem',
                borderRadius: '9999px',
                background: activeFilter === cat ? 'linear-gradient(135deg, #f59e0b, #d97706)' : 'var(--border-subtle)',
                color: activeFilter === cat ? '#000' : 'var(--text-muted)',
                border: activeFilter === cat ? '1px solid #f59e0b' : '1px solid var(--border-subtle)',
                cursor: 'pointer',
                fontWeight: activeFilter === cat ? 700 : 500
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '1.75rem' }}>
          {filteredProjects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
