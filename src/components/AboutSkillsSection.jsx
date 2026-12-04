export function AboutSkillsSection({ education = [], skillGroups = [] }) {
  if (education.length === 0 && skillGroups.length === 0) {
    return null;
  }

  return (
    <section id="about" className="mt-6 border-t border-slate-200 pt-10 dark:border-slate-800">
      <h2 className="mb-6 text-center text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
        Giới thiệu &amp; Kỹ năng
      </h2>

      <div className="grid gap-6 md:grid-cols-2">
        {education.length > 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-left shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Học vấn
            </h3>
            <ul className="mt-4 space-y-4">
              {education.map((item) => (
                <li key={`${item.institution}-${item.program}`} className="border-l-2 border-brand-500 pl-3">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="no-underline hover:text-brand-700 hover:underline dark:hover:text-brand-500"
                      >
                        {item.institution}
                      </a>
                    ) : (
                      item.institution
                    )}
                  </p>
                  <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                    {item.program}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {item.period}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {skillGroups.length > 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-left shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Kỹ năng &amp; Công cụ
            </h3>
            <div className="mt-4 space-y-4">
              {skillGroups.map((group) => (
                <div key={group.category}>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {group.category}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs text-slate-700 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
