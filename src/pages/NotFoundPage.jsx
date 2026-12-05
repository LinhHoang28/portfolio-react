import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage.js';

export function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto max-w-xl py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-500">
        {t('detail.notFoundCode')}
      </p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-slate-100">
        {t('detail.notFoundTitle')}
      </h1>
      <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
        {t('detail.notFoundDesc')}
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-lg bg-brand-700 px-5 py-2.5 text-sm font-medium text-white no-underline transition hover:bg-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
      >
        {t('common.backHome')}
      </Link>
    </section>
  );
}
