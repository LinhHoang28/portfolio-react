export function Hero() {
  return (
    <section id="hero" className="py-12 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-500">
        Portfolio cá nhân
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-slate-100">
        Xin chào, mình là Linh
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-base text-slate-600 dark:text-slate-300">
        Mình quan tâm đến hệ thống nhúng, mô phỏng kỹ thuật, xử lý tín hiệu và phát triển web với React.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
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
      </div>
    </section>
  );
}
