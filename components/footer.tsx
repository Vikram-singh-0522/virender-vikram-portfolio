import { ArrowUpRight, Linkedin } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t px-5 py-10 sm:px-8 lg:px-12">
      <div className="page-shell flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 font-display text-sm font-bold text-white">VS</span>
            <span className="font-display font-semibold">Virender Vikram Singh</span>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
            Transforming product, marketing, and customer data into measurable business growth.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <Link href="/resume" className="hover:text-blue-500">Resume</Link>
          <Link href="/contact" className="hover:text-blue-500">Contact</Link>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-blue-500"><Linkedin className="h-4 w-4" /> LinkedIn</a>
          <a href="#top" className="inline-flex items-center gap-1.5 hover:text-blue-500">Back to top <ArrowUpRight className="h-4 w-4" /></a>
        </div>
      </div>
      <div className="page-shell mt-10 flex flex-col justify-between gap-2 border-t pt-6 font-mono text-[10px] uppercase tracking-[.16em] text-slate-500 sm:flex-row">
        <span>© {new Date().getFullYear()} Virender Vikram Singh</span>
        <span>Analytics leadership · Product intelligence · AI</span>
      </div>
    </footer>
  );
}
