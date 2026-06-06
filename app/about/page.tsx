import type { Metadata } from "next";
import { ArrowRight, BrainCircuit, Compass, Gem, Scale, UsersRound } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Reveal, SectionHeading } from "@/components/ui";
import { capabilities, experience } from "@/lib/data";

export const metadata: Metadata = { title: "About", description: "The career story, leadership philosophy, and AI product vision of Virender Vikram Singh." };

export default function AboutPage() {
  const values = [
    { icon: Compass, title: "Clarity over complexity", text: "The value of analysis is the quality of the decision it improves." },
    { icon: Scale, title: "Trust by design", text: "Governance, quality, and transparency belong inside the system, not around it." },
    { icon: UsersRound, title: "Influence through partnership", text: "Durable change is built with product, marketing, engineering, and leadership." },
    { icon: Gem, title: "Outcomes over activity", text: "Measure success in customer and business movement, not analytical volume." },
  ];
  return (
    <>
      <PageHero eyebrow="About" title="A translator between data, product, and growth." copy="I combine strategic leadership with hands-on technical depth to make analytics a competitive operating capability." />
      <section className="section-pad pt-4">
        <div className="page-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <Reveal><p className="eyebrow">Professional biography</p><h2 className="mt-5 font-display text-3xl font-semibold tracking-tight">Making complex systems useful to the people running the business.</h2></Reveal>
          <Reveal className="space-y-6 text-base leading-8 text-slate-500 dark:text-slate-400">
            <p>Over more than a decade, I&apos;ve worked at the intersection of customer behavior, product design, marketing performance, and data architecture. My focus has stayed consistent: build trusted measurement systems and use them to create meaningful commercial movement.</p>
            <p>I lead across strategy and execution. That can mean aligning an executive team around a north star, shaping a measurement roadmap, challenging a data model, guiding an implementation, or turning an experiment readout into the next product decision.</p>
            <p>My strongest work happens where ambiguity is high, stakeholders are varied, and analytics needs to become more than a reporting function. I bring structure, shared language, and a bias toward measurable action.</p>
          </Reveal>
        </div>
      </section>
      <section className="section-pad border-y">
        <div className="page-shell">
          <SectionHeading eyebrow="Career story" title="Built layer by layer." copy="From implementation detail to enterprise analytics leadership, each chapter added a different view of how data creates value." />
          <div className="mt-16">
            {experience.map((item, i) => (
              <Reveal key={item.period} className="grid gap-4 border-t py-8 sm:grid-cols-[160px_1fr] lg:grid-cols-[200px_1fr_1fr]">
                <p className="font-mono text-xs text-blue-500">{item.period}</p>
                <div><p className="text-xs text-slate-500">{item.company}</p><h3 className="mt-2 font-display text-xl font-semibold">{item.role}</h3></div>
                <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">{item.summary}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="page-shell">
          <SectionHeading eyebrow="Core values" title="How I lead the work." />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{values.map(({ icon: Icon, title, text }) => <Reveal key={title} className="glass rounded-3xl p-6"><Icon className="h-5 w-5 text-blue-500" /><h3 className="mt-8 font-display text-lg font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-500">{text}</p></Reveal>)}</div>
        </div>
      </section>
      <section className="section-pad border-y">
        <div className="page-shell grid gap-12 lg:grid-cols-2">
          <Reveal><p className="eyebrow">The next horizon</p><h2 className="heading mt-5">AI product management, grounded in value.</h2><p className="body-copy mt-6">My roadmap extends analytics leadership into responsible AI product strategy: identifying valuable decisions, evaluating data readiness, designing human-centered workflows, and measuring adoption beyond novelty.</p><Link href="/contact" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-500">Discuss AI product opportunities <ArrowRight className="h-4 w-4" /></Link></Reveal>
          <Reveal className="glass rounded-3xl p-7">
            <BrainCircuit className="h-7 w-7 text-violet-500" />
            <div className="mt-8 space-y-5">{["Discover high-value decisions and unmet user needs", "Assess data, model, governance, and workflow readiness", "Prototype intelligent experiences with human oversight", "Scale through adoption, trust, and measurable outcomes"].map((item, i) => <div key={item} className="flex gap-4 border-t pt-5"><span className="font-mono text-[10px] text-violet-500">0{i + 1}</span><p className="text-sm">{item}</p></div>)}</div>
          </Reveal>
        </div>
      </section>
      <section className="section-pad">
        <div className="page-shell"><p className="eyebrow">Technical canvas</p><div className="mt-7 flex flex-wrap gap-2">{capabilities.map((item) => <span key={item} className="rounded-full border bg-white/30 px-4 py-2 text-xs text-slate-600 dark:bg-white/[.02] dark:text-slate-300">{item}</span>)}</div></div>
      </section>
    </>
  );
}
