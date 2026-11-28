import { useState } from 'react';
import { PERSONAL_DATA } from '../data/personalData';
import { PROJECT_CATEGORIES } from '../types';
import type { ProjectCategory } from '../types';
import ProjectRow from './projects/ProjectRow';
import SectionHead from './ui/SectionHead';
import Tabs from './ui/Tabs';

type Filter = 'all' | ProjectCategory;

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

const FILTERS: { id: string; label: string; value: Filter }[] = [
  { id: 'all', label: 'All', value: 'all' },
  ...PROJECT_CATEGORIES.map((c) => ({ id: slug(c), label: c, value: c })),
];

export default function ProjectsSection() {
  const [filterId, setFilterId] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const filter = FILTERS.find((f) => f.id === filterId)!.value;

  const inCategory = filter === 'all' ? PERSONAL_DATA.projects : PERSONAL_DATA.projects.filter((p) => p.category === filter);
  // Tampilan "All" awalnya hanya proyek unggulan agar halaman tidak terlalu panjang.
  const collapsed = filter === 'all' && !showAll;
  const visible = collapsed ? inCategory.filter((p) => p.featured) : inCategory;

  return (
    <section id="projects" className="container section" aria-labelledby="projects-title">
      <SectionHead id="projects-title" title="Selected projects">
        <Tabs label="Project category" items={FILTERS} value={filterId} onChange={setFilterId} panelIdPrefix="projects" />
      </SectionHead>
      <p className="section-intro">
        From wholesale banking APIs to organization portals used across Bank Mandiri, plus earlier full-stack work.
      </p>

      <div id="projects-panel" role="tabpanel" aria-labelledby={`projects-tab-${filterId}`}>
      <ul className="projects">
        {visible.map((p) => (
          <ProjectRow key={p.id} project={p} />
        ))}
      </ul>
      </div>

      {collapsed && visible.length < inCategory.length && (
        <div className="show-more">
          <button type="button" className="btn" onClick={() => setShowAll(true)}>
            Show all {inCategory.length} projects
          </button>
        </div>
      )}
    </section>
  );
}
