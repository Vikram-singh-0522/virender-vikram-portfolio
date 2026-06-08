"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems } from "@/lib/data";
import { ThemeSwitcher } from "./theme-switcher";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6">
      <nav className="glass mx-auto flex h-16 max-w-[1400px] items-center justify-between rounded-2xl px-4 sm:px-5" aria-label="Main navigation">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 font-display text-sm font-bold text-white shadow-lg shadow-blue-500/20">VS</span>
          <span className="hidden font-display text-sm font-semibold tracking-tight sm:block">Virender Vikram Singh</span>
        </Link>

        <div className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={`rounded-full px-3 py-2 text-xs font-medium transition ${pathname === item.href ? "bg-blue-500/10 text-blue-500" : "text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"}`}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <Link href="/contact" className="hidden items-center gap-2 rounded-full bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-400 sm:flex">
            Let&apos;s talk <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button className="grid h-9 w-9 place-items-center rounded-full border xl:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="glass mx-auto mt-2 max-w-[1400px] rounded-2xl p-4 xl:hidden">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[...navItems, { label: "Resume", href: "/resume" }, { label: "Contact", href: "/contact" }].map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-sm text-slate-600 hover:bg-blue-500/10 hover:text-blue-500 dark:text-slate-300">
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <script src="https://assets.adobedtm.com/cec53dfef66c/00a3c15aed3f/launch-0e7a8bd5dcd0-development.min.js" async></script>
    </header>
  );
}
