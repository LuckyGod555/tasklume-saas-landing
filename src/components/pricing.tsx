"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useState } from "react";
import { plans } from "@/data/content";
import { Reveal, SectionHeading } from "./reveal";

type Billing = "monthly" | "yearly";

const defaultPlan = plans.find((p) => p.highlighted)?.name ?? plans[0].name;

export function Pricing() {
  const [billing, setBilling] = useState<Billing>("yearly");
  const [active, setActive] = useState(defaultPlan);

  return (
    <section id="pricing" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Pricing" title="Simple pricing that scales with you" text="Start free. Upgrade when your team grows." />

        <div className="mt-10 flex justify-center">
          <div role="radiogroup" aria-label="Billing period" className="relative inline-flex rounded-full bg-slate-100 p-1 dark:bg-slate-900">
            {(["monthly", "yearly"] as const).map((b) => (
              <button
                key={b}
                role="radio"
                aria-checked={billing === b}
                onClick={() => setBilling(b)}
                className={`relative z-10 rounded-full px-5 py-2 text-sm font-semibold capitalize transition-colors ${
                  billing === b ? "text-slate-900 dark:text-white" : "text-slate-500"
                }`}
              >
                {billing === b && (
                  <motion.span layoutId="billing-pill" className="absolute inset-0 -z-10 rounded-full bg-white shadow dark:bg-slate-700" transition={{ type: "spring", bounce: 0.2, duration: 0.4 }} />
                )}
                {b}
                {b === "yearly" && <span className="ml-1.5 text-xs text-emerald-600 dark:text-emerald-400">−17%</span>}
              </button>
            ))}
          </div>
        </div>

        {/* The highlight follows the hovered / focused plan and falls back to the recommended one */}
        <div
          className="mt-12 grid items-stretch gap-6 lg:grid-cols-3"
          onMouseLeave={() => setActive(defaultPlan)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setActive(defaultPlan);
          }}
        >
          {plans.map((p, i) => {
            const price = billing === "monthly" ? p.monthly : p.yearly;
            const on = active === p.name;
            return (
              <Reveal key={p.name} delay={i * 0.08} className="h-full">
                <article
                  onMouseEnter={() => setActive(p.name)}
                  onFocus={() => setActive(p.name)}
                  className={`relative flex h-full flex-col rounded-2xl p-8 transition-all duration-300 ease-out ${
                    on
                      ? "bg-slate-900 text-white shadow-2xl shadow-brand-600/20 ring-2 ring-brand-500 lg:-translate-y-3 dark:bg-brand-950 dark:ring-brand-400"
                      : "bg-white ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-800"
                  }`}
                >
                  {p.highlighted && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-white">Most popular</span>
                  )}
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <p className={`mt-1 text-sm transition-colors duration-300 ${on ? "text-slate-300" : "text-slate-500 dark:text-slate-400"}`}>{p.description}</p>
                  <div className="mt-6 flex items-baseline gap-1">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={`${p.name}-${price}`}
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 12 }}
                        className="text-5xl font-extrabold tracking-tight"
                      >
                        ${price}
                      </motion.span>
                    </AnimatePresence>
                    <span className={`transition-colors duration-300 ${on ? "text-slate-300" : "text-slate-500"}`}>/ user / mo</span>
                  </div>
                  <p className={`mt-1 h-5 text-xs transition-colors duration-300 ${on ? "text-slate-400" : "text-slate-500"}`}>
                    {price > 0 && billing === "yearly" ? `Billed yearly ($${price * 12} per user)` : price > 0 ? "Billed monthly" : ""}
                  </p>
                  <ul className="mt-6 flex-1 space-y-3 text-sm">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-3">
                        <Check className={`size-5 shrink-0 transition-colors duration-300 ${on ? "text-brand-400" : "text-brand-600 dark:text-brand-400"}`} /> {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className={`mt-8 rounded-lg px-4 py-3 text-center font-semibold transition-colors duration-300 ${
                      on
                        ? "bg-brand-500 text-white hover:bg-brand-400"
                        : "bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700"
                    }`}
                  >
                    {p.cta}
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
