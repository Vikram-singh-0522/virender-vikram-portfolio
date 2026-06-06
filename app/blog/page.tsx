import type { Metadata } from "next";
import { BlogCard } from "@/components/cards";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/ui";
import { blogPosts } from "@/lib/data";

export const metadata: Metadata = { title: "Insights", description: "Perspectives on digital analytics, product analytics, BigQuery, experimentation, and AI product management." };

export default function BlogPage() {
  const categories = ["All", "GA4", "Adobe Analytics", "Product Analytics", "BigQuery", "AI Product Management", "Data Science"];
  return (
    <>
      <PageHero eyebrow="Insights" title="Ideas for analytics leaders building what comes next." copy="Practical thinking on measurement, product intelligence, experimentation, data systems, and responsible AI products." />
      <section className="px-5 pb-2 sm:px-8 lg:px-12"><div className="page-shell scrollbar-none flex gap-2 overflow-x-auto">{categories.map((category, i) => <span key={category} className={`whitespace-nowrap rounded-full border px-4 py-2 text-xs ${i === 0 ? "border-blue-500 bg-blue-500/10 text-blue-500" : "text-slate-500"}`}>{category}</span>)}</div></section>
      <section className="section-pad pt-10"><div className="page-shell grid gap-4 md:grid-cols-2 lg:grid-cols-3">{blogPosts.map((post, i) => <Reveal key={post.title} delay={i * .05}><BlogCard post={post} /></Reveal>)}</div></section>
    </>
  );
}
