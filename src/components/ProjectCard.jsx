export function ProjectCard({ project, onOpen }) {
  function handleKeyDown(e) {
    if (!onOpen) return;
    if (e.key === 'Enter') {
      e.preventDefault();
      onOpen();
    } else if (e.key === ' ') {
      // Ngăn cuộn trang; mở ở onKeyUp để tránh phím Space vừa thả kích hoạt nút Đóng trong dialog
      e.preventDefault();
    }
  }

  function handleKeyUp(e) {
    if (!onOpen) return;
    if (e.key === ' ') {
      e.preventDefault();
      onOpen();
    }
  }

  return (
    <article
      onClick={onOpen}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      role={onOpen ? 'button' : undefined}
      tabIndex={onOpen ? 0 : undefined}
      aria-label={onOpen ? `Xem chi tiết dự án ${project.title}` : undefined}
      className={`flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-md dark:border-slate-700 dark:bg-slate-800 ${
        onOpen
          ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950'
          : ''
      }`}
    >
      <div>
        {(project.featured || project.period) && (
          <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
            {project.featured && (
              <span className="rounded-full bg-brand-50 px-2.5 py-0.5 font-semibold text-brand-700 dark:bg-brand-700/20 dark:text-brand-500">
                Nổi bật
              </span>
            )}
            {project.period && (
              <span className="text-slate-500 dark:text-slate-400">{project.period}</span>
            )}
          </div>
        )}
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          {project.description}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded border border-slate-200 px-2 py-0.5 text-xs text-slate-600 dark:border-slate-600 dark:text-slate-300"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
      {onOpen && (
        <span className="mt-4 inline-block text-xs font-medium text-brand-700 dark:text-brand-500">
          Xem chi tiết →
        </span>
      )}
    </article>
  );
}

export default ProjectCard;
