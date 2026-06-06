"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Quote } from "lucide-react";
import Link from "next/link";
import { Counter, Pill } from "./ui";

export function MetricCard({ value, suffix, label, detail }: { value: number; suffix: string; label: string; detail: string }) {
  return (
    <div className="group border-l px-5 py-5 first:border-l-0 lg:px-7">
      <div className="font-display text-4xl font-semibold tracking-[-.05em] text-slate-950 dark:text-white lg:text-5xl"><Counter value={value} suffix={suffix} /></div>
      <p className="mt-3 text-sm font-semibold">{label}</p>
      <p className="mt-1 text-xs leading-5 text-slate-500">{detail}</p>
    </div>
  );
}

export function ExpertiseCard({ item, index }: { item: any; index: number }) {
  const Icon = item.icon;
  const colors: Record<string, string> = { blue: "bg-blue-500/10 text-blue-500", cyan: "bg-cyan-500/10 text-cyan-500", violet: "bg-violet-500/10 text-violet-500" };
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: .25 }} className="glass grain-card group rounded-3xl p-6 sm:p-7">
      <div className="flex items-start justify-between">
        <span className={`grid h-11 w-11 place-items-center rounded-2xl ${colors[item.color]}`}><Icon className="h-5 w-5" /></span>
        <span className="font-mono text-[10px] text-slate-500">0{index + 1}</span>
      </div>
      <h3 className="mt-8 font-display text-xl font-semibold">{item.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">{item.text}</p>
      <div className="mt-6 flex flex-wrap gap-2">{item.tags.map((tag: string) => <Pill key={tag}>{tag}</Pill>)}</div>
    </motion.div>
  );
}

export function CaseStudyCard({ item, featured = false }: { item: any; featured?: boolean }) {
  const Icon = item.icon;
  return (
    <motion.div whileHover={{ y: -6 }} className={`glass grain-card group flex h-full flex-col rounded-3xl bg-gradient-to-br ${item.gradient} ${featured ? "p-7 sm:p-9" : "p-6"}`}>
      <div className="flex items-start justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-2xl border bg-slate-950/5 text-blue-500 dark:bg-white/5"><Icon className="h-5 w-5" /></span>
        <ArrowUpRight className="h-5 w-5 text-slate-500 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-500" />
      </div>
      <p className="eyebrow mt-8">{item.category}</p>
      <h3 className={`${featured ? "text-2xl sm:text-3xl" : "text-xl"} mt-3 font-display font-semibold tracking-tight`}>{item.title}</h3>
      <p className="mt-4 text-sm leading-6 text-slate-500 dark:text-slate-400">{item.summary}</p>
      <div className="mt-auto pt-8">
        <div className="mb-6"><span className="font-display text-3xl font-semibold">{item.result}</span><span className="ml-2 text-xs text-slate-500">{item.resultLabel}</span></div>
        <div className="flex flex-wrap gap-2">{item.tools.map((tool: string) => <Pill key={tool}>{tool}</Pill>)}</div>
      </div>
      <Link href={`/case-studies#${item.slug}`} className="absolute inset-0"><span className="sr-only">Read {item.title}</span></Link>
    </motion.div>
  );
}

export function TestimonialCard({ item }: { item: any }) {
  return (
    <div className="glass rounded-3xl p-7">
      <Quote className="h-7 w-7 text-blue-500" />
      <blockquote className="mt-7 font-display text-lg leading-8 tracking-tight">&ldquo;{item.quote}&rdquo;</blockquote>
      <div className="mt-8 border-t pt-5"><p className="text-sm font-semibold">{item.name}</p><p className="mt-1 text-xs text-slate-500">{item.role}</p></div>
    </div>
  );
}

export function BlogCard({ post }: { post: any }) {
  return (
    <article className="glass grain-card group rounded-3xl p-6 transition hover:-translate-y-1">
      <div className="flex items-center justify-between"><Pill>{post.category}</Pill><ArrowUpRight className="h-4 w-4 text-slate-500 group-hover:text-blue-500" /></div>
      <h2 className="mt-7 font-display text-xl font-semibold leading-7 tracking-tight">{post.title}</h2>
      <p className="mt-4 text-sm leading-6 text-slate-500 dark:text-slate-400">{post.excerpt}</p>
      <div className="mt-8 flex gap-4 border-t pt-4 font-mono text-[9px] uppercase tracking-widest text-slate-500"><span>{post.date}</span><span>{post.read}</span></div>
    </article>
  );
}
