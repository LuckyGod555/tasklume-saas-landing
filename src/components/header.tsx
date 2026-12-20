"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { navLinks } from "@/data/content";
import { ThemeToggle } from "./theme-toggle";

export function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2 text-lg font-bold">
      <span className="flex size-8 items-center justify-center rounded-lg bg-brand-600 text-white">
        <Sparkles className="size-4" />
      </span>
      Tasklume
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Section to scroll to once the mobile menu has finished collapsing.
  // Scrolling while the menu animates gets interrupted by the layout shift.
  const pendingHref = useRef<string | null>(null);

  const onMobileLink = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    pendingHref.current = e.currentTarget.getAttribute("href");
    setOpen(false);
  };

  const scrollToPending = () => {
    const href = pendingHref.current;
    pendingHref.current = null;
    if (!href) return;
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    history.pushState(null, "", href);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape and when resizing to desktop
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled || open
          ? "border-slate-200 bg-white/80 backdrop-blur-lg dark:border-slate-800 dark:bg-slate-950/80"
          : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-700 md:inline-block"
          >
            Get started
          </a>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-lg md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence onExitComplete={scrollToPending}>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-slate-200 md:hidden dark:border-slate-800"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} onClick={onMobileLink} className="rounded-lg px-3 py-2 font-medium hover:bg-slate-100 dark:hover:bg-slate-900">
                  {l.label}
                </a>
              ))}
              <a href="#contact" onClick={onMobileLink} className="mt-2 rounded-lg bg-brand-600 px-3 py-2.5 text-center font-semibold text-white">
                Get started
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
