import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { projects } from '../data/projects.js';
import { TAG_GROUPS, getProjectGroups } from '../data/tagGroups.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { useLanguage } from '../hooks/useLanguage.js';
import TagFilter from './TagFilter.jsx';
import ProjectList from './ProjectList.jsx';
import { SearchIcon } from './Icons.jsx';

export function ProjectsSection() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlTag = searchParams.get('tag') || 'all';
  const urlQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(urlQuery);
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

  const activeTag =
    urlTag === 'all' || visibleGroups.includes(urlTag) ? urlTag : 'all';

  // Đồng bộ từ khóa tìm kiếm đã debounce lên URL để giữ trạng thái khi điều hướng Back
  useEffect(() => {
    const cleanDebounced = debouncedQuery.trim();
    if (cleanDebounced === urlQuery) return;
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (cleanDebounced) {
          next.set('q', cleanDebounced);
        } else {
          next.delete('q');
        }
        return next;
      },
      { replace: true },
    );
  }, [debouncedQuery, urlQuery, setSearchParams]);

  const handleTagChange = useCallback(
    (nextTag) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (nextTag && nextTag !== 'all') {
            next.set('tag', nextTag);
          } else {
            next.delete('tag');
          }
          return next;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  // Chỉ lọc lại danh sách khi tag đang chọn, từ khóa debounce 300ms hoặc ngôn ngữ thay đổi
  const shown = useMemo(() => {
    const normalizedQuery = debouncedQuery.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesTag =
        activeTag === 'all' || getProjectGroups(p.tags).includes(activeTag);
      if (!matchesTag) return false;
      if (!normalizedQuery) return true;
      const titleVi = (typeof p.title === 'object' ? p.title.vi : p.title).toLowerCase();
      const titleEn = (typeof p.title === 'object' ? p.title.en : p.title).toLowerCase();
      const desc = pick(p.description).toLowerCase();
      return (
        titleVi.includes(normalizedQuery) ||
        titleEn.includes(normalizedQuery) ||
        desc.includes(normalizedQuery) ||
        p.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [activeTag, debouncedQuery, pick]);

  const hasFilter = activeTag !== 'all' || query.trim() !== '';

  function resetFilters() {
    setQuery('');
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete('tag');
        next.delete('q');
        return next;
      },
      { replace: true },
    );
  }

  return (
    <section
      id="projects"
      className="mt-12 border-t border-slate-200/80 pt-12 text-left dark:border-slate-800"
    >
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem] dark:text-slate-100">
            {t('projects.heading')}
          </h2>
          <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
            {t('projects.countSummary', { shown: shown.length, total: projects.length })}
          </p>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('projects.searchPlaceholder')}
            aria-label={t('projects.searchAria')}
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 shadow-xs transition placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100"
          />
        </div>
      </div>
      <TagFilter
        tags={visibleGroups}
        countsByTag={countsByTag}
        activeTag={activeTag}
        onChange={handleTagChange}
      />
      <ProjectList
        projects={shown}
        onResetFilters={hasFilter ? resetFilters : undefined}
      />
    </section>
  );
}
