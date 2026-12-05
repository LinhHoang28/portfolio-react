import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useLanguage } from '../hooks/useLanguage';
import { validateContactField, validateContactForm } from '../lib/contactForm';
import { sendContactMessage } from '../services/contact';

const EMPTY_DRAFT = { name: '', email: '', message: '' };

export default function ContactForm({ recipientEmail = '' }) {
  const [savedDraft, setSavedDraft] = useLocalStorage('contact:draft', EMPTY_DRAFT);
  const [honeypot, setHoneypot] = useState('');
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState(null);
  const { t } = useLanguage();

  const form = {
    ...EMPTY_DRAFT,
    ...(savedDraft && typeof savedDraft === 'object' ? savedDraft : {}),
  };

  function update(e) {
    const { name, value } = e.target;
    setSavedDraft({ ...form, [name]: value });
    if (touched[name]) {
      setErrors((old) => ({ ...old, [name]: validateContactField(name, value) }));
    }
    if (status !== 'idle') {
      setStatus('idle');
      setFeedback(null);
    }
  }

  function handleBlur(e) {
    const { name, value } = e.target;
    setTouched((old) => ({ ...old, [name]: true }));
    setErrors((old) => ({ ...old, [name]: validateContactField(name, value) }));
  }

  async function submit(e) {
    e.preventDefault();
    const { errors: next, payload } = validateContactForm(form);
    setTouched({ name: true, email: true, message: true });
    setErrors(next);
    if (!payload) return;

    setStatus('submitting');
    setFeedback(null);
    try {
      const result = await sendContactMessage(payload, {
        fallbackEmail: recipientEmail,
        honeypot,
      });
      if (result.mode === 'unconfigured') {
        setStatus('unconfigured');
        setFeedback({ key: 'form.unconfigured' });
        return;
      }
      setStatus('success');
      setFeedback({
        name: payload.name,
        mode: result.mode,
        mailtoHref: result.mailtoHref,
        targetEmail: result.targetEmail,
      });
      setSavedDraft(EMPTY_DRAFT);
      setTouched({});
    } catch (err) {
      setStatus('error');
      setFeedback(
        err?.errorKey ? { key: err.errorKey, vars: err.vars } : { key: 'form.sendFailed' },
      );
    }
  }

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100';

  return (
    <form className="mx-auto mt-6 flex max-w-md flex-col gap-3 text-left" onSubmit={submit} noValidate>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-800 dark:text-slate-200">{t('form.nameLabel')}</label>
        <input id="name" name="name" type="text" placeholder={t('form.namePlaceholder')} value={form.name} onChange={update} onBlur={handleBlur} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} className={inputClass} />
        {errors.name && <p id="name-error" className="mt-1 text-sm text-red-600 dark:text-red-400" role="alert">{t(errors.name)}</p>}
      </div>

      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-800 dark:text-slate-200">{t('form.emailLabel')}</label>
        <input id="email" name="email" type="email" placeholder={t('form.emailPlaceholder')} value={form.email} onChange={update} onBlur={handleBlur} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} className={inputClass} />
        {errors.email && <p id="email-error" className="mt-1 text-sm text-red-600 dark:text-red-400" role="alert">{t(errors.email)}</p>}
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-800 dark:text-slate-200">{t('form.messageLabel')}</label>
        <textarea id="message" name="message" rows={4} placeholder={t('form.messagePlaceholder')} value={form.message} onChange={update} onBlur={handleBlur} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} className={inputClass} />
        {errors.message && <p id="message-error" className="mt-1 text-sm text-red-600 dark:text-red-400" role="alert">{t(errors.message)}</p>}
      </div>

      <button type="submit" disabled={status === 'submitting'} className="mt-2 cursor-pointer rounded-lg bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-60">
        {status === 'submitting' ? t('form.submitting') : t('form.submit')}
      </button>

      <div aria-live="polite" className="min-h-4">
        {status === 'success' && feedback && (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
            <p className="font-medium">
              {feedback.mode === 'endpoint' ? t('form.sentSuccess', { name: feedback.name }) : t('form.mailtoReady', { email: feedback.targetEmail })}
            </p>
            {feedback.mailtoHref && (
              <a href={feedback.mailtoHref} className="mt-2 inline-block text-xs font-semibold underline underline-offset-2">
                {t('form.openMailApp')}
              </a>
            )}
          </div>
        )}
        {(status === 'error' || status === 'unconfigured') && feedback && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300">
            <p>{t(feedback.key, feedback.vars)}</p>
          </div>
        )}
      </div>
    </form>
  );
}
