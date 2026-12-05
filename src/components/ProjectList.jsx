import { useCallback, useState } from 'react';
import { useLanguage } from '../hooks/useLanguage.js';
import ProjectCard from './ProjectCard.jsx';
import ProjectDialog from './ProjectDialog.jsx';

export default function ProjectList({ projects, onResetFilters }) {
  const [selected, setSelected] = useState(null);
  const { t } = useLanguage();

  // Giữ tham chiếu hàm ổn định để không phá vỡ React.memo của ProjectCard
  const handleOpen = useCallback((project) => {
    setSelected(project);
  }, []);

  return (
    <>
      {projects.length === 0 ? (
        <div className="py-6 text-sm text-slate-500 dark:text-slate-400">
          <p>{t('projects.empty')}</p>
          {onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-3 cursor-pointer rounded-lg border border-slate-300 px-3.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-brand-500 dark:border-slate-700 dark:text-slate-200"
            >
              {t('projects.resetFilters')}
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={handleOpen} />
          ))}
        </div>
      )}
      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </>
  );
}
