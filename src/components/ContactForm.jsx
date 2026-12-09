import { useEffect, useRef, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useLanguage } from '../hooks/useLanguage';
import { validateContactField, validateContactForm } from '../lib/contactForm';
import { getRemainingCooldownSeconds, sendContactMessage } from '../services/contact';
import { ArrowUpRightIcon, MailIcon, SendIcon } from './Icons.jsx';

const EMPTY_DRAFT = { name: '', email: '', message: '' };
const MIN_MESSAGE_LENGTH = 10;

export default function ContactForm({ recipientEmail = '' }) {
  const [savedDraft, setSavedDraft] = useLocalStorage('contact:draft', EMPTY_DRAFT);
  const [honeypot, setHoneypot] = useState('');
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState(null);
  const [cooldownSeconds, setCooldownSeconds] = useState(() => getRemainingCooldownSeconds());
  const abortRef = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (cooldownSeconds <= 0) return;
    const timer = setInterval(() => {
      setCooldownSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldownSeconds]);

  const form = {
    ...EMPTY_DRAFT,
    ...(savedDraft && typeof savedDraft === 'object' ? savedDraft : {}),
  };

  const messageLength = form.message.trim().length;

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
    if (cooldownSeconds > 0 || status === 'submitting') return;

    const { errors: next, payload } = validateContactForm(form);
    setTouched({ name: true, email: true, message: true });
    setErrors(next);
    if (!payload) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setStatus('submitting');
    setFeedback(null);
    try {
      const result = await sendContactMessage(payload, {
        fallbackEmail: recipientEmail,
        honeypot,
        signal: controller.signal,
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
      setCooldownSeconds(getRemainingCooldownSeconds());
    } catch (err) {
      if (err?.name === 'AbortError') return;
      if (err?.errorKey === 'errors.cooldown') {
        setCooldownSeconds(err.vars?.seconds ?? getRemainingCooldownSeconds());
      }
      setStatus('error');
      setFeedback(
        err?.errorKey ? { key: err.errorKey, vars: err.vars } : { key: 'form.sendFailed' },
      );
    }
  }

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-100 dark:focus:bg-slate-900';
  const isDisabled = status === 'submitting' || cooldownSeconds > 0;

  return (
    <form
      className="mt-5 flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-white p-6 text-left shadow-sm sm:p-7 dark:border-slate-700/80 dark:bg-slate-800/90"
      onSubmit={submit}
      noValidate
    >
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
        <div className="mb-1 flex items-center justify-between gap-2">
          <label htmlFor="message" className="block text-sm font-medium text-slate-800 dark:text-slate-200">{t('form.messageLabel')}</label>
          <span
            className={`font-mono text-xs ${
              messageLength >= MIN_MESSAGE_LENGTH
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {t('form.charCount', { count: messageLength, min: MIN_MESSAGE_LENGTH })}
          </span>
        </div>
        <textarea id="message" name="message" rows={4} placeholder={t('form.messagePlaceholder')} value={form.message} onChange={update} onBlur={handleBlur} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} className={inputClass} />
        {errors.message && <p id="message-error" className="mt-1 text-sm text-red-600 dark:text-red-400" role="alert">{t(errors.message)}</p>}
      </div>

      <button type="submit" disabled={isDisabled} className="mt-1 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-brand-700/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 dark:focus-visible:ring-offset-slate-800">
        <SendIcon className="h-4 w-4" />
        <span>
          {status === 'submitting'
            ? t('form.submitting')
            : cooldownSeconds > 0
              ? t('form.cooldownButton', { seconds: cooldownSeconds })
              : t('form.submit')}
        </span>
      </button>

      {recipientEmail && (
        <p className="flex justify-center text-xs">
          <a
            href={`mailto:${recipientEmail}`}
            className="inline-flex items-center gap-1.5 font-mono text-brand-700 no-underline hover:underline dark:text-brand-500"
          >
            <MailIcon className="h-3.5 w-3.5" />
            <span>{recipientEmail}</span>
          </a>
        </p>
      )}

      <div aria-live="polite" className="min-h-4">
        {status === 'success' && feedback && (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
            <p className="font-medium">
              {feedback.mode === 'endpoint' ? t('form.sentSuccess', { name: feedback.name }) : t('form.mailtoReady', { email: feedback.targetEmail })}
            </p>
            {feedback.mailtoHref && (
              <a href={feedback.mailtoHref} className="mt-2 inline-flex items-center gap-1 text-xs font-semibold underline underline-offset-2">
                <span>{t('form.openMailApp')}</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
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
