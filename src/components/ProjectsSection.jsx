import { useDeferredValue, useMemo, useState } from 'react';
import { projects } from '../data/projects.js';
import TagFilter from './TagFilter.jsx';
import ProjectList from './ProjectList.jsx';

const tags = [...new Set(projects.flatMap((p) => p.tags))];

export function ProjectsSection() {
  const [activeTag, setActiveTag] = useState('all');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  const countsByTag = useMemo(() => {
    const counts = { all: projects.length };
    for (const project of projects) {
      for (const tag of project.tags) {
        counts[tag] = (counts[tag] ?? 0) + 1;
      }
    }
    return counts;
  }, []);

  const normalizedQuery = deferredQuery.trim().toLowerCase();
  const shown = projects.filter((p) => {
    const matchesTag = activeTag === 'all' || p.tags.includes(activeTag);
    if (!matchesTag) return false;
    if (!normalizedQuery) return true;
    return (
      p.title.toLowerCase().includes(normalizedQuery) ||
      p.description.toLowerCase().includes(normalizedQuery) ||
      p.tags.some((t) => t.toLowerCase().includes(normalizedQuery))
    );
  });

  const hasFilter = activeTag !== 'all' || query.trim() !== '';

  function resetFilters() {
    setActiveTag('all');
    setQuery('');
  }

  return (
    <section id="projects" className="mt-12 text-center">
      <h2 className="mb-4 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
        Dự án của mình
      </h2>
      <div className="mb-4 flex flex-col items-center gap-2">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm theo tên, mô tả hoặc công nghệ..."
          aria-label="Tìm dự án theo tên, mô tả hoặc công nghệ"
          className="w-full max-w-md rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        />
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Hiển thị {shown.length} / {projects.length} dự án
        </p>
      </div>
      <TagFilter
        tags={tags}
        countsByTag={countsByTag}
        activeTag={activeTag}
        onChange={setActiveTag}
      />
      <ProjectList
        projects={shown}
        onResetFilters={hasFilter ? resetFilters : undefined}
      />
    </section>
  );
}
