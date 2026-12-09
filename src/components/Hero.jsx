import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import {
  ArrowRightIcon,
  CheckIcon,
  DownloadIcon,
  FacebookIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from './Icons.jsx';

function getInitials(name = '') {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(-2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('') || 'LH'
  );
}

function getSocialIcon(id) {
  if (id === 'github') return <GitHubIcon className="h-[18px] w-[18px]" />;
  if (id === 'linkedin') return <LinkedInIcon className="h-[18px] w-[18px]" />;
  if (id === 'facebook') return <FacebookIcon className="h-[18px] w-[18px]" />;
  return null;
}

export function Hero({ profile }) {
  const [imgError, setImgError] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);
  const { lang, t, pick } = useLanguage();
  const showAvatarImage = Boolean(profile.avatarUrl?.trim()) && !imgError;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const cvHref =
    typeof profile.resumeUrl === 'object'
      ? profile.resumeUrl?.[lang]?.trim()
      : profile.resumeUrl?.trim();

  async function handleMailAction() {
    if (!profile.contactEmail) return;
    try {
      await navigator.clipboard.writeText(profile.contactEmail);
      setCopied(true);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.contactEmail}`;
    }
  }

  return (
    <section
      id="hero"
      className="grid items-center gap-10 py-10 text-left md:grid-cols-[1.25fr_0.9fr] md:gap-12 md:py-16 lg:gap-16 lg:py-20"
    >
      <div>
        <h1
          className="hero-reveal text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] dark:text-slate-100"
          style={{ animationDelay: '0ms' }}
        >
          {profile.fullName}
        </h1>

        <p
          className="hero-reveal mt-5 max-w-xl text-base leading-[1.75] text-slate-600 sm:text-lg dark:text-slate-300"
          style={{ animationDelay: '150ms' }}
        >
          {pick(profile.bio)}
        </p>

        {profile.tagline && (
          <blockquote
            className="hero-reveal mt-6 max-w-xl rounded-r-xl border-l-2 border-brand-500 bg-brand-50/70 py-3.5 pl-4 pr-5 text-sm font-medium leading-relaxed text-slate-800 sm:text-[15px] dark:bg-brand-500/10 dark:text-slate-100"
            style={{ animationDelay: '280ms' }}
          >
            “{pick(profile.tagline)}”
          </blockquote>
        )}

        <div
          className="hero-reveal mt-7 flex flex-wrap items-center gap-3"
          style={{ animationDelay: '420ms' }}
        >
          <a
            href="#projects"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white no-underline shadow-sm transition duration-200 hover:bg-brand-700/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
          >
            <span>{t('hero.viewProjects')}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-transparent px-5 py-2.5 text-sm font-medium text-slate-800 no-underline transition duration-200 hover:border-brand-500 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:border-slate-700 dark:text-slate-100 dark:hover:border-brand-500 dark:hover:text-brand-500 dark:focus-visible:ring-offset-slate-900"
          >
            <MailIcon className="h-4 w-4" />
            <span>{t('hero.contact')}</span>
          </a>
          {cvHref && (
            <a
              href={cvHref}
              download
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-brand-500/40 px-5 py-2.5 text-sm font-medium text-brand-700 no-underline transition duration-200 hover:bg-brand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:text-brand-500 dark:hover:bg-slate-800 dark:focus-visible:ring-offset-slate-900"
            >
              <DownloadIcon className="h-4 w-4" />
              <span>{t('hero.downloadCv')}</span>
            </a>
          )}
        </div>

        <div
          className="hero-reveal mt-7 flex flex-wrap items-center gap-2.5 border-t border-slate-200/80 pt-5 dark:border-slate-800"
          style={{ animationDelay: '540ms' }}
        >
          {profile.socials?.map((social) =>
            social.href?.trim() ? (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 no-underline transition duration-200 hover:-translate-y-0.5 hover:border-brand-500 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:border-slate-700 dark:text-slate-300 dark:hover:border-brand-500 dark:hover:text-brand-500"
              >
                {getSocialIcon(social.id)}
              </a>
            ) : (
              <span
                key={social.id}
                aria-disabled="true"
                aria-label={social.label}
                title={t('hero.socialPending', { label: social.label })}
                className="inline-flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-lg border border-slate-200/70 text-slate-400 dark:border-slate-800 dark:text-slate-500"
              >
                {getSocialIcon(social.id)}
              </span>
            ),
          )}

          {profile.contactEmail && (
            <div className="relative inline-flex items-center gap-2">
              <button
                type="button"
                onClick={handleMailAction}
                aria-label={copied ? t('hero.copiedEmail') : t('hero.copyEmail')}
                title={copied ? t('hero.copiedEmail') : t('hero.copyEmail')}
                className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border transition-all duration-200 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                  copied
                    ? 'scale-105 border-brand-500 bg-brand-50 text-brand-700 ring-2 ring-brand-500/25 dark:bg-brand-500/15 dark:text-brand-500'
                    : 'border-slate-200 text-slate-600 hover:-translate-y-0.5 hover:border-brand-500 hover:text-brand-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-brand-500 dark:hover:text-brand-500'
                }`}
              >
                {copied ? (
                  <CheckIcon className="h-[18px] w-[18px] text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <MailIcon className="h-[18px] w-[18px]" />
                )}
              </button>

              <span
                role="status"
                aria-live="polite"
                className={`inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 transition-all duration-200 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300 ${
                  copied
                    ? 'translate-x-0 scale-100 opacity-100'
                    : 'pointer-events-none -translate-x-1 scale-95 opacity-0'
                }`}
              >
                {copied ? t('hero.copiedEmail') : ''}
              </span>
            </div>
          )}
        </div>
      </div>

      <div
        className="hero-reveal mx-auto w-full max-w-[300px] sm:max-w-[340px] md:mx-0 md:justify-self-end"
        style={{ animationDelay: '640ms' }}
      >
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2.5 rounded-[1.5rem] bg-gradient-to-tr from-brand-500/15 via-transparent to-brand-700/10 dark:from-brand-500/20 dark:to-brand-700/15"
          />

          <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 shadow-md ring-1 ring-slate-900/5 dark:border-slate-700/80 dark:bg-slate-800 dark:ring-white/10">
            {showAvatarImage ? (
              <img
                src={profile.avatarUrl}
                alt={t('hero.avatarAlt', { name: profile.fullName })}
                width={340}
                height={380}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                onError={() => setImgError(true)}
                className="aspect-[10/11] w-full object-cover object-[36%_20%]"
              />
            ) : (
              <div
                aria-label={t('hero.avatarAlt', { name: profile.fullName })}
                className="flex aspect-[10/11] w-full items-center justify-center bg-gradient-to-br from-brand-500 to-brand-700 text-6xl font-extrabold tracking-tight text-white"
              >
                {getInitials(profile.fullName)}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
