import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/ui";
import { labItems } from "@/lib/data";

export const metadata: Metadata = { title: "Analytics Lab", description: "A showcase of dashboards, SQL, measurement frameworks, tracking plans, architectures, and experimentation systems." };

export default function AnalyticsLabPage() {
  return (
    <>
      <PageHero eyebrow="Analytics lab" title="Where frameworks become working systems." copy="A curated workspace for the artifacts behind high-quality analytics: reusable patterns, reference architectures, and decision tools." />
      <section className="section-pad pt-4">
        <div className="page-shell grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {labItems.map(({ icon: Icon, title, code, text }, i) => (
            <Reveal key={title} delay={i * .04} className={`glass grain-card rounded-3xl p-6 ${i === 0 || i === 5 ? "md:col-span-2" : ""}`}>
              <div className="flex items-start justify-between"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan-500/10 text-cyan-500"><Icon className="h-5 w-5" /></span><span className="font-mono text-[9px] text-slate-500">LAB.0{i + 1}</span></div>
              <p className="mt-10 font-mono text-[9px] uppercase tracking-[.16em] text-blue-500">{code}</p><h2 className="mt-3 font-display text-xl font-semibold">{title}</h2><p className="mt-3 text-sm leading-6 text-slate-500">{text}</p>
              <div className="mt-8 flex h-20 items-end gap-1.5 border-t pt-5">{[38, 64, 46, 81, 58, 92, 72].map((h, j) => <span key={j} style={{ height: `${h}%` }} className="flex-1 rounded-sm bg-gradient-to-t from-blue-500/25 to-cyan-400/70" />)}</div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section-pad border-y">
        <div className="page-shell grid gap-10 lg:grid-cols-2">
          <Reveal><p className="eyebrow">Sample SQL pattern</p><h2 className="heading mt-5">Questions first. Queries second.</h2><p className="body-copy mt-6">Every technical artifact in the lab starts from a decision, defines its grain and assumptions, and makes quality visible.</p></Reveal>
          <Reveal className="overflow-hidden rounded-3xl border bg-[#07101f] text-slate-300 shadow-2xl">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4"><span className="h-2.5 w-2.5 rounded-full bg-rose-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /><span className="ml-3 font-mono text-[9px] text-slate-500">activation_funnel.sql</span></div>
            <pre className="overflow-x-auto p-6 font-mono text-xs leading-7"><code><span className="text-violet-400">WITH</span> journey <span className="text-violet-400">AS</span> ({"\n  "}<span className="text-violet-400">SELECT</span>{"\n    "}user_id,{"\n    "}event_name,{"\n    "}event_timestamp{"\n  "}<span className="text-violet-400">FROM</span> `analytics.events_*`{"\n  "}<span className="text-violet-400">WHERE</span> event_name <span className="text-violet-400">IN</span> ({"\n    "}<span className="text-emerald-300">&apos;signup&apos;</span>, <span className="text-emerald-300">&apos;aha_moment&apos;</span>, <span className="text-emerald-300">&apos;activated&apos;</span>{"\n  "}){"\n"}<span className="text-violet-400">SELECT</span> * <span className="text-violet-400">FROM</span> journey;</code></pre>
          </Reveal>
        </div>
      </section>
    </>
  );
}
