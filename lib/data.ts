import {
  Activity, BarChart3, Binary, BrainCircuit, ChartNoAxesCombined,
  Database, FlaskConical, Gauge, Layers3, Megaphone, MousePointerClick,
  Route, ScanSearch, ServerCog, Sparkles, Target, UsersRound,
} from "lucide-react";

export const navItems = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Impact", href: "/impact" },
  { label: "Projects", href: "/projects" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Lab", href: "/analytics-lab" },
  { label: "Insights", href: "/blog" },
];

export const metrics = [
  { value: 10, suffix: "+", label: "Years shaping analytics", detail: "Across product, marketing & growth" },
  { value: 100, suffix: "+", label: "Implementations", detail: "Measurement programs delivered" },
  { value: 20, suffix: "+", label: "Executive dashboards", detail: "Decision systems, not just reports" },
  { value: 13, suffix: "+", label: "Digital products", detail: "Measured across the lifecycle" },
  { value: 240, suffix: "M+", label: "Events processed", detail: "Reliable, governed & actionable" },
];

export const expertise = [
  { icon: Target, title: "Analytics Strategy", text: "Operating models, measurement roadmaps, governance, and executive alignment.", tags: ["Roadmaps", "Governance", "KPIs"], color: "blue" },
  { icon: ChartNoAxesCombined, title: "Product Analytics", text: "Behavioral insight systems that connect user actions to product and business outcomes.", tags: ["Funnels", "Cohorts", "Journeys"], color: "cyan" },
  { icon: Database, title: "Data Intelligence", text: "Scalable data foundations across event collection, BigQuery, SQL, and BI.", tags: ["BigQuery", "SQL", "BI"], color: "violet" },
  { icon: FlaskConical, title: "Experimentation", text: "Hypothesis-led testing programs that turn insight into measurable conversion gains.", tags: ["A/B Testing", "CRO", "Causal"], color: "blue" },
  { icon: Megaphone, title: "Marketing Analytics", text: "Attribution, acquisition intelligence, and full-funnel performance optimization.", tags: ["Attribution", "ROI", "LTV"], color: "cyan" },
  { icon: BrainCircuit, title: "AI Product Management", text: "Responsible AI product strategy grounded in customer value, data quality, and adoption.", tags: ["AI Strategy", "Discovery", "Scale"], color: "violet" },
];

export const cases = [
  { slug: "ga4-migration", title: "Enterprise GA4 Migration", category: "Measurement Transformation", result: "98.7%", resultLabel: "data continuity", summary: "Rebuilt a fragmented analytics estate into a governed, future-ready measurement system.", tools: ["GA4", "GTM", "BigQuery"], icon: Route, gradient: "from-blue-500/25 to-cyan-400/5" },
  { slug: "product-analytics-framework", title: "Product Intelligence Framework", category: "Product Analytics", result: "+24%", resultLabel: "activation rate", summary: "Created a shared product measurement language across 13 digital journeys.", tools: ["Firebase", "SQL", "Tableau"], icon: Activity, gradient: "from-violet-500/25 to-blue-500/5" },
  { slug: "bigquery-reporting", title: "Executive Growth Command Center", category: "Data Intelligence", result: "70%", resultLabel: "faster insight", summary: "Unified product, media, and customer signals into decision-grade executive intelligence.", tools: ["BigQuery", "dbt", "Looker"], icon: Gauge, gradient: "from-cyan-500/25 to-emerald-500/5" },
  { slug: "ab-testing-program", title: "Experimentation at Scale", category: "Optimization", result: "3.8x", resultLabel: "program ROI", summary: "Operationalized experimentation from hypothesis quality through executive readouts.", tools: ["A/B Testing", "SQL", "CRO"], icon: FlaskConical, gradient: "from-fuchsia-500/20 to-violet-500/5" },
  { slug: "adobe-analytics", title: "Adobe Analytics Implementation", category: "Digital Analytics", result: "42%", resultLabel: "less data debt", summary: "Standardized enterprise data collection and governance across high-value customer journeys.", tools: ["Adobe Analytics", "Launch", "AEP"], icon: Layers3, gradient: "from-orange-500/20 to-rose-500/5" },
  { slug: "funnel-optimization", title: "Funnel Optimization", category: "Customer Experience", result: "+18%", resultLabel: "conversion", summary: "Used journey analytics and session intelligence to remove critical conversion friction.", tools: ["Quantum Metric", "GA4", "Tableau"], icon: MousePointerClick, gradient: "from-emerald-500/20 to-cyan-500/5" },
  { slug: "attribution-modeling", title: "Attribution Modeling", category: "Marketing Analytics", result: "21%", resultLabel: "media efficiency", summary: "Reallocated investment using a multi-touch view of incrementality and customer value.", tools: ["Kochava", "BigQuery", "Power BI"], icon: ScanSearch, gradient: "from-blue-500/20 to-violet-500/5" },
  { slug: "server-side-tagging", title: "Server-Side Tagging", category: "Data Architecture", result: "31%", resultLabel: "signal recovery", summary: "Improved data resilience, privacy controls, and site performance with server-side collection.", tools: ["sGTM", "Cloud Run", "GA4"], icon: ServerCog, gradient: "from-cyan-500/20 to-blue-500/5" },
];

export const experience = [
  {
    period: "2022 — Present", company: "Global Digital Enterprise", role: "Lead, Digital & Product Analytics",
    summary: "Leading measurement strategy, product intelligence, and analytics transformation across a multi-product digital ecosystem.",
    achievements: ["Defined the analytics operating model for 13+ digital products", "Built executive KPI systems linking experience to commercial outcomes", "Established experimentation, data quality, and implementation governance"],
    impact: "Unified analytics strategy across product, marketing, engineering, and leadership."
  },
  {
    period: "2019 — 2022", company: "Consumer Technology Organization", role: "Senior Manager, Digital Analytics",
    summary: "Owned customer journey analytics and platform modernization across web and app experiences.",
    achievements: ["Led GA4 and Adobe Analytics architecture programs", "Created a BigQuery reporting layer for faster self-service insight", "Scaled behavioral analytics and conversion optimization"],
    impact: "Cut insight turnaround from weeks to days while improving trust in core KPIs."
  },
  {
    period: "2016 — 2019", company: "Data & Growth Consultancy", role: "Analytics Consultant",
    summary: "Advised product and marketing teams on measurement design, implementation, and performance optimization.",
    achievements: ["Delivered 50+ tracking and reporting implementations", "Designed attribution and campaign measurement frameworks", "Translated complex analysis into executive recommendations"],
    impact: "Built the strategic and technical foundation for enterprise analytics leadership."
  },
  {
    period: "2013 — 2016", company: "Digital Products Studio", role: "Web Analytics Specialist",
    summary: "Started at the intersection of customer behavior, digital experiences, and commercial performance.",
    achievements: ["Developed tracking specifications and QA practices", "Automated recurring product performance reporting", "Partnered with UX teams on funnel and journey analysis"],
    impact: "Turned raw interaction data into a practical product decision tool."
  },
];

export const projects = [
  { title: "North Star Metrics System", problem: "Teams optimized isolated metrics without a shared definition of customer value.", objective: "Create a measurable product value model spanning acquisition to retention.", role: "Strategy lead and analytics architect", tools: ["Product Analytics", "SQL", "Tableau"], approach: "Mapped value moments, aligned metric trees, and operationalized weekly decision rituals.", challenge: "Reconciling competing product and commercial definitions.", result: "A single executive product scorecard adopted across leadership.", impact: "Faster prioritization and clearer accountability." },
  { title: "Digital Measurement Blueprint", problem: "Inconsistent event taxonomies created unreliable cross-platform reporting.", objective: "Build a governed measurement architecture for web and mobile.", role: "Program lead", tools: ["GA4", "Adobe", "Firebase", "GTM"], approach: "Designed taxonomy, tracking plans, data contracts, QA, and ownership standards.", challenge: "Migrating without breaking critical reporting.", result: "98.7% continuity with sharply improved data quality.", impact: "A durable foundation for analytics and activation." },
  { title: "Customer Journey Intelligence", problem: "Aggregate conversion reports hid the friction driving customer loss.", objective: "Reveal and prioritize journey-level experience opportunities.", role: "Analytics and optimization lead", tools: ["Quantum Metric", "BigQuery", "Power BI"], approach: "Combined behavioral signals, session intelligence, and funnel diagnostics.", challenge: "Separating symptoms from causal friction.", result: "Five high-value journey improvements shipped.", impact: "18% conversion lift in the optimized funnel." },
  { title: "Marketing Effectiveness Engine", problem: "Last-click reporting distorted channel value and budget decisions.", objective: "Create an actionable, transparent view of marketing contribution.", role: "Measurement strategy lead", tools: ["Kochava", "BigQuery", "SQL"], approach: "Built attribution views using incrementality, LTV, and journey context.", challenge: "Aligning models with business decision windows.", result: "Quarterly investment planning moved to blended attribution.", impact: "21% improvement in media efficiency." },
];

export const testimonials = [
  { quote: "Virender connects the technical detail of measurement with the commercial decisions leadership actually needs to make.", name: "VP, Digital Product", role: "Global Consumer Enterprise" },
  { quote: "He created clarity across product, marketing, and engineering, then built the system that made that clarity repeatable.", name: "Director, Growth", role: "Technology Organization" },
  { quote: "A rare analytics leader who can challenge the strategy, inspect the implementation, and bring everyone with him.", name: "Head of Data", role: "Digital Products Group" },
];

export const blogPosts = [
  { title: "The Analytics Leader’s Guide to Decision-Grade Measurement", category: "Product Analytics", date: "May 20, 2026", read: "8 min", excerpt: "Why trusted metrics require more than a clean dashboard, and how to design the operating system around them." },
  { title: "GA4 After Migration: The Work That Actually Creates Value", category: "GA4", date: "April 28, 2026", read: "6 min", excerpt: "Move beyond parity and use the new data model to improve product and marketing decisions." },
  { title: "From AI Feature to AI Product", category: "AI Product Management", date: "March 12, 2026", read: "9 min", excerpt: "A pragmatic framework for grounding AI opportunities in customer problems, data readiness, and measurable adoption." },
  { title: "BigQuery Patterns for Product Intelligence", category: "BigQuery", date: "February 21, 2026", read: "7 min", excerpt: "Practical modeling patterns for turning event streams into durable product metrics." },
  { title: "What Adobe Analytics Governance Looks Like at Scale", category: "Adobe Analytics", date: "January 30, 2026", read: "5 min", excerpt: "Ownership, standards, and controls that prevent enterprise implementations from drifting." },
  { title: "Experimentation Is a Management System", category: "Data Science", date: "December 18, 2025", read: "8 min", excerpt: "Why tools are the easy part, and how organizations build a culture of cumulative learning." },
];

export const labItems = [
  { icon: BarChart3, title: "Dashboard Gallery", code: "BI / VISUALIZATION", text: "Executive, product, marketing, and operational decision systems." },
  { icon: Binary, title: "SQL Showcase", code: "BIGQUERY / SQL", text: "Reusable patterns for funnels, cohorts, retention, and attribution." },
  { icon: Target, title: "Measurement Frameworks", code: "STRATEGY / KPI", text: "Metric trees and models that connect action to enterprise value." },
  { icon: Route, title: "Tracking Plans", code: "EVENT DESIGN", text: "Governed event taxonomies and implementation-ready specifications." },
  { icon: Layers3, title: "Data Layer Examples", code: "SCHEMA / CONTRACTS", text: "Scalable data contracts for reliable cross-platform collection." },
  { icon: Database, title: "BigQuery Architecture", code: "DATA / CLOUD", text: "Layered event models built for performance, trust, and access." },
  { icon: FlaskConical, title: "Experimentation Frameworks", code: "TEST / LEARN", text: "End-to-end systems from opportunity sizing through readout." },
  { icon: Sparkles, title: "AI Analytics Concepts", code: "AI / PRODUCT", text: "Prototypes for analyst copilots and intelligent decision workflows." },
];

export const impactAreas = [
  { icon: ChartNoAxesCombined, label: "Revenue Impact", value: "$12M+", text: "Influenced opportunity value through conversion, retention, and investment optimization.", points: ["Conversion programs", "Media efficiency", "Growth prioritization"] },
  { icon: Gauge, label: "Operational Impact", value: "70%", text: "Faster insight cycles through standardized data, automation, and self-service systems.", points: ["Automated reporting", "Quality controls", "Reusable models"] },
  { icon: MousePointerClick, label: "Product Impact", value: "+24%", text: "Activation improvement through product intelligence, journey insight, and experimentation.", points: ["North star metrics", "Funnel analysis", "Experimentation"] },
  { icon: UsersRound, label: "Customer Experience", value: "18%", text: "Conversion lift by identifying and resolving high-friction moments in key journeys.", points: ["Journey analytics", "Session intelligence", "CRO"] },
];

export const capabilities = [
  "Google Analytics 4", "Adobe Analytics", "Google Tag Manager", "Adobe Launch",
  "Firebase Analytics", "BigQuery", "SQL", "Tableau", "Power BI", "Looker Studio",
  "Attribution Modeling", "A/B Testing", "CRO", "Quantum Metric", "Kochava",
  "Server-Side Tagging", "Product Intelligence", "AI Product Management",
];
