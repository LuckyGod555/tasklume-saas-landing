"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ChevronDown, Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { submitLead, teamSizes, validateContact, type ContactErrors, type ContactInput } from "@/lib/contact";
import { Reveal } from "./reveal";

const empty: ContactInput = { name: "", email: "", teamSize: "", message: "" };
type Status = "idle" | "sending" | "success" | "error";

const inputCls =
  "mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:ring-2 focus:ring-brand-500 dark:bg-slate-900 dark:text-white";

export function Contact() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const set = (k: keyof ContactInput) => (e: { target: { value: string } }) => {
    const next = { ...values, [k]: e.target.value };
    setValues(next);
    if (touched[k]) setErrors(validateContact(next));
  };
  const blur = (k: keyof ContactInput) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validateContact(values));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validateContact(values);
    setErrors(errs);
    setTouched({ name: true, email: true, teamSize: true, message: true });
    if (Object.keys(errs).length) {
      document.getElementById(`contact-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      await submitLead(values);
      setStatus("success");
      setValues(empty);
      setTouched({});
    } catch {
      setStatus("error");
    }
  }

  const err = (k: keyof ContactInput) => (touched[k] ? errors[k] : undefined);
  const border = (k: keyof ContactInput) =>
    err(k) ? "border-red-400 dark:border-red-500" : "border-slate-300 dark:border-slate-700";

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-violet-700 text-white shadow-xl shadow-brand-600/20 ring-1 ring-slate-200 lg:grid-cols-2 dark:shadow-none dark:from-brand-900 dark:to-brand-950 dark:ring-1 dark:ring-brand-900">
          <Reveal className="relative p-8 sm:p-12">
            <div aria-hidden className="absolute -top-24 -left-24 size-72 rounded-full bg-fuchsia-400/40 blur-3xl dark:bg-brand-600/40" />
            <div className="relative">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Ready to plan your next sprint?</h2>
              <p className="mt-4 text-lg text-brand-100 dark:text-slate-300">
                Tell us about your team and we&apos;ll set up a workspace with your GitHub and calendar already connected.
              </p>
              <ul className="mt-8 space-y-3 text-brand-100 dark:text-slate-300">
                {["Personal onboarding call", "Import from Jira, Linear or Trello", "Reply within one business day"].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <CheckCircle2 className="size-5 text-white dark:text-brand-400" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="bg-white p-8 text-slate-900 sm:p-12 dark:bg-slate-950 dark:text-white">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex h-full flex-col items-center justify-center py-12 text-center" role="status">
                  <CheckCircle2 className="size-14 text-emerald-500" />
                  <h3 className="mt-4 text-2xl font-bold">Thanks — we&apos;ll be in touch!</h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-400">Expect a reply within one business day.</p>
                  <button onClick={() => setStatus("idle")} className="mt-6 font-semibold text-brand-600 hover:underline dark:text-brand-400">
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" exit={{ opacity: 0 }} onSubmit={onSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="name" label="Name" error={err("name")}>
                      <input id="contact-name" autoComplete="name" value={values.name} onChange={set("name")} onBlur={blur("name")} aria-invalid={!!err("name")} aria-describedby={err("name") ? "contact-name-error" : undefined} className={`${inputCls} ${border("name")}`} placeholder="Jane Doe" />
                    </Field>
                    <Field id="email" label="Work email" error={err("email")}>
                      <input id="contact-email" type="email" autoComplete="email" value={values.email} onChange={set("email")} onBlur={blur("email")} aria-invalid={!!err("email")} aria-describedby={err("email") ? "contact-email-error" : undefined} className={`${inputCls} ${border("email")}`} placeholder="jane@company.com" />
                    </Field>
                  </div>
                  <Field id="teamSize" label="Team size" error={err("teamSize")}>
                    <div className="relative">
                      <select id="contact-teamSize" value={values.teamSize} onChange={set("teamSize")} onBlur={blur("teamSize")} aria-invalid={!!err("teamSize")} aria-describedby={err("teamSize") ? "contact-teamSize-error" : undefined} className={`${inputCls} ${border("teamSize")} cursor-pointer appearance-none pr-10`}>
                        <option value="" disabled>
                          Select…
                        </option>
                        {teamSizes.map((s) => (
                          <option key={s} value={s}>
                            {s} people
                          </option>
                        ))}
                      </select>
                      <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-slate-400 dark:text-slate-500">
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </Field>
                  <Field id="message" label="What are you hoping to improve?" error={err("message")}>
                    <textarea id="contact-message" rows={4} value={values.message} onChange={set("message")} onBlur={blur("message")} aria-invalid={!!err("message")} aria-describedby={err("message") ? "contact-message-error" : undefined} className={`${inputCls} ${border("message")} resize-y`} placeholder="Our sprint planning takes half a day…" />
                  </Field>

                  {status === "error" && (
                    <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950/50 dark:text-red-300">
                      Something went wrong. Please try again.
                    </p>
                  )}

                  <button type="submit" disabled={status === "sending"} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70">
                    {status === "sending" ? (
                      <>
                        <Loader2 className="size-4 animate-spin" /> Sending…
                      </>
                    ) : (
                      <>
                        <Send className="size-4" /> Request a demo
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-slate-500">Demo form — data is validated but not stored.</p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={`contact-${id}`} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`contact-${id}-error`} className="mt-1.5 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
