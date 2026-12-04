import { useState } from 'react';
import ProjectCard from './ProjectCard.jsx';
import ProjectDialog from './ProjectDialog.jsx';

export default function ProjectList({ projects, onResetFilters }) {
  const [selected, setSelected] = useState(null);

  return (
    <>
      {projects.length === 0 ? (
        <div className="py-6 text-sm text-slate-500 dark:text-slate-400">
          <p>Không có dự án phù hợp.</p>
          {onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-3 cursor-pointer rounded-lg border border-slate-300 px-3.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-brand-500 dark:border-slate-700 dark:text-slate-200"
            >
              Xóa bộ lọc
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={() => setSelected(p)} />
          ))}
        </div>
      )}
      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </>
  );
}
