import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY_DRAFT = { name: '', email: '', message: '' };

export default function ContactForm({ recipientEmail = '' }) {
  const [savedDraft, setSavedDraft] = useLocalStorage('contact:draft', EMPTY_DRAFT);
  const [errors, setErrors] = useState({});
  const [submittedPayload, setSubmittedPayload] = useState(null);

  const form = {
    ...EMPTY_DRAFT,
    ...(savedDraft && typeof savedDraft === 'object' ? savedDraft : {}),
  };

  function update(e) {
    const { name, value } = e.target;
    setSavedDraft({ ...form, [name]: value });
    setErrors((old) => (old[name] ? { ...old, [name]: undefined } : old));
    if (submittedPayload) setSubmittedPayload(null);
  }

  function submit(e) {
    e.preventDefault();
    const next = {};

    const cleanName = form.name.trim();
    const cleanEmail = form.email.trim();
    const cleanMessage = form.message.trim();

    if (!cleanName) {
      next.name = 'Chưa nhập họ tên (gợi ý: nhập tên đầy đủ của bạn).';
    }
    if (!EMAIL_RE.test(cleanEmail)) {
      next.email = 'Email chưa hợp lệ (gợi ý: ten@example.com).';
    }
    if (cleanMessage.length < 10) {
      next.message = 'Nội dung cần ít nhất 10 ký tự (gợi ý: mô tả ngắn điều bạn muốn trao đổi).';
    }

    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSubmittedPayload({
        name: cleanName,
        email: cleanEmail,
        message: cleanMessage,
      });
      setSavedDraft(EMPTY_DRAFT);
    }
  }

  const mailtoHref =
    submittedPayload && recipientEmail?.trim()
      ? `mailto:${encodeURIComponent(recipientEmail.trim())}?subject=${encodeURIComponent(
          `[Portfolio] Liên hệ từ ${submittedPayload.name}`,
        )}&body=${encodeURIComponent(
          `Người gửi: ${submittedPayload.name} (${submittedPayload.email})\n\n${submittedPayload.message}`,
        )}`
      : '';

  return (
    <form
      className="mx-auto mt-6 flex max-w-md flex-col gap-3 text-left"
      onSubmit={submit}
      noValidate
    >
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-800 dark:text-slate-200">
          Họ tên
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Ví dụ: Nguyễn Văn A"
          value={form.name}
          onChange={update}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        />
        {errors.name && (
          <p id="name-error" className="mt-1 text-sm text-red-600 dark:text-red-400" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-800 dark:text-slate-200">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="ten@example.com"
          value={form.email}
          onChange={update}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        />
        {errors.email && (
          <p id="email-error" className="mt-1 text-sm text-red-600 dark:text-red-400" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-800 dark:text-slate-200">
          Nội dung
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Nhập nội dung bạn muốn trao đổi (tối thiểu 10 ký tự)..."
          value={form.message}
          onChange={update}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        />
        {errors.message && (
          <p id="message-error" className="mt-1 text-sm text-red-600 dark:text-red-400" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="mt-2 cursor-pointer rounded-lg bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-500"
      >
        Gửi
      </button>

      {submittedPayload && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
          <p className="font-medium">Đã gửi. Cảm ơn bạn, {submittedPayload.name}!</p>
          {mailtoHref && (
            <a
              href={mailtoHref}
              className="mt-2 inline-block text-xs font-semibold underline underline-offset-2"
            >
              Mở ứng dụng email để gửi trực tiếp tới {recipientEmail} ↗
            </a>
          )}
        </div>
      )}
    </form>
  );
}
