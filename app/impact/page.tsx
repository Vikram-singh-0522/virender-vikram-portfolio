import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Reveal, SectionHeading } from "@/components/ui";
import { impactAreas, metrics } from "@/lib/data";
import { MetricCard } from "@/components/cards";

export const metadata: Metadata = { title: "Business Impact", description: "Quantified revenue, operational, product, and customer experience impact." };

export default function ImpactPage() {
  return (
    <>
      <PageHero eyebrow="Business impact" title="Evidence over adjectives." copy="Analytics leadership is most valuable when it changes what the organization does and improves what the customer experiences." />
      <section className="section-pad pt-4">
        <div className="page-shell grid gap-4 lg:grid-cols-2">
          {impactAreas.map(({ icon: Icon, label, value, text, points }, i) => (
            <Reveal key={label} delay={i * .05} className="glass grain-card rounded-3xl p-7 sm:p-9">
              <div className="flex items-start justify-between"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-500/10 text-blue-500"><Icon className="h-5 w-5" /></span><span className="font-display text-4xl font-semibold tracking-tight">{value}</span></div>
              <p className="eyebrow mt-10">{label}</p><p className="mt-4 max-w-lg text-base leading-7 text-slate-500 dark:text-slate-400">{text}</p>
              <div className="mt-8 grid gap-2 sm:grid-cols-3">{points.map((point) => <div key={point} className="rounded-xl border px-3 py-3 text-center text-[11px] font-medium">{point}</div>)}</div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section-pad border-y">
        <div className="page-shell"><SectionHeading eyebrow="Scale of delivery" title="Capability built across the system." /><div className="glass mt-14 grid overflow-hidden rounded-3xl sm:grid-cols-2 lg:grid-cols-5">{metrics.map((m) => <MetricCard key={m.label} {...m} />)}</div></div>
      </section>
      <section className="section-pad">
        <div className="page-shell grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <SectionHeading eyebrow="Impact model" title="From trusted signals to measurable movement." />
          <Reveal className="grid gap-3">
            {["Instrument the right behaviors", "Create a trusted interpretation layer", "Embed insight in decision rituals", "Test the highest-value actions", "Scale what produces durable movement"].map((step, i) => <div key={step} className="glass flex items-center gap-5 rounded-2xl p-5"><span className="font-mono text-xs text-blue-500">0{i + 1}</span><span className="text-sm font-semibold">{step}</span><span className="ml-auto h-px w-12 bg-gradient-to-r from-blue-500 to-cyan-500" /></div>)}
          </Reveal>
        </div>
      </section>
    </>
  );
}
