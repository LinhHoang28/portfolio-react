import { useState } from 'react';

function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || 'PF';
}

export function Hero({ profile }) {
  const [imgError, setImgError] = useState(false);
  const showAvatarImage = Boolean(profile.avatarUrl?.trim()) && !imgError;

  return (
    <section
      id="hero"
      className="grid items-center gap-8 py-12 text-center md:grid-cols-[1.5fr_1fr] md:py-16 md:text-left"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-500">
          {profile.roleHeadline}
        </p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-slate-100">
          Xin chào, mình là {profile.fullName}
        </h1>
        {profile.tagline && (
          <p className="mt-3 text-sm font-medium italic text-slate-500 dark:text-slate-400">
            {profile.tagline}
          </p>
        )}
        <p className="mx-auto mt-4 max-w-xl text-base text-slate-600 md:mx-0 dark:text-slate-300">
          {profile.bio}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
          <a
            href="#projects"
            className="rounded-lg bg-brand-700 px-5 py-2.5 text-sm font-medium text-white no-underline transition hover:bg-brand-500"
          >
            Xem dự án
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-800 no-underline transition hover:border-brand-500 dark:border-slate-700 dark:text-slate-100"
          >
            Liên hệ
          </a>
          {profile.resumeUrl?.trim() && (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-brand-500/50 px-5 py-2.5 text-sm font-medium text-brand-700 no-underline transition hover:bg-brand-50 dark:text-brand-500 dark:hover:bg-slate-800"
            >
              Tải CV
            </a>
          )}
        </div>

        {profile.socials?.length > 0 && (
          <div className="mt-5 flex flex-wrap justify-center gap-4 text-sm md:justify-start">
            {profile.socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-slate-600 underline decoration-slate-300 underline-offset-4 transition hover:text-brand-700 hover:decoration-brand-500 dark:text-slate-300 dark:decoration-slate-700 dark:hover:text-brand-500"
              >
                {social.label} ↗
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="flex justify-center md:justify-end">
        {showAvatarImage ? (
          <img
            src={profile.avatarUrl}
            alt={profile.fullName}
            onError={() => setImgError(true)}
            className="h-52 w-52 rounded-2xl border border-slate-200 object-cover shadow-md sm:h-60 sm:w-60 dark:border-slate-700"
          />
        ) : (
          <div
            aria-label={`Ảnh đại diện ${profile.fullName}`}
            className="flex h-48 w-48 items-center justify-center rounded-2xl border border-slate-200 bg-gradient-to-br from-brand-500 to-brand-700 text-5xl font-extrabold tracking-tight text-white shadow-md sm:h-56 sm:w-56 dark:border-slate-700"
          >
            {getInitials(profile.fullName)}
          </div>
        )}
      </div>
    </section>
  );
}
