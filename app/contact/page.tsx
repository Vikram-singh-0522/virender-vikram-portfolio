import type { Metadata } from "next";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/ui";

export const metadata: Metadata = { title: "Contact", description: "Connect with Virender Vikram Singh about analytics leadership and AI product opportunities." };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Let’s solve a decision that matters." copy="For senior analytics leadership, product intelligence, transformation programs, and thoughtful conversations about AI products." />
      <section className="section-pad pt-4">
        <div className="page-shell grid gap-8 lg:grid-cols-[.75fr_1.25fr]">
          <Reveal>
            <p className="eyebrow">Connect directly</p><h2 className="mt-5 font-display text-3xl font-semibold">Good conversations start with useful context.</h2><p className="mt-5 max-w-md text-sm leading-7 text-slate-500">Share the role, problem, or opportunity you have in mind. I&apos;ll respond with the same clarity I bring to the work.</p>
            <div className="mt-10 space-y-3">
              <ContactLink icon={Mail} label="Email" value="virender@example.com" href="mailto:virender@example.com" />
              <ContactLink icon={Linkedin} label="LinkedIn" value="Connect professionally" href="https://www.linkedin.com/" />
              <ContactLink icon={Github} label="GitHub" value="View technical work" href="https://github.com/" />
              <ContactLink icon={MapPin} label="Location" value="India · Open to global roles" />
            </div>
            <div className="mt-10 rounded-2xl border bg-emerald-500/[.06] p-5"><div className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_12px_#22c55e]" /><p className="text-sm font-semibold">Currently open to select opportunities</p></div><p className="mt-2 pl-5 text-xs leading-5 text-slate-500">Leadership roles in Digital Analytics, Product Analytics, Product Intelligence, and AI Product Management.</p></div>
          </Reveal>
          <Reveal delay={.1}><ContactForm /></Reveal>
        </div>
      </section>
    </>
  );
}

function ContactLink({ icon: Icon, label, value, href }: { icon: any; label: string; value: string; href?: string }) {
  const content = <><span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-500/10 text-blue-500"><Icon className="h-4 w-4" /></span><span><span className="block font-mono text-[9px] uppercase tracking-widest text-slate-500">{label}</span><span className="mt-1 block text-sm font-medium">{value}</span></span></>;
  return href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex items-center gap-4 rounded-2xl border p-4 transition hover:border-blue-500/40">{content}</a> : <div className="flex items-center gap-4 rounded-2xl border p-4">{content}</div>;
}
