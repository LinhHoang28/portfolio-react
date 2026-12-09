import { useLanguage } from '../hooks/useLanguage';
import { ArrowUpRightIcon, CpuIcon, GraduationCapIcon } from './Icons.jsx';

export function AboutSkillsSection({ about = [], education = [], skillGroups = [] }) {
  const { lang, t, pick } = useLanguage();
  const aboutParagraphs = Array.isArray(about)
    ? about
    : (about?.[lang] ?? about?.vi ?? []);

  if (aboutParagraphs.length === 0 && education.length === 0 && skillGroups.length === 0) {
    return null;
  }

  return (
    <section
      id="about"
      className="mt-4 border-t border-slate-200/80 pt-12 text-left dark:border-slate-800"
    >
      <div className="max-w-3xl">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem] dark:text-slate-100">
          {t('about.heading')}
        </h2>

        {aboutParagraphs.length > 0 && (
          <div className="mt-4 space-y-3 text-base leading-[1.75] text-slate-600 dark:text-slate-300">
            {aboutParagraphs.map((paragraph, idx) => (
              <p key={`about-${idx}`}>{paragraph}</p>
            ))}
          </div>
        )}
      </div>

      {(education.length > 0 || skillGroups.length > 0) && (
        <div className="mt-8 grid items-stretch gap-6 md:grid-cols-2">
          {education.length > 0 && (
            <div className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-6 text-left shadow-sm transition duration-200 hover:border-brand-500/40 dark:border-slate-700/80 dark:bg-slate-800/90">
              <h3 className="inline-flex items-center gap-2.5 text-base font-semibold text-slate-900 dark:text-slate-100">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-500">
                  <GraduationCapIcon className="h-4 w-4" />
                </span>
                <span>{t('about.educationHeading')}</span>
              </h3>
              <ul className="mt-5 flex flex-1 flex-col justify-between space-y-4">
                {education.map((item, idx) => {
                  const inst = pick(item.institution);
                  const prog = pick(item.program);
                  return (
                    <li
                      key={`${item.url ?? idx}-${inst}`}
                      className="flex flex-1 flex-col justify-between border-l-2 border-brand-500 pl-4"
                    >
                      <div>
                        <p className="text-[15px] font-semibold leading-snug text-slate-900 dark:text-slate-100">
                          {item.url ? (
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 no-underline transition hover:text-brand-700 hover:underline dark:hover:text-brand-500"
                            >
                              <span>{inst}</span>
                              <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 opacity-70" />
                            </a>
                          ) : (
                            inst
                          )}
                        </p>
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                          {item.degree ? `${pick(item.degree)} · ${prog}` : prog}
                        </p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                          {item.period && <span>{pick(item.period)}</span>}
                          {item.location && <span>{pick(item.location)}</span>}
                        </div>
                        {item.gpa && (
                          <p className="mt-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                            {t('about.gpaLabel', { gpa: item.gpa })}
                          </p>
                        )}
                        {Array.isArray(item.courses) && item.courses.length > 0 && (
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                            {t('about.coursesLabel', { courses: item.courses.join(', ') })}
                          </p>
                        )}
                      </div>

                      {item.thesis && (
                        <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 text-xs leading-relaxed text-slate-600 dark:border-slate-700/70 dark:bg-slate-900/60 dark:text-slate-300">
                          {t('about.thesisLabel', { thesis: pick(item.thesis) })}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {skillGroups.length > 0 && (
            <div className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-6 text-left shadow-sm transition duration-200 hover:border-brand-500/40 dark:border-slate-700/80 dark:bg-slate-800/90">
              <h3 className="inline-flex items-center gap-2.5 text-base font-semibold text-slate-900 dark:text-slate-100">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-500">
                  <CpuIcon className="h-4 w-4" />
                </span>
                <span>{t('about.skillsHeading')}</span>
              </h3>
              <div className="mt-5 space-y-4">
                {skillGroups.map((group, idx) => {
                  const cat = pick(group.category);
                  return (
                    <div key={`${idx}-${cat}`}>
                      <p className="font-mono text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        {cat}
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {group.items.map((skill) => (
                          <li
                            key={skill}
                            className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 transition duration-150 hover:border-brand-500/40 hover:text-brand-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-brand-500/40 dark:hover:text-brand-500"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
