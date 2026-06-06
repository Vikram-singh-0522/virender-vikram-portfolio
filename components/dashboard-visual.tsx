"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check, MousePointer2, Sparkles } from "lucide-react";

const bars = [36, 54, 42, 68, 59, 82, 74, 93, 78, 100, 91, 118];

export function DashboardVisual() {
  return (
    <div className="relative mx-auto h-[480px] w-full max-w-[650px] lg:h-[590px]">
      <motion.div initial={{ opacity: 0, scale: .94, rotateY: -8 }} animate={{ opacity: 1, scale: 1, rotateY: 0 }} transition={{ duration: 1, delay: .25 }} className="glass grain-card absolute inset-x-2 top-10 rounded-[28px] p-4 shadow-glow sm:inset-x-8 sm:p-5">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-blue-500/15 text-blue-400"><Sparkles className="h-4 w-4" /></div>
            <div><p className="text-xs font-semibold">Growth Intelligence</p><p className="font-mono text-[9px] uppercase tracking-widest text-slate-500">Executive command center</p></div>
          </div>
          <span className="flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[9px] text-emerald-500"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />Live</span>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {[["Revenue influenced", "$12.4M", "+18.2%"], ["Activation", "68.4%", "+7.8%"], ["Experiment ROI", "3.8x", "+0.6x"]].map(([label, value, change]) => (
            <div key={label} className="rounded-2xl border bg-white/30 p-3 dark:bg-slate-950/30 sm:p-4">
              <p className="truncate text-[9px] text-slate-500 sm:text-[10px]">{label}</p>
              <p className="mt-2 font-display text-lg font-semibold tracking-tight sm:text-2xl">{value}</p>
              <p className="mt-1 font-mono text-[9px] text-emerald-500">{change}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-2xl border bg-white/30 p-4 dark:bg-slate-950/30 sm:p-5">
          <div className="flex items-center justify-between"><div><p className="text-xs font-semibold">Product value trend</p><p className="mt-1 text-[9px] text-slate-500">Qualified customer outcomes · 12 weeks</p></div><span className="font-mono text-[9px] text-blue-400">+31.4%</span></div>
          <div className="mt-7 flex h-28 items-end gap-1.5 sm:gap-2">
            {bars.map((height, i) => <motion.div key={i} initial={{ height: 0 }} animate={{ height }} transition={{ delay: .7 + i * .05, duration: .6 }} className="flex-1 rounded-t-sm bg-gradient-to-t from-blue-600/40 to-cyan-400" />)}
          </div>
          <div className="mt-3 flex justify-between font-mono text-[8px] text-slate-600"><span>MAR 01</span><span>MAR 22</span><span>APR 12</span><span>MAY 03</span></div>
        </div>
      </motion.div>

      <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="glass absolute -left-1 top-[335px] w-44 rounded-2xl p-4 shadow-xl sm:left-0 sm:top-[400px] sm:w-52">
        <div className="flex items-center justify-between"><p className="text-[10px] font-semibold">Data quality</p><Check className="h-3.5 w-3.5 text-emerald-500" /></div>
        <div className="mt-4 flex items-end justify-between"><span className="font-display text-2xl font-semibold">98.7%</span><span className="font-mono text-[8px] text-emerald-500">HEALTHY</span></div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-500/15"><div className="h-full w-[98.7%] rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400" /></div>
      </motion.div>

      <motion.div animate={{ y: [0, 9, 0] }} transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }} className="glass absolute bottom-0 right-0 w-52 rounded-2xl p-4 shadow-xl sm:w-60">
        <div className="flex items-center gap-3"><div className="grid h-8 w-8 place-items-center rounded-lg bg-violet-500/15 text-violet-400"><MousePointer2 className="h-3.5 w-3.5" /></div><div><p className="text-[10px] font-semibold">Journey opportunity</p><p className="text-[9px] text-slate-500">Checkout · Step 03</p></div></div>
        <div className="mt-4 flex items-center justify-between border-t pt-3"><span className="font-mono text-[8px] text-slate-500">POTENTIAL UPLIFT</span><span className="text-xs font-semibold text-violet-400">+$1.2M <ArrowUpRight className="inline h-3 w-3" /></span></div>
      </motion.div>
    </div>
  );
}
