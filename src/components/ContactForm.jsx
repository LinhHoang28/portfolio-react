import { useState } from 'react';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function update(e) {
    const { name, value } = e.target;
    setForm((old) => ({ ...old, [name]: value }));
    setErrors((old) => (old[name] ? { ...old, [name]: undefined } : old));
    if (sent) setSent(false);
  }

  function submit(e) {
    e.preventDefault();
    const next = {};

    if (!form.name.trim()) {
      next.name = 'Chưa nhập họ tên (gợi ý: nhập tên đầy đủ của bạn).';
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      next.email = 'Email chưa hợp lệ (gợi ý: ten@example.com).';
    }

    setErrors(next);
    setSent(Object.keys(next).length === 0);
  }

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

      <button
        type="submit"
        className="mt-2 cursor-pointer rounded-lg bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-500"
      >
        Gửi
      </button>
      {sent && (
        <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
          Đã gửi. Cảm ơn bạn!
        </p>
      )}
    </form>
  );
}
