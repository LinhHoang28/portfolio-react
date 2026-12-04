import { useState } from 'react';
import { projects } from '../data/projects.js';
import TagFilter from './TagFilter.jsx';
import ProjectList from './ProjectList.jsx';

const tags = [...new Set(projects.flatMap((p) => p.tags))];

export function ProjectsSection() {
  const [activeTag, setActiveTag] = useState('all');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();
  const shown = projects
    .filter((p) => activeTag === 'all' || p.tags.includes(activeTag))
    .filter((p) => p.title.toLowerCase().includes(normalizedQuery));

  return (
    <section id="projects" className="mt-10 text-center">
      <h2 className="mb-4 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
        Dự án của mình
      </h2>
      <div className="mb-4 flex justify-center">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm dự án theo tên..."
          aria-label="Tìm dự án theo tên"
          className="w-full max-w-md rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        />
      </div>
      <TagFilter tags={tags} activeTag={activeTag} onChange={setActiveTag} />
      <ProjectList projects={shown} />
    </section>
  );
}
