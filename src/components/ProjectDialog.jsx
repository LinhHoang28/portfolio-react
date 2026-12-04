import { useEffect, useRef } from 'react';

export function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  function handleClose() {
    onClose?.();
    const prev = previousFocusRef.current;
    previousFocusRef.current = null;
    if (prev && prev.isConnected) {
      requestAnimationFrame(() => prev.focus());
    }
  }

  function handleBackdropClick(e) {
    if (e.target === ref.current) {
      ref.current.close();
    }
  }

  return (
    <dialog
      ref={ref}
      onClick={handleBackdropClick}
      onClose={handleClose}
      aria-labelledby="dlg-title"
      className="m-auto max-w-md rounded-xl border border-slate-200 bg-white p-6 text-left text-slate-700 shadow-lg backdrop:bg-black/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
    >
      <h2 id="dlg-title" className="text-xl font-semibold text-slate-900 dark:text-slate-100">
        {project?.title}
      </h2>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
        {project?.description}
      </p>
      {project?.tags?.length > 0 && (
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
      )}
      <form method="dialog" className="mt-6 text-right">
        <button
          type="submit"
          className="cursor-pointer rounded-lg bg-brand-700 px-4 py-1.5 text-sm font-medium text-white transition hover:bg-brand-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-800"
        >
          Đóng
        </button>
      </form>
    </dialog>
  );
}

export default ProjectDialog;
