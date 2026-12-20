import { navLinks } from "@/data/content";
import { Logo } from "./header";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 pt-10 pb-24 sm:px-6 md:flex-row md:pr-24 md:pb-10">
        <Logo />
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-6 text-sm text-slate-600 dark:text-slate-400">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-slate-900 dark:hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
        <p className="text-center text-sm text-slate-500">
          © 2026 Tasklume · Demo project, fictional brand
        </p>
      </div>
    </footer>
  );
}
