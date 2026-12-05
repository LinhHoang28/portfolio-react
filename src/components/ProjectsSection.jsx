import { useMemo, useState } from 'react';
import { projects } from '../data/projects.js';
import { TAG_GROUPS, getProjectGroups } from '../data/tagGroups.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { useLanguage } from '../hooks/useLanguage.js';
import TagFilter from './TagFilter.jsx';
import ProjectList from './ProjectList.jsx';

export function ProjectsSection() {
  const [activeTag, setActiveTag] = useState('all');
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);
  const { t, pick } = useLanguage();

  // Tính số lượng dự án theo nhóm một lần vì danh sách dự án là dữ liệu tĩnh
  const countsByTag = useMemo(() => {
    const counts = { all: projects.length };
    for (const group of TAG_GROUPS) {
      counts[group] = 0;
    }
    for (const project of projects) {
      for (const group of getProjectGroups(project.tags)) {
        counts[group] = (counts[group] ?? 0) + 1;
      }
    }
    return counts;
  }, []);

  // Lọc các nhóm có ít nhất 1 dự án một lần theo countsByTag
  const visibleGroups = useMemo(
    () => TAG_GROUPS.filter((group) => (countsByTag[group] ?? 0) > 0),
    [countsByTag],
  );

  // Chỉ lọc lại danh sách khi tag đang chọn, từ khóa debounce 300ms hoặc ngôn ngữ thay đổi
  const shown = useMemo(() => {
    const normalizedQuery = debouncedQuery.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesTag =
        activeTag === 'all' || getProjectGroups(p.tags).includes(activeTag);
      if (!matchesTag) return false;
      if (!normalizedQuery) return true;
      const desc = pick(p.description).toLowerCase();
      return (
        p.title.toLowerCase().includes(normalizedQuery) ||
        desc.includes(normalizedQuery) ||
        p.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [activeTag, debouncedQuery, pick]);

  const hasFilter = activeTag !== 'all' || query.trim() !== '';

  function resetFilters() {
    setActiveTag('all');
    setQuery('');
  }

  return (
    <section id="projects" className="mt-12 text-center">
      <h2 className="mb-4 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
        {t('projects.heading')}
      </h2>
      <div className="mb-4 flex flex-col items-center gap-2">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('projects.searchPlaceholder')}
          aria-label={t('projects.searchAria')}
          className="w-full max-w-md rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        />
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {t('projects.countSummary', { shown: shown.length, total: projects.length })}
        </p>
      </div>
      <TagFilter
        tags={visibleGroups}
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
