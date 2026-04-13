"use client";

import { useReveal } from "@/hooks/useReveal";

const cases = [
  {
    tag: "Automation",
    tagColor: "bg-orange-500/20 text-orange-300 border border-orange-500/30",
    title: "20 hrs/week of manual work → fully automated",
    client: "Customer onboarding team",
    challenge: "Email sequences sent manually from spreadsheets. Inconsistent follow-ups, low engagement, hours lost every day.",
    solution: "Built an n8n workflow that triggers email sequences on customer actions, logs responses, and handles all follow-up logic automatically.",
    metrics: [
      { value: 15, suffix: "+", label: "daily tasks automated" },
      { value: 40, suffix: "%", label: "email engagement up" },
      { value: 6, suffix: " hrs", label: "reclaimed per week" },
    ],
    stack: "n8n · ConvertKit · Email API",
    delay: "delay-100",
  },
  {
    tag: "SaaS MVP",
    tagColor: "bg-teal/20 text-teal border border-teal/30",
    title: "Job marketplace launched in 4 weeks, not 3 months",
    client: "Tech startup",
    challenge: "Needed to validate product-market fit fast without a traditional dev team. Required job postings, applicant matching, multi-role dashboards, and messaging.",
    solution: "Built a full Bubble.io app with all features, integrated Affinda for resume parsing, and shipped production-ready in under a month.",
    metrics: [
      { value: 4, suffix: " wks", label: "brief to launch" },
      { value: 100, suffix: "+", label: "users in month 1" },
      { value: 3, suffix: "x", label: "faster than agency" },
    ],
    stack: "Bubble.io · Affinda API · REST integrations",
    delay: "delay-200",
  },
  {
    tag: "WordPress",
    tagColor: "bg-blue-500/20 text-blue-300 border border-blue-500/30",
    title: "Dead email list → 200 new subscribers in 30 days",
    client: "Content creator / educator",
    challenge: "Fragmented WordPress blog, no email capture, broken ConvertKit integration. Deliverability issues meant emails weren't reaching inboxes.",
    solution: "Rebuilt on Kadence, placed ConvertKit forms across high-traffic pages, fixed SPF/DKIM records. Documented everything for independent updates.",
    metrics: [
      { value: 200, suffix: "+", label: "new subscribers" },
      { value: 100, suffix: "%", label: "deliverability restored" },
      { value: 0, suffix: "", label: "ongoing dependency" },
    ],
    stack: "WordPress · Kadence · ConvertKit API",
    delay: "delay-300",
  },
];

function AnimatedMetric({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  return (
    <div className="text-center">
      <p className="text-white font-extrabold text-2xl leading-none">
        {value}{suffix}
      </p>
      <p className="text-gray-500 text-xs leading-tight mt-1">{label}</p>
    </div>
  );
}

export default function CaseStudies() {
  const ref = useReveal();

  return (
    <section
      id="case-studies"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-28 px-6"
      style={{ background: "#0F1E35" }}
    >
      <div className="section-container">
        <p className="reveal text-teal text-sm font-semibold uppercase tracking-widest mb-3">
          Case studies
        </p>
        <h2 className="reveal delay-100 text-3xl md:text-4xl font-bold text-white mb-16">
          Real problems, real results
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((c) => (
            <div
              key={c.title}
              className={`reveal ${c.delay} glass glass-hover rounded-2xl overflow-hidden flex flex-col`}
            >
              {/* Header */}
              <div className="px-6 pt-6 pb-5 border-b border-white/5">
                <span className={`inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4 ${c.tagColor}`}>
                  {c.tag}
                </span>
                <h3 className="text-white font-bold text-lg leading-snug">{c.title}</h3>
                <p className="text-gray-500 text-xs mt-2">{c.client}</p>
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col gap-5 flex-1">
                {/* Challenge */}
                <div className="flex gap-3">
                  <div className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-red-400" />
                  <div>
                    <p className="text-red-400 text-xs font-semibold uppercase tracking-wide mb-1">Challenge</p>
                    <p className="text-gray-400 text-sm leading-relaxed">{c.challenge}</p>
                  </div>
                </div>

                {/* Arrow connector */}
                <div className="flex items-center gap-2 pl-3">
                  <div className="h-px flex-1 bg-gradient-to-r from-red-500/30 to-teal/30" />
                  <span className="text-teal text-xs">→</span>
                </div>

                {/* Solution */}
                <div className="flex gap-3">
                  <div className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-teal" />
                  <div>
                    <p className="text-teal text-xs font-semibold uppercase tracking-wide mb-1">Solution</p>
                    <p className="text-gray-400 text-sm leading-relaxed">{c.solution}</p>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-3 pt-5 border-t border-white/5 mt-auto">
                  {c.metrics.map((m) => (
                    <AnimatedMetric key={m.label} {...m} />
                  ))}
                </div>

                <p className="text-xs text-gray-600 pt-3 border-t border-white/5">
                  <span className="text-gray-500 font-medium">Stack:</span> {c.stack}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
