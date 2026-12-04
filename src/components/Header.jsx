import { ThemeToggle } from './ThemeToggle.jsx';

const navLinks = [
  { href: '#projects', label: 'Dự án' },
  { href: '#measurements', label: 'Cảm biến' },
  { href: '#github', label: 'GitHub' },
  { href: '#contact', label: 'Liên hệ' },
];

export function Header() {
  return (
    <header className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
      <a href="#" className="text-lg font-bold tracking-tight text-slate-900 no-underline dark:text-slate-100">
        LinhHoang28
      </a>
      <nav aria-label="Điều hướng chính" className="flex flex-wrap items-center gap-5 text-sm font-medium">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-slate-600 no-underline transition hover:text-brand-700 dark:text-slate-300 dark:hover:text-brand-500"
          >
            {link.label}
          </a>
        ))}
      </nav>
      <ThemeToggle />
    </header>
  );
}
