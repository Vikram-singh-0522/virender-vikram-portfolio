import type { Metadata } from "next";
import { Download, Github, Linkedin } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/ui";
import { capabilities, experience } from "@/lib/data";

export const metadata: Metadata = { title: "Resume", description: "Resume for Virender Vikram Singh, Lead Digital and Product Analytics professional." };

export default function ResumePage() {
  return (
    <>
      <PageHero eyebrow="Resume" title="Leadership, systems, and measurable outcomes." copy="A concise, downloadable view of the experience, capabilities, and impact behind my analytics leadership." >
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/virender-vikram-singh-resume.pdf" download className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white"><Download className="h-4 w-4" /> Download PDF</a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold"><Linkedin className="h-4 w-4" /> LinkedIn</a>
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold"><Github className="h-4 w-4" /> GitHub</a>
        </div>
      </PageHero>
      <section className="section-pad pt-4">
        <Reveal className="page-shell glass mb-8 overflow-hidden rounded-[32px] p-3 sm:p-5">
          <div className="flex items-center justify-between border-b px-3 pb-4">
            <div><p className="text-sm font-semibold">Virender Vikram Singh — Resume</p><p className="mt-1 font-mono text-[9px] uppercase tracking-widest text-slate-500">Embedded PDF viewer</p></div>
            <a href="/virender-vikram-singh-resume.pdf" target="_blank" className="text-xs font-semibold text-blue-500">Open PDF</a>
          </div>
          <iframe title="Virender Vikram Singh resume" src="/virender-vikram-singh-resume.pdf#view=FitH" className="mt-4 h-[72vh] min-h-[620px] w-full rounded-2xl bg-white" />
        </Reveal>
        <Reveal className="page-shell glass rounded-[32px] p-4 sm:p-8">
          <div className="mx-auto max-w-4xl bg-white px-6 py-10 text-slate-900 shadow-2xl sm:px-10 lg:px-14">
            <div className="border-b border-slate-200 pb-7"><h2 className="font-display text-3xl font-bold">Virender Vikram Singh</h2><p className="mt-2 text-sm font-semibold text-blue-600">Lead Digital Analytics / Product Analytics</p><p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600">Transforming product, marketing, and customer data into measurable business growth through analytics strategy, experimentation, data intelligence, and AI.</p></div>
            <ResumeSection title="Experience">{experience.map((item) => <div key={item.period} className="grid gap-2 border-b border-slate-100 py-5 sm:grid-cols-[130px_1fr]"><span className="font-mono text-[10px] text-slate-500">{item.period}</span><div><h3 className="text-sm font-bold">{item.role}</h3><p className="mt-1 text-xs text-blue-600">{item.company}</p><p className="mt-2 text-xs leading-5 text-slate-600">{item.impact}</p></div></div>)}</ResumeSection>
            <ResumeSection title="Core capabilities"><div className="flex flex-wrap gap-2">{capabilities.map((item) => <span key={item} className="rounded border border-slate-200 px-2.5 py-1 text-[10px] text-slate-600">{item}</span>)}</div></ResumeSection>
            <ResumeSection title="Education & credentials"><p className="text-xs leading-6 text-slate-600">Add degree, university, analytics platform certifications, and relevant product or AI credentials here.</p></ResumeSection>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function ResumeSection({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="pt-7"><h2 className="font-mono text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">{title}</h2><div className="mt-3">{children}</div></section>;
}
