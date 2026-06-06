import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Pill, Reveal } from "@/components/ui";
import { projects } from "@/lib/data";

export const metadata: Metadata = { title: "Projects", description: "Selected analytics strategy, implementation, optimization, and intelligence projects." };

export default function ProjectsPage() {
  return (
    <>
      <PageHero eyebrow="Selected projects" title="Complex problems, made actionable." copy="Representative portfolio briefs. Company names and sensitive details are generalized; the decision logic and delivery pattern remain real." />
      <section className="section-pad pt-4">
        <div className="page-shell grid gap-5 lg:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * .05} className="glass grain-card rounded-3xl p-6 sm:p-8">
              <div className="flex items-start justify-between"><span className="font-mono text-[10px] text-blue-500">PROJECT / 0{i + 1}</span><ArrowUpRight className="h-5 w-5 text-slate-500" /></div>
              <h2 className="mt-7 font-display text-2xl font-semibold tracking-tight">{project.title}</h2>
              <div className="mt-7 grid gap-5 text-sm">
                <Detail label="Problem" text={project.problem} />
                <Detail label="Objective" text={project.objective} />
                <Detail label="My role" text={project.role} />
                <Detail label="Approach" text={project.approach} />
                <Detail label="Challenge" text={project.challenge} />
              </div>
              <div className="mt-7 rounded-2xl border bg-blue-500/[.06] p-5"><p className="eyebrow">Result & business impact</p><p className="mt-3 text-sm font-semibold">{project.result}</p><p className="mt-2 text-sm text-slate-500">{project.impact}</p></div>
              <div className="mt-6 flex flex-wrap gap-2">{project.tools.map((tool) => <Pill key={tool}>{tool}</Pill>)}</div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

function Detail({ label, text }: { label: string; text: string }) {
  return <div className="grid gap-2 border-t pt-4 sm:grid-cols-[100px_1fr]"><span className="font-mono text-[9px] uppercase tracking-widest text-slate-500">{label}</span><p className="leading-6 text-slate-600 dark:text-slate-300">{text}</p></div>;
}
