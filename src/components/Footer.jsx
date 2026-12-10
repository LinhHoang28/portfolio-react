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
    <footer className="w-full border-t border-slate-200/70 py-8 text-sm text-slate-600 transition-colors dark:border-slate-800/70 dark:text-slate-300">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
        <div>
          <p className="font-medium text-slate-900 dark:text-white">
            © {CURRENT_YEAR} {profile.fullName}
          </p>
          {profile.location && (
            <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
              {pick(profile.location)}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {profile.socials?.map((social) =>
            social.href?.trim() ? (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm text-slate-600 no-underline transition duration-200 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/80 dark:text-slate-300 dark:hover:text-white"
              >
                {getSocialIcon(social.id)}
                <span>{social.label}</span>
              </a>
            ) : (
              <span
                key={social.id}
                aria-disabled="true"
                title={t('hero.socialPending', { label: social.label })}
                className="inline-flex cursor-not-allowed items-center gap-1.5 text-slate-400 dark:text-slate-600"
              >
                {getSocialIcon(social.id)}
                <span>{social.label}</span>
              </span>
            ),
          )}
          <a
            href="#"
            className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 no-underline transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/80 dark:border-slate-700/80 dark:bg-white/5 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <span>{t('footer.backToTop')}</span>
            <ArrowUpIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}