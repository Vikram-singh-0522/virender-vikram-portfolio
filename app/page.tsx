"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, MoveDown } from "lucide-react";
import Link from "next/link";
import { DashboardVisual } from "@/components/dashboard-visual";
import { CaseStudyCard, ExpertiseCard, MetricCard, TestimonialCard } from "@/components/cards";
import { ArrowLink, Reveal, SectionHeading } from "@/components/ui";
import { cases, expertise, metrics, testimonials } from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="relative min-h-[900px] overflow-hidden px-5 pb-20 pt-32 sm:px-8 lg:flex lg:min-h-screen lg:items-center lg:px-12 lg:pb-16 lg:pt-28">
        <div className="absolute inset-0 -z-20 bg-hero-grid bg-[size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />
        <div className="absolute -left-40 top-10 -z-10 h-[520px] w-[520px] rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="absolute right-0 top-1/3 -z-10 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[140px]" />
        <div className="page-shell grid items-center gap-10 lg:grid-cols-[.92fr_1.08fr]">
          <div className="relative z-10">
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="inline-flex items-center gap-3 rounded-full border bg-white/30 px-3 py-2 dark:bg-white/[.03]">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_15px_#22c55e]" />
              <span className="font-mono text-[10px] uppercase tracking-[.16em] text-slate-500">Open to leadership conversations</span>
            </motion.div>
            <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .1 }} className="eyebrow mt-10">Digital Analytics · Product Intelligence · AI</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .18, ease: [0.22, 1, 0.36, 1] }} className="mt-5 max-w-3xl font-display text-[3.35rem] font-semibold leading-[.93] tracking-[-.065em] sm:text-7xl lg:text-[5.4rem]">
              Analytics that moves <span className="text-gradient">business forward.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .3 }} className="mt-7 max-w-xl text-base leading-7 text-slate-500 dark:text-slate-400 sm:text-lg">
              I&apos;m Virender, a Lead Digital & Product Analytics professional turning customer behavior, experimentation, data engineering, and AI into measurable growth.
            </motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .45 }} className="mt-9 flex flex-wrap gap-3">
              <Link href="/case-studies" className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500">View case studies <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/resume" className="inline-flex items-center gap-2 rounded-full border bg-white/40 px-5 py-3.5 text-sm font-semibold transition hover:border-blue-500/50 dark:bg-white/[.03]"><Download className="h-4 w-4" /> Resume</Link>
              <Link href="/contact" className="inline-flex items-center gap-2 px-3 py-3.5 text-sm font-semibold text-slate-500 transition hover:text-blue-500"><Mail className="h-4 w-4" /> Contact</Link>
            </motion.div>
          </div>
          <DashboardVisual />
        </div>
        <motion.a href="#metrics" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[9px] uppercase tracking-[.2em] text-slate-500 lg:flex">Explore impact <MoveDown className="h-3.5 w-3.5 animate-bounce" /></motion.a>
      </section>

      <section id="metrics" className="section-pad pt-8">
        <div className="page-shell glass grid overflow-hidden rounded-3xl sm:grid-cols-2 lg:grid-cols-5">
          {metrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}
        </div>
      </section>

      <section className="section-pad">
        <div className="page-shell">
          <SectionHeading eyebrow="Leadership capabilities" title="Strategy to signal. Signal to action." copy="I build analytics capabilities that are technically sound, commercially relevant, and adopted by the people making decisions." />
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{expertise.map((item, index) => <Reveal key={item.title} delay={index * .05}><ExpertiseCard item={item} index={index} /></Reveal>)}</div>
        </div>
      </section>

      <section className="section-pad border-y">
        <div className="page-shell">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="Selected work" title="Built for outcomes, not output." copy="A closer look at analytics systems designed around a real business decision." />
            <ArrowLink href="/case-studies">View all case studies</ArrowLink>
          </div>
          <div className="mt-14 grid gap-4 lg:grid-cols-3">
            {cases.slice(0, 3).map((item, index) => <Reveal key={item.title} delay={index * .08}><CaseStudyCard item={item} featured /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="page-shell">
          <SectionHeading eyebrow="Leadership perspective" title="Trusted across the decision table." align="center" />
          <div className="mt-14 grid gap-4 lg:grid-cols-3">{testimonials.map((item, index) => <Reveal key={item.quote} delay={index * .08}><TestimonialCard item={item} /></Reveal>)}</div>
        </div>
      </section>

      <section className="section-pad pt-8">
        <Reveal className="page-shell relative overflow-hidden rounded-[36px] bg-slate-950 px-6 py-16 text-center text-white sm:px-12 lg:py-24 dark:border">
          <div className="absolute left-1/2 top-0 h-64 w-2/3 -translate-x-1/2 bg-blue-600/25 blur-[100px]" />
          <p className="eyebrow relative">The next meaningful decision</p>
          <h2 className="relative mx-auto mt-6 max-w-4xl font-display text-4xl font-semibold tracking-[-.05em] sm:text-6xl">Let&apos;s turn your data advantage into a growth advantage.</h2>
          <p className="relative mx-auto mt-6 max-w-xl text-sm leading-7 text-slate-400">Available for senior analytics leadership, product intelligence, and AI product opportunities.</p>
          <Link href="/contact" className="relative mt-9 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">Start a conversation <ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
      </section>
    </>
  );
}
