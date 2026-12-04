import { useEffect, useRef } from 'react';

export function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  return (
    <dialog
      ref={ref}
      className="m-auto max-w-md rounded-xl border border-[var(--border)] bg-[var(--bg)] p-6 text-left text-[var(--text)] shadow-lg backdrop:bg-black/50"
      onClose={onClose}
      aria-labelledby="dlg-title"
    >
      <h2 id="dlg-title">{project?.title}</h2>
      <p className="mt-2">{project?.description}</p>
      {project?.tags?.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded border border-[var(--border)] px-2 py-0.5 text-xs">
              {tag}
            </li>
          ))}
        </ul>
      )}
      <form method="dialog" className="mt-6 text-right">
        <button className="rounded bg-brand-700 px-4 py-1.5 text-sm font-medium text-white cursor-pointer">
          Đóng
        </button>
      </form>
    </dialog>
  );
}
