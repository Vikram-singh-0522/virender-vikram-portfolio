import { Reveal } from "./ui";

export function PageHero({ eyebrow, title, copy, children }: { eyebrow: string; title: string; copy: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-36 sm:px-8 lg:px-12 lg:pb-24 lg:pt-44">
      <div className="absolute left-1/2 top-12 -z-10 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="page-shell">
        <Reveal className="max-w-5xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-semibold leading-[.98] tracking-[-.055em] sm:text-6xl lg:text-8xl">{title}</h1>
          <p className="body-copy mt-7 max-w-2xl">{copy}</p>
          {children}
        </Reveal>
      </div>
    </section>
  );
}
