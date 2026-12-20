"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Play } from "lucide-react";
import { logos } from "@/data/content";

const columns = [
  { title: "To do", color: "bg-slate-400", cards: ["Onboarding emails", "Billing page copy"] },
  { title: "In progress", color: "bg-amber-400", cards: ["Roadmap filters", "Dark mode polish", "SSO settings"] },
  { title: "Done", color: "bg-emerald-500", cards: ["Pricing toggle", "Slack sync"] },
];

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay } };

  return (
    <section id="top" className="relative overflow-hidden">
      {/* background glow */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center">
        <div className="h-[32rem] w-[64rem] rounded-full bg-gradient-to-tr from-brand-400/30 via-fuchsia-300/20 to-sky-300/30 blur-3xl dark:from-brand-600/25 dark:via-fuchsia-700/15 dark:to-sky-700/20" />
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24 lg:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <motion.a
            {...fade(0)}
            href="#features"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
          >
            <span className="rounded-full bg-brand-600 px-2 py-0.5 text-xs font-semibold text-white">New</span>
            Async stand-ups are here <ArrowRight className="size-3.5" />
          </motion.a>

          <motion.h1 {...fade(0.1)} className="mt-6 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Plan work your team{" "}
            <span className="bg-gradient-to-r from-brand-600 to-fuchsia-500 bg-clip-text text-transparent dark:from-brand-400 dark:to-fuchsia-400">
              actually finishes
            </span>
          </motion.h1>

          <motion.p {...fade(0.2)} className="mx-auto mt-6 max-w-2xl text-lg text-pretty text-slate-600 sm:text-xl dark:text-slate-400">
            Tasklume brings roadmaps, sprints and protected focus time into one calm workspace — so planning takes minutes, not meetings.
          </motion.p>

          <motion.div {...fade(0.3)} className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#contact" className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700 sm:w-auto">
              Start free <ArrowRight className="size-4" />
            </a>
            <a href="#how" className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 px-6 py-3 font-semibold transition hover:bg-slate-100 sm:w-auto dark:border-slate-700 dark:hover:bg-slate-900">
              <Play className="size-4" /> See how it works
            </a>
          </motion.div>

          <motion.ul {...fade(0.4)} className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
            {["Free for up to 5 people", "No credit card", "Cancel anytime"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check className="size-4 text-emerald-500" /> {t}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Product mock-up */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mx-auto mt-16 max-w-5xl rounded-2xl border border-slate-200 bg-white/80 p-2 shadow-2xl shadow-slate-900/10 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80"
        >
          <div className="rounded-xl border border-slate-100 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
            <div className="flex items-center gap-1.5 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
              <span className="size-3 rounded-full bg-red-400" />
              <span className="size-3 rounded-full bg-amber-400" />
              <span className="size-3 rounded-full bg-emerald-400" />
              <span className="ml-3 text-xs text-slate-400">Sprint 24 · Web app</span>
            </div>
            <div className="grid gap-4 p-4 sm:grid-cols-3">
              {columns.map((col, ci) => (
                <div key={col.title} className={ci > 0 ? "hidden sm:block" : ""}>
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                    <span className={`size-2 rounded-full ${col.color}`} /> {col.title}
                    <span className="text-slate-400">{col.cards.length}</span>
                  </div>
                  <div className="space-y-2">
                    {col.cards.map((c, i) => (
                      <motion.div
                        key={c}
                        initial={reduce ? false : { opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 + ci * 0.15 + i * 0.08 }}
                        className="rounded-lg border border-slate-200 bg-white p-3 text-left text-sm shadow-sm dark:border-slate-800 dark:bg-slate-900"
                      >
                        {c}
                        <div className="mt-2 h-1.5 w-2/3 rounded-full bg-slate-100 dark:bg-slate-800" />
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="mt-16 text-center">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Trusted by 2,000+ product teams</p>
          <ul className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {logos.map((l) => (
              <li key={l} className="text-lg font-bold tracking-tight text-slate-400 dark:text-slate-600">
                {l}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
