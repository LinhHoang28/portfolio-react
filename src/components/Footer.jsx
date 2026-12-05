import { useLanguage } from '../hooks/useLanguage';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ profile }) {
  const { t, pick } = useLanguage();

  return (
    <footer className="border-t border-slate-200 py-8 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6">
        <div>
          <p className="font-medium text-slate-700 dark:text-slate-200">
            © {CURRENT_YEAR} {profile.fullName}
          </p>
          {profile.location && <p className="mt-0.5 text-xs">{pick(profile.location)}</p>}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {profile.socials?.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="no-underline transition hover:text-brand-700 dark:hover:text-brand-500"
            >
              {social.label}
            </a>
          ))}
          <a
            href="#"
            className="font-medium text-slate-700 no-underline transition hover:text-brand-700 dark:text-slate-200 dark:hover:text-brand-500"
          >
            {t('footer.backToTop')}
          </a>
        </div>
      </div>
    </footer>
  );
}
