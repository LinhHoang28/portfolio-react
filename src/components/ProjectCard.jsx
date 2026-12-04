export function ProjectCard({ project, onSelect }) {
  return (
    <article
      className="h-full rounded-xl border border-[var(--border)] bg-white p-6 shadow-sm transition hover:shadow-md dark:bg-slate-800"
    >
      <h3 className="text-lg font-semibold text-[var(--text-h)]">
        {project.title}
      </h3>
      <p className="mt-2 text-sm">{project.description}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li key={tag} className="rounded border border-[var(--border)] px-2 py-0.5 text-xs">
            {tag}
          </li>
        ))}
      </ul>
      {onSelect && (
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="mt-4 rounded bg-brand-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-500 cursor-pointer"
        >
          Xem chi tiết
        </button>
      )}
    </article>
  );
}
