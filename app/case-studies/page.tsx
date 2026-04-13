"use client";

import { useReveal } from "@/hooks/useReveal";
import Link from "next/link";

const cases = [
  {
    badge: "Email Integration",
    badgeColor: "bg-orange-500/20 text-orange-300 border border-orange-500/30",
    accentLeft: "border-l-orange-500",
    metricColor: "text-orange-300",
    title: "ConvertKit Integration & Email Infrastructure",
    subtitle: "The Bionic Perspective",
    challenge: {
      headline: "Email signups were broken and going to spam",
      bullets: [
        "ConvertKit integration broken — killing all new signups",
        "SPF/DKIM/DMARC not configured — ~30% spam rate",
        "Manual subscriber management taking hours per week",
        "Legacy email plugins running in parallel, causing conflicts",
      ],
    },
    solution: {
      headline: "Rebuilt the entire email infrastructure from scratch",
      bullets: [
        "Removed legacy plugins and rebuilt ConvertKit integration via API",
        "Configured SPF, DKIM, DMARC records for full email authentication",
        "Deployed responsive signup forms across all key landing pages",
        "Set up automatic welcome sequences and subscriber sync",
      ],
      stack: "ConvertKit API · WordPress · Namecheap DNS · Gutenberg",
    },
    metrics: [
      { value: "100%", label: "Email deliverability" },
      { value: "1,000+", label: "Subscribers onboarded" },
      { value: "0 hrs", label: "Manual work/week" },
      { value: "2 wks", label: "Discovery to launch" },
    ],
    delay: "delay-100",
  },
  {
    badge: "WordPress Development",
    badgeColor: "bg-amber-500/20 text-amber-300 border border-amber-500/30",
    accentLeft: "border-l-amber-500",
    metricColor: "text-amber-300",
    title: "Custom Post Type Framework for Scalable Content",
    subtitle: "WordPress Dynamic Publishing System",
    challenge: {
      headline: "Publishing took 30+ minutes per post with no consistency",
      bullets: [
        "No reusable templates — every post built from scratch",
        "ACF fields scattered with no structure or naming convention",
        "Elementor blocks not optimized for content team workflows",
        "Manual taxonomy setup on every single post",
      ],
    },
    solution: {
      headline: "Built a modular CPT + ACF framework the team can own",
      bullets: [
        "Custom post type with structured ACF field groups",
        "Repeater fields for dynamic content sections",
        "Modular Gutenberg/Kadence block system for consistent formatting",
        "Custom taxonomy for filtering — no developer needed to publish",
      ],
      stack: "WordPress · ACF Pro · Custom Post Types · Gutenberg",
    },
    metrics: [
      { value: "80%", label: "Faster publishing" },
      { value: "5 min", label: "Per post (was 30)" },
      { value: "0", label: "Manual errors" },
      { value: "∞", label: "Reusable templates" },
    ],
    delay: "delay-200",
  },
  {
    badge: "Workflow Automation",
    badgeColor: "bg-teal/20 text-teal border border-teal/30",
    accentLeft: "border-l-teal",
    metricColor: "text-teal",
    title: "n8n Automation for Real-Time Chatbot Data Export",
    subtitle: "GoHighLevel Transcript Pipeline",
    challenge: {
      headline: "ChatGPT transcripts were stuck inside GoHighLevel",
      bullets: [
        "No native export functionality in GoHighLevel",
        "Manual CSV creation consuming 5+ hours per week",
        "Data gaps and missing transcripts from manual process",
        "No real-time access to conversation data for analysis",
      ],
    },
    solution: {
      headline: "Built a fully automated real-time export pipeline",
      bullets: [
        "n8n workflow triggered by GoHighLevel API on chat completion",
        "Parses transcript JSON, validates and formats all fields",
        "Exports to CSV + Google Sheets in real-time",
        "Slack notification on every successful export",
      ],
      stack: "n8n · GoHighLevel API · Google Sheets API · Slack",
    },
    metrics: [
      { value: "0", label: "Manual work" },
      { value: "5+ hrs", label: "Saved per week" },
      { value: "100%", label: "Data accuracy" },
      { value: "Real-time", label: "Data access" },
    ],
    delay: "delay-300",
  },
];

export default function CaseStudiesPage() {
  const ref = useReveal();

  return (
    <main>
      {/* Page header */}
      <section
        className="relative py-24 px-6 overflow-hidden"
        style={{ background: "linear-gradient(180deg, #0a121e 0%, #0F1E35 100%)" }}
      >
        <div className="absolute top-0 left-1/3 w-96 h-64 bg-teal/8 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="section-container relative z-10">
          <p className="text-teal text-sm font-semibold uppercase tracking-widest mb-3">Our Work</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Real problems,{" "}
            <span className="gradient-text">real results.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl">
            Three projects. Three different problems. All solved with the right tool for the job.
          </p>
        </div>
      </section>

      {/* Case study cards */}
      <section
        ref={ref as React.RefObject<HTMLElement>}
        className="py-20 px-6"
        style={{ background: "#0F1E35" }}
      >
        <div className="section-container flex flex-col gap-12">
          {cases.map((c, i) => (
            <div
              key={c.title}
              className={`reveal ${c.delay} glass glass-hover rounded-2xl overflow-hidden`}
              style={{ borderLeftWidth: "3px", borderLeftColor: c.accentLeft?.includes("orange") ? "#f97316" : c.accentLeft?.includes("amber") ? "#f59e0b" : "#2FA4A9" }}
            >
              {/* Card top bar */}
              <div className="px-8 pt-8 pb-6 border-b border-white/5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className={`inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3 ${c.badgeColor}`}>
                      {c.badge}
                    </span>
                    <h2 className="text-white font-bold text-2xl leading-snug">{c.title}</h2>
                    <p className="text-gray-500 text-sm mt-1">{c.subtitle}</p>
                  </div>
                  {/* Metrics row — large and prominent */}
                  <div className="flex gap-6 flex-wrap">
                    {c.metrics.map((m) => (
                      <div key={m.label} className="text-center min-w-[70px]">
                        <p className={`font-extrabold text-2xl leading-none ${c.metricColor}`}>{m.value}</p>
                        <p className="text-gray-500 text-xs mt-1">{m.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Challenge / Solution grid */}
              <div className="grid md:grid-cols-2 gap-0">
                {/* Challenge */}
                <div className="p-8 border-b md:border-b-0 md:border-r border-white/5">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-2 h-2 rounded-full bg-red-400 shrink-0" />
                    <p className="text-red-400 text-xs font-bold uppercase tracking-widest">Challenge</p>
                  </div>
                  <p className="text-white font-semibold mb-4">{c.challenge.headline}</p>
                  <ul className="space-y-2.5">
                    {c.challenge.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-gray-400 text-sm">
                        <span className="text-red-400 shrink-0 mt-0.5">✕</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Solution */}
                <div className="p-8">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-2 h-2 rounded-full bg-teal shrink-0" />
                    <p className="text-teal text-xs font-bold uppercase tracking-widest">Solution</p>
                  </div>
                  <p className="text-white font-semibold mb-4">{c.solution.headline}</p>
                  <ul className="space-y-2.5 mb-6">
                    {c.solution.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-gray-400 text-sm">
                        <span className="text-teal shrink-0 mt-0.5">✓</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-gray-600 pt-4 border-t border-white/5">
                    <span className="text-gray-500 font-medium">Stack:</span>{" "}
                    <span className="inline-flex flex-wrap gap-1.5 mt-1">
                      {c.solution.stack.split(" · ").map((s) => (
                        <span key={s} className="text-[10px] text-gray-500 bg-white/5 border border-white/8 px-2 py-0.5 rounded-full">{s}</span>
                      ))}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 px-6 text-center" style={{ background: "#0a121e" }}>
        <div className="section-container max-w-xl">
          <h2 className="text-2xl font-bold text-white mb-3">Have a similar problem?</h2>
          <p className="text-gray-400 mb-8">Let's scope it out. 15 minutes is enough to know if I can help.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-teal hover:bg-teal-light text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-300 shadow-lg shadow-teal/20"
            >
              Start a project
            </Link>
            <a
              href="https://www.upwork.com/freelancers/~011a8c044ea38f3ec1"
              target="_blank"
              rel="noopener noreferrer"
              className="glass glass-hover text-white font-semibold px-7 py-3.5 rounded-xl text-center"
            >
              View Upwork profile →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
