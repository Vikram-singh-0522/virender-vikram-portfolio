"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }
  if (sent) return (
    <div className="glass grid min-h-[480px] place-items-center rounded-3xl p-8 text-center">
      <div><CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" /><h2 className="mt-6 font-display text-2xl font-semibold">Message prepared.</h2><p className="mt-3 max-w-sm text-sm leading-6 text-slate-500">Thank you for reaching out. Connect this form to Formspree, Resend, or your preferred endpoint before launch.</p><button onClick={() => setSent(false)} className="mt-6 text-sm font-semibold text-blue-500">Send another message</button></div>
    </div>
  );
  return (
    <form onSubmit={handleSubmit} className="glass rounded-3xl p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" placeholder="Your name" />
        <Field label="Email" name="email" type="email" placeholder="you@company.com" />
      </div>
      <div className="mt-5"><Field label="Company" name="company" placeholder="Company or organization" /></div>
      <label className="mt-5 block"><span className="mb-2 block text-xs font-semibold">Message</span><textarea name="message" required rows={7} placeholder="Tell me about the opportunity, challenge, or idea..." className="w-full resize-none rounded-2xl border bg-white/40 px-4 py-3 text-sm outline-none transition placeholder:text-slate-500 focus:border-blue-500 dark:bg-slate-950/30" /></label>
      <button type="submit" className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-4 text-sm font-semibold text-white transition hover:bg-blue-500">Send message <ArrowRight className="h-4 w-4" /></button>
    </form>
  );
}

function Field({ label, name, type = "text", placeholder }: { label: string; name: string; type?: string; placeholder: string }) {
  return <label className="block"><span className="mb-2 block text-xs font-semibold">{label}</span><input name={name} type={type} required placeholder={placeholder} className="w-full rounded-2xl border bg-white/40 px-4 py-3 text-sm outline-none transition placeholder:text-slate-500 focus:border-blue-500 dark:bg-slate-950/30" /></label>;
}
