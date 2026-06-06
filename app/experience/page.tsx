import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/ui";
import { experience } from "@/lib/data";

export const metadata: Metadata = { title: "Experience", description: "Professional experience in digital analytics, product analytics, experimentation, and data intelligence." };

export default function ExperiencePage() {
  return (
    <>
      <PageHero eyebrow="Experience" title="A decade of building analytics that gets used." copy="An editable career timeline showing the scope, leadership, and commercial impact behind the role titles." />
      <section className="section-pad pt-4">
        <div className="page-shell relative">
          <div className="absolute bottom-0 left-[11px] top-4 w-px bg-gradient-to-b from-blue-500 via-cyan-500 to-transparent lg:left-[255px]" />
          <div className="space-y-12">
            {experience.map((item, i) => (
              <Reveal key={item.period} className="relative grid gap-6 pl-10 lg:grid-cols-[220px_1fr] lg:gap-14 lg:pl-0">
                <div className="lg:text-right"><span className="font-mono text-[11px] text-blue-500">{item.period}</span><p className="mt-2 text-xs text-slate-500">{item.company}</p></div>
                <span className="absolute left-[5px] top-1.5 h-3 w-3 rounded-full border-2 border-blue-500 bg-[var(--background)] shadow-[0_0_20px_#3b82f6] lg:left-[249px]" />
                <article className="glass rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row"><div><p className="eyebrow">Role 0{i + 1}</p><h2 className="mt-3 font-display text-2xl font-semibold">{item.role}</h2></div><span className="h-fit rounded-full border px-3 py-1 font-mono text-[9px] uppercase tracking-widest text-emerald-500">Leadership scope</span></div>
                  <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-500 dark:text-slate-400">{item.summary}</p>
                  <div className="mt-7 grid gap-3">{item.achievements.map((achievement) => <div key={achievement} className="flex gap-3 text-sm"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" /><span>{achievement}</span></div>)}</div>
                  <div className="mt-8 rounded-2xl border bg-blue-500/[.06] p-4"><p className="font-mono text-[9px] uppercase tracking-widest text-blue-500">Business impact</p><p className="mt-2 text-sm font-medium">{item.impact}</p></div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
