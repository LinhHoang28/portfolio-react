import { useLanguage } from '../hooks/useLanguage';
import { ArrowUpIcon, FacebookIcon, GitHubIcon, LinkedInIcon } from './Icons.jsx';

const CURRENT_YEAR = new Date().getFullYear();

function getSocialIcon(id) {
  if (id === 'github') return <GitHubIcon className="h-4 w-4" />;
  if (id === 'linkedin') return <LinkedInIcon className="h-4 w-4" />;
  if (id === 'facebook') return <FacebookIcon className="h-4 w-4" />;
  return null;
}

export function Footer({ profile }) {
  const { t, pick } = useLanguage();

  return (
    <footer className="border-t border-slate-200/80 py-8 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
        <div>
          <p className="font-medium text-slate-800 dark:text-slate-200">
            © {CURRENT_YEAR} {profile.fullName}
          </p>
          {profile.location && <p className="mt-0.5 font-mono text-xs">{pick(profile.location)}</p>}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {profile.socials?.map((social) =>
            social.href?.trim() ? (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 no-underline transition duration-200 hover:text-brand-700 dark:hover:text-brand-500"
              >
                {getSocialIcon(social.id)}
                <span>{social.label}</span>
              </a>
            ) : (
              <span
                key={social.id}
                aria-disabled="true"
                title={t('hero.socialPending', { label: social.label })}
                className="inline-flex cursor-not-allowed items-center gap-1.5 text-slate-400 dark:text-slate-500"
              >
                {getSocialIcon(social.id)}
                <span>{social.label}</span>
              </span>
            ),
          )}
          <a
            href="#"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 no-underline transition duration-200 hover:-translate-y-0.5 hover:border-brand-500 hover:text-brand-700 dark:border-slate-700 dark:text-slate-200 dark:hover:border-brand-500 dark:hover:text-brand-500"
          >
            <span>{t('footer.backToTop')}</span>
            <ArrowUpIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
