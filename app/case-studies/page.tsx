import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Pill, Reveal } from "@/components/ui";
import { cases } from "@/lib/data";

export const metadata: Metadata = { title: "Case Studies", description: "Detailed case studies spanning GA4, Adobe Analytics, BigQuery, product analytics, experimentation, attribution, and server-side tagging." };

const details: Record<string, { challenge: string; architecture: string; implementation: string[]; lessons: string }> = {
  "ga4-migration": { challenge: "Migrate a complex measurement estate while preserving business-critical continuity and improving the quality of the underlying model.", architecture: "Web and app event streams → governed collection layer → GA4 properties → BigQuery raw export → semantic models → executive and operational BI.", implementation: ["Audited legacy use cases and report dependencies", "Designed event taxonomy, identity, and governance standards", "Built dual-run QA and reconciliation controls", "Enabled BigQuery activation and stakeholder adoption"], lessons: "Migration creates value only when it improves decisions, not when it simply reproduces the old platform." },
  "adobe-analytics": { challenge: "Reduce implementation drift and restore confidence in high-value digital journey reporting.", architecture: "Experience data layer → Adobe Launch rules → Analytics report suites → classifications and processing rules → workspace and BI consumption.", implementation: ["Created a solution design reference and ownership model", "Standardized data elements and reusable rule components", "Introduced automated and manual quality gates", "Built adoption playbooks for analysts and product teams"], lessons: "Governance works best when standards are easier to follow than to bypass." },
  "bigquery-reporting": { challenge: "Executive insight was slow, inconsistent, and assembled manually across disconnected product and marketing sources.", architecture: "GA4 + media + CRM → BigQuery ingestion → staged and curated layers → metric contracts → Looker/Tableau executive products.", implementation: ["Defined grain, lineage, and KPI contracts", "Built reusable SQL models for common decisions", "Implemented quality checks and freshness monitoring", "Designed an executive narrative around drivers, not vanity metrics"], lessons: "The semantic layer is where technical consistency becomes organizational trust." },
  "product-analytics-framework": { challenge: "Thirteen products measured activity differently, making portfolio-level prioritization nearly impossible.", architecture: "Shared behavioral taxonomy → product-specific implementation → identity and journey models → metric tree → portfolio scorecard.", implementation: ["Facilitated value-moment discovery with product leaders", "Created a common metric hierarchy and guardrails", "Mapped instrumentation to product questions", "Embedded weekly product intelligence rituals"], lessons: "Standardize the language of value while preserving the context each product needs." },
  "ab-testing-program": { challenge: "Testing was sporadic, underpowered, and disconnected from strategic product bets.", architecture: "Opportunity backlog → experiment design → assignment and exposure → outcome model → statistical readout → learning repository.", implementation: ["Introduced prioritization and hypothesis quality criteria", "Defined primary, secondary, and guardrail metrics", "Established sample sizing and decision standards", "Created executive readouts focused on cumulative learning"], lessons: "A mature experimentation program optimizes the quality of learning, not the number of tests." },
  "funnel-optimization": { challenge: "A high-traffic checkout journey showed persistent abandonment without a clear root cause.", architecture: "Event analytics + session replay + voice of customer → friction taxonomy → prioritized interventions → controlled validation.", implementation: ["Segmented the journey by intent and experience context", "Triangulated quantitative drops with behavioral evidence", "Sized opportunities and aligned product owners", "Validated improvements through controlled release"], lessons: "The biggest funnel drop is not always the most valuable problem to solve." },
  "attribution-modeling": { challenge: "Last-click reporting over-rewarded lower-funnel channels and weakened investment decisions.", architecture: "Media touchpoints + app attribution + web behavior + customer outcomes → BigQuery identity model → blended attribution views.", implementation: ["Aligned attribution windows to the decision being made", "Combined platform, journey, and incrementality evidence", "Added customer value and payback context", "Built transparent model-comparison views for finance and marketing"], lessons: "Attribution should improve a decision, not pretend to produce a single universal truth." },
  "server-side-tagging": { challenge: "Signal loss, privacy requirements, and client-side performance created growing measurement risk.", architecture: "Browser/app events → first-party endpoint → server container → validation and enrichment → analytics and activation destinations.", implementation: ["Prioritized use cases by value, risk, and feasibility", "Designed consent-aware routing and minimization", "Added monitoring, deduplication, and failure handling", "Measured performance and signal recovery after phased rollout"], lessons: "Server-side collection is an architecture program, not a tag-manager setting." },
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero eyebrow="Case studies" title="The architecture behind the outcome." copy="Eight editable case-study templates showing how I frame challenges, design systems, implement change, and capture transferable learning." />
      <section className="section-pad pt-4">
        <div className="page-shell space-y-8">
          {cases.map((item, i) => {
            const Icon = item.icon; const detail = details[item.slug];
            return (
              <Reveal key={item.slug}>
                <article id={item.slug} className={`glass grain-card scroll-mt-28 rounded-[32px] bg-gradient-to-br ${item.gradient} p-6 sm:p-10`}>
                  <div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr]">
                    <div>
                      <div className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-2xl border"><Icon className="h-5 w-5 text-blue-500" /></span><span className="font-mono text-[10px] text-slate-500">CASE / 0{i + 1}</span></div>
                      <p className="eyebrow mt-9">{item.category}</p><h2 className="mt-4 font-display text-3xl font-semibold tracking-tight">{item.title}</h2><p className="mt-5 text-sm leading-7 text-slate-500 dark:text-slate-400">{item.summary}</p>
                      <div className="mt-8"><span className="font-display text-4xl font-semibold">{item.result}</span><span className="ml-3 text-sm text-slate-500">{item.resultLabel}</span></div>
                      <div className="mt-7 flex flex-wrap gap-2">{item.tools.map((tool) => <Pill key={tool}>{tool}</Pill>)}</div>
                    </div>
                    <div className="grid gap-4">
                      <StudyBlock label="Challenge"><p>{detail.challenge}</p></StudyBlock>
                      <StudyBlock label="Architecture"><p>{detail.architecture}</p></StudyBlock>
                      <StudyBlock label="Implementation">{detail.implementation.map((step) => <div key={step} className="flex gap-3"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" /><span>{step}</span></div>)}</StudyBlock>
                      <StudyBlock label="Lessons learned"><p>{detail.lessons}</p></StudyBlock>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}

function StudyBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="rounded-2xl border bg-white/30 p-5 text-sm leading-6 text-slate-600 dark:bg-slate-950/20 dark:text-slate-300"><p className="mb-3 font-mono text-[9px] uppercase tracking-[.16em] text-blue-500">{label}</p><div className="space-y-2">{children}</div></div>;
}
